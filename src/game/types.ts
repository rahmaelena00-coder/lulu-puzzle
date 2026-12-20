export type Screen = 'HOME' | 'MAP' | 'PLAYING' | 'ENDING' | 'ARTICLES' | 'ARTICLE_DETAIL';

export type InfoPageId = 'about' | 'contact' | 'privacy' | 'terms';

export type RoomId = 1 | 2 | 3 | 4 | 5;

export interface RoomMeta {
  id: RoomId;
  title: string;
  subtitle: string;
  taskSummary: string;
  accentHex: string;
  bgTintHex: string;
  badgeIcon: 'kitchen' | 'bedroom' | 'bathroom' | 'living' | 'final';
}

export const ROOMS: RoomMeta[] = [
  {
    id: 1,
    title: 'Kitchen',
    subtitle: 'Sort food & check the fridge',
    taskSummary: 'Sort 9 yummy items, then find 4 fridge differences',
    accentHex: '#EC4899',
    bgTintHex: '#FDF2F8',
    badgeIcon: 'kitchen',
  },
  {
    id: 2,
    title: 'Bedroom',
    subtitle: 'Memory Card Pairs',
    taskSummary: 'Flip 12 cozy cards to find 6 matching pairs',
    accentHex: '#8B5CF6',
    bgTintHex: '#F5F3FF',
    badgeIcon: 'bedroom',
  },
  {
    id: 3,
    title: 'Bathroom',
    subtitle: '9-Piece Jigsaw Puzzle',
    taskSummary: 'Arrange 9 bubbly tiles to reveal Lulu',
    accentHex: '#06B6D4',
    bgTintHex: '#ECFEFF',
    badgeIcon: 'bathroom',
  },
  {
    id: 4,
    title: 'Living Room',
    subtitle: 'Find 5 Differences',
    taskSummary: 'Spot 5 sneaky changes between the two rooms',
    accentHex: '#A855F7',
    bgTintHex: '#FAF5FF',
    badgeIcon: 'living',
  },
  {
    id: 5,
    title: 'Final Room',
    subtitle: 'Color Match Sparkle',
    taskSummary: 'Match 3 or more pastel charms to make the room shine',
    accentHex: '#F43F5E',
    bgTintHex: '#FFF1F2',
    badgeIcon: 'final',
  },
];

export interface RoomProgress {
  completed: boolean;
  stars: number; // 0..3
  bestCoins: number;
}

export interface SaveState {
  coins: number;
  sfxEnabled: boolean;
  musicEnabled: boolean;
  rooms: Record<RoomId, RoomProgress>;
}

export function getCoinsForStars(stars: number): number {
  if (stars >= 3) return 100;
  if (stars === 2) return 65;
  return 35;
}
