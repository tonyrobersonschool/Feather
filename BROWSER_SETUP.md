# Feather browser setup

Feather's Browser app defaults to its tabbed Ultraviolet shell, hosted at `https://featherproxy.web.app/`, and lets users switch to the Scramjet demo at `https://scramjet.mercurywork.shop/`. Both run on an origin separate from the GitHub Pages desktop. Browser settings let users change the host and shared WISP address.

## Host a browser engine

The included Ultraviolet shell uses `wss://anura.pro/` by default. This is a public third-party relay, not operated by Feather; it may be slow or unavailable and can see destination metadata. The Scramjet demo also uses Anura. Feather passes the WISP address to compatible hosts; a self-hosted Scramjet app must be configured with the same address in its transport settings.

- [UV Static v2 source and deployment notes](https://github.com/rhenryw/UV-Static-2.0).
- [Scramjet source](https://github.com/MercuryWorkshop/scramjet) and [Scramjet-App](https://github.com/MercuryWorkshop/Scramjet-App). Scramjet also requires a separately hosted browser interface and transport.

Firebase Hosting serves `browser-static/` from the separate `featherproxy.web.app` origin. Deploy it with `firebase deploy --only hosting`. The Pages workflow does not publish these proxy files on the account site origin. Use HTTPS (or localhost on a different port during local development); Feather rejects a browser URL on the same origin as the desktop.

Mercury's public WISP demo endpoint `wss://wisp.mercurywork.shop/` accepted a WebSocket connection during checks, but its operator says it is for demos/testing and asks sites not to use it publicly. Feather does not select it. The Anura relay is the shared default; you can replace it with a WISP server you trust. Avoid entering passwords or payment details into pages reached through a third-party relay.

## Firebase setup

The client config points at the Firebase project featherproxy. In Firebase Console:

1. Enable Authentication → Sign-in method → Email/Password. Users still type only a username in Feather; it maps internally to a Firebase auth alias.
2. Create the owner in Authentication → Users before opening public signup: email alias feather@accounts.feather.local, with the owner password you supplied. The alias is not a mailbox. The public signup form reserves the Feather username.
3. Add the deployed site domain under Authentication → Settings → Authorized domains.
4. Open Realtime Database → Rules, paste the full contents of database.rules.json, and publish. Owner access is checked against the reserved Firebase auth alias; the rules do not trust a client-side admin flag or a password embedded in HTML.

The rules are deny-by-default outside the paths used by Feather. They use authenticated Firebase accounts for user data and reserve moderation/admin writes for the owner alias. They are also checked into this repository so they can be reviewed before publishing.

To deploy rules with Firebase CLI, select the featherproxy project and run firebase deploy --only database. This action was not run from this workspace.
