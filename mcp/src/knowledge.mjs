import snapshot from '../generated/knowledge.json' with { type: 'json' };

export const digest = snapshot.digest;
export const documents = Object.freeze(snapshot.documents.map(Object.freeze));
const byPath = new Map(documents.map(doc => [doc.path, doc]));
export const uri = path => 'skill://full-stack-production-app-builder/' + path;
const category = path => path.includes('/') ? path.split('/')[0] : 'root';
function lines(doc) { return doc.content.split(/\r?\n/); }
function metadata(doc) {
  return { path: doc.path, uri: uri(doc.path), category: category(doc.path),
    sha256: doc.sha256, lines: lines(doc).length };
}
export function catalog(group = 'all', offset = 0, limit = 50) {
  const matches = documents.filter(doc => group === 'all' || category(doc.path) === group);
  const page = matches.slice(offset, offset + limit).map(metadata);
  return { digest, total: matches.length, documents: page,
    nextOffset: offset + page.length < matches.length ? offset + page.length : null };
}
export function read(path, start = 1, count = 60) {
  const doc = byPath.get(path);
  if (!doc) throw new Error('Unknown canonical document. Use list_knowledge.');
  const all = lines(doc);
  if (start > all.length) throw new Error('Start line exceeds document length.');
  const selected = all.slice(start - 1, start - 1 + count);
  // Bound output by bytes, but never silently truncate a source line.
  while (selected.length > 1 && Buffer.byteLength(selected.join('\n')) > 24 * 1024) selected.pop();
  const end = start + selected.length - 1;
  return { digest, ...metadata(doc), startLine: start, endLine: end,
    nextStartLine: end < all.length ? end + 1 : null, text: selected.join('\n') };
}
const tokenize = value => [...new Set(value.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [])].slice(0, 32);
const chunks = documents.flatMap(doc => {
  const all = lines(doc);
  const items = [];
  for (let start = 0; start < all.length; start += 20) {
    const excerpt = all.slice(start, start + 25);
    items.push({ doc, start: start + 1, end: start + excerpt.length,
      text: excerpt.join('\n'), terms: new Set(tokenizeAll(excerpt.join('\n'))),
      pathTerms: new Set(tokenizeAll(doc.path)) });
  }
  return items;
});
function tokenizeAll(value) { return value.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []; }
export function search(query, group = 'all', limit = 8) {
  const terms = tokenize(query);
  if (!terms.length) return { digest, query, results: [] };
  const phrase = query.trim().toLowerCase();
  const ranked = chunks.filter(chunk => group === 'all' || category(chunk.doc.path) === group)
    .map(chunk => {
      const matched = terms.filter(term => chunk.terms.has(term) || chunk.pathTerms.has(term));
      const score = matched.reduce((n, term) => n + (chunk.terms.has(term) ? 3 : 0) +
        (chunk.pathTerms.has(term) ? 2 : 0), 0) + (chunk.text.toLowerCase().includes(phrase) ? 5 : 0);
      return { chunk, score, matched };
    }).filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score || a.chunk.doc.path.localeCompare(b.chunk.doc.path) || a.chunk.start - b.chunk.start);
  return { digest, query, results: ranked.slice(0, limit).map(({ chunk, score, matched }) => ({
    path: chunk.doc.path, uri: uri(chunk.doc.path), sha256: chunk.doc.sha256,
    startLine: chunk.start, endLine: chunk.end, score, matchedTerms: matched,
    excerpt: chunk.text.slice(0, 3500), excerptTruncated: chunk.text.length > 3500
  })) };
}
export const bundles = Object.freeze({
  'build': ['SKILL.md', 'templates/WORKFLOW-COVERAGE-MATRIX.md', 'templates/PRE-PRODUCTION-GATES.md', 'workflows/mandatory-phases-user-full-test.md', 'workflows/continuous-phase-execution.md', 'templates/CONTINUOUS-EXECUTION-STATE.md', 'workflows/build-quality-gates.md', 'examples/phase-report.md', 'workflows/blueprint-branding-zip-handoff.md', 'README.md'],
  'security': ['SKILL.md', 'workflows/security.md', 'workflows/anti-clone-account-lockout.md', 'workflows/post-build-security-compliance-regression.md', 'workflows/video-20-point-predeploy-security.md', 'templates/SECURITY_CONTROL_MATRIX.md', 'workflows/secure-email-verification-cross-device.md', 'workflows/abuse-cost-controls.md'],
  'testing': ['SKILL.md', 'workflows/testing.md', 'workflows/device-interactive-qa.md', 'workflows/expo-eas-simulator-testing.md', 'workflows/mandatory-phases-user-full-test.md', 'workflows/debugging-methodology.md', 'templates/DEVICE_INTERACTIVE_QA.md'],
  'branding': ['SKILL.md', 'workflows/brand-identity-design.md', 'workflows/blueprint-branding-zip-handoff.md', 'workflows/ui-quality-accessibility.md'],
  'documentation': ['SKILL.md', 'README.md', 'templates/PRE-PRODUCTION-GATES.md', 'templates/PROJECT-STATE.md', 'templates/AGENT-HANDOFF.md', 'workflows/blueprint-branding-zip-handoff.md'],
  'release': ['SKILL.md', 'workflows/deployment.md', 'workflows/build-quality-gates.md', 'workflows/supply-chain.md', 'workflows/reliability.md', 'workflows/app-store-release.md', 'workflows/regulatory-compliance.md', 'templates/APP_STORE_RELEASE_CHECKLIST.md']
});
export function bundle(name) {
  if (!Object.hasOwn(bundles, name)) throw new Error('Unknown bundle');
  return { digest, bundle: name, note: 'Read the full canonical SKILL.md and every applicable workflow. These starting points are not an exhaustive applicability matrix or proof of implementation.',
    documents: bundles[name].map(path => metadata(byPath.get(path))) };
}
