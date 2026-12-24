import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Send, X } from 'lucide-react';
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
    action: { label: 'Explorar catálogo (19 módulos)', route: 'catalog' },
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

  const handleSend = (rawText: string) => {
    const text = rawText.trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
    };
    const replyData = buildGuidedReply(text, profiles);
    const botMsg: ChatMessage = {
      id: `t-${Date.now() + 1}`,
      sender: 'trinity',
      ...replyData,
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const bottomOffsetClass = hasBottomMobileNav
    ? 'bottom-20 lg:bottom-6'
    : 'bottom-5 sm:bottom-6';

  return (
    <div
      className={`fixed right-4 sm:right-6 ${bottomOffsetClass} z-40 flex flex-col items-end gap-3 no-print`}
    >
      {/* Compact Guided AI Chat Panel */}
      {open && (
        <section
          role="dialog"
          aria-label="Asistente Trinity de Infinity Talent"
          className="w-[350px] sm:w-[376px] max-w-[calc(100vw-2rem)] max-h-[min(540px,calc(100vh-7rem))] bg-surface-card border border-outline-subtle rounded-2xl shadow-xl flex flex-col overflow-hidden anim-enter"
        >
          {/* Header */}
          <div className="bg-night-navy text-on-night-navy px-4 py-3.5 flex items-center justify-between gap-3 border-b border-luminous-teal/25 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-white/10 border border-luminous-teal/40 flex items-center justify-center shrink-0">
                <TrinityLogoSvg size={22} />
              </div>
              <div className="min-w-0">
                <h2 className="font-headline text-sm font-bold text-white leading-tight">
                  Trinity
                </h2>
                <p className="font-body text-[11px] text-luminous-teal truncate">
                  Asistente guía · Modo demostración
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar asistente Trinity"
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-teal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            aria-live="polite"
            className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 bg-surface/60"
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

      {/* Discreet Circular Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Cerrar asistente Trinity' : 'Abrir asistente Trinity'}
        title="Trinity · Asistente guía"
        className="w-13 h-13 rounded-full bg-night-navy hover:bg-[#132645] text-white border border-luminous-teal/55 shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        {open ? (
          <X className="w-5 h-5 text-luminous-teal" aria-hidden="true" />
        ) : (
          <TrinityLogoSvg size={26} />
        )}
      </button>
    </div>
  );
};
