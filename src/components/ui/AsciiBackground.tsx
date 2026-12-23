import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { AsciiEffect } from 'three/addons/effects/AsciiEffect.js';

const vertexShader = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const fragmentShader = /* glsl */ `
uniform float uAspect;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = mat2(0.8, 0.6, -0.6, 0.8) * p * 2.03;
    a *= 0.5;
  }
  return v;
}

float terrain(vec2 uv) {
  vec2 p = vec2(uv.x * uAspect, uv.y) * 1.15;
  vec2 q = vec2(fbm(p), fbm(p + vec2(5.2, 1.3)));
  float h = fbm(p * 0.9 + q * 1.1 + vec2(2.3, 6.1));
  h += 0.12 * fbm(p * 2.1 + q * 0.8 + vec2(4.7, 1.9));
  return h;
}

float contour(float bands, float width, float haloWidth) {
  float d = 0.5 - abs(fract(bands) - 0.5);
  float core = 1.0 - smoothstep(0.0, width, d);
  float halo = pow(clamp(1.0 - d / haloWidth, 0.0, 1.0), 1.6) * 0.45;
  return max(core, halo);
}

void main() {
  float h = terrain(vUv);
  float minor = contour(h * 12.0, 0.05, 0.22);
  float major = contour(h * 3.0, 0.055, 0.26);
  float v = clamp(max(minor, major), 0.0, 1.0);
  gl_FragColor = vec4(vec3(v), 1.0);
}
`;

const arsenalLetters = ['A', 'R', 'S', 'E', 'N', 'A', 'L'];

export function AsciiBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false });
    } catch {
      return;
    }
    renderer.setPixelRatio(1);
    renderer.setClearColor(0x000000, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.Camera();

    const uniforms = {
      uAspect: { value: 1 },
    };
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
    });
    const geometry = new THREE.PlaneGeometry(2, 2);
    scene.add(new THREE.Mesh(geometry, material));

    const resolution = window.innerWidth < 768 ? 0.11 : 0.17;
    const effect = new AsciiEffect(renderer, ' .:-=+*#%@', {
      invert: true,
      resolution,
    });
    effect.domElement.style.position = 'absolute';
    effect.domElement.style.inset = '0';
    effect.domElement.style.pointerEvents = 'none';
    effect.domElement.style.userSelect = 'none';
    container.appendChild(effect.domElement);

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      uniforms.uAspect.value = w / h;
      effect.setSize(w, h);
      effect.render(scene, camera);
    };

    draw();

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(draw, 150);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      window.clearTimeout(resizeTimer);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      effect.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden text-muted opacity-30 dark:opacity-25"
    >
      {/* A small Arsenal touch: vertical wordmark like the reference's side glyphs */}
      <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 sm:flex">
        <span className="flex flex-col items-center font-mono text-base font-semibold leading-[1.3] tracking-[0.08em] text-[#EF0107]">
          {arsenalLetters.map((letter, index) => (
            <span key={index}>{letter}</span>
          ))}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#EF0107]">
          COYG
        </span>
      </div>
    </div>
  );
}
