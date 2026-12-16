// Everything the app can do to the data, in one place.
// With the back end running, the server calls these (project/backend/server.js).
// Without it (for example on GitHub Pages), the browser calls them itself (api.js).
// Either way the rules themselves are in model.js.

export function operations(model, initialClock) {
  return {
    join: id => model.join(id),
    leave: id => model.leave(id),
    update: (id, changes) => model.update(id, changes),
    cancel: id => model.cancel(id),
    create: data => model.create(data),
    saveProfile: ({experience = {}, equipment = {}}) => { model.profile = {experience, equipment}; model.log('update-profile'); },
    markRead: () => { model.notifications.forEach(n => { n.read = true; }); },
    // Researcher tools: things that other people, or time, would do in a real service.
    simulateLeave: (id, personId) => model.leave(id, personId),
    simulateUpdate: (id, changes) => model.update(id, changes, true),
    closeRegistration: () => { model.clock = model.events.map(e => e.deadline).sort().at(-1); model.log('clock-after-deadlines'); },
    restoreClock: () => { model.clock = initialClock; model.log('restore-clock'); },
    failNextJoin: () => { model.failNext = true; model.log('arm-failure'); },
  };
}

// The data the server sends to the browser after every request.
// The session log stays where it was recorded and is not part of it.
export function snapshot(model) {
  const {events, profile, clock, notifications, failNext, sequence} = model;
  return structuredClone({events, profile, clock, notifications, failNext, sequence});
}

export function load(model, state) {
  Object.assign(model, structuredClone(state));
}
