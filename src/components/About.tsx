import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SEO } from './SEO';
import { seoFor } from '../data/seo';

const ease = [0.16, 1, 0.3, 1] as const;

const PILLARS = [
  { title: 'Free Fire only, for now', text: 'Bermuda (Solo, Duo, Squad) and Clash Squad 4v4, played in custom rooms.' },
  { title: 'Hosted by organizers', text: 'Community organizers create the matches, run the rooms and post the results from the organizer side of the app.' },
  { title: 'Rules before you pay', text: 'Every match shows its entry fee, prize pool and rules before you register.' },
];

const MODES = [
  { title: 'Bermuda', label: 'Battle Royale · 48 players', image: '/art/bg-bermuda.webp', pos: '60% 80%', dot: 'bg-[#3ECF8E]' },
  { title: 'Clash Squad', label: 'Head to head · 4v4', image: '/art/bg-clash.webp', pos: '60% 35%', dot: 'bg-[#EEA527]' },
];

const GRID = 'opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:56px_56px]';

export default function About() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => (reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease } });

  return (
    <>
      <SEO {...seoFor('/about')} />

      {/* Hero, on the same stage as the home page */}
      <header className="relative isolate overflow-hidden bg-[#0B0D0C] px-5 pb-16 pt-28 text-[#F4F4F4] sm:px-6 md:pb-24 md:pt-36">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_80%_40%,rgba(62,207,142,0.14),transparent_70%),linear-gradient(180deg,transparent_70%,#0F0F10)]" />
          <div className={`absolute inset-0 ${GRID} [mask-image:radial-gradient(60%_70%_at_50%_40%,black,transparent)]`} />
        </div>
        <div className="mx-auto max-w-6xl">
          <motion.nav {...rise(0)} aria-label="Breadcrumb" className="ag-crumb">
            <Link to="/">ArenaX</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">About</span>
          </motion.nav>
          <motion.h1 {...rise(0.08)} className="mt-6 text-[2.7rem] leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[4.2rem]">
            <span className="font-medium text-[#F4F4F4]/55">About</span>{' '}
            <span className="bg-[linear-gradient(100deg,#1FA36A,#3ECF8E_30%,#C8FFE3_50%,#3ECF8E_70%,#1FA36A)] bg-clip-text font-extrabold text-transparent [filter:drop-shadow(0_0_24px_rgba(62,207,142,0.35))]">ArenaX</span>
          </motion.h1>
          <motion.p {...rise(0.18)} className="mt-6 max-w-2xl text-base leading-relaxed text-[#C4C4C8] md:text-lg">
            ArenaX is an Android app for Free Fire tournaments in Pakistan. Players pay entries in AX, organizers run the matches, and winners withdraw their prize money.
          </motion.p>
          <motion.ul {...rise(0.28)} className="mt-6 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-[#8A8A92]">
            {['Android app', 'Free Fire only, for now', 'Made for players in Pakistan'].map((fact) => (
              <li key={fact} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3ECF8E]" aria-hidden="true" />
                {fact}
              </li>
            ))}
          </motion.ul>
        </div>
      </header>

      <section className="relative isolate bg-[#0F0F10] px-5 py-16 text-[#F4F4F4] sm:px-6 md:py-24" aria-label="How ArenaX works">
        <div className="mx-auto max-w-6xl">
          {/* Three facts as a plain row, no icon boxes */}
          <dl className="grid gap-x-10 md:grid-cols-3">
            {PILLARS.map((p, i) => (
              <motion.div
                key={p.title}
                className="border-t border-white/10 py-6"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease }}
              >
                <dt className="text-xl font-semibold tracking-[-0.03em] text-[#F4F4F4]">{p.title}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-[#9A9AA2]">{p.text}</dd>
              </motion.div>
            ))}
          </dl>

          {/* The two formats, as image tiles */}
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {MODES.map((m, i) => (
              <motion.a
                key={m.title}
                href="/#tournaments"
                className="group relative isolate flex min-h-[280px] flex-col justify-end overflow-hidden rounded-3xl border border-white/10 p-6 sm:p-8"
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease }}
              >
                {/* zoomed so the game logo in the art's corner stays out of view */}
                <img src={m.image} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full origin-[70%_80%] scale-[1.35] object-cover transition-transform duration-700 group-hover:scale-[1.42]" style={{ objectPosition: m.pos }} />
                <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#0F0F10_10%,rgba(15,15,16,0.25)_70%)]" />
                <p className="flex items-center gap-2 text-sm font-medium text-[#C4C4C8]">
                  <span className={`h-1.5 w-1.5 rounded-full ${m.dot}`} aria-hidden="true" />
                  {m.label}
                </p>
                <strong className="mt-2 flex items-center gap-2 text-4xl font-bold tracking-[-0.04em] text-[#F4F4F4]">
                  {m.title}
                  <ArrowUpRight size={26} className="text-[#3ECF8E] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </strong>
              </motion.a>
            ))}
          </div>

          <nav className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-8" aria-label="Next steps">
            {[['FAQ', '/faq'], ['Contact', '/contact'], ['Fair play rules', '/fair-play']].map(([label, to]) => (
              <Link key={to} to={to} className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#3ECF8E] transition-colors hover:text-[#8AF0C0]">
                {label} <ArrowUpRight size={16} />
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </>
  );
}
