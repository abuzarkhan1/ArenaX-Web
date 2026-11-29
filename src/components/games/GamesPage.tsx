import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe2, Plus } from 'lucide-react';
import { SEO } from '../SEO';
import { GAMES, type Game } from '../../data/games';
import GameCard from './GameCard';
import { suggestGameUrl } from './links';
import { SITE_URL } from '../../data/app';

const FILTERS: { label: string; test: (g: Game) => boolean }[] = [
  { label: 'All games', test: () => true },
  { label: 'Live now', test: (g) => g.status === 'live' },
  { label: 'Mobile', test: (g) => g.platform === 'Mobile' },
  { label: 'PC', test: (g) => g.platform === 'PC' },
  { label: 'Coming soon', test: (g) => g.status !== 'live' },
];

// Hero background mosaic (CS2's flat orange key art reads as a blank tile, so it is left out here)
const MOSAIC = GAMES.filter((g) => g.slug !== 'cs2').slice(0, 6);

export default function GamesPage() {
  const [filter, setFilter] = useState(0);
  const shown = GAMES.filter(FILTERS[filter].test);
  const featured = shown.find((g) => g.status === 'live');
  const rest = shown.filter((g) => g !== featured);
  const liveCount = GAMES.filter((g) => g.status === 'live').length;
  const comingCount = GAMES.length - liveCount;

  return (
    <>
      <SEO
        title="Games | ArenaX Esports Tournament Platform"
        description="Explore the games on ArenaX. Free Fire tournaments are live now, with PUBG Mobile, Call of Duty: Mobile, Wild Rift, VALORANT, Counter-Strike 2 and League of Legends on the roadmap."
        canonical={`${SITE_URL}/games`}
      />

      <header className="ag-games-hero">
        <div className="ag-games-mosaic" aria-hidden="true">
          {MOSAIC.map((g) => <img key={g.slug} src={g.cover} alt="" width="1200" height="675" />)}
        </div>
        <nav aria-label="Breadcrumb" className="ag-crumb">
          <Link to="/">ArenaX</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Games</span>
        </nav>
        <h1>One arena. <em>Every battleground.</em></h1>
        <p className="ag-page-sub">ArenaX is building a worldwide tournament platform. Free Fire is live now, and more of the world’s biggest competitive games are on the way.</p>
        <div className="ag-page-meta">
          <span className="ag-chip ag-chip--live">{liveCount} live</span>
          <span className="ag-chip ag-chip--gold">{comingCount} on the roadmap</span>
          <span className="ag-chip"><Globe2 size={13} aria-hidden="true" /> Worldwide</span>
        </div>
      </header>

      <div className="ag-page-body">
        <div className="ag-filter ag-games-filter" role="group" aria-label="Filter games">
          {FILTERS.map((f, i) => (
            <button type="button" key={f.label} aria-pressed={filter === i} onClick={() => setFilter(i)}>
              {f.label} <span>{GAMES.filter(f.test).length}</span>
            </button>
          ))}
        </div>

        <div className="ag-games-grid" aria-live="polite">
          {featured && <GameCard game={featured} featured />}
          {rest.map((g) => <GameCard key={g.slug} game={g} />)}
          <a className="ag-game-suggest" href={suggestGameUrl()} target="_blank" rel="noopener noreferrer">
            <span className="ag-tile ag-tile--gold"><Plus size={26} /></span>
            <strong>Your game next?</strong>
            <span>Tell us what your squad plays on WhatsApp</span>
          </a>
        </div>

        <p className="ag-games-legal">
          Game names, logos and artwork are trademarks of their respective owners (Garena, Krafton, Tencent Games, Activision, Riot Games and Valve).
          ArenaX is an independent platform and is not affiliated with, endorsed or sponsored by any of these publishers.
          Titles marked “Coming soon” or “Planned” are not yet available on ArenaX.
        </p>
      </div>
    </>
  );
}
