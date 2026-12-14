import { photo } from '../../photo'

export default {
  slug: 'varanasi-to-pokhara-when-plans-change',
  title: 'Varanasi to Pokhara: the trip that wrote its own script',
  date: '2026-12-13',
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

    {
      type: 'route',
      title: 'The route',
      stops: [
        { name: 'Surunga', note: 'home', place: 'Surunga, Jhapa, Nepal' },
        { name: 'Forbesganj', note: 'night, tea', place: 'Forbesganj, Bihar, India' },
        { name: 'Varanasi', note: 'by train', place: 'Varanasi, Uttar Pradesh, India' },
        { name: 'Pokhara', note: 'by bus', place: 'Pokhara, Nepal' },
        { name: 'Surunga', note: 'home', place: 'Surunga, Jhapa, Nepal' },
      ],
      summary: 'Train to Varanasi, bus to Pokhara. The Google Maps link shows the road route, so the train part will look different.',
    },
  ],
}
