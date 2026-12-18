<script setup>
// Comments at the end of a blog post: approved comments, then a box to write one.
// New comments wait until Sandesh approves them on /admin.
import { MessageCircle, Send, Check } from '@lucide/vue'
import { formatDate } from '~/data/blogPosts'

const props = defineProps({ slug: { type: String, required: true } })

const { data: comments, error: loadError } = await useFetch('/api/comments', {
  query: { slug: props.slug },
  key: `comments-${props.slug}`,
  default: () => [],
})
// The database isn't connected yet: hide the box instead of showing a broken form.
const switchedOff = computed(() => loadError.value?.statusCode === 503)

// Robot check (Cloudflare Turnstile), only when a site key is set.
const siteKey = useRuntimeConfig().public.turnstileSiteKey
if (siteKey) {
  useHead({ script: [{ src: 'https://challenges.cloudflare.com/turnstile/v0/api.js', async: true, defer: true }] })
}

const name = ref('')
const body = ref('')
const website = ref('') // hidden trap field for bots
const sending = ref(false)
const sent = ref(false)
const problem = ref('')
const form = ref(null)

async function send() {
  problem.value = ''
  if (body.value.trim().length < 2) {
    problem.value = 'Please write a comment first.'
    return
  }
  sending.value = true
  try {
    const turnstileToken = form.value?.querySelector('[name="cf-turnstile-response"]')?.value
    await $fetch('/api/comments', {
      method: 'POST',
      body: { slug: props.slug, name: name.value, body: body.value, website: website.value, turnstileToken },
    })
    sent.value = true
    body.value = ''
  } catch (error) {
    problem.value = error?.data?.statusMessage || 'Sorry, your comment could not be sent. Please try again.'
    window.turnstile?.reset()
  } finally {
    sending.value = false
  }
}

// The robot check can only be used once, so get a fresh one for the next comment.
function writeAnother() {
  sent.value = false
  window.turnstile?.reset()
}

const countLabel = computed(() => {
  const count = comments.value.length
  return count === 1 ? '1 comment' : `${count} comments`
})
</script>

<template>
  <section v-if="!switchedOff" class="mt-12" aria-labelledby="comments-heading">
    <h2 id="comments-heading" class="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-stone-600">
      <MessageCircle :size="16" /> {{ comments.length ? countLabel : 'Comments' }}
    </h2>

    <ol v-if="comments.length" class="mt-4 space-y-4">
      <li v-for="comment in comments" :key="comment.id" class="border border-stone-800/40 bg-[#EFE9E3] p-5">
        <p class="text-sm">
          <span class="font-semibold text-stone-900">{{ comment.name }}</span>
          <span class="text-stone-500"> · {{ formatDate(comment.createdAt) }}</span>
        </p>
        <p class="mt-2 text-stone-800 leading-relaxed whitespace-pre-line break-words">{{ comment.body }}</p>
      </li>
    </ol>
    <p v-else class="mt-3 text-stone-600">No comments yet. Be the first to say something.</p>

    <div v-if="sent" class="mt-6 border border-stone-800 bg-[#E5E0D8] p-5" role="status">
      <p class="flex items-center gap-2 font-semibold"><Check :size="18" /> Thanks! Your comment was sent.</p>
      <p class="mt-1 text-stone-700">It will show here once Sandesh has read it.</p>
      <button type="button" class="mt-3 text-sm font-semibold underline underline-offset-4 hover:no-underline cursor-pointer" @click="writeAnother">
        Write another comment
      </button>
    </div>

    <!-- v-show, not v-if: the robot check box must stay on the page to be reused. -->
    <form v-show="!sent" ref="form" class="mt-6 border border-stone-800 bg-[#E5E0D8] p-5" @submit.prevent="send">
      <p class="font-semibold">Leave a comment</p>

      <label class="block mt-4">
        <span class="text-sm font-semibold">Your name <span class="font-normal text-stone-600">(you can leave this empty)</span></span>
        <input
          v-model="name"
          type="text"
          maxlength="60"
          autocomplete="name"
          placeholder="Anonymous"
          class="mt-1 w-full h-11 px-3 border border-stone-800 bg-[#F4EFEA] placeholder:text-stone-500 focus:outline-2 focus:outline-offset-2 focus:outline-stone-800"
        />
      </label>

      <label class="block mt-4">
        <span class="text-sm font-semibold">Comment</span>
        <textarea
          v-model="body"
          required
          rows="4"
          maxlength="2000"
          class="mt-1 w-full px-3 py-2 border border-stone-800 bg-[#F4EFEA] leading-relaxed focus:outline-2 focus:outline-offset-2 focus:outline-stone-800"
        />
      </label>

      <!-- Hidden from people; bots that fill it in are ignored. -->
      <input v-model="website" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="absolute -left-[9999px] w-px h-px opacity-0" />

      <div v-if="siteKey" class="cf-turnstile mt-4" :data-sitekey="siteKey" data-theme="light" />

      <p v-if="problem" class="mt-3 text-sm font-semibold text-red-800" role="alert">{{ problem }}</p>

      <div class="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          :disabled="sending"
          class="h-10 inline-flex items-center gap-2 px-5 border border-stone-800 rounded-full text-sm font-semibold bg-stone-900 text-[#E8DFD8] hover:bg-stone-700 disabled:opacity-60 transition-colors cursor-pointer"
        >
          <Send :size="16" /> {{ sending ? 'Sending…' : 'Send comment' }}
        </button>
        <p class="text-xs text-stone-600">Comments show up after Sandesh approves them.</p>
      </div>
    </form>
  </section>
</template>
