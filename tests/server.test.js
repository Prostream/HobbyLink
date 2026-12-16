// Tests for the back end API. Run with:  npm run test:api
// Each test starts from a new session, the same way a page load does.
import assert from 'node:assert/strict';
import {createApp} from '../project/backend/server.js';

const server = createApp({quiet: true});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

async function call(method, address, body) {
  const response = await fetch(origin + address, {method, headers: {'Content-Type': 'application/json'}, body: body === undefined ? undefined : JSON.stringify(body)});
  const type = response.headers.get('content-type') || '';
  return {status: response.status, type, data: type.includes('json') ? await response.json() : await response.text()};
}
async function session() {
  const {status, data} = await call('POST', '/api/sessions');
  assert.equal(status, 201);
  return {base: '/api/sessions/' + data.session, state: data.state};
}
const find = (state, id) => state.events.find(e => e.id === id);
async function test(name, fn) {
  try { await fn(); console.log('PASS ' + name); }
  catch (error) { console.error('FAIL ' + name, error); process.exitCode = 1; }
}

await test('a new session starts with the four sample activities', async () => {
  const {state} = await session();
  assert.deepEqual(state.events.map(e => e.id), ['board', 'volley', 'hike', 'sketch']);
  assert.equal(state.clock, '2026-11-26T12:00');
  assert.equal(state.notifications.length, 0);
});

await test('joining an activity with free places confirms the user on the server', async () => {
  const {base} = await session();
  const {status, data} = await call('POST', base + '/activities/board/join');
  assert.equal(status, 200);
  assert.equal(data.result, 'Confirmed');
  assert.equal(find(data.state, 'board').confirmed.length, 4);
  assert.equal(data.logs[0].action, 'join-confirmed');
  const again = await call('GET', base);
  assert.equal(find(again.data.state, 'board').confirmed.at(-1).name, 'Jamie Davis');
});

await test('a full activity waitlists the user; when an attendee leaves, the server promotes them and adds a notice', async () => {
  const {base} = await session();
  const joined = await call('POST', base + '/activities/volley/join');
  assert.equal(joined.data.result, 'Waitlisted');
  assert.equal(find(joined.data.state, 'volley').waitlist[0].id, 'me');
  const left = await call('POST', base + '/demo/activities/volley/leave', {personId: 'alex'});
  assert.equal(left.status, 200);
  assert.equal(left.data.result.name, 'Jamie Davis');
  const volley = find(left.data.state, 'volley');
  assert.equal(volley.waitlist.length, 0);
  assert.ok(volley.confirmed.some(p => p.id === 'me'));
  assert.equal(left.data.state.notifications[0].title, 'You have a place!');
});

await test('a rule that says no answers 409 with the same message the screen shows', async () => {
  const {base} = await session();
  await call('POST', base + '/activities/board/join');
  const twice = await call('POST', base + '/activities/board/join');
  assert.equal(twice.status, 409);
  assert.equal(twice.data.error, 'You already have a place or a waitlist entry.');
  assert.equal(find(twice.data.state, 'board').confirmed.length, 4);
  const notHost = await call('PATCH', base + '/activities/board', {place: 'Somewhere else'});
  assert.equal(notHost.status, 409);
  assert.equal(notHost.data.error, 'Only the host can update this activity.');
});

await test('a simulated failure refuses one join, changes nothing, and the retry works', async () => {
  const {base} = await session();
  await call('POST', base + '/demo/fail-next-join');
  const failed = await call('POST', base + '/activities/board/join');
  assert.equal(failed.status, 409);
  assert.equal(failed.data.error, 'We could not save your request. Nothing changed. Please try again.');
  assert.equal(find(failed.data.state, 'board').confirmed.length, 3);
  assert.equal(failed.data.state.failNext, false);
  const retry = await call('POST', base + '/activities/board/join');
  assert.equal(retry.data.result, 'Confirmed');
  assert.equal(find(retry.data.state, 'board').confirmed.length, 4);
});

await test('after the deadline the server refuses new sign-ups but still lets the user leave', async () => {
  const {base} = await session();
  await call('POST', base + '/activities/volley/join');
  const clock = await call('POST', base + '/demo/clock/after-deadlines');
  assert.equal(clock.data.state.clock, '2026-11-27T18:00');
  const late = await call('POST', base + '/activities/hike/join');
  assert.equal(late.status, 409);
  assert.equal(late.data.error, 'Registration is closed for this activity.');
  const leave = await call('POST', base + '/activities/volley/leave');
  assert.equal(leave.status, 200);
  assert.equal(find(leave.data.state, 'volley').waitlist.length, 0);
});

await test('creating an activity is validated on the server', async () => {
  const {base} = await session();
  const data = {title: 'Test', category: 'Creative', start: '2026-11-29T10:00', end: '2026-11-29T12:00', deadline: '2026-11-28T10:00', place: 'Place', meeting: 'Meet here', difficulty: 'Easy', capacity: '1'};
  const bad = await call('POST', base + '/activities', data);
  assert.equal(bad.status, 422);
  assert.equal(bad.data.result.errors.capacity, 'Choose a whole number of at least 2, including you.');
  assert.equal(bad.data.state.events.length, 4);
  const good = await call('POST', base + '/activities', {...data, capacity: '6'});
  assert.equal(good.status, 201);
  assert.equal(good.data.state.events.length, 5);
  assert.deepEqual(good.data.result.event.confirmed.map(p => p.name), ['Jamie Davis']);
});

await test('cancelling as host records who was notified; a location change is sent as old and new values', async () => {
  const {base} = await session();
  const cancelled = await call('POST', base + '/activities/sketch/cancel');
  assert.deepEqual(cancelled.data.result.recipients.map(p => p.name), ['Leah Wilson']);
  assert.equal(find(cancelled.data.state, 'sketch').cancelled, true);
  await call('POST', base + '/activities/volley/join');
  const volley = find(cancelled.data.state, 'volley');
  const moved = await call('PATCH', base + '/demo/activities/volley', {start: volley.start, end: volley.end, place: 'West entrance · demo meeting point', meeting: 'By the sign'});
  const notice = moved.data.state.notifications[0];
  assert.equal(notice.title, 'Meeting point changed');
  assert.equal(notice.kept, 'Not changed: the activity itself still takes place at Willow Park · Court 2.');
});

await test('profile answers and read notices are saved on the server; reset brings back the sample data', async () => {
  const {base} = await session();
  const profile = {experience: {Sports: 'basic'}, equipment: {water: 'yes'}};
  const saved = await call('PUT', base + '/profile', profile);
  assert.deepEqual(saved.data.state.profile, profile);
  await call('POST', base + '/activities/volley/join');
  await call('POST', base + '/demo/activities/volley/leave', {personId: 'alex'});
  const read = await call('POST', base + '/notifications/read');
  assert.ok(read.data.state.notifications.every(n => n.read));
  const reset = await call('POST', base + '/reset');
  assert.deepEqual(reset.data.state.profile, {experience: {}, equipment: {}});
  assert.equal(find(reset.data.state, 'volley').confirmed.length, 4);
});

await test('sessions do not share data, and an unknown session or address answers 404', async () => {
  const a = await session(), b = await session();
  await call('POST', a.base + '/activities/board/join');
  const other = await call('GET', b.base);
  assert.equal(find(other.data.state, 'board').confirmed.length, 3);
  assert.equal((await call('GET', '/api/sessions/not-a-session')).status, 404);
  assert.equal((await call('POST', a.base + '/activities/board/dance')).status, 404);
  assert.equal((await call('POST', a.base + '/profile', {})).status, 404);
});

await test('a request body that is not a JSON object is refused with 400', async () => {
  const {base} = await session();
  const response = await fetch(origin + base + '/profile', {method: 'PUT', headers: {'Content-Type': 'application/json'}, body: '{not json'});
  assert.equal(response.status, 400);
  assert.equal((await call('PUT', base + '/profile', [1, 2])).status, 400);
});

await test('the same server serves the front end, and nothing outside docs/', async () => {
  const page = await call('GET', '/');
  assert.equal(page.status, 200);
  assert.ok(page.type.startsWith('text/html'));
  assert.ok(page.data.includes('<title>HobbyLink'));
  const script = await call('GET', '/app.js?v=anything');
  assert.ok(script.type.startsWith('text/javascript'));
  assert.equal((await call('GET', '/nothing-here.js')).status, 404);
  assert.equal((await call('GET', '/..%2Fpackage.json')).status, 404);
  assert.equal((await call('GET', '/%2e%2e/%2e%2e/package.json')).status, 404);
  assert.equal((await call('GET', '/api/health')).data.ok, true);
});

server.close();
