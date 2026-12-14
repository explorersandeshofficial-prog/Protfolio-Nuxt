import { photo } from '../../photo'

export default {
  slug: 'yelbong-adventure-fest-cycling-kalimpong',
  title: 'Yelbong Adventure Fest: four days on the bike in Kalimpong',
  date: '2026-12-14',
  readTime: '7 min read',
  excerpt:
    'Eleven of us from Jhapa Cycling Club rode from Birtamode into the hills of Kalimpong. Uphill climbs, a waterfall swim, paragliding and 100 km back home.',
  image: photo('yelbong-riders-road'),
  imageAlt: 'Three cyclists in white festival jerseys riding side by side on a road through the trees',
  body: [
    { type: 'heading', text: 'First, what is Yelbong?' },
    'Yelbong is a small hill village in Kalimpong District, West Bengal, India, at the edge of the Churanthi forest. It is about 65 km from Siliguri. By car that is around 2.5 to 3.5 hours from NJP station or Bagdogra airport. Bagrakote is the town at the bottom of the climb.',
    'Yelbong is best known for its river canyon trek. You walk, wade and swim up a narrow river canyon with steep rock walls, deep in the jungle. On the way there are waterfalls like the Rainbow Waterfall and the Three-Step Waterfall, plus rappelling, bouldering and small caves.',
    'There are no hotels here. You stay with local families in homestays, or camp by the Rumti River. Bird lovers can look out for the scarlet minivet, the great hornbill and sunbirds.',
    {
      type: 'facts',
      items: [
        { label: 'Where', value: 'Kalimpong District, West Bengal, India' },
        { label: 'From Siliguri', value: 'About 65 km' },
        { label: 'Nearest station', value: 'New Jalpaiguri (NJP)' },
        { label: 'Nearest airport', value: 'Bagdogra' },
        { label: 'Stay', value: 'Homestays and riverside camping' },
        { label: 'Known for', value: 'River canyon trekking' },
      ],
    },

    { type: 'heading', text: 'The Yelbong Adventure Festival' },
    'The Yelbong Adventure Festival is a yearly festival in the village. It brings adventure lovers, backpackers and nature lovers from Kalimpong, North Bengal and beyond.',
    'It mixes adventure with local life:',
    {
      type: 'list',
      items: [
        'Adventure: trekking, ziplining, rappelling, forest hikes and the river canyon.',
        'Culture: local food, traditional music and evenings with the villagers.',
        'Care for the place: eco-friendly ideas and sustainable tourism, so the village earns from visitors without spoiling the forest.',
        'Workshops, camps and group activities.',
      ],
    },
    'The local Yelbong Adventure and Tourism Society works for responsible tourism, with respect and equal treatment for every visitor. They also want tourism to give fair jobs to the young people of the village.',
    'In 2026 the festival went one step further and invited cyclists from across the border in Nepal. That was us. There was also paragliding at Chuikhim, a village close by.',
    {
      type: 'note',
      label: 'Good to know',
      text: 'Carry a government photo ID. From Nepal, you cross the border at Kakarbhitta–Panitanki. Book your homestay or camp before you go, because there are no hotels.',
    },

    { type: 'heading', text: 'Our four days on the bike' },
    'In January 2026, eleven of us cyclists from Jhapa Cycling Club rode across the border to Yelbong. Yelbong is a beautiful village in Kalimpong District, West Bengal, India.',
    'We were there because the Yelbong Adventure Festival invited us. And what a festival it was: adventurous, artistic, sustainable and thoughtful.',
    {
      type: 'facts',
      items: [
        { label: 'Dates', value: '9 to 12 January 2026' },
        { label: 'Riders', value: '11, from Jhapa Cycling Club' },
        { label: 'Route', value: 'Birtamode → Panitanki → Bagrakote → Yelbong → Pemling → Yelbong → Birtamode' },
        { label: 'Hardest bit', value: '16.5 km and 700 m of climbing up to Yelbong' },
        { label: 'Best surprise', value: 'Pemling Waterfall' },
        { label: 'Longest day', value: 'About 100 km back home' },
      ],
    },

    {
      type: 'day',
      day: 'Day 1 · 9 January',
      title: 'Birtamode to Yelbong',
      stops: [
        { time: '', text: 'Rode from Birtamode to Panitanki.' },
        { time: '', text: 'Took a pickup to Bagrakote.' },
        { time: '', text: 'Rode 16.5 km from Bagrakote and climbed 700 m to reach Yelbong.' },
      ],
      after: ['The pickup saved our legs for the climb. The climb still took everything we had left.'],
    },
    {
      type: 'gallery',
      images: [
        {
          src: photo('yelbong-climb-view'),
          alt: 'A cyclist riding up a mountain road with the plains far below',
          caption: 'Climbing up, with the plains far below.',
        },
        {
          src: photo('yelbong-welcome-sign'),
          alt: 'A white Welcome to Yelbong sign with a red arrow, in the forest',
          caption: 'Made it. Welcome to Yelbong.',
        },
      ],
    },
    {
      type: 'image',
      src: photo('yelbong-fest-stage'),
      alt: 'The cyclists in festival jerseys standing on stage with guests, under a big Yelbong Adventure Fest sign',
      caption: 'On stage at the Yelbong Adventure Fest.',
    },
    {
      type: 'day',
      day: 'Day 2 · 10 January',
      title: 'Yelbong to Pemling, 27 km',
      stops: [
        { time: '', text: 'Left Yelbong.' },
        { time: '', text: 'Rode through Chuikhim, Nimbong and Barbot.' },
        { time: '', text: 'Reached Pemling Waterfall.' },
      ],
      after: [
        'It was mostly uphill, but we had plenty of rest. Members of Robust Hepta rode with us and looked after us the whole way. Thanks to their team.',
        'Kids and villagers came out to greet us on the way. They were so excited to see a group of cyclists.',
        'We were told we were the first group of cyclists to reach Pemling Waterfall. We stayed in a fantastic lodge in the middle of the jungle.',
      ],
    },
    {
      type: 'image',
      src: photo('pemling-hairpin-bend'),
      alt: 'Two cyclists riding round a sharp hairpin bend on a mountain road',
      caption: 'Hairpin bends on the way to Pemling.',
    },
    {
      type: 'gallery',
      images: [
        {
          src: photo('pemling-welcome-sign'),
          alt: 'A wooden sign nailed to a tree that says Welcome to Pemling Waterfall',
          caption: 'Welcome to Pemling Waterfall.',
        },
        {
          src: photo('pemling-waterfall-bike'),
          alt: 'A cyclist holding his bike up over his head in front of the waterfall',
          caption: 'Bikes up! The first cyclists at Pemling.',
        },
      ],
    },
    {
      type: 'list',
      items: [
        'Long talks with the locals.',
        'A bonfire.',
        'Tongba.',
        'Unlimited tea and music.',
        'And, not to mention, a swim in the chilly cold water of the waterfall.',
      ],
    },
    {
      type: 'image',
      src: photo('pemling-bonfire'),
      alt: 'A bonfire burning at night',
      caption: 'Bonfire night at Pemling.',
    },
    {
      type: 'day',
      day: 'Day 3 · 11 January',
      title: 'Pemling back to Yelbong, and paragliding',
      stops: [
        { time: '', text: 'Left Pemling for Yelbong.' },
        { time: '', text: 'Stopped at Odham waterfall, near Barbot.' },
        { time: '', text: 'Went paragliding at Chuikhim.' },
        { time: '', text: 'Back in Yelbong.' },
      ],
      after: [
        'The highlight of the day was paragliding at Chuikhim. It was organised by Khukuri Adventure and supported by Adventure Zone Sikkim.',
      ],
    },
    {
      type: 'image',
      src: photo('chuikhim-paragliding-selfie'),
      alt: 'Two of us in helmets giving a thumbs up at the paragliding take-off point',
      caption: 'Thumbs up before take-off at Chuikhim.',
    },
    {
      type: 'image',
      src: photo('yelbong-fest-night'),
      alt: 'The festival ground at night, lit up with blue and white lights and people walking around',
      caption: 'Back in Yelbong. The festival at night.',
    },
    {
      type: 'day',
      day: 'Day 4 · 12 January',
      title: 'Yelbong to Birtamode, about 100 km',
      stops: [
        { time: '', text: 'Left Yelbong.' },
        { time: '', text: 'Rode down through the winding Selroti bridge.' },
        { time: '', text: 'Reached Birtamode.' },
      ],
      after: ['About 100 km in one day, all the way home.'],
    },
    {
      type: 'gallery',
      images: [
        {
          src: photo('yelbong-railway-bridge'),
          alt: 'A cyclist riding across an old steel railway bridge over a wide river',
          caption: 'Crossing an old railway bridge on the way home.',
          wide: true,
        },
        {
          src: photo('yelbong-road-home'),
          alt: 'A cyclist on a long straight road lined with trees',
          caption: 'The long road back to Birtamode.',
          wide: true,
        },
      ],
    },
    {
      type: 'note',
      label: 'Thank you',
      text: 'Yelbong Adventure Festival for inviting us and for all the experience, Robust Hepta for riding with us, and Khukuri Adventure and Adventure Zone Sikkim for the paragliding.',
    },
    'Rides like this are why I love cycling. A border is just a line on a map. The people on both sides waved at us the same way.',

    {
      type: 'route',
      title: 'The route',
      stops: [
        { name: 'Birtamode', place: 'Birtamod, Jhapa, Nepal' },
        { name: 'Panitanki', note: 'border', place: 'Panitanki, West Bengal, India' },
        { name: 'Bagrakote', place: 'Bagrakote, West Bengal, India' },
        { name: 'Yelbong', place: 'Yelbong, Kalimpong, West Bengal, India' },
        { name: 'Pemling', place: 'Pemling, Kalimpong, West Bengal, India' },
      ],
      summary: 'Out and back the same way: about 100 km home on the last day.',
    },
    { type: 'link', to: 'https://yelbong.com/all-activities/yelbong-festival/', text: 'Yelbong Adventure Festival (yelbong.com)' },
    { type: 'link', to: 'https://www.yelbong.org', text: 'Yelbong Adventure and Tourism Society (yelbong.org)' },
    { type: 'link', to: '/blogs/mountain-bike-riding-tips', text: 'My mountain bike riding tips' },
  ],
}
