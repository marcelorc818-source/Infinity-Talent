import React, { useEffect, useRef } from 'react';

const COLORS = ['#22d3ee', '#2dd4bf', '#a78bfa'];

export const HeroNeuralBg: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const mouse = { x: -999, y: -999 };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) {
      ro.observe(canvas.parentElement);
    }

    const nodes = Array.from({ length: 32 }, (_, i) => ({
      x: Math.random() * (canvas.width || 1200),
      y: Math.random() * (canvas.height || 640),
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: 1 + Math.random(),
      color: COLORS[i % COLORS.length],
      alpha: 0.22 + Math.random() * 0.23,
    }));

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onMouseLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };

    const parentEl = canvas.parentElement;
    parentEl?.addEventListener('mousemove', onMouseMove);
    parentEl?.addEventListener('mouseleave', onMouseLeave);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
          if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 120) {
            const opacity = (1 - dist / 120) * 0.14;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(45, 212, 191, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        ctx.save();
        ctx.globalAlpha = n.alpha;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();
        ctx.restore();
      }

      // Connect 3 nearest nodes to cursor subtly
      if (mouse.x >= 0 && mouse.y >= 0) {
        const nearest = nodes
          .map((n) => ({ n, d: Math.hypot(n.x - mouse.x, n.y - mouse.y) }))
          .filter((item) => item.d < 160)
          .sort((a, b) => a.d - b.d)
          .slice(0, 3);

        for (const { n, d } of nearest) {
          const opacity = (1 - d / 160) * 0.22;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(34, 211, 238, ${opacity.toFixed(3)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      parentEl?.removeEventListener('mousemove', onMouseMove);
      parentEl?.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        maskImage:
          'radial-gradient(ellipse 85% 85% at 70% 50%, black 45%, rgba(0,0,0,0.2) 85%, transparent 100%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 85% 85% at 70% 50%, black 45%, rgba(0,0,0,0.2) 85%, transparent 100%)',
      }}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
