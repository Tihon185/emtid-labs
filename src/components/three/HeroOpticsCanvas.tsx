import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { detectSoftwareGl, scheduleAfterDraw } from './threeUtils';

interface HeroOpticsCanvasProps {
  pointerTargetRef: React.MutableRefObject<{ x: number; y: number }>;
}

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;
  uniform vec2 uResolution;
  uniform float uTime;
  uniform vec2 uPointer;

  mat2 rot2(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  // Smooth max for crisp-beveled polyhedral crystal facets
  float smax(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
    return mix(b, a, h) + k * h * (1.0 - h);
  }

  vec3 transformCrystal(vec3 p) {
    float yaw = 0.35 + uPointer.x * 0.42 + uTime * 0.16;
    float pitch = -0.18 - uPointer.y * 0.28 + sin(uTime * 0.35) * 0.06;
    p.xz *= rot2(yaw);
    p.yz *= rot2(pitch);
    p.xy *= rot2(0.14);
    return p;
  }

  // Asymmetrical faceted cut-glass crystal SDF
  float sdCrystal(vec3 p) {
    p = transformCrystal(p);
    float k = 0.035;
    float d = -1e5;

    d = smax(d, dot(p, normalize(vec3( 0.85,  0.42,  0.32))) - 0.82, k);
    d = smax(d, dot(p, normalize(vec3(-0.78,  0.48,  0.38))) - 0.78, k);
    d = smax(d, dot(p, normalize(vec3( 0.18,  0.94, -0.28))) - 0.98, k);
    d = smax(d, dot(p, normalize(vec3(-0.22, -0.92,  0.31))) - 0.94, k);
    d = smax(d, dot(p, normalize(vec3( 0.48, -0.36,  0.80))) - 0.80, k);
    d = smax(d, dot(p, normalize(vec3(-0.46,  0.14, -0.88))) - 0.76, k);
    d = smax(d, dot(p, normalize(vec3( 0.62, -0.68, -0.40))) - 0.84, k);
    d = smax(d, dot(p, normalize(vec3(-0.72, -0.45, -0.52))) - 0.82, k);

    return d;
  }

  vec3 calcNormal(vec3 p) {
    const float h = 0.0012;
    const vec2 k = vec2(1.0, -1.0);
    return normalize(
      k.xyy * sdCrystal(p + k.xyy * h) +
      k.yyx * sdCrystal(p + k.yyx * h) +
      k.yxy * sdCrystal(p + k.yxy * h) +
      k.xxx * sdCrystal(p + k.xxx * h)
    );
  }

  // Procedural studio reflection environment (sharp architectural softboxes)
  vec3 sampleStudioEnv(vec3 dir) {
    float band1 = smoothstep(0.62, 0.92, dot(dir, normalize(vec3(0.6, 0.75, 0.3))));
    float band2 = smoothstep(0.68, 0.95, dot(dir, normalize(vec3(-0.8, 0.25, 0.45))));
    float band3 = smoothstep(0.55, 0.90, dot(dir, normalize(vec3(-0.2, -0.85, 0.4))));

    vec3 base = vec3(0.03, 0.032, 0.04);
    base += vec3(0.95, 0.97, 1.00) * band1 * 0.95;
    base += vec3(0.66, 0.61, 1.00) * band2 * 0.45;
    base += vec3(1.00, 0.72, 0.77) * band3 * 0.42;
    return base;
  }

  // Soft line distance in 2D
  float sdSegment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h);
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 uv = vUv * 2.0 - 1.0;
    uv.x *= aspect;

    // Subtle edge mask so light rays fade seamlessly to 0 long before canvas bounds
    float edgeFade = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.80, vUv.x) *
                     smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.84, vUv.y);

    // Camera setup
    vec3 ro = vec3(0.0, 0.0, 4.15);
    vec3 rd = normalize(vec3(uv, -2.35));

    // Incoming collimated white light ray + refracted chromatic dispersion fan
    vec2 entryPt = vec2(0.52, -0.02 + uPointer.y * 0.08);
    vec2 exitPt = vec2(-0.48, -0.04 - uPointer.y * 0.10);

    float dIn = sdSegment(uv, vec2(aspect * 0.92, entryPt.y + uPointer.y * 0.18), entryPt);
    float inBeamCore = exp(-dIn * 78.0) * 0.85;
    float inBeamHalo = exp(-dIn * 10.5) * 0.22;
    vec3 beamColor = vec3(0.96, 0.98, 1.0) * (inBeamCore + inBeamHalo);

    // Dispersed spectrum fan exiting to the left
    vec3 specAccum = vec3(0.0);
    vec3 specColors[5];
    specColors[0] = vec3(1.00, 0.72, 0.77); // Sakura
    specColors[1] = vec3(0.95, 0.78, 0.62); // Warm Amber
    specColors[2] = vec3(0.58, 0.86, 0.82); // Ice Teal
    specColors[3] = vec3(0.66, 0.61, 1.00); // Zenith Violet
    specColors[4] = vec3(0.84, 0.90, 1.00); // Cool Prism

    for (int i = 0; i < 5; i++) {
      float fi = float(i) - 2.0;
      vec2 fanEnd = vec2(-aspect * 0.92, exitPt.y + fi * 0.15 - uPointer.y * 0.22);
      float dFan = sdSegment(uv, exitPt, fanEnd);
      float rayCore = exp(-dFan * 52.0) * 0.34;
      float rayGlow = exp(-dFan * 12.0) * 0.11;
      specAccum += specColors[i] * (rayCore + rayGlow);
    }

    vec3 outLight = (beamColor + specAccum) * edgeFade;
    float lightAlpha = clamp(max(max(outLight.r, outLight.g), outLight.b), 0.0, 0.92);

    // Raymarch crystal SDF
    float t = 0.0;
    bool hit = false;
    for (int i = 0; i < 64; i++) {
      vec3 p = ro + rd * t;
      float d = sdCrystal(p);
      if (d < 0.001) {
        hit = true;
        break;
      }
      t += d;
      if (t > 8.5) break;
    }

    if (!hit) {
      gl_FragColor = vec4(outLight, lightAlpha);
      return;
    }

    vec3 hitPos = ro + rd * t;
    vec3 n = calcNormal(hitPos);
    vec3 viewDir = -rd;

    float ndotv = clamp(dot(n, viewDir), 0.0, 1.0);
    float fresnel = 0.055 + 0.945 * pow(1.0 - ndotv, 4.2);

    // Specular reflection
    vec3 reflDir = reflect(rd, n);
    vec3 reflCol = sampleStudioEnv(reflDir);

    // Crisp chromatic internal refraction
    vec3 refrR = refract(rd, n, 1.0 / 1.48);
    vec3 refrG = refract(rd, n, 1.0 / 1.54);
    vec3 refrB = refract(rd, n, 1.0 / 1.62);

    float rVal = sampleStudioEnv(refrR).r * 1.15;
    float gVal = sampleStudioEnv(refrG).g * 1.08;
    float bVal = sampleStudioEnv(refrB).b * 1.22;
    vec3 refrCol = vec3(rVal, gVal, bVal) * 0.72 + vec3(0.06, 0.07, 0.09);

    // Crisp facet edge highlight (no blur)
    float edgeSharpen = pow(1.0 - ndotv, 2.6);
    vec3 facetRim = mix(vec3(0.88, 0.93, 1.0), vec3(1.0, 0.72, 0.77), 0.35 + 0.35 * sin(hitPos.y * 3.0 + uTime * 0.6));

    // Subtle internal light beam scatter inside the crystal
    float internalBeam = exp(-abs(hitPos.y - entryPt.y) * 5.2) * 0.38;
    vec3 glassCol = mix(refrCol, reflCol, fresnel);
    glassCol += facetRim * edgeSharpen * 0.65;
    glassCol += vec3(0.95, 0.90, 0.98) * internalBeam;

    // Combine crystal over background light rays
    vec3 finalCol = mix(outLight, glassCol, 0.92) + outLight * 0.25;
    float crystalAlpha = clamp(0.76 + fresnel * 0.24, 0.0, 1.0);

    gl_FragColor = vec4(finalCol, max(crystalAlpha, lightAlpha));
  }
`;

export const HeroOpticsCanvas: React.FC<HeroOpticsCanvasProps> = ({ pointerTargetRef }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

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

    try {
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);

      const width = Math.max(container.clientWidth, 320);
      const height = Math.max(container.clientHeight, 320);
      renderer.setSize(width, height);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      const uniforms = {
        uResolution: { value: new THREE.Vector2(width * renderer.getPixelRatio(), height * renderer.getPixelRatio()) },
        uTime: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
      };

      const quadMat = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms,
        transparent: true,
        depthWrite: false,
      });

      const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), quadMat);
      scene.add(quad);

      const resizeObserver = new ResizeObserver(() => {
        const w = Math.max(container.clientWidth, 320);
        const h = Math.max(container.clientHeight, 320);
        renderer.setSize(w, h);
        const dpr = renderer.getPixelRatio();
        uniforms.uResolution.value.set(w * dpr, h * dpr);
      });
      resizeObserver.observe(container);

      let contextLost = false;
      const handleContextLost = (ev: Event) => {
        ev.preventDefault();
        contextLost = true;
        setWebglFailed(true);
        pauseAnimation();
      };
      const handleContextRestored = () => {
        contextLost = false;
        setWebglFailed(false);
        startAnimation();
      };
      renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

      let frameId = 0;
      const timerIds: number[] = [];
      const clock = new THREE.Clock();
      let disposed = false;
      let isVisible = !('IntersectionObserver' in window);
      let pageVisible = !document.hidden;

      const pauseAnimation = () => {
        cancelAnimationFrame(frameId);
        frameId = 0;
        timerIds.forEach((id) => clearTimeout(id));
        timerIds.length = 0;
      };

      const tick = () => {
        if (disposed || contextLost || !isVisible || !pageVisible) return;
        const delta = Math.min(clock.getDelta(), 0.1);
        const elapsed = clock.getElapsedTime();

        const target = pointerTargetRef.current;
        uniforms.uPointer.value.x = THREE.MathUtils.damp(uniforms.uPointer.value.x, target.x, 4.5, delta);
        uniforms.uPointer.value.y = THREE.MathUtils.damp(uniforms.uPointer.value.y, target.y, 4.5, delta);
        uniforms.uTime.value = reduceMotion ? 0 : elapsed;

        renderer.render(scene, camera);

        if (isSoftwareGl) {
          scheduleAfterDraw(renderer.getContext(), tick, (id) => timerIds.push(id));
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };

      const startAnimation = () => {
        if (disposed || contextLost || !isVisible || !pageVisible) return;
        clock.start();
        tick();
      };

      const visibilityObserver =
        typeof IntersectionObserver !== 'undefined'
          ? new IntersectionObserver(
              ([entry]) => {
                isVisible = Boolean(entry?.isIntersecting);
                if (isVisible) startAnimation();
                else pauseAnimation();
              },
              { rootMargin: '120px 0px', threshold: 0 }
            )
          : null;

      visibilityObserver?.observe(container);

      const handlePageVisibility = () => {
        pageVisible = !document.hidden;
        if (pageVisible) startAnimation();
        else pauseAnimation();
      };
      document.addEventListener('visibilitychange', handlePageVisibility);

      if (!visibilityObserver && pageVisible) startAnimation();

      return () => {
        disposed = true;
        visibilityObserver?.disconnect();
        document.removeEventListener('visibilitychange', handlePageVisibility);
        pauseAnimation();
        resizeObserver.disconnect();
        renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
        renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
        quad.geometry.dispose();
        quadMat.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      setWebglFailed(true);
      try {
        renderer.dispose();
      } catch {
        // ignore
      }
      return;
    }
  }, [pointerTargetRef]);

  return (
    <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[580px] pointer-events-none select-none">
      <div ref={mountRef} className="w-full h-full" />
      {webglFailed && (
        <svg viewBox="0 0 760 620" fill="none" className="absolute inset-0 w-full h-full opacity-90">
          <defs>
            <linearGradient id="crystal-fallback" x1="300" y1="80" x2="480" y2="520" gradientUnits="userSpaceOnUse">
              <stop stopColor="#fff" stopOpacity=".86" />
              <stop offset=".35" stopColor="#d7e5ef" stopOpacity=".45" />
              <stop offset=".68" stopColor="#b7a8d7" stopOpacity=".3" />
              <stop offset="1" stopColor="#ffb7c5" stopOpacity=".65" />
            </linearGradient>
          </defs>
          <path d="M740 305H500" stroke="#f7fbff" strokeOpacity=".82" strokeWidth="1.6" />
          <path
            d="M300 315 24 252M300 315 24 282M300 315 24 312M300 315 24 342M300 315 24 372"
            stroke="#FFB7C5"
            strokeOpacity=".42"
            strokeWidth="2.2"
          />
          <path
            d="M389 72 516 184 494 365 365 526 222 408 197 218Z"
            fill="url(#crystal-fallback)"
            fillOpacity=".16"
            stroke="#dceaf5"
            strokeOpacity=".62"
            strokeWidth="2"
          />
          <path
            d="M389 72 365 526M389 72 197 218M389 72 516 184M197 218 494 365M516 184 365 526"
            stroke="#ffffff"
            strokeOpacity=".28"
            strokeWidth="1.2"
          />
        </svg>
      )}
    </div>
  );
};
