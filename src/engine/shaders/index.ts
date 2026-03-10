/**
 * Shader Exports
 * Import GLSL files as raw strings
 */

import mobiusVertexShader from './mobius.vert.glsl?raw'
import mobiusFragmentShader from './mobius.frag.glsl?raw'
import particleVertexShader from './particle.vert.glsl?raw'
import particleFragmentShader from './particle.frag.glsl?raw'

export { 
  mobiusVertexShader, 
  mobiusFragmentShader,
  particleVertexShader,
  particleFragmentShader
}