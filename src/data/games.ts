/**
 * Games shown on the Explore Games page (/games).
 *
 * To add a game: put its cover + logo in design-assets/games, register it in
 * scripts/build-art.py (GAMES), run `python -I scripts/build-art.py`, then add an entry here.
 * Artwork sources are listed in design-assets/games/SOURCES.md.
 */
export type GameStatus = 'live' | 'soon' | 'planned';
export type GamePlatform = 'Mobile' | 'PC';

export interface Game {
  slug: string;
  name: string;
  /** Short name for buttons, e.g. "COD Mobile". */
  short: string;
  publisher: string;
  platform: GamePlatform;
  status: GameStatus;
  modes: string[];
  blurb: string;
  cover: string;
  /** CSS object-position for the cover, when the subject is off-centre. */
  coverPosition?: string;
  /** Official logo; when missing the name is set in the display font. */
  logo?: string;
}

export const STATUS_LABEL: Record<GameStatus, string> = {
  live: 'Live now',
  soon: 'Coming soon',
  planned: 'Planned',
};

export const GAMES: Game[] = [
  {
    slug: 'free-fire',
    name: 'Free Fire',
    short: 'Free Fire',
    publisher: 'Garena',
    platform: 'Mobile',
    status: 'live',
    modes: ['Battle Royale', 'Clash Squad 4v4', 'Solo · Duo · Squad'],
    blurb: 'Bermuda Battle Royale and Clash Squad tournaments are running on ArenaX today. Join a lobby, play, and climb the leaderboard.',
    cover: '/art/bg-bermuda.webp',
  },
  {
    slug: 'pubg-mobile',
    name: 'PUBG Mobile',
    short: 'PUBG Mobile',
    publisher: 'Krafton · Tencent Games',
    platform: 'Mobile',
    status: 'soon',
    modes: ['Battle Royale', 'Squad'],
    blurb: 'Classic battle royale on Erangel and beyond. Squad tournaments are next on the ArenaX roadmap.',
    cover: '/games/pubg-mobile.webp',
    logo: '/games/pubg-mobile-logo.webp',
  },
  {
    slug: 'codm',
    name: 'Call of Duty: Mobile',
    short: 'COD Mobile',
    publisher: 'Activision',
    platform: 'Mobile',
    status: 'soon',
    modes: ['Battle Royale', '5v5 Multiplayer'],
    blurb: 'Fast 5v5 multiplayer and battle royale. Built for quick-fire brackets and ranked squads.',
    cover: '/games/codm.webp',
    coverPosition: '12% 40%',
    logo: '/games/codm-logo.webp',
  },
  {
    slug: 'wild-rift',
    name: 'League of Legends: Wild Rift',
    short: 'Wild Rift',
    publisher: 'Riot Games',
    platform: 'Mobile',
    status: 'planned',
    modes: ['5v5 MOBA'],
    blurb: 'The 5v5 MOBA built for mobile. Team tournaments with drafts and series formats.',
    cover: '/games/wild-rift.webp',
    logo: '/games/wild-rift-logo.webp',
  },
  {
    slug: 'valorant',
    name: 'VALORANT',
    short: 'VALORANT',
    publisher: 'Riot Games',
    platform: 'PC',
    status: 'planned',
    modes: ['5v5 Tactical FPS'],
    blurb: 'Precise gunplay and agent abilities. Planned for when ArenaX expands to PC competition.',
    cover: '/games/valorant.webp',
    logo: '/games/valorant-logo.webp',
  },
  {
    slug: 'cs2',
    name: 'Counter-Strike 2',
    short: 'CS2',
    publisher: 'Valve',
    platform: 'PC',
    status: 'planned',
    modes: ['5v5 Tactical FPS'],
    blurb: 'The classic competitive shooter. Planned for ArenaX PC brackets.',
    cover: '/games/cs2.webp',
    coverPosition: '78% 50%',
    logo: '/games/cs2-logo.webp',
  },
  {
    slug: 'lol',
    name: 'League of Legends',
    short: 'League of Legends',
    publisher: 'Riot Games',
    platform: 'PC',
    status: 'planned',
    modes: ['5v5 MOBA'],
    blurb: 'The world’s biggest MOBA. Planned for team leagues on ArenaX PC.',
    cover: '/games/lol.webp',
    logo: '/games/lol-logo.webp',
  },
];
