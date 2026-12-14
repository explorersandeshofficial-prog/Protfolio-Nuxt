import { photo } from '../../photo'

export default {
  slug: 'birtamod-to-kanyam-cycling-day-trip',
  title: 'Birtamod to Kanyam by bicycle: out at 3 AM, home by evening',
  date: '2026-12-14',
  readTime: '4 min read',
  excerpt:
    'About two years back we left Birtamod at 3 in the morning, climbed all the way up to the tea gardens of Kanyam, chilled there and rode home by evening.',
  image: photo('kanyam-tea-garden-path'),
  imageAlt: 'A narrow path winding through rows of green tea bushes on rolling hills at Kanyam, under a cloudy sky',
  imageCredit: 'Robic Upadhayay, CC BY-SA 4.0, via Wikimedia Commons',
  imageCreditLink: 'https://commons.wikimedia.org/wiki/File:Kanyam_Tea_Garden,_Illam.jpg',
  body: [
    'About two years back, we went to Kanyam on our bicycles. It was really awesome.',
    'We left Birtamod at around 3 AM in the morning, rode up into the hills, chilled at Kanyam, and came back home in the evening. All in one day.',
    {
      type: 'facts',
      items: [
        { label: 'When', value: 'About two years ago' },
        { label: 'Start', value: 'Birtamod, Jhapa, at about 3 AM' },
        { label: 'Back home', value: 'Evening, the same day' },
        { label: 'Kanyam height', value: 'About 1,570 m (5,150 ft)' },
        { label: 'Type', value: 'Day trip, up and back' },
        { label: 'Best part', value: 'Tea gardens and cool air at the top' },
      ],
    },

    { type: 'heading', text: 'What is Kanyam?' },
    'Kanyam is a small town in Ilam District, in Koshi Province of eastern Nepal. It is famous for its green tea gardens and picnic spots. Some people call it the queen of eastern Nepal.',
    'It sits at about 1,570 m. Birtamod, down in the plains of Jhapa, is only around 100 m high. So almost the whole ride up is a climb.',
    {
      type: 'image',
      src: photo('kanyam-tea-road'),
      alt: 'A road curving through the green tea hills of Kanyam, with people on wooden steps and a motorbike on the road',
      caption: 'The road through the tea hills of Kanyam.',
      credit: 'Rajivkilanashrestha, CC BY-SA 4.0, via Wikimedia Commons',
      creditLink: 'https://commons.wikimedia.org/wiki/File:Kanyam_tea_plantations_2016.jpg',
    },

    'The climb up from Jhapa feels a lot like this: road after road of bends, one pedal at a time.',
    {
      type: 'gallery',
      images: [
        {
          src: photo('hill-cycling-winding-road'),
          alt: 'Two cyclists far below on a winding mountain road with green bushes on the hillside',
          caption: 'Bend after bend on the way up.',
          credit: 'Diego Marín on Unsplash',
          creditLink: 'https://unsplash.com/photos/cyclists-navigate-a-winding-mountain-road-with-green-vegetation--zm3q8Hcz30',
        },
        {
          src: photo('hill-cycling-mountain-trail'),
          alt: 'A mountain biker riding over rocks and grass on a hillside, with big hills behind',
          caption: 'Up in the hills, the fun begins.',
          credit: 'Sebastian Marx on Unsplash',
          creditLink: 'https://unsplash.com/photos/person-cycling-on-green-mountain-lFa5i-P7img',
        },
      ],
    },

    { type: 'heading', text: 'Why leave at 3 AM?' },
    'Leaving that early felt crazy, but it was the best part of the plan.',
    {
      type: 'list',
      items: [
        'The road is empty, so the plains part goes fast.',
        'You do most of the climb in the cool morning, before the sun gets hot.',
        'You reach Kanyam with plenty of time to rest, eat and enjoy.',
        'You still get home before dark.',
      ],
    },
    {
      type: 'note',
      label: 'Riding in the dark',
      text: 'If you start before sunrise, use a bright front light and a red back light, and wear something that reflects light. Ride together, one behind the other.',
    },

    { type: 'heading', text: 'Chilling at the top' },
    'At Kanyam we just took it easy. Walked around the tea gardens, had tea and food, took photos and let the legs rest before the ride back.',
    'Coming back down is the reward. But it is a long downhill, so we went slow on the bends and kept checking our brakes.',
    {
      type: 'image',
      src: photo('kanyam-evening-clouds'),
      alt: 'Clouds rolling over the dark green tea hills of Kanyam in the blue evening light',
      caption: 'Evening clouds over the tea gardens of Kanyam.',
      credit: 'Hari gurung77, CC BY-SA 4.0, via Wikimedia Commons',
      creditLink: 'https://commons.wikimedia.org/wiki/File:An_evening_at_tea_garden_of_kanyam.jpg',
    },

    { type: 'heading', text: 'Tips for this ride' },
    {
      type: 'list',
      items: [
        'Start very early. It really helps.',
        'Carry at least two bottles of water and some snacks.',
        'Use low gears on the climb and keep a steady pace.',
        'Take a light jacket. Kanyam is much cooler than Jhapa.',
        'Plan to be back on the plains before it gets dark.',
      ],
    },
    {
      type: 'note',
      label: 'About the photos',
      text: 'We didn’t keep good photos from this ride, so the photos here are free photos from the internet: Kanyam tea gardens from Wikimedia Commons, and hill cycling photos from Unsplash. Thanks to the photographers.',
    },

    {
      type: 'route',
      title: 'The route',
      stops: [
        { name: 'Birtamod', note: 'start, 3 AM', place: 'Birtamod, Jhapa, Nepal' },
        { name: 'Kanyam', place: 'Kanyam, Ilam, Nepal' },
      ],
      summary: 'Up in the morning, back down to Birtamod the same evening.',
    },
    { type: 'link', to: '/blogs/mountain-bike-riding-tips', text: 'My mountain bike riding tips' },
  ],
}
