import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ExternalLink, Calendar, Tag, PenTool, Play } from 'lucide-react';
import type { ProjectData as Project } from '@/app/context/ContentContext';
import { Button } from './Button';
import { GlassCard } from './GlassCard';

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
}

export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const displayImages = project.gallery && project.gallery.length > 0 
    ? [project.image, ...project.gallery] 
    : [project.image];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-background/90 backdrop-blur-sm overflow-y-auto"
      >
        <div className="min-h-screen p-4 md:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            
            {/* Header / Nav */}
            <div className="flex justify-between items-center sticky top-0 z-50 py-4 mix-blend-difference text-white">
               <Button variant="secondary" onClick={onClose} icon={ArrowLeft} className="shadow-2xl">
                 Back
               </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-8 space-y-8">
                <GlassCard className="p-0! overflow-hidden! border-none!">
                   <motion.div 
                     initial={{ scale: 1.05 }}
                     animate={{ scale: 1 }}
                     transition={{ duration: 0.5 }}
                     className="relative aspect-video w-full overflow-hidden rounded-[1.5rem]"
                   >
                     {project.video ? (
                        <video 
                          src={project.video} 
                          controls 
                          autoPlay
                          muted
                          loop
                          className="w-full h-full object-cover"
                          poster={project.image}
                        />
                      ) : (
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                      )}
                   </motion.div>
                </GlassCard>

                <div className="space-y-6">
                  <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">{project.title}</h1>
                  <p className="text-lg md:text-xl leading-relaxed text-muted-foreground whitespace-pre-line">
                    {project.description}
                  </p>
                </div>

                {/* Gallery Grid */}
                {displayImages.length > 1 && (
                  <div className="grid grid-cols-2 gap-4">
                    {displayImages.slice(1).map((img, i) => (
                      <div key={i} className="nev-wrapper p-[3px] rounded-2xl overflow-hidden">
                         <img src={img} className="rounded-xl w-full h-auto object-cover hover:scale-105 transition-transform duration-500" />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Sidebar Info */}
              <div className="lg:col-span-4 space-y-6">
                <GlassCard className="sticky top-24">
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">Project Details</h3>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-background/50 text-primary"><PenTool size={18}/></div>
                          <div>
                            <span className="block text-xs text-muted-foreground">Role</span>
                            <span className="font-medium">{project.role || "Lead Designer"}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                           <div className="p-2 rounded-lg bg-background/50 text-primary"><Calendar size={18}/></div>
                           <div>
                            <span className="block text-xs text-muted-foreground">Timeline</span>
                            <span className="font-medium">{project.timeline || "N/A"}</span>
                          </div>
                        </div>
                         <div className="flex items-center gap-3">
                           <div className="p-2 rounded-lg bg-background/50 text-primary"><Tag size={18}/></div>
                           <div>
                            <span className="block text-xs text-muted-foreground">Category</span>
                            <span className="font-medium">{project.category}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {project.link && (
                      <div className="pt-6 border-t border-dashed border-foreground/10">
                        <Button href={project.link} variant="primary" icon={ExternalLink} className="w-full justify-center">
                          View Live Project
                        </Button>
                      </div>
                    )}
                  </div>
                </GlassCard>
              </div>
            </div>

          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
