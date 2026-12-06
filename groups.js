/*
  GROUPS: the "doors" on the home page.

  Instead of showing every occasion at once, the home page shows a few doors.
  Each door has its own address (/celebrations, /holidays, /heartfelt) that you
  can share, and shows only the occasions whose `group` (in templates.js) matches.

  The key (celebrations, holidays, ...) is the web address AND the value used in
  the `group` field of templates.js. To add a door, add an entry here and give
  some templates that group. Order here = order on the home page.
  colors = the door card's look (same idea as in templates.js).
*/

module.exports = {
  celebrations: {
    name: 'Celebrations',
    title: 'Birthday, wedding and graduation wishes',
    emoji: '🎉',
    colors: { bg: '#ffe4e1', text: '#4a2c3d' },
    tagline: 'Birthdays, weddings and big achievements',
    description: 'Create a birthday, wedding or graduation surprise with photos, music and your own message. Share the private link on WhatsApp.',
  },
  holidays: {
    name: 'Holidays',
    title: 'Christmas, New Year and Eid wishes',
    emoji: '🎄',
    colors: { bg: '#e9f6ee', text: '#7a1d24' },
    tagline: 'Christmas, New Year and Eid',
    description: 'Send a Christmas, New Year or Eid greeting with photos, music and your own message. Share the private link on WhatsApp.',
  },
  heartfelt: {
    name: 'From the heart',
    title: 'Thank you, love and sorry wishes',
    emoji: '💌',
    colors: { bg: '#ffd9e4', text: '#5a1f3a' },
    tagline: 'Thank you, love and saying sorry',
    description: 'Say thank you, celebrate your love or ask for forgiveness with a personal message, photos and music. Share the private link on WhatsApp.',
  },
};
