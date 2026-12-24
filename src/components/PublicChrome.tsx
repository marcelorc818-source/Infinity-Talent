import React from 'react';
import { AppRoute } from '../types/infinity';
import { BrandMark } from './BrandMark';
import { AnimatedBrandIcon } from './AnimatedBrandIcon';

interface PublicHeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  showBanner?: boolean;
  bannerText?: string;
}

export const PublicHeader: React.FC<PublicHeaderProps> = ({
  currentRoute,
  onNavigate,
  showBanner = true,
  bannerText = 'Entorno de portafolio y demostración · Datos ficticios · No constituye una plataforma psicométrica comercial validada.',
}) => {
  return (
    <>
      {showBanner && (
        <div className="bg-night-navy text-on-night-navy py-2 px-4 text-center no-print">
          <p className="font-body text-xs sm:text-sm text-on-night-navy/90">{bannerText}</p>
        </div>
      )}
      <header className="bg-surface-card border-b border-outline-subtle sticky top-0 z-30 no-print">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4 sm:gap-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <BrandMark variant="light" width={38} height={22} animated />
            <span className="font-headline text-base sm:text-lg font-bold tracking-tight text-on-surface">
              Infinity Talent
            </span>
          </button>

          <nav
            aria-label="Navegación pública"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                currentRoute === 'catalog'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-on-surface hover:text-primary'
              }`}
            >
              Catálogo
            </button>
            <button
              type="button"
              onClick={() => onNavigate('profiles')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                currentRoute === 'profiles'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-on-surface hover:text-primary'
              }`}
            >
              Perfiles
            </button>
            <button
              type="button"
              onClick={() => onNavigate('future')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                currentRoute === 'future'
                  ? 'border-future text-future'
                  : 'border-transparent text-on-surface hover:text-future'
              }`}
            >
              Infinity Future
            </button>
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                currentRoute === 'privacy'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-on-surface hover:text-primary'
              }`}
            >
              Privacidad
            </button>
            <button
              type="button"
              onClick={() => onNavigate('participant')}
              className={`group inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                currentRoute === 'participant'
                  ? 'border-link text-link'
                  : 'border-transparent text-link hover:underline'
              }`}
            >
              <AnimatedBrandIcon name="code" size="xs" animated={false} />
              <span>Tengo un código</span>
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="inline-flex items-center justify-center min-h-[42px] px-4 sm:px-5 rounded-md bg-primary text-on-primary hover:bg-on-primary-container transition-colors font-label text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            >
              Iniciar sesión
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

interface PublicFooterProps {
  onNavigate: (route: AppRoute) => void;
}

export const PublicFooter: React.FC<PublicFooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-night-navy text-on-night-navy border-t border-luminous-teal/20 py-10 px-4 sm:px-6 no-print">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-6">
        <div className="flex flex-col md:flex-row items-start justify-between gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-headline text-base font-semibold text-on-night-navy">
              Infinity Talent by Novanty CR{' '}
              <span className="text-luminous-teal font-medium">· Por Andrey Rodríguez</span>
            </span>
            <span className="font-body text-sm text-on-night-navy/75">
              Diseñado en Costa Rica · © 2026 Novanty CR.
            </span>
          </div>

          <nav aria-label="Enlaces legales y metodología" className="flex flex-wrap gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="font-body text-sm text-on-night-navy/90 hover:text-luminous-teal py-1 cursor-pointer"
            >
              Política de privacidad
            </button>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="font-body text-sm text-on-night-navy/90 hover:text-luminous-teal py-1 cursor-pointer"
            >
              Metodología de evaluación
            </button>
            <button
              type="button"
              onClick={() => onNavigate('results')}
              className="font-body text-sm text-on-night-navy/90 hover:text-luminous-teal py-1 cursor-pointer"
            >
              Infinity Talent Shield
            </button>
            <button
              type="button"
              onClick={() => onNavigate('brand')}
              className="font-body text-sm text-on-night-navy/90 hover:text-luminous-teal py-1 cursor-pointer"
            >
              Identidad de marca
            </button>
          </nav>
        </div>

        <div className="pt-4 border-t border-luminous-teal/20 flex items-start sm:items-center gap-3">
          <AnimatedBrandIcon name="shield" size="xs" surface="dark" />
          <p className="font-body text-sm text-on-night-navy/80">
            Diseñado bajo principios de privacidad y protección de datos personales, tomando como referencia la Ley N.° 8968 de Costa Rica.
          </p>
        </div>
      </div>
    </footer>
  );
};
