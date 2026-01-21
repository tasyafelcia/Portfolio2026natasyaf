import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  intensity?: "low" | "medium" | "high";
}

export function GlassCard({ children, className, intensity = "medium", ...props }: GlassCardProps) {
  const intensityMap = {
    low: "bg-white/90 md:bg-white/10 md:backdrop-blur-sm border-white/20",
    medium: "bg-white/95 md:bg-white/30 md:backdrop-blur-md border-white/30 shadow-lg",
    high: "bg-white/95 md:bg-white/60 md:backdrop-blur-xl border-white/40 shadow-xl",
  };

  return (
    <div
      className={cn(
        "rounded-2xl border",
        intensityMap[intensity],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
