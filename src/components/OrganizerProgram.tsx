import { FeatureRows, type FeatureRow } from '@/components/ui/feature-rows';

/* Homepage summary of organizing: create, run the room, get paid. The full story lives on /organizers. */

const MAX_ORGANIZER_CUT = 20;

const ROWS: FeatureRow[] = [
  {
    id: 'create',
    label: 'Create',
    dot: 'bg-[#3ECF8E]',
    title: 'Set up a match from the app',
    body: 'Fill in the match details on the Create Tournament screen. A new tournament is saved as a draft first.',
    bullets: ['Name, map and format', 'Entry fee and slots', 'Start time and description', `Your cut, from 0% to ${MAX_ORGANIZER_CUT}%`],
    stat: { value: '1 to 3', label: 'business days to get dashboard access' },
    cta: { text: 'Apply to organize', href: '/contact' },
    art: { kind: 'screen', src: '/app/org-create.webp', alt: 'ArenaX organizer app: Create Tournament form with name, game, map, format and description', caption: 'Create Tournament screen' },
  },
  {
    id: 'run',
    label: 'Run the room',
    dot: 'bg-[#EEA527]',
    title: 'Everything for match day on one screen',
    body: 'The Manage Tournament screen shows who registered and holds the room details for your match.',
    bullets: ['See registered teams', 'Add the room ID and password', 'Send announcements to every player', 'Post the match results'],
    art: { kind: 'screen', src: '/app/org-manage.webp', alt: 'ArenaX organizer app: Manage Tournament with registered teams, room details, announcements and match results', caption: 'Manage Tournament screen' },
  },
  {
    id: 'earnings',
    label: 'Get paid',
    dot: 'bg-[#FB7286]',
    title: `Take up to ${MAX_ORGANIZER_CUT}% of the entry fees`,
    body: 'When the match settles, your cut goes to an organizer balance, separate from your player wallet.',
    bullets: ['This month, average per event and players hosted', 'Pending amount until the match settles', 'Withdraw Funds on the Earnings screen', 'Brag Card to share your earnings'],
    stat: { value: `${MAX_ORGANIZER_CUT}%`, label: 'highest organizer cut' },
    cta: { text: 'How organizing works', href: '/organizers' },
    art: { kind: 'screen', src: '/app/org-earnings.webp', alt: 'ArenaX organizer app: Earnings screen with organizer balance and Withdraw Funds', caption: 'Earnings screen' },
  },
];

export default function OrganizerProgram() {
  return (
    <section id="organizers" className="relative isolate px-5 py-20 text-[#F4F4F4] sm:px-6 md:py-28" aria-labelledby="organizer-title">
      <div className="mx-auto w-full max-w-5xl">
        <div className="max-w-2xl">
          <h2 id="organizer-title" className="text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-[3.4rem]">
            Host your own tournaments <span className="text-[#3ECF8E]">and earn up to {MAX_ORGANIZER_CUT}%</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#C4C4C8] md:text-lg">
            Organizers create matches in the app, run the custom room and take up to {MAX_ORGANIZER_CUT}% of the entry fees. Apply from the app first. The ArenaX team reviews every application.
          </p>
        </div>

        <div className="mt-8 md:mt-12">
          <FeatureRows rows={ROWS} artFirst />
        </div>
      </div>
    </section>
  );
}
