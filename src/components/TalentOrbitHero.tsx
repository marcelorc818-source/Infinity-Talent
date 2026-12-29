import React, { useState } from 'react';
import { Scale, ShieldCheck, Sparkles, Users } from 'lucide-react';

const INFINITY_BG_PATH =
  'M105 140C65 140 35 166 35 200C35 234 65 260 105 260C148 260 175 218 200 200C225 182 252 140 295 140C335 140 365 166 365 200C365 234 335 260 295 260C252 260 225 218 200 200C175 182 148 140 105 140Z';

const ORBIT_AVATARS = [
  {
    src: '/images/ejecutiva.jpeg',
    label: 'Ejecutiva / Liderazgo',
    angleDeg: -90,
    ring: 'ring-[#2563EB]/55',
  },
  {
    src: '/images/mesero.jpeg',
    label: 'Mesero / Hospitalidad',
    angleDeg: 0,
    ring: 'ring-[#6D28D9]/55',
  },
  {
    src: '/images/miscelanea.jpeg',
    label: 'Miscelánea / Servicios',
    angleDeg: 90,
    ring: 'ring-[#B45309]/55',
  },
  {
    src: '/images/operario.jpeg',
    label: 'Operario / Logística',
    angleDeg: 180,
    ring: 'ring-[#0F766E]/55',
  },
];

export const TalentOrbitHero: React.FC = () => {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="relative w-full max-w-[440px] mx-auto aspect-square flex items-center justify-center select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Halo aurora suave que respira detrás del centro */}
      <div
        aria-hidden="true"
        className="absolute w-64 h-64 rounded-full bg-gradient-to-tr from-[#14b8a6]/30 via-[#06b6d4]/25 to-[#6366f1]/30 blur-3xl pointer-events-none animate-pulse motion-reduce:animate-none"
        style={{ animationDuration: '6s' }}
      />

      {/* Símbolo de Infinito (∞) luminoso por detrás con pulso de luz */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-[0_0_18px_rgba(20,184,166,0.35)]"
      >
        <defs>
          <linearGradient id="hero-inf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#14b8a6" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
        <path
          d={INFINITY_BG_PATH}
          fill="none"
          stroke="url(#hero-inf-grad)"
          strokeWidth="3"
          strokeOpacity="0.28"
          strokeLinecap="round"
        />
        <path
          d={INFINITY_BG_PATH}
          pathLength={100}
          fill="none"
          stroke="url(#hero-inf-grad)"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="18 82"
          className="anim-infinity-node-a motion-reduce:animate-none"
        />
      </svg>

      {/* Anillo exterior girando en sentido horario (~35s) */}
      <div
        aria-hidden="true"
        className="absolute inset-6 rounded-full border border-white/15 pointer-events-none motion-reduce:animate-none"
        style={{
          animation: 'orbitSpin 35s linear infinite',
          animationPlayState: paused ? 'paused' : 'running',
        }}
      />

      {/* Anillo punteado interior girando en sentido antihorario (~25s) */}
      <div
        aria-hidden="true"
        className="absolute inset-14 rounded-full border border-dashed border-white/15 pointer-events-none motion-reduce:animate-none"
        style={{
          animation: 'orbitSpin 25s linear infinite reverse',
          animationPlayState: paused ? 'paused' : 'running',
        }}
      />

      {/* Órbita de los 4 avatares (~40s) con contra-rotación para mantenerlos derechos */}
      <div
        className="hidden sm:block absolute inset-6 rounded-full pointer-events-none motion-reduce:animate-none"
        style={{
          animation: 'orbitSpin 40s linear infinite',
          animationPlayState: paused ? 'paused' : 'running',
        }}
      >
        {ORBIT_AVATARS.map((role) => {
          const rad = (role.angleDeg * Math.PI) / 180;
          const xPct = 50 + 50 * Math.cos(rad);
          const yPct = 50 + 50 * Math.sin(rad);

          return (
            <div
              key={role.src}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
              style={{ left: `${xPct}%`, top: `${yPct}%` }}
            >
              <div
                className="group relative w-16 h-16 rounded-full overflow-hidden shrink-0 border-2 border-white/30 ring-2 shadow-[0_0_22px_rgba(45,212,191,0.22)] hover:scale-110 transition-transform duration-300 cursor-pointer bg-[#121826] motion-reduce:animate-none"
                style={{
                  animation: 'orbitSpin 40s linear infinite reverse',
                  animationPlayState: paused ? 'paused' : 'running',
                }}
              >
                <img
                  src={role.src}
                  alt={role.label}
                  className={`w-full h-full object-cover object-top ring-2 ${role.ring}`}
                />
                <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute left-1/2 -translate-x-1/2 -bottom-7 bg-ink-black text-paper-white font-sans text-[11px] px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-sm z-30">
                  {role.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tarjeta / Medallón Ejecutivo Central */}
      <div className="relative z-10 w-52 sm:w-56 bg-[#121826]/90 backdrop-blur-xl rounded-3xl border border-teal-400/25 shadow-[0_0_50px_rgba(45,212,191,0.22)] p-5 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-500/15 border border-teal-400/30 text-teal-300 font-sans text-[10px] uppercase tracking-[0.14em] font-medium mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
          <span>INFINITY TALENT</span>
        </div>

        {/* Logo de Infinity (∞) luminoso con patrón sutil de radar detrás */}
        <div className="relative w-28 h-20 flex items-center justify-center my-1">
          <svg
            aria-hidden="true"
            viewBox="0 0 120 80"
            className="w-full h-full drop-shadow-[0_0_12px_rgba(20,184,166,0.45)]"
          >
            <defs>
              <linearGradient id="nucleo-inf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#14b8a6" />
                <stop offset="50%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>
            </defs>
            {/* Patrón sutil de radar geométrico */}
            <circle cx="60" cy="40" r="30" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            <circle cx="60" cy="40" r="18" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            <line x1="25" y1="40" x2="95" y2="40" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
            <line x1="60" y1="8" x2="60" y2="72" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />

            {/* Trazo base ∞ */}
            <path
              d="M34 24C21.85 24 12 31.16 12 40C12 48.84 21.85 56 34 56C47 56 54 44 60 40C66 36 73 24 86 24C98.15 24 108 31.16 108 40C108 48.84 98.15 56 86 56C73 56 66 44 60 40C54 36 47 24 34 24Z"
              fill="none"
              stroke="url(#nucleo-inf-grad)"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {/* Pulso de luz suave recorriendo el trazo */}
            <path
              d="M34 24C21.85 24 12 31.16 12 40C12 48.84 21.85 56 34 56C47 56 54 44 60 40C66 36 73 24 86 24C98.15 24 108 31.16 108 40C108 48.84 98.15 56 86 56C73 56 66 44 60 40C54 36 47 24 34 24Z"
              pathLength={100}
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="16 84"
              opacity="0.85"
              className="anim-infinity-node-a motion-reduce:animate-none"
            />
          </svg>
        </div>

        <p className="font-serif text-sm sm:text-base leading-snug text-slate-100 mt-2 text-center">
          Evaluaciones con
          <br />
          criterio humano
        </p>
      </div>

      {/* 4 micro-tarjetas flotantes orgánicas */}
      <div
        className="absolute top-6 left-2 sm:left-0 z-20 motion-reduce:animate-none"
        style={{
          animation: 'floatSlow 4.5s ease-in-out infinite',
          animationPlayState: paused ? 'paused' : 'running',
        }}
      >
        <div className="bg-[#121826]/85 backdrop-blur-md rounded-2xl border border-white/15 shadow-lg px-3.5 py-2.5 flex items-center gap-2.5">
          <Sparkles className="w-4 h-4 text-[#a78bfa] shrink-0" />
          <span className="font-sans text-xs font-medium text-slate-100 whitespace-nowrap">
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
        <div className="bg-[#121826]/85 backdrop-blur-md rounded-2xl border border-white/15 shadow-lg px-3.5 py-2.5 flex items-center gap-2.5">
          <Users className="w-4 h-4 text-[#2dd4bf] shrink-0" />
          <span className="font-sans text-xs font-medium text-slate-100 whitespace-nowrap">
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
        <div className="bg-[#121826]/85 backdrop-blur-md rounded-2xl border border-white/15 shadow-lg px-3.5 py-2.5 flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#ff6b35] shrink-0" />
          <span className="font-sans text-xs font-medium text-slate-100 whitespace-nowrap">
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
        <div className="bg-[#121826]/85 backdrop-blur-md rounded-2xl border border-white/15 shadow-lg px-3.5 py-2.5 flex items-center gap-2.5">
          <Scale className="w-4 h-4 text-[#38bdf8] shrink-0" />
          <span className="font-sans text-xs font-medium text-slate-100 whitespace-nowrap">
            Ética y equidad
          </span>
        </div>
      </div>
    </div>
  );
};
