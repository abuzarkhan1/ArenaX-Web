import { useState } from 'react';
import { Reveal } from './primitives';

const TIERS = [
  { name: 'Bronze', min: 0, badge: 'bronze' },
  { name: 'Silver', min: 1000, badge: 'silver' },
  { name: 'Gold', min: 2000, badge: 'gold' },
  { name: 'Platinum', min: 3200, badge: 'platinum' },
  { name: 'Diamond', min: 4600, badge: 'diamond' },
  { name: 'Heroic', min: 6200, badge: 'heroic' },
  { name: 'Master', min: 8000, badge: 'master' },
  { name: 'Grandmaster', min: 10000, badge: 'grandmaster' },
];

export default function LeaderboardTiers() {
  const [selected, setSelected] = useState(5);
  const tier = TIERS[selected];
  return (
    <section id="ranks" className="ag-section ag-section--deep" aria-labelledby="ranks-title">
      <div className="ag-head">
        <div>
          <span className="ag-eyebrow ag-eyebrow--gold">Competitive ranks</span>
          <h2 id="ranks-title" className="ag-h2">Climb the <span className="gold">rank ladder</span></h2>
        </div>
        <p className="ag-lead">Eight divisions from Bronze to Grandmaster. Select a rank to see where it starts.</p>
      </div>

      <div className="ag-ranks">
        <Reveal className="ag-card ag-rank-hero">
          <div>
            <img key={tier.name} src={`/ranks/refreshed/${tier.badge}.png`} width="260" height="260" alt={`${tier.name} rank emblem`} />
            <h3>{tier.name}</h3>
            <p>{tier.min.toLocaleString()}+ POINTS</p>
          </div>
        </Reveal>
        <div className="ag-rank-list" role="group" aria-label="Explore rank divisions">
          {TIERS.map((item, i) => (
            <button type="button" className="ag-rank-row" key={item.name} aria-pressed={selected === i} onClick={() => setSelected(i)}>
              <span>#{i + 1}</span>
              <img src={`/ranks/refreshed/${item.badge}.png`} alt="" width="48" height="48" loading="lazy" />
              <strong>{item.name}</strong>
              <em>{item.min.toLocaleString()}+</em>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
