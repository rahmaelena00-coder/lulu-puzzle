const LEARN_KEY = 'lulu_puzzle_learn_progress_v1';

export type LearnProgressMap = Record<number, number>;

export function loadLearnProgress(): LearnProgressMap {
  try {
    const raw = window.localStorage.getItem(LEARN_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as LearnProgressMap;
  } catch {
    return {};
  }
}

export function saveLearnLevelComplete(gameId: number, levelCompleted: number): void {
  try {
    const current = loadLearnProgress();
    const prev = current[gameId] || 0;
    if (levelCompleted > prev) {
      current[gameId] = levelCompleted;
      window.localStorage.setItem(LEARN_KEY, JSON.stringify(current));
    }
  } catch {
    // ignore storage errors
  }
}
