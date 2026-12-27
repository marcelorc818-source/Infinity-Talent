import React from 'react';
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
        ? 'Catálogo de evaluaciones (19)'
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
    { label: 'Catálogo (19)', route: 'catalog', iconName: 'catalog' },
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

          <nav aria-label="Menú de organización" className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive =
                item.route === activeRoute && item.label !== 'Talent Shield';
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group flex items-center gap-3 min-h-[44px] px-2.5 rounded-lg font-label text-sm font-medium transition-colors text-left cursor-pointer ${
                    isActive
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-night-navy/90 hover:bg-white/10'
                  }`}
                >
                  <AnimatedBrandIcon
                    name={item.iconName}
                    size="xs"
                    surface="dark"
                    animated={isActive}
                  />
                  <span className="truncate">{item.label}</span>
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
                  <button
                    type="button"
                    onClick={() => onNavigate('dashboard')}
                    className="group inline-flex items-center gap-2 min-h-[38px] px-2.5 rounded-md border border-outline-subtle bg-surface text-on-surface hover:border-primary hover:text-primary transition-colors font-label text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <AnimatedBrandIcon name="home" size="xs" animated={false} />
                    <span>Inicio / Panel</span>
                  </button>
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
