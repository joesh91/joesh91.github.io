# Test Report

## Automated checks
Executed successfully:
- `node tests/check-project.js` — all required files and section references passed.
- `node --check assets/js/data.js` — passed.
- `node --check assets/js/main.js` — passed.
- Local HTTP checks — `/`, `/assets/js/main.js` and `/assets/css/style.css` returned `200 OK`.

Run:

```powershell
node tests/check-project.js
py -m http.server 8000
```

Use `http://localhost:8000` for browser verification.

## Manual verification required
- Visual appearance across desktop, tablet and mobile widths.
- Theme persistence across reloads.
- Active navigation and scroll behavior.
- Modal keyboard behavior and focus.
- Clipboard behavior in the selected browser.
- Email-draft behavior with a configured recipient.
- Browser console output.
