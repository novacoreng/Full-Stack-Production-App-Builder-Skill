import test from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { spawn } from 'node:child_process';
import { createServer as tcpServer } from 'node:net';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { createHttpHandler } from '../src/http.mjs';
import { documents, uri } from '../src/knowledge.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const token = randomBytes(32).toString('hex');
const init = { jsonrpc: '2.0', id: 1, method: 'initialize', params: {
  protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'integration-test', version: '1.0.0' }
}};
const headers = { authorization: 'Bearer ' + token, accept: 'application/json, text/event-stream', 'content-type': 'application/json' };
const request = (body = init, overrides = {}) => new Request('https://example.invalid/api/mcp', {
  method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body), headers, ...overrides
});
async function exercise(client) {
  const tools = await client.listTools();
  assert.deepEqual(tools.tools.map(t => t.name).sort(), ['get_workflow_bundle', 'list_knowledge', 'read_knowledge', 'search_knowledge']);
  assert.ok(tools.tools.every(t => t.annotations.readOnlyHint));
  const resources = await client.listResources();
  assert.equal(resources.resources.length, documents.length);
  const resource = await client.readResource({ uri: uri('SKILL.md') });
  assert.equal(resource.contents[0].text, documents.find(d => d.path === 'SKILL.md').content);
  await assert.rejects(client.readResource({ uri: 'file:///etc/passwd' }));
  const prompts = await client.listPrompts();
  assert.equal(prompts.prompts.length, 6);
  for (const prompt of prompts.prompts) {
    const result = await client.getPrompt({ name: prompt.name, arguments: { project: 'Example project' } });
    assert.match(result.messages[0].content.text, /SKILL\.md/);
    assert.match(result.messages[0].content.text, /CONTINUOUS PHASE EXECUTION IS THE DEFAULT/);
    for (const command of ['STOP', 'PAUSE', 'CONTINUE', 'PROCEED', 'STATUS']) {
      assert.ok(result.messages[0].content.text.includes(command), 'prompt missing control command: ' + command);
    }
    assert.match(result.messages[0].content.text, /Questions and approvals remain normal/);
    assert.match(result.messages[0].content.text, /immediately begin the next eligible phase/i);
  }
  const read = await client.callTool({ name: 'read_knowledge', arguments: { path: 'SKILL.md', line_count: 3 } });
  assert.equal(JSON.parse(read.content[0].text).startLine, 1);
  const search = await client.callTool({ name: 'search_knowledge', arguments: { query: 'account lockout' } });
  assert.ok(JSON.parse(search.content[0].text).results.length > 0);
  const list = await client.callTool({ name: 'list_knowledge', arguments: { limit: 5 } });
  assert.equal(JSON.parse(list.content[0].text).documents.length, 5);
  const bundle = await client.callTool({ name: 'get_workflow_bundle', arguments: { topic: 'security' } });
  assert.ok(JSON.parse(bundle.content[0].text).documents.some(d => d.path.includes('anti-clone-account-lockout')));
  const buildBundle = await client.callTool({ name: 'get_workflow_bundle', arguments: { topic: 'build' } });
  const buildPaths = JSON.parse(buildBundle.content[0].text).documents.map(d => d.path);
  assert.ok(buildPaths.includes('workflows/continuous-phase-execution.md'));
  assert.ok(buildPaths.includes('templates/CONTINUOUS-EXECUTION-STATE.md'));
  const traversal = await client.callTool({ name: 'read_knowledge', arguments: { path: '../../.env' } });
  assert.equal(traversal.isError, true);
  const invalid = await client.callTool({ name: 'search_knowledge', arguments: { query: 'x'.repeat(501) } });
  assert.equal(invalid.isError, true);
}
test('real stdio subprocess: negotiate, enumerate, read, prompt and call', { timeout: 15_000 }, async () => {
  const transport = new StdioClientTransport({ command: process.execPath, args: ['mcp/src/stdio.mjs'], cwd: root, stderr: 'pipe' });
  const client = new Client({ name: 'test', version: '1.0.0' });
  try { await client.connect(transport); await exercise(client); }
  finally { await client.close(); }
});
test('remote HTTP fails closed and rejects invalid authorization, origin, host and method', async () => {
  assert.equal((await createHttpHandler({ token: '' })(request())).status, 503);
  const handler = createHttpHandler({ token });
  for (const authorization of ['', 'Bearer ' + 'a'.repeat(64), 'Basic ' + token]) {
    const response = await handler(request(init, { headers: { ...headers, authorization } }));
    assert.equal(response.status, 401);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    assert.equal((await response.text()).includes(token), false);
  }
  assert.equal((await handler(request(init, { headers: { ...headers, origin: 'https://evil.invalid' } }))).status, 403);
  const originAllowed = createHttpHandler({ token, origins: 'https://allowed.invalid' });
  assert.equal((await originAllowed(request(init, { headers: { ...headers, origin: 'https://allowed.invalid' } }))).status, 200);
  const hostHandler = createHttpHandler({ token, allowedHost: '127.0.0.1:3000' });
  assert.equal((await hostHandler(request(init, { headers: { ...headers, host: 'evil.invalid' } }))).status, 403);
  assert.equal((await handler(new Request('https://example.invalid/api/mcp', { headers }))).status, 405);
  assert.throws(() => createHttpHandler({ token, origins: '*' }));
});
test('HTTP validates body limits, media, JSON, protocol, and rejects batching', async () => {
  const handler = createHttpHandler({ token });
  assert.equal((await handler(request(init, { headers: { ...headers, 'content-length': '65537' } }))).status, 413);
  assert.equal((await handler(request('x'.repeat(65537)))).status, 413);
  assert.equal((await handler(request(init, { headers: { ...headers, 'content-encoding': 'gzip' } }))).status, 415);
  assert.equal((await handler(request('not JSON'))).status, 400);
  assert.equal((await handler(request([init, init]))).status, 400);
  assert.equal((await handler(request(init, { headers: { ...headers, accept: 'text/plain' } }))).status, 406);
  assert.equal((await handler(request(init, { headers: { ...headers, 'content-type': 'text/plain' } }))).status, 415);
  const result = await handler(request());
  assert.equal(result.status, 200);
  assert.equal(result.headers.get('mcp-session-id'), null);
  const body = await result.json();
  assert.equal(body.result.serverInfo.name, 'full-stack-production-app-builder');
  const ping = { jsonrpc: '2.0', id: 99, method: 'ping' };
  assert.equal((await handler(request(ping, { headers: { ...headers, 'mcp-protocol-version': 'invalid' } }))).status, 400);
});
test('per-instance rolling request budget expires without storing identities', async () => {
  let time = 0;
  const handler = createHttpHandler({ token, maxRequests: 2, windowMs: 1000, now: () => time });
  assert.equal((await handler(request())).status, 200);
  assert.equal((await handler(request())).status, 200);
  const blocked = await handler(request());
  assert.equal(blocked.status, 429);
  assert.equal(blocked.headers.get('retry-after'), '1');
  time = 1001;
  assert.equal((await handler(request())).status, 200);
});
test('actual HTTP loopback process: SDK client exercises complete MCP interface', { timeout: 20_000 }, async () => {
  const probe = tcpServer();
  probe.listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const port = probe.address().port;
  await new Promise(resolve => probe.close(resolve));
  const child = spawn(process.execPath, ['mcp/src/http-local.mjs'], {
    cwd: root, env: { ...process.env, PORT: String(port), MCP_ACCESS_TOKEN: token, MCP_ALLOWED_ORIGINS: '' }, stdio: ['ignore', 'ignore', 'pipe']
  });
  const exited = once(child, 'exit');
  const client = new Client({ name: 'http-test', version: '1.0.0' });
  try {
    await Promise.race([new Promise((resolve, reject) => {
      child.stderr.on('data', data => { if (data.toString().includes('MCP listening')) resolve(); });
      child.once('error', reject);
    }), exited.then(() => { throw new Error('HTTP server exited prematurely'); })]);
    const endpoint = new URL('http://127.0.0.1:' + port + '/api/mcp');
    await client.connect(new StreamableHTTPClientTransport(endpoint, { requestInit: { headers: { Authorization: 'Bearer ' + token } } }));
    await exercise(client);
  } finally {
    await client.close();
    child.kill();
    await exited;
  }
});

test('Vercel function entry point serves the same authenticated MCP implementation', async () => {
  process.env.MCP_ACCESS_TOKEN = token;
  process.env.MCP_ALLOWED_ORIGINS = '';
  const { default: api } = await import('../../api/mcp.js');
  const unauth = await api.fetch(request(init, { headers: { ...headers, authorization: '' } }));
  assert.equal(unauth.status, 401);
  const authorized = await api.fetch(request());
  assert.equal(authorized.status, 200);
  assert.equal((await authorized.json()).result.serverInfo.name, 'full-stack-production-app-builder');
});
