# Architecture

## Overview
A daily word puzzle game where players group 16 words into 4 hidden categories of 4 words each. Players have 4 incorrect guesses before game over.

## Module Structure

### 1. Core Game Logic (`src/game.ts`)
- Puzzle generation with valid categories
- Word selection and validation
- Mistake tracking (max 4)
- Category revelation logic
- Color-coded difficulty levels (yellow, green, blue, purple)

### 2. UI Components (`src/ui.ts`)
- 4x4 grid display
- Word selection (click/touch)
- Selection state management
- Mistake counter display
- Victory/Defeat screens
- Daily puzzle indicator

### 3. Word Lists (`src/words.ts`)
- 16 words per puzzle
- Category definitions with 4+ valid groupings
- Daily word rotation system

### 4. Daily Puzzle Generator (`src/daily.ts`)
- Deterministic daily puzzle generation
- Date-based seed for consistency
- Word rotation for new puzzles each day

### 5. Shuffle & Persistence (`src/shuffle.ts`)
- Shuffle functionality for words
- Local storage for game progress
- Mistake tracking persistence

## File Structure
```
src/
├── game.ts          # Core game logic
├── ui.ts            # UI rendering and events
├── words.ts         # Word data and categories
├── daily.ts         # Daily puzzle generator
├── shuffle.ts       # Shuffle and persistence
└── index.ts         # Entry point
```

## Interfaces

```typescript
interface Puzzle {
  words: string[];
  categories: Category[];
}

interface Category {
  name: string;
  words: string[];
  color: 'yellow' | 'green' | 'blue' | 'purple';
  difficulty: number;
}

interface GameState {
  selectedWords: string[];
  remainingMistakes: number;
  solvedCategories: string[];
  shuffleCount: number;
  today: string; // YYYY-MM-DD
}
```

## Color-Coded Difficulties
- **Yellow**: Easiest (common connections)
- **Green**: Easy (moderate connections)
- **Blue**: Hard (less obvious connections)
- **Purple**: Hardest (most subtle connections)
