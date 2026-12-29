import React, { useEffect, useState } from 'react';
import { HomePanelButton } from './HomePanelButton';
import { Moon, Sun } from 'lucide-react';
import {
  ChevronRight,
  LogOut,
  Plus,
  Search,
} from 'lucide-react';
import { AppRoute } from '../types/infinity';
import { BrandMark } from './BrandMark';
import { AnimatedBrandIcon, BrandIconName } from './AnimatedBrandIcon';
import heroTeamImg from '../assets/images/hero_latam_team_1797896594074.jpg';

interface OrgShellProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  searchPlaceholder?: string;
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
  profileCount?: number;
  sectionLabel?: string;
  children: React.ReactNode;
}

function getSidebarTheme(label: string, route: AppRoute): {
  conic: string;
  cube: string;
  activeBg: string;
  hoverBorder: string;
  shadow: string;
} {
  if (label === 'Talent Shield') {
    return {
      conic: 'conic-gradient(from 0deg, #10b981, #34d399, #6ee7b7, #10b981)',
      cube: 'bg-gradient-to-br from-emerald-400 to-green-600 shadow-emerald-500/35',
      activeBg: 'bg-gradient-to-r from-[#0a241c] via-[#0d2d22] to-[#0f3528]',
      hoverBorder: 'hover:border-emerald-400/50',
      shadow: 'shadow-lg shadow-emerald-500/20',
    };
  }
  switch (route) {
    case 'dashboard':
      return {
        conic: 'conic-gradient(from 0deg, #2dd4bf, #06b6d4, #67e8f9, #2dd4bf)',
        cube: 'bg-gradient-to-br from-teal-300 to-cyan-600 shadow-teal-500/35',
        activeBg: 'bg-gradient-to-r from-[#0b2229] via-[#0d2a35] to-[#10303d]',
        hoverBorder: 'hover:border-teal-400/50',
        shadow: 'shadow-lg shadow-teal-500/20',
      };
    case 'catalog':
      return {
        conic: 'conic-gradient(from 0deg, #3b82f6, #6366f1, #818cf8, #3b82f6)',
        cube: 'bg-gradient-to-br from-blue-400 to-indigo-600 shadow-blue-500/35',
        activeBg: 'bg-gradient-to-r from-[#0e1a36] via-[#122044] to-[#182752]',
        hoverBorder: 'hover:border-blue-400/50',
        shadow: 'shadow-lg shadow-blue-500/20',
      };
    case 'profiles':
      return {
        conic: 'conic-gradient(from 0deg, #0ea5e9, #38bdf8, #7dd3fc, #0ea5e9)',
        cube: 'bg-gradient-to-br from-sky-300 to-blue-600 shadow-sky-500/35',
        activeBg: 'bg-gradient-to-r from-[#0b1f33] via-[#0f2942] to-[#143352]',
        hoverBorder: 'hover:border-sky-400/50',
        shadow: 'shadow-lg shadow-sky-500/20',
      };
    case 'future':
      return {
        conic: 'conic-gradient(from 0deg, #8b5cf6, #d946ef, #c084fc, #8b5cf6)',
        cube: 'bg-gradient-to-br from-violet-400 to-fuchsia-600 shadow-violet-500/35',
        activeBg: 'bg-gradient-to-r from-[#1c1033] via-[#261447] to-[#311859]',
        hoverBorder: 'hover:border-violet-400/50',
        shadow: 'shadow-lg shadow-violet-500/20',
      };
    case 'wizard':
      return {
        conic: 'conic-gradient(from 0deg, #f59e0b, #fb923c, #fbbf24, #f59e0b)',
        cube: 'bg-gradient-to-br from-amber-300 to-orange-600 shadow-amber-500/35',
        activeBg: 'bg-gradient-to-r from-[#291a0a] via-[#36220c] to-[#422a0e]',
        hoverBorder: 'hover:border-amber-400/50',
        shadow: 'shadow-lg shadow-amber-500/20',
      };
    case 'results':
      return {
        conic: 'conic-gradient(from 0deg, #10b981, #2dd4bf, #34d399, #10b981)',
        cube: 'bg-gradient-to-br from-emerald-300 to-teal-600 shadow-emerald-500/35',
        activeBg: 'bg-gradient-to-r from-[#0a231e] via-[#0d2d28] to-[#103832]',
        hoverBorder: 'hover:border-emerald-400/50',
        shadow: 'shadow-lg shadow-emerald-500/20',
      };
    default:
      return {
        conic: 'conic-gradient(from 0deg, #6366f1, #818cf8, #a5b4fc, #6366f1)',
        cube: 'bg-gradient-to-br from-indigo-400 to-slate-700 shadow-indigo-500/35',
        activeBg: 'bg-gradient-to-r from-[#131733] via-[#191f45] to-[#202757]',
        hoverBorder: 'hover:border-indigo-400/50',
        shadow: 'shadow-lg shadow-indigo-500/20',
      };
  }
}

export const OrgShell: React.FC<OrgShellProps> = ({
  activeRoute,
  onNavigate,
  searchValue = '',
  onSearchChange,
  searchPlaceholder = 'Buscar batería, perfil o código...',
  primaryActionLabel = 'Nueva batería',
  onPrimaryAction,
  profileCount = 30,
  sectionLabel,
  children,
}) => {
  const resolvedSection =
    sectionLabel ||
    (activeRoute === 'profiles'
      ? `Perfiles de puesto (${profileCount})`
      : activeRoute === 'catalog'
        ? 'Catálogo de evaluaciones (21)'
        : activeRoute === 'future'
          ? 'Infinity Future · 2035–2040'
          : activeRoute === 'wizard'
            ? 'Configurar nueva batería'
            : activeRoute === 'results'
              ? 'Resultados e informes'
              : 'Inicio / Panel');

  const navItems: {
    label: string;
    route: AppRoute;
    iconName: BrandIconName;
  }[] = [
    { label: 'Inicio', route: 'dashboard', iconName: 'home' },
    { label: 'Catálogo (21)', route: 'catalog', iconName: 'catalog' },
    { label: `Perfiles (${profileCount})`, route: 'profiles', iconName: 'profiles' },
    { label: 'Infinity Future', route: 'future', iconName: 'future' },
    { label: 'Baterías e invitaciones', route: 'wizard', iconName: 'wizard' },
    { label: 'Resultados e informes', route: 'results', iconName: 'analytics' },
    { label: 'Talent Shield', route: 'results', iconName: 'shield' },
    { label: 'Roles y privacidad', route: 'privacy', iconName: 'privacy' },
  ];

  const mobileTabs: {
    label: string;
    route: AppRoute;
    iconName: BrandIconName;
  }[] = [
    { label: 'Inicio', route: 'dashboard', iconName: 'home' },
    { label: 'Catálogo', route: 'catalog', iconName: 'catalog' },
    { label: 'Perfiles', route: 'profiles', iconName: 'profiles' },
    { label: 'Baterías', route: 'wizard', iconName: 'wizard' },
    { label: 'Resultados', route: 'results', iconName: 'analytics' },
  ];

  const [isLightMode, setIsLightMode] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('light')
  );

  useEffect(() => {
    const sync = () => {
      setIsLightMode(document.documentElement.classList.contains('light'));
    };
    window.addEventListener('infinity-theme-changed', sync);
    return () => window.removeEventListener('infinity-theme-changed', sync);
  }, []);

  const toggleTheme = () => {
    window.dispatchEvent(new CustomEvent('infinity-toggle-theme'));
  };

  return (
    <div className="relative min-h-screen w-full flex bg-surface text-on-surface overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-30 bg-cover bg-center z-0"
        style={{ backgroundImage: `url(${heroTeamImg})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#0b0e14]/80 via-[#0b0e14]/85 to-[#0b0e14]/95 z-0"
      />
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-night-navy text-on-night-navy min-h-screen flex-col justify-between p-4 shrink-0 sticky top-0 h-screen no-print">
        <div className="flex flex-col gap-6">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 px-2 py-1 text-left rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-teal cursor-pointer"
          >
            <BrandMark variant="dark" width={36} height={21} animated />
            <span className="font-headline text-base font-bold text-on-night-navy">
              Infinity Talent
            </span>
          </button>

          <nav aria-label="Menú de organización" className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive =
                item.route === activeRoute && item.label !== 'Talent Shield';
              const theme = getSidebarTheme(item.label, item.route);
              const [isLightMode, setIsLightMode] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('light')
  );

  useEffect(() => {
    const sync = () => {
      setIsLightMode(document.documentElement.classList.contains('light'));
    };
    window.addEventListener('infinity-theme-changed', sync);
    return () => window.removeEventListener('infinity-theme-changed', sync);
  }, []);

  const toggleTheme = () => {
    window.dispatchEvent(new CustomEvent('infinity-toggle-theme'));
  };

  return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative overflow-hidden rounded-xl transition-all duration-300 text-left cursor-pointer ${
                    isActive
                      ? `p-[1.5px] ${theme.shadow}`
                      : `border border-white/10 bg-white/[0.03] ${theme.hoverBorder} hover:bg-white/[0.06]`
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-[100%] animate-[spin_4s_linear_infinite]"
                      style={{ background: theme.conic }}
                    />
                  )}
                  <span
                    className={`relative z-10 flex items-center gap-3 min-h-[42px] px-2.5 py-1.5 rounded-[10.5px] overflow-hidden font-label text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? `${theme.activeBg} text-white font-semibold`
                        : 'text-slate-200 group-hover:text-white group-hover:translate-x-0.5'
                    }`}
                  >
                    {!isActive && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12"
                      />
                    )}
                    <span
                      className={`relative z-10 w-7 h-7 rounded-lg ${theme.cube} border-t border-white/40 shadow-md flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
                    >
                      <AnimatedBrandIcon
                        name={item.iconName}
                        size="xs"
                        surface="dark"
                        animated={isActive}
                      />
                    </span>
                    <span className="relative z-10 truncate">{item.label}</span>
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-3">
          <div className="p-3.5 rounded-lg bg-white/10 flex flex-col gap-1">
            <span className="font-label text-xs font-semibold text-luminous-teal">
              Modo demostración
            </span>
            <p className="font-body text-xs leading-5 text-on-night-navy/80">
              Datos ficticios guardados en este navegador. Las invitaciones no se envían externamente.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 px-3 min-h-[40px] rounded-md text-xs font-medium text-on-night-navy/75 hover:text-on-night-navy hover:bg-white/5 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Salir a portada pública
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0 w-full pb-20 lg:pb-0">
        {/* Topbar */}
        <header className="bg-surface-card border-b border-outline-subtle min-h-[70px] py-2.5 px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-20 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="lg:hidden flex items-center shrink-0 cursor-pointer"
              aria-label="Ir a Inicio / Panel"
            >
              <BrandMark variant="light" width={30} height={18} animated />
            </button>

            {/* Homologous Breadcrumb Navigation */}
            <nav aria-label="Ubicación actual" className="flex items-center gap-1.5 text-sm min-w-0">
              {activeRoute === 'dashboard' ? (
                <span className="inline-flex items-center gap-2 font-headline font-semibold text-on-surface whitespace-nowrap">
                  <AnimatedBrandIcon name="home" size="xs" animated={false} />
                  <span>Inicio / Panel</span>
                </span>
              ) : (
                <>
                  <HomePanelButton onClick={() => onNavigate('dashboard')} />
                  <ChevronRight className="w-4 h-4 text-outline shrink-0" aria-hidden="true" />
                  <span className="font-headline text-sm sm:text-base font-bold text-on-surface truncate">
                    {resolvedSection}
                  </span>
                </>
              )}
            </nav>
          </div>

          <div className="flex flex-wrap items-center gap-3 flex-1 justify-end min-w-[220px]">
            {onSearchChange && (
              <div className="relative flex-1 min-w-[180px] max-w-xs">
                <Search
                  className="w-4 h-4 text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchValue}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={searchPlaceholder}
                  aria-label={searchPlaceholder}
                  className="w-full min-h-[40px] pl-10 pr-3 rounded-md border border-outline bg-surface text-on-surface font-body text-sm focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                />
              </div>
            )}
            <span className="hidden xl:inline font-body text-xs text-text-secondary whitespace-nowrap">
              Organización Demo · Propietario
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isLightMode ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
              title={isLightMode ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
              className="w-10 h-10 rounded-lg border border-outline-subtle bg-surface-card text-on-surface hover:border-teal-400/50 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              {isLightMode ? <Moon className="w-4 h-4 text-indigo-500" /> : <Sun className="w-4 h-4 text-amber-300" />}
            </button>
            <button
              type="button"
              onClick={() =>
                onPrimaryAction ? onPrimaryAction() : onNavigate('wizard')
              }
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-md bg-primary text-on-primary hover:bg-on-primary-container transition-colors font-label text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{primaryActionLabel}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 w-full px-4 sm:px-6 py-6 anim-enter">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Navegación principal móvil"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface-card border-t border-outline-subtle h-16 px-1 grid grid-cols-5 items-center no-print"
      >
        {mobileTabs.map((tab) => {
          const isActive = tab.route === activeRoute;
          const [isLightMode, setIsLightMode] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('light')
  );

  useEffect(() => {
    const sync = () => {
      setIsLightMode(document.documentElement.classList.contains('light'));
    };
    window.addEventListener('infinity-theme-changed', sync);
    return () => window.removeEventListener('infinity-theme-changed', sync);
  }, []);

  const toggleTheme = () => {
    window.dispatchEvent(new CustomEvent('infinity-toggle-theme'));
  };

  return (
            <button
              key={tab.route}
              type="button"
              onClick={() => onNavigate(tab.route)}
              aria-current={isActive ? 'page' : undefined}
              className={`group flex flex-col items-center justify-center gap-0.5 min-h-[44px] cursor-pointer ${
                isActive ? 'text-primary font-semibold' : 'text-text-secondary'
              }`}
            >
              <AnimatedBrandIcon
                name={tab.iconName}
                size="xs"
                animated={false}
                className={isActive ? 'ring-2 ring-primary/30' : 'opacity-80'}
              />
              <span className="font-label text-[11px] font-medium truncate max-w-full">
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
