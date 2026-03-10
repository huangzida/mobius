<script setup lang="ts">
import { ref, computed } from 'vue'
import { Slider, ColorPicker, ButtonGroup, Toggle, SubTabs, type ButtonOption } from '@bg-effects/shared'
import zhCN from '../locales/zh-CN.json'
import en from '../locales/en.json'
import type { MobiusProps } from '../types'

const props = defineProps<{
  lang?: 'zh-CN' | 'en'
}>()

const config = defineModel<MobiusProps>('config', { required: true })

const activeTab = ref<'basic' | 'geometry' | 'particles' | 'lighting'>('basic')

defineExpose({
  activeTab
})

const i18n: Record<string, any> = {
  'zh-CN': zhCN,
  'en': en
}

const t = (path: string) => {
  const dict = i18n[props.lang || 'zh-CN']
  return path.split('.').reduce((obj: any, key) => obj?.[key], dict) || path
}

interface SubTabItem {
  id: string
  label: string
}

const subTabs = computed((): SubTabItem[] => [
  { id: 'basic', label: t('tabs.basic') },
  { id: 'geometry', label: t('tabs.geometry') },
  { id: 'particles', label: t('tabs.particles') },
  { id: 'lighting', label: t('tabs.lighting') }
])

const flowPatternOptions = computed((): ButtonOption<'forward' | 'reverse' | 'bidirectional'>[] => [
  { label: t('flowPatterns.forward'), value: 'forward' },
  { label: t('flowPatterns.reverse'), value: 'reverse' },
  { label: t('flowPatterns.bidirectional'), value: 'bidirectional' }
])
</script>

<template>
  <div class="flex flex-col gap-6 text-white/90">
    <!-- SubTabs -->
    <SubTabs v-model="activeTab" :tabs="subTabs" />

    <!-- Controls Container -->
    <div class="flex flex-col gap-6 p-1 pointer-events-auto overflow-y-auto max-h-[400px] custom-scrollbar pr-2">
      <!-- Basic Tab -->
      <div v-if="activeTab === 'basic'" class="flex flex-col gap-6">
        <Slider
          v-model="config.rotationSpeed"
          :label="t('labels.rotationSpeed')"
          :min="0"
          :max="2"
          :step="0.01"
        />
        <Slider
          v-model="config.particleSpeed"
          :label="t('labels.particleSpeed')"
          :min="0"
          :max="3"
          :step="0.1"
        />
        <Slider
          v-model="config.timeSpeed"
          :label="t('labels.timeSpeed')"
          :min="0"
          :max="2"
          :step="0.1"
        />
        <ColorPicker
          v-model="config.color1"
          :label="t('labels.color1')"
        />
        <ColorPicker
          v-model="config.color2"
          :label="t('labels.color2')"
        />
        <ColorPicker
          v-model="config.particleColor"
          :label="t('labels.particleColor')"
        />
      </div>

      <!-- Geometry Tab -->
      <div v-if="activeTab === 'geometry'" class="flex flex-col gap-6">
        <Slider
          v-model="config.radius"
          :label="t('labels.radius')"
          :min="2"
          :max="8"
          :step="0.1"
        />
        <Slider
          v-model="config.width"
          :label="t('labels.width')"
          :min="0.2"
          :max="2"
          :step="0.1"
        />
        <Slider
          v-model="config.segments"
          :label="t('labels.segments')"
          :min="32"
          :max="256"
          :step="32"
        />
        <Slider
          v-model="config.warpAmount"
          :label="t('labels.warpAmount')"
          :min="0"
          :max="1"
          :step="0.01"
        />
        <Slider
          v-model="config.warpFrequency"
          :label="t('labels.warpFrequency')"
          :min="1"
          :max="10"
          :step="1"
        />
        <Slider
          v-model="config.warpSpeed"
          :label="t('labels.warpSpeed')"
          :min="0"
          :max="3"
          :step="0.1"
        />
      </div>

      <!-- Particles Tab -->
      <div v-if="activeTab === 'particles'" class="flex flex-col gap-6">
        <Slider
          v-model="config.particleCount"
          :label="t('labels.particleCount')"
          :min="100"
          :max="5000"
          :step="100"
        />
        <Slider
          v-model="config.particleSize"
          :label="t('labels.particleSize')"
          :min="1"
          :max="10"
          :step="0.5"
        />
        <Slider
          v-model="config.trailLength"
          :label="t('labels.trailLength')"
          :min="0.1"
          :max="1"
          :step="0.1"
        />
        <Slider
          v-model="config.glowIntensity"
          :label="t('labels.glowIntensity')"
          :min="0"
          :max="2"
          :step="0.1"
        />
        <ColorPicker
          v-model="config.particleColor"
          :label="t('labels.particleColor')"
        />
        <ButtonGroup
          v-model="config.flowPattern"
          :label="t('labels.flowPattern')"
          :options="flowPatternOptions"
          :columns="3"
        />
      </div>

      <!-- Lighting Tab -->
      <div v-if="activeTab === 'lighting'" class="flex flex-col gap-6">
        <Slider
          v-model="config.ambient"
          :label="t('labels.ambient')"
          :min="0"
          :max="1"
          :step="0.01"
        />
        <Toggle
          v-model="config.wireframe"
          :label="t('labels.wireframe')"
        />
        <Slider
          v-model="config.wireframeGlow"
          :label="t('labels.wireframeGlow')"
          :min="0"
          :max="2"
          :step="0.1"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.2);
}
</style>
