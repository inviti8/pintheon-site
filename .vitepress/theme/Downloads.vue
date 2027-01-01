<script setup lang="ts">
// The download buttons. The public hvym-apps repository publishes each
// Metavinci release and describes the current one in a small file. A copy of
// that file is built into the page (data/downloads.json); the page then asks
// for the current one, so a new release shows up without rebuilding the site.
// With no files listed in either, the page says that downloads are paused.
import { onMounted, ref } from 'vue'
import bundled from '../../data/downloads.json'

const CURRENT = 'https://raw.githubusercontent.com/inviti8/hvym-apps/main/releases/metavinci.json'
const PUBLIC = 'https://github.com/inviti8/hvym-apps/releases/'

type Release = { version?: string; released?: string; checksums?: string; files: any[] }
const release = ref<Release>(bundled)
const size = (bytes: number) => Math.round(bytes / 1e6) + ' MB'
const day = (iso: string) => new Date(iso + 'T00:00:00Z')
  .toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

onMounted(async () => {
  try {
    const answer = await fetch(CURRENT)
    if (!answer.ok) return
    const found = await answer.json()
    const links = [found.checksums, ...found.files.map((f: { url: string }) => f.url)]
    if (found.files.length && links.every((url) => String(url).startsWith(PUBLIC))) release.value = found
  } catch {
    // Offline or blocked: the built-in copy stands, and its links still work.
  }
})
</script>

<template>
  <div v-if="!release.files.length" class="warning custom-block">
    <p class="custom-block-title">Downloads are paused</p>
    <p>We are finishing a security review of Metavinci. The next version will appear here when it is done.</p>
  </div>
  <div v-else class="downloads">
    <div v-for="item in release.files" :key="item.name" class="card">
      <h3>{{ item.platform }}</h3>
      <p>{{ item.note }}<br />{{ item.name }} · {{ size(item.size) }}</p>
      <a class="button" :href="item.url">Download</a>
    </div>
  </div>
  <p v-if="release.files.length">Version {{ release.version }}, released {{ day(release.released!) }}. <a :href="release.checksums">SHA-256 checksums</a></p>
</template>
