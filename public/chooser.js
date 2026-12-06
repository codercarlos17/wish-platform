/*
  HOME PAGE LOGIC

  The same page (public/index.html) is used for three views, chosen by the address:
    /            the home page: a holiday banner (in season) + the "doors"
    /holidays    a door page: only the occasions of that group (same for /celebrations, /heartfelt)

  1. Ask the server for the data: occasions (/api/templates), doors (/api/groups)
     and today's holiday look (/api/season).
  2. Draw the cards. Add an occasion in templates.js and its card appears by itself.
  3. The "request an occasion" box sends a short note to POST /api/requests.
*/

const grid = document.getElementById('grid');

// Small helper: make an element with some text (textContent never runs HTML).
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// A card wears its own colors through two CSS variables.
function paint(card, colors) {
  card.style.setProperty('--bg', colors.bg);
  card.style.setProperty('--text', colors.text);
}

// ----- An occasion card (Birthday, Christmas, ...) -----
function drawOccasion(template) {
  const card = el('article', 'card');
  paint(card, template.colors);

  const main = el('a', 'card-main');
  main.href = '/create/' + encodeURIComponent(template.id);
  main.append(
    el('span', 'emoji', template.emoji),
    el('h2', '', template.name),
    el('p', '', template.tagline),
    el('span', 'go', 'Create this wish')
  );

  const example = el('a', 'card-example', 'See an example');
  example.href = '/example/' + encodeURIComponent(template.id);

  card.append(main, example);
  return card;
}

// ----- A door card (Celebrations, Holidays, From the heart) -----
function drawDoor(group, templates) {
  const card = el('article', 'card door');
  paint(card, group.colors);

  const names = templates.filter((t) => t.group === group.id).map((t) => t.name).join(' · ');
  const main = el('a', 'card-main');
  main.href = '/' + encodeURIComponent(group.id);
  main.append(
    el('span', 'emoji', group.emoji),
    el('h2', '', group.name),
    el('p', '', group.tagline),
    el('p', 'door-list', names),
    el('span', 'go', 'See occasions')
  );
  card.append(main);
  return card;
}

// ----- The holiday banner -----
function drawSeason(season) {
  const box = document.getElementById('season');
  box.style.setProperty('--from', season.theme.from);
  box.style.setProperty('--to', season.theme.to);
  box.style.setProperty('--on', season.theme.text);

  // Falling snow or twinkling sparkles, drawn inside the banner only.
  const fx = el('div', 'season-fx ' + season.effect);
  fx.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 26; i++) {
    const piece = el('span', 'piece');
    piece.style.setProperty('--x', Math.round(Math.random() * 100) + '%');
    piece.style.setProperty('--s', (4 + Math.random() * 7).toFixed(1) + 'px');
    piece.style.setProperty('--dur', (6 + Math.random() * 8).toFixed(1) + 's');
    piece.style.setProperty('--delay', '-' + (Math.random() * 12).toFixed(1) + 's');
    piece.style.setProperty('--sway', Math.round(Math.random() * 60 - 30) + 'px');
    fx.appendChild(piece);
  }

  const body = el('div', 'season-body');
  const cta = el('a', 'season-cta', season.cta);
  cta.href = '/create/' + encodeURIComponent(season.create);
  const more = el('a', 'season-more', 'See all holiday wishes');
  more.href = '/' + encodeURIComponent(season.door);
  body.append(el('h2', '', season.headline), el('p', '', season.sub), el('div', 'season-actions', ''));
  body.lastChild.append(cta, more);

  box.replaceChildren(fx, body);
  box.hidden = false;
}

async function load() {
  // The address decides the view: "/holidays" -> ["holidays"]
  const first = decodeURIComponent(location.pathname.split('/').filter(Boolean)[0] || '');
  try {
    // location.search passes ?season=christmas along, so you can preview a season.
    const [t, g, s] = await Promise.all([
      fetch('/api/templates'),
      fetch('/api/groups'),
      fetch('/api/season' + location.search),
    ]);
    if (!t.ok || !g.ok) throw new Error('bad response');
    const templates = await t.json();
    const groups = await g.json();
    const season = s.ok ? await s.json() : null;

    const group = groups.find((x) => x.id === first);
    if (group) {
      // A door page: only this group's occasions.
      document.body.classList.add('is-group');
      document.title = group.title + ' | Wish Platform';
      document.getElementById('pageTitle').textContent = group.name;
      document.getElementById('pageLead').textContent = group.tagline + '. Pick one to start.';
      document.getElementById('backLink').hidden = false;
      grid.replaceChildren(...templates.filter((x) => x.group === group.id).map(drawOccasion));
    } else {
      // The home page: the banner (if it is a holiday season) and the doors.
      if (season) drawSeason(season);
      grid.replaceChildren(...groups.map((x) => drawDoor(x, templates)));
    }
  } catch (err) {
    grid.replaceChildren(el('p', 'loading', 'Could not load the occasions. Please refresh the page.'));
  }
}

// ----- Request an occasion -----
const requestForm = document.getElementById('requestForm');
const requestText = document.getElementById('requestText');
const requestMsg = document.getElementById('requestMsg');

function say(text, ok) {
  requestMsg.textContent = text;
  requestMsg.className = 'request-msg ' + (ok ? 'ok' : 'bad');
  requestMsg.hidden = false;
}

requestForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const text = requestText.value.trim();
  if (text.length < 3) return say('Please write at least a few letters.', false);

  const button = requestForm.querySelector('button');
  button.disabled = true;
  try {
    const response = await fetch('/api/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Could not send that.');
    requestText.value = '';
    say('Thank you! We have noted it.', true);
  } catch (err) {
    say(err.message, false);
  } finally {
    button.disabled = false;
  }
});

load();
