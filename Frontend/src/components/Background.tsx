import { lazy, Suspense, useEffect, useState } from 'react';

const SplineScene = lazy(() => import('./SplineScene'));

interface Props {
  glow: string;
  accent: string;
  splineUrl?: string;
}

export default function Background({ glow, accent, splineUrl }: Props) {
  const defaultScene = 'https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode'; // Modifié ici
  const [showSpline, setShowSpline] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    let timer: number | undefined;
    let idleId: number | undefined;
    const update = () => {
      window.clearTimeout(timer);
      if (idleId !== undefined && idleWindow.cancelIdleCallback) {
        idleWindow.cancelIdleCallback(idleId);
        idleId = undefined;
      }
      if (!desktop.matches || reducedMotion.matches) {
        setShowSpline(false);
        return;
      }
      // Let the page render its CSS background before requesting the 3D runtime.
      // Wait until the browser is idle so the first paint and input stay responsive.
      const reveal = () => setShowSpline(true);
      if (idleWindow.requestIdleCallback) {
        idleId = idleWindow.requestIdleCallback(() => {
          idleId = undefined;
          reveal();
        }, { timeout: 1800 });
      } else {
        timer = window.setTimeout(reveal, 1200);
      }
    };
    update();
    desktop.addEventListener('change', update);
    reducedMotion.addEventListener('change', update);
    return () => {
      window.clearTimeout(timer);
      if (idleId !== undefined && idleWindow.cancelIdleCallback) idleWindow.cancelIdleCallback(idleId);
      desktop.removeEventListener('change', update);
      reducedMotion.removeEventListener('change', update);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-ink-950">
      {/* Keep mobile and reduced-motion visits on the lightweight CSS background. */}
      {showSpline && (
        <div className="absolute inset-0 opacity-85 sm:opacity-95 transition-all duration-700 saturate-125 brightness-110">
          <Suspense fallback={null}>
            <SplineScene
              url={splineUrl || defaultScene}
              className="h-full w-full scale-105 sm:scale-100"
              rounded={false}
              disableTilt={true}
              showHint={false}
              interactive={false}
            />
          </Suspense>
        </div>
      )}

      {/* Soft gradient overlay for high text contrast without darkening the 3D scene */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(11,15,25,0.7) 0%, rgba(11,15,25,0.2) 30%, rgba(11,15,25,0.25) 70%, rgba(11,15,25,0.85) 100%)',
        }}
      />

      {/* Vibrant aurora blobs */}
      <div
        className="pointer-events-none absolute -left-40 -top-40 h-[45rem] w-[45rem] rounded-full blur-[100px] animate-aurora mix-blend-screen opacity-70"
        style={{ background: glow }}
      />
      <div
        className="pointer-events-none absolute right-[-12rem] top-1/4 h-[40rem] w-[40rem] rounded-full blur-[100px] animate-aurora mix-blend-screen opacity-65"
        style={{ background: glow, animationDelay: '-6s' }}
      />
      <div
        className="pointer-events-none absolute bottom-[-16rem] left-1/3 h-[42rem] w-[42rem] rounded-full blur-[110px] animate-aurora mix-blend-screen opacity-55"
        style={{ background: glow, animationDelay: '-12s' }}
      />

      {/* Grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
        }}
      />

      {/* Accent sheen */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accent} opacity-70`}
      />
      <div className="pointer-events-none noise absolute inset-0 opacity-[0.04] mix-blend-overlay" />
    </div>
  );
}
