import http from 'node:http';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { createHttpHandler } from './http.mjs';

const port = Number(process.env.PORT || 3000);
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error('Invalid local port');
const host = '127.0.0.1:' + port;
const handle = createHttpHandler({ allowedHost: host });
const local = http.createServer({ requestTimeout: 15_000, headersTimeout: 10_000, maxHeaderSize: 8192 }, async (req, res) => {
  if (req.url !== '/api/mcp') { res.writeHead(404, { 'cache-control': 'no-store' }).end(); return; }
  try {
    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      for (const item of Array.isArray(value) ? value : [value]) if (item !== undefined) headers.append(key, item);
    }
    const request = new Request('http://' + host + '/api/mcp', {
      method: req.method, headers, ...(!['GET', 'HEAD'].includes(req.method) ? { body: Readable.toWeb(req), duplex: 'half' } : {})
    });
    const response = await handle(request);
    res.writeHead(response.status, Object.fromEntries(response.headers));
    if (response.body) await pipeline(Readable.fromWeb(response.body), res);
    else res.end();
  } catch {
    if (!res.headersSent) res.writeHead(500, { 'cache-control': 'no-store' });
    res.end();
  }
});
local.maxHeadersCount = 50;
local.listen(port, '127.0.0.1', () => console.error('MCP listening at http://' + host + '/api/mcp'));
