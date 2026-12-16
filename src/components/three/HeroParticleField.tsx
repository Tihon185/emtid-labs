import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { detectSoftwareGl } from './threeUtils';

const TRAIL_LENGTH = 8;

const VERTEX_SHADER = /* glsl */ `
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aSeed;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uPointScale;
  uniform vec4 uPointerTrail[8];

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

    // Slow, restrained rotation keeps the form alive without turning it into a spinner.
    p.xz = rotate2d(uTime * 0.035) * p.xz;
    p.yz = rotate2d(sin(uTime * 0.22 + aSeed * 6.2831) * 0.018) * p.yz;

    // A very small travelling deformation gives the particle surface some depth.
    float breathing = sin(uTime * 0.38 + aSeed * 6.2831);
    p += vec3(
      sin(position.y * 4.2 + uTime * 0.32 + aSeed) * 0.008,
      cos(position.x * 3.8 - uTime * 0.26 + aSeed) * 0.008,
      breathing * 0.012
    );

    // Each cursor sample leaves a short-lived vortex in the field.
    // The wake fades naturally, so the sculpted silhouette reforms in about two seconds.
    for (int i = 0; i < 8; i++) {
      vec4 samplePoint = uPointerTrail[i];
      float ageFade = exp(-samplePoint.z * 1.75);
      float strength = samplePoint.w * ageFade;
      vec2 delta = p.xy - samplePoint.xy;
      float distanceToPointer = length(delta);
      float influence = exp(-distanceToPointer * distanceToPointer * 5.2) * strength;

      vec2 tangent = vec2(-delta.y, delta.x) / max(distanceToPointer, 0.045);
      vec2 radial = delta / max(distanceToPointer, 0.045);
      p.xy += tangent * influence * 0.28;
      p.xy += radial * influence * 0.07;
      p.z += sin(distanceToPointer * 12.0 - uTime * 2.1 + aSeed) * influence * 0.13;
    }

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aSize * uPixelRatio * uPointScale / max(-mvPosition.z, 1.0);

    vColor = aColor;
    vAlpha = 0.62 + 0.38 * sin(aSeed * 31.0 + 1.2);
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
    float distanceToCenter = length(point);
    if (distanceToCenter > 0.5) discard;

    float core = 1.0 - smoothstep(0.08, 0.5, distanceToCenter);
    float sparkle = 0.82 + 0.18 * sin(uTime * 1.7 + vSeed * 28.0);
    float alpha = core * vAlpha * sparkle;

    gl_FragColor = vec4(vColor * (0.82 + sparkle * 0.18), alpha);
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

  const warm = new THREE.Color('#E7E5E3');
  const muted = new THREE.Color('#9C9A99');
  const sakura = new THREE.Color('#FFB7C5');
  const violet = new THREE.Color('#A89BFF');

  const startAngle = 0.48;
  const endAngle = Math.PI * 2 - 0.48;

  for (let i = 0; i < count; i++) {
    const t = startAngle + random() * (endAngle - startAngle);
    const phi = random() * Math.PI * 2;
    const seed = random();
    const isLooseParticle = random() > 0.91;

    const lobe = 0.5 + 0.5 * Math.sin(t * 2.15 + 0.55);
    const majorRadius = 0.66 + Math.sin(t * 2.0 + 0.35) * 0.075 + Math.cos(t * 3.0 - 0.6) * 0.035;
    const tubeRadius = (0.105 + lobe * 0.075) * Math.min(
      1,
      0.42 + Math.min(t - startAngle, endAngle - t) * 2.25
    );

    const crossSection = Math.sqrt(random()) * tubeRadius;
    const radial = majorRadius + crossSection * Math.cos(phi);
    const looseOffset = isLooseParticle ? (0.12 + random() * 0.24) : 0;

    const x = (radial + looseOffset) * Math.cos(t);
    const y = (radial * 0.86 + looseOffset * 0.7) * Math.sin(t);
    const z =
      crossSection * Math.sin(phi) * 1.28 +
      Math.sin(t * 2.25 + 0.2) * 0.075 +
      Math.cos(t * 1.35 - 0.5) * 0.045 +
      (random() - 0.5) * (isLooseParticle ? 0.11 : 0.025);

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    // Mostly warm white and graphite, with restrained EMTID Sakura and Zenith accents.
    const colorRoll = random();
    const color = colorRoll > 0.986 ? violet : colorRoll > 0.91 ? sakura : colorRoll > 0.72 ? warm : muted;
    const shade = 0.78 + random() * 0.32;
    colors[i * 3] = color.r * shade;
    colors[i * 3 + 1] = color.g * shade;
    colors[i * 3 + 2] = color.b * shade;

    sizes[i] = 0.9 + Math.pow(random(), 3.0) * 1.9;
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
    const particleCount = softwareRenderer ? 16384 : isCompact ? 65536 : 262144;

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

    const pixelRatio = softwareRenderer ? 1 : Math.min(window.devicePixelRatio || 1, 1.75);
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
        uPointScale: { value: 3.8 },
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
      const formScaleX = THREE.MathUtils.clamp((visibleWidth * 0.8) / 1.85, 0.58, 2.65);
      const formScaleY = THREE.MathUtils.clamp((visibleHeight * 0.82) / 1.7, 0.72, 1.55);
      particles.scale.set(formScaleX, formScaleY, 1);
      particles.position.set(width < 760 ? 0.025 : 0, 0.025, 0);
      particles.rotation.z = -0.18;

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
      const localX = ((normalizedX * 2 - 1) * halfViewWidth) / particles.scale.x;
      const localY = ((1 - normalizedY * 2) * halfViewHeight) / particles.scale.y;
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
            THREE.MathUtils.clamp(0.18 + speed * 0.13, 0.18, 1.2)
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
