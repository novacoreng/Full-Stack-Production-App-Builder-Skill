import { createHash } from 'node:crypto';
import { lstat, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const output = join(root, 'mcp/generated/knowledge.json');
const dirs = ['adapters', 'examples', 'references', 'templates', 'workflows'];
const sha = value => createHash('sha256').update(value).digest('hex');
const paths = ['README.md', 'SKILL.md'];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isSymbolicLink()) throw new Error('Symlink rejected: ' + relative(root, path));
    if (entry.isDirectory()) await walk(path);
    else if (entry.isFile() && entry.name.endsWith('.md')) paths.push(relative(root, path));
  }
}
for (const folder of dirs) {
  const path = join(root, folder);
  if (!(await lstat(path)).isDirectory()) throw new Error('Invalid knowledge folder: ' + folder);
  await walk(path);
}
const documents = [];
for (const path of paths.sort()) {
  const absolute = join(root, path);
  if (!(await lstat(absolute)).isFile()) throw new Error('Invalid knowledge file: ' + path);
  const bytes = await readFile(absolute);
  if (bytes.length > 128 * 1024) throw new Error('Document exceeds resource limit: ' + path);
  const content = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
  documents.push({ path, sha256: sha(bytes), content });
}
const digest = sha(JSON.stringify(documents));
await mkdir(dirname(output), { recursive: true });
await writeFile(output, JSON.stringify({ digest, documents }));
console.error('Indexed ' + documents.length + ' canonical Markdown files; SHA-256 ' + digest);
