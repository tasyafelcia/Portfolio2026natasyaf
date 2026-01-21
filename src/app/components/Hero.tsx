import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, Globe } from 'lucide-react';
import React from 'react';
import { supabase } from '@/lib/supabase';

interface HeroData {
  titleLine1: string;
  titleLine2: string;
  role: string;
  location: string;
  subtitle: string;
  heroImages: string[];
  avatarImage: string;
}

export function Hero({ isDark }: { isDark: boolean }) {
  const [heroData, setHeroData] = useState<HeroData | null>(null);
  const [loading, setLoading] = useState(true);
  
  const ref = useRef(null);
  const { scrollY } = useScroll();
  const opacityContent = useTransform(scrollY, [0, 600], [1, 0]);

  useEffect(() => {
    const fetchHeroData = async () => {
      try {
        const { data, error } = await supabase
          .from('hero')
          .select('*')
          .single();

        if (error) throw error;
        setHeroData(data);
      } catch (error) {
        console.error('Error fetching hero data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHeroData();
  }, []);

  if (loading) {
    return <section className="relative min-h-screen w-full bg-background" />;
  }

  const heroImg = (heroData?.heroImages && heroData.heroImages.length > 0) 
    ? heroData.heroImages[0] 
    : heroData?.avatarImage;

  const prefix = heroData?.titleLine1 || "I'm";
  const name = heroData?.titleLine2 || "Francesco Gioia";

  return (
    <section ref={ref} className="relative min-h-screen w-full bg-background text-foreground flex flex-col items-center justify-center p-4 md:p-8 font-sans overflow-hidden pt-24 md:pt-32">
      
      {/* --- GRID BACKGROUND --- */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]"
           style={{
             backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
             backgroundSize: '40px 40px'
           }}
      />

      <motion.div 
        style={{ opacity: opacityContent }}
        className="relative z-10 w-full max-w-[1600px] flex flex-col items-center"
      >
        
        {/* --- MASSIVE TEXT LAYOUT --- */}
        <div className="w-full text-center relative z-20 px-2 md:px-0">
           
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.1 }}
             className="flex items-center justify-center gap-2 mb-4 md:mb-6"
           >
             <span className="text-sm md:text-base font-bold text-muted-foreground uppercase tracking-widest">Hello, I'm</span>
             <span className="text-xl md:text-2xl animate-wave origin-[70%_70%]">👋</span>
           </motion.div>

           <motion.h1 
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
             className="text-6xl sm:text-7xl md:text-8xl lg:text-[10vw] leading-[0.9] font-bold tracking-tighter text-foreground break-words max-w-[95vw] mx-auto"
           >
             <span className="inline-block">{prefix} {name}</span>
           </motion.h1>
        </div>

        {/* --- MIDDLE SECTION: Magnet Image & Meta --- */}
        <div className="relative w-full max-w-6xl mt-12 md:mt-20 flex flex-col md:flex-row items-center justify-between gap-10 px-4">
           
           {/* LEFT: Available for work Badge + Role */}
           <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex-1 flex justify-center md:justify-start w-full md:w-auto"
           >
              <div className="flex flex-col gap-4 items-center md:items-start">
                  <div className="nev-surface px-4 py-2 rounded-full flex items-center gap-2 text-xs font-bold tracking-widest text-muted-foreground uppercase shadow-sm">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    Available for work
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <ArrowDownRight className="w-4 h-4 text-orange-500" />
                    {heroData?.role || "Product Designer"}
                  </div>
              </div>
           </motion.div>

           {/* CENTER: Refrigerator Magnet Image */}
           <motion.div 
             initial={{ opacity: 0, scale: 0.8, rotate: -12 }}
             animate={{ opacity: 1, scale: 1, rotate: -6 }}
             transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
             whileHover={{ scale: 1.05, rotate: 0, transition: { duration: 0.3 } }}
             className="relative z-30 shrink-0 cursor-pointer group my-4 md:my-0"
           >
              <div className="w-56 h-56 md:w-72 md:h-72 bg-white dark:bg-neutral-800 p-3 pb-10 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.2)] dark:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] rounded-sm transform transition-all">
                 <div className="w-full h-full bg-neutral-100 overflow-hidden relative">
                    {heroImg ? (
                      <img 
                        src={heroImg} 
                        alt="Hero Portrait" 
                        className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500" 
                      />
                    ) : (
                      <div className="w-full h-full bg-neutral-200" />
                    )}
                 </div>
              </div>
           </motion.div>

           {/* RIGHT: Location & Description */}
           <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex-1 flex flex-col items-center md:items-end text-center md:text-right gap-4 w-full md:w-auto"
           >
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                 {heroData?.location || "Based in Italy"}
                 <Globe className="w-4 h-4 text-orange-500" />
              </div>
              
              <p className="text-sm md:text-base leading-relaxed text-muted-foreground max-w-xs">
                 {heroData?.subtitle || "Crafting ergonomic and accessible digital experiences bridging user needs and business goals."}
              </p>
           </motion.div>

        </div>

      </motion.div>
      
    </section>
  );
}
