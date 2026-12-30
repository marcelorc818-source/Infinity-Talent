import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ClipboardCheck,
  FileText,
  Plus,
  Printer,
  RotateCcw,
  Search,
  Send,
  X,
} from 'lucide-react';
import { AppRoute, JobCategory, JobProfile } from '../types/infinity';
import {
  ASSESSMENT_MODULES,
  JOB_CATEGORIES,
  calcModulesMinutes,
} from '../data/infinityData';
import { generateProfileInterviewGuide } from '../utils/interviewGuideGenerator';
import { OrgShell } from '../components/OrgShell';
import { SpotlightCard } from '../components/MotionPrimitives';
import { ComparisonBars, RadarChart } from '../components/Charts';
import {
  AnimatedBrandIcon,
  BrandIconName,
  BrandIconTone,
} from '../components/AnimatedBrandIcon';
import mentoringImg from '../assets/images/hr_mentoring_latam_1797952690337.jpg';
import { SectionHeroCard } from '../components/SectionHeroCard';

const categoryGlassIcon = (
  category: JobCategory
): { name: BrandIconName; tone: BrandIconTone } => {
  switch (category) {
    case 'Operativos y servicios':
      return { name: 'team', tone: 'teal' };
    case 'Administrativos y profesionales':
      return { name: 'profiles', tone: 'blue' };
    case 'Supervisión y coordinación':
      return { name: 'W01', tone: 'teal' };
    case 'Gerencia y especialistas estratégicos':
      return { name: 'future', tone: 'violet' };
  }
};

interface ProfilesCatalogProps {
  profiles: JobProfile[];
  onAddProfile: (profile: JobProfile) => void;
  onConfigureProfileInWizard: (profileName: string, modules: string[]) => void;
  onCreateDemoInvite: (profile: JobProfile, modules: string[]) => string;
  onNavigate: (route: AppRoute) => void;
  onToast?: (msg: string) => void;
}

const PROFILE_AVATARS = [
  '/images/operario.jpeg',
  '/images/logistica.jpeg',
  '/images/miscelanea.jpeg',
  '/images/mesero.jpeg',
  '/images/analista.jpeg',
  '/images/tecnologia.jpeg',
  '/images/gerente.jpeg',
  '/images/ejecutiva.jpeg',
  '/images/Analista Financiero .jpg',
  '/images/Especialista de Servicio al Cliente.jpeg',
  '/images/Agente de Televentas Atención Telefónica.jpeg',
  '/images/mantenimiento.jpeg',
  '/images/mensajero.jpeg',
  '/images/disenadora.jpeg',
  '/images/salud.jpeg',
  '/images/Ingeniero de Software.jpg',
  '/images/Supervisor de personal.jpeg',
  '/images/Encargado de Bodega Inventarios.jpeg',
  '/images/Coordinador de Recursos Humanos.jpeg',
  '/images/Analista de datos.jpeg',
  '/images/Coordinador de proyectos.jpeg',
].map((p) => encodeURI(p));

function getCategoryFallbackAvatar(category: string): string {
  const c = category.toLowerCase();
  if (c.includes('operat') || c.includes('serv')) return '/images/operario.jpeg';
  if (c.includes('geren') || c.includes('lider') || c.includes('supervis')) return '/images/gerente.jpeg';
  return '/images/analista.jpeg';
}

function getCategoryConic(category: string): string {
  const c = category.toLowerCase();
  if (c.includes('geren') || c.includes('estrat')) {
    return 'conic-gradient(from 0deg, #8b5cf6, #d946ef, #c084fc, #8b5cf6)';
  }
  if (c.includes('supervis') || c.includes('coord')) {
    return 'conic-gradient(from 0deg, #f59e0b, #fb923c, #fbbf24, #f59e0b)';
  }
  if (c.includes('admin') || c.includes('prof')) {
    return 'conic-gradient(from 0deg, #3b82f6, #6366f1, #818cf8, #3b82f6)';
  }
  return 'conic-gradient(from 0deg, #2dd4bf, #06b6d4, #67e8f9, #2dd4bf)';
}

function getProfileAvatar(name: string, category: string, idx: number): string {
  const txt = `${name} ${category}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (txt.includes('finan') || txt.includes('contab')) return PROFILE_AVATARS[8];
  if (txt.includes('servicio al cliente') || txt.includes('soporte')) return PROFILE_AVATARS[9];
  if (txt.includes('televenta') || txt.includes('call center') || txt.includes('venta')) return PROFILE_AVATARS[10];
  if (txt.includes('mantenimiento') || txt.includes('electromec')) return PROFILE_AVATARS[11];
  if (txt.includes('mensajer') || txt.includes('reparto') || txt.includes('conductor')) return PROFILE_AVATARS[12];
  if (txt.includes('disen') || txt.includes('ux') || txt.includes('mercadeo')) return PROFILE_AVATARS[13];
  if (txt.includes('salud') || txt.includes('enferm') || txt.includes('clinic')) return PROFILE_AVATARS[14];
  if (txt.includes('software') || txt.includes('desarroll')) return PROFILE_AVATARS[15];
  if (txt.includes('supervisor de personal') || txt.includes('coordinador de operaciones')) return PROFILE_AVATARS[16];
  if (txt.includes('bodega') || txt.includes('inventario')) return PROFILE_AVATARS[17];
  if (txt.includes('coordinador de recursos humanos')) return PROFILE_AVATARS[18];
  if (txt.includes('analista de datos')) return PROFILE_AVATARS[19];
  if (txt.includes('coordinador de proyectos') || txt.includes('calidad y cumplimiento')) return PROFILE_AVATARS[20];
  if (txt.includes('tecnolog') || txt.includes('datos') || txt.includes('ti')) return PROFILE_AVATARS[5];
  if (txt.includes('geren') || txt.includes('direct')) return PROFILE_AVATARS[6];
  if (txt.includes('lider') || txt.includes('supervis') || txt.includes('coord')) return PROFILE_AVATARS[7];
  if (txt.includes('logistic') || txt.includes('bodega') || txt.includes('almacen')) return PROFILE_AVATARS[1];
  if (txt.includes('miscel') || txt.includes('limp')) return PROFILE_AVATARS[2];
  if (txt.includes('meser') || txt.includes('salon') || txt.includes('hotel')) return PROFILE_AVATARS[3];
  if (txt.includes('rr. hh.') || txt.includes('admin') || txt.includes('asistente')) return PROFILE_AVATARS[4];
  if (txt.includes('operario') || txt.includes('produc')) return PROFILE_AVATARS[0];
  return PROFILE_AVATARS[idx % PROFILE_AVATARS.length];
}

export const ProfilesCatalog: React.FC<ProfilesCatalogProps> = ({
  profiles,
  onAddProfile,
  onConfigureProfileInWizard,
  onCreateDemoInvite,
  onNavigate,
  onToast,
}) => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<'Todas' | JobCategory>('Todas');
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [activeTabByProfile, setActiveTabByProfile] = useState<
    Record<number, 'ficha' | 'entrevista'>
  >({});
  const [checkedQuestionsByProfile, setCheckedQuestionsByProfile] = useState<
    Record<number, Record<string, boolean>>
  >({});
  const [candidateNameByProfile, setCandidateNameByProfile] = useState<
    Record<number, string>
  >({});
  const [interviewNotesByProfile, setInterviewNotesByProfile] = useState<
    Record<number, string>
  >({});
  const [printingGuideProfile, setPrintingGuideProfile] =
    useState<JobProfile | null>(null);
  const [customModulesByProfile, setCustomModulesByProfile] = useState<
    Record<number, string[]>
  >({});
  const [generatedCodesByProfile, setGeneratedCodesByProfile] = useState<
    Record<number, string>
  >({});
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [isGridHovered, setIsGridHovered] = useState(false);

  useEffect(() => {
    const handleAfterPrint = () => {
      document.body.classList.remove('print-guide-mode');
      setPrintingGuideProfile(null);
    };
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('afterprint', handleAfterPrint);
      document.body.classList.remove('print-guide-mode');
    };
  }, []);

  const triggerPrintGuide = (profile: JobProfile) => {
    setPrintingGuideProfile(profile);
    document.body.classList.add('print-guide-mode');
    onToast?.(`Preparando Guía de entrevista en PDF para «${profile.name}»...`);
    window.setTimeout(() => {
      window.print();
    }, 180);
  };

  const toggleChecklistQuestion = (profileId: number, questionId: string) => {
    setCheckedQuestionsByProfile((prev) => {
      const current = prev[profileId] || {};
      return {
        ...prev,
        [profileId]: {
          ...current,
          [questionId]: !current[questionId],
        },
      };
    });
  };

  // Create custom profile form
  const [cName, setCName] = useState('');
  const [cCat, setCCat] = useState<JobCategory>('Administrativos y profesionales');
  const [cDesc, setCDesc] = useState('');
  const [cAcademic, setCAcademic] = useState(
    'Técnico medio, Técnico INA o Bachillerato universitario en área afín (Costa Rica).'
  );
  const [cExperience, setCExperience] = useState(
    '1 a 3 años en funciones similares (referencial).'
  );
  const [cComp, setCComp] = useState(
    'Comunicación clara, Resolución de problemas, Colaboración, Autogestión'
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return profiles.filter((p) => {
      const matchCat = activeCategory === 'Todas' || p.category === activeCategory;
      const haystack = [
        p.name,
        p.category,
        p.desc,
        p.academicProfile,
        p.experienceRef,
        ...p.functions,
        ...p.essentialSkills,
        ...p.competencies,
        ...p.future,
        ...p.modules,
      ]
        .join(' ')
        .toLowerCase();
      return matchCat && (!q || haystack.includes(q));
    });
  }, [profiles, search, activeCategory]);

  const getActiveModules = (profile: JobProfile) =>
    customModulesByProfile[profile.id] ?? profile.modules;

  useEffect(() => {
    if (isGridHovered || expandedId !== null || filtered.length === 0) return;
    const id = window.setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % filtered.length);
    }, 1400);
    return () => window.clearInterval(id);
  }, [isGridHovered, expandedId, filtered.length]);

  const toggleExpand = (profile: JobProfile) => {
    setExpandedId((curr) => (curr === profile.id ? null : profile.id));
    setCustomModulesByProfile((prev) =>
      prev[profile.id] ? prev : { ...prev, [profile.id]: [...profile.modules] }
    );
  };

  const toggleProfileModule = (profile: JobProfile, code: string) => {
    setCustomModulesByProfile((prev) => {
      const current = prev[profile.id] ?? [...profile.modules];
      const next = current.includes(code)
        ? current.filter((c) => c !== code)
        : [...current, code];
      return { ...prev, [profile.id]: next };
    });
  };

  const handleSaveCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = cComp
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const competencies =
      parts.length >= 4
        ? parts.slice(0, 4)
        : [...parts, 'Comunicación', 'Adaptabilidad', 'Resolución', 'Colaboración'].slice(0, 4);

    const newProfile: JobProfile = {
      id: Date.now(),
      name: cName.trim(),
      category: cCat,
      desc: cDesc.trim(),
      academicProfile:
        cAcademic.trim() ||
        'Formación técnica o universitaria acorde al alcance del puesto en Costa Rica.',
      experienceRef:
        cExperience.trim() || '1 a 3 años en funciones equivalentes (referencial).',
      functions: [
        'Ejecutar las actividades clave definidas por la organización siguiendo procedimientos vigentes.',
        'Coordinar entregas y prioridades con áreas internas manteniendo comunicación oportuna.',
        'Documentar avances, indicadores básicos y hallazgos operativos con trazabilidad.',
        'Identificar oportunidades de mejora continua y reportar incidencias tempranamente.',
        'Resguardar la confidencialidad de datos y cumplir protocolos de seguridad laboral.',
        'Participar activamente en espacios formativos y actualización de herramientas del puesto.',
      ],
      essentialSkills: competencies.map((c) => `${c} aplicada al entorno laboral (OIT / O*NET)`),
      competencies,
      future: [
        'Uso responsable y verificado de herramientas digitales e IA',
        'Aprendizaje continuo y adaptación a cambios de proceso',
        'Colaboración efectiva en entornos híbridos',
      ],
      modules: ['W03', 'P04', 'F02'],
      goal: [4.3, 4.2, 4.0, 4.1],
      demo: [4.0, 3.9, 4.1, 3.8],
      custom: true,
    };

    onAddProfile(newProfile);
    setShowCreateModal(false);
    setCName('');
    setCDesc('');
    setActiveCategory('Todas');
    setExpandedId(newProfile.id);
  };

  return (
    <OrgShell
      activeRoute="profiles"
      onNavigate={onNavigate}
      searchValue={search}
      onSearchChange={setSearch}
      searchPlaceholder="Buscar puesto, función, formación o Future Skill..."
      primaryActionLabel="Crear perfil"
      onPrimaryAction={() => setShowCreateModal(true)}
      profileCount={profiles.length}
    >
      <div className="w-full flex flex-col gap-5">
        {/* Encabezado */}
        <SectionHeroCard
          iconName="profiles"
          iconBgClass="bg-gradient-to-br from-sky-400 to-blue-600 shadow-sky-500/35"
          kicker={`Infinity Assess · Catálogo de perfiles Costa Rica · ${profiles.length} perfiles`}
          kickerClass="text-sky-300"
          titlePrefix="Perfiles profesionales y"
          titleAccent="baterías recomendadas"
          titleGradientClass="text-gradient-flow-teal"
          description="Explora cada puesto para revisar sus 6 funciones clave, perfil académico referencial en Costa Rica, competencias en dos capas (OIT 2030 / O*NET e Infinity Future 2035–2040), gráficas y batería personalizable."
          actionButton={
            <button
              type="button"
              onClick={() => onNavigate('wizard')}
              className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border border-sky-400/35 bg-white/[0.06] text-white hover:bg-sky-500/15 hover:border-sky-300/60 font-label text-sm font-semibold shrink-0 cursor-pointer whitespace-nowrap transition-all"
            >
              <AnimatedBrandIcon name="wizard" size="xs" animated={false} />
              Ir al wizard de baterías
            </button>
          }
        />

        {/* Aviso orientativo */}
        <section className="relative overflow-hidden group w-full bg-[#0c1222]/85 border border-white/10 rounded-xl p-4 flex items-start gap-3">
          <img
            src={mentoringImg}
            alt=""
            aria-hidden="true"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
            className="pointer-events-none fixed inset-0 w-full h-full object-cover opacity-20 -z-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#070b14]/90 via-[#070b14]/85 to-[#070b14] -z-10"
          />
          <AnimatedBrandIcon name="info" size="sm" animated={false} />
          <p className="font-body text-sm text-slate-300">
            <strong className="text-white font-semibold">
              Evaluación orientativa y de desarrollo:
            </strong>{' '}
            Los perfiles académicos y las metas de desarrollo en escala 1–5 son orientativos para Costa Rica. No mostramos porcentajes arbitrarios de compatibilidad laboral ni etiquetas de apto/no apto.
          </p>
        </section>

        {/* Buscador rápido + Filtros por categoría */}
        <section
          aria-label="Buscar y filtrar perfiles por categoría"
          className="w-full flex flex-col gap-3"
        >
          <p className="font-body text-xs sm:text-sm text-slate-400">
            Haz clic en cualquier puesto para desplegar su ficha técnica, batería sugerida y guía de entrevista.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filtrar entre los 30 puestos (ej. Limpieza, Nómina, Dispositivos médicos)..."
                aria-label="Filtrar perfiles profesionales"
                className="w-full min-h-[42px] pl-10 pr-3.5 rounded-lg border border-outline bg-surface-card text-on-surface font-body text-sm focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              />
            </div>
            <div className="flex items-center gap-3 text-sm font-label text-on-surface/75 tabular-nums">
              <span>
                Mostrando <strong className="text-on-surface">{filtered.length}</strong> de{' '}
                {profiles.length} puestos
              </span>
              {expandedId !== null && (
                <>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => setExpandedId(null)}
                    className="text-primary hover:underline font-semibold cursor-pointer"
                  >
                    Contraer ficha abierta
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="w-full flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('Todas')}
              className={`min-h-[38px] px-3.5 rounded-lg font-label text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeCategory === 'Todas'
                  ? 'bg-night-navy text-on-night-navy'
                  : 'bg-surface-card border border-outline text-on-surface hover:border-primary'
              }`}
            >
              Todas ({profiles.length})
            </button>
            {JOB_CATEGORIES.map((cat) => {
              const count = profiles.filter((p) => p.category === cat).length;
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[38px] px-3.5 rounded-lg font-label text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-night-navy text-on-night-navy'
                      : 'bg-surface-card border border-outline text-on-surface hover:border-primary'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        </section>

        {/* Lista compacta desplegable (Acordeón: 1 col móvil, 2 col escritorio; ficha expandida ocupa ancho completo) */}
        {filtered.length === 0 ? (
          <section className="w-full bg-surface-card border border-outline-subtle rounded-xl p-10 text-center flex flex-col items-center gap-3">
            <AnimatedBrandIcon name="info" size="lg" animated={false} />
            <h2 className="font-title text-lg font-semibold text-on-surface">
              No encontramos perfiles con ese criterio
            </h2>
            <p className="font-body text-sm text-text-secondary">
              Prueba otra palabra clave o crea un perfil personalizado para tu organización.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setActiveCategory('Todas');
              }}
              className="min-h-[42px] px-4 rounded-md border border-outline text-on-surface font-label text-sm font-medium cursor-pointer"
            >
              Limpiar filtros
            </button>
          </section>
        ) : (
          <section
            aria-label="Listado desplegable de perfiles de puesto"
            onMouseEnter={() => setIsGridHovered(true)}
            onMouseLeave={() => setIsGridHovered(false)}
            className="w-full grid grid-cols-1 lg:grid-cols-2 gap-3 items-start"
          >
            {filtered.map((p, idx) => {
              const isOpen = expandedId === p.id;
              const isSpotlight =
                !isOpen && expandedId === null && !isGridHovered && idx === spotlightIndex;
              const activeMods = getActiveModules(p);
              const totalMin = calcModulesMinutes(activeMods);
              const catMeta = categoryGlassIcon(p.category);
              const selectableKeys = Array.from(
                new Set([...p.modules, 'F01', 'F02', 'P04', 'C05'])
              );
              const generatedCode = generatedCodesByProfile[p.id];

              return (
                <SpotlightCard
                  as="article"
                  key={p.id}
                  className={`relative overflow-hidden rounded-[24px] transition-all duration-500 ${
                    isOpen
                      ? 'lg:col-span-2 bg-[#0c1222]/95 border border-teal-400/60 shadow-[0_0_24px_rgba(45,212,191,0.12)]'
                      : isSpotlight
                        ? 'p-[1.5px] -translate-y-0.5 shadow-lg shadow-teal-500/15'
                        : 'bg-[#0c1222]/85 border border-white/10 hover:border-teal-400/50 hover:bg-[#11192e] hover:-translate-y-0.5'
                  }`}
                >
                  {isSpotlight && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-[100%] animate-[spin_3.5s_linear_infinite]"
                      style={{ background: getCategoryConic(p.category) }}
                    />
                  )}
                  <div
                    className={`relative z-10 rounded-[22.5px] overflow-hidden ${
                      isSpotlight ? 'bg-[#0e1629]' : ''
                    }`}
                  >
                    {isSpotlight && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 translate-x-full animate-[shimmerSweep_0.9s_ease-out] bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12"
                      />
                    )}
                  {/* Fila compacta del acordeón */}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleExpand(p)}
                    className="group relative z-10 w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={getProfileAvatar(p.name, p.category, filtered.indexOf(p))}
                        alt={p.name}
                        onError={(e) => {
                          const fallback = getCategoryFallbackAvatar(p.category);
                          if (!e.currentTarget.src.endsWith(fallback)) {
                            e.currentTarget.src = fallback;
                          }
                        }}
                        className={`w-11 h-11 rounded-xl object-cover object-top border shadow-lg group-hover:border-teal-400/60 group-hover:scale-105 transition-all shrink-0 ${
                          isSpotlight ? 'border-teal-400/70 shadow-teal-500/25' : 'border-white/15'
                        }`}
                      />
                      <div className="min-w-0 flex flex-col gap-0.5">
                        <h2 className="font-title text-[15px] sm:text-base font-semibold text-on-surface leading-snug">
                          {p.name}
                          {p.custom && (
                            <span className="ml-1.5 text-future text-[13px] font-semibold">
                              (Personalizado)
                            </span>
                          )}
                        </h2>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] sm:text-sm text-on-surface/80">
                          <span className="font-label font-semibold text-primary">
                            {p.category}
                          </span>
                          <span aria-hidden="true" className="text-outline">·</span>
                          <span className="font-code font-medium tabular-nums">~{totalMin} min</span>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`inline-flex items-center gap-1.5 shrink-0 px-3 py-1 rounded-full border font-label text-[13px] font-semibold transition-colors ${
                        isSpotlight
                          ? 'bg-teal-500/20 text-teal-200 border-teal-400/40'
                          : 'bg-white/5 group-hover:bg-teal-500/15 text-slate-300 group-hover:text-teal-300 border-white/10'
                      }`}
                    >
                      <span className="hidden sm:inline">
                        {isOpen ? 'Contraer' : 'Desplegar'}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-teal-300' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  {/* Ficha enriquecida al desplegar */}
                  {isOpen && (() => {
                    const activeTab = activeTabByProfile[p.id] || 'ficha';
                    const guideSections = generateProfileInterviewGuide(p);
                    const totalQuestions = guideSections.reduce(
                      (acc, sec) => acc + sec.questions.length,
                      0
                    );
                    const checkedMap = checkedQuestionsByProfile[p.id] || {};
                    const checkedCount = Object.values(checkedMap).filter(Boolean).length;

                    return (
                    <div className="px-4 sm:px-6 pb-6 pt-4 border-t border-outline-subtle flex flex-col gap-6 anim-enter">
                      {/* Pestañas internas: Ficha técnica vs Guía de entrevista (Checklist PDF) */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-outline-subtle">
                        <div
                          role="tablist"
                          aria-label={`Secciones de ${p.name}`}
                          className="bg-[#0b1323]/90 backdrop-blur-md p-1.5 rounded-2xl border border-white/10 inline-flex flex-wrap items-center gap-1.5"
                        >
                          <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === 'ficha'}
                            onClick={() =>
                              setActiveTabByProfile((prev) => ({
                                ...prev,
                                [p.id]: 'ficha',
                              }))
                            }
                            className={`group min-h-[40px] px-3.5 py-1.5 rounded-xl font-label text-xs sm:text-sm font-semibold inline-flex items-center gap-2.5 transition-all duration-300 cursor-pointer whitespace-nowrap ${
                              activeTab === 'ficha'
                                ? 'bg-gradient-to-r from-teal-400 to-emerald-400 text-slate-950 border border-teal-200/80 shadow-[0_0_20px_rgba(45,212,191,0.45)]'
                                : 'bg-white/[0.03] border border-cyan-400/40 shadow-[0_0_12px_rgba(34,211,238,0.2)] text-slate-200 hover:text-white hover:border-cyan-300/75 hover:shadow-[0_0_18px_rgba(34,211,238,0.35)]'
                            }`}
                          >
                            <span
                              className="w-7 h-7 rounded-lg flex items-center justify-center bg-[radial-gradient(circle_at_30%_30%,#67e8f9,#0284c7_70%,#0f172a)] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_4px_10px_rgba(0,0,0,0.3)] animate-[floatSlow_3s_ease-in-out_infinite] motion-reduce:animate-none group-hover:-rotate-6 group-hover:scale-110 transition-transform duration-300 shrink-0"
                              aria-hidden="true"
                            >
                              <FileText className="w-3.5 h-3.5" />
                            </span>
                            <span>Ficha técnica y batería</span>
                          </button>

                          <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === 'entrevista'}
                            onClick={() =>
                              setActiveTabByProfile((prev) => ({
                                ...prev,
                                [p.id]: 'entrevista',
                              }))
                            }
                            className={`group min-h-[40px] px-3.5 py-1.5 rounded-xl font-label text-xs sm:text-sm font-semibold inline-flex items-center gap-2.5 transition-all duration-300 cursor-pointer whitespace-nowrap ${
                              activeTab === 'entrevista'
                                ? 'bg-gradient-to-r from-teal-400 to-emerald-400 text-slate-950 border border-teal-200/80 shadow-[0_0_20px_rgba(45,212,191,0.45)]'
                                : 'bg-white/[0.03] border border-cyan-400/40 shadow-[0_0_12px_rgba(34,211,238,0.2)] text-slate-200 hover:text-white hover:border-cyan-300/75 hover:shadow-[0_0_18px_rgba(34,211,238,0.35)]'
                            }`}
                          >
                            <span
                              className="w-7 h-7 rounded-lg flex items-center justify-center bg-[radial-gradient(circle_at_30%_30%,#5eead4,#0f766e_70%,#042f2e)] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_4px_10px_rgba(0,0,0,0.3)] animate-[pulse_2.8s_ease-in-out_infinite] motion-reduce:animate-none group-hover:rotate-6 group-hover:scale-110 transition-transform duration-300 shrink-0"
                              aria-hidden="true"
                            >
                              <ClipboardCheck className="w-3.5 h-3.5" />
                            </span>
                            <span>Guía de entrevista (Checklist PDF)</span>
                            <span
                              className={`font-code text-xs font-bold tabular-nums px-2 py-0.5 rounded-full ${
                                activeTab === 'entrevista'
                                  ? 'bg-black/15 text-slate-950'
                                  : 'bg-white/10 text-slate-200'
                              }`}
                            >
                              · {totalQuestions}
                            </span>
                          </button>
                        </div>

                        {activeTab === 'entrevista' && (
                          <button
                            type="button"
                            onClick={() => triggerPrintGuide(p)}
                            className="min-h-[38px] px-4 rounded-md bg-night-navy text-on-night-navy hover:opacity-95 font-label text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                          >
                            <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Descargar / Imprimir guía en PDF</span>
                          </button>
                        )}
                      </div>

                      {activeTab === 'entrevista' ? (
                        <div className="flex flex-col gap-5 anim-enter">
                          {/* Encabezado interactivo del checklist */}
                          <div className="bg-surface border border-outline-subtle rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                            <div className="flex flex-col gap-1">
                              <span className="font-label text-xs font-semibold text-primary">
                                Entrevista estructurada · {p.category}
                              </span>
                              <h3 className="font-title text-base sm:text-lg font-bold text-on-surface">
                                Guía de entrevista para {p.name}
                              </h3>
                              <p className="font-body text-xs sm:text-sm text-text-secondary">
                                Marca cada pregunta verificada durante la entrevista. Sin etiquetas binarias ni puntajes excluyentes; úsala como respaldo objetivo del criterio humano.
                              </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-3 shrink-0">
                              <span className="font-code text-xs font-semibold text-primary bg-primary-container px-3 py-1.5 rounded-md tabular-nums">
                                {checkedCount} / {totalQuestions} verificados
                              </span>
                              {checkedCount > 0 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setCheckedQuestionsByProfile((prev) => ({
                                      ...prev,
                                      [p.id]: {},
                                    }))
                                  }
                                  className="min-h-[34px] px-2.5 rounded-md border border-outline bg-surface-card text-text-secondary hover:text-on-surface font-label text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                                >
                                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                                  Reiniciar
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Datos opcionales para imprimir en el PDF */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <label className="flex flex-col gap-1">
                              <span className="font-label text-xs font-semibold text-text-secondary">
                                Nombre de la persona entrevistada (opcional para PDF)
                              </span>
                              <input
                                type="text"
                                value={candidateNameByProfile[p.id] || ''}
                                onChange={(e) =>
                                  setCandidateNameByProfile((prev) => ({
                                    ...prev,
                                    [p.id]: e.target.value,
                                  }))
                                }
                                placeholder="Ej. Participante / Candidato..."
                                className="min-h-[40px] px-3 rounded-md border border-outline bg-surface text-sm text-on-surface focus:border-primary focus:outline-none"
                              />
                            </label>
                            <label className="flex flex-col gap-1">
                              <span className="font-label text-xs font-semibold text-text-secondary">
                                Observaciones generales del entrevistador (opcional)
                              </span>
                              <input
                                type="text"
                                value={interviewNotesByProfile[p.id] || ''}
                                onChange={(e) =>
                                  setInterviewNotesByProfile((prev) => ({
                                    ...prev,
                                    [p.id]: e.target.value,
                                  }))
                                }
                                placeholder="Fortalezas destacadas, dudas a validar en referencias..."
                                className="min-h-[40px] px-3 rounded-md border border-outline bg-surface text-sm text-on-surface focus:border-primary focus:outline-none"
                              />
                            </label>
                          </div>

                          {/* 4 bloques estructurados de preguntas con casillas interactivas */}
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                            {guideSections.map((sec) => {
                              const secChecked = sec.questions.filter(
                                (q) => checkedMap[q.id]
                              ).length;
                              return (
                                <section
                                  key={sec.key}
                                  className="bg-surface border border-outline-subtle rounded-xl p-4 flex flex-col gap-3"
                                >
                                  <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-outline-subtle">
                                    <div>
                                      <h4 className="font-title text-sm sm:text-base font-bold text-on-surface">
                                        ({sec.letter}) {sec.title}
                                      </h4>
                                      <p className="font-body text-xs text-text-secondary mt-0.5">
                                        {sec.subtitle}
                                      </p>
                                    </div>
                                    <span className="font-code text-xs font-semibold text-primary tabular-nums shrink-0">
                                      {secChecked}/{sec.questions.length}
                                    </span>
                                  </div>

                                  <div className="flex flex-col gap-2.5">
                                    {sec.questions.map((item, qIdx) => {
                                      const isChecked = Boolean(checkedMap[item.id]);
                                      return (
                                        <label
                                          key={item.id}
                                          className={`p-3 rounded-lg border flex items-start gap-3 cursor-pointer transition-colors ${
                                            isChecked
                                              ? 'border-primary/50 bg-primary-container/20'
                                              : 'border-outline-subtle bg-surface-card hover:border-outline'
                                          }`}
                                        >
                                          <input
                                            type="checkbox"
                                            checked={isChecked}
                                            onChange={() =>
                                              toggleChecklistQuestion(p.id, item.id)
                                            }
                                            className="mt-1 w-4 h-4 rounded text-primary focus:ring-primary shrink-0"
                                          />
                                          <div className="flex items-start gap-3 min-w-0">
                        <img
                          src={getProfileAvatar(p.name, p.category, filtered.indexOf(p))}
                          alt={p.name}
                          className="w-11 h-11 rounded-full object-cover object-top border border-white/25 shrink-0 bg-[#121826]"
                        />
                        <div className="flex flex-col gap-1 min-w-0">
                                            <p
                                              className={`font-body text-xs sm:text-sm leading-5 ${
                                                isChecked
                                                  ? 'text-on-surface font-medium'
                                                  : 'text-on-surface'
                                              }`}
                                            >
                                              <span className="font-code text-xs font-semibold text-primary mr-1.5 tabular-nums">
                                                {sec.letter.toUpperCase()}
                                                {qIdx + 1}.
                                              </span>
                                              {item.question}
                                            </p>
                                            <p className="font-body text-[11px] sm:text-xs text-text-secondary leading-4">
                                              <strong className="text-on-surface/80">
                                                Qué observar:
                                              </strong>{' '}
                                              {item.evidenceHint}
                                            </p>
                                          </div>
                                          </div>
                                        </label>
                                      );
                                    })}
                                  </div>
                                </section>
                              );
                            })}
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-outline-subtle">
                            <p className="font-body text-xs text-text-secondary">
                              Al exportar a PDF se imprime únicamente esta guía estructurada lista para usar en entrevista presencial o virtual.
                            </p>
                            <button
                              type="button"
                              onClick={() => triggerPrintGuide(p)}
                              className="min-h-[42px] px-5 rounded-md bg-primary text-on-primary hover:bg-on-primary-container font-label text-sm font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                            >
                              <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>Descargar / Imprimir guía en PDF</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                      {/* Resumen + Perfil académico CR */}
                      <div className="flex flex-col gap-4">
                        <p className="font-body text-sm sm:text-base leading-6 text-on-surface">
                          {p.desc}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-surface border border-outline-subtle rounded-xl p-4">
                          <div className="flex flex-col gap-1">
                            <span className="font-label text-[13px] font-semibold text-primary">
                              Perfil académico referencial (Costa Rica)
                            </span>
                            <p className="font-body text-sm leading-6 text-on-surface/85">
                              {p.academicProfile}
                            </p>
                          </div>
                          <div className="flex flex-col gap-1 md:border-l md:border-outline-subtle md:pl-4">
                            <span className="font-label text-[13px] font-semibold text-on-surface">
                              Experiencia orientativa
                            </span>
                            <p className="font-body text-sm leading-6 text-on-surface/85">
                              {p.experienceRef}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* 6 Funciones principales */}
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-title text-base font-semibold text-on-surface">
                            Funciones principales del puesto
                          </h3>
                          <span className="font-code text-[13px] font-medium text-on-surface/75 tabular-nums">
                            {p.functions.length} funciones clave
                          </span>
                        </div>
                        <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5">
                          {p.functions.map((fn, idx) => (
                            <li
                              key={fn}
                              className="flex items-start gap-2.5 font-body text-sm leading-6 text-on-surface/85"
                            >
                              <span className="font-code text-[13px] font-semibold text-primary tabular-nums pt-0.5 shrink-0">
                                {String(idx + 1).padStart(2, '0')}.
                              </span>
                              <span>{fn}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      {/* Marco de competencias en dos capas separadas */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-outline-subtle">
                        <div className="flex flex-col gap-2.5">
                          <div className="flex items-center gap-2.5">
                            <AnimatedBrandIcon name="alignment" size="xs" animated={false} />
                            <div>
                              <h3 className="font-title text-sm sm:text-base font-semibold text-on-surface">
                                Habilidades esenciales
                              </h3>
                              <p className="font-label text-[13px] font-medium text-primary">
                                Referencia OIT 2030 / O*NET · Competencias humanas y transversales
                              </p>
                            </div>
                          </div>
                          <ul className="list-disc pl-5 space-y-1.5 font-body text-sm leading-6 text-on-surface/85">
                            {p.essentialSkills.map((skill) => (
                              <li key={skill}>{skill}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-col gap-2.5 md:border-l md:border-outline-subtle md:pl-5">
                          <div className="flex items-center gap-2.5">
                            <AnimatedBrandIcon name="future" size="xs" animated={false} />
                            <div>
                              <h3 className="font-title text-sm sm:text-base font-semibold text-on-surface">
                                Competencias prospectivas
                              </h3>
                              <p className="font-label text-[13px] font-medium text-future">
                                Infinity Future 2035–2040 · Habilidades emergentes, digitales e IA
                              </p>
                            </div>
                          </div>
                          <ul className="list-disc pl-5 space-y-1.5 font-body text-sm leading-6 text-on-surface/85">
                            {p.future.map((fSkill) => (
                              <li key={fSkill}>{fSkill}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Gráficas Infinity Analytics */}
                      <div className="bg-surface border border-outline-subtle rounded-xl p-4 sm:p-5 flex flex-col gap-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <AnimatedBrandIcon name="analytics" size="sm" animated={false} />
                            <div>
                              <h3 className="font-title text-base font-semibold text-on-surface">
                                Infinity Analytics · Objetivos de desarrollo y ejemplo ilustrativo
                              </h3>
                              <p className="font-body text-xs sm:text-sm text-text-secondary">
                                Escala descriptiva comparable (1 a 5). Datos ficticios sin porcentajes arbitrarios de compatibilidad.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 text-xs font-medium">
                            <span className="inline-flex items-center gap-1.5 text-primary">
                              <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                              Objetivo formativo
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-link">
                              <span className="w-2.5 h-2.5 rounded-full bg-link" />
                              Colaborador ejemplo
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
                          <div className="bg-surface-card border border-outline-subtle rounded-lg p-4 flex flex-col items-center gap-2">
                            <span className="font-label text-xs font-medium text-text-secondary">
                              Mapa radial de competencias (1–5)
                            </span>
                            <RadarChart
                              labels={p.competencies.slice(0, 4)}
                              primaryValues={p.goal}
                              secondaryValues={p.demo}
                              fontSize={13.5}
                              ariaLabel={`Mapa radial de competencias para ${p.name}`}
                            />
                          </div>
                          <div className="bg-surface-card border border-outline-subtle rounded-lg p-4 flex flex-col gap-2">
                            <span className="font-label text-xs font-medium text-text-secondary">
                              Comparativa por dimensión (escala 1–5)
                            </span>
                            <ComparisonBars
                              labels={p.competencies.slice(0, 4)}
                              goalValues={p.goal}
                              demoValues={p.demo}
                              ariaLabel={`Gráfica de barras comparando objetivo formativo y resultado ilustrativo para ${p.name}`}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Personalizar batería antes de invitar */}
                      <div className="flex flex-col gap-3.5 pt-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3 className="font-title text-base font-semibold text-on-surface">
                              Personalizar batería antes de invitar
                            </h3>
                            <p className="font-body text-xs sm:text-sm text-text-secondary">
                              Activa o desactiva módulos recomendados para ajustar el tiempo total estimado.
                            </p>
                          </div>
                          <span className="font-code text-sm font-semibold text-primary tabular-nums">
                            {activeMods.length} módulos · Total: {totalMin} min
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                          {selectableKeys.map((code) => {
                            const mod = ASSESSMENT_MODULES.find((m) => m.id === code);
                            if (!mod) return null;
                            const checked = activeMods.includes(code);
                            const isRec = p.modules.includes(code);
                            return (
                              <label
                                key={code}
                                className={`group p-3 rounded-lg border flex items-center justify-between gap-2.5 cursor-pointer transition-colors ${
                                  checked
                                    ? 'border-primary bg-primary-container/25'
                                    : 'border-outline-subtle bg-surface hover:border-outline'
                                }`}
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => toggleProfileModule(p, code)}
                                    className="w-4 h-4 rounded text-primary focus:ring-primary shrink-0"
                                  />
                                  <AnimatedBrandIcon
                                    name={mod.id as BrandIconName}
                                    size="xs"
                                    animated={false}
                                  />
                                  <div className="min-w-0">
                                    <p className="font-title text-sm font-semibold text-on-surface truncate">
                                      {mod.id} · {mod.name}
                                    </p>
                                    <p className="font-body text-[13px] text-on-surface/75">
                                      {isRec ? 'Recomendado' : 'Opcional'}
                                    </p>
                                  </div>
                                </div>
                                <span className="font-code text-[13px] font-medium text-on-surface/75 tabular-nums shrink-0">
                                  {mod.durationMin}m
                                </span>
                              </label>
                            );
                          })}
                        </div>

                        {generatedCode && (
                          <div className="p-4 rounded-xl bg-shield-container border border-shield/40 text-on-shield-container flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <AnimatedBrandIcon name="shield" size="sm" animated={false} />
                              <div>
                                <p className="font-title text-sm font-semibold">
                                  Invitación de demostración generada:{' '}
                                  <span className="font-code tabular-nums">{generatedCode}</span>
                                </p>
                                <p className="font-body text-xs">
                                  Agregada al panel con trazabilidad Infinity Talent Shield.
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => onNavigate('dashboard')}
                              className="min-h-[40px] px-4 rounded-md bg-shield text-on-shield font-label text-xs font-semibold cursor-pointer whitespace-nowrap"
                            >
                              Ver en Dashboard
                            </button>
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-outline-subtle">
                          <button
                            type="button"
                            onClick={() => onConfigureProfileInWizard(p.name, activeMods)}
                            className="min-h-[42px] px-4 rounded-md border border-outline bg-surface-card text-on-surface hover:border-primary font-label text-sm font-medium cursor-pointer whitespace-nowrap"
                          >
                            Abrir en Wizard
                          </button>
                          <button
                            type="button"
                            disabled={activeMods.length === 0}
                            onClick={() => {
                              const code = onCreateDemoInvite(p, activeMods);
                              setGeneratedCodesByProfile((prev) => ({
                                ...prev,
                                [p.id]: code,
                              }));
                            }}
                            className="min-h-[42px] px-5 rounded-md bg-primary text-on-primary hover:bg-on-primary-container font-label text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-45 cursor-pointer whitespace-nowrap"
                          >
                            <Send className="w-4 h-4" />
                            Generar invitación (demo)
                          </button>
                        </div>
                      </div>
                        </>
                      )}
                    </div>
                    );
                  })()}
                  </div>
                </SpotlightCard>
              );
            })}
          </section>
        )}
      </div>

      {/* Contenedor exclusivo para impresión limpia en PDF de la Guía de entrevista */}
      {printingGuideProfile && (() => {
        const printSections = generateProfileInterviewGuide(printingGuideProfile);
        const printChecked = checkedQuestionsByProfile[printingGuideProfile.id] || {};
        const printCandidate = candidateNameByProfile[printingGuideProfile.id] || '';
        const printNotes = interviewNotesByProfile[printingGuideProfile.id] || '';
        return (
          <div className="only-print-guide hidden">
            <div className="border-b-2 border-night-navy pb-3 mb-4 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-primary">
                  Infinity Talent by Novanty CR · Guía de entrevista estructurada (Checklist)
                </p>
                <h1 className="text-xl font-bold text-night-navy mt-0.5">
                  {printingGuideProfile.name}
                </h1>
                <p className="text-xs text-text-secondary">
                  Categoría: {printingGuideProfile.category} · Perfil académico CR: {printingGuideProfile.academicProfile}
                </p>
              </div>
              <div className="text-right text-xs text-text-secondary shrink-0">
                <p>Entrevistado/a: {printCandidate || '__________________________'}</p>
                <p>Fecha: _______________________</p>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {printSections.map((sec) => (
                <div key={sec.key} className="print-avoid-break">
                  <h2 className="text-sm font-bold text-night-navy border-b border-outline pb-1 mb-2">
                    ({sec.letter}) {sec.title}
                  </h2>
                  <div className="flex flex-col gap-2">
                    {sec.questions.map((item, qIdx) => {
                      const checked = Boolean(printChecked[item.id]);
                      return (
                        <div key={item.id} className="flex items-start gap-2.5 text-xs">
                          <span className="font-code font-bold text-night-navy mt-0.5 shrink-0">
                            {checked ? '[X]' : '[ ]'}
                          </span>
                          <div>
                            <p className="font-medium text-night-navy leading-snug">
                              {sec.letter.toUpperCase()}
                              {qIdx + 1}. {item.question}
                            </p>
                            <p className="text-[11px] text-text-secondary">
                              Qué observar: {item.evidenceHint}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-3 border-t border-outline text-xs">
              <p className="font-bold text-night-navy mb-1">
                Observaciones generales del entrevistador:
              </p>
              <p className="text-text-secondary min-h-[36px]">
                {printNotes || '____________________________________________________________________________________________________'}
              </p>
              <p className="text-[10px] text-text-secondary mt-3">
                Documento de apoyo formativo y estructurado — Sin decisiones automatizadas · Referencia Ley N.° 8968 (Costa Rica).
              </p>
            </div>
          </div>
        );
      })()}

      {/* Modal Crear Perfil Personalizado */}
      {showCreateModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="custom-profile-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowCreateModal(false);
          }}
          className="fixed inset-0 z-50 bg-night-navy/60 flex items-center justify-center p-4"
        >
          <form
            onSubmit={handleSaveCustom}
            className="bg-surface-card border border-outline-subtle rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 flex flex-col gap-4 anim-enter"
          >
            <div className="flex items-center justify-between border-b border-outline-subtle pb-3">
              <h2
                id="custom-profile-title"
                className="font-headline text-xl font-bold text-on-surface flex items-center gap-2"
              >
                <Plus className="w-5 h-5 text-primary" />
                Crear perfil personalizado
              </h2>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                aria-label="Cerrar formulario"
                className="w-9 h-9 rounded-md border border-outline flex items-center justify-center text-on-surface cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-sm font-medium text-on-surface">
                Nombre del puesto *
              </span>
              <input
                required
                type="text"
                value={cName}
                onChange={(e) => setCName(e.target.value)}
                placeholder="Ej. Líder de experiencia digital"
                className="min-h-[44px] px-3.5 rounded-md border border-outline bg-surface text-sm focus:border-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-sm font-medium text-on-surface">
                Categoría profesional
              </span>
              <select
                value={cCat}
                onChange={(e) => setCCat(e.target.value as JobCategory)}
                className="min-h-[44px] px-3.5 rounded-md border border-outline bg-surface text-sm focus:border-primary focus:outline-none"
              >
                {JOB_CATEGORIES.map((cat) => (
                  <option key={cat}>{cat}</option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-sm font-medium text-on-surface">
                Descripción breve *
              </span>
              <textarea
                required
                rows={2}
                value={cDesc}
                onChange={(e) => setCDesc(e.target.value)}
                placeholder="Propósito del puesto y contexto operativo..."
                className="p-3 rounded-md border border-outline bg-surface text-sm focus:border-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-sm font-medium text-on-surface">
                Perfil académico referencial (Costa Rica)
              </span>
              <input
                type="text"
                value={cAcademic}
                onChange={(e) => setCAcademic(e.target.value)}
                className="min-h-[44px] px-3.5 rounded-md border border-outline bg-surface text-sm focus:border-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-sm font-medium text-on-surface">
                Experiencia orientativa
              </span>
              <input
                type="text"
                value={cExperience}
                onChange={(e) => setCExperience(e.target.value)}
                className="min-h-[44px] px-3.5 rounded-md border border-outline bg-surface text-sm focus:border-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-sm font-medium text-on-surface">
                Competencias observables (separadas por coma)
              </span>
              <input
                type="text"
                value={cComp}
                onChange={(e) => setCComp(e.target.value)}
                className="min-h-[44px] px-3.5 rounded-md border border-outline bg-surface text-sm focus:border-primary focus:outline-none"
              />
            </label>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="min-h-[42px] px-4 rounded-md border border-outline text-on-surface font-label text-sm font-medium cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="min-h-[42px] px-5 rounded-md bg-primary text-on-primary font-label text-sm font-semibold hover:bg-on-primary-container cursor-pointer"
              >
                Guardar en catálogo
              </button>
            </div>
          </form>
        </div>
      )}
    </OrgShell>
  );
};
