precision highp float;
uniform float uTime;
uniform vec3 uColor;
uniform vec3 uResolution;
uniform float uSpeed;
uniform float uScale;
uniform float uIridescence;
uniform float uGrain;
varying vec2 vUv;

// 简单的随机噪声函数
float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
}

void main() {
  float mr = min(uResolution.x, uResolution.y);
  vec2 uv = (vUv.xy * 2.0 - 1.0) * uResolution.xy / mr;

  // 1. Scale 缩放 - 修复反向问题
  uv /= uScale;

  float d = -uTime * 0.5 * uSpeed;
  float a = 0.0;
  for (float i = 0.0; i < 8.0; ++i) {
    a += cos(i - d - a * uv.x);
    d += sin(uv.y * i + a);
  }
  d += uTime * 0.5 * uSpeed;
  
  // 2. Iridescence 虹彩强度
  vec3 col = vec3(cos(uv * vec2(d, a)) * 0.6 + 0.4, cos(a + d) * 0.5 + 0.5);
  // 使用 uIridescence 调整 RGB 偏移量 (原值为 2.5)
  // 当 uIridescence 为 0 时，RGB 偏移相同，颜色更单调
  // 当 uIridescence 增大时，RGB 偏移差异变大，彩虹感增强
  float shift = 2.5 * uIridescence;
  col = cos(col * cos(vec3(d, a, shift)) * 0.5 + 0.5) * uColor;
  
  // 3. Grain 噪点质感
  float noise = random(uv + uTime * 0.1);
  col += (noise - 0.5) * uGrain;
  
  gl_FragColor = vec4(col, 1.0);
}
