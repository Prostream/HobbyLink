// HobbyLink back end. Start it with:  npm start
//
// One small Node.js server, with no packages to install. It does two jobs:
//   1. serves the front end (the files in docs/), and
//   2. answers the API under /api/, where it keeps the data and applies the rules.
//
// The rules are the same code the front end used to run by itself: docs/model.js.
// Data is kept in memory. Every page load gets its own copy of the sample data
// (a "session"), so reloading the page starts again from a clean state.
import http from 'node:http';
import path from 'node:path';
import {readFile} from 'node:fs/promises';
import {realpathSync} from 'node:fs';
import {randomUUID} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {HobbyModel, INITIAL_CLOCK} from '../../docs/model.js';
import {operations, snapshot} from '../../docs/operations.js';

const DOCS = fileURLToPath(new URL('../../docs/', import.meta.url));
const TYPES = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.md': 'text/markdown; charset=utf-8'};
const MAX_SESSIONS = 200;
const MAX_BODY = 100_000; // bytes

// What each API route does. `ops` are the operations for one session's data.
// A route answers with [HTTP status, result].
const ROUTES = [
  ['POST',  'activities',                 (ops, p, body) => { const result = ops.create(body); return [result.errors ? 422 : 201, result]; }],
  ['POST',  'activities/:id/join',        (ops, p) => [200, ops.join(p.id)]],
  ['POST',  'activities/:id/leave',       (ops, p) => [200, ops.leave(p.id)]],
  ['PATCH', 'activities/:id',             (ops, p, body) => [200, ops.update(p.id, body)]],
  ['POST',  'activities/:id/cancel',      (ops, p) => [200, ops.cancel(p.id)]],
  ['PUT',   'profile',                    (ops, p, body) => [200, ops.saveProfile(body)]],
  ['POST',  'notifications/read',         ops => [200, ops.markRead()]],
  // Researcher tools: simulate other people and the passing of time.
  ['POST',  'demo/activities/:id/leave',  (ops, p, body) => [200, ops.simulateLeave(p.id, String(body.personId || ''))]],
  ['PATCH', 'demo/activities/:id',        (ops, p, body) => [200, ops.simulateUpdate(p.id, body)]],
  ['POST',  'demo/clock/after-deadlines', ops => [200, ops.closeRegistration()]],
  ['POST',  'demo/clock/initial',         ops => [200, ops.restoreClock()]],
  ['POST',  'demo/fail-next-join',        ops => [200, ops.failNextJoin()]],
];

function match(pattern, parts) {
  const want = pattern.split('/');
  if (want.length !== parts.length) return null;
  const params = {};
  for (let i = 0; i < want.length; i++) {
    if (want[i].startsWith(':')) params[want[i].slice(1)] = parts[i];
    else if (want[i] !== parts[i]) return null;
  }
  return params;
}

async function readJson(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > MAX_BODY) throw Object.assign(new Error('The request is too large.'), {status: 413});
    chunks.push(chunk);
  }
  if (!size) return {};
  try {
    const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (body && typeof body === 'object' && !Array.isArray(body)) return body;
  } catch { /* fall through to the error below */ }
  throw Object.assign(new Error('The request body must be a JSON object.'), {status: 400});
}

export function createApp({quiet = false} = {}) {
  const sessions = new Map(); // session id -> HobbyModel

  function newSession() {
    if (sessions.size >= MAX_SESSIONS) sessions.delete(sessions.keys().next().value); // drop the oldest
    const id = randomUUID();
    sessions.set(id, new HobbyModel());
    return id;
  }

  async function api(request, parts) {
    const method = request.method;
    if (method === 'GET' && parts.join('/') === 'health') return [200, {ok: true, sessions: sessions.size}];
    if (parts[0] !== 'sessions') return [404, {error: 'Unknown API address.'}];
    if (parts.length === 1) {
      if (method !== 'POST') return [405, {error: 'Use POST to start a session.'}];
      const session = newSession();
      return [201, {session, state: snapshot(sessions.get(session))}];
    }
    const model = sessions.get(parts[1]);
    if (!model) return [404, {error: 'This session has ended because the server was restarted. Reload the page to start again.'}];
    const rest = parts.slice(2);
    if (!rest.length && method === 'GET') return [200, {state: snapshot(model)}];
    if (rest.join('/') === 'reset' && method === 'POST') { model.reset(); return [200, {state: snapshot(model), logs: []}]; }

    for (const [routeMethod, pattern, handler] of ROUTES) {
      const params = routeMethod === method && match(pattern, rest);
      if (!params) continue;
      const body = await readJson(request);
      const logged = model.logs.length;
      try {
        const [status, result] = handler(operations(model, INITIAL_CLOCK), params, body);
        return [status, {result: result ?? null, state: snapshot(model), logs: model.logs.slice(logged)}];
      } catch (error) {
        // A rule said no (activity full and closed, not the host, already joined, ...).
        // The state is still sent, because a refused request can change it (see failNext in model.js).
        return [409, {error: error.message, state: snapshot(model), logs: model.logs.slice(logged)}];
      }
    }
    return [404, {error: 'Unknown API address.'}];
  }

  async function file(pathname) {
    let relative;
    try { relative = decodeURIComponent(pathname); } catch { return null; }
    if (relative.endsWith('/')) relative += 'index.html';
    const full = path.join(DOCS, relative);
    if (!full.startsWith(DOCS)) return null; // never serve anything outside docs/
    try { return {body: await readFile(full), type: TYPES[path.extname(full).toLowerCase()] || 'application/octet-stream'}; }
    catch { return null; }
  }

  return http.createServer(async (request, response) => {
    const {pathname} = new URL(request.url, 'http://localhost');
    try {
      if (pathname === '/api' || pathname.startsWith('/api/')) {
        const parts = pathname.split('/').filter(Boolean).slice(1);
        const [status, payload] = await api(request, parts);
        if (!quiet) console.log(`${request.method.padEnd(5)} ${pathname.replace(/[0-9a-f]{8}-[0-9a-f-]{27}/, id => id.slice(0, 8))} -> ${status}${payload.error ? ' ' + payload.error : ''}`);
        response.writeHead(status, {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store'});
        response.end(JSON.stringify(payload));
        return;
      }
      const found = (request.method === 'GET' || request.method === 'HEAD') && await file(pathname);
      if (!found) { response.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'}); response.end('Not found'); return; }
      response.writeHead(200, {'Content-Type': found.type, 'Cache-Control': 'no-store'});
      response.end(request.method === 'HEAD' ? undefined : found.body);
    } catch (error) {
      const status = error.status || 500;
      if (status === 500) console.error(error);
      response.writeHead(status, {'Content-Type': 'application/json; charset=utf-8'});
      response.end(JSON.stringify({error: status === 500 ? 'The server had a problem. Nothing changed.' : error.message}));
    }
  });
}

// Run only when started directly (npm start), not when the tests import this file.
// (Compared without regard to letter case, because Windows may write the drive letter either way.)
if (process.argv[1] && realpathSync(process.argv[1]).toLowerCase() === realpathSync(fileURLToPath(import.meta.url)).toLowerCase()) {
  const port = Number(process.env.PORT) || 8767;
  const server = createApp();
  server.on('error', error => {
    console.error(error.code === 'EADDRINUSE' ? `Port ${port} is already in use. Stop the other program, or start with another port:  PORT=8768 npm start` : error);
    process.exit(1);
  });
  server.listen(port, '127.0.0.1', () => {
    console.log(`HobbyLink is running at http://127.0.0.1:${port}/  (front end and back end)`);
    console.log('Each API request is listed below. Press Ctrl+C to stop.');
  });
}
