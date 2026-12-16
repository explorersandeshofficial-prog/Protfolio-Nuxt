<script setup>
// Opening screen: your photo, then "Sandesh." letter by letter, then it slides away.
// Pure CSS, so it shows straight from the server before any JavaScript loads.
import avatar from '~/assests/images/web/blog/avatar.jpg'

const letters = 'Sandesh'.split('')
</script>

<template>
  <div class="intro" aria-hidden="true">
    <img :src="avatar" alt="" width="96" height="96" class="intro-photo" />
    <p class="intro-name">
      <span
        v-for="(letter, i) in letters"
        :key="i"
        class="intro-letter"
        :style="{ animationDelay: `${0.35 + i * 0.06}s` }"
      >{{ letter }}</span><span class="intro-dot">.</span>
    </p>
  </div>
</template>

<style scoped>
.intro {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.25rem;
  background: #1c1917;
  color: #e8dfd8;
  animation: intro-leave 0.6s cubic-bezier(0.7, 0, 0.3, 1) 1.6s forwards;
}

.intro-photo {
  width: 6rem;
  height: 6rem;
  border-radius: 9999px;
  object-fit: cover;
  border: 3px solid #e8dfd8;
  opacity: 0;
  transform: scale(0.6);
  animation: intro-pop 0.5s cubic-bezier(0.2, 1.4, 0.4, 1) 0.05s forwards;
}

.intro-name {
  font-family: Georgia, 'Times New Roman', serif;
  font-weight: 700;
  font-size: clamp(2.75rem, 12vw, 5rem);
  line-height: 1;
  letter-spacing: -0.02em;
  overflow: hidden;
  padding-bottom: 0.1em;
}

.intro-letter {
  display: inline-block;
  opacity: 0;
  transform: translateY(100%);
  animation: intro-rise 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

.intro-dot {
  display: inline-block;
  color: #f59e0b;
  opacity: 0;
  transform: scale(0);
  animation: intro-pop 0.4s cubic-bezier(0.2, 1.6, 0.4, 1) 0.95s forwards;
}

@keyframes intro-rise {
  to { opacity: 1; transform: translateY(0); }
}

@keyframes intro-pop {
  to { opacity: 1; transform: scale(1); }
}

@keyframes intro-leave {
  to { transform: translateY(-100%); visibility: hidden; }
}

</style>

<style>
/* Already seen this visit, or the visitor asked for less motion: skip it.
   Kept outside the scoped block so it only ever hides the intro. */
html.no-intro .intro {
  display: none;
}

@media (prefers-reduced-motion: reduce) {
  .intro {
    display: none;
  }
}
</style>
