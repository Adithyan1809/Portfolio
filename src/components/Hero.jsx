import { ArrowDown, ArrowUpRight, MapPin, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Hero.css';

export default function Hero() {
  return (
    <section className="folio-hero" id="home" aria-labelledby="home-title">
      <div className="folio-width folio-hero-inner">
        <div>
          <p className="folio-hero-role">Adithyan Prakash <span /> AI &amp; ML Engineer</p>
          <h1 id="home-title">Building AI for the real world<span>.</span></h1>
          <p className="folio-hero-intro">I build computer vision pipelines, edge systems, and LLM applications that have to work outside the lab.</p>
          <div className="folio-hero-actions">
            <a href="#projects" className="folio-button folio-button-accent">Explore my work <ArrowDown size={18} aria-hidden="true" /></a>
            <Link to="/contact" className="folio-hero-contact">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
        <figure className="folio-portrait">
          <img src="/profile.webp" alt="Adithyan Prakash" width="380" height="475" fetchPriority="high" />
          <figcaption>
            <span className="folio-portrait-tag folio-portrait-location"><MapPin size={15} aria-hidden="true" /> Bengaluru, IN</span>
            <span className="folio-portrait-tag folio-portrait-inference"><Zap size={15} aria-hidden="true" /> Sub-50ms inference</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
