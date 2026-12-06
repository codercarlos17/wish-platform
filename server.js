const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { createWish, getWishBySlug, addRequest } = require('./store');
const templates = require('./templates');
const tracks = require('./tracks');
const groups = require('./groups');
const { findSeason } = require('./currentSeason');

const app = express();
const PORT = process.env.PORT || 3000;

// ---------- Settings ----------
const UPLOAD_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const MAX_FILES = 10;
const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB per file

// Only these file types are accepted. The key is the MIME type the browser
// reports, the value is the file extension we save the file with.
const ALLOWED_TYPES = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/gif': '.gif',
  'image/webp': '.webp',
  'video/mp4': '.mp4',
  'video/webm': '.webm',
  'video/quicktime': '.mov',
};

// ---------- multer: handles file uploads ----------
const upload = multer({
  storage: multer.diskStorage({
    destination: UPLOAD_DIR,
    // We NEVER use the original file name from the user (it could contain
    // "../" tricks or clash with another file). We make our own random name.
    filename: (req, file, cb) => {
      cb(null, crypto.randomBytes(12).toString('hex') + ALLOWED_TYPES[file.mimetype]);
    },
  }),
  limits: { fileSize: MAX_FILE_SIZE, files: MAX_FILES },
  fileFilter: (req, file, cb) => {
    if (ALLOWED_TYPES[file.mimetype]) return cb(null, true);
    cb(new Error('Only photos (JPG, PNG, GIF, WEBP) and videos (MP4, WEBM, MOV) are allowed.'));
  },
});

// ---------- Helpers ----------
const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

// Keep only a clean string, trimmed and cut to a max length.
function cleanText(value, maxLength) {
  return String(value || '').trim().slice(0, maxLength);
}

// Object.hasOwn: only keys that are really in OUR list count. Plain
// list[id] would wrongly accept words like "constructor", because every
// JavaScript object has built-in properties with those names.
function inList(list, id) {
  return typeof id === 'string' && Object.hasOwn(list, id);
}

// Look at the first bytes of a saved file and check they match what the
// browser claimed. Every real JPEG starts FF D8 FF, every PNG starts 89 'PNG', etc.
function looksLikeRealMedia(filePath, mimetype) {
  const head = Buffer.alloc(12);
  const fd = fs.openSync(filePath, 'r');
  try { fs.readSync(fd, head, 0, 12, 0); } finally { fs.closeSync(fd); }
  const text = (from, to) => head.toString('latin1', from, to); // bytes as letters

  switch (mimetype) {
    case 'image/jpeg': return head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
    case 'image/png':  return head.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    case 'image/gif':  return text(0, 4) === 'GIF8';
    case 'image/webp': return text(0, 4) === 'RIFF' && text(8, 12) === 'WEBP';
    case 'video/webm': return head[0] === 0x1a && head[1] === 0x45 && head[2] === 0xdf && head[3] === 0xa3;
    case 'video/mp4':
    case 'video/quicktime': return ['ftyp', 'moov', 'mdat', 'wide'].includes(text(4, 8));
    default: return false;
  }
}

// A tiny "slow down" guard for the request box: at most 5 notes per hour
// per visitor. (Kept in memory, so it resets when the server restarts.)
const requestLog = new Map();
function allowRequest(ip) {
  const now = Date.now();
  const recent = (requestLog.get(ip) || []).filter((t) => now - t < 60 * 60 * 1000);
  if (recent.length >= 5) return false;
  recent.push(now);
  requestLog.set(ip, recent);
  return true;
}

// ---------- App setup ----------
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Files in /public (the home page, builder page, CSS, JS, fonts, music) are served as they are.
app.use(express.static(path.join(__dirname, 'public')));
// Uploaded photos and videos are served from /uploads/<file>.
// This middleware must come BEFORE express.static: it adds a header telling search
// engines "don't list this", then next() passes the request on to express.static.
app.use('/uploads', (req, res, next) => { res.set('X-Robots-Tag', 'noindex'); next(); });
app.use('/uploads', express.static(UPLOAD_DIR));

// ---------- Routes ----------

// Create a wish.  upload.array('media') means: "accept up to MAX_FILES files"
// in a form field called 'media'".
app.post('/api/wishes', upload.array('media', MAX_FILES), (req, res) => {
  const recipientName = cleanText(req.body.recipientName, 80);
  const senderName = cleanText(req.body.senderName, 80);
  const message = cleanText(req.body.message, 2000);
  const bgColor = req.body.bgColor;
  const textColor = req.body.textColor;
  const templateId = req.body.templateId;
  const track = req.body.track || ''; // '' means "no music"
  const badFile = (req.files || []).some((f) => !looksLikeRealMedia(f.path, f.mimetype));

  // Validate. If something is wrong we delete the files multer already saved,
  // otherwise rejected requests would leave junk on disk.
  const problem =
    (!inList(templates, templateId) && 'Please choose an occasion.') ||
    (track !== '' && !inList(tracks, track) && 'Unknown music track.') ||
    (!recipientName && 'Please enter the recipient name.') ||
    (!message && 'Please write a message.') ||
    (!HEX_COLOR.test(bgColor) && 'Invalid background color.') ||
    (!HEX_COLOR.test(textColor) && 'Invalid text color.') ||
    (badFile && 'Some uploaded files are not valid media.');

  if (problem) {
    (req.files || []).forEach((f) => fs.unlink(f.path, () => {}));
    return res.status(400).json({ error: problem });
  }

  const media = (req.files || []).map((f) => ({
    url: '/uploads/' + f.filename,
    type: f.mimetype.startsWith('video/') ? 'video' : 'image',
  }));

  const wish = createWish({ recipientName, senderName, message, bgColor, textColor, templateId, track, media });
  res.status(201).json({ slug: wish.slug, url: '/wish/' + wish.slug });
});

// All templates, as a list.
app.get('/api/templates', (req, res) => {
  const list = Object.keys(templates).map((id) => ({ id, ...templates[id] }));
  res.json(list);
});

// One template by id, e.g. /api/templates/birthday
app.get('/api/templates/:id', (req, res) => {
  const id = req.params.id;
  if (!inList(templates, id)) {
    return res.status(404).json({ error: 'Unknown template.' });
  }
  res.json({ id, ...templates[id] });
});

// All music tracks, as a list the builder shows in its music picker.
app.get('/api/tracks', (req, res) => {
  const list = Object.keys(tracks).map((id) => ({ id, ...tracks[id] }));
  res.json(list);
});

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

// The builder for one occasion. The page itself is the same file for every
// occasion; builder.js reads the id from the address and loads that template.
app.get('/create/:id', (req, res) => {
  if (!inList(templates, req.params.id)) return res.status(404).render('not-found');
  res.sendFile(path.join(__dirname, 'public', 'create.html'));
});

// "Request an occasion": a short note saved so you can see what people want.
app.post('/api/requests', express.json({ limit: '2kb' }), (req, res) => {
  const text = cleanText(req.body && req.body.text, 100);
  if (text.length < 3) return res.status(400).json({ error: 'Please write at least a few letters.' });
  if (!allowRequest(req.ip)) return res.status(429).json({ error: 'Thanks! You have sent a few already. Try again later.' });
  if (!addRequest(text)) return res.status(503).json({ error: 'Not taking requests right now.' });
  res.status(201).json({ ok: true });
});

// An example wish for one occasion, built from the template's own sample data
// (nothing is saved). The home page links here so people can SEE what they will make.
const EXAMPLE_MEDIA = [
  { url: '/examples/ex1.svg', type: 'image' },
  { url: '/examples/ex2.svg', type: 'image' },
  { url: '/examples/ex3.svg', type: 'image' },
];
app.get('/example/:id', (req, res) => {
  const id = req.params.id;
  if (!inList(templates, id)) return res.status(404).render('not-found');
  const template = templates[id];
  const wish = {
    recipientName: 'Amina',
    senderName: 'Carlos',
    message: template.sampleMessage,
    bgColor: template.colors.bg,
    textColor: template.colors.text,
    media: EXAMPLE_MEDIA,
  };
  const trackFile = inList(tracks, template.music) ? tracks[template.music].file : null;
  res.render('wish', { wish, templateId: id, template, trackFile, isExample: true });
});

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

// The page the recipient opens.
app.get('/wish/:slug', (req, res) => {
  const wish = getWishBySlug(req.params.slug);
  if (!wish) return res.status(404).render('not-found');

  // Older wishes (made before templates existed) have no templateId: treat them as birthdays.
  const templateId = inList(templates, wish.templateId) ? wish.templateId : 'birthday';
  const template = templates[templateId];
  // The music file comes from OUR list, never straight from the saved data.
  const trackFile = inList(tracks, wish.track) ? tracks[wish.track].file : null;

  res.render('wish', { wish, templateId, template, trackFile, isExample: false });
});

// Practice route from Lesson 1.
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello, world!', time: new Date().toISOString() });
});

// ---------- Error handling ----------
// Express calls this when something above throws or calls next(error),
// including multer errors (file too large, too many files, wrong type).
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    const messages = {
      LIMIT_FILE_SIZE: `Each file must be smaller than ${MAX_FILE_SIZE / 1024 / 1024} MB.`,
      LIMIT_FILE_COUNT: `You can upload at most ${MAX_FILES} files.`,
      LIMIT_UNEXPECTED_FILE: `You can upload at most ${MAX_FILES} files.`,
    };
    return res.status(400).json({ error: messages[err.code] || err.message });
  }
  if (err.message && err.message.startsWith('Only photos')) {
    return res.status(400).json({ error: err.message });
  }
  if (err.type === 'entity.parse.failed' || err.type === 'entity.too.large') {
    return res.status(400).json({ error: 'That request could not be read.' });
  }
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server.' });
});

app.listen(PORT, () => {
  console.log(`Wish platform running at http://localhost:${PORT}`);
});
