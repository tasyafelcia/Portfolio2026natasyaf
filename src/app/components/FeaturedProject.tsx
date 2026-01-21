import { motion } from 'motion/react';
import { ArrowRight, Zap } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { ProjectData } from '@/app/context/ContentContext';
import { cn } from '@/lib/utils';

interface FeaturedProjectProps {
  projects: ProjectData[];
  onProjectSelect: (project: ProjectData) => void;
}

export function FeaturedProject({ projects, onProjectSelect }: FeaturedProjectProps) {
  return (
    <section id="work" className="py-24 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeading>Selected Work</SectionHeading>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <motion.div 
                onClick={() => onProjectSelect(project)}
                className="group cursor-pointer hover:-translate-y-2 transition-transform duration-300"
                whileHover={{ scale: 1.01 }} 
              >
                {/* 
                   Selected Work Card with Rounded Neumorphism
                   Using the 'nev-wrapper' + 'nev-surface' structure manually to control padding
                */}
                <div className="nev-wrapper rounded-[2.5rem] p-[4px]">
                  <div className="nev-surface w-full h-full rounded-[calc(2.5rem-4px)] relative overflow-hidden bg-card flex flex-col">
                    
                    {/* Image Area - Top */}
                    <div className="relative h-[280px] md:h-[320px] overflow-hidden border-b border-border bg-muted/20">
                      <motion.div
                         className="w-full h-full"
                         whileHover={{ scale: 1.05 }}
                         transition={{ duration: 0.7, ease: "easeOut" }}
                      >
                        <img 
                          src={project.image}
                          alt={project.title} 
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                        />
                      </motion.div>
                      
                      {/* Floating badge */}
                      <div className="absolute top-6 left-6 z-20">
                        <span className="px-4 py-2 rounded-full nev-wrapper inline-flex items-center justify-center p-[2px]">
                          <span className="nev-surface rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-foreground bg-card">
                            {project.category}
                          </span>
                        </span>
                      </div>
                    </div>

                    {/* Content Area - Bottom */}
                    <div className="p-8 md:p-10 flex flex-col flex-grow relative z-10">
                      <div className="flex items-center gap-2 mb-4 text-muted-foreground text-sm font-medium">
                         <Zap className="w-4 h-4 text-primary" />
                         <span>{project.role}</span>
                      </div>
                      
                      <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 leading-tight">
                        {project.title}
                      </h3>
                      
                      <p className="text-base text-muted-foreground mb-8 leading-relaxed font-light flex-grow line-clamp-3">
                        {project.description}
                      </p>
                      
                      <div className="flex items-center justify-between mt-auto">
                        {project.caseStudyUrl ? (
                          <a 
                            href={project.caseStudyUrl}
                            onClick={(e) => e.stopPropagation()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center text-primary font-bold hover:text-primary/80 transition-colors z-20"
                          >
                            {project.caseStudyText || "View Case Study"} <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                          </a>
                        ) : (
                          <div className="flex items-center text-primary font-bold group-hover:text-primary/80 transition-colors">
                            {project.caseStudyText || "View Case Study"} <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                          </div>
                        )}
                        
                        {project.link && (
                          <a 
                            href={project.link}
                            onClick={(e) => e.stopPropagation()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground hover:underline z-20"
                          >
                            Live Site <Zap className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                  </div>
                </div>

              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
