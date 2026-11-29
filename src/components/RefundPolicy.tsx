import { RefreshCw } from 'lucide-react';
import LegalPage, { SupportMail, type LegalSection } from './page/LegalPage';
import { SITE_URL } from '../data/app';

const SECTIONS: LegalSection[] = [
  {
    id: 'cancellation',
    title: 'Automated Match Cancellation Refund',
    body: <p>ArenaX enforces an absolute 100% automated refund guarantee. If a tournament lobby fails to reach the minimum player capacity threshold, is cancelled by the tournament host, or is aborted due to technical issues, 100% of the tournament entry fee is returned to each registered participant's Play Wallet immediately.</p>,
    note: { tone: 'green', icon: RefreshCw, text: 'Lobby cancellations trigger instantaneous smart escrow refunds back to player Play Wallets without requiring manual support tickets.' },
  },
  {
    id: 'disruptions',
    title: 'In-Game Room Technical Disruptions',
    body: <p>If a Free Fire custom room experiences server disconnects before the safe zone countdown begins, players can raise an automated dispute ticket in-app. Once verified by our automated logs or review desk, entry fees are fully restored.</p>,
  },
  {
    id: 'withdrawals',
    title: 'Voluntary Player Withdrawals',
    body: <p>Players may voluntarily leave or unregister from an upcoming tournament up until 15 minutes before the match start time. In such instances, the entire entry fee is instantly refunded to their Play Wallet. Once room credentials (Room ID and Password) unlock, unregistration is locked to prevent credential leakage.</p>,
  },
  {
    id: 'contact',
    title: 'Dispute Contact',
    body: <p>For immediate refund inquiries regarding match cancellations, contact our operations team at <SupportMail />.</p>,
  },
];

export const RefundPolicy = () => (
  <LegalPage
    seo={{
      title: '100% Refund Policy - ArenaX Esports Platform',
      description: 'ArenaX 100% Automated Cancellation Refund Policy. Learn how entry fee refunds and cancelled matches are handled.',
      canonical: `${SITE_URL}/refund-policy`,
    }}
    crumb="Refund Policy"
    title="100% Refund"
    highlight="Policy"
    subtitle="Automated consumer protection for competitive tournament participants."
    image="/art/bg-refund.webp"
    sections={SECTIONS}
    help={{ title: 'Lobby Refund Inquiries?', text: 'Provide your tournament match ID and Free Fire registered UID for immediate escrow verification.' }}
  />
);

export default RefundPolicy;
