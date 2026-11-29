import { Link } from 'react-router-dom';
import { ArrowUpRight, Crosshair, Users, ShieldCheck } from 'lucide-react';
import { SEO } from './SEO';
import PageHero from './page/PageHero';
import { SITE_URL } from '../data/app';

const PILLARS = [
  { icon: Crosshair, title: 'Competition with purpose.', text: 'Bermuda Battle Royale and Clash Squad offer different ways to play. Choose the format that fits your team.' },
  { icon: Users, title: 'A place for your squad.', text: 'Players and community organizers are at the centre of the experience. Clear information helps everyone arrive prepared.' },
  { icon: ShieldCheck, title: 'The details in the open.', text: 'Before you join, read the event rules, payment conditions, and fair-play policy. Know where to ask for help.' },
];

const MODES = [
  { title: 'Bermuda', label: 'Battle Royale · 48 players', image: '/art/bg-bermuda.webp' },
  { title: 'Clash Squad', label: 'Head to head · 4v4', image: '/art/bg-clash.webp' },
];

export default function About() {
  return (
    <>
      <SEO title="About ArenaX | Built for the competition" description="Meet ArenaX, a Free Fire tournament platform for mobile players in Pakistan." canonical={`${SITE_URL}/about`} />
      <PageHero crumb="About" title="For the players." highlight="For the next match." image="/art/bg-about.webp"
        subtitle="ArenaX brings Free Fire competition into one place for mobile players in Pakistan. Find a format, prepare your squad, and follow your match from entry to result." />

      <div className="ag-page-body">
        <div className="ag-about-grid">
          {PILLARS.map(({ icon: Icon, title, text }) => (
            <article key={title} className="ag-card ag-about-card">
              <span className="ag-tile"><Icon size={24} /></span>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <div className="ag-about-modes">
          {MODES.map((m) => (
            <a key={m.title} href="/#tournaments" className="ag-about-mode">
              <img src={m.image} alt="" width="1600" height="1200" loading="lazy" />
              <span className="ag-chip ag-chip--green">{m.label}</span>
              <strong>{m.title}</strong>
            </a>
          ))}
          <div className="ag-about-char" aria-hidden="true"><img src="/art/char-wukong.webp" alt="" width="531" height="726" loading="lazy" /></div>
        </div>

        <nav className="ag-pills" aria-label="Next steps">
          <Link to="/faq">Get your questions answered <ArrowUpRight size={17} /></Link>
          <Link to="/contact">Talk to the team <ArrowUpRight size={17} /></Link>
          <Link to="/fair-play">Read the fair-play policy <ArrowUpRight size={17} /></Link>
        </nav>
      </div>
    </>
  );
}
