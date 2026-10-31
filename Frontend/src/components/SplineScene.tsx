import React, { Component, ReactNode, Suspense, lazy, useEffect, useState } from 'react';

const Spline = lazy(() => import('@splinetool/react-spline'));

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
  resetKey?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class SplineErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  componentDidCatch(error: unknown) {
    console.warn('Spline 3D Scene failed to render/load:', error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface Props {
  url: string;
  className?: string;
  hint?: string;
  disableTilt?: boolean;
  rounded?: boolean;
  showHint?: boolean;
  interactive?: boolean;
}

export default function SplineScene({
  url,
  className = '',
  hint,
  disableTilt = false,
  rounded = true,
  showHint = true,
  interactive = true,
}: Props) {
  const [failed, setFailed] = useState(false);
  const [slow, setSlow] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setSlow(false);
    setFailed(false);
    const t = setTimeout(() => setSlow(true), 6000);
    return () => clearTimeout(t);
  }, [url]);

  // Avoid rerendering the WebGL canvas on every cursor movement.
  useEffect(() => {
    if (disableTilt) return;
    let frame = 0;
    const onMove = (e: MouseEvent) => {
      const px = e.clientX / window.innerWidth - 0.5;
      const py = e.clientY / window.innerHeight - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setTilt({ x: py * 12, y: px * 12 }));
    };
    window.addEventListener('mousemove', onMove);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(frame);
    };
  }, [disableTilt]);

  if (failed) return <Fallback3D className={className} rounded={rounded} />;

  return (
    <div
      className={`relative ${className}`}
      style={{
        transform: disableTilt ? undefined : `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.2s ease-out',
      }}
    >
      {/* transparent background — no black canvas */}
      <div className={`absolute inset-0 overflow-hidden ${rounded ? 'rounded-3xl' : ''}`}>
        <SplineErrorBoundary
          resetKey={url}
          fallback={<Fallback3D className={className} rounded={rounded} />}
        >
          <Suspense fallback={<Fallback3D className={className} rounded={rounded} />}>
            <Spline
              scene={url}
              onError={() => setFailed(true)}
              style={{
                width: '100%',
                height: '100%',
                background: 'transparent',
                pointerEvents: interactive ? 'auto' : 'none',
              }}
            />
          </Suspense>
        </SplineErrorBoundary>
      </div>
      {showHint && slow && !failed && (
        <div className="pointer-events-none absolute inset-0 flex items-end justify-center pb-3">
          <span className="glass rounded-full px-3 py-1 text-xs text-white/70">
            {hint ?? 'Chargement 3D…'}
          </span>
        </div>
      )}
    </div>
  );
}

function Fallback3D({ className = '', rounded = true }: { className?: string; rounded?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${rounded ? 'rounded-3xl' : ''} ${className}`} aria-hidden>
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-fuchsia-500/10 to-sky-500/20" />
      <div className="absolute -left-10 top-1/3 h-40 w-40 animate-floatSlow rounded-full bg-fuchsia-400/30 blur-2xl" />
      <div className="absolute right-0 bottom-0 h-56 w-56 animate-float rounded-full bg-sky-400/30 blur-3xl" />
      <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 animate-spinSlow rounded-full border border-white/20" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <div className="text-5xl animate-float">✦</div>
        <p className="mt-2 text-xs text-white/50">3D</p>
      </div>
    </div>
  );
}
