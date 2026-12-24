import React, { useState } from 'react';
import { Scale, ShieldCheck, Sparkles, Users } from 'lucide-react';

export const TalentOrbitHero: React.FC = () => {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="relative w-full max-w-[440px] mx-auto aspect-square flex items-center justify-center select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Fondo SVG con 2 anillos elípticos finos y punto luminoso */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <ellipse
          id="orbit-outer-path"
          cx="200"
          cy="200"
          rx="172"
          ry="136"
          transform="rotate(-10 200 200)"
          fill="none"
          stroke="rgba(23,25,28,0.09)"
          strokeWidth="1"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="132"
          ry="102"
          transform="rotate(8 200 200)"
          fill="none"
          stroke="rgba(23,25,28,0.07)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <circle r="3.5" fill="#0F766E" opacity="0.75">
          <animateMotion dur="14s" repeatCount="indefinite">
            <mpath href="#orbit-outer-path" />
          </animateMotion>
        </circle>
      </svg>

      {/* Tarjeta / Medallón Ejecutivo Central */}
      <div className="relative z-10 w-52 sm:w-56 bg-white/95 backdrop-blur-md rounded-3xl border border-white/60 shadow-[0_24px_48px_-12px_rgba(23,25,28,0.15)] p-5 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0F766E]/10 text-[#0F766E] font-sans text-[10px] uppercase tracking-[0.14em] font-medium mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E] animate-pulse" />
          <span>Núcleo</span>
        </div>

        {/* Mini anillo de progreso limpio */}
        <div className="relative w-20 h-20 flex items-center justify-center my-1">
          <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
            <circle
              cx="40"
              cy="40"
              r="32"
              fill="none"
              stroke="rgba(23,25,28,0.08)"
              strokeWidth="6"
            />
            <circle
              cx="40"
              cy="40"
              r="32"
              fill="none"
              stroke="#0F766E"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="201"
              strokeDashoffset="34"
            />
          </svg>
          <span className="absolute font-code text-sm font-semibold text-ink-black">
            83%
          </span>
        </div>

        <p className="font-serif text-base text-ink-black mt-2">
          Criterio humano al centro
        </p>
      </div>

      {/* Aura turquesa y azul detrás del núcleo central */}
      <div
        aria-hidden="true"
        className="absolute w-56 h-56 rounded-full bg-gradient-to-tr from-[#0F766E] via-[#2563EB] to-[#6D28D9] blur-2xl opacity-25 pointer-events-none animate-pulse motion-reduce:animate-none"
      />

      {/* 4 avatares reales en los círculos orbitales */}
      {[
        {
          src: '/images/roles/ejecutiva.jpg',
          label: 'Ejecutiva / Liderazgo',
          pos: '-top-2 left-1/2 -translate-x-1/2',
          ring: 'ring-[#2563EB]/45',
        },
        {
          src: '/images/roles/operario.jpg',
          label: 'Operario / Logística',
          pos: 'top-1/2 -translate-y-1/2 -left-4',
          ring: 'ring-[#0F766E]/45',
        },
        {
          src: '/images/roles/mesero.jpg',
          label: 'Mesero / Hospitalidad',
          pos: 'top-1/2 -translate-y-1/2 -right-4',
          ring: 'ring-[#6D28D9]/45',
        },
        {
          src: '/images/roles/miscelanea.jpg',
          label: 'Miscelánea / Servicios',
          pos: '-bottom-2 left-1/2 -translate-x-1/2',
          ring: 'ring-[#B45309]/45',
        },
      ].map((role) => (
        <div key={role.src} className={`hidden sm:block absolute ${role.pos} z-20 group`}>
          <img
            src={role.src}
            alt={role.label}
            className={`w-16 h-16 rounded-full object-cover object-top border-2 border-white ring-2 ${role.ring} shadow-[0_14px_28px_-6px_rgba(23,25,28,0.22)] hover:scale-110 transition-transform duration-300 cursor-pointer bg-white`}
          />
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute left-1/2 -translate-x-1/2 -bottom-7 bg-ink-black text-paper-white font-sans text-[11px] px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-sm">
            {role.label}
          </span>
        </div>
      ))}

      {/* 4 micro-tarjetas nítidas y derechas */}
      <div
        className="absolute top-6 left-2 sm:left-0 z-20 motion-reduce:animate-none"
        style={{
          animation: 'floatSlow 4.5s ease-in-out infinite',
          animationPlayState: paused ? 'paused' : 'running',
        }}
      >
        <div className="bg-white rounded-2xl border border-black/[0.06] shadow-[0_12px_28px_-8px_rgba(23,25,28,0.10)] px-3.5 py-2.5 flex items-center gap-2.5">
          <Sparkles className="w-4 h-4 text-[#6D28D9] shrink-0" />
          <span className="font-sans text-xs font-medium text-ink-black whitespace-nowrap">
            IA transparente
          </span>
        </div>
      </div>

      <div
        className="absolute top-10 right-2 sm:right-0 z-20 motion-reduce:animate-none"
        style={{
          animation: 'floatSlow 5.2s ease-in-out infinite 0.6s',
          animationPlayState: paused ? 'paused' : 'running',
        }}
      >
        <div className="bg-white rounded-2xl border border-black/[0.06] shadow-[0_12px_28px_-8px_rgba(23,25,28,0.10)] px-3.5 py-2.5 flex items-center gap-2.5">
          <Users className="w-4 h-4 text-[#0F766E] shrink-0" />
          <span className="font-sans text-xs font-medium text-ink-black whitespace-nowrap">
            Talento real
          </span>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-2 sm:left-2 z-20 motion-reduce:animate-none"
        style={{
          animation: 'floatSlow 5.8s ease-in-out infinite 1.1s',
          animationPlayState: paused ? 'paused' : 'running',
        }}
      >
        <div className="bg-[#FBE1D1] rounded-2xl border border-[#5D2A1A]/15 shadow-[0_12px_28px_-8px_rgba(23,25,28,0.10)] px-3.5 py-2.5 flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#5D2A1A] shrink-0" />
          <span className="font-sans text-xs font-medium text-[#5D2A1A] whitespace-nowrap">
            Ley N.° 8968
          </span>
        </div>
      </div>

      <div
        className="absolute bottom-6 right-2 sm:right-0 z-20 motion-reduce:animate-none"
        style={{
          animation: 'floatSlow 4.8s ease-in-out infinite 0.3s',
          animationPlayState: paused ? 'paused' : 'running',
        }}
      >
        <div className="bg-white rounded-2xl border border-black/[0.06] shadow-[0_12px_28px_-8px_rgba(23,25,28,0.10)] px-3.5 py-2.5 flex items-center gap-2.5">
          <Scale className="w-4 h-4 text-[#2563EB] shrink-0" />
          <span className="font-sans text-xs font-medium text-ink-black whitespace-nowrap">
            Ética y equidad
          </span>
        </div>
      </div>
    </div>
  );
};
