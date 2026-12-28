<script setup lang="ts">
// The download buttons. What is offered comes from data/downloads.json, which
// lists the installers of the current Metavinci release. An installer without
// an address is shown as not yet available: no button points nowhere.
import release from '../../data/downloads.json'
</script>

<template>
  <div class="downloads">
    <div v-for="item in release.installers" :key="item.file" class="card">
      <h3>{{ item.platform }}</h3>
      <p>{{ item.note }}<br />{{ item.file }} · {{ item.size }}</p>
      <a v-if="item.url" class="button" :href="item.url">Download</a>
      <span v-else class="button off">Not yet available here</span>
    </div>
  </div>
  <p>Version {{ release.version }}, released {{ release.released }}.</p>
</template>
