import React from 'react';
import { motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export const ThemeToggle = ({ isDark, toggleTheme }: ThemeToggleProps) => {
  return (
    <div 
      className="bg-gradient-to-b from-[#e9e9e9] via-[#e9e9e9] to-white relative rounded-full w-[64px] h-[36px] cursor-pointer shadow-sm active:scale-95 transition-transform"
      onClick={toggleTheme}
      role="button"
      aria-label="Toggle Theme"
    >
      {/* Track Background - The Orange/Gradient Area */}
      <div className="absolute inset-[4px] rounded-full overflow-hidden shadow-[inset_0px_1px_3px_rgba(0,0,0,0.2)]">
        {/* Dynamic Background based on Theme */}
        <div 
            className={`absolute inset-0 transition-colors duration-500 ease-in-out ${isDark ? 'bg-slate-900' : 'bg-orange-400'}`}
        >
             {/* Gradient Overlay similar to the provided SVG */}
             {!isDark && (
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,#ff6321,transparent_70%)] mix-blend-overlay" />
             )}
        </div>

        {/* Icons positioned on the track */}
        <div className="absolute inset-0 flex items-center justify-between px-2">
            <Sun className={`w-3.5 h-3.5 text-white/90 z-0 transition-opacity duration-300 ${isDark ? 'opacity-50' : 'opacity-100'}`} />
            <Moon className={`w-3.5 h-3.5 text-white/90 z-0 transition-opacity duration-300 ${isDark ? 'opacity-100' : 'opacity-50'}`} />
        </div>
      </div>

      {/* The Knob */}
      <motion.div 
        className="absolute top-[4px] bottom-[4px] rounded-full aspect-square z-10"
        initial={false}
        animate={{
          left: isDark ? "calc(100% - 32px)" : "4px"
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        {/* Knob SVGs from the provided code, wrapped in a div */}
        <div className="w-full h-full relative">
            {/* Knob Shadow/Glow */}
            <div className="absolute inset-[-4px] rounded-full bg-white/40 blur-sm" />
            
            {/* Actual Knob Circle */}
            <svg className="w-full h-full drop-shadow-md" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="9" fill="url(#knob-gradient)" />
              <circle cx="10" cy="10" r="8.5" stroke="url(#knob-stroke)" strokeWidth="1" />
              <defs>
                <linearGradient id="knob-gradient" x1="10" y1="0" x2="10" y2="20" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#F4F4F4" />
                  <stop offset="1" stopColor="#EAEAEA" />
                </linearGradient>
                <linearGradient id="knob-stroke" x1="10" y1="0" x2="10" y2="20" gradientUnits="userSpaceOnUse">
                  <stop stopColor="white" />
                  <stop offset="1" stopColor="#ECECEC" />
                </linearGradient>
              </defs>
            </svg>
        </div>
      </motion.div>
    </div>
  );
};
