import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Copy, FileText, MapPin, Zap } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useSoundEffects } from '../hooks/useSoundEffects';
import './Hero.css';

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const { playHover, playClick, playSuccess } = useSoundEffects();

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText('adithyan18092005@gmail.com');
      setCopied(true);
      playSuccess();
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = 'mailto:adithyan18092005@gmail.com';
    }
  }

  return (
    <section className="hero" id="home" aria-labelledby="home-title">
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-availability"><span aria-hidden="true" /> Open to AI/ML &amp; SWE roles</div>
          <h1 id="home-title" className="hero-title">Adithyan<br />Prakash</h1>
          <p className="hero-role">AI &amp; ML Engineer</p>
          <p className="hero-intro">I build AI systems for production, from real-time computer vision and edge inference to LLM applications.</p>
          <div className="hero-ctas">
            <Link to="/projects" className="btn hero-project-cta" onMouseEnter={playHover} onClick={playClick}>
              Explore Projects <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a href="https://drive.google.com/file/d/1Ae3BQqbOK4oB60SYEHfBo5MVp6R4kEnX/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" onMouseEnter={playHover}>
              <FileText size={16} aria-hidden="true" /> Resume
            </a>
          </div>
          <div className="hero-contact">
            <a href="https://github.com/Adithyan1809" target="_blank" rel="noreferrer" aria-label="GitHub" onClick={playClick}><FaGithub size={19} /></a>
            <a href="https://linkedin.com/in/adithyan-prakash" target="_blank" rel="noreferrer" aria-label="LinkedIn" onClick={playClick}><FaLinkedin size={19} /></a>
            <button type="button" onClick={copyEmail} aria-live="polite">
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              {copied ? 'Email copied' : 'Copy email'}
            </button>
          </div>
        </div>
        <figure className="hero-portrait">
          <img src="/profile.webp" alt="Adithyan Prakash" width="380" height="475" fetchPriority="high" decoding="async" />
          <figcaption>
            <span className="hero-portrait-badge hero-portrait-location">
              <MapPin size={14} aria-hidden="true" /> Bengaluru, IN
            </span>
            <span className="hero-portrait-badge hero-portrait-inference">
              <Zap size={14} aria-hidden="true" /> Sub-50ms Inference
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
