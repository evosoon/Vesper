import { getAvatarColor } from '@/lib/utils/constants';
import { cn } from '@/lib/utils/cn';

interface LetterAvatarProps {
  name: string;
  size?: number;
  className?: string;
}

export function LetterAvatar({ name, size = 32, className }: LetterAvatarProps) {
  const color = getAvatarColor(name);
  const letter = name.charAt(0).toUpperCase();
  const fontSize = Math.round(size * 0.42);
  const radius = Math.round(size * 0.5);

  return (
    <div
      className={cn('grid flex-shrink-0 place-items-center font-bold text-white', className)}
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background: `linear-gradient(135deg, ${color}, ${color}dd)`,
        fontSize,
      }}
    >
      {letter}
    </div>
  );
}
