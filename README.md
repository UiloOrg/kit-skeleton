# USkeleton 骨架屏

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

加载中的占位骨架。

- 分类：反馈
- 起始版本：0.1.0
- 文档：[skeleton](../../../docs/components/skeleton.md)

## 安装

```bash
pnpm add @uilo/kit-skeleton
```

按需引入样式：

```ts
import '@uilo/kit-skeleton/style.css';
```

## 使用

```vue
<script setup lang="ts">
import { USkeleton } from '@uilo/kit-skeleton';
</script>

<template>
  <USkeleton :rows="3" />
</template>
```

## API

### 属性

| 属性        | 类型      | 默认值   | 说明               |
| ----------- | --------- | -------- | ------------------ |
| `rows?`     | `number`  | `3`      | 行数。             |
| `animated?` | `boolean` | `true`   | 是否播放扫光动效。 |
| `width?`    | `string`  | `'100%'` | 每行宽度。         |
| `height?`   | `string`  | `'12px'` | 每行高度。         |

## 示例

- `BasicDemo.vue`：基础用法
