import { useState } from 'react';
import { Mail, MessageSquare, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { SEO } from './SEO';
import PageHero from './page/PageHero';
import { SITE_URL } from '../data/app';

const CHANNELS = [
  { icon: Mail, label: 'Email Support', value: 'arenasupport@gmail.com', href: 'mailto:arenasupport@gmail.com' },
  { icon: MessageSquare, label: 'WhatsApp Live Support', value: '+92 336 7135319', href: 'https://wa.me/+923367135319', external: true },
  { icon: Clock, label: 'Helpdesk Availability', value: 'Monday – Sunday (24/7 PKT)' },
];

export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          setStatus('success');
          setFormData({ name: '', email: '', subject: '', message: '' });
        } else {
          throw new Error('Server returned an error status.');
        }
      } catch (err: unknown) {
        setStatus('error');
        setErrorMessage(err instanceof Error ? err.message : 'Unable to transmit message. Please use WhatsApp or email directly.');
      }
    } else {
      // Direct mailto fallback when no external webhook is configured
      const mailtoUrl = `mailto:arenasupport@gmail.com?subject=${encodeURIComponent(`[ArenaX Contact] ${formData.subject}`)}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;
      window.location.href = mailtoUrl;
      setStatus('success');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <SEO
        title="Contact ArenaX - Official Esports Helpdesk"
        description="Get in touch with the official ArenaX tournament team. 24/7 support for Free Fire match inquiries, deposit assistance, and guild partnerships."
        canonical={`${SITE_URL}/contact`}
      />
      <PageHero crumb="Contact" title="Get in" highlight="Touch" image="/art/bg-contact.webp"
        subtitle="Have questions about a Free Fire tournament, need deposit assistance, or interested in organizing community scrims? We are here to help." />

      <div className="ag-page-body ag-contact">
        <div className="ag-contact-channels">
          {CHANNELS.map(({ icon: Icon, label, value, href, external }) => (
            <div key={label} className="ag-card ag-channel">
              <span className="ag-tile"><Icon size={22} /></span>
              <div>
                <small>{label}</small>
                {href && external ? (
                  <a href={href} target="_blank" rel="noopener noreferrer">{value}</a>
                ) : href ? (
                  <a href={href}>{value}</a>
                ) : (
                  <strong>{value}</strong>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="ag-card ag-form-card">
          <h2>Send Direct Message</h2>
          <p className="ag-form-intro">{endpoint ? 'Send your question to the support team.' : 'Prepare an email to support. Review and send it from your email application.'}</p>

          {status === 'success' && (
            <div className="ag-note ag-note--green" role="status">
              <CheckCircle2 size={20} aria-hidden="true" />
              <p><strong>{endpoint ? 'Message submitted' : 'Email prepared'}</strong> {endpoint ? 'The support endpoint accepted your message.' : 'Complete sending in your email application. If it did not open, your message remains below so you can copy it.'}</p>
            </div>
          )}
          {status === 'error' && (
            <div className="ag-note ag-note--red" role="alert">
              <AlertCircle size={20} aria-hidden="true" />
              <p><strong>Submission Error</strong> {errorMessage || 'Unable to submit form. Please use WhatsApp or email directly.'}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="ag-form">
            <div className="ag-form-row">
              <div>
                <label htmlFor="contact-name" className="ag-field-label">Your Name *</label>
                <input id="contact-name" className="ag-input" type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="e.g. Asad Khan" autoComplete="name" />
              </div>
              <div>
                <label htmlFor="contact-email" className="ag-field-label">Email Address *</label>
                <input id="contact-email" className="ag-input" type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="your.email@example.com" autoComplete="email" />
              </div>
            </div>
            <div>
              <label htmlFor="contact-subject" className="ag-field-label">Subject / Topic *</label>
              <select id="contact-subject" className="ag-input" name="subject" required value={formData.subject} onChange={handleChange}>
                <option value="">Select a topic</option>
                <option value="Deposit & Wallet Issue">Deposit & Wallet Issue</option>
                <option value="Tournament Scoreboard Dispute">Tournament Scoreboard Dispute</option>
                <option value="Organizer Application">Organizer Application</option>
                <option value="UID Verification Help">UID Verification Help</option>
                <option value="Other">Other Inquiries</option>
              </select>
            </div>
            <div>
              <label htmlFor="contact-message" className="ag-field-label">Message Description *</label>
              <textarea id="contact-message" className="ag-input ag-textarea" name="message" required rows={5} value={formData.message} onChange={handleChange} placeholder="Describe your issue or inquiry with relevant match IDs..." />
            </div>
            <button type="submit" className="ag-btn ag-btn--block" disabled={status === 'submitting'}>
              <Send size={17} strokeWidth={2.25} /> {status === 'submitting' ? 'Submitting...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Contact;
