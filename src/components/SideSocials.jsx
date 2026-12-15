import { WHATSAPP_URL, INSTAGRAM_URL, EMAIL } from '../constants';

export default function SideSocials() {
  return (
    <div className="side-socials">
      <a href={WHATSAPP_URL} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
        <img src="/images/whatsapp.svg" alt="WhatsApp icon" loading="lazy" decoding="async" />
      </a>
      <a href={INSTAGRAM_URL} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" ry="5"></rect>
          <circle cx="12" cy="12" r="4.2"></circle>
          <circle cx="17.3" cy="6.7" r="1.1"></circle>
        </svg>
      </a>
      <a href={`mailto:${EMAIL}?subject=Service%20Enquiry`} aria-label="Email">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 5.5h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1z" />
          <polyline points="4 6.5 12 13.5 20 6.5" fill="none" />
        </svg>
      </a>
    </div>
  );
}
