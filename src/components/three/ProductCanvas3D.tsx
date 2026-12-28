import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ProductId } from '../../types/studio';
import {
  createStudioEnvironment,
  detectSoftwareGl,
  disposeObjectTree,
  scheduleAfterDraw,
} from './threeUtils';

type CanvasProductId = Extract<ProductId, 'amp' | 'zenith' | 'vitalis'>;

interface ProductCanvas3DProps {
  productId: CanvasProductId;
  intensity?: number;
  className?: string;
}

const ACCENT_HEX: Record<CanvasProductId, string> = {
  amp: '#C8FF00',
  zenith: '#A89BFF',
  vitalis: '#DFA16F',
};

const AMP_WAVE_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float ampScale = 0.28 + uIntensity * 0.34;
    float w1 = sin(pos.x * 1.45 + uTime * 1.35) * cos(pos.y * 1.15 - uTime * 0.8);
    float w2 = sin((pos.x * 0.8 + pos.y * 1.3) * 2.1 - uTime * 1.65) * 0.45;
    float ridge = (w1 + w2) * ampScale;
    pos.z += ridge;
    vElevation = ridge;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const AMP_WAVE_FRAG = /* glsl */ `
  uniform float uIntensity;
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    float edgeFade = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x) *
                     smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.84, vUv.y);
    float crest = smoothstep(-0.15, 0.42, vElevation);
    vec3 baseCol = vec3(0.14, 0.16, 0.12);
    vec3 limeCol = vec3(0.784, 1.0, 0.0);
    vec3 col = mix(baseCol, limeCol, crest * (0.55 + uIntensity * 0.45));
    float alpha = (0.28 + crest * 0.62) * edgeFade;
    gl_FragColor = vec4(col, alpha);
  }
`;

const FRESNEL_CORE_VERT = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vViewDir;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const FRESNEL_CORE_FRAG = /* glsl */ `
  uniform vec3 uAccent;
  uniform float uTime;
  uniform float uIntensity;
  varying vec3 vNormalW;
  varying vec3 vViewDir;

  void main() {
    float ndv = clamp(dot(normalize(vNormalW), normalize(vViewDir)), 0.0, 1.0);
    float fresnel = pow(1.0 - ndv, 2.3);
    vec3 inner = mix(vec3(0.04, 0.04, 0.07), uAccent * 0.24, 0.5 + 0.5 * sin(uTime));
    vec3 col = mix(inner, uAccent, fresnel * (0.75 + uIntensity * 0.25));
    gl_FragColor = vec4(col, 0.94);
  }
`;

export const ProductCanvas3D: React.FC<ProductCanvas3DProps> = ({
  productId,
  intensity = 0.55,
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const intensityRef = useRef(intensity);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCompactDevice = window.matchMedia('(max-width: 760px), (pointer: coarse)').matches;

    // Small touch devices use the CSS geometry fallback. Avoid creating multiple
    // WebGL contexts for the portfolio cards on phones and tablets.
    if (isCompactDevice) {
      setWebglFailed(true);
      return;
    }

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
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);

      const width = Math.max(container.clientWidth, 260);
      const height = Math.max(container.clientHeight, 240);
      renderer.setSize(width, height);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const envMap = createStudioEnvironment(renderer);
      scene.environment = envMap;

      const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
      camera.position.set(0, 0.25, 5.2);

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
      keyLight.position.set(4, 5, 4);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(new THREE.Color(ACCENT_HEX[productId]), 2.1);
      rimLight.position.set(-4, -2, 3);
      scene.add(rimLight);

      const root = new THREE.Group();
      scene.add(root);

      let ampShaderMat: THREE.ShaderMaterial | null = null;
      let fresnelMat: THREE.ShaderMaterial | null = null;
      const animatedRings: THREE.Object3D[] = [];
      let coreMesh: THREE.Object3D | null = null;

      if (productId === 'amp') {
        // Architectural kinetic elevation terrain + precision datum ring
        const waveGeo = new THREE.PlaneGeometry(5.6, 3.8, 44, 30);
        ampShaderMat = new THREE.ShaderMaterial({
          vertexShader: AMP_WAVE_VERT,
          fragmentShader: AMP_WAVE_FRAG,
          uniforms: {
            uTime: { value: 0 },
            uIntensity: { value: intensityRef.current },
          },
          wireframe: true,
          transparent: true,
          depthWrite: false,
        });

        const waveMesh = new THREE.Mesh(waveGeo, ampShaderMat);
        waveMesh.rotation.x = -Math.PI * 0.36;
        waveMesh.rotation.z = 0.24;
        waveMesh.position.y = -0.15;
        root.add(waveMesh);

        // Crisp dark brushed-titanium peak prism hovering above the momentum field
        const monolithGeo = new THREE.OctahedronGeometry(0.68, 0);
        const monolithMat = new THREE.MeshStandardMaterial({
          color: 0x161812,
          metalness: 0.92,
          roughness: 0.2,
          envMapIntensity: 1.5,
        });
        const monolith = new THREE.Mesh(monolithGeo, monolithMat);
        monolith.scale.set(0.85, 1.35, 0.85);
        monolith.position.y = 0.36;
        root.add(monolith);
        coreMesh = monolith;

        const wireEdges = new THREE.LineSegments(
          new THREE.EdgesGeometry(monolithGeo),
          new THREE.LineBasicMaterial({ color: 0xc8ff00, transparent: true, opacity: 0.72 })
        );
        monolith.add(wireEdges);

        const datumRing = new THREE.Mesh(
          new THREE.TorusGeometry(1.42, 0.011, 12, 96),
          new THREE.MeshBasicMaterial({ color: 0xc8ff00, transparent: true, opacity: 0.38 })
        );
        datumRing.rotation.x = Math.PI * 0.45;
        root.add(datumRing);
        animatedRings.push(datumRing);
      } else if (productId === 'zenith') {
        // Precision nested gimbal rings + crisp Fresnel core
        const coreGeo = new THREE.IcosahedronGeometry(0.74, 1);
        fresnelMat = new THREE.ShaderMaterial({
          vertexShader: FRESNEL_CORE_VERT,
          fragmentShader: FRESNEL_CORE_FRAG,
          uniforms: {
            uAccent: { value: new THREE.Color('#A89BFF') },
            uTime: { value: 0 },
            uIntensity: { value: intensityRef.current },
          },
          transparent: true,
        });
        const crystalCore = new THREE.Mesh(coreGeo, fresnelMat);
        root.add(crystalCore);
        coreMesh = crystalCore;

        const cage = new THREE.LineSegments(
          new THREE.EdgesGeometry(coreGeo),
          new THREE.LineBasicMaterial({ color: 0xd9d4ff, transparent: true, opacity: 0.45 })
        );
        crystalCore.add(cage);

        const ringConfigs = [
          { r: 1.25, tube: 0.016, rx: 0.95, ry: 0.35, color: 0xa89bff, opacity: 0.68 },
          { r: 1.58, tube: 0.012, rx: -0.75, ry: 0.85, color: 0xededed, opacity: 0.32 },
          { r: 1.88, tube: 0.009, rx: 0.4, ry: -0.65, color: 0xa89bff, opacity: 0.22 },
        ];
        ringConfigs.forEach((cfg) => {
          const ring = new THREE.Mesh(
            new THREE.TorusGeometry(cfg.r, cfg.tube, 16, 110),
            new THREE.MeshStandardMaterial({
              color: cfg.color,
              metalness: 0.88,
              roughness: 0.18,
              transparent: true,
              opacity: cfg.opacity,
            })
          );
          ring.rotation.set(cfg.rx, cfg.ry, 0);
          root.add(ring);
          animatedRings.push(ring);
        });
      } else {
        // Vitalis: sculptural warm amber harmonic torus-knot + balance rings
        const knotGeo = new THREE.TorusKnotGeometry(0.84, 0.16, 160, 28, 2, 3);
        const knotMat = new THREE.MeshStandardMaterial({
          color: 0x241d17,
          metalness: 0.9,
          roughness: 0.22,
          envMapIntensity: 1.55,
        });
        const knot = new THREE.Mesh(knotGeo, knotMat);
        root.add(knot);
        coreMesh = knot;

        const wireOverlay = new THREE.Mesh(
          new THREE.TorusKnotGeometry(0.848, 0.162, 96, 14, 2, 3),
          new THREE.MeshBasicMaterial({
            color: 0xdfa16f,
            wireframe: true,
            transparent: true,
            opacity: 0.26,
          })
        );
        knot.add(wireOverlay);

        const outerBand = new THREE.Mesh(
          new THREE.TorusGeometry(1.56, 0.014, 16, 100),
          new THREE.MeshBasicMaterial({ color: 0xdfa16f, transparent: true, opacity: 0.45 })
        );
        outerBand.rotation.set(0.85, 0.25, 0);
        root.add(outerBand);
        animatedRings.push(outerBand);

        const innerBand = new THREE.Mesh(
          new THREE.TorusGeometry(1.32, 0.009, 14, 96),
          new THREE.MeshBasicMaterial({ color: 0xededed, transparent: true, opacity: 0.22 })
        );
        innerBand.rotation.set(-0.7, -0.45, 0);
        root.add(innerBand);
        animatedRings.push(innerBand);
      }

      const handlePointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      };
      const handlePointerLeave = () => {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      };
      container.addEventListener('pointermove', handlePointerMove);
      container.addEventListener('pointerleave', handlePointerLeave);

      const resizeObserver = new ResizeObserver(() => {
        const w = Math.max(container.clientWidth, 260);
        const h = Math.max(container.clientHeight, 240);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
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
        const activeLevel = intensityRef.current;

        const targetRx = pointerRef.current.y * 0.24;
        const targetRy = pointerRef.current.x * 0.34;
        root.rotation.x = THREE.MathUtils.damp(root.rotation.x, targetRx, 4, delta);
        root.rotation.y = THREE.MathUtils.damp(root.rotation.y, targetRy, 4, delta);

        const speed = reduceMotion ? 0 : 0.45 + activeLevel * 0.55;

        if (ampShaderMat) {
          ampShaderMat.uniforms.uTime.value = reduceMotion ? 0 : elapsed * speed;
          ampShaderMat.uniforms.uIntensity.value = THREE.MathUtils.damp(
            ampShaderMat.uniforms.uIntensity.value,
            activeLevel,
            5,
            delta
          );
        }

        if (fresnelMat) {
          fresnelMat.uniforms.uTime.value = reduceMotion ? 0 : elapsed;
          fresnelMat.uniforms.uIntensity.value = THREE.MathUtils.damp(
            fresnelMat.uniforms.uIntensity.value,
            activeLevel,
            5,
            delta
          );
        }

        if (coreMesh && !reduceMotion) {
          coreMesh.rotation.y += delta * 0.35 * speed;
          coreMesh.rotation.x = Math.sin(elapsed * 0.55) * 0.16;
          if (productId === 'amp') {
            coreMesh.position.y = 0.36 + Math.sin(elapsed * 1.4) * 0.08;
          }
        }

        animatedRings.forEach((ring, idx) => {
          if (!reduceMotion) {
            ring.rotation.z += delta * (idx % 2 === 0 ? 0.22 : -0.18) * speed;
            ring.rotation.y += delta * 0.12 * (idx + 1) * 0.5;
          }
        });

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
        container.removeEventListener('pointermove', handlePointerMove);
        container.removeEventListener('pointerleave', handlePointerLeave);
        renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
        renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
        disposeObjectTree(scene);
        envMap.dispose();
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
  }, [productId]);

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <div ref={mountRef} className="w-full h-full" />
      {webglFailed && (
        <div
          className={`product-static-art product-static-art--${productId} absolute inset-0 flex items-center justify-center border border-[#262626]`}
          style={{
            background: `radial-gradient(circle at 50% 45%, ${ACCENT_HEX[productId]}20, #111111 72%)`,
          }}
        >
          <div className="product-static-art__orbit product-static-art__orbit--one" />
          <div className="product-static-art__orbit product-static-art__orbit--two" />
          <div
            className="product-static-art__core"
            style={{
              borderColor: `${ACCENT_HEX[productId]}99`,
              background: `radial-gradient(circle at 32% 26%, ${ACCENT_HEX[productId]}66, #151515 68%)`,
            }}
          />
          <span className="product-static-art__label">
            {productId.toUpperCase()} / PRODUCT STUDY
          </span>
        </div>
      )}
    </div>
  );
};
