import { useEffect } from 'react';
import { ArrowDown } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import Projects from '../components/Projects';
import WorkGallery from '../components/WorkGallery';
import { repositories } from '../content/repositories';

export default function ProjectsPage() {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = 'Work | Adithyan Prakash';
    if (hash === '#repositories') document.getElementById('repositories')?.scrollIntoView();
  }, [hash]);

  return (
    <div className="folio-width folio-projects">
      <header className="folio-page-title">
        <p className="folio-kicker">Portfolio</p>
        <h1>Work.</h1>
        <p>Production computer vision, applied AI, and the experiments behind them.</p>
        <a href="#repositories" className="folio-button">Browse {repositories.length} repositories <ArrowDown size={18} aria-hidden="true" /></a>
      </header>
      <section aria-labelledby="work-cases-title">
        <h2 className="folio-subheading" id="work-cases-title">Case studies</h2>
        <WorkGallery />
      </section>
      <Projects />
    </div>
  );
}
