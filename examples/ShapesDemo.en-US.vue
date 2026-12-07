<script setup lang="ts">
import { USkeleton, type SkeletonShape } from '@uilo/kit-skeleton';

const shapes: SkeletonShape[] = [
  { type: 'circle', x: 0, y: 0, width: 48, height: 48 },
  { type: 'text', x: 64, y: 6, width: 180, height: 18 },
  { type: 'text', x: 64, y: 32, width: 120, height: 12 },
  { type: 'rect', x: 0, y: 64, width: 240, height: 96, radius: 8 },
];
</script>

<template>
  <div class="wide">
    <USkeleton :shapes="shapes" :fullscreen="false" />
  </div>
</template>

<style scoped>
.wide {
  width: 100%;
}
</style>
