# server.js: 3 small additions

Do NOT replace your whole server.js (you may have added the email code). Paste these 3 blocks instead.
(If you have not changed server.js since the security fixes, you can simply replace it with
`server.NEW.js` from this zip: rename it to `server.js`.)

## 1. Near the top, right after `const tracks = require('./tracks');`

```js
const groups = require('./groups');
const { findSeason } = require('./currentSeason');
```

## 2. Just ABOVE the line `// The builder for one occasion.`

```js
// The "doors" on the home page (celebrations, holidays, heartfelt).
app.get('/api/groups', (req, res) => {
  const list = Object.keys(groups).map((id) => ({ id, ...groups[id] }));
  res.json(list);
});

// Today's holiday look for the home page (or null). ?season=christmas previews one.
app.get('/api/season', (req, res) => {
  const preview = typeof req.query.season === 'string' ? req.query.season : '';
  res.json(findSeason(new Date(), preview));
});
```

## 3. Just ABOVE the line `// The page the recipient opens.`

```js
// A door page, e.g. /holidays. It is the same home page file; chooser.js reads the
// address and shows only that door's occasions. We swap the title and description
// here (on the server) so Google and WhatsApp see the right text for each door.
const SITE = 'https://wish-platform.onrender.com';
const INDEX_HTML = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
app.get('/:group', (req, res, next) => {
  const id = req.params.group;
  if (!inList(groups, id)) return next(); // not a door: carry on (ends as a 404)
  const g = groups[id];
  const title = g.title + ' | Wish Platform';
  const html = INDEX_HTML
    .replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
    .replace(/(<meta name="description" content=")[^"]*(")/, '$1' + g.description + '$2')
    .replace(/(<link rel="canonical" href=")[^"]*(")/, '$1' + SITE + '/' + id + '$2')
    .replace(/(<meta property="og:url" content=")[^"]*(")/, '$1' + SITE + '/' + id + '$2')
    .replace(/(<meta property="og:title" content=")[^"]*(")/, '$1' + title + '$2')
    .replace(/(<meta property="og:description" content=")[^"]*(")/, '$1' + g.description + '$2');
  res.type('html').send(html);
});
```

Then check: `node --check server.js`, restart, open http://localhost:3000/holidays
