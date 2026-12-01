import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';

interface PageHeroProps {
  /** Small label after "ArenaX /" in the breadcrumb pill. */
  crumb: string;
  /** Title. When it is plain text, the last word is set in green and the words before it are faded. */
  title: ReactNode;
  /** Optional green part, shown after the title. */
  highlight?: ReactNode;
  subtitle?: ReactNode;
  /** Kept for older callers; the banner now uses the same plain stage as the home hero. */
  image?: string;
  children?: ReactNode;
}

const ease = [0.16, 1, 0.3, 1] as const;
const GREEN = 'bg-[linear-gradient(100deg,#1FA36A,#3ECF8E_30%,#C8FFE3_50%,#3ECF8E_70%,#1FA36A)] bg-clip-text font-extrabold text-transparent [filter:drop-shadow(0_0_24px_rgba(62,207,142,0.35))]';
const FADED = 'font-medium text-[#F4F4F4]/55';

function Title({ title, highlight }: { title: ReactNode; highlight?: ReactNode }) {
  if (highlight) {
    return (<><span className={FADED}>{title}</span> <span className={GREEN}>{highlight}</span></>);
  }
  if (typeof title === 'string') {
    const words = title.trim().split(/\s+/);
    const last = words.pop();
    return (<>{words.length > 0 && <span className={FADED}>{words.join(' ')} </span>}<span className={GREEN}>{last}</span></>);
  }
  return <>{title}</>;
}

/** Shared banner for support and legal pages, on the same stage as the home hero: faint grid, green glow, mixed-weight title. */
export default function PageHero({ crumb, title, highlight, subtitle, children }: PageHeroProps) {
  const reduce = useReducedMotion();
  const rise = (delay: number) => (reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease } });

  return (
    <header className="relative isolate overflow-hidden bg-[#0B0D0C] px-5 pb-14 pt-28 text-[#F4F4F4] sm:px-6 md:pb-20 md:pt-36">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_80%_40%,rgba(62,207,142,0.14),transparent_70%),linear-gradient(180deg,transparent_70%,#0F0F10)]" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(60%_70%_at_50%_40%,black,transparent)]" />
      </div>
      <div className="mx-auto max-w-6xl">
        <motion.nav {...rise(0)} aria-label="Breadcrumb" className="ag-crumb">
          <Link to="/">ArenaX</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{crumb}</span>
        </motion.nav>
        <motion.h1 {...rise(0.08)} className="mt-6 max-w-4xl text-[2.7rem] leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[4.2rem]">
          <Title title={title} highlight={highlight} />
        </motion.h1>
        {subtitle && (
          <motion.p {...rise(0.18)} className="mt-6 max-w-2xl text-base leading-relaxed text-[#C4C4C8] md:text-lg">
            {subtitle}
          </motion.p>
        )}
        {children && <motion.div {...rise(0.28)}>{children}</motion.div>}
      </div>
    </header>
  );
}
