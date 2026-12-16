<script setup>
const links = [
  { to: '/qualifications', label: 'Qualifications' },
  { to: '/myprojects', label: 'My Projects' },
  { to: '/blogs', label: 'Blog' },
]
</script>

<template>
  <!-- Top Navigation: sticks to the top while you scroll -->
  <header class="sticky top-0 z-40 bg-[#E8DFD8]/85 backdrop-blur-md border-b border-stone-900/10">
    <nav class="max-w-7xl mx-auto flex items-center justify-between gap-3 px-4 sm:px-8 py-3 md:py-5 font-bold text-stone-900">
      <NuxtLink to="/" class="flex items-center gap-2.5 shrink-0 group" aria-label="Sandesh Sedai — home">
        <img
          src="@/assests/images/web/20261027_140234.jpg"
          width="40"
          height="40"
          class="w-9 h-9 md:w-10 md:h-10 rounded-full object-cover ring-2 ring-stone-900 transition-transform group-hover:scale-105"
          alt=""
        />
        <span class="hidden sm:inline font-serif text-xl tracking-tight">Sandesh<span class="text-amber-500">.</span></span>
      </NuxtLink>

      <div class="flex items-center gap-4 sm:gap-8 text-sm sm:text-base">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="nav-link relative py-1 whitespace-nowrap"
        >
          {{ link.label }}
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>

<style scoped>
/* Underline that grows in on hover and stays under the page you're on */
.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 2px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s ease;
}

.nav-link:hover::after,
.nav-link.router-link-active::after {
  transform: scaleX(1);
}
</style>
