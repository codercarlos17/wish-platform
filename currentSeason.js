/*
  CURRENT SEASON: decides which holiday look (if any) the home page wears today.
  The seasons themselves are data in seasons.js; this file only compares dates.
*/

const seasons = require('./seasons');

const pad = (n) => String(n).padStart(2, '0');

// Today's date in Tanzania (UTC+3), so the banner changes at local midnight,
// whatever time zone the server runs in.
function tanzaniaDate(now) {
  const t = new Date(now.getTime() + 3 * 60 * 60 * 1000);
  return { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate() };
}

function inWindow(season, now) {
  const { year, month, day } = tanzaniaDate(now);
  if (season.from.length === 10) {
    // 'YYYY-MM-DD': ISO dates compare correctly as plain text.
    const today = `${year}-${pad(month)}-${pad(day)}`;
    return today >= season.from && today <= season.to;
  }
  // 'MM-DD': repeats every year.
  const today = `${pad(month)}-${pad(day)}`;
  if (season.from <= season.to) return today >= season.from && today <= season.to;
  return today >= season.from || today <= season.to; // the window crosses New Year
}

// previewId (from ?season=...) lets you look at any season at any time.
// Only the fields the home page needs are returned (no dates).
function findSeason(now = new Date(), previewId = '') {
  let season = null;
  if (typeof previewId === 'string' && previewId) season = seasons.find((s) => s.id === previewId) || null;
  if (!season) season = seasons.find((s) => inWindow(s, now)) || null;
  if (!season) return null;
  const { id, headline, sub, cta, create, door, effect, theme } = season;
  return { id, headline, sub, cta, create, door, effect, theme };
}

module.exports = { findSeason, inWindow };
