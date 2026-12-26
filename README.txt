# VOLTEASE Official Website

A responsive, premium dark + green landing page starter for the VOLTEASE Android app.

## Files
- `index.html` — website structure
- `style.css` — responsive styling
- `config.js` — app version, APK link, release notes and support email
- `script.js` — fills the page from config

## Add your APK
1. Upload the signed release APK to a reliable HTTPS host (for example, a GitHub Release in your VOLTEASE repository).
2. Open `config.js`.
3. Set `version` to the release version, e.g. `1.0.0`.
4. Set `apkUrl` to the direct HTTPS download URL of the APK.
5. Update `releaseTitle`, `releaseNotes`, and `releaseDate`.
6. Publish the changed website files.

The download button stays disabled until `apkUrl` is filled in. Do not publish a debug APK or share signing keys/passwords. Test the APK on a separate Android phone before announcing it.

## Important
This is the website front end, not a secure upload/admin backend. The first version uses `config.js` for updates. A secure admin upload panel and automatic update notifications require hosting/backend setup. Never put private keys, passwords, or service-role API keys in these public files.

The default support email is a placeholder; replace it with an email address you control.
