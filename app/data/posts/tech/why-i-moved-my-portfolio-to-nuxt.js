import restBeforeClimb from '~/assests/images/web/blog/rest-before-climb.jpg'

export default {
  slug: 'why-i-moved-my-portfolio-to-nuxt',
  title: 'Why I moved my portfolio from Vue to Nuxt',
  date: '2026-12-11',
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
}
