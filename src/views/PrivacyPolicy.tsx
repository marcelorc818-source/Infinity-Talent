import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { AppRoute } from '../types/infinity';
import { PublicFooter, PublicHeader } from '../components/PublicChrome';
import { AnimatedBrandIcon } from '../components/AnimatedBrandIcon';

interface PrivacyPolicyProps {
  onNavigate: (route: AppRoute) => void;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <PublicHeader
        currentRoute="privacy"
        onNavigate={onNavigate}
        bannerText="Plataforma en desarrollo · Entorno de demostración con datos sintéticos (sin sellos de certificación legal)"
      />

      <main className="flex-1 max-w-[1000px] w-full mx-auto px-4 sm:px-6 py-10 lg:py-14 flex flex-col gap-8 anim-enter">
        <section className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-text-secondary">
            <span className="inline-flex items-center gap-2 text-shield">
              <AnimatedBrandIcon name="privacy" size="xs" animated={false} />
              Transparencia y protección de datos
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-warning">Plataforma en desarrollo</span>
          </div>
          <h1 className="font-headline text-2xl sm:text-[34px] sm:leading-[42px] font-bold tracking-[-0.5px] text-on-surface">
            Política de Privacidad y Protección de Datos Personales
          </h1>
          <p className="font-body text-base leading-7 text-text-secondary max-w-[70ch]">
            Diseñado bajo principios de privacidad y protección de datos personales, tomando como referencia la Ley N.° 8968 de Costa Rica. Esta documentación describe los criterios de diseño mientras la plataforma se encuentra en fase de desarrollo y demostración.
          </p>
        </section>

        <section className="group bg-[#0d1926]/80 border border-teal-400/25 rounded-2xl p-5 flex items-start gap-3.5 backdrop-blur-md">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-600 border-t border-white/35 shadow-lg shadow-teal-500/25 flex items-center justify-center shrink-0">
            <AnimatedBrandIcon name="info" size="xs" animated={false} />
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="font-title text-base font-semibold text-teal-300">
              Plataforma en evolución continua · Modo demostración
            </h2>
            <p className="font-body text-sm leading-6 text-slate-300">
              Infinity Talent by Novanty CR se actualiza constantemente para incorporar nuevas funcionalidades y mejoras de experiencia. Este entorno opera con datos ficticios de demostración para que explores la plataforma con total tranquilidad.
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="group bg-surface-card border border-outline-subtle rounded-xl p-6 flex flex-col gap-3">
            <div className="flex items-center gap-3 text-primary">
              <AnimatedBrandIcon name="privacy" size="sm" delay="0s" />
              <h2 className="font-title text-lg font-semibold text-on-surface">
                1. Principios y referencia Ley N.° 8968
              </h2>
            </div>
            <p className="font-body text-sm leading-6 text-text-secondary">
              La arquitectura de datos toma como referencia los principios de autodeterminación informativa, consentimiento informado, calidad y minimización contemplados en la Ley N.° 8968 (Protección de la Persona frente al Tratamiento de sus Datos Personales de Costa Rica).
            </p>
            <ul className="list-disc pl-5 font-body text-sm leading-6 text-text-secondary space-y-1">
              <li>Recolección mínima: no se solicita documento de identidad, cámara, micrófono ni geolocalización.</li>
              <li>Derechos previstos: acceso, rectificación, actualización y supresión ante la organización responsable.</li>
            </ul>
          </article>

          <article className="group bg-surface-card border border-outline-subtle rounded-xl p-6 flex flex-col gap-3">
            <div className="flex items-center gap-3 text-primary">
              <AnimatedBrandIcon name="concept" size="sm" delay="0.35s" />
              <h2 className="font-title text-lg font-semibold text-on-surface">
                2. Finalidad del tratamiento
              </h2>
            </div>
            <p className="font-body text-sm leading-6 text-text-secondary">
              La información generada en las evaluaciones se orienta exclusivamente a describir competencias observables, apoyar conversaciones formativas y construir planes de desarrollo profesional.
            </p>
            <ul className="list-disc pl-5 font-body text-sm leading-6 text-text-secondary space-y-1">
              <li>No se utilizan datos para decisiones automatizadas sin revisión humana.</li>
              <li>No se emiten rankings de candidatos ni etiquetas binarias de «apto / no apto».</li>
            </ul>
          </article>

          <article className="group bg-surface-card border border-outline-subtle rounded-xl p-6 flex flex-col gap-3">
            <div className="flex items-center gap-3 text-link">
              <AnimatedBrandIcon name="admin" tone="blue" size="sm" delay="0.7s" />
              <h2 className="font-title text-lg font-semibold text-on-surface">
                3. Acceso autorizado a los resultados
              </h2>
            </div>
            <p className="font-body text-sm leading-6 text-text-secondary">
              Los informes descriptivos y registros de sesión solo deben ser consultados por usuarios autorizados dentro de la organización evaluadora y por la persona participante cuando la modalidad formativa así lo contemple.
            </p>
          </article>

          <article className="group bg-surface-card border border-outline-subtle rounded-xl p-6 flex flex-col gap-3">
            <div className="flex items-center gap-3 text-shield">
              <AnimatedBrandIcon name="shield" size="sm" delay="1.05s" />
              <h2 className="font-title text-lg font-semibold text-on-surface">
                4. Términos de uso e Infinity Talent Shield
              </h2>
            </div>
            <p className="font-body text-sm leading-6 text-text-secondary">
              Infinity Talent Shield documenta condiciones técnicas de la sesión (pausas, interrupciones y modalidad de IA autorizada) para facilitar una revisión contextual humana justa, nunca como detector infalible de fraude.
            </p>
          </article>
        </section>

        <div className="flex justify-start">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="min-h-[44px] px-5 rounded-md border border-outline bg-surface-card text-on-surface hover:border-primary inline-flex items-center gap-2 font-label text-sm font-medium cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Volver a la portada
          </button>
        </div>
      </main>

      <PublicFooter onNavigate={onNavigate} />
    </div>
  );
};
