import { motion } from 'motion/react';
import { Search, Code, Zap } from 'lucide-react';
import { CardBunny } from './CardBunny';
import { PixelGrid } from './PixelGrid';
import { NoiseTexture } from './NoiseTexture';
import { useContent } from '@/app/context/ContentContext';

export function Introduction() {
  const { content } = useContent();
  const { about } = content;

  return (
    <section className="py-32 px-6 relative border-b border-border">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left Column: Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative pb-0 md:pb-16 overflow-hidden rounded-[2rem]"
          >
            <div className="hidden md:block">
              <CardBunny duration={15} />
            </div>
            
            <div className="flex items-center gap-3 mb-8">
               <div className="h-[2px] w-12 bg-border shadow-[0_1px_0_rgba(255,255,255,0.8)] dark:shadow-none" />
               <span className="text-sm font-mono text-muted-foreground uppercase tracking-widest">About Me</span>
            </div>
            
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-8 leading-tight">
              {about.taglineLine1}<br/> 
              <span className="text-muted-foreground">{about.taglineLine2}</span>
            </h3>
            
            <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed">
              <p>{about.descriptionParagraph1}</p>
              <p>{about.descriptionParagraph2}</p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
               {/* Metadata Badges - Low profile */}
               {about.skills.map((item, i) => (
                 <div key={item} className="relative px-4 py-2 rounded-full overflow-hidden neuro-card text-sm font-medium text-foreground flex items-center gap-2">
                   <div className="hidden md:block opacity-10">
                      <NoiseTexture />
                   </div>
                   {i === 0 ? <Zap className="w-3 h-3" /> : i === 1 ? <Code className="w-3 h-3" /> : <Search className="w-3 h-3" />} 
                   <span className="relative z-10">{item}</span>
                 </div>
               ))}
            </div>
          </motion.div>

          {/* Right Column: Visual Asset */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="hidden md:flex justify-center md:justify-end"
          >
            <div className="relative p-8 rounded-2xl neuro-inset bg-background/50">
              <PixelGrid />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
