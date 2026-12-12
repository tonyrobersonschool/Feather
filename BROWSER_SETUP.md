# Feather Browser setup

Feather's UV Static v2 browser is published at `https://tonyrobersonschool.github.io/Feather/browser/`. The browser is served by GitHub Pages from the same origin as the Feather desktop. Browser settings can still select Scramjet or another hosted browser and can change the WISP address.

## Same-origin notice

Pages opened through UV run under the same origin as Feather. A proxied page can access Feather browser storage and the parent page, which can expose account/session data. Use guest mode for proxy browsing, and do not store private notes, credentials, or other sensitive information in that session.

## Host and WISP details

The GitHub Pages workflow copies `browser-static/` to `/Feather/browser/`. The UV configuration derives its worker and asset paths from this subpath. The service worker is scoped to `/Feather/browser/service/`.

UV uses `wss://anura.pro/` by default. This public third-party relay is not operated by Feather; it may be slow or unavailable and can see destination metadata. Browser settings let you change the relay. The Scramjet demo still uses its public host unless you enter a different Scramjet browser host.

- [UV Static v2 source](https://github.com/rhenryw/UV-Static-2.0).
- [Scramjet source](https://github.com/MercuryWorkshop/scramjet) and [Scramjet-App](https://github.com/MercuryWorkshop/Scramjet-App).

## Firebase setup

Firebase remains in use for Feather Authentication and Realtime Database. In Firebase Console:

1. Enable Authentication → Sign-in method → Email/Password. Users still type only a username in Feather; it maps internally to a Firebase auth alias.
2. Create the owner in Authentication → Users before opening public signup: email alias feather@accounts.feather.local. The alias is not a mailbox. The public signup form reserves the Feather username.
3. Add `tonyrobersonschool.github.io` under Authentication → Settings → Authorized domains.
4. Open Realtime Database → Rules, paste the full contents of `database.rules.json`, and publish. Owner access is checked against the reserved Firebase auth alias; the rules do not trust a client-side admin flag or a password embedded in HTML.

The rules are deny-by-default outside the paths used by Feather. They use authenticated Firebase accounts for user data and reserve moderation/admin writes for the owner alias. They are checked into this repository so they can be reviewed before publishing.

To deploy database rules with Firebase CLI, run `firebase deploy --only database` from the repository root. Hosting the browser on GitHub Pages does not require a Firebase Hosting deploy.
