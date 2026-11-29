import { ArrowUpRight, Bell, Monitor, Smartphone } from 'lucide-react';
import { STATUS_LABEL, type Game } from '../../data/games';
import { requestGameUrl } from './links';

/** One game tile on the Explore Games page. The live game gets a wider featured layout. */
export default function GameCard({ game, featured = false }: { game: Game; featured?: boolean }) {
  const PlatformIcon = game.platform === 'PC' ? Monitor : Smartphone;
  const live = game.status === 'live';

  return (
    <article className={`ag-game${featured ? ' ag-game--featured' : ''}`} data-status={game.status}>
      <img className="ag-game-cover" src={game.cover} alt="" width="1200" height="675" loading="lazy" style={game.coverPosition ? { objectPosition: game.coverPosition } : undefined} />
      <div className="ag-game-top">
        <span className={`ag-chip ${live ? 'ag-chip--live' : game.status === 'soon' ? 'ag-chip--gold' : ''}`}>{STATUS_LABEL[game.status]}</span>
        <span className="ag-chip"><PlatformIcon size={13} aria-hidden="true" /> {game.platform}</span>
      </div>
      <div className="ag-game-body">
        {game.logo ? (
          <>
            <img className="ag-game-logo" src={game.logo} alt="" loading="lazy" />
            <h3 className="ag-sr">{game.name}</h3>
          </>
        ) : (
          <h3 className="ag-game-wordmark">{game.name}</h3>
        )}
        <p className="ag-game-pub">{game.publisher}</p>
        {featured && <p className="ag-game-blurb">{game.blurb}</p>}
        <div className="ag-game-modes">{game.modes.map((m) => <span key={m} className="ag-chip">{m}</span>)}</div>
        <div className="ag-game-foot">
          {live ? (
            <a className="ag-btn ag-btn--sm" href="/#tournaments">Play tournaments <ArrowUpRight size={16} /></a>
          ) : (
            <a className="ag-link" href={requestGameUrl(game.name)} target="_blank" rel="noopener noreferrer">
              <Bell size={16} aria-hidden="true" /> Request {game.short}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
