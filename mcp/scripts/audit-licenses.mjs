import { readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const allow = new Set(['MIT', 'ISC', 'BSD-2-Clause', 'BSD-3-Clause']);
const lock = JSON.parse(await readFile(join(root, 'package-lock.json'), 'utf8'));
const counts = {};
const inventory = [];
for (const [path, info] of Object.entries(lock.packages)) {
  if (!path) continue;
  const dir = join(root, path);
  const installed = JSON.parse(await readFile(join(dir, 'package.json'), 'utf8'));
  if (installed.version !== info.version || installed.license !== info.license || !allow.has(info.license)) {
    throw new Error('License/version review required for ' + path);
  }
  const names = (await readdir(dir)).filter(name => /^(licen[sc]e|copying|notice)/i.test(name)).sort();
  if (!names.length) throw new Error('Missing license notice: ' + path);
  const notices = [];
  for (const name of names) {
    const bytes = await readFile(join(dir, name));
    notices.push({ name, sha256: createHash('sha256').update(bytes).digest('hex') });
  }
  counts[info.license] = (counts[info.license] || 0) + 1;
  inventory.push({ package: installed.name, version: info.version, path, license: info.license, notices });
}
console.log(JSON.stringify({ count: inventory.length, licenses: counts, inventory }, null, 2));
