import { photo } from '../../photo'

export default {
  slug: 'one-day-in-janakpur-guide',
  title: 'One day in Janakpur: temples, ponds and a railway',
  date: '2026-12-13',
  readTime: '3 min read',
  excerpt:
    'Janaki Mandir in the morning, Dhanushadham before lunch and a walk on the old railway. A simple plan for one day in Janakpur.',
  image: photo('ride-janaki-mandir'),
  imageAlt: 'The white, many-domed Janaki Mandir with visitors in the courtyard',
  body: [
    'Janakpur is the city of Sita, and it is full of temples and ponds. We had one morning there on our ride, and this is how I would plan a day.',

    { type: 'heading', text: 'Morning: Janaki Mandir' },
    'Start at Janaki Mandir, the temple of Sita. It was built in 1910 by Queen Vrisha Bhanu of Tikamgarh, and mixes Mughal and Rajput styles. People also call it the Nau Lakha Mandir, after the nine lakh it is said to have cost.',
    'Go early, when the courtyard is calm. Come back after dark too, because the temple is lit up at night.',

    { type: 'heading', text: 'Around the temple' },
    {
      type: 'list',
      items: [
        'Ram Mandir: the temple of Lord Ram, a short walk away.',
        'Vivah Mandap: where the wedding of Ram and Sita is acted out every year during Vivah Panchami, in November or early December. Janakpur is at its busiest then.',
        'The ponds: Janakpur has many sacred ponds. Ganga Sagar and Dhanush Sagar are close to the temple.',
        'Mithila art: look for the bright Mithila paintings on walls and in shops.',
      ],
    },

    { type: 'heading', text: 'Late morning: the railway' },
    'Janakpur has one of the very few railways in Nepal, running to Jaynagar across the border in India. Even if you don’t take the train, the old Janakpurdham station is a fun stop for photos.',
    {
      type: 'image',
      src: photo('ride-janakpur-tracks'),
      alt: 'Sandesh standing on a railway track with his arms open on a misty morning',
      caption: 'Janakpurdham station. Check for trains first!',
    },

    { type: 'heading', text: 'Afternoon: Dhanushadham' },
    'Dhanushadham is about 20 km north of Janakpur. It is believed to be where a piece of Lord Shiva’s bow fell when Lord Ram broke it at Sita’s swayamvara. Buses go there from Janakpur, or you can ride.',
    {
      type: 'note',
      label: 'Riding east from here?',
      text: 'On the way back towards Itahari, stop at Koshi Tappu Wildlife Reserve for the evening. We saw a nilgai there just before sunset.',
    },

    {
      type: 'route',
      title: 'The day',
      stops: [
        { name: 'Janaki Mandir', place: 'Janaki Mandir, Janakpur, Nepal' },
        { name: 'Railway station', place: 'Janakpurdham Railway Station, Nepal' },
        { name: 'Dhanushadham', place: 'Dhanushadham, Dhanusha, Nepal' },
      ],
      summary: 'Dhanushadham is about 20 km north of Janakpur.',
    },
    { type: 'link', to: '/blogs/itahari-to-lumbini-chitwan-janakpur-ride', text: 'Read the full ride through Janakpur' },
  ],
}
