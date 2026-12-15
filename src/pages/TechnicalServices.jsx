import Layout from '../components/Layout';
import ServiceCard from '../components/ServiceCard';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function TechnicalServices() {
  useDocumentTitle('Technical Services');
  return (
    <Layout showSideSocials>
      <section
        className="hero"
        style={{ '--hero-image': "url('/images/technical-hero.webp')" }}
      >
        <div className="hero-content">
          <div className="eyebrow">One Link. Endless Solutions.</div>
          <h1>TECHNICAL<br /><span>SERVICES</span></h1>
          <p>At Service Link Islamabad, we provide professional technical services for your home, office, or commercial space anywhere in Pakistan.</p>
        </div>
      </section>

      <section className="page-content">
        <div className="services-grid">
          <ServiceCard photo="/images/ac-services.webp" icon="/images/AC.svg" title="AC SERVICES">
            Installation, repair, maintenance & gas refill for all types of air conditioners.
          </ServiceCard>
          <ServiceCard photo="/images/plumbing.webp" icon="/images/plumbing.svg" title="PLUMBING">
            Leak detection, pipe installation, drainage cleaning & complete plumbing solutions.
          </ServiceCard>
          <ServiceCard photo="/images/electrical.webp" icon="/images/electric.svg" title="ELECTRICAL">
            Wiring, fault fixing, switchboard upgrades & all types of electrical installations.
          </ServiceCard>
          <ServiceCard photo="/images/general.webp" icon="/images/repair.svg" title="GENERAL REPAIR AND MAINTENANCE">
            From small fixes to complete maintenance.
          </ServiceCard>
        </div>
      </section>
    </Layout>
  );
}
