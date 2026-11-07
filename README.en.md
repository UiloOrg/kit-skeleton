# USkeleton Skeleton

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Placeholder skeleton while loading.

- Category：Feedback
- Since：0.1.0
- Docs：[skeleton](../../../docs/en/components/skeleton.md)

## Install

```bash
pnpm add @uilo/kit-skeleton
```

Import styles：

```ts
import '@uilo/kit-skeleton/style.css';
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

## API

### Props

| Prop        | Type      | Default  | Description         |
| ----------- | --------- | -------- | ------------------- |
| `rows?`     | `number`  | `3`      | Row count.          |
| `animated?` | `boolean` | `true`   | Whether shimmering. |
| `width?`    | `string`  | `'100%'` | Row width.          |
| `height?`   | `string`  | `'12px'` | Row height.         |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
