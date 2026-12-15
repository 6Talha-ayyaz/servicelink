import Layout from '../components/Layout';
import ServiceCard from '../components/ServiceCard';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function PropertyServices() {
  useDocumentTitle('Property Services');
  return (
    <Layout showSideSocials>
      <section
        className="hero"
        style={{ '--hero-image': "url('/images/property-hero.webp')" }}
      >
        <div className="hero-content">
          <div className="eyebrow">One Link. Endless Solutions.</div>
          <h1>PROPERTY<br /><span>SERVICES</span></h1>
          <p>
            At <span className="text-accent">Service Link Islamabad</span>, we provide comprehensive property solutions across Pakistan. Whether you are looking to buy, sell, or rent.
          </p>
        </div>
      </section>

      <section className="page-content">
        <div className="services-grid">
          <ServiceCard photo="/images/prop-purchasing.webp" icon="/images/home.svg" title="PURCHASING">
            Find the property that fits your needs and budget. We help you make the right investment with confidence.
          </ServiceCard>
          <ServiceCard photo="/images/prop-selling.webp" icon="/images/sell-a-house.svg" title="SELLING">
            Get a competitive value for your property. Our team ensures a smooth and profitable selling experience.
          </ServiceCard>
          <ServiceCard photo="/images/prop-renting.webp" icon="/images/rent-a-house.svg" title="RENTING">
            Looking for a place to rent? We offer a wide range of rental properties to suit your lifestyle.
          </ServiceCard>
        </div>
      </section>
    </Layout>
  );
}
