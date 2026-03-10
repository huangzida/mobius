#version 300 es

// Attributes
in vec3 position;
in vec2 uv;

// Uniforms - matrices
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

// Uniforms - animation
uniform float uTime;
uniform float uRotationSpeed;

// Uniforms - deformation
uniform float uWarpAmount;
uniform float uWarpFrequency;
uniform float uWarpSpeed;

// Varyings (pass to fragment shader)
out vec2 vUv;
out vec3 vPosition;
out float vWave;

void main() {
    vec3 pos = position;
    
    // Wave deformation effect
    // Creates sin wave along the strip
    float wave = sin(uv.x * uWarpFrequency * 6.28318 + uTime * uWarpSpeed);
    pos += normalize(position) * wave * uWarpAmount;
    vWave = wave * 0.5 + 0.5; // Normalize to 0-1 for lighting
    
    // Strip rotation around Y-axis
    float angle = uTime * uRotationSpeed;
    float cosAngle = cos(angle);
    float sinAngle = sin(angle);
    
    // Rotation matrix (Y-axis)
    mat3 rotation = mat3(
        cosAngle, 0.0, sinAngle,
        0.0, 1.0, 0.0,
        -sinAngle, 0.0, cosAngle
    );
    
    pos = rotation * pos;
    
    vUv = uv;
    vPosition = pos;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
