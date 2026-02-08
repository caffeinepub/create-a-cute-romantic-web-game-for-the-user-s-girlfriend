import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Heart, Pause, Play, RotateCcw, Home, Volume2, VolumeX } from 'lucide-react';
import type { GameSettings } from '../App';
import { generateDeck, type CardType } from '../game/memoryGame';
import CardTile from '../components/memory/CardTile';
import EndOfRoundDialog from '../components/memory/EndOfRoundDialog';
import { useGameTimer } from '../hooks/useGameTimer';
import { useSound } from '../hooks/useSound';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface GameScreenProps {
  settings: GameSettings;
  onBackToHome: () => void;
}

export default function GameScreen({ settings, onBackToHome }: GameScreenProps) {
  const [cards, setCards] = useState<CardType[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<Set<number>>(new Set());
  const [moves, setMoves] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [showEndDialog, setShowEndDialog] = useState(false);
  
  const { elapsedTime, start, pause, resume, reset } = useGameTimer();
  const { soundEnabled, toggleSound } = useSound();
  const [bestTimes, setBestTimes] = useLocalStorage<Record<string, number>>('memory-match-best-times', {});

  // Initialize game
  useEffect(() => {
    const deck = generateDeck(settings.difficulty);
    setCards(deck);
    start();
  }, [settings.difficulty, start]);

  const handleCardClick = useCallback((index: number) => {
    if (isPaused || isLocked || flippedIndices.includes(index) || matchedPairs.has(cards[index].id)) {
      return;
    }

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setIsLocked(true);
      setMoves((m) => m + 1);

      const [first, second] = newFlipped;
      if (cards[first].id === cards[second].id) {
        // Match found
        setMatchedPairs((prev) => new Set([...prev, cards[first].id]));
        setFlippedIndices([]);
        setIsLocked(false);

        // Check if game is complete
        if (matchedPairs.size + 1 === cards.length / 2) {
          pause();
          
          // Update best time
          const currentBestTime = bestTimes[settings.difficulty];
          if (!currentBestTime || elapsedTime < currentBestTime) {
            setBestTimes({ ...bestTimes, [settings.difficulty]: elapsedTime });
          }
          
          setTimeout(() => setShowEndDialog(true), 500);
        }
      } else {
        // No match
        setTimeout(() => {
          setFlippedIndices([]);
          setIsLocked(false);
        }, 1000);
      }
    }
  }, [isPaused, isLocked, flippedIndices, matchedPairs, cards, elapsedTime, bestTimes, settings.difficulty, pause, setBestTimes]);

  const handlePauseToggle = () => {
    if (isPaused) {
      resume();
    } else {
      pause();
    }
    setIsPaused(!isPaused);
  };

  const handleRestart = () => {
    const deck = generateDeck(settings.difficulty);
    setCards(deck);
    setFlippedIndices([]);
    setMatchedPairs(new Set());
    setMoves(0);
    setIsPaused(false);
    setIsLocked(false);
    setShowEndDialog(false);
    reset();
    start();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const gridCols = settings.difficulty === 'easy' ? 'grid-cols-3' : settings.difficulty === 'medium' ? 'grid-cols-4' : 'grid-cols-5';

  return (
    <div className="container mx-auto px-4 py-6 min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <Card className="bg-white/95 dark:bg-gray-900/95 backdrop-blur border-2 border-rose-200 dark:border-rose-800 shadow-xl">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1">
                <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent flex items-center gap-2">
                  <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
                  For Simran
                </h1>
                <p className="text-sm md:text-base text-muted-foreground mt-1 italic">
                  "I LOVE YOU"
                </p>
              </div>
              
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <Label htmlFor="sound-toggle" className="text-sm">Sound</Label>
                  <Switch
                    id="sound-toggle"
                    checked={soundEnabled}
                    onCheckedChange={toggleSound}
                  />
                  {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </div>
                
                <Button variant="outline" size="sm" onClick={handlePauseToggle}>
                  {isPaused ? <Play className="w-4 h-4 mr-2" /> : <Pause className="w-4 h-4 mr-2" />}
                  {isPaused ? 'Resume' : 'Pause'}
                </Button>
                
                <Button variant="outline" size="sm" onClick={handleRestart}>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Restart
                </Button>
                
                <Button variant="outline" size="sm" onClick={onBackToHome}>
                  <Home className="w-4 h-4 mr-2" />
                  Home
                </Button>
              </div>
            </div>
            
            {/* Stats */}
            <div className="flex flex-wrap gap-6 mt-4 pt-4 border-t border-border">
              <div>
                <p className="text-xs text-muted-foreground">Moves</p>
                <p className="text-xl font-bold text-rose-500">{moves}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Time</p>
                <p className="text-xl font-bold text-rose-500">{formatTime(elapsedTime)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Pairs Found</p>
                <p className="text-xl font-bold text-rose-500">{matchedPairs.size} / {cards.length / 2}</p>
              </div>
              {bestTimes[settings.difficulty] && (
                <div>
                  <p className="text-xs text-muted-foreground">Best Time</p>
                  <p className="text-xl font-bold text-amber-500">{formatTime(bestTimes[settings.difficulty])}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Game Grid */}
      <div className={`grid ${gridCols} gap-3 md:gap-4 max-w-4xl mx-auto`}>
        {cards.map((card, index) => (
          <CardTile
            key={index}
            card={card}
            isFlipped={flippedIndices.includes(index) || matchedPairs.has(card.id)}
            isMatched={matchedPairs.has(card.id)}
            isDisabled={isPaused || isLocked}
            onClick={() => handleCardClick(index)}
          />
        ))}
      </div>

      {/* Pause Overlay */}
      {isPaused && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <Card className="bg-white dark:bg-gray-900 p-8 shadow-2xl">
            <CardContent className="text-center space-y-4">
              <Pause className="w-16 h-16 mx-auto text-rose-500" />
              <h2 className="text-2xl font-bold">Game Paused</h2>
              <Button onClick={handlePauseToggle} size="lg" className="bg-gradient-to-r from-rose-500 to-pink-500">
                <Play className="w-4 h-4 mr-2" />
                Resume
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* End of Round Dialog */}
      <EndOfRoundDialog
        open={showEndDialog}
        onClose={() => setShowEndDialog(false)}
        moves={moves}
        time={elapsedTime}
        isNewBestTime={!bestTimes[settings.difficulty] || elapsedTime < bestTimes[settings.difficulty]}
        onRestart={handleRestart}
        onHome={onBackToHome}
      />
    </div>
  );
}
