import { FeatureRows, type Char, type FeatureRow } from '@/components/ui/feature-rows';

/* Match formats, one row per format: facts on one side, art on the other. */

const C = {
  kelly: { src: '/art/char-kelly.webp', w: 417, h: 695 },
  k: { src: '/art/char-k.webp', w: 419, h: 692 },
  alok: { src: '/art/char-alok.webp', w: 324, h: 741 },
  moco: { src: '/art/char-moco.webp', w: 337, h: 732 },
  hayato: { src: '/art/char-hayato-yagami.webp', w: 325, h: 709 },
  orion: { src: '/art/char-orion.webp', w: 463, h: 788 },
  wukong: { src: '/art/char-wukong.webp', w: 531, h: 726 },
} satisfies Record<string, Char>;

const ROWS: FeatureRow[] = [
  {
    id: 'bermuda',
    label: 'Battle Royale · Bermuda',
    dot: 'bg-[#3ECF8E]',
    title: '48 players in one custom room',
    body: 'Every Bermuda match is one custom room with 48 slots. The team size decides how many teams fit.',
    bullets: ['Solo: 48 players, no teammates', 'Duo: 24 teams of two', 'Squad: 12 teams of four', 'Pick the format on the match card before you register'],
    stat: { value: '48', label: 'players per room' },
    cta: { text: 'How registration works', href: '#how-it-works' },
    art: { kind: 'scene', bg: '/art/bg-bermuda.webp', bgClass: 'object-[70%_70%]', squad: [C.alok, C.k, C.kelly, C.moco], caption: 'Bermuda · Solo, Duo, Squad' },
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
    art: { kind: 'scene', bg: '/art/bg-clash.webp', bgClass: 'object-[70%_30%] blur-[3px]', squad: [C.hayato, C.orion, C.wukong, C.alok], caption: 'Clash Squad · 4v4' },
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
          <FeatureRows rows={ROWS} />
        </div>
      </div>
    </section>
  );
}
