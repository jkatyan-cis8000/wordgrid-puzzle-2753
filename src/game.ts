/**
 * Wordgrid Puzzle Game - Core Game Logic
 * 
 * This module implements the core game mechanics for the Wordgrid Puzzle Game.
 * It handles puzzle validation, word grouping, mistake tracking, and category revelation.
 */

// Difficulty levels with their colors and relative ordering
export type Difficulty = 'yellow' | 'green' | 'blue' | 'purple';

export interface Category {
  name: string;
  words: string[];
  color: Difficulty;
  difficulty: number;
}

export interface Puzzle {
  id: number;
  date: string;
  words: string[];
  allWords: string[];
  categories: Category[];
}

export interface SolvedCategory {
  name: string;
  wordsFound: string[];
  color: Difficulty;
  difficulty: number;
}

export interface GameState {
  puzzle: Puzzle;
  selectedWords: string[];
  solvedCategories: SolvedCategory[];
  mistakes: number;
  gameOver: boolean;
  victory: boolean;
  shuffleCount: number;
  today: string;
}

// Maximum allowed mistakes before game over
export const MAX_MISTAKES = 4;

/**
 * Validates that a puzzle has exactly 16 unique words arranged in 4 categories
 * with 4 words each.
 */
export function validatePuzzle(puzzle: Puzzle): boolean {
  // Check that there are exactly 4 categories
  if (puzzle.categories.length !== 4) {
    return false;
  }

  // Check that each category has exactly 4 words
  for (const category of puzzle.categories) {
    if (category.words.length !== 4) {
      return false;
    }
  }

  // Flatten all words and check for uniqueness
  const allWords = puzzle.categories.flatMap(cat => cat.words);
  const uniqueWords = new Set(allWords);

  if (uniqueWords.size !== 16) {
    return false;
  }

  // Verify all words in the puzzle match the allWords array
  const allWordsSet = new Set(puzzle.allWords);
  for (const word of allWords) {
    if (!allWordsSet.has(word)) {
      return false;
    }
  }

  return true;
}

/**
 * Creates a new game state from a valid puzzle.
 */
export function createGameState(puzzle: Puzzle): GameState {
  if (!validatePuzzle(puzzle)) {
    throw new Error('Invalid puzzle: must have 4 categories with 4 unique words each');
  }

  return {
    puzzle,
    selectedWords: [],
    solvedCategories: [],
    mistakes: 0,
    gameOver: false,
    victory: false,
    shuffleCount: 0,
    today: new Date().toISOString().split('T')[0],
  };
}

/**
 * Checks if a selected group of 4 words matches any unsolved category.
 * Returns the matching category if found, otherwise null.
 */
export function findMatchingCategory(
  selectedWords: string[],
  solvedCategories: SolvedCategory[],
  categories: Category[]
): Category | null {
  const selectedSet = new Set(selectedWords);
  
  for (const category of categories) {
    // Skip already solved categories
    if (solvedCategories.some(sc => sc.name === category.name)) {
      continue;
    }

    const categorySet = new Set(category.words);
    let matches = 0;

    for (const word of selectedWords) {
      if (categorySet.has(word)) {
        matches++;
      }
    }

    // All 4 words must match
    if (matches === 4) {
      return category;
    }
  }

  return null;
}

/**
 * Processes a player's guess of 4 words.
 * Updates game state based on whether the guess is correct or incorrect.
 */
export function makeGuess(gameState: GameState, selectedWords: string[]): GameState {
  if (gameState.gameOver || gameState.victory) {
    return gameState;
  }

  // Validate that exactly 4 words are selected
  if (selectedWords.length !== 4) {
    throw new Error('Exactly 4 words must be selected');
  }

  // Check if any words have already been solved
  const solvedWords = new Set(
    gameState.solvedCategories.flatMap(sc => sc.wordsFound)
  );

  for (const word of selectedWords) {
    if (solvedWords.has(word)) {
      throw new Error(`Word "${word}" has already been solved`);
    }
  }

  // Check if the guess is correct
  const matchingCategory = findMatchingCategory(
    selectedWords,
    gameState.solvedCategories,
    gameState.puzzle.categories
  );

  if (matchingCategory) {
    // Correct guess - reveal the category
    const newSolvedCategories: SolvedCategory[] = [
      ...gameState.solvedCategories,
      {
        name: matchingCategory.name,
        wordsFound: [...matchingCategory.words],
        color: matchingCategory.color,
        difficulty: matchingCategory.difficulty,
      },
    ];

    const isVictory = newSolvedCategories.length === 4;

    return {
      ...gameState,
      selectedWords: [],
      solvedCategories: newSolvedCategories,
      gameOver: isVictory,
      victory: isVictory,
    };
  } else {
    // Incorrect guess - count as a mistake
    const newMistakes = gameState.mistakes + 1;
    const isGameOver = newMistakes >= MAX_MISTAKES;

    return {
      ...gameState,
      selectedWords: [],
      mistakes: newMistakes,
      gameOver: isGameOver,
      victory: false,
    };
  }
}

/**
 * Selects words for the current guess.
 * Allows selecting up to 4 words.
 */
export function selectWords(gameState: GameState, words: string[]): GameState {
  if (gameState.gameOver) {
    return gameState;
  }

  // Validate word count
  if (words.length > 4) {
    throw new Error('Cannot select more than 4 words');
  }

  // Check for duplicates
  const uniqueWords = new Set(words);
  if (uniqueWords.size !== words.length) {
    throw new Error('Cannot select the same word twice');
  }

  // Check if any words are already solved
  const solvedWords = new Set(
    gameState.solvedCategories.flatMap(sc => sc.wordsFound)
  );

  for (const word of words) {
    if (solvedWords.has(word)) {
      throw new Error(`Word "${word}" has already been solved`);
    }
  }

  return {
    ...gameState,
    selectedWords: words,
  };
}

/**
 * Clears the currently selected words.
 */
export function clearSelection(gameState: GameState): GameState {
  return {
    ...gameState,
    selectedWords: [],
  };
}

/**
 * Returns the difficulty color for a given difficulty level.
 */
export function getDifficultyColor(difficulty: Difficulty): string {
  const colors: Record<Difficulty, string> = {
    yellow: '#FFD700', // Gold
    green: '#32CD32',  // Lime Green
    blue: '#1E90FF',   // Dodger Blue
    purple: '#9370DB', // Medium Purple
  };

  return colors[difficulty];
}

/**
 * Returns the difficulty level's order (0-3), where 0 is easiest.
 */
export function getDifficultyOrder(difficulty: Difficulty): number {
  const orders: Record<Difficulty, number> = {
    yellow: 0,
    green: 1,
    blue: 2,
    purple: 3,
  };

  return orders[difficulty];
}

/**
 * Gets the solved categories sorted by difficulty.
 */
export function getSolvedCategoriesByDifficulty(
  solvedCategories: SolvedCategory[]
): SolvedCategory[] {
  return [...solvedCategories].sort(
    (a, b) => getDifficultyOrder(a.color) - getDifficultyOrder(b.color)
  );
}

/**
 * Checks if a word has been solved.
 */
export function isWordSolved(word: string, gameState: GameState): boolean {
  return gameState.solvedCategories.some(sc => sc.wordsFound.includes(word));
}

/**
 * Gets the remaining words that can be selected.
 */
export function getAvailableWords(gameState: GameState): string[] {
  const solvedWords = new Set(
    gameState.solvedCategories.flatMap(sc => sc.wordsFound)
  );

  return gameState.puzzle.allWords.filter(word => !solvedWords.has(word));
}
