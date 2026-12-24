import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { AppRoute } from '../types/infinity';
import { BrandMark, Sphere3DEmblem } from '../components/BrandMark';
import { AnimatedBrandIcon } from '../components/AnimatedBrandIcon';

interface AuthLoginProps {
  onNavigate: (route: AppRoute) => void;
  onLoginSuccess: () => void;
}

type AuthTab = 'login' | 'mfa' | 'recover' | 'expired';

export const AuthLogin: React.FC<AuthLoginProps> = ({
  onNavigate,
  onLoginSuccess,
}) => {
  const [tab, setTab] = useState<AuthTab>('login');
  const [email, setEmail] = useState('coordinacion@organizacion-demo.cr');
  const [password, setPassword] = useState('demo-seguro-2026');
  const [showPwd, setShowPwd] = useState(false);
  const [totp, setTotp] = useState('482 910');
  const [recoverEmail, setRecoverEmail] = useState('');
  const [recoverSent, setRecoverSent] = useState(false);
  const [mfaError, setMfaError] = useState('');

  const handleVerifyMfa = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = totp.replace(/\s+/g, '');
    if (digits.length !== 6) {
      setMfaError('Ingresa un código de 6 dígitos para continuar en demostración.');
      return;
    }
    setMfaError('');
    onLoginSuccess();
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col justify-center items-center p-4 sm:p-6">
      <div className="w-full max-w-4xl flex flex-col gap-4 anim-enter">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="self-start inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-primary cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a la portada
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Card */}
          <main className="lg:col-span-7 bg-surface-card border border-outline-subtle rounded-2xl p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <BrandMark variant="light" width={34} height={20} animated />
                <span className="font-headline text-base font-bold text-on-surface">
                  Infinity Talent
                </span>
              </div>
              <span className="font-label text-xs font-medium text-warning">
                Entorno demo
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Flujos de acceso"
              className="flex flex-wrap gap-1 p-1 bg-surface rounded-lg border border-outline-subtle"
            >
              {(
                [
                  ['login', 'Acceso'],
                  ['mfa', 'MFA TOTP'],
                  ['recover', 'Recuperar'],
                  ['expired', 'Enlace expirado'],
                ] as [AuthTab, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  onClick={() => {
                    setTab(id);
                    setMfaError('');
                    setRecoverSent(false);
                  }}
                  className={`flex-1 min-w-[90px] min-h-[38px] px-3 rounded-md font-label text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    tab === id
                      ? 'bg-surface-card text-primary shadow-sm border border-outline-subtle'
                      : 'text-text-secondary hover:text-on-surface'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {tab === 'login' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setTab('mfa');
                }}
                className="flex flex-col gap-4"
              >
                <div className="flex items-center gap-3">
                  <AnimatedBrandIcon name="admin" size="sm" />
                  <h1 className="font-headline text-2xl font-bold text-on-surface">
                    Acceso a organización
                  </h1>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-medium text-on-surface">
                    Correo electrónico
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="username"
                    placeholder="nombre@organizacion-demo.cr"
                    className="min-h-[44px] px-3.5 rounded-md border border-outline bg-surface-card font-body text-sm focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-medium text-on-surface">
                    Contraseña
                  </span>
                  <div className="relative flex items-center">
                    <input
                      type={showPwd ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                      placeholder="Frase de contraseña"
                      className="w-full min-h-[44px] pl-3.5 pr-11 rounded-md border border-outline bg-surface-card font-body text-sm focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPwd((v) => !v)}
                      aria-label={showPwd ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                      className="absolute right-1.5 w-9 h-9 rounded-md flex items-center justify-center text-text-secondary hover:bg-surface cursor-pointer"
                    >
                      {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </label>
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setTab('recover')}
                    className="min-h-[38px] text-link font-label text-sm font-medium hover:underline cursor-pointer"
                  >
                    ¿Olvidaste tu contraseña?
                  </button>
                </div>
                <button
                  type="submit"
                  className="min-h-[46px] w-full rounded-md bg-primary text-on-primary hover:bg-on-primary-container transition-colors font-label text-[15px] font-semibold cursor-pointer"
                >
                  Continuar (demo)
                </button>
              </form>
            )}

            {tab === 'mfa' && (
              <form onSubmit={handleVerifyMfa} className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <AnimatedBrandIcon name="shield" size="sm" />
                  <h2 className="font-headline text-2xl font-bold text-on-surface">
                    Verificación en dos pasos (TOTP)
                  </h2>
                </div>
                <p className="font-body text-sm text-text-secondary">
                  Ingresa el código de 6 dígitos de tu aplicación autenticadora para acceder al panel de Organización Demo.
                </p>
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  value={totp}
                  onChange={(e) => setTotp(e.target.value)}
                  placeholder="000 000"
                  aria-label="Código de verificación de 6 dígitos"
                  className="min-h-[52px] px-4 rounded-md border border-outline font-code text-2xl font-semibold text-center tracking-widest tabular-nums focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                />
                {mfaError && (
                  <p role="alert" className="text-sm text-error font-medium">
                    {mfaError}
                  </p>
                )}
                <button
                  type="submit"
                  className="min-h-[46px] w-full rounded-md bg-primary text-on-primary hover:bg-on-primary-container transition-colors font-label text-[15px] font-semibold cursor-pointer"
                >
                  Verificar e ingresar
                </button>
              </form>
            )}

            {tab === 'recover' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setRecoverSent(true);
                }}
                className="flex flex-col gap-4"
              >
                <div className="flex items-center gap-3">
                  <AnimatedBrandIcon name="mail" size="sm" />
                  <h2 className="font-headline text-2xl font-bold text-on-surface">
                    Recuperar contraseña
                  </h2>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-medium text-on-surface">
                    Correo electrónico
                  </span>
                  <input
                    type="email"
                    required
                    value={recoverEmail}
                    onChange={(e) => setRecoverEmail(e.target.value)}
                    placeholder="nombre@organizacion-demo.cr"
                    className="min-h-[44px] px-3.5 rounded-md border border-outline bg-surface-card font-body text-sm focus:border-primary focus:outline-none"
                  />
                </label>
                <div className="p-4 rounded-lg bg-link-container text-on-link-container font-body text-sm leading-6">
                  {recoverSent
                    ? 'Solicitud simulada: si el correo estuviera registrado, recibirías un enlace temporal de un solo uso válido por 15–30 minutos.'
                    : 'Mensaje neutro: si el correo está registrado, se enviaría un enlace temporal de un solo uso (15–30 min). En modo demostración no se envían correos reales.'}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setTab('login')}
                    className="min-h-[44px] rounded-md border border-outline text-on-surface font-label text-sm font-medium hover:bg-surface cursor-pointer"
                  >
                    Volver al acceso
                  </button>
                  <button
                    type="submit"
                    className="min-h-[44px] rounded-md bg-primary text-on-primary font-label text-sm font-semibold hover:bg-on-primary-container cursor-pointer"
                  >
                    Enviar solicitud
                  </button>
                </div>
              </form>
            )}

            {tab === 'expired' && (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <AnimatedBrandIcon name="clock" tone="amber" size="sm" />
                  <h2 className="font-headline text-2xl font-bold text-error">
                    El enlace temporal expiró
                  </h2>
                </div>
                <p className="font-body text-sm leading-6 text-text-secondary">
                  Por seguridad, los enlaces de recuperación caducan tras un solo uso o al cumplirse el plazo. Solicita uno nuevo para restablecer tu acceso.
                </p>
                <button
                  type="button"
                  onClick={() => setTab('recover')}
                  className="min-h-[46px] w-full rounded-md bg-primary text-on-primary font-label text-[15px] font-semibold hover:bg-on-primary-container cursor-pointer"
                >
                  Solicitar nuevo enlace
                </button>
              </div>
            )}
          </main>

          {/* Security handoff panel */}
          <aside className="lg:col-span-5 bg-night-navy text-on-night-navy rounded-2xl p-6 flex flex-col gap-5 border border-luminous-teal/20">
            <div className="flex items-center gap-4 pb-4 border-b border-luminous-teal/20">
              <Sphere3DEmblem size="md" />
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="font-headline text-base font-bold text-on-night-navy">
                  Infinity Talent by Novanty CR
                </span>
                <span className="font-body text-sm text-luminous-teal">
                  Por Andrey Rodríguez
                </span>
                <span className="font-body text-xs text-on-night-navy/75">
                  Respaldo estático y reducción de movimiento activos.
                </span>
              </div>
            </div>

            <h2 className="font-headline text-lg font-semibold text-luminous-teal">
              Principios de seguridad de acceso
            </h2>
            <ul className="flex flex-col gap-2.5 text-sm leading-6 text-on-night-navy/85">
              <li>Autenticación administrada con hash adaptativo con sal y sin credenciales expuestas en cliente.</li>
              <li>Sesiones opacas seguras (<code className="font-code text-xs text-luminous-teal">HttpOnly; Secure; SameSite=Lax</code>) en despliegue productivo.</li>
              <li>Aislamiento multiempresa por organización y validación estricta de entradas en servidor.</li>
              <li>Protección frente a abuso con límite de intentos en inicio de sesión, recuperación y códigos de acceso.</li>
            </ul>
          </aside>
        </div>
      </div>
    </div>
  );
};
