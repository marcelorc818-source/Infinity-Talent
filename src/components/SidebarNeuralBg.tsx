import React, { useEffect, useRef } from 'react';

const COLORS = ['#22d3ee', '#2dd4bf', '#a78bfa'];

export const SidebarNeuralBg: React.FC = () => {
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

    const nodes = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random() * (canvas.width || 256),
      y: Math.random() * (canvas.height || 800),
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: 1.2 + Math.random() * 1.2,
      color: COLORS[i % COLORS.length],
      alpha: 0.45 + Math.random() * 0.3,
    }));

    let pulseIdx = 0;
    const pulseTimer = window.setInterval(() => {
      pulseIdx = Math.floor(Math.random() * nodes.length);
    }, 3200);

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
    window.addEventListener('resize', resize);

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

        // Connections between nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 95) {
            const opacity = (1 - dist / 95) * 0.28;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(45, 212, 191, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }

        // Cursor connection
        if (mouse.x >= 0 && mouse.y >= 0) {
          const distM = Math.hypot(n.x - mouse.x, n.y - mouse.y);
          if (distM < 110) {
            const opacity = (1 - distM / 110) * 0.35;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        // Node dot
        ctx.save();
        ctx.globalAlpha = n.alpha;
        if (i === pulseIdx) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = n.color;
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();
        ctx.restore();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(pulseTimer);
      parentEl?.removeEventListener('mousemove', onMouseMove);
      parentEl?.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
    >
      <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-teal-500/10 blur-3xl" />
      <div className="absolute bottom-12 -right-12 w-48 h-48 rounded-full bg-violet-500/10 blur-3xl" />
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
