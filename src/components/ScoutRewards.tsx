import { ArrowUpRight, Users, Gift } from 'lucide-react';

const HEADS = ['kelly', 'alok', 'wukong', 'moco', 'k', 'hayato-yagami', 'orion', 'laura', 'kla', 'kapella', 'clu', 'xayne', 'tatsuya', 'luna', 'nero'];

export default function ScoutRewards() {
  return (
    <section id="scout-rewards" className="ag-section ag-section--deep" aria-labelledby="community-title">
      <div className="ag-head">
        <div>
          <span className="ag-eyebrow">Better with your people</span>
          <h2 id="community-title" className="ag-h2">Bring your circle. <em>Build your squad.</em></h2>
        </div>
        <p className="ag-lead">There’s more to competition than the match. Explore referrals and available rewards inside ArenaX.</p>
      </div>

      <div className="ag-avatars" aria-hidden="true">
        <div className="ag-avatars-track">
          {[...HEADS, ...HEADS].map((h, i) => <img key={i} src={`/art/heads/${h}.webp`} alt="" width="96" height="96" loading="lazy" />)}
        </div>
      </div>

      <div className="ag-community">
        <article className="ag-card">
          <span className="ag-tile"><Users size={24} /></span>
          <div>
            <h3>Make the introduction</h3>
            <p>Find your referral options in the app and invite players you want to compete alongside. Review the current program’s eligibility and reward conditions.</p>
            <a className="ag-link" href="#download">Explore referrals <ArrowUpRight size={17} /></a>
          </div>
        </article>
        <article className="ag-card">
          <span className="ag-tile ag-tile--gold"><Gift size={24} /></span>
          <div>
            <h3>See what’s available</h3>
            <p>Browse the in-app rewards catalogue. Availability, redemption requirements, and amounts can change; confirm the details before redeeming.</p>
            <a className="ag-link" href="#download">Browse rewards <ArrowUpRight size={17} /></a>
          </div>
        </article>
      </div>
    </section>
  );
}
