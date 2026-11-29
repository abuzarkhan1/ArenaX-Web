import { ShieldAlert } from 'lucide-react';
import LegalPage, { LegalList, type LegalSection } from './page/LegalPage';
import { SITE_URL } from '../data/app';

const SECTIONS: LegalSection[] = [
  {
    id: 'acceptance',
    title: 'Acceptance of Terms',
    body: <p>By downloading the ArenaX application or accessing our website and related services, you accept and agree to be bound by the terms and conditions set forth herein. If you do not agree to these terms, do not access or use our platform. ArenaX reserves the right to modify these terms to reflect feature additions or regulatory changes.</p>,
  },
  {
    id: 'eligibility',
    title: 'Player Eligibility',
    body: (
      <LegalList
        items={[
          'Users must be at least 18 years of age or possess authorized parental or legal guardian consent.',
          'You must be a resident of Pakistan or a jurisdiction where skill-based esports platforms are legally permitted.',
          'You must provide accurate registration details, including your authentic Free Fire in-game name and UID.',
          'Strictly one account per individual is permitted. Duplicate accounts created to exploit bonuses will be terminated.',
        ]}
      />
    ),
  },
  {
    id: 'security',
    title: 'Account & Fund Security',
    body: <p>You are solely responsible for maintaining the confidentiality of your account credentials, login credentials, and private 6-digit Fund Security Password. ArenaX representatives will never ask for your private password. All match registrations and transactions executed under your credentials remain your sole responsibility.</p>,
  },
  {
    id: 'classification',
    title: 'Skill-Based Gaming Classification',
    body: <p>Tournaments hosted on ArenaX are strictly skill-based competitive sports. Outcomes depend on tactical decision-making, target acquisition accuracy, game sense, and team coordination. ArenaX does not offer games of pure chance or gambling.</p>,
  },
  {
    id: 'bans',
    title: 'Disqualification & Bans',
    body: <p>Any player detected using emulators, modified client packages, aimbots, wallhacks, or exploiting network lag will receive an immediate permanent hardware ban and forfeiture of all accumulated funds.</p>,
    note: { tone: 'red', icon: ShieldAlert, text: 'Zero tolerance is enforced for modified APKs and PC emulators. Machine signatures are cryptographically logged to prevent re-registration.' },
  },
];

export const Terms = () => (
  <LegalPage
    seo={{
      title: 'Terms & Conditions - ArenaX Esports Platform',
      description: 'Review the official Terms & Conditions governing player participation, wallet usage, and tournaments on the ArenaX platform.',
      canonical: `${SITE_URL}/terms`,
    }}
    crumb="Terms & Conditions"
    title="Terms &"
    highlight="Conditions"
    subtitle="Official binding platform agreements and competitive rules."
    image="/art/bg-terms.webp"
    sections={SECTIONS}
    help={{ title: 'Questions Regarding Terms?', text: 'Our compliance desk is available 24/7 to answer eligibility and security questions.' }}
  />
);

export default Terms;
