# @bg-effects/iridescence

[English](./README.md) | [简体中文](./README_CN.md)

基于 WebGL 的迷幻虹彩背景特效，创造流动的色彩变换图案。

[在线演示](https://huangzida.github.io/iridescence/)

---

### 特性

- 🌈 **动态虹彩**: 实时光彩变换模式，强度可调整
- ⚡ **性能优化**: 高效 WebGL 着色器，流畅 60fps 动画
- 🎛️ **交互控制**: 通过调试面板实时调整参数
- 🌍 **多语言支持**: 内置中英文本地化
- 📦 **易于集成**: 简单的 Vue 组件，最小化配置

### 安装

```bash
pnpm add @bg-effects/iridescence ogl
```

> **注意**: `ogl` 是 peer dependency，需要手动安装。

### 快速开始

```vue
<script setup>
import { Iridescence } from '@bg-effects/iridescence'
</script>

<template>
  <div style="width: 100vw; height: 100vh;">
    <Iridescence 
      color="#ffffff"
      :speed="1.0"
      :scale="1.0"
      :iridescence="1.0"
      :grain="0.05"
    />
  </div>
</template>
```

### API 参考

#### 属性 (Props)

| 属性名 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `color` | `string` | `'#ffffff'` | 效果基础颜色 (十六进制字符串) |
| `speed` | `number` | `1.0` | 动画速度 (0.1 - 5.0) |
| `scale` | `number` | `1.0` | 图案缩放 (0.5 - 3.0) |
| `iridescence` | `number` | `1.0` | 虹彩强度 (0.0 - 2.0) |
| `grain` | `number` | `0.05` | 噪点强度 (0.0 - 0.2) |
| `debug` | `boolean` | `false` | 启用调试面板 |
| `lang` | `'zh-CN' \| 'en'` | `'zh-CN'` | 界面语言 |

#### 预设效果

组件包含多个内置预设：

- **默认**: 平衡设置，适合一般用途
- **动感**: 高速、鲜艳的模式
- **宁静**: 缓慢、平和的动画

### 本地开发

```bash
# 安装依赖
pnpm install

# 构建包
pnpm build

# 类型检查
pnpm typecheck
```

### 许可

MIT