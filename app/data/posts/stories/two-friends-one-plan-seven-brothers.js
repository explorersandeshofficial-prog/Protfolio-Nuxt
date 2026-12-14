import { photo } from '../../photo'
import kanchenjungaPointing from '~/assests/images/web/blog/kanchenjunga-pointing.jpg'

export default {
  slug: 'two-friends-one-plan-seven-brothers',
  title: 'Two friends, one plan, and seven brothers',
  date: '2026-12-13',
  readTime: '3 min read',
  excerpt:
    'A trip to Kanchenjunga South Base Camp planned by two friends turned into an adventure with seven brothers.',
  image: photo('kanchenjunga-trail-wednesday'),
  imageAlt: 'A trekker with a big backpack on a rocky trail, a snowy peak far behind',
  body: [
    'Two friends, one plan, and a journey we never expected! 🏔️❤️',
    'It all started with a simple plan between me and my friend. We headed from Birtamod towards Phidim, then continued our journey to Yampudin. Somewhere along the way, we met five more brothers who were heading to the same destination. What started with just two of us slowly turned into a group of seven.',
    'From Yampudin to Dhupee Danda, Amjeekhola, New Jhoreni, Torongden and Cheram, every day came with a new experience. We pushed ourselves through long trails, enjoyed local food, faced unpredictable weather and finally made our way to Yalung and Oktang View Point.',
    {
      type: 'image',
      src: kanchenjungaPointing,
      alt: 'Sandesh in a blue down jacket pointing at the snowy Kanchenjunga range from Oktang',
      caption: 'Oktang View Point. We made it.',
    },
    'The weather didn’t always go as planned, and sometimes we had to change our plans. But that’s part of the adventure, right? We walked, laughed, explored and captured as many beautiful moments as we could.',
    'On our way back, we returned through New Jhoreni, Amjeekhola and Dhupee Danda before finally reaching Yampudin. Instead of rushing straight back home, we took a day to rest and explore Yampudin.',
    'We photographed beautiful flowers and scenery, captured timelapses, explored the village, and even came across a house that was more than 80 years old. We also shared good moments with friends from different countries, enjoyed some local homemade products, did a little workout, and had plenty of fun together.',
    {
      type: 'gallery',
      images: [
        {
          src: photo('kanchenjunga-old-house'),
          alt: 'Sandesh in a Dhaka topi climbing a wooden ladder on an old white house',
          caption: 'The house that is more than 80 years old.',
        },
        {
          src: photo('kanchenjunga-tea-ramjer'),
          alt: 'A hand holding a steel cup of tea with snowy mountains behind',
          caption: 'Tea with a view, on the way up.',
        },
      ],
    },
    'And finally, on Saturday, it was time to head back home. A little tired, but with a camera full of pictures, a heart full of memories, and so many stories to tell.',
    'Funny how a trip planned by just two friends turned into an adventure with seven brothers. We came for the mountains, but the people and the little moments along the way made it even more special.',
    'Some journeys end, but the memories stay. ❤️',
    'Until next time, brothers! 🏔️',
    { type: 'link', to: '/blogs/kanchenjunga-south-base-camp-trek-itinerary', text: 'See the full day-by-day itinerary with times' },
  ],
}
