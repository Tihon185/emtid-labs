import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { detectSoftwareGl } from './threeUtils';

const TRAIL_LENGTH = 12;

const VERTEX_SHADER = /* glsl */ `
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aSeed;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uPointScale;
  uniform vec4 uPointerTrail[12];
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSeed;

  mat2 rotate2d(float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return mat2(c, -s, s, c);
  }

  void main() {
    vec3 p = position;
    p.xz = rotate2d(uTime * 0.027) * p.xz;
    p.yz = rotate2d(sin(uTime * 0.16 + aSeed * 6.2831) * 0.026) * p.yz;

    float flowTime = uTime * 0.16;
    vec3 flow = vec3(
      sin(p.y * 3.1 + p.z * 2.4 + flowTime + aSeed * 5.8) +
        cos(p.z * 2.7 - p.x * 2.1 - flowTime * 0.72),
      cos(p.z * 3.0 - p.x * 2.6 - flowTime * 0.86 + aSeed * 4.2) +
        sin(p.x * 2.4 + p.y * 1.8 + flowTime * 0.66),
      sin(p.x * 2.2 + p.y * 3.0 + flowTime * 0.8 + aSeed * 3.7) +
        cos(p.y * 2.2 - p.z * 2.5 - flowTime)
    );
    p += flow * 0.012;

    float breathing = sin(uTime * 0.29 + aSeed * 6.2831);
    p += vec3(
      sin(position.y * 5.2 + uTime * 0.24 + aSeed) * 0.012,
      cos(position.x * 4.8 - uTime * 0.21 + aSeed) * 0.012,
      breathing * 0.018
    );

    for (int i = 0; i < 12; i++) {
      vec4 samplePoint = uPointerTrail[i];
      float ageFade = exp(-samplePoint.z * 1.12);
      float strength = samplePoint.w * ageFade;
      vec2 delta = p.xy - samplePoint.xy;
      float distanceToPointer = length(delta);
      float influence = exp(-distanceToPointer * distanceToPointer * 3.2) * strength;

      vec2 tangent = vec2(-delta.y, delta.x) / max(distanceToPointer, 0.045);
      vec2 radial = delta / max(distanceToPointer, 0.045);
      p.xy += tangent * influence * 0.34;
      p.xy += radial * influence * 0.105;
      p.z += sin(distanceToPointer * 10.0 - uTime * 1.7 + aSeed) * influence * 0.17;
    }

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aSize * uPixelRatio * uPointScale / max(-mvPosition.z, 1.0);
    vColor = aColor;
    vAlpha = 0.48 + 0.52 * sin(aSeed * 23.0 + 1.2);
    vSeed = aSeed;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  uniform float uTime;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSeed;

  void main() {
    vec2 point = gl_PointCoord - 0.5;
    float radiusSquared = dot(point, point);
    if (radiusSquared > 0.25) discard;

    float inner = exp(-radiusSquared * 42.0);
    float outer = exp(-radiusSquared * 11.5);
    float sparkle = 0.9 + 0.1 * sin(uTime * 1.15 + vSeed * 19.0);
    float alpha = (inner * 0.56 + outer * 0.18) * vAlpha * sparkle;
    gl_FragColor = vec4(vColor * (0.78 + sparkle * 0.22), alpha);
  }
`;

function seededRandom(seed: number) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function createParticleGeometry(count: number): THREE.BufferGeometry {
  const random = seededRandom(0xA70B1E);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const seeds = new Float32Array(count);

  const warm = new THREE.Color('#E9E7E5');
  const muted = new THREE.Color('#9C9998');
  const sakura = new THREE.Color('#FFB7C5');
  const violet = new THREE.Color('#A89BFF');
  const startAngle = 0.055;
  const endAngle = Math.PI * 2 - 0.055;

  for (let i = 0; i < count; i++) {
    const t = startAngle + random() * (endAngle - startAngle);
    const phi = random() * Math.PI * 2;
    const seed = random();
    const layer = random();

    const swell = 0.5 + 0.5 * Math.sin(t * 2.1 + 0.45);
    const secondarySwell = Math.sin(t * 3.0 - 0.8);
    const majorRadius =
      0.98 +
      Math.sin(t * 2.0 + 0.25) * 0.095 +
      Math.cos(t * 3.0 - 0.6) * 0.045;
    const tubeRadius = 0.16 + swell * 0.105 + secondarySwell * 0.018;

    let crossSectionScale: number;
    let looseOffset = 0;
    if (layer < 0.72) {
      crossSectionScale = Math.sqrt(random()) * 0.92;
    } else if (layer < 0.94) {
      crossSectionScale = 0.72 + random() * 1.18;
      looseOffset = (random() - 0.5) * 0.1;
    } else {
      crossSectionScale = 1.05 + random() * 1.65;
      looseOffset = 0.08 + random() * 0.34;
    }

    const crossSection = crossSectionScale * tubeRadius;
    const radial = majorRadius + crossSection * Math.cos(phi) + looseOffset;
    const depthWave =
      Math.sin(t * 2.35 + 0.25) * 0.085 +
      Math.cos(t * 1.4 - 0.55) * 0.052;

    const x = radial * Math.cos(t);
    const y = (radial * 0.78 + looseOffset * 0.3) * Math.sin(t);
    const z =
      crossSection * Math.sin(phi) * 1.38 +
      depthWave +
      (random() - 0.5) * (layer > 0.94 ? 0.24 : 0.075);

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    const colorRoll = random();
    const color =
      colorRoll > 0.991 ? violet :
      colorRoll > 0.965 ? sakura :
      colorRoll > 0.63 ? warm :
      muted;
    const shade = 0.72 + random() * 0.42;
    colors[i * 3] = color.r * shade;
    colors[i * 3 + 1] = color.g * shade;
    colors[i * 3 + 2] = color.b * shade;

    sizes[i] = 0.68 + Math.pow(random(), 2.25) * 2.55;
    seeds[i] = seed;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
  geometry.computeBoundingSphere();
  return geometry;
}

export const HeroParticleField: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const softwareRenderer = detectSoftwareGl();
    const isCompact = window.matchMedia('(max-width: 760px), (pointer: coarse)').matches;
    const particleCount = softwareRenderer ? 24000 : isCompact ? 110000 : 458752;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 4.2);
    camera.lookAt(0, 0, 0);

    const pixelRatio = softwareRenderer ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const geometry = createParticleGeometry(particleCount);
    const pointerTrail = Array.from({ length: TRAIL_LENGTH }, () => new THREE.Vector4(0, 0, 99, 0));
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uPointScale: { value: 4.55 },
        uPointerTrail: { value: pointerTrail },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: true,
      depthWrite: false,
    });

    const particles = new THREE.Points(geometry, material);
    particles.frustumCulled = false;
    scene.add(particles);

    let width = 1;
    let height = 1;
    let halfViewWidth = 1;
    let halfViewHeight = 1;
    let frameId = 0;
    let disposed = false;
    let contextLost = false;
    let pageVisible = !document.hidden;
    let isVisible = !('IntersectionObserver' in window);
    let lastFrameTime = 0;
    let lastPointer = { x: 0, y: 0, time: 0 };
    const clock = new THREE.Clock();

    const resize = () => {
      width = Math.max(container.clientWidth, 1);
      height = Math.max(container.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      halfViewHeight = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * camera.position.z;
      halfViewWidth = halfViewHeight * camera.aspect;

      // Scale the sculpture to the viewport instead of keeping it inside a fixed side panel.
      const visibleWidth = halfViewWidth * 2;
      const visibleHeight = halfViewHeight * 2;
      const formScaleX = THREE.MathUtils.clamp((visibleWidth * 0.88) / 2.18, 0.62, 2.8);
      const formScaleY = THREE.MathUtils.clamp((visibleHeight * 0.92) / 1.95, 0.78, 1.7);
      particles.scale.set(formScaleX, formScaleY, 1);
      particles.position.set(width < 760 ? 0.025 : -0.025, 0.035, 0);
      particles.rotation.z = -0.12;

      renderer.setSize(width, height);
    };

    const pushPointerSample = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      if (
        clientX < rect.left ||
        clientX > rect.right ||
        clientY < rect.top ||
        clientY > rect.bottom
      ) {
        lastPointer.time = 0;
        return;
      }

      const normalizedX = (clientX - rect.left) / rect.width;
      const normalizedY = (clientY - rect.top) / rect.height;
      const localX = ((normalizedX * 2 - 1) * halfViewWidth - particles.position.x) / particles.scale.x;
      const localY = ((1 - normalizedY * 2) * halfViewHeight - particles.position.y) / particles.scale.y;
      const now = performance.now();

      if (lastPointer.time > 0) {
        const elapsed = Math.max((now - lastPointer.time) / 1000, 0.008);
        const distance = Math.hypot(localX - lastPointer.x, localY - lastPointer.y);
        if (distance > 0.006) {
          const speed = distance / elapsed;
          for (let i = TRAIL_LENGTH - 1; i > 0; i--) {
            pointerTrail[i].copy(pointerTrail[i - 1]);
          }
          pointerTrail[0].set(
            localX,
            localY,
            0,
            THREE.MathUtils.clamp(0.22 + speed * 0.16, 0.22, 1.45)
          );
        }
      }

      lastPointer = { x: localX, y: localY, time: now };

      if (!reduceMotion) {
        camera.position.x = THREE.MathUtils.lerp(camera.position.x, -((normalizedX * 2 - 1) * 0.12), 0.08);
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, (normalizedY * 2 - 1) * 0.12, 0.08);
      }
    };

    const handlePointerMove = (event: PointerEvent) => pushPointerSample(event.clientX, event.clientY);
    const handleTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) pushPointerSample(touch.clientX, touch.clientY);
    };

    const pause = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
      clock.stop();
    };

    const renderFrame = () => {
      if (disposed || contextLost || !pageVisible || !isVisible) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      for (let i = 0; i < TRAIL_LENGTH; i++) {
        pointerTrail[i].z += delta;
      }

      material.uniforms.uTime.value = reduceMotion ? 0 : elapsed;
      renderer.render(scene, camera);

      if (!reduceMotion) {
        frameId = requestAnimationFrame(renderFrame);
      } else {
        frameId = 0;
      }
    };

    const start = () => {
      if (disposed || contextLost || !pageVisible || !isVisible || frameId) return;
      clock.start();
      if (reduceMotion) {
        renderer.render(scene, camera);
      } else {
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      pause();
      setWebglFailed(true);
    };
    const handleContextRestored = () => {
      contextLost = false;
      setWebglFailed(false);
      start();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const visibilityObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = Boolean(entry?.isIntersecting);
              if (isVisible) start();
              else pause();
            },
            { rootMargin: '100px 0px', threshold: 0 }
          )
        : null;

    visibilityObserver?.observe(container);
    const handlePageVisibility = () => {
      pageVisible = !document.hidden;
      if (pageVisible) start();
      else pause();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('visibilitychange', handlePageVisibility);
    if (!visibilityObserver) start();

    return () => {
      disposed = true;
      pause();
      visibilityObserver?.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('visibilitychange', handlePageVisibility);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      scene.remove(particles);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="absolute inset-0 h-full w-full pointer-events-none select-none" aria-hidden="true">
      <div ref={mountRef} className="h-full w-full" />
      {webglFailed && (
        <svg
          viewBox="0 0 1200 800"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full opacity-90"
        >
          <g transform="translate(600 400) rotate(-18)" fill="none">
            <ellipse cx="0" cy="0" rx="390" ry="286" stroke="#E7E5E3" strokeWidth="18" strokeDasharray="1 12" opacity=".52" />
            <ellipse cx="0" cy="0" rx="332" ry="246" stroke="#FFB7C5" strokeWidth="5" strokeDasharray="1 18" opacity=".42" />
            <path d="M 284 -190 C 430 -68 428 128 290 218" stroke="#E7E5E3" strokeWidth="3" strokeDasharray="1 12" opacity=".7" />
            <path d="M -286 178 C -430 54 -410 -138 -248 -246" stroke="#A89BFF" strokeWidth="3" strokeDasharray="1 14" opacity=".6" />
          </g>
          <circle cx="955" cy="180" r="4" fill="#FFB7C5" />
          <circle cx="286" cy="634" r="3" fill="#E7E5E3" />
          <circle cx="1018" cy="590" r="3" fill="#A89BFF" />
        </svg>
      )}
    </div>
  );
};
