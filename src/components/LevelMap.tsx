import React from 'react';
import { Lock, Play, Sparkles, Star } from 'lucide-react';
import { ROOMS, RoomId, SaveState } from '../game/types';
import { areAllRoomsCompleted, isRoomUnlocked } from '../game/storage';
import { LuluPhotoCard } from './LuluPhotoCard';

interface LevelMapProps {
  save: SaveState;
  onSelectRoom: (roomId: RoomId) => void;
  onWatchEnding: () => void;
}

const RoomBadgeIcon: React.FC<{ icon: (typeof ROOMS)[number]['badgeIcon']; unlocked: boolean }> = ({
  icon,
  unlocked,
}) => {
  if (!unlocked) {
    return <Lock className="w-7 h-7 text-[#9CA3AF]" />;
  }
  switch (icon) {
    case 'kitchen':
      return <span className="text-3xl leading-none">🍓</span>;
    case 'bedroom':
      return <span className="text-3xl leading-none">🛏️</span>;
    case 'bathroom':
      return <span className="text-3xl leading-none">🫧</span>;
    case 'living':
      return <span className="text-3xl leading-none">🛋️</span>;
    case 'final':
      return <span className="text-3xl leading-none">💖</span>;
  }
};

export const LevelMap: React.FC<LevelMapProps> = ({ save, onSelectRoom, onWatchEnding }) => {
  const allDone = areAllRoomsCompleted(save);
  const completedCount = ROOMS.filter((r) => save.rooms[r.id].completed).length;

  return (
    <div className="w-full max-w-4xl mx-auto px-3 sm:px-5 py-4 sm:py-6">
      {/* Lulu house intro banner */}
      <div className="flex flex-col sm:flex-row items-center gap-4 bg-white/92 rounded-3xl border-2 border-[#F1D9EA] p-4 sm:p-5 mb-6 shadow-sm">
        <div className="shrink-0">
          <LuluPhotoCard activity={allDone ? 'celebrate' : 'cleaning'} size={108} />
        </div>
        <div className="text-center sm:text-left flex-1 min-w-0">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#3B1D4A]">
            {allDone ? 'Every room is spotless!' : 'Pick a room to clean'}
          </h2>
          <p className="text-sm sm:text-base font-bold text-[#6E4E7D] mt-1">
            {allDone
              ? 'You cleaned Lulu’s whole house! Replay any room or watch the happy finale.'
              : `${completedCount} of 5 rooms clean · Finish each puzzle to unlock the next room!`}
          </p>
          {/* Progress bar */}
          <div className="mt-3 h-3 w-full max-w-md mx-auto sm:mx-0 rounded-full bg-[#FCE7F3] overflow-hidden border border-[#F9A8D4]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#EC4899] via-[#C084FC] to-[#8B5CF6] transition-transform duration-300 origin-left"
              style={{ transform: `scaleX(${completedCount / 5})` }}
            />
          </div>
        </div>
        {allDone && (
          <button
            type="button"
            onClick={onWatchEnding}
            className="btn-candy flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-display font-bold text-base shadow-md whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-5 h-5" />
            <span>Finale</span>
          </button>
        )}
      </div>

      {/* Winding Room Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ROOMS.map((room, idx) => {
          const unlocked = isRoomUnlocked(save, room.id);
          const progress = save.rooms[room.id];

          return (
            <button
              key={room.id}
              type="button"
              disabled={!unlocked}
              onClick={() => onSelectRoom(room.id)}
              style={{
                backgroundColor: unlocked ? room.bgTintHex : '#F8F7FA',
                borderColor: progress.completed
                  ? '#10B981'
                  : unlocked
                    ? room.accentHex
                    : '#E2E8F0',
              }}
              className={`group text-left rounded-3xl border-2 p-4 sm:p-5 transition-all duration-150 flex flex-col justify-between min-h-[172px] ${
                unlocked
                  ? 'btn-candy shadow-sm hover:shadow-md cursor-pointer'
                  : 'opacity-72 cursor-not-allowed'
              } ${idx === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-[#F1D9EA] shadow-xs flex items-center justify-center shrink-0">
                    <RoomBadgeIcon icon={room.badgeIcon} unlocked={unlocked} />
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-[#6E4E7D] tabular-nums">
                      Room {room.id}
                    </span>
                    <div className="flex items-center justify-end gap-0.5 mt-1" aria-label={`${progress.stars} out of 3 stars`}>
                      {[1, 2, 3].map((n) => (
                        <Star
                          key={n}
                          className={`w-4 h-4 ${
                            n <= progress.stars
                              ? 'fill-[#FBBF24] text-[#F59E0B]'
                              : 'fill-[#E5E7EB] text-[#D1D5DB]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <h3 className="font-display text-xl font-bold text-[#3B1D4A] mt-3">
                  {room.title}
                </h3>
                <p className="text-sm font-bold text-[#6E4E7D] mt-0.5">
                  {unlocked ? room.subtitle : `Finish Room ${room.id - 1} to unlock`}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between pt-2.5 border-t border-black/5">
                <span className="text-xs font-bold text-[#6E4E7D]">
                  {progress.completed ? 'Clean & shiny' : unlocked ? 'Ready to clean' : 'Locked'}
                </span>
                {unlocked && (
                  <span
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-bold text-white shadow-xs"
                    style={{ backgroundColor: progress.completed ? '#10B981' : room.accentHex }}
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    {progress.completed ? 'Replay' : 'Play'}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
