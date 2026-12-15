import Layout from '../components/Layout';
import ServiceCard from '../components/ServiceCard';
import useDocumentTitle from '../hooks/useDocumentTitle';

const JET_FEATURES = [
  {
    title: 'PERSONALIZED SERVICE',
    description: 'Every detail tailored to your preferences.',
    path: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
  },
  {
    title: '24/7 SUPPORT',
    description: 'Our team is available round the clock.',
    path: 'M12 1a9 9 0 0 0-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2c0-3.87 3.13-7 7-7s7 3.13 7 7v2h-4v8h4v1h-7v2h6c1.66 0 3-1.34 3-3V10a9 9 0 0 0-9-9z',
  },
  {
    title: 'DEDICATED ASSISTANCE',
    description: "From booking to landing, we're with you.",
    path: 'M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z',
  },
  {
    title: 'COMPETITIVE PRICING',
    description: 'Premium service with transparent pricing.',
    path: 'M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z',
  },
  {
    title: 'COMPLETE PRIVACY',
    description: 'Discreet, private and secure at every step.',
    path: 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z',
  },
];

export default function PrivateJet() {
  useDocumentTitle('Private Jet Services');
  return (
    <Layout showSideSocials>
      <section
        className="hero"
        style={{ '--hero-image': "url('/images/jet-hero.webp')" }}
      >
        <div className="hero-content">
          <div className="eyebrow">One Link. Endless Solutions.</div>
          <h1>PRIVATE JET<br /><span>SERVICES</span></h1>
          <p>
            At Service Link Islamabad, we provide exclusive private jet charter services tailored to your needs. Fly in comfort, privacy and style – from Pakistan to any destination worldwide. <br />
            <span className="text-accent">Exclusively at Service Link Islamabad.</span>
          </p>
        </div>
      </section>

      <section className="page-content">
        <div className="services-grid">
          <ServiceCard photo="/images/LIGHT-JETS.webp" title="LIGHT JETS">
            Ideal for short trips and small groups.
          </ServiceCard>
          <ServiceCard photo="/images/midjets.webp" title="MID-SIZE JETS">
            A balance of range, comfort and performance.
          </ServiceCard>
          <ServiceCard photo="/images/heavyjets.webp" title="HEAVY JETS">
            Long-range travel with spacious luxury.
          </ServiceCard>
          <ServiceCard photo="/images/longjet.webp" title="ULTRA LONG RANGE JETS">
            Fly non-stop to the world's farthest destinations.
          </ServiceCard>
          <ServiceCard photo="/images/vipjet.webp" title="VIP AIRPLANE">
            For large groups travelling in luxury.
          </ServiceCard>
        </div>
      </section>

      <section className="jet-features-sec">
        <div className="jet-features-container">
          {JET_FEATURES.map((feature) => (
            <div className="jet-feature-item" key={feature.title}>
              <div className="feature-icon-circle">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d={feature.path} />
                </svg>
              </div>
              <h4>{feature.title}</h4>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
