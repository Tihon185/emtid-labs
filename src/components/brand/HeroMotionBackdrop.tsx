import React, { useEffect, useRef } from 'react';

type RibbonPoint = {
  x: number;
  center: number;
  thickness: number;
};

export const HeroMotionBackdrop: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: true });
    if (!root || !canvas || !context) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const compact = window.matchMedia('(max-width: 760px), (pointer: coarse)').matches;

    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let frameId = 0;
    let lastFrame = 0;
    let startedAt = 0;
    let visible = false;
    let disposed = false;
    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerX = 0;
    let pointerY = 0;

    const frameInterval = compact ? 1000 / 24 : 1000 / 30;

    const resize = () => {
      const rect = root.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      pixelRatio = Math.min(window.devicePixelRatio || 1, compact ? 1 : 1.35);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      if (reducedMotion.matches || !visible) draw(0);
    };

    const makePoints = (time: number, phaseShift: number): RibbonPoint[] => {
      const points: RibbonPoint[] = [];
      const count = compact ? 64 : 96;
      for (let index = 0; index <= count; index += 1) {
        const u = index / count;
        const x = width * (u * 1.12 - 0.06);
        const broadWave = Math.sin(u * 3.65 + time * 0.19 + phaseShift);
        const fineWave = Math.sin(u * 7.3 - time * 0.13 + phaseShift * 0.55);
        const diagonal = (u - 0.5) * -0.2;
        const center =
          height * (
            0.51 +
            diagonal +
            broadWave * 0.145 +
            fineWave * 0.045
          ) +
          pointerY * 11;
        const thickness = height * (
          0.085 +
          (0.5 + 0.5 * Math.sin(u * 3.2 + time * 0.11)) * 0.052
        );
        points.push({ x: x + pointerX * 13, center, thickness });
      }
      return points;
    };

    const traceRibbon = (points: RibbonPoint[], scale: number, offset: number) => {
      context.beginPath();
      points.forEach((point, index) => {
        const y = point.center + offset * point.thickness * scale;
        if (index === 0) context.moveTo(point.x, y);
        else context.lineTo(point.x, y);
      });
    };

    const draw = (time: number) => {
      if (disposed || width <= 1 || height <= 1) return;
      context.clearRect(0, 0, width, height);

      const glow = context.createRadialGradient(
        width * 0.69, height * 0.48, 0,
        width * 0.69, height * 0.48, Math.max(width, height) * 0.58
      );
      glow.addColorStop(0, 'rgba(255,183,197,0.12)');
      glow.addColorStop(0.48, 'rgba(238,222,226,0.045)');
      glow.addColorStop(1, 'rgba(10,10,10,0)');
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      const points = makePoints(time, 0);

      // A soft outer silhouette gives the single ribbon volume without a costly blur pass.
      traceRibbon(points, 1.42, -1);
      for (let index = points.length - 1; index >= 0; index -= 1) {
        const point = points[index];
        context.lineTo(point.x, point.center + point.thickness * 1.42);
      }
      context.closePath();
      const halo = context.createLinearGradient(0, height * 0.12, width, height * 0.88);
      halo.addColorStop(0, 'rgba(255,183,197,0.015)');
      halo.addColorStop(0.35, 'rgba(255,183,197,0.11)');
      halo.addColorStop(0.58, 'rgba(245,242,241,0.13)');
      halo.addColorStop(1, 'rgba(255,183,197,0.025)');
      context.fillStyle = halo;
      context.fill();

      // The main body is one continuous, gently twisting surface.
      context.beginPath();
      points.forEach((point, index) => {
        const y = point.center - point.thickness;
        if (index === 0) context.moveTo(point.x, y);
        else context.lineTo(point.x, y);
      });
      for (let index = points.length - 1; index >= 0; index -= 1) {
        const point = points[index];
        context.lineTo(point.x, point.center + point.thickness);
      }
      context.closePath();

      const body = context.createLinearGradient(width * 0.06, height * 0.1, width * 0.94, height * 0.9);
      body.addColorStop(0, 'rgba(255,255,255,0.035)');
      body.addColorStop(0.2, 'rgba(255,183,197,0.22)');
      body.addColorStop(0.46, 'rgba(238,236,237,0.32)');
      body.addColorStop(0.65, 'rgba(255,183,197,0.19)');
      body.addColorStop(1, 'rgba(255,255,255,0.025)');
      context.fillStyle = body;
      context.fill();

      // Fine contour lines follow the same surface, making it read as a single folded object.
      const contour = context.createLinearGradient(0, 0, width, height);
      contour.addColorStop(0, 'rgba(245,242,241,0.02)');
      contour.addColorStop(0.38, 'rgba(255,255,255,0.34)');
      contour.addColorStop(0.58, 'rgba(255,183,197,0.45)');
      contour.addColorStop(1, 'rgba(255,255,255,0.035)');

      [-0.62, -0.39, -0.12, 0.18, 0.48, 0.7].forEach((offset, index) => {
        traceRibbon(points, 1, offset);
        context.strokeStyle = contour;
        context.globalAlpha = index === 1 || index === 4 ? 0.78 : 0.34;
        context.lineWidth = index === 1 || index === 4 ? 1.25 : 0.72;
        context.stroke();
      });
      context.globalAlpha = 1;

      // A restrained bright edge gives the wave a clear silhouette against the dark hero.
      traceRibbon(points, 1, -0.91);
      context.strokeStyle = 'rgba(248,244,244,0.34)';
      context.lineWidth = 1.1;
      context.stroke();

      traceRibbon(points, 1, 0.91);
      context.strokeStyle = 'rgba(255,183,197,0.3)';
      context.lineWidth = 0.9;
      context.stroke();
    };

    const animate = (timestamp: number) => {
      frameId = 0;
      if (disposed || !visible || document.hidden) return;

      if (!reducedMotion.matches && timestamp - lastFrame >= frameInterval) {
        const elapsed = timestamp - startedAt;
        pointerX += (pointerTargetX - pointerX) * 0.035;
        pointerY += (pointerTargetY - pointerY) * 0.035;
        draw(elapsed / 1000);
        lastFrame = timestamp;
      }

      if (!reducedMotion.matches) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const start = () => {
      if (disposed || !visible || document.hidden) return;
      if (reducedMotion.matches) {
        draw(0);
        return;
      }
      if (!frameId) {
        startedAt = performance.now();
        lastFrame = 0;
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const stop = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerTargetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerTargetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const resetPointer = () => {
      pointerTargetX = 0;
      pointerTargetY = 0;
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    const onMotionChange = () => {
      stop();
      if (reducedMotion.matches) draw(0);
      else start();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(root);

    const visibilityObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              visible = Boolean(entry?.isIntersecting);
              if (visible) start();
              else stop();
            },
            { threshold: 0.01 }
          )
        : null;

    if (visibilityObserver) visibilityObserver.observe(root);
    else visible = true;

    if (finePointer.matches && !compact) {
      root.addEventListener('pointermove', onPointerMove, { passive: true });
      root.addEventListener('pointerleave', resetPointer);
    }

    document.addEventListener('visibilitychange', onVisibilityChange);
    reducedMotion.addEventListener('change', onMotionChange);

    resize();

    if (visible) start();

    return () => {
      disposed = true;
      stop();
      resizeObserver.disconnect();
      visibilityObserver?.disconnect();
      root.removeEventListener('pointermove', onPointerMove);
      root.removeEventListener('pointerleave', resetPointer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      reducedMotion.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <div ref={rootRef} className="hero-motion-backdrop" aria-hidden="true">
      <canvas
        ref={canvasRef}
        className="hero-motion-backdrop__canvas"
        aria-hidden="true"
      />
    </div>
  );
};
