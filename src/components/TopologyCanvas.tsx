import { useEffect, useRef } from 'react';

interface TopologyCanvasProps {
  theme: 'light' | 'dark';
}

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

interface SignalPulse {
  from: number;
  to: number;
  t: number;
  speed: number;
}

export function TopologyCanvas({ theme }: TopologyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    const nodes: NodePoint[] = [];
    const pulses: SignalPulse[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Rebuild balanced node field on resize
      nodes.length = 0;
      pulses.length = 0;
      const targetCount = Math.min(44, Math.max(20, Math.floor((width * height) / 18500)));
      for (let i = 0; i < targetCount; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.24,
          vy: (Math.random() - 0.5) * 0.24,
          radius: i % 5 === 0 ? 2.1 : 1.4,
        });
      }
    };

    resize();

    const maxDist = 165;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const isDark = theme === 'dark';
      const lineBase = isDark ? '255,255,255' : '24,24,27';
      const nodeColor = isDark ? 'rgba(244,244,245,0.42)' : 'rgba(24,24,27,0.28)';
      const accentRgb = isDark ? '59,130,246' : '37,99,235';

      // Move nodes gently
      if (!prefersReducedMotion) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          // Subtle pointer attraction/repulsion equilibrium
          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 40 && dist < 210) {
              n.x += (dx / dist) * 0.08;
              n.y += (dy / dist) * 0.08;
            }
          }
        }
      }

      // Edges
      const edges: Array<[number, number, number]> = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxDist) {
            const ratio = 1 - dist / maxDist;
            let alpha = ratio * (isDark ? 0.14 : 0.11);

            let nearPointer = false;
            if (pointer.active) {
              const mx = (a.x + b.x) / 2;
              const my = (a.y + b.y) / 2;
              const pDist = Math.hypot(pointer.x - mx, pointer.y - my);
              if (pDist < 190) {
                nearPointer = true;
                alpha = Math.min(0.42, alpha + (1 - pDist / 190) * 0.24);
              }
            }

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = nearPointer
              ? `rgba(${accentRgb},${alpha.toFixed(3)})`
              : `rgba(${lineBase},${alpha.toFixed(3)})`;
            ctx.lineWidth = nearPointer ? 1 : 0.75;
            ctx.stroke();

            if (edges.length < 90) {
              edges.push([i, j, dist]);
            }
          }
        }
      }

      // Spawn subtle signal pulses
      if (!prefersReducedMotion && edges.length > 0 && pulses.length < 4 && Math.random() < 0.025) {
        const picked = edges[Math.floor(Math.random() * edges.length)];
        pulses.push({
          from: picked[0],
          to: picked[1],
          t: 0,
          speed: 0.008 + Math.random() * 0.009,
        });
      }

      // Draw signal pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.speed;
        if (p.t >= 1) {
          pulses.splice(i, 1);
          continue;
        }
        const a = nodes[p.from];
        const b = nodes[p.to];
        if (!a || !b) {
          pulses.splice(i, 1);
          continue;
        }
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        const fade = Math.sin(p.t * Math.PI);

        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${accentRgb},${(fade * 0.85).toFixed(3)})`;
        ctx.fill();
      }

      // Draw nodes
      for (const n of nodes) {
        let highlight = 0;
        if (pointer.active) {
          const pd = Math.hypot(pointer.x - n.x, pointer.y - n.y);
          if (pd < 180) highlight = 1 - pd / 180;
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius + highlight * 0.8, 0, Math.PI * 2);
        ctx.fillStyle =
          highlight > 0.2
            ? `rgba(${accentRgb},${(0.35 + highlight * 0.55).toFixed(3)})`
            : nodeColor;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const handleMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 &&
        pointer.x <= rect.width &&
        pointer.y >= 0 &&
        pointer.y <= rect.height;
    };

    const handleLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
