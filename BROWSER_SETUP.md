# Feather browser setup

Feather's Browser app defaults to UV Static v2 and lets each account switch to Scramjet in Browser settings. The browser host must be a separate HTTPS site from Feather so visited pages cannot share the Feather Firebase origin. The app does not ship with a public proxy host preselected.

## Host a browser engine

GitHub Pages serves static files; it does not provide the WebSocket proxy transport. To browse, first deploy the selected engine's browser interface and its compatible WISP transport. Then open Browser → Browser settings, choose UV Static v2 or Scramjet, and enter that engine's HTTPS address. Feather stores a separate address for each engine on the current device/profile.

- [UV Static v2 source and deployment notes](https://github.com/rhenryw/UV-Static-2.0). Its UI needs a WISP transport that you operate or trust.
- [Scramjet source](https://github.com/MercuryWorkshop/scramjet) and [Scramjet-App](https://github.com/MercuryWorkshop/Scramjet-App). Scramjet also requires a separately hosted browser interface and transport.

This repository also contains a tabbed Ultraviolet browser shell in `browser-static/`. It is kept off the Feather Pages origin by the deployment workflow. You can host that folder on a separate HTTPS origin and enter its address in Browser settings; it still needs a compatible WISP transport. For the exact UV Static v2 project, use the upstream source above.
Use HTTPS (or localhost on a different port during local development). Feather rejects a browser URL on the same site origin. The selected browser host and WISP operator can handle your browsing traffic, so use hosts you trust.

## Firebase setup

The client config points at the Firebase project featherproxy. In Firebase Console:

1. Enable Authentication → Sign-in method → Email/Password. Users still type only a username in Feather; it maps internally to a Firebase auth alias.
2. Create the owner in Authentication → Users before opening public signup: email alias feather@accounts.feather.local, with the owner password you supplied. The alias is not a mailbox. The public signup form reserves the Feather username.
3. Add the deployed site domain under Authentication → Settings → Authorized domains.
4. Open Realtime Database → Rules, paste the full contents of database.rules.json, and publish. Owner access is checked against the reserved Firebase auth alias; the rules do not trust a client-side admin flag or a password embedded in HTML.

The rules are deny-by-default outside the paths used by Feather. They use authenticated Firebase accounts for user data and reserve moderation/admin writes for the owner alias. They are also checked into this repository so they can be reviewed before publishing.

To deploy rules with Firebase CLI, select the featherproxy project and run firebase deploy --only database. This action was not run from this workspace.
