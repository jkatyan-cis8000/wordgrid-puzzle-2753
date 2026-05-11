import { getPuzzleForDate, getRotateWords, Puzzle, Category } from './words';

export interface DailyPuzzle {
  date: string;
  puzzle: Puzzle;
  words: string[];
  categories: Category[];
}

export function generateDailyPuzzle(dateStr?: string): DailyPuzzle {
  const date = dateStr ? new Date(dateStr) : new Date();
  const dateStrFormatted = date.toISOString().split('T')[0];
  
  const puzzle = getPuzzleForDate(dateStrFormatted);
  
  const daysSinceEpoch = Math.floor(date.getTime() / (1000 * 60 * 60 * 24));
  const rotatedWords = getRotateWords(puzzle.words, daysSinceEpoch);
  
  return {
    date: dateStrFormatted,
    puzzle,
    words: rotatedWords,
    categories: puzzle.categories
  };
}

export function getDailyWords(dateStr?: string): string[] {
  const dailyPuzzle = generateDailyPuzzle(dateStr);
  return dailyPuzzle.words;
}

export function getDailyCategories(dateStr?: string): Category[] {
  const dailyPuzzle = generateDailyPuzzle(dateStr);
  return dailyPuzzle.categories;
}

export function getDailyPuzzle(dateStr?: string): DailyPuzzle {
  return generateDailyPuzzle(dateStr);
}
