import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Layout from '../components/Layout';
import Toast from '../components/Toast';
import useToast from '../hooks/useToast';
import { SERVICE_OPTIONS } from '../data/enquiryOptions';
import { EMAIL, WHATSAPP_URL } from '../constants';
import useDocumentTitle from '../hooks/useDocumentTitle';

/* Line icons for the fields and trust rows. Kept to a single 1.5px stroke —
   §7.5 allows no embellishment, so these carry meaning, not decoration. */
const Icon = ({ path, ...rest }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
    {path}
  </svg>
);

const ICONS = {
  user: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5" /></>,
  phone: <path d="M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5L16 12l4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.2 2 2 0 0 1 6.5 3z" />,
  mail: <><rect x="3" y="5.5" width="18" height="13" rx="1.5" /><path d="M3.5 6.5 12 13l8.5-6.5" /></>,
  grid: <><rect x="3.5" y="3.5" width="7" height="7" /><rect x="13.5" y="3.5" width="7" height="7" /><rect x="3.5" y="13.5" width="7" height="7" /><rect x="13.5" y="13.5" width="7" height="7" /></>,
  building: <><path d="M4 21V5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5V21" /><path d="M16 10h2.5A1.5 1.5 0 0 1 20 11.5V21" /><path d="M2.5 21h19" /><path d="M7 8h2M7 12h2M7 16h2M12 8h1M12 12h1M12 16h1" /></>,
  pencil: <><path d="M4 20h4L19 9a2.1 2.1 0 0 0-3-3L5 17v3z" /><path d="M14.5 6.5 17.5 9.5" /></>,
  send: <path d="M21 3 10.5 13.5M21 3l-6.5 18-4-8-8-4L21 3z" />,
  check: <><circle cx="12" cy="12" r="8.5" /><path d="M8.5 12.2l2.4 2.4 4.6-4.9" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 1.8" /></>,
};

/* §6: short, confident, understated. No exaggerated claims. */
const TRUST_POINTS = [
  { icon: ICONS.check, label: 'Verified professionals' },
  { icon: ICONS.user, label: 'Complete discretion' },
  { icon: ICONS.clock, label: 'Efficient response' },
];

export default function Enquiry() {
  useDocumentTitle('Enquiry');
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get('service');
  const defaultService = SERVICE_OPTIONS.some((group) =>
    group.options.some((option) => option.value === requestedService),
  ) ? requestedService : '';
  const { toast, showToast } = useToast();
  const [sending, setSending] = useState(false);
  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const emailRef = useRef(null);
  const serviceRef = useRef(null);
  const companyRef = useRef(null);
  const messageRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();

    const payload = {
      name: nameRef.current.value.trim(),
      phone: phoneRef.current.value.trim(),
      email: emailRef.current.value.trim(),
      service: serviceRef.current.value,
      company: companyRef.current.value.trim(),
      message: messageRef.current.value.trim(),
    };

    if (!payload.name || !payload.phone || !payload.email || !payload.service || !payload.message) {
      showToast('Please fill out all required fields.', true);
      return;
    }

    setSending(true);

    fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        Name: payload.name,
        Phone: payload.phone,
        Email: payload.email,
        Service: payload.service,
        Company: payload.company || 'Not provided',
        Message: payload.message,
        _subject: `New Enquiry from ${payload.name} - Service Link Islamabad`,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          showToast('Enquiry submitted. We will contact you shortly.');
          event.target.reset();
        } else {
          showToast('Failed to send the message. Please try again.', true);
        }
      })
      .catch(() => {
        showToast('A network error occurred. Please try again.', true);
      })
      .finally(() => {
        setSending(false);
      });
  };

  return (
    <Layout>
      <section className="enquiry-page page-main" id="enquiry">
        {/* Left brand panel, per the enquiry layout in the brand book (§9). */}
        <aside className="enquiry-brand">
          <img className="enquiry-brand-logo" src="/images/service-link-pakistan.png" alt="Service Link Pakistan" loading="lazy" decoding="async" />
          <h2>Enquiry For<br /><span>Premium Services</span></h2>
          <p>Tell us what you need and our team will get back to you.</p>
          <ul className="enquiry-trust">
            {TRUST_POINTS.map((point) => (
              <li key={point.label}>
                <Icon path={point.icon} />
                {point.label}
              </li>
            ))}
          </ul>
        </aside>

        {/* Right form column. */}
        <div className="enquiry-card">
          <div className="small">Tell us about your requirement</div>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <Icon path={ICONS.user} />
                <input ref={nameRef} type="text" placeholder="Your Name" aria-label="Your Name" required />
              </div>
              <div className="field">
                <Icon path={ICONS.phone} />
                <input ref={phoneRef} type="tel" placeholder="Phone Number" aria-label="Phone Number" required />
              </div>
            </div>

            <div className="field">
              <Icon path={ICONS.mail} />
              <input ref={emailRef} type="email" placeholder="Email Address" aria-label="Email Address" required />
            </div>

            <div className="field">
              <Icon path={ICONS.grid} />
              <select key={defaultService} ref={serviceRef} className="dark-dropdown" aria-label="Service Required" required defaultValue={defaultService}>
                <option value="" disabled>Service Required</option>
                {SERVICE_OPTIONS.map((group) => (
                  <optgroup key={group.label} label={group.label}>
                    {group.options.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div className="field">
              <Icon path={ICONS.building} />
              <input ref={companyRef} type="text" placeholder="Company / Organization (Optional)" aria-label="Company or Organization, optional" />
            </div>

            <div className="field field-area">
              <Icon path={ICONS.pencil} />
              <textarea ref={messageRef} placeholder="Tell us about your requirement" aria-label="Your message" required></textarea>
            </div>

            <button className="submit" type="submit" disabled={sending}>
              <Icon path={ICONS.send} />
              {sending ? 'Sending' : 'Send Enquiry'}
            </button>

            {/* §5: system information is set in IBM Plex Mono. */}
            <p className="enquiry-note">
              <Icon path={ICONS.clock} />
              We typically respond within <span>24 hours</span>.
            </p>

            <div className="form-actions">
              <span className="or-divider">or</span>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-form-whatsapp">Chat on WhatsApp</a>
            </div>
          </form>
        </div>
      </section>

      <Toast message={toast.message} isError={toast.isError} show={toast.show} />
    </Layout>
  );
}
