<script setup lang="ts">
import type { IridescenceProps } from '../types'
import { Slider, ColorPicker } from '@bg-effects/shared'
import zhCN from '../locales/zh-CN.json'
import en from '../locales/en.json'

const props = defineProps<{
  lang: 'zh-CN' | 'en'
}>()

const config = defineModel<IridescenceProps>('config', { required: true })

const messages = {
  'zh-CN': zhCN,
  en: en,
}

const t = (key: keyof typeof zhCN) => {
  const currentLang = props.lang || 'zh-CN'
  return messages[currentLang]?.[key] || key
}
</script>

<template>
  <div class="space-y-4">
    <ColorPicker
      v-model="config.color"
      :label="t('color')"
    />

    <!-- Speed -->
    <Slider
      v-model="config.speed"
      :label="t('speed')"
      :min="0"
      :max="5"
      :step="0.1"
    />

    <!-- Scale -->
    <Slider
      v-model="config.scale"
      :label="t('scale')"
      :min="0.1"
      :max="5"
      :step="0.1"
    />

    <!-- Iridescence -->
    <Slider
      v-model="config.iridescence"
      :label="t('iridescence')"
      :min="0"
      :max="5"
      :step="0.1"
    />

    <!-- Grain -->
    <Slider
      v-model="config.grain"
      :label="t('grain')"
      :min="0"
      :max="0.5"
      :step="0.01"
    />
  </div>
</template>
