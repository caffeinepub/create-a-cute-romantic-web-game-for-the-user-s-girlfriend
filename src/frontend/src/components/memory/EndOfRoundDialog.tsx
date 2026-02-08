import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Heart, Trophy, RotateCcw, Home } from 'lucide-react';

interface EndOfRoundDialogProps {
  open: boolean;
  onClose: () => void;
  moves: number;
  time: number;
  isNewBestTime: boolean;
  onRestart: () => void;
  onHome: () => void;
}

export default function EndOfRoundDialog({
  open,
  onClose,
  moves,
  time,
  isNewBestTime,
  onRestart,
  onHome,
}: EndOfRoundDialogProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-gradient-to-br from-white to-rose-50 dark:from-gray-900 dark:to-rose-950 border-2 border-rose-300 dark:border-rose-700">
        <DialogHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="bg-gradient-to-br from-rose-400 to-pink-500 p-4 rounded-full shadow-lg animate-pulse">
              <Heart className="w-12 h-12 text-white fill-white" />
            </div>
          </div>
          <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
            Congratulations! 🎉
          </DialogTitle>
          <DialogDescription className="text-2xl font-semibold text-rose-600 dark:text-rose-400 leading-relaxed">
            I LOVE YOU
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 py-4">
          <div className="flex justify-between items-center p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
            <span className="text-sm font-medium">Moves:</span>
            <span className="text-lg font-bold text-rose-500">{moves}</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
            <span className="text-sm font-medium">Time:</span>
            <span className="text-lg font-bold text-rose-500">{formatTime(time)}</span>
          </div>
          {isNewBestTime && (
            <div className="flex items-center justify-center gap-2 p-3 bg-gradient-to-r from-amber-100 to-yellow-100 dark:from-amber-900 dark:to-yellow-900 rounded-lg">
              <Trophy className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <span className="text-sm font-bold text-amber-700 dark:text-amber-300">New Best Time!</span>
            </div>
          )}
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button
            onClick={onRestart}
            className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Play Again
          </Button>
          <Button onClick={onHome} variant="outline" className="w-full">
            <Home className="w-4 h-4 mr-2" />
            Home
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
