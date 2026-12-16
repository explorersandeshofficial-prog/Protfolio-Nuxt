<script setup>
const route = useRoute()
const menuOpen = ref(false)

const links = [
  { to: '/', label: 'Home' },
  { to: '/qualifications', label: 'Qualifications' },
  { to: '/myprojects', label: 'My Projects' },
  { to: '/blogs', label: 'Blog' },
]

watch(() => route.fullPath, () => { menuOpen.value = false })
watch(menuOpen, (open) => {
  if (import.meta.client) document.body.style.overflow = open ? 'hidden' : ''
})

onBeforeUnmount(() => {
  if (import.meta.client) document.body.style.overflow = ''
})

function onKeydown(event) {
  if (event.key === 'Escape') menuOpen.value = false
}
</script>

<template>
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

      <div class="hidden md:flex items-center gap-8 text-base">
        <NuxtLink
          v-for="link in links.slice(1)"
          :key="link.to"
          :to="link.to"
          class="nav-link relative py-1 whitespace-nowrap"
        >
          {{ link.label }}
        </NuxtLink>
      </div>

      <button
        class="md:hidden flex h-11 w-11 items-center justify-center rounded-md text-stone-900"
        type="button"
        aria-label="Open navigation menu"
        aria-haspopup="dialog"
        :aria-expanded="menuOpen"
        @click="menuOpen = true"
        @keydown="onKeydown"
      >
        <span class="flex w-7 flex-col gap-[6px]" aria-hidden="true">
          <span class="h-[2px] w-full bg-current" />
          <span class="h-[2px] w-full bg-current" />
          <span class="h-[2px] w-full bg-current" />
        </span>
      </button>
    </nav>

    <Transition name="mobile-menu">
      <section
        v-if="menuOpen"
        class="fixed inset-0 z-50 flex min-h-[100dvh] flex-col bg-[#171717] px-6 pb-8 pt-6 text-stone-100 md:hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        @keydown="onKeydown"
      >
        <div class="flex items-center justify-between">
          <NuxtLink to="/" class="font-serif text-xl font-bold tracking-tight" @click="menuOpen = false">
            Sandesh<span class="text-amber-500">.</span>
          </NuxtLink>
          <button
            type="button"
            class="flex h-12 w-12 items-center justify-center rounded-md border border-white/20 text-4xl font-light leading-none text-white"
            aria-label="Close navigation menu"
            @click="menuOpen = false"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <nav class="flex flex-1 flex-col items-center justify-center gap-5 overflow-y-auto py-8" aria-label="Main navigation">
          <NuxtLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="mobile-menu-link text-center font-condensed text-4xl font-extrabold uppercase tracking-[0.08em] text-white/65 transition-colors hover:text-white focus:text-white sm:text-5xl"
            @click="menuOpen = false"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>
      </section>
    </Transition>
  </header>
</template>

<style scoped>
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

.font-condensed {
  font-family: Impact, 'Arial Narrow', sans-serif;
  font-stretch: condensed;
}

.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 180ms ease, transform 180ms ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (prefers-reduced-motion: reduce) {
  .mobile-menu-enter-active,
  .mobile-menu-leave-active {
    transition: none;
  }
}
</style>
