import { useEffect, useState } from 'react';
import { ArrowUpRight, Rss, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getAllPosts, getAllTags } from '../content/blogLoader';

const posts = getAllPosts();
const tags = getAllTags();

export default function BlogIndex() {
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState('');
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = posts.filter((post) => {
    const postTags = post.tags ?? [];
    const searchable = [post.title, post.excerpt, ...postTags].join(' ').toLowerCase();
    return (!tag || postTags.includes(tag)) && terms.every((term) => searchable.includes(term));
  });

  useEffect(() => { document.title = 'Writing | Adithyan Prakash'; }, []);

  return (
    <div className="folio-width folio-journal">
      <header className="folio-page-title">
        <h1>Writing.</h1>
        <p>Notes on computer vision in production, reliable LLM pipelines, and the problems I hit along the way.</p>
        <a className="folio-text-link" href="/rss.xml"><Rss size={17} aria-hidden="true" /> RSS feed</a>
      </header>
      <div className="folio-journal-controls">
        <label><Search size={18} aria-hidden="true" /><input type="search" placeholder="Search articles" aria-label="Search articles" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        <select aria-label="Filter articles by topic" value={tag} onChange={(event) => setTag(event.target.value)}>
          <option value="">All topics</option>
          {tags.map(({ name }) => <option key={name} value={name}>{name}</option>)}
        </select>
      </div>
      <p className="folio-kicker folio-journal-count" role="status">{results.length} {results.length === 1 ? 'article' : 'articles'}</p>
      {results.length ? (
        <ul className="folio-journal-list">
          {results.map((post) => (
            <li key={post.slug}>
              <Link to={`/blog/${post.slug}`}>
                <div>
                  <p className="folio-kicker">{post.type} · {post.readTime}</p>
                  <h2>{post.title}</h2>
                  <p>{post.excerpt}</p>
                </div>
                <ArrowUpRight size={25} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      ) : <p className="folio-empty">No articles match those filters. Try another topic or search term.</p>}
    </div>
  );
}
