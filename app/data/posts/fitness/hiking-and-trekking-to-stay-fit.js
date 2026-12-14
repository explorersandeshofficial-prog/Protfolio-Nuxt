import { photo } from '../../photo'

export default {
  slug: 'hiking-and-trekking-to-stay-fit',
  title: 'Hiking and trekking: the fun way I stay fit',
  date: '2026-12-14',
  readTime: '5 min read',
  excerpt:
    'Day hikes in the hills near Jhapa, and sometimes a long trek like Kanchenjunga South. Why walking uphill is great exercise, how I get ready for a trek, and tips for the trail.',
  image: photo('kanchenjunga-oktang'),
  imageAlt: 'Sandesh with arms open, standing on a rock and facing the snowy Kanchenjunga wall at Oktang',
  body: [
    'Some people run on a machine at the gym. I would rather walk up a hill. Hiking is exercise that doesn’t feel like exercise, because you are busy looking at forests, tea gardens and mountains.',
    'I go on day hikes when I get a free day, and sometimes on a longer trek. Both keep me fit, and both give me a reason to keep training on normal days.',

    { type: 'heading', text: 'Hike or trek, what is the difference?' },
    {
      type: 'facts',
      items: [
        { label: 'Hike', value: 'A walk of a few hours, home the same day' },
        { label: 'Trek', value: 'Many days on foot, sleeping on the way' },
        { label: 'Near me', value: 'Ilam hills, an easy trip from Surunga' },
        { label: 'My big one', value: 'Kanchenjunga South, to Oktang' },
      ],
    },

    { type: 'heading', text: 'Why hiking is great exercise' },
    {
      type: 'list',
      items: [
        'Walking uphill works your legs, hips and heart, a lot like the stair machine, but with a view.',
        'Going downhill works the muscles that protect your knees.',
        'Rough trails make your ankles and balance stronger.',
        'Carrying a backpack makes your back and shoulders stronger too.',
        'Hours in fresh air and green forest clear your head like nothing else.',
      ],
    },
    {
      type: 'image',
      src: photo('rhododendron-hills'),
      alt: 'Red rhododendrons in bloom in a green forest, with a cloudy hill behind',
      caption: 'Rhododendron forest in the hills. The best kind of gym.',
    },

    { type: 'heading', text: 'How I get ready for a trek' },
    'A trek is many days of walking up and down, often with a bag. My normal routine is my training, but a few weeks before a trek I add a little more.',
    {
      type: 'list',
      items: [
        'Leg day at the gym: squats, lunges, step-ups and calf raises.',
        'Stairs: walk up and down stairs or a hill, slowly adding more.',
        'Walks with a backpack: carry a bag with some weight, a little more each week.',
        'Futsal and cycling: they build the heart and lungs you need on long climbs.',
        'Break in your shoes: walk in your trekking shoes before the trip, not on day one.',
        'Do a short hike or two first, to test your bag, shoes and legs.',
      ],
    },

    { type: 'heading', text: 'On the trail' },
    {
      type: 'list',
      items: [
        'Walk slowly and steadily. You should be able to talk while you walk.',
        'Drink water often and eat small snacks along the way.',
        'Use trekking poles on long downhills. They save your knees.',
        'Start early, so you reach your stop before the afternoon clouds and rain.',
        'Take short breaks, but don’t sit for too long or your legs go stiff.',
      ],
    },
    {
      type: 'image',
      src: photo('kanchenjunga-trail-rest'),
      alt: 'A trekker in a hat and jacket lying back on the grass with trekking poles, on a trail with forest behind',
      caption: 'A short rest on the Kanchenjunga trail. Rest is part of the plan.',
    },
    {
      type: 'note',
      label: 'Up high, go slow',
      text: 'Above about 2,500 m, the air gets thin. Go up slowly, take rest days, drink water and listen to your body. Headache, feeling sick or very tired can be signs of altitude sickness. If it gets worse, go down.',
    },

    { type: 'heading', text: 'Read my hikes and treks' },
    'Here are the trips that taught me all this:',
    { type: 'link', to: '/blogs/kanchenjunga-south-base-camp-trek-itinerary', text: 'My Kanchenjunga South trek, day by day' },
    { type: 'link', to: '/blogs/kanchenjunga-south-packing-list', text: 'What I packed for Kanchenjunga South' },
    { type: 'link', to: '/blogs/best-places-to-hike-around-jhapa', text: 'Best places to hike around Jhapa' },
    { type: 'link', to: '/blogs/tinjure-gufa-pokhari-tmj', text: 'Tinjure and Gufa Pokhari' },
    { type: 'link', to: '/blogs/how-i-stay-fit-my-normal-days', text: 'How I stay fit day to day' },
  ],
}
