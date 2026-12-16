<script setup>
// Tell search engines the one main address of every page,
// so "?topic=..." and other copies don't split its ranking.
const route = useRoute()
const pageUrl = computed(() => absoluteUrl(route.path))

useHead({
  link: [{ rel: 'canonical', href: pageUrl }],
  meta: [{ property: 'og:url', content: pageUrl }],
})
</script>

<template>
  <div class="bg-[#E8DFD8] min-h-screen flow-root">
    <LayoutIntro />
    <NuxtRouteAnnouncer />
    <LayoutHeader />
    <NuxtPage />
  </div>
</template>
