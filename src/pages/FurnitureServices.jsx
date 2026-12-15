import Layout from '../components/Layout';
import ServiceCard from '../components/ServiceCard';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function FurnitureServices() {
  useDocumentTitle('Furniture Services');
  return (
    <Layout showSideSocials>
      <section
        className="hero"
        style={{ '--hero-image': "url('/images/furniture-hero.webp')" }}
      >
        <div className="hero-content">
          <div className="eyebrow">One Link. Endless Solutions.</div>
          <h1>FURNITURE<br /><span>SERVICES</span></h1>
          <p>
            At Service Link Islamabad, we provide
            complete furniture solutions for homes,
            apartments and corporate spaces. <br /> <span className="text-accent">Exclusively at Service Link Islamabad.</span>
          </p>
        </div>
      </section>

      <section className="page-content">
        <div className="services-grid">
          <ServiceCard photo="/images/prop-purchasing.webp" title="Home Furniture">
            Design and furnish your home with
            elegance and comfort.
          </ServiceCard>
          <ServiceCard photo="/images/prop-renting.webp" title="Apartment Furniture">
            Smart, space-saving furniture for modern apartments.
          </ServiceCard>
          <ServiceCard photo="/images/corporate.webp" title="Corporate Furniture">
            Functional and stylish furniture for
            offices and businesses.
          </ServiceCard>
        </div>
      </section>
    </Layout>
  );
}
