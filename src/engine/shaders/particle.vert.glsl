#version 300 es

// Instanced particle rendering
in vec3 position;  // Quad vertices (-0.5 to 0.5)
in float particleId; // Particle ID for offset calculations

// Uniforms
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uParticleSize;
uniform float uParticleSpeed;
uniform float uTrailLength;
uniform float uRadius;
uniform int uFlowPattern; // 0=forward, 1=reverse, 2=bidirectional

// Varyings
out float vAlpha;
out vec2 vUv;

// Mobius curve calculation
vec3 getMobiusPosition(float t, float radius) {
  float u = t * 6.28318; // 0 to 2π
  float cosU = cos(u);
  float sinU = sin(u);
  float cosHalfU = cos(u * 0.5);
  
  float x = (radius + 0.0 * cosHalfU) * cosU;
  float y = (radius + 0.0 * cosHalfU) * sinU;
  float z = 0.0 * sin(u * 0.5);
  
  return vec3(x, y, z);
}

void main() {
  // Calculate particle progress along the strip
  float baseProgress = particleId / 1000.0; // Normalize particle ID
  float speed = uParticleSpeed * 0.05;
  
  float progress;
  if (uFlowPattern == 0) {
    // Forward
    progress = mod(baseProgress + uTime * speed, 1.0);
  } else if (uFlowPattern == 1) {
    // Reverse
    progress = mod(baseProgress - uTime * speed, 1.0);
  } else {
    // Bidirectional
    float direction = mod(particleId, 2.0) * 2.0 - 1.0; // -1 or 1
    progress = mod(baseProgress + uTime * speed * direction, 1.0);
  }
  
  // Get position on Mobius curve
  vec3 particlePos = getMobiusPosition(progress, uRadius);
  
  // Trail fade effect
  float trailFade = 1.0 - smoothstep(0.0, uTrailLength, 
    mod(uTime * speed - baseProgress + 1.0, 1.0));
  vAlpha = trailFade * 0.8;
  
  // Billboard particle (face camera)
  vec3 worldPos = particlePos + position * uParticleSize * 0.01;
  
  vUv = position.xy + 0.5;
  
  gl_Position = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);
}
