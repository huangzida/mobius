/**
 * Mobius Strip Props and Configuration Types
 */

export interface MobiusProps {
  // Standard props
  className?: string
  debug?: boolean
  lang?: 'zh-CN' | 'en'
  quality?: number

  // Basic tab - Animation speeds
  rotationSpeed?: number
  particleSpeed?: number
  timeSpeed?: number

  // Basic tab - Colors
  color1?: string
  color2?: string
  particleColor?: string

  // Geometry tab - Shape
  radius?: number
  width?: number
  segments?: number

  // Geometry tab - Deformation
  warpAmount?: number
  warpFrequency?: number
  warpSpeed?: number

  // Particles tab
  particleCount?: number
  particleSize?: number
  trailLength?: number
  flowPattern?: 'forward' | 'reverse' | 'bidirectional'
  glowIntensity?: number

  // Lighting tab
  ambient?: number
  wireframe?: boolean
  wireframeGlow?: number
}

export interface MobiusEngineConfig {
  // All non-optional properties from MobiusProps
  rotationSpeed: number
  particleSpeed: number
  timeSpeed: number
  color1: string
  color2: string
  particleColor: string
  radius: number
  width: number
  segments: number
  warpAmount: number
  warpFrequency: number
  warpSpeed: number
  particleCount: number
  particleSize: number
  trailLength: number
  flowPattern: 'forward' | 'reverse' | 'bidirectional'
  glowIntensity: number
  ambient: number
  wireframe: boolean
  wireframeGlow: number
  quality: number
}

export interface MobiusGeometry {
  positions: Float32Array
  uvs: Float32Array
  indices: Uint16Array
}
