# Deploying the frontend (Contabo VPS)

Push to `main` -> `Frontend deploy` runs the checks (lint, tests, build, `npm audit`, admin-bundle leak check),
rebuilds with the production variables, uploads a new release, flips a symlink, checks the site answers 200,
and puts the previous release back if it does not. Only the last 5 releases are kept.

**Nothing deploys automatically until the repository variable `AUTO_DEPLOY` is `true`.** Manual runs always work.

The one-time VPS setup (deploy user and key, GitHub secrets, both cutovers, the first manual run) is written once, for both repos,
in the backend repo: `limo_backend/deploy/CONTABO.md`. Frontend-specific parts:

- Variables (environment `production`): `FRONTEND_WEB_ROOT=/var/www/rideeverest/site`,
  `FRONTEND_LIVE_LINK=/var/www/rideeverest/frontend/frontend/dist`, `SITE_URL=https://rideeverest.com`,
  `VITE_GOOGLE_MAPS_API_KEY=<browser key>`.
- The live path must be a symlink before the first deploy (CONTABO.md step 5). The workflow stops with a clear error if it is still a folder.
- Rollback by hand: on the VPS, `ln -sfn <older release in releases/> <live link>.tmp && mv -T <live link>.tmp <live link>`.
