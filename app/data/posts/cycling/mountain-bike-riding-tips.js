import { photo } from '../../photo'

export default {
  slug: 'mountain-bike-riding-tips',
  title: 'Mountain bike riding tips I wish I knew earlier',
  date: '2026-12-14',
  readTime: '6 min read',
  excerpt:
    'Bike setup, body position, climbing, going downhill, braking and what to carry. Simple tips from our hill rides to Darjeeling, Kanyam and Yelbong.',
  image: photo('pemling-hairpin-bend'),
  imageAlt: 'Two cyclists riding round a sharp hairpin bend on a mountain road',
  body: [
    'After riding up to Darjeeling, Kanyam and Yelbong, I have learned a few things about mountain bikes. Some from friends, some from reading, and some the hard way. Here they are, in simple words.',

    { type: 'heading', text: '1. Set up your bike first' },
    'A bike that fits you is easier, safer and kinder to your knees.',
    {
      type: 'list',
      items: [
        'Seat height: when the pedal is at the bottom, your leg should be almost straight, with a small bend in the knee.',
        'Tyre pressure: mountain bike tyres need less air than road tyres. Off-road, many riders start around 24 psi and change it from there, depending on their weight and tyres. On long tarmac roads, a little more air rolls easier.',
        'Brakes: squeeze both levers. They should feel firm and stop the wheel before the lever touches the handlebar.',
        'Gears and chain: the gears should change cleanly, and the chain should be clean and oiled.',
      ],
    },
    {
      type: 'image',
      src: photo('darjeeling-rental-shop'),
      alt: 'Two riders in red jerseys and helmets standing with mountain bikes outside a bike rental shop',
      caption: 'Even a rented bike needs a quick check before you leave the shop.',
    },

    { type: 'heading', text: '2. Learn the ready position' },
    'Body position is probably the biggest key to riding a mountain bike well. When the ground gets rough, get into the ready position:',
    {
      type: 'list',
      items: [
        'Stand up on the pedals, with both pedals level.',
        'Knees and elbows a little bent, loose like springs.',
        'Hips slightly back, and your chin roughly over the stem.',
        'Hands relaxed on the grips, one or two fingers on the brakes.',
        'Eyes up, looking ahead, not at your front wheel.',
      ],
    },
    {
      type: 'note',
      label: 'Remember',
      text: 'The bike goes where you look. Look at the line you want to ride, not at the rock or hole you want to avoid.',
    },

    { type: 'heading', text: '3. Climbing' },
    {
      type: 'list',
      items: [
        'Change to an easy gear before the climb starts, not halfway up. Changing gear under heavy load is hard on the chain.',
        'Keep a steady pace you can hold. A long hill is not a race.',
        'Stay seated most of the time. It saves energy and keeps grip on the back wheel.',
        'On steep parts, lean your chest forward and down a bit so the front wheel doesn’t lift.',
        'Breathe, take small breaks, and don’t be shy to push the bike for a while.',
      ],
    },
    {
      type: 'image',
      src: photo('yelbong-climb-view'),
      alt: 'A cyclist riding up a mountain road with the plains far below',
      caption: 'Climbing up to Yelbong. Low gear, slow and steady.',
    },

    { type: 'heading', text: '4. Going downhill' },
    {
      type: 'list',
      items: [
        'Stand up in the ready position. Don’t sit on the seat on rough downhills.',
        'Move your hips back and keep your knees bent.',
        'Drop your heels a little. This keeps your feet on the pedals and helps you handle bumps and braking.',
        'If your seat goes down, drop it a few centimetres. It gives you more room to move.',
        'Look far ahead, so you have time to see bends, stones and traffic.',
      ],
    },

    { type: 'heading', text: '5. Braking' },
    {
      type: 'list',
      items: [
        'Use both brakes. The front brake stops you more, but squeeze it smoothly. Never grab it hard.',
        'Brake before a bend or a rough patch, then let go and roll through it.',
        'When you brake hard, push your weight back and down into the bike.',
        'On long downhills, brake on and off. Holding the brakes all the time makes them very hot.',
        'Wet roads need more distance to stop. Go slower in the rain.',
      ],
    },

    { type: 'heading', text: '6. Turning' },
    {
      type: 'list',
      items: [
        'Slow down before the turn, not in it.',
        'Look through the turn to where you want to come out.',
        'Lean the bike more than your body, and push your weight into the outside pedal.',
        'On hill roads, stay on your side. Jeeps and trucks cut corners.',
      ],
    },

    { type: 'heading', text: '7. What to carry' },
    {
      type: 'list',
      items: [
        'A helmet, always. Gloves too.',
        'Two bottles of water and some snacks like bananas, biscuits or chocolate.',
        'A spare tube, tyre levers, a small pump and a multi-tool.',
        'Front and back lights if you ride early or late.',
        'A light jacket. The hills get cold fast.',
        'Your ID, some cash and a charged phone.',
      ],
    },

    { type: 'heading', text: '8. Look after yourself' },
    {
      type: 'list',
      items: [
        'Eat before you feel hungry, and drink before you feel thirsty.',
        'Start early, so you never have to rush.',
        'Ride with friends and tell someone at home your plan.',
        'Practise the basics, like braking, the ready position and turning, in an empty ground before a big ride.',
        'Be kind on the trail. Say hello to villagers, give way to walkers, and carry your rubbish home.',
      ],
    },
    {
      type: 'note',
      label: 'Sources',
      text: 'Some of these tips come from REI’s mountain biking guides, road.cc, Flow Mountain Bike and BikeRadar. The rest is from our own rides.',
    },
    { type: 'link', to: '/blogs/siliguri-kurseong-darjeeling-cycling', text: 'Read our Darjeeling ride' },
    { type: 'link', to: '/blogs/birtamod-to-kanyam-cycling-day-trip', text: 'Read our Kanyam ride' },
  ],
}
