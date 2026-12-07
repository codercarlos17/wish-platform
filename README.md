# Wish Platform

Create a personal, decorated greeting page, then share its private link on WhatsApp.

## Flow
1. Home page (`/`): three "doors" (Celebrations, Holidays, From the heart), each with its own address (`/celebrations`, `/holidays`, `/heartfelt`). A door lists its occasions (Birthday, Wedding, Graduation / Christmas, New Year, Eid / Anniversary, Thank You, Forgive Me). Each card has "See an example".
   During a holiday season (see `seasons.js`) the home page also shows a festive banner. Preview one with `/?season=christmas`.
2. Builder (`/create/<occasion>`): colors, a sample message, message ideas (English + Swahili) and music are pre-filled. Change anything, add photos/videos, press Create.
3. Share the link (`/wish/<id>`). The receiver taps "Open Surprise": music starts (with a mute button), confetti, card opens.
4. "Don't see your occasion?" box on the home page saves requests to `data/requests.json`.

## Run
    npm install
    npm start            # http://localhost:3000   (PORT=3001 npm start to change)

## Where things live
| File | Job |
|---|---|
| `server.js` | Routes, validation, uploads |
| `store.js` | Saves wishes/requests in JSON files (the only file to replace when moving to a database) |
| `templates.js` | The occasions: group, mood, colors, texts, ideas, icon, decoration, music |
| `groups.js` | The doors on the home page |
| `seasons.js` | Holiday banners and their date windows (update Eid dates yearly) |
| `currentSeason.js` | Picks today's season (Tanzania time) |
| `tracks.js` | The list of music files |
| `views/wish.ejs` | The wish page |
| `public/` | Pages, CSS, JS, fonts, `music/`, `examples/` |

Add an occasion: add an entry to `templates.js` (with a `group` and a `mood`); its card appears on its door by itself.
`mood: 'soft'` is for gentle wishes such as apologies: no confetti burst, slow petals.
A brand-new cover icon or decoration also needs a few lines in `views/wish.ejs`, `public/wish.css` and `public/wish.js`.
Add a song: put an mp3 in `public/music/` and add a line in `tracks.js`.

## Security notes
- Users never choose file paths: occasion and music are checked against the server's own lists.
- User text is always escaped (`<%= %>`, `textContent`). Uploads: image/video types only, 10 files, 50 MB each, random file names.
- Notes to the request box: 5 per hour per IP.

## Licensing
The nine music tracks were synthesized for this project (original recordings, no samples). "Happy Birthday", "Jingle Bells", "Silent Night" and "Auld Lang Syne" use very old traditional melodies (public domain); no lyrics are used. Fonts (Dancing Script, Caveat, Nunito) are SIL OFL.

## Known limits (V1)
- JSON-file storage and local `uploads/` folder: fine for testing, not for many users. Next: Postgres (Prisma) + cloud storage.
- Free hosts with temporary disks will lose uploads on restart.
- WhatsApp link preview (og:image) not added yet.
