# USkeleton Skeleton

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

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
- `PageDemo.en-US.vue`: Article page skeleton
- `ShapesDemo.en-US.vue`: Generated shapes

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
