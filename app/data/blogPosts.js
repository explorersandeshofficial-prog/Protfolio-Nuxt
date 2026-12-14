// Sample blog posts. Replace these with your own stories whenever you like.
// Each post needs: slug (used in the address), title, date, topic, readTime,
// excerpt (one or two lines), image, imageAlt and body (a list of paragraphs).

import kanchenjungaLake from '~/assests/images/web/blog/mountain-trek.jpg'
import kanchenjungaOktang from '~/assests/images/web/blog/kanchenjunga-oktang.jpg'
import kanchenjungaPointing from '~/assests/images/web/blog/kanchenjunga-pointing.jpg'
import kanchenjungaTrailRest from '~/assests/images/web/blog/kanchenjunga-trail-rest.jpg'
import rhododendronHills from '~/assests/images/web/blog/rhododendron-hills.jpg'
import bikeRoad from '~/assests/images/web/blog/bike-road.jpg'
import trailDog from '~/assests/images/web/blog/trail-dog.jpg'
import rhinoJungle from '~/assests/images/web/blog/rhino-jungle.jpg'
import restBeforeClimb from '~/assests/images/web/blog/rest-before-climb.jpg'

// Any photo in app/assests/images/web/blog can be used with photo('file-name').
const blogPhotos = import.meta.glob('../assests/images/web/blog/*.jpg', { eager: true, import: 'default' })
function photo(name) {
  const src = blogPhotos[`../assests/images/web/blog/${name}.jpg`]
  if (!src) throw new Error(`Blog photo not found: ${name}.jpg`)
  return src
}

export const topics = ['Travel', 'Guides', 'Stories', 'Tech']

export const posts = [
  {
    slug: 'domukha-jhapa-local-guide',
    title: 'Domukha: a local’s guide to our river spot near Surunga',
    date: '2026-12-14',
    topic: 'Guides',
    readTime: '6 min read',
    excerpt:
      'Just down the hill from my hometown, 5 to 10 minutes from Surunga. How to get there, the two ways in, what to see and the small things only locals tell you.',
    image: photo('domukha-cover'),
    imageAlt: 'Sandesh and a friend standing by the big yellow I love Domukha sign, with the Kankai river and hills behind',
    body: [
      'Surunga is my hometown, and Domukha is just down the hill from it. We have been going there since we were kids. A lot of our childhood happened by that river. In summer we went in the evening, at night, any time really. It is that close.',
      'Honestly, it is a really, really beautiful place. So let me show you around like a local would.',
      {
        type: 'facts',
        items: [
          { label: 'Where', value: 'Shivasatakshi Municipality–10, Jhapa' },
          { label: 'River', value: 'Kankai (Kankai Mai)' },
          { label: 'From Surunga', value: '5 to 10 minutes by bike or car' },
          { label: 'From Birtamod', value: 'About 20 km, around half an hour' },
          { label: 'Entry', value: 'Free. You may pay a little for parking.' },
          { label: 'Best time', value: 'October to April, mornings and evenings' },
        ],
      },


      { type: 'heading', text: 'What Domukha is' },
      'Domukha sits on the bank of the Kankai river, right where it comes out of the Chure hills and onto the flat land of Jhapa. Across the water you are already looking at Ilam. Behind you is the Terai. You get the hills and the river in one look.',
      'Domukha means “two mouths”. The common story is that the name comes from the river being split in two here. The Kankai irrigation dam (the headworks) sends part of the water into a big canal that runs south and waters farms across Shivasatakshi, Kamal, Gauradaha and around. So the river leaves Domukha by two mouths.',
      {
        type: 'image',
        src: photo('domukha-river-arms-open'),
        alt: 'Sandesh with his back to the camera and arms wide open, facing the wide Kankai river and green hills',
        caption: 'The Kankai, with the Chure hills on the other side. This view never gets old.',
      },

      { type: 'heading', text: 'How to get there: two ways in' },
      'Park your bike or car, then walk in. There are two ways to reach the river spot, and which one you pick depends on how much you want to see.',
      {
        type: 'list',
        items: [
          'From Maidhar (easiest): turn north from the East–West Highway at Maidhar. Domukha is about 3 km up, 5 to 10 minutes. The road is blacktopped. If you only want to see the Domukha park side, go this way.',
          'From Surunga (our side): from Surunga you have to cross the Julunge bridge, a suspension bridge over the river. People cross it on bikes too, but that is at your own risk. Take this side if you want to see more and walk around more.',
        ],
      },
      {
        type: 'note',
        label: 'Local tip',
        text: 'First time? Come in from Maidhar, see the park, and then cross the Julunge bridge on foot to see our side. You get both without any risk.',
      },
      'Coming from far? Fly to Bhadrapur or take a bus to Birtamod. From Birtamod, buses and jeeps run to Surunga and Maidhar, or you can take a taxi. If you are on the East–West Highway already, just watch for the Maidhar turn.',

      { type: 'heading', text: 'What to see and do' },
      {
        type: 'list',
        items: [
          'The river: sit on the bank, put your feet in, watch the water. That is the main thing, and it is enough.',
          'The I ♥ Domukha sign by the dam: everyone takes a photo here. You will too.',
          'The umbrella lane: a path covered in colourful hanging umbrellas. Best in the morning light.',
          'The Kirati-style house: a small house painted with traditional patterns, in the park.',
          'The tree grove: tall trees with painted trunks and lots of shade. Good for a long sit.',
          'Picnic: Domukha is a classic picnic spot. Families and friends come for the whole day.',
          'Temples: there is a Vaishnav Devi temple nearby, and Satakshi Dham is about 5 km away.',
        ],
      },
      {
        type: 'gallery',
        images: [
          {
            src: photo('domukha-umbrella-lane'),
            alt: 'A friend standing on a brick path under rows of bright hanging umbrellas',
            caption: 'The umbrella lane, on a clear morning.',
          },
          {
            src: photo('domukha-umbrella-bench'),
            alt: 'A friend sitting on a painted bench under hanging umbrellas and prayer flags',
            caption: 'A painted bench under the umbrellas.',
          },
          {
            src: photo('domukha-kirat-house'),
            alt: 'A small two-floor house with a thatched roof, painted with black and red traditional patterns',
            caption: 'The Kirati-style house in the park.',
          },
          {
            src: photo('domukha-tree-grove'),
            alt: 'Sandesh and a friend sitting on tree stumps among tall trees with red and white painted trunks',
            caption: 'The tree grove. Shade all day.',
          },
        ],
      },

      { type: 'heading', text: 'When to go' },
      'October to April is the best time. The air is clear, the sun is soft and you can sit by the river for hours.',
      'In summer it gets hot, so locals like us go in the evening or at night, when the breeze comes off the river. In the monsoon (June to September) the Kankai fills up fast and turns brown. Enjoy it from the bank, not from the water.',
      'There are two special days too. On Magh 1 (Maghe Sankranti, mid-January) the Kankai Mai Mela fills the riverbank with people from Jhapa, Ilam, Morang and even India. In the month of Shrawan, Bol Bam devotees come to the Kankai for water to offer to Lord Shiva.',

      { type: 'heading', text: 'Good to know' },
      {
        type: 'list',
        items: [
          'Entry is free. Parking may cost a little. Keep some small notes.',
          'The park is open in the daytime, roughly from early morning to around 5 or 6 PM.',
          'There are small food stalls and picnic spots. For a proper meal, Surunga or Maidhar is only minutes away.',
          'The river current is stronger than it looks, especially near the dam. Only swim where locals swim, and watch kids near the water.',
          'Carry your rubbish back with you. We grew up by this river. Please leave it as clean as you found it.',
          'Animal sacrifice is not allowed at the Vaishnav Devi temple.',
        ],
      },
      {
        type: 'note',
        label: 'Make a day of it',
        text: 'Domukha in the morning, Jamunkhadi near Surunga for a walk with the birds, and Satakshi Dham in the evening. All three are close to each other.',
      },
      { type: 'link', to: '/blogs/best-places-to-hike-around-jhapa', text: 'More places around Jhapa, including Jamunkhadi' },

      { type: 'heading', text: 'Why I want people to know our own places' },
      'I have heard that in China, people really dress up and promote their own places, even small villages near home, along with their own culture. I have not been to China, so I looked it up.',
      'It is true. Since 2023, China’s tourism ministry has worked with apps like Douyin (Chinese TikTok) and Xiaohongshu to push rural tourism. Ordinary people in small counties make short videos about their local food, festivals and views, and visitors follow. Chinese tourism experts also say a village should sell its own culture, not copy what another village is doing. As of 2025, China had 19 villages on UN Tourism’s Best Tourism Villages list, more than any other country.',
      'We can do the same, in our own way. We don’t need to wait for a big budget. We can:',
      {
        type: 'list',
        items: [
          'Post good photos and honest tips about the places near our homes.',
          'Bring friends from outside and show them around ourselves.',
          'Eat at the local stalls and buy from local people.',
          'Tell the stories: our festivals, our Kirati and Rajbanshi culture, the Mai Mela, the river.',
          'Keep the place clean, so the next visitor loves it too.',
        ],
      },
      'Domukha is just one place. Every town in Nepal has a Domukha of its own. Let’s start with the one down the hill.',

      {
        type: 'route',
        title: 'Getting to Domukha',
        stops: [
          { name: 'Surunga', note: 'home', place: 'Surunga, Jhapa, Nepal' },
          { name: 'Julunge bridge', note: 'suspension bridge', road: false },
          { name: 'Domukha', place: 'Domukha, Shivasatakshi, Jhapa, Nepal' },
        ],
        summary: 'From Surunga it is 5 to 10 minutes, over the Julunge bridge. Coming from Birtamod (about 20 km) or the highway? Turn north at Maidhar instead.',
      },
    ],
  },
  {
    slug: 'kanchenjunga-south-base-camp-trek-itinerary',
    title: 'My Kanchenjunga South trek: a day-by-day itinerary',
    date: '2026-12-13',
    topic: 'Travel',
    readTime: '7 min read',
    featured: true,
    excerpt:
      'Nine days from Birtamod to Oktang View Point and back — with the real times we left, arrived and stopped for tea along the way.',
    image: kanchenjungaOktang,
    imageAlt: 'Sandesh with arms wide open at Oktang View Point, facing the snowy wall of Kanchenjunga',
    body: [
      'I went to Kanchenjunga South Base Camp, and this was my itinerary and everything, lol.',
      'I am sharing my actual journey and timings for anyone who wants to explore this route. Still, it is better to talk to a trekking guide for an itinerary that works for you.',
      { type: 'link', to: '/blogs/two-friends-one-plan-seven-brothers', text: 'Read the story behind this trip: two friends, seven brothers' },
      {
        type: 'note',
        text: 'Kanchenjunga is a restricted area. You need special trekking permits and a licensed guide, so check the latest rules with a trekking agency before you plan.',
      },
      {
        type: 'day',
        day: 'Day 1 · Friday',
        title: 'Birtamod to Phidim',
        stops: [
          { time: '1:00 PM', text: 'Left Birtamod by jeep.' },
          { time: '6:26 PM', text: 'Reached Phidim.' },
        ],
      },
      {
        type: 'day',
        day: 'Day 2 · Saturday',
        title: 'Phidim to Yampudin',
        stops: [
          { time: '11:00 AM', text: 'Left Phidim.' },
          { time: '7:09 PM', text: 'Reached Yampudin.' },
        ],
        after: ['A long day in the jeep. We reached Yampudin after dark.'],
      },
      {
        type: 'image',
        src: photo('kanchenjunga-yampudin-sign'),
        alt: 'A small Yampudin sign lit up by a torch at night',
        caption: '7:09 PM. Hello, Yampudin.',
      },
      {
        type: 'day',
        day: 'Day 3 · Sunday',
        title: 'Yampudin to New Jhoreni',
        stops: [
          { time: '7:30 AM', text: 'Left Yampudin.' },
          { time: '12:56 PM', text: 'Reached Dhupee Danda.' },
          { time: '2:00 PM', text: 'Lunch at Amjeekhola.' },
          { time: '~7:00 PM', text: 'Reached New Jhoreni.' },
        ],
      },
      {
        type: 'day',
        day: 'Day 4 · Monday',
        title: 'New Jhoreni to Cheram',
        stops: [
          { time: '~8:00 AM', text: 'Left after breakfast.' },
          { time: '5:30 PM', text: 'Reached Andhapedi, with a short tea break along the way.' },
          { time: '8:30 PM', text: 'Reached Cheram.' },
        ],
      },
      {
        type: 'image',
        src: kanchenjungaTrailRest,
        alt: 'Sandesh lying on the grass beside the trail with his backpack and trekking poles',
        caption: 'Monday afternoon on the way to Cheram. Sometimes the trail wins for a few minutes.',
      },
      {
        type: 'day',
        day: 'Day 5 · Tuesday',
        title: 'Yalung and Oktang View Point',
        stops: [
          { time: '7:45 AM', text: 'Left Cheram.' },
          { time: '~12:00 PM', text: 'Reached the Yalung, Lapsang Pokhari and Ramjer area.' },
          { time: '1:30 PM', text: 'Headed towards Oktang View Point.' },
          { time: '~3:00 PM', text: 'Reached Oktang View Point.' },
          { time: '', text: 'Came back via Ramjer to Cheram.' },
          { time: '8:00 PM', text: 'Reached Cheram.' },
        ],
        after: [
          'Our first plan was to stay around Ramjer. The weather got difficult, so we went back down to Cheram to make the next day easier.',
        ],
      },
      {
        type: 'gallery',
        images: [
          {
            src: kanchenjungaLake,
            alt: 'Sandesh with arms open beside a lake, with a sharp snowy peak behind',
            caption: 'Around 11 AM, on the way up towards Ramjer.',
          },
          {
            src: photo('kanchenjunga-tea-ramjer'),
            alt: 'A hand holding a steel cup of tea with snowy mountains behind',
            caption: '12:45 PM. Tea with a view near Ramjer.',
          },
        ],
      },
      {
        type: 'image',
        src: kanchenjungaPointing,
        alt: 'Sandesh in a blue down jacket pointing at the snowy Kanchenjunga range from Oktang',
        caption: 'Oktang View Point, around 3 PM. That white wall is Kanchenjunga.',
      },
      {
        type: 'day',
        day: 'Day 6 · Wednesday',
        title: 'Cheram to New Jhoreni',
        stops: [
          { time: '8:00 AM', text: 'Left after breakfast.' },
          { time: '1:00 PM', text: 'Lunch at Torongden.' },
          { time: '', text: 'Kept walking towards New Jhoreni.' },
          { time: '~8:00 PM', text: 'Reached New Jhoreni.' },
        ],
      },
      {
        type: 'image',
        src: photo('kanchenjunga-trail-wednesday'),
        alt: 'A trekker with a big backpack on a rocky trail, a snowy peak far behind',
        caption: 'Wednesday morning, leaving Cheram under a clear blue sky.',
      },
      {
        type: 'day',
        day: 'Day 7 · Thursday',
        title: 'New Jhoreni to Yampudin',
        intro: 'It was quite a rainy day.',
        stops: [
          { time: '9:00 AM', text: 'Left New Jhoreni.' },
          { time: '12:30 PM', text: 'Reached Amjeekhola, had lunch and carried on via Dhupee Danda.' },
          { time: '6:30 PM', text: 'Reached Yampudin.' },
        ],
      },
      {
        type: 'day',
        day: 'Day 8 · Friday',
        title: 'Exploring Yampudin',
        intro: 'A relaxing day after the trek!',
        after: [
          'We explored the village and photographed a house that is more than 80 years old. We took pictures of flowers and the scenery, made timelapses and explored the nearby areas.',
          'We also did some workouts, like push-ups and pull-ups. We spent good time with friends from other countries, including China and Israel, and tasted some locally made products.',
        ],
      },
      {
        type: 'gallery',
        images: [
          {
            src: photo('kanchenjunga-river-brush'),
            alt: 'A hand holding a toothbrush and toothpaste in front of a rushing river',
            caption: 'Brushing by the river. Best bathroom view ever.',
          },
          {
            src: photo('kanchenjunga-old-house'),
            alt: 'Sandesh in a Dhaka topi climbing a wooden ladder on an old white house',
            caption: 'At the old house in Yampudin, more than 80 years old.',
          },
        ],
      },
      {
        type: 'day',
        day: 'Day 9 · Saturday',
        title: 'Back home',
        after: [
          'Time to say goodbye and head back to our homes, with tired legs, happy hearts and memories for a lifetime.',
        ],
      },

      {
        type: 'route',
        title: 'The route',
        stops: [
          { name: 'Birtamod', note: 'by jeep' },
          { name: 'Phidim', note: 'by jeep' },
          { name: 'Yampudin', note: 'road ends', place: 'Yamphudin, Taplejung, Nepal' },
          { name: 'New Jhoreni', note: 'on foot', road: false },
          { name: 'Cheram', note: 'on foot', road: false },
          { name: 'Oktang', note: 'view point', road: false },
        ],
        summary: 'Jeep from Birtamod to Yampudin, then on foot. The dotted part is the trek, so the map link only shows the road part.',
      },
    ],
  },
  {
    slug: 'yelbong-adventure-fest-cycling-kalimpong',
    title: 'Yelbong Adventure Fest: four days on the bike in Kalimpong',
    date: '2026-12-14',
    topic: 'Travel',
    readTime: '5 min read',
    excerpt:
      'Eleven of us from Jhapa Cycling Club rode from Birtamode into the hills of Kalimpong. Uphill climbs, a waterfall swim, paragliding and 100 km back home.',
    image: photo('yelbong-riders-road'),
    imageAlt: 'Three cyclists in white festival jerseys riding side by side on a road through the trees',
    body: [
      'In January 2026, eleven of us cyclists from Jhapa Cycling Club rode across the border to Yelbong. Yelbong is a beautiful village in Kalimpong District, West Bengal, India.',
      'We were there because the Yelbong Adventure Festival invited us. And what a festival it was: adventurous, artistic, sustainable and thoughtful.',
      {
        type: 'facts',
        items: [
          { label: 'Dates', value: '9 to 12 January 2026' },
          { label: 'Riders', value: '11, from Jhapa Cycling Club' },
          { label: 'Route', value: 'Birtamode → Panitanki → Bagrakote → Yelbong → Pemling → Yelbong → Birtamode' },
          { label: 'Hardest bit', value: '16.5 km and 700 m of climbing up to Yelbong' },
          { label: 'Best surprise', value: 'Pemling Waterfall' },
          { label: 'Longest day', value: 'About 100 km back home' },
        ],
      },

      {
        type: 'day',
        day: 'Day 1 · 9 January',
        title: 'Birtamode to Yelbong',
        stops: [
          { time: '', text: 'Rode from Birtamode to Panitanki.' },
          { time: '', text: 'Took a pickup to Bagrakote.' },
          { time: '', text: 'Rode 16.5 km from Bagrakote and climbed 700 m to reach Yelbong.' },
        ],
        after: ['The pickup saved our legs for the climb. The climb still took everything we had left.'],
      },
      {
        type: 'gallery',
        images: [
          {
            src: photo('yelbong-climb-view'),
            alt: 'A cyclist riding up a mountain road with the plains far below',
            caption: 'Climbing up, with the plains far below.',
          },
          {
            src: photo('yelbong-welcome-sign'),
            alt: 'A white Welcome to Yelbong sign with a red arrow, in the forest',
            caption: 'Made it. Welcome to Yelbong.',
          },
        ],
      },
      {
        type: 'image',
        src: photo('yelbong-fest-stage'),
        alt: 'The cyclists in festival jerseys standing on stage with guests, under a big Yelbong Adventure Fest sign',
        caption: 'On stage at the Yelbong Adventure Fest.',
      },
      {
        type: 'day',
        day: 'Day 2 · 10 January',
        title: 'Yelbong to Pemling, 27 km',
        stops: [
          { time: '', text: 'Left Yelbong.' },
          { time: '', text: 'Rode through Chuikhim, Nimbong and Barbot.' },
          { time: '', text: 'Reached Pemling Waterfall.' },
        ],
        after: [
          'It was mostly uphill, but we had plenty of rest. Members of Robust Hepta rode with us and looked after us the whole way. Thanks to their team.',
          'Kids and villagers came out to greet us on the way. They were so excited to see a group of cyclists.',
          'We were told we were the first group of cyclists to reach Pemling Waterfall. We stayed in a fantastic lodge in the middle of the jungle.',
        ],
      },
      {
        type: 'image',
        src: photo('pemling-hairpin-bend'),
        alt: 'Two cyclists riding round a sharp hairpin bend on a mountain road',
        caption: 'Hairpin bends on the way to Pemling.',
      },
      {
        type: 'gallery',
        images: [
          {
            src: photo('pemling-welcome-sign'),
            alt: 'A wooden sign nailed to a tree that says Welcome to Pemling Waterfall',
            caption: 'Welcome to Pemling Waterfall.',
          },
          {
            src: photo('pemling-waterfall-bike'),
            alt: 'A cyclist holding his bike up over his head in front of the waterfall',
            caption: 'Bikes up! The first cyclists at Pemling.',
          },
        ],
      },
      {
        type: 'list',
        items: [
          'Long talks with the locals.',
          'A bonfire.',
          'Tongba.',
          'Unlimited tea and music.',
          'And, not to mention, a swim in the chilly cold water of the waterfall.',
        ],
      },
      {
        type: 'image',
        src: photo('pemling-bonfire'),
        alt: 'A bonfire burning at night',
        caption: 'Bonfire night at Pemling.',
      },
      {
        type: 'day',
        day: 'Day 3 · 11 January',
        title: 'Pemling back to Yelbong, and paragliding',
        stops: [
          { time: '', text: 'Left Pemling for Yelbong.' },
          { time: '', text: 'Stopped at Odham waterfall, near Barbot.' },
          { time: '', text: 'Went paragliding at Chuikhim.' },
          { time: '', text: 'Back in Yelbong.' },
        ],
        after: [
          'The highlight of the day was paragliding at Chuikhim. It was organised by Khukuri Adventure and supported by Adventure Zone Sikkim.',
        ],
      },
      {
        type: 'image',
        src: photo('chuikhim-paragliding-selfie'),
        alt: 'Two of us in helmets giving a thumbs up at the paragliding take-off point',
        caption: 'Thumbs up before take-off at Chuikhim.',
      },
      {
        type: 'image',
        src: photo('yelbong-fest-night'),
        alt: 'The festival ground at night, lit up with blue and white lights and people walking around',
        caption: 'Back in Yelbong. The festival at night.',
      },
      {
        type: 'day',
        day: 'Day 4 · 12 January',
        title: 'Yelbong to Birtamode, about 100 km',
        stops: [
          { time: '', text: 'Left Yelbong.' },
          { time: '', text: 'Rode down through the winding Selroti bridge.' },
          { time: '', text: 'Reached Birtamode.' },
        ],
        after: ['About 100 km in one day, all the way home.'],
      },
      {
        type: 'gallery',
        images: [
          {
            src: photo('yelbong-railway-bridge'),
            alt: 'A cyclist riding across an old steel railway bridge over a wide river',
            caption: 'Crossing an old railway bridge on the way home.',
            wide: true,
          },
          {
            src: photo('yelbong-road-home'),
            alt: 'A cyclist on a long straight road lined with trees',
            caption: 'The long road back to Birtamode.',
            wide: true,
          },
        ],
      },
      {
        type: 'note',
        label: 'Thank you',
        text: 'Yelbong Adventure Festival for inviting us and for all the experience, Robust Hepta for riding with us, and Khukuri Adventure and Adventure Zone Sikkim for the paragliding.',
      },
      'Rides like this are why I love cycling. A border is just a line on a map. The people on both sides waved at us the same way.',

      {
        type: 'route',
        title: 'The route',
        stops: [
          { name: 'Birtamode', place: 'Birtamod, Jhapa, Nepal' },
          { name: 'Panitanki', note: 'border', place: 'Panitanki, West Bengal, India' },
          { name: 'Bagrakote', place: 'Bagrakote, West Bengal, India' },
          { name: 'Yelbong', place: 'Yelbong, Kalimpong, West Bengal, India' },
          { name: 'Pemling', place: 'Pemling, Kalimpong, West Bengal, India' },
        ],
        summary: 'Out and back the same way: about 100 km home on the last day.',
      },
      { type: 'link', to: '/blogs/long-ride-tips-before-you-go', text: 'My long ride tips' },
    ],
  },
  {
    slug: 'kora-cycling-challenge-2025-2026',
    title: 'Kora 2025 and 2026: riding for a cause',
    date: '2026-12-14',
    topic: 'Stories',
    readTime: '4 min read',
    excerpt:
      'Every July, thousands of people across Nepal get on their bikes for Kora. I rode it in 2025 and again in 2026. Here is what Kora is and why I keep going back.',
    image: photo('kora25-start-group'),
    imageAlt: 'A big crowd of Jhapa Kora riders in red jerseys and helmets, with the Nepal flag and a Jhapa Kora flag, ready to start',
    body: [
      'Kora is a cycling challenge that happens every year on the third Saturday of July. You ride, and the kilometres you ride help raise money for a cause. I rode it in 2025, and I was back again in 2026.',

      { type: 'heading', text: 'What is Kora?' },
      'A kora is a walk around a holy place. Kora the cycling challenge takes that idea and puts it on a bike.',
      'Kora started in 2011 with only 35 riders going around the Kathmandu Valley. It was started by Raj Gyawali of Socialtours. Now it is co-organised by Cycle City Network Nepal and Pangro Outdoor Events.',
      'Today it is the biggest cycling event in Nepal. On the same day, people ride in dozens of places across Nepal, and even in other countries. Jhapa was one of the first places outside Kathmandu to join.',
      'Rides go from 25 km all the way to the 165 km Ultra, and there are short rides for kids too. It is not a race. There are no winners, no podiums and no prize money. You just show up and ride.',

      { type: 'heading', text: 'Ride for a cause' },
      'This is the part I like most. Every year Kora picks a cause. Friends, family and supporters give money for each kilometre a rider covers. So every kilometre you ride means something.',
      'Over the years, Kora has raised more than Rs 8 million for charity.',
      {
        type: 'facts',
        items: [
          { label: 'Kora 2025', value: 'Saturday, 19 July · the 15th Kora' },
          { label: '2025 cause', value: 'Solar home systems for the Danuwar community near Melamchi Bazaar, Sindhupalchowk' },
          { label: 'Kora 2026', value: 'Saturday, 18 July' },
          { label: '2026 cause', value: 'Project Edukick in Sarlahi, helping 400 children stay in school' },
        ],
      },

      { type: 'heading', text: 'Kora 2025' },
      'Kora 2025 was on 19 July, and I was one of the riders. That year the money went to solar home systems for the Danuwar community near Melamchi Bazaar in Sindhupalchowk, so families there could have light at home.',
      {
        type: 'image',
        src: photo('kora25-day-before'),
        alt: 'Sandesh sitting on a bench in a red Kora 25 jersey with #JHAPAKORA on it',
        caption: '18 July 2025, the day before the ride. Jersey already on.',
      },
      'On ride morning the whole Jhapa Kora crowd gathered in red, with the Nepal flag and the Jhapa Kora flag up high. So many kids were there too, in their little helmets.',
      {
        type: 'image',
        src: photo('kora25-jersey-medal'),
        alt: 'A red Kora 25 jersey laid out with a matching buff, a badge and a medal',
        caption: 'Evening of 19 July 2025. Jersey, buff, badge and medal.',
      },

      { type: 'heading', text: 'Jhapa Kora 2026' },
      'On 18 July 2026 I was back for #JhapaKora26. We got our red Kora 26 jerseys with JHAPA KORA on them, and there were riders of every age, kids included, in their helmets.',
      'At the finish we got our medals and took a big group photo, everyone with fists and fingers up in the air. That photo says it all.',
      {
        type: 'image',
        src: photo('kora26-finisher-medal'),
        alt: 'A hand holding a gold Kora 26 Finisher medal on a red ribbon, with bicycles behind',
        caption: '18 July 2026. Kora 26, finisher.',
      },
      'This year the money went to Project Edukick in Sarlahi. It helps 400 children stay in school, away from child labour and early marriage.',
      'And across Nepal, Kora 26 was the biggest one so far:',
      {
        type: 'facts',
        items: [
          { label: 'Riders in 2026', value: '7,567' },
          { label: 'Places', value: '43 communities' },
          { label: 'Distance pledged', value: '394,739 km, almost ten times around the Earth' },
          { label: 'Women riders', value: '1,237, the most ever' },
        ],
      },
      {
        type: 'note',
        label: 'Want to join?',
        text: 'Kora happens on the third Saturday of every July. Keep an eye on the Kora Challenge page and your local cycling club around June to register.',
      },
      'Two years in a row now. See you on the road at Kora 2027.',
      { type: 'link', to: '/blogs/yelbong-adventure-fest-cycling-kalimpong', text: 'Read about our Yelbong ride with Jhapa Cycling Club' },
    ],
  },
  {
    slug: 'tinjure-gufa-pokhari-tmj',
    title: 'Tinjure and Gufa Pokhari: a gem the road forgot',
    date: '2026-12-14',
    topic: 'Travel',
    readTime: '4 min read',
    excerpt:
      'A plan from long ago: Dharan, Dhankuta, a night at Gufa Pokhari and a long talk with the people of Tinjure about what their village has lost.',
    image: photo('tmj-sunset-bike'),
    imageAlt: 'Sandesh on his motorbike at sunset, looking at snowy peaks above the clouds',
    body: [
      'This trip was a plan from long back. We finally rode through Dharan and Dhankuta, and decided to spend the night at Gufa Pokhari. In the morning we explored Gufa Pokhari, then came back to Tinjure.',
      {
        type: 'facts',
        items: [
          { label: 'Route', value: 'Dharan → Dhankuta → Gufa Pokhari → Tinjure' },
          { label: 'Area', value: 'Tinjure–Milke–Jaljale (TMJ)' },
          { label: 'Tinjure', value: 'about 2,870 m' },
          { label: 'Best known for', value: 'Lali Gurans (rhododendron) forests' },
        ],
      },
      {
        type: 'gallery',
        images: [
          {
            src: photo('tmj-rest-grass'),
            alt: 'Sandesh in a puffer jacket and sunglasses lying on the grass',
            caption: 'A short rest on the grass.',
          },
          {
            src: photo('tmj-berries-pond-sign'),
            alt: 'A hand full of small red wild berries in front of a pond sign',
            caption: 'Wild berries by the pond.',
          },
        ],
      },

      { type: 'heading', text: 'What the people of Tinjure told us' },
      'Tinjure used to be a favourite route for trekkers heading to Kanchenjunga Base Camp. It was a good, lively village.',
      'But the locals told us it has been getting smaller. Because of a lack of proper education and political instability, the road never became what it should be. And the biggest problem of all is water. Without enough water, people have been leaving.',
      'We sat with them and talked for a long time: old stories from inside the village, its main problems, and what could fix them. In short, we had a great time with the locals.',
      {
        type: 'note',
        label: 'What I took home',
        text: 'A place can be beautiful and still struggle. Roads, water and schools decide whether a village grows or empties out.',
      },

      { type: 'heading', text: 'Why TMJ is a gem of Nepal' },
      'The Tinjure–Milke–Jaljale area spreads across Terhathum, Sankhuwasabha and Taplejung. It was declared a Rhododendron Conservation Area in 1998. Tinjure alone has up to 25 kinds of rhododendron. That is a lot of Lali Gurans, our national flower.',
      {
        type: 'image',
        src: rhododendronHills,
        alt: 'Red rhododendrons in bloom in a green forest, with a cloudy hill behind',
        caption: 'Lali Gurans in bloom on the way.',
      },
      'We were short on time and the weather did not open up properly, so we could not catch the big mountain views. Still, the clouds gave us a little gift in the evening.',
      {
        type: 'image',
        src: photo('tmj-sunset-flower'),
        alt: 'Sandesh holding a red rhododendron flower at sunset, with his bike and a power tower behind',
        caption: 'Evening, with a Lali Gurans in hand.',
      },
      'We Nepali can proudly say that TMJ is one of the gems of Nepal. Everyone must experience these places, for at least a few days.',

      { type: 'heading', text: 'Going to Gufa Pokhari yourself' },
      'Gufa Pokhari is a small holy lake at about 2,890 m on the Milke Danda ridge, right where Sankhuwasabha meets Terhathum. Hindus, Kirati people and Buddhists all treat it as sacred. Locals say it grants wishes.',
      {
        type: 'facts',
        items: [
          { label: 'Road', value: 'Dharan → Bhedetar → Dhankuta → Hile → Basantapur → Gufa Pokhari' },
          { label: 'Dharan to the lake', value: 'About 129 km. Google Maps says 4.5 hours, but give it more' },
          { label: 'Last part', value: 'A rough dirt road after Basantapur. Bikes and jeeps make it' },
          { label: 'Plan for', value: 'At least 2 days and 1 night from Dharan' },
        ],
      },
      {
        type: 'list',
        items: [
          'Rhododendrons: about 28 of Nepal’s 32 kinds grow along this ridge. Mid-March to early May is when the forest turns red and pink.',
          'Clear views: October to November is best. On a good day you can see Makalu and Kanchenjunga.',
          'Snow: come in winter (December to February) if you want to play in snow. Nights are freezing.',
          'Sunrise: walk up Menchhayem hill, about half an hour from the lake, to watch the sun come up over the clouds.',
          'Caves: there are small meditation caves above the lake. Ask a local to show you, they are easy to miss.',
        ],
      },
      {
        type: 'note',
        label: 'Before you ride up',
        text: 'Take out cash in Dharan or Hile, because there are no ATMs further up. The last part of the road is rough but bikes make it. Lodges by the lake are simple teahouses. Bring warm layers, the wind up there is strong. And please don’t swim in the lake or leave rubbish, it is a holy place.',
      },

      {
        type: 'route',
        title: 'The route',
        stops: [
          { name: 'Dharan' },
          { name: 'Bhedetar' },
          { name: 'Dhankuta' },
          { name: 'Gufa Pokhari', note: 'night stop', place: 'Guphapokhari, Sankhuwasabha, Nepal' },
          { name: 'Tinjure', place: 'Tinjure, Terhathum, Nepal' },
        ],
        summary: 'Dharan to Gufa Pokhari is about 129 km. Google Maps says 4 hr 26 min, but the last part is rough, so plan for longer.',
        image: photo('tmj-route-map'),
        imageAlt: 'Google Maps route from Dharan through Bhedetar, Dhankuta and Myanglung up to Guphapokhari, 129 km, 4 hr 26 min',
        imageCredit: 'Map: Google Maps',
      },
    ],
  },
  {
    slug: 'sandakpur-land-rover-ride-plan-b',
    title: 'Plan A failed, so we took a 1968 Land Rover to Sandakpur',
    date: '2026-12-14',
    topic: 'Travel',
    readTime: '4 min read',
    excerpt:
      'A puncture, bad weather and a U-turn at Beteni Bazar. Then Plan B: an old Land Rover, Lali Gurans, firewood for a freezing night and my first ever snow.',
    body: [
      'Some trips go exactly as planned. This was not one of them, and I am glad.',

      { type: 'heading', text: 'Plan A: towards Timbung Pokhari' },
      'Plan A was to ride through Gopetar to Chyanthapu. From there, Timbung Pokhari is a lake at more than 4,300 m on the border of Panchthar and Taplejung, about two days on foot.',
      'Not to mention the puncture somewhere between Tharpu and Oyam.',
      'When we reached Beteni Bazar, we could see the weather was too challenging for us. We cared more about our health and our time than about the lake, so we turned back to Phidim.',
      {
        type: 'note',
        label: 'Lesson',
        text: 'Turning back is part of the plan. The mountain will still be there next season.',
      },

      { type: 'heading', text: 'Plan B: Sandakpur, 3,636 m' },
      'So we made a Plan B. We rode to Bibalyate Bazar, left the bikes, and climbed into a 1968 Land Rover. It took us through Kala Pokhari all the way up to Sandakpur.',
      'Sandakpur sits at 3,636 m on the Singalila ridge, right on the Nepal–India border, and it is the highest point of Ilam. On a clear day you can see Everest, Kanchenjunga, Lhotse and Makalu from the top. The old Land Rovers are still the ones that can handle these roads.',
      {
        type: 'facts',
        items: [
          { label: 'Plan A', value: 'Gopetar → Tharpu → Oyam → Beteni Bazar → back to Phidim' },
          { label: 'Plan B', value: 'Bibalyate Bazar → Kala Pokhari → Sandakpur' },
          { label: 'Ride', value: 'A 1968 Land Rover' },
          { label: 'Top', value: '3,636 m' },
        ],
      },

      { type: 'heading', text: 'What made it special' },
      {
        type: 'list',
        items: [
          'The Lali Gurans, red all along the way.',
          'Collecting firewood ourselves for a freezing night.',
          'A long, bumpy ride in the old Land Rover.',
          'Laughs and endless cups of tea.',
          'My first ever snow!',
          'And, just for a moment, a little view of the mountains.',
        ],
      },
      'Plan A gave us a puncture and a U-turn. Plan B gave us snow. Sometimes the second plan is the one you remember.',

      { type: 'heading', text: 'Next time: walking on to Phalelung' },
      'We only went up and down by Land Rover. But Sandakpur is also the middle of a beautiful, quiet walk along the ridge, from Maipokhari in Ilam to Phalelung in Panchthar. Not many people do it yet, and that is the charm.',
      {
        type: 'list',
        items: [
          'Day 1: Maipokhari (about 2,100 m, a holy lake and a Ramsar wetland) to Hile, 2 to 3 hours through fog and forest.',
          'Day 2: Hile over Chintapu, one of Ilam’s highest hills, and down to Goruaahle. There are no villages or tea houses on the way, so carry food and water.',
          'Day 3: a long, steep climb through white rhododendron forest to Dhuppitar, then the last push up to Sandakpur.',
          'After that: along the ridge to Charrate and on to Phalelung, with Kumbhakarna (Jannu) in front of you.',
        ],
      },
      'On the way the trail goes in and out of Nepal and India’s Singalila National Park, so stay with the marked path. Near the top there is the Shree Mai Bhagwati temple, and Kalpokhari, a small dark-water pond, is about 30 minutes away. The forests here are home to red pandas, so walk quietly and you might get lucky.',
      {
        type: 'note',
        label: 'Good to know',
        text: 'You don’t need a special trekking permit, but carry your citizenship card or passport for the border checkposts. Take out cash in Ilam or Phidim, because there are no ATMs up on the ridge. Above 3,000 m, go slow. And the weather on this ridge changes fast, as we found out.',
      },

      {
        type: 'route',
        title: 'Plan B route',
        stops: [
          { name: 'Phidim', place: 'Phidim, Panchthar, Nepal' },
          { name: 'Bibalyate Bazar', note: 'left the bikes', place: 'Bibalyate, Ilam, Nepal' },
          { name: 'Kala Pokhari', note: 'Land Rover', place: 'Kalipokhari, Ilam, Nepal' },
          { name: 'Sandakpur', place: 'Sandakphu' },
        ],
      },
      { type: 'link', to: '/blogs/long-ride-tips-before-you-go', text: 'My long ride tips' },
    ],
  },
  {
    slug: 'itahari-to-lumbini-chitwan-janakpur-ride',
    title: 'Itahari to Lumbini and back: the ride we never planned',
    date: '2026-12-13',
    topic: 'Travel',
    readTime: '6 min read',
    excerpt:
      'Our work was in Hetauda. Somehow it turned into four days on the bike: Lumbini, Kapilvastu, Chitwan, Janakpur, Dhanushadham and Koshi Tappu.',
    image: photo('ride-mayadevi-meditate'),
    imageAlt: 'A silhouette of Sandesh meditating between two trees, with the white Maya Devi Temple behind',
    body: [
      'Lumbini was planned all of a sudden. Our actual work was in Hetauda, but neither of us had ever been to Lumbini, so we said: why not?',
      'We had planned to see a lot more places. But the bike was not in its best condition, so we kept the trip short and headed home earlier than we wanted. Here is how it went.',
      {
        type: 'facts',
        items: [
          { label: 'Route', value: 'Surunga → Itahari → Lumbini → Kudan → Tilaurakot → Sauraha → Janakpur → Koshi Tappu → Surunga' },
          { label: 'Days on the bike', value: '4' },
          { label: 'Best surprise', value: 'Koshi Tappu at sunset' },
          { label: 'Road', value: 'Mostly the Mahendra (East–West) Highway' },
        ],
      },

      {
        type: 'day',
        day: 'The night before · Wednesday',
        title: 'Moving to Itahari',
        after: [
          'We moved to Itahari the night before, so we could start early and reach Lumbini in one day.',
        ],
      },
      {
        type: 'day',
        day: 'Day 1 · Thursday',
        title: 'Itahari to Lumbini, in one go',
        stops: [
          { time: '', text: 'Left Itahari early and rode west on the Mahendra Highway.' },
          { time: '3:54 PM', text: 'Stopped at the Mahendra Highway Mid Point in Nawalpur.' },
          { time: '5:46 PM', text: 'Reached the Lumbini Gate.' },
        ],
        after: [
          'The Mid Point sign says 514 km on both sides. It marks the exact middle of the East–West Highway, 514 km from the Mechi Bridge in the east and 514 km from Gaddachauki in the west. The town around it is even named after it: Madhyabindu, which means “the middle point”.',
        ],
      },
      {
        type: 'gallery',
        images: [
          {
            src: photo('ride-mahendra-midpoint'),
            alt: 'The Mahendra Highway Mid Point monument, with 514 written on both sides of the arrow',
            caption: '3:54 PM. Halfway across Nepal: 514 km either way.',
          },
          {
            src: photo('ride-lumbini-gate'),
            alt: 'The Lumbini Gate lit up in green and gold at night',
            caption: '5:46 PM. Lumbini Gate, just as the lights came on.',
          },
        ],
      },

      {
        type: 'day',
        day: 'Day 2 · Friday',
        title: 'Lumbini, Kapilvastu, then back to Sauraha',
        after: [
          'We started early at the Sacred Garden. It was misty and quiet, and the Maya Devi Temple looked white against the grey sky.',
          'This is the place where Lord Buddha was born. The proof is the Ashoka Pillar, which carries an inscription from Emperor Ashoka about his visit to the Buddha’s birthplace. Lumbini has been a UNESCO World Heritage Site since 1997.',
          'I sat under a tree in front of the temple for a while. No phone, no plan, just breathing.',
        ],
      },
      {
        type: 'gallery',
        images: [
          {
            src: photo('ride-mayadevi-friends'),
            alt: 'Sandesh in a Dhaka topi standing barefoot with a friend in front of the Maya Devi Temple',
            caption: 'Barefoot in front of the Maya Devi Temple.',
          },
          {
            src: photo('ride-lumbini-sign-sunrise'),
            alt: 'A big LUMBINI sign on a brick wall with a pale sun in a hazy sky',
            caption: 'A soft morning sun over Lumbini.',
          },
        ],
      },
      'From Lumbini we rode west to Kapilvastu. If Lumbini is where the Buddha was born, Kapilvastu is where he grew up.',
      'Our first stop was Kudan, just south of Taulihawa and close to the India border. This is where King Suddhodana is said to have met his son again, for the first time after he became the Buddha. The big old brick stupa is still standing.',
      'Then we went to Kapilvastu Durbar at Tilaurakot, the old palace of the Shakya kings. Prince Siddhartha lived here for 29 years before he left everything behind. Today it is low brick walls in the grass, with huge old trees all around. Quiet, and very special.',
      {
        type: 'gallery',
        images: [
          {
            src: photo('ride-kudan-stupa'),
            alt: 'Sandesh in a Dhaka topi with arms open in front of a large old brick stupa at Kudan',
            caption: '1:31 PM. The old brick stupa at Kudan.',
          },
          {
            src: photo('ride-tilaurakot-ruins'),
            alt: 'Low brick foundations of the old palace in green grass, with big trees behind, at Tilaurakot',
            caption: '2:27 PM. What is left of Kapilvastu Durbar, Tilaurakot.',
          },
        ],
      },
      'So in one day we saw both places: where he was born, and where he lived as a prince. It felt special to stand in both.',
      { type: 'link', to: '/blogs/first-visit-to-lumbini-guide', text: 'What to see in Lumbini and Kapilvastu' },
      'After Kapilvastu we rode back east towards Chitwan. On the way, we stopped at an amazing temple near Chitwan. By then it was already dark, and the golden chariot in front of the temple was glowing under the lights.',
      {
        type: 'image',
        src: photo('ride-chitwan-chariot-temple'),
        focus: 'bottom',
        alt: 'A golden chariot statue lit up at night, with a tall temple behind it',
        caption: 'Around 6:49 PM. A temple near Chitwan that made us stop the bike.',
      },
      'We stayed the night in Sauraha.',

      {
        type: 'day',
        day: 'Day 3 · Saturday',
        title: 'Sauraha to Janakpur',
        after: [
          'In the morning we walked along the Budhi Rapti river in Sauraha. The water was so still that the trees looked like they were standing upside down in it.',
          'We also saw a rhino in the grass. And yes, I was looking the wrong way in the photo.',
        ],
      },
      {
        type: 'gallery',
        images: [
          {
            src: photo('ride-sauraha-canoe'),
            alt: 'Sandesh in a hat sitting at the end of a long wooden canoe on a calm river',
            caption: 'A quiet canoe on the Budhi Rapti.',
          },
          {
            src: rhinoJungle,
            alt: 'Sandesh looking up in a forest while a rhino grazes in the grass behind him',
            caption: 'Look behind me. That is a rhino.',
          },
        ],
      },
      'Then we got back on the bike and rode all the way to Janakpur, where we stayed the night.',

      {
        type: 'day',
        day: 'Day 4 · Sunday',
        title: 'Janakpur, Dhanushadham, Koshi Tappu and home',
        after: [
          'We started at Janaki Mandir, the temple of Sita. It was built in 1910 by Queen Vrisha Bhanu of Tikamgarh. People also call it the Nau Lakha Mandir, because it is said to have cost nine lakh to build.',
        ],
      },
      {
        type: 'image',
        src: photo('ride-janaki-mandir'),
        alt: 'The white, many-domed Janaki Mandir with visitors in the courtyard',
        caption: 'Janaki Mandir in the morning.',
      },
      'We also walked to the Janakpurdham railway station and stood on the tracks for a photo. (The train was nowhere close, don’t worry.)',
      {
        type: 'image',
        src: photo('ride-janakpur-tracks'),
        alt: 'Sandesh standing on a railway track with his arms open on a misty morning',
        caption: 'Janakpurdham station.',
      },
      'Next was Dhanushadham. It is believed to be the place where a piece of Lord Shiva’s bow fell when Lord Ram broke it at Sita’s swayamvara.',
      {
        type: 'image',
        src: photo('ride-dhanushadham-gate'),
        focus: 'bottom',
        alt: 'Sandesh with the motorbike in front of the Dhanushadham gate, with statues of Ram and Sita on top',
        caption: 'At the Dhanushadham gate.',
      },
      'On the way home we made one last stop at Koshi Tappu Wildlife Reserve. It was set up in 1976 to protect the last wild water buffalo (arna) in Nepal, and it became Nepal’s first Ramsar wetland in 1987. Close to 500 kinds of birds have been seen here.',
      'We did not see an arna, but a nilgai stood still and posed for us like a model.',
      {
        type: 'gallery',
        images: [
          {
            src: photo('ride-koshi-nilgai'),
            alt: 'A brown nilgai standing in green ferns, looking straight at the camera',
            caption: '4:42 PM. Posing, Koshi Tappu style.',
          },
          {
            src: photo('ride-koshi-river-bike'),
            alt: 'Sandesh sitting on a black motorbike, looking out over the wide misty Koshi river',
            caption: '5:12 PM. One last look at the Koshi. Thank you!',
          },
        ],
      },
      'And then, finally, home. Tired, a little dusty, and already thinking about the places we skipped.',

      {
        type: 'route',
        title: 'The route',
        stops: [
          { name: 'Surunga', note: 'home', place: 'Surunga, Jhapa, Nepal' },
          { name: 'Itahari', note: 'night before', place: 'Itahari, Nepal' },
          { name: 'Lumbini', place: 'Lumbini, Rupandehi, Nepal' },
          { name: 'Kudan', place: 'Kudan, Kapilvastu, Nepal' },
          { name: 'Tilaurakot', place: 'Tilaurakot, Kapilvastu, Nepal' },
          { name: 'Sauraha', place: 'Sauraha, Chitwan, Nepal' },
          { name: 'Janakpur', place: 'Janakpur, Nepal' },
          { name: 'Dhanushadham', place: 'Dhanushadham, Dhanusha, Nepal' },
          { name: 'Koshi Tappu', place: 'Koshi Tappu Wildlife Reserve, Nepal' },
          { name: 'Surunga', note: 'home', place: 'Surunga, Jhapa, Nepal' },
        ],
        summary: 'Four days on the bike, mostly on the East–West Highway.',
      },

      { type: 'heading', text: 'What this ride taught me' },
      'A long ride teaches you a lot about the bike and about yourself. The short version: check your bike, wear proper gear, avoid riding at night, take breaks, and leave early instead of riding fast. I wrote all of it down properly here:',
      { type: 'link', to: '/blogs/long-ride-tips-before-you-go', text: 'My long ride tips, before you go' },
    ],
  },
  {
    slug: 'long-ride-tips-before-you-go',
    title: 'Long ride tips I learned on the road',
    date: '2026-12-13',
    topic: 'Guides',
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
  },
  {
    slug: 'two-friends-one-plan-seven-brothers',
    title: 'Two friends, one plan, and seven brothers',
    date: '2026-12-13',
    topic: 'Stories',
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
  },
  {
    slug: 'first-visit-to-lumbini-guide',
    title: 'A first visit to Lumbini and Kapilvastu: what to know',
    date: '2026-12-13',
    topic: 'Guides',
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
  },
  {
    slug: 'one-day-in-janakpur-guide',
    title: 'One day in Janakpur: temples, ponds and a railway',
    date: '2026-12-13',
    topic: 'Guides',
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
  },
  {
    slug: 'kanchenjunga-south-packing-list',
    title: 'What to pack for Kanchenjunga South Base Camp',
    date: '2026-12-13',
    topic: 'Guides',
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
  },
  {
    slug: 'varanasi-to-pokhara-when-plans-change',
    title: 'Varanasi to Pokhara: the trip that wrote its own script',
    date: '2026-12-13',
    topic: 'Travel',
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
  },
  {
    slug: 'best-places-to-hike-around-jhapa',
    title: 'Best places to hike around Jhapa',
    date: '2026-12-12',
    topic: 'Guides',
    readTime: '5 min read',
    excerpt:
      'Forest trails, tea gardens, a sacred lake and a sunrise hill. Six easy-to-plan hikes you can start from Birtamod.',
    image: rhododendronHills,
    imageAlt: 'Red rhododendrons in bloom in a green forest, with a cloudy hill behind',
    body: [
      'People think Jhapa is only flat Terai. But ride north for an hour and the road starts to climb into Ilam. Within a day you can be walking through forest, tea gardens or up to a hilltop with the whole plain below you.',
      'Here are my picks, from the easiest to the ones worth an overnight stay. I have kept the details simple: where it is, what it is good for, and one thing to know before you go.',
      {
        type: 'note',
        label: 'Best time',
        text: 'October to March gives the clearest skies and the best chance of seeing the snow peaks. In the monsoon, trails get slippery and leeches come out, so carry salt and good shoes.',
      },

      { type: 'heading', text: '1. Jamunkhadi, near Surunga' },
      {
        type: 'facts',
        items: [
          { label: 'Where', value: 'About 2 km from Surunga Bazar' },
          { label: 'Good for', value: 'An easy, flat walk and birds' },
        ],
      },
      'Not a mountain, but a great warm-up. Jamunkhadi is a community-run wetland and forest close to the highway. Walk the trails, cross the suspension bridge and look for birds around the ponds. Go early in the morning, when it is quiet and cool.',

      { type: 'heading', text: '2. Karsong Trail and Google Point, Hans Pokhari' },
      {
        type: 'facts',
        items: [
          { label: 'Where', value: 'Hans Pokhari, near Harkate on the Mechi Highway' },
          { label: 'Good for', value: 'Sunrise, sunset and camping' },
        ],
      },
      'This is the most popular short hike near Birtamod, and for good reason. A forest trail leads up to Google Point, where the plains spread out below you like a map on your phone. Come for sunrise or sunset. On weekends people camp here with a bonfire.',

      { type: 'heading', text: '3. Google Point to Jhandidanda, Ilam' },
      {
        type: 'facts',
        items: [
          { label: 'Where', value: 'Rong, Ilam — about 17 km north of Kakarbhitta' },
          { label: 'Good for', value: 'A full day on the ridge' },
        ],
      },
      'Want something longer? From the Karsong Trail you can keep walking along the ridge through Google Point, Dewangadhi, Giddebhir, Daile and Hallane to Jhandidanda. It takes a full day. There are homestays around Dhaje Bhanjyang if you want to break the walk and stay the night.',

      { type: 'heading', text: '4. Kanyam tea gardens, Ilam' },
      {
        type: 'facts',
        items: [
          { label: 'Where', value: 'On the Mechi Highway, via Charali' },
          { label: 'Good for', value: 'A slow walk and cool air' },
        ],
      },
      'Not a hard hike, but one of the nicest walks in the east. Kanyam is all rolling green tea rows, and it stays cool even when Jhapa is boiling. Walk the paths between the bushes, then have a cup of local tea at the top. On clear days the snow peaks show up on the horizon.',

      { type: 'heading', text: '5. Mai Pokhari, Ilam' },
      {
        type: 'facts',
        items: [
          { label: 'Altitude', value: 'About 2,100 m' },
          { label: 'Good for', value: 'Forest, a sacred lake and quiet' },
        ],
      },
      'Mai Pokhari is a sacred lake with nine corners, in a thick forest about 13 to 18 km from Ilam Bazar. It is holy for Hindus, Buddhists and Kirats, and it has been a protected Ramsar wetland since 2008. Walk around the lake slowly, and keep your voice down.',

      { type: 'heading', text: '6. Antu Danda (Shree Antu), Ilam' },
      {
        type: 'facts',
        items: [
          { label: 'Altitude', value: 'About 2,328 m' },
          { label: 'Good for', value: 'Sunrise over the Himalayas' },
        ],
      },
      'This one needs an overnight stay, and it is worth it. Antu Danda is about 13 km from Fikkal. Sleep nearby and climb to the top before dawn. When the sun comes up, the Himalayas light up in front of you, and on the other side you can see the plains far below.',

      {
        type: 'note',
        label: 'Before you go',
        text: 'Start early, carry water and a rain jacket, and tell someone where you are going. Trails change after the monsoon, so ask the locals about the path before you start.',
      },
      'I first got the idea for this list from Trek 8586’s guide to hiking around Birtamod. The details here come from my own reading of local news and travel guides. I will keep adding my own notes and photos as I walk each trail.',
    ],
  },
  {
    slug: 'a-red-bike-and-a-dusty-road',
    title: 'A red bike, a dusty road and a sky full of clouds',
    date: '2026-11-20',
    topic: 'Travel',
    readTime: '4 min read',
    excerpt:
      'No plan, a full tank and a hill road out of Jhapa. Some of the best days start with “let’s just see where this goes”.',
    image: bikeRoad,
    imageAlt: 'Sandesh sitting on a red motorbike on a gravel road with green hills behind',
    body: [
      'Some rides are planned for weeks. This one was planned over a cup of tea.',
      'This is a sample post. The full ride story, with the stops and the roads worth taking, is coming soon.',
    ],
  },
  {
    slug: 'the-trail-dog-who-walked-with-me',
    title: 'The trail dog who walked with me all day',
    date: '2026-11-10',
    topic: 'Stories',
    readTime: '3 min read',
    excerpt:
      'He showed up at breakfast, followed me up the valley and waited at every rest stop. I never learned his name.',
    image: trailDog,
    imageAlt: 'Sandesh smiling for a selfie with a black and brown dog on a mountain trail',
    body: [
      'He appeared out of nowhere at breakfast and decided I was his human for the day.',
      'This is a sample post. The full story of my four-legged guide is coming soon.',
    ],
  },
  {
    slug: 'i-saw-a-rhino-and-forgot-the-photo',
    title: 'I saw a rhino and forgot to take the photo',
    date: '2026-11-28',
    topic: 'Stories',
    readTime: '3 min read',
    excerpt:
      'A jungle walk, a sudden rustle in the grass, and the one picture I did take has my face in it instead.',
    image: rhinoJungle,
    imageAlt: 'Sandesh looking up in a forest while a rhino grazes in the grass behind him',
    body: [
      'Look closely behind me. That grey shape in the grass is the reason my heart was racing.',
      'This is a sample post. The full jungle story is coming soon.',
    ],
  },
  {
    slug: 'why-i-moved-my-portfolio-to-nuxt',
    title: 'Why I moved my portfolio from Vue to Nuxt',
    date: '2026-12-11',
    topic: 'Tech',
    readTime: '5 min read',
    excerpt:
      'Same components, same style — but now every page can be found by search engines, and there is finally a home for this blog.',
    image: restBeforeClimb,
    imageAlt: 'Sandesh resting on a camp chair with a trekking pole in front of a mountain',
    body: [
      'My portfolio started as a plain Vue app. It looked the way I wanted, but search engines saw almost nothing.',
      'Nuxt renders each page on the server first, so titles, descriptions and text are there from the start.',
      'This is a sample post. A proper write-up of the move is coming soon.',
    ],
  },
]

export function formatDate(value) {
  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function findPost(slug) {
  return posts.find((post) => post.slug === slug)
}
