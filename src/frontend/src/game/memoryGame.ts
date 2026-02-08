import type { Difficulty } from '../App';

export interface CardType {
  id: number;
  icon: 'heart' | 'star' | 'sparkles' | 'flower';
}

const difficultyConfig = {
  easy: { pairs: 6, cols: 3 },
  medium: { pairs: 8, cols: 4 },
  hard: { pairs: 10, cols: 5 },
};

const icons: CardType['icon'][] = ['heart', 'star', 'sparkles', 'flower'];

export function generateDeck(difficulty: Difficulty): CardType[] {
  const { pairs } = difficultyConfig[difficulty];
  const deck: CardType[] = [];

  // Create pairs
  for (let i = 0; i < pairs; i++) {
    const icon = icons[i % icons.length];
    deck.push({ id: i, icon });
    deck.push({ id: i, icon });
  }

  // Shuffle using Fisher-Yates algorithm
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  return deck;
}

export function getDifficultyConfig(difficulty: Difficulty) {
  return difficultyConfig[difficulty];
}
