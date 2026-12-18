// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const siteUrl = 'https://sandeshsedai.com.np'

// The id of the "blog-comments" D1 database in Cloudflare. While it's empty,
// the live site works as before and the comment box says comments are off.
const commentsDatabaseId = '6c5bd7d1-ce99-4a5f-8b82-a2297cbbe448'

// The public "site key" of the Cloudflare Turnstile robot check on the comment box.
// While it's empty, the comment box has no robot check (comments still wait for approval).
// Only used on the live site: the robot check only works on sandeshsedai.com.np.
const turnstileSiteKey = process.env.NODE_ENV === 'production' ? '0x4AAAAAAG1ZADPHiE1t4uMg' : ''

// Reads the slug and date of every blog post in app/data/posts.
function readPosts(rootDir: string) {
  const postsDir = join(rootDir, 'app/data/posts')
  return readdirSync(postsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap((folder) =>
      readdirSync(join(postsDir, folder.name))
        .filter((file) => file.endsWith('.js'))
        .map((file) => readFileSync(join(postsDir, folder.name, file), 'utf8')),
    )
    .map((text) => ({
      slug: text.match(/slug:\s*'([^']+)'/)?.[1],
      date: text.match(/date:\s*'([^']+)'/)?.[1],
    }))
    .filter((post) => post.slug)
}

// Builds sitemap.xml: the list of every page that Google should know about.
// Blog posts are read from app/data/posts, so new posts are added on their own.
function buildSitemap(rootDir: string) {
  const posts = readPosts(rootDir)

  const newest = posts.map((post) => post.date).filter(Boolean).sort().at(-1)
  const pages = [
    { path: '/', lastmod: newest },
    { path: '/blogs', lastmod: newest },
    { path: '/qualifications' },
    { path: '/myprojects' },
    ...posts.map((post) => ({ path: `/blogs/${post.slug}`, lastmod: post.date })),
  ]

  const urls = pages
    .map(
      (page) =>
        `  <url>\n    <loc>${siteUrl}${page.path}</loc>${page.lastmod ? `\n    <lastmod>${page.lastmod}</lastmod>` : ''}\n  </url>`,
    )
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  hooks: {
    'nitro:build:public-assets'(nitro) {
      writeFileSync(join(nitro.options.output.publicDir, 'sitemap.xml'), buildSitemap(nitro.options.rootDir))
    },
  },

  // Blog comments are saved in a Cloudflare D1 database called "blog-comments".
  // On your computer (npm run dev) they go to a small file in .data instead.
  nitro: {
    experimental: { database: true },
    database: {
      comments: { connector: 'cloudflare-d1', options: { bindingName: 'COMMENTS_DB' } },
    },
    devDatabase: {
      comments: { connector: 'node-sqlite', options: { name: 'comments' } },
    },
    cloudflare: {
      wrangler: commentsDatabaseId
        ? {
            d1_databases: [
              { binding: 'COMMENTS_DB', database_name: 'blog-comments', database_id: commentsDatabaseId },
            ],
          }
        : {},
    },
    // The server checks new comments against this list of real post addresses.
    virtual: {
      '#blog-slugs': () =>
        `export default ${JSON.stringify(readPosts(process.cwd()).map((post) => post.slug))}`,
    },
  },

  runtimeConfig: {
    public: { turnstileSiteKey },
  },

  css: ['~/assests/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Sandesh Sedai',
      meta: [
        {
          name: 'description',
          content:
            'Sandesh Sedai — culture critic, blogger and full-stack web developer from Jhapa, Nepal.',
        },
        { name: 'author', content: 'Sandesh Sedai' },
        { property: 'og:site_name', content: 'Sandesh Sedai' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'theme-color', content: '#E8DFD8' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
      // The "Sandesh." opening screen plays once per visit. This runs before
      // the page paints, so a second page load in the same visit skips it.
      script: [
        {
          innerHTML:
            "try{if(sessionStorage.getItem('intro-seen')){document.documentElement.classList.add('no-intro')}else{sessionStorage.setItem('intro-seen','1')}}catch(e){}",
        },
      ],
    },
  },
})
