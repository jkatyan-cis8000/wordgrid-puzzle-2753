// Import types from game.ts for interface compatibility
import { Puzzle as GamePuzzle, Category as GameCategory, GameState as GameGameState, Difficulty } from './game';

export type Color = Difficulty;

export interface Category extends GameCategory {}

export interface Puzzle extends GamePuzzle {}

export interface GameState extends GameGameState {}

export interface WordGridConfig {
  gridSize: number;
  maxMistakes: number;
}

const GRID_SIZE = 4;
const MAX_MISTAKES = 4;
const COLORS: Record<Color, string> = {
  yellow: '#F4D03F',
  green: '#27AE60',
  blue: '#2980B9',
  purple: '#8E44AD'
};

class WordGridUI {
  private container: HTMLElement;
  private gridElement: HTMLElement;
  private scoreElement: HTMLElement;
  private feedbackElement: HTMLElement;
  private victoryElement: HTMLElement;
  private defeatElement: HTMLElement;
  private dailyIndicatorElement: HTMLElement;
  private shuffleButton: HTMLElement;
  private selectedWords: Set<string> = new Set();
  private gameState: GameState;
  private puzzle: Puzzle;

  constructor(container: HTMLElement, puzzle: Puzzle, gameState: GameState) {
    this.container = container;
    this.puzzle = puzzle;
    this.gameState = gameState;
    this.selectedWords = new Set(gameState.selectedWords);
    
    this.container.innerHTML = '';
    this.container.className = 'wordgrid-container';
    this.renderDailyIndicator();
    this.renderScore();
    this.renderGrid();
    this.renderControls();
    this.renderFeedback();
    this.renderScreens();
  }

  private renderDailyIndicator(): void {
    this.dailyIndicatorElement = document.createElement('div');
    this.dailyIndicatorElement.className = 'daily-indicator';
    this.dailyIndicatorElement.textContent = `Puzzle for ${this.gameState.today}`;
    this.container.appendChild(this.dailyIndicatorElement);
  }

  private renderScore(): void {
    this.scoreElement = document.createElement('div');
    this.scoreElement.className = 'score-display';
    
    const mistakesText = `${this.gameState.remainingMistakes} mistakes remaining`;
    this.scoreElement.innerHTML = `
      <span class="mistakes">${mistakesText}</span>
      <span class="solved-categories">${this.gameState.solvedCategories.length} categories solved</span>
    `;
    this.container.appendChild(this.scoreElement);
  }

  private renderGrid(): void {
    this.gridElement = document.createElement('div');
    this.gridElement.className = 'wordgrid-grid';
    
    this.puzzle.words.forEach((word, index) => {
      const wordTile = this.createWordTile(word, index);
      this.gridElement.appendChild(wordTile);
    });
    
    this.container.appendChild(this.gridElement);
  }

  private createWordTile(word: string, index: number): HTMLElement {
    const tile = document.createElement('div');
    tile.className = 'wordgrid-word-tile';
    tile.dataset.word = word;
    tile.dataset.index = index.toString();
    tile.textContent = word;
    
    tile.addEventListener('click', () => this.handleWordClick(word, tile));
    tile.addEventListener('touchstart', (e) => {
      e.preventDefault();
      this.handleWordClick(word, tile);
    });
    
    return tile;
  }

  private handleWordClick(word: string, tile: HTMLElement): void {
    if (this.selectedWords.has(word)) {
      this.selectedWords.delete(word);
      tile.classList.remove('selected');
    } else {
      if (this.selectedWords.size < 4) {
        this.selectedWords.add(word);
        tile.classList.add('selected');
      }
    }
    
    this.updateSelectionVisuals();
    this.updateSubmitButton();
  }

  private updateSelectionVisuals(): void {
    const tiles = this.gridElement.querySelectorAll('.wordgrid-word-tile');
    tiles.forEach((tile) => {
      const word = tile.dataset.word;
      if (word && this.selectedWords.has(word)) {
        tile.classList.add('selected');
      } else {
        tile.classList.remove('selected');
      }
    });
  }

  private updateSubmitButton(): void {
    const submitButton = this.container.querySelector('.submit-button');
    if (submitButton) {
      if (this.selectedWords.size === 4) {
        submitButton.disabled = false;
        submitButton.classList.remove('disabled');
      } else {
        submitButton.disabled = true;
        submitButton.classList.add('disabled');
      }
    }
  }

  private renderControls(): void {
    const controlsContainer = document.createElement('div');
    controlsContainer.className = 'wordgrid-controls';
    
    this.shuffleButton = document.createElement('button');
    this.shuffleButton.className = 'shuffle-button';
    this.shuffleButton.innerHTML = '<span class="icon">🔄</span> Shuffle';
    this.shuffleButton.addEventListener('click', () => this.handleShuffle());
    
    const submitButton = document.createElement('button');
    submitButton.className = 'submit-button disabled';
    submitButton.disabled = true;
    submitButton.textContent = 'Submit Selection';
    submitButton.addEventListener('click', () => this.handleSubmit());
    
    controlsContainer.appendChild(this.shuffleButton);
    controlsContainer.appendChild(submitButton);
    this.container.appendChild(controlsContainer);
  }

  private renderFeedback(): void {
    this.feedbackElement = document.createElement('div');
    this.feedbackElement.className = 'wordgrid-feedback';
    this.container.appendChild(this.feedbackElement);
  }

  private renderScreens(): void {
    this.victoryElement = this.createScreen(
      'victory-screen',
      '🎉 Victory! 🎉',
      'You found all categories!',
      'Play Again'
    );
    
    this.defeatElement = this.createScreen(
      'defeat-screen',
      '❌ Game Over',
      'Out of mistakes',
      'Try Again'
    );
    
    this.victoryElement.style.display = 'none';
    this.defeatElement.style.display = 'none';
    
    this.container.appendChild(this.victoryElement);
    this.container.appendChild(this.defeatElement);
  }

  private createScreen(className: string, title: string, message: string, buttonLabel: string): HTMLElement {
    const screen = document.createElement('div');
    screen.className = className;
    screen.innerHTML = `
      <h2>${title}</h2>
      <p>${message}</p>
      <div class="categories-reveal"></div>
      <button class="restart-button">${buttonLabel}</button>
    `;
    
    const restartButton = screen.querySelector('.restart-button');
    if (restartButton) {
      restartButton.addEventListener('click', () => this.handleRestart());
    }
    
    return screen;
  }

  private handleShuffle(): void {
    this.gameState.shuffleCount++;
    const shuffledWords = [...this.puzzle.words].sort(() => Math.random() - 0.5);
    
    this.gridElement.innerHTML = '';
    shuffledWords.forEach((word, index) => {
      const wordTile = this.createWordTile(word, index);
      this.gridElement.appendChild(wordTile);
    });
    
    this.updateFeedback('Words shuffled!', 'info');
  }

  private handleSubmit(): void {
    if (this.selectedWords.size !== 4) {
      this.updateFeedback('Select exactly 4 words to submit', 'error');
      return;
    }
    
    const selectedArray = Array.from(this.selectedWords);
    const foundCategory = this.puzzle.categories.find((category) => {
      const categoryWords = new Set(category.words);
      return selectedArray.every((word) => categoryWords.has(word));
    });
    
    if (foundCategory) {
      this.handleCorrectGuess(foundCategory);
    } else {
      this.handleIncorrectGuess();
    }
  }

  private handleCorrectGuess(category: Category): void {
    this.selectedWords.forEach((word) => this.selectedWords.delete(word));
    this.gameState.solvedCategories.push(category.name);
    this.gameState.remainingMistakes--;
    
    this.updateFeedback(`Correct! Category: ${category.name}`, 'success');
    this.revealCategory(category);
    
    if (this.gameState.solvedCategories.length === 4) {
      this.showVictory();
    } else {
      this.updateScore();
      this.updateSelectionVisuals();
    }
  }

  private handleIncorrectGuess(): void {
    this.gameState.remainingMistakes--;
    this.updateFeedback('Incorrect category. Try again!', 'error');
    this.updateScore();
    
    if (this.gameState.remainingMistakes <= 0) {
      this.showDefeat();
    }
    
    this.selectedWords.clear();
    this.updateSelectionVisuals();
  }

  private revealCategory(category: Category): void {
    const categoryDiv = document.createElement('div');
    categoryDiv.className = 'revealed-category';
    categoryDiv.style.borderLeft = `4px solid ${COLORS[category.color]}`;
    categoryDiv.innerHTML = `
      <span class="category-name" style="color: ${COLORS[category.color]}">${category.name}</span>
      <span class="category-words">${category.words.join(', ')}</span>
    `;
    
    if (this.gameState.solvedCategories.length === 1) {
      this.victoryElement.querySelector('.categories-reveal')?.appendChild(categoryDiv);
      this.defeatElement.querySelector('.categories-reveal')?.appendChild(categoryDiv);
    } else {
      const existingReveal = this.victoryElement.querySelector(`.revealed-category[data-category="${category.name}"]`);
      if (!existingReveal) {
        this.victoryElement.querySelector('.categories-reveal')?.appendChild(categoryDiv);
        this.defeatElement.querySelector('.categories-reveal')?.appendChild(categoryDiv.cloneNode(true) as HTMLElement);
      }
    }
  }

  private updateScore(): void {
    this.scoreElement.innerHTML = `
      <span class="mistakes">${this.gameState.remainingMistakes} mistakes remaining</span>
      <span class="solved-categories">${this.gameState.solvedCategories.length} categories solved</span>
    `;
  }

  private updateFeedback(message: string, type: 'success' | 'error' | 'info'): void {
    this.feedbackElement.className = `wordgrid-feedback ${type}`;
    this.feedbackElement.textContent = message;
    
    setTimeout(() => {
      this.feedbackElement.textContent = '';
      this.feedbackElement.className = 'wordgrid-feedback';
    }, 3000);
  }

  private showVictory(): void {
    this.victoryElement.style.display = 'block';
    this.victoryElement.querySelector('.categories-reveal')?.innerHTML = '';
    this.puzzle.categories.forEach((category) => this.revealCategory(category));
  }

  private showDefeat(): void {
    this.defeatElement.style.display = 'block';
    this.defeatElement.querySelector('.categories-reveal')?.innerHTML = '';
    this.puzzle.categories.forEach((category) => this.revealCategory(category));
  }

  private handleRestart(): void {
    location.reload();
  }

  public getSelectedWords(): string[] {
    return Array.from(this.selectedWords);
  }

  public updateState(state: GameState): void {
    this.gameState = state;
    this.selectedWords = new Set(state.selectedWords);
    this.updateScore();
  }
}

export function initWordGrid(containerId: string, puzzle: Puzzle, gameState: GameState): WordGridUI {
  const container = document.getElementById(containerId);
  if (!container) {
    throw new Error(`Container element with id "${containerId}" not found`);
  }
  
  return new WordGridUI(container, puzzle, gameState);
}

export function createPuzzle(words: string[], categories: Category[]): Puzzle {
  return { words, categories };
}

export function createGameState(puzzle: Puzzle): GameState {
  const gameState = {
    puzzle,
    selectedWords: [],
    solvedCategories: [],
    mistakes: 0,
    gameOver: false,
    victory: false,
  };
  gameState.shuffleCount = 0;
  gameState.today = new Date().toISOString().split('T')[0];
  return gameState;
}

export function createCategory(name: string, words: string[], color: Color, difficulty: number): Category {
  return { name, words, color, difficulty };
}

export function getDifficultyColor(difficulty: number): Color {
  if (difficulty <= 2) return 'yellow';
  if (difficulty <= 4) return 'green';
  if (difficulty <= 6) return 'blue';
  return 'purple';
}
