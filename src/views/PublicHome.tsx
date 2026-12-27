import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUp, BarChart3, Layers, QrCode, ShieldCheck, Sliders, Sparkles, Users } from 'lucide-react';
import { AppRoute } from '../types/infinity';
import { ASSESSMENT_MODULES, INITIAL_PROFILES } from '../data/infinityData';
import { PublicFooter, PublicHeader } from '../components/PublicChrome';
import { TalentOrbitHero } from '../components/TalentOrbitHero';
import { TalentQueueShowcase } from '../components/TalentQueueShowcase';
import { ScrollReveal } from '../components/MotionPrimitives';
import { IconMedallion } from '../components/AvatarSlot';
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
                Plataforma formativa para explorar 19 evaluaciones, 30 perfiles editables de Costa Rica y 10 competencias de{' '}
                <span className="text-ink-black font-medium">Infinity Future</span> con trazabilidad ética.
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
                  Explorar 19 evaluaciones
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
                className="marquee-animate flex gap-3 shrink-0 pr-3"
                style={{ animation: 'marqueeLeft 40s linear infinite' }}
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
                className="marquee-animate flex gap-3 shrink-0 pr-3"
                style={{ animation: 'marqueeRight 34s linear infinite' }}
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

        {/* 4. Flujo en 4 pasos (bg-[#FAFAFB]) */}
        <section className="bg-fog-white border-y border-black/[0.06] py-20">
          <ScrollReveal className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-xl mb-12">
              <p className="font-sans text-xs uppercase tracking-[0.14em] text-ash-gray mb-3">
                Flujo operativo
              </p>
              <h2 className="font-serif font-normal text-3xl sm:text-4xl tracking-[-0.015em] text-ink-black">
                Cuatro pasos para evaluar con <em className="italic">serenidad</em>.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { num: '01', title: 'Perfil', desc: 'Elige entre 30 puestos de Costa Rica o crea uno propio.', tone: 'teal' as const, Icon: Users, border: 'hover:border-[#2dd4bf]/50' },
                { num: '02', title: 'Evaluaciones', desc: 'Combina módulos de las 19 evaluaciones disponibles.', tone: 'blue' as const, Icon: Layers, border: 'hover:border-[#38bdf8]/50' },
                { num: '03', title: 'Condiciones', desc: 'Define vigencia, tiempo extendido y reglas de IA.', tone: 'amber' as const, Icon: Sliders, border: 'hover:border-[#ff6b35]/50' },
                { num: '04', title: 'Código y QR', desc: 'Comparte el enlace único sin solicitar cédula.', tone: 'violet' as const, Icon: QrCode, border: 'hover:border-[#a78bfa]/50' },
              ].map((step) => (
                <div
                  key={step.num}
                  className={`bg-white/[0.05] backdrop-blur-xl rounded-2xl border border-white/10 ${step.border} p-6 transition-all duration-300 hover:-translate-y-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.35)]`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <IconMedallion tone={step.tone}>
                      <step.Icon className="w-5 h-5" />
                    </IconMedallion>
                    <span className="font-code text-lg text-white/40">{step.num}</span>
                  </div>
                  <h3 className="font-serif font-normal text-xl text-white mb-1.5">{step.title}</h3>
                  <p className="font-sans text-sm text-slate-300 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* 5. Bloque destacado editorial (glass oscuro con halo) */}
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-16">
          <ScrollReveal>
            <div className="rounded-[24px] bg-gradient-to-r from-[#0f172a]/90 via-[#111827]/85 to-[#0f172a]/90 backdrop-blur-xl border border-[#2dd4bf]/30 shadow-[0_0_40px_rgba(45,212,191,0.12)] text-slate-100 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-start gap-5 max-w-[62ch]">
                <IconMedallion tone="sienna" className="hidden sm:flex mt-1">
                  <ShieldCheck className="w-5 h-5" />
                </IconMedallion>
                <div>
                  <span className="font-sans text-xs uppercase tracking-[0.14em] text-[#2dd4bf] block mb-2">
                    Infinity Talent Shield · Ley N.° 8968
                  </span>
                  <h2 className="font-serif font-normal text-2xl sm:text-3xl tracking-[-0.015em] text-white mb-2">
                    Trazabilidad ética y <em className="italic text-[#2dd4bf]">consentimiento</em> informado.
                  </h2>
                  <p className="font-sans text-sm sm:text-base text-slate-300 leading-relaxed">
                    Sin solicitud de cédula, con registro transparente de incidencias técnicas, distinción explícita entre módulos sin IA e IA autorizada y alineación con la Ley N.° 8968 de Costa Rica.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="inline-flex items-center gap-2 self-start lg:self-center px-6 py-3 rounded-full border border-white/25 text-white hover:bg-white/10 transition-colors font-sans text-sm font-medium whitespace-nowrap cursor-pointer"
              >
                Consultar marco ético <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </ScrollReveal>
        </section>

        {/* 6. Artefactos flotantes de producto con fotografía real y medallones 3D */}
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-20">
          <ScrollReveal className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Artefacto 1: Mini-indicador de informe */}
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
                    4.3 / 5.0
                  </span>
                </div>
                <h3 className="font-serif font-normal text-xl text-white mb-2">
                  Lectura por competencias
                </h3>
                <p className="font-sans text-sm text-slate-300 leading-relaxed mb-5">
                  Comparativa entre el nivel observado y el perfil esperado sin etiquetas deterministas.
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

            {/* Artefacto 2: Resumen de perfil Costa Rica */}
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
                    <Users className="w-5 h-5" />
                  </IconMedallion>
                  <span className="font-sans text-xs text-slate-300">Operaciones</span>
                </div>
                <h3 className="font-serif font-normal text-xl text-white mb-2">
                  Supervisor de personal
                </h3>
                <p className="font-sans text-sm text-slate-300 leading-relaxed mb-5">
                  Batería sugerida: W01, W03, P04 y F01. Incluye guía de entrevista conductual.
                </p>
                <button
                  type="button"
                  onClick={() => (onOpenFutureFramework ? onOpenFutureFramework() : onNavigate('future'))}
                  className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#2dd4bf] hover:underline underline-offset-4 cursor-pointer"
                >
                  Ver 10 competencias Future <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Artefacto 3: Barra rápida de consulta Trinity */}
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
                      <Sparkles className="w-5 h-5" />
                    </IconMedallion>
                    <span className="font-sans text-xs text-slate-300">Trinity Assistant</span>
                  </div>
                  <h3 className="font-serif font-normal text-xl text-white mb-2">
                    ¿Qué puesto o competencia deseas evaluar?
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
                    placeholder="Ask anything..."
                    aria-label="Consulta rápida a Trinity"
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
