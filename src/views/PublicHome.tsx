import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { AppRoute } from '../types/infinity';
import { HERO_CAROUSEL_SLIDES } from '../data/infinityData';
import { PublicFooter, PublicHeader } from '../components/PublicChrome';
import {
  AnimatedBrandIcon,
  BrandIconName,
  BrandIconTone,
} from '../components/AnimatedBrandIcon';

interface PublicHomeProps {
  onNavigate: (route: AppRoute) => void;
  onOpenAnalyticsDemo?: () => void;
  onOpenFutureFramework?: () => void;
  onToast?: (msg: string) => void;
}

type PillarKey = 'assess' | 'analytics' | 'future' | 'shield';

interface PillarItem {
  key: PillarKey;
  title: string;
  desc: string;
  ctaLabel: string;
  hoverBorderClass: string;
  ctaColorClass: string;
  floatDelay: string;
}

const MODULES_OVERVIEW: PillarItem[] = [
  {
    key: 'assess',
    title: 'Infinity Assess',
    desc: 'Catálogo de 19 evaluaciones, 30 perfiles editables de Costa Rica, configuración de baterías e invitaciones individuales por enlace o código.',
    ctaLabel: 'Explorar catálogo',
    hoverBorderClass: 'hover:border-primary',
    ctaColorClass: 'text-primary',
    floatDelay: '0s',
  },
  {
    key: 'analytics',
    title: 'Infinity Analytics',
    desc: 'Seguimiento de progreso, informes descriptivos con unidades explícitas, fortalezas y planes de desarrollo formativo.',
    ctaLabel: 'Ver informe ejemplo',
    hoverBorderClass: 'hover:border-link',
    ctaColorClass: 'text-link',
    floatDelay: '0.6s',
  },
  {
    key: 'future',
    title: 'Infinity Future',
    desc: 'Centro prospectivo de 10 competencias emergentes 2035–2040 (incluye IA, sostenibilidad y ciberseguridad). No es una predicción científica.',
    ctaLabel: 'Ver marco 2035–2040',
    hoverBorderClass: 'hover:border-future',
    ctaColorClass: 'text-future',
    floatDelay: '1.2s',
  },
  {
    key: 'shield',
    title: 'Infinity Talent Shield',
    desc: 'Trazabilidad de condiciones, modalidades de IA explícitas y revisión contextual humana. Sin cámara ni detección de fraude.',
    ctaLabel: 'Ver condiciones de sesión',
    hoverBorderClass: 'hover:border-shield',
    ctaColorClass: 'text-shield',
    floatDelay: '1.8s',
  },
];

type QuickAccessAction = 'catalog' | 'profiles' | 'future' | 'wizard' | 'login' | 'participant';

interface QuickAccessItem {
  id: QuickAccessAction;
  title: string;
  subtitle: string;
  iconName: BrandIconName;
  hoverBorderClass: string;
  arrowColorClass: string;
  delay: string;
}

const QUICK_ACCESS_ITEMS: QuickAccessItem[] = [
  {
    id: 'catalog',
    title: 'Catálogo',
    subtitle: '19 evaluaciones',
    iconName: 'catalog',
    hoverBorderClass: 'hover:border-primary',
    arrowColorClass: 'group-hover:text-primary',
    delay: '0s',
  },
  {
    id: 'profiles',
    title: 'Perfiles',
    subtitle: '30 puestos',
    iconName: 'profiles',
    hoverBorderClass: 'hover:border-link',
    arrowColorClass: 'group-hover:text-link',
    delay: '0.35s',
  },
  {
    id: 'future',
    title: 'Future Skills',
    subtitle: '10 competencias 2035–2040',
    iconName: 'future',
    hoverBorderClass: 'hover:border-future',
    arrowColorClass: 'group-hover:text-future',
    delay: '0.7s',
  },
  {
    id: 'wizard',
    title: 'Baterías',
    subtitle: 'Configuración',
    iconName: 'wizard',
    hoverBorderClass: 'hover:border-primary',
    arrowColorClass: 'group-hover:text-primary',
    delay: '1.05s',
  },
  {
    id: 'login',
    title: 'Administración',
    subtitle: 'Acceso protegido',
    iconName: 'admin',
    hoverBorderClass: 'hover:border-shield',
    arrowColorClass: 'group-hover:text-shield',
    delay: '1.4s',
  },
  {
    id: 'participant',
    title: 'Participantes',
    subtitle: 'Acceso con código',
    iconName: 'code',
    hoverBorderClass: 'hover:border-link',
    arrowColorClass: 'group-hover:text-link',
    delay: '1.75s',
  },
];

interface GuideCardItem {
  id: string;
  tag: string;
  title: string;
  body: string;
  iconName: BrandIconName;
  tagClass: string;
  dotActiveClass: string;
}

const GUIDE_CARDS: GuideCardItem[] = [
  {
    id: 'concepto',
    tag: 'Concepto',
    title: '¿Qué es una prueba psicométrica?',
    body: 'Es un instrumento estandarizado con procedimientos documentados y evidencia de calidad. Aporta información complementaria valiosa para el desarrollo, pero nunca sustituye entrevistas, muestras de trabajo ni el criterio profesional humano.',
    iconName: 'concept',
    tagClass: 'text-primary',
    dotActiveClass: 'bg-primary',
  },
  {
    id: 'diferencia',
    tag: 'Diferencia',
    title: 'No todo es psicometría',
    body: 'Las pruebas psicométricas miden atributos bajo estándares técnicos formales, mientras que las evaluaciones técnicas o situacionales observan respuestas prácticas ante casos reales del puesto. Distinguir ambas aporta transparencia.',
    iconName: 'difference',
    tagClass: 'text-link',
    dotActiveClass: 'bg-link',
  },
  {
    id: 'estructura',
    tag: 'Estructura',
    title: '¿Qué es una batería de pruebas?',
    body: 'En lugar de aplicar un solo cuestionario largo y agotador, una batería combina varios módulos breves seleccionados según el objetivo del puesto, optimizando el tiempo del participante y la claridad de los hallazgos.',
    iconName: 'structure',
    tagClass: 'text-primary',
    dotActiveClass: 'bg-primary',
  },
  {
    id: 'tipos',
    tag: 'Tipos',
    title: 'Cognitivas vs. conductuales',
    body: 'Las evaluaciones cognitivas exploran agilidad lógica, numérica o verbal mediante ejercicios con aciertos verificables; las conductuales describen preferencias de estilo de trabajo y comunicación sin etiquetas de «bueno o malo».',
    iconName: 'types',
    tagClass: 'text-link',
    dotActiveClass: 'bg-link',
  },
  {
    id: 'alineacion',
    tag: 'Alineación',
    title: '¿Qué es un perfil de puesto?',
    body: 'Es el mapa de funciones clave y competencias observables necesarias para desempeñarse con solvencia en un rol. Sirve de brújula para diseñar evaluaciones justas, pertinentes y proporcionales a la realidad laboral.',
    iconName: 'alignment',
    tagClass: 'text-shield',
    dotActiveClass: 'bg-shield',
  },
  {
    id: 'futuro',
    tag: 'Futuro',
    title: '10 competencias emergentes y adaptación',
    body: 'Las organizaciones evolucionan: adecuar las habilidades evaluadas —integrando adaptabilidad, uso responsable de IA, sostenibilidad y ciberseguridad— permite acompañar el crecimiento real de cada equipo.',
    iconName: 'adapt',
    tagClass: 'text-future',
    dotActiveClass: 'bg-future',
  },
];

interface BenefitItem {
  title: string;
  desc: string;
  iconName: BrandIconName;
  tone: BrandIconTone;
}

const PLATFORM_BENEFITS: BenefitItem[] = [
  {
    title: 'Criterios estandarizados',
    desc: 'Evalúa cada puesto bajo los mismos parámetros observables y con escalas claras.',
    iconName: 'alignment',
    tone: 'teal',
  },
  {
    title: 'Reportes descriptivos claros',
    desc: 'Informes con unidades explícitas, bandas de nivel y plan formativo accionable.',
    iconName: 'analytics',
    tone: 'blue',
  },
  {
    title: 'Menor sesgo en selección',
    desc: 'Evidencia estructurada y guías de entrevista que respaldan decisiones humanas justas.',
    iconName: 'shield',
    tone: 'emerald',
  },
  {
    title: 'Mejor ajuste puesto–persona',
    desc: 'Comparación visual directa contra las funciones y metas esperadas del puesto.',
    iconName: 'profiles',
    tone: 'blue',
  },
  {
    title: 'Aplicación rápida y ordenada',
    desc: 'Baterías breves con código individual, sin descargas y con soporte móvil.',
    iconName: 'clock',
    tone: 'teal',
  },
  {
    title: 'Historial y expedientes reutilizables',
    desc: 'Consulta sesiones, notas de revisión y progreso de cada proceso en un solo panel.',
    iconName: 'catalog',
    tone: 'teal',
  },
  {
    title: 'Control de permisos',
    desc: 'Entornos separados para participantes y evaluadores bajo principios de la Ley N.° 8968.',
    iconName: 'admin',
    tone: 'emerald',
  },
  {
    title: 'Gestión integral de procesos de reclutamiento',
    desc: 'Desde definir el perfil y compartir códigos hasta entrevistas PDF y planes de desarrollo.',
    iconName: 'wizard',
    tone: 'violet',
  },
];

export const PublicHome: React.FC<PublicHomeProps> = ({
  onNavigate,
  onOpenAnalyticsDemo,
  onOpenFutureFramework,
  onToast,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const [guideIndex, setGuideIndex] = useState(0);
  const [isGuidePaused, setIsGuidePaused] = useState(false);
  const [shieldModalOpen, setShieldModalOpen] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoMode, setDemoMode] = useState<'demo' | 'novanty'>('demo');
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadCompany, setLeadCompany] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadVolume, setLeadVolume] = useState('6 a 20 procesos / mes');
  const trackRef = useRef<HTMLDivElement>(null);
  const guideTouchStartX = useRef<number | null>(null);

  const slideCount = HERO_CAROUSEL_SLIDES.length;
  const guideCount = GUIDE_CARDS.length;

  const goToNext = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goToPrev = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  const goToNextGuide = useCallback(() => {
    setGuideIndex((prev) => (prev + 1) % guideCount);
  }, [guideCount]);

  const goToPrevGuide = useCallback(() => {
    setGuideIndex((prev) => (prev - 1 + guideCount) % guideCount);
  }, [guideCount]);

  useEffect(() => {
    if (isCarouselPaused) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = window.setInterval(goToNext, 6000);
    return () => window.clearInterval(timer);
  }, [isCarouselPaused, goToNext]);

  useEffect(() => {
    if (isGuidePaused) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = window.setInterval(goToNextGuide, 7000);
    return () => window.clearInterval(timer);
  }, [isGuidePaused, goToNextGuide]);

  const handleGuideTouchStart = (e: React.TouchEvent) => {
    guideTouchStartX.current = e.touches[0]?.clientX ?? null;
    setIsGuidePaused(true);
  };

  const handleGuideTouchEnd = (e: React.TouchEvent) => {
    const startX = guideTouchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    guideTouchStartX.current = null;
    setIsGuidePaused(false);
    if (startX === null || endX === null) return;
    const delta = startX - endX;
    if (Math.abs(delta) >= 40) {
      if (delta > 0) {
        goToNextGuide();
      } else {
        goToPrevGuide();
      }
    }
  };

  useEffect(() => {
    if (!shieldModalOpen && !demoModalOpen) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShieldModalOpen(false);
        setDemoModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [shieldModalOpen, demoModalOpen]);

  const openDemoRequest = (mode: 'demo' | 'novanty') => {
    setDemoMode(mode);
    setDemoSubmitted(false);
    setDemoModalOpen(true);
  };

  const handleSubmitDemo = (e: React.FormEvent) => {
    e.preventDefault();
    setDemoSubmitted(true);
    onToast?.(
      demoMode === 'novanty'
        ? 'Solicitud de acompañamiento con Novanty CR registrada (demo).'
        : 'Solicitud de demostración registrada en modo piloto.'
    );
  };

  const scrollModules = (dir: number) => {
    trackRef.current?.scrollBy({ left: dir * 296, behavior: 'smooth' });
  };

  const handlePillarClick = (key: PillarKey) => {
    switch (key) {
      case 'assess':
        onNavigate('catalog');
        break;
      case 'analytics':
        if (onOpenAnalyticsDemo) {
          onOpenAnalyticsDemo();
        } else {
          onNavigate('results');
        }
        break;
      case 'future':
        if (onOpenFutureFramework) {
          onOpenFutureFramework();
        } else {
          onNavigate('catalog');
        }
        break;
      case 'shield':
        setShieldModalOpen(true);
        break;
    }
  };

  const currentSlide = HERO_CAROUSEL_SLIDES[activeSlide];

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <PublicHeader currentRoute="home" onNavigate={onNavigate} />

      <main className="flex-1 anim-enter">
        {/* Hero */}
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col justify-center gap-6">
            <p className="font-label text-sm font-medium text-primary">
              Conoce el talento. Desarrolla su potencial. Anticipa el futuro.
            </p>
            <h1 className="font-display text-3xl sm:text-[44px] sm:leading-[52px] font-bold tracking-[-0.75px] text-on-surface [text-wrap:balance]">
              Evalúa habilidades. Desarrolla personas.
            </h1>
            <p className="font-body text-base sm:text-lg leading-7 text-text-secondary max-w-[62ch]">
              Plataforma en español latinoamericano para explorar evaluaciones por puesto y competencia, configurar baterías formativas, invitar participantes mediante código individual y consultar informes descriptivos sin rankings ni decisiones automáticas.
            </p>

            {/* Hero Actions — single crisp row on desktop, wraps gracefully on mobile */}
            <div className="flex flex-wrap lg:flex-nowrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('catalog')}
                className="inline-flex items-center justify-center min-h-[46px] px-4 xl:px-5 rounded-md bg-primary text-on-primary hover:bg-on-primary-container transition-colors font-label text-sm font-semibold whitespace-nowrap shrink-0 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Explorar evaluaciones
              </button>
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="inline-flex items-center justify-center min-h-[46px] px-4 xl:px-5 rounded-md bg-surface-card text-on-surface border border-outline hover:border-primary hover:bg-surface-muted/50 transition-colors font-label text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Probar demo
              </button>
              <button
                type="button"
                onClick={() => onNavigate('participant')}
                className="group inline-flex items-center justify-center gap-2 min-h-[46px] pl-2.5 pr-4 rounded-md bg-link-container/65 border border-link/30 text-link hover:bg-link-container hover:border-link transition-colors font-label text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
              >
                <AnimatedBrandIcon name="code" size="xs" animated={false} />
                <span>Tengo un código</span>
              </button>
            </div>
          </div>

          {/* Executive 4-Scene Hero Carousel */}
          <div className="lg:col-span-6">
            <div
              role="region"
              aria-roledescription="carrusel"
              aria-label="Escenas de evaluación y desarrollo de talento en Latinoamérica"
              onMouseEnter={() => setIsCarouselPaused(true)}
              onMouseLeave={() => setIsCarouselPaused(false)}
              onFocus={() => setIsCarouselPaused(true)}
              onBlur={() => setIsCarouselPaused(false)}
              className="group relative w-full h-72 sm:h-[380px] lg:h-[400px] rounded-xl overflow-hidden border border-outline-subtle bg-night-navy shadow-sm"
            >
              {HERO_CAROUSEL_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlide;
                const hasFailed = Boolean(failedSlides[slide.id]);
                return (
                  <div
                    key={slide.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    {hasFailed ? (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-primary-container/40 text-primary p-6 text-center">
                        <AnimatedBrandIcon name="team" size="lg" />
                        <p className="font-headline text-base font-semibold">
                          {slide.caption}
                        </p>
                      </div>
                    ) : (
                      <img
                        src={slide.image}
                        alt={slide.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedSlides((prev) => ({ ...prev, [slide.id]: true }))
                        }
                        className="w-full h-full object-cover object-center"
                      />
                    )}
                  </div>
                );
              })}

              {/* Subtle Hover Arrows */}
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Escena anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-night-navy/60 hover:bg-night-navy/85 text-white border border-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-teal"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Siguiente escena"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-night-navy/60 hover:bg-night-navy/85 text-white border border-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-teal"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>

              {/* Clean Bottom Edge Scrim with Caption + Discreet Indicator Dots */}
              <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-night-navy/88 via-night-navy/50 to-transparent pt-10 pb-3.5 px-4 sm:px-5 flex items-end justify-between gap-4">
                <div className="min-w-0 flex flex-col gap-0.5">
                  <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-luminous-teal">
                    {currentSlide.tag}
                  </span>
                  <p className="font-body text-xs sm:text-sm text-white/95 leading-snug line-clamp-2">
                    {currentSlide.caption}
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Seleccionar escena"
                  className="flex items-center gap-1.5 shrink-0 pb-0.5"
                >
                  {HERO_CAROUSEL_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeSlide;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Ir a escena ${idx + 1}: ${slide.tag}`}
                        onClick={() => setActiveSlide(idx)}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-teal ${
                          isActive
                            ? 'w-6 bg-luminous-teal'
                            : 'w-2 bg-white/50 hover:bg-white/80'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Módulos integrados */}
        <section id="modulos" className="bg-surface-card border-y border-outline-subtle py-12 lg:py-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-8">
            <div className="flex items-end justify-between gap-4">
              <div className="flex flex-col gap-2 max-w-2xl">
                <h2 className="font-headline text-2xl sm:text-[34px] sm:leading-[42px] font-bold tracking-[-0.5px] text-on-surface">
                  Cuatro módulos integrados
                </h2>
                <p className="font-body text-base text-text-secondary">
                  Cada módulo cumple una función delimitada, manteniendo separados los resultados descriptivos, la prospección de capacidades futuras y la trazabilidad de sesión.
                </p>
              </div>
              <div className="flex md:hidden items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollModules(-1)}
                  aria-label="Módulo anterior"
                  className="w-10 h-10 rounded-md border border-outline bg-surface-card flex items-center justify-center text-on-surface cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollModules(1)}
                  aria-label="Siguiente módulo"
                  className="w-10 h-10 rounded-md border border-outline bg-surface-card flex items-center justify-center text-on-surface cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Mobile horizontal snap track / Desktop 4-col grid */}
            <div
              ref={trackRef}
              className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 md:pb-0"
            >
              {MODULES_OVERVIEW.map((mod) => (
                <button
                  key={mod.key}
                  type="button"
                  onClick={() => handlePillarClick(mod.key)}
                  className={`pillar-card group min-w-[276px] md:min-w-0 snap-start bg-surface border border-outline-subtle ${mod.hoverBorderClass} rounded-xl p-6 flex flex-col justify-between gap-5 h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
                >
                  <div className="flex flex-col gap-4">
                    <AnimatedBrandIcon name={mod.key} size="lg" delay={mod.floatDelay} />
                    <div className="flex flex-col gap-2">
                      <h3 className="font-title text-lg font-semibold text-on-surface">
                        {mod.title}
                      </h3>
                      <p className="font-body text-sm leading-6 text-text-secondary">
                        {mod.desc}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 font-label text-sm font-semibold ${mod.ctaColorClass}`}
                  >
                    <span>{mod.ctaLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ¿Qué te permite Infinity Talent? — 8 beneficios clave */}
        <section
          id="beneficios"
          className="bg-surface py-12 lg:py-16 border-b border-outline-subtle"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-7">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-label text-xs font-semibold text-primary">
                Valor para equipos de talento y liderazgo
              </span>
              <h2 className="font-headline text-2xl sm:text-[32px] sm:leading-[40px] font-bold tracking-[-0.5px] text-on-surface">
                ¿Qué te permite Infinity Talent?
              </h2>
              <p className="font-body text-sm sm:text-base text-text-secondary">
                Estructura tus procesos de evaluación y desarrollo con criterios claros, sin perder el juicio humano.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PLATFORM_BENEFITS.map((benefit) => (
                <article
                  key={benefit.title}
                  className="group bg-surface-card border border-outline-subtle rounded-xl p-5 flex flex-col gap-3 hover:border-primary/60 transition-colors"
                >
                  <AnimatedBrandIcon
                    name={benefit.iconName}
                    tone={benefit.tone}
                    size="xs"
                    animated={false}
                  />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-[15px] font-semibold text-on-surface leading-snug">
                      {benefit.title}
                    </h3>
                    <p className="font-body text-xs sm:text-sm leading-5 text-text-secondary">
                      {benefit.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Accesos rápidos — Mapa de 6 bloques */}
        <section id="accesos-rapidos" className="bg-surface-card py-12 lg:py-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-7">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-primary">
                Mapa de la plataforma
              </span>
              <h2 className="font-headline text-2xl sm:text-[32px] sm:leading-[40px] font-bold tracking-[-0.5px] text-on-surface">
                Accesos rápidos
              </h2>
              <p className="font-body text-base text-text-secondary">
                Ingresa directamente al espacio que necesites dentro del entorno de demostración.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {QUICK_ACCESS_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === 'future') {
                      if (onOpenFutureFramework) {
                        onOpenFutureFramework();
                      } else {
                        onNavigate('catalog');
                      }
                    } else {
                      onNavigate(item.id);
                    }
                  }}
                  className={`pillar-card group bg-surface-card border border-outline-subtle ${item.hoverBorderClass} rounded-xl p-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <AnimatedBrandIcon name={item.iconName} size="md" delay={item.delay} />
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="font-title text-base font-semibold text-on-surface truncate">
                        {item.title}
                      </span>
                      <span className="font-body text-sm text-text-secondary truncate">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 text-outline shrink-0 transition-all duration-200 group-hover:translate-x-1 ${item.arrowColorClass}`}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Guía rápida de evaluación + Privacidad y uso responsable */}
        <section
          id="metodologia"
          className="border-t border-outline-subtle bg-surface"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Carrusel educativo de 6 tarjetas */}
            <div
              role="region"
              aria-roledescription="carrusel"
              aria-label="Guía rápida de evaluación"
              onMouseEnter={() => setIsGuidePaused(true)}
              onMouseLeave={() => setIsGuidePaused(false)}
              onFocus={() => setIsGuidePaused(true)}
              onBlur={() => setIsGuidePaused(false)}
              className="lg:col-span-7 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold uppercase tracking-wider text-primary">
                    Metodología y límites
                  </span>
                  <h2 className="font-headline text-2xl sm:text-[30px] sm:leading-[38px] font-bold tracking-[-0.4px] text-on-surface">
                    Guía rápida de evaluación
                  </h2>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-code text-xs font-semibold text-text-secondary tabular-nums mr-1">
                    {guideIndex + 1} / {guideCount}
                  </span>
                  <button
                    type="button"
                    onClick={goToPrevGuide}
                    aria-label="Tarjeta anterior de la guía"
                    className="w-9 h-9 rounded-lg border border-outline-subtle bg-surface-card text-on-surface hover:border-primary hover:text-primary transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goToNextGuide}
                    aria-label="Siguiente tarjeta de la guía"
                    className="w-9 h-9 rounded-lg border border-outline-subtle bg-surface-card text-on-surface hover:border-primary hover:text-primary transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div
                onTouchStart={handleGuideTouchStart}
                onTouchEnd={handleGuideTouchEnd}
                className="flex-1 bg-surface-card border border-outline-subtle rounded-xl overflow-hidden flex flex-col justify-between"
              >
                {/* Track horizontal con swipe en móvil */}
                <div className="overflow-hidden flex-1 flex items-center">
                  <div
                    className="guide-track flex w-full"
                    style={{ transform: `translateX(-${guideIndex * 100}%)` }}
                  >
                    {GUIDE_CARDS.map((card, idx) => (
                      <article
                        key={card.id}
                        aria-hidden={idx !== guideIndex}
                        className="group w-full shrink-0 p-6 sm:p-7 flex flex-col gap-4"
                      >
                        <div className="flex items-center gap-3.5">
                          <AnimatedBrandIcon name={card.iconName} size="md" />
                          <span
                            className={`font-label text-xs font-semibold uppercase tracking-wider ${card.tagClass}`}
                          >
                            {card.tag}
                          </span>
                        </div>

                        <div className="flex flex-col gap-2">
                          <h3 className="font-headline text-xl sm:text-2xl font-bold text-on-surface leading-snug">
                            {card.title}
                          </h3>
                          <p className="font-body text-sm sm:text-base leading-7 text-text-secondary">
                            {card.body}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

                {/* Indicadores inferiores discretos */}
                <div className="px-6 sm:px-7 py-3.5 bg-surface/70 border-t border-outline-subtle flex items-center justify-between gap-3">
                  <div
                    role="tablist"
                    aria-label="Seleccionar tarjeta educativa"
                    className="flex items-center gap-1.5"
                  >
                    {GUIDE_CARDS.map((card, idx) => {
                      const active = idx === guideIndex;
                      return (
                        <button
                          key={card.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={`Ver tarjeta ${idx + 1}: ${card.title}`}
                          onClick={() => setGuideIndex(idx)}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                            active
                              ? `w-6 ${card.dotActiveClass}`
                              : 'w-2 bg-outline hover:bg-text-secondary'
                          }`}
                        />
                      );
                    })}
                  </div>

                  <span className="font-body text-xs text-text-secondary hidden sm:inline">
                    {GUIDE_CARDS[guideIndex].tag} · Pasa el cursor para pausar
                  </span>
                  <span className="font-body text-xs text-text-secondary sm:hidden">
                    Desliza para continuar
                  </span>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-5 bg-surface-card border border-outline-subtle rounded-xl p-6 flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <AnimatedBrandIcon name="privacy" size="sm" />
                  <h3 className="font-title text-xl font-semibold text-on-surface">
                    Privacidad y uso responsable
                  </h3>
                </div>
                <ul className="flex flex-col gap-3.5 text-sm text-text-secondary">
                  <li className="flex items-start gap-2.5">
                    <AnimatedBrandIcon name="check" size="xs" animated={false} className="mt-0.5" />
                    <span>Sin ranking de candidatos, etiquetas de apto/no apto ni decisiones automáticas.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <AnimatedBrandIcon name="check" size="xs" animated={false} className="mt-0.5" />
                    <span>Mínima recolección de datos: sin solicitud de cédula, cámara, micrófono ni geolocalización.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <AnimatedBrandIcon name="check" size="xs" animated={false} className="mt-0.5" />
                    <span>Uso real con personas sujeto a validación profesional y normativa de protección de datos vigente.</span>
                  </li>
                </ul>
              </div>
              <div className="pt-3 border-t border-outline-subtle flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="font-label text-sm font-medium text-link hover:underline cursor-pointer"
                >
                  Leer política de privacidad completa
                </button>
              </div>
            </aside>
          </div>
        </section>
        {/* Doble tarjeta de acceso rápido + Banner sobrio Solicita tu demo */}
        <section
          aria-label="Accesos por perfil y solicitud de demostración"
          className="border-t border-outline-subtle bg-surface-card py-12 lg:py-14"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-8">
            {/* Doble tarjeta: Participantes vs. Reclutadores */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <article className="group bg-surface border border-outline-subtle hover:border-link rounded-xl p-6 flex flex-col justify-between gap-5 transition-colors">
                <div className="flex items-start gap-4">
                  <AnimatedBrandIcon name="code" tone="blue" size="md" animated={false} />
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-xs font-semibold text-link">
                      Acceso individual sin registro
                    </span>
                    <h2 className="font-headline text-xl font-bold text-on-surface">
                      Participantes
                    </h2>
                    <p className="font-body text-sm leading-6 text-text-secondary">
                      Ingresa con el código proporcionado por tu organización para conocer el aviso de privacidad, condiciones Shield y responder tu evaluación.
                    </p>
                  </div>
                </div>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('participant')}
                    className="min-h-[42px] px-4 rounded-md bg-link text-on-link hover:opacity-95 transition-opacity font-label text-sm font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <span>Ingresar con código</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>

              <article className="group bg-surface border border-outline-subtle hover:border-primary rounded-xl p-6 flex flex-col justify-between gap-5 transition-colors">
                <div className="flex items-start gap-4">
                  <AnimatedBrandIcon name="admin" tone="teal" size="md" animated={false} />
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-xs font-semibold text-primary">
                      Talento humano y líderes de área
                    </span>
                    <h2 className="font-headline text-xl font-bold text-on-surface">
                      Reclutadores
                    </h2>
                    <p className="font-body text-sm leading-6 text-text-secondary">
                      Accede al panel de gestión para revisar los 30 perfiles de Costa Rica, configurar baterías, descargar guías de entrevista y consultar informes.
                    </p>
                  </div>
                </div>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('dashboard')}
                    className="min-h-[42px] px-4 rounded-md bg-primary text-on-primary hover:bg-on-primary-container transition-colors font-label text-sm font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <span>Acceso a panel y gestión</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('login')}
                    className="min-h-[42px] px-3.5 rounded-md border border-outline bg-surface-card text-on-surface hover:border-primary font-label text-sm font-medium cursor-pointer whitespace-nowrap"
                  >
                    Iniciar sesión
                  </button>
                </div>
              </article>
            </div>

            {/* Banner sobrio Solicita tu demo */}
            <div className="bg-night-navy text-on-night-navy border border-luminous-teal/25 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex flex-col gap-1.5 max-w-2xl">
                <span className="font-label text-xs font-semibold text-luminous-teal">
                  Implementación y asesoría para organizaciones
                </span>
                <h2 className="font-headline text-2xl sm:text-[28px] font-bold text-white leading-tight">
                  Solicita tu demo de Infinity Talent
                </h2>
                <p className="font-body text-sm sm:text-base text-on-night-navy/80 leading-6">
                  Te mostramos cómo adaptar baterías, perfiles y entrevistas estructuradas a tu empresa, o te acompañamos directamente con el equipo de reclutamiento de Novanty CR.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => openDemoRequest('demo')}
                  className="min-h-[46px] px-5 rounded-md bg-luminous-teal text-on-luminous-teal hover:opacity-95 transition-opacity font-label text-sm font-bold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>Solicita tu demo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => openDemoRequest('novanty')}
                  className="min-h-[46px] px-5 rounded-md bg-white/10 hover:bg-white/15 text-white border border-white/25 transition-colors font-label text-sm font-semibold cursor-pointer whitespace-nowrap"
                >
                  Acompañamiento de reclutamiento con Novanty
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Modal Solicita tu demo / Acompañamiento Novanty */}
      {demoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDemoModalOpen(false);
          }}
          className="fixed inset-0 z-50 bg-night-navy/60 backdrop-blur-[2px] flex items-end md:items-center justify-center p-0 md:p-4"
        >
          <div className="bg-surface-card border-t md:border border-outline-subtle rounded-t-2xl md:rounded-2xl max-w-lg w-full p-6 flex flex-col gap-5 max-h-[90vh] overflow-y-auto anim-enter shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-outline-subtle pb-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-primary">
                  {demoMode === 'novanty'
                    ? 'Asesoría especializada · Novanty CR'
                    : 'Demostración guiada · Infinity Talent'}
                </span>
                <h2
                  id="demo-modal-title"
                  className="font-headline text-xl font-bold text-on-surface"
                >
                  {demoMode === 'novanty'
                    ? 'Acompañamiento de reclutamiento con Novanty'
                    : 'Solicita tu demo'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDemoModalOpen(false)}
                aria-label="Cerrar formulario de solicitud"
                className="w-9 h-9 rounded-md border border-outline-subtle flex items-center justify-center text-on-surface hover:bg-surface shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Mode Switcher */}
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-surface border border-outline-subtle">
              <button
                type="button"
                onClick={() => {
                  setDemoMode('demo');
                  setDemoSubmitted(false);
                }}
                className={`min-h-[36px] px-3 rounded-md font-label text-xs font-semibold transition-colors cursor-pointer ${
                  demoMode === 'demo'
                    ? 'bg-surface-card text-primary shadow-sm'
                    : 'text-text-secondary hover:text-on-surface'
                }`}
              >
                Demo de plataforma
              </button>
              <button
                type="button"
                onClick={() => {
                  setDemoMode('novanty');
                  setDemoSubmitted(false);
                }}
                className={`min-h-[36px] px-3 rounded-md font-label text-xs font-semibold transition-colors cursor-pointer ${
                  demoMode === 'novanty'
                    ? 'bg-surface-card text-primary shadow-sm'
                    : 'text-text-secondary hover:text-on-surface'
                }`}
              >
                Acompañamiento Novanty
              </button>
            </div>

            {demoSubmitted ? (
              <div className="py-4 flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary-container text-primary flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-headline text-lg font-bold text-on-surface">
                  Solicitud registrada en entorno demo
                </h3>
                <p className="font-body text-sm text-text-secondary max-w-md">
                  Gracias, <strong className="text-on-surface">{leadName}</strong> ({leadCompany}). En una implementación productiva, el equipo de Novanty CR contactaría a{' '}
                  <span className="font-code text-on-surface">{leadEmail}</span> para coordinar{' '}
                  {demoMode === 'novanty'
                    ? 'el acompañamiento de reclutamiento'
                    : 'una sesión demostrativa'}{' '}
                  ({leadVolume}).
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDemoModalOpen(false);
                    setDemoSubmitted(false);
                    setLeadName('');
                    setLeadCompany('');
                    setLeadEmail('');
                  }}
                  className="mt-2 min-h-[42px] px-5 rounded-md bg-primary text-on-primary font-label text-sm font-semibold cursor-pointer"
                >
                  Entendido
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitDemo} className="flex flex-col gap-4">
                <p className="font-body text-xs sm:text-sm text-text-secondary">
                  {demoMode === 'novanty'
                    ? 'Nuestro equipo puede apoyarte en el levantamiento de perfiles, diseño de entrevistas estructuradas y acompañamiento de procesos de selección en Costa Rica.'
                    : 'Completa estos 4 datos breves para explorar una demostración adaptada al volumen y tipo de puestos de tu organización.'}
                </p>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-sm font-medium text-on-surface">
                    Nombre completo *
                  </span>
                  <input
                    required
                    type="text"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="Ej. Laura Méndez"
                    className="min-h-[42px] px-3.5 rounded-md border border-outline bg-surface text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-sm font-medium text-on-surface">
                    Empresa u organización *
                  </span>
                  <input
                    required
                    type="text"
                    value={leadCompany}
                    onChange={(e) => setLeadCompany(e.target.value)}
                    placeholder="Ej. Grupo Empresarial Costa Rica"
                    className="min-h-[42px] px-3.5 rounded-md border border-outline bg-surface text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-sm font-medium text-on-surface">
                    Correo corporativo *
                  </span>
                  <input
                    required
                    type="email"
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="nombre@empresa.com"
                    className="min-h-[42px] px-3.5 rounded-md border border-outline bg-surface text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-sm font-medium text-on-surface">
                    Cantidad aproximada de procesos
                  </span>
                  <select
                    value={leadVolume}
                    onChange={(e) => setLeadVolume(e.target.value)}
                    className="min-h-[42px] px-3.5 rounded-md border border-outline bg-surface text-sm text-on-surface focus:border-primary focus:outline-none"
                  >
                    <option value="1 a 5 procesos / mes">1 a 5 procesos / mes</option>
                    <option value="6 a 20 procesos / mes">6 a 20 procesos / mes</option>
                    <option value="21 a 50 procesos / mes">21 a 50 procesos / mes</option>
                    <option value="Más de 50 procesos / mes">Más de 50 procesos / mes</option>
                  </select>
                </label>

                <p className="font-body text-[11px] text-text-secondary">
                  Entorno piloto demostrativo: no se envían correos externos ni se almacenan datos comerciales reales.
                </p>

                <div className="flex justify-end gap-2.5 pt-2 border-t border-outline-subtle">
                  <button
                    type="button"
                    onClick={() => setDemoModalOpen(false)}
                    className="min-h-[42px] px-4 rounded-md border border-outline text-on-surface font-label text-sm font-medium cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="min-h-[42px] px-5 rounded-md bg-primary text-on-primary hover:bg-on-primary-container font-label text-sm font-semibold cursor-pointer"
                  >
                    {demoMode === 'novanty'
                      ? 'Solicitar acompañamiento'
                      : 'Enviar solicitud'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Modal explicativo: Infinity Talent Shield */}
      {shieldModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="shield-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShieldModalOpen(false);
          }}
          className="fixed inset-0 z-50 bg-night-navy/60 backdrop-blur-[2px] flex items-end md:items-center justify-center p-0 md:p-4"
        >
          <div className="bg-surface-card border-t md:border border-outline-subtle rounded-t-2xl md:rounded-2xl max-w-xl w-full p-6 flex flex-col gap-5 max-h-[88vh] overflow-y-auto anim-enter shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-outline-subtle pb-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <AnimatedBrandIcon name="shield" size="lg" />
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-label text-xs font-semibold text-shield">
                    Integridad justa y trazabilidad transparente
                  </span>
                  <h2
                    id="shield-modal-title"
                    className="font-headline text-xl sm:text-2xl font-bold text-on-surface"
                  >
                    Infinity Talent Shield
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShieldModalOpen(false)}
                aria-label="Cerrar ventana de Infinity Talent Shield"
                className="w-10 h-10 rounded-md border border-outline-subtle flex items-center justify-center text-on-surface hover:bg-surface shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="font-body text-sm sm:text-base leading-6 text-text-secondary">
              <strong className="text-on-surface">Infinity Talent Shield</strong> documenta las condiciones técnicas de cada sesión de forma completamente separada de los puntajes descriptivos, protegiendo la dignidad del participante y facilitando la revisión humana.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="group bg-shield-container/50 border border-shield/25 rounded-lg p-3.5 flex flex-col gap-2">
                <div className="flex items-center gap-2.5 text-on-shield-container font-label text-sm font-semibold">
                  <AnimatedBrandIcon name="eyeOff" size="xs" />
                  <span>Cero vigilancia invasiva</span>
                </div>
                <p className="font-body text-xs leading-5 text-text-secondary">
                  No activamos cámara, micrófono, biometría, seguimiento ocular ni geolocalización.
                </p>
              </div>

              <div className="group bg-surface border border-outline-subtle rounded-lg p-3.5 flex flex-col gap-2">
                <div className="flex items-center gap-2.5 text-on-surface font-label text-sm font-semibold">
                  <AnimatedBrandIcon name="assess" size="xs" />
                  <span>Modalidades de IA claras</span>
                </div>
                <p className="font-body text-xs leading-5 text-text-secondary">
                  Cada prueba indica antes de iniciar si es Autónoma, Práctica o con IA autorizada.
                </p>
              </div>

              <div className="group bg-surface border border-outline-subtle rounded-lg p-3.5 flex flex-col gap-2">
                <div className="flex items-center gap-2.5 text-on-surface font-label text-sm font-semibold">
                  <AnimatedBrandIcon name="team" tone="blue" size="xs" />
                  <span>Revisión contextual humana</span>
                </div>
                <p className="font-body text-xs leading-5 text-text-secondary">
                  El participante puede reportar cortes de red o interrupciones para que un evaluador humano los contextualice.
                </p>
              </div>

              <div className="group bg-surface border border-outline-subtle rounded-lg p-3.5 flex flex-col gap-2">
                <div className="flex items-center gap-2.5 text-on-surface font-label text-sm font-semibold">
                  <AnimatedBrandIcon name="shield" size="xs" />
                  <span>Separado de puntuaciones</span>
                </div>
                <p className="font-body text-xs leading-5 text-text-secondary">
                  Nunca emitimos «probabilidad de fraude» ni descontamos puntos de forma automática.
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-outline-subtle flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setShieldModalOpen(false);
                  if (onOpenAnalyticsDemo) {
                    onOpenAnalyticsDemo();
                  } else {
                    onNavigate('results');
                  }
                }}
                className="min-h-[42px] px-4 rounded-md bg-shield text-on-shield hover:opacity-95 transition-opacity font-label text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Ver bitácora Shield en informe demo</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setShieldModalOpen(false)}
                className="min-h-[42px] px-5 rounded-md border border-outline text-on-surface hover:bg-surface font-label text-sm font-medium cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      <PublicFooter onNavigate={onNavigate} />
    </div>
  );
};
