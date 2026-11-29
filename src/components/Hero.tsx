import { useLayoutEffect, useRef } from 'react';
import { ArrowDown, Crosshair, Download, Smartphone, Swords, Users } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { trackDownload } from '../utils/analytics';
const APK_URL = 'https://github.com/abuzarkhan1/ArenaX-Web/releases/download/v2.6/ArenaX.apk';

gsap.registerPlugin(ScrollTrigger);



const STRIP = [
  { icon: Crosshair, label: 'Battle Royale', value: 'Bermuda', href: '#tournaments' },
  { icon: Swords, label: 'Head to head', value: 'Clash Squad 4v4', href: '#tournaments' },
  { icon: Users, label: 'Formats', value: 'Solo · Duo · Squad', href: '#tournaments' },
  { icon: Smartphone, label: 'Android app', value: 'Version 2.6.0', href: '#download' },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('[data-rise]', { y: 36, opacity: 0, duration: 0.9, stagger: 0.09, ease: 'power3.out' });
        gsap.from('.ag-char--center', { y: 80, opacity: 0, duration: 1.1, ease: 'power3.out', delay: 0.15 });
        gsap.from('.ag-char--left, .ag-char--right', { y: 60, opacity: 0, duration: 1.1, ease: 'power3.out', delay: 0.35 });
        gsap.from('.ag-match, .ag-coin', { scale: 0.85, opacity: 0, duration: 0.8, ease: 'back.out(1.6)', delay: 0.8, stagger: 0.15 });
        gsap.to('.ag-hero-bg img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
      }, root);
      return () => ctx.revert();
    });

    // Subtle parallax on the characters for mouse users
    const el = stage.current;
    if (el && window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
      const chars = el.querySelectorAll<HTMLElement>('[data-depth]');
      const onMove = (e: PointerEvent) => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        chars.forEach((c) => {
          const d = Number(c.dataset.depth);
          gsap.to(c, { x: x * d, y: y * d * 0.4, duration: 0.8, ease: 'power2.out', overwrite: 'auto' });
        });
      };
      window.addEventListener('pointermove', onMove, { passive: true });
      return () => { window.removeEventListener('pointermove', onMove); media.revert(); };
    }
    return () => media.revert();
  }, []);

  return (
    <section ref={root} className="ag-hero" aria-labelledby="hero-title">
      <div className="ag-hero-bg" aria-hidden="true">
        <img src="/art/bg-hero.webp" alt="" width="1600" height="1200" {...{ fetchpriority: "high" }} />
      </div>

      <div className="ag-hero-grid">
        <div className="ag-hero-copy">
          <span className="ag-eyebrow" data-rise>Pakistan's Free Fire battleground</span>
          <h1 id="hero-title" data-rise>
            <span>Ready for</span>
            <span>the <span className="ag-hl">arena?</span></span>
          </h1>
          <p className="ag-hero-intro" data-rise>Find your format. Bring your squad. Make every match count on ArenaX.</p>
          <div className="ag-hero-actions" data-rise>
            <a className="ag-btn" href={APK_URL} onClick={() => trackDownload('ArenaX.apk', 'Android', '2.6.0')}>
              <Download size={18} strokeWidth={2.5} /> Download for Android
            </a>
            <a className="ag-btn ag-btn--ghost" href="#tournaments">Explore tournaments <ArrowDown size={17} /></a>
          </div>
        </div>

        <div ref={stage} className="ag-hero-stage" aria-label="Free Fire characters Kelly, Alok and Hayato">
          <div className="ag-hero-ring" aria-hidden="true" />
          <div className="ag-hero-floor" aria-hidden="true" />
          <img className="ag-char ag-char--left" data-depth="-14" src="/art/char-kelly.webp" alt="" width="417" height="695" />
          <img className="ag-char ag-char--right" data-depth="-10" src="/art/char-hayato-yagami.webp" alt="" width="325" height="709" />
          <img className="ag-char ag-char--center" data-depth="22" src="/art/char-alok.webp" alt="Alok from Free Fire" width="324" height="741" />

          <div className="ag-float ag-coin" aria-hidden="true">
            <i>AX</i>
            <div>190 AX<small>Play wallet</small></div>
          </div>

          <div className="ag-float ag-match" aria-label="Example featured match card from the ArenaX app">
            <div className="ag-match-top">
              <span className="ag-chip ag-chip--gold">★ Featured</span>
              <span className="ag-chip">Upcoming</span>
            </div>
            <h3>New Night BOOYAH</h3>
            <div className="ag-match-tags"><span className="ag-chip">Duo</span><span className="ag-chip">Bermuda</span></div>
            <div className="ag-match-stats">
              <div><small>Prize pool</small><strong className="g">Rs 3,200</strong></div>
              <div><small>Entry</small><strong>200 AX</strong></div>
              <div><small>Slots</small><strong>19/20</strong></div>
            </div>
            <div className="ag-match-join"><span>JOIN</span><span>VIEW DETAILS</span></div>
          </div>
        </div>
      </div>

      <nav className="ag-hero-strip" aria-label="Quick links">
        {STRIP.map(({ icon: Icon, label, value, href }) => (
          <a key={value} href={href}>
            <span className="ag-tile"><Icon size={20} /></span>
            <span><small>{label}</small><strong>{value}</strong></span>
          </a>
        ))}
      </nav>
    </section>
  );
}
