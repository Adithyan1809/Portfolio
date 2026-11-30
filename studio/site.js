(() => {
  'use strict';

  const { flagship, caseStudies, repositoryNames } = globalThis.portfolioCatalog;
  const profile = new URL('Adithyan1809/', 'https://github.com/');
  const dialog = document.getElementById('study-dialog');
  const studyContent = document.getElementById('study-content');
  const feature = document.getElementById('open-feature');
  const cards = document.getElementById('project-cards');
  const search = document.getElementById('repository-search');
  const repositoryList = document.getElementById('repository-list');
  const repositoryCount = document.getElementById('repository-count');
  const more = document.getElementById('repository-more');
  const navigation = [...document.querySelectorAll('.navigation a')];
  const sections = navigation.slice(1).reverse().map((anchor) => document.querySelector(anchor.hash));
  const visibleLimit = 8;
  let expanded = false;
  let scrollFrame = 0;

  function create(tag, text, className) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function arrow(glyph = '↗') {
    const node = create('span', glyph);
    node.setAttribute('aria-hidden', 'true');
    return node;
  }

  function repositoryLink(name, text, className) {
    const link = create('a', text, className);
    link.href = new URL(encodeURIComponent(name), profile);
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.append(arrow());
    return link;
  }

  function openStudy(project) {
    const title = create('h2', project.name);
    title.id = 'study-title';
    const workflow = create('ol', '', 'workflow');
    workflow.setAttribute('aria-label', 'System workflow');
    const stages = ['Input', 'Processing', 'Output'];

    for (const [index, step] of project.pipeline.entries()) {
      const item = create('li');
      item.append(create('span', stages[index]), create('strong', step));
      workflow.append(item);
    }

    const notes = create('ul', '', 'study-notes');
    for (const [label, description] of project.notes) {
      const note = create('li');
      note.append(create('strong', label), create('p', description));
      notes.append(note);
    }

    studyContent.replaceChildren(
      create('p', project.field, 'study-field'),
      title,
      create('p', project.description, 'study-summary'),
      workflow,
      notes,
    );
    if (project.repository) studyContent.append(repositoryLink(project.repository, 'View source', 'text-link'));

    dialog.showModal();
    dialog.scrollTop = 0;
  }

  function connectStudy(button, project) {
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', dialog.id);
    button.addEventListener('click', () => openStudy(project));
  }

  connectStudy(feature, flagship);
  feature.hidden = false;
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  for (const project of caseStudies) {
    const button = create('button', '', 'project-card');
    button.type = 'button';
    const art = create('span', '', `project-art ${project.art}`);
    art.setAttribute('aria-hidden', 'true');
    const copy = create('span', '', 'card-copy');
    const title = create('span', '', 'card-main');
    title.append(create('strong', project.name), arrow());
    copy.append(create('span', project.field, 'card-field'), title, create('span', project.summary, 'card-summary'));
    button.append(art, copy);
    connectStudy(button, project);
    cards.append(button);
  }

  function renderArchive() {
    const query = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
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
    if (!matches.length) fragment.append(create('li', 'No repositories match that search.', 'empty'));
    repositoryList.replaceChildren(fragment);

    repositoryCount.textContent = query.length
      ? `${matches.length} ${matches.length === 1 ? 'match' : 'matches'}`
      : `${subset.length} of ${repositoryNames.length} repositories`;
    more.hidden = matches.length <= visibleLimit;
    more.setAttribute('aria-expanded', String(expanded && !more.hidden));
    more.textContent = expanded ? 'Show fewer ↑' : `Show all ${matches.length} ↓`;
  }

  function updateNavigation() {
    scrollFrame = 0;
    const currentSection = sections.find((section) => section.getBoundingClientRect().top <= Math.min(innerHeight * 0.32, 180));
    const currentHash = currentSection ? `#${currentSection.id}` : '#top';

    for (const anchor of navigation) {
      if (anchor.hash === currentHash) anchor.setAttribute('aria-current', 'location');
      else anchor.removeAttribute('aria-current');
    }
  }

  search.addEventListener('input', () => {
    expanded = false;
    renderArchive();
  });
  more.addEventListener('click', () => {
    expanded = !expanded;
    renderArchive();
  });
  window.addEventListener('scroll', () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateNavigation);
  }, { passive: true });
  renderArchive();
  updateNavigation();
})();
