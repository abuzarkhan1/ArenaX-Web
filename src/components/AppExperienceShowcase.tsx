import { useLayoutEffect, useRef, useState } from 'react';
import { Crosshair, ShieldCheck, Trophy, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  { title: 'Find your match.', label: 'DISCOVER', text: 'Choose a format and read the event details.', icon: Crosshair, screen: '/app/tournaments.webp', alt: 'ArenaX app: Bermuda tournament list with prize pools and entry fees' },
  { title: 'Get your squad ready.', label: 'PREPARE', text: 'Confirm your lineup and match instructions.', icon: Users, screen: '/app/details.webp', alt: 'ArenaX app: tournament details with entry, prize pool, players and check-in' },
  { title: 'Make your game count.', label: 'COMPETE', text: 'Play, submit your result, and review standings.', icon: Trophy, screen: '/app/leaderboard.webp', alt: 'ArenaX app: Battle Royale leaderboard with podium and player standings' },
  { title: 'Know what comes next.', label: 'RESULTS', text: 'Check your result and wallet activity.', icon: ShieldCheck, screen: '/app/wallet.webp', alt: 'ArenaX app: wallet with play balance, winning balance and transactions' },
];

export default function AppExperienceShowcase() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const touchX = useRef<number | null>(null);
  const go = (dir: number) => setActive((a) => (a + dir + CHAPTERS.length) % CHAPTERS.length);
  const onTouchStart = (e: React.TouchEvent) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    touchX.current = null;
  };
  const ActiveIcon = CHAPTERS[active].icon;

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        root.current?.querySelectorAll('[data-journey-step]').forEach((el, i) => {
          ScrollTrigger.create({ trigger: el, start: 'top 62%', end: 'bottom 62%', onEnter: () => setActive(i), onEnterBack: () => setActive(i) });
        });
      }, root);
      return () => ctx.revert();
    });
    return () => media.revert();
  }, []);

  return (
    <section className="ag-section" id="app-showcase" ref={root} aria-labelledby="journey-title">
      <div className="ag-head">
        <div>
          <span className="ag-eyebrow">The player journey</span>
          <h2 id="journey-title" className="ag-h2">From lobby to <em>leaderboard</em></h2>
        </div>
        <p className="ag-lead">These are real screens from the ArenaX Android app. Tap a step to see it.</p>
      </div>

      <div className="ag-journey">
        <div className="ag-journey-device">
          {/* Compact step tabs: shown on phones and tablets instead of the long step list */}
          <div className="ag-journey-tabs" role="tablist" aria-label="Player journey steps">
            {CHAPTERS.map((c, i) => (
              <button type="button" role="tab" key={c.label} aria-selected={active === i} onClick={() => setActive(i)}>
                <span>0{i + 1}</span>{c.label}
              </button>
            ))}
          </div>
          <div className="ag-device-glow" aria-hidden="true" />
          <div className="ag-phone" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <div className="ag-screen-stack">
              {CHAPTERS.map((c, i) => (
                <img key={c.screen} src={c.screen} alt={active === i ? c.alt : ''} aria-hidden={active !== i} data-on={active === i} width="600" height="1295" loading="lazy" />
              ))}
            </div>
          </div>
          <p className="ag-device-caption"><span className="ag-chip ag-chip--green">0{active + 1} / 04</span> {CHAPTERS[active].label}</p>

          <div className="ag-journey-active" aria-live="polite">
            <span className="ag-tile"><ActiveIcon size={22} /></span>
            <div>
              <small>0{active + 1} · {CHAPTERS[active].label}</small>
              <strong>{CHAPTERS[active].title}</strong>
              <span>{CHAPTERS[active].text}</span>
            </div>
          </div>
          <div className="ag-journey-nav">
            <button type="button" onClick={() => go(-1)} aria-label="Previous step"><ChevronLeft size={20} /></button>
            <span aria-hidden="true">{CHAPTERS.map((c, i) => <i key={c.label} data-on={active === i} />)}</span>
            <button type="button" onClick={() => go(1)} aria-label="Next step"><ChevronRight size={20} /></button>
          </div>
          <a className="ag-link ag-journey-cta" href="#download">Ready for your first match? <ChevronRight size={18} /></a>
        </div>

        <div className="ag-steps" role="group" aria-label="Player journey steps">
          {CHAPTERS.map((c, i) => {
            const Icon = c.icon;
            return (
              <button type="button" className="ag-step" data-journey-step key={c.label} aria-pressed={active === i} onClick={() => setActive(i)}>
                <span className="ag-step-num">0{i + 1}</span>
                <span>
                  <small>{c.label}</small>
                  <strong className="ag-step-title">{c.title}</strong>
                  <span className="ag-step-text">{c.text}</span>
                </span>
                <span className="ag-tile"><Icon size={22} /></span>
              </button>
            );
          })}
          <a className="ag-link" href="#download" style={{ marginTop: 12 }}>Ready for your first match? <ChevronRight size={18} /></a>
        </div>
      </div>
    </section>
  );
}
