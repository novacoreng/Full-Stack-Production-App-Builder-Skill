import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { bundle, bundles, catalog, documents, read, search } from '../src/knowledge.mjs';
const root = new URL('../../', import.meta.url);
const sha = data => createHash('sha256').update(data).digest('hex');

test('catalog is byte-exact and covers every canonical Markdown file', async () => {
  const paths = ['README.md', 'SKILL.md'];
  for (const dir of ['adapters', 'examples', 'references', 'templates', 'workflows']) {
    for (const path of await readdir(new URL(dir + '/', root), { recursive: true })) {
      if (path.endsWith('.md')) paths.push(dir + '/' + path);
    }
  }
  assert.deepEqual(documents.map(d => d.path).sort(), paths.sort());
  for (const doc of documents) {
    const bytes = await readFile(new URL(doc.path, root));
    assert.equal(doc.sha256, sha(bytes), doc.path);
    assert.equal(doc.content, bytes.toString('utf8'), doc.path);
  }
});
test('catalog pagination, category, exact source lines and missing paths', () => {
  const first = catalog('all', 0, 5);
  assert.equal(first.nextOffset, 5);
  assert.equal(catalog('all', 5, 5).documents.length, 5);
  assert.ok(catalog('workflows').documents.every(d => d.path.startsWith('workflows/')));
  const page = read('SKILL.md', 1, 2);
  assert.equal(page.text.split('\n')[0], '---');
  assert.equal(page.nextStartLine, 3);
  for (const path of ['../.env', '/etc/passwd', 'workflows/../SKILL.md', 'https://example.com', '__proto__']) assert.throws(() => read(path));
  assert.throws(() => read('SKILL.md', 99999));
});
test('traversal-free lexical search matches security and Expo directives', () => {
  assert.ok(search('account lockout', 'workflows', 15).results.some(r => r.path === 'workflows/anti-clone-account-lockout.md'));
  assert.ok(search('EAS simulator', 'workflows').results.some(r => r.path === 'workflows/expo-eas-simulator-testing.md'));
  assert.equal(search('zzzznonexistentword').results.length, 0);
  for (const topic of Object.keys(bundles)) {
    assert.ok(bundle(topic).documents.some(doc => doc.path === 'SKILL.md'));
  }
  assert.throws(() => bundle('__proto__'));
});
