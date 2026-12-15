import Layout from '../components/Layout';
import ServiceCard from '../components/ServiceCard';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function VehicleSourcing() {
  useDocumentTitle('Vehicle Sourcing');
  return (
    <Layout showSideSocials>
      <section
        className="hero"
        style={{ '--hero-image': "url('/images/vehicle-hero.webp')" }}
      >
        <div className="hero-content">
          <div className="eyebrow">One Link. Endless Solutions.</div>
          <h1>VEHICLE<br /><span>SOURCING</span></h1>
          <p>At Service Link Islamabad, we source and sell vehicles based on your tailor-made needs. From imported to local, luxury to sports cars.</p>
        </div>
      </section>

      <section className="page-content">
        <div className="services-grid">
          <ServiceCard photo="/images/sourcing.webp" icon="/images/sourcing.svg" title="VEHICLE Sourcing">
            We find the right car exactly how you want it.
          </ServiceCard>
          <ServiceCard photo="/images/quality.webp" icon="/images/buy.svg" title="QUALITY ASSURED">
            Every vehicle is inspected for quality and authenticity.
          </ServiceCard>
          <ServiceCard photo="/images/buying.webp" icon="/images/sell.svg" title="SELL VEHICLE">
            Looking to sell your car? We connect you with verified buyers and ensure you get a competitive market value.
          </ServiceCard>
        </div>
      </section>

      <section className="brands-banner-sec">
        <img
          src="/images/brands.webp"
          alt="We source all major brands: Lamborghini, Ferrari, Mercedes, BMW, Porsche, Bentley, Lexus, Toyota, Fortuner"
          className="brands-banner-img" loading="lazy" decoding="async" />
      </section>
    </Layout>
  );
}
