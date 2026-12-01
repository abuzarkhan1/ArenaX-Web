import LegalPage, { LegalList, type LegalSection } from './page/LegalPage';
import { seoFor } from '../data/seo';

const SECTIONS: LegalSection[] = [
  {
    id: 'acceptance',
    title: 'Agreeing to these terms',
    body: <p>By using the ArenaX app or website, you agree to these terms. If you don't agree, don't use ArenaX. We may change these terms when we add features or when the law changes.</p>,
  },
  {
    id: 'eligibility',
    title: 'Who can play',
    body: (
      <LegalList
        items={[
          'You must be 18 or older, or have permission from a parent or guardian.',
          'You must live in Pakistan, or in another country where skill-based tournaments are legal.',
          'Your registration details must be true, including your Free Fire name and UID.',
          'One account per person. We close extra accounts made to collect bonuses.',
        ]}
      />
    ),
  },
  {
    id: 'security',
    title: 'Your account and money',
    body: <p>Keep your login password and your 6-digit fund password to yourself. ArenaX staff will never ask for them. You are responsible for every registration and transaction made from your account.</p>,
  },
  {
    id: 'classification',
    title: 'Skill, not chance',
    body: <p>Results in ArenaX tournaments depend on how you and your team play. ArenaX does not run games of chance or gambling.</p>,
  },
  {
    id: 'bans',
    title: 'Disqualification and bans',
    body: <p>Using emulators, modified game files, aimbots, wallhacks, or abusing lag gets you banned for good, and you lose your balance.</p>,
  },
];

export const Terms = () => (
  <LegalPage
    seo={seoFor('/terms')}
    crumb="Terms"
    title="Terms and conditions"
    subtitle="The rules for using ArenaX."
    image="/art/bg-terms.webp"
    sections={SECTIONS}
    help={{ title: 'Questions about these terms?', text: 'Email us and we will reply.' }}
  />
);

export default Terms;
