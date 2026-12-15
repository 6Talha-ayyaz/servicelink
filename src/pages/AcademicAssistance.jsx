import Layout from '../components/Layout';
import ServiceCard from '../components/ServiceCard';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function AcademicAssistance() {
  useDocumentTitle('Academic Assistance');
  return (
    <Layout showSideSocials>
      <section
        className="hero"
        style={{ '--hero-image': "url('/images/academic-hero.webp')" }}
      >
        <div className="hero-content">
          <div className="eyebrow">One Link. Endless Solutions.</div>
          <h1>ACADEMIC<br /><span>ASSISTANCE</span></h1>
          <p>At Service Link Islamabad, we provide professional academic support to help students excel in their university and college journey. From assignments to exams, projects to coursework.</p>
        </div>
      </section>

      <section className="page-content">
        <div className="services-grid">
          <ServiceCard photo="/images/academic-assignments.webp" icon="/images/assignment.svg" title="ASSIGNMENTS">
            Professional help with all types of university assignments.
          </ServiceCard>
          <ServiceCard photo="/images/academic-projects.webp" icon="/images/project.svg" title="PROJECTS">
            Well-researched, high quality projects delivered on time.
          </ServiceCard>
          <ServiceCard photo="/images/academic-coursework.webp" icon="/images/coursework.svg" title="COURSE WORK">
            Detailed and accurate coursework help across all subjects.
          </ServiceCard>
          <ServiceCard photo="/images/academic-help.webp" icon="/images/completehelp.svg" title="COMPLETE ACADEMIC HELP">
            From ideas to final submission – we cover everything for students.
          </ServiceCard>
          <ServiceCard photo="/images/academic-exam.webp" icon="/images/exam.svg" title="EXAM PREPARATION">
            Expert guidance and study material to help you prepare with confidence.
          </ServiceCard>
        </div>
      </section>
    </Layout>
  );
}
