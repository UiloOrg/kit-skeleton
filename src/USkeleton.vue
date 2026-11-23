<script setup lang="ts">
import { computed } from 'vue';

import type { Props, SkeletonShape } from './skeleton.types';

const props = withDefaults(defineProps<Props>(), {
  rows: 3,
  animated: true,
  width: '100%',
  height: '12px',
  fullscreen: true,
});

const hasShapes = computed(() => (props.shapes?.length ?? 0) > 0);

const shapesHeight = computed(() =>
  (props.shapes ?? []).reduce((max, shape) => Math.max(max, shape.y + shape.height), 0),
);

const rootStyle = computed(() => {
  if (!hasShapes.value) return undefined;
  return props.fullscreen ? { height: '100vh' } : { height: `${shapesHeight.value}px` };
});

const shapeStyle = (shape: SkeletonShape): Record<string, string> => ({
  left: `${shape.x}px`,
  top: `${shape.y}px`,
  width: `${shape.width}px`,
  height: `${shape.height}px`,
  borderRadius:
    shape.type === 'circle' ? '50%' : shape.radius ? `${shape.radius}px` : 'var(--uilo-radius-sm)',
});

const lineRows = (shape: SkeletonShape): number => Math.max(1, shape.rows ?? 1);

const lineStyle = (shape: SkeletonShape, index: number): Record<string, string> => {
  const rows = lineRows(shape);
  const gap = shape.gap ?? 0;
  return {
    height: `${Math.max(1, (shape.height - gap * (rows - 1)) / rows)}px`,
    width: index === rows - 1 && rows > 1 ? '60%' : '100%',
  };
};
</script>

<template>
  <div
    class="u-skeleton"
    :class="{
      'is-animated': animated,
      'has-shapes': hasShapes,
      'is-fullscreen': hasShapes && fullscreen,
    }"
    :style="rootStyle"
    aria-hidden="true"
  >
    <template v-if="hasShapes">
      <template v-for="(shape, index) in shapes" :key="index">
        <div
          v-if="shape.type === 'text' && lineRows(shape) > 1"
          class="u-skeleton__lines"
          :style="shapeStyle(shape)"
        >
          <span
            v-for="row in lineRows(shape)"
            :key="row"
            class="u-skeleton__line"
            :style="lineStyle(shape, row - 1)"
          />
        </div>
        <div
          v-else
          class="u-skeleton__shape"
          :class="`u-skeleton__shape--${shape.type}`"
          :style="shapeStyle(shape)"
        />
      </template>
    </template>
    <template v-else>
      <div v-for="row in rows" :key="row" class="u-skeleton__row" :style="{ width, height }" />
    </template>
  </div>
</template>

<style scoped>
.u-skeleton {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.u-skeleton.has-shapes {
  position: relative;
  display: block;
}

.u-skeleton.is-fullscreen {
  overflow: hidden;
}

.u-skeleton__row {
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-skeleton);
}

.u-skeleton__shape {
  position: absolute;
  background: var(--uilo-color-bg-skeleton);
}

.u-skeleton__lines {
  position: absolute;
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
}

.u-skeleton__line {
  display: block;
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-skeleton);
}

.u-skeleton.is-animated .u-skeleton__row,
.u-skeleton.is-animated .u-skeleton__shape,
.u-skeleton.is-animated .u-skeleton__line {
  background-image: var(--uilo-gradient-shimmer);
  background-size: 200% 100%;
  animation: u-skeleton-shimmer calc(var(--uilo-duration-slow) * 6) ease-in-out infinite;
}

@keyframes u-skeleton-shimmer {
  from {
    background-position: 200% 0;
  }

  to {
    background-position: -200% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .u-skeleton.is-animated .u-skeleton__row,
  .u-skeleton.is-animated .u-skeleton__shape,
  .u-skeleton.is-animated .u-skeleton__line {
    animation: none;
  }
}
</style>
