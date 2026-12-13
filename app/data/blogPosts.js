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

export const topics = ['Travel', 'Stories', 'Tech']

export const posts = [
  {
    slug: 'kanchenjunga-south-base-camp-trek-itinerary',
    title: 'My Kanchenjunga South trek: a day-by-day itinerary',
    date: '2026-12-13',
    topic: 'Travel',
    readTime: '6 min read',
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
        type: 'image',
        src: kanchenjungaLake,
        alt: 'Sandesh with arms open beside a lake, with a sharp snowy peak behind',
        caption: 'Tuesday, around 11 AM, on the way up towards Ramjer.',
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
