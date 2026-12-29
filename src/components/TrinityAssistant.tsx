import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Minimize2, Maximize2, Pause, Play, Send, Video, Volume2, VolumeX, X } from 'lucide-react';
import { AppRoute, JobProfile } from '../types/infinity';
import { ASSESSMENT_MODULES, calcModulesMinutes } from '../data/infinityData';

interface TrinityAssistantProps {
  profiles: JobProfile[];
  currentRoute: AppRoute;
  hasBottomMobileNav?: boolean;
  onNavigate: (route: AppRoute) => void;
  onOpenAnalyticsDemo?: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'trinity' | 'user';
  text: string;
  action?: {
    label: string;
    route: AppRoute;
    isAnalyticsDemo?: boolean;
  };
}

const QUICK_PROMPTS = [
  '¿Qué batería recomiendas para un puesto?',
  '¿Cómo leer un informe descriptivo?',
  '¿Cómo usar la guía de entrevista PDF?',
  '¿Cómo funciona Infinity Talent Shield?',
];

/** Clean geometric Trinity mark in turquoise and night navy */
const TrinityLogoSvg: React.FC<{ size?: number }> = ({ size = 26 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <defs>
      <linearGradient id="trinityGradA" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#2DD4BF" />
        <stop offset="55%" stopColor="#0F766E" />
        <stop offset="100%" stopColor="#60A5FA" />
      </linearGradient>
    </defs>
    {/* Tri-node interconnected loop */}
    <path
      d="M18 6.5L28 24.5H8L18 6.5Z"
      stroke="url(#trinityGradA)"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <circle cx="18" cy="18.2" r="4.2" fill="#2DD4BF" fillOpacity="0.22" stroke="#2DD4BF" strokeWidth="1.6" />
    <circle cx="18" cy="6.8" r="2.7" fill="#2DD4BF" />
    <circle cx="27.8" cy="24.4" r="2.7" fill="#60A5FA" />
    <circle cx="8.2" cy="24.4" r="2.7" fill="#2DD4BF" />
  </svg>
);

function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function buildGuidedReply(
  query: string,
  profiles: JobProfile[]
): Omit<ChatMessage, 'id' | 'sender'> {
  const q = normalizeText(query);

  // 1. Check if the user mentions one of the 30 Costa Rica profiles
  const matchedProfile = profiles.find((p) => {
    const pNorm = normalizeText(p.name);
    const words = pNorm.split(/[\s/()]+/).filter((w) => w.length >= 4);
    return (
      q.includes(pNorm) ||
      words.some(
        (w) =>
          w !== 'especialista' &&
          w !== 'analista' &&
          w !== 'tecnico' &&
          w !== 'asistente' &&
          w !== 'encargado' &&
          w !== 'personal' &&
          q.includes(w)
      )
    );
  });

  if (matchedProfile) {
    const mins = calcModulesMinutes(matchedProfile.modules);
    const modNames = matchedProfile.modules
      .map((code) => {
        const m = ASSESSMENT_MODULES.find((item) => item.id === code);
        return m ? `${code} (${m.name})` : code;
      })
      .join(', ');
    return {
      text: `Para «${matchedProfile.name}» (${matchedProfile.category}) recomendamos la batería de ${matchedProfile.modules.length} módulos (~${mins} min): ${modNames}. Además, dentro de su ficha desplegable puedes personalizar los módulos y descargar la Guía de entrevista en PDF (16 preguntas).`,
      action: { label: 'Ver ficha en Perfiles (30)', route: 'profiles' },
    };
  }

  // 2. Battery recommendation general question
  if (q.includes('bateria') || q.includes('recomiend') || q.includes('puesto') || q.includes('modulo')) {
    return {
      text: 'Puedes armar una batería de dos formas: (1) eligiendo uno de los 30 perfiles de Costa Rica con sus módulos sugeridos (30–50 min en promedio), o (2) seleccionando módulos libremente en el Wizard. Escríbeme el nombre de un puesto (ej. «nómina», «limpieza», «dispositivos médicos» o «supervisor») y te doy la batería exacta.',
      action: { label: 'Abrir Wizard de baterías', route: 'wizard' },
    };
  }

  // 3. Reading descriptive reports & bands
  if (
    q.includes('informe') ||
    q.includes('reporte') ||
    q.includes('banda') ||
    q.includes('radar') ||
    q.includes('resultado') ||
    q.includes('apto')
  ) {
    return {
      text: 'El Informe Descriptivo (Infinity Analytics) evita rankings y etiquetas binarias de «apto/no apto». Clasifica cada módulo en 4 bandas claras —Inicial, Básico/En desarrollo, Adecuado/Esperado y Destacado/Fortaleza— comparándolas contra el nivel esperado del puesto, e incluye radar dual, plan de 3 acciones formativas y 3 preguntas para entrevista.',
      action: {
        label: 'Ver informe descriptivo ejemplo',
        route: 'results',
        isAnalyticsDemo: true,
      },
    };
  }

  // 4. Interview guide & PDF checklist
  if (q.includes('entrevista') || q.includes('guia') || q.includes('checklist') || q.includes('pdf')) {
    return {
      text: 'Cada uno de los 30 perfiles profesionales incluye la pestaña «Guía de entrevista (Checklist PDF)» con 16 preguntas prácticas divididas en: (a) Experiencia y funciones, (b) Competencias OIT 2030, (c) Preguntas situacionales y (d) Adaptación digital/IA. Puedes marcar criterios en vivo y exportarla lista para imprimir en PDF.',
      action: { label: 'Explorar Perfiles y guías PDF', route: 'profiles' },
    };
  }

  // 5. Infinity Talent Shield & privacy / Ley 8968
  if (
    q.includes('shield') ||
    q.includes('privacidad') ||
    q.includes('8968') ||
    q.includes('camara') ||
    q.includes('fraude') ||
    q.includes('etica')
  ) {
    return {
      text: 'Infinity Talent Shield documenta únicamente condiciones técnicas de la sesión (modalidad IA, pausas o reconexiones) completamente separadas de las puntuaciones. No usa cámara, micrófono ni probabilidades de fraude, y sigue principios de minimización de datos de la Ley N.° 8968 de Costa Rica.',
      action: { label: 'Leer política de privacidad', route: 'privacy' },
    };
  }

  // 6. Demo / Novanty accompaniment
  if (q.includes('demo') || q.includes('novanty') || q.includes('precio') || q.includes('contacto')) {
    return {
      text: 'En la portada principal encontrarás la sección «Solicita tu demo» para coordinar una presentación personalizada o solicitar acompañamiento de reclutamiento con el equipo de Novanty CR. También puedes explorar todo el entorno piloto libremente con datos ficticios.',
      action: { label: 'Ir a portada principal', route: 'home' },
    };
  }

  // 7. Default helpful guidance
  return {
    text: 'Estoy aquí en modo demostración para ayudarte con: (1) baterías recomendadas para cualquiera de los 30 puestos de Costa Rica, (2) cómo interpretar bandas descriptivas y el radar comparativo, (3) guías de entrevista en Checklist PDF y (4) funcionamiento de Infinity Talent Shield. ¿Sobre cuál tema o puesto deseas consultar?',
    action: { label: 'Explorar catálogo (21 módulos)', route: 'catalog' },
  };
}

export const TrinityAssistant: React.FC<TrinityAssistantProps> = ({
  profiles,
  currentRoute,
  hasBottomMobileNav = false,
  onNavigate,
  onOpenAnalyticsDemo,
}) => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [videoMinimized, setVideoMinimized] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoMuted, setVideoMuted] = useState(true);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoAvailable, setVideoAvailable] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'trinity',
      text: 'Hola, soy Trinity. Te acompaño en modo demostración para consultar baterías recomendadas por puesto, lectura de informes descriptivos, guías de entrevista PDF o condiciones Shield. ¿En qué te ayudo hoy?',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  const handleSend = (rawText: string) => {
    const text = rawText.trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    window.setTimeout(() => {
      const replyData = buildGuidedReply(text, profiles);
      const botMsg: ChatMessage = {
        id: `t-${Date.now() + 1}`,
        sender: 'trinity',
        ...replyData,
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 350);
  };

  const bottomOffsetClass = hasBottomMobileNav
    ? 'bottom-20 lg:bottom-5'
    : 'bottom-5';

  const toggleVideoPlay = () => {
    const next = !videoPlaying;
    setVideoPlaying(next);
    if (videoRef.current) {
      if (next) {
        videoRef.current.play().catch(() => undefined);
      } else {
        videoRef.current.pause();
      }
    }
  };

  return (
    <div
      className={`fixed right-5 ${bottomOffsetClass} z-50 flex flex-col items-end gap-3 no-print`}
    >
      {/* Compact Guided AI Chat Panel */}
      {open && (
        <section
          role="dialog"
          aria-label="Asistente Trinity de Infinity Talent"
          className="w-[380px] max-w-[92vw] max-h-[82vh] bg-[#0c1222]/95 backdrop-blur-xl border border-white/15 rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.65)] flex flex-col overflow-hidden anim-enter"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#0d1f2d] via-[#101936] to-[#1a1333] text-white px-4 py-3 flex items-center justify-between gap-2 border-b border-white/10 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-teal-500/15 border border-teal-400/40 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(45,212,191,0.3)]">
                <TrinityLogoSvg size={22} />
              </div>
              <div className="min-w-0">
                <h2 className="font-headline text-sm font-bold text-white leading-tight">
                  Trinity
                </h2>
                <p className="font-body text-[11px] text-[#2dd4bf] truncate">
                  Asistente guía · Modo demostración
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setVideoMuted((m) => !m)}
                aria-label={videoMuted ? 'Activar audio' : 'Silenciar audio'}
                title={videoMuted ? 'Activar audio' : 'Silenciar audio'}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                {videoMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setVideoMinimized((v) => !v)}
                aria-label={videoMinimized ? 'Expandir video' : 'Minimizar video'}
                title={videoMinimized ? 'Expandir video' : 'Minimizar video'}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                {videoMinimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar asistente Trinity"
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Módulo compacto: Guía interactiva Trinity Video */}
          {!videoMinimized && (
            <div className="px-3.5 pt-3 pb-2 shrink-0">
              <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-white/15 bg-[#070b14]">
                {videoAvailable ? (
                  <video
                    ref={videoRef}
                    src="/trinity-guide.mp4"
                    poster="/images/ejecutiva.jpeg"
                    muted={videoMuted}
                    playsInline
                    controls={false}
                    onError={() => setVideoAvailable(false)}
                    onTimeUpdate={(e) => {
                      const v = e.currentTarget;
                      if (v.duration > 0) {
                        setVideoProgress(Math.round((v.currentTime / v.duration) * 100));
                      }
                    }}
                    onEnded={() => setVideoPlaying(false)}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <img
                    src="/images/ejecutiva.jpeg"
                    alt="Trinity · Asistente guía"
                    className="w-full h-full object-contain"
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b14]/85 via-transparent to-[#070b14]/55" />

                {/* Top overlay */}
                <div className="absolute top-2 inset-x-2.5 flex items-center justify-between gap-2">
                  <span className="font-sans text-[11px] font-semibold text-white drop-shadow">
                    Guía interactiva Trinity Video
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/40 text-teal-200 text-[10px] font-medium backdrop-blur-sm">
                    <Video className="w-3 h-3" />
                    {videoAvailable ? 'Video guía activo' : 'Vista previa'}
                  </span>
                </div>

                {/* Bottom controls + real progress bar */}
                {videoAvailable && (
                  <div className="absolute bottom-2 inset-x-2.5 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={toggleVideoPlay}
                      aria-label={videoPlaying ? 'Pausar video' : 'Reproducir video'}
                      className="w-7 h-7 rounded-full bg-teal-400 text-slate-950 flex items-center justify-center shrink-0 hover:bg-teal-300 transition-colors cursor-pointer shadow"
                    >
                      {videoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                    </button>
                    <div className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#2dd4bf] to-[#06b6d4] rounded-full transition-all duration-300"
                        style={{ width: `${videoProgress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Messages */}
          <div
            ref={scrollRef}
            aria-live="polite"
            className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-surface/60 scrollbar-dark"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col gap-1.5 max-w-[90%] ${
                  msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start'
                }`}
              >
                <div
                  className={`rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-5 font-body ${
                    msg.sender === 'user'
                      ? 'bg-night-navy text-white rounded-br-sm'
                      : 'bg-surface-card border border-outline-subtle text-on-surface rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.action && (
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      if (msg.action?.isAnalyticsDemo && onOpenAnalyticsDemo) {
                        onOpenAnalyticsDemo();
                      } else if (msg.action) {
                        onNavigate(msg.action.route);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors font-label text-xs font-semibold cursor-pointer"
                  >
                    <span>{msg.action.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}

            {/* Quick guided topics */}
            <div className="pt-2 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="text-left px-2.5 py-1.5 rounded-lg border border-outline-subtle bg-surface-card hover:border-primary hover:text-primary transition-colors font-label text-[11px] font-medium text-text-secondary cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="p-3 bg-surface-card border-t border-outline-subtle flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                currentRoute === 'profiles'
                  ? 'Pregunta por un puesto o guía...'
                  : 'Escribe tu duda o puesto (ej. nómina)...'
              }
              aria-label="Escribir consulta para Trinity"
              className="flex-1 min-h-[40px] px-3 rounded-lg border border-outline bg-surface text-xs sm:text-sm text-on-surface focus:border-primary focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Enviar consulta"
              className="w-10 h-10 rounded-lg bg-primary text-on-primary hover:bg-on-primary-container disabled:opacity-45 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Trigger Button con borde conic-gradient y etiqueta */}
      <div className="flex items-center gap-2.5">
        {!open && (
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0c1222]/90 backdrop-blur-md border border-white/15 text-xs font-label font-semibold text-slate-100 shadow-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2dd4bf] animate-pulse" />
            Trinity AI · En vivo
          </span>
        )}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Cerrar asistente Trinity' : 'Abrir asistente Trinity'}
          title="Trinity AI · En vivo"
          className="relative p-[2px] rounded-full overflow-hidden group cursor-pointer shadow-[0_0_24px_rgba(45,212,191,0.35)] hover:scale-105 active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[100%] animate-[spin_3s_linear_infinite]"
            style={{
              background:
                'conic-gradient(from 0deg, #2dd4bf, #06b6d4, #8b5cf6, #2dd4bf)',
            }}
          />
          <span className="relative z-10 w-12 h-12 rounded-full bg-[#0c1222] text-white flex items-center justify-center">
            {open ? (
              <X className="w-5 h-5 text-[#2dd4bf]" aria-hidden="true" />
            ) : (
              <TrinityLogoSvg size={26} />
            )}
          </span>
        </button>
      </div>
    </div>
  );
};
