import { useEffect } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';

const email = 'adithyan18092005@gmail.com';

export default function ContactPage() {
  useEffect(() => { document.title = 'Contact | Adithyan Prakash'; }, []);

  function composeEmail(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`${fields.get('topic')} from ${fields.get('name')}`);
    const body = encodeURIComponent(String(fields.get('message')));
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <div className="folio-width folio-contact">
      <header className="folio-page-title">
        <h1>Let’s talk.</h1>
        <p>I’m open to AI, machine learning, and software engineering roles, as well as research and project collaborations.</p>
      </header>
      <div className="folio-contact-grid">
        <section className="folio-contact-details" aria-labelledby="contact-direct">
          <Mail size={25} aria-hidden="true" />
          <h2 id="contact-direct">Reach me directly</h2>
          <a className="folio-text-link" href={`mailto:${email}`}>{email}</a>
          <p>Bengaluru, India</p>
          <div>
            <a className="folio-text-link" href="https://www.linkedin.com/in/adithyan-prakash/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="folio-text-link" href="https://github.com/Adithyan1809" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </section>
        <form className="folio-contact-form" onSubmit={composeEmail}>
          <h2>Draft a message</h2>
          <label>Your name<input name="name" autoComplete="name" required /></label>
          <label>What’s it about?
            <select name="topic">
              <option>Job opportunity</option>
              <option>Project collaboration</option>
              <option>Research</option>
              <option>Something else</option>
            </select>
          </label>
          <label>Your message<textarea name="message" rows={5} required /></label>
          <button type="submit" className="folio-button">Open email draft <ArrowUpRight size={16} aria-hidden="true" /></button>
        </form>
      </div>
    </div>
  );
}
