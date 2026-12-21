import { createHash, timingSafeEqual } from 'node:crypto';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { createServer } from './server.mjs';

const BODY_LIMIT = 65_536;
const tokenPattern = /^[a-f0-9]{64}$/;
const hash = value => createHash('sha256').update(value).digest();
const secureHeaders = { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' };
function error(status, message, headers = {}) {
  return new Response(JSON.stringify({ error: message }), {
    status, headers: { ...secureHeaders, 'content-type': 'application/json', ...headers }
  });
}
export function createHttpHandler({
  token = process.env.MCP_ACCESS_TOKEN,
  origins = process.env.MCP_ALLOWED_ORIGINS || '',
  allowedHost,
  maxRequests = 120,
  windowMs = 60_000,
  maxConcurrent = 16,
  now = Date.now,
} = {}) {
  const expected = typeof token === 'string' && tokenPattern.test(token) ? hash(token) : null;
  const allowedOrigins = new Set(origins.split(',').map(s => s.trim()).filter(Boolean));
  for (const origin of allowedOrigins) {
    const url = new URL(origin);
    if (url.origin !== origin || !(url.protocol === 'https:' || (url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname)))) {
      throw new Error('MCP_ALLOWED_ORIGINS must contain exact HTTPS origins or local development origins.');
    }
  }
  let timestamps = [];
  let concurrent = 0;
  return async request => {
    if (allowedHost && request.headers.get('host') !== allowedHost) return error(403, 'Forbidden host');
    const origin = request.headers.get('origin');
    if (origin !== null && !allowedOrigins.has(origin)) return error(403, 'Forbidden origin');
    if (!expected) return error(503, 'Remote MCP disabled: configure a valid access token.');
    const header = request.headers.get('authorization') || '';
    const match = /^Bearer ([a-f0-9]{64})$/i.exec(header);
    if (!match || !timingSafeEqual(hash(match[1]), expected)) {
      return error(401, 'Unauthorized', { 'www-authenticate': 'Bearer realm="skill-mcp"' });
    }
    // This fixed-size rolling budget is per warm process, not a distributed firewall.
    const time = now();
    timestamps = timestamps.filter(t => t > time - windowMs);
    if (timestamps.length >= maxRequests || concurrent >= maxConcurrent) {
      return error(429, 'Request budget exceeded', { 'retry-after': String(Math.ceil(windowMs / 1000)) });
    }
    timestamps.push(time);
    if (request.method !== 'POST') return error(405, 'Only POST supported (stateless Streamable HTTP)', { allow: 'POST' });
    const length = request.headers.get('content-length');
    if (length !== null && (!/^\d+$/.test(length) || Number(length) > BODY_LIMIT)) {
      return error(413, 'Request body too large');
    }
    const encoding = request.headers.get('content-encoding');
    if (encoding && encoding.toLowerCase() !== 'identity') return error(415, 'Compressed requests not supported');
    concurrent++;
    const server = createServer();
    const transport = new WebStandardStreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
      enableJsonResponse: true,
      maxRequestBodySize: BODY_LIMIT
    });
    try {
      // Measure actual bytes, including chunked input, before parsing. A single
      // RPC message per request prevents amplification through JSON-RPC batches.
      const reader = request.body?.getReader();
      const chunks = [];
      let size = 0;
      if (reader) {
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            size += value.byteLength;
            if (size > BODY_LIMIT) {
              await reader.cancel();
              return error(413, 'Request body too large');
            }
            chunks.push(Buffer.from(value));
          }
        } finally { reader.releaseLock(); }
      }
      let parsed;
      try { parsed = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks))); }
      catch { return new Response(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Invalid JSON' } }), { status: 400, headers: { ...secureHeaders, 'content-type': 'application/json' } }); }
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return new Response(
        JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Expected one JSON-RPC object' } }),
        { status: 400, headers: { ...secureHeaders, 'content-type': 'application/json' } });
      await server.connect(transport);
      const response = await transport.handleRequest(request, { parsedBody: parsed });
      // JSON mode is non-streaming; buffer the bounded result before closing the per-request server.
      const bytes = response.body ? await response.arrayBuffer() : null;
      const headers = new Headers(response.headers);
      for (const [key, value] of Object.entries(secureHeaders)) headers.set(key, value);
      return new Response(bytes, { status: response.status, headers });
    } catch {
      return error(500, 'MCP request failed');
    } finally {
      try { await server.close(); } catch { /* No sensitive error logging. */ } finally { concurrent--; }
    }
  };
}
