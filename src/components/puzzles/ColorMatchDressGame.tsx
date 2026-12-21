import React, { useEffect, useState } from 'react';
import { sound } from '../../game/audio';
import { LiveLulu, LiveLuluMood } from '../LiveLulu';
import { ConfettiBurst } from '../ConfettiBurst';

interface ColorMatchProps {
  onComplete: (stars: number) => void;
}

interface DressShade {
  id: string;
  name: string;
  color: string;
  hat: string;
}

const SHADES: DressShade[] = [
  { id: 'pink', name: 'Pink', color: '#EC4899', hat: '#F472B6' },
  { id: 'purple', name: 'Purple', color: '#8B5CF6', hat: '#A78BFA' },
  { id: 'mint', name: 'Mint Green', color: '#10B981', hat: '#34D399' },
  { id: 'yellow', name: 'Sunny Yellow', color: '#F59E0B', hat: '#FBBF24' },
  { id: 'sky', name: 'Sky Blue', color: '#0EA5E9', hat: '#38BDF8' },
  { id: 'coral', name: 'Peach Coral', color: '#F97316', hat: '#FB923C' },
];

const TOTAL_ROUNDS = 5;

function buildRoundSequence(): DressShade[] {
  const pool = [...SHADES].sort(() => Math.random() - 0.5);
  return pool.slice(0, TOTAL_ROUNDS);
}

function getOptionsForTarget(target: DressShade): DressShade[] {
  const others = SHADES.filter((s) => s.id !== target.id).sort(() => Math.random() - 0.5);
  return [target, ...others.slice(0, 3)].sort(() => Math.random() - 0.5);
}

export const ColorMatchDressGame: React.FC<ColorMatchProps> = ({ onComplete }) => {
  const [sequence] = useState<DressShade[]>(() => buildRoundSequence());
  const [roundIdx, setRoundIdx] = useState(0);
  const [options, setOptions] = useState<DressShade[]>(() => getOptionsForTarget(sequence[0]));
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [mood, setMood] = useState<LiveLuluMood>('idle');
  const [feedback, setFeedback] = useState<string>('Tap the color that matches Lulu’s dress!');
  const [speech, setSpeech] = useState<string>('What color is my dress? 👗');
  const [locked, setLocked] = useState(false);
  const [finished, setFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const currentDress = sequence[Math.min(roundIdx, TOTAL_ROUNDS - 1)];

  useEffect(() => {
    if (finished) return;
    const timer = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          window.clearInterval(timer);
          setFinished(true);
          setMood('dance');
          setSpeech('Time is up! Great try! 💖');
          setFeedback('Game finished!');
          window.setTimeout(() => {
            onComplete(score >= 300 ? 3 : score >= 150 ? 2 : 1);
          }, 1200);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [finished, onComplete, score]);

  const handlePick = (shade: DressShade) => {
    if (locked || finished) return;
    sound.playSelect();

    if (shade.id === currentDress.id) {
      sound.playCorrect();
      sound.playGiggle();
      const nextScore = score + 100;
      setScore(nextScore);
      setLocked(true);
      setMood('laugh');
      setShowConfetti(true);
      setSpeech('Yay! Perfect match! 😄');
      setFeedback(`Correct! ${currentDress.name} dress matched!`);

      window.setTimeout(() => {
        setShowConfetti(false);
        const nextRound = roundIdx + 1;
        if (nextRound >= TOTAL_ROUNDS) {
          setFinished(true);
          setMood('dance');
          setSpeech('We did all 5 dresses! 🎉');
          setFeedback(`Amazing! Final score: ${nextScore}`);
          setShowConfetti(true);
          sound.playRoomWin();
          window.setTimeout(() => {
            onComplete(nextScore >= 400 ? 3 : nextScore >= 200 ? 2 : 1);
          }, 1300);
        } else {
          setRoundIdx(nextRound);
          setOptions(getOptionsForTarget(sequence[nextRound]));
          setMood('jump');
          setSpeech('New dress! Match me! ✨');
          setFeedback(`Round ${nextRound + 1} of ${TOTAL_ROUNDS}`);
          setLocked(false);
        }
      }, 950);
    } else {
      sound.playWrong();
      setScore((s) => Math.max(0, s - 15));
      setMood('shake');
      setSpeech('Oops, not that color! 🙈');
      setFeedback(`Not ${shade.name} — look closely at Lulu’s dress!`);
      setLocked(true);
      window.setTimeout(() => {
        setMood('idle');
        setLocked(false);
      }, 650);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <ConfettiBurst active={showConfetti} count={28} />

      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#FFF5FA] rounded-2xl border border-[#F9A8D4] font-display text-sm sm:text-base font-bold text-[#6D28D9] tabular-nums">
          <span>Round {Math.min(roundIdx + 1, TOTAL_ROUNDS)} / {TOTAL_ROUNDS}</span>
          <span>⭐ Score: {score}</span>
          <span className={timeLeft <= 8 ? 'text-[#E11D48] animate-pulse' : ''}>⏱️ {timeLeft}s</span>
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Color Match Dress</h2>
          <p className="text-sm font-bold text-[#6E4E7D] mt-0.5">{feedback}</p>
        </div>

        {/* Live Animated Lulu whose dress changes every round */}
        <div className="flex flex-col items-center justify-center py-2 bg-gradient-to-b from-[#FAF5FF] to-[#FFF5FA] rounded-3xl border-2 border-[#F1D9EA] min-h-[250px]">
          <LiveLulu
            mood={mood}
            size={185}
            dressColor={currentDress.color}
            hatColor={currentDress.hat}
            speechText={speech}
            sparkles={finished}
          />
        </div>

        {/* 4 Color Choice Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg mx-auto">
          {options.map((s) => (
            <button
              key={s.id}
              type="button"
              disabled={locked || finished}
              onClick={() => handlePick(s)}
              className="btn-candy flex flex-col items-center justify-center gap-1.5 p-3 rounded-2xl border-2 border-[#F1D9EA] bg-white shadow-sm cursor-pointer disabled:opacity-60 min-h-[82px]"
            >
              <span
                style={{ backgroundColor: s.color }}
                className="w-11 h-11 rounded-full border-3 border-white shadow-md block"
              />
              <span className="font-display text-xs font-bold text-[#3B1D4A]">{s.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
