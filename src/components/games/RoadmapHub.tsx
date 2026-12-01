import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { GAMES, STATUS_LABEL } from '../../data/games';
import { FLAGS } from './flag-data';
import { Flag } from './flags';
import { cn } from '@/lib/utils';

/* Roadmap as a burst: ArenaX in the middle, three nodes wired to it with dotted lines and a message each,
   then games and country flags fly out along dotted rays. Same picture on phones, scaled down. */

const ease = [0.16, 1, 0.3, 1] as const;
const FLAG_CODES = Object.keys(FLAGS).filter((c) => c !== 'PK');

/* Official game icons, from Google Play, Riot and Valve (sources in design-assets/games/icons/SOURCES.md).
   VALORANT and League of Legends ship a bare mark, so those sit on a dark tile. */
const BARE_MARK = new Set(['valorant', 'lol']);

type Icon = { key: string; shape: 'square' | 'flag'; render: () => ReactNode };

const gameIcon = (slug: string): Icon => ({
  key: `g-${slug}`,
  shape: 'square',
  render: () => (
    <span className={cn('block h-full w-full overflow-hidden rounded-[22%] shadow-[0_6px_18px_rgba(0,0,0,0.6)]', BARE_MARK.has(slug) && 'border border-white/15 bg-[#111312] p-[16%]')}>
      <img src={`/games/icons/${slug}.webp`} alt="" className="h-full w-full object-contain" draggable={false} />
    </span>
  ),
});
/* Flags keep their own 3:2 shape */
const flagIcon = (c: string): Icon => ({
  key: `f-${c}`,
  shape: 'flag',
  render: () => (
    <span className="block aspect-[3/2] w-full overflow-hidden rounded-[3px] shadow-[0_0_0_1px_rgba(255,255,255,0.18),0_6px_18px_rgba(0,0,0,0.6)]">
      <Flag code={c} className="h-full w-full" />
    </span>
  ),
});
const GAME_SLUGS = GAMES.map((g) => g.slug);

/* Deterministic shuffle so the burst looks the same on every visit. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const RAYS = 64;

type Spot = { icon: Icon; angle: number; r: number; delay: number };

function buildSpots(): Spot[] {
  const rand = rng(7);
  const pool: Icon[] = [];
  for (let k = 0; k < 4; k++) {
    GAME_SLUGS.forEach((g) => pool.push(gameIcon(g)));
    FLAG_CODES.forEach((c) => pool.push(flagIcon(c)));
  }
  const spots: Spot[] = [];
  pool.forEach((icon, i) => {
    const ray = (i * 23) % RAYS;
    const angle = (ray / RAYS) * Math.PI * 2 + (rand() - 0.5) * 0.04;
    const r = 0.26 + rand() * 0.74;
    // Keep clear of the three labelled nodes and the hub
    const tooClose = HERO.some((h) => Math.hypot(Math.cos(angle) * r - Math.cos(h.angle) * h.r, Math.sin(angle) * r - Math.sin(h.angle) * h.r) < 0.16);
    if (!tooClose) spots.push({ icon, angle, r, delay: r * 0.7 + rand() * 0.35 });
  });
  return spots;
}

/* The three nodes that show first, each with a message, then stay labelled. */
const HERO = [
  { id: 'ff', angle: Math.PI, r: 0.6, mAngle: Math.PI, mr: 0.74, label: 'Free Fire', note: 'Squad room, 48 slots. Room ID shows after you register.', icon: gameIcon('free-fire'), live: true },
  { id: 'pk', angle: -Math.PI / 5, r: 0.62, mAngle: -Math.PI / 3, mr: 0.6, label: 'Pakistan', note: 'Live today. Entries in AX, 1 AX = 1 PKR.', icon: flagIcon('PK'), live: true },
  { id: 'pubg', angle: Math.PI / 4, r: 0.62, mAngle: Math.PI / 3, mr: 0.8, label: 'PUBG Mobile', note: 'Coming soon to ArenaX.', icon: gameIcon('pubg-mobile'), live: false },
];

function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ w: 1000, h: 560 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size] as const;
}

function Burst() {
  const reduce = useReducedMotion();
  const [ref, { w, h }] = useSize<HTMLDivElement>();
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [phase, setPhase] = useState<'idle' | 'intro' | 'burst'>(reduce ? 'burst' : 'idle');
  const spots = useMemo(buildSpots, []);

  useEffect(() => {
    if (reduce || !inView) return;
    setPhase('intro');
    const t = window.setTimeout(() => setPhase('burst'), 3200);
    return () => window.clearTimeout(t);
  }, [inView, reduce]);

  const cx = w / 2;
  const cy = h / 2;
  const rx = w / 2 - 18;
  const ry = h / 2 - 18;
  const small = w < 640;
  const base = small ? 22 : 34;
  const at = (angle: number, r: number) => ({ x: cx + Math.cos(angle) * r * rx, y: cy + Math.sin(angle) * r * ry });
  const hub = small ? 64 : 92;
  const heroSize = small ? 40 : 56;
  const heroPos = (n: (typeof HERO)[number]) => (small ? at(n.mAngle, n.mr) : at(n.angle, n.r));
  // Phones: half the icons, and none on top of the labelled nodes
  const shownSpots = small
    ? spots.filter((sp, i) => i % 2 === 0 && HERO.every((n) => Math.hypot(Math.cos(sp.angle) * sp.r - Math.cos(n.mAngle) * n.mr, Math.sin(sp.angle) * sp.r - Math.sin(n.mAngle) * n.mr) > 0.22))
    : spots;

  return (
    <div ref={ref} className="relative mx-auto aspect-[3/4] w-full max-w-6xl overflow-hidden sm:aspect-[4/3] md:aspect-[16/9]" aria-hidden="true">
      {/* Rays */}
      <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${w} ${h}`}>
        <defs>
          <radialGradient id="ax-ray-fade" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.25" stopColor="#fff" stopOpacity="1" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.15" />
          </radialGradient>
          <mask id="ax-ray-mask">
            <rect width={w} height={h} fill="url(#ax-ray-fade)" />
          </mask>
        </defs>
        <motion.g
          mask="url(#ax-ray-mask)"
          initial={false}
          animate={{ opacity: phase === 'burst' ? 1 : 0 }}
          transition={{ duration: 1.2, ease }}
        >
          {Array.from({ length: RAYS }, (_, k) => {
            const a = (k / RAYS) * Math.PI * 2;
            const p = at(a, 1.3);
            return (
              <line
                key={k}
                x1={cx}
                y1={cy}
                x2={p.x}
                y2={p.y}
                stroke={k % 8 === 0 ? '#3ECF8E' : '#C4C4C8'}
                strokeOpacity={k % 8 === 0 ? 0.55 : 0.35}
                strokeWidth="1.2"
                strokeDasharray="1.5 6"
                strokeLinecap="round"
                className={reduce ? undefined : 'ax-ray'}
              />
            );
          })}
        </motion.g>

        {/* Intro wires to the three nodes */}
        {HERO.map((n) => {
          const p = heroPos(n);
          return (
            <motion.line
              key={n.id}
              x1={cx}
              y1={cy}
              x2={p.x}
              y2={p.y}
              stroke={n.live ? '#3ECF8E' : '#EEA527'}
              strokeWidth="2"
              strokeDasharray="2 7"
              strokeLinecap="round"
              className={reduce ? undefined : 'ax-ray'}
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'idle' ? 0 : phase === 'burst' ? 0.5 : 0.9 }}
              transition={{ duration: 0.9, ease }}
            />
          );
        })}
      </svg>

      {/* Hub glow rings */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: hub * 2.6, height: hub * 2.6 }}>
        {[1, 0.78, 0.56].map((s, i) => (
          <span key={s} className={cn('absolute inset-0 m-auto rounded-full border border-[#3ECF8E]/25', !reduce && 'ax-ring')} style={{ width: `${s * 100}%`, height: `${s * 100}%`, animationDelay: `${i * 0.6}s` }} />
        ))}
      </div>

      {/* Burst icons */}
      {shownSpots.map((s, i) => {
        const p = at(s.angle, s.r);
        const size = base * (0.55 + 0.6 * s.r);
        const shown = phase === 'burst';
        return (
          <motion.div
            key={`${s.icon.key}-${i}`}
            className="absolute flex items-center justify-center"
            style={{ left: p.x - size / 2, top: p.y - size / 2, width: size, height: size }}
            initial={false}
            animate={shown ? { x: 0, y: 0, scale: 1, opacity: 1 } : { x: cx - p.x, y: cy - p.y, scale: 0.2, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 1.1, delay: reduce ? 0 : s.delay, ease }}
          >
            {s.icon.render()}
          </motion.div>
        );
      })}

      {/* The three labelled nodes */}
      {HERO.map((n, i) => {
        const p = heroPos(n);
        const a = small ? n.mAngle : n.angle;
        const onLeft = Math.cos(a) < 0;
        return (
          <motion.div
            key={n.id}
            className="absolute z-10 flex flex-col items-center"
            style={{ left: p.x - heroSize / 2, top: p.y - heroSize / 2, width: heroSize }}
            initial={false}
            animate={phase === 'idle' ? { opacity: 0, scale: 0.6 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: reduce ? 0 : 0.3 + i * 0.35, ease }}
          >
            <span className="relative block" style={{ width: heroSize, height: n.icon.shape === 'flag' ? (heroSize * 2) / 3 : heroSize }}>
              {n.live && <span className={cn('absolute -inset-1.5 border border-[#3ECF8E]/60 motion-safe:animate-pulse', n.icon.shape === 'flag' ? 'rounded-md' : 'rounded-[26%]')} />}
              {n.icon.render()}
            </span>
            <span className="mt-1.5 whitespace-nowrap text-[11px] font-semibold text-[#E4E4E7] sm:text-xs">{n.label}</span>

            {/* Message, only during the intro */}
            <AnimatePresence>
              {phase === 'intro' && (
                <motion.span
                  className={cn(
                    'absolute w-40 rounded-xl border border-white/10 bg-[#0B0D0C]/95 px-3 py-2 text-left text-[11px] leading-snug text-[#C4C4C8] shadow-2xl sm:w-56 sm:text-xs',
                    onLeft ? 'left-0' : 'right-0',
                    'bottom-full mb-3'
                  )}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.4, delay: 0.6 + i * 0.35 }}
                >
                  {n.note}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}

      {/* Hub */}
      <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2" style={{ width: hub, height: hub }}>
        <div className="absolute -inset-6 rounded-full bg-[#3ECF8E]/25 blur-2xl" />
        <div className="relative flex h-full w-full items-center justify-center rounded-[28%] border border-[#85E0BA]/50 bg-[linear-gradient(180deg,#1B2A23,#0E1412)] shadow-[0_16px_50px_rgba(62,207,142,0.35),inset_0_1px_0_rgba(255,255,255,0.12)]">
          <img src="/logo.webp" alt="" className="w-[64%] [filter:drop-shadow(0_4px_12px_rgba(62,207,142,0.45))]" />
        </div>
        <span className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-xs font-semibold text-[#F4F4F4]">ArenaX</span>
      </div>

      {/* Fade the edges into the page */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(75%_75%_at_50%_50%,transparent_60%,#0F0F10)]" />
    </div>
  );
}

const REGIONS = ['Middle East', 'South Asia', 'Southeast Asia', 'Africa', 'Europe', 'Americas'];

export default function RoadmapHub() {
  const live = GAMES.filter((g) => g.status === 'live').map((g) => g.name);
  const soon = GAMES.filter((g) => g.status === 'soon').map((g) => g.name);
  const planned = GAMES.filter((g) => g.status === 'planned').map((g) => g.short);
  const rows = [
    { label: 'Live now', dot: 'bg-[#3ECF8E]', items: [...live, 'Pakistan'] },
    { label: STATUS_LABEL.soon, dot: 'bg-[#EEA527]', items: soon },
    { label: STATUS_LABEL.planned, dot: 'bg-[#6C6C74]', items: [...planned, ...REGIONS] },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-[#0F0F10] px-5 py-20 text-[#F4F4F4] sm:px-6 md:py-28" aria-labelledby="games-roadmap-title">
      <div className="mx-auto max-w-3xl text-center">
        <h2 id="games-roadmap-title" className="text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-[3.4rem]">Roadmap</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#C4C4C8] md:text-lg">
          One ArenaX app in the middle. More games and more countries plug into it. Free Fire in Pakistan is live today, and the rest is what we are building next.
        </p>
      </div>

      <div className="mt-8 md:mt-10">
        <Burst />
      </div>

      {/* The same roadmap as text, for reading and for screen readers */}
      <dl className="mx-auto mt-6 grid max-w-5xl gap-6 border-t border-white/10 pt-8 md:grid-cols-3">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="flex items-center gap-2 text-sm font-semibold text-[#F4F4F4]">
              <span className={cn('h-2 w-2 rounded-full', row.dot)} aria-hidden="true" />
              {row.label}
            </dt>
            <dd className="mt-2 text-[15px] leading-relaxed text-[#9A9AA2]">{row.items.join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
