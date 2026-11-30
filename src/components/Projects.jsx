import { useState } from 'react';
import { ArrowUpRight, GitFork, Search } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { filterRepositories, githubRepositoriesUrl, repositories, repositoryCategories } from '../content/repositories';
import './Projects.css';

export default function Projects() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const visible = filterRepositories(query, category);

  function resetFilters() {
    setQuery('');
    setCategory('');
  }

  return (
    <section id="repositories" className="repo-directory" aria-labelledby="repository-heading">
      <div className="repo-directory-header">
        <div>
          <h2 id="repository-heading">GitHub repositories</h2>
          <p>Browse the code behind the projects, along with experiments and learning notes.</p>
        </div>
        <a href={githubRepositoriesUrl} target="_blank" rel="noreferrer">
          <FaGithub aria-hidden="true" /> GitHub profile <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>

      <div className="repo-controls">
        <label className="repo-search">
          <Search size={19} aria-hidden="true" />
          <input type="search" aria-label="Search repositories" placeholder="Search repositories" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <select aria-label="Repository category" value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">All categories</option>
          {repositoryCategories.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>

      <p className="repo-count" role="status">
        {visible.length === repositories.length ? `${repositories.length} public repositories` : `${visible.length} of ${repositories.length} repositories`}
      </p>

      {visible.length > 0 ? (
        <ul className="repo-grid">
          {visible.map((repository) => (
            <li key={repository.name} className="repo-card">
              <a href={repository.url} target="_blank" rel="noreferrer">
                <div className="repo-card-top">
                  <span><GitFork size={14} aria-hidden="true" /> {repository.category}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </div>
                <h3>{repository.name}</h3>
                {repository.description && <p>{repository.description}</p>}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="repo-empty">
          <p>No repositories match your search.</p>
          <button type="button" onClick={resetFilters}>Clear filters</button>
        </div>
      )}
    </section>
  );
}
