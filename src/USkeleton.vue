<script lang="ts">
/**
 * 骨架形状类型。
 * @en Skeleton shape type.
 */
export type SkeletonShapeType = 'rect' | 'circle' | 'text';

/**
 * 基于真实 DOM 抽象出的骨架形状（坐标相对骨架容器）。
 * @en Skeleton shape abstracted from real DOM (coordinates relative to the skeleton container).
 */
export interface SkeletonShape {
  /**
   * 形状类型。
   * @en Shape type.
   */
  type: SkeletonShapeType;
  /**
   * 相对容器的左边距。
   * @en Offset from the container's left edge.
   */
  x: number;
  /**
   * 相对容器的上边距。
   * @en Offset from the container's top edge.
   */
  y: number;
  /**
   * 宽度。
   * @en Width.
   */
  width: number;
  /**
   * 高度。
   * @en Height.
   */
  height: number;
  /**
   * 圆角；`circle` 忽略该值。
   * @en Corner radius; ignored when `circle`.
   */
  radius?: number;
  /**
   * 文本行数；仅 `text` 使用。
   * @en Number of text lines; only used by `text`.
   */
  rows?: number;
  /**
   * 文本行间距；仅 `text` 使用。
   * @en Text line gap; only used by `text`.
   */
  gap?: number;
}

/** 骨架屏属性。 */
export interface Props {
  /**
   * 行数；未提供 `shapes` 时生效。
   * @default 3
   */
  rows?: number;
  /**
   * 是否播放扫光动效。
   * @default true
   */
  animated?: boolean;
  /**
   * 每行宽度；未提供 `shapes` 时生效。
   * @default '100%'
   * @en Row width when `shapes` is omitted.
   */
  width?: string | number;
  /**
   * 每行高度；未提供 `shapes` 时生效。
   * @default '12px'
   * @en Row height when `shapes` is omitted.
   */
  height?: string | number;
  /**
   * 形状列表；提供时按绝对定位渲染。
   * @default undefined
   */
  shapes?: SkeletonShape[];
  /**
   * 形状模式是否按动态视口高度（100dvh）渲染并裁剪超出内容。
   * @default true
   */
  fullscreen?: boolean;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { px } from '@uilo/kit-unit';
import { computed } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  rows: 3,
  animated: true,
  width: '100%',
  height: 'var(--uilo-size-12)',
  shapes: () => [],
  fullscreen: true,
});
const props = useComponentProps('USkeleton', rawProps);

const hasShapes = computed(() => (props.shapes?.length ?? 0) > 0);

const shapesHeight = computed(() =>
  (props.shapes ?? []).reduce((max, shape) => Math.max(max, shape.y + shape.height), 0),
);

const design = (value: number): string => px(value);

const rootStyle = computed(() => {
  if (!hasShapes.value) return undefined;
  return props.fullscreen ? { height: '100dvh' } : { height: design(shapesHeight.value) };
});

const shapeStyle = (shape: SkeletonShape): Record<string, string> => ({
  left: design(shape.x),
  top: design(shape.y),
  width: design(shape.width),
  height: design(shape.height),
  borderRadius:
    shape.type === 'circle' ? '50%' : shape.radius ? design(shape.radius) : 'var(--uilo-radius-sm)',
});

const lineRows = (shape: SkeletonShape): number => Math.max(1, shape.rows ?? 1);

const lineStyle = (shape: SkeletonShape, index: number): Record<string, string> => {
  const rows = lineRows(shape);
  const gap = shape.gap ?? 0;
  return {
    height: design(Math.max(1, (shape.height - gap * (rows - 1)) / rows)),
    width: index === rows - 1 && rows > 1 ? '60%' : '100%',
  };
};

const linesStyle = (shape: SkeletonShape): Record<string, string> => ({
  ...shapeStyle(shape),
  gap: design(shape.gap ?? 0),
});

const toSize = (value: string | number): string =>
  typeof value === 'number' ? design(value) : value;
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
          :style="linesStyle(shape)"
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
      <div
        v-for="row in rows"
        :key="row"
        class="u-skeleton__row"
        :style="{ width: toSize(width), height: toSize(height) }"
      />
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
