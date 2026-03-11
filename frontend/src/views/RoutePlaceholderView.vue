<template>
  <main class="page-shell">
    <section class="page-card">
      <h1 class="page-title">{{ title }}</h1>
      <p class="page-copy">{{ description }}</p>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const title = computed(() => String(route.meta.title ?? route.name ?? 'Page'));
const description = computed(() =>
  String(route.meta.description ?? 'This route is reserved for later story implementation.'),
);
</script>
