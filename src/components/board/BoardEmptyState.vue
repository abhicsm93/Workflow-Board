<script setup lang="ts">
defineProps<{
  title: string;
  description: string;
}>();
</script>

<template>
  <div class="empty-state" role="status" aria-live="polite">
    <p><strong>{{ title }}</strong></p>
    <p>{{ description }}</p>
  </div>
</template>

