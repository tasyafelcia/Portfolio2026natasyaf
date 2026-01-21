import React from 'react';
import Slider from 'react-slick';
import { ArrowLeft, Play, ExternalLink, Github } from 'lucide-react';
import { GlassCard } from '@/app/components/GlassCard';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Carousel Images
const images = [
  "https://images.unsplash.com/photo-1476357471311-43c0db9fb2b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWJzaXRlJTIwaW50ZXJmYWNlJTIwZGVzaWdufGVufDF8fHx8MTc2ODkwNDEzN3ww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1521391406205-4a6af174a4c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjB1aSUyMGRlc2lnbnxlbnwxfHx8fDE3Njg4NDY2Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1691725909676-105654d24649?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmQlMjB1c2VyJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc2ODkwNDE1N3ww&ixlib=rb-4.1.0&q=80&w=1080"
];

interface ProjectPageProps {
  onBack: () => void;
}

export function ProjectPage({ onBack }: ProjectPageProps) {
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false, // Clean look
  };

  return (
    <div className="min-h-screen bg-[#E0E5EC] text-[#4a4a4a] p-6 md:p-12 font-sans overflow-y-auto">
       <div className="max-w-5xl mx-auto space-y-8">
         
         {/* Navigation */}
         <div className="flex justify-between items-center">
            <GlassCard 
              variant="neuro" 
              className="px-6 py-3 flex items-center gap-2 cursor-pointer hover:text-blue-600 transition-colors"
              onClick={onBack}
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Hero</span>
            </GlassCard>

            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-orange-500">
              Nova Financial
            </h1>
         </div>

         {/* Carousel Section */}
         <GlassCard variant="combined" className="p-4 md:p-8 overflow-hidden">
            <div className="rounded-2xl overflow-hidden shadow-inner">
               <style>{`
                  .slick-dots li button:before { color: #4a4a4a !important; }
                  .slick-dots li.slick-active button:before { color: #1e90ff !important; }
               `}</style>
               <Slider {...sliderSettings}>
                  {images.map((img, idx) => (
                    <div key={idx} className="outline-none">
                      <div className="aspect-[16/9] w-full relative">
                        <img 
                          src={img} 
                          alt={`Slide ${idx + 1}`} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  ))}
               </Slider>
            </div>
         </GlassCard>

         {/* Content Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Description */}
            <div className="space-y-6">
               <GlassCard variant="glass" className="p-8 h-full">
                  <h2 className="text-xl font-bold mb-4 text-gray-800">Project Overview</h2>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    Nova Financial is a comprehensive fintech dashboard designed to simplify complex financial data for everyday users. 
                    The goal was to create a "glass-like" interface that feels lightweight yet powerful.
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-8">
                    We utilized a neuromorphic design language combined with glassmorphism to establish a hierarchy of information 
                    without overwhelming the user with heavy borders or stark contrasts.
                  </p>

                  <div className="flex gap-4">
                    <GlassCard variant="pressed" className="px-4 py-2 flex gap-2 items-center text-sm font-semibold cursor-pointer">
                       <ExternalLink className="w-4 h-4" />
                       Live Demo
                    </GlassCard>
                    <GlassCard variant="pressed" className="px-4 py-2 flex gap-2 items-center text-sm font-semibold cursor-pointer">
                       <Github className="w-4 h-4" />
                       Source Code
                    </GlassCard>
                  </div>
               </GlassCard>
            </div>

            {/* Video Section */}
            <div className="space-y-6">
               <GlassCard variant="neuro" className="p-8 h-full flex flex-col">
                  <h2 className="text-xl font-bold mb-4 text-gray-800">Walkthrough</h2>
                  <div className="flex-1 rounded-2xl bg-gray-900 relative overflow-hidden group shadow-inner">
                     {/* Fake Video Player UI */}
                     <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center cursor-pointer group-hover:scale-110 transition-transform">
                           <Play className="w-6 h-6 text-white ml-1" fill="white" />
                        </div>
                     </div>
                     <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                        <div className="h-1 bg-white/30 rounded-full overflow-hidden">
                           <div className="h-full w-1/3 bg-blue-500 rounded-full" />
                        </div>
                        <div className="flex justify-between text-white/80 text-xs mt-2">
                           <span>01:23</span>
                           <span>03:45</span>
                        </div>
                     </div>
                     <img 
                        src="https://images.unsplash.com/photo-1691725909676-105654d24649?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmQlMjB1c2VyJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc2ODkwNDE1N3ww&ixlib=rb-4.1.0&q=80&w=1080" 
                        className="w-full h-full object-cover opacity-60"
                        alt="Video Thumbnail"
                     />
                  </div>
                  <p className="text-sm text-gray-500 mt-4 text-center">
                    Watch the interaction design breakdown
                  </p>
               </GlassCard>
            </div>

         </div>

       </div>
    </div>
  );
}
