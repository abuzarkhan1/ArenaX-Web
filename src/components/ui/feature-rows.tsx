import { Check, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AndroidPhone } from '@/components/ui/android-phone';
import { cn } from '@/lib/utils';

/* Rows of facts with art beside them. Rows swap sides on desktop and stack on phones.
   Used by the homepage Match formats and Host your own tournaments sections. */

export type Char = { src: string; w: number; h: number };

export type FeatureArt =
  | { kind: 'scene'; bg: string; bgClass: string; squad: Char[]; caption: string }
  | { kind: 'screen'; src: string; alt: string; caption: string };

export type FeatureRow = {
  id: string;
  label: string;
  /** Tailwind background class for the dot before the label. */
  dot: string;
  title: string;
  body: string;
  bullets: string[];
  stat?: { value: string; label: string };
  cta?: { text: string; href: string };
  art: FeatureArt;
};

function Art({ art }: { art: FeatureArt }) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#161616] md:max-w-md">
      {art.kind === 'scene' ? (
        <>
          <img src={art.bg} alt="" loading="lazy" className={cn('absolute inset-0 h-full w-full scale-110 object-cover', art.bgClass)} aria-hidden="true" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,#0B0D0C_8%,rgba(11,13,12,0.35)_55%,rgba(11,13,12,0.15))]" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-10 flex h-[78%] items-end justify-center" aria-hidden="true">
            {art.squad.map((c, i) => (
              <div
                key={c.src}
                className="relative h-full w-[16%] shrink-0"
                style={{ zIndex: 10 - Math.round(Math.abs(i - (art.squad.length - 1) / 2) * 2) }}
              >
                <img
                  src={c.src}
                  alt=""
                  width={c.w}
                  height={c.h}
                  loading="lazy"
                  draggable={false}
                  className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 select-none [filter:drop-shadow(0_18px_24px_rgba(0,0,0,0.7))]"
                />
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="absolute inset-0 flex justify-center bg-[radial-gradient(circle_at_50%_30%,rgba(62,207,142,0.18),transparent_65%)] pt-6">
          <AndroidPhone className="w-[46%]">
            <img src={art.src} alt={art.alt} loading="lazy" className="h-full w-full object-cover object-top" />
          </AndroidPhone>
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-[#0B0D0C]/80 px-4 py-2.5 backdrop-blur-sm">
        <span className="text-xs font-medium text-[#B4B4BA]">{art.caption}</span>
      </div>
    </div>
  );
}

function RowLink({ cta }: { cta: NonNullable<FeatureRow['cta']> }) {
  const inner = <>{cta.text} <ChevronRight size={18} /></>;
  return cta.href.startsWith('/') ? (
    <Link className="ag-link" to={cta.href}>{inner}</Link>
  ) : (
    <a className="ag-link" href={cta.href}>{inner}</a>
  );
}

/** `artFirst` puts the art on the left of the first row, so two sections using this don't look the same. */
export function FeatureRows({ rows, artFirst = false }: { rows: FeatureRow[]; artFirst?: boolean }) {
  return (
    <div>
      {rows.map((row, index) => (
        <div key={row.id} className={cn(index > 0 && 'border-t border-white/10')}>
          <div className={cn('flex flex-col gap-10 py-14 md:flex-row md:items-center md:gap-16 md:py-16', (index % 2 === 1) !== artFirst && 'md:flex-row-reverse')}>
            <div className="flex flex-1 flex-col gap-5">
              <p className="flex items-center gap-2 text-sm font-medium text-[#C4C4C8]">
                <span className={cn('h-1.5 w-1.5 rounded-full', row.dot)} aria-hidden="true" />
                {row.label}
              </p>

              <h3 className="text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-[1.85rem]">{row.title}</h3>

              <p className="leading-relaxed text-[#B4B4BA]">{row.body}</p>

              <ul className="flex flex-col gap-3">
                {row.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-[15px] text-[#E4E4E7]">
                    <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-md bg-[#3ECF8E] text-[#06170F]" aria-hidden="true">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>

              {(row.stat || row.cta) && (
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  {row.stat && (
                    <p className="flex items-baseline gap-2">
                      <span className="text-xl font-semibold tabular-nums tracking-[-0.02em]">{row.stat.value}</span>
                      <span className="text-sm text-[#8A8A92]">{row.stat.label}</span>
                    </p>
                  )}
                  {row.cta && <RowLink cta={row.cta} />}
                </div>
              )}
            </div>

            <div className="flex flex-1 items-center justify-center">
              <Art art={row.art} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default FeatureRows;
