import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

const ease = [0.16, 1, 0.3, 1] as const;

type Char = { src: string; w: number; h: number };
const C = {
  kelly: { src: '/art/char-kelly.webp', w: 417, h: 695 },
  k: { src: '/art/char-k.webp', w: 419, h: 692 },
  alok: { src: '/art/char-alok.webp', w: 324, h: 741 },
  moco: { src: '/art/char-moco.webp', w: 337, h: 732 },
  hayato: { src: '/art/char-hayato-yagami.webp', w: 325, h: 709 },
  orion: { src: '/art/char-orion.webp', w: 463, h: 788 },
  wukong: { src: '/art/char-wukong.webp', w: 531, h: 726 },
} satisfies Record<string, Char>;

const BERMUDA = {
  solo: { label: 'Solo', squad: [C.kelly], text: 'No teammates. Forty-eight players in one custom room.', stats: [['Team size', '1'], ['Teams', '48'], ['Players', '48']] },
  duo: { label: 'Duo', squad: [C.k, C.kelly], text: 'Teams of two. Twenty-four duos share one 48-player custom room.', stats: [['Team size', '2'], ['Teams', '24'], ['Players', '48']] },
  squad: { label: 'Squad', squad: [C.alok, C.k, C.kelly, C.moco], text: 'Teams of four. Twelve squads share one 48-player custom room.', stats: [['Team size', '4'], ['Teams', '12'], ['Players', '48']] },
} as const;
type BermudaKey = keyof typeof BERMUDA;

const CLASH = {
  squad: [C.hayato, C.orion, C.wukong, C.alok],
  text: 'Your squad of four against one other squad, played over several rounds.',
  stats: [['Team size', '4'], ['Teams', '2'], ['Players', '8']] as const,
};

/* Characters standing side by side. Each one sits in a narrow slot and overflows it, so the line-up has a predictable width
   and the characters overlap. They rise in when the line-up changes. */
const SIZES = {
  big: { h: 'h-[230px] sm:h-[300px] md:h-[340px] lg:h-[400px]', slot: 'w-[64px] sm:w-[84px] md:w-[96px] lg:w-[110px]' },
  small: { h: 'h-[150px] sm:h-[170px] md:h-[200px]', slot: 'w-[46px] sm:w-[50px] md:w-[56px]' },
};

function LineUp({ chars, id, enemy, size = 'big' }: { chars: readonly Char[]; id: string; enemy?: boolean; size?: keyof typeof SIZES }) {
  const reduce = useReducedMotion();
  const z = SIZES[size];
  return (
    <div className={cn('flex items-end justify-center px-10', z.h)}>
      <AnimatePresence mode="popLayout" initial={false}>
        {chars.map((c, i) => (
          <motion.div
            key={`${id}-${c.src}`}
            className={cn('relative h-full shrink-0', z.slot)}
            style={{ zIndex: 10 - Math.round(Math.abs(i - (chars.length - 1) / 2) * 2) }}
            initial={reduce ? false : { opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: 40 }}
            transition={{ duration: 0.55, delay: reduce ? 0 : i * 0.07, ease }}
          >
            <img
              src={c.src}
              alt=""
              width={c.w}
              height={c.h}
              loading="lazy"
              draggable={false}
              className={cn(
                'absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 select-none',
                enemy ? '-scale-x-100 opacity-80 [filter:brightness(0)_drop-shadow(0_0_1px_rgba(239,68,68,0.9))]' : '[filter:drop-shadow(0_24px_30px_rgba(0,0,0,0.7))]'
              )}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function Stats({ stats }: { stats: readonly (readonly [string, string])[] }) {
  return (
    <dl className="mt-6 grid w-full max-w-md grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-[#161616]/85 backdrop-blur">
      {stats.map(([k, v]) => (
        <div key={k} className="px-3 py-3 sm:px-4">
          <dt className="text-[13px] font-medium text-[#8A8A92]">{k}</dt>
          <dd className="mt-1.5 text-3xl font-semibold leading-none tracking-[-0.03em] text-[#F4F4F4]">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

type Mode = 'bermuda' | 'clash';

export default function TournamentModes() {
  const reduce = useReducedMotion();
  // Bermuda and Clash Squad switch on their own every few seconds while the panel is on screen,
  // with a filling line under the active tab. A click switches straight away. Hovering pauses it.
  const MODE_MS = 7000;
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { amount: 0.5 });
  const [mode, setModeState] = useState<Mode>('bermuda');
  const [format, setFormat] = useState<BermudaKey>('squad');
  const [paused, setPaused] = useState(false);
  const [round, setRound] = useState(0); // restarts the timer and the line after a click
  const running = inView && !paused && !reduce;
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setModeState((m) => (m === 'bermuda' ? 'clash' : 'bermuda')), MODE_MS);
    return () => window.clearTimeout(t);
  }, [mode, running, round]);
  const setMode = (m: Mode) => { setModeState(m); setRound((r) => r + 1); };
  const b = BERMUDA[format];

  return (
    <section id="tournaments" className="relative isolate scroll-mt-20 px-5 pb-20 pt-20 text-[#F4F4F4] sm:px-6 md:pb-28 md:pt-28" aria-labelledby="competition-title">
      <div className="mx-auto max-w-6xl">
        <h2 id="competition-title" className="text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-[3.4rem]">
          <span className="font-medium text-[#F4F4F4]/55">Match</span> formats
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C4C4C8] md:text-lg">Every match in the app lists its entry fee, prize pool, start time and open slots before you register.</p>
      </div>

      {/* Mode select, in the spirit of the game's lobby */}
      <div
        ref={stage}
        className="relative isolate mx-auto mt-10 w-full max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-[#0B0D0C]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
          {/* Below desktop width the art is zoomed so the game logo in its corner stays out of view */}
          <div className="absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
            <div className="absolute inset-0 origin-[75%_85%] scale-[1.3] lg:scale-100">
              <AnimatePresence initial={false}>
                <motion.img
                  key={mode}
                  src={mode === 'bermuda' ? '/art/bg-bermuda.webp' : '/art/bg-clash.webp'}
                  alt=""
                  loading="lazy"
                  className={cn('absolute inset-0 h-full w-full object-cover', mode === 'bermuda' ? 'object-[70%_70%]' : 'object-[70%_30%] blur-[2px]')}
                  initial={reduce ? false : { opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.9, ease }}
                />
              </AnimatePresence>
            </div>
          </div>
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#0B0D0C_38%,rgba(15,15,16,0.55)_60%,rgba(15,15,16,0.3))] lg:bg-[linear-gradient(90deg,#0B0D0C_28%,rgba(11,13,12,0.7)_50%,rgba(11,13,12,0.2)),linear-gradient(0deg,rgba(11,13,12,0.9),transparent_30%)]" aria-hidden="true" />

          {/* Mode tabs */}
          <div className="flex gap-6 border-b border-white/10 px-6 pt-5 sm:px-10" role="tablist" aria-label="Game mode">
            {([['bermuda', 'Bermuda'], ['clash', 'Clash Squad']] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={mode === key}
                onClick={() => setMode(key)}
                className={cn('relative pb-4 text-xl font-semibold tracking-[-0.02em] transition-colors sm:text-2xl', mode === key ? 'text-[#F4F4F4]' : 'text-[#6C6C74] hover:text-[#B4B4BA]')}
              >
                {label}
                <span className="absolute inset-x-0 -bottom-px h-[3px] overflow-hidden rounded-full" aria-hidden="true">
                  {mode === key && (
                    <motion.span
                      key={`${key}-${round}-${running}`}
                      className="block h-full origin-left rounded-full bg-[#3ECF8E]"
                      initial={{ scaleX: running ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: running ? MODE_MS / 1000 : 0, ease: 'linear' }}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-col-reverse lg:min-h-[480px] lg:flex-row lg:items-stretch">
            {/* Facts */}
            <div className="relative z-10 flex flex-col justify-center px-6 pb-8 sm:px-10 lg:w-[42%] lg:py-10" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                {mode === 'bermuda' ? (
                  <motion.div key="bermuda" initial={reduce ? false : { opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? undefined : { opacity: 0, x: -16 }} transition={{ duration: 0.35, ease }}>
                    <p className="flex items-center gap-2 text-sm font-medium text-[#C4C4C8]"><span className="h-1.5 w-1.5 rounded-full bg-[#3ECF8E]" aria-hidden="true" />Battle Royale on the Bermuda map</p>
                    <div className="mt-4 inline-flex rounded-xl border border-white/10 bg-black/50 p-1" role="group" aria-label="Bermuda team format">
                      {(Object.keys(BERMUDA) as BermudaKey[]).map((key) => (
                        <button
                          key={key}
                          type="button"
                          aria-pressed={format === key}
                          onClick={() => setFormat(key)}
                          className={cn('relative rounded-lg px-5 py-2 text-[15px] font-semibold tracking-[-0.01em] transition-colors', format === key ? 'text-[#06170F]' : 'text-[#B4B4BA] hover:text-[#F4F4F4]')}
                        >
                          {format === key && <motion.span layoutId="format-pill" className="absolute inset-0 rounded-lg bg-[#3ECF8E]" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                          <span className="relative">{BERMUDA[key].label}</span>
                        </button>
                      ))}
                    </div>
                    <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#C4C4C8]">{b.text}</p>
                    <Stats stats={b.stats} />
                  </motion.div>
                ) : (
                  <motion.div key="clash" initial={reduce ? false : { opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? undefined : { opacity: 0, x: -16 }} transition={{ duration: 0.35, ease }}>
                    <p className="flex items-center gap-2 text-sm font-medium text-[#C4C4C8]"><span className="h-1.5 w-1.5 rounded-full bg-[#EEA527]" aria-hidden="true" />Head to head, round by round</p>
                    <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#C4C4C8]">{CLASH.text}</p>
                    <Stats stats={CLASH.stats} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Line-up */}
            <div className="relative flex items-end justify-center overflow-hidden pt-6 lg:flex-1 lg:pt-10" aria-hidden="true">
              {mode === 'bermuda' ? (
                <LineUp chars={b.squad} id={`b-${format}`} />
              ) : (
                <div className="flex flex-col items-center pb-2 sm:flex-row sm:items-end">
                  <LineUp chars={CLASH.squad} id="clash-you" size="small" />
                  <span className="my-1 bg-gradient-to-b from-[#C8FFE3] to-[#3ECF8E] bg-clip-text text-3xl font-extrabold italic tracking-[-0.04em] text-transparent sm:mb-14 md:text-5xl">VS</span>
                  <LineUp chars={CLASH.squad} id="clash-them" enemy size="small" />
                </div>
              )}
            </div>
          </div>

      </div>
    </section>
  );
}
