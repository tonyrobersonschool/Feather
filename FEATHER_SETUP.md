# Feather OS

Feather is a responsive HTML desktop with draggable app windows, halves and quarter tiling, username/password accounts, a limited local guest session, and a multi-tab browser shell.

## First owner setup

Before opening public sign-up, create the Firebase Authentication user with this internal alias:

- Username: Feather
- Firebase auth alias: feather@accounts.feather.local
- Password: use the owner password supplied in the project request

The auth alias is only Firebase's internal identifier; users never enter an email address in Feather. The password is not stored in this repository. Then publish database.rules.json in the Feather Realtime Database console and add your GitHub Pages domain to Firebase Auth's authorized domains. The username Feather is reserved in public signup.

## Accounts and guest mode

Regular accounts are created with a username and password, with no email field. Owner checks use the reserved Firebase auth alias, and Realtime Database rules enforce the same owner identity. Guest mode is local to the browser and exposes Browser, Notes, and Calculator; guest notes stay on that device.

## GitHub Pages

The Pages workflow publishes only index.html and setup guides; it intentionally leaves browser-static/ off the Feather origin. In GitHub repository Settings → Pages, select GitHub Actions as the publishing source. The local checkout must be connected to the intended GitHub Feather repository before a push can publish it.

## Browser engines

The browser defaults to the tabbed Ultraviolet shell served from Firebase Hosting at `featherproxy.web.app`; settings can switch to the Scramjet demo. The included shell uses the public Anura WISP relay by default. Firebase Hosting keeps the browser origin separate from the GitHub Pages desktop. After Firebase Hosting is enabled, run `firebase deploy --only hosting`. See BROWSER_SETUP.md for relay details and privacy limits.
