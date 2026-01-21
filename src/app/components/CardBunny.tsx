import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

// --- Card Bunny Component (Patrolling Dino Style) ---
export const CardBunny = ({ duration = 5 }: { duration?: number }) => {
  const [frame, setFrame] = useState(0);

  // Animation Loop for Sprite Frame (Legs moving)
  useEffect(() => {
    const interval = setInterval(() => {
      setFrame(f => (f + 1) % 2);
    }, duration * 40); // Adjust leg speed based on walk speed
    return () => clearInterval(interval);
  }, [duration]);

  // Simple 12x12 Sprites for Running
  const sprites = {
    run: [
      [ // Frame 0 - Legs Stride A
        "000000000000",
        "000001000100", // Ears
        "000001000100",
        "000001111110", // Head
        "000001111110",
        "000011111110", // Body
        "000011111110",
        "000011111110",
        "000001111100",
        "000001000100", // Legs 1
        "000001100000", // Foot forward
        "000000000000"
      ],
      [ // Frame 1 - Legs Stride B
        "000000000000",
        "000001000100",
        "000001000100",
        "000001111110",
        "000001111110",
        "000011111110",
        "000011111110",
        "000011111110",
        "000001111100",
        "000000001000", // Back leg
        "000000001100", // Foot back
        "000000000000"
      ]
    ]
  };

  const currentFrame = sprites.run[frame];
  const pixelColor = "bg-neutral-800 dark:bg-white"; 

  return (
    <div className="absolute bottom-0 left-0 w-full h-12 pointer-events-none overflow-hidden z-20 rounded-b-[2rem]">
      <motion.div
        className="absolute bottom-0 left-0 w-12 h-12"
        animate={{
          left: ["0%", "85%", "85%", "0%", "0%"],
          scaleX: [1, 1, -1, -1, 1], // Flip when turning back
        }}
        transition={{
          duration: duration,
          ease: "linear",
          repeat: Infinity,
          times: [0, 0.45, 0.5, 0.95, 1] // Timing: Run(45%), Wait(5%), RunBack(45%), Wait(5%)
        }}
      >
        <div className="grid grid-cols-12 gap-[1px]">
          {currentFrame.map((row, y) => (
            row.split('').map((pixel, x) => (
              <div 
                key={`${y}-${x}`} 
                className={`w-1 h-1 ${pixel === '1' ? pixelColor : 'bg-transparent'} rounded-[0.5px]`}
              />
            ))
          ))}
        </div>
      </motion.div>
    </div>
  );
};
