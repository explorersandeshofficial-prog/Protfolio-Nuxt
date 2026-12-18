<script setup>
// Private page for Sandesh: read new blog comments, then approve or delete them.
// It asks for the admin password (set in Cloudflare as ADMIN_PASSWORD).
import { Check, Trash2, EyeOff, LogOut, RefreshCw, ExternalLink } from '@lucide/vue'
import { posts, formatDate } from '~/data/blogPosts'

useSeoMeta({ title: 'Comments admin — Sandesh Sedai', robots: 'noindex, nofollow' })

const titles = Object.fromEntries(posts.map((post) => [post.slug, post.title]))

const password = ref('')
const loggedIn = ref(false)
const loading = ref(false)
const problem = ref('')
const comments = ref([])
const view = ref('waiting')

const waiting = computed(() => comments.value.filter((c) => c.status === 'waiting'))
const approved = computed(() => comments.value.filter((c) => c.status === 'approved'))
const shown = computed(() => (view.value === 'waiting' ? waiting.value : approved.value))

function api(path, options = {}) {
  return $fetch(path, { ...options, headers: { authorization: `Bearer ${password.value}` } })
}

async function load() {
  loading.value = true
  problem.value = ''
  try {
    comments.value = await api('/api/admin/comments')
    loggedIn.value = true
    sessionStorage.setItem('admin-password', password.value)
  } catch (error) {
    problem.value = error?.data?.statusMessage || 'Could not load comments.'
    if (error?.statusCode === 401) logOut(false)
  } finally {
    loading.value = false
  }
}

async function setStatus(comment, status) {
  await act(() => api(`/api/admin/comments/${comment.id}`, { method: 'PATCH', body: { status } }), () => {
    comment.status = status
  })
}

async function remove(comment) {
  if (!confirm(`Delete this comment from ${comment.name}? This can't be undone.`)) return
  await act(() => api(`/api/admin/comments/${comment.id}`, { method: 'DELETE' }), () => {
    comments.value = comments.value.filter((c) => c.id !== comment.id)
  })
}

async function act(request, onDone) {
  problem.value = ''
  try {
    await request()
    onDone()
  } catch (error) {
    problem.value = error?.data?.statusMessage || 'That did not work. Please try again.'
  }
}

function logOut(clearMessage = true) {
  sessionStorage.removeItem('admin-password')
  loggedIn.value = false
  comments.value = []
  password.value = ''
  if (clearMessage) problem.value = ''
}

// Stay logged in until this browser tab is closed.
onMounted(() => {
  const saved = sessionStorage.getItem('admin-password')
  if (saved) {
    password.value = saved
    load()
  }
})
</script>

<template>
  <main class="max-w-3xl mx-auto px-6 md:px-8 pb-20 text-stone-900">
    <h1 class="font-serif text-3xl md:text-4xl font-bold mt-4">Blog comments</h1>

    <form v-if="!loggedIn" class="mt-8 max-w-sm border border-stone-800 bg-[#E5E0D8] p-5" @submit.prevent="load">
      <label class="block">
        <span class="text-sm font-semibold">Admin password</span>
        <input
          v-model="password"
          type="password"
          required
          autocomplete="current-password"
          class="mt-1 w-full h-11 px-3 border border-stone-800 bg-[#F4EFEA] focus:outline-2 focus:outline-offset-2 focus:outline-stone-800"
        />
      </label>
      <p v-if="problem" class="mt-3 text-sm font-semibold text-red-800" role="alert">{{ problem }}</p>
      <button
        type="submit"
        :disabled="loading"
        class="mt-4 h-10 px-5 border border-stone-800 rounded-full text-sm font-semibold bg-stone-900 text-[#E8DFD8] hover:bg-stone-700 disabled:opacity-60 cursor-pointer"
      >
        {{ loading ? 'Checking…' : 'Open' }}
      </button>
    </form>

    <template v-else>
      <div class="mt-6 flex flex-wrap items-center gap-3">
        <div class="inline-flex border border-stone-800 rounded-full overflow-hidden" role="tablist">
          <button
            v-for="tab in [{ id: 'waiting', label: 'Waiting', count: waiting.length }, { id: 'approved', label: 'Approved', count: approved.length }]"
            :key="tab.id"
            type="button"
            role="tab"
            :aria-selected="view === tab.id"
            class="h-10 px-4 text-sm font-semibold cursor-pointer"
            :class="view === tab.id ? 'bg-stone-900 text-[#E8DFD8]' : 'hover:bg-[#E5E0D8]'"
            @click="view = tab.id"
          >
            {{ tab.label }} ({{ tab.count }})
          </button>
        </div>
        <button type="button" class="h-10 inline-flex items-center gap-2 px-4 border border-stone-800 rounded-full text-sm font-semibold hover:bg-[#E5E0D8] cursor-pointer" @click="load">
          <RefreshCw :size="16" /> Refresh
        </button>
        <button type="button" class="h-10 inline-flex items-center gap-2 px-4 text-sm font-semibold hover:underline cursor-pointer ml-auto" @click="logOut()">
          <LogOut :size="16" /> Log out
        </button>
      </div>

      <p v-if="problem" class="mt-4 text-sm font-semibold text-red-800" role="alert">{{ problem }}</p>

      <p v-if="!shown.length" class="mt-8 text-stone-600">
        {{ view === 'waiting' ? 'No new comments to check.' : 'No approved comments yet.' }}
      </p>

      <ol class="mt-6 space-y-4">
        <li v-for="comment in shown" :key="comment.id" class="border border-stone-800 bg-[#EFE9E3] p-5">
          <p class="text-sm">
            <span class="font-semibold">{{ comment.name }}</span>
            <span class="text-stone-500"> · {{ formatDate(comment.createdAt) }}</span>
          </p>
          <NuxtLink :to="`/blogs/${comment.slug}#comments-heading`" target="_blank" class="mt-1 inline-flex items-center gap-1 text-sm text-stone-600 hover:underline">
            on “{{ titles[comment.slug] || comment.slug }}” <ExternalLink :size="13" />
          </NuxtLink>
          <p class="mt-3 leading-relaxed whitespace-pre-line break-words">{{ comment.body }}</p>
          <div class="mt-4 flex flex-wrap gap-2">
            <button
              v-if="comment.status === 'waiting'"
              type="button"
              class="h-9 inline-flex items-center gap-2 px-4 rounded-full text-sm font-semibold bg-stone-900 text-[#E8DFD8] hover:bg-stone-700 cursor-pointer"
              @click="setStatus(comment, 'approved')"
            >
              <Check :size="16" /> Approve
            </button>
            <button
              v-else
              type="button"
              class="h-9 inline-flex items-center gap-2 px-4 border border-stone-800 rounded-full text-sm font-semibold hover:bg-[#E5E0D8] cursor-pointer"
              @click="setStatus(comment, 'waiting')"
            >
              <EyeOff :size="16" /> Hide
            </button>
            <button
              type="button"
              class="h-9 inline-flex items-center gap-2 px-4 border border-red-800 text-red-800 rounded-full text-sm font-semibold hover:bg-red-800 hover:text-white cursor-pointer"
              @click="remove(comment)"
            >
              <Trash2 :size="16" /> Delete
            </button>
          </div>
        </li>
      </ol>
    </template>
  </main>
</template>
