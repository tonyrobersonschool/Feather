# Feather OS

A responsive HTML desktop with username/password sign-in, limited local guest access, draggable app windows, split-screen tiling, and a multi-tab browser shell.

## Deploy

The GitHub Actions workflow at .github/workflows/static.yml publishes the Feather interface when changes reach main. In the repository's Settings → Pages, select GitHub Actions as the publishing source.

The workflow publishes the desktop and UV browser at `https://tonyrobersonschool.github.io/Feather/browser/`. The proxy shares Feather's origin; use guest mode and avoid private data while browsing. The shared default WISP relay is `wss://anura.pro/`. See BROWSER_SETUP.md for setup details.

## Firebase

Enable Email/Password in Firebase Authentication; Feather accepts usernames only and maps them internally to Firebase auth aliases. Before public signup, create the reserved owner account and publish database.rules.json. Follow FEATHER_SETUP.md.
