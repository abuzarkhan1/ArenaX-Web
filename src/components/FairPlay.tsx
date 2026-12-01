import LegalPage, { type LegalSection } from './page/LegalPage';
import { seoFor } from '../data/seo';

const SECTIONS: LegalSection[] = [
  {
    id: 'mobile-only',
    title: 'Phones and tablets only',
    body: <p>Play on an Android phone or tablet. PC emulators (BlueStacks, LDPlayer, Gameloop, Nox) and keyboard or mouse adapters are not allowed. Players who use them are disqualified.</p>,
  },
  {
    id: 'uid-validation',
    title: 'Play with the UID you registered',
    body: <p>Register with your own Free Fire UID. Only registered UIDs may enter the custom room. If someone joins a slot with a different UID, that slot is disqualified.</p>,
  },
  {
    id: 'tamper-detection',
    title: 'Result screenshots',
    body: <p>We check submitted result screenshots for edits and for screenshots reused from other matches. If a screenshot has been edited or reused, the result does not count.</p>,
  },
  {
    id: 'hardware-bans',
    title: 'Cheating',
    body: <p>Using aimbots, wallhacks, speed hacks, or teaming up in solo matches gets you banned for good. Your account is closed and you lose your balance.</p>,
  },
];

export const FairPlay = () => (
  <LegalPage
    seo={seoFor('/fair-play')}
    crumb="Fair play"
    title="Fair play rules"
    subtitle="What gets you disqualified or banned."
    image="/art/bg-fairplay.webp"
    sections={SECTIONS}
    help={{ title: 'Reporting a cheater?', text: 'Send us their in-game name, UID, and a screenshot or video.' }}
  />
);

export default FairPlay;
