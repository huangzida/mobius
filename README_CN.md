# @bg-effects/mobius

[English](./README.md) | [简体中文](./README_CN.md)

基于 OGL 和 Vue 构建的高性能 3D 莫比乌斯环背景特效。

[在线演示](https://huangzida.github.io/mobius/)

## 功能模块

- 核心渲染模块：单侧拓扑莫比乌斯环网格与动态波纹形变。
- 粒子流动模块：支持正向/反向/双向流动与拖尾长度控制。
- 光照与线框模块：支持环境光、线框开关与线框发光强度调节。
- 预设与随机化模块：内置 5 组场景预设并支持按标签随机生成参数。
- 调试模块：基于 `@bg-effects/debug-ui` 提供实时可视化参数面板。

## 安装

```bash
pnpm add @bg-effects/mobius ogl
```

> `ogl` 为 peer dependency，需要在宿主项目中手动安装。

## 主要 API

- `Mobius`：用于渲染特效的 Vue 组件导出。
- `meta`：包含 `defaultConfig`、`presets`、`randomize` 的元信息导出。
- `MobiusProps`：组件全部属性的类型定义。

| 属性 | 类型 | 默认值 |
| :--- | :--- | :--- |
| `debug` | `boolean` | `false` |
| `lang` | `'zh-CN' \| 'en'` | `'zh-CN'` |
| `rotationSpeed` | `number` | `0.3` |
| `particleSpeed` | `number` | `1.0` |
| `radius` | `number` | `4` |
| `width` | `number` | `0.8` |
| `particleCount` | `number` | `800` |
| `flowPattern` | `'forward' \| 'reverse' \| 'bidirectional'` | `'forward'` |
| `wireframe` | `boolean` | `true` |
| `quality` | `number` | `1.0` |

## 使用示例

```vue
<script setup>
import { Mobius } from '@bg-effects/mobius'
</script>

<template>
  <Mobius
    debug
    lang="zh-CN"
    :rotation-speed="0.3"
    :particle-speed="1.0"
    :particle-count="1200"
    flow-pattern="bidirectional"
    :wireframe-glow="1.4"
    color1="#00ffff"
    color2="#ff00ff"
    particle-color="#ffffff"
  />
</template>
```

## 本地开发

```bash
pnpm install
pnpm dev
```

## 许可

MIT
