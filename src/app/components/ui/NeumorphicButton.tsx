import React from "react";
import { motion, HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

interface NeumorphicButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}

export function NeumorphicButton({ children, className, variant = "primary", ...props }: NeumorphicButtonProps) {
  const baseStyles = "px-6 py-3 rounded-full font-medium transition-all duration-300 active:scale-95 outline-none";
  
  const variants = {
    primary: "bg-[#e0e5ec] text-gray-800 shadow-[6px_6px_12px_#b8b9be,-6px_-6px_12px_#ffffff] hover:shadow-[inset_6px_6px_12px_#b8b9be,inset_-6px_-6px_12px_#ffffff]",
    secondary: "bg-transparent border border-white/40 text-gray-800 shadow-none hover:bg-white/10",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}
