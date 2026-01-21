import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Mail } from 'lucide-react';
import { GlassCard } from '@/app/components/GlassCard';
import { PixelGrid } from '@/app/components/PixelGrid';
// Imports from Figma assets
import imgAlex from "figma:asset/62cb8cfe63a399300ff7c65f8d8202a18f5c5847.png";
import imgProject1 from "figma:asset/e26468e0159c228f6109a0199f177e942d569ddb.png";
import imgProject2 from "figma:asset/40be090f4327cb11acafd061dc41978706936a08.png";

interface HomePageProps {
  onOpenProject: () => void;
}

export function HomePage({ onOpenProject }: HomePageProps) {
  return (
    <div className="min-h-screen bg-[#E0E5EC] text-[#4a4a4a] p-6 md:p-12 font-sans overflow-hidden relative">
      {/* Background Ambience */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-200/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-200/40 rounded-full blur-[100px] pointer-events-none" />

      <main className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          
          {/* Header / Top Bar */}
          <GlassCard variant="glass" className="self-start px-6 py-2 flex items-center gap-4 rounded-full">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
              <img src={imgAlex} alt="Alex Morgan" className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-gray-800">Alex Morgan</h1>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Product Designer</p>
            </div>
          </GlassCard>

          {/* Main Heading */}
          <div className="space-y-4">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-800 leading-tight">
              Bridging User Needs, <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-orange-500">
                Business Strategy & UI.
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
              I craft scalable design systems and intuitive digital experiences that solve complex problems with clarity and elegance.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <GlassCard 
              variant="pressed" 
              className="group cursor-pointer px-8 py-4 flex items-center gap-2 text-gray-700 font-medium hover:text-blue-600 active:scale-95"
              onClick={onOpenProject}
            >
              <span>View Selected Work</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </GlassCard>
            
            <GlassCard 
              variant="neuro" 
              className="cursor-pointer px-8 py-4 flex items-center gap-2 text-gray-700 font-medium hover:text-orange-500 active:scale-95"
            >
              <span>Contact Me</span>
              <Mail className="w-4 h-4" />
            </GlassCard>
          </div>

          {/* Featured Projects Preview (Mini) */}
          <div className="mt-12">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Selected Work</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GlassCard className="p-4 cursor-pointer hover:-translate-y-1 transition-transform" onClick={onOpenProject}>
                <div className="rounded-2xl overflow-hidden aspect-video mb-4 shadow-inner">
                  <img src={imgProject1} alt="Project 1" className="w-full h-full object-cover" />
                </div>
                <h4 className="font-bold text-lg">Nova Financial</h4>
                <p className="text-sm text-gray-500">Fintech Dashboard</p>
              </GlassCard>
              <GlassCard className="p-4 cursor-pointer hover:-translate-y-1 transition-transform" onClick={onOpenProject}>
                <div className="rounded-2xl overflow-hidden aspect-video mb-4 shadow-inner">
                  <img src={imgProject2} alt="Project 2" className="w-full h-full object-cover" />
                </div>
                <h4 className="font-bold text-lg">Zenith OS</h4>
                <p className="text-sm text-gray-500">System Architecture</p>
              </GlassCard>
            </div>
          </div>

        </div>

        {/* Right Content - Visuals */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
           <GlassCard variant="combined" className="p-8 relative z-10 w-full max-w-md">
              <div className="absolute top-4 right-4 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="mt-6">
                <h3 className="font-bold text-gray-700 mb-4">Expertise & Toolkit</h3>
                <PixelGrid />
              </div>
           </GlassCard>
           
           {/* Decorative elements behind */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-white/10 to-white/0 rounded-full blur-3xl pointer-events-none" />
        </div>

      </main>
    </div>
  );
}
