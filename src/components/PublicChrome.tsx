import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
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
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleOverlayNavigate = (route: AppRoute) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {showBanner && (
        <div className="bg-night-navy text-on-night-navy py-2 px-4 text-center no-print">
          <p className="font-body text-xs sm:text-sm text-on-night-navy/90">{bannerText}</p>
        </div>
      )}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 no-print ${
          scrolled
            ? 'bg-paper-white/80 backdrop-blur-md border-b border-[rgba(23,25,28,0.06)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-[76px] flex items-center justify-between gap-4 sm:gap-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-black cursor-pointer"
          >
            <BrandMark variant="light" width={36} height={20} animated />
            <span className="font-sans text-base sm:text-[17px] font-medium tracking-tight text-ink-black">
              Infinity Talent
            </span>
          </button>

          <nav
            aria-label="Navegación pública"
            className="hidden md:flex items-center gap-7 text-sm font-normal"
          >
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                currentRoute === 'catalog'
                  ? 'text-ink-black font-medium underline underline-offset-4'
                  : 'text-slate-gray hover:text-ink-black'
              }`}
            >
              Catálogo
            </button>
            <button
              type="button"
              onClick={() => onNavigate('profiles')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                currentRoute === 'profiles'
                  ? 'text-ink-black font-medium underline underline-offset-4'
                  : 'text-slate-gray hover:text-ink-black'
              }`}
            >
              Perfiles
            </button>
            <button
              type="button"
              onClick={() => onNavigate('future')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                currentRoute === 'future'
                  ? 'text-ink-black font-medium underline underline-offset-4'
                  : 'text-slate-gray hover:text-ink-black'
              }`}
            >
              Infinity Future
            </button>
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                currentRoute === 'privacy'
                  ? 'text-ink-black font-medium underline underline-offset-4'
                  : 'text-slate-gray hover:text-ink-black'
              }`}
            >
              Privacidad
            </button>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('participant')}
              className="inline-flex items-center justify-center min-h-[40px] px-4 sm:px-5 rounded-full border border-ink-black bg-transparent text-ink-black hover:bg-mist-gray active:scale-[0.98] transition-all duration-200 font-sans text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              Tengo un código
            </button>
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="inline-flex items-center justify-center min-h-[40px] px-4 sm:px-5 rounded-full bg-ink-black text-paper-white hover:opacity-90 active:scale-[0.98] transition-all duration-200 font-sans text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              Iniciar sesión
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-black/15 bg-paper-white/80 text-ink-black hover:bg-mist-gray active:scale-[0.98] transition-all duration-200 shrink-0 cursor-pointer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Panel flotante oscuro translúcido */}
        <div
          className={`max-w-[1200px] mx-auto px-4 sm:px-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            menuOpen
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 -translate-y-2 pointer-events-none h-0 overflow-hidden'
          }`}
        >
          <div className="relative overflow-hidden mt-2 mb-4 rounded-[24px] bg-[#17191C]/90 backdrop-blur-xl border border-white/10 p-8 sm:p-10 text-white shadow-[0_24px_60px_-15px_rgba(0,0,0,0.35)]">
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              {/* Izquierda: enlaces grandes en blanco */}
              <nav aria-label="Menú extendido" className="md:col-span-7 flex flex-col gap-3">
                {[
                  { label: 'Inicio', route: 'home' as AppRoute },
                  { label: 'Catálogo', route: 'catalog' as AppRoute },
                  { label: 'Perfiles', route: 'profiles' as AppRoute },
                  { label: 'Infinity Future', route: 'future' as AppRoute },
                  { label: 'Privacidad', route: 'privacy' as AppRoute },
                ].map((item) => (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleOverlayNavigate(item.route)}
                    className="text-left font-serif font-normal text-2xl sm:text-3xl text-white/90 hover:text-white hover:translate-x-2 transition-all duration-200 cursor-pointer w-fit"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              {/* Derecha: información de contacto y enlaces discretos */}
              <div className="md:col-span-5 flex flex-col justify-between gap-6 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
                <div className="space-y-2">
                  <p className="font-sans text-xs uppercase tracking-[0.14em] text-white/50">
                    Contacto & Soporte
                  </p>
                  <p className="font-sans text-sm text-white/85">
                    San José, Costa Rica · LATAM
                  </p>
                  <p className="font-sans text-sm text-white/65">
                    contacto@infinitytalent.demo
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 font-sans text-xs text-white/60">
                  <button
                    type="button"
                    onClick={() => handleOverlayNavigate('participant')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Portal Participante
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOverlayNavigate('login')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Panel Organizacional
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOverlayNavigate('privacy')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Ley N.° 8968
                  </button>
                </div>
              </div>
            </div>

            {/* Fondo inferior sutil y difuminado */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none font-serif text-[72px] sm:text-[110px] leading-none text-white/[0.04] blur-[1px] text-right mt-4 -mb-6"
            >
              Infinity
            </div>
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
