/**
 * Our Story Timeline Configuration
 *
 * How to add photos:
 * 1. Place your image file inside `/public/photos/` (e.g. `/public/photos/how-we-met.jpg`).
 * 2. Set `photo` below to the filename (e.g. `'how-we-met.jpg'`) or full path (`'/photos/how-we-met.jpg'`).
 * 3. Leave `photo: null` for text-only chapters.
 */

/**
 * @typedef {Object} StoryChapter
 * @property {string} id
 * @property {string} date
 * @property {string} title
 * @property {string} description
 * @property {string | null} [photo]
 * @property {string} [photoAlt]
 */

/** @type {StoryChapter[]} */
export const STORY_CHAPTERS = [
  {
    id: 'how-we-met',
    date: '[Date · Chapter 01]',
    title: 'How we met',
    description:
      'The ordinary day that quietly changed everything. One small moment, one first impression, and a thread that neither of us knew would stretch across miles.',
    photo: null,
    // photo: 'how-we-met.jpg',
    photoAlt: 'The day we met',
  },
  {
    id: 'first-talk',
    date: '[Date · Chapter 02]',
    title: 'First talk',
    description:
      'Hours disappeared before we even noticed the clock. What started as a simple conversation quickly turned into my favorite part of every single day.',
    photo: null,
    // photo: 'first-talk.jpg',
    photoAlt: 'Our first long conversation',
  },
  {
    id: 'first-i-love-you',
    date: '[Date · Chapter 03]',
    title: 'First "I love you"',
    description:
      'Three quiet words, a heartbeat that felt twice as loud, and the warmest relief knowing we both felt the exact same way.',
    photo: null,
    // photo: 'first-i-love-you.jpg',
    photoAlt: 'The moment we said I love you',
  },
  {
    id: 'first-video-call',
    date: '[Date · Chapter 04]',
    title: 'First video call',
    description:
      'Seeing your smile light up a tiny screen made 1,618 km feel like nothing at all. Nervous laughs, sleepy eyes, and never wanting to hang up first.',
    photo: null,
    // photo: 'first-video-call.jpg',
    photoAlt: 'Our first video call',
  },
  {
    id: 'hard-day-we-survived',
    date: '[Date · Chapter 05]',
    title: 'A hard day we survived',
    description:
      'Distance can be heavy on the difficult days, yet we held onto patience, honesty, and each other. Coming out stronger proved what we are made of.',
    photo: null,
    // photo: 'hard-day.jpg',
    photoAlt: 'Holding on through a tough day',
  },
  {
    id: 'today',
    date: 'Today · Chapter 06',
    title: 'Today',
    description:
      'Still choosing each other across cities, time zones of busy schedules, and quiet late nights — grateful for every memory behind us and excited for everything ahead.',
    photo: null,
    // photo: 'today.jpg',
    photoAlt: 'Us today',
  },
];

export const STORY_ENDING_LINE = 'And this story is still being written…';

/**
 * Playlist Configuration
 *
 * Paste either a standard Spotify playlist URL
 * (e.g. 'https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M')
 * or a Spotify embed URL ('https://open.spotify.com/embed/playlist/...')
 * into `spotifyUrl` below.
 */

/**
 * @typedef {Object} SongReminder
 * @property {string} id
 * @property {string} title
 * @property {string} artist
 * @property {string} note
 */

/**
 * @typedef {Object} PlaylistTabConfig
 * @property {'english' | 'hindi'} id
 * @property {string} label
 * @property {string} spotifyUrl
 * @property {SongReminder[]} songs
 */

/**
 * @typedef {Object} SongOfTheWeek
 * @property {string} title
 * @property {string} artist
 * @property {string} note
 * @property {string} language
 */

/** @type {SongOfTheWeek} */
export const SONG_OF_THE_WEEK = {
  title: 'Golden Hour',
  artist: 'JVKE',
  note: 'The song that feels like late-night calls when everything slows down and it is just your voice on the line.',
  language: 'English · Pick of the week',
};

/** @type {Record<'english' | 'hindi', PlaylistTabConfig>} */
export const PLAYLIST_TABS = {
  english: {
    id: 'english',
    label: 'English 🎧',
    spotifyUrl: '[SPOTIFY ENGLISH PLAYLIST LINK]',
    songs: [
      {
        id: 'en-1',
        title: 'Until I Found You',
        artist: 'Stephen Sanchez',
        note: 'Because every lyric sounds like how quietly everything changed once you arrived.',
      },
      {
        id: 'en-2',
        title: 'Glue Song',
        artist: 'beabadoobee',
        note: 'For the soft, effortless comfort of knowing we always stick together.',
      },
      {
        id: 'en-3',
        title: 'Yellow',
        artist: 'Coldplay',
        note: 'Our late-night window-seat song when Mumbai and Bhubaneswar share the same stars.',
      },
      {
        id: 'en-4',
        title: 'Perfect',
        artist: 'Ed Sheeran',
        note: 'A promise for the quiet kitchen dance waiting for us after the miles are gone.',
      },
    ],
  },
  hindi: {
    id: 'hindi',
    label: 'Hindi 🎶',
    spotifyUrl: '[SPOTIFY HINDI PLAYLIST LINK]',
    songs: [
      {
        id: 'hi-1',
        title: 'Tum Se Hi',
        artist: 'Mohit Chauhan',
        note: 'Every morning feels a little softer and brighter just knowing you are in my day.',
      },
      {
        id: 'hi-2',
        title: 'Raataan Lambiyan',
        artist: 'Jubin Nautiyal & Asees Kaur',
        note: 'Made for the nights when our video calls stretch past midnight without either of us hanging up.',
      },
      {
        id: 'hi-3',
        title: 'Tera Ban Jaunga',
        artist: 'Akhil Sachdeva & Tulsi Kumar',
        note: 'Simple, steady, and sure — the kind of love that never doubts across distance.',
      },
      {
        id: 'hi-4',
        title: 'Iktara',
        artist: 'Kavita Seth & Amitabh Bhattacharya',
        note: 'That peaceful, unspoken warmth whenever I look at your name on my phone.',
      },
    ],
  },
};

/**
 * Sweet messages shown when clicking "Send a thought across the miles" on /distance
 * @type {string[]}
 */
export const THOUGHTS_ACROSS_THE_MILES = [
  'Just a quiet reminder from 1,618 km away: you are my favorite thought today.',
  'No matter how busy the day gets, part of my heart is always sitting right next to you.',
  'Look up at the same sky tonight — we are still under the exact same stars.',
  'Every mile between Mumbai and Bhubaneswar is only temporary; you and I are not.',
  'If I could teleport for five minutes right now, I would just hold your hand and say nothing.',
  'You make waiting feel gentle, and you make every ordinary day worth smiling through.',
  'Sending you a soft hug across the map — take a deep breath, I am always cheering for you.',
  'Even on the quietest days, knowing you exist in the same world feels like magic.',
];

/**
 * 1. /miss-you — "Open when…" comfort envelopes
 * @typedef {Object} OpenWhenEnvelope
 * @property {string} id
 * @property {string} prompt
 * @property {string} title
 * @property {string} message
 * @property {string} signOff
 */

/** @type {OpenWhenEnvelope[]} */
export const OPEN_WHEN_ENVELOPES = [
  {
    id: 'miss-me',
    prompt: 'Open when you miss me',
    title: 'Whenever the miles feel too loud',
    message:
      'Close your eyes for three seconds and picture me smiling at my phone because of you. Distance only separates our addresses — never how close you are to my heart. Put on our song, hold onto my voice in your memory, and know I am missing you right back.',
    signOff: 'Always yours, across every kilometer',
  },
  {
    id: 'cant-sleep',
    prompt: "Open when you can't sleep",
    title: 'For the quiet 2 a.m. thoughts',
    message:
      'Let your shoulders drop and take one slow, deep breath. Whatever your mind is replaying tonight does not need to be solved before sunrise. Pretend my hand is resting calmly in yours, keeping watch while you drift off safely.',
    signOff: 'Goodnight, my favorite person',
  },
  {
    id: 'bad-day',
    prompt: 'Open when you had a bad day',
    title: 'Leave today at the door',
    message:
      'I am so sorry today felt heavy. You do not have to carry any of it alone or pretend to be okay for anyone. If I were there right now, I would make you tea, listen to every single rant, and remind you how deeply proud I am of you.',
    signOff: 'In your corner, every single day',
  },
  {
    id: 'angry-at-me',
    prompt: 'Open when you are angry at me',
    title: 'Before we let pride win',
    message:
      'First — your feelings matter to me more than winning any argument ever could. Even when I mess up or say the wrong thing, I never want to hurt you. Take the space you need, and when you are ready, I am right here ready to listen with an open heart.',
    signOff: 'Choosing us over everything',
  },
  {
    id: 'feel-low',
    prompt: 'Open when you feel low',
    title: 'On the days your light feels dim',
    message:
      'Please be gentle with yourself today. One quiet or sad chapter does not erase how bright, kind, and wonderful you are. On the days you forget your own worth, borrow my eyes for a minute — because to me, you are everything.',
    signOff: 'Sending you the warmest hug',
  },
];

/**
 * 2. /letter — Full love letter revealed with typewriter effect
 * @typedef {Object} LoveLetterConfig
 * @property {string} date
 * @property {string} salutation
 * @property {string[]} paragraphs
 * @property {string} closing
 * @property {string} signature
 */

/** @type {LoveLetterConfig} */
export const LOVE_LETTER = {
  date: 'Written from Mumbai, to Bhubaneswar',
  salutation: 'My dearest,',
  paragraphs: [
    'If you are reading this, I hope you can feel every ounce of warmth tucked behind these words. Loving you across 1,618 kilometers has taught me that closeness is never measured by a map — it lives in the way my whole day softens the second your name lights up my screen.',
    'Thank you for every late-night call, every sleepy laugh, every patient moment when distance tested us, and every small detail you share about your day. You have turned ordinary hours into my favorite memories.',
    'No matter how many days remain until I finally see you again, please never doubt this: you are deeply loved, endlessly appreciated, and always worth every single mile.',
  ],
  closing: 'Forever & always,',
  signature: '[YOUR NAME]',
};

/**
 * 3. /moments — Milestones, countdowns & "Add moment" list
 * Set `recurring: true` for annual dates (anniversary, birthdays) so they count down
 * automatically to the next occurrence, or `recurring: false` for past dates ("X days ago").
 *
 * @typedef {Object} MilestoneMoment
 * @property {string} id
 * @property {string} title
 * @property {string} date ISO date (YYYY-MM-DD)
 * @property {string} displayDate
 * @property {string} note
 * @property {boolean} recurring
 */

/** @type {MilestoneMoment[]} */
export const MILESTONE_MOMENTS = [
  {
    id: 'first-chat',
    title: 'First Chat',
    date: '2025-01-10',
    displayDate: '[First Chat Date]',
    note: 'The very first message that started everything between us.',
    recurring: false,
  },
  {
    id: 'anniversary',
    title: 'Our Anniversary',
    date: '2025-02-14',
    displayDate: '[Anniversary Date]',
    note: 'The day we officially became us — celebrated every year.',
    recurring: true,
  },
  {
    id: 'her-birthday',
    title: 'Her Birthday',
    date: '2004-06-18',
    displayDate: '[Her Birthday]',
    note: 'My favorite day of the calendar — the day the world got you.',
    recurring: true,
  },
  {
    id: 'my-birthday',
    title: 'My Birthday',
    date: '2003-09-22',
    displayDate: '[Your Birthday]',
    note: 'Another year made infinitely better simply because you are in it.',
    recurring: true,
  },
];

/**
 * Add your own extra moments right here ("Add moment" list stored in config.js).
 * @type {MilestoneMoment[]}
 */
export const ADDITIONAL_MOMENTS = [
  {
    id: 'first-call',
    title: 'First Late-Night Call',
    date: '2025-01-24',
    displayDate: '[First Call Date]',
    note: 'Talking until our eyes could barely stay open.',
    recurring: false,
  },
  {
    id: 'next-meetup',
    title: 'Our Next Meetup',
    date: '2027-02-14',
    displayDate: '[Next Meetup Date]',
    note: 'Counting down every single hour until we are in the same city.',
    recurring: false,
  },
];

/**
 * 4. /reasons — 100 little reasons why I love you
 * Customize any entry directly here; entries 1–100 are automatically numbered.
 * @type {string[]}
 */
const CUSTOM_REASONS = [
  'The way your eyes light up when you talk about something you love.',
  'How your laugh instantly fixes even my heaviest day.',
  'The patience and grace you show when distance feels tough.',
  'Every sleepy "good morning" text that starts my day right.',
  'How genuinely kind you are to everyone around you.',
  'The little pauses before you tell a story with a smile.',
  'How safe and understood I feel whenever I talk to you.',
  'The way you remember tiny details I mentioned weeks ago.',
  'Your voice on late-night calls when the whole world is quiet.',
  'How you make 1,618 kilometers feel smaller than a city block.',
  'The cute way you get excited over small surprises.',
  'How hard you work toward your dreams every single day.',
];

/** @type {string[]} */
export const LOVE_REASONS = Array.from({ length: 100 }, (_, i) => {
  if (CUSTOM_REASONS[i]) return CUSTOM_REASONS[i];
  return `Reason #${i + 1} — [Add one little thing I adore about you here].`;
});

/**
 * 5. /love-jar — Daily sweet reminders pulled from the glass jar
 * @type {string[]}
 */
export const LOVE_JAR_NOTES = [
  'Reminder for today: you are deeply loved, even on the busiest days.',
  'Drink some water, take a deep breath, and remember someone in Mumbai is proud of you.',
  'If you could see yourself the way I see you, you would never doubt how special you are.',
  'Every day apart is one day closer to never having to say goodbye at the airport.',
  'You are my favorite notification, my favorite voice, and my favorite peace.',
  'Do not let today rush you — you are doing better than you think.',
  'Somewhere 1,618 km away, I smiled today just thinking about your laugh.',
  'Save a little smile for yourself today; you deserve all the softness in the world.',
  'No matter what today brings, you have my whole heart cheering for you.',
  'One day we will look back at these jar notes from the same couch and smile.',
];

/**
 * 6. /bucket-list — "Things we want to do together"
 * @typedef {Object} BucketListItem
 * @property {string} id
 * @property {string} title
 * @property {string | null} [date]
 */

/** @type {BucketListItem[]} */
export const BUCKET_LIST_ITEMS = [
  { id: 'bl-1', title: 'Watch a sunset together', date: 'Soon' },
  { id: 'bl-2', title: 'Marine Drive walk', date: 'Mumbai' },
  { id: 'bl-3', title: 'Puri beach trip', date: 'Odisha' },
  { id: 'bl-4', title: 'Late-night chai in the rain', date: null },
  { id: 'bl-5', title: 'Cook dinner together from scratch', date: null },
  { id: 'bl-6', title: 'Stargazing away from city lights', date: null },
  { id: 'bl-7', title: 'Take a spontaneous road trip with our playlist', date: null },
  { id: 'bl-8', title: 'Visit a cozy bookstore & pick books for each other', date: null },
  { id: 'bl-9', title: 'Celebrate an anniversary in the same city', date: 'Someday soon' },
  { id: 'bl-10', title: 'Build a blanket fort & watch movies all night', date: null },
];

/**
 * 7. /our-game — "The little things only we know" (10 questions, 4 options each)
 * @typedef {Object} QuizQuestion
 * @property {string} id
 * @property {string} question
 * @property {string[]} options
 * @property {number} correctIndex
 * @property {string} note
 */

/** @type {QuizQuestion[]} */
export const OUR_GAME_QUESTIONS = [
  {
    id: 'q-1',
    question: 'What is the distance between Mumbai and Bhubaneswar?',
    options: ['1,240 km', '1,618 km', '1,890 km', '2,050 km'],
    correctIndex: 1,
    note: '1,618 km — and every single one is worth it.',
  },
  {
    id: 'q-2',
    question: 'Who usually falls asleep first on our late-night calls?',
    options: ['Definitely me', 'Definitely you', 'We race to stay awake', 'Neither — we talk till sunrise'],
    correctIndex: 2,
    note: 'Customizing the answer in src/config.js makes this even funnier.',
  },
  {
    id: 'q-3',
    question: 'What is our go-to comfort drink on a cozy evening?',
    options: ['Masala chai', 'Iced coffee', 'Hot chocolate', 'Green tea'],
    correctIndex: 0,
    note: 'Nothing beats a warm cup together.',
  },
  {
    id: 'q-4',
    question: 'Which phrase fits us best across time?',
    options: [
      'Out of sight, out of mind',
      'Distance means nothing when someone means everything',
      'See you next year',
      'Wait until Friday',
    ],
    correctIndex: 1,
    note: 'Our favorite reminder on the Home page.',
  },
  {
    id: 'q-5',
    question: 'What is the first coastal walk waiting on our bucket list?',
    options: ['Juhu Beach', 'Marine Drive', 'Bandstand', 'Versova'],
    correctIndex: 1,
    note: 'Breeze, city lights, and holding hands along Marine Drive.',
  },
  {
    id: 'q-6',
    question: 'How many little reasons live on our Reasons page?',
    options: ['25 reasons', '50 reasons', '100 reasons', '365 reasons'],
    correctIndex: 2,
    note: '100 reasons — though the real number keeps growing daily.',
  },
  {
    id: 'q-7',
    question: 'What happens when you tap the Love Jar?',
    options: [
      'It plays a playlist',
      'You pull one sweet reminder a day',
      'It starts a timer',
      'It opens a map',
    ],
    correctIndex: 1,
    note: 'One fresh note every day, saved just for you.',
  },
  {
    id: 'q-8',
    question: 'Which beach trip is waiting for us in Odisha?',
    options: ['Gopalpur', 'Chandrabhaga', 'Puri beach', 'Konark'],
    correctIndex: 2,
    note: 'Puri waves and unhurried mornings.',
  },
  {
    id: 'q-9',
    question: 'What do Mumbai and Bhubaneswar always share?',
    options: ['The exact same weather', 'IST time & the same sky', 'The same local train', 'Nothing at all'],
    correctIndex: 1,
    note: 'Same time, different places.',
  },
  {
    id: 'q-10',
    question: 'What is the final stop on our future roadmap?',
    options: ['Next weekend', 'A short visit', 'One more call', 'Forever'],
    correctIndex: 3,
    note: 'Every step leads right to forever.',
  },
];

/**
 * 8. /our-future — "A little dream of our tomorrows"
 * @typedef {Object} FutureRoadmapStep
 * @property {string} id
 * @property {'next-meeting' | 'first-trip' | 'same-city' | 'our-home' | 'forever'} iconKey
 * @property {string} title
 * @property {string} subtitle
 * @property {string} description
 */

/** @type {FutureRoadmapStep[]} */
export const OUR_FUTURE_STEPS = [
  {
    id: 'next-meeting',
    iconKey: 'next-meeting',
    title: 'Next meeting',
    subtitle: 'First stop on the horizon',
    description:
      'The moment the countdown hits zero — stepping out to see your face in real life instead of behind a screen, and refusing to let go of that first hug.',
  },
  {
    id: 'first-trip',
    iconKey: 'first-trip',
    title: 'Our first trip',
    subtitle: 'New skies, same hand in mine',
    description:
      'Packing two bags, queuing up our favorite English and Hindi songs, watching the sun melt into the ocean, and making memories with nowhere to rush back to.',
  },
  {
    id: 'same-city',
    iconKey: 'same-city',
    title: 'Living in the same city',
    subtitle: '1,618 km down to zero',
    description:
      'No more airport goodbyes or "text me when you reach" from across the map — just spontaneous evening walks, shared groceries, and seeing you after work.',
  },
  {
    id: 'our-home',
    iconKey: 'our-home',
    title: 'Our home',
    subtitle: 'Warm lights & quiet mornings',
    description:
      'A cozy corner filled with framed photos, two mugs by the window, rainy-day chai, and the gentle comfort of knowing every day starts and ends together.',
  },
  {
    id: 'forever',
    iconKey: 'forever',
    title: 'Forever',
    subtitle: 'Every tomorrow after',
    description:
      'Growing side by side through every season, keeping the same softness we had on day one, and turning all these little wishes into our ordinary life.',
  },
];

/**
 * 9. Home Lock Screen Gate (only she knows: [DATE in DDMM])
 * Update `passcode` to your special 4-digit date in DDMM format (e.g. '1402' for 14 Feb).
 */
export const SECRET_GATE = {
  enabled: true,
  passcode: '1402',
  title: 'Only for my favourite person',
  hint: 'Enter our special date (DDMM)',
};

/**
 * 10. Soft Background Music Toggle (bottom-right, off by default)
 * Drop an .mp3 in `/public/audio/our-song.mp3` and set `audioSrc: '/audio/our-song.mp3'`,
 * or leave `audioSrc: null` to play the built-in soft ambient piano chord loop.
 */
export const BACKGROUND_MUSIC = {
  /** @type {string | null} */
  audioSrc: null,
  label: 'Soft music',
};





