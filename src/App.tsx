import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, Film, RotateCcw, Star, X } from 'lucide-react';
import {
  InfoPageId,
  ROOMS,
  RoomId,
  SaveState,
  Screen,
  getCoinsForStars,
} from './game/types';
import {
  createInitialSave,
  getTotalStars,
  loadSave,
  persistSave,
} from './game/storage';
import { sound } from './game/audio';
import { Article } from './data/articles';
import { GAMES_15, Game15Meta } from './game/games15';
import { HomeScreen } from './components/HomeScreen';
import { HeaderHud } from './components/HeaderHud';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { ArticlesPage } from './components/ArticlesPage';
import { ArticleDetailPage } from './components/ArticleDetailPage';
import { LevelMap } from './components/LevelMap';
import { EndingScreen } from './components/EndingScreen';
import { InfoPages } from './components/InfoPages';
import { LiveLulu } from './components/LiveLulu';
import { ConfettiBurst } from './components/ConfettiBurst';
import { FixedTopBar } from './components/FixedTopBar';
import { DressUpModal } from './components/DressUpModal';
import { WatchVideoModal } from './components/WatchVideoModal';
import { KitchenPuzzle } from './components/puzzles/KitchenPuzzle';
import { BedroomMemory } from './components/puzzles/BedroomMemory';
import { BathroomJigsaw } from './components/puzzles/BathroomJigsaw';
import { LivingRoomDiff } from './components/puzzles/LivingRoomDiff';
import { FinalColorMatch } from './components/puzzles/FinalColorMatch';
import { CookingGame } from './components/puzzles/CookingGame';
import { MakeupSalonGame } from './components/puzzles/MakeupSalonGame';
import { PetSalonGame } from './components/puzzles/PetSalonGame';
import { BubblePopGame } from './components/puzzles/BubblePopGame';
import { TileMatchGame } from './components/puzzles/TileMatchGame';
import { ColorMatchDressGame } from './components/puzzles/ColorMatchDressGame';
import { CakeDecoratingGame } from './components/puzzles/CakeDecoratingGame';
import { NailSalonGame } from './components/puzzles/NailSalonGame';
import { CupcakeCatchGame } from './components/puzzles/CupcakeCatchGame';
import { FruitSliceGame } from './components/puzzles/FruitSliceGame';
import { BarbieLuluDressUp } from './components/puzzles/BarbieLuluDressUp';
import { Jigsaw12Game } from './components/puzzles/Jigsaw12Game';
import { LuluDentistGame } from './components/puzzles/LuluDentistGame';
import { LuluDoctorGame } from './components/puzzles/LuluDoctorGame';
import { LuluBabyCareGame } from './components/puzzles/LuluBabyCareGame';
import { MazeGame } from './components/puzzles/MazeGame';
import { DotToDotGame } from './components/puzzles/DotToDotGame';
import { ColorByNumbersGame } from './components/puzzles/ColorByNumbersGame';
import { WordSearchGame } from './components/puzzles/WordSearchGame';
import { CrosswordGame } from './components/puzzles/CrosswordGame';
import { SudokuKidsGame } from './components/puzzles/SudokuKidsGame';
import { SpotDiffLevelsGame } from './components/puzzles/SpotDiffLevelsGame';
import { HiddenPictureGame } from './components/puzzles/HiddenPictureGame';

interface GameVictory {
  title: string;
  baseCoins: number;
  isFinalRoom: boolean;
  roomId?: RoomId;
}

export default function App() {
  const [save, setSave] = useState<SaveState>(() => loadSave());
  const [screen, setScreen] = useState<Screen>('HOME');
  const [activeRoomId, setActiveRoomId] = useState<RoomId>(1);
  const [activeGame15, setActiveGame15] = useState<Game15Meta | null>(null);
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [roomRunKey, setRoomRunKey] = useState(0);
  const [hintSignal, setHintSignal] = useState(0);
  const [victory, setVictory] = useState<GameVictory | null>(null);
  const [infoPage, setInfoPage] = useState<InfoPageId | null>(null);
  const [dressUpOpen, setDressUpOpen] = useState(false);
  const [watchVideoOpen, setWatchVideoOpen] = useState(false);
  const [doubleVideoPopup, setDoubleVideoPopup] = useState<{ base: number; title: string } | null>(null);

  useEffect(() => {
    sound.setSfxEnabled(save.sfxEnabled);
    sound.setMusicEnabled(save.musicEnabled);
    persistSave(save);
  }, [save]);

  useEffect(() => {
    return () => {
      sound.stopMusicLoop();
    };
  }, []);

  const totalStars = getTotalStars(save);
  const activeRoom = ROOMS.find((r) => r.id === activeRoomId) || ROOMS[0];

  const handleToggleSfx = () => {
    sound.unlock();
    setSave((prev) => {
      const next = !prev.sfxEnabled;
      sound.setSfxEnabled(next);
      if (next) sound.playPop();
      return { ...prev, sfxEnabled: next };
    });
  };

  const handleToggleMusic = () => {
    sound.unlock();
    sound.playPop();
    setSave((prev) => {
      const next = !prev.musicEnabled;
      sound.setMusicEnabled(next);
      return { ...prev, musicEnabled: next };
    });
  };

  const handleUpdateCoins = (newCoins: number) => {
    setSave((prev) => ({ ...prev, coins: Math.max(0, newCoins) }));
  };

  const handleEarnReward = (reward: number) => {
    setSave((prev) => ({ ...prev, coins: prev.coins + reward }));
  };

  const handleGoHome = useCallback(() => {
    sound.unlock();
    sound.playPop();
    setVictory(null);
    setInfoPage(null);
    setActiveGame15(null);
    setScreen('HOME');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handlePlayFromNav = useCallback(() => {
    sound.unlock();
    sound.playPop();
    setVictory(null);
    setInfoPage(null);
    setActiveGame15(null);
    setScreen('MAP');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoArticles = useCallback(() => {
    sound.unlock();
    sound.playPop();
    setVictory(null);
    setInfoPage(null);
    setActiveGame15(null);
    setScreen('ARTICLES');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectArticle = useCallback((article: Article) => {
    sound.unlock();
    sound.playPop();
    setInfoPage(null);
    setActiveArticle(article);
    setScreen('ARTICLE_DETAIL');
  }, []);

  const handleSelectRoom = (roomId: RoomId) => {
    sound.unlock();
    sound.playPop();
    setActiveRoomId(roomId);
    setActiveGame15(null);
    setVictory(null);
    setHintSignal(0);
    setRoomRunKey((k) => k + 1);
    setScreen('PLAYING');
  };

  const handleSelectGame15 = (game: Game15Meta) => {
    sound.unlock();
    sound.playPop();
    setActiveGame15(game);
    if (game.id <= 5) {
      setActiveRoomId(game.id as RoomId);
    }
    setVictory(null);
    setHintSignal(0);
    setRoomRunKey((k) => k + 1);
    setScreen('PLAYING');
  };

  const handleRoomComplete = useCallback(
    (stars: number) => {
      const earnedCoins = getCoinsForStars(stars);
      sound.playRoomWin();

      setSave((prev) => {
        const currentRoom = prev.rooms[activeRoomId];
        const nextStars = Math.max(currentRoom.stars, stars);
        const nextBestCoins = Math.max(currentRoom.bestCoins, earnedCoins);
        return {
          ...prev,
          coins: prev.coins + earnedCoins,
          rooms: {
            ...prev.rooms,
            [activeRoomId]: {
              completed: true,
              stars: nextStars,
              bestCoins: nextBestCoins,
            },
          },
        };
      });

      const gameTitle = activeGame15 ? activeGame15.title : activeRoom.title;
      setVictory({
        title: gameTitle,
        baseCoins: earnedCoins,
        isFinalRoom: activeRoomId === 5,
        roomId: activeRoomId,
      });
      setDoubleVideoPopup({ base: earnedCoins, title: gameTitle });
    },
    [activeRoomId, activeGame15, activeRoom]
  );

  const handleGame15Complete = useCallback(
    (baseCoins: number, title: string) => {
      sound.playRoomWin();
      setSave((prev) => ({
        ...prev,
        coins: prev.coins + baseCoins,
      }));
      setVictory({
        title,
        baseCoins,
        isFinalRoom: false,
      });
      setDoubleVideoPopup({ base: baseCoins, title });
    },
    []
  );

  const handleWatchDoubleVideo = () => {
    sound.playCorrect();
    if (doubleVideoPopup) {
      setSave((prev) => ({ ...prev, coins: prev.coins + doubleVideoPopup.base }));
    }
    setDoubleVideoPopup(null);
  };

  const handlePlayAgain = () => {
    sound.unlock();
    sound.playPop();
    const fresh: SaveState = {
      ...createInitialSave(),
      sfxEnabled: save.sfxEnabled,
      musicEnabled: save.musicEnabled,
    };
    setSave(fresh);
    setVictory(null);
    setDoubleVideoPopup(null);
    setActiveRoomId(1);
    setActiveGame15(null);
    setRoomRunKey((k) => k + 1);
    setScreen('MAP');
  };

  return (
    <div className="min-h-screen w-full flex flex-col">
      {/* Fixed Top Bar on ALL pages: Coins, Dress Up, Watch Video */}
      <FixedTopBar
        coins={save.coins}
        onOpenDressUp={() => setDressUpOpen(true)}
        onOpenWatchVideo={() => setWatchVideoOpen(true)}
      />

      {screen === 'HOME' && (
        <HomeScreen
          onPlay={handlePlayFromNav}
          onSelectGame15={handleSelectGame15}
          onOpenDressUp={() => setDressUpOpen(true)}
          onGoArticles={handleGoArticles}
          onSelectArticle={handleSelectArticle}
          onOpenInfo={(id) => {
            sound.unlock();
            sound.playPop();
            setInfoPage(id);
          }}
          sfxEnabled={save.sfxEnabled}
          musicEnabled={save.musicEnabled}
          onToggleSfx={handleToggleSfx}
          onToggleMusic={handleToggleMusic}
          shortcutsDisabled={Boolean(infoPage || dressUpOpen || watchVideoOpen || doubleVideoPopup)}
        />
      )}

      {screen === 'ARTICLES' && (
        <div className="min-h-screen flex flex-col">
          <SiteHeader
            active="articles"
            sfxEnabled={save.sfxEnabled}
            musicEnabled={save.musicEnabled}
            onGoHome={handleGoHome}
            onPlay={handlePlayFromNav}
            onGoArticles={handleGoArticles}
            onOpenInfo={(id) => {
              sound.unlock();
              sound.playPop();
              setInfoPage(id);
            }}
            onToggleSfx={handleToggleSfx}
            onToggleMusic={handleToggleMusic}
          />
          <ArticlesPage
            onSelectArticle={handleSelectArticle}
            onBackHome={handleGoHome}
          />
          <SiteFooter
            onGoHome={handleGoHome}
            onGoArticles={handleGoArticles}
            onOpenInfo={(id) => setInfoPage(id)}
          />
        </div>
      )}

      {screen === 'ARTICLE_DETAIL' && activeArticle && (
        <div className="min-h-screen flex flex-col">
          <SiteHeader
            active="articles"
            sfxEnabled={save.sfxEnabled}
            musicEnabled={save.musicEnabled}
            onGoHome={handleGoHome}
            onPlay={handlePlayFromNav}
            onGoArticles={handleGoArticles}
            onOpenInfo={(id) => {
              sound.unlock();
              sound.playPop();
              setInfoPage(id);
            }}
            onToggleSfx={handleToggleSfx}
            onToggleMusic={handleToggleMusic}
          />
          <ArticleDetailPage
            article={activeArticle}
            onBack={handleGoArticles}
            onPlayGame={handlePlayFromNav}
            onSelectArticle={handleSelectArticle}
          />
          <SiteFooter
            onGoHome={handleGoHome}
            onGoArticles={handleGoArticles}
            onOpenInfo={(id) => setInfoPage(id)}
          />
        </div>
      )}

      {screen === 'MAP' && (
        <div className="min-h-screen flex flex-col">
          <HeaderHud
            title="Lulu's House"
            subtitle="Choose a room to clean"
            coins={save.coins}
            stars={totalStars}
            sfxEnabled={save.sfxEnabled}
            musicEnabled={save.musicEnabled}
            onBack={handleGoHome}
            onToggleSfx={handleToggleSfx}
            onToggleMusic={handleToggleMusic}
          />
          <main className="flex-1">
            <LevelMap
              save={save}
              onSelectRoom={handleSelectRoom}
              onWatchEnding={() => {
                sound.unlock();
                setScreen('ENDING');
              }}
            />
          </main>
          <SiteFooter
            onGoHome={handleGoHome}
            onGoArticles={handleGoArticles}
            onOpenInfo={(id) => setInfoPage(id)}
          />
        </div>
      )}

      {screen === 'PLAYING' && (
        <div className="min-h-screen flex flex-col">
          <HeaderHud
            title={activeGame15 ? activeGame15.title : `Room ${activeRoom.id}: ${activeRoom.title}`}
            subtitle={activeGame15 ? activeGame15.subtitle : activeRoom.subtitle}
            coins={save.coins}
            stars={totalStars}
            sfxEnabled={save.sfxEnabled}
            musicEnabled={save.musicEnabled}
            showHint={!activeGame15 || activeGame15.id <= 4}
            onHint={() => setHintSignal((s) => s + 1)}
            onBack={() => {
              sound.playPop();
              setVictory(null);
              setActiveGame15(null);
              setScreen('MAP');
            }}
            onToggleSfx={handleToggleSfx}
            onToggleMusic={handleToggleMusic}
          />
          <main className="flex-1 pt-4">
            {activeGame15 && activeGame15.id > 5 ? (
              <>
                {activeGame15.id === 6 && <MakeupSalonGame onComplete={(s) => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 7 && <PetSalonGame onComplete={(s) => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 8 && <BedroomMemory key={`g8-${roomRunKey}`} onComplete={(s) => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} hintSignal={hintSignal} />}
                {activeGame15.id === 9 && <BubblePopGame onComplete={(s) => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 10 && <TileMatchGame onComplete={(s) => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 11 && <BathroomJigsaw key={`g11-${roomRunKey}`} onComplete={(s) => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} hintSignal={hintSignal} />}
                {activeGame15.id === 12 && <LivingRoomDiff key={`g12-${roomRunKey}`} onComplete={(s) => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} hintSignal={hintSignal} />}
                {activeGame15.id === 13 && <ColorMatchDressGame onComplete={() => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 14 && <CakeDecoratingGame onComplete={() => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 15 && <NailSalonGame onComplete={() => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 16 && <FinalColorMatch key={`g16-${roomRunKey}`} onComplete={() => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} hintSignal={hintSignal} />}
                {activeGame15.id === 17 && <CupcakeCatchGame key={`g17-${roomRunKey}`} onComplete={() => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 18 && <FruitSliceGame key={`g18-${roomRunKey}`} onComplete={() => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 19 && <BarbieLuluDressUp key={`g19-${roomRunKey}`} onComplete={() => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 20 && <Jigsaw12Game key={`g20-${roomRunKey}`} onComplete={() => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 21 && <LuluDentistGame key={`g21-${roomRunKey}`} onComplete={() => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 22 && <LuluDoctorGame key={`g22-${roomRunKey}`} onComplete={() => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 23 && <LuluBabyCareGame key={`g23-${roomRunKey}`} onComplete={() => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 24 && <MazeGame key={`g24-${roomRunKey}`} onComplete={() => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 25 && <DotToDotGame key={`g25-${roomRunKey}`} onComplete={() => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 26 && <ColorByNumbersGame key={`g26-${roomRunKey}`} onComplete={() => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 27 && <WordSearchGame key={`g27-${roomRunKey}`} onComplete={() => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 28 && <CrosswordGame key={`g28-${roomRunKey}`} onComplete={() => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 29 && <SudokuKidsGame key={`g29-${roomRunKey}`} onComplete={() => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 30 && <SpotDiffLevelsGame key={`g30-${roomRunKey}`} onComplete={() => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
                {activeGame15.id === 31 && <HiddenPictureGame key={`g31-${roomRunKey}`} onComplete={() => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />}
              </>
            ) : activeGame15 && activeGame15.id === 5 ? (
              <CookingGame onComplete={(s) => handleGame15Complete(activeGame15.rewardCoins, activeGame15.title)} />
            ) : (
              <>
                {activeRoomId === 1 && (
                  <KitchenPuzzle
                    key={`r1-${roomRunKey}`}
                    onComplete={handleRoomComplete}
                    hintSignal={hintSignal}
                  />
                )}
                {activeRoomId === 2 && (
                  <BedroomMemory
                    key={`r2-${roomRunKey}`}
                    onComplete={handleRoomComplete}
                    hintSignal={hintSignal}
                  />
                )}
                {activeRoomId === 3 && (
                  <BathroomJigsaw
                    key={`r3-${roomRunKey}`}
                    onComplete={handleRoomComplete}
                    hintSignal={hintSignal}
                  />
                )}
                {activeRoomId === 4 && (
                  <LivingRoomDiff
                    key={`r4-${roomRunKey}`}
                    onComplete={handleRoomComplete}
                    hintSignal={hintSignal}
                  />
                )}
                {activeRoomId === 5 && (
                  <FinalColorMatch
                    key={`r5-${roomRunKey}`}
                    onComplete={handleRoomComplete}
                    hintSignal={hintSignal}
                  />
                )}
              </>
            )}
          </main>
        </div>
      )}

      {screen === 'ENDING' && (
        <EndingScreen
          totalStars={totalStars}
          totalCoins={save.coins}
          onPlayAgain={handlePlayAgain}
          onBackToMap={() => setScreen('MAP')}
        />
      )}

      {/* Dress Up Modal popup available anywhere */}
      <DressUpModal
        isOpen={dressUpOpen}
        onClose={() => setDressUpOpen(false)}
        coins={save.coins}
        onUpdateCoins={handleUpdateCoins}
      />

      {/* Watch Video Modal popup available anywhere */}
      <WatchVideoModal
        isOpen={watchVideoOpen}
        onClose={() => setWatchVideoOpen(false)}
        coins={save.coins}
        onEarnCoins={handleEarnReward}
      />

      {/* Double Coins After Winning Any Game popup */}
      {doubleVideoPopup && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#3B1D4A]/55 px-4 py-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Watch video to double coins"
        >
          <div className="w-full max-w-md max-h-[88vh] overflow-y-auto my-auto bg-white rounded-3xl border-4 border-[#F9A8D4] p-6 text-center shadow-2xl animate-pop-in space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#FEF3C7] border-2 border-[#FCD34D] flex items-center justify-center text-3xl">
              🎥
            </div>
            <h3 className="font-display text-2xl font-bold text-[#6D28D9]">
              Watch Video to Double Coins?
            </h3>
            <p className="text-sm font-bold text-[#6E4E7D]">
              You earned +{doubleVideoPopup.base} coins for finishing {doubleVideoPopup.title}! Watch a quick video to double your reward to +{doubleVideoPopup.base * 2} coins!
            </p>
            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleWatchDoubleVideo}
                className="btn-candy w-full py-3.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-display text-lg font-bold shadow-md cursor-pointer"
              >
                🎬 Watch Video (+{doubleVideoPopup.base} extra coins)
              </button>
              <button
                type="button"
                onClick={() => setDoubleVideoPopup(null)}
                className="btn-candy w-full py-2.5 rounded-full bg-[#F5F3FF] text-[#6D28D9] font-bold text-sm cursor-pointer"
              >
                No Thanks, Keep Coins
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Room / Game Victory Celebration Modal — strictly centered, no overlapping text */}
      {victory && !doubleVideoPopup && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#3B1D4A]/50 px-4 py-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Celebration"
        >
          <ConfettiBurst active count={38} />
          <div className="relative z-10 w-full max-w-md max-h-[88vh] overflow-y-auto my-auto bg-white rounded-3xl border-4 border-[#F9A8D4] p-6 sm:p-7 text-center shadow-2xl animate-pop-in flex flex-col items-center gap-3">
            <div className="flex items-center justify-center py-1">
              <LiveLulu
                mood="dance"
                size={140}
                dressColor="#EC4899"
                hatColor="#F472B6"
                sparkles
              />
            </div>
            <h2 className="font-display text-3xl font-bold text-[#6D28D9] leading-tight">
              Wonderful!
            </h2>
            <p className="text-sm font-bold text-[#6E4E7D] leading-snug">
              {victory.title} completed successfully!
            </p>

            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#FEF3C7] border border-[#FCD34D] font-display text-xl font-bold text-[#92400E] tabular-nums">
              <span aria-hidden="true">🪙</span>
              <span>+{victory.baseCoins} Coins Earned</span>
            </div>

            <div className="w-full pt-2 flex flex-col gap-2.5">
              {victory.isFinalRoom ? (
                <button
                  type="button"
                  onClick={() => {
                    sound.playPop();
                    setVictory(null);
                    setScreen('ENDING');
                  }}
                  className="btn-candy w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-display text-xl font-bold shadow-[0_5px_0_#7E22CE] border-2 border-white cursor-pointer"
                >
                  <span>See Lulu&apos;s Surprise!</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    sound.playPop();
                    setVictory(null);
                    setActiveGame15(null);
                    setScreen('HOME');
                  }}
                  className="btn-candy w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-display text-xl font-bold shadow-[0_5px_0_#7E22CE] border-2 border-white cursor-pointer"
                >
                  <span>Back to All Games</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 100% English Info Pages Overlay */}
      {infoPage && (
        <InfoPages
          page={infoPage}
          onSelectPage={(id) => {
            sound.playPop();
            setInfoPage(id);
          }}
          onClose={() => {
            sound.playPop();
            setInfoPage(null);
          }}
        />
      )}
    </div>
  );
}
