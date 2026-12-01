import LegalPage, { LegalList, SupportMail, type LegalSection } from './page/LegalPage';
import { seoFor } from '../data/seo';

const SECTIONS: LegalSection[] = [
  {
    id: 'collection',
    title: 'What we collect',
    body: <p>Your mobile number, your Free Fire name and UID, and the payment slip details you send us when you top up.</p>,
  },
  {
    id: 'usage',
    title: 'What we use it for',
    body: (
      <LegalList
        items={[
          'Checking that the players in a room are the ones who registered.',
          'Checking match results and result screenshots.',
          'Sending withdrawals to your JazzCash, Easypaisa or bank account.',
          'Finding fraud, bonus abuse and cheating.',
        ]}
      />
    ),
  },
  {
    id: 'security',
    title: 'Sharing and storage',
    body: <p>We don't sell or rent your data to advertisers. Passwords are stored hashed, so our staff can't read them.</p>,
  },
  {
    id: 'officer',
    title: 'Seeing or deleting your data',
    body: <p>To ask what we store about you, or to have it deleted, email <SupportMail />.</p>,
  },
];

export const Privacy = () => (
  <LegalPage
    seo={seoFor('/privacy')}
    crumb="Privacy"
    title="Privacy policy"
    subtitle="What we collect and why."
    image="/art/bg-privacy.webp"
    sections={SECTIONS}
    help={{ title: 'Want your data deleted?', text: 'Email us with your Free Fire UID.' }}
  />
);

export default Privacy;
