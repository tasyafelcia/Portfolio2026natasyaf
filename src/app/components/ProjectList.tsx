import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { MetalCard } from './MetalCard';
import { ProjectData } from '@/app/context/ContentContext';

interface ProjectListProps {
  projects: ProjectData[];
  onProjectSelect: (project: ProjectData) => void;
}

export function ProjectList({ projects, onProjectSelect }: ProjectListProps) {
  return (
    <section className="py-12 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <h4 className="text-xl font-medium text-muted-foreground mb-8 uppercase tracking-widest pl-2">More Selected Work</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <MetalCard hoverEffect onClick={() => onProjectSelect(project)} className="h-full flex flex-col p-0 overflow-hidden group border border-border">
                {/* Thumbnail Image */}
                <div className="h-48 overflow-hidden relative border-b border-border">
                  <div className="absolute inset-0 bg-background/10 z-10 group-hover:opacity-0 transition-opacity duration-500" />
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 grayscale group-hover:grayscale-0 transition-all duration-700 ease-out"
                  />
                </div>
                
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      {/* Inset Badge - Minimal */}
                      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider neuro-inset px-2 py-1 rounded bg-background">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-3 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>
                  {project.caseStudyUrl ? (
                    <a 
                      href={project.caseStudyUrl}
                      onClick={(e) => e.stopPropagation()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-sm text-muted-foreground group-hover:text-foreground transition-colors font-medium hover:underline z-10"
                    >
                      {project.caseStudyText || "View Project"} <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </a>
                  ) : (
                    <div className="flex items-center text-sm text-muted-foreground group-hover:text-foreground transition-colors font-medium">
                      {project.caseStudyText || "View Project"} <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </div>
                  )}
                </div>
              </MetalCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
