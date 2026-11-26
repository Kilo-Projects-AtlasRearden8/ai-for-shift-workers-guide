import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();

function read(p) {
  return readFileSync(join(ROOT, p), 'utf8');
}

const LICENSE_COPYRIGHT = 'Copyright (c) 2026 Asdale Dynamics, LLC';

test('LICENSE exists with exact Asdale Dynamics copyright line', () => {
  const license = read('LICENSE');
  assert.ok(license.includes(LICENSE_COPYRIGHT), 'LICENSE must contain exact copyright line');
});

test('README exists with Usage section and copy-paste commands', () => {
  const readme = read('README.md');
  assert.ok(/^#+\s*Usage$/m.test(readme), 'README must have a Usage section');
  assert.ok(/open site\/index\.html/.test(readme) || /xdg-open site\/index\.html/.test(readme), 'README must include copy-paste open command');
  assert.ok(/node --test/.test(readme) || /npm test/.test(readme), 'README must include test command');
  assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README must credit Asdale Dynamics, LLC');
});

test('idea.md exists with a verdict line', () => {
  const idea = read('idea.md');
  assert.ok(/^VERDICT: (BUILD|REJECT .+)$/m.test(idea), 'idea.md must have a VERDICT line');
});

test('docs folder has 3+ markdown docs', () => {
  // Manually enumerated docs
  const docs = ['docs/01-introduction.md', 'docs/02-using-ai-for-shift-paperwork.md', 'docs/03-shift-notes-worksheet.md', 'docs/04-privacy-and-safety.md'];
  for (const d of docs) {
    assert.ok(read(d).length > 0, `${d} must not be empty`);
  }
  assert.ok(docs.length >= 3, 'need at least 3 docs');
});

test('docs total word count is 3000+', () => {
  const docs = ['docs/01-introduction.md', 'docs/02-using-ai-for-shift-paperwork.md', 'docs/03-shift-notes-worksheet.md', 'docs/04-privacy-and-safety.md'];
  const total = docs.reduce((sum, d) => sum + read(d).split(/\s+/).filter(Boolean).length, 0);
  assert.ok(total >= 3000, `docs must total 3000+ words, got ${total}`);
});

test('docs contain local links to each other', () => {
  const docs = ['docs/01-introduction.md', 'docs/02-using-ai-for-shift-paperwork.md', 'docs/03-shift-notes-worksheet.md', 'docs/04-privacy-and-safety.md'];
  let linkCount = 0;
  for (const d of docs) {
    const content = read(d);
    const links = content.match(/\]\(0\d-[^)]+\.md\)/g) || [];
    linkCount += links.length;
  }
  assert.ok(linkCount >= 3, `docs must have working local links, found ${linkCount}`);
});

test('site index.html exists with links to guide pages', () => {
  const index = read('site/index.html');
  assert.ok(index.includes('href="introduction.html"'), 'site must link to introduction.html');
  assert.ok(index.includes('href="using-ai.html"'), 'site must link to using-ai.html');
  assert.ok(index.includes('href="worksheet.html"'), 'site must link to worksheet.html');
  assert.ok(index.includes('href="privacy.html"'), 'site must link to privacy.html');
  assert.ok(index.includes('Asdale Dynamics, LLC'), 'site must credit Asdale Dynamics, LLC');
});

test('site style.css exists', () => {
  assert.ok(read('site/style.css').length > 0, 'site/style.css must not be empty');
});

test('no TODO or placeholder stubs in docs or site', () => {
  const files = [
    'docs/01-introduction.md', 'docs/02-using-ai-for-shift-paperwork.md',
    'docs/03-shift-notes-worksheet.md', 'docs/04-privacy-and-safety.md',
    'site/index.html', 'site/introduction.html', 'site/using-ai.html',
    'site/worksheet.html', 'site/privacy.html', 'README.md', 'LICENSE',
  ];
  for (const f of files) {
    const content = read(f);
    assert.ok(!/\bTODO\b|\bFIXME\b|Lorem ipsum|\bXXX\b|\bTBD\b|\[PLACEHOLDER\]|PLACEHOLDER CONTENT/.test(content), `${f} must not contain stubs/TODOs/placeholders`);
  }
});

test('no secrets or API keys in files', () => {
  const files = [
    'docs/01-introduction.md', 'docs/02-using-ai-for-shift-paperwork.md',
    'docs/03-shift-notes-worksheet.md', 'docs/04-privacy-and-safety.md',
    'site/index.html', 'site/introduction.html', 'site/using-ai.html',
    'site/worksheet.html', 'site/privacy.html', 'README.md', 'LICENSE', 'idea.md',
  ];
  for (const f of files) {
    const content = read(f);
    assert.ok(!/sk-|AKIA|API_KEY|secret|password/.test(content.toLowerCase()), `${f} must not contain secrets`);
  }
});
