import { Lock } from 'lucide-react';
import LegalPage, { LegalList, SupportMail, type LegalSection } from './page/LegalPage';
import { SITE_URL } from '../data/app';

const SECTIONS: LegalSection[] = [
  {
    id: 'collection',
    title: 'Information We Collect',
    body: <p>ArenaX collects personal data necessary to provide competitive tournament matchmaking, automated scoreboard verification, and local payment cashouts. This includes your mobile phone number, authentic Free Fire in-game name and UID, and transaction slip details for manual deposit processing.</p>,
  },
  {
    id: 'usage',
    title: 'How Information is Used',
    body: (
      <LegalList
        items={[
          'Verifying match lobby eligibility against registered player UIDs.',
          'Executing automated AI OCR scoreboard matching for victory and kill tallies.',
          'Processing direct withdrawals to your JazzCash, EasyPaisa, or Pakistani bank account.',
          'Detecting fraud, bonus exploitation, and unfair third-party cheat software.',
        ]}
      />
    ),
  },
  {
    id: 'security',
    title: 'Data Security & Storage',
    body: <p>All account records and transaction proofs are stored with cryptographic hashing. ArenaX never sells, leases, or trades player data to external marketing advertisers. Financial passwords remain hashed and inaccessible to staff.</p>,
    note: { tone: 'green', icon: Lock, text: 'All stored player data and transaction ledger proofs are safeguarded with SHA-256 cryptographic hashes and strict multi-tier access controls.' },
  },
  {
    id: 'officer',
    title: 'Contacting the Privacy Officer',
    body: <p>If you have questions regarding your stored profile data or wish to request data deletion, contact our privacy desk at <SupportMail />.</p>,
  },
];

export const Privacy = () => (
  <LegalPage
    seo={{
      title: 'Privacy Policy - ArenaX Esports Platform',
      description: 'Learn how ArenaX collects, protects, and handles player data, Free Fire UIDs, and payment records.',
      canonical: `${SITE_URL}/privacy`,
    }}
    crumb="Privacy Policy"
    title="Privacy"
    highlight="Policy"
    subtitle="How ArenaX collects, protects, and handles player data."
    image="/art/bg-privacy.webp"
    sections={SECTIONS}
    help={{ title: 'Data Deletion Inquiries?', text: 'Submit UID and profile data deletion requests directly to our designated Privacy Desk.' }}
  />
);

export default Privacy;
