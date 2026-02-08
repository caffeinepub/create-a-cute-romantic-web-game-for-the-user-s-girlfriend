import { Card } from '@/components/ui/card';
import { Heart, Star, Sparkles, Flower2 } from 'lucide-react';
import type { CardType } from '../../game/memoryGame';

interface CardTileProps {
  card: CardType;
  isFlipped: boolean;
  isMatched: boolean;
  isDisabled: boolean;
  onClick: () => void;
}

const iconMap = {
  heart: Heart,
  star: Star,
  sparkles: Sparkles,
  flower: Flower2,
};

const colorMap = {
  heart: 'text-rose-500',
  star: 'text-amber-500',
  sparkles: 'text-pink-500',
  flower: 'text-orange-500',
};

export default function CardTile({ card, isFlipped, isMatched, isDisabled, onClick }: CardTileProps) {
  const Icon = iconMap[card.icon];
  const colorClass = colorMap[card.icon];

  return (
    <Card
      onClick={isDisabled || isFlipped ? undefined : onClick}
      className={`
        aspect-square cursor-pointer transition-all duration-300 transform
        ${isFlipped ? 'scale-105' : 'scale-100 hover:scale-105'}
        ${isMatched ? 'opacity-60 scale-95' : ''}
        ${isDisabled && !isFlipped ? 'cursor-not-allowed opacity-50' : ''}
        ${!isFlipped && !isDisabled ? 'hover:shadow-xl' : ''}
        border-2 overflow-hidden
        ${isFlipped ? 'border-rose-300 dark:border-rose-700 bg-gradient-to-br from-white to-rose-50 dark:from-gray-800 dark:to-rose-950' : 'border-rose-200 dark:border-rose-800'}
      `}
    >
      <div className="w-full h-full flex items-center justify-center p-2">
        {isFlipped ? (
          <Icon className={`w-12 h-12 md:w-16 md:h-16 ${colorClass} ${isMatched ? 'animate-pulse' : ''}`} />
        ) : (
          <div
            className="w-full h-full bg-cover bg-center rounded"
            style={{ backgroundImage: 'url(/assets/generated/card-back.dim_512x512.png)' }}
          />
        )}
      </div>
    </Card>
  );
}
