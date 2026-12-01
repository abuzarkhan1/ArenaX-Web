import type { ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BatteryFull, Signal, Wifi } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Front-on Android phone: frame, side buttons, status bar with punch-hole camera, screen area, gesture bar.
 *  The screen area keeps the 600x1295 ratio of the app screenshots in public/app. */
export function AndroidPhone({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('relative rounded-[2rem] border border-white/15 bg-[#0B0B0C] p-[5px] shadow-[0_50px_90px_-30px_rgba(0,0,0,0.95),0_0_0_1px_rgba(62,207,142,0.08)]', className)}>
      <span className="absolute -right-[3px] top-[22%] h-12 w-[3px] rounded-r bg-[#2A2A2E]" aria-hidden="true" />
      <span className="absolute -right-[3px] top-[36%] h-8 w-[3px] rounded-r bg-[#2A2A2E]" aria-hidden="true" />
      <div className="overflow-hidden rounded-[1.7rem] bg-[#161616]">
        <div className="relative flex h-6 items-center justify-between px-4 text-[10px] font-semibold text-[#E8E8EA]" aria-hidden="true">
          <span>9:41</span>
          <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black ring-1 ring-white/10" />
          <span className="flex items-center gap-1"><Signal size={10} strokeWidth={2.5} /><Wifi size={10} strokeWidth={2.5} /><BatteryFull size={12} strokeWidth={2} /></span>
        </div>
        <div className="relative aspect-[600/1295] w-full">{children}</div>
        <div className="flex h-4 items-center justify-center" aria-hidden="true">
          <span className="h-1 w-16 rounded-full bg-white/40" />
        </div>
      </div>
    </div>
  );
}

/** App screenshot that cross-fades when `src` changes. Use inside AndroidPhone. */
export function FadingScreen({ src, alt }: { src: string; alt: string }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence initial={false}>
      <motion.img
        key={src}
        src={src}
        alt={alt}
        width={600}
        height={1295}
        className="absolute inset-0 h-full w-full object-contain"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={reduce ? undefined : { opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      />
    </AnimatePresence>
  );
}

export default AndroidPhone;
