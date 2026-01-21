import { useEffect } from 'react';

// --- Cursor Sparkle Effect (Performance Optimized) ---
export const CursorSparkles = () => {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Throttle creation slightly to prevent too many DOM nodes
      if (Math.random() > 0.3) return;

      const sparkle = document.createElement('div');
      sparkle.classList.add('cursor-sparkle');
      
      // Random vibrant color from our palette
      const colors = ["#1E90FF", "#F47E25", "#FF4500", "#FFD700", "#FFFFFF"];
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      const size = Math.floor(Math.random() * 6) + 4; // 4px to 10px squares
      
      Object.assign(sparkle.style, {
        position: 'fixed',
        left: `${e.clientX}px`,
        top: `${e.clientY}px`,
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: color,
        pointerEvents: 'none',
        zIndex: '9999',
        boxShadow: `0 0 ${size}px ${color}`,
        borderRadius: '0px', // Pixel look
        opacity: '1'
      });

      document.body.appendChild(sparkle);

      // Animate using WAAPI for better performance than React state
      const destinationX = (Math.random() - 0.5) * 60;
      const destinationY = 20 + Math.random() * 60; // Fall down
      const rotation = (Math.random() - 0.5) * 360;

      const animation = sparkle.animate([
        { transform: `translate(0, 0) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${destinationX}px, ${destinationY}px) rotate(${rotation}deg)`, opacity: 0 }
      ], {
        duration: 800 + Math.random() * 500,
        easing: 'cubic-bezier(0, .9, .57, 1)',
      });

      animation.onfinish = () => {
        sparkle.remove();
      };
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return null;
};
