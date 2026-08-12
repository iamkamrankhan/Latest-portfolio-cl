"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

// The upstream "orbiting-circles-02" component imports this sphere from a
// sibling utils file but doesn't ship it — this is a from-scratch, dependency-
// free stand-in (plain <canvas>, no three.js) rendering a rotating point
// cloud distributed evenly across a sphere via the Fibonacci-sphere method.
const PARTICLE_COUNT = 260;
const SPHERE_COLOR = "255, 122, 0"; // --color-accent-500, as an rgb() triple

function buildSpherePoints(count: number) {
  const points: { x: number; y: number; z: number }[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    points.push({
      x: Math.cos(theta) * radiusAtY,
      y,
      z: Math.sin(theta) * radiusAtY,
    });
  }

  return points;
}

export default function ParticleSphereAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const points = buildSpherePoints(PARTICLE_COUNT);
    let rafId = 0;
    let angleY = 0;
    const angleX = 0.4;
    let hidden = document.hidden;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.42;
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      for (const p of points) {
        // Rotate around Y, then tilt around X.
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y1 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const perspective = 1 / (2 - z2);
        const px = cx + x1 * radius * perspective;
        const py = cy + y1 * radius * perspective;
        const size = Math.max(0.6, 1.8 * perspective);
        const opacity = Math.max(0.12, Math.min(1, (z2 + 1.2) / 2.2));

        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${SPHERE_COLOR}, ${opacity})`;
        ctx.fill();
      }
    };

    if (reducedMotion) {
      draw();
      return () => {
        window.removeEventListener("resize", resize);
      };
    }

    const tick = () => {
      if (!hidden) {
        angleY += 0.0032;
        draw();
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const handleVisibility = () => {
      hidden = document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} aria-hidden className="h-full w-full" />;
}
