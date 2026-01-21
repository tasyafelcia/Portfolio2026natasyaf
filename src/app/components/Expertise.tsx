import { motion } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { useContent } from '@/app/context/ContentContext';
import { cn } from '@/lib/utils';

export function Expertise() {
  const { content } = useContent();
  const { expertise } = content;

  if (!expertise) return null;

  // Define the solid colors requested
  const CHIP_COLORS = [
    { bg: "bg-orange-500", text: "text-white" },
    { bg: "bg-blue-600", text: "text-white" },
    { bg: "bg-yellow-400", text: "text-black" },
    { bg: "bg-black", text: "text-white" },
    { bg: "bg-white", text: "text-black" },
  ];

  return (
    <section className="py-24 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeading subtitle={expertise.subtitle || "A comprehensive toolkit refined over years of practice."}>
          {expertise.title || "Expertise & Toolkit"}
        </SectionHeading>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {(expertise.items || []).map((category, index) => {
            // Dynamically resolve the icon component from LucideIcons
            // @ts-ignore - We are accessing the module dynamically
            const IconComponent = LucideIcons[category.iconName as keyof typeof LucideIcons] || LucideIcons.HelpCircle;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* 
                  Custom "Thinner Border" Card
                  Using direct nev-wrapper/surface implementation to override border width 
                */}
                <div className="nev-wrapper rounded-[2rem] p-[4px] h-full">
                  <div 
                    className="nev-surface w-full h-full rounded-[calc(2rem-4px)] relative overflow-hidden bg-card p-5 md:p-6 flex flex-col justify-start"
                    style={{ borderWidth: '1px' }} // THIN BORDER OVERRIDE
                  >
                    
                    <div className="flex items-center gap-3 mb-4 border-b border-border pb-4">
                      <div className="p-2 rounded-lg neuro-inset bg-background text-foreground flex-shrink-0">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <h3 className="text-lg font-bold text-foreground">{category.title}</h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => {
                         // Pick color based on global index across all categories? 
                         // Or just local index? Local is simpler but might repeat patterns.
                         // Let's mix it up by using both indices to select a color.
                         const colorIndex = (index * 3 + skillIndex) % CHIP_COLORS.length;
                         const theme = CHIP_COLORS[colorIndex];

                         return (
                            <motion.span 
                              key={skillIndex}
                              whileHover={{ scale: 1.05 }}
                              className={cn(
                                "px-4 py-2 rounded-full text-xs font-bold shadow-sm cursor-default",
                                theme.bg,
                                theme.text
                              )}
                            >
                              {skill}
                            </motion.span>
                         );
                      })}
                    </div>

                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
