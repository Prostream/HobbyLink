# HobbyLink interactive prototype

Published from `main/docs` at https://prostream.github.io/HobbyLink/.

See the [root README](../README.md) for setup, scope and the evaluation document.
From the repository root: `npm start` runs the back end, which also serves this folder (Node.js 22 or later; nothing to install). Front end only: `python3 -m http.server 8767 --bind 127.0.0.1 --directory docs` (on Windows, use `py -3` in place of `python3`).
Open http://127.0.0.1:8767/. No dependencies, accounts or API keys. Refresh resets the demo.

Source: `index.html`, `styles.css`, `model.js`, `app.js`, `api.js`, `operations.js`. Back end: `../project/backend/server.js`. Tests: `../tests/model.test.js`, `../tests/server.test.js`.
Before/after evidence: `../evidence/README.md`.
