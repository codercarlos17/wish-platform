/*
  SEASONS: the holiday look of the home page, switched on by the calendar.

  Each season has a date window. While today is inside the window, the home
  page shows a festive banner and puts that season's occasions first. When the
  window ends, the page goes back to normal by itself. No redeploy needed.

  Dates:
    'MM-DD'       repeats every year (Christmas is always Dec 25)
    'YYYY-MM-DD'  one specific date. Eid moves about 11 days earlier every year
                  (and depends on the moon being sighted), so its dates are
                  written out and you update them yearly. The ones below are
                  APPROXIMATE: check the announced date and adjust the window.
  A window can cross New Year (from '12-27' to '01-05').

  Preview any season, any time, by opening the home page with ?season=<id>,
  for example  /?season=christmas
  The first season whose window contains today is used.
*/

module.exports = [
  {
    id: 'christmas',
    from: '12-01', to: '12-26',
    headline: 'Merry Christmas!',
    sub: 'Send a surprise that feels like the season. Photos, music and your own words.',
    cta: 'Create a Christmas wish',
    create: 'christmas',
    door: 'holidays',
    effect: 'snow',
    theme: { from: '#0f5132', to: '#7a1d24', text: '#ffffff' },
  },
  {
    id: 'newyear',
    from: '12-27', to: '01-05',
    headline: 'Happy New Year!',
    sub: 'Start the year by making someone smile. Share your wish on WhatsApp.',
    cta: 'Create a New Year wish',
    create: 'newyear',
    door: 'holidays',
    effect: 'sparkle',
    theme: { from: '#26295a', to: '#7b4b94', text: '#ffffff' },
  },
  {
    id: 'eid-fitr',
    from: '2027-03-05', to: '2027-03-14', // approximate: set when the date is announced
    headline: 'Eid Mubarak!',
    sub: 'Share the blessings of Eid with the people you love.',
    cta: 'Create an Eid wish',
    create: 'eid',
    door: 'holidays',
    effect: 'sparkle',
    theme: { from: '#134d3d', to: '#2f7d6b', text: '#ffffff' },
  },
  {
    id: 'eid-adha',
    from: '2027-05-13', to: '2027-05-21', // approximate: set when the date is announced
    headline: 'Eid Mubarak!',
    sub: 'Share the blessings of Eid with the people you love.',
    cta: 'Create an Eid wish',
    create: 'eid',
    door: 'holidays',
    effect: 'sparkle',
    theme: { from: '#134d3d', to: '#2f7d6b', text: '#ffffff' },
  },
];
