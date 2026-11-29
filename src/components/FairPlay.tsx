import { Scan, Smartphone } from 'lucide-react';
import LegalPage, { type LegalSection } from './page/LegalPage';
import { SITE_URL } from '../data/app';

const SECTIONS: LegalSection[] = [
  {
    id: 'mobile-only',
    title: 'Mobile Touchscreen Devices Only',
    body: <p>ArenaX tournaments are strictly restricted to authentic physical mobile devices (Android smartphones and tablets). Running the game or ArenaX client via PC emulators (e.g. BlueStacks, LDPlayer, Gameloop) or using mouse and keyboard mapping hardware is strictly prohibited and results in immediate disqualification.</p>,
    note: { tone: 'red', icon: Smartphone, text: 'PC emulators (BlueStacks, LDPlayer, Gameloop, Nox) and external USB input controllers are strictly prohibited. Violators face instant disqualification.' },
  },
  {
    id: 'uid-validation',
    title: 'In-Game UID Validation',
    body: <p>Every player must register with their genuine Free Fire UID. Custom room slots lock strictly to registered players. If an unverified guest or substitute UID enters the custom room, that slot is flagged and disqualified automatically.</p>,
  },
  {
    id: 'tamper-detection',
    title: 'Anti-Photoshop & Tamper Detection',
    body: <p>Scoreboard victory submissions are analyzed by the ArenaX Vision Engine. The system checks image metadata, resolution signatures, font consistency, and pixel patterns to detect altered kill tallies or duplicate screenshot submissions.</p>,
    note: { tone: 'green', icon: Scan, text: 'ArenaX Vision Engine verifies pixel histograms, font anti-aliasing, and EXIF timestamp signatures to reject forged or reused victory screenshots.' },
  },
  {
    id: 'hardware-bans',
    title: 'Lifetime Hardware Bans',
    body: <p>Players verified to be using third-party aimbots, ESP wallhacks, speed mods, or teaming in solo scrims receive a permanent device hardware ban, account closure, and forfeiture of all balances.</p>,
  },
];

export const FairPlay = () => (
  <LegalPage
    seo={{
      title: 'Zero-Tolerance Fair Play - ArenaX Esports Platform',
      description: 'ArenaX Fair Play and Anti-Cheat Policy. Learn about our emulator restrictions, UID validation, and permanent hardware bans.',
      canonical: `${SITE_URL}/fair-play`,
    }}
    crumb="Fair Play"
    title="Fair Play"
    highlight="Policy"
    subtitle="Zero tolerance for unfair software, emulator advantages, or match tampering."
    image="/art/bg-fairplay.webp"
    sections={SECTIONS}
    help={{ title: 'Report Cheater or Suspect?', text: 'Submit in-game player IGN, UID, match replay link, or unedited screenshot to our anti-cheat investigation unit.' }}
  />
);

export default FairPlay;
