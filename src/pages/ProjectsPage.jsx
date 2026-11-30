import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowUpRight } from 'lucide-react';
import Projects from '../components/Projects';
import resumePilotImage from '../assets/resumepilot_ui.webp';
import irisImage from '../assets/project_iris_cctv.webp';
import musteringImage from '../assets/mustering_system.webp';
import { repositories } from '../content/repositories';
import './ProjectsPage.css';

const caseStudies = [
  {
    slug: 'resumepilot',
    title: 'ResumePilot',
    category: 'Applied AI',
    description: 'A career intelligence platform for resume tailoring, ATS analysis, and interview preparation.',
    image: resumePilotImage,
  },
  {
    slug: 'project-iris',
    title: 'Project IRIS',
    category: 'Computer vision',
    description: 'Real-time vision infrastructure for 90+ camera feeds.',
    image: irisImage,
  },
  {
    slug: 'mustering-system',
    title: 'Mustering Event System',
    category: 'Edge research',
    description: 'Multi-camera personnel tracking for emergency accountability.',
    image: musteringImage,
  },
];

export default function ProjectsPage() {
  useEffect(() => {
    document.title = 'Projects | Adithyan Prakash';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="project-index">
      <nav aria-label="Breadcrumb" className="project-index-breadcrumb">
        <Link to="/"><ArrowLeft size={16} aria-hidden="true" /> Home</Link>
      </nav>

      <header className="project-index-header">
        <div>
          <h1>Projects</h1>
          <p>From production computer vision and applied AI to open-source experiments.</p>
        </div>
        <a href="#repositories" className="project-index-jump">
          Browse {repositories.length} repositories <ArrowDown size={17} aria-hidden="true" />
        </a>
      </header>

      <section className="project-case-studies" aria-labelledby="case-studies-heading">
        <h2 id="case-studies-heading">Selected case studies</h2>
        <div className="project-case-grid">
          {caseStudies.map((study) => (
            <Link className="project-case-card" to={`/projects/${study.slug}`} key={study.slug}>
              <div className="project-case-image"><img src={study.image} alt="" decoding="async" /></div>
              <div className="project-case-copy">
                <p>{study.category}</p>
                <h3>{study.title}</h3>
                <p>{study.description}</p>
              </div>
              <span className="project-case-arrow"><ArrowUpRight size={20} aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>

      <Projects />
    </div>
  );
}
