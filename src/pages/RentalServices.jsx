import Layout from '../components/Layout';
import ServiceCard from '../components/ServiceCard';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function RentalServices() {
  useDocumentTitle('Rental Services');
  return (
    <Layout showSideSocials>
      <section
        className="hero"
        style={{ '--hero-image': "url('/images/rental-hero.webp')" }}
      >
        <div className="hero-content">
          <div className="eyebrow">One Link. Endless Solutions.</div>
          <h1>RENTAL<br /><span>SERVICES</span></h1>
          <p>At Service Link Islamabad, we offer premium rental services for those who value comfort, style and performance. Whether it's for a special occasion, business or lifestyle, we have the right car for you.</p>
        </div>
      </section>

      <section className="page-content">
        <div className="services-grid">
          <ServiceCard photo="/images/deal.webp" title="EXCLUSIVE PACKAGE">
            LAMBORGHINI HURACÁN &amp; LAMBORGHINI URUS
            BOTH MATCHING BLACK
          </ServiceCard>
          <ServiceCard photo="/images/range-rover.webp" title="Range Rover">
            Command every road in luxury and comfort.
          </ServiceCard>
          <ServiceCard photo="/images/bentley.webp" title="Bentley">
            Timeless elegance and refined performance.
          </ServiceCard>
          <ServiceCard photo="/images/mercedes-g-wagon.webp" title="Mercedes G-Wagon">
            Iconic design. Capable on any terrain.
          </ServiceCard>
          <ServiceCard photo="/images/LC300.webp" title="TOYOTA">
            Proven capability meets modern luxury. Built for the harshest terrain.
          </ServiceCard>
          <ServiceCard photo="/images/bmwi7.webp" title="BMW">
            Power, performance and precision combined.
          </ServiceCard>
        </div>
      </section>
    </Layout>
  );
}
