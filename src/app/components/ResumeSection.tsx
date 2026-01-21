import { FileText } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { Button } from './Button';

export function ResumeSection() {
  return (
    <section className="py-24 px-6 relative z-10">
      <div className="max-w-4xl mx-auto text-center">
        {/* 
            Overriding the border width locally as requested: 
            "card section reduce the outline border to really thin on the Want to see the full picture? card also"
            Applying style={{ borderWidth: '1px' }} to the INNER surface div would be ideal, 
            but GlassCard wraps it.
            GlassCard implementation aliases to 'nev-wrapper' -> 'nev-surface'.
            I'll use a direct implementation here to have full control or add a custom class.
        */}
        <div className="nev-wrapper rounded-[2.5rem] p-[4px]">
           <div 
             className="nev-surface w-full h-full rounded-[calc(2.5rem-4px)] relative overflow-hidden bg-card flex flex-col items-center justify-center py-20 px-8"
             style={{ borderWidth: '1px' }} // Thin border override
           >
              <h2 className="text-4xl font-bold text-foreground mb-6 tracking-tight">Want to see the full picture?</h2>
              <p className="text-muted-foreground mb-10 max-w-lg mx-auto text-lg leading-relaxed">
                My resume details my full work history, education, and technical proficiency in product development.
              </p>
              <Button variant="primary" icon={FileText} className="text-lg">View Resume</Button>
           </div>
        </div>
      </div>
    </section>
  );
}
