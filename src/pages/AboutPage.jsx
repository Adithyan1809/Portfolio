import { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const experience = [
  { period: 'Sep – Nov 2025', role: 'Technical Lead Intern', organization: 'SMAP Technologies', detail: 'Led an 11-engineer team across computer vision, backend services, and deployment. Built asynchronous ingestion for 90+ live camera feeds and improved vector retrieval with FAISS.' },
  { period: '2023 – 2027', role: 'B.E. in Artificial Intelligence & Machine Learning', organization: 'Dayananda Sagar Academy of Technology and Management', detail: 'Focused on computer vision, machine learning systems, and data structures. Co-authored research on edge-cloud personnel accountability.' },
  { period: '2024 – present', role: 'Technical Lead & Core Member', organization: 'ALMAtron', detail: 'Mentored junior engineers and helped run applied machine learning and software engineering workshops.' },
];

const focus = [
  ['Computer vision', 'PyTorch, OpenCV, ArcFace, YOLO, FAISS'],
  ['Systems engineering', 'Python, FastAPI, PostgreSQL, Redis, Docker'],
  ['Applied AI', 'Structured generation, retrieval, evidence validation'],
];

export default function AboutPage() {
  useEffect(() => { document.title = 'About | Adithyan Prakash'; }, []);

  return (
    <div className="folio-width folio-profile">
      <header className="folio-page-title folio-profile-header">
        <div>
          <p className="folio-kicker">Bengaluru, India</p>
          <h1>Adithyan Prakash.</h1>
          <p>I’m an AI and ML engineer interested in the systems that make models useful in production.</p>
          <a className="folio-button" href="/resume.pdf" target="_blank" rel="noreferrer">View résumé <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <img src="/profile.webp" alt="Adithyan Prakash" width="380" height="475" />
      </header>
      <section className="folio-section folio-profile-section" aria-labelledby="experience-title">
        <h2 className="folio-subheading" id="experience-title">Experience &amp; education</h2>
        <div className="folio-timeline">
          {experience.map(({ period, role, organization, detail }) => (
            <article key={organization}>
              <p className="folio-kicker">{period}</p>
              <div><h3>{role}</h3><p className="folio-timeline-org">{organization}</p><p>{detail}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className="folio-section folio-profile-section" aria-labelledby="toolkit-title">
        <h2 className="folio-subheading" id="toolkit-title">What I work with</h2>
        <div className="folio-focus-grid">
          {focus.map(([title, tools]) => <article key={title}><h3>{title}</h3><p>{tools}</p></article>)}
        </div>
        <Link to="/contact" className="folio-text-link">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </section>
    </div>
  );
}
