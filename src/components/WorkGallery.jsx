import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { caseStudies } from '../content/caseStudies';

export default function WorkGallery() {
  return (
    <div className="folio-work-grid">
      {caseStudies.map(({ slug, title, category, description, image, alt }) => (
        <Link to={`/projects/${slug}`} className="folio-work-card" key={slug}>
          <div className="folio-work-image"><img src={image} alt={alt} loading="lazy" decoding="async" /></div>
          <div className="folio-work-copy">
            <p className="folio-kicker">{category}</p>
            <h3>{title}</h3>
            <p>{description}</p>
            <span className="folio-round-arrow"><ArrowUpRight size={23} aria-hidden="true" /></span>
          </div>
        </Link>
      ))}
    </div>
  );
}
