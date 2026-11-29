import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './primitives';

const FORMATS = {
  squad: { label: 'Squad', teams: '12 squads', description: 'Four players. One plan. Bring your squad into a 48-player battle royale.' },
  duo: { label: 'Duo', teams: '24 duos', description: 'Find your partner and coordinate your next move in a 48-player field.' },
  solo: { label: 'Solo', teams: '48 players', description: 'Every decision is yours. Take on the battlefield on your own.' },
};

export default function TournamentModes() {
  const [format, setFormat] = useState<keyof typeof FORMATS>('squad');
  return (
    <section id="tournaments" className="ag-section" aria-labelledby="competition-title">
      <div className="ag-head">
        <div>
          <span className="ag-eyebrow">Tournament feed</span>
          <h2 id="competition-title" className="ag-h2">Choose your <em>arena</em></h2>
        </div>
        <p className="ag-lead">Two ways to compete. Pick a mode, check the entry and prize pool in the app, and lock your slot.</p>
      </div>

      <div className="ag-modes">
        <Reveal className="ag-mode">
          <img src="/art/bg-bermuda.webp" alt="" width="1600" height="1200" loading="lazy" />
          <div className="ag-mode-top">
            <div><span className="ag-chip ag-chip--green">Battle Royale</span><span className="ag-chip">Bermuda</span></div>
          </div>
          <div className="ag-mode-num" aria-hidden="true">48</div>
          <h3>Bermuda</h3>
          <div className="ag-seg" role="group" aria-label="Bermuda team format">
            {(Object.keys(FORMATS) as (keyof typeof FORMATS)[]).map((key) => (
              <button key={key} type="button" aria-pressed={format === key} onClick={() => setFormat(key)}>{FORMATS[key].label}</button>
            ))}
          </div>
          <p aria-live="polite">{FORMATS[format].description}</p>
          <div className="ag-mode-foot">
            <span className="ag-chip">{FORMATS[format].teams}</span>
            <a href="#download" className="ag-link">Find Bermuda matches <ArrowUpRight size={18} /></a>
          </div>
        </Reveal>

        <Reveal className="ag-mode" delay={100}>
          <img src="/art/bg-clash.webp" alt="" width="1600" height="1200" loading="lazy" />
          <div className="ag-mode-top">
            <div><span className="ag-chip ag-chip--gold">Head to head</span><span className="ag-chip">Clash Squad</span></div>
          </div>
          <div className="ag-mode-num" aria-hidden="true">4<small>v</small>4</div>
          <h3>Clash Squad</h3>
          <p>Two squads. Head-to-head rounds. Bring your four and make every call, trade, and comeback count.</p>
          <div className="ag-mode-foot">
            <span className="ag-chip">4 players per squad</span>
            <a href="#download" className="ag-link">Explore Clash Squad <ArrowUpRight size={18} /></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
