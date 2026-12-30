import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  ASSESSMENT_MODULES,
  INITIAL_PROFILES,
  calcModulesMinutes,
} from '../data/infinityData';
import { JobProfile } from '../types/infinity';

interface RoleMorphShowcaseProps {
  onCreateBatteryForRole: (profileName: string, moduleCodes: string[]) => void;
}

const PAGE_SIZE = 4;

const FALLBACK_AVATARS = [
  { src: encodeURI('/images/operario.jpeg'), gradient: 'from-[#DBEAFE] to-[#0F766E]/25 text-[#0F766E]' },
  { src: encodeURI('/images/logistica.jpeg'), gradient: 'from-[#DBEAFE] to-[#2563EB]/25 text-[#2563EB]' },
  { src: encodeURI('/images/miscelanea.jpeg'), gradient: 'from-[#FEF3C7] to-[#F59E0B]/25 text-[#B45309]' },
  { src: encodeURI('/images/mesero.jpeg'), gradient: 'from-[#CCFBF1] to-[#0F766E]/25 text-[#0F766E]' },
  { src: encodeURI('/images/analista.jpeg'), gradient: 'from-[#DBEAFE] to-[#2563EB]/25 text-[#2563EB]' },
  { src: encodeURI('/images/tecnologia.jpeg'), gradient: 'from-[#EDE9FE] to-[#6D28D9]/25 text-[#6D28D9]' },
  { src: encodeURI('/images/gerente.jpeg'), gradient: 'from-[#FBE1D1] to-[#5D2A1A]/20 text-[#5D2A1A]' },
  { src: encodeURI('/images/ejecutiva.jpeg'), gradient: 'from-[#FBE1D1] to-[#5D2A1A]/20 text-[#5D2A1A]' },
  { src: '/images/analista-financiero.jpg', gradient: 'from-[#CCFBF1] to-[#0F766E]/25 text-[#0F766E]' },
  { src: encodeURI('/images/Especialista de Servicio al Cliente.jpeg'), gradient: 'from-[#CCFBF1] to-[#0F766E]/25 text-[#0F766E]' },
  { src: '/images/televentas.jpeg', gradient: 'from-[#DBEAFE] to-[#2563EB]/25 text-[#2563EB]' },
  { src: encodeURI('/images/mantenimiento.jpeg'), gradient: 'from-[#FEF3C7] to-[#F59E0B]/25 text-[#B45309]' },
  { src: encodeURI('/images/mensajero.jpeg'), gradient: 'from-[#FEF3C7] to-[#F59E0B]/25 text-[#B45309]' },
  { src: encodeURI('/images/disenadora.jpeg'), gradient: 'from-[#EDE9FE] to-[#6D28D9]/25 text-[#6D28D9]' },
  { src: encodeURI('/images/salud.jpeg'), gradient: 'from-[#CCFBF1] to-[#0F766E]/25 text-[#0F766E]' },
  { src: encodeURI('/images/Ingeniero de Software.jpg'), gradient: 'from-[#EDE9FE] to-[#6D28D9]/25 text-[#6D28D9]' },
];

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function resolveAvatarForProfile(
  profile: JobProfile,
  index: number
): {
  src: string;
  initials: string;
  gradient: string;
} {
  const haystack = normalizeText(`${profile.name} ${profile.category}`);
  const words = profile.name.trim().split(/\s+/);
  const initials =
    words.length >= 2
      ? `${words[0][0]}${words[1][0]}`.toUpperCase()
      : profile.name.slice(0, 2).toUpperCase();

  const groups: { keys: string[]; avatarIdx: number }[] = [
    {
      avatarIdx: 0,
      keys: ['operario', 'produccion', 'planta', 'manufactura', 'mantenimiento', 'mecanico', 'tecnico', 'industrial'],
    },
    {
      avatarIdx: 1,
      keys: ['logistica', 'bodega', 'almacen', 'inventario', 'distribucion', 'despacho', 'transporte', 'conductor', 'ruta', 'cadena de suministro'],
    },
    {
      avatarIdx: 2,
      keys: ['miscelaneo', 'miscelanea', 'limpieza', 'aseo', 'conserje', 'servicios generales', 'salon', 'cocina', 'mantenimiento de instalaciones'],
    },
    {
      avatarIdx: 3,
      keys: ['mesero', 'restaurante', 'hotel', 'turismo', 'hospitalidad', 'cajero', 'tienda', 'ventas', 'vendedor', 'servicio al cliente', 'call center', 'soporte'],
    },
    {
      avatarIdx: 4,
      keys: ['rr. hh.', 'recursos humanos', 'talento', 'reclutamiento', 'seleccion', 'asistente', 'administrativo', 'recepcion', 'secretaria', 'oficina'],
    },
    {
      avatarIdx: 5,
      keys: ['tecnologia', 'ti', 'sistemas', 'software', 'desarrollador', 'datos', 'bi', 'analitica', 'innovacion', 'ciberseguridad'],
    },
    {
      avatarIdx: 6,
      keys: ['gerente', 'gerencia', 'director', 'finanzas', 'contabilidad', 'auditoria', 'comercial', 'jefe de operaciones'],
    },
    {
      avatarIdx: 7,
      keys: ['ejecutiva', 'ejecutivo', 'lider', 'liderazgo', 'coordinadora', 'coordinador', 'supervisora', 'supervisor', 'proyecto', 'calidad', 'mercadeo', 'legal'],
    },
  ];

  for (const group of groups) {
    if (group.keys.some((k) => haystack.includes(k))) {
      return { ...FALLBACK_AVATARS[group.avatarIdx], initials };
    }
  }
  return { ...FALLBACK_AVATARS[index % 8], initials };
}

export const RoleMorphShowcase: React.FC<RoleMorphShowcaseProps> = ({
  onCreateBatteryForRole,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const totalProfiles = INITIAL_PROFILES.length;
  const totalPages = Math.ceil(totalProfiles / PAGE_SIZE);
  const currentPage = Math.floor(activeIdx / PAGE_SIZE);
  const pageStart = currentPage * PAGE_SIZE;
  const visibleProfiles = INITIAL_PROFILES.slice(pageStart, pageStart + PAGE_SIZE);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % totalProfiles);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [paused, totalProfiles]);

  const activeProfile = INITIAL_PROFILES[activeIdx];
  const estimatedMinutes = calcModulesMinutes(activeProfile.modules);
  const avatar = resolveAvatarForProfile(activeProfile, activeIdx);
  const avatarFailed = Boolean(failedSrcs[avatar.src]);

  const displayModules = activeProfile.modules.slice(0, 4).map((code) => {
    const found = ASSESSMENT_MODULES.find((m) => m.id === code);
    return {
      code,
      label: found ? found.name : `Módulo ${code}`,
    };
  });

  const handlePrevPage = () => {
    const prevPage = (currentPage - 1 + totalPages) % totalPages;
    setActiveIdx(prevPage * PAGE_SIZE);
  };

  const handleNextPage = () => {
    const nextPage = (currentPage + 1) % totalPages;
    setActiveIdx(nextPage * PAGE_SIZE);
  };

  return (
    <section
      className="mb-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Escenario interactivo por rol"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Izquierda: 4 tarjetas visibles a la vez + paginación de los 30 puestos */}
        <div className="lg:col-span-5 space-y-2.5">
          <div className="flex items-center justify-between mb-3">
            <p className="font-sans text-xs uppercase tracking-[0.14em] text-ash-gray">
              Human Role Morph · Costa Rica ({activeIdx + 1}/{totalProfiles})
            </p>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrevPage}
                aria-label="Grupo anterior de perfiles"
                className="w-7 h-7 rounded-full bg-[#0b1323]/80 border border-teal-400/35 text-teal-200 hover:bg-teal-500/20 hover:border-teal-300/70 hover:text-white hover:shadow-[0_0_14px_rgba(45,212,191,0.35)] transition-all duration-200 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <span className="font-code text-[11px] text-slate-300 px-1">
                {currentPage + 1}/{totalPages}
              </span>
              <button
                type="button"
                onClick={handleNextPage}
                aria-label="Siguiente grupo de perfiles"
                className="w-7 h-7 rounded-full bg-[#0b1323]/80 border border-teal-400/35 text-teal-200 hover:bg-teal-500/20 hover:border-teal-300/70 hover:text-white hover:shadow-[0_0_14px_rgba(45,212,191,0.35)] transition-all duration-200 flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {visibleProfiles.map((profile, offset) => {
            const globalIdx = pageStart + offset;
            const isActive = globalIdx === activeIdx;
            const mins = calcModulesMinutes(profile.modules);
            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => setActiveIdx(globalIdx)}
                className={`group w-full text-left px-5 py-3.5 rounded-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer border ${
                  isActive
                    ? 'bg-white/[0.10] backdrop-blur-md text-[#f8fafc] border-[#2dd4bf]/50 shadow-[0_8px_24px_-6px_rgba(45,212,191,0.2)]'
                    : 'bg-white/[0.04] backdrop-blur-md text-[#f8fafc] border-white/10 hover:bg-white/[0.07] hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-serif font-normal text-lg leading-snug truncate text-white">
                      {profile.name}
                    </div>
                    <div
                      className={`font-sans text-xs mt-0.5 truncate transition-colors ${
                        isActive ? 'text-teal-100' : 'text-slate-300/90 group-hover:text-teal-100'
                      }`}
                    >
                      {profile.category} · {profile.modules.length} módulos
                    </div>
                  </div>
                  <span
                    className={`font-code text-xs font-semibold shrink-0 px-2.5 py-1 rounded-full border transition-all ${
                      isActive
                        ? 'text-teal-200 bg-teal-500/20 border-teal-300/50 shadow-[0_0_12px_rgba(45,212,191,0.3)]'
                        : 'text-teal-300/90 bg-teal-500/10 border-teal-400/25 group-hover:text-teal-200 group-hover:bg-teal-500/20 group-hover:border-teal-300/50'
                    }`}
                  >
                    ~{mins}m
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Derecha: Escenario central con transición suave */}
        <div className="lg:col-span-7">
          <div className="relative rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 p-6 sm:p-8 overflow-hidden">
            {/* Barra de progreso */}
            <div className="flex items-center justify-between gap-4 mb-6">
              <span className="font-sans text-xs text-ash-gray">
                Batería sugerida para{' '}
                <strong className="font-medium text-ink-black">{activeProfile.name}</strong>
              </span>
              <div className="w-24 h-1 rounded-full bg-black/10 overflow-hidden shrink-0">
                <div
                  className="h-full bg-ink-black transition-all duration-300"
                  style={{ width: `${((activeIdx + 1) / totalProfiles) * 100}%` }}
                />
              </div>
            </div>

            <div
              key={activeProfile.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            >
              {/* Avatar w-36 h-36 con fallback monograma elegante */}
              <div className="sm:col-span-5 flex flex-col items-center">
                {!avatarFailed ? (
                  <img
                    src={avatar.src}
                    alt={activeProfile.name}
                    onError={() =>
                      setFailedSrcs((prev) => ({ ...prev, [avatar.src]: true }))
                    }
                    className="w-36 h-36 rounded-full object-cover object-top border-4 border-white shadow-lg bg-white"
                  />
                ) : (
                  <div
                    className={`w-36 h-36 rounded-full border-4 border-white shadow-lg bg-gradient-to-br ${avatar.gradient} flex items-center justify-center`}
                  >
                    <span className="font-serif text-3xl tracking-tight">
                      {avatar.initials}
                    </span>
                  </div>
                )}

                <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blush-peach text-sienna-brown font-sans text-xs font-medium">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{estimatedMinutes} min estimados</span>
                </div>
              </div>

              {/* 3-4 evaluaciones sugeridas dinámicas */}
              <div className="sm:col-span-7 space-y-2.5">
                {displayModules.map((mod) => (
                  <div
                    key={mod.code}
                    className="flex items-center gap-3 bg-white/[0.05] backdrop-blur-sm rounded-2xl border border-white/10 px-4 py-2.5"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#2dd4bf]/15 text-[#2dd4bf] flex items-center justify-center font-code text-xs font-medium shrink-0">
                      {mod.code}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-sans text-sm font-medium text-ink-black truncate">
                        {mod.label}
                      </p>
                    </div>
                    <UserCheck className="w-4 h-4 text-ash-gray shrink-0" />
                  </div>
                ))}

                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      onCreateBatteryForRole(activeProfile.name, activeProfile.modules)
                    }
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2dd4bf] text-[#0b0e14] hover:opacity-90 active:scale-[0.98] transition-all duration-200 font-sans text-sm font-semibold cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Crear batería para este rol</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
