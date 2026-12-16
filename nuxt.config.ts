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
