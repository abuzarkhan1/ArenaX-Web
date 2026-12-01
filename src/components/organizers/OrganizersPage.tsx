import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { ArrowUpRight, ChevronDown, Download } from 'lucide-react';
import { SEO } from '../SEO';
import { seoFor, faqSchema } from '../../data/seo';
import { AndroidPhone, FadingScreen } from '@/components/ui/android-phone';
import { AxCoin } from '@/components/ui/ax-coin';
import { cn } from '@/lib/utils';
import { trackDownload } from '../../utils/analytics';
import { APK_FILE, APK_URL, APP_VERSION } from '../../data/app';

const ease = [0.16, 1, 0.3, 1] as const;

/* Organizer cut range from the app's settlement rules (Docs/Verified Feature Matrix). */
const MAX_ORGANIZER_CUT = 20;

const SCREENS = [
  { src: '/app/org-apply.webp', alt: 'ArenaX organizer app: Organizer Application form with name, email, phone, city, clan and game ID' },
  { src: '/app/org-create.webp', alt: 'ArenaX organizer app: Create Tournament form with name, game, map, format and description' },
  { src: '/app/org-manage.webp', alt: 'ArenaX organizer app: Manage Tournament with registered teams, room details, announcements and match results' },
  { src: '/app/org-dashboard.webp', alt: 'ArenaX organizer app: dashboard with active tournaments and pending approvals' },
  { src: '/app/org-earnings.webp', alt: 'ArenaX organizer app: Earnings screen with organizer balance and Withdraw Funds' },
];

/* ---------- Hero: shuffling deck of the real organizer screens ---------- */

function ScreenDeck() {
  const reduce = useReducedMotion();
  const [order, setOrder] = useState([1, 2, 3, 4]); // the hero deck shows the four working screens, not the application form
  const [paused, setPaused] = useState(false);
  const shuffle = () => setOrder((o) => [...o.slice(1), o[0]]);

  useEffect(() => {
    if (reduce || paused) return;
    const t = window.setInterval(shuffle, 3200);
    return () => window.clearInterval(t);
  }, [reduce, paused]);

  const n = order.length;
  return (
    <div
      className="relative mx-auto h-[440px] w-[250px] sm:h-[520px] sm:w-[290px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {order.map((screenIndex, pos) => {
        const s = SCREENS[screenIndex];
        const wasFront = pos === n - 1; // the card that just left the front of the deck
        return (
          <motion.button
            key={s.src}
            type="button"
            onClick={shuffle}
            aria-label={pos === 0 ? 'Show the next organizer screen' : undefined}
            tabIndex={pos === 0 ? 0 : -1}
            className="absolute left-0 top-0 w-[210px] origin-bottom cursor-pointer sm:w-[240px]"
            initial={false}
            animate={{
              x: wasFront && !reduce ? [0, 230, pos * 16] : pos * 16,
              y: pos * -12,
              rotate: wasFront && !reduce ? [0, 14, pos * 4] : pos * 4,
              scale: 1 - pos * 0.05,
              zIndex: wasFront && !reduce ? [20, 20, n - pos] : n - pos,
              filter: `brightness(${1 - pos * 0.18})`,
            }}
            transition={{ duration: wasFront ? 0.75 : 0.5, ease, times: wasFront ? [0, 0.45, 1] : undefined }}
          >
            <AndroidPhone>
              <img src={s.src} alt={pos === 0 ? s.alt : ''} width={600} height={1295} className="absolute inset-0 h-full w-full object-contain" draggable={false} />
            </AndroidPhone>
          </motion.button>
        );
      })}
    </div>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => (reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease } });
  return (
    <section className="relative isolate overflow-hidden bg-[#0B0D0C] px-5 pb-16 pt-28 md:pb-24 md:pt-36" aria-labelledby="org-title">
      {/* Same stage as the home hero: green glow behind the screens and a faint grid */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_75%_50%,rgba(62,207,142,0.14),transparent_70%),linear-gradient(180deg,transparent_70%,#0F0F10)]" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(60%_70%_at_70%_50%,black,transparent)]" />
      </div>
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div className="text-center lg:text-left">
          <motion.h1 id="org-title" {...rise(0)} className="text-[2.7rem] leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[3.9rem]">
            <span className="font-medium text-[#F4F4F4]/55">Host</span> <span className="font-bold text-[#F4F4F4]">Free Fire matches</span>
            <span className="block bg-[linear-gradient(100deg,#1FA36A,#3ECF8E_30%,#C8FFE3_50%,#3ECF8E_70%,#1FA36A)] bg-clip-text font-extrabold text-transparent [filter:drop-shadow(0_0_24px_rgba(62,207,142,0.35))]">on ArenaX</span>
          </motion.h1>
          <motion.p {...rise(0.15)} className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#C4C4C8] md:text-lg lg:mx-0">
            Organizers create tournaments, run the custom room and take up to {MAX_ORGANIZER_CUT}% of the entry fees. Your cut goes to an organizer balance, separate from your player wallet.
          </motion.p>
          <motion.div {...rise(0.28)} className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Link className="ag-btn" to="/contact">Apply to organize <ArrowUpRight size={18} /></Link>
            <a className="ag-btn ag-btn--ghost" href="#earnings">Work out your earnings</a>
          </motion.div>
          <motion.ul {...rise(0.36)} className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-sm text-[#8A8A92] lg:justify-start">
            {[`Up to ${MAX_ORGANIZER_CUT}% of entry fees`, 'Separate organizer balance', 'Rated 1 to 5 stars by players'].map((fact) => (
              <li key={fact} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3ECF8E]" aria-hidden="true" />
                {fact}
              </li>
            ))}
          </motion.ul>
        </div>
        <ScreenDeck />
      </div>
    </section>
  );
}

/* ---------- How organizing works: steps that drive one phone ---------- */

const STEPS = [
  { label: 'Apply', text: 'Apply from the app. The ArenaX team checks your social profiles and reviews the application. Verified accounts get organizer dashboard access within 1 to 3 business days.', src: '/app/org-apply.webp' },
  { label: 'Create', text: 'Set the name, map, format, description, entry fee, slots and start time. A new tournament is saved as a draft first.', src: '/app/org-create.webp' },
  { label: 'Run the room', text: 'See who registered, add the room ID and password, and send announcements to every player in the match.', src: '/app/org-manage.webp' },
  { label: 'Results and payout', text: 'Enter the match results. When the match settles, your cut is added to your organizer balance. Withdraw it from the Earnings screen.', src: '/app/org-earnings.webp' },
];

function StepRow({ step, i, active, progress, onPick }: { step: (typeof STEPS)[number]; i: number; active: number; progress: MotionValue<number>; onPick: (i: number) => void }) {
  const reduce = useReducedMotion();
  const n = STEPS.length;
  // The green line fills as you scroll through this step
  const fill = useTransform(progress, [i / n, (i + 1) / n], ['0%', '100%']);
  const on = active === i;
  return (
    <li className="relative">
      <span className="absolute -left-px top-0 h-full w-[2px] overflow-hidden" aria-hidden="true">
        <motion.span className="block w-full bg-[#3ECF8E]" style={{ height: i < active ? '100%' : i > active ? '0%' : fill }} />
      </span>
      <button type="button" role="tab" aria-selected={on} onClick={() => onPick(i)} className="w-full py-3 pl-6 text-left lg:py-4">
        <span className={cn('block text-2xl font-semibold tracking-[-0.03em] transition-colors md:text-[1.75rem]', on ? 'text-[#F4F4F4]' : 'text-[#5E5E66] hover:text-[#9A9AA2]')}>
          {step.label}
        </span>
        <motion.span
          className="block overflow-hidden text-[15px] leading-relaxed text-[#B4B4BA]"
          initial={false}
          animate={{ height: on ? 'auto' : 0, opacity: on ? 1 : 0, marginTop: on ? 8 : 0 }}
          transition={{ duration: reduce ? 0 : 0.4, ease }}
        >
          {step.text}
        </motion.span>
      </button>
    </li>
  );
}

/* The section pins to the screen. Scrolling moves through the four steps, the line fills, and the phone shows each step's screen.
   The page moves on after the last step. */
function HowOrganizingWorks() {
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setActive(Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length))));
  });

  const jump = (i: number) => {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const step = (el.offsetHeight - window.innerHeight) / STEPS.length;
    window.scrollTo({ top: top + step * i + 4, behavior: reduce ? 'auto' : 'smooth' });
  };

  const step = STEPS[active];
  const alt = SCREENS.find((x) => x.src === step.src)?.alt ?? '';

  return (
    <section className="relative bg-[#0F0F10] px-5 text-[#F4F4F4]" aria-labelledby="org-how-title">
      <div ref={track} style={{ height: `${STEPS.length * 80 + 20}svh` }}>
        <div className="sticky top-0 flex h-[100svh] items-center pb-3 pt-[88px] md:pt-20">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(62,207,142,0.12),transparent_65%)] md:left-[70%]" aria-hidden="true" />

          {/* Phones: one step at a time above the phone */}
          <div className="relative mx-auto flex w-full max-w-md flex-col items-center gap-3 text-center md:hidden">
            <h2 id="org-how-title" className="text-xl font-semibold tracking-[-0.03em] text-[#F4F4F4]"><span className="font-medium text-[#F4F4F4]/55">How</span> organizing works</h2>
            <div className="min-h-[124px] w-full" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div key={step.label} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -10 }} transition={{ duration: 0.4, ease }}>
                  <p className="flex items-center justify-center gap-2 text-sm font-medium text-[#C4C4C8]"><span className="h-1.5 w-1.5 rounded-full bg-[#3ECF8E]" aria-hidden="true" />Step {active + 1} of {STEPS.length}</p>
                  <h3 className="mt-2 text-[1.75rem] font-semibold leading-none tracking-[-0.035em]">{step.label}</h3>
                  <p className="mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-[#B4B4BA]">{step.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <AndroidPhone className="w-[min(230px,calc((100svh-360px)*0.45))]">
              <FadingScreen src={step.src} alt={alt} />
            </AndroidPhone>
            <div className="mt-1 grid w-full max-w-xs grid-cols-4 gap-2" role="tablist" aria-label="Organizer steps">
              {STEPS.map((s, i) => (
                <button key={s.label} type="button" role="tab" aria-selected={active === i} aria-label={s.label} onClick={() => jump(i)} className="py-2">
                  <span className="block h-[3px] overflow-hidden rounded-full bg-white/15">
                    <motion.span className="block h-full origin-left bg-[#3ECF8E]" animate={{ scaleX: i <= active ? 1 : 0 }} transition={{ duration: reduce ? 0 : 0.35, ease }} />
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Tablets and desktops: the full step list beside the phone */}
          <div className="relative mx-auto hidden w-full max-w-6xl items-center gap-16 md:grid md:grid-cols-[1fr_auto] lg:gap-24">
            <div>
              <h2 className="text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-[3.4rem]" aria-hidden="true"><span className="font-medium text-[#F4F4F4]/55">How</span> organizing works</h2>
              <ol className="mt-8 border-l border-white/10" role="tablist" aria-label="Organizer steps">
                {STEPS.map((s, i) => (
                  <StepRow key={s.label} step={s} i={i} active={active} progress={scrollYProgress} onPick={jump} />
                ))}
              </ol>
            </div>
            <AndroidPhone className="w-[min(260px,calc((100svh-150px)*0.44))]">
              <FadingScreen src={step.src} alt={alt} />
            </AndroidPhone>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Earnings calculator ---------- */

/* Styled like a row of the app's Create Tournament form: label on the left, value chip on the right, slider below */
function SetupRow({ label, value, min, max, step, suffix, onChange }: { label: string; value: number; min: number; max: number; step: number; suffix: string; onChange: (v: number) => void }) {
  const id = `setup-${label.replace(/\s+/g, '-').toLowerCase()}`;
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="rounded-2xl border border-white/10 bg-[#1C1C1E]/90 px-4 py-4 backdrop-blur">
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-[15px] font-semibold text-[#E8E8EA]">{label}</label>
        <output htmlFor={id} className="rounded-lg bg-black/40 px-2.5 py-1 text-base font-semibold tabular-nums text-[#F4F4F4]">
          {value.toLocaleString()}{suffix}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-full accent-[#3ECF8E]"
        style={{ background: `linear-gradient(to right, #3ECF8E ${pct}%, rgba(255,255,255,0.12) 0)` }}
      />
    </div>
  );
}


function EarningsCalculator() {
  const reduce = useReducedMotion();
  const [players, setPlayers] = useState(48);
  const [fee, setFee] = useState(50);
  const [cut, setCut] = useState(10);
  const total = players * fee;
  const yours = Math.round((total * cut) / 100);

  return (
    <section id="earnings" className="relative isolate overflow-hidden bg-[#0F0F10] text-[#F4F4F4]" aria-labelledby="org-earn-title">
      {/* Free Fire squad art: full-bleed on desktop, a banner on top on phones */}
      <div className="relative h-[260px] overflow-hidden sm:h-[340px] lg:absolute lg:inset-0 lg:h-auto" aria-hidden="true">
        <img src="/art/bg-clash.webp" alt="" loading="lazy" className="h-full w-full origin-[60%_75%] scale-[1.35] object-cover object-[50%_25%] lg:scale-100 lg:object-[85%_30%] [filter:saturate(0.9)_brightness(0.75)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,15,16,0.1)_30%,#0F0F10)] lg:bg-[linear-gradient(90deg,#0F0F10_30%,rgba(15,15,16,0.85)_50%,rgba(15,15,16,0.15)_80%),linear-gradient(0deg,#0F0F10,transparent_35%)]" />
      </div>

      <div className="relative mx-auto -mt-20 grid max-w-6xl gap-10 px-5 pb-20 sm:-mt-24 lg:mt-0 lg:grid-cols-[minmax(0,500px)_1fr] lg:items-end lg:py-28">
        <div>
          <h2 id="org-earn-title" className="text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-[3.4rem]"><span className="font-medium text-[#F4F4F4]/55">How</span> earnings work</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-[#C4C4C8]">
            You keep a share of the entry fees in your match. Pick it when you create the match, from 0% to {MAX_ORGANIZER_CUT}%. Move the sliders to see what one match pays.
          </p>
          <div className="mt-8 flex flex-col gap-3">
            <SetupRow label="Players who join" value={players} min={10} max={48} step={1} suffix="" onChange={setPlayers} />
            <SetupRow label="Entry fee" value={fee} min={10} max={500} step={10} suffix=" AX" onChange={setFee} />
            <SetupRow label="Your cut" value={cut} min={0} max={MAX_ORGANIZER_CUT} step={1} suffix="%" onChange={setCut} />
          </div>
        </div>

        {/* The app's Organizer Balance card, filled in from the sliders */}
        <div className="lg:justify-self-end">
          <div className="w-full rounded-[1.75rem] border border-white/10 bg-[#161616]/85 p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur-md sm:p-7 lg:w-[400px]">
            <p className="flex items-center gap-2 text-sm font-medium text-[#C4C4C8]"><span className="h-1.5 w-1.5 rounded-full bg-[#3ECF8E]" aria-hidden="true" />Organizer balance from this match</p>
            <p className="mt-3 flex items-center gap-3 text-6xl font-bold leading-none tracking-[-0.04em] tabular-nums" aria-live="polite">
              <motion.span key={yours} initial={reduce ? false : { opacity: 0.3, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, ease }}>
                {yours.toLocaleString()}
              </motion.span>
              <AxCoin className="h-12 w-12" />
            </p>
            <p className="mt-2 text-sm text-[#7C7C84]">= Rs {yours.toLocaleString()} (1 AX = 1 PKR)</p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                <p className="text-sm text-[#9A9AA2]">Entry fees</p>
                <p className="mt-1 text-2xl font-semibold tracking-[-0.03em] tabular-nums">{total.toLocaleString()} AX</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                <p className="text-sm text-[#9A9AA2]">Your cut</p>
                <p className="mt-1 text-2xl font-semibold tracking-[-0.03em] tabular-nums text-[#EEA527]">{cut}%</p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#B4B4BA]">Withdraw it with <span className="font-semibold text-[#3ECF8E]">Withdraw Funds</span> on the app's Earnings screen.</p>
            <p className="mt-3 text-xs text-[#7C7C84]">An example. What you earn depends on how many players join.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- What you get ---------- */

const PERKS = [
  { title: 'A separate organizer balance', text: 'Your cut never mixes with your player wallet.' },
  { title: 'An earnings screen', text: 'See this month, your average per event, how many players you have hosted, and what is pending.' },
  { title: 'Announcements', text: 'Send a message to every player registered in your match.' },
  { title: 'Brackets and results', text: 'Follow live progress and post the scores from the manage screen.' },
  { title: 'Ratings from real players', text: 'Players rate you from 1 to 5 stars. Only players who joined your match can rate you.' },
  { title: 'Brag Card', text: 'Share a card with your earnings from the Earnings screen.' },
];

function WhatYouGet() {
  return (
    <section className="relative isolate bg-[#0F0F10] px-5 py-20 text-[#F4F4F4] sm:px-6 md:py-28" aria-labelledby="org-perks-title">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(60%_50%_at_50%_35%,black,transparent)]" aria-hidden="true" />
      <div className="mx-auto max-w-5xl">
        <h2 id="org-perks-title" className="text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-[3.4rem]"><span className="font-medium text-[#F4F4F4]/55">What</span> organizers get</h2>
        <dl className="mt-10 grid gap-x-12 sm:grid-cols-2">
          {PERKS.map((p, i) => (
            <motion.div
              key={p.title}
              className="border-t border-white/10 py-6"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08, ease }}
            >
              <dt className="text-lg font-bold text-[#F4F4F4]">{p.title}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-[#9A9AA2]">{p.text}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------- Questions ---------- */

const QUESTIONS = [
  { q: 'Who can apply?', a: 'Anyone with an ArenaX account. The team looks at your social profiles and reviews your application. Verified accounts get organizer dashboard access within 1 to 3 business days.' },
  { q: 'How much do I earn?', a: `Between 0% and ${MAX_ORGANIZER_CUT}% of the entry fees in your match. You set the cut when you create it.` },
  { q: 'When is my cut paid?', a: 'When the match settles after you post the results, your cut is added to your organizer balance. Until then it shows as pending.' },
  { q: 'How do I withdraw?', a: 'Tap Withdraw Funds on the Earnings screen.' },
  { q: 'Can players rate me?', a: 'Yes. Players who joined your match can give you 1 to 5 stars. Your rating shows on your tournament cards.' },
];

function Questions() {
  return (
    <section className="relative isolate bg-[#0B0D0C] px-5 py-20 text-[#F4F4F4] sm:px-6 md:py-28" aria-labelledby="org-faq-title">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(60%_50%_at_50%_35%,black,transparent)]" aria-hidden="true" />
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 id="org-faq-title" className="text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-[3.4rem]"><span className="font-medium text-[#F4F4F4]/55">Common</span> questions</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C4C4C8] md:text-lg">Something else? Pick "Become an organizer" on the contact form.</p>
          <div className="mt-8 flex flex-col items-stretch gap-3 sm:items-start">
            <Link className="ag-btn" to="/contact">Apply to organize <ArrowUpRight size={18} /></Link>
            <a className="ag-btn ag-btn--ghost" href={APK_URL} onClick={() => trackDownload(APK_FILE, 'Android', APP_VERSION)}><Download size={17} /> Get the app</a>
          </div>
        </div>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {QUESTIONS.map((item) => (
            <details key={item.q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold text-[#F4F4F4] [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown size={20} className="flex-shrink-0 text-[#7C7C84] transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-5 text-[15px] leading-relaxed text-[#B4B4BA]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function OrganizersPage() {
  return (
    <>
      <SEO {...seoFor('/organizers')} schema={faqSchema(QUESTIONS)} />
      <Hero />
      <HowOrganizingWorks />
      <EarningsCalculator />
      <WhatYouGet />
      <Questions />
    </>
  );
}
