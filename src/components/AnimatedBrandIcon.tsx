import React, { useId } from 'react';

export type BrandIconName =
  // 19 Catalog Modules
  | 'P01'
  | 'P02'
  | 'P03'
  | 'P04'
  | 'P05'
  | 'P06'
  | 'P07'
  | 'C01'
  | 'C02'
  | 'C03'
  | 'C04'
  | 'C05'
  | 'W01'
  | 'W02'
  | 'W03'
  | 'W04'
  | 'W05'
  | 'F01'
  | 'F02'
  // 4 Pillars & Platform Views
  | 'assess'
  | 'analytics'
  | 'future'
  | 'shield'
  | 'home'
  | 'catalog'
  | 'profiles'
  | 'wizard'
  | 'admin'
  | 'code'
  | 'mail'
  | 'clock'
  | 'check'
  | 'review'
  | 'info'
  | 'flask'
  | 'concept'
  | 'difference'
  | 'structure'
  | 'types'
  | 'alignment'
  | 'adapt'
  | 'privacy'
  | 'help'
  | 'print'
  | 'settings'
  | 'team'
  | 'eyeOff'
  | 'eco'
  | 'cyber';

export type BrandIconTone =
  | 'teal'
  | 'blue'
  | 'violet'
  | 'emerald'
  | 'amber'
  | 'slate';

export type BrandIconSize = 'xs' | 'sm' | 'md' | 'lg';

interface AnimatedBrandIconProps {
  name: BrandIconName;
  tone?: BrandIconTone;
  size?: BrandIconSize;
  surface?: 'light' | 'dark';
  animated?: boolean;
  restricted?: boolean;
  delay?: string;
  className?: string;
}

function defaultToneFor(name: BrandIconName, restricted?: boolean): BrandIconTone {
  if (restricted) return 'slate';
  switch (name) {
    case 'F01':
    case 'F02':
    case 'future':
    case 'adapt':
    case 'eco':
    case 'cyber':
      return 'violet';
    case 'shield':
    case 'privacy':
    case 'check':
    case 'alignment':
    case 'eyeOff':
    case 'admin':
      return 'emerald';
    case 'analytics':
    case 'profiles':
    case 'code':
    case 'clock':
    case 'difference':
    case 'types':
    case 'help':
    case 'C03':
    case 'W02':
    case 'P07':
      return 'blue';
    case 'review':
    case 'P06':
      return 'amber';
    default:
      return 'teal';
  }
}

const LIGHT_PALETTE: Record<
  BrandIconTone,
  {
    bg: string;
    border: string;
    shadow: string;
    light: string;
    mid: string;
    deep: string;
    blueAccent: string;
  }
> = {
  teal: {
    bg: 'linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(232,243,240,0.92) 55%, rgba(45,212,191,0.22) 100%)',
    border: 'rgba(15, 118, 110, 0.22)',
    shadow: '0 8px 20px -8px rgba(15, 118, 110, 0.28), inset 0 1px 1px rgba(255,255,255,0.95)',
    light: '#2DD4BF',
    mid: '#0F766E',
    deep: '#0B4F4A',
    blueAccent: '#60A5FA',
  },
  blue: {
    bg: 'linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(238,240,255,0.92) 55%, rgba(96,165,250,0.24) 100%)',
    border: 'rgba(37, 99, 235, 0.22)',
    shadow: '0 8px 20px -8px rgba(37, 99, 235, 0.26), inset 0 1px 1px rgba(255,255,255,0.95)',
    light: '#60A5FA',
    mid: '#2563EB',
    deep: '#1D4ED8',
    blueAccent: '#2DD4BF',
  },
  violet: {
    bg: 'linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(247,237,255,0.92) 55%, rgba(167,139,250,0.25) 100%)',
    border: 'rgba(109, 40, 217, 0.22)',
    shadow: '0 8px 20px -8px rgba(109, 40, 217, 0.26), inset 0 1px 1px rgba(255,255,255,0.95)',
    light: '#A78BFA',
    mid: '#6D28D9',
    deep: '#4C1D95',
    blueAccent: '#60A5FA',
  },
  emerald: {
    bg: 'linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(244,255,247,0.94) 55%, rgba(52,211,153,0.24) 100%)',
    border: 'rgba(4, 120, 87, 0.24)',
    shadow: '0 8px 20px -8px rgba(4, 120, 87, 0.26), inset 0 1px 1px rgba(255,255,255,0.95)',
    light: '#34D399',
    mid: '#047857',
    deep: '#065F46',
    blueAccent: '#2DD4BF',
  },
  amber: {
    bg: 'linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(255,244,235,0.94) 55%, rgba(251,191,36,0.2) 100%)',
    border: 'rgba(146, 64, 14, 0.22)',
    shadow: '0 8px 20px -8px rgba(146, 64, 14, 0.2), inset 0 1px 1px rgba(255,255,255,0.95)',
    light: '#F59E0B',
    mid: '#B45309',
    deep: '#92400E',
    blueAccent: '#2DD4BF',
  },
  slate: {
    bg: 'linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(241,245,249,0.94) 60%, rgba(148,163,184,0.2) 100%)',
    border: 'rgba(100, 116, 139, 0.24)',
    shadow: '0 8px 18px -8px rgba(71, 85, 105, 0.2), inset 0 1px 1px rgba(255,255,255,0.95)',
    light: '#94A3B8',
    mid: '#64748B',
    deep: '#475569',
    blueAccent: '#94A3B8',
  },
};

const DARK_PALETTE: Record<
  BrandIconTone,
  {
    bg: string;
    border: string;
    shadow: string;
    light: string;
    mid: string;
    deep: string;
    blueAccent: string;
  }
> = {
  teal: {
    bg: 'linear-gradient(135deg, rgba(255,255,255,0.16) 0%, rgba(45,212,191,0.22) 100%)',
    border: 'rgba(45, 212, 191, 0.34)',
    shadow: '0 6px 14px -6px rgba(0, 0, 0, 0.4), inset 0 1px 1px rgba(255,255,255,0.28)',
    light: '#5EEAD4',
    mid: '#2DD4BF',
    deep: '#0F766E',
    blueAccent: '#60A5FA',
  },
  blue: {
    bg: 'linear-gradient(135deg, rgba(255,255,255,0.16) 0%, rgba(96,165,250,0.24) 100%)',
    border: 'rgba(96, 165, 250, 0.36)',
    shadow: '0 6px 14px -6px rgba(0, 0, 0, 0.4), inset 0 1px 1px rgba(255,255,255,0.28)',
    light: '#93C5FD',
    mid: '#60A5FA',
    deep: '#2563EB',
    blueAccent: '#2DD4BF',
  },
  violet: {
    bg: 'linear-gradient(135deg, rgba(255,255,255,0.16) 0%, rgba(167,139,250,0.24) 100%)',
    border: 'rgba(167, 139, 250, 0.36)',
    shadow: '0 6px 14px -6px rgba(0, 0, 0, 0.4), inset 0 1px 1px rgba(255,255,255,0.28)',
    light: '#C4B5FD',
    mid: '#A78BFA',
    deep: '#6D28D9',
    blueAccent: '#60A5FA',
  },
  emerald: {
    bg: 'linear-gradient(135deg, rgba(255,255,255,0.16) 0%, rgba(52,211,153,0.24) 100%)',
    border: 'rgba(52, 211, 153, 0.36)',
    shadow: '0 6px 14px -6px rgba(0, 0, 0, 0.4), inset 0 1px 1px rgba(255,255,255,0.28)',
    light: '#6EE7B7',
    mid: '#34D399',
    deep: '#047857',
    blueAccent: '#2DD4BF',
  },
  amber: {
    bg: 'linear-gradient(135deg, rgba(255,255,255,0.16) 0%, rgba(251,191,36,0.22) 100%)',
    border: 'rgba(251, 191, 36, 0.36)',
    shadow: '0 6px 14px -6px rgba(0, 0, 0, 0.4), inset 0 1px 1px rgba(255,255,255,0.28)',
    light: '#FCD34D',
    mid: '#F59E0B',
    deep: '#B45309',
    blueAccent: '#2DD4BF',
  },
  slate: {
    bg: 'linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(148,163,184,0.2) 100%)',
    border: 'rgba(148, 163, 184, 0.32)',
    shadow: '0 6px 14px -6px rgba(0, 0, 0, 0.4), inset 0 1px 1px rgba(255,255,255,0.24)',
    light: '#CBD5E1',
    mid: '#94A3B8',
    deep: '#64748B',
    blueAccent: '#94A3B8',
  },
};

const SIZE_MAP: Record<BrandIconSize, { box: string; svg: number }> = {
  xs: { box: 'w-7 h-7 rounded-lg', svg: 18 },
  sm: { box: 'w-9 h-9 rounded-xl', svg: 22 },
  md: { box: 'w-12 h-12 rounded-xl', svg: 28 },
  lg: { box: 'w-14 h-14 rounded-2xl', svg: 34 },
};

export const AnimatedBrandIcon: React.FC<AnimatedBrandIconProps> = ({
  name,
  tone,
  size = 'lg',
  surface = 'light',
  animated = true,
  restricted = false,
  delay,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const resolvedTone = tone || defaultToneFor(name, restricted);
  const p = surface === 'dark' ? DARK_PALETTE[resolvedTone] : LIGHT_PALETTE[resolvedTone];
  const dims = SIZE_MAP[size];

  const gMain = `ab-main-${uid}`;
  const gSoft = `ab-soft-${uid}`;
  const gRim = `ab-rim-${uid}`;
  const a = (cls: string) => (animated ? cls : '');

  const renderGlyph = () => {
    switch (name) {
      // P01: 3D orbital rings slowly rotating around a translucent sphere
      case 'P01':
        return (
          <>
            <ellipse
              cx="18"
              cy="18"
              rx="14"
              ry="5.5"
              fill="none"
              stroke={p.light}
              strokeWidth="1.7"
              opacity="0.8"
              className={a('g-anim-orbit-tilt')}
            />
            <circle
              cx="18"
              cy="18"
              r="7.8"
              fill={`url(#${gMain})`}
              stroke={`url(#${gRim})`}
              strokeWidth="1.2"
            />
            <ellipse
              cx="15.5"
              cy="15.2"
              rx="2.6"
              ry="1.5"
              transform="rotate(-25 15.5 15.2)"
              fill="#FFFFFF"
              opacity="0.6"
            />
            <g className={a('g-anim-spin')}>
              <ellipse
                cx="18"
                cy="18"
                rx="13"
                ry="5"
                transform="rotate(34 18 18)"
                fill="none"
                stroke={p.blueAccent}
                strokeWidth="1.5"
                opacity="0.72"
              />
              <circle cx="29.5" cy="14" r="2" fill={p.light} />
            </g>
          </>
        );

      // P02: Crystal prism / diamond oscillating and shimmering softly
      case 'P02':
        return (
          <g className={a('g-anim-prism')}>
            <polygon
              points="18,4.5 29.5,18 18,31.5 6.5,18"
              fill={`url(#${gSoft})`}
              opacity="0.45"
            />
            <polygon
              points="18,6 27.5,18 18,30 8.5,18"
              fill={`url(#${gMain})`}
              stroke={`url(#${gRim})`}
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <polygon points="18,6 27.5,18 18,18" fill="#FFFFFF" opacity="0.28" />
            <circle cx="18" cy="18" r="2.6" fill="#FFFFFF" className={a('g-anim-pulse')} />
          </g>
        );

      // P03: Layered translucent cross/shield locking with subtle luminous pulse
      case 'P03':
        return (
          <>
            <path
              d="M19.5 5.5L29 9.5V17.5C29 23.6 24.9 28.4 19.5 30.4C14.1 28.4 10 23.6 10 17.5V9.5L19.5 5.5Z"
              fill={`url(#${gSoft})`}
              opacity="0.4"
            />
            <path
              d="M17 6.5L26.5 10.4V18C26.5 23.8 22.5 28.4 17 30.3C11.5 28.4 7.5 23.8 7.5 18V10.4L17 6.5Z"
              fill={`url(#${gMain})`}
              stroke={`url(#${gRim})`}
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <g className={a('g-anim-pulse')}>
              <path
                d="M17 13v10M12 18h10"
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </g>
          </>
        );

      // P04: Two translucent drops/nodes approaching and connecting in smooth flow
      case 'P04':
      case 'team':
        return (
          <>
            <circle
              cx="13.5"
              cy="18"
              r="7.2"
              fill={`url(#${gMain})`}
              stroke={`url(#${gRim})`}
              strokeWidth="1.2"
              className={a('g-anim-node-l')}
            />
            <circle
              cx="22.5"
              cy="18"
              r="7.2"
              fill={`url(#${gSoft})`}
              stroke={`url(#${gRim})`}
              strokeWidth="1.2"
              opacity="0.88"
              className={a('g-anim-node-r')}
            />
            <circle cx="18" cy="18" r="2.2" fill="#FFFFFF" className={a('g-anim-pulse')} />
          </>
        );

      // P05: Emotional Intelligence — translucent crystal heart-core with harmonic empathy waves
      case 'P05':
        return (
          <>
            <circle
              cx="18"
              cy="18"
              r="12"
              fill="none"
              stroke={p.light}
              strokeWidth="1.5"
              opacity="0.65"
              className={a('g-anim-wave')}
            />
            <path
              d="M18 27.6C18 27.6 8.6 22 8.6 14.9C8.6 11.4 11.3 8.8 14.5 8.8C16.3 8.8 17.5 9.7 18 10.9C18.5 9.7 19.7 8.8 21.5 8.8C24.7 8.8 27.4 11.4 27.4 14.9C27.4 22 18 27.6 18 27.6Z"
              fill={`url(#${gMain})`}
              stroke={`url(#${gRim})`}
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <path
              d="M13 17.6H15.4L16.9 14.4L19.1 20.6L20.6 17.6H23"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={a('g-anim-pulse')}
            />
          </>
        );

      // P06: Behavior Under Pressure (Risk Factors) — 3D translucent gauge arc & stabilizing needle
      case 'P06':
        return (
          <>
            <path
              d="M7.5 23.5A11.5 11.5 0 0 1 28.5 23.5"
              fill={`url(#${gSoft})`}
              fillOpacity="0.28"
              stroke={`url(#${gMain})`}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M11 23.5A8 8 0 0 1 25 23.5"
              fill="none"
              stroke={`url(#${gRim})`}
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <g className={a('g-anim-prism')}>
              <line
                x1="18"
                y1="23.5"
                x2="23.8"
                y2="15.2"
                stroke={p.deep}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </g>
            <circle
              cx="18"
              cy="23.5"
              r="3.2"
              fill={`url(#${gMain})`}
              stroke="#FFFFFF"
              strokeWidth="1.2"
              className={a('g-anim-pulse')}
            />
          </>
        );

      // P07: Work Motivators & Career Anchors — 3D glass compass star + anchor ring
      case 'P07':
        return (
          <>
            <circle
              cx="18"
              cy="18"
              r="11.2"
              fill={`url(#${gSoft})`}
              fillOpacity="0.3"
              stroke={`url(#${gMain})`}
              strokeWidth="1.7"
            />
            <g className={a('g-anim-orbit-tilt')}>
              <polygon
                points="18,8.5 21.3,18 18,27.5 14.7,18"
                fill={`url(#${gMain})`}
                stroke={`url(#${gRim})`}
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              <polygon points="18,8.5 21.3,18 18,18" fill="#FFFFFF" opacity="0.45" />
            </g>
            <circle cx="18" cy="18" r="2.3" fill="#FFFFFF" className={a('g-anim-pulse')} />
          </>
        );

      // C01: Segmented 3D glass cube assembling and lifting slightly
      case 'C01':
        return (
          <>
            <g className={a('g-anim-cube-side')}>
              <polygon
                points="18,19 8.5,14 8.5,24.5 18,29.5"
                fill={`url(#${gMain})`}
                stroke={`url(#${gRim})`}
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              <polygon
                points="18,19 27.5,14 27.5,24.5 18,29.5"
                fill={`url(#${gSoft})`}
                stroke={`url(#${gRim})`}
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
            </g>
            <polygon
              points="18,6.5 27.5,11.5 18,16.5 8.5,11.5"
              fill={p.light}
              stroke="#FFFFFF"
              strokeWidth="1.1"
              strokeLinejoin="round"
              className={a('g-anim-cube-top')}
            />
          </>
        );

      // C02 & settings: Precision concentric glass gear / nodes rotating cleanly
      case 'C02':
      case 'settings':
        return (
          <>
            <g className={a('g-anim-spin')}>
              <circle
                cx="18"
                cy="18"
                r="11.5"
                fill="none"
                stroke={p.light}
                strokeWidth="2.4"
                strokeDasharray="5 4"
                strokeLinecap="round"
              />
              <circle cx="18" cy="6.5" r="2" fill={p.mid} />
              <circle cx="29.5" cy="18" r="2" fill={p.blueAccent} />
              <circle cx="18" cy="29.5" r="2" fill={p.mid} />
              <circle cx="6.5" cy="18" r="2" fill={p.light} />
            </g>
            <circle
              cx="18"
              cy="18"
              r="6.2"
              fill={`url(#${gMain})`}
              stroke={`url(#${gRim})`}
              strokeWidth="1.2"
            />
            <circle cx="18" cy="18" r="2.3" fill="#FFFFFF" />
          </>
        );

      // C03 & analytics: 3D translucent bars rising and stabilizing smoothly
      case 'C03':
      case 'analytics':
        return (
          <>
            <rect
              x="5.5"
              y="7.5"
              width="25"
              height="22"
              rx="5.5"
              fill={`url(#${gSoft})`}
              opacity="0.28"
            />
            <rect
              x="8.5"
              y="19"
              width="5"
              height="9.5"
              rx="2.2"
              fill={p.light}
              className={a('g-anim-bar-1')}
            />
            <rect
              x="15.5"
              y="13.5"
              width="5"
              height="15"
              rx="2.2"
              fill={`url(#${gMain})`}
              className={a('g-anim-bar-2')}
            />
            <rect
              x="22.5"
              y="9"
              width="5"
              height="19.5"
              rx="2.2"
              fill={p.deep}
              stroke={`url(#${gRim})`}
              strokeWidth="0.9"
              className={a('g-anim-bar-3')}
            />
            <path
              d="M9.5 14.5L17.5 10.5L25 6.8"
              stroke="#FFFFFF"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        );

      // C04: Layered speech/text cards floating alternately
      case 'C04':
        return (
          <>
            <g className={a('g-anim-bubble-b')}>
              <rect
                x="12"
                y="6.5"
                width="17.5"
                height="15"
                rx="4.5"
                fill={`url(#${gSoft})`}
                stroke={`url(#${gRim})`}
                strokeWidth="1.1"
                opacity="0.72"
              />
            </g>
            <g className={a('g-anim-bubble-a')}>
              <rect
                x="6.5"
                y="13"
                width="19"
                height="15.5"
                rx="4.5"
                fill={`url(#${gMain})`}
                stroke={`url(#${gRim})`}
                strokeWidth="1.2"
              />
              <path
                d="M11 19h10M11 23.2h6.5"
                stroke="#FFFFFF"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </g>
          </>
        );

      // C05: Crystal magnifying glass with subtle luminous sweep over a micro-grid
      case 'C05':
        return (
          <>
            {/* Micro verification reticle */}
            <path
              d="M9 12h12M9 17h12M13 8v12M18 8v12"
              stroke={p.mid}
              strokeWidth="0.9"
              opacity="0.28"
            />
            <circle
              cx="15.8"
              cy="15.8"
              r="8.2"
              fill={`url(#${gMain})`}
              fillOpacity="0.88"
              stroke={`url(#${gRim})`}
              strokeWidth="1.4"
            />
            <line
              x1="11.5"
              y1="14"
              x2="17"
              y2="19.5"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
              className={a('g-anim-glint')}
            />
            <line
              x1="22.2"
              y1="22.2"
              x2="28.8"
              y2="28.8"
              stroke={p.deep}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </>
        );

      // W01: 3D pyramid / hierarchical nodes with gentle upward luminous pulse
      case 'W01':
        return (
          <>
            <polygon
              points="18,6.5 29.5,27.5 6.5,27.5"
              fill={`url(#${gMain})`}
              stroke={`url(#${gRim})`}
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <polygon points="18,6.5 29.5,27.5 18,27.5" fill="#FFFFFF" opacity="0.2" />
            <circle cx="18" cy="13.5" r="2.3" fill="#FFFFFF" className={a('g-anim-branch-3')} />
            <circle cx="13.5" cy="22.5" r="2" fill="#FFFFFF" className={a('g-anim-branch-1')} />
            <circle cx="22.5" cy="22.5" r="2" fill="#FFFFFF" className={a('g-anim-branch-2')} />
          </>
        );

      // W02: Connected conversation bubbles with soft concentric waves
      case 'W02':
        return (
          <>
            <circle
              cx="26"
              cy="11"
              r="5"
              fill="none"
              stroke={p.light}
              strokeWidth="1.4"
              className={a('g-anim-wave')}
            />
            <rect
              x="6.5"
              y="10"
              width="21"
              height="15"
              rx="7.5"
              fill={`url(#${gMain})`}
              stroke={`url(#${gRim})`}
              strokeWidth="1.2"
              className={a('g-anim-bubble-a')}
            />
            <circle cx="13" cy="17.5" r="1.6" fill="#FFFFFF" />
            <circle cx="17" cy="17.5" r="1.6" fill="#FFFFFF" />
            <circle cx="21" cy="17.5" r="1.6" fill="#FFFFFF" />
            <circle
              cx="26.5"
              cy="24.5"
              r="3.8"
              fill={`url(#${gSoft})`}
              stroke="#FFFFFF"
              strokeWidth="1.1"
              className={a('g-anim-bubble-b')}
            />
          </>
        );

      // W03: Decision branches illuminating in discreet sequence
      case 'W03':
        return (
          <>
            <path
              d="M18 29V17.5"
              stroke={p.mid}
              strokeWidth="2.6"
              strokeLinecap="round"
              className={a('g-anim-branch-1')}
            />
            <path
              d="M18 17.5L10.5 11.5"
              stroke={p.light}
              strokeWidth="2.4"
              strokeLinecap="round"
              className={a('g-anim-branch-2')}
            />
            <path
              d="M18 17.5L25.5 11.5"
              stroke={p.blueAccent}
              strokeWidth="2.4"
              strokeLinecap="round"
              className={a('g-anim-branch-3')}
            />
            <circle cx="18" cy="27.5" r="2.8" fill={p.deep} />
            <circle
              cx="10.5"
              cy="11"
              r="3.6"
              fill={`url(#${gMain})`}
              stroke="#FFFFFF"
              strokeWidth="1.2"
              className={a('g-anim-branch-2')}
            />
            <circle
              cx="25.5"
              cy="11"
              r="3.6"
              fill={p.blueAccent}
              stroke="#FFFFFF"
              strokeWidth="1.2"
              className={a('g-anim-branch-3')}
            />
          </>
        );

      // W04: Consultative value diamond/card with gentle pulse
      case 'W04':
        return (
          <>
            <rect
              x="7"
              y="10"
              width="22"
              height="16.5"
              rx="5"
              fill={`url(#${gMain})`}
              stroke={`url(#${gRim})`}
              strokeWidth="1.2"
            />
            <path
              d="M12.5 18.5l3.8 3.2 7.2-6.5"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={a('g-anim-pulse')}
            />
          </>
        );

      // W05: Practical Simulation / Work Sample — layered translucent workbench task cards
      case 'W05':
        return (
          <>
            <g className={a('g-anim-bubble-b')}>
              <rect
                x="11"
                y="6.5"
                width="18"
                height="13.5"
                rx="3.8"
                fill={`url(#${gSoft})`}
                stroke={`url(#${gRim})`}
                strokeWidth="1.1"
                opacity="0.72"
              />
              <path d="M15 11.5h10M15 15h6" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
            </g>
            <g className={a('g-anim-bubble-a')}>
              <rect
                x="7"
                y="14"
                width="19"
                height="14.5"
                rx="4"
                fill={`url(#${gMain})`}
                stroke={`url(#${gRim})`}
                strokeWidth="1.2"
              />
              <path d="M11 19.2h7.5M11 23.2h5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="22" cy="21.5" r="3" fill="#FFFFFF" className={a('g-anim-pulse')} />
              <path
                d="M20.7 21.5l1 1 1.8-2"
                stroke={p.mid}
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </>
        );

      // F01 & adapt: Adaptive violet spiral / compass
      case 'F01':
      case 'adapt':
        return (
          <>
            <path
              d="M8.5 18c0-5.2 4.3-9.5 9.5-9.5s9.5 4.3 9.5 9.5-4.3 9.5-9.5 9.5"
              fill="none"
              stroke={p.light}
              strokeWidth="2.4"
              strokeLinecap="round"
              className={a('g-anim-spin')}
            />
            <circle
              cx="18"
              cy="18"
              r="5.5"
              fill={`url(#${gMain})`}
              stroke={`url(#${gRim})`}
              strokeWidth="1.2"
            />
            <circle cx="18" cy="18" r="2" fill="#FFFFFF" className={a('g-anim-pulse')} />
          </>
        );

      // F02 & future: 3D violet orbital star prism for AI & Future Skills
      case 'F02':
      case 'future':
        return (
          <>
            <ellipse
              cx="18"
              cy="18"
              rx="13.2"
              ry="6"
              transform="rotate(-24 18 18)"
              stroke={`url(#${gMain})`}
              strokeWidth="2"
              fill="none"
              className={a('g-anim-orbit-tilt')}
            />
            <path
              d="M18 6.8L21.2 14.8L29.2 18L21.2 21.2L18 29.2L14.8 21.2L6.8 18L14.8 14.8L18 6.8Z"
              fill={`url(#${gMain})`}
              stroke={`url(#${gRim})`}
              strokeWidth="1.2"
              strokeLinejoin="round"
              className={a('g-anim-pulse')}
            />
            <circle cx="18" cy="18" r="2.4" fill="#FFFFFF" />
          </>
        );

      // Assess / Concept: Layered glass clipboard + check
      case 'assess':
      case 'concept':
      case 'review':
        return (
          <>
            <rect x="10.5" y="6" width="18.5" height="23" rx="4.5" fill={`url(#${gSoft})`} opacity="0.38" />
            <rect
              x="7"
              y="8"
              width="18.5"
              height="22"
              rx="4.5"
              fill={`url(#${gMain})`}
              stroke={`url(#${gRim})`}
              strokeWidth="1.2"
            />
            <rect x="12.2" y="5.2" width="8" height="4.2" rx="2" fill={p.deep} />
            <path d="M11.5 16h9.5M11.5 20.5h9.5M11.5 24.8h5.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="24.8" cy="24" r="5" fill="#FFFFFF" className={a('g-anim-pulse')} />
            <path
              d="M22.7 24l1.4 1.4 2.8-2.9"
              stroke={p.mid}
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        );

      // Shield & Privacy: 3D layered emerald glass shield
      case 'shield':
      case 'privacy':
        return (
          <>
            <path
              d="M19.5 5.5L28.5 9.3V17.4C28.5 23.4 24.6 28.2 19.5 30.2C14.4 28.2 10.5 23.4 10.5 17.4V9.3L19.5 5.5Z"
              fill={`url(#${gSoft})`}
              opacity="0.35"
            />
            <path
              d="M17.2 6.5L26.2 10.2V17.8C26.2 23.6 22.3 28.2 17.2 30.2C12.1 28.2 8.2 23.6 8.2 17.8V10.2L17.2 6.5Z"
              fill={`url(#${gMain})`}
              stroke={`url(#${gRim})`}
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path
              d="M13 18.2L16 21.2L21.8 15"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={a('g-anim-pulse')}
            />
          </>
        );

      // Home / Dashboard
      case 'home':
        return (
          <>
            <rect x="7" y="7" width="9.5" height="9.5" rx="3" fill={`url(#${gMain})`} stroke={`url(#${gRim})`} strokeWidth="1" />
            <rect x="19.5" y="7" width="9.5" height="9.5" rx="3" fill={p.light} opacity="0.82" className={a('g-anim-bubble-a')} />
            <rect x="7" y="19.5" width="9.5" height="9.5" rx="3" fill={`url(#${gSoft})`} opacity="0.85" className={a('g-anim-bubble-b')} />
            <rect x="19.5" y="19.5" width="9.5" height="9.5" rx="3" fill={`url(#${gMain})`} stroke={`url(#${gRim})`} strokeWidth="1" />
          </>
        );

      // Catalog: Layered glass book / cards
      case 'catalog':
        return (
          <>
            <rect x="8" y="8" width="11" height="20" rx="3" fill={`url(#${gMain})`} stroke={`url(#${gRim})`} strokeWidth="1.1" />
            <rect x="17" y="8" width="11" height="20" rx="3" fill={`url(#${gSoft})`} stroke={`url(#${gRim})`} strokeWidth="1.1" className={a('g-anim-bubble-a')} />
            <path d="M11 14h4.5M11 18.5h4.5M20.5 14h4.5M20.5 18.5h4.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
          </>
        );

      // Profiles: Translucent briefcase / role card
      case 'profiles':
        return (
          <>
            <path d="M13.5 11.5V9.5C13.5 8.4 14.4 7.5 15.5 7.5H20.5C21.6 7.5 22.5 8.4 22.5 9.5V11.5" stroke={p.deep} strokeWidth="2" strokeLinecap="round" />
            <rect x="6.5" y="11.5" width="23" height="17" rx="4.5" fill={`url(#${gMain})`} stroke={`url(#${gRim})`} strokeWidth="1.2" />
            <path d="M6.5 18.5H29.5" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.65" />
            <rect x="15.5" y="16.5" width="5" height="4" rx="1.4" fill="#FFFFFF" className={a('g-anim-pulse')} />
          </>
        );

      // Wizard / Structure: Layered configurator sliders
      case 'wizard':
      case 'structure':
        return (
          <>
            <path d="M8 12h20M8 18h20M8 24h20" stroke={p.mid} strokeWidth="2" strokeLinecap="round" opacity="0.45" />
            <circle cx="13" cy="12" r="3.4" fill={`url(#${gMain})`} stroke="#FFFFFF" strokeWidth="1.1" className={a('g-anim-node-l')} />
            <circle cx="23" cy="18" r="3.4" fill={`url(#${gSoft})`} stroke="#FFFFFF" strokeWidth="1.1" className={a('g-anim-node-r')} />
            <circle cx="15.5" cy="24" r="3.4" fill={`url(#${gMain})`} stroke="#FFFFFF" strokeWidth="1.1" className={a('g-anim-node-l')} />
          </>
        );

      // Admin / Lock
      case 'admin':
        return (
          <>
            <path d="M12.5 16V12.5C12.5 9.5 15 7 18 7C21 7 23.5 9.5 23.5 12.5V16" stroke={p.mid} strokeWidth="2.3" strokeLinecap="round" />
            <rect x="8.5" y="15.5" width="19" height="13.5" rx="4.2" fill={`url(#${gMain})`} stroke={`url(#${gRim})`} strokeWidth="1.2" />
            <circle cx="18" cy="21.5" r="2.1" fill="#FFFFFF" className={a('g-anim-pulse')} />
          </>
        );

      // Code / Key
      case 'code':
        return (
          <>
            <circle cx="13.5" cy="18" r="6" fill={`url(#${gMain})`} stroke={`url(#${gRim})`} strokeWidth="1.2" />
            <circle cx="13.5" cy="18" r="2" fill="#FFFFFF" />
            <path
              d="M19.5 18H28.5M24.5 18V22M28 18V21"
              stroke={p.mid}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={a('g-anim-node-l')}
            />
          </>
        );

      // Mail / Invitation
      case 'mail':
        return (
          <>
            <rect x="6.5" y="10" width="23" height="16.5" rx="4" fill={`url(#${gMain})`} stroke={`url(#${gRim})`} strokeWidth="1.2" />
            <path d="M8.5 12.5L18 19.5L27.5 12.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );

      // Clock / Progress
      case 'clock':
        return (
          <>
            <circle cx="18" cy="18" r="11" fill={`url(#${gMain})`} stroke={`url(#${gRim})`} strokeWidth="1.2" />
            <path d="M18 12.2V18L22.2 20.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={a('g-anim-pulse')} />
          </>
        );

      // Check / Completed
      case 'check':
        return (
          <>
            <circle cx="18" cy="18" r="11" fill={`url(#${gMain})`} stroke={`url(#${gRim})`} strokeWidth="1.2" />
            <path d="M13 18.2L16.4 21.6L23.2 14.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={a('g-anim-pulse')} />
          </>
        );

      // Info / Flask
      case 'info':
      case 'flask':
        return (
          <>
            <circle cx="18" cy="18" r="11" fill={`url(#${gMain})`} stroke={`url(#${gRim})`} strokeWidth="1.2" />
            <circle cx="18" cy="13" r="1.6" fill="#FFFFFF" className={a('g-anim-pulse')} />
            <path d="M18 17V23.5" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" />
          </>
        );

      // Difference: Balanced dual-layer glass scales
      case 'difference':
        return (
          <>
            <path d="M18 9v18M11 13.5h14" stroke={p.deep} strokeWidth="2" strokeLinecap="round" />
            <circle cx="11" cy="19.5" r="4" fill={`url(#${gMain})`} stroke="#FFFFFF" strokeWidth="1.1" className={a('g-anim-bubble-a')} />
            <circle cx="25" cy="19.5" r="4" fill={`url(#${gSoft})`} stroke="#FFFFFF" strokeWidth="1.1" className={a('g-anim-bubble-b')} />
          </>
        );

      // Types: Cognitive vs Behavioral dual nodes
      case 'types':
        return (
          <>
            <rect x="7" y="9" width="11" height="18" rx="4" fill={`url(#${gMain})`} stroke={`url(#${gRim})`} strokeWidth="1.1" className={a('g-anim-bubble-a')} />
            <circle cx="23.5" cy="18" r="6.5" fill={`url(#${gSoft})`} stroke={`url(#${gRim})`} strokeWidth="1.1" className={a('g-anim-bubble-b')} />
            <circle cx="12.5" cy="18" r="1.8" fill="#FFFFFF" />
            <circle cx="23.5" cy="18" r="1.8" fill="#FFFFFF" />
          </>
        );

      // Alignment: Concentric glass target
      case 'alignment':
        return (
          <>
            <circle cx="18" cy="18" r="11.2" fill={`url(#${gSoft})`} opacity="0.35" stroke={p.light} strokeWidth="1.4" />
            <circle cx="18" cy="18" r="7.2" fill={`url(#${gMain})`} stroke={`url(#${gRim})`} strokeWidth="1.2" />
            <circle cx="18" cy="18" r="2.8" fill="#FFFFFF" className={a('g-anim-pulse')} />
          </>
        );

      // Help
      case 'help':
        return (
          <>
            <circle cx="18" cy="18" r="11" fill={`url(#${gMain})`} stroke={`url(#${gRim})`} strokeWidth="1.2" />
            <path d="M15.2 14.5C15.6 13 16.8 12.2 18.2 12.2C19.9 12.2 21 13.3 21 14.7C21 16.2 19.6 16.8 18.6 17.6C18.2 18 18 18.4 18 19.2" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
            <circle cx="18" cy="23.2" r="1.4" fill="#FFFFFF" />
          </>
        );

      // Print / Export
      case 'print':
        return (
          <>
            <rect x="11" y="7" width="14" height="7" rx="2" fill={`url(#${gSoft})`} />
            <rect x="7" y="13" width="22" height="12" rx="3.5" fill={`url(#${gMain})`} stroke={`url(#${gRim})`} strokeWidth="1.2" />
            <rect x="12" y="20" width="12" height="8" rx="1.8" fill="#FFFFFF" />
          </>
        );

      // EyeOff (zero surveillance)
      case 'eyeOff':
        return (
          <>
            <ellipse cx="18" cy="18" rx="11" ry="6.5" fill={`url(#${gMain})`} stroke={`url(#${gRim})`} strokeWidth="1.2" />
            <circle cx="18" cy="18" r="3" fill="#FFFFFF" opacity="0.7" />
            <line x1="9" y1="27" x2="27" y2="9" stroke={p.deep} strokeWidth="2.4" strokeLinecap="round" />
          </>
        );

      // Eco (Gestión ambiental y sostenibilidad) — translucent 3D glass leaf + orbital sustainability ring
      case 'eco':
        return (
          <>
            <circle
              cx="18"
              cy="18"
              r="12"
              fill="none"
              stroke={p.light}
              strokeWidth="1.6"
              strokeDasharray="16 8"
              strokeLinecap="round"
              opacity="0.75"
              className={a('g-anim-spin')}
            />
            <path
              d="M25.8 10.2C18.5 10.2 11.4 13.8 10.4 23.6C19.8 24.4 25.8 18.6 25.8 10.2Z"
              fill={`url(#${gMain})`}
              stroke={`url(#${gRim})`}
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <path
              d="M10.4 24.8C13.6 21.4 17.6 17.8 22.4 14.2"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
              className={a('g-anim-pulse')}
            />
          </>
        );

      // Cyber (Ciberseguridad e higiene digital) — translucent 3D glass security shield + key-lock core
      case 'cyber':
        return (
          <>
            <path
              d="M18 6L27.5 10V17.8C27.5 23.8 23.4 28.4 18 30.4C12.6 28.4 8.5 23.8 8.5 17.8V10L18 6Z"
              fill={`url(#${gMain})`}
              stroke={`url(#${gRim})`}
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <rect
              x="13.5"
              y="17.2"
              width="9"
              height="7"
              rx="2.2"
              fill="#FFFFFF"
              fillOpacity="0.92"
            />
            <path
              d="M15.4 17.2V14.8C15.4 13.3 16.6 12.2 18 12.2C19.4 12.2 20.6 13.3 20.6 14.8V17.2"
              stroke="#FFFFFF"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <circle cx="18" cy="20.7" r="1.4" fill={p.mid} className={a('g-anim-pulse')} />
          </>
        );
    }
  };

  return (
    <span
      className={`g-glass-stage ${animated && size !== 'xs' ? 'g-anim-float' : ''} relative inline-flex items-center justify-center shrink-0 backdrop-blur-md ${dims.box} ${className}`}
      style={{
        background: p.bg,
        border: `1px solid ${p.border}`,
        boxShadow: p.shadow,
        animationDelay: delay,
      }}
      aria-hidden="true"
    >
      {/* Subtle specular edge highlight */}
      <span
        className="pointer-events-none absolute inset-x-1 top-0.5 h-2 rounded-full opacity-75"
        style={{
          background:
            surface === 'dark'
              ? 'linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 100%)'
              : 'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0) 100%)',
        }}
      />
      <svg
        width={dims.svg}
        height={dims.svg}
        viewBox="0 0 36 36"
        fill="none"
        className="relative z-10"
      >
        <defs>
          <linearGradient id={gMain} x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={p.light} />
            <stop offset="100%" stopColor={p.mid} />
          </linearGradient>
          <linearGradient id={gSoft} x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={p.blueAccent} stopOpacity="0.88" />
            <stop offset="100%" stopColor={p.mid} stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id={gRim} x1="6" y1="4" x2="30" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.22" />
          </linearGradient>
        </defs>
        {renderGlyph()}
      </svg>
    </span>
  );
};
