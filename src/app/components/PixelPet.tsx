import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

// --- Pixel Pet Game Component ---

export function PixelPet() {
  const [stage, setStage] = useState<'egg' | 'baby' | 'adult'>('egg');
  const [frame, setFrame] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // 16x16 Grid for better detail
  const gridSize = 16;

  // Sprite Definitions (0 = empty, 1 = filled, 2 = accent/orange)
  // Using simple strings for readability (16 rows of 16 chars)
  const sprites = {
    egg: [
      [ // Frame 0
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000000110000000",
        "0000001221000000",
        "0000001221000000",
        "0000001221000000",
        "0000001221000000",
        "0000000110000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000"
      ],
      [ // Frame 1
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000000110000000",
        "0000001221000000",
        "0000001221000000",
        "0000001221000000",
        "0000001221000000",
        "0000000110000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000"
      ]
    ],
    baby: [
      [ // Frame 0
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000001111000000",
        "0000012222100000",
        "0000012222100000",
        "0000012222100000",
        "0000001111000000",
        "0000001001000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000"
      ],
      [ // Frame 1
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000001111000000",
        "0000012222100000",
        "0000012222100000",
        "0000012222100000",
        "0000001111000000",
        "0000001001000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000",
        "0000000000000000"
      ]
    ],
    adult: [
      [ // Frame 0 - Bunny Ears Up
        "0000000000000000",
        "0000110000110000",
        "0000110000110000",
        "0000110000110000",
        "0000110000110000",
        "0000110000110000",
        "0000011111100000",
        "0000122222210000",
        "0001121111211000",
        "0001222222222000",
        "0001222222222000",
        "0000122222210000",
        "0000011111100000",
        "0000010000100000",
        "0000000000000000",
        "0000000000000000"
      ],
      [ // Frame 1 - Bunny Ears Wiggle / Bounce
        "0000000000000000",
        "0000000000000000",
        "0000110000110000",
        "0000110000110000",
        "0000110000110000",
        "0000110000110000",
        "0000011111100000",
        "0000122222210000",
        "0001121111211000",
        "0001222222222000",
        "0001222222222000",
        "0000122222210000",
        "0000011111100000",
        "0000100001000000",
        "0000000000000000",
        "0000000000000000"
      ]
    ]
  };

  // Animation Loop (Blinking/Bouncing)
  useEffect(() => {
    const interval = setInterval(() => {
      setFrame((prev) => (prev === 0 ? 1 : 0));
    }, 600);
    return () => clearInterval(interval);
  }, []);

  // Auto Growth Logic
  useEffect(() => {
    // Egg -> Baby after 3s
    const hatchTimer = setTimeout(() => {
      setStage('baby');
    }, 3000);

    // Baby -> Adult after another 3s
    const growTimer = setTimeout(() => {
      setStage('adult');
    }, 6000);

    return () => {
      clearTimeout(hatchTimer);
      clearTimeout(growTimer);
    };
  }, []);

  const currentSprite = sprites[stage][frame];

  return (
    <div className="flex flex-col items-center gap-6 py-12 select-none">
      <div 
        className="relative group cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Glassmorphism Container - Clean */}
        <div className="w-[300px] h-[300px] rounded-3xl neuro-card flex flex-col items-center justify-center relative overflow-hidden transition-transform duration-300 hover:scale-[1.02]">
          
          {/* Speech Bubble - Shows on hover or when adult */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={(isHovered && stage === 'adult') ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 10 }}
            className="absolute top-6 left-1/2 -translate-x-[40%] bg-white dark:bg-neutral-800 text-neutral-800 dark:text-white px-4 py-2 rounded-2xl rounded-bl-none shadow-[0_4px_12px_rgba(0,0,0,0.1)] border border-black/5 text-sm font-bold tracking-wide z-20 pointer-events-none"
          >
            Hello! 👋
          </motion.div>

          {/* Sprite Rendering */}
          <div className={`grid grid-cols-16 gap-[1.5px] relative z-10 transition-transform duration-200 mt-4 ${frame === 1 ? '-translate-y-1' : ''}`}>
            {currentSprite.map((row, y) => (
              row.split('').map((pixel, x) => (
                <div 
                  key={`${y}-${x}`} 
                  className={`w-3 h-3 rounded-[1px] 
                    ${pixel === '0' ? 'bg-transparent' : ''}
                    ${pixel === '1' ? 'bg-[#333] dark:bg-white/80' : ''} 
                    ${pixel === '2' ? 'bg-[#F47E25] shadow-[0_0_5px_rgba(244,126,37,0.8)]' : ''}
                  `}
                />
              ))
            ))}
          </div>
          
        </div>
      </div>
    </div>
  );
}
