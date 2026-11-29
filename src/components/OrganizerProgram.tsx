import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const STEPS = [
  { name: 'Set the stage', desc: 'Choose a format and schedule.' },
  { name: 'Prepare the lobby', desc: 'Share entry details and room instructions.' },
  { name: 'Finish it properly', desc: 'Confirm results and next steps.' },
];

const SCREENS = [
  { src: '/app/org-manage.webp', alt: 'ArenaX organizer app: manage tournament screen with teams, room details, announcements and results' },
  { src: '/app/org-dashboard.webp', alt: 'ArenaX organizer app: dashboard with active tournaments and total earnings' },
  { src: '/app/org-earnings.webp', alt: 'ArenaX organizer app: earnings screen with organizer balance and revenue chart' },
];

export default function OrganizerProgram() {
  return (
    <section id="organizers" className="ag-section ag-org" aria-labelledby="organizer-title">
      <div className="ag-org-bg" aria-hidden="true"><img src="/art/bg-organizer.webp" alt="" width="1600" height="900" loading="lazy" /></div>
      <div className="ag-org-grid">
        <div>
          <span className="ag-eyebrow ag-eyebrow--gold">For organizers</span>
          <h2 id="organizer-title" className="ag-h2">Host a <span className="gold">tournament</span></h2>
          <p className="ag-lead">Bring your community to ArenaX. Create events, manage lobbies, post results and track your earnings from one dashboard.</p>
          <div className="ag-org-rows">
            {STEPS.map((s, i) => (
              <div className="ag-org-row" key={s.name}>
                <span className="ag-tile ag-tile--gold">0{i + 1}</span>
                <div><h3>{s.name}</h3><p>{s.desc}</p></div>
              </div>
            ))}
          </div>
          <Link className="ag-btn" to="/contact">Contact ArenaX <ArrowUpRight size={18} /></Link>
        </div>
        <div className="ag-phones">
          {SCREENS.map((s) => (
            <div className="ag-phone" key={s.src}>
              <img src={s.src} alt={s.alt} width="600" height="1295" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
