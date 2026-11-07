<script setup lang="ts">
import type { Props } from './skeleton.types';

withDefaults(defineProps<Props>(), {
  rows: 3,
  animated: true,
  width: '100%',
  height: '12px',
});
</script>

<template>
  <div class="u-skeleton" :class="{ 'is-animated': animated }" aria-hidden="true">
    <div v-for="row in rows" :key="row" class="u-skeleton__row" :style="{ width, height }" />
  </div>
</template>

<style scoped>
.u-skeleton {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.u-skeleton__row {
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-accent);
}

.u-skeleton.is-animated .u-skeleton__row {
  background: linear-gradient(
    90deg,
    var(--uilo-color-bg-accent) 25%,
    var(--uilo-color-bg-subtle) 50%,
    var(--uilo-color-bg-accent) 75%
  );
  background-size: 200% 100%;
  animation: u-skeleton-shimmer var(--uilo-duration-slow) linear infinite;
}

@keyframes u-skeleton-shimmer {
  to {
    background-position: -200% 0;
  }
}
</style>
