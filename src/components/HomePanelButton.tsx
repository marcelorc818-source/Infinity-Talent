import React from 'react';
import { ChevronRight, LayoutGrid } from 'lucide-react';

interface HomePanelButtonProps {
  onClick: () => void;
  ariaLabel?: string;
}

export const HomePanelButton: React.FC<HomePanelButtonProps> = ({
  onClick,
  ariaLabel = 'Ir a Inicio / Panel',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="relative inline-flex p-[1.5px] rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 shrink-0"
    >
      {/* Halo difuminado ambiental */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-2xl blur-md opacity-40 group-hover:opacity-80 transition-opacity duration-300"
        style={{
          background:
            'conic-gradient(from 0deg, #2dd4bf, #06b6d4, #6366f1, #a855f7, #2dd4bf)',
        }}
      />

      {/* Borde giratorio con gradiente cónico */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[100%] animate-[spin_3s_linear_infinite]"
        style={{
          background:
            'conic-gradient(from 0deg, #2dd4bf, #06b6d4, #6366f1, #a855f7, #2dd4bf)',
        }}
      />

      {/* Cuerpo del botón */}
      <span className="relative z-10 inline-flex items-center gap-2.5 bg-gradient-to-r from-[#0d1f2d] via-[#101936] to-[#1a1333] group-hover:from-[#122d3e] group-hover:via-[#16244b] group-hover:to-[#271b4a] rounded-[14px] px-4 py-2 overflow-hidden transition-colors duration-300">
        {/* Destello diagonal (shimmer flash) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12"
        />

        {/* Ícono 3D glossy */}
        <span className="relative z-10 w-6 h-6 rounded-lg bg-gradient-to-br from-teal-300 via-cyan-400 to-indigo-500 border-t border-white/50 shadow-[0_0_16px_rgba(45,212,191,0.45)] flex items-center justify-center text-slate-950 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shrink-0">
          <LayoutGrid className="w-3.5 h-3.5 stroke-[2.4]" aria-hidden="true" />
        </span>

        <span className="relative z-10 font-label text-xs sm:text-sm font-semibold text-white tracking-wide drop-shadow-[0_0_8px_rgba(45,212,191,0.35)] whitespace-nowrap">
          Inicio / Panel
        </span>

        <ChevronRight
          className="relative z-10 w-3.5 h-3.5 text-teal-300/80 group-hover:text-teal-200 group-hover:translate-x-0.5 transition-all duration-300 shrink-0"
          aria-hidden="true"
        />
      </span>
    </button>
  );
};
