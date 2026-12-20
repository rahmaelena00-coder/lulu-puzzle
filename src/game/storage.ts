import { RoomId, SaveState } from './types';

const STORAGE_KEY = 'lulu_puzzle_save_v2';

export function createInitialSave(): SaveState {
  return {
    coins: 100, // Fixed: Start with 100 coins
    sfxEnabled: true,
    musicEnabled: true,
    rooms: {
      1: { completed: false, stars: 0, bestCoins: 0 },
      2: { completed: false, stars: 0, bestCoins: 0 },
      3: { completed: false, stars: 0, bestCoins: 0 },
      4: { completed: false, stars: 0, bestCoins: 0 },
      5: { completed: false, stars: 0, bestCoins: 0 },
    },
  };
}

export function loadSave(): SaveState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialSave();
    const parsed = JSON.parse(raw) as Partial<SaveState>;
    const base = createInitialSave();
    if (typeof parsed.coins === 'number' && Number.isFinite(parsed.coins)) {
      base.coins = Math.max(100, Math.floor(parsed.coins));
    }
    if (typeof parsed.sfxEnabled === 'boolean') base.sfxEnabled = parsed.sfxEnabled;
    if (typeof parsed.musicEnabled === 'boolean') base.musicEnabled = parsed.musicEnabled;
    if (parsed.rooms) {
      ([1, 2, 3, 4, 5] as RoomId[]).forEach((id) => {
        const entry = parsed.rooms?.[id];
        if (entry && typeof entry === 'object') {
          base.rooms[id] = {
            completed: Boolean(entry.completed),
            stars: Math.min(3, Math.max(0, Math.floor(Number(entry.stars) || 0))),
            bestCoins: Math.max(0, Math.floor(Number(entry.bestCoins) || 0)),
          };
        }
      });
    }
    return base;
  } catch {
    return createInitialSave();
  }
}

export function persistSave(save: SaveState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function isRoomUnlocked(save: SaveState, roomId: RoomId): boolean {
  if (roomId === 1) return true;
  const prev = (roomId - 1) as RoomId;
  return save.rooms[prev].completed;
}

export function getTotalStars(save: SaveState): number {
  return ([1, 2, 3, 4, 5] as RoomId[]).reduce((sum, id) => sum + save.rooms[id].stars, 0);
}

export function areAllRoomsCompleted(save: SaveState): boolean {
  return ([1, 2, 3, 4, 5] as RoomId[]).every((id) => save.rooms[id].completed);
}
