import { ArrowUpRight, Download, FileText, MessageCircle, ShieldCheck, Swords, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';

const STEPS = [
  { title: 'Install ArenaX', text: 'Download the Android app and set up your player profile.', icon: Download },
  { title: 'Choose a match', text: 'Review the schedule, entry details, and event rules.', icon: Swords },
  { title: 'Play and review', text: 'Follow the room instructions, then check your recorded result.', icon: Trophy },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="ag-section ag-section--deep" aria-labelledby="start-title">
      <div className="ag-head">
        <div>
          <span className="ag-eyebrow">Get started</span>
          <h2 id="start-title" className="ag-h2">How it <em>works</em></h2>
        </div>
        <a className="ag-link" href="#download">Get the app <ArrowUpRight size={18} /></a>
      </div>
      <ol className="ag-how">
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          return (
            <li key={step.title} className="ag-card">
              <span aria-hidden="true">0{i + 1}</span>
              <span className="ag-tile"><Icon size={22} /></span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          );
        })}
      </ol>
      <nav className="ag-pills" aria-label="Help and policies">
        <Link to="/fair-play"><ShieldCheck size={18} />Fair play</Link>
        <Link to="/refund-policy"><FileText size={18} />Refunds</Link>
        <Link to="/contact"><MessageCircle size={18} />Support</Link>
      </nav>
    </section>
  );
}
