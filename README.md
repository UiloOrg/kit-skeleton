# USkeleton 骨架屏

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

加载中的占位骨架。推荐使用 CLI 插件 `@uilo/cli-skeleton` 从真实页面生成形状。

- 分类：反馈
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-skeleton](https://github.com/UiloOrg/kit-skeleton)

## 安装

```bash
pnpm add @uilo/kit-skeleton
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

## 示例

- `BasicDemo.vue`：基础用法
- `FeaturesDemo.vue`：FeaturesDemo
- `PageDemo.vue`：PageDemo
- `ShapesDemo.vue`：形状与样式

## API

### 属性

| 属性          | 类型              | 默认值      | 说明                                                |
| ------------- | ----------------- | ----------- | --------------------------------------------------- |
| `rows?`       | `number`          | `3`         | 行数；未提供 `shapes` 时生效。                      |
| `animated?`   | `boolean`         | `true`      | 是否播放扫光动效。                                  |
| `width?`      | `string`          | `'100%'`    | 每行宽度；未提供 `shapes` 时生效。                  |
| `height?`     | `string`          | `'12px'`    | 每行高度；未提供 `shapes` 时生效。                  |
| `shapes?`     | `SkeletonShape[]` | `undefined` | 形状列表；提供时按绝对定位渲染。                    |
| `fullscreen?` | `boolean`         | `true`      | 形状模式是否按视口高度（100vh）渲染并裁剪超出内容。 |
