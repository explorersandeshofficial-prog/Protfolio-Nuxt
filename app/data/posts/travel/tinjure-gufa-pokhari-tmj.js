import { photo } from '../../photo'
import rhododendronHills from '~/assests/images/web/blog/rhododendron-hills.jpg'

export default {
  slug: 'tinjure-gufa-pokhari-tmj',
  title: 'Tinjure and Gufa Pokhari: a gem the road forgot',
  date: '2026-12-14',
  readTime: '4 min read',
  excerpt:
    'A plan from long ago: Dharan, Dhankuta, a night at Gufa Pokhari and a long talk with the people of Tinjure about what their village has lost.',
  image: photo('tmj-sunset-bike'),
  imageAlt: 'Sandesh on his motorbike at sunset, looking at snowy peaks above the clouds',
  body: [
    'This trip was a plan from long back. We finally rode through Dharan and Dhankuta, and decided to spend the night at Gufa Pokhari. In the morning we explored Gufa Pokhari, then came back to Tinjure.',
    {
      type: 'facts',
      items: [
        { label: 'Route', value: 'Dharan → Dhankuta → Gufa Pokhari → Tinjure' },
        { label: 'Area', value: 'Tinjure–Milke–Jaljale (TMJ)' },
        { label: 'Tinjure', value: 'about 2,870 m' },
        { label: 'Best known for', value: 'Lali Gurans (rhododendron) forests' },
      ],
    },
    {
      type: 'gallery',
      images: [
        {
          src: photo('tmj-rest-grass'),
          alt: 'Sandesh in a puffer jacket and sunglasses lying on the grass',
          caption: 'A short rest on the grass.',
        },
        {
          src: photo('tmj-berries-pond-sign'),
          alt: 'A hand full of small red wild berries in front of a pond sign',
          caption: 'Wild berries by the pond.',
        },
      ],
    },

    { type: 'heading', text: 'What the people of Tinjure told us' },
    'Tinjure used to be a favourite route for trekkers heading to Kanchenjunga Base Camp. It was a good, lively village.',
    'But the locals told us it has been getting smaller. Because of a lack of proper education and political instability, the road never became what it should be. And the biggest problem of all is water. Without enough water, people have been leaving.',
    'We sat with them and talked for a long time: old stories from inside the village, its main problems, and what could fix them. In short, we had a great time with the locals.',
    {
      type: 'note',
      label: 'What I took home',
      text: 'A place can be beautiful and still struggle. Roads, water and schools decide whether a village grows or empties out.',
    },

    { type: 'heading', text: 'Why TMJ is a gem of Nepal' },
    'The Tinjure–Milke–Jaljale area spreads across Terhathum, Sankhuwasabha and Taplejung. It was declared a Rhododendron Conservation Area in 1998. Tinjure alone has up to 25 kinds of rhododendron. That is a lot of Lali Gurans, our national flower.',
    {
      type: 'image',
      src: rhododendronHills,
      alt: 'Red rhododendrons in bloom in a green forest, with a cloudy hill behind',
      caption: 'Lali Gurans in bloom on the way.',
    },
    'We were short on time and the weather did not open up properly, so we could not catch the big mountain views. Still, the clouds gave us a little gift in the evening.',
    {
      type: 'image',
      src: photo('tmj-sunset-flower'),
      alt: 'Sandesh holding a red rhododendron flower at sunset, with his bike and a power tower behind',
      caption: 'Evening, with a Lali Gurans in hand.',
    },
    'We Nepali can proudly say that TMJ is one of the gems of Nepal. Everyone must experience these places, for at least a few days.',

    { type: 'heading', text: 'Going to Gufa Pokhari yourself' },
    'Gufa Pokhari is a small holy lake at about 2,890 m on the Milke Danda ridge, right where Sankhuwasabha meets Terhathum. Hindus, Kirati people and Buddhists all treat it as sacred. Locals say it grants wishes.',
    {
      type: 'facts',
      items: [
        { label: 'Road', value: 'Dharan → Bhedetar → Dhankuta → Hile → Basantapur → Gufa Pokhari' },
        { label: 'Dharan to the lake', value: 'About 129 km. Google Maps says 4.5 hours, but give it more' },
        { label: 'Last part', value: 'A rough dirt road after Basantapur. Bikes and jeeps make it' },
        { label: 'Plan for', value: 'At least 2 days and 1 night from Dharan' },
      ],
    },
    {
      type: 'list',
      items: [
        'Rhododendrons: about 28 of Nepal’s 32 kinds grow along this ridge. Mid-March to early May is when the forest turns red and pink.',
        'Clear views: October to November is best. On a good day you can see Makalu and Kanchenjunga.',
        'Snow: come in winter (December to February) if you want to play in snow. Nights are freezing.',
        'Sunrise: walk up Menchhayem hill, about half an hour from the lake, to watch the sun come up over the clouds.',
        'Caves: there are small meditation caves above the lake. Ask a local to show you, they are easy to miss.',
      ],
    },
    {
      type: 'note',
      label: 'Before you ride up',
      text: 'Take out cash in Dharan or Hile, because there are no ATMs further up. The last part of the road is rough but bikes make it. Lodges by the lake are simple teahouses. Bring warm layers, the wind up there is strong. And please don’t swim in the lake or leave rubbish, it is a holy place.',
    },

    {
      type: 'route',
      title: 'The route',
      stops: [
        { name: 'Dharan' },
        { name: 'Bhedetar' },
        { name: 'Dhankuta' },
        { name: 'Gufa Pokhari', note: 'night stop', place: 'Guphapokhari, Sankhuwasabha, Nepal' },
        { name: 'Tinjure', place: 'Tinjure, Terhathum, Nepal' },
      ],
      summary: 'Dharan to Gufa Pokhari is about 129 km. Google Maps says 4 hr 26 min, but the last part is rough, so plan for longer.',
      image: photo('tmj-route-map'),
      imageAlt: 'Google Maps route from Dharan through Bhedetar, Dhankuta and Myanglung up to Guphapokhari, 129 km, 4 hr 26 min',
      imageCredit: 'Map: Google Maps',
    },
  ],
}
