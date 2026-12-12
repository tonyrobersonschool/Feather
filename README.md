# Feather OS

A responsive HTML desktop with username/password sign-in, limited local guest access, draggable app windows, split-screen tiling, and a multi-tab browser shell.

## Deploy

The GitHub Actions workflow at .github/workflows/pages.yml publishes the Feather interface when changes reach main. In the repository's Settings → Pages, select GitHub Actions as the publishing source.

The workflow publishes the desktop and setup guides only. Browser proxy pages and WISP transports must be hosted separately on a different HTTPS origin so proxied pages cannot access Feather's Firebase storage. See BROWSER_SETUP.md.

## Firebase

Enable Email/Password in Firebase Authentication; Feather accepts usernames only and maps them internally to Firebase auth aliases. Before public signup, create the reserved owner account and publish database.rules.json. Follow FEATHER_SETUP.md.
