/**
 * Wordgrid Puzzle Game - Shuffle and Persistence
 * 
 * This module handles puzzle shuffling and local storage persistence.
 * It ensures puzzles can be randomized while maintaining the ability to save/load game state.
 */

import { Puzzle, Category, GameState, validatePuzzle } from './game';

/**
 * Fisher-Yates shuffle algorithm for unbiased randomization.
 */
function shuffleArray<T>(array: T[], seed?: number): T[] {
  const shuffled = [...array];
  
  // Use seeded random if provided, otherwise use Math.random
  const random = seed !== undefined ? () => {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
  } : Math.random;

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

/**
 * Shuffles the words within a puzzle while keeping categories intact.
 * Each word is assigned a random position in the 4x4 grid.
 */
export function shufflePuzzle(puzzle: Puzzle, seed?: number): Puzzle {
  const shuffledCategories = shuffleArray(puzzle.categories, seed);
  
  const shuffledCategoriesWithWords = shuffledCategories.map(category => {
    const shuffledWords = shuffleArray(category.words, seed);
    return {
      ...category,
      words: shuffledWords,
    };
  });

  const shuffledAllWords = shuffleArray(
    shuffledCategoriesWithWords.flatMap(cat => cat.words),
    seed
  );

  const shuffledPuzzle: Puzzle = {
    id: puzzle.id,
    categories: shuffledCategoriesWithWords,
    allWords: shuffledAllWords,
  };

  if (!validatePuzzle(shuffledPuzzle)) {
    throw new Error('Shuffled puzzle is invalid');
  }

  return shuffledPuzzle;
}

/**
 * Shuffles words within a specific category.
 */
export function shuffleCategory(category: Category, seed?: number): Category {
  const shuffledWords = shuffleArray(category.words, seed);
  
  return {
    ...category,
    words: shuffledWords,
  };
}

/**
 * Local storage key for game persistence.
 */
export const STORAGE_KEY = 'wordgrid-game-state';

/**
 * Saves game state to local storage.
 */
export function saveGameState(gameState: GameState): void {
  try {
    const serialized = JSON.stringify(gameState);
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (error) {
    console.error('Failed to save game state:', error);
  }
}

/**
 * Loads game state from local storage, or returns null if not found.
 */
export function loadGameState(): GameState | null {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) {
      return null;
    }

    const gameState = JSON.parse(serialized) as GameState;
    
    // Validate loaded state
    if (!validatePuzzle(gameState.puzzle)) {
      return null;
    }

    return gameState;
  } catch (error) {
    console.error('Failed to load game state:', error);
    return null;
  }
}

/**
 * Removes saved game state from local storage.
 */
export function clearSavedGameState(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear saved game state:', error);
  }
}

/**
 * Checks if a saved game state exists.
 */
export function hasSavedGameState(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch (error) {
    return false;
  }
}

/**
 * Creates a puzzle with randomized positions for a given set of categories.
 * Useful for daily puzzles where the same categories should appear in different positions.
 */
export function createShuffledPuzzle(
  categories: Category[],
  puzzleId: string,
  seed?: number
): Puzzle {
  const puzzle: Puzzle = {
    id: puzzleId,
    categories: [...categories],
    allWords: categories.flatMap(cat => cat.words),
  };

  return shufflePuzzle(puzzle, seed);
}
