import React from 'react';
import { cn } from '@/lib/utils';
import { NoiseTexture } from './NoiseTexture';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  variant?: 'glass' | 'combined'; 
}

export function GlassCard({ children, className, variant = 'glass', ...props }: GlassCardProps) {
  // Aliasing GlassCard to the new "Nev Style" Card to ensure consistency across the app.
  // The user requested "all the card style exactly like that".
  
  return (
    <div 
      className={cn(
        // Outer Wrapper
        "nev-wrapper rounded-[2rem] p-[4px]",
        className
      )}
      {...props}
    >
      {/* Inner Surface */}
      <div className="nev-surface w-full h-full rounded-[calc(2rem-4px)] relative overflow-hidden bg-card">
         <div className="hidden md:block opacity-[0.02] pointer-events-none absolute inset-0 z-0 mix-blend-multiply dark:mix-blend-overlay">
           <NoiseTexture />
         </div>
         <div className="relative z-10 p-6 md:p-8 h-full">
           {children}
         </div>
      </div>
    </div>
  );
}
