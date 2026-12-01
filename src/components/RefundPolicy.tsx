import LegalPage, { SupportMail, type LegalSection } from './page/LegalPage';
import { seoFor } from '../data/seo';

const SECTIONS: LegalSection[] = [
  {
    id: 'cancellation',
    title: 'Cancelled matches',
    body: <p>If a match is cancelled because it did not fill, because the host cancelled it, or because a technical problem stopped it, every registered player gets the full entry fee back in their Play balance. You don't need to contact support for this.</p>,
  },
  {
    id: 'disruptions',
    title: 'Server problems in the room',
    body: <p>If the Free Fire custom room disconnects before the first safe-zone countdown starts, raise a dispute in the app. If we confirm the problem, we refund your entry fee.</p>,
  },
  {
    id: 'withdrawals',
    title: 'Leaving a match',
    body: <p>You can leave a match up to 15 minutes before it starts and get the full entry fee back. Once the room ID and password are shown, you can no longer leave, so the room details stay private.</p>,
  },
  {
    id: 'contact',
    title: 'Questions',
    body: <p>Email <SupportMail /> with your match ID and Free Fire UID.</p>,
  },
];

export const RefundPolicy = () => (
  <LegalPage
    seo={seoFor('/refund-policy')}
    crumb="Refund policy"
    title="Refund policy"
    subtitle="When you get your entry fee back."
    image="/art/bg-refund.webp"
    sections={SECTIONS}
    help={{ title: 'Asking about a refund?', text: 'Send us your match ID and Free Fire UID.' }}
  />
);

export default RefundPolicy;
