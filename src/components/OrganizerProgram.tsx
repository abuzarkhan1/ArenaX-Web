import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { AndroidPhone } from '@/components/ui/android-phone';

const ease = [0.16, 1, 0.3, 1] as const;

/* Short homepage banner. The full organizer story lives on /organizers. */
export default function OrganizerProgram() {
  return (
    <section id="organizers" className="relative isolate px-5 py-20 text-[#F4F4F4] sm:px-6 md:py-28" aria-labelledby="organizer-title">
      <div className="relative mx-auto grid max-w-6xl items-center overflow-hidden rounded-3xl border border-white/10 bg-[#161616] md:grid-cols-[1.2fr_1fr]">
        <img src="/art/bg-organizer.webp" alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30 [filter:saturate(0.5)]" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,#161616_40%,rgba(22,22,22,0.6))]" aria-hidden="true" />

        <div className="relative p-7 sm:p-10 md:p-14">
          <h2 id="organizer-title" className="text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-[3.4rem]"><span className="font-medium text-[#F4F4F4]/55">Host</span> your own tournaments</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C4C4C8] md:text-lg">Create matches in the app, run the custom room and take up to 20% of the entry fees.</p>
          <Link className="ag-btn mt-8" to="/organizers">How organizing works <ArrowUpRight size={18} /></Link>
        </div>

        <div className="relative flex h-[260px] items-start justify-center gap-4 overflow-hidden pt-4 md:h-[420px] md:pt-12">
          <motion.div initial={{ y: 60, opacity: 0 }} whileInView={{ y: 24, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease }} className="-rotate-6">
            <AndroidPhone className="w-[150px] md:w-[190px]">
              <img src="/app/org-manage.webp" alt="ArenaX organizer app: Manage Tournament screen" width={600} height={1295} loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
            </AndroidPhone>
          </motion.div>
          <motion.div initial={{ y: 80, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.12, ease }} className="rotate-3">
            <AndroidPhone className="w-[150px] md:w-[190px]">
              <img src="/app/org-earnings.webp" alt="ArenaX organizer app: Earnings screen with organizer balance" width={600} height={1295} loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
            </AndroidPhone>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
