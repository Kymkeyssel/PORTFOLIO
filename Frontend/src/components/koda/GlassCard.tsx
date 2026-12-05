import React from 'react';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export function GlassCard({ children, className = '', ...props }: GlassCardProps) {
  return (
    <div
      className={`backdrop-blur-[40px] bg-slate-950/45 border border-white/[0.08] shadow-[0_24px_64px_rgba(0,0,0,0.5)] relative overflow-hidden ${className}`}
      {...props}
    >
      {/* Effet interne aurora doux */}
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/5 via-transparent to-cyan-500/5 pointer-events-none" />
      
      {/* Ligne de reflet diagonal */}
      <div className="absolute -inset-[100%] bg-gradient-to-r from-transparent via-white/[0.02] to-transparent rotate-45 translate-x-[-50%] pointer-events-none" />
      
      <div className="relative z-10 w-full h-full flex flex-col">
        {children}
      </div>
    </div>
  );
}
