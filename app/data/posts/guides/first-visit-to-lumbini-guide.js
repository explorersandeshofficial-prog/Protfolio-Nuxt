import { photo } from '../../photo'

export default {
  slug: 'first-visit-to-lumbini-guide',
  title: 'A first visit to Lumbini and Kapilvastu: what to know',
  date: '2026-12-13',
  readTime: '6 min read',
  excerpt:
    'Where the Buddha was born, where he grew up, and the old sites in between. What to see, in what order, from someone who just went for the first time.',
  image: photo('ride-mayadevi-friends'),
  imageAlt: 'Sandesh in a Dhaka topi standing barefoot with a friend in front of the Maya Devi Temple',
  body: [
    'I visited Lumbini for the first time on my ride from Itahari. It is bigger and calmer than I expected. Here is what I wish I had known before going.',

    { type: 'heading', text: 'What Lumbini is' },
    'Lumbini is the birthplace of Siddhartha Gautama, the Buddha. It has been a UNESCO World Heritage Site since 1997.',
    'The story in short: Queen Maya Devi of Kapilvastu was on her way to her mother’s home in Devdaha. In the sal grove of Lumbini she bathed in a pond, held the branch of a tree, and gave birth to the prince. It was the full moon of Baisakh.',
    'The whole area follows a master plan by the Japanese architect Kenzo Tange, approved in 1978. It has three parts:',
    {
      type: 'list',
      items: [
        'The Sacred Garden: the Maya Devi Temple, the Ashoka Pillar and the old brick ruins. This is the heart of Lumbini.',
        'The Monastic Zone: monasteries built by different countries. The east side is for the Theravada tradition, and the west side for Mahayana and Vajrayana.',
        'New Lumbini Village: where the visitor facilities are.',
      ],
    },

    { type: 'heading', text: 'Don’t miss' },
    {
      type: 'list',
      items: [
        'The Maya Devi Temple, built over the spot where the Buddha is believed to have been born. Inside, deep down, is the marker stone that shows the exact spot, and an old stone carving of Maya Devi holding the tree branch.',
        'The Ashoka Pillar, put up by Emperor Ashoka. Its inscription is the proof that this is the Buddha’s birthplace. It says the king came here himself, and that because the Buddha was born here, the village tax was cut to one eighth.',
        'The Puskarini, the holy pond next to the temple where Maya Devi bathed before the birth.',
        'A few of the monasteries in the Monastic Zone. Each one looks like it came from a different country, because it did.',
        'The Lumbini Gate at night, when it is lit up in green and gold.',
      ],
    },

    { type: 'heading', text: 'Tips from my visit' },
    {
      type: 'list',
      items: [
        'Go early. We were there before 8 AM. It was misty, quiet and cool, and there were very few people.',
        'Wear shoes that are easy to take off. You go barefoot near the temple.',
        'The area is big. Hire a bicycle or an e-rickshaw for the Monastic Zone instead of walking it all.',
        'Keep your voice low and dress simply. People come here to pray and meditate.',
        'Sit for ten minutes under a tree near the temple. Honestly, it was the best part of my visit.',
      ],
    },
    {
      type: 'image',
      src: photo('ride-mayadevi-meditate'),
      alt: 'A silhouette of Sandesh meditating between two trees, with the white Maya Devi Temple behind',
      caption: 'Ten quiet minutes in front of the Maya Devi Temple.',
    },

    { type: 'heading', text: 'Don’t stop at Lumbini: go to Kapilvastu' },
    'Lumbini is where the Buddha was born. Kapilvastu is where he grew up. Most visitors skip it, and that is a mistake. It is only about 27 km west, under an hour by bike, and it is very calm. Some days you will have the whole place to yourself.',
    'The sites are spread around Taulihawa, the main town of Kapilvastu district. We did Kudan first and then Tilaurakot, which is an easy order because Kudan is on the south side of town:',
    {
      type: 'list',
      items: [
        'Tilaurakot (about 3 km from Taulihawa): the old capital of the Shakya kingdom, where Prince Siddhartha lived for 29 years. You can walk on the brick walls and gates of the palace. The east gate is said to be the one he left from when he gave up his life as a prince. The Kapilvastu Museum is next to it.',
        'Kudan (about 2.5 km south of Taulihawa): where his father, King Suddhodana, met the Buddha for the first time after his enlightenment.',
        'Gotihawa (about 4 km from Taulihawa): linked to Krakuchhanda, a Buddha before ours. Emperor Ashoka put up a pillar here too. Only the lower part is left.',
        'Niglihawa (about 7 km north of Taulihawa): the birthplace of Kanakamuni Buddha, with an Ashoka pillar broken into two pieces.',
        'Sagarhawa (about 9 km north of Taulihawa): beside a long lake, where the Shakyas were killed by King Virudhaka. Their people later built stupas here in their memory.',
      ],
    },
    {
      type: 'image',
      src: photo('ride-tilaurakot-ruins'),
      alt: 'Low brick foundations of the old palace in green grass, with big trees behind, at Tilaurakot',
      caption: 'Kapilvastu Durbar at Tilaurakot. The palace where Siddhartha grew up.',
    },
    {
      type: 'note',
      label: 'Two Kapilvastus?',
      text: 'India also has a place called Kapilavastu, at Piprahwa in Uttar Pradesh, about 16 km away across the border. Some experts think the old city was there. Most agree it was Tilaurakot. Kapilvastu district sits right on the India border, and Krishnanagar is the main crossing, across from Barhni in India.',
    },

    { type: 'heading', text: 'More of Greater Lumbini' },
    'Lumbini, Kapilvastu, Devdaha and Ramagrama together are called Greater Lumbini. If you have one more day:',
    {
      type: 'list',
      items: [
        'Devdaha (Rupandehi): the old capital of the Koliya kingdom and the home town of Maya Devi, and of Yasodhara, the Buddha’s wife.',
        'Ramagrama (Nawalparasi): after the Buddha died, his relics were split into eight parts. The Koliyas built a stupa here for their part. It is said to be the only one of those eight stupas that was never opened.',
      ],
    },
    {
      type: 'note',
      label: 'A simple plan',
      text: 'Day 1: Lumbini early in the morning, Sacred Garden and a few monasteries. Afternoon: ride to Kapilvastu for Kudan and Tilaurakot. Day 2: Devdaha or Ramagrama on your way out east.',
    },

    {
      type: 'route',
      title: 'Lumbini to Kapilvastu',
      stops: [
        { name: 'Lumbini', place: 'Maya Devi Temple, Lumbini, Nepal' },
        { name: 'Kudan', place: 'Kudan, Kapilvastu, Nepal' },
        { name: 'Tilaurakot', place: 'Tilaurakot, Kapilvastu, Nepal' },
      ],
      summary: 'About 27 km from Lumbini to Tilaurakot. Kudan is on the way, just south of Taulihawa.',
    },
    { type: 'link', to: '/blogs/itahari-to-lumbini-chitwan-janakpur-ride', text: 'Read the full ride to Lumbini and Kapilvastu' },
  ],
}
