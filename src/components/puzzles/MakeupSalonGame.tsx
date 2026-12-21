import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { sound } from '../../game/audio';
import { LiveLulu, LiveLuluMood } from '../LiveLulu';
import { ConfettiBurst } from '../ConfettiBurst';

interface MakeupGameProps {
  onComplete: (stars: number) => void;
}

const LIPSTICKS = [
  { name: 'Cherry Red', color: '#F43F5E' },
  { name: 'Bubblegum', color: '#EC4899' },
  { name: 'Orchid', color: '#D946EF' },
  { name: 'Coral Kiss', color: '#FB7185' },
  { name: 'Berry Plum', color: '#9333EA' },
];

const BLUSHES = [
  { name: 'Soft Pink', color: '#F9A8D4' },
  { name: 'Rose Glow', color: '#F472B6' },
  { name: 'Peach', color: '#FDA4AF' },
  { name: 'Berry Pop', color: '#EC4899' },
  { name: 'Coral', color: '#FB923C' },
];

const EYESHADOWS = [
  { name: 'Lavender', color: '#C084FC' },
  { name: 'Periwinkle', color: '#818CF8' },
  { name: 'Sky Sparkle', color: '#38BDF8' },
  { name: 'Cotton Pink', color: '#F472B6' },
  { name: 'Mint Dream', color: '#34D399' },
];

type MakeupTab = 'lipstick' | 'blush' | 'eyeshadow';

export const MakeupSalonGame: React.FC<MakeupGameProps> = ({ onComplete }) => {
  const [activeTab, setActiveTab] = useState<MakeupTab>('lipstick');
  const [lipstick, setLipstick] = useState<string | null>(null);
  const [blush, setBlush] = useState<string | null>(null);
  const [eyeshadow, setEyeshadow] = useState<string | null>(null);
  const [mood, setMood] = useState<LiveLuluMood>('idle');
  const [speech, setSpeech] = useState<string>('Make me pretty! 💄');
  const [done, setDone] = useState(false);

  const applyMakeup = (tab: MakeupTab, color: string, label: string) => {
    sound.playPop();
    if (tab === 'lipstick') {
      setLipstick(color);
      setSpeech(`${label} lips! Mwah! 💋`);
      setMood('happy');
    } else if (tab === 'blush') {
      setBlush(color);
      setSpeech(`Rosy ${label} cheeks! 😊`);
      setMood('blush');
      sound.playGiggle();
      window.setTimeout(() => setMood('idle'), 950);
    } else {
      setEyeshadow(color);
      setSpeech(`Sparkly ${label} eyes! ✨`);
      setMood('jump');
      window.setTimeout(() => setMood('idle'), 700);
    }
  };

  const handleReset = () => {
    sound.playPop();
    setLipstick(null);
    setBlush(null);
    setEyeshadow(null);
    setMood('idle');
    setSpeech('Fresh face! Let’s try again!');
  };

  const handleFinish = () => {
    sound.playRoomWin();
    sound.playKiss();
    setDone(true);
    setMood('dance');
    setSpeech('I look SO cute! Thank you! 💖');
    window.setTimeout(() => onComplete(3), 1300);
  };

  const swatches =
    activeTab === 'lipstick' ? LIPSTICKS : activeTab === 'blush' ? BLUSHES : EYESHADOWS;
  const activeColor =
    activeTab === 'lipstick' ? lipstick : activeTab === 'blush' ? blush : eyeshadow;

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <ConfettiBurst active={done} count={32} />

      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-5 sm:p-6 shadow-sm space-y-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Lulu Makeup Salon</h2>
          <p className="text-sm font-bold text-[#6E4E7D]">
            Tap colors below to see makeup appear live on Lulu&apos;s face!
          </p>
        </div>

        {/* BIG Zoomed Live Face Mirror */}
        <div className="relative max-w-sm mx-auto rounded-[2.5rem] bg-gradient-to-b from-[#FFF1F7] via-[#FAF5FF] to-[#FCE7F3] border-[5px] border-[#F9A8D4] shadow-[0_14px_34px_rgba(236,72,153,0.22)] pt-5 pb-3 px-4 flex flex-col items-center justify-center">
          <LiveLulu
            faceZoom
            frameShape="mirror"
            size={252}
            mood={mood}
            lipstickColor={lipstick}
            blushColor={blush || '#F472B6'}
            blushIntensity={blush ? 0.72 : 0.05}
            eyeshadowColor={eyeshadow}
            eyeshadowVisible={Boolean(eyeshadow)}
            speechText={speech}
            sparkles={done || Boolean(lipstick && blush && eyeshadow)}
            poseBadge="💄"
          />
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset makeup"
            className="btn-candy absolute top-3 right-3 w-10 h-10 rounded-full bg-white border border-[#F1D9EA] flex items-center justify-center text-[#7C3AED] shadow-xs cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Makeup Tool Tabs */}
        <div className="flex items-center justify-center gap-2 max-w-md mx-auto">
          {(
            [
              { id: 'lipstick', label: '💄 Lipstick' },
              { id: 'blush', label: '🌸 Blush' },
              { id: 'eyeshadow', label: '✨ Eyeshadow' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                sound.playSelect();
                setActiveTab(t.id);
              }}
              className={`btn-candy flex-1 py-2.5 px-2 rounded-2xl font-display text-sm sm:text-base font-bold cursor-pointer transition-all ${
                activeTab === t.id
                  ? 'bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white shadow-sm'
                  : 'bg-[#FFF5FA] text-[#6E4E7D] border border-[#F1D9EA]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Live Color Swatches */}
        <div className="flex flex-wrap justify-center gap-3.5 max-w-md mx-auto bg-[#FFF5FA] p-4 rounded-2xl border border-[#F9A8D4]">
          {swatches.map((sw) => {
            const selected = activeColor === sw.color;
            return (
              <button
                key={sw.color}
                type="button"
                onClick={() => applyMakeup(activeTab, sw.color, sw.name)}
                aria-label={`${sw.name} ${activeTab}`}
                className="flex flex-col items-center gap-1 cursor-pointer group"
              >
                <span
                  style={{ backgroundColor: sw.color }}
                  className={`w-12 h-12 rounded-full border-3 border-white shadow-md transition-transform group-hover:scale-110 ${
                    selected ? 'ring-4 ring-[#8B5CF6] scale-110' : ''
                  }`}
                />
                <span className="text-[11px] font-bold text-[#6E4E7D]">{sw.name}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={done}
          onClick={handleFinish}
          className="btn-candy px-9 py-3.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-display text-lg font-bold shadow-md cursor-pointer disabled:opacity-70"
        >
          {done ? 'Gorgeous! 💖' : 'Finish Makeup 💄'}
        </button>
      </div>
    </div>
  );
};
