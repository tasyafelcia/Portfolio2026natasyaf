import { Mail, Linkedin } from 'lucide-react';
import { Button } from './Button';
import { PixelPet } from './PixelPet';
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

interface FooterData {
  copyrightName: string;
  socials: Array<{ platform: string; url: string }>;
}

export function Footer() {
  const [footerData, setFooterData] = useState<FooterData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFooterData = async () => {
      try {
        const { data, error } = await supabase
          .from('footer')
          .select('*')
          .single();

        if (error) throw error;
        setFooterData(data);
      } catch (error) {
        console.error('Error fetching footer data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFooterData();
  }, []);

  if (loading) {
    return <footer className="py-24 px-6 bg-background/50" />;
  }

  return (
    <footer id="contact" className="py-24 px-6 relative overflow-hidden border-t border-border bg-background/50">
      <div className="max-w-3xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">Let's build something <br />meaningful together.</h2>
        <p className="text-lg text-muted-foreground mb-12 max-w-xl mx-auto">
          I'm currently available for full-time roles and select freelance projects. 
          Feel free to reach out if you have a project in mind or just want to say hello.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
          <Button variant="primary" icon={Mail} href="mailto:natasyafelicia22@gmail.com">
            natasyafelicia22@gmail.com
          </Button>
          <Button variant="secondary" icon={Linkedin} href="https://www.linkedin.com/in/natasyafelicia/">
            LinkedIn Profile
          </Button>
        </div>
        {/* Pixel Pet Section */}
        <PixelPet />
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} {footerData?.copyrightName || 'Natasha Felicia'}. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            {footerData?.socials && footerData.socials.map((social, idx) => (
              <a key={idx} href={social.url} className="hover:text-foreground transition-colors">{social.platform}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

