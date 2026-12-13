// Sample blog posts. Replace these with your own stories whenever you like.
// Each post needs: slug (used in the address), title, date, topic, readTime,
// excerpt (one or two lines), image, imageAlt and body (a list of paragraphs).

import mountainTrek from '~/assests/images/web/blog/mountain-trek.jpg'
import bikeRoad from '~/assests/images/web/blog/bike-road.jpg'
import trailDog from '~/assests/images/web/blog/trail-dog.jpg'
import rhinoJungle from '~/assests/images/web/blog/rhino-jungle.jpg'
import restBeforeClimb from '~/assests/images/web/blog/rest-before-climb.jpg'

export const topics = ['Travel', 'Stories', 'Tech']

export const posts = [
  {
    slug: 'standing-small-before-the-big-mountains',
    title: 'Standing small before the big mountains',
    date: '2026-11-02',
    topic: 'Travel',
    readTime: '6 min read',
    featured: true,
    excerpt:
      'Days of walking, cold mornings and thin air — and then a frozen lake with a giant white peak behind it. A few notes on why I keep going back up.',
    image: mountainTrek,
    imageAlt: 'Sandesh with arms wide open in front of a snowy mountain and a frozen lake',
    body: [
      'There is a moment on every trek when the tiredness goes quiet. For me it came at the edge of a frozen lake, with a huge snowy peak standing right behind it.',
      'I opened my arms without thinking. Nobody was watching, and that was the best part.',
      'This is a sample post. Soon it will hold the full story of the trail — the route, the tea houses, the people I met and what I would pack differently next time.',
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
