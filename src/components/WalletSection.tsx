import { ArrowUpRight, Gamepad2, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from './primitives';

export default function WalletSection() {
  return (
    <section id="wallet" className="ag-section" aria-labelledby="wallet-title">
      <div className="ag-wallet">
        <div>
          <span className="ag-eyebrow">AX wallet</span>
          <h2 id="wallet-title" className="ag-h2">Two wallets. <em>Zero confusion.</em></h2>
          <p className="ag-lead">Entries come from your Play wallet. Winnings land in your Winning wallet. Track every coin in the app.</p>

          <Reveal className="ag-card ag-balance">
            <span className="ag-tile"><Gamepad2 size={24} /></span>
            <div>
              <h3>Play Balance</h3>
              <p>Used for tournament participation. Not a cashout balance.</p>
            </div>
            <div className="ag-balance-tag"><strong>ENTRIES</strong></div>
          </Reveal>
          <Reveal className="ag-card ag-balance ag-balance--gold" delay={100}>
            <span className="ag-tile ag-tile--gold"><Trophy size={24} /></span>
            <div>
              <h3>Winning Balance</h3>
              <p>Review available amounts and withdrawal conditions in the app.</p>
            </div>
            <div className="ag-balance-tag"><strong>WINNINGS</strong></div>
          </Reveal>

          <div className="ag-wallet-links">
            <Link className="ag-link" to="/refund-policy">Refund policy <ArrowUpRight size={17} /></Link>
            <Link className="ag-link" to="/faq">Wallet FAQs <ArrowUpRight size={17} /></Link>
            <Link className="ag-link" to="/contact">Payment help <ArrowUpRight size={17} /></Link>
          </div>
        </div>

        <div className="ag-wallet-visual">
          <img className="ag-char" src="/art/char-k.webp" alt="" width="419" height="692" loading="lazy" />
          <div className="ag-phone">
            <img src="/app/wallet.webp" alt="ArenaX app wallet screen showing AX balance, play balance and winning balance" width="600" height="1295" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
