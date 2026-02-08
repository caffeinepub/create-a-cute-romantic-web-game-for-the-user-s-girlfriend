import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Heart } from 'lucide-react';
import type { GameSettings, Difficulty } from '../App';

interface HomeScreenProps {
  onStartGame: (settings: GameSettings) => void;
}

export default function HomeScreen({ onStartGame }: HomeScreenProps) {
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');

  const handleStartGame = () => {
    onStartGame({
      girlfriendName: 'Simran',
      dedication: 'I LOVE YOU',
      difficulty,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen flex items-center justify-center">
      <Card className="w-full max-w-lg shadow-2xl border-2 border-rose-200 dark:border-rose-800 bg-white/95 dark:bg-gray-900/95 backdrop-blur">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="bg-gradient-to-br from-rose-400 to-pink-500 p-4 rounded-full shadow-lg">
              <Heart className="w-12 h-12 text-white fill-white" />
            </div>
          </div>
          <CardTitle className="text-4xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
            Memory Match
          </CardTitle>
          <CardDescription className="text-lg text-muted-foreground">
            A game made with love ❤️
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center space-y-3 py-4">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
              WELCOME SIMRAN
            </h2>
            <p className="text-2xl font-semibold text-rose-600 dark:text-rose-400 italic">
              I LOVE YOU
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="difficulty" className="text-base font-semibold">
              Difficulty
            </Label>
            <Select value={difficulty} onValueChange={(value) => setDifficulty(value as Difficulty)}>
              <SelectTrigger id="difficulty" className="text-base">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="easy">Easy (12 cards)</SelectItem>
                <SelectItem value="medium">Medium (16 cards)</SelectItem>
                <SelectItem value="hard">Hard (20 cards)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={handleStartGame}
            className="w-full text-lg py-6 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 shadow-lg"
            size="lg"
          >
            Start Game
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
