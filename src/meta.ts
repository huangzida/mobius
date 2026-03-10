import { generateRandomPalette, rand, sample } from '@bg-effects/shared'
import type { EffectMeta } from '@bg-effects/core'
import type { MobiusProps } from './types'

export const meta: EffectMeta<MobiusProps> = {
  id: 'mobius',
  name: {
    en: 'Mobius Strip',
    'zh-CN': '莫比乌斯环'
  },
  category: 'art',
  version: '1.0.0',

  defaultConfig: {
    debug: false,
    lang: 'zh-CN',
    // Basic
    rotationSpeed: 0.3,
    particleSpeed: 1.0,
    timeSpeed: 1.0,
    color1: '#00ffff',
    color2: '#ff00ff',
    particleColor: '#ffffff',

    // Geometry
    radius: 4,
    width: 0.8,
    segments: 128,
    warpAmount: 0.3,
    warpFrequency: 3,
    warpSpeed: 1.0,

    // Particles
    particleCount: 800,
    particleSize: 3,
    trailLength: 0.5,
    flowPattern: 'forward',
    glowIntensity: 0.8,

    // Lighting
    ambient: 0.3,
    wireframe: true,
    wireframeGlow: 1.0,

    // Standard
    quality: 1.0
  },

  randomize: (current: MobiusProps, tab?: string) => {
    const result = { ...current }

    if (!tab) {
      // Global randomization
      const colors = generateRandomPalette(3)
      result.color1 = colors[0]
      result.color2 = colors[1]
      result.particleColor = colors[2]

      result.rotationSpeed = rand(0.1, 0.8)
      result.particleSpeed = rand(0.5, 2.0)
      result.warpAmount = rand(0.1, 0.6)
      result.particleCount = Math.floor(rand(400, 2000))

      return result
    }

    // Tab-specific randomization
    if (tab === 'basic') {
      result.rotationSpeed = rand(0.1, 0.8)
      result.particleSpeed = rand(0.5, 2.0)
      result.timeSpeed = rand(0.5, 1.5)
      const colors = generateRandomPalette(3)
      result.color1 = colors[0]
      result.color2 = colors[1]
      result.particleColor = colors[2]
      return result
    }

    if (tab === 'geometry') {
      result.radius = rand(3, 6)
      result.width = rand(0.5, 1.2)
      result.segments = Math.floor(rand(96, 256))
      result.warpAmount = rand(0.1, 0.7)
      result.warpFrequency = rand(2, 6)
      result.warpSpeed = rand(0.5, 2.0)
      return result
    }

    if (tab === 'particles') {
      result.particleCount = Math.floor(rand(400, 3000))
      const colors = generateRandomPalette(1)
      result.particleColor = colors[0]
      result.particleSize = rand(2, 6)
      result.trailLength = rand(0.2, 0.8)
      result.glowIntensity = rand(0.5, 1.5)
      result.flowPattern = sample(['forward', 'reverse', 'bidirectional']) as any
      return result
    }

    if (tab === 'lighting') {
      result.ambient = rand(0.2, 0.6)
      result.wireframe = Math.random() > 0.3 // 70% 概率打开
      result.wireframeGlow = rand(0.5, 2.0)
      return result
    }

    return result
  },

  presets: [
    {
      id: 'mobius_quantum',
      name: {
        en: 'Quantum Entanglement',
        'zh-CN': '量子纠缠'
      },
      config: {
        rotationSpeed: 0.8,
        particleSpeed: 2.5,
        timeSpeed: 1.0,
        color1: '#00ffff',
        color2: '#ff00ff',
        particleColor: '#ffffff',
        radius: 4,
        width: 0.8,
        segments: 192,
        warpAmount: 0.6,
        warpFrequency: 5,
        warpSpeed: 1.5,
        particleCount: 2000,
        particleSize: 2,
        trailLength: 0.4,
        flowPattern: 'bidirectional',
        glowIntensity: 1.5,
        ambient: 0.2,
        wireframe: true,
        wireframeGlow: 1.8,
        quality: 1.0
      }
    },
    {
      id: 'mobius_spacetime',
      name: {
        en: 'Spacetime Walk',
        'zh-CN': '时空漫步'
      },
      config: {
        rotationSpeed: 0.15,
        particleSpeed: 0.6,
        timeSpeed: 1.0,
        color1: '#1e3a8a',
        color2: '#312e81',
        particleColor: '#fbbf24',
        radius: 4,
        width: 0.8,
        segments: 128,
        warpAmount: 0.15,
        warpFrequency: 2,
        warpSpeed: 0.8,
        particleCount: 400,
        particleSize: 3,
        trailLength: 0.7,
        flowPattern: 'forward',
        glowIntensity: 0.5,
        ambient: 0.4,
        wireframe: true,
        wireframeGlow: 0.5,
        quality: 1.0
      }
    },
    {
      id: 'mobius_data',
      name: {
        en: 'Data Torrent',
        'zh-CN': '数据洪流'
      },
      config: {
        rotationSpeed: 0.5,
        particleSpeed: 1.8,
        timeSpeed: 1.0,
        color1: '#7c3aed',
        color2: '#ec4899',
        particleColor: '#06b6d4',
        radius: 4,
        width: 0.8,
        segments: 160,
        warpAmount: 0.4,
        warpFrequency: 4,
        warpSpeed: 1.2,
        particleCount: 3500,
        particleSize: 2,
        trailLength: 0.3,
        flowPattern: 'forward',
        glowIntensity: 1.2,
        ambient: 0.3,
        wireframe: true,
        wireframeGlow: 2.0,
        quality: 1.0
      }
    },
    {
      id: 'mobius_zen',
      name: {
        en: 'Zen Meditation',
        'zh-CN': '禅意冥想'
      },
      config: {
        rotationSpeed: 0.08,
        particleSpeed: 0.3,
        timeSpeed: 1.0,
        color1: '#065f46',
        color2: '#064e3b',
        particleColor: '#d4af37',
        radius: 4,
        width: 0.6,
        segments: 128,
        warpAmount: 0.1,
        warpFrequency: 1,
        warpSpeed: 0.5,
        particleCount: 200,
        particleSize: 4,
        trailLength: 0.3,
        flowPattern: 'forward',
        glowIntensity: 0.4,
        ambient: 0.5,
        wireframe: true,
        wireframeGlow: 0.3,
        quality: 1.0
      }
    },
    {
      id: 'mobius_minimal',
      name: {
        en: 'Minimal Geometry',
        'zh-CN': '极简几何'
      },
      config: {
        rotationSpeed: 0.25,
        particleSpeed: 1.0,
        timeSpeed: 1.0,
        color1: '#ffffff',
        color2: '#e5e7eb',
        particleColor: '#3b82f6',
        radius: 4,
        width: 0.8,
        segments: 128,
        warpAmount: 0.0,
        warpFrequency: 3,
        warpSpeed: 1.0,
        particleCount: 600,
        particleSize: 2.5,
        trailLength: 0.5,
        flowPattern: 'forward',
        glowIntensity: 0.6,
        ambient: 0.6,
        wireframe: true,
        wireframeGlow: 1.5,
        quality: 1.0
      }
    }
  ]
}