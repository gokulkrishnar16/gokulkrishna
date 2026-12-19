"use client";

import { useEffect, useRef } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
  ring?: number;
}

export function Ambient3DField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let animationId = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;

    // Build a 3D geodesic-style Fibonacci sphere + two orbital rings
    const nodes: Point3D[] = [];
    const sphereCount = 54;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < sphereCount; i++) {
      const y = 1 - (i / (sphereCount - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      nodes.push({
        x: Math.cos(theta) * radiusAtY * 210,
        y: y * 210,
        z: Math.sin(theta) * radiusAtY * 210,
      });
    }

    const ringCount = 32;
    for (let i = 0; i < ringCount; i++) {
      const a = (i / ringCount) * Math.PI * 2;
      nodes.push({
        x: Math.cos(a) * 285,
        y: Math.sin(a) * 68,
        z: Math.sin(a) * 285,
        ring: 1,
      });
      nodes.push({
        x: Math.cos(a) * 335,
        y: -Math.sin(a) * 105,
        z: Math.sin(a) * 335,
        ring: 2,
      });
    }

    // Precompute edges between nearby sphere nodes
    const edges: [number, number][] = [];
    for (let i = 0; i < sphereCount; i++) {
      for (let j = i + 1; j < sphereCount; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dz = nodes[i].z - nodes[j].z;
        const dist = Math.hypot(dx, dy, dz);
        if (dist < 132) {
          edges.push([i, j]);
        }
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.7;
      targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.5;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let angleY = 0;
    let ringPhase = 0;
    let pulsePhase = 0;
    const baseAngleX = 0.28;

    // Floating depth-parallax ambient nodes
    const dustNodes = Array.from({ length: 28 }, (_, idx) => ({
      xFactor: ((idx * 37) % 100) / 100,
      yFactor: ((idx * 53) % 100) / 100,
      speed: 0.00018 + (idx % 5) * 0.00007,
      phase: idx * 0.7,
      size: 1 + (idx % 3) * 0.45,
      cyan: idx % 2 === 0,
    }));

    const renderFrame = (timestamp = 0) => {
      ctx.clearRect(0, 0, width, height);

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      if (!reducedMotion) {
        angleY += 0.0052;
        ringPhase += 0.0075;
        pulsePhase = (pulsePhase + 0.0045) % 1;
      }

      const dynamicTiltX = reducedMotion ? 0 : Math.sin(ringPhase * 0.55) * 0.14;
      const rx = baseAngleX + dynamicTiltX + mouseY * 0.65;
      const ry = angleY + mouseX * 0.9;
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);

      const centerX = width >= 1024 ? width * 0.76 : width * 0.5;
      const centerY = height * 0.5;
      const focal = 560;

      // Ambient drifting particles across hero viewport
      for (const dust of dustNodes) {
        const dx =
          ((dust.xFactor * width + timestamp * dust.speed * 18 + mouseX * 26) % width + width) %
          width;
        const dy =
          ((dust.yFactor * height + Math.sin(timestamp * 0.001 + dust.phase) * 16 + mouseY * 18) %
            height +
            height) %
          height;
        const twinkle = 0.25 + 0.35 * Math.sin(timestamp * 0.002 + dust.phase);
        ctx.fillStyle = dust.cyan
          ? `rgba(56, 189, 248, ${twinkle})`
          : `rgba(0, 255, 157, ${twinkle})`;
        ctx.beginPath();
        ctx.arc(dx, dy, dust.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Expanding subtle sonar pulse ring from the 3D core
      if (!reducedMotion) {
        const sonarRadius = 60 + pulsePhase * 290;
        const sonarAlpha = (1 - pulsePhase) * 0.14;
        ctx.strokeStyle = `rgba(0, 255, 157, ${sonarAlpha})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(centerX, centerY, sonarRadius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Subtle 3D perspective floor grid
      ctx.save();
      const gridHorizonY = height * 0.78;
      const vanishingX = width * 0.5 + mouseX * 90;
      ctx.strokeStyle = "rgba(56, 189, 248, 0.065)";
      ctx.lineWidth = 1;
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(vanishingX + i * 28, gridHorizonY);
        ctx.lineTo(vanishingX + i * 210, height + 20);
        ctx.stroke();
      }
      for (let row = 0; row < 6; row++) {
        const t = Math.pow(row / 5, 1.7);
        const y = gridHorizonY + t * (height - gridHorizonY + 12);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();

      const projected = nodes.map((node) => {
        let nx = node.x;
        let ny = node.y;
        let nz = node.z;

        // Give orbital rings independent 3D precession
        if (node.ring === 1) {
          const c = Math.cos(ringPhase);
          const s = Math.sin(ringPhase);
          nx = node.x * c - node.z * s;
          nz = node.z * c + node.x * s;
        } else if (node.ring === 2) {
          const c = Math.cos(-ringPhase * 0.7);
          const s = Math.sin(-ringPhase * 0.7);
          ny = node.y * c - node.z * s;
          nz = node.z * c + node.y * s;
        }

        // Rotate around Y
        const x1 = nx * cosY - nz * sinY;
        const z1 = nz * cosY + nx * sinY;
        // Rotate around X
        const y2 = ny * cosX - z1 * sinX;
        const z2 = z1 * cosX + ny * sinX;

        const scale = focal / (focal + z2 + 220);
        return {
          x: centerX + x1 * scale,
          y: centerY + y2 * scale,
          z: z2,
          scale,
          ring: node.ring,
        };
      });

      // Draw wireframe edges for core geodesic sphere
      for (const [aIdx, bIdx] of edges) {
        const a = projected[aIdx];
        const b = projected[bIdx];
        const avgZ = (a.z + b.z) * 0.5;
        const depthAlpha = Math.max(0.06, Math.min(0.42, 0.3 - avgZ / 850));
        ctx.strokeStyle = `rgba(0, 255, 157, ${depthAlpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Draw animated telemetry pulse packets traveling along selected geodesic edges
      if (edges.length > 0 && !reducedMotion) {
        const pulseStep = Math.max(1, Math.floor(edges.length / 10));
        const now = performance.now() * 0.0012;
        for (let idx = 0; idx < edges.length; idx += pulseStep) {
          const [aIdx, bIdx] = edges[idx];
          const a = projected[aIdx];
          const b = projected[bIdx];
          const t = (now + idx * 0.23) % 1;
          const px = a.x + (b.x - a.x) * t;
          const py = a.y + (b.y - a.y) * t;
          const pz = a.z + (b.z - a.z) * t;
          if (pz < 120) {
            ctx.fillStyle = idx % 2 === 0 ? "rgba(56, 189, 248, 0.85)" : "rgba(0, 255, 157, 0.9)";
            ctx.beginPath();
            ctx.arc(px, py, 2.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Draw orbital ring segments
      for (let ringId = 1; ringId <= 2; ringId++) {
        const ringPts = projected.filter((p) => p.ring === ringId);
        if (ringPts.length < 2) continue;
        ctx.strokeStyle =
          ringId === 1 ? "rgba(56, 189, 248, 0.16)" : "rgba(168, 85, 247, 0.12)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ringPts.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.closePath();
        ctx.stroke();
      }

      // Draw projected nodes sorted back-to-front
      const sorted = [...projected].sort((a, b) => b.z - a.z);
      for (const pt of sorted) {
        const alpha = Math.max(0.14, Math.min(0.9, 0.58 - pt.z / 420));
        const radius = Math.max(1.1, pt.scale * (pt.ring ? 1.7 : 2.5));
        ctx.fillStyle =
          pt.ring === 1
            ? `rgba(56, 189, 248, ${alpha})`
            : pt.ring === 2
              ? `rgba(168, 85, 247, ${alpha * 0.85})`
              : `rgba(0, 255, 157, ${alpha})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-90"
    />
  );
}
