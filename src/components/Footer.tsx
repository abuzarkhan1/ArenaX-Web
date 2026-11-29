import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';

const NAV = [['Games', '/games'], ['About', '/about'], ['Careers', '/careers'], ['FAQs', '/faq'], ['Support', '/contact']];
const LEGAL = [['Terms', '/terms'], ['Privacy', '/privacy'], ['Refunds', '/refund-policy'], ['Fair play', '/fair-play']];
const SOCIAL = [
  ['Instagram', 'https://www.instagram.com/arenaxbattlefield'],
  ['YouTube', 'https://youtube.com/@arenax_15'],
  ['Facebook', 'https://www.facebook.com/share/17NfG8Syiq/'],
];

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  return (
    <footer className="ag-footer" aria-label="Site footer">
      <div className="ag-footer-top">
        <div>
          <Link to="/" aria-label="ArenaX home" className="ag-footer-brand"><img src="/logo.webp" alt="" width="44" height="44" /><span>Arena<em>X</em></span></Link>
          <p>Free Fire tournaments for Pakistan. Find your format, bring your squad, make every match count.</p>
          <a className="ag-footer-mail" href="mailto:arenasupport@gmail.com">arenasupport@gmail.com <ArrowUpRight size={15} /></a>
        </div>
        <nav aria-label="Explore"><h4>Explore</h4>{NAV.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}</nav>
        <nav aria-label="Policies"><h4>Policies</h4>{LEGAL.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}</nav>
        <nav aria-label="Social channels"><h4>Follow</h4>{SOCIAL.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight size={13} /></a>)}</nav>
      </div>
      <div className="ag-footer-bottom">
        <p>© {new Date().getFullYear()} ArenaX. ArenaX is an independent tournament platform and is not affiliated with, endorsed or sponsored by Garena. Free Fire, its characters and artwork are trademarks of Garena.</p>
        <button type="button" onClick={toTop}>Back to top <ArrowUp size={16} /></button>
      </div>
      <div className="ag-footer-word" aria-hidden="true">Arena<span>X</span></div>
    </footer>
  );
}
