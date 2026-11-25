# USkeleton 骨架屏

[English](https://github.com/UiloOrg/kit-skeleton/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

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
- `FeaturesDemo.vue`：静态骨架屏
- `ShapesDemo.vue`：形状构建
- `PageDemo.vue`：文章页骨架屏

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

### 类型定义

#### `SkeletonShape`

基于真实 DOM 抽象出的骨架形状（坐标相对骨架容器）。

| 字段      | 类型                | 默认值 | 说明                         |
| --------- | ------------------- | ------ | ---------------------------- |
| `type`    | `SkeletonShapeType` | `—`    | 形状类型。                   |
| `x`       | `number`            | `—`    | 相对容器的左边距。           |
| `y`       | `number`            | `—`    | 相对容器的上边距。           |
| `width`   | `number`            | `—`    | 宽度。                       |
| `height`  | `number`            | `—`    | 高度。                       |
| `radius?` | `number`            | `—`    | 圆角；`circle` 忽略该值。    |
| `rows?`   | `number`            | `—`    | 文本行数；仅 `text` 使用。   |
| `gap?`    | `number`            | `—`    | 文本行间距；仅 `text` 使用。 |

#### `SkeletonShapeType`

骨架形状类型。

```ts
'rect' | 'circle' | 'text';
```
