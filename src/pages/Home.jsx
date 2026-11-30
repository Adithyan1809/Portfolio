import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FlaskConical } from 'lucide-react';
import Hero from '../components/Hero';
import WorkGallery from '../components/WorkGallery';
import { getAllPosts } from '../content/blogLoader';
import { repositories } from '../content/repositories';

const posts = getAllPosts();

export default function Home() {
  useEffect(() => { document.title = 'Adithyan Prakash | AI & ML Engineer'; }, []);

  return (
    <>
      <Hero />
      <div className="folio-proof">
        <dl className="folio-width">
          <div><dt>Live camera feeds</dt><dd>90+</dd></div>
          <div><dt>FAISS vector retrieval</dt><dd>&lt;4 ms</dd></div>
          <div><dt>Engineers on the team I led</dt><dd>11</dd></div>
        </dl>
      </div>

      <section className="folio-width folio-section" id="projects" aria-labelledby="home-work-title">
        <div className="folio-section-heading">
          <div><p className="folio-kicker">Case studies</p><h2 id="home-work-title">Selected work.</h2></div>
          <Link to="/projects" className="folio-text-link">All projects <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <WorkGallery />
        <div className="folio-code-link" id="github">
          <p>Explore {repositories.length} public repositories, including applied AI, data engineering, and side projects.</p>
          <Link to="/projects#repositories" className="folio-text-link">Browse the code <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="folio-wide-panel" id="about" aria-labelledby="home-about-title">
        <div className="folio-width folio-about-teaser">
          <div>
            <p className="folio-kicker">About me</p>
            <h2 id="home-about-title">From the model to the systems around it.</h2>
          </div>
          <div>
            <p id="experience">At SMAP Technologies, I led an 11-engineer team working across computer vision, backend services, and deployment. I’m based in Bengaluru and study AI and machine learning at Dayananda Sagar Academy of Technology and Management.</p>
            <p id="skills">I’m drawn to problems where inference speed, reliable ingestion, and the product experience all matter.</p>
            <Link to="/about" className="folio-text-link">More about me <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="folio-width folio-section" id="research" aria-labelledby="home-writing-title">
        <div className="folio-section-heading">
          <div><p className="folio-kicker">Writing</p><h2 id="home-writing-title">Engineering notes.</h2></div>
          <Link to="/blog" className="folio-text-link">All writing <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <ul className="folio-reading-list">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link to={`/blog/${post.slug}`}>
                <span className="folio-kicker">{post.type} · {post.readTime}</span>
                <h3>{post.title}</h3>
                <ArrowUpRight size={23} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/lab" className="folio-lab-link">
          <FlaskConical aria-hidden="true" />
          <div><strong>Try the interactive lab</strong><span>Explore edge inference and constrained decoding.</span></div>
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </section>
      <div id="contact" />
    </>
  );
}
