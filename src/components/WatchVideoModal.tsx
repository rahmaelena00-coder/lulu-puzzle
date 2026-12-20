import React, { useState, useEffect } from 'react';
import { Film, Play, Sparkles, X, Check } from 'lucide-react';
import { sound } from '../game/audio';

interface WatchVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  coins: number;
  onEarnCoins: (reward: number) => void;
}

export const WatchVideoModal: React.FC<WatchVideoModalProps> = ({
  isOpen,
  onClose,
  coins,
  onEarnCoins,
}) => {
  const [watching, setWatching] = useState(false);
  const [progress, setProgress] = useState(0);
  const [claimed, setClaimed] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setWatching(false);
      setProgress(0);
      setClaimed(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!watching) return;
    const interval = window.setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          window.clearInterval(interval);
          setWatching(false);
          setClaimed(true);
          sound.playCorrect();
          onEarnCoins(50);
          return 100;
        }
        return p + 25;
      });
    }, 500);
    return () => window.clearInterval(interval);
  }, [watching, onEarnCoins]);

  if (!isOpen) return null;

  const handleStartVideo = () => {
    sound.playSelect();
    setWatching(true);
    setProgress(0);
    setClaimed(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B1D4A]/50 px-4 py-6"
      role="dialog"
      aria-modal="true"
      aria-label="Watch video for coins"
    >
      <div className="w-full max-w-md bg-white rounded-3xl border-4 border-[#F9A8D4] shadow-2xl overflow-hidden animate-pop-in text-center">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#FDF2F8] border-b border-[#F1D9EA]">
          <div className="flex items-center gap-2">
            <Film className="w-6 h-6 text-[#DB2777]" />
            <h2 className="font-display text-2xl font-bold text-[#6D28D9]">
              Watch Video
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.playPop();
              onClose();
            }}
            aria-label="Close video modal"
            className="btn-candy w-10 h-10 rounded-xl bg-white border border-[#F1D9EA] flex items-center justify-center text-[#3B1D4A] cursor-pointer"
          >
            <X className="w-5 h-5 text-[#DB2777]" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="w-20 h-20 mx-auto rounded-full bg-[#FCE7F3] border-2 border-[#F9A8D4] flex items-center justify-center text-4xl shadow-inner animate-float-gentle">
            🎥
          </div>

          <div>
            <h3 className="font-display text-2xl font-bold text-[#3B1D4A]">
              Watch Video to get +50 Coins
            </h3>
            <p className="text-sm font-bold text-[#6E4E7D] mt-2">
              Support Lulu Puzzle and earn instant coins for your closet! (AdMob Rewarded Ready)
            </p>
          </div>

          {claimed ? (
            <div className="p-4 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] text-emerald-800 font-display text-lg font-bold flex items-center justify-center gap-2 animate-pop-in">
              <Check className="w-6 h-6 text-emerald-600" />
              <span>+50 Coins Added! (Total: {coins})</span>
            </div>
          ) : watching ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-[#7C3AED]">
                <span>Playing sponsored video...</span>
                <span className="tabular-nums">{progress}%</span>
              </div>
              <div className="h-3 w-full bg-[#FCE7F3] rounded-full overflow-hidden border border-[#F9A8D4]">
                <div
                  className="h-full bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] transition-all duration-500 origin-left"
                  style={{ transform: `scaleX(${progress / 100})` }}
                />
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleStartVideo}
              className="btn-candy inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-display text-xl font-bold shadow-[0_6px_0_#7E22CE] border-2 border-white w-full cursor-pointer"
            >
              <Play className="w-6 h-6 fill-white" />
              <span>Watch Video (+50)</span>
            </button>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#FDF2F8] border-t border-[#F1D9EA]">
          <button
            type="button"
            onClick={() => {
              sound.playPop();
              onClose();
            }}
            className="btn-candy w-full py-2.5 rounded-xl bg-white border border-[#F1D9EA] text-sm font-bold text-[#3B1D4A] cursor-pointer"
          >
            {claimed ? 'Back to Game' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
