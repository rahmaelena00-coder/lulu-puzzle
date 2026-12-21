export interface Game15Meta {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  rewardCoins: number;
  category: 'cleaning' | 'salon' | 'cooking' | 'puzzle' | 'arcade' | 'learn';
  levels?: number;
}

export const GAMES_15: Game15Meta[] = [
  { id: 1, title: 'Kitchen Cleaning with Lulu', subtitle: 'Sort food & fridge hunt', icon: '🍓', rewardCoins: 100, category: 'cleaning' },
  { id: 2, title: 'Lulu Bedroom Memory', subtitle: 'Match cozy pairs', icon: '🛏️', rewardCoins: 100, category: 'puzzle' },
  { id: 3, title: 'Lulu Bathroom Jigsaw', subtitle: '9-piece bubbly tile puzzle', icon: '🫧', rewardCoins: 100, category: 'puzzle' },
  { id: 4, title: 'Living Room Cleaning', subtitle: 'Spot 5 cozy changes', icon: '🛋️', rewardCoins: 100, category: 'puzzle' },
  { id: 5, title: 'Cooking With Lulu', subtitle: 'Mix ingredients & bake strawberry cake', icon: '🍰', rewardCoins: 100, category: 'cooking' },
  { id: 6, title: 'Lulu Makeup Salon', subtitle: 'Live lipstick, blush & eyeshadow', icon: '💄', rewardCoins: 85, category: 'salon' },
  { id: 7, title: 'Pet Salon Lulu', subtitle: 'Wash, rinse, towel dry & brush', icon: '🐱', rewardCoins: 85, category: 'salon' },
  { id: 8, title: 'Lulu Memory Match', subtitle: '12 cards fast matching challenge', icon: '🃏', rewardCoins: 75, category: 'puzzle' },
  { id: 9, title: 'Bubble Pop Lulu', subtitle: 'Pop 30 pink bubbles in 60 seconds', icon: '🫧', rewardCoins: 90, category: 'arcade' },
  { id: 10, title: 'Lulu Tile Match 3', subtitle: 'Match 3 cute fruits & hearts', icon: '🍓', rewardCoins: 90, category: 'puzzle' },
  { id: 11, title: 'Lulu Jigsaw Puzzle', subtitle: 'Complete 9-piece Lulu puzzle', icon: '🧩', rewardCoins: 90, category: 'puzzle' },
  { id: 12, title: 'Find Difference Lulu', subtitle: 'Spot hidden changes between scenes', icon: '🔍', rewardCoins: 85, category: 'puzzle' },
  { id: 13, title: 'Color Match Dress', subtitle: '5 rounds! Match Lulu’s dress color', icon: '🎨', rewardCoins: 95, category: 'puzzle' },
  { id: 14, title: 'Lulu Cake Decorating', subtitle: 'Add cream, fruits & candles', icon: '🎂', rewardCoins: 85, category: 'cooking' },
  { id: 15, title: 'Nail Salon Lulu', subtitle: 'Choose nail color & cute stickers', icon: '💅', rewardCoins: 80, category: 'salon' },
  { id: 16, title: 'Rainbow Sparkle Match', subtitle: 'Match 3 pastel charms to win', icon: '💖', rewardCoins: 100, category: 'puzzle' },
  { id: 17, title: 'Cupcake Catch Lulu', subtitle: 'Catch falling pink cupcakes!', icon: '🧁', rewardCoins: 90, category: 'arcade' },
  { id: 18, title: 'Fruit Slice Lulu', subtitle: 'Slice fruits, avoid bombs (60s)', icon: '🥝', rewardCoins: 100, category: 'arcade' },
  { id: 19, title: 'Barbie + Lulu Dress Up', subtitle: '10 matching dresses + Photo!', icon: '👯', rewardCoins: 100, category: 'salon' },
  { id: 20, title: 'Lulu Jigsaw 12-Piece', subtitle: '12-piece puzzle with timer', icon: '🧩', rewardCoins: 100, category: 'puzzle' },
  { id: 21, title: 'Lulu Dentist', subtitle: 'Brush teeth & fix cute cavities', icon: '🦷', rewardCoins: 90, category: 'salon' },
  { id: 22, title: 'Lulu Doctor', subtitle: 'Temperature, stethoscope & care', icon: '🩺', rewardCoins: 90, category: 'salon' },
  { id: 23, title: 'Lulu Baby Care', subtitle: 'Feed, diaper, bath & lullaby', icon: '🍼', rewardCoins: 95, category: 'salon' },
  // Learn & Play Educational Games (24-31)
  { id: 24, title: 'Lulu Mazes', subtitle: '10 levels: guide Lulu home (age 4-8)', icon: '🌀', rewardCoins: 85, category: 'learn', levels: 10 },
  { id: 25, title: 'Dot to Dot', subtitle: 'Connect dots 1-20 & color (10 pics)', icon: '✏️', rewardCoins: 85, category: 'learn', levels: 10 },
  { id: 26, title: 'Color by Numbers', subtitle: 'Tap numbers to paint cute art', icon: '🖌️', rewardCoins: 90, category: 'learn', levels: 4 },
  { id: 27, title: 'Word Search', subtitle: '8x8 grid: find cute English words', icon: '🔤', rewardCoins: 95, category: 'learn', levels: 4 },
  { id: 28, title: 'Crossword Simple', subtitle: '5x5 picture clues for kids', icon: '📝', rewardCoins: 95, category: 'learn', levels: 3 },
  { id: 29, title: 'Sudoku for Kids', subtitle: '4x4 Sudoku with hearts & stars', icon: '🌸', rewardCoins: 100, category: 'learn', levels: 4 },
  { id: 30, title: 'Spot the Difference', subtitle: '10 levels: find 5 Lulu differences', icon: '👀', rewardCoins: 100, category: 'learn', levels: 10 },
  { id: 31, title: 'Hidden Picture', subtitle: 'Find 8 hidden objects in messy room', icon: '🔎', rewardCoins: 100, category: 'learn', levels: 3 },
];

export const LEARN_GAMES = GAMES_15.filter((g) => g.category === 'learn');
