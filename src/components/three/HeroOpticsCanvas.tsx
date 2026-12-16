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

  float sdHexPrism(vec3 p, vec2 h) {
    vec3 q = abs(p);
    return max(q.z - h.y, max(q.x * 0.8660254 + q.y * 0.5, q.y) - h.x);
  }

  float sdTorus(vec3 p, vec2 t) {
    return length(vec2(length(p.xy) - t.x, p.z)) - t.y;
  }

  float sdEllipsoid(vec3 p, vec3 r) {
    float k0 = length(p / r);
    float k1 = max(length(p / (r * r)), 0.0001);
    return k0 * (k0 - 1.0) / k1;
  }

  // A precision-cut optical aperture: a clear hexagonal frame,
  // two fine machined rims, and a suspended glass element.
  float sdOptic(vec3 p) {
    float yaw = 0.24 + uPointer.x * 0.22 + uTime * 0.095;
    float pitch = -0.12 - uPointer.y * 0.16 + sin(uTime * 0.24) * 0.025;

    p.xz = rot2(yaw) * p.xz;
    p.yz = rot2(pitch) * p.yz;
    p.xy = rot2(0.08) * p.xy;

    float outerFrame = sdHexPrism(p, vec2(0.83, 0.145));
    float innerOpening = sdHexPrism(p, vec2(0.555, 0.225));
    float frame = max(outerFrame, -innerOpening);

    float rearRim = sdTorus(p + vec3(0.0, 0.0, 0.17), vec2(0.602, 0.014));
    float innerRim = sdTorus(p + vec3(0.0, 0.0, -0.105), vec2(0.553, 0.012));
    float glass = sdEllipsoid(p + vec3(0.0, 0.0, 0.16), vec3(0.425, 0.425, 0.072));

    return min(frame, min(rearRim, min(innerRim, glass)));
  }

  vec3 calcNormal(vec3 p) {
    const float h = 0.001;
    const vec2 k = vec2(1.0, -1.0);
    return normalize(
      k.xyy * sdOptic(p + k.xyy * h) +
      k.yyx * sdOptic(p + k.yyx * h) +
      k.yxy * sdOptic(p + k.yxy * h) +
      k.xxx * sdOptic(p + k.xxx * h)
    );
  }

  // Crisp studio softboxes rather than a blurred bloom environment.
  vec3 sampleStudioEnv(vec3 dir) {
    vec3 base = vec3(0.026, 0.029, 0.034);
    float key = pow(max(dot(dir, normalize(vec3(0.45, 0.72, 0.52))), 0.0), 34.0);
    float fill = pow(max(dot(dir, normalize(vec3(-0.74, 0.28, 0.54))), 0.0), 28.0);
    float rim = pow(max(dot(dir, normalize(vec3(-0.20, -0.82, 0.48))), 0.0), 36.0);
    base += vec3(0.94, 0.97, 1.0) * key * 1.05;
    base += vec3(0.66, 0.73, 0.88) * fill * 0.62;
    base += vec3(1.0, 0.70, 0.77) * rim * 0.54;
    return base;
  }

  float sdSegment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
    return length(pa - ba * h);
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 uv = vUv * 2.0 - 1.0;
    uv.x *= aspect;

    vec3 background = vec3(0.012, 0.013, 0.016);
    float vignette = 1.0 - smoothstep(0.28, 1.8, length(uv * vec2(0.72, 1.0)));
    background *= 0.78 + vignette * 0.22;

    // A hard, directional beam enters the aperture from the right.
    vec2 beamEntry = vec2(0.0, 0.015 + uPointer.y * 0.045);
    float incomingDistance = sdSegment(
      uv,
      vec2(aspect * 1.08, beamEntry.y + 0.10),
      vec2(0.50, beamEntry.y)
    );
    float incomingCore = exp(-incomingDistance * 185.0) * 0.78;
    float incomingEdge = exp(-incomingDistance * 34.0) * 0.075;
    vec3 incoming = vec3(0.92, 0.96, 1.0) * (incomingCore + incomingEdge);

    // Refraction separates the beam into a restrained, precise spectrum.
    vec3 spectrum = vec3(0.0);
    vec3 spectralColors[5];
    spectralColors[0] = vec3(1.00, 0.65, 0.73);
    spectralColors[1] = vec3(0.96, 0.78, 0.65);
    spectralColors[2] = vec3(0.91, 0.94, 1.00);
    spectralColors[3] = vec3(0.67, 0.75, 0.96);
    spectralColors[4] = vec3(0.78, 0.68, 0.88);

    for (int i = 0; i < 5; i++) {
      float lane = float(i) - 2.0;
      vec2 splitStart = vec2(-0.53, beamEntry.y - lane * 0.012);
      vec2 splitEnd = vec2(-aspect * 1.02, beamEntry.y + lane * 0.105 - uPointer.y * 0.035);
      float distanceToRay = sdSegment(uv, splitStart, splitEnd);
      float rayCore = exp(-distanceToRay * 170.0) * 0.34;
      float rayEdge = exp(-distanceToRay * 28.0) * 0.045;
      spectrum += spectralColors[i] * (rayCore + rayEdge);
    }

    float edgeFade =
      smoothstep(-aspect, -aspect + 0.24, uv.x) *
      (1.0 - smoothstep(aspect - 0.24, aspect, uv.x)) *
      smoothstep(-1.0, -0.78, uv.y) *
      (1.0 - smoothstep(0.78, 1.0, uv.y));
    vec3 lightField = (incoming + spectrum) * edgeFade;

    // Raymarch the optical assembly.
    vec3 ro = vec3(0.0, 0.0, 3.85);
    vec3 rd = normalize(vec3(uv, -2.65));
    float travel = 0.0;
    bool hit = false;

    for (int i = 0; i < 96; i++) {
      vec3 p = ro + rd * travel;
      float distanceToScene = sdOptic(p);
      if (distanceToScene < 0.0012) {
        hit = true;
        break;
      }
      travel += max(distanceToScene, 0.001);
      if (travel > 7.0) break;
    }

    if (!hit) {
      float lightAlpha = clamp(max(max(lightField.r, lightField.g), lightField.b), 0.0, 0.92);
      gl_FragColor = vec4(background + lightField, lightAlpha);
      return;
    }

    vec3 hitPos = ro + rd * travel;
    vec3 normal = calcNormal(hitPos);
    vec3 viewDir = -rd;
    float ndv = clamp(abs(dot(normal, viewDir)), 0.0, 1.0);
    float fresnel = 0.065 + 0.935 * pow(1.0 - ndv, 4.0);

    vec3 reflected = sampleStudioEnv(reflect(rd, normal));
    vec3 refractedR = refract(rd, normal, 1.0 / 1.48);
    vec3 refractedG = refract(rd, normal, 1.0 / 1.53);
    vec3 refractedB = refract(rd, normal, 1.0 / 1.59);

    vec3 refracted = vec3(
      sampleStudioEnv(refractedR).r * 1.13,
      sampleStudioEnv(refractedG).g * 1.08,
      sampleStudioEnv(refractedB).b * 1.16
    );
    refracted = refracted * 0.78 + vec3(0.075, 0.085, 0.10);

    float edgeLight = pow(1.0 - ndv, 2.35);
    float keySpecular = pow(
      max(dot(reflect(normalize(vec3(-0.5, 0.7, 0.8)), normal), viewDir), 0.0),
      42.0
    );
    float rimPulse = 0.5 + 0.5 * sin(hitPos.y * 3.0 + uTime * 0.28);
    vec3 edgeTint = mix(vec3(0.91, 0.95, 1.0), vec3(1.0, 0.66, 0.76), 0.25 + 0.26 * rimPulse);

    vec3 opticColor = mix(refracted, reflected, fresnel);
    opticColor += edgeTint * edgeLight * 0.54;
    opticColor += vec3(0.96, 0.98, 1.0) * keySpecular * 0.9;
    opticColor += lightField * 0.12;

    float alpha = clamp(0.84 + fresnel * 0.16, 0.0, 1.0);
    gl_FragColor = vec4(mix(background + lightField * 0.16, opticColor, 0.96), alpha);
  }`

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
        <svg
          viewBox="0 0 760 620"
          role="img"
          aria-label="Precision-cut optical aperture with a refracted beam of light"
          fill="none"
          className="absolute inset-0 w-full h-full opacity-95"
        >
          <defs>
            <linearGradient id="aperture-glass" x1="210" y1="95" x2="520" y2="530" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F4F7FA" stopOpacity=".30" />
              <stop offset=".48" stopColor="#D8E1EA" stopOpacity=".12" />
              <stop offset="1" stopColor="#FFB7C5" stopOpacity=".26" />
            </linearGradient>
            <linearGradient id="aperture-beam" x1="730" y1="300" x2="18" y2="300" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F4F7FA" stopOpacity=".9" />
              <stop offset=".54" stopColor="#F4F7FA" stopOpacity=".65" />
              <stop offset="1" stopColor="#FFB7C5" stopOpacity=".72" />
            </linearGradient>
          </defs>
          <path d="M752 286H488" stroke="url(#aperture-beam)" strokeWidth="2" />
          <path d="M488 286H330" stroke="#F4F7FA" strokeOpacity=".7" strokeWidth="1.1" />
          <path d="M326 286 18 204M326 286 18 245M326 286 18 286M326 286 18 327M326 286 18 368" stroke="#FFB7C5" strokeOpacity=".48" strokeWidth="1.6" />
          <path d="M326 286 18 204M326 286 18 245M326 286 18 286M326 286 18 327M326 286 18 368" stroke="#F5F7FA" strokeOpacity=".16" strokeWidth=".7" />
          <g transform="translate(385 310) rotate(-16)">
            <path
              d="M0 -224 194 -112 194 112 0 224 -194 112 -194 -112Z
                 M0 -151 131 -75 131 75 0 151 -131 75 -131 -75Z"
              fill="url(#aperture-glass)"
              fillRule="evenodd"
              stroke="#E8EFF5"
              strokeOpacity=".78"
              strokeWidth="2"
            />
            <path d="M0 -224 0 224M-194 -112 194 112M194 -112 -194 112" stroke="#F2F5F8" strokeOpacity=".24" strokeWidth="1" />
            <path d="M0 -151 0 151M-131 -75 131 75M131 -75 -131 75" stroke="#F2F5F8" strokeOpacity=".34" strokeWidth="1" />
            <circle r="82" fill="#DCE6EF" fillOpacity=".08" stroke="#F4F7FA" strokeOpacity=".62" strokeWidth="1.4" />
            <circle r="69" stroke="#FFB7C5" strokeOpacity=".58" strokeWidth="1" />
            <path d="M-58 -42 58 42M-58 42 58 -42" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="1" />
            <path d="M0 -224 24 -180M194 -112 150 -86M194 112 150 86M0 224 24 180M-194 112 -150 86M-194 -112 -150 -86" stroke="#FFFFFF" strokeOpacity=".45" strokeWidth="2" />
          </g>
        </svg>
      )}
    </div>
  );
};
