(() => {
  'use strict';

  const { caseStudies, repositoryNames } = globalThis.portfolioCatalog;
  const profile = new URL('Adithyan1809/', 'https://github.com/');
  const selection = document.getElementById('case-list');
  const caseView = document.getElementById('case-view');
  const search = document.getElementById('repository-search');
  const repositoryList = document.getElementById('repository-list');
  const repositoryCount = document.getElementById('repository-count');
  const more = document.getElementById('repository-more');
  const visibleLimit = 8;
  const stageNames = ['Input', 'Processing', 'Output'];
  let expanded = false;

  function create(tag, value, className) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value) node.textContent = value;
    return node;
  }

  function repositoryLink(name, text, className) {
    const link = create('a', text, className);
    link.href = new URL(encodeURIComponent(name), profile);
    link.target = '_blank';
    link.rel = 'noreferrer';
    const arrow = create('span', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    link.append(arrow);
    return link;
  }

  function openProject(project, activeButton) {
    for (const button of selection.children) {
      button.setAttribute('aria-pressed', String(button === activeButton));
    }

    const heading = create('h3', project.name);
    heading.id = 'case-title';
    const pipeline = create('ol', '', 'pipeline');
    pipeline.setAttribute('aria-label', 'System pipeline');
    for (const [index, step] of project.pipeline.entries()) {
      const item = create('li');
      item.append(create('span', stageNames[index]), create('strong', step));
      pipeline.append(item);
    }

    caseView.replaceChildren(
      create('p', project.field, 'case-domain'),
      heading,
      create('p', project.description, 'case-description'),
      pipeline,
      repositoryLink(project.repository, 'View source', 'text-action'),
    );
  }

  for (const project of caseStudies) {
    const choice = create('button', '', 'case-pick');
    choice.type = 'button';
    choice.setAttribute('aria-controls', 'case-view');
    choice.setAttribute('aria-pressed', 'false');
    const arrow = create('span', '→');
    arrow.setAttribute('aria-hidden', 'true');
    choice.append(create('strong', project.name), create('small', project.field), arrow);
    choice.addEventListener('click', () => openProject(project, choice));
    selection.append(choice);
  }
  openProject(caseStudies[0], selection.firstElementChild);

  function renderArchive() {
    const query = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matches = repositoryNames.filter((name) => {
      const lower = name.toLowerCase();
      return query.every((token) => lower.includes(token));
    });
    const subset = expanded ? matches : matches.slice(0, visibleLimit);
    const fragment = document.createDocumentFragment();

    for (const name of subset) {
      const item = create('li');
      item.append(repositoryLink(name, name));
      fragment.append(item);
    }
    if (!matches.length) fragment.append(create('li', 'No repository matches that search.', 'archive-empty'));
    repositoryList.replaceChildren(fragment);

    repositoryCount.textContent = matches.length === repositoryNames.length
      ? `${subset.length} of ${repositoryNames.length} repositories`
      : `${matches.length} ${matches.length === 1 ? 'match' : 'matches'}`;
    more.hidden = matches.length <= visibleLimit;
    more.setAttribute('aria-expanded', String(expanded && !more.hidden));
    more.textContent = expanded ? `Show first ${visibleLimit} ↑` : `Show all ${matches.length} ↓`;
  }

  search.addEventListener('input', () => {
    expanded = false;
    renderArchive();
  });
  more.addEventListener('click', () => {
    expanded = !expanded;
    renderArchive();
  });
  renderArchive();
})();
