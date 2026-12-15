import Layout from '../components/Layout';
import { WHATSAPP_URL, EMAIL, PHONE_DISPLAY } from '../constants';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Contact() {
  useDocumentTitle('Contact Us');
  return (
    <Layout>
      <section className="contact-hero page-main">
        <div className="contact-content">
          <div className="small">Get In Touch</div>
          <h2>Contact Us</h2>
          <p>Reach out directly via WhatsApp Business or Email to connect with our team.</p>

          <div className="contact-details-grid">
            <a href={WHATSAPP_URL} className="contact-card" target="_blank" rel="noopener noreferrer">
              <img src="/images/whatsapp.svg" alt="WhatsApp icon" loading="lazy" decoding="async" />
              <h3>WhatsApp Business</h3>
              <p>{PHONE_DISPLAY}</p>
            </a>

            <a href={`mailto:${EMAIL}`} className="contact-card">
              <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="4">
                <path d="M4 16h56v32H4z" />
                <path d="M4 16l28 20 28-20" />
              </svg>
              <h3>Business Email</h3>
              <p>{EMAIL}</p>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
