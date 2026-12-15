import Layout from '../components/Layout';
import ServiceCard from '../components/ServiceCard';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function WatchesJewellery() {
  useDocumentTitle('Watches & Jewellery');
  return (
    <Layout showSideSocials>
      <section
        className="hero"
        style={{ '--hero-image': "url('/images/watch-hero.webp')" }}
      >
        <div className="hero-content">
          <div className="eyebrow">One Link. Endless Solutions.</div>
          <h1>WATCHES &amp;<br /><span>JEWELLERY</span></h1>
          <p>
            At Service Link Islamabad, we provide premium solutions for luxury watches and jewellery with trust, discretion, and professionalism.
            <span className="text-accent">Authentic pieces. Trusted service. Exclusively for you.</span>
          </p>
        </div>
      </section>

      <section className="page-content">
        <div className="services-grid">
          <ServiceCard photo="/images/card-watch.webp" icon="/images/watch-source.svg" title="WE SOURCE FOR YOU">
            Can't find the watch you want? <br /> We source authentic, premium timepieces from trusted global markets, <br /> tailored to your preferences. <br />
            <span className="text-accent">✓ Authenticity verified</span> <br />
            <span className="text-accent">✓ Access to Global Markets</span> <br />
            <span className="text-accent">✓ Competitive Pricing</span> <br />
            <span className="text-accent">✓ Discreet &amp; Reliable Service</span>
          </ServiceCard>
          <ServiceCard photo="/images/jewellery.webp" icon="/images/watch-sell.svg" title="WE SELL FOR YOU">
            Looking to sell your watch or jewellery? <br /> We offer a secure, professional platform to get you a competitive value. <br />
            <span className="text-accent">✓ Market Evaluation</span> <br />
            <span className="text-accent">✓ Trusted Buyer Network</span> <br />
            <span className="text-accent">✓ Safe &amp; Secure Transactions</span> <br />
            <span className="text-accent">✓ Straightforward process</span> <br />
          </ServiceCard>
        </div>
      </section>

      <section className="brands-banner-sec">
        <img
          src="/images/watch-brands.webp"
          alt="Watch and jewellery brands sourced by Service Link Islamabad"
          className="brands-banner-img" loading="lazy" decoding="async" />
      </section>
    </Layout>
  );
}
