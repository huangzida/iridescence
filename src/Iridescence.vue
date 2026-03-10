<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, computed } from 'vue'
import { defu } from 'defu'
import { DebugShell } from '@bg-effects/debug-ui'
import { meta } from './meta'
import ConfigPanel from './ui/ConfigPanel.vue'
import { IridescenceEngine } from './engine/IridescenceEngine'
import type { IridescenceProps } from './types'

const props = defineProps<IridescenceProps>()

// 1. Resolve Config: Merge props > meta.defaults
const config = ref(defu(props, meta.defaultConfig) as IridescenceProps)
const internalLang = ref<'zh-CN' | 'en'>(config.value.lang || 'zh-CN')
const resolvedConfig = computed(() => defu((props.debug ? config.value : props), meta.defaultConfig) as IridescenceProps)
const configPanelRef = ref<any>(null)

// 2. Sync Props (Non-debug mode only)
watch(() => props, (newProps) => {
  if (!props.debug) {
    config.value = defu(newProps, meta.defaultConfig) as IridescenceProps
  }
}, { deep: true })

watch(() => internalLang.value, (newLang) => {
  config.value.lang = newLang
})

// 3. Engine Lifecycle
let engine: IridescenceEngine | null = null
const containerRef = ref<HTMLElement>()

const engineInterface = computed(() => ({
  pause: () => engine?.pause(),
  resume: () => engine?.resume(),
  restart: () => {
    // 重置逻辑，例如重置时间或重新初始化
    engine?.updateConfig(config.value)
  }
}))

const handleRandomize = () => {
  if (meta.randomize) {
    const randomized = meta.randomize(config.value)
    config.value = {
      ...randomized,
      debug: config.value.debug,
      lang: config.value.lang,
    }
  }
}

onMounted(() => {
  if (containerRef.value) {
    engine = new IridescenceEngine(containerRef.value, config.value)
  }
  
  // Live Updates
  watch(() => config.value, (newVal) => engine?.updateConfig(newVal), { deep: true })
})

onUnmounted(() => engine?.destroy())
</script>

<template>
  <div ref="containerRef" class="absolute inset-0">
    <DebugShell
      v-if="debug"
      v-model:config="config"
      v-model:lang="internalLang"
      :meta="meta"
      :engine="engineInterface"
      @randomize="handleRandomize"
    >
      <template #settings>
        <ConfigPanel ref="configPanelRef" v-model:config="config" :lang="internalLang" />
      </template>
    </DebugShell>
  </div>
</template>
