import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './CaseStudy.css';

export default function CaseStudyLayout({ title, role, overview, problem, architecture, pipeline, stack, challenges, metrics, links, image, imageAlt }) {
  useEffect(() => { document.title = `${title} | Adithyan Prakash`; }, [title]);

  return (
    <article className="folio-width folio-case">
      <header className="folio-page-title folio-case-header">
        <Link to="/projects" className="folio-text-link"><ArrowLeft size={17} aria-hidden="true" /> All work</Link>
        <p className="folio-kicker">{role}</p>
        <h1>{title}</h1>
        <p>{overview}</p>
        {links?.github && (
          <a className="folio-button" href={links.github} target="_blank" rel="noreferrer">
            View repository <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
      </header>
      <div className="folio-case-image"><img src={image} alt={imageAlt} decoding="async" /></div>

      <div className="folio-case-details">
        <aside className="folio-case-summary" aria-label="Project details">
          <section>
            <h2>Technology</h2>
            <ul className="folio-case-stack">{stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
          </section>
          <section>
            <h2>Results</h2>
            <ul className="folio-case-metrics">{metrics.map((metric) => <li key={metric}>{metric}</li>)}</ul>
          </section>
        </aside>
        <div className="folio-case-body">
          <section><h2>The challenge</h2><p>{problem}</p></section>
          {architecture && <section><h2>System architecture</h2><div className="folio-case-system">{architecture}</div></section>}
          {pipeline && <section><h2>Explore the pipeline</h2>{pipeline}</section>}
          {challenges?.length > 0 && (
            <section>
              <h2>Engineering decisions</h2>
              <div className="folio-case-decisions">
                {challenges.map(({ title: challengeTitle, description }) => (
                  <div key={challengeTitle}><h3>{challengeTitle}</h3><p>{description}</p></div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
      <Link to="/projects" className="folio-text-link"><ArrowLeft size={17} aria-hidden="true" /> Back to all work</Link>
    </article>
  );
}
