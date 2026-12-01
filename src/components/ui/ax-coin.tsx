import { cn } from '@/lib/utils';

/** The AX coin, the app's currency mark. Decorative. Pass `small` for coins under about 32px. */
export function AxCoin({ className, small }: { className?: string; small?: boolean }) {
  return (
    <img
      src={small ? '/art/ax-coin-sm.webp' : '/art/ax-coin.webp'}
      alt=""
      aria-hidden="true"
      width={small ? 64 : 256}
      height={small ? 64 : 256}
      draggable={false}
      className={cn('inline-block shrink-0 select-none object-contain [filter:drop-shadow(0_4px_10px_rgba(238,165,39,0.35))]', className)}
    />
  );
}
