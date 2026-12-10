# Money Folders

A home-screen web app for tracking money in and out, one folder per month. No build step: edit the files and deploy the folder as it is.

| File | What it holds |
| --- | --- |
| `index.html` | Page shell, fonts, iPhone home-screen tags |
| `style.css` | All colours, spacing and components (colours are at the top in `:root`) |
| `app.js` | Screens, database (IndexedDB on the phone), import/export |
| `sw.js` | Offline support. Bump `CACHE` (e.g. `money-folders-v3`) after each change so phones pick up the update |
| `manifest.webmanifest`, `icons/` | App name and home-screen icon |

## Run it locally
Open a terminal in this folder and run `python3 -m http.server 8000`, then visit http://localhost:8000.
(Or use the VS Code "Live Server" extension.)

## Deploy
Netlify: `npx netlify-cli deploy --prod --dir .`
Or connect this folder's GitHub repo to Netlify so every push deploys automatically.

Data stays on each phone. Never commit bank CSV files to this repo.
