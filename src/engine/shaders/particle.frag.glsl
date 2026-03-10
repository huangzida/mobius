#version 300 es
precision highp float;

// Varyings
in float vAlpha;
in vec2 vUv;

// Uniforms
uniform vec3 uParticleColor;
uniform float uGlowIntensity;

// Output
out vec4 fragColor;

void main() {
  // Circular particle shape with glow
  vec2 center = vec2(0.5);
  float dist = length(vUv - center);
  
  // Soft particle edge
  float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
  alpha = pow(alpha, 2.0); // Sharper falloff
  
  // Glow effect
  float glow = exp(-dist * 4.0) * uGlowIntensity;
  
  vec3 color = uParticleColor * (1.0 + glow);
  
  fragColor = vec4(color, alpha * vAlpha);
}
