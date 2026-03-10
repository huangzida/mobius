/**
 * MobiusEngine - Main rendering engine for Mobius strip
 * Manages OGL scene, geometry, and animation loop
 */

import { Camera, Geometry, Mesh, Program, Renderer, Transform } from 'ogl'
import { hexToRgbNormalized } from '@bg-effects/shared'
import type { MobiusEngineConfig } from '../types'
import { defu } from 'defu'
import { meta } from '../meta'
import { generateMobiusStrip } from './geometry'
import { 
  mobiusVertexShader, 
  mobiusFragmentShader,
  particleVertexShader,
  particleFragmentShader 
} from './shaders'

export class MobiusEngine {
  private renderer: Renderer
  private gl: any
  private camera: Camera
  private scene: Transform

  // Mobius strip mesh
  private mobiusGeometry!: Geometry
  private mobiusProgram!: Program
  private mobiusMesh!: Mesh

  // Particle system
  private particleGeometry!: Geometry
  private particleProgram!: Program
  private particleMesh!: Mesh

  // Animation state
  private time: number = 0
  private isPaused: boolean = false
  private raf: number = 0

  // Config
  private config: MobiusEngineConfig
  private container: HTMLElement

  constructor(container: HTMLElement, config: MobiusEngineConfig) {
    this.container = container
    this.config = defu(config, meta.defaultConfig) as MobiusEngineConfig

    console.log('[MobiusEngine] Constructor START', { 
      container: container?.tagName, 
      config: { ...this.config } 
    })

    // Initialize OGL renderer
    const dpr = Math.min(window.devicePixelRatio || 1, config.quality)
    console.log('[MobiusEngine] Creating renderer', { dpr })

    this.renderer = new Renderer({
      webgl: 2,
      alpha: true,
      antialias: false,
      dpr
    })

    this.gl = this.renderer.gl as any
    console.log('[MobiusEngine] WebGL context created', { 
      glVersion: this.gl?.VERSION,
      isWebGL2: this.gl instanceof WebGL2RenderingContext 
    })

    const canvas = this.gl.canvas as HTMLCanvasElement
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.display = 'block'
    container.appendChild(canvas)

    // Setup camera
    this.camera = new Camera(this.gl, { fov: 45 })
    this.camera.position.set(0, 0, 20) // 增加相机距离确保看到完整莫比乌斯环
    console.log('[MobiusEngine] Camera created')

    // Create scene root
    this.scene = new Transform()
    console.log('[MobiusEngine] Scene created')

    // Create Mobius strip
    try {
      this.createMobiusStrip()
      console.log('[MobiusEngine] Mobius strip created successfully')
    } catch (error) {
      console.error('[MobiusEngine] ERROR creating Mobius strip:', error)
      throw error
    }

    // Create particle system
    try {
      this.createParticleSystem()
      console.log('[MobiusEngine] Particle system created successfully')
    } catch (error) {
      console.error('[MobiusEngine] ERROR creating particle system:', error)
      throw error
    }

    // Handle resize (with initial size check)
    this.handleResize()
    window.addEventListener('resize', this.handleResize)
    console.log('[MobiusEngine] Resize handler attached')

    // Start render loop
    console.log('[MobiusEngine] Starting render loop')
    this.render()
    console.log('[MobiusEngine] Constructor COMPLETE')
  }

  private createMobiusStrip() {
    // Generate geometry
    const geomData = generateMobiusStrip(
      this.config.radius,
      this.config.width,
      this.config.segments
    )

    this.mobiusGeometry = new Geometry(this.gl, {
      position: { size: 3, data: geomData.positions },
      uv: { size: 2, data: geomData.uvs },
      index: { data: geomData.indices }
    })

    // Create program with shaders
    this.mobiusProgram = new Program(this.gl, {
      vertex: mobiusVertexShader,
      fragment: mobiusFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uRotationSpeed: { value: this.config.rotationSpeed },
        uWarpAmount: { value: this.config.warpAmount },
        uWarpFrequency: { value: this.config.warpFrequency },
        uWarpSpeed: { value: this.config.warpSpeed },
        uColor1: { value: hexToRgbNormalized(this.config.color1) },
        uColor2: { value: hexToRgbNormalized(this.config.color2) },
        uAmbient: { value: this.config.ambient },
        uWireframe: { value: this.config.wireframe },
        uWireframeGlow: { value: this.config.wireframeGlow }
      },
      cullFace: null, // 禁用背面剔除，确保双面渲染
      transparent: false,
      depthTest: true,
      depthWrite: true
    })

    // Create mesh
    this.mobiusMesh = new Mesh(this.gl as any, {
      geometry: this.mobiusGeometry,
      program: this.mobiusProgram
    })
    this.mobiusMesh.setParent(this.scene)
  }

  private createParticleSystem() {
    console.log('[MobiusEngine] createParticleSystem START', {
      particleCount: this.config.particleCount,
      gl: !!this.gl,
      glContext: this.gl?.constructor?.name
    })

    const count = this.config.particleCount

    // Single quad for each particle (instanced)
    const quadPositions = [
      -0.5, -0.5, 0,
      0.5, -0.5, 0,
      -0.5, 0.5, 0,
      0.5, 0.5, 0
    ]

    const indices = [0, 1, 2, 2, 1, 3]

    // Generate instance IDs
    const particleIds: number[] = []
    for (let i = 0; i < count; i++) {
      particleIds.push(i)
    }

    console.log('[MobiusEngine] Creating particle geometry', {
      quadPositions: quadPositions.length,
      particleIds: particleIds.length,
      indices: indices.length
    })

    try {
      this.particleGeometry = new Geometry(this.gl, {
        position: { size: 3, data: new Float32Array(quadPositions) },
        particleId: { 
          instanced: 1, 
          size: 1, 
          data: new Float32Array(particleIds) 
        },
        index: { data: new Uint16Array(indices) }
      })
      console.log('[MobiusEngine] Particle geometry created', {
        attributes: Object.keys(this.particleGeometry.attributes || {})
      })
    } catch (error) {
      console.error('[MobiusEngine] ERROR creating particle geometry:', error)
      throw error
    }

    // Flow pattern mapping
    const flowPatternMap = {
      'forward': 0,
      'reverse': 1,
      'bidirectional': 2
    }

    console.log('[MobiusEngine] Creating particle program', {
      flowPattern: this.config.flowPattern,
      flowPatternValue: flowPatternMap[this.config.flowPattern]
    })

    try {
      this.particleProgram = new Program(this.gl, {
        vertex: particleVertexShader,
        fragment: particleFragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uParticleSize: { value: this.config.particleSize },
          uParticleSpeed: { value: this.config.particleSpeed },
          uTrailLength: { value: this.config.trailLength },
          uRadius: { value: this.config.radius },
          uFlowPattern: { value: flowPatternMap[this.config.flowPattern] },
          uParticleColor: { value: hexToRgbNormalized(this.config.particleColor) },
          uGlowIntensity: { value: this.config.glowIntensity }
        },
        transparent: true,
        depthWrite: false
      })
      console.log('[MobiusEngine] Particle program created')
    } catch (error) {
      console.error('[MobiusEngine] ERROR creating particle program:', error)
      throw error
    }

    try {
      this.particleMesh = new Mesh(this.gl as any, {
        geometry: this.particleGeometry,
        program: this.particleProgram
      })
      this.particleMesh.setParent(this.scene)
      console.log('[MobiusEngine] Particle mesh created and added to scene')
    } catch (error) {
      console.error('[MobiusEngine] ERROR creating particle mesh:', error)
      throw error
    }

    console.log('[MobiusEngine] createParticleSystem COMPLETE')
  }

  private render = () => {
    this.raf = requestAnimationFrame(this.render)

    if (!this.isPaused) {
      this.time += 0.016 * this.config.timeSpeed
    }

    try {
      // Update time uniforms
      if (this.mobiusProgram?.uniforms?.uTime) {
        this.mobiusProgram.uniforms.uTime.value = this.time
      }
      if (this.particleProgram?.uniforms?.uTime) {
        this.particleProgram.uniforms.uTime.value = this.time
      }

      // Render scene
      this.renderer.render({
        scene: this.scene,
        camera: this.camera
      })
    } catch (error) {
      console.error('[MobiusEngine] Render error:', error, {
        mobiusProgram: !!this.mobiusProgram,
        particleProgram: !!this.particleProgram,
        mobiusUniforms: !!this.mobiusProgram?.uniforms,
        particleUniforms: !!this.particleProgram?.uniforms
      })
      // Don't throw, just log - allow render loop to continue
    }
  }

  private handleResize = () => {
    const parent = this.container
    const width = parent.clientWidth || 1
    const height = parent.clientHeight || 1

    // Ensure valid dimensions
    if (width <= 0 || height <= 0) return

    this.renderer.setSize(width, height)
    this.camera.perspective({
      aspect: width / height
    })
  }

  // Standard interface methods

  pause() {
    this.isPaused = true
  }

  resume() {
    this.isPaused = false
  }

  restart() {
    this.time = 0
  }

  updateConfig(newConfig: Partial<MobiusEngineConfig>) {
    this.config = { ...this.config, ...newConfig }

    const mobiusUniforms = this.mobiusProgram.uniforms
    const particleUniforms = this.particleProgram.uniforms

    // Update Mobius uniforms
    if (newConfig.rotationSpeed !== undefined)
      mobiusUniforms.uRotationSpeed.value = newConfig.rotationSpeed
    if (newConfig.warpAmount !== undefined)
      mobiusUniforms.uWarpAmount.value = newConfig.warpAmount
    if (newConfig.warpFrequency !== undefined)
      mobiusUniforms.uWarpFrequency.value = newConfig.warpFrequency
    if (newConfig.warpSpeed !== undefined)
      mobiusUniforms.uWarpSpeed.value = newConfig.warpSpeed
    if (newConfig.color1)
      mobiusUniforms.uColor1.value = hexToRgbNormalized(newConfig.color1)
    if (newConfig.color2)
      mobiusUniforms.uColor2.value = hexToRgbNormalized(newConfig.color2)
    if (newConfig.ambient !== undefined)
      mobiusUniforms.uAmbient.value = newConfig.ambient
    if (newConfig.wireframe !== undefined)
      mobiusUniforms.uWireframe.value = newConfig.wireframe
    if (newConfig.wireframeGlow !== undefined)
      mobiusUniforms.uWireframeGlow.value = newConfig.wireframeGlow

    // Update particle uniforms
    if (newConfig.particleSize !== undefined)
      particleUniforms.uParticleSize.value = newConfig.particleSize
    if (newConfig.particleSpeed !== undefined)
      particleUniforms.uParticleSpeed.value = newConfig.particleSpeed
    if (newConfig.trailLength !== undefined)
      particleUniforms.uTrailLength.value = newConfig.trailLength
    if (newConfig.glowIntensity !== undefined)
      particleUniforms.uGlowIntensity.value = newConfig.glowIntensity
    if (newConfig.particleColor)
      particleUniforms.uParticleColor.value = hexToRgbNormalized(newConfig.particleColor)
    if (newConfig.flowPattern !== undefined) {
      const flowPatternMap = {
        'forward': 0,
        'reverse': 1,
        'bidirectional': 2
      }
      particleUniforms.uFlowPattern.value = flowPatternMap[newConfig.flowPattern]
    }

    // Regenerate geometry if shape changed
    if (
      newConfig.radius !== undefined ||
      newConfig.width !== undefined ||
      newConfig.segments !== undefined
    ) {
      // Remove old mesh from scene first
      if (this.mobiusMesh) {
        this.mobiusMesh.setParent(null)
      }
      this.createMobiusStrip()
      
      // Update particle radius
      if (newConfig.radius !== undefined) {
        this.particleProgram.uniforms.uRadius.value = newConfig.radius
      }
    }

    // Regenerate particles if count changed
    if (newConfig.particleCount !== undefined) {
      // Remove old mesh from scene first
      if (this.particleMesh) {
        this.particleMesh.setParent(null)
      }
      this.createParticleSystem()
    }
  }

  destroy() {
    cancelAnimationFrame(this.raf)
    window.removeEventListener('resize', this.handleResize)
    if (this.gl.canvas.parentElement) {
      this.gl.canvas.parentElement.removeChild(this.gl.canvas)
    }
  }
}
