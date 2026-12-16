// The front end's link to the data.
//
// connect(model) asks the back end for a session. If a back end answers, every action
// below is sent to it: the server applies the rules and sends back the new data, which
// is copied into `model` so the screens can be drawn from it as before.
// If no back end answers (GitHub Pages, or a plain static file server), the same
// operations run in this browser instead, exactly as the prototype did before.
import {INITIAL_CLOCK} from './model.js?v=usability-20261208';
import {operations, load} from './operations.js?v=backend-20261215';

const SERVER_DOWN = 'The server did not answer. Nothing changed. Check that it is still running, then try again.';

export async function connect(model) {
  const local = operations(model, INITIAL_CLOCK);
  let base = '';
  try {
    const response = await fetch('api/sessions', {method: 'POST', signal: AbortSignal.timeout(1500)});
    const data = response.ok ? await response.json() : null;
    if (data?.session && data.state) { base = 'api/sessions/' + data.session; load(model, data.state); }
  } catch { /* no back end here */ }

  if (!base) {
    console.info('HobbyLink: no back end found, so the data is kept in this browser.');
    const store = {mode: 'browser', reset: async () => model.reset()};
    for (const [name, run] of Object.entries(local)) store[name] = async (...args) => run(...args);
    return store;
  }
  console.info('HobbyLink: connected to the back end. Data and rules are on the server.');

  // Requests go one at a time, in order, so answers cannot overtake each other.
  let queue = Promise.resolve();
  function send(method, address, body) {
    const run = async () => {
      let response, data;
      try {
        response = await fetch(base + address, {method, headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body ?? {})});
        data = await response.json();
      } catch { throw new Error(SERVER_DOWN); }
      if (data.state) load(model, data.state);
      if (data.logs) model.logs.push(...data.logs);
      if (data.error) throw new Error(data.error);
      return data.result;
    };
    const answer = queue.then(run);
    queue = answer.catch(() => {});
    return answer;
  }
  const activity = id => '/activities/' + encodeURIComponent(id);

  return {
    mode: 'server',
    join: id => send('POST', activity(id) + '/join'),
    leave: id => send('POST', activity(id) + '/leave'),
    update: (id, changes) => send('PATCH', activity(id), changes),
    cancel: id => send('POST', activity(id) + '/cancel'),
    create: data => send('POST', '/activities', data),
    saveProfile: profile => send('PUT', '/profile', profile),
    // Marked in the browser first so the bell clears at once; the server is told as well.
    markRead: () => { local.markRead(); return send('POST', '/notifications/read').catch(() => {}); },
    simulateLeave: (id, personId) => send('POST', '/demo' + activity(id) + '/leave', {personId}),
    simulateUpdate: (id, changes) => send('PATCH', '/demo' + activity(id), changes),
    closeRegistration: () => send('POST', '/demo/clock/after-deadlines'),
    restoreClock: () => send('POST', '/demo/clock/initial'),
    failNextJoin: () => send('POST', '/demo/fail-next-join'),
    reset: async () => { await send('POST', '/reset'); model.logs = []; model.started = Date.now(); },
  };
}
