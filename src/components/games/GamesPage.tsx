import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Monitor, Plus, Smartphone } from 'lucide-react';
import { SEO } from '../SEO';
import { seoFor } from '../../data/seo';
import { GAMES, STATUS_LABEL } from '../../data/games';
import { suggestGameUrl } from './links';
import WorldwideSection from './WorldwideSection';
import RoadmapHub from './RoadmapHub';
import { cn } from '@/lib/utils';

const ease = [0.16, 1, 0.3, 1] as const;

/* Curved coverflow that wraps around: the selected game faces you, the others turn away on both sides. */
const N = GAMES.length;
const wrap = (i: number) => ((i % N) + N) % N;
function Coverflow({ active, onPick }: { active: number; onPick: (i: number) => void }) {
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1000);
  // The active index from the previous render, used to spot cards that wrap from one end to the other
  const [last, setLast] = useState(active);
  useEffect(() => { setLast(active); }, [active]);
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const mobile = width < 640;
  const cardW = mobile ? 180 : 250;
  const cardH = Math.round(cardW * 1.38);
  const spacing = mobile ? cardW * 0.62 : cardW * 0.78;

  return (
    <div
      ref={stage}
      className="relative mx-auto w-full select-none outline-none [perspective:1200px]"
      style={{ height: cardH + 40 }}
      role="group"
      aria-roledescription="carousel"
      aria-label="Games"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); onPick(wrap(active + 1)); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); onPick(wrap(active - 1)); }
      }}
    >
      <motion.div
        className="absolute inset-0 cursor-grab [transform-style:preserve-3d] active:cursor-grabbing"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.12}
        onDragEnd={(_, info) => {
          if (info.offset.x < -40) onPick(wrap(active + 1));
          else if (info.offset.x > 40) onPick(wrap(active - 1));
        }}
      >
        {GAMES.map((g, i) => {
          let d = wrap(i - active);
          if (d > N / 2) d -= N;
          const ad = Math.abs(d);
          // A card that wraps from one end to the other jumps instead of flying across the middle
          let dLast = wrap(i - last);
          if (dLast > N / 2) dLast -= N;
          const jumped = Math.abs(dLast - d) > 2;
          const hidden = ad > (mobile ? 2 : 3);
          const live = g.status === 'live';
          return (
            <motion.button
              key={g.slug}
              type="button"
              onClick={() => onPick(i)}
              tabIndex={-1}
              aria-label={`${g.name}, ${STATUS_LABEL[g.status]}`}
              aria-current={d === 0}
              className="absolute left-1/2 top-5 overflow-hidden rounded-3xl border border-white/10 bg-[#161616] text-left shadow-[0_40px_70px_-30px_rgba(0,0,0,0.95)]"
              style={{ width: cardW, height: cardH, marginLeft: -cardW / 2, zIndex: 20 - ad, pointerEvents: hidden ? 'none' : 'auto' }}
              initial={false}
              animate={{
                x: d * spacing,
                z: -ad * 140,
                rotateY: Math.max(-55, Math.min(55, -d * 32)),
                scale: d === 0 ? 1 : 0.9,
                opacity: hidden ? 0 : 1,
                filter: d === 0 ? 'brightness(1)' : `brightness(${Math.max(0.35, 0.7 - (ad - 1) * 0.15)})`,
              }}
              transition={reduce || jumped ? { duration: 0 } : { type: 'spring', stiffness: 160, damping: 24 }}
            >
              <img src={g.cover} alt="" draggable={false} loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: g.coverPosition ?? '50% 50%' }} />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(10,10,11,0.95))]" />
              <span className={cn('absolute left-3 top-3 rounded-md px-2 py-1 text-[11px] font-semibold', live ? 'bg-[#3ECF8E] text-[#06170F]' : 'bg-black/70 text-[#C4C4C8] backdrop-blur')}>
                {STATUS_LABEL[g.status]}
              </span>
              <div className="absolute inset-x-4 bottom-4">
                {g.logo ? (
                  <img src={g.logo} alt="" draggable={false} className="max-h-14 max-w-[80%] object-contain object-left [filter:drop-shadow(0_4px_10px_rgba(0,0,0,0.8))]" />
                ) : (
                  <span className="block text-3xl font-bold leading-none tracking-[-0.04em] text-[#F4F4F4]">{g.name}</span>
                )}
              </div>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}

export default function GamesPage() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const g = GAMES[active];
  const live = g.status === 'live';
  const PlatformIcon = g.platform === 'PC' ? Monitor : Smartphone;

  return (
    <>
      <SEO {...seoFor('/games')} />

      <section className="relative isolate overflow-hidden bg-[#0B0D0C] px-5 pb-20 pt-28 text-[#F4F4F4] md:pt-36" aria-labelledby="games-title">
        {/* The selected game's art, blurred behind everything */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <AnimatePresence initial={false}>
            <motion.img
              key={g.cover}
              src={g.cover}
              alt=""
              className="absolute inset-0 h-full w-full scale-110 object-cover [filter:blur(28px)_saturate(0.9)_brightness(0.35)]"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.6 }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,13,12,0.55),rgba(11,13,12,0.7)_60%,#0F0F10)]" />
          <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(60%_60%_at_50%_40%,black,transparent)]" />
        </div>

        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="ag-crumb">
            <Link to="/">ArenaX</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Roadmap</span>
          </nav>
          <h1 id="games-title" className="mt-4 text-[2.7rem] leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[3.9rem]">
            <span className="font-medium text-[#F4F4F4]/55">Games on</span>{' '}
            <span className="bg-[linear-gradient(100deg,#1FA36A,#3ECF8E_30%,#C8FFE3_50%,#3ECF8E_70%,#1FA36A)] bg-clip-text font-extrabold text-transparent [filter:drop-shadow(0_0_24px_rgba(62,207,142,0.35))]">ArenaX</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C4C4C8] md:text-lg">
            Free Fire is the only game on ArenaX right now. The others are games we plan to add.
          </p>
        </div>

        <div className="mt-10">
          <Coverflow active={active} onPick={setActive} />
        </div>

        {/* The selected game: name, status and one line, nothing else */}
        <div className="mx-auto mt-6 max-w-xl text-center" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={g.slug} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.3, ease }}>
              <h2 className="text-3xl font-bold leading-[1.05] tracking-[-0.04em] md:text-[2.6rem]">{g.name}</h2>
              <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 whitespace-nowrap text-sm text-[#9A9AA2]">
                <span className={live ? 'font-semibold text-[#3ECF8E]' : 'font-semibold text-[#EEA527]'}>{STATUS_LABEL[g.status]}</span>
                <span aria-hidden="true">·</span>
                <PlatformIcon size={14} aria-hidden="true" /> {g.platform}
                <span aria-hidden="true">·</span>
                {g.publisher}
              </p>
              <p className="mt-3 text-[15px] text-[#C4C4C8]">{live ? 'Bermuda Battle Royale and Clash Squad tournaments run in the ArenaX app today.' : `Not on ArenaX yet. Modes we would run: ${g.modes.join(', ')}.`}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <WorldwideSection />

      <RoadmapHub />

      <section className="relative isolate bg-[#0F0F10] px-5 py-20 text-[#F4F4F4] sm:px-6 md:py-28" aria-labelledby="games-suggest-title">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(60%_60%_at_50%_40%,black,transparent)]" aria-hidden="true" />
        <div className="mx-auto flex max-w-4xl flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="games-suggest-title" className="text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-[3.4rem]"><span className="font-medium text-[#F4F4F4]/55">Suggest</span> a game</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C4C4C8] md:text-lg">Tell us on WhatsApp which game your squad plays.</p>
          </div>
          <a className="ag-btn" href={suggestGameUrl()} target="_blank" rel="noopener noreferrer"><Plus size={18} /> Message us on WhatsApp</a>
        </div>
        <p className="mx-auto mt-12 max-w-4xl text-xs leading-relaxed text-[#6C6C74]">
          Game names, logos and artwork are trademarks of their respective owners (Garena, Krafton, Tencent Games, Activision, Riot Games and Valve).
          ArenaX is an independent platform and is not affiliated with, endorsed or sponsored by any of these publishers.
          Titles marked “Coming soon” or “Planned” are not yet available on ArenaX.
        </p>
      </section>
    </>
  );
}
