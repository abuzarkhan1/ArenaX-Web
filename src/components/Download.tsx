import { Download as DownloadIcon } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { trackDownload } from '../utils/analytics';
const APK_URL = 'https://github.com/abuzarkhan1/ArenaX-Web/releases/download/v2.6/ArenaX.apk';

const INSTALL = [
  { title: 'Download the APK.', text: 'Open the download link on your Android phone.' },
  { title: 'Install ArenaX.', text: 'Open the saved APK and follow Android’s prompts.' },
  { title: 'Set up your player.', text: 'Register and add your Free Fire player details.' },
];

export default function Download() {
  return (
    <section id="download" className="ag-section" aria-labelledby="download-title">
      <div className="ag-download">
        <img src="/art/bg-download.webp" alt="" width="1600" height="1200" loading="lazy" />
        <div>
          <span className="ag-eyebrow">Free on Android</span>
          <h2 id="download-title" className="ag-h2">Get <em>ArenaX</em></h2>
          <p className="ag-lead">Tournaments, wallet, leaderboard and your squad, all in one app.</p>
          <div className="ag-hero-actions">
            <a className="ag-btn" href={APK_URL} onClick={() => trackDownload('ArenaX.apk', 'Android', '2.6.0')}>
              <DownloadIcon size={18} strokeWidth={2.5} /> Download Android APK
            </a>
          </div>
          <div className="ag-download-meta"><span className="ag-chip ag-chip--green">Android</span><span className="ag-chip">Version 2.6.0</span></div>
          <details className="ag-install">
            <summary>Installation help</summary>
            <ol>
              {INSTALL.map((step, i) => (
                <li key={step.title}><span>0{i + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>
              ))}
            </ol>
          </details>
        </div>
        <div className="ag-qr">
          <div><QRCodeSVG value={APK_URL} size={168} bgColor="#ffffff" fgColor="#161616" level="M" role="img" aria-label="Scan to download ArenaX Android APK" /></div>
          <span>SCAN TO DOWNLOAD</span>
        </div>
      </div>
    </section>
  );
}
