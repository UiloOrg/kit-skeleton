# USkeleton Skeleton

English | [简体中文](https://github.com/UiloOrg/kit-skeleton/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Placeholder skeleton while loading. Use the `@uilo/cli-skeleton` CLI plugin to generate shapes from a real page.

- Category：Feedback
- Since：0.1.0
- Repository：[UiloOrg/kit-skeleton](https://github.com/UiloOrg/kit-skeleton)

## Install

```bash
pnpm add @uilo/kit-skeleton
```

## Usage

```vue
<script setup lang="ts">
import { USkeleton } from '@uilo/kit-skeleton';
</script>

<template>
  <USkeleton :rows="3" />
</template>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Static skeleton
- `ShapesDemo.en-US.vue`: Generated shapes
- `PageDemo.en-US.vue`: Article page skeleton

## API

### Props

| Prop          | Type              | Default     | Description                                                             |
| ------------- | ----------------- | ----------- | ----------------------------------------------------------------------- |
| `rows?`       | `number`          | `3`         | Row count.                                                              |
| `animated?`   | `boolean`         | `true`      | Whether shimmering.                                                     |
| `width?`      | `string`          | `'100%'`    | Row width.                                                              |
| `height?`     | `string`          | `'12px'`    | Row height.                                                             |
| `shapes?`     | `SkeletonShape[]` | `undefined` | —                                                                       |
| `fullscreen?` | `boolean`         | `true`      | Whether shape mode uses the viewport height (100vh) and clips overflow. |

### Type definitions

#### `SkeletonShape`

基于真实 DOM 抽象出的骨架形状（坐标相对骨架容器）。

| Field     | Type                | Default | Description                  |
| --------- | ------------------- | ------- | ---------------------------- |
| `type`    | `SkeletonShapeType` | `—`     | 形状类型。                   |
| `x`       | `number`            | `—`     | 相对容器的左边距。           |
| `y`       | `number`            | `—`     | 相对容器的上边距。           |
| `width`   | `number`            | `—`     | 宽度。                       |
| `height`  | `number`            | `—`     | 高度。                       |
| `radius?` | `number`            | `—`     | 圆角；`circle` 忽略该值。    |
| `rows?`   | `number`            | `—`     | 文本行数；仅 `text` 使用。   |
| `gap?`    | `number`            | `—`     | 文本行间距；仅 `text` 使用。 |

#### `SkeletonShapeType`

骨架形状类型。

```ts
'rect' | 'circle' | 'text';
```
