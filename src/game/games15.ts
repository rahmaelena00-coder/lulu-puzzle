export interface Game15Meta {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  rewardCoins: number;
  category: 'cleaning' | 'salon' | 'cooking' | 'puzzle' | 'arcade';
}

export const GAMES_15: Game15Meta[] = [
  {
    id: 1,
    title: 'Kitchen Cleaning with Lulu',
    subtitle: 'Sort food & fridge hunt',
    icon: '🍓',
    rewardCoins: 100,
    category: 'cleaning',
  },
  {
    id: 2,
    title: 'Lulu Bedroom Memory',
    subtitle: 'Match cozy pairs',
    icon: '🛏️',
    rewardCoins: 100,
    category: 'puzzle',
  },
  {
    id: 3,
    title: 'Lulu Bathroom Jigsaw',
    subtitle: '9-piece bubbly tile puzzle',
    icon: '🫧',
    rewardCoins: 100,
    category: 'puzzle',
  },
  {
    id: 4,
    title: 'Living Room Cleaning',
    subtitle: 'Spot 5 cozy changes',
    icon: '🛋️',
    rewardCoins: 100,
    category: 'puzzle',
  },
  {
    id: 5,
    title: 'Cooking With Lulu',
    subtitle: 'Mix ingredients & bake strawberry cake',
    icon: '🍰',
    rewardCoins: 80,
    category: 'cooking',
  },
  {
    id: 6,
    title: 'Lulu Makeup Salon',
    subtitle: 'Lipstick, blush, eyeshadow & polish',
    icon: '💄',
    rewardCoins: 80,
    category: 'salon',
  },
  {
    id: 7,
    title: 'Pet Salon Lulu',
    subtitle: 'Wash Lulu, dry, brush, shampoo bubbles',
    icon: '🐱',
    rewardCoins: 80,
    category: 'salon',
  },
  {
    id: 8,
    title: 'Lulu Memory Match',
    subtitle: '12 cards fast matching challenge',
    icon: '🃏',
    rewardCoins: 75,
    category: 'puzzle',
  },
  {
    id: 9,
    title: 'Bubble Pop Lulu',
    subtitle: 'Pop 30 pink bubbles in 60 seconds',
    icon: '🫧',
    rewardCoins: 90,
    category: 'arcade',
  },
  {
    id: 10,
    title: 'Lulu Tile Match 3',
    subtitle: 'Match 3 cute fruits & hearts',
    icon: '🧩',
    rewardCoins: 90,
    category: 'puzzle',
  },
  {
    id: 11,
    title: 'Lulu Jigsaw Puzzle',
    subtitle: 'Complete Lulu key art puzzle',
    icon: '🧩',
    rewardCoins: 90,
    category: 'puzzle',
  },
  {
    id: 12,
    title: 'Find Difference Lulu',
    subtitle: 'Spot hidden changes between scenes',
    icon: '🔍',
    rewardCoins: 85,
    category: 'puzzle',
  },
  {
    id: 13,
    title: 'Color Match Lulu',
    subtitle: 'Match pastel shades to Lulu dresses',
    icon: '🎨',
    rewardCoins: 75,
    category: 'puzzle',
  },
  {
    id: 14,
    title: 'Lulu Cake Decorating',
    subtitle: 'Add cream, fruits, and candles',
    icon: '🎂',
    rewardCoins: 85,
    category: 'cooking',
  },
  {
    id: 15,
    title: 'Nail Salon Lulu',
    subtitle: 'Choose nail color and cute stickers',
    icon: '💅',
    rewardCoins: 80,
    category: 'salon',
  },
];
