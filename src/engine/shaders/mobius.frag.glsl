#version 300 es
precision highp float;

// Varyings from vertex shader
in vec2 vUv;
in vec3 vPosition;
in float vWave;

// Uniforms - colors
uniform vec3 uColor1;
uniform vec3 uColor2;

// Uniforms - lighting
uniform float uAmbient;
uniform bool uWireframe;
uniform float uWireframeGlow;

// Output
out vec4 fragColor;

void main() {
    // Gradient color along the strip
    vec3 color = mix(uColor1, uColor2, vUv.x);
    
    // Wireframe effect based on UV grid
    if (uWireframe) {
        // Create grid pattern using fract
        vec2 grid = abs(fract(vUv * 32.0) - 0.5);
        float line = min(grid.x, grid.y);
        
        // Smoothstep creates smooth lines
        float wireStrength = smoothstep(0.02, 0.0, line);
        
        // Add glow to the color
        color += vec3(wireStrength * uWireframeGlow);
    }
    
    // Simple lighting based on wave deformation
    float lighting = uAmbient + (1.0 - uAmbient) * vWave;
    color *= lighting;
    
    fragColor = vec4(color, 1.0);
}
