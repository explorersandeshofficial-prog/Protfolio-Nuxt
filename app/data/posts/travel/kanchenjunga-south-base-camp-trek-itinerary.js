import { photo } from '../../photo'
import kanchenjungaLake from '~/assests/images/web/blog/mountain-trek.jpg'
import kanchenjungaOktang from '~/assests/images/web/blog/kanchenjunga-oktang.jpg'
import kanchenjungaPointing from '~/assests/images/web/blog/kanchenjunga-pointing.jpg'
import kanchenjungaTrailRest from '~/assests/images/web/blog/kanchenjunga-trail-rest.jpg'

export default {
  slug: 'kanchenjunga-south-base-camp-trek-itinerary',
  title: 'My Kanchenjunga South trek: a day-by-day itinerary',
  date: '2026-12-13',
  readTime: '7 min read',
  featured: true,
  excerpt:
    'Nine days from Birtamod to Oktang View Point and back — with the real times we left, arrived and stopped for tea along the way.',
  image: kanchenjungaOktang,
  imageAlt: 'Sandesh with arms wide open at Oktang View Point, facing the snowy wall of Kanchenjunga',
  body: [
    'I went to Kanchenjunga South Base Camp, and this was my itinerary and everything, lol.',
    'I am sharing my actual journey and timings for anyone who wants to explore this route. Still, it is better to talk to a trekking guide for an itinerary that works for you.',
    { type: 'link', to: '/blogs/two-friends-one-plan-seven-brothers', text: 'Read the story behind this trip: two friends, seven brothers' },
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

    {
      type: 'route',
      title: 'The route',
      stops: [
        { name: 'Birtamod', note: 'by jeep' },
        { name: 'Phidim', note: 'by jeep' },
        { name: 'Yampudin', note: 'road ends', place: 'Yamphudin, Taplejung, Nepal' },
        { name: 'New Jhoreni', note: 'on foot', road: false },
        { name: 'Cheram', note: 'on foot', road: false },
        { name: 'Oktang', note: 'view point', road: false },
      ],
      summary: 'Jeep from Birtamod to Yampudin, then on foot. The dotted part is the trek, so the map link only shows the road part.',
    },
  ],
}
