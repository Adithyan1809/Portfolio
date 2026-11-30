import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const root = new URL('..', import.meta.url);

test('the HTML entry uses relative, existing local assets and classic scripts', async () => {
  const html = await readFile(new URL('index.html', root), 'utf8');
  const attributes = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((match) => match[1]);
  const localFiles = attributes.filter((href) => href.startsWith('.'));

  assert.equal(localFiles.length, 5);
  await Promise.all(localFiles.map((file) => access(new URL(file, root))));
  assert.doesNotMatch(html, /type="module"|(?:src|href)="\//);

  const anchors = attributes.filter((href) => href.startsWith('#'));
  for (const href of anchors) assert.ok(html.includes(`id="${href.slice(1)}"`), `Missing target for ${href}`);

  const css = await readFile(new URL('studio/site.css', root), 'utf8');
  const localArtwork = [...css.matchAll(/url\(['"]?(\.\/[^)'"]+)['"]?\)/g)].map((match) => match[1]);
  assert.equal(localArtwork.length, 1);
  await Promise.all(localArtwork.map((file) => access(new URL(file, new URL('studio/', root)))));
});

test('case studies have complete workflows and public source links where available', async () => {
  const files = await readFile(new URL('studio/catalog.js', root), 'utf8');
  const context = {};
  runInNewContext(files, context);

  const { flagship, caseStudies, repositoryNames } = context.portfolioCatalog;
  assert.equal(caseStudies.length, 3);
  assert.equal(new Set(repositoryNames.map((name) => name.toLowerCase())).size, repositoryNames.length);
  assert.ok(repositoryNames.length >= 31);

  assert.equal(new Set(caseStudies.map((project) => project.art)).size, caseStudies.length);
  for (const project of [flagship, ...caseStudies]) {
    if (project !== flagship) assert.ok(repositoryNames.includes(project.repository));
    assert.equal(project.pipeline.length, 3);
    assert.ok(project.pipeline.every(Boolean));
    assert.ok(project.notes.length > 0);
  }
});
