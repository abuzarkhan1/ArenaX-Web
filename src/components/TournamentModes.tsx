import { Check, ChevronRight } from 'lucide-react';
import { AndroidPhone } from '@/components/ui/android-phone';
import { cn } from '@/lib/utils';

/* Match formats, one row per format: facts on one side, art on the other.
   Rows alternate sides on desktop and stack on phones. */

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

type Row = {
  id: string;
  label: string;
  dot: string;
  title: string;
  body: string;
  bullets: string[];
  stat: { value: string; label: string };
  cta: { text: string; href: string };
  art:
    | { kind: 'scene'; bg: string; bgPos: string; squad: Char[]; caption: string }
    | { kind: 'screen'; src: string; alt: string; caption: string };
};

const ROWS: Row[] = [
  {
    id: 'bermuda',
    label: 'Battle Royale · Bermuda',
    dot: 'bg-[#3ECF8E]',
    title: '48 players in one custom room',
    body: 'Every Bermuda match is one custom room with 48 slots. The team size decides how many teams fit.',
    bullets: ['Solo: 48 players, no teammates', 'Duo: 24 teams of two', 'Squad: 12 teams of four', 'Pick the format on the match card before you register'],
    stat: { value: '48', label: 'players per room' },
    cta: { text: 'How registration works', href: '#how-it-works' },
    art: { kind: 'scene', bg: '/art/bg-bermuda.webp', bgPos: 'object-[70%_70%]', squad: [C.alok, C.k, C.kelly, C.moco], caption: 'Bermuda · Solo, Duo, Squad' },
  },
  {
    id: 'clash',
    label: 'Clash Squad',
    dot: 'bg-[#EEA527]',
    title: 'Your squad against one other squad',
    body: 'Two squads of four in one room, played over several rounds.',
    bullets: ['4 players per team', '2 teams, 8 players in the room', 'Played round by round', 'The host posts the result in the app'],
    stat: { value: '4v4', label: 'one room, two squads' },
    cta: { text: 'Fair play rules', href: '/fair-play' },
    art: { kind: 'scene', bg: '/art/bg-clash.webp', bgPos: 'object-[70%_30%] blur-[3px]', squad: [C.hayato, C.orion, C.wukong, C.alok], caption: 'Clash Squad · 4v4' },
  },
  {
    id: 'match-card',
    label: 'Before you register',
    dot: 'bg-[#FB7286]',
    title: 'Every match card shows the numbers',
    body: 'You see the cost and the prize before you pay. Entry fees are paid in AX from your Play balance.',
    bullets: ['Entry fee in AX', 'Prize pool', 'Start time and open slots', 'Room ID and password show after you register'],
    stat: { value: '1 AX = 1 PKR', label: 'entry fees and prizes' },
    cta: { text: 'Download the app', href: '#download' },
    art: { kind: 'screen', src: '/app/details.webp', alt: 'ArenaX app: tournament details with entry, prize pool, players and check-in', caption: 'Tournament details screen' },
  },
];

function Art({ art }: { art: Row['art'] }) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#161616] md:max-w-md">
      {art.kind === 'scene' ? (
        <>
          <img src={art.bg} alt="" loading="lazy" className={cn('absolute inset-0 h-full w-full scale-110 object-cover', art.bgPos)} aria-hidden="true" />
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

export default function TournamentModes() {
  return (
    <section id="tournaments" className="relative isolate scroll-mt-20 px-5 py-20 text-[#F4F4F4] sm:px-6 md:py-28" aria-labelledby="competition-title">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mx-auto max-w-xl text-center">
          <h2 id="competition-title" className="text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-[3.4rem]">
            Match formats
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#C4C4C8] md:text-lg">
            Free Fire matches on ArenaX are Bermuda Battle Royale or Clash Squad. Every match lists its entry fee, prize pool, start time and open slots before you register.
          </p>
        </div>

        <div className="mt-8 md:mt-12">
          {ROWS.map((row, index) => (
            <div key={row.id} className={cn(index > 0 && 'border-t border-white/10')}>
              <div className={cn('flex flex-col gap-10 py-14 md:flex-row md:items-center md:gap-16 md:py-16', index % 2 === 1 && 'md:flex-row-reverse')}>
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

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <p className="flex items-baseline gap-2">
                      <span className="text-xl font-semibold tabular-nums tracking-[-0.02em]">{row.stat.value}</span>
                      <span className="text-sm text-[#8A8A92]">{row.stat.label}</span>
                    </p>
                    <a className="ag-link" href={row.cta.href}>
                      {row.cta.text} <ChevronRight size={18} />
                    </a>
                  </div>
                </div>

                <div className="flex flex-1 items-center justify-center">
                  <Art art={row.art} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
