import { ArrowUpRight, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { AxCoin } from '@/components/ui/ax-coin';
import { cn } from '@/lib/utils';

const ease = [0.16, 1, 0.3, 1] as const;

/* A link in the money flow: a dashed line with a coin travelling along it, and what moves along it */
function Flow({ label, delay = 0, gold }: { label: string; delay?: number; gold?: boolean }) {
  const reduce = useReducedMotion();
  const line = gold ? 'border-[#EEA527]/50' : 'border-[#3ECF8E]/50';
  return (
    <div className="relative flex shrink-0 items-center justify-center py-2 xl:w-20 xl:flex-col-reverse xl:py-0" aria-hidden="true">
      {/* vertical on phones, horizontal from lg */}
      <div className={cn('relative h-14 w-0 border-l-2 border-dashed xl:h-0 xl:w-full xl:border-l-0 xl:border-t-2', line)}>
        {!reduce && (
          <>
            <motion.span
              className="absolute -left-[11px] top-0 xl:hidden"
              animate={{ top: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, delay, ease: 'easeInOut' }}
            >
              <AxCoin small className="h-5 w-5" />
            </motion.span>
            <motion.span
              className="absolute -top-[11px] left-0 hidden xl:block"
              animate={{ left: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, delay, ease: 'easeInOut' }}
            >
              <AxCoin small className="h-5 w-5" />
            </motion.span>
          </>
        )}
      </div>
      <span className={cn('absolute left-1/2 ml-4 whitespace-nowrap text-xs font-semibold xl:static xl:mb-3 xl:ml-0 xl:text-[11px]', gold ? 'text-[#EEA527]' : 'text-[#3ECF8E]')}>{label}</span>
    </div>
  );
}

function Step({ title, text, className, i }: { title: string; text: string; className?: string; i: number }) {
  return (
    <motion.div
      className={cn('w-full max-w-xs rounded-2xl border border-white/10 bg-[#161616] px-5 py-4 text-center xl:w-28 xl:px-3.5 xl:text-left', className)}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, delay: i * 0.08, ease }}
    >
      <p className="text-lg font-semibold tracking-[-0.02em] text-[#F4F4F4]">{title}</p>
      <p className="mt-1 text-[13px] leading-snug text-[#9A9AA2]">{text}</p>
    </motion.div>
  );
}

function Balance({ name, text, rule, gold, locked, i }: { name: string; text: string; rule: string; gold?: boolean; locked?: boolean; i: number }) {
  return (
    <motion.div
      className={cn(
        'relative w-full max-w-sm overflow-hidden rounded-3xl border p-6 xl:w-60',
        gold ? 'border-[#EEA527]/40 bg-[radial-gradient(120%_90%_at_0%_0%,rgba(238,165,39,0.22),#161616_60%)]' : 'border-[#3ECF8E]/40 bg-[radial-gradient(120%_90%_at_0%_0%,rgba(62,207,142,0.2),#161616_60%)]'
      )}
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, delay: i * 0.08, ease }}
    >
      <h3 className="text-[1.7rem] font-bold leading-none tracking-[-0.035em] text-[#F4F4F4]">{name}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-[#C4C4C8]">{text}</p>
      <p className={cn('mt-4 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold', locked ? 'bg-white/[0.06] text-[#B4B4BA]' : 'bg-[#EEA527]/15 text-[#EEA527]')}>
        {locked && <Lock size={12} strokeWidth={2.5} />}{rule}
      </p>
    </motion.div>
  );
}

export default function WalletSection() {
  return (
    <section id="wallet" className="relative isolate overflow-hidden px-5 py-20 text-[#F4F4F4] sm:px-6 md:py-28" aria-labelledby="wallet-title">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="wallet-title" className="text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-[3.4rem]">
              <span className="font-medium text-[#F4F4F4]/55">The</span> wallet
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C4C4C8] md:text-lg">AX is the app's currency. Your AX sits in two balances, and each one has its own rule.</p>
          </div>
          <p className="flex items-center gap-3 text-4xl font-bold leading-none tracking-[-0.04em] text-[#F4F4F4] md:text-5xl">
            <AxCoin className="h-14 w-14 md:h-16 md:w-16" /> 1 AX = 1 PKR
          </p>
        </div>

        {/* Where your AX goes: top up, Play Balance, match, Winning Balance, then withdraw or store */}
        <div className="mt-14 flex flex-col items-center xl:flex-row xl:items-center xl:justify-center">
          <Step i={0} title="Top up" text="Add AX in the app." />
          <Flow label="Top up" />
          <Balance i={1} name="Play Balance" text="Top-ups and rewards land here. Spend it on entry fees." rule="Can't be withdrawn" locked />
          <Flow label="Entry fee" delay={0.4} />
          <Step i={2} title="Match" text="Play in the custom room with the ID from the app." />
          <Flow label="Prize" delay={0.8} gold />
          <Balance i={3} name="Winning Balance" text="Prize money lands here. Spend it in the store or take it out." rule="Withdraw all of it" gold />
          <Flow label="Cash out" delay={1.2} gold />
          <div className="flex w-full max-w-xs gap-3 xl:w-auto xl:flex-col">
            <Step i={4} title="Withdraw" text="Take it out as cash." className="xl:w-28" />
            <Step i={5} title="Store" text="Or spend it in the app." className="xl:w-28" />
          </div>
        </div>

        <div className="mt-10 flex justify-center xl:justify-start">
          <Link className="ag-link" to="/refund-policy">When entries are refunded <ArrowUpRight size={17} /></Link>
        </div>
      </div>
    </section>
  );
}
