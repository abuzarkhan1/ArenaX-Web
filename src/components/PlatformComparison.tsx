import { ArrowUpRight, ShieldCheck, FileText, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const GUIDES = [
  { title: 'Fair play', text: 'Player conduct and competition rules.', href: '/fair-play', label: 'Read policy', icon: ShieldCheck },
  { title: 'Refunds', text: 'Cancellations and entry balance terms.', href: '/refund-policy', label: 'Refund policy', icon: FileText },
  { title: 'Support', text: 'Account, match, and payment questions.', href: '/contact', label: 'Contact support', icon: MessageCircle },
];

export default function PlatformComparison() {
  return (
    <section id="comparison" className="ag-section" aria-labelledby="trust-title">
      <div className="ag-head">
        <div>
          <span className="ag-eyebrow">Play it fair</span>
          <h2 id="trust-title" className="ag-h2">Help and <em>policies</em></h2>
        </div>
        <Link className="ag-link" to="/terms">Terms <ArrowUpRight size={17} /></Link>
      </div>
      <div className="ag-help">
        {GUIDES.map(({ icon: Icon, ...g }) => (
          <Link key={g.title} to={g.href} className="ag-card">
            <span className="ag-tile"><Icon size={22} /></span>
            <h3>{g.title}</h3>
            <p>{g.text}</p>
            <span className="ag-link">{g.label} <ArrowUpRight size={17} /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
