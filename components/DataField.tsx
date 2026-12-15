"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; a: number; r: number; p: number };
type Particle = { x: number; z: number; ice: boolean; size: number };

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function DataField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const random = mulberry32(0x5b17);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const stars: Star[] = Array.from({ length: 56 }, () => ({
      x: random(),
      y: random() * 0.92,
      a: 0.15 + random() * 0.55,
      r: random() > 0.86 ? 1.6 : 1,
      p: random() * Math.PI * 2,
    }));

    const particles: Particle[] = Array.from({ length: 70 }, () => ({
      x: random() * 2 - 1,
      z: random(),
      ice: random() > 0.82,
      size: 1.1 + random() * 1.3,
    }));

    let width = 0;
    let height = 0;
    let raf = 0;
    let running = true;
    let onscreen = true;
    let pageVisible = document.visibilityState === "visible";

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      const horizon = height * 0.64;
      const vanishX = width * 0.5;
      const travel = reduced ? 0.18 : (time * 0.000035) % 1;

      for (const star of stars) {
        const twinkle = reduced
          ? 1
          : 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(time * 0.001 + star.p));
        context.fillStyle = `rgba(255,255,255,${star.a * twinkle})`;
        context.fillRect(star.x * width, star.y * horizon, star.r, star.r);
      }

      context.strokeStyle = "rgba(255,255,255,0.55)";
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(0, horizon + 0.5);
      context.lineTo(width, horizon + 0.5);
      context.stroke();

      const columns = width < 720 ? 10 : 18;
      context.strokeStyle = "rgba(255,255,255,0.14)";
      for (let index = 0; index <= columns; index += 1) {
        const x = (index / columns) * width;
        context.beginPath();
        context.moveTo(vanishX, horizon);
        context.lineTo(x, height + 1);
        context.stroke();
      }

      const rows = width < 720 ? 8 : 12;
      for (let index = 0; index < rows; index += 1) {
        const unit = (index / rows + travel) % 1;
        const depth = unit ** 1.7;
        const y = horizon + depth * (height - horizon + 12);
        context.strokeStyle = `rgba(255,255,255,${0.04 + depth * 0.38})`;
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(width, y);
        context.stroke();
      }

      for (const particle of particles) {
        const z = (particle.z + (reduced ? 0 : travel)) % 1;
        const depth = z ** 1.45;
        const y = horizon + depth * (height - horizon);
        const spread = 0.04 + depth * 0.96;
        const x = vanishX + particle.x * width * 0.52 * spread;
        const alpha = 0.04 + depth * 0.85;
        const size = particle.size * (0.35 + depth * 1.15);
        context.fillStyle = particle.ice
          ? `rgba(215,238,255,${alpha})`
          : `rgba(255,255,255,${alpha})`;
        context.fillRect(x - size / 2, y - size / 2, size, size);
      }
    };

    const schedule = () => {
      if (raf || !running) return;
      const tick = (time: number) => {
        raf = 0;
        if (!running) return;
        if (onscreen && pageVisible) draw(time);
        if (running && onscreen && pageVisible && !reduced) {
          raf = requestAnimationFrame(tick);
        }
      };
      raf = requestAnimationFrame(tick);
    };

    resize();
    draw(0);
    if (!reduced) schedule();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduced || !onscreen) draw(0);
    });
    resizeObserver.observe(canvas);

    const intersection = new IntersectionObserver(([entry]) => {
      onscreen = Boolean(entry?.isIntersecting);
      if (onscreen && !reduced) schedule();
    });
    intersection.observe(canvas);

    const onVisibility = () => {
      pageVisible = document.visibilityState === "visible";
      if (pageVisible && onscreen && !reduced) schedule();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
