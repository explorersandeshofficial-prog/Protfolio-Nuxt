import { photo } from '../../photo'

export default {
  slug: 'futsal-these-days',
  title: 'Why I play futsal these days',
  date: '2026-12-14',
  readTime: '5 min read',
  excerpt:
    'Five a side, a small court and a heavy ball. Futsal is the most fun way I have found to run, sprint and sweat with friends. Here is what it is, why it keeps me fit, and a few tips.',
  image: photo('fitness-futsal-tackle'),
  imageAlt: 'Two futsal players going for the ball on an indoor court, one in a white kit and one in an orange bib',
  imageCredit: 'U.S. Navy photo by Petty Officer 1st Class Josh Huebner, public domain, via Wikimedia Commons',
  imageCreditLink: 'https://commons.wikimedia.org/wiki/File:Futsal_DVIDS249733.jpg',
  body: [
    'These days, futsal is my favourite game. A few friends, one booked court, one ball, and an hour later we are all tired, sweaty and happy.',
    'Futsal courts are everywhere in Nepal now, even in small towns. You don’t need a full team or a big ground. Just call your friends and book a slot.',
    {
      type: 'note',
      label: 'About the photos',
      text: 'The photos here are free photos from Wikimedia Commons, not my own. The names of the people who took them are under each photo.',
    },

    { type: 'heading', text: 'What is futsal?' },
    'Futsal is a small version of football. It is played on a hard or turf court about the size of a basketball court. The ball is smaller and heavier than a normal football, so it bounces less and stays on the ground. That means more passing, more skill and less kicking the ball high.',
    {
      type: 'facts',
      items: [
        { label: 'Players', value: '5 a side, with a goalkeeper' },
        { label: 'Match time', value: '2 halves of 20 minutes (official)' },
        { label: 'Ball', value: 'Size 4, heavy, low bounce' },
        { label: 'Subs', value: 'As many as you like, any time' },
        { label: 'Court', value: 'Small, with lines, not walls' },
        { label: 'Our games', value: 'Friendly, usually one booked hour' },
      ],
    },
    {
      type: 'image',
      src: photo('fitness-futsal-court-match'),
      alt: 'A full futsal match on a blue court in a big indoor hall, with goals at both ends',
      caption: 'A futsal court at a big tournament. Ours are much smaller and simpler, but the game is the same.',
      credit: 'Medelam, CC BY-SA 4.0, via Wikimedia Commons',
      creditLink: 'https://commons.wikimedia.org/wiki/File:2026_AFC_Futsal_Asian_Cup,_Korea_Republic_vs_Kyrgyzstan_03.jpg',
    },

    { type: 'heading', text: 'Why futsal keeps me fit' },
    'Futsal is short bursts of hard work with small breaks in between. Studies on futsal players say a big part of the game is played at high speed. It is a bit like interval training, but much more fun.',
    {
      type: 'list',
      items: [
        'Heart and lungs: you run, stop and run again the whole game.',
        'Legs: lots of sprints, quick turns and kicks.',
        'Balance and quick feet: the small court makes you move fast and think fast.',
        'Burning energy: one hard hour leaves you soaked in sweat.',
        'Mind: you forget about work for an hour, and you laugh a lot with friends.',
      ],
    },

    { type: 'heading', text: 'Where it started: the football ground' },
    'Football is loved all over Nepal, from big stadiums to small grounds like the one in my hometown, Surunga. Futsal is the same love, just on a smaller court and under lights, so we can play even after dark.',
    {
      type: 'gallery',
      images: [
        {
          src: photo('fitness-surunga-football-ground'),
          alt: 'A football team in green kits sitting in a circle with their coach on the grass at Surunga football ground',
          caption: 'The football ground in Surunga, my hometown.',
          credit: 'Ramesh2048, CC BY-SA 4.0, via Wikimedia Commons',
          creditLink: 'https://commons.wikimedia.org/wiki/File:Surunga_football_ground.jpg',
        },
        {
          src: photo('fitness-pokhara-football'),
          alt: 'Young men playing football on a green ground in Pokhara, with a big tree and green hills behind',
          caption: 'An evening game in Pokhara.',
          credit: 'Sergey Ashmarin, CC BY-SA 3.0, via Wikimedia Commons',
          creditLink: 'https://commons.wikimedia.org/wiki/File:Football_-_Pokhara,_Nepal_-_panoramio.jpg',
        },
      ],
    },

    { type: 'heading', text: 'My futsal tips' },
    {
      type: 'list',
      items: [
        'Warm up for five to ten minutes. Jog, swing your legs, do a few short sprints. Cold muscles get pulled easily.',
        'Wear the right shoes. Use flat indoor shoes or turf shoes (with small rubber studs), not big football boots.',
        'Look after your ankles. Most futsal injuries are twisted ankles from quick turns. Stay low and on your toes.',
        'Drink water before, during and after. Courts get hot, and an hour is longer than it sounds.',
        'Pass more, run less. The small court rewards quick passing, not one person dribbling the whole time.',
        'Swap often. Use rolling subs, so everyone keeps playing hard instead of walking.',
        'Stretch after the game, especially your calves, thighs and hips.',
        'Play fair and keep it friendly. Nobody wants an injury on a Tuesday night.',
      ],
    },

    { type: 'heading', text: 'How futsal fits with my week' },
    'The gym makes my legs and core strong, so I can play harder and get hurt less. Futsal gives me the running and fast moves that lifting does not. And both help on hills, treks and long rides. They all work together.',
    {
      type: 'note',
      label: 'Sources',
      text: 'Futsal rules from FIFA’s Laws of the Game for futsal and UEFA’s beginner guide. The point about high-speed running comes from published studies on futsal players. The rest is from our own games.',
    },
    { type: 'link', to: '/blogs/how-i-stay-fit-my-normal-days', text: 'Read how I stay fit day to day' },
    { type: 'link', to: '/blogs/my-simple-gym-routine', text: 'Read my simple gym routine' },
  ],
}
