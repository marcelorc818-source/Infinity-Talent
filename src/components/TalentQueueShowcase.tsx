import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface QueueRole {
  num: string;
  src: string;
  name: string;
  category: string;
  discColor: string;
}

const QUEUE_ROLES: QueueRole[] = [
  {
    num: '01',
    src: '/images/ejecutiva.jpeg',
    name: 'Ejecutiva',
    category: 'Liderazgo',
    discColor: 'bg-[#a78bfa] text-[#0b0e14] shadow-[0_0_16px_rgba(167,139,250,0.45)]',
  },
  {
    num: '02',
    src: '/images/operario.jpeg',
    name: 'Operario',
    category: 'Producción',
    discColor: 'bg-[#ff6b35] text-white shadow-[0_0_16px_rgba(255,107,53,0.45)]',
  },
  {
    num: '03',
    src: '/images/logistica.jpeg',
    name: 'Logística',
    category: 'Cadena de suministro',
    discColor: 'bg-[#ff6b35] text-white shadow-[0_0_16px_rgba(255,107,53,0.45)]',
  },
  {
    num: '04',
    src: '/images/mesero.jpeg',
    name: 'Mesero',
    category: 'Hospitalidad',
    discColor: 'bg-[#2dd4bf] text-[#0b0e14] shadow-[0_0_16px_rgba(45,212,191,0.45)]',
  },
  {
    num: '05',
    src: '/images/miscelanea.jpeg',
    name: 'Miscelánea',
    category: 'Servicios generales',
    discColor: 'bg-[#ff6b35] text-white shadow-[0_0_16px_rgba(255,107,53,0.45)]',
  },
  {
    num: '06',
    src: '/images/analista.jpeg',
    name: 'Analista',
    category: 'Recursos Humanos',
    discColor: 'bg-[#2dd4bf] text-[#0b0e14] shadow-[0_0_16px_rgba(45,212,191,0.45)]',
  },
  {
    num: '07',
    src: '/images/tecnologia.jpeg',
    name: 'Tecnología',
    category: 'Datos e innovación',
    discColor: 'bg-[#a78bfa] text-[#0b0e14] shadow-[0_0_16px_rgba(167,139,250,0.45)]',
  },
  {
    num: '08',
    src: encodeURI('/images/gerente.jpeg'),
    name: 'Gerente',
    category: 'Dirección y finanzas',
    discColor: 'bg-[#a78bfa] text-[#0b0e14] shadow-[0_0_16px_rgba(167,139,250,0.45)]',
  },
  {
    num: '09',
    src: '/images/Analista Financiero .jpg',
    name: 'Analista Financiero',
    category: 'Finanzas y administración',
    discColor: 'bg-[#2dd4bf] text-[#0b0e14] shadow-[0_0_16px_rgba(45,212,191,0.45)]',
  },
  {
    num: '10',
    src: encodeURI('/images/Especialista de Servicio al Cliente.jpeg'),
    name: 'Servicio al Cliente',
    category: 'Atención y soporte',
    discColor: 'bg-[#2dd4bf] text-[#0b0e14] shadow-[0_0_16px_rgba(45,212,191,0.45)]',
  },
  {
    num: '11',
    src: '/images/Agente de Televentas Atención Telefónica.jpeg',
    name: 'Agente de Televentas',
    category: 'Comercial y call center',
    discColor: 'bg-[#2dd4bf] text-[#0b0e14] shadow-[0_0_16px_rgba(45,212,191,0.45)]',
  },
  {
    num: '12',
    src: encodeURI('/images/mantenimiento.jpeg'),
    name: 'Mantenimiento',
    category: 'Electromecánica y planta',
    discColor: 'bg-[#ff6b35] text-white shadow-[0_0_16px_rgba(255,107,53,0.45)]',
  },
  {
    num: '13',
    src: encodeURI('/images/mensajero.jpeg'),
    name: 'Mensajero',
    category: 'Reparto y ruta',
    discColor: 'bg-[#ff6b35] text-white shadow-[0_0_16px_rgba(255,107,53,0.45)]',
  },
  {
    num: '14',
    src: encodeURI('/images/disenadora.jpeg'),
    name: 'Diseñadora',
    category: 'Diseño, UX y mercadeo',
    discColor: 'bg-[#a78bfa] text-[#0b0e14] shadow-[0_0_16px_rgba(167,139,250,0.45)]',
  },
  {
    num: '15',
    src: encodeURI('/images/salud.jpeg'),
    name: 'Salud',
    category: 'Clínica y bienestar',
    discColor: 'bg-[#2dd4bf] text-[#0b0e14] shadow-[0_0_16px_rgba(45,212,191,0.45)]',
  },
  {
    num: '16',
    src: encodeURI('/images/Ingeniero de Software.jpg'),
    name: 'Ingeniero de Software',
    category: 'Desarrollo y TI',
    discColor: 'bg-[#a78bfa] text-[#0b0e14] shadow-[0_0_16px_rgba(167,139,250,0.45)]',
  },
];

interface TalentQueueShowcaseProps {
  onExploreBattery: () => void;
}

export const TalentQueueShowcase: React.FC<TalentQueueShowcaseProps> = ({
  onExploreBattery,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const dragStartX = useRef<number | null>(null);

  useEffect(() => {
    if (paused || dragging) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % QUEUE_ROLES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, dragging]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    setDragging(true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) {
      setDragging(false);
      return;
    }
    const delta = e.clientX - dragStartX.current;
    if (Math.abs(delta) > 35) {
      if (delta < 0) {
        setActiveIdx((prev) => (prev + 1) % QUEUE_ROLES.length);
      } else {
        setActiveIdx((prev) => (prev - 1 + QUEUE_ROLES.length) % QUEUE_ROLES.length);
      }
    }
    dragStartX.current = null;
    setDragging(false);
  };

  const activeRole = QUEUE_ROLES[activeIdx];

  return (
    <section
      className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setDragging(false);
        dragStartX.current = null;
      }}
      aria-label="Fila de perfiles en perspectiva 3D"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Panel digital izquierdo */}
        <div className="lg:col-span-4">
          <div className="bg-[#121826]/85 border border-white/15 backdrop-blur-xl rounded-2xl p-6 sm:p-7 shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between mb-5">
              <span className="inline-flex items-center gap-2 font-code text-xs uppercase tracking-[0.14em] text-[#2dd4bf]">
                <span className="w-2 h-2 rounded-full bg-[#2dd4bf] animate-pulse" />
                ROL ACTIVO
              </span>
              <span className="font-code text-2xl font-semibold text-white tabular-nums">
                {activeRole.num}
              </span>
            </div>

            <h3 className="font-serif font-normal text-3xl text-white mb-1.5">
              {activeRole.name}
            </h3>
            <p className="font-sans text-sm text-slate-300 mb-6">
              {activeRole.category}
            </p>

            <button
              type="button"
              onClick={onExploreBattery}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2dd4bf] text-[#0b0e14] font-sans text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              <span>Explorar batería</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Fila diagonal 3D arrastrable */}
        <div
          className="lg:col-span-8 relative h-[340px] sm:h-[380px] select-none cursor-grab active:cursor-grabbing overflow-hidden"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          {/* Línea diagonal punteada sutil */}
          <svg
            aria-hidden="true"
            viewBox="0 0 640 340"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <line
              x1="90"
              y1="305"
              x2="590"
              y2="165"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
          </svg>

          {/* Badge flotante naranja DRAG TO EXPLORE */}
          <div className="absolute bottom-6 right-6 sm:right-12 z-30 px-3.5 py-1.5 rounded-full bg-[#ff6b35] text-white font-code text-[11px] font-semibold tracking-wider shadow-[0_8px_20px_rgba(255,107,53,0.4)] pointer-events-none">
            ‹› DRAG TO EXPLORE
          </div>

          {QUEUE_ROLES.map((role, idx) => {
            const offset = (idx - activeIdx + QUEUE_ROLES.length) % QUEUE_ROLES.length;
            const visibleCount = 6;
            if (offset >= visibleCount) return null;

            const scale = Math.max(0.52, 1 - offset * 0.1);
            const opacity = Math.max(0.25, 1 - offset * 0.15);
            const blurPx = offset === 0 ? 0 : Math.min(2.5, offset * 0.55);
            const translateX = offset * 78;
            const translateY = -offset * 22;
            const zIndex = 20 - offset;
            const isActive = offset === 0;

            return (
              <button
                key={role.num}
                type="button"
                onClick={() => setActiveIdx(idx)}
                style={{
                  zIndex,
                  opacity,
                  filter: blurPx > 0 ? `blur(${blurPx}px)` : 'none',
                  transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
                }}
                className="absolute left-4 sm:left-8 bottom-6 flex flex-col items-center gap-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus:outline-none"
                aria-label={`Seleccionar ${role.name} (${role.category})`}
              >
                {/* Retrato vertical */}
                <div className="relative w-36 h-48 sm:w-44 sm:h-56 rounded-2xl overflow-hidden border border-white/15 shadow-[0_24px_48px_rgba(0,0,0,0.6)] bg-[#121826]">
                  <img
                    src={encodeURI(role.src)}
                    alt={role.name}
                    draggable={false}
                    onError={(e) => {
                      if (!e.currentTarget.src.endsWith('/images/analista.jpeg')) {
                        e.currentTarget.src = '/images/analista.jpeg';
                      }
                    }}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b0e14]/95 via-[#0b0e14]/60 to-transparent p-3 text-left">
                    <p className="font-code text-[10px] uppercase tracking-wider text-slate-200 leading-tight">
                      {role.num} · {role.name}
                    </p>
                    <p className="font-sans text-[11px] text-slate-400 truncate">
                      {role.category}
                    </p>
                  </div>
                </div>

                {/* Disco numerado */}
                <span
                  className={`px-3 py-1 rounded-full font-code text-xs font-semibold border transition-colors ${
                    isActive
                      ? 'bg-[#ff6b35]/20 border-[#ff6b35] text-[#ff6b35] shadow-[0_0_16px_rgba(255,107,53,0.4)]'
                      : 'bg-[#121826]/85 border-white/15 text-slate-400'
                  }`}
                >
                  {role.num}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
