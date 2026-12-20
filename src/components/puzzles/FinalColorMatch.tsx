import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { sound } from '../../game/audio';
import { LuluPhotoCard } from '../LuluPhotoCard';

interface FinalColorMatchProps {
  onComplete: (stars: number) => void;
  hintSignal: number;
}

const SIZE = 6;
const TARGET_SCORE = 300;
const START_MOVES = 22;

type CharmType = 0 | 1 | 2 | 3 | 4;

interface CharmDef {
  bg: string;
  border: string;
  label: string;
  glyph: React.ReactNode;
}

const CHARMS: CharmDef[] = [
  {
    bg: '#FCE7F3',
    border: '#F472B6',
    label: 'Pink Heart',
    glyph: (
      <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-9 sm:h-9">
        <path
          d="M20 33 C9 24, 6 14, 13 10 C17 8, 20 12, 20 14 C20 12, 23 8, 27 10 C34 14, 31 24, 20 33 Z"
          fill="#EC4899"
          stroke="#9D174D"
          strokeWidth="2"
        />
        <circle cx="14" cy="16" r="2" fill="#FFF" opacity="0.8" />
      </svg>
    ),
  },
  {
    bg: '#EDE9FE',
    border: '#8B5CF6',
    label: 'Purple Star',
    glyph: (
      <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-9 sm:h-9">
        <polygon
          points="20,6 24.5,15.2 34.5,16.5 27,23.5 29,33.5 20,28.5 11,33.5 13,23.5 5.5,16.5 15.5,15.2"
          fill="#8B5CF6"
          stroke="#5B21B6"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="17" cy="17" r="1.8" fill="#FFF" opacity="0.75" />
      </svg>
    ),
  },
  {
    bg: '#DCFCE7',
    border: '#22C55E',
    label: 'Mint Frog',
    glyph: (
      <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-9 sm:h-9">
        <circle cx="13" cy="14" r="5" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
        <circle cx="27" cy="14" r="5" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
        <ellipse cx="20" cy="23" rx="13" ry="9.5" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
        <circle cx="13" cy="14" r="2" fill="#1F2937" />
        <circle cx="27" cy="14" r="2" fill="#1F2937" />
        <path d="M16 24 Q20 28 24 24" fill="none" stroke="#14532D" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    bg: '#FEF9C3',
    border: '#F59E0B',
    label: 'Sunny Moon',
    glyph: (
      <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-9 sm:h-9">
        <path
          d="M25 8 C15 9, 9 18, 12 27 C15 35, 25 36, 32 30 C24 31, 18 24, 19 17 C20 13, 22 10, 25 8 Z"
          fill="#FBBF24"
          stroke="#B45309"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    bg: '#E0F2FE',
    border: '#0EA5E9',
    label: 'Sky Drop',
    glyph: (
      <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-9 sm:h-9">
        <path
          d="M20 6 C20 6, 32 19, 32 25 C32 31.6, 26.6 35, 20 35 C13.4 35, 8 31.6, 8 25 C8 19, 20 6, 20 6 Z"
          fill="#38BDF8"
          stroke="#0369A1"
          strokeWidth="2"
        />
        <circle cx="15" cy="24" r="2.2" fill="#FFF" opacity="0.8" />
      </svg>
    ),
  },
];

function randCharm(): CharmType {
  return Math.floor(Math.random() * 5) as CharmType;
}

function findMatches(board: CharmType[][]): Set<string> {
  const matched = new Set<string>();
  // Horizontal
  for (let r = 0; r < SIZE; r++) {
    let run = 1;
    for (let c = 1; c <= SIZE; c++) {
      if (c < SIZE && board[r][c] === board[r][c - 1]) {
        run++;
      } else {
        if (run >= 3) {
          for (let k = c - run; k < c; k++) matched.add(`${r},${k}`);
        }
        run = 1;
      }
    }
  }
  // Vertical
  for (let c = 0; c < SIZE; c++) {
    let run = 1;
    for (let r = 1; r <= SIZE; r++) {
      if (r < SIZE && board[r][c] === board[r - 1][c]) {
        run++;
      } else {
        if (run >= 3) {
          for (let k = r - run; k < r; k++) matched.add(`${k},${c}`);
        }
        run = 1;
      }
    }
  }
  return matched;
}

function findValidMove(board: CharmType[][]): [{ r: number; c: number }, { r: number; c: number }] | null {
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const dirs = [
        [0, 1],
        [1, 0],
      ];
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= SIZE || nc >= SIZE) continue;
        const copy = board.map((row) => [...row]);
        [copy[r][c], copy[nr][nc]] = [copy[nr][nc], copy[r][c]];
        if (findMatches(copy).size > 0) {
          return [
            { r, c },
            { r: nr, c: nc },
          ];
        }
      }
    }
  }
  return null;
}

function createInitialBoard(): CharmType[][] {
  let board: CharmType[][] = [];
  let attempts = 0;
  do {
    board = Array.from({ length: SIZE }, () =>
      Array.from({ length: SIZE }, () => randCharm())
    );
    // Avoid initial pre-existing matches
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        while (
          (c >= 2 && board[r][c] === board[r][c - 1] && board[r][c] === board[r][c - 2]) ||
          (r >= 2 && board[r][c] === board[r - 1][c] && board[r][c] === board[r - 2][c])
        ) {
          board[r][c] = randCharm();
        }
      }
    }
    attempts++;
  } while (!findValidMove(board) && attempts < 25);
  return board;
}

function applyGravity(board: CharmType[][], cleared: Set<string>): CharmType[][] {
  const next: CharmType[][] = Array.from({ length: SIZE }, () => Array(SIZE).fill(0 as CharmType));
  for (let c = 0; c < SIZE; c++) {
    const survivors: CharmType[] = [];
    for (let r = SIZE - 1; r >= 0; r--) {
      if (!cleared.has(`${r},${c}`)) {
        survivors.push(board[r][c]);
      }
    }
    while (survivors.length < SIZE) {
      survivors.push(randCharm());
    }
    for (let r = SIZE - 1; r >= 0; r--) {
      next[r][c] = survivors[SIZE - 1 - r];
    }
  }
  return next;
}

export const FinalColorMatch: React.FC<FinalColorMatchProps> = ({ onComplete, hintSignal }) => {
  const [board, setBoard] = useState<CharmType[][]>(() => createInitialBoard());
  const [selected, setSelected] = useState<{ r: number; c: number } | null>(null);
  const [score, setScore] = useState(0);
  const [movesLeft, setMovesLeft] = useState(START_MOVES);
  const [clearing, setClearing] = useState<Set<string>>(new Set());
  const [hintPair, setHintPair] = useState<string[]>([]);
  const [lastHintSignal, setLastHintSignal] = useState(0);
  const [busy, setBusy] = useState(false);
  const [won, setWon] = useState(false);
  const [outOfMoves, setOutOfMoves] = useState(false);
  const [message, setMessage] = useState('Swap 2 neighbors to match 3 or more charms!');
  const touchStartRef = useRef<{ r: number; c: number; x: number; y: number } | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const schedule = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const resetBoard = () => {
    sound.playPop();
    setBoard(createInitialBoard());
    setScore(0);
    setMovesLeft(START_MOVES);
    setSelected(null);
    setClearing(new Set());
    setHintPair([]);
    setBusy(false);
    setWon(false);
    setOutOfMoves(false);
    setMessage('Fresh sparkle board! Match 3+ charms to reach 300!');
  };

  useEffect(() => {
    if (hintSignal === lastHintSignal) return;
    setLastHintSignal(hintSignal);
    if (busy || won || outOfMoves) return;
    const move = findValidMove(board);
    if (move) {
      setHintPair([`${move[0].r},${move[0].c}`, `${move[1].r},${move[1].c}`]);
      sound.playHint();
      setMessage('Hint: Swap the two bouncing charms!');
      schedule(() => setHintPair([]), 2200);
    } else {
      setBoard(createInitialBoard());
      setMessage('Shuffled the board for fresh matches!');
    }
  }, [hintSignal, lastHintSignal, busy, won, outOfMoves, board]);

  const resolveCascades = useCallback(
    (startBoard: CharmType[][], currentScore: number, nextMovesLeft: number, combo: number) => {
      const matches = findMatches(startBoard);
      if (matches.size === 0) {
        setClearing(new Set());
        if (currentScore >= TARGET_SCORE) {
          setWon(true);
          setBusy(true);
          sound.playCorrect();
          setMessage('Sparkling clean! Lulu’s whole house is spotless!');
          const stars = nextMovesLeft >= 8 ? 3 : nextMovesLeft >= 3 ? 2 : 1;
          schedule(() => onComplete(stars), 650);
          return;
        }
        if (nextMovesLeft <= 0) {
          setOutOfMoves(true);
          setBusy(false);
          setMessage('Almost there! Tap Retry to try again.');
          return;
        }
        if (!findValidMove(startBoard)) {
          const fresh = createInitialBoard();
          setBoard(fresh);
          setMessage('No moves left — shuffled for you!');
        }
        setBusy(false);
        return;
      }

      const gained = matches.size * 15 * combo;
      const updatedScore = currentScore + gained;
      sound.playMatch(combo);
      setClearing(matches);
      setScore(updatedScore);
      setMessage(
        combo > 1
          ? `Sparkle Combo x${combo}! +${gained} points!`
          : `Lovely match! +${gained} points!`
      );

      schedule(() => {
        const dropped = applyGravity(startBoard, matches);
        setBoard(dropped);
        setClearing(new Set());
        schedule(() => {
          resolveCascades(dropped, updatedScore, nextMovesLeft, combo + 1);
        }, 160);
      }, 220);
    },
    [onComplete]
  );

  const attemptSwap = (a: { r: number; c: number }, b: { r: number; c: number }) => {
    if (busy || won || outOfMoves) return;
    const dist = Math.abs(a.r - b.r) + Math.abs(a.c - b.c);
    if (dist !== 1) {
      sound.playSelect();
      setSelected(b);
      return;
    }

    setBusy(true);
    setHintPair([]);
    setSelected(null);

    const swapped = board.map((row) => [...row]);
    [swapped[a.r][a.c], swapped[b.r][b.c]] = [swapped[b.r][b.c], swapped[a.r][a.c]];

    if (findMatches(swapped).size === 0) {
      sound.playWrong();
      setMessage('Try a swap that makes 3 matching charms in a row!');
      setBusy(false);
      return;
    }

    const nextMoves = Math.max(0, movesLeft - 1);
    setMovesLeft(nextMoves);
    setBoard(swapped);
    schedule(() => {
      resolveCascades(swapped, score, nextMoves, 1);
    }, 100);
  };

  const pct = Math.min(100, Math.round((score / TARGET_SCORE) * 100));

  return (
    <div className="w-full max-w-2xl mx-auto px-3 sm:px-4 pb-8">
      <div className="bg-white/90 rounded-2xl border border-[#F1D9EA] px-4 py-3 mb-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 shrink-0 -my-1">
              <LuluPhotoCard activity="celebrate" size={44} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#DB2777] tabular-nums">
                Final Room · {score}/{TARGET_SCORE} pts · {movesLeft} moves left
              </p>
              <p className="text-sm sm:text-base font-bold text-[#3B1D4A] truncate">{message}</p>
            </div>
          </div>
          {outOfMoves && (
            <button
              type="button"
              onClick={resetBoard}
              className="btn-candy flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EC4899] text-white text-sm font-bold shadow-sm cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry</span>
            </button>
          )}
        </div>

        {/* Clean progress bar */}
        <div className="mt-2.5 h-3 w-full rounded-full bg-[#FCE7F3] overflow-hidden border border-[#F9A8D4]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#EC4899] via-[#C084FC] to-[#8B5CF6] transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${pct / 100})` }}
          />
        </div>
      </div>

      {/* 6x6 Pastel Color Match Board */}
      <div className="bg-white/90 rounded-3xl border-2 border-[#F9A8D4] p-2.5 sm:p-4 shadow-sm">
        <div
          className="grid grid-cols-6 gap-1.5 sm:gap-2 max-w-[430px] mx-auto touch-none"
          role="grid"
          aria-label="Color match puzzle board"
        >
          {board.map((row, r) =>
            row.map((cell, c) => {
              const key = `${r},${c}`;
              const charm = CHARMS[cell];
              const isSelected = selected?.r === r && selected?.c === c;
              const isClearing = clearing.has(key);
              const isHint = hintPair.includes(key);

              return (
                <button
                  key={key}
                  type="button"
                  disabled={busy || won || outOfMoves}
                  aria-label={`${charm.label} row ${r + 1} column ${c + 1}`}
                  onPointerDown={(e) => {
                    touchStartRef.current = { r, c, x: e.clientX, y: e.clientY };
                  }}
                  onPointerUp={(e) => {
                    const start = touchStartRef.current;
                    touchStartRef.current = null;
                    if (!start || start.r !== r || start.c !== c) return;
                    const dx = e.clientX - start.x;
                    const dy = e.clientY - start.y;
                    if (Math.abs(dx) > 22 || Math.abs(dy) > 22) {
                      const tr = Math.abs(dy) > Math.abs(dx) ? r + (dy > 0 ? 1 : -1) : r;
                      const tc = Math.abs(dx) >= Math.abs(dy) ? c + (dx > 0 ? 1 : -1) : c;
                      if (tr >= 0 && tr < SIZE && tc >= 0 && tc < SIZE) {
                        attemptSwap({ r, c }, { r: tr, c: tc });
                        return;
                      }
                    }
                    if (selected === null) {
                      sound.playSelect();
                      setSelected({ r, c });
                    } else if (selected.r === r && selected.c === c) {
                      setSelected(null);
                    } else {
                      attemptSwap(selected, { r, c });
                    }
                  }}
                  style={{
                    backgroundColor: charm.bg,
                    borderColor: isSelected ? '#DB2777' : charm.border,
                  }}
                  className={`aspect-square w-full min-h-[44px] rounded-xl sm:rounded-2xl border-2 flex items-center justify-center transition-all duration-150 select-none cursor-pointer ${
                    isSelected ? 'ring-4 ring-pink-300 scale-105 z-10 shadow-md' : 'shadow-xs hover:scale-[1.03]'
                  } ${isClearing ? 'scale-0 opacity-0' : ''} ${
                    isHint ? 'animate-hint-bounce ring-4 ring-amber-300 z-10' : ''
                  }`}
                >
                  {charm.glyph}
                </button>
              );
            })
          )}
        </div>
        <p className="text-center text-xs font-bold text-[#6E4E7D] mt-3">
          Tip: Tap two neighboring charms or swipe to swap them!
        </p>
      </div>
    </div>
  );
};
