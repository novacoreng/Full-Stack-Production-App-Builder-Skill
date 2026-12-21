import { createHttpHandler } from '../mcp/src/http.mjs';

// Node.js Web Standard handler, compatible with Vercel Functions.
const handle = createHttpHandler();
export default { fetch: handle };
