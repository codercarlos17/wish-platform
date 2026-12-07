/*
  TEMPLATES: the list of occasions people can create a wish for.

  This is only data. Nothing here runs. Other files read it with
  require('./templates'), and each key (birthday, christmas, ...) is the
  template's id, which appears in web addresses like /create/birthday.

  What each field does:
    group                 which "door" on the home page it belongs to (see groups.js)
    mood                  'party'  = confetti burst, lively
                          'soft'   = no burst, slow falling petals (for apologies and
                                     other gentle messages, where confetti would feel wrong)
    name, emoji, tagline  shown on the occasion cards
    colors                the starting background + text colors (the sender can change them)
    sampleMessage         the message the builder starts with
    suggestions           extra message ideas the sender can click (EN = English, SW = Swahili)
    coverLine             the small line above the name on the wish cover
    signOff               the line before the sender's name ("With love,")
    icon                  the picture on the cover:
                          'gift' | 'heart' | 'cap' | 'flower' | 'tree' | 'burst' | 'crescent' | 'rings' | 'envelope'
    decoration            the garland + confetti style:
                          'bunting' | 'hearts' | 'stars' | 'flowers' | 'snow' | 'crescents' | 'rings'
    music                 the id of the default track (see tracks.js)

  To add an occasion later, add another entry below. The home page, the
  builder and the wish page all read this list, so nothing else needs to change.
  (A NEW icon or decoration also needs a few lines in wish.ejs / wish.css / wish.js.)
*/

module.exports = {
  // ===== Celebrations =====
  birthday: {
    group: 'celebrations',
    mood: 'party',
    name: 'Birthday',
    emoji: '🎂',
    tagline: 'Make their day unforgettable',
    colors: { bg: '#ffe4e1', text: '#4a2c3d' },
    sampleMessage: 'Happy Birthday! Wishing you a year full of joy.',
    suggestions: [
      { lang: 'EN', text: 'Happy Birthday! Wishing you a year full of joy, laughter and everything you wish for.' },
      { lang: 'EN', text: 'Another year older, another year better. Enjoy every moment of your special day!' },
      { lang: 'SW', text: 'Heri ya siku ya kuzaliwa! Mungu akupe afya njema, furaha na mafanikio mwaka mzima.' },
      { lang: 'SW', text: 'Hongera kwa siku yako maalum! Nakutakia maisha marefu yenye baraka na upendo.' },
    ],
    coverLine: 'A birthday surprise for',
    signOff: 'With love,',
    icon: 'gift',
    decoration: 'bunting',
    music: 'birthday',
  },

  wedding: {
    group: 'celebrations',
    mood: 'party',
    name: 'Wedding',
    emoji: '💍',
    tagline: 'Celebrate two hearts becoming one',
    colors: { bg: '#fff3e8', text: '#5a3d2b' },
    sampleMessage: 'Congratulations on your wedding! Wishing you a lifetime of love and happiness together.',
    suggestions: [
      { lang: 'EN', text: 'Congratulations on your wedding day! May your love grow stronger with every year.' },
      { lang: 'EN', text: 'Wishing you a lifetime of love, laughter and happiness together.' },
      { lang: 'SW', text: 'Hongera kwa ndoa yenu! Mungu awajalie upendo, amani na furaha maisha yote.' },
      { lang: 'SW', text: 'Mungu aibariki ndoa yenu na awape mafanikio tele. Hongereni sana!' },
    ],
    coverLine: 'A wedding wish for',
    signOff: 'With love,',
    icon: 'rings',
    decoration: 'rings',
    music: 'love',
  },

  graduation: {
    group: 'celebrations',
    mood: 'party',
    name: 'Graduation',
    emoji: '🎓',
    tagline: 'Celebrate a big achievement',
    colors: { bg: '#e8f0ff', text: '#1d2b4f' },
    sampleMessage: 'Congratulations, graduate! You earned every bit of this.',
    suggestions: [
      { lang: 'EN', text: 'Congratulations, graduate! All your hard work has paid off, and we are so proud of you.' },
      { lang: 'EN', text: 'You did it! The best chapter is just beginning. Congratulations!' },
      { lang: 'SW', text: 'Hongera kwa kuhitimu! Juhudi zako zimezaa matunda, na tunajivunia sana.' },
      { lang: 'SW', text: 'Hongera sana! Safari mpya ya mafanikio inaanza leo. Mungu akuongoze.' },
    ],
    coverLine: 'Congratulations to',
    signOff: 'Proudly yours,',
    icon: 'cap',
    decoration: 'stars',
    music: 'celebrate',
  },

  // ===== Holidays =====
  christmas: {
    group: 'holidays',
    mood: 'party',
    name: 'Christmas',
    emoji: '🎄',
    tagline: 'Share the joy of the season',
    colors: { bg: '#e9f6ee', text: '#7a1d24' },
    sampleMessage: 'Merry Christmas! Wishing you a season full of love, peace and joy.',
    suggestions: [
      { lang: 'EN', text: 'Merry Christmas! May your home be filled with love, laughter and peace this season.' },
      { lang: 'EN', text: 'Wishing you and your family a blessed Christmas and a bright new year.' },
      { lang: 'SW', text: 'Krismasi njema! Mungu akujalie amani, upendo na furaha pamoja na familia yako.' },
      { lang: 'SW', text: 'Nakutakia Krismasi yenye baraka tele na mwaka mpya wenye mafanikio.' },
    ],
    coverLine: 'A Christmas surprise for',
    signOff: 'With love,',
    icon: 'tree',
    decoration: 'snow',
    music: 'jinglebells',
  },

  newyear: {
    group: 'holidays',
    mood: 'party',
    name: 'New Year',
    emoji: '🎆',
    tagline: 'Welcome the new year together',
    colors: { bg: '#fff1cf', text: '#26295a' },
    sampleMessage: 'Happy New Year! May this year bring you health, happiness and success.',
    suggestions: [
      { lang: 'EN', text: 'Happy New Year! Thank you for being part of my year. Here is to new beginnings.' },
      { lang: 'EN', text: 'May every day of the new year give you a reason to smile. Happy New Year!' },
      { lang: 'SW', text: 'Heri ya Mwaka Mpya! Mwaka huu ukuletee afya, furaha na mafanikio.' },
      { lang: 'SW', text: 'Nakutakia kheri na baraka tele katika mwaka mpya. Mungu atupe uzima.' },
    ],
    coverLine: 'A new year surprise for',
    signOff: 'Warm wishes,',
    icon: 'burst',
    decoration: 'stars',
    music: 'auldlangsyne',
  },

  eid: {
    group: 'holidays',
    mood: 'party',
    name: 'Eid Mubarak',
    emoji: '🌙',
    tagline: 'Share the blessings of Eid',
    colors: { bg: '#e4f4ee', text: '#134d3d' },
    sampleMessage: 'Eid Mubarak! May Allah accept your prayers and fill your life with peace and happiness.',
    suggestions: [
      { lang: 'EN', text: 'Eid Mubarak! May this blessed day bring you and your family joy, peace and good health.' },
      { lang: 'EN', text: 'Wishing you a joyful Eid filled with love, laughter and good food. Eid Mubarak!' },
      { lang: 'SW', text: 'Eid Mubarak! Mwenyezi Mungu akubariki wewe na familia yako, akujalie afya na amani.' },
      { lang: 'SW', text: 'Sikukuu njema ya Eid! Mwenyezi Mungu atukubalie ibada zetu na atujalie baraka tele.' },
    ],
    coverLine: 'An Eid greeting for',
    signOff: 'With blessings,',
    icon: 'crescent',
    decoration: 'crescents',
    music: 'calm',
  },

  // ===== From the heart =====
  anniversary: {
    group: 'heartfelt',
    mood: 'party',
    name: 'Anniversary',
    emoji: '💕',
    tagline: 'Celebrate your love story',
    colors: { bg: '#ffd9e4', text: '#5a1f3a' },
    sampleMessage: 'Happy anniversary, my love. Every day with you is my favorite day.',
    suggestions: [
      { lang: 'EN', text: 'Happy anniversary, my love. Every day with you is my favorite day.' },
      { lang: 'EN', text: 'Thank you for loving me, for every laugh and every memory. Here is to many more years together.' },
      { lang: 'SW', text: 'Heri ya maadhimisho yetu, mpenzi wangu. Kila siku nikiwa nawe ni siku bora kwangu.' },
      { lang: 'SW', text: 'Nakupenda leo kuliko jana, na kesho kuliko leo. Heri ya maadhimisho!' },
    ],
    coverLine: 'A love note for',
    signOff: 'Forever yours,',
    icon: 'heart',
    decoration: 'hearts',
    music: 'love',
  },

  thankyou: {
    group: 'heartfelt',
    mood: 'party',
    name: 'Thank You',
    emoji: '🌸',
    tagline: 'Say thanks in a way they will keep',
    colors: { bg: '#e6f6ea', text: '#23422f' },
    sampleMessage: 'Thank you for everything you do. It means more than words can say.',
    suggestions: [
      { lang: 'EN', text: 'Thank you for everything you do. It means more than words can say.' },
      { lang: 'EN', text: 'Your kindness has not gone unnoticed. Thank you from the bottom of my heart.' },
      { lang: 'SW', text: 'Asante sana kwa kila ulichonifanyia. Shukrani zangu hazina kikomo.' },
      { lang: 'SW', text: 'Asante kwa wema wako. Mungu akubariki sana.' },
    ],
    coverLine: 'A thank you for',
    signOff: 'With gratitude,',
    icon: 'flower',
    decoration: 'flowers',
    music: 'grateful',
  },

  sorry: {
    group: 'heartfelt',
    mood: 'soft', // gentle: no confetti burst
    name: 'Forgive Me',
    emoji: '💌',
    tagline: 'Say sorry in your own gentle words',
    colors: { bg: '#eceff7', text: '#2f3550' },
    sampleMessage: 'I am sorry. I was wrong, and I hope you can forgive me. You mean a lot to me.',
    suggestions: [
      { lang: 'EN', text: 'I am sorry for hurting you. I value you, and I want to make things right.' },
      { lang: 'EN', text: 'I know words are not enough, but I truly am sorry. Please forgive me.' },
      { lang: 'SW', text: 'Samahani kwa nilichokufanyia. Nakuthamini sana na ningependa tusameheane.' },
      { lang: 'SW', text: 'Nisamehe tafadhali. Najua nilikosea, na nakuahidi kujirekebisha.' },
    ],
    coverLine: 'A message for',
    signOff: 'Sincerely,',
    icon: 'envelope',
    decoration: 'flowers',
    music: 'calm',
  },
};
