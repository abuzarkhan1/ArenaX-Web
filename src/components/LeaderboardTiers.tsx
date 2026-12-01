import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// `fit` evens out the artwork: grandmaster.png fills its canvas, the others have padding.
const TIERS = [
  { name: 'Bronze', min: 0, badge: 'bronze', fit: 1 },
  { name: 'Silver', min: 1000, badge: 'silver', fit: 1 },
  { name: 'Gold', min: 2000, badge: 'gold', fit: 1.1 },
  { name: 'Platinum', min: 3200, badge: 'platinum', fit: 1 },
  { name: 'Diamond', min: 4600, badge: 'diamond', fit: 1 },
  { name: 'Heroic', min: 6200, badge: 'heroic', fit: 1 },
  { name: 'Master', min: 8000, badge: 'master', fit: 1 },
  { name: 'Grandmaster', min: 10000, badge: 'grandmaster', fit: 0.62 },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function LeaderboardTiers() {
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1000);
  const [selected, setSelected] = useState(5);
  const tier = TIERS[selected];
  const next = TIERS[selected + 1];

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const go = (dir: number) => setSelected((s) => Math.min(TIERS.length - 1, Math.max(0, s + dir)));

  // Arc geometry scales with the stage width
  const mobile = width < 640;
  const badge = mobile ? 150 : 210;
  const spacing = mobile ? width * 0.3 : Math.min(190, width / 6.4);
  const drop = mobile ? 26 : 34;

  return (
    <section id="ranks" className="relative isolate overflow-hidden px-5 py-20 text-[#F4F4F4] sm:px-6 md:py-28" aria-labelledby="ranks-title">
      <div className="mx-auto max-w-2xl text-center">
        <h2 id="ranks-title" className="text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-[3.4rem]">
          <span className="font-medium text-[#F4F4F4]/55">Eight</span> ranks
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#C4C4C8] md:text-lg">Bronze to Grandmaster. Pick one to see the points it starts at.</p>
      </div>

      <div
        ref={stage}
        className="relative mx-auto mt-6 max-w-6xl select-none outline-none"
        role="group"
        aria-roledescription="carousel"
        aria-label="Rank emblems"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
        }}
      >
        {/* Glow behind the selected badge */}
        <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(238,165,39,0.2),transparent_65%)] md:h-[380px] md:w-[380px]" aria-hidden="true" />

        <motion.div
          className="relative cursor-grab active:cursor-grabbing"
          style={{ height: badge + drop * 4 }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          onDragEnd={(_, info) => {
            if (info.offset.x < -40) go(1);
            else if (info.offset.x > 40) go(-1);
          }}
        >
          {TIERS.map((t, i) => {
            const d = i - selected;
            const ad = Math.abs(d);
            const hidden = ad > (mobile ? 2 : 3);
            return (
              <motion.button
                key={t.name}
                type="button"
                aria-label={`${t.name}, ${t.min.toLocaleString()} points`}
                aria-current={d === 0}
                tabIndex={-1}
                onClick={() => setSelected(i)}
                className="absolute left-1/2 top-0 rounded-full"
                style={{ width: badge, height: badge, marginLeft: -badge / 2, zIndex: 10 - ad, pointerEvents: hidden ? 'none' : 'auto' }}
                initial={false}
                animate={{
                  x: d * spacing,
                  y: ad * ad * drop * 0.55 + ad * drop * 0.6,
                  scale: d === 0 ? 1 : Math.max(0.38, 0.62 - (ad - 1) * 0.1),
                  opacity: hidden ? 0 : d === 0 ? 1 : Math.max(0.25, 0.75 - (ad - 1) * 0.22),
                  filter: d === 0 ? 'grayscale(0) brightness(1)' : 'grayscale(0.5) brightness(0.7)',
                }}
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 170, damping: 24 }}
              >
                <img
                  src={`/ranks/refreshed/${t.badge}.png`}
                  alt=""
                  width={badge}
                  height={badge}
                  draggable={false}
                  loading="lazy"
                  className="h-full w-full object-contain [filter:drop-shadow(0_18px_24px_rgba(0,0,0,0.6))]"
                  style={{ transform: `scale(${t.fit * 1.45})` }}
                />
              </motion.button>
            );
          })}
        </motion.div>

        {/* Name, points and the next rank */}
        <div className="relative -mt-4 flex items-center justify-center gap-4 md:-mt-2 md:gap-8">
          <button type="button" onClick={() => go(-1)} disabled={selected === 0} aria-label="Previous rank" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-[#F4F4F4] transition hover:border-[#3ECF8E] hover:text-[#3ECF8E] disabled:opacity-30 disabled:hover:border-white/15 disabled:hover:text-[#F4F4F4]">
            <ChevronLeft size={20} />
          </button>
          <div className="w-[210px] text-center sm:w-[300px] md:w-[360px]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={tier.name}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease }}
              >
                <p className="flex items-center justify-center gap-2 text-sm font-medium text-[#C4C4C8]"><span className="h-1.5 w-1.5 rounded-full bg-[#EEA527]" aria-hidden="true" />Rank {selected + 1} of {TIERS.length}</p>
                <h3 className="mt-2 text-[2.4rem] font-bold leading-none tracking-[-0.04em] text-[#F4F4F4] sm:text-5xl md:text-[3.4rem]">{tier.name}</h3>
                <p className="mt-3 bg-gradient-to-r from-[#FFE08A] to-[#EEA527] bg-clip-text text-xl font-semibold tracking-[-0.02em] text-transparent">{tier.min.toLocaleString()}+ points</p>
                <p className="mt-2 text-sm text-[#9A9AA2]">
                  {next ? `Next: ${next.name} at ${next.min.toLocaleString()} points` : 'The top rank'}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
          <button type="button" onClick={() => go(1)} disabled={selected === TIERS.length - 1} aria-label="Next rank" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-[#F4F4F4] transition hover:border-[#3ECF8E] hover:text-[#3ECF8E] disabled:opacity-30 disabled:hover:border-white/15 disabled:hover:text-[#F4F4F4]">
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Ladder: every rank in order, tap to jump */}
        <div className="relative mx-auto mt-10 flex max-w-3xl gap-1.5" role="tablist" aria-label="All ranks">
          {TIERS.map((t, i) => (
            <button key={t.name} type="button" role="tab" aria-selected={selected === i} aria-label={t.name} onClick={() => setSelected(i)} className="group flex-1 py-2">
              <span className={`block h-1 rounded-full transition-colors ${i <= selected ? 'bg-[#EEA527]' : 'bg-white/10 group-hover:bg-white/25'}`} />
              <span className={`mt-2 hidden text-xs font-medium transition-colors md:block ${i === selected ? 'text-[#F4F4F4]' : 'text-[#6C6C74]'}`}>{t.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
