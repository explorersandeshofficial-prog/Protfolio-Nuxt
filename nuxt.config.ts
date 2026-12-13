// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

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
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },
})
