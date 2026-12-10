# Buyora legal pages

Static Privacy Policy, Terms of Service and account-deletion pages for the Buyora apps.
Plain HTML + one CSS file in `public/`; no trackers or cookies. The only script is `download.js`, which puts the iPhone or Android steps first on the download page (the page works without it).

Live: https://buyora-legal.web.app

Deploy (Firebase Hosting site `buyora-legal`, project `buyora-b8586`):

```
npx.cmd firebase-tools deploy --only hosting:legal --project buyora-b8586
```
