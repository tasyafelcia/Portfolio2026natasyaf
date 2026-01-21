import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { ProjectData as Project } from '@/app/context/ContentContext';

interface SelectedWorkProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export function SelectedWork({ projects, onSelectProject }: SelectedWorkProps) {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-3xl font-bold text-slate-800">Selected Work</h2>
        <div className="hidden md:block h-[1px] flex-1 bg-slate-200 mx-8" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            layoutId={`card-${project.id}`}
            onClick={() => onSelectProject(project)}
            className="group cursor-pointer"
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-md mb-6 border-4 border-white">
              <motion.img
                layoutId={`image-${project.id}`}
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-slate-800 border border-white/50 shadow-sm">
                {project.category}
              </div>
            </div>

            <div className="px-2">
              <motion.h3 
                layoutId={`title-${project.id}`}
                className="text-2xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors"
              >
                {project.title}
              </motion.h3>
              <p className="text-slate-500 text-sm line-clamp-1 mb-4">
                {project.description}
              </p>
              <div className="flex items-center gap-2 text-blue-600 font-medium text-sm">
                View Case Study <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
