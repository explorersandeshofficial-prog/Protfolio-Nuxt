import { photo } from '../../photo'
import kanchenjungaTrailRest from '~/assests/images/web/blog/kanchenjunga-trail-rest.jpg'

export default {
  slug: 'kanchenjunga-south-packing-list',
  title: 'What to pack for Kanchenjunga South Base Camp',
  date: '2026-12-13',
  readTime: '3 min read',
  excerpt:
    'Cold mornings at Oktang, a full day of rain and arrivals after dark. Here is what we actually needed on the trail.',
  image: kanchenjungaTrailRest,
  imageAlt: 'Sandesh lying on the grass beside the trail with his backpack and trekking poles',
  body: [
    'Our nine days to Oktang View Point and back had a bit of everything: long walking days, freezing mornings, one very rainy day, and more than one arrival after dark. This list comes from that trip.',
    {
      type: 'note',
      label: 'Permits first',
      text: 'Kanchenjunga is a restricted area. The permit rules are different for Nepali and foreign trekkers, and they changed in 2026. Check the latest rules with a registered trekking agency before you go.',
    },

    { type: 'heading', text: 'Clothes' },
    {
      type: 'list',
      items: [
        'A warm down jacket. Oktang is cold even on a sunny day.',
        'A rain jacket and a rain cover for your bag. Our Thursday walk back was rain all day.',
        'Base layers, a fleece, warm gloves and a woolly hat.',
        'Good trekking shoes that are already broken in, plus light sandals for the evenings.',
        'A sun hat and sunglasses. The sun is strong up high.',
      ],
    },

    { type: 'heading', text: 'On the trail' },
    {
      type: 'list',
      items: [
        'A headlamp. We reached Yampudin and Cheram after dark.',
        'Trekking poles. Your knees will need them on the way down.',
        'A water bottle and a way to clean water, like purification tablets.',
        'Snacks for the long days: nuts, dry fruit, chocolate.',
        'A small first aid kit, with blister plasters and your own medicines.',
      ],
    },

    { type: 'heading', text: 'Other things' },
    {
      type: 'list',
      items: [
        'Enough cash. Don’t count on finding an ATM once you leave the towns.',
        'A power bank. Charging can be limited in the higher villages.',
        'Toothbrush and basic toiletries. (Brushing next to a mountain river is a highlight, trust me.)',
        'A phone or camera with space for timelapses. You will want them.',
      ],
    },
    {
      type: 'image',
      src: photo('kanchenjunga-river-brush'),
      alt: 'A hand holding a toothbrush and toothpaste in front of a rushing river',
      caption: 'Best bathroom view ever.',
    },
    { type: 'link', to: '/blogs/kanchenjunga-south-base-camp-trek-itinerary', text: 'See our day-by-day itinerary' },
  ],
}
