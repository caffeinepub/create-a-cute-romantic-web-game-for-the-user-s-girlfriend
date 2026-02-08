import { useState } from 'react';
import HomeScreen from './screens/HomeScreen';
import GameScreen from './screens/GameScreen';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface GameSettings {
  girlfriendName: string;
  dedication: string;
  difficulty: Difficulty;
}

function App() {
  const [gameSettings, setGameSettings] = useState<GameSettings | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleStartGame = (settings: GameSettings) => {
    setGameSettings(settings);
    setIsPlaying(true);
  };

  const handleBackToHome = () => {
    setIsPlaying(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 dark:from-rose-950 dark:via-pink-950 dark:to-orange-950 relative overflow-hidden">
      {/* Background image overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20 dark:opacity-10"
        style={{ backgroundImage: 'url(/assets/generated/romantic-bg.dim_1920x1080.png)' }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        {!isPlaying ? (
          <HomeScreen onStartGame={handleStartGame} />
        ) : (
          <GameScreen settings={gameSettings!} onBackToHome={handleBackToHome} />
        )}
      </div>
    </div>
  );
}

export default App;
