import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { ArrowUpRight, FileText, MessageCircle, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const STEPS = [
  {
    title: 'Install and sign up',
    text: 'Download the APK, create an account and add your Free Fire UID.',
    fact: 'Android only, installed from the APK',
    art: '/art/bg-download.webp',
    screen: '/app/home.webp',
    alt: 'ArenaX app home screen',
  },
  {
    title: 'Top up and register',
    text: 'Add AX to your Play balance, then register for a match before the slots fill.',
    fact: '1 AX = 1 PKR',
    art: '/art/bg-bermuda.webp',
    screen: '/app/wallet.webp',
    alt: 'ArenaX wallet with Play balance and Winning balance',
  },
  {
    title: 'Play and get paid',
    text: 'Join the custom room with the ID and password from the app. Prize money goes to your Winning balance.',
    fact: 'Room ID shows after you register',
    art: '/art/bg-clash.webp',
    screen: '/app/details.webp',
    alt: 'ArenaX tournament details with room access',
  },
];

function StepCard({ step, i, progress, reduce }: { step: (typeof STEPS)[number]; i: number; progress: MotionValue<number>; reduce: boolean | null }) {
  const n = STEPS.length;
  // Cards that get covered by a later card shrink a little, so the stack reads as a pile
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.05]);
  const dim = useTransform(progress, [i / n, 1], [0, (n - 1 - i) * 0.25]);

  return (
    <li className="sticky top-[calc(84px+var(--i)*14px)] md:top-[calc(110px+var(--i)*22px)]" style={{ ['--i' as string]: i }}>
      <motion.div
        style={reduce ? undefined : { scale }}
        className="relative grid origin-top overflow-hidden rounded-3xl border border-white/10 bg-[#161616] shadow-[0_-20px_60px_-30px_rgba(0,0,0,0.9)] md:h-[440px] md:grid-cols-[1.1fr_1fr]"
      >
        <img src={step.art} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25 [filter:saturate(0.6)]" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,#161616_35%,rgba(22,22,22,0.7)_65%,rgba(22,22,22,0.35))]" aria-hidden="true" />

        <div className="relative flex flex-col justify-center p-6 sm:p-8 md:p-12">
          <p className="flex items-center gap-2 text-sm font-medium text-[#C4C4C8]"><span className="h-1.5 w-1.5 rounded-full bg-[#3ECF8E]" aria-hidden="true" />Step {i + 1} of {n}</p>
          <h3 className="mt-3 text-[2rem] font-semibold leading-[1.05] tracking-[-0.04em] text-[#F4F4F4] md:text-5xl">{step.title}</h3>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#B4B4BA] md:text-base">{step.text}</p>
          <p className="mt-6 inline-flex w-fit rounded-lg border border-[#EEA527]/30 bg-[#EEA527]/10 px-3 py-1.5 text-sm font-semibold text-[#EEA527]">{step.fact}</p>
        </div>

        {/* Top of the matching app screen; the card edge crops the rest */}
        <div className="relative flex h-[230px] items-start justify-center overflow-hidden pt-8 md:h-auto md:pt-12">
          <div className="w-[200px] rounded-t-[1.8rem] border border-b-0 border-white/15 bg-[#0B0B0C] p-[5px] pb-0 shadow-[0_-30px_60px_-20px_rgba(0,0,0,0.8)] md:w-[250px]">
            <img src={step.screen} alt={step.alt} width={600} height={1295} loading="lazy" className="block w-full rounded-t-[1.5rem]" />
          </div>
        </div>

        <motion.div className="pointer-events-none absolute inset-0 bg-black" style={reduce ? { opacity: 0 } : { opacity: dim }} aria-hidden="true" />
      </motion.div>
    </li>
  );
}

export default function HowItWorks() {
  const reduce = useReducedMotion();
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start start', 'end end'] });

  return (
    <section id="how-it-works" className="relative isolate scroll-mt-20 px-5 py-20 text-[#F4F4F4] sm:px-6 md:py-28" aria-labelledby="start-title">
      <div className="mx-auto mb-12 flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 id="start-title" className="text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-[3.4rem]"><span className="font-medium text-[#F4F4F4]/55">How</span> it works</h2>
        <a className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#3ECF8E] transition-colors hover:text-[#8AF0C0]" href="#download">Get the app <ArrowUpRight size={17} /></a>
      </div>

      <ol ref={list} className="relative mx-auto flex max-w-5xl flex-col gap-[38vh] pb-4">
        {STEPS.map((step, i) => (
          <StepCard key={step.title} step={step} i={i} progress={scrollYProgress} reduce={reduce} />
        ))}
      </ol>

      <nav className="ag-pills" aria-label="Help and policies">
        <Link to="/fair-play"><ShieldCheck size={18} />Fair play</Link>
        <Link to="/refund-policy"><FileText size={18} />Refunds</Link>
        <Link to="/contact"><MessageCircle size={18} />Support</Link>
      </nav>
    </section>
  );
}
