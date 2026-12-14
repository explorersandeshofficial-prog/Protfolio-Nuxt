import { photo } from '../../photo'

export default {
  slug: 'long-ride-tips-before-you-go',
  title: 'Long ride tips I learned on the road',
  date: '2026-12-13',
  readTime: '5 min read',
  excerpt:
    'Check the bike, wear the right gear, skip night riding and leave early. Simple rules that make a long ride safe and actually fun.',
  image: photo('ride-janakpur-bike'),
  imageAlt: 'Sandesh in a helmet and riding jacket sitting on a black motorbike by the road in Janakpur',
  body: [
    'After riding from Itahari to Lumbini, Chitwan, Janakpur and back, here are the things I would tell any friend before a long ride. Some I learned the easy way. Some, not so easy.',

    { type: 'heading', text: '1. Check your bike before every ride' },
    'Not just before the trip. Before every ride. Our own trip got cut short because of the bike’s condition, so I take this one seriously now.',
    'A simple way to remember it is T-CLOCS, a check used by motorcycle safety trainers. It takes only a few minutes:',
    {
      type: 'list',
      items: [
        'T — Tyres and wheels: air pressure, cuts, worn tread, spokes.',
        'C — Controls: brakes, clutch, throttle and cables move smoothly.',
        'L — Lights: headlight, brake light, indicators and horn.',
        'O — Oil and fluids: engine oil, brake fluid, and look for leaks.',
        'C — Chassis: chain tension and oil, suspension, loose bolts.',
        'S — Stands: side stand and main stand spring back properly.',
      ],
    },

    { type: 'heading', text: '2. Invest in proper riding gear' },
    'Good gear is not for style. It is what stands between you and the road.',
    {
      type: 'list',
      items: [
        'Helmet: spend the most here. Get one with a good, clear visor, and as lightweight as possible. Your neck will thank you after 8 hours.',
        'Gloves: your hands are the first thing to hit the ground in a fall.',
        'Knee pads, and a riding jacket if you can.',
        'Glasses: polarized for bright sunlight. At night, clear or blue-cut glasses are optional, but never wear dark glasses or a tinted visor after sunset.',
      ],
    },

    { type: 'heading', text: '3. Try not to ride at night' },
    'At night you see less, and others see you less. Potholes, animals and unlit vehicles all appear late. Plan your day so you reach your stop before dark.',
    'If you have to ride at night, slow down and keep a much bigger gap to the vehicle in front. Safety manuals suggest at least four seconds.',

    { type: 'heading', text: '4. Don’t ride long, exhausting hours' },
    'Tiredness creeps up quietly. Road safety guides suggest a break about every two hours, or every 100 km. Get off the bike, stretch, and have a water break or a tea and coffee break.',
    'Drink water even if you are not thirsty. Dehydration is one of the quickest ways to get tired on a bike. Eat light snacks instead of a heavy meal before riding.',
    'Watch for the warning signs: drifting in your lane, missing a turn or a sign, or feeling restless and irritated. If you notice them, pull over and rest.',
    'And enjoy the ride. Visit places along the way. Even a short ride with good stops is better than a long one where you see nothing.',

    { type: 'heading', text: '5. Leave early, don’t ride fast' },
    {
      type: 'note',
      label: 'Remember',
      text: 'You reach faster when you leave the place earlier, not by riding very fast. Riding fast is unsafe.',
    },
    'This is exactly why we moved to Itahari the night before our Lumbini ride. An early start meant we could reach Lumbini in one day without rushing.',

    { type: 'heading', text: '6. When you ride, only ride' },
    'No phone, no music so loud you can’t hear a horn, no taking photos while moving. Stop the bike, then take the photo. The view will still be there.',

    {
      type: 'note',
      label: 'Sources',
      text: 'The T-CLOCS check comes from the Motorcycle Safety Foundation. The break and night riding advice comes from the New Zealand road code for riders and the Georgia motorcycle rider manual. The rest is from my own rides.',
    },
    { type: 'link', to: '/blogs/itahari-to-lumbini-chitwan-janakpur-ride', text: 'Read the ride that taught me these' },
  ],
}
