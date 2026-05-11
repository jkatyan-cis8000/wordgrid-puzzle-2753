export type DifficultyColor = 'yellow' | 'green' | 'blue' | 'purple';

export interface Category {
  name: string;
  words: string[];
  color: DifficultyColor;
  difficulty: number;
}

export interface Puzzle {
  id: number;
  date: string;
  words: string[];
  categories: Category[];
}

export interface DailyPuzzles {
  [date: string]: Puzzle;
}

// Category definitions with word groupings
const CATEGORIES: Category[][] = [
  // Puzzle 1 - Easy/Moderate
  [
    {
      name: 'Things That Are Red',
      words: ['apple', 'cherry', 'strawberry', 'tomato'],
      color: 'yellow',
      difficulty: 1
    },
    {
      name: 'Things That Are Round',
      words: ['ball', 'globe', 'orbit', 'wheel'],
      color: 'yellow',
      difficulty: 1
    },
    {
      name: 'Types of Fish',
      words: ['bass', 'salmon', 'trout', 'tuna'],
      color: 'green',
      difficulty: 2
    },
    {
      name: 'Things With Wheels',
      words: ['car', 'bike', 'cart', 'bus'],
      color: 'green',
      difficulty: 2
    },
    {
      name: 'Things That Fly',
      words: ['bird', 'plane', 'helicopter', 'dragonfly'],
      color: 'blue',
      difficulty: 3
    },
    {
      name: 'Words That End in -ING',
      words: ['running', 'jumping', 'swimming', 'walking'],
      color: 'blue',
      difficulty: 3
    },
    {
      name: 'Homophones of Numbers',
      words: ['to', 'too', 'two', 'four'],
      color: 'purple',
      difficulty: 4
    },
    {
      name: 'Words That Can Be Paired with 'Moon'',
      words: ['full', 'new', ' Harvest ', 'blood'],
      color: 'purple',
      difficulty: 4
    }
  ],
  // Puzzle 2
  [
    {
      name: 'Types of Bread',
      words: ['bagel', 'brioche', 'ciabatta', 'pumpernickel'],
      color: 'yellow',
      difficulty: 1
    },
    {
      name: 'Fruits with Seeds on the Outside',
      words: ['strawberry', 'kiwi', 'orange', 'watermelon'],
      color: 'yellow',
      difficulty: 1
    },
    {
      name: 'Things That Are Yellow',
      words: ['sun', 'lemon', 'banana', 'dandelion'],
      color: 'green',
      difficulty: 2
    },
    {
      name: 'Animals That Hibernate',
      words: ['bear', 'bat', 'groundhog', 'chipmunk'],
      color: 'green',
      difficulty: 2
    },
    {
      name: 'Words That Can Precede 'Break'',
      words: ['lunch', 'coffee', 'fast', 'dance'],
      color: 'blue',
      difficulty: 3
    },
    {
      name: 'Types of Snow',
      words: ['powder', 'slush', 'crust', 'corn'],
      color: 'blue',
      difficulty: 3
    },
    {
      name: 'Words That Can Be Paired with 'Silly'',
      words: ['billy', 'goat', 'puddle', 'goose'],
      color: 'purple',
      difficulty: 4
    },
    {
      name: 'Words That Can Be Paired with 'Salt'',
      words: ['pepper', 'shaker', 'lick', 'block'],
      color: 'purple',
      difficulty: 4
    }
  ],
  // Puzzle 3
  [
    {
      name: 'Countries',
      words: ['france', 'italy', 'japan', 'brazil'],
      color: 'yellow',
      difficulty: 1
    },
    {
      name: 'Capitals of Countries',
      words: ['paris', 'rome', 'tokyo', 'rio'],
      color: 'yellow',
      difficulty: 1
    },
    {
      name: 'Things That Are Blue',
      words: ['ocean', 'sky', 'blueberry', 'cornflower'],
      color: 'green',
      difficulty: 2
    },
    {
      name: 'Types of Soup',
      words: ['chowder', 'bisque', 'gazpacho', 'ramen'],
      color: 'green',
      difficulty: 2
    },
    {
      name: 'Words That Can Precede 'Egg'',
      words: ['scrambled', 'poached', 'fried', 'boiled'],
      color: 'blue',
      difficulty: 3
    },
    {
      name: 'Words That Can Be Paired with 'Hot'',
      words: ['spicy', 'sunny', 'tub', 'dog'],
      color: 'blue',
      difficulty: 3
    },
    {
      name: 'Words That Sound Like Furniture',
      words: ['chair', 'stool', 'table', 'bench'],
      color: 'purple',
      difficulty: 4
    },
    {
      name: 'Words That Can Be Paired with 'Cold'',
      words: ['shoulder', 'shoulders', 'shoulders', 'shoulders'],
      color: 'purple',
      difficulty: 4
    }
  ],
  // Puzzle 4
  [
    {
      name: 'Vegetables',
      words: ['carrot', 'broccoli', 'spinach', 'potato'],
      color: 'yellow',
      difficulty: 1
    },
    {
      name: 'Fruits',
      words: ['apple', 'orange', 'grape', 'mango'],
      color: 'yellow',
      difficulty: 1
    },
    {
      name: 'Things That Are Green',
      words: ['grass', 'lime', 'avocado', 'emerald'],
      color: 'green',
      difficulty: 2
    },
    {
      name: 'Types of Pasta',
      words: ['spaghetti', 'penne', 'fettuccine', 'linguine'],
      color: 'green',
      difficulty: 2
    },
    {
      name: 'Words That Can Precede 'Cake'',
      words: ['chocolate', 'cheese', 'carrot', 'angel'],
      color: 'blue',
      difficulty: 3
    },
    {
      name: 'Words That Can Be Paired with 'Sweet'',
      words: ['tooth', 'potato', 'dream', 'garden'],
      color: 'blue',
      difficulty: 3
    },
    {
      name: 'Words That Sound Like Colors',
      words: ['beige', 'mauve', 'taupe', 'olive'],
      color: 'purple',
      difficulty: 4
    },
    {
      name: 'Words That Can Be Paired with 'Dry'',
      words: ['martini', 'mule', 'sue', 'bones'],
      color: 'purple',
      difficulty: 4
    }
  ],
  // Puzzle 5
  [
    {
      name: 'Animals',
      words: ['lion', 'tiger', 'bear', 'wolf'],
      color: 'yellow',
      difficulty: 1
    },
    {
      name: 'Pets',
      words: ['dog', 'cat', 'fish', 'bird'],
      color: 'yellow',
      difficulty: 1
    },
    {
      name: 'Things That Are Black',
      words: ['coal', 'obsidian', 'crow', 'midnight'],
      color: 'green',
      difficulty: 2
    },
    {
      name: 'Things That Are White',
      words: ['snow', 'cloud', 'milk', 'chalk'],
      color: 'green',
      difficulty: 2
    },
    {
      name: 'Words That Can Precede 'Bread'',
      words: ['garlic', 'sourdough', 'rye', 'wheat'],
      color: 'blue',
      difficulty: 3
    },
    {
      name: 'Words That Can Be Paired with 'Butter'',
      words: ['fly', 'finger', 'flake', 'nut'],
      color: 'blue',
      difficulty: 3
    },
    {
      name: 'Words That Sound Like Colors',
      words: ['pink', 'gold', 'gray', 'red'],
      color: 'purple',
      difficulty: 4
    },
    {
      name: 'Words That Can Be Paired with 'Hard'',
      words: ['rocks', 'rock', 'pass', 'case'],
      color: 'purple',
      difficulty: 4
    }
  ],
  // Puzzle 6
  [
    {
      name: 'Insects',
      words: ['ant', 'bee', 'fly', 'wasp'],
      color: 'yellow',
      difficulty: 1
    },
    {
      name: 'Birds',
      words: ['eagle', 'hawk', 'owl', 'sparrow'],
      color: 'yellow',
      difficulty: 1
    },
    {
      name: 'Things That Are Orange',
      words: ['carrot', 'pumpkin', 'tiger', 'mandarin'],
      color: 'green',
      difficulty: 2
    },
    {
      name: 'Things That Are Purple',
      words: ['grape', 'lavender', 'amethyst', 'plum'],
      color: 'green',
      difficulty: 2
    },
    {
      name: 'Words That Can Precede 'Cheese'',
      words: ['cheddar', 'swiss', 'mozzarella', 'feta'],
      color: 'blue',
      difficulty: 3
    },
    {
      name: 'Words That Can Be Paired with 'Soft'',
      words: ['pillow', 'couch', 'foam', 'powder'],
      color: 'blue',
      difficulty: 3
    },
    {
      name: 'Words That Sound Like Numbers',
      words: ['one', 'two', 'three', 'four'],
      color: 'purple',
      difficulty: 4
    },
    {
      name: 'Words That Can Be Paired with 'Fresh'',
      words: ['air', 'water', 'paint', 'water'],
      color: 'purple',
      difficulty: 4
    }
  ],
  // Puzzle 7
  [
    {
      name: 'Body Parts',
      words: ['hand', 'foot', 'eye', 'ear'],
      color: 'yellow',
      difficulty: 1
    },
    {
      name: 'Clothing',
      words: ['shirt', 'hat', 'shoe', 'sock'],
      color: 'yellow',
      difficulty: 1
    },
    {
      name: 'Things That Are Brown',
      words: ['wood', 'chocolate', 'coffee', 'leather'],
      color: 'green',
      difficulty: 2
    },
    {
      name: 'Things That Are Gray',
      words: ['elephant', 'smoke', 'storm', 'steel'],
      color: 'green',
      difficulty: 2
    },
    {
      name: 'Words That Can Precede 'Ice'',
      words: ['cream', 'tea', 'pick', 'cube'],
      color: 'blue',
      difficulty: 3
    },
    {
      name: 'Words That Can Be Paired with 'Sharp'',
      words: ['pencil', 'knife', 'wit', 'edge'],
      color: 'blue',
      difficulty: 3
    },
    {
      name: 'Words That Sound Like Clothing',
      words: ['coat', 'tie', 'dress', 'cap'],
      color: 'purple',
      difficulty: 4
    },
    {
      name: 'Words That Can Be Paired with 'Blind'',
      words: ['side', 'faith', 'date', 'fold'],
      color: 'purple',
      difficulty: 4
    }
  ]
];

// Generate puzzles for specific dates
export const generatePuzzles = (): DailyPuzzles => {
  const puzzles: DailyPuzzles = {};
  
  // Generate puzzles for the next 30 days
  const startDate = new Date('2026-05-11');
  
  for (let i = 0; i < 30; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];
    
    const categorySet = CATEGORIES[i % CATEGORIES.length];
    
    // Extract all words and shuffle them
    const allWords: string[] = [];
    categorySet.forEach(cat => allWords.push(...cat.words));
    
    // Create puzzle with categories maintaining proper groupings
    puzzles[dateStr] = {
      id: i + 1,
      date: dateStr,
      words: allWords,
      categories: categorySet
    };
  }
  
  return puzzles;
};

export const PUZZLES = generatePuzzles();

// Get today's puzzle (or a default if no date match)
export const getPuzzleForDate = (dateStr: string): Puzzle => {
  return PUZZLES[dateStr] || PUZZLES[Object.keys(PUZZLES)[0]];
};

// Get today's puzzle by default
export const getCurrentPuzzle = (): Puzzle => {
  const today = new Date().toISOString().split('T')[0];
  return getPuzzleForDate(today);
};

// Export all puzzles for daily rotation
export const getAllPuzzles = (): Puzzle[] => {
  return Object.values(PUZZLES);
};

// Export categories for reference
export const getAllCategories = (): Category[] => {
  const categories: Category[] = [];
  Object.values(PUZZLES).forEach(puzzle => {
    categories.push(...puzzle.categories);
  });
  return categories;
};

// Helper to get categories by difficulty color
export const getCategoriesByColor = (color: DifficultyColor): Category[] => {
  return getAllCategories().filter(cat => cat.color === color);
};
