import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  createStudioEnvironment,
  detectSoftwareGl,
  disposeObjectTree,
  scheduleAfterDraw,
} from './threeUtils';

interface CapabilitiesConstellation3DProps {
  activeId: string;
}

const NODE_SPECS = [
  { id: 'strategy', color: 0xffb7c5, pos: new THREE.Vector3(-1.55, 1.0, 0.45) },
  { id: 'design', color: 0xa89bff, pos: new THREE.Vector3(1.55, 1.0, 0.35) },
  { id: 'android', color: 0xc8ff00, pos: new THREE.Vector3(-1.5, -1.05, 0.5) },
  { id: 'ai', color: 0x83cbc3, pos: new THREE.Vector3(1.5, -1.05, 0.4) },
];

export const CapabilitiesConstellation3D: React.FC<CapabilitiesConstellation3DProps> = ({
  activeId,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const activeIdRef = useRef(activeId);
  const [webglFailed, setWebglFailed] = useState(false);
  const [useStaticArtwork, setUseStaticArtwork] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(max-width: 760px), (pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const compact = window.matchMedia('(max-width: 760px), (pointer: coarse)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setUseStaticArtwork(compact.matches || reduced.matches);
    compact.addEventListener('change', update);
    reduced.addEventListener('change', update);
    update();
    return () => {
      compact.removeEventListener('change', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    activeIdRef.current = activeId;
  }, [activeId]);

  useEffect(() => {
    if (useStaticArtwork) return;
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
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x0a0a0a, 1);

      const width = Math.max(container.clientWidth, 300);
      const height = Math.max(container.clientHeight, 300);
      renderer.setSize(width, height);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const envMap = createStudioEnvironment(renderer);
      scene.environment = envMap;

      const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 50);
      camera.position.set(0, 0.1, 5.6);

      const lightA = new THREE.DirectionalLight(0xffffff, 2.0);
      lightA.position.set(3, 4, 5);
      scene.add(lightA);

      const lightB = new THREE.DirectionalLight(0xffb7c5, 1.3);
      lightB.position.set(-4, -3, 3);
      scene.add(lightB);

      const root = new THREE.Group();
      scene.add(root);

      // Center obsidian-titanium octahedron + crisp edge lattice
      const coreGeo = new THREE.OctahedronGeometry(0.86, 0);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x161616,
        metalness: 0.92,
        roughness: 0.2,
        envMapIntensity: 1.4,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      root.add(coreMesh);

      const coreWire = new THREE.LineSegments(
        new THREE.EdgesGeometry(coreGeo),
        new THREE.LineBasicMaterial({ color: 0xffb7c5, transparent: true, opacity: 0.55 })
      );
      coreMesh.add(coreWire);

      // Outer calibrated frame ring
      const eqRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.75, 0.008, 12, 110),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.16 })
      );
      eqRing.rotation.x = Math.PI * 0.42;
      root.add(eqRing);

      // Four discipline nodes + crisp vector rays (no square point sprites)
      const nodes: {
        id: string;
        mesh: THREE.Mesh;
        ring: THREE.Mesh;
        lineMat: THREE.LineBasicMaterial;
      }[] = [];

      NODE_SPECS.forEach((spec) => {
        const nodeMesh = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.11, 1),
          new THREE.MeshStandardMaterial({
            color: spec.color,
            emissive: spec.color,
            emissiveIntensity: 0.35,
            metalness: 0.45,
            roughness: 0.25,
          })
        );
        nodeMesh.position.copy(spec.pos);
        root.add(nodeMesh);

        const nodeRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.24, 0.009, 12, 48),
          new THREE.MeshBasicMaterial({
            color: spec.color,
            transparent: true,
            opacity: 0.35,
          })
        );
        nodeRing.position.copy(spec.pos);
        root.add(nodeRing);

        const lineGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, 0, 0),
          spec.pos.clone(),
        ]);
        const lineMat = new THREE.LineBasicMaterial({
          color: spec.color,
          transparent: true,
          opacity: 0.28,
        });
        root.add(new THREE.Line(lineGeo, lineMat));

        nodes.push({ id: spec.id, mesh: nodeMesh, ring: nodeRing, lineMat });
      });

      const pointer = { x: 0, y: 0 };
      const handlePointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      };
      const handlePointerLeave = () => {
        pointer.x = 0;
        pointer.y = 0;
      };
      container.addEventListener('pointermove', handlePointerMove);
      container.addEventListener('pointerleave', handlePointerLeave);

      const resizeObserver = new ResizeObserver(() => {
        const w = Math.max(container.clientWidth, 300);
        const h = Math.max(container.clientHeight, 300);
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

        const targetX = pointer.y * 0.22;
        const targetY = pointer.x * 0.34;
        root.rotation.x = THREE.MathUtils.damp(root.rotation.x, targetX, 4, delta);
        root.rotation.y = THREE.MathUtils.damp(root.rotation.y, targetY, 4, delta);

        if (!reduceMotion) {
          coreMesh.rotation.y += delta * 0.32;
          coreMesh.rotation.x = Math.sin(elapsed * 0.5) * 0.14;
          eqRing.rotation.z += delta * 0.14;
        }

        const currentActive = activeIdRef.current;
        nodes.forEach((n, idx) => {
          const isSelected = n.id === currentActive;
          const targetScale = isSelected ? 1.48 : 0.88;
          n.mesh.scale.setScalar(THREE.MathUtils.damp(n.mesh.scale.x, targetScale, 6, delta));
          n.ring.scale.setScalar(THREE.MathUtils.damp(n.ring.scale.x, isSelected ? 1.4 : 0.9, 6, delta));
          if (!reduceMotion) {
            n.ring.rotation.x += delta * 0.45 * (idx % 2 === 0 ? 1 : -1);
            n.ring.rotation.y += delta * 0.35;
          }
          n.lineMat.opacity = THREE.MathUtils.damp(n.lineMat.opacity, isSelected ? 0.92 : 0.22, 6, delta);
          const ringMat = n.ring.material as THREE.MeshBasicMaterial;
          ringMat.opacity = THREE.MathUtils.damp(ringMat.opacity, isSelected ? 0.85 : 0.22, 6, delta);
          const nodeMat = n.mesh.material as THREE.MeshStandardMaterial;
          nodeMat.emissiveIntensity = THREE.MathUtils.damp(
            nodeMat.emissiveIntensity,
            isSelected ? 1.2 : 0.25,
            6,
            delta
          );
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
  }, [useStaticArtwork]);

  const staticNodes = [
    { id: 'strategy', label: 'STRATEGY', x: 50, y: 17, color: '#FFB7C5' },
    { id: 'design', label: 'WEB', x: 83, y: 50, color: '#A89BFF' },
    { id: 'android', label: 'ANDROID', x: 50, y: 83, color: '#C8FF00' },
    { id: 'ai', label: 'AUTOMATION', x: 17, y: 50, color: '#83CBC3' },
  ];
  const showStaticArtwork = useStaticArtwork || webglFailed;

  return (
    <div className="relative h-[300px] w-full overflow-hidden rounded-[4px] border border-[#262626] bg-[#0D0D0D] sm:h-[360px]">
      {showStaticArtwork ? (
        <div className="capability-static-art absolute inset-0" aria-label="Four connected studio disciplines">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <circle cx="300" cy="210" r="118" fill="none" stroke="rgba(255,255,255,.13)" />
            <circle cx="300" cy="210" r="158" fill="none" stroke="rgba(255,255,255,.07)" strokeDasharray="3 8" />
            <path d="M300 75 L300 210 L495 210 M300 210 L300 345 M300 210 L105 210" fill="none" stroke="rgba(255,255,255,.17)" strokeWidth="1" />
            <path d="M300 75 L495 210 L300 345 L105 210 Z" fill="none" stroke="rgba(255,183,197,.16)" strokeWidth="1" />
          </svg>
          <div className="capability-static-art__core">
            <img src="/assets/brand/emtid-mark.svg" alt="" aria-hidden="true" />
            <span>EMTID LABS</span>
          </div>
          {staticNodes.map((node) => {
            const active = node.id === activeId;
            return (
              <div
                key={node.id}
                className={`capability-static-art__node ${active ? 'is-active' : ''}`}
                style={{ left: `${node.x}%`, top: `${node.y}%`, borderColor: active ? node.color : 'rgba(255,255,255,.22)', color: active ? node.color : '#777777' }}
              >
                <span className="capability-static-art__dot" style={{ backgroundColor: node.color }} />
                <span>{node.label}</span>
              </div>
            );
          })}
          <div className="absolute bottom-4 left-4 font-mono text-[8px] uppercase tracking-[0.16em] text-[#606060]">Product · Design · Engineering</div>
        </div>
      ) : (
        <>
          <div ref={mountRef} className="h-full w-full" />
          <div className="pointer-events-none absolute inset-x-4 top-3.5 flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#777777]">SYSTEM TOPOLOGY / 04 DISCIPLINES</span>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#FFB7C5]">{activeId.toUpperCase()}</span>
          </div>
        </>
      )}
    </div>
  );
};
