import { useState } from 'react';
import { Hero } from '@/app/components/Hero';
import { Introduction } from '@/app/components/Introduction';
import { Expertise } from '@/app/components/Expertise';
import { FeaturedProject } from '@/app/components/FeaturedProject';
import { ProjectList } from '@/app/components/ProjectList';
import { Footer } from '@/app/components/Footer';
import { ProjectDetail } from '@/app/components/ProjectDetail';
import { ResumeSection } from '@/app/components/ResumeSection';
import { ThemeToggle } from '@/app/components/ThemeToggle';
import { ScrollToTop } from '@/app/components/ScrollToTop';
import { AnimatePresence, motion } from 'motion/react';
import { useContent, ProjectData, ContentProvider } from '@/app/context/ContentContext';
import { AdminDashboard } from '@/app/components/admin/AdminDashboard';
import { cn } from '@/lib/utils';

function PortfolioContent() {
  const [isDark, setIsDark] = useState(true);
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const { content, isAdmin, isLoading } = useContent();

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  if (isLoading) {
    return (
      <div className={`${isDark ? 'dark' : ''} transition-colors duration-500`}>
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
             <div className="nev-wrapper p-1 rounded-full">
                <div className="nev-surface px-8 py-4 flex items-center gap-3 rounded-full">
                   <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                   <span className="text-sm font-mono font-bold tracking-widest text-foreground">
                     LOADING...
                   </span>
                </div>
             </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${isDark ? 'dark' : ''} transition-colors duration-500`}>
      <div className="min-h-screen bg-background text-foreground font-sans antialiased overflow-x-hidden transition-colors duration-500 relative">
        
        {/* Admin Dashboard Overlay */}
        <AnimatePresence>
          {isAdmin && <AdminDashboard />}
        </AnimatePresence>

        {/* Global Grid Background (Grid Strike Subtle) */}
        <div className="fixed inset-0 pointer-events-none z-[0]">
           {/* Grid Pattern */}
           <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(128,128,128,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
           
           {/* Diagonal Strikes / Subtle Lines */}
           <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" 
                style={{ 
                  backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 50%)',
                  backgroundSize: '10px 10px'
                }} 
           />
           
           {/* Vignette */}
           <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-background/80" />
        </div>

        {/* Navigation - Added Background as requested */}
        <nav className={cn(
          "fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center transition-all duration-300",
          // Glassy background with border
          "bg-background/80 backdrop-blur-lg border-b border-white/5 dark:border-white/5 shadow-sm"
        )}>
          <div className="pointer-events-auto">
            <div className="w-12 h-12 rounded-xl nev-wrapper p-[3px] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform active:scale-95">
               <div className="nev-surface w-full h-full rounded-[calc(0.75rem-3px)] flex items-center justify-center font-bold text-foreground bg-card overflow-hidden">
                  {(content.hero.heroImages?.[0] || content.hero.avatarImage) ? (
                    <img 
                      src={content.hero.heroImages?.[0] || content.hero.avatarImage} 
                      alt="Profile" 
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    />
                  ) : (
                    "PD"
                  )}
               </div>
            </div>
          </div>
          
          <div className="pointer-events-auto flex items-center gap-6">
            <div className="hidden md:flex gap-1">
               {/* Nav Links - Subtle pills */}
               {['Home', 'Work', 'Contact'].map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`} 
                    className="px-5 py-2.5 rounded-full text-sm font-semibold text-muted-foreground hover:text-primary hover:bg-black/5 dark:hover:bg-white/5 transition-all"
                  >
                    {item}
                  </a>
               ))}
            </div>
            
            <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
          </div>
        </nav>

        <main className="relative z-10 pt-20">
          <AnimatePresence mode="wait">
            {selectedProject ? (
              <ProjectDetail 
                key="project-detail"
                project={selectedProject} 
                onClose={() => setSelectedProject(null)} 
              />
            ) : (
              <motion.div
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Hero isDark={isDark} />
                <Introduction />
                <Expertise />
                <FeaturedProject projects={content.projects} onProjectSelect={setSelectedProject} />
                <ProjectList projects={content.otherProjects} onProjectSelect={setSelectedProject} />
                <ResumeSection />
                <Footer />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <ScrollToTop />
      </div>
    </div>
  );
}

export function Portfolio() {
  return (
    <ContentProvider>
      <PortfolioContent />
    </ContentProvider>
  );
}
