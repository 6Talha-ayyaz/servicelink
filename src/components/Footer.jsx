import { INSTAGRAM_URL, PHONE_DISPLAY, PHONE_E164, EMAIL } from '../constants';

export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <img className="footer-logo" src="/images/service-link-pakistan.png" alt="Service Link Pakistan" loading="lazy" decoding="async" />
        </div>

        <div>
          <h4>Quick Links</h4>
          <a href="/">Home</a>
          <a href="/about.html">About Us</a>
          <a href="/services.html">Services</a>
          <a href="/enquiry.html">Enquiry</a>
          <a href="/contact.html">Contact Us</a>
        </div>

        <div>
          <h4>Services</h4>
          <a href="/services.html">Academic Assistance</a>
          <a href="/services.html">Vehicle Sourcing</a>
          <a href="/services.html">Watches & Jewellery</a>
          <a href="/services.html">Property Services</a>
          <a href="/services.html">Technical Services</a>
        </div>

        <div>
          <h4>Contact Us</h4>
          {/* tel: needs the E.164 form; the display string keeps its spacing. */}
          <p>
            Phone: <a className="contact-link" href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a>
          </p>
          <p>
            Email: <a className="contact-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <p>Location: Islamabad, Pakistan</p>
        </div>

        <div>
          <h4>Follow Us</h4>
          <div className="follow">
            <a href={INSTAGRAM_URL} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="5" ry="5"></rect>
                <circle cx="12" cy="12" r="4.2"></circle>
                <circle cx="17.3" cy="6.7" r="1.1"></circle>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="copyright">Copyright 2026 Service Link Islamabad. All Rights Reserved.</div>
    </footer>
  );
}
