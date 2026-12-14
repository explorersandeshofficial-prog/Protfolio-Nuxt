import { photo } from '../../photo'

export default {
  slug: 'how-i-stay-fit-my-normal-days',
  title: 'How I stay fit: my normal days and my days out',
  date: '2026-12-14',
  readTime: '5 min read',
  excerpt:
    'Gym, work, family time and writing on normal days. Futsal, hikes, treks, rides and friends when I get the chance. This is how I keep my body and mind in shape.',
  image: photo('fitness-pokhara-football'),
  imageAlt: 'Young men playing football on a green ground in Pokhara, with a big tree and green hills behind',
  imageCredit: 'Sergey Ashmarin, CC BY-SA 3.0, via Wikimedia Commons',
  imageCreditLink: 'https://commons.wikimedia.org/wiki/File:Football_-_Pokhara,_Nepal_-_panoramio.jpg',
  body: [
    'People sometimes ask me how I stay fit while working a full-time job. The honest answer: I don’t do anything special. I just keep moving, a little every day, and I say yes when friends call me out for a game, a hike or a ride.',
    'Staying fit is not only about the body for me. Time with family, time alone, and writing things down keep my head clear too. So this post is about both.',
    {
      type: 'note',
      label: 'About the photos',
      text: 'Most photos in this Fitness section are free photos from Wikimedia Commons, not my own. The names of the people who took them are under each photo. I will swap in my own photos soon.',
    },

    { type: 'heading', text: 'My normal day' },
    'Most of my days look like this. Nothing fancy, but it works.',
    {
      type: 'facts',
      items: [
        { label: 'Gym', value: 'Most days of the week' },
        { label: 'Work', value: 'Full working day' },
        { label: 'Family', value: 'Meals and talks at home' },
        { label: 'Personal time', value: 'Rest, music, reading, quiet time' },
        { label: 'Writing', value: 'Blog posts like this one' },
        { label: 'Notes', value: 'Ideas, plans and what I learned' },
      ],
    },

    { type: 'heading', text: '1. Go to the gym' },
    'The gym is the base of everything else. Strong legs help me on hills and treks, a strong core helps on the futsal court, and lifting makes my whole body feel ready for the day.',
    'I keep it simple: warm up, lift with good form, add a little weight over time, and stretch at the end.',
    {
      type: 'image',
      src: photo('fitness-dumbbell'),
      alt: 'A person in workout clothes holding a red dumbbell towards the camera',
      caption: 'Small weights, done every day, add up.',
      credit: 'Shixart1985, CC BY 2.0, via Wikimedia Commons',
      creditLink: 'https://commons.wikimedia.org/wiki/File:Fitness_enthusiast_lifts_vibrant_dumbbell_during_home_workout.jpg',
    },
    { type: 'link', to: '/blogs/my-simple-gym-routine', text: 'Read my simple gym routine' },

    { type: 'heading', text: '2. Go to work' },
    'Work takes most of my day. A lot of it is sitting at a desk, so I try not to sit for hours without a break. I stand up, walk around, drink water and take the stairs when I can. Small things, but they matter when you sit all day.',

    { type: 'heading', text: '3. Spend time with family' },
    'Eating together and talking with my family is the best part of the day. It keeps me calm and happy, and a happy mind makes it easier to keep good habits. Home food also helps a lot more than any diet plan.',

    { type: 'heading', text: '4. Spend personal time' },
    'I also keep a little time just for myself. Some days that is music, some days a book, some days just doing nothing. Rest is part of being fit. Without it, the body and the mind both get tired.',

    { type: 'heading', text: '5. Write blogs and make notes' },
    'Writing is how I remember things. After a ride, a trek or even a normal day, I make short notes: where I went, what I learned, what I want to try next. Some of those notes later become posts on this blog. Writing things down also helps me plan my week and keep my goals in front of me.',

    { type: 'heading', text: 'Now and then' },
    'These are not every day, but they are the things I look forward to the most.',
    {
      type: 'facts',
      items: [
        { label: 'Futsal', value: 'These days, with friends' },
        { label: 'Hiking', value: 'Day hikes around Jhapa and Ilam' },
        { label: 'Trekking', value: 'Sometimes, for longer trips' },
        { label: 'Cycling', value: 'Long rides into the hills' },
        { label: 'Friends', value: 'Meeting up whenever we can' },
      ],
    },

    { type: 'heading', text: '6. Play futsal' },
    'These days I play futsal with friends. It is fast, fun and tiring in the best way. One game and you have done your running, sprinting and turning for the day without even noticing.',
    {
      type: 'image',
      src: photo('fitness-futsal-tackle'),
      alt: 'Two futsal players going for the ball on an indoor court, one in a white kit and one in an orange bib',
      caption: 'Futsal is short sprints, quick turns and a lot of laughing.',
      credit: 'U.S. Navy photo by Petty Officer 1st Class Josh Huebner, public domain, via Wikimedia Commons',
      creditLink: 'https://commons.wikimedia.org/wiki/File:Futsal_DVIDS249733.jpg',
    },
    { type: 'link', to: '/blogs/futsal-these-days', text: 'Read why I play futsal these days' },

    { type: 'heading', text: '7. Go on a hike, sometimes a trek' },
    'A hike is my favourite way to spend a free day. From Surunga, the hills of Ilam are close, so a day out on a trail is easy to plan. Sometimes, when I have more days, I go on a proper trek, like the one to Kanchenjunga South.',
    {
      type: 'image',
      src: photo('kanchenjunga-oktang'),
      alt: 'Sandesh with arms open, standing on a rock and facing the snowy Kanchenjunga wall at Oktang',
      caption: 'Oktang View Point on the Kanchenjunga South trek. Every gym day was worth it here.',
    },
    { type: 'link', to: '/blogs/hiking-and-trekking-to-stay-fit', text: 'Read how hiking and trekking keep me fit' },

    { type: 'heading', text: '8. Ride my bike' },
    'Cycling has its own section on this blog, because I love it that much. Long rides to Darjeeling, Kanyam and Yelbong built more stamina in me than anything else.',
    {
      type: 'image',
      src: photo('darjeeling-bikes-blue-sky'),
      alt: 'Two bikes with flags parked on a wall, against a huge blue sky and blue hills',
      caption: 'On the way to Darjeeling.',
    },
    { type: 'link', to: '/blogs?topic=Cycling', text: 'See all my cycling posts' },

    { type: 'heading', text: '9. Meet friends' },
    'Most of my hikes, rides and games started with a friend saying “let’s go”. Friends keep me going on the days I feel lazy. And a cup of tea together after a hard game or a long ride is the best reward.',

    { type: 'heading', text: 'A few more small habits' },
    'These are small, but I try to keep them:',
    {
      type: 'list',
      items: [
        'Walk when the place is close. Leave the bike or the scooter at home for short trips.',
        'Stretch for five to ten minutes after the gym or a game.',
        'Drink enough water, more on hot Jhapa days.',
        'Eat simple home food: dal, rice, vegetables, eggs, fruit. Less junk food and fewer sugary drinks.',
        'Sleep seven to eight hours. Late nights make the next workout feel twice as hard.',
        'Keep the phone away for a while before sleep.',
      ],
    },
    {
      type: 'image',
      src: photo('fitness-stretching'),
      alt: 'A man stretching his leg on an empty road under a bright white sky',
      caption: 'A few minutes of stretching after a workout.',
      credit: 'Abigail Keenan, CC0, via Wikimedia Commons',
      creditLink: 'https://commons.wikimedia.org/wiki/File:Stretching_before_a_run_(Unsplash).jpg',
    },
    {
      type: 'note',
      label: 'How much is enough?',
      text: 'The World Health Organization says adults should get at least 150 to 300 minutes of moderate activity a week (or 75 to 150 minutes of hard activity), plus muscle training on two or more days. The gym, one futsal game and a weekend hike cover that easily.',
    },

    { type: 'heading', text: 'The simple idea' },
    'Move a little every day. Say yes to friends and the outdoors. Rest well, eat simple, and write down what you learn. That is all I do, and it keeps me fit and happy.',
  ],
}
