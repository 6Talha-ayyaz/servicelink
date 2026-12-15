import Layout from '../components/Layout';
import ServiceCard from '../components/ServiceCard';
import { SERVICES_HUB } from '../data/servicesHub';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Services() {
  useDocumentTitle('Services');
  return (
    <Layout>
      <section className="services-area page-main" id="services">
        <div className="section-heading">
          <div className="small">What We Offer</div>
          <h2>Complete Services &amp; Solutions</h2>
        </div>

        <div className="services-grid">
          {SERVICES_HUB.map((service) => (
            <ServiceCard
              key={service.linkTo}
              linkTo={service.linkTo}
              enquiryTo={service.enquiryTo}
              icon={service.icon}
              photo={service.photo}
              title={service.title}
              topFirst
            >
              {service.description}
            </ServiceCard>
          ))}
        </div>
      </section>
    </Layout>
  );
}
