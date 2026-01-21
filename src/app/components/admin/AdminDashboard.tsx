import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useContent, SiteContent, HeroContent, AboutContent, FooterContent, ProjectData } from '@/app/context/ContentContext';
import { 
  LayoutDashboard, 
  Type, 
  Image as ImageIcon, 
  Layers, 
  MessageSquare, 
  Save, 
  X, 
  Plus, 
  Trash2, 
  Edit2,
  ChevronRight,
  Monitor,
  Upload,
  Loader2,
  FileText,
  Briefcase
} from 'lucide-react';
import { projectId, publicAnonKey } from '/utils/supabase/info';

type Tab = 'hero' | 'about' | 'expertise' | 'projects' | 'footer';

export function AdminDashboard() {
  const { content, updateHero, updateAbout, updateExpertise, updateFooter, updateProject, addProject, deleteProject, toggleAdmin } = useContent();
  const [activeTab, setActiveTab] = useState<Tab>('hero');
  const [editingProject, setEditingProject] = useState<ProjectData | null>(null);

  // --- SUB-COMPONENTS ---

  const SidebarItem = ({ tab, icon: Icon, label }: { tab: Tab; icon: any; label: string }) => (
    <button
      onClick={() => { setActiveTab(tab); setEditingProject(null); }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        activeTab === tab 
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
      }`}
    >
      <Icon size={18} />
      <span className="font-medium text-sm">{label}</span>
      {activeTab === tab && <ChevronRight size={14} className="ml-auto opacity-50" />}
    </button>
  );

  const InputGroup = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</label>
      {children}
    </div>
  );

  const TextInput = ({ value, onChange, placeholder }: { value: string; onChange: (val: string) => void; placeholder?: string }) => (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-slate-600"
    />
  );

  const TextArea = ({ value, onChange, rows = 3 }: { value: string; onChange: (val: string) => void; rows?: number }) => (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      className="w-full px-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none placeholder:text-slate-600"
    />
  );

  const uploadFile = async (file: File): Promise<string> => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-2e389619/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: formData
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const data = await response.json();
      return data.url;
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Failed to upload image. Please try again.');
      return '';
    }
  };

  const ImageUpload = ({ value, onChange }: { value: string; onChange: (val: string) => void }) => {
    const [isUploading, setIsUploading] = useState(false);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      setIsUploading(true);
      const url = await uploadFile(file);
      setIsUploading(false);
      
      if (url) {
        onChange(url);
      }
    };

    return (
      <div className="space-y-3">
        <div className="flex gap-4 items-start">
          <div className="w-20 h-20 rounded-lg overflow-hidden bg-slate-800 border border-slate-700 shrink-0 relative">
            {value ? (
              <img src={value} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-600">
                <ImageIcon size={24} />
              </div>
            )}
            {isUploading && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <Loader2 className="w-6 h-6 text-white animate-spin" />
              </div>
            )}
          </div>
          <div className="flex-grow space-y-3">
            <div className="flex items-center gap-2">
               <label className="cursor-pointer px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                 <Upload size={16} />
                 Upload Image
                 <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
               </label>
               <span className="text-xs text-slate-500">or paste URL below</span>
            </div>
            <TextInput value={value} onChange={onChange} placeholder="https://..." />
          </div>
        </div>
      </div>
    );
  };

  // --- TAB CONTENT RENDERERS ---

  const RenderHeroForm = () => {
    const [localHero, setLocalHero] = useState(content.hero);
    const [isDirty, setIsDirty] = useState(false);

    const updateLocal = (updates: Partial<typeof content.hero>) => {
      setLocalHero(prev => ({ ...prev, ...updates }));
      setIsDirty(true);
    };

    const handleSave = () => {
      updateHero(localHero);
      setIsDirty(false);
    };

    return (
      <div className="space-y-6 max-w-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <LayoutDashboard className="text-blue-500" /> Hero Section
          </h2>
          {isDirty && (
            <button 
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium flex items-center gap-2 animate-in fade-in"
            >
              <Save size={16} /> Save Changes
            </button>
          )}
        </div>
        
        <div className="grid grid-cols-2 gap-6">
          <InputGroup label="Name (Top Left)">
            <TextInput value={localHero.name} onChange={(v) => updateLocal({ name: v })} />
          </InputGroup>
          <InputGroup label="Role">
            <TextInput value={localHero.role} onChange={(v) => updateLocal({ role: v })} />
          </InputGroup>
        </div>

        <div className="grid grid-cols-2 gap-6">
            <InputGroup label="Location">
                <TextInput value={localHero.location || ""} onChange={(v) => updateLocal({ location: v })} />
            </InputGroup>
             <InputGroup label="Year">
                <TextInput value={localHero.year || ""} onChange={(v) => updateLocal({ year: v })} />
            </InputGroup>
        </div>

        <InputGroup label="Headline Line 1">
          <TextInput value={localHero.titleLine1} onChange={(v) => updateLocal({ titleLine1: v })} />
        </InputGroup>
        
        <InputGroup label="Headline Line 2">
          <TextInput value={localHero.titleLine2} onChange={(v) => updateLocal({ titleLine2: v })} />
        </InputGroup>

        <InputGroup label="Subtitle">
          <TextArea value={localHero.subtitle} onChange={(v) => updateLocal({ subtitle: v })} />
        </InputGroup>

        <div className="space-y-4">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Hero Stack Images</label>
            {(localHero.heroImages || []).map((img, idx) => (
                <div key={idx} className="relative group p-4 rounded-xl bg-slate-800/50 border border-slate-700">
                     <button 
                         onClick={() => {
                           const newImages = [...(localHero.heroImages || [])];
                           newImages.splice(idx, 1);
                           updateLocal({ heroImages: newImages });
                         }}
                         className="absolute top-2 right-2 p-1.5 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-lg transition-colors z-10"
                       >
                         <Trash2 size={16} />
                       </button>
                    <ImageUpload value={img} onChange={(v) => {
                        const newImages = [...(localHero.heroImages || [])];
                        newImages[idx] = v;
                        updateLocal({ heroImages: newImages });
                    }} />
                </div>
            ))}
             <button 
                onClick={() => updateLocal({ 
                  heroImages: [...(localHero.heroImages || []), ""] 
                })}
                className="w-full py-3 border-2 border-dashed border-slate-700 rounded-xl text-slate-500 hover:border-slate-500 hover:text-slate-300 font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Plus size={18} /> Add Hero Image
              </button>
        </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <InputGroup label="Primary Button Text">
                 <TextInput value={localHero.primaryButtonText} onChange={(v) => updateLocal({ primaryButtonText: v })} />
              </InputGroup>
              <InputGroup label="Link (e.g. #work)">
                 <TextInput 
                   value={localHero.primaryButtonLink || "#work"} 
                   onChange={(v) => updateLocal({ primaryButtonLink: v })} 
                   placeholder="#work"
                 />
              </InputGroup>
            </div>
            
            <div className="space-y-4">
              <InputGroup label="Secondary Button Text">
                 <TextInput value={localHero.secondaryButtonText} onChange={(v) => updateLocal({ secondaryButtonText: v })} />
              </InputGroup>
              <InputGroup label="Link (e.g. #contact)">
                 <TextInput 
                   value={localHero.secondaryButtonLink || "#contact"} 
                   onChange={(v) => updateLocal({ secondaryButtonLink: v })} 
                   placeholder="#contact"
                 />
              </InputGroup>
            </div>
          </div>
        
        <InputGroup label="Avatar Image (Optional)">
          <ImageUpload value={localHero.avatarImage} onChange={(v) => updateLocal({ avatarImage: v })} />
        </InputGroup>

        <InputGroup label="Background Image">
          <ImageUpload value={localHero.heroBackgroundImage} onChange={(v) => updateLocal({ heroBackgroundImage: v })} />
        </InputGroup>
      </div>
    );
  };

  const RenderAboutForm = () => {
    const [localAbout, setLocalAbout] = useState(content.about);
    const [isDirty, setIsDirty] = useState(false);

    const updateLocal = (updates: Partial<typeof content.about>) => {
      setLocalAbout(prev => ({ ...prev, ...updates }));
      setIsDirty(true);
    };

    const handleSave = () => {
      updateAbout(localAbout);
      setIsDirty(false);
    };

    return (
      <div className="space-y-6 max-w-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <Type className="text-purple-500" /> About Section
          </h2>
          {isDirty && (
            <button 
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium flex items-center gap-2 animate-in fade-in"
            >
              <Save size={16} /> Save Changes
            </button>
          )}
        </div>

        <InputGroup label="Tagline Line 1">
          <TextInput value={localAbout.taglineLine1} onChange={(v) => updateLocal({ taglineLine1: v })} />
        </InputGroup>
        
        <InputGroup label="Tagline Line 2">
          <TextInput value={localAbout.taglineLine2} onChange={(v) => updateLocal({ taglineLine2: v })} />
        </InputGroup>

        <InputGroup label="Description Paragraph 1">
          <TextArea value={localAbout.descriptionParagraph1} onChange={(v) => updateLocal({ descriptionParagraph1: v })} rows={4} />
        </InputGroup>

        <InputGroup label="Description Paragraph 2">
          <TextArea value={localAbout.descriptionParagraph2} onChange={(v) => updateLocal({ descriptionParagraph2: v })} rows={4} />
        </InputGroup>

        <InputGroup label="Skills (Comma separated)">
          <TextInput 
            value={localAbout.skills.join(", ")} 
            onChange={(v) => updateLocal({ skills: v.split(",").map(s => s.trim()).filter(Boolean) })} 
            placeholder="e.g. React, Design, Strategy"
          />
        </InputGroup>
      </div>
    );
  };

  const RenderExpertiseForm = () => {
    const [localExpertise, setLocalExpertise] = useState(content.expertise);
    const [isDirty, setIsDirty] = useState(false);

    const updateLocal = (updates: Partial<typeof content.expertise>) => {
      setLocalExpertise(prev => ({ ...prev, ...updates }));
      setIsDirty(true);
    };

    const handleSave = () => {
      updateExpertise(localExpertise);
      setIsDirty(false);
    };

    return (
      <div className="space-y-6 max-w-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <Briefcase className="text-orange-500" /> Expertise & Toolkit
          </h2>
          {isDirty && (
            <button 
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium flex items-center gap-2 animate-in fade-in"
            >
              <Save size={16} /> Save Changes
            </button>
          )}
        </div>

        <InputGroup label="Section Title">
          <TextInput value={localExpertise.title} onChange={(v) => updateLocal({ title: v })} />
        </InputGroup>
        
        <InputGroup label="Section Subtitle">
          <TextArea value={localExpertise.subtitle} onChange={(v) => updateLocal({ subtitle: v })} rows={2} />
        </InputGroup>

        <div className="space-y-4 pt-4">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Expertise Cards</label>
          
          {localExpertise.items.map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 space-y-4 relative group">
              <button 
                onClick={() => {
                   const newItems = [...localExpertise.items];
                   newItems.splice(idx, 1);
                   updateLocal({ items: newItems });
                }}
                className="absolute top-4 right-4 p-1.5 text-slate-500 hover:bg-red-900/20 hover:text-red-400 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
              >
                <Trash2 size={16} />
              </button>

              <div className="grid grid-cols-2 gap-4">
                <InputGroup label="Card Title">
                  <TextInput 
                    value={item.title} 
                    onChange={(v) => {
                       const newItems = [...localExpertise.items];
                       newItems[idx].title = v;
                       updateLocal({ items: newItems });
                    }} 
                  />
                </InputGroup>
                <InputGroup label="Icon Name (Lucide Icon)">
                  <TextInput 
                    value={item.iconName} 
                    onChange={(v) => {
                       const newItems = [...localExpertise.items];
                       newItems[idx].iconName = v;
                       updateLocal({ items: newItems });
                    }} 
                    placeholder="e.g. Layers, Code, Search"
                  />
                </InputGroup>
              </div>

              <InputGroup label="Skills (Comma separated)">
                <TextArea 
                  value={item.skills.join(", ")} 
                  onChange={(v) => {
                     const newItems = [...localExpertise.items];
                     newItems[idx].skills = v.split(",").map(s => s.trim()).filter(Boolean);
                     updateLocal({ items: newItems });
                  }}
                  rows={2}
                  placeholder="e.g. Design Systems, Prototyping"
                />
              </InputGroup>
            </div>
          ))}

          <button 
            onClick={() => updateLocal({ 
              items: [...localExpertise.items, { title: "New Area", iconName: "HelpCircle", skills: ["Skill 1", "Skill 2"] }] 
            })}
            className="w-full py-3 border-2 border-dashed border-slate-700 rounded-xl text-slate-500 hover:border-slate-500 hover:text-slate-300 font-medium transition-colors flex items-center justify-center gap-2"
          >
            <Plus size={18} /> Add Expertise Card
          </button>
        </div>
      </div>
    );
  };

  const RenderProjectsForm = () => {
    if (editingProject) {
      return (
        <div className="space-y-6 max-w-2xl animate-in slide-in-from-right duration-300">
           <div className="flex items-center gap-4 mb-6">
             <button 
               onClick={() => setEditingProject(null)}
               className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
             >
               <X size={20} />
             </button>
             <h2 className="text-2xl font-bold text-white">
               {editingProject.id ? 'Edit Project' : 'New Project'}
             </h2>
           </div>

           <div className="grid grid-cols-2 gap-6">
             <InputGroup label="Title">
               <TextInput 
                 value={editingProject.title} 
                 onChange={(v) => setEditingProject({ ...editingProject, title: v })} 
               />
             </InputGroup>
             <InputGroup label="Category">
               <TextInput 
                 value={editingProject.category} 
                 onChange={(v) => setEditingProject({ ...editingProject, category: v })} 
               />
             </InputGroup>
           </div>

           <InputGroup label="Role">
             <TextInput 
               value={editingProject.role || ""} 
               onChange={(v) => setEditingProject({ ...editingProject, role: v })} 
             />
           </InputGroup>

           <InputGroup label="Description">
             <TextArea 
               value={editingProject.description} 
               onChange={(v) => setEditingProject({ ...editingProject, description: v })} 
               rows={8}
             />
           </InputGroup>

           <InputGroup label="Timeline">
             <TextInput 
               value={editingProject.timeline || ""} 
               onChange={(v) => setEditingProject({ ...editingProject, timeline: v })} 
               placeholder="e.g. 3 Months, Jan 2023 - Mar 2023"
             />
           </InputGroup>

           <div className="space-y-6 pt-2 pb-4 border-b border-slate-800">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <ImageIcon size={16} /> Media Assets
              </h3>

              <InputGroup label="Card Thumbnail (Main Image)">
                <ImageUpload 
                  value={editingProject.image} 
                  onChange={(v) => setEditingProject({ ...editingProject, image: v })} 
                />
              </InputGroup>

              <div className="space-y-4">
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
                   Project Highlights (Gallery)
                </label>
                
                <div className="space-y-4">
                  {(editingProject.gallery || []).map((img, idx) => (
                    <div key={idx} className="relative group p-4 rounded-xl bg-slate-800/50 border border-slate-700">
                       <button 
                         onClick={() => {
                           const newGallery = [...(editingProject.gallery || [])];
                           newGallery.splice(idx, 1);
                           setEditingProject({ ...editingProject, gallery: newGallery });
                         }}
                         className="absolute top-2 right-2 p-1.5 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-lg transition-colors z-10"
                       >
                         <Trash2 size={16} />
                       </button>
                       <ImageUpload 
                         value={img} 
                         onChange={(v) => {
                           const newGallery = [...(editingProject.gallery || [])];
                           newGallery[idx] = v;
                           setEditingProject({ ...editingProject, gallery: newGallery });
                         }} 
                       />
                    </div>
                  ))}
                  
                  <button 
                    onClick={() => setEditingProject({ 
                      ...editingProject, 
                      gallery: [...(editingProject.gallery || []), ""] 
                    })}
                    className="w-full py-3 border-2 border-dashed border-slate-700 rounded-xl text-slate-500 hover:border-slate-500 hover:text-slate-300 font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <Plus size={18} /> Add Gallery Image
                  </button>
                </div>
              </div>
           </div>
           
           <div className="grid grid-cols-2 gap-6">
             <InputGroup label="Video URL (Optional)">
                <TextInput 
                  value={editingProject.video || ""} 
                  onChange={(v) => setEditingProject({ ...editingProject, video: v })} 
                  placeholder="https://..."
                />
             </InputGroup>
             <InputGroup label="Live Website / App URL (Optional)">
                <TextInput 
                  value={editingProject.link || ""} 
                  onChange={(v) => setEditingProject({ ...editingProject, link: v })} 
                  placeholder="https://example.com"
                />
             </InputGroup>
           </div>

           <div className="grid grid-cols-2 gap-6 p-4 rounded-xl bg-slate-800/50 border border-slate-700">
             <div className="col-span-2 flex items-center gap-2 mb-2 text-blue-400 font-bold text-sm uppercase tracking-wider">
               <FileText size={14} /> Case Study CTA
             </div>
             <InputGroup label="Button Text (Default: View Case Study)">
               <TextInput 
                 value={editingProject.caseStudyText || ""} 
                 onChange={(v) => setEditingProject({ ...editingProject, caseStudyText: v })} 
                 placeholder="e.g. Read Case Study"
               />
             </InputGroup>
             <InputGroup label="Case Study URL">
               <TextInput 
                 value={editingProject.caseStudyUrl || ""} 
                 onChange={(v) => setEditingProject({ ...editingProject, caseStudyUrl: v })} 
                 placeholder="https://..."
               />
             </InputGroup>
           </div>

           <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button 
                onClick={() => setEditingProject(null)}
                className="px-6 py-2.5 rounded-lg text-slate-300 hover:text-white font-medium hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  if (editingProject.id) {
                    updateProject(editingProject.id, editingProject);
                  } else {
                    addProject({ ...editingProject, id: Math.random().toString(36).substr(2, 9) });
                  }
                  setEditingProject(null);
                }}
                className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-900/20 transition-all active:scale-95"
              >
                Save Project
              </button>
           </div>
        </div>
      );
    }

    const allProjects = [...content.projects, ...content.otherProjects];

    return (
      <div className="space-y-6">
         <div className="flex justify-between items-center mb-6">
           <h2 className="text-2xl font-bold text-white flex items-center gap-3">
             <Layers className="text-emerald-500" /> All Projects
           </h2>
           <button 
             onClick={() => setEditingProject({
               title: "", category: "", description: "", image: "", role: "", gallery: [], link: ""
             })}
             className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-medium text-sm transition-colors"
           >
             <Plus size={16} /> Add New
           </button>
         </div>

         <div className="grid grid-cols-1 gap-4">
           {allProjects.map((p, i) => (
             <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-slate-600 transition-colors group">
                <div className="w-16 h-12 rounded-md overflow-hidden bg-slate-700 shrink-0">
                  <img src={p.image} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow min-w-0">
                  <h3 className="font-bold text-slate-200 truncate">{p.title}</h3>
                  <p className="text-xs text-slate-400 truncate">{p.category}</p>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => setEditingProject(p)}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button 
                    onClick={() => {
                      if(window.confirm('Are you sure you want to delete this project?')) {
                        deleteProject(p.id!);
                      }
                    }}
                    className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
             </div>
           ))}
         </div>
      </div>
    );
  };

  const RenderFooterForm = () => {
    const [localFooter, setLocalFooter] = useState(content.footer);
    const [isDirty, setIsDirty] = useState(false);

    const updateLocal = (updates: Partial<typeof content.footer>) => {
      setLocalFooter(prev => ({ ...prev, ...updates }));
      setIsDirty(true);
    };

    const handleSave = () => {
      updateFooter(localFooter);
      setIsDirty(false);
    };

    return (
      <div className="space-y-6 max-w-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <MessageSquare className="text-orange-500" /> Footer & Socials
          </h2>
          {isDirty && (
            <button 
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium flex items-center gap-2 animate-in fade-in"
            >
              <Save size={16} /> Save Changes
            </button>
          )}
        </div>

        <InputGroup label="Copyright Name">
          <TextInput value={localFooter.copyrightName} onChange={(v) => updateLocal({ copyrightName: v })} />
        </InputGroup>

        <div className="space-y-4 pt-4">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Social Links</label>
          {localFooter.socials.map((social, idx) => (
            <div key={idx} className="flex gap-4">
              <div className="w-1/3">
                <TextInput 
                  value={social.platform} 
                  onChange={(v) => {
                     const newSocials = [...localFooter.socials];
                     newSocials[idx].platform = v;
                     updateLocal({ socials: newSocials });
                  }} 
                />
              </div>
              <div className="w-2/3">
                <TextInput 
                  value={social.url} 
                  onChange={(v) => {
                     const newSocials = [...localFooter.socials];
                     newSocials[idx].url = v;
                     updateLocal({ socials: newSocials });
                  }} 
                />
              </div>
            </div>
          ))}
          <button 
            onClick={() => updateLocal({ socials: [...localFooter.socials, { platform: "New", url: "#" }] })}
            className="text-sm text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1"
          >
            <Plus size={14} /> Add Social Link
          </button>
        </div>
      </div>
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-[#0a0a0a] flex text-slate-300 font-sans"
    >
      {/* Sidebar */}
      <div className="w-64 border-r border-slate-800 p-6 flex flex-col bg-[#0f0f0f]">
        <div className="mb-10 flex items-center gap-3 px-2 text-white">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold">A</div>
          <span className="font-bold tracking-tight">Admin</span>
        </div>
        
        <nav className="space-y-2 flex-grow">
          <SidebarItem tab="hero" icon={LayoutDashboard} label="Hero Section" />
          <SidebarItem tab="about" icon={Type} label="About & Skills" />
          <SidebarItem tab="expertise" icon={Briefcase} label="Expertise & Toolkit" />
          <SidebarItem tab="projects" icon={Layers} label="Projects" />
          <SidebarItem tab="footer" icon={MessageSquare} label="Footer" />
        </nav>

        <div className="pt-6 border-t border-slate-800">
          <button 
            onClick={toggleAdmin}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-900/10 hover:text-red-400 transition-colors"
          >
            <Monitor size={18} />
            <span className="font-medium text-sm">Exit to Site</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow overflow-y-auto bg-[#0a0a0a]">
        <div className="p-10">
          {activeTab === 'hero' && <RenderHeroForm />}
          {activeTab === 'about' && <RenderAboutForm />}
          {activeTab === 'expertise' && <RenderExpertiseForm />}
          {activeTab === 'projects' && <RenderProjectsForm />}
          {activeTab === 'footer' && <RenderFooterForm />}
        </div>
      </div>
    </motion.div>
  );
}
