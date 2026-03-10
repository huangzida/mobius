<script setup lang="ts">
/**
 * Mobius - 3D Mobius Strip Background Effect
 * Main component with lifecycle management
 */
import { ref, onMounted, onUnmounted, watch, computed } from 'vue'
import { DebugShell } from '@bg-effects/debug-ui'
import { MobiusEngine } from './engine'
import { meta } from './meta'
import ConfigPanel from './ui/ConfigPanel.vue'
import { defu } from 'defu'
import type { MobiusProps, MobiusEngineConfig } from './types'

const props = defineProps<MobiusProps>()

// Internal config for debug panel
const config = ref<MobiusProps>(defu(props, meta.defaultConfig) as MobiusProps)
// Internal lang state for debug panel
const internalLang = ref<'zh-CN' | 'en'>(config.value.lang)

// Sync props to config when not in debug mode
watch(() => props, (newProps) => {
  if (!props.debug) {
    config.value = defu(newProps, meta.defaultConfig) as MobiusProps
  }
}, { deep: true })

// Refs
const configPanelRef = ref<any>(null)
const containerRef = ref<HTMLDivElement>()
let engine: MobiusEngine | null = null

// Engine interface for debug panel
const engineInterface = computed(() => ({
  pause: () => engine?.pause(),
  resume: () => engine?.resume(),
  restart: () => engine?.restart()
}))

// Randomize handler
const handleRandomize = () => {
  if (meta.randomize) {
    const currentTab = configPanelRef.value?.activeTab
    const tabValue = typeof currentTab === 'object' && currentTab?.value
      ? currentTab.value
      : currentTab
    const newConfig = meta.randomize(config.value, tabValue)
    config.value = {
      ...newConfig,
      debug: config.value.debug,
      lang: config.value.lang
    }
  }
}

// Initialize engine on mount
onMounted(() => {
  console.log('[Mobius.vue] onMounted START', {
    hasContainer: !!containerRef.value,
    config: { ...config.value }
  })

  if (!containerRef.value) {
    console.error('[Mobius.vue] Container ref is null!')
    return
  }

  try {
    const engineConfig: MobiusEngineConfig = {
      rotationSpeed: config.value.rotationSpeed!,
      particleSpeed: config.value.particleSpeed!,
      timeSpeed: config.value.timeSpeed!,
      color1: config.value.color1!,
      color2: config.value.color2!,
      particleColor: config.value.particleColor!,
      radius: config.value.radius!,
      width: config.value.width!,
      segments: config.value.segments!,
      warpAmount: config.value.warpAmount!,
      warpFrequency: config.value.warpFrequency!,
      warpSpeed: config.value.warpSpeed!,
      particleCount: config.value.particleCount!,
      particleSize: config.value.particleSize!,
      trailLength: config.value.trailLength!,
      flowPattern: config.value.flowPattern!,
      glowIntensity: config.value.glowIntensity!,
      ambient: config.value.ambient!,
      wireframe: config.value.wireframe!,
      wireframeGlow: config.value.wireframeGlow!,
      quality: config.value.quality!
    }

    console.log('[Mobius.vue] Creating engine with config:', engineConfig)
    engine = new MobiusEngine(containerRef.value, engineConfig)
    console.log('[Mobius.vue] Engine created successfully')

    // Watch config changes
    watch(() => config.value, (newConfig) => {
      console.log('[Mobius.vue] Config changed, updating engine:', newConfig)
      engine?.updateConfig({
        rotationSpeed: newConfig.rotationSpeed!,
        particleSpeed: newConfig.particleSpeed!,
        timeSpeed: newConfig.timeSpeed!,
        color1: newConfig.color1!,
        color2: newConfig.color2!,
        particleColor: newConfig.particleColor!,
        radius: newConfig.radius!,
        width: newConfig.width!,
        segments: newConfig.segments!,
        warpAmount: newConfig.warpAmount!,
        warpFrequency: newConfig.warpFrequency!,
        warpSpeed: newConfig.warpSpeed!,
        particleCount: newConfig.particleCount!,
        particleSize: newConfig.particleSize!,
        trailLength: newConfig.trailLength!,
        flowPattern: newConfig.flowPattern!,
        glowIntensity: newConfig.glowIntensity!,
        ambient: newConfig.ambient!,
        wireframe: newConfig.wireframe!,
        wireframeGlow: newConfig.wireframeGlow!,
        quality: newConfig.quality!
      })
    }, { deep: true })

    console.log('[Mobius.vue] onMounted COMPLETE')
  } catch (error) {
    console.error('[Mobius.vue] ERROR in onMounted:', error)
    throw error
  }
})

// Cleanup on unmount
onUnmounted(() => {
  engine?.destroy()
})
</script>

<template>
  <div ref="containerRef" class="absolute inset-0" :class="className">
    <DebugShell
      v-if="debug"
      v-model:config="config"
      v-model:lang="internalLang"
      :meta="meta"
      :engine="engineInterface"
      @randomize="handleRandomize"
    >
      <template #settings>
        <ConfigPanel
          ref="configPanelRef"
          v-model:config="config"
          :lang="internalLang"
        />
      </template>
    </DebugShell>
  </div>
</template>
