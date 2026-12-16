<script setup>
import heroImage from '~/assests/images/web/20260429_181909.jpg'
import facePhoto from '~/assests/images/web/20261027_140234.jpg'

useSeoMeta({
  title: 'Sandesh Sedai',
  ogTitle: 'Sandesh Sedai',
  description:
    'Culture critic, blogger and full-stack web developer located in Jhapa, Nepal.',
  ogDescription:
    'Culture critic, blogger and full-stack web developer located in Jhapa, Nepal.',
  ogImage: absoluteUrl(heroImage),
})

// Tells Google this is the official site of the person Sandesh Sedai,
// and which social profiles belong to him. This helps searches for his name.
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Sandesh Sedai',
        alternateName: 'Explorer Sandesh',
        url: siteUrl,
        image: absoluteUrl(facePhoto),
        jobTitle: 'Blogger and full-stack web developer',
        description:
          'Culture critic, blogger and full-stack web developer from Surunga, Jhapa, Nepal.',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Surunga',
          addressRegion: 'Jhapa',
          addressCountry: 'NP',
        },
        sameAs: [
          'https://www.instagram.com/sedaisandesh/',
          'https://www.facebook.com/sandesh.hero.94/',
          'https://www.linkedin.com/in/sandesh-sedai-68a415413/',
        ],
      }),
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Sandesh Sedai',
        url: siteUrl,
      }),
    },
  ],
})
</script>

<template>
  <main>
    <LandingpageHeroSection />
  </main>
</template>
