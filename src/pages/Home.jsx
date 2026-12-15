import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { SERVICES_HUB } from '../data/servicesHub';
import { PROCESS } from '../data/brand';

const FEATURED = SERVICES_HUB.slice(0, 6);

export default function Home() {
  useDocumentTitle('Home');

  return (
    <Layout>
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="eyebrow"><h2>One Link. Endless Solutions.</h2></div>
          <h1>Your Link To<br /><span>Everything You Need</span></h1>
          <p>
            Service Link Islamabad is Pakistan&rsquo;s first all-in-one service and sourcing hub, designed for those who
            expect more. We provide direct access to premium services, trusted professionals, verified suppliers and
            bespoke sourcing solutions, delivering a seamless experience with discretion, efficiency and uncompromising
            quality.
          </p>
          <div className="buttons">
            <Link to="/services.html" className="btn btn-primary">Our Services</Link>
            <Link to="/enquiry.html" className="btn btn-outline">Make An Enquiry</Link>
          </div>
        </div>
      </section>

      {/* ---------- What we source ---------- */}
      <section className="band" id="what-we-do">
        <div className="band-head">
          <div className="small">What we offer</div>
          <h2>A Single Point Of Access</h2>
          <p className="band-lead">
            {SERVICES_HUB.length} categories, one relationship. Every supplier and professional in the network is verified before
            they reach you.
          </p>
        </div>

        <ul className="index-list">
          {FEATURED.map((service, i) => (
            <li key={service.linkTo}>
              <Link to={service.linkTo}>
                <span className="index-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="index-title">{service.title}</span>
                <span className="index-body">{service.description}</span>
                <span className="index-arrow" aria-hidden="true">&rarr;</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="band-foot">
          <Link to="/services.html" className="btn btn-outline">View All Services</Link>
        </div>
      </section>

      {/* ---------- How it works — brand book §9 ---------- */}
      <section className="band band-alt" id="process">
        <div className="band-head">
          <div className="small">How it works</div>
          <h2>Requirement To Delivery</h2>
          <p className="band-lead">
            The same process behind every request, whether it is a vehicle, a property or a specialist.
          </p>
        </div>

        <ol className="process-grid">
          {PROCESS.map((step) => (
            <li key={step.n}>
              <span className="process-num">{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* The four commitments live on About, not here — repeating them on both
          pages was straight duplication (§6: restraint, not repetition). */}

      {/* ---------- Closing ---------- */}
      <section className="cta-band">
        <div className="cta-inner">
          <h2>Tell Us What You Need</h2>
          <p>One request. We handle the search, the vetting and the negotiation.</p>
          <div className="buttons">
            <Link to="/enquiry.html" className="btn btn-primary">Make An Enquiry</Link>
            <Link to="/contact.html" className="btn btn-outline">Contact Us</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
