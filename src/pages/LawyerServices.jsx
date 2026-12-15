import Layout from '../components/Layout';
import ServiceCard from '../components/ServiceCard';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function LawyerServices() {
  useDocumentTitle('Lawyer Services');
  return (
    <Layout showSideSocials>
      <section
        className="hero"
        style={{ '--hero-image': "url('/images/lawyer-hero.webp')" }}
      >
        <div className="hero-content">
          <div className="eyebrow">One Link. Endless Solutions.</div>
          <h1>LAWYER<br /><span>SERVICES</span></h1>
          <p>
            At Service Link Islamabad, we provide professional legal help and support to individuals and businesses. From resolving disputes to handling complex legal matters. <br />
            <span className="text-accent">Exclusively at Service Link Islamabad.</span>
          </p>
        </div>
      </section>

      <section className="page-content">
        <div className="services-grid">
          <ServiceCard photo="/images/dispute.webp" title="Dispute Resolution">
            We help resolve civil, family and commercial disputes efficiently and professionally.
          </ServiceCard>
          <ServiceCard photo="/images/inheritance.webp" title="Inheritance Matters">
            Expert legal assistance with inheritance disputes and estate planning.
          </ServiceCard>
          <ServiceCard photo="/images/land.webp" title="Land and property issues">
            Legal support for land disputes and property-related matters.
          </ServiceCard>
          <ServiceCard photo="/images/family.webp" title="Family Law Services">
            Legal support for family-related legal matters.
          </ServiceCard>
          <ServiceCard photo="/images/buisness.webp" title="Commercial and Legal Business Support">
            Comprehensive legal assistance for commercial enterprises.
          </ServiceCard>
          <ServiceCard photo="/images/contracts.webp" title="Contracts And Agreements">
            Expert legal support for drafting, reviewing, and negotiating contracts.
          </ServiceCard>
          <ServiceCard photo="/images/court.webp" title="Court Representation">
            Professional legal representation in court proceedings.
          </ServiceCard>
          <ServiceCard photo="/images/nadra.webp" title="NADRA AND DOCUMENTATION SERVICE">
            Assistance with NADRA issues, affidavits, declarations and other legal documentation.
          </ServiceCard>
        </div>
      </section>
    </Layout>
  );
}
