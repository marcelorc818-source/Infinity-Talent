import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUp, BarChart3, Layers, QrCode, ShieldCheck, Sliders, Sparkles, Users } from 'lucide-react';
import { AppRoute } from '../types/infinity';
import { ASSESSMENT_MODULES, INITIAL_PROFILES } from '../data/infinityData';
import { PublicFooter, PublicHeader } from '../components/PublicChrome';
import { TalentOrbitHero } from '../components/TalentOrbitHero';
import { TalentQueueShowcase } from '../components/TalentQueueShowcase';
import { ScrollReveal } from '../components/MotionPrimitives';
import { IconMedallion } from '../components/AvatarSlot';
import { HeroNeuralBg } from '../components/HeroNeuralBg';
import heroTeamImg from '../assets/images/hero_latam_team_1797896594074.jpg';
import analyticsImg from '../assets/images/hr_analytics_latam_1797952690314.jpg';
import operationsImg from '../assets/images/hr_operations_latam_1797952689948.jpg';
import mentoringImg from '../assets/images/hr_mentoring_latam_1797952690337.jpg';

interface PublicHomeProps {
  onNavigate: (route: AppRoute) => void;
  onOpenAnalyticsDemo?: () => void;
  onOpenFutureFramework?: () => void;
  onToast?: (msg: string) => void;
}

const EYEBROW_TARGET = 'HUMAN POTENTIAL INTELLIGENCE · COSTA RICA & LATAM';
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

function profileChipAccent(category: string): { border: string; dot: string } {
  if (category.includes('Liderazgo')) return { border: 'border-[#5D2A1A]/20', dot: 'bg-[#5D2A1A]' };
  if (category.includes('Tecnología')) return { border: 'border-[#6D28D9]/20', dot: 'bg-[#6D28D9]' };
  if (category.includes('Gestión')) return { border: 'border-[#0F766E]/20', dot: 'bg-[#0F766E]' };
  return { border: 'border-[#2563EB]/20', dot: 'bg-[#2563EB]' };
}

function moduleBadgeClass(id: string): string {
  if (id.startsWith('P')) return 'bg-[#0F766E]/10 text-[#0F766E]';
  if (id.startsWith('C')) return 'bg-[#2563EB]/10 text-[#2563EB]';
  if (id.startsWith('W')) return 'bg-[#FBE1D1] text-[#5D2A1A]';
  return 'bg-[#6D28D9]/10 text-[#6D28D9]';
}

export const PublicHome: React.FC<PublicHomeProps> = ({
  onNavigate,
  onOpenAnalyticsDemo,
  onOpenFutureFramework,
  onToast,
}) => {
  const [trinityQuery, setTrinityQuery] = useState('');
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [stepsPaused, setStepsPaused] = useState(false);

  useEffect(() => {
    if (stepsPaused) return;
    const id = window.setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % 4);
    }, 2200);
    return () => window.clearInterval(id);
  }, [stepsPaused]);
  const [eyebrowText, setEyebrowText] = useState(EYEBROW_TARGET);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const start = performance.now();
    const duration = 550;
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const revealedCount = Math.floor(progress * EYEBROW_TARGET.length);
      const next = EYEBROW_TARGET.split('')
        .map((ch, idx) => {
          if (idx < revealedCount || ch === ' ' || ch === '·' || ch === '&') return ch;
          return SCRAMBLE_CHARS[(idx + Math.floor(now / 35)) % SCRAMBLE_CHARS.length];
        })
        .join('');
      setEyebrowText(next);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handleTrinitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = trinityQuery.trim();
    if (!q) {
      onToast?.('Escribe una consulta para explorar perfiles o evaluaciones.');
      return;
    }
    onToast?.(`Consulta registrada para Trinity: "${q}". Explora el catálogo o los 30 perfiles.`);
    setTrinityQuery('');
    onNavigate('catalog');
  };

  return (
    <div className="min-h-screen flex flex-col bg-paper-white text-ink-black">
      {/* 1. Navbar */}
      <PublicHeader currentRoute="home" onNavigate={onNavigate} />

      {/* Fondo fotográfico global continuo + textura sutil + halos ambientales */}
      <img
        src={heroTeamImg}
        alt=""
        aria-hidden="true"
        style={{
          maskImage: 'linear-gradient(to bottom, black 45%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 45%, transparent 100%)',
        }}
        className="fixed inset-0 -z-20 w-full h-full object-cover opacity-[0.09] grayscale pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-15 bg-gradient-to-b from-[#070b14]/55 via-[#070b14]/75 to-[#070b14] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
      >
        <div className="absolute top-[22%] -left-24 w-[28rem] h-[28rem] rounded-full bg-teal-500/12 blur-[130px]" />
        <div className="absolute top-[55%] -right-24 w-[30rem] h-[30rem] rounded-full bg-violet-600/12 blur-[130px]" />
        <div className="absolute bottom-[-8%] left-1/3 w-[26rem] h-[26rem] rounded-full bg-cyan-500/10 blur-[130px]" />
      </div>

      <main className="flex-1 relative overflow-x-clip">
        {/* Orbes de luz ambiental difuminados */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#0F766E]/20 blur-3xl motion-reduce:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-32 right-0 w-96 h-96 rounded-full bg-[#2563EB]/15 blur-3xl motion-reduce:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[540px] left-1/3 w-80 h-80 rounded-full bg-[#6D28D9]/15 blur-3xl motion-reduce:hidden"
        />

        {/* 2. Hero en 2 columnas con fotografía real de fondo */}
        <section className="relative overflow-hidden">
          <HeroNeuralBg />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroTeamImg})` }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b0e14] via-[#0b0e14]/90 to-[#0b0e14]/70"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0b0e14] to-transparent"
          />
          <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 text-left">
              <p className="font-code text-xs uppercase tracking-[0.14em] text-ash-gray mb-5">
                {eyebrowText}
              </p>
              <h1
                className="editorial-reveal font-serif font-normal tracking-[-0.03em] text-ink-black"
                style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.4rem)', lineHeight: 1.02 }}
              >
                Evaluación de talento con <em className="italic text-mask-editorial">criterio humano</em>.
              </h1>
              <p className="font-sans text-[16px] sm:text-[17px] text-slate-gray max-w-[62ch] mt-6 leading-[1.65]">
                Plataforma de evaluaciones profesionales de apoyo al criterio humano. Explora 21 evaluaciones, 30 perfiles editables de Costa Rica y 10 competencias de{' '}
                <span className="text-ink-black font-medium">Infinity Future</span> para orientar entrevistas, desarrollar talento y alinear puestos con mayor precisión.
              </p>

              <div className="mt-9 flex flex-wrap lg:flex-nowrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-full bg-ink-black text-paper-white hover:opacity-90 active:scale-[0.98] transition-all duration-200 font-sans text-sm font-medium whitespace-nowrap cursor-pointer"
                >
                  Probar demo
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-full border border-ink-black bg-transparent text-ink-black hover:bg-mist-gray active:scale-[0.98] transition-all duration-200 font-sans text-sm font-medium whitespace-nowrap cursor-pointer"
                >
                  Explorar 21 evaluaciones
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('participant')}
                  className="inline-flex items-center gap-1.5 min-h-[46px] px-3 font-sans text-sm text-slate-gray hover:text-ink-black hover:underline underline-offset-4 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Tengo un código <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <TalentOrbitHero />
            </div>
          </div>
          </div>
        </section>

        {/* Fila 3D interactiva de 8 roles */}
        <TalentQueueShowcase onExploreBattery={() => onNavigate('catalog')} />

        {/* 3. Marquee dual infinito: 30 perfiles de Costa Rica y 19 evaluaciones */}
        <section className="py-10 overflow-hidden marquee-mask">
          <div className="space-y-3">
            {/* Fila 1: 30 perfiles de Costa Rica */}
            <div className="marquee-track flex overflow-hidden">
              <div
                className="marquee-animate flex gap-3 shrink-0 pr-3 hover:[animation-play-state:paused]"
                style={{ animation: 'marqueeLeft 82s linear infinite' }}
              >
                {[...INITIAL_PROFILES, ...INITIAL_PROFILES].map((profile, idx) => {
                  const accent = profileChipAccent(profile.category);
                  return (
                    <button
                      key={`${profile.id}-${idx}`}
                      type="button"
                      onClick={() => onNavigate('profiles')}
                      className="chip-sheen inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/10 font-sans text-xs text-slate-100 whitespace-nowrap hover:bg-white/[0.10] transition-colors cursor-pointer"
                    >
                      <span className={`w-2 h-2 rounded-full ${accent.dot} shrink-0`} />
                      <span className="font-medium">{profile.name}</span>
                      <span className="text-[11px] text-slate-400">{profile.category}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fila 2: 19 evaluaciones */}
            <div className="marquee-track flex overflow-hidden">
              <div
                className="marquee-animate flex gap-3 shrink-0 pr-3 hover:[animation-play-state:paused]"
                style={{ animation: 'marqueeRight 72s linear infinite' }}
              >
                {[...ASSESSMENT_MODULES, ...ASSESSMENT_MODULES].map((mod, idx) => (
                  <button
                    key={`${mod.id}-${idx}`}
                    type="button"
                    onClick={() => onNavigate('catalog')}
                    className="chip-sheen inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/10 font-sans text-xs text-slate-100 whitespace-nowrap hover:bg-white/[0.10] transition-colors cursor-pointer"
                  >
                    <span className={`font-code text-[11px] font-semibold px-2 py-0.5 rounded-full ${moduleBadgeClass(mod.id)}`}>
                      {mod.id}
                    </span>
                    <span>{mod.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Flujo en 4 pasos */}
        <section className="bg-transparent py-20">
          <ScrollReveal className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-12">
              <p className="font-sans text-xs uppercase tracking-[0.14em] text-[#2dd4bf] mb-3">
                Flujo operativo
              </p>
              <h2 className="font-serif font-normal text-3xl sm:text-4xl tracking-[-0.015em] text-ink-black">
                Cuatro pasos para evaluar con{' '}
                <em className="italic text-[#2dd4bf]">criterio humano.</em>
              </h2>
              <p className="font-sans text-sm sm:text-base text-slate-300/90 max-w-2xl mt-3 leading-relaxed">
                Un flujo ágil de apoyo al criterio humano para evaluar, orientar entrevistas, desarrollar talento y alinear perfiles con mayor precisión.
              </p>
            </div>

            <div
              className="relative"
              onMouseEnter={() => setStepsPaused(true)}
              onMouseLeave={() => setStepsPaused(false)}
            >
              {/* Línea conectora horizontal (desktop) con pulso luminoso */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-1/2 left-8 right-8 h-[2px] -translate-y-1/2 bg-white/10 rounded-full overflow-hidden pointer-events-none"
              >
                <div
                  className="h-full w-1/3 bg-gradient-to-r from-[#2dd4bf] via-[#06b6d4] to-[#6366f1] blur-[0.5px] transition-transform duration-700 ease-out"
                  style={{ transform: `translateX(${activeStepIdx * 100}%)` }}
                />
              </div>

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    num: '01',
                    title: 'Perfil',
                    desc: 'Elige entre 30 puestos de Costa Rica o crea uno propio.',
                    Icon: Users,
                    img: heroTeamImg,
                    iconStyle:
                      'bg-gradient-to-br from-teal-400 via-teal-600 to-emerald-800 border-t border-white/30 shadow-lg shadow-teal-500/35',
                  },
                  {
                    num: '02',
                    title: 'Evaluaciones',
                    desc: 'Combina módulos de las 21 evaluaciones disponibles.',
                    Icon: Layers,
                    img: analyticsImg,
                    iconStyle:
                      'bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-800 border-t border-white/30 shadow-lg shadow-blue-500/35',
                  },
                  {
                    num: '03',
                    title: 'Condiciones',
                    desc: 'Define vigencia, tiempo extendido y reglas de IA.',
                    Icon: Sliders,
                    img: mentoringImg,
                    iconStyle:
                      'bg-gradient-to-br from-amber-400 via-orange-600 to-amber-900 border-t border-white/30 shadow-lg shadow-amber-500/35',
                  },
                  {
                    num: '04',
                    title: 'Código y QR',
                    desc: 'Comparte el enlace único sin solicitar cédula.',
                    Icon: QrCode,
                    img: operationsImg,
                    iconStyle:
                      'bg-gradient-to-br from-violet-400 via-purple-600 to-indigo-900 border-t border-white/30 shadow-lg shadow-violet-500/35',
                  },
                ].map((step, idx) => {
                  const isActive = activeStepIdx === idx;
                  return (
                    <div
                      key={step.num}
                      onMouseEnter={() => setActiveStepIdx(idx)}
                      className={`group relative overflow-hidden bg-[#0b1220]/75 backdrop-blur-md rounded-2xl border p-6 transition-all duration-500 ${
                        isActive
                          ? 'border-teal-400/50 -translate-y-1 shadow-[0_18px_40px_rgba(20,184,166,0.18)]'
                          : 'border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.35)] hover:-translate-y-1 hover:border-white/25'
                      }`}
                    >
                      <img
                        src={step.img}
                        alt=""
                        aria-hidden="true"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                        className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#090e1a] via-[#090e1a]/85 to-[#090e1a]/60 pointer-events-none"
                      />

                      <div className="relative z-10 flex items-center justify-between mb-4">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)] ${step.iconStyle}`}
                        >
                          <step.Icon className="w-5 h-5" />
                        </div>
                        <span
                          className={`font-code text-lg transition-colors duration-300 ${
                            isActive ? 'text-teal-300' : 'text-white/40'
                          }`}
                        >
                          {step.num}
                        </span>
                      </div>
                      <h3 className="relative z-10 font-serif font-normal text-xl text-white mb-1.5">
                        {step.title}
                      </h3>
                      <p className="relative z-10 font-sans text-sm text-slate-300 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 5. Bloque destacado editorial (glass oscuro con halo y fotografía) */}
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-16">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-[24px] bg-[#090e1a] border border-[#2dd4bf]/30 shadow-[0_0_40px_rgba(45,212,191,0.12)] text-slate-100 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <img
                src={heroTeamImg}
                alt=""
                aria-hidden="true"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
                className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#090e1a] via-[#090e1a]/90 to-[#090e1a]/75 pointer-events-none"
              />
              <div className="relative z-10 flex items-start gap-5 max-w-[62ch]">
                <div className="hidden sm:flex w-12 h-12 rounded-xl items-center justify-center shrink-0 mt-1 text-white bg-gradient-to-br from-teal-400 via-teal-600 to-emerald-800 border-t border-white/30 shadow-lg shadow-teal-500/35 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-sans text-xs uppercase tracking-[0.14em] text-[#2dd4bf] block mb-2">
                    Infinity Talent Shield · Ley N.° 8968
                  </span>
                  <h2 className="font-serif font-normal text-2xl sm:text-3xl tracking-[-0.015em] text-white mb-2">
                    Trazabilidad ética y <em className="italic text-[#2dd4bf]">consentimiento</em> informado.
                  </h2>
                  <p className="font-sans text-sm sm:text-base text-slate-300 leading-relaxed">
                    Sin solicitud de cédula, con control explícito de uso o no uso de IA por prueba, registro transparente de incidencias técnicas, evaluación de competencias del futuro y alineación con la Ley N.° 8968 de Costa Rica.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="relative z-10 inline-flex items-center gap-2 self-start lg:self-center px-6 py-3 rounded-full border border-white/25 text-white hover:bg-white/10 transition-colors font-sans text-sm font-medium whitespace-nowrap cursor-pointer"
              >
                Consultar marco ético <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </ScrollReveal>
        </section>

        {/* 6. 3 accesos claros a los pilares reales de la plataforma */}
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-20">
          <ScrollReveal className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Tarjeta 1 (Teal) — Informe Ejecutivo */}
            <div className="relative overflow-hidden bg-slate-900/75 backdrop-blur-xl rounded-[20px] border border-[#2dd4bf]/30 text-slate-100 shadow-[0_18px_36px_-6px_rgba(45,212,191,0.18)] p-6 transition-all duration-300 hover:-translate-y-1.5 animate-[floatSlow_5s_ease-in-out_infinite] motion-reduce:animate-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-35 bg-cover bg-center"
                style={{ backgroundImage: `url(${analyticsImg})` }}
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0e14]/95 via-[#0b0e14]/70 to-transparent" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <IconMedallion tone="teal">
                    <BarChart3 className="w-5 h-5" />
                  </IconMedallion>
                  <span className="font-code text-xs text-[#2dd4bf] bg-[#2dd4bf]/15 border border-[#2dd4bf]/30 px-2.5 py-0.5 rounded-full">
                    PDF Ejecutivo
                  </span>
                </div>
                <h3 className="font-serif font-normal text-xl text-white mb-2">
                  Informes descriptivos claros
                </h3>
                <p className="font-sans text-sm text-slate-300 leading-relaxed mb-5">
                  Compara tendencias de competencias y guía entrevistas estructuradas con un informe listo para compartir.
                </p>
                <button
                  type="button"
                  onClick={() => (onOpenAnalyticsDemo ? onOpenAnalyticsDemo() : onNavigate('results'))}
                  className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#2dd4bf] hover:underline underline-offset-4 cursor-pointer"
                >
                  Ver informe de ejemplo <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Tarjeta 2 (Azul/Índigo) — Competencias del Futuro */}
            <div className="relative overflow-hidden bg-slate-900/75 backdrop-blur-xl rounded-[20px] border border-[#38bdf8]/30 text-slate-100 shadow-[0_18px_36px_-6px_rgba(56,189,248,0.18)] p-6 transition-all duration-300 hover:-translate-y-1.5 animate-[floatSlow_5.6s_ease-in-out_infinite_0.5s] motion-reduce:animate-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-35 bg-cover bg-center"
                style={{ backgroundImage: `url(${operationsImg})` }}
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0e14]/95 via-[#0b0e14]/70 to-transparent" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <IconMedallion tone="blue">
                    <Sparkles className="w-5 h-5" />
                  </IconMedallion>
                  <span className="font-code text-xs text-sky-300 bg-sky-500/15 border border-sky-400/30 px-2.5 py-0.5 rounded-full">
                    10 competencias
                  </span>
                </div>
                <h3 className="font-serif font-normal text-xl text-white mb-2">
                  Infinity Future · 2025–2040
                </h3>
                <p className="font-sans text-sm text-slate-300 leading-relaxed mb-5">
                  Evalúa adaptabilidad, criterio humano y trabajo asistido por IA frente a los escenarios laborales del futuro.
                </p>
                <button
                  type="button"
                  onClick={() => (onOpenFutureFramework ? onOpenFutureFramework() : onNavigate('future'))}
                  className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#2dd4bf] hover:underline underline-offset-4 cursor-pointer"
                >
                  Explorar 10 competencias <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Tarjeta 3 (Violeta) — Búsqueda de perfiles */}
            <div className="relative overflow-hidden bg-slate-900/75 backdrop-blur-xl rounded-[20px] border border-[#a78bfa]/30 text-slate-100 shadow-[0_18px_36px_-6px_rgba(167,139,250,0.18)] p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 animate-[floatSlow_6.2s_ease-in-out_infinite_1s] motion-reduce:animate-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-35 bg-cover bg-center"
                style={{ backgroundImage: `url(${mentoringImg})` }}
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0e14]/95 via-[#0b0e14]/70 to-transparent" />
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <IconMedallion tone="violet">
                      <Users className="w-5 h-5" />
                    </IconMedallion>
                    <span className="font-code text-xs text-violet-300 bg-violet-500/15 border border-violet-400/30 px-2.5 py-0.5 rounded-full">
                      30 perfiles CR
                    </span>
                  </div>
                  <h3 className="font-serif font-normal text-xl text-white mb-2">
                    ¿Qué puesto deseas evaluar?
                  </h3>
                </div>
                <form
                  onSubmit={handleTrinitySubmit}
                  className="mt-4 flex items-center gap-2 bg-white/[0.06] border border-white/15 rounded-full p-1.5 pl-4"
                >
                  <input
                    type="text"
                    value={trinityQuery}
                    onChange={(e) => setTrinityQuery(e.target.value)}
                    placeholder="Ej. Servicio al cliente, contabilidad..."
                    aria-label="Buscar puesto a evaluar"
                    className="flex-1 bg-transparent font-sans text-sm text-white placeholder:text-slate-400 focus:outline-none min-w-0"
                  />
                  <button
                    type="submit"
                    aria-label="Enviar consulta"
                    className="w-10 h-10 rounded-full bg-[#2dd4bf] text-[#0b0e14] flex items-center justify-center shrink-0 hover:opacity-90 active:scale-[0.98] transition-all duration-200 cursor-pointer"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <PublicFooter onNavigate={onNavigate} />
    </div>
  );
};
