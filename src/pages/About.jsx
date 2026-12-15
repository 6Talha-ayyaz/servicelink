import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { MISSION, PERSONALITY, PILLARS } from '../data/brand';

export default function About() {
  useDocumentTitle('About Us');

  return (
    <Layout>
      <section className="about-page page-main" id="about">
        <div className="about-block">
          <div className="small">About Us</div>
          <h2>Who We Are</h2>
          <p>
            Pakistan&rsquo;s first all-in-one premium service and sourcing hub &mdash; a discreet, exclusive network
            connecting clients to premium services, trusted professionals, verified suppliers and bespoke sourcing
            solutions.
          </p>
        </div>
      </section>

      {/* ---------- Mission — brand book §1, verbatim ---------- */}
      <section className="band mission-band" id="mission">
        <div className="small">Our mission</div>
        <blockquote className="mission-quote">{MISSION}</blockquote>
      </section>

      {/* ---------- Positioning + personality ---------- */}
      <section className="band band-alt" id="positioning">
        <div className="split">
          <div>
            <div className="small">Why we exist</div>
            <p className="split-lead">
              ServiceLink exists for people who expect more and do not want to search, negotiate, or vet quality
              themselves. It is the layer between a client&rsquo;s need and the verified solution, handled with
              discretion and efficiency.
            </p>
          </div>

          <ul className="personality">
            {PERSONALITY.map(([is, isnt]) => (
              <li key={is}>
                <span className="is">{is}</span>
                <span className="isnt">{isnt}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- The four commitments — brand book §1 ---------- */}
      <section className="band" id="commitments">
        <div className="band-head">
          <div className="small">What we stand for</div>
          <h2>Four Commitments</h2>
          <p className="band-lead">
            The standards every request is held to, before it reaches you and after it is delivered.
          </p>
        </div>

        <div className="pillar-grid">
          {PILLARS.map((pillar) => (
            <article key={pillar.n}>
              <span className="pillar-num">{pillar.n}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-inner">
          <h2>Work With Us</h2>
          <p>Access to the network is by request. Tell us what you need and we will take it from there.</p>
          <div className="buttons">
            <Link to="/enquiry.html" className="btn btn-primary">Make An Enquiry</Link>
            <Link to="/services.html" className="btn btn-outline">Our Services</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
