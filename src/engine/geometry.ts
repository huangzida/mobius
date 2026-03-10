/**
 * Mobius Strip Geometry Generation
 * Uses parametric equations to generate the single-sided surface
 */

import type { MobiusGeometry } from '../types'

/**
 * Generate Mobius strip geometry using parametric equations
 * 
 * Parametric equations:
 * x = (R + v*cos(u/2)) * cos(u)
 * y = (R + v*cos(u/2)) * sin(u)
 * z = v * sin(u/2)
 * 
 * Where:
 * - u ∈ [0, 2π] (around the strip)
 * - v ∈ [-width/2, width/2] (across the strip width)
 * - u/2 creates the half-twist (key to Mobius topology)
 * 
 * @param radius - Radius of the strip (distance from origin)
 * @param width - Width of the strip
 * @param segments - Number of segments (higher = smoother, more vertices)
 * @returns Geometry data with positions, UVs, and indices
 */
export function generateMobiusStrip(
  radius: number,
  width: number,
  segments: number
): MobiusGeometry {
  const positions: number[] = []
  const uvs: number[] = []
  const indices: number[] = []

  // Generate vertices
  for (let i = 0; i <= segments; i++) {
    // u parameter: loop around the strip
    const u = (i / segments) * Math.PI * 2

    for (let j = 0; j <= 1; j++) {
      // v parameter: across the width (-width/2 to +width/2)
      const v = (j - 0.5) * width

      // Mobius strip parametric equations
      // Key: u/2 creates the half-twist
      const cosU = Math.cos(u)
      const sinU = Math.sin(u)
      const cosHalfU = Math.cos(u / 2)
      const sinHalfU = Math.sin(u / 2)

      const radiusPlusV = radius + v * cosHalfU

      const x = radiusPlusV * cosU
      const y = radiusPlusV * sinU
      const z = v * sinHalfU

      positions.push(x, y, z)

      // UV coordinates for texture mapping and effects
      uvs.push(i / segments, j)
    }
  }

  // Generate triangle indices
  for (let i = 0; i < segments; i++) {
    const a = i * 2
    const b = a + 1
    const c = (i + 1) * 2
    const d = c + 1

    // Two triangles per quad
    indices.push(a, b, c)
    indices.push(b, d, c)
  }

  return {
    positions: new Float32Array(positions),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices)
  }
}

/**
 * Calculate a point on the Mobius strip curve
 * Used for positioning particles along the strip
 * 
 * @param u - Parameter along the strip [0, 2π]
 * @param radius - Strip radius
 * @returns [x, y, z] position
 */
export function getMobiusPoint(
  u: number,
  radius: number
): [number, number, number] {
  const cosU = Math.cos(u)
  const sinU = Math.sin(u)
  const cosHalfU = Math.cos(u / 2)
  
  const x = (radius + 0 * cosHalfU) * cosU
  const y = (radius + 0 * cosHalfU) * sinU
  const z = 0 * Math.sin(u / 2)
  
  return [x, y, z]
}
