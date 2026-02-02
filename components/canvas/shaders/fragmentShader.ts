export const fragmentShader = `
  uniform float uTime;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uAccent;
  
  varying vec2 vUv;

  // Simplex 2D noise
  vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }

  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
             -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
    + i.x + vec3(0.0, i1.x, 1.0 ));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m ;
    m = m*m ;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = vUv;
    
    // Vertical "Pillar" movement - slower and more stable
    float noise = snoise(vec2(uv.x * 0.8, uv.y * 0.2 + uTime * 0.015));
    float noise2 = snoise(vec2(uv.x * 2.0, uv.y * 0.5 - uTime * 0.01));
    
    // Stronger, more monolithic grid distortion
    float gridDistort = snoise(uv * 0.5 + uTime * 0.01) * 0.01;
    
    // Pillar Grid Lines
    float grid = step(0.997, fract(uv.x * 6.0 + gridDistort)) * 0.15;
    grid += step(0.997, fract(uv.y * 1.5 + gridDistort)) * 0.05; // Less frequent horizontal lines
    
    // Finer "Gilded" Secondary Grid
    float grid2 = step(0.999, fract(uv.x * 30.0 + gridDistort)) * 0.08;
    grid2 += step(0.999, fract(uv.y * 15.0 + gridDistort)) * 0.03;
    
    // High-contrast color mixing
    float contrastNoise = smoothstep(-0.2, 0.6, noise);
    vec3 color = mix(uColor1, uColor2, contrastNoise);
    
    // Atmospheric accent
    color = mix(color, uAccent, noise2 * 0.3);
    
    // Add grid structure - "Justice Pillars"
    color += uAccent * (grid + grid2) * 2.5;

    // Stronger vignette for focus
    float dist = distance(uv, vec2(0.5));
    color *= 1.15 - dist * 0.7;

    gl_FragColor = vec4(color, 1.0);
  }
`;
