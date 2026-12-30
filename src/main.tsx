import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface RootBoundaryState {
  error: Error | null;
  componentStack: string;
}

class RootErrorBoundary extends React.Component<
  { children: React.ReactNode },
  RootBoundaryState
> {
  state: RootBoundaryState = { error: null, componentStack: '' };

  static getDerivedStateFromError(error: Error): Partial<RootBoundaryState> {
    return { error };
  }

  componentDidCatch(_error: Error, info: React.ErrorInfo) {
    this.setState({ componentStack: info.componentStack ?? '' });
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen bg-[#070b14] text-slate-100 flex items-center justify-center p-6">
          <div className="max-w-2xl w-full bg-[#0c1222] border border-rose-500/40 rounded-2xl p-6 flex flex-col gap-4 shadow-2xl">
            <h1 className="text-lg font-bold text-rose-300">
              Error al renderizar la vista
            </h1>
            <p className="font-mono text-sm text-white bg-black/40 p-3 rounded-lg border border-white/10">
              {this.state.error.message}
            </p>
            {this.state.componentStack && (
              <pre className="font-mono text-xs text-slate-300 bg-black/30 p-3 rounded-lg overflow-auto max-h-56 border border-white/10">
                {this.state.componentStack}
              </pre>
            )}
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="self-start px-4 py-2 rounded-lg bg-teal-400 text-slate-950 font-semibold text-sm cursor-pointer hover:bg-teal-300"
            >
              Recargar
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <RootErrorBoundary>
    <App />
  </RootErrorBoundary>
);
