// Sample blog posts. Replace these with your own stories whenever you like.
// Each post needs: slug (used in the address), title, date, topic, readTime,
// excerpt (one or two lines), image, imageAlt and body (a list of paragraphs).

import kanchenjungaLake from '~/assests/images/web/blog/mountain-trek.jpg'
import kanchenjungaOktang from '~/assests/images/web/blog/kanchenjunga-oktang.jpg'
import kanchenjungaPointing from '~/assests/images/web/blog/kanchenjunga-pointing.jpg'
import kanchenjungaTrailRest from '~/assests/images/web/blog/kanchenjunga-trail-rest.jpg'
import rhododendronHills from '~/assests/images/web/blog/rhododendron-hills.jpg'
import bikeRoad from '~/assests/images/web/blog/bike-road.jpg'
import trailDog from '~/assests/images/web/blog/trail-dog.jpg'
import rhinoJungle from '~/assests/images/web/blog/rhino-jungle.jpg'
import restBeforeClimb from '~/assests/images/web/blog/rest-before-climb.jpg'

// Any photo in app/assests/images/web/blog can be used with photo('file-name').
const blogPhotos = import.meta.glob('../assests/images/web/blog/*.jpg', { eager: true, import: 'default' })
function photo(name) {
  const src = blogPhotos[`../assests/images/web/blog/${name}.jpg`]
  if (!src) throw new Error(`Blog photo not found: ${name}.jpg`)
  return src
}

export const topics = ['Travel', 'Stories', 'Tech']

export const posts = [
  {
    slug: 'kanchenjunga-south-base-camp-trek-itinerary',
    title: 'My Kanchenjunga South trek: a day-by-day itinerary',
    date: '2026-12-13',
    topic: 'Travel',
    readTime: '7 min read',
    featured: true,
    excerpt:
      'Nine days from Birtamod to Oktang View Point and back — with the real times we left, arrived and stopped for tea along the way.',
    image: kanchenjungaOktang,
    imageAlt: 'Sandesh with arms wide open at Oktang View Point, facing the snowy wall of Kanchenjunga',
    body: [
      'I went to Kanchenjunga South Base Camp, and this was my itinerary and everything, lol.',
      'I am sharing my actual journey and timings for anyone who wants to explore this route. Still, it is better to talk to a trekking guide for an itinerary that works for you.',
      {
        type: 'note',
        text: 'Kanchenjunga is a restricted area. You need special trekking permits and a licensed guide, so check the latest rules with a trekking agency before you plan.',
      },
      {
        type: 'day',
        day: 'Day 1 · Friday',
        title: 'Birtamod to Phidim',
        stops: [
          { time: '1:00 PM', text: 'Left Birtamod by jeep.' },
          { time: '6:26 PM', text: 'Reached Phidim.' },
        ],
      },
      {
        type: 'day',
        day: 'Day 2 · Saturday',
        title: 'Phidim to Yampudin',
        stops: [
          { time: '11:00 AM', text: 'Left Phidim.' },
          { time: '7:09 PM', text: 'Reached Yampudin.' },
        ],
        after: ['A long day in the jeep. We reached Yampudin after dark.'],
      },
      {
        type: 'image',
        src: photo('kanchenjunga-yampudin-sign'),
        alt: 'A small Yampudin sign lit up by a torch at night',
        caption: '7:09 PM. Hello, Yampudin.',
      },
      {
        type: 'day',
        day: 'Day 3 · Sunday',
        title: 'Yampudin to New Jhoreni',
        stops: [
          { time: '7:30 AM', text: 'Left Yampudin.' },
          { time: '12:56 PM', text: 'Reached Dhupee Danda.' },
          { time: '2:00 PM', text: 'Lunch at Amjeekhola.' },
          { time: '~7:00 PM', text: 'Reached New Jhoreni.' },
        ],
      },
      {
        type: 'day',
        day: 'Day 4 · Monday',
        title: 'New Jhoreni to Cheram',
        stops: [
          { time: '~8:00 AM', text: 'Left after breakfast.' },
          { time: '5:30 PM', text: 'Reached Andhapedi, with a short tea break along the way.' },
          { time: '8:30 PM', text: 'Reached Cheram.' },
        ],
      },
      {
        type: 'image',
        src: kanchenjungaTrailRest,
        alt: 'Sandesh lying on the grass beside the trail with his backpack and trekking poles',
        caption: 'Monday afternoon on the way to Cheram. Sometimes the trail wins for a few minutes.',
      },
      {
        type: 'day',
        day: 'Day 5 · Tuesday',
        title: 'Yalung and Oktang View Point',
        stops: [
          { time: '7:45 AM', text: 'Left Cheram.' },
          { time: '~12:00 PM', text: 'Reached the Yalung, Lapsang Pokhari and Ramjer area.' },
          { time: '1:30 PM', text: 'Headed towards Oktang View Point.' },
          { time: '~3:00 PM', text: 'Reached Oktang View Point.' },
          { time: '', text: 'Came back via Ramjer to Cheram.' },
          { time: '8:00 PM', text: 'Reached Cheram.' },
        ],
        after: [
          'Our first plan was to stay around Ramjer. The weather got difficult, so we went back down to Cheram to make the next day easier.',
        ],
      },
      {
        type: 'gallery',
        images: [
          {
            src: kanchenjungaLake,
            alt: 'Sandesh with arms open beside a lake, with a sharp snowy peak behind',
            caption: 'Around 11 AM, on the way up towards Ramjer.',
          },
          {
            src: photo('kanchenjunga-tea-ramjer'),
            alt: 'A hand holding a steel cup of tea with snowy mountains behind',
            caption: '12:45 PM. Tea with a view near Ramjer.',
          },
        ],
      },
      {
        type: 'image',
        src: kanchenjungaPointing,
        alt: 'Sandesh in a blue down jacket pointing at the snowy Kanchenjunga range from Oktang',
        caption: 'Oktang View Point, around 3 PM. That white wall is Kanchenjunga.',
      },
      {
        type: 'day',
        day: 'Day 6 · Wednesday',
        title: 'Cheram to New Jhoreni',
        stops: [
          { time: '8:00 AM', text: 'Left after breakfast.' },
          { time: '1:00 PM', text: 'Lunch at Torongden.' },
          { time: '', text: 'Kept walking towards New Jhoreni.' },
          { time: '~8:00 PM', text: 'Reached New Jhoreni.' },
        ],
      },
      {
        type: 'image',
        src: photo('kanchenjunga-trail-wednesday'),
        alt: 'A trekker with a big backpack on a rocky trail, a snowy peak far behind',
        caption: 'Wednesday morning, leaving Cheram under a clear blue sky.',
      },
      {
        type: 'day',
        day: 'Day 7 · Thursday',
        title: 'New Jhoreni to Yampudin',
        intro: 'It was quite a rainy day.',
        stops: [
          { time: '9:00 AM', text: 'Left New Jhoreni.' },
          { time: '12:30 PM', text: 'Reached Amjeekhola, had lunch and carried on via Dhupee Danda.' },
          { time: '6:30 PM', text: 'Reached Yampudin.' },
        ],
      },
      {
        type: 'day',
        day: 'Day 8 · Friday',
        title: 'Exploring Yampudin',
        intro: 'A relaxing day after the trek!',
        after: [
          'We explored the village and photographed a house that is more than 80 years old. We took pictures of flowers and the scenery, made timelapses and explored the nearby areas.',
          'We also did some workouts, like push-ups and pull-ups. We spent good time with friends from other countries, including China and Israel, and tasted some locally made products.',
        ],
      },
      {
        type: 'gallery',
        images: [
          {
            src: photo('kanchenjunga-river-brush'),
            alt: 'A hand holding a toothbrush and toothpaste in front of a rushing river',
            caption: 'Brushing by the river. Best bathroom view ever.',
          },
          {
            src: photo('kanchenjunga-old-house'),
            alt: 'Sandesh in a Dhaka topi climbing a wooden ladder on an old white house',
            caption: 'At the old house in Yampudin, more than 80 years old.',
          },
        ],
      },
      {
        type: 'day',
        day: 'Day 9 · Saturday',
        title: 'Back home',
        after: [
          'Time to say goodbye and head back to our homes, with tired legs, happy hearts and memories for a lifetime.',
        ],
      },
    ],
  },
  {
    slug: 'varanasi-to-pokhara-when-plans-change',
    title: 'Varanasi to Pokhara: the trip that wrote its own script',
    date: '2026-12-13',
    topic: 'Travel',
    readTime: '4 min read',
    excerpt:
      'Varanasi was never in the plan. Then Delhi got cancelled, Chitwan turned into Pokhara, and I rode a Classic 350 around a city I had never seen.',
    image: photo('varanasi-ganga'),
    imageAlt: 'Sandesh standing at the edge of the Ganga with his arms open',
    body: [
      'This trip was not in our plan at first. And look where we ended up: Varanasi.',
      'Maybe, in the end, life follows the script written by destiny.',

      { type: 'heading', text: 'Getting there' },
      'The journey started at night, with a small cup of tea while we waited at Forbesganj. The next day we were on the train.',
      {
        type: 'gallery',
        images: [
          {
            src: photo('varanasi-forbesganj-tea'),
            alt: 'A hand holding a small cup of tea at night, with station lights behind',
            caption: 'Waiting at Forbesganj.',
          },
          {
            src: photo('varanasi-train'),
            alt: 'A long red train with an open door, seen from the side of the tracks',
            caption: 'On the train.',
          },
        ],
      },

      { type: 'heading', text: 'A day in Varanasi' },
      'We followed the signs to the ghats. I even opened my laptop on the ghat steps and got some work done. Then it was time to step into the Ganga.',
      {
        type: 'gallery',
        images: [
          {
            src: photo('varanasi-signboard'),
            wide: true,
            alt: 'A green road sign pointing to Kashi Vishwanath Temple and the ghats',
            caption: 'This way to Kashi Vishwanath and the ghats.',
          },
          {
            src: photo('varanasi-ghat-laptop'),
            wide: true,
            alt: 'Sandesh sitting on stone ghat steps, working on a laptop',
            caption: 'Focus mode on, right on the ghat.',
          },
        ],
      },
      'In the evening we watched the Ganga Aarti with a huge crowd. Later we saw the burning ghat at night, a quiet reminder of the last truth of this mortal world.',
      {
        type: 'gallery',
        images: [
          {
            src: photo('varanasi-aarti'),
            wide: true,
            alt: 'A crowd watching the evening Ganga Aarti under bright lights and smoke',
            caption: 'And the Aarti begins…',
          },
          {
            src: photo('varanasi-burning-ghat'),
            wide: true,
            alt: 'Fires glowing on the riverbank at night, reflected in the water',
            caption: 'The last truth of this mortal world.',
          },
        ],
      },
      {
        type: 'image',
        src: photo('varanasi-golden-friend'),
        alt: 'Sandesh and a friend taking a selfie with a man painted gold like a statue',
        caption: 'Made a golden friend at the ghat.',
      },

      { type: 'heading', text: 'The plan changes (again)' },
      'After Varanasi, we tried to plan a trip to Delhi. Unfortunately, that got cancelled too, all because of a power bank. So we came back to Nepal.',
      'Chitwan was next on our list. But all of a sudden, we got on a bus to Pokhara instead.',
      {
        type: 'image',
        src: photo('pokhara-nepali-smile'),
        alt: 'Sandesh and a friend smiling in a selfie in a dark place lit by one lamp',
        caption: 'Back to the Nepali smile.',
      },

      { type: 'heading', text: 'Pokhara on a Classic 350' },
      'It was my first time in Pokhara. We rented a Royal Enfield Classic 350 and rode around all day: the big Shiva statue at Pumdikot, the Peace Pagoda, the lake, and Sarangkot for the evening.',
      {
        type: 'gallery',
        images: [
          {
            src: photo('pokhara-pumdikot'),
            wide: true,
            alt: 'Sandesh standing on a viewing deck with a huge Shiva statue on the hill behind',
            caption: 'The Shiva statue at Pumdikot.',
          },
          {
            src: photo('pokhara-peace-pagoda'),
            wide: true,
            alt: 'A white stupa with a golden top on a hill under a blue sky',
            caption: 'The World Peace Pagoda.',
          },
          {
            src: photo('pokhara-paddle'),
            alt: 'Sandesh in a life jacket paddling a board on a calm lake',
            caption: 'Paddling on the lake.',
          },
          {
            src: photo('pokhara-lake'),
            alt: 'Sandesh standing by a calm lake with green hills reflected in it',
            caption: 'Green hills in still water.',
          },
          {
            src: photo('pokhara-sarangkot-evening'),
            alt: 'Sandesh laughing on a terrace with a faint snowy mountain behind',
            caption: 'Evening at Sarangkot.',
          },
          {
            src: photo('pokhara-sarangkot-night'),
            alt: 'The lights of Pokhara city at night, seen from high above',
            caption: 'Night view from Sarangkot.',
          },
        ],
      },
      'We did not have much time, so we came back home the very next day.',

      {
        type: 'note',
        label: 'Moral of the trip',
        text: 'You can earn anywhere, at any time. Just adapt to the time and the place.',
      },
    ],
  },
  {
    slug: 'best-places-to-hike-around-jhapa',
    title: 'Best places to hike around Jhapa',
    date: '2026-12-12',
    topic: 'Travel',
    readTime: '5 min read',
    excerpt:
      'Hilltops, tea gardens and sunrise points you can reach from Birtamod and still be home by evening.',
    image: rhododendronHills,
    imageAlt: 'Red rhododendrons in bloom in a green forest, with a cloudy hill behind',
    body: [
      'People think Jhapa is only flat Terai. But drive less than an hour from Birtamod and the hills start. Here are some of the best day hikes nearby. Start early, carry water, and you will be back home by evening.',
      { type: 'heading', text: '1. Jhandi Danda, near Surunga' },
      {
        type: 'facts',
        items: [
          { label: 'From Birtamod', value: 'about 11 km' },
          { label: 'Good for', value: 'an easy first hike' },
        ],
      },
      'Take the road to Surunga Bazar and turn right at the Surunga traffic point towards the Sukedangi Dhanuskoti picnic spot. About 3 km later, park near Chandrama Cottage and walk up.',
      'The trail goes through thick forest full of birds. At the top there are prayer flags, a big tree swing and a tiny shop selling chatpate. On a clear day you can see Birtamod on one side and Damak on the other.',
      { type: 'heading', text: '2. Mainachuli, near Dudhe' },
      {
        type: 'facts',
        items: [
          { label: 'From Birtamod', value: 'about 19 km west' },
          { label: 'Hike', value: 'about 2 hours uphill' },
        ],
      },
      'Drive west to Dudhe Bazar and turn right at the police check post towards the Chure hills. Leave the bike or car near the last house and start climbing.',
      'On the way there is a small pond with lotus flowers. From the top you get a wide view of the Terai plains, and on a clear morning you can see Kanchenjunga.',
      { type: 'heading', text: '3. Salakpur, Ilam' },
      {
        type: 'facts',
        items: [
          { label: 'From Birtamod', value: 'about 32 km' },
          { label: 'Hike', value: 'about 45 minutes' },
        ],
      },
      'Drive towards Itabhatta, then turn left towards Ninda Siran and join the Bahundangi–Salakpur–Shri Antu trail. It is cooler up here than in the Terai.',
      'The short walk passes tea gardens and forest. From the top you can see the Mechi River and across into India. There are homestays too, so you can stay the night and walk up to Gurdhum Danda for sunrise.',
      { type: 'heading', text: '4. Google Point and the Karsong Trail' },
      {
        type: 'facts',
        items: [
          { label: 'From Birtamod', value: 'about 40 km' },
          { label: 'Hike', value: 'about 45 minutes' },
        ],
      },
      'Drive to Harkate, Hans Pokhari, and start from the Karsong Trail gate. The name comes from the view: the plains spread out below you like a map on your phone.',
      'It is one of the best sunrise and sunset spots near Birtamod, and people camp here with a bonfire on weekends.',
      { type: 'heading', text: '5. Kanyam, Ilam' },
      {
        type: 'facts',
        items: [
          { label: 'From Charali', value: 'about 30 km' },
          { label: 'Good for', value: 'tea gardens and cool air' },
        ],
      },
      'Not a hard hike, but a lovely place to walk. Kanyam is all rolling tea gardens and stays cool even when Jhapa is boiling. On clear days the snow peaks show up on the horizon.',
      {
        type: 'note',
        label: 'Before you go',
        text: 'Trails change with the seasons and the monsoon. Ask locals about the path, start early, and carry water and a rain jacket.',
      },
      'Directions and distances for the first four hikes come from Trek 8586’s guide to hiking around Birtamod. I will keep adding my own notes here as I walk each trail.',
    ],
  },
  {
    slug: 'a-red-bike-and-a-dusty-road',
    title: 'A red bike, a dusty road and a sky full of clouds',
    date: '2026-11-20',
    topic: 'Travel',
    readTime: '4 min read',
    excerpt:
      'No plan, a full tank and a hill road out of Jhapa. Some of the best days start with “let’s just see where this goes”.',
    image: bikeRoad,
    imageAlt: 'Sandesh sitting on a red motorbike on a gravel road with green hills behind',
    body: [
      'Some rides are planned for weeks. This one was planned over a cup of tea.',
      'This is a sample post. The full ride story, with the stops and the roads worth taking, is coming soon.',
    ],
  },
  {
    slug: 'the-trail-dog-who-walked-with-me',
    title: 'The trail dog who walked with me all day',
    date: '2026-11-10',
    topic: 'Stories',
    readTime: '3 min read',
    excerpt:
      'He showed up at breakfast, followed me up the valley and waited at every rest stop. I never learned his name.',
    image: trailDog,
    imageAlt: 'Sandesh smiling for a selfie with a black and brown dog on a mountain trail',
    body: [
      'He appeared out of nowhere at breakfast and decided I was his human for the day.',
      'This is a sample post. The full story of my four-legged guide is coming soon.',
    ],
  },
  {
    slug: 'i-saw-a-rhino-and-forgot-the-photo',
    title: 'I saw a rhino and forgot to take the photo',
    date: '2026-11-28',
    topic: 'Stories',
    readTime: '3 min read',
    excerpt:
      'A jungle walk, a sudden rustle in the grass, and the one picture I did take has my face in it instead.',
    image: rhinoJungle,
    imageAlt: 'Sandesh looking up in a forest while a rhino grazes in the grass behind him',
    body: [
      'Look closely behind me. That grey shape in the grass is the reason my heart was racing.',
      'This is a sample post. The full jungle story is coming soon.',
    ],
  },
  {
    slug: 'why-i-moved-my-portfolio-to-nuxt',
    title: 'Why I moved my portfolio from Vue to Nuxt',
    date: '2026-12-11',
    topic: 'Tech',
    readTime: '5 min read',
    excerpt:
      'Same components, same style — but now every page can be found by search engines, and there is finally a home for this blog.',
    image: restBeforeClimb,
    imageAlt: 'Sandesh resting on a camp chair with a trekking pole in front of a mountain',
    body: [
      'My portfolio started as a plain Vue app. It looked the way I wanted, but search engines saw almost nothing.',
      'Nuxt renders each page on the server first, so titles, descriptions and text are there from the start.',
      'This is a sample post. A proper write-up of the move is coming soon.',
    ],
  },
]

export function formatDate(value) {
  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function findPost(slug) {
  return posts.find((post) => post.slug === slug)
}
