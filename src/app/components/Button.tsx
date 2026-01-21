import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "icon";
  icon?: LucideIcon;
  href?: string;
  className?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ 
  children, 
  variant = "secondary", 
  icon: Icon, 
  onClick, 
  href, 
  className = "",
  type = "button",
  ...props 
}, ref) => {
  
  const isPrimary = variant === "primary";
  const isIcon = variant === "icon";

  // CHANGED: Rounded full for the "almost rounded" look (Pill shape)
  const wrapperClasses = cn(
    "nev-wrapper rounded-full p-[3.5px] inline-flex shrink-0 transition-transform active:scale-[0.98]",
    className
  );

  // CHANGED: Inner rounded to match outer full radius
  const innerClasses = cn(
    "nev-surface nev-surface-interactive relative rounded-full flex items-center justify-center overflow-hidden",
    // Text Styling
    "font-bold text-sm tracking-wide",
    isIcon ? "w-[40px] h-[40px] p-0" : "px-6 py-3 gap-2",
    // Primary Override (Orange)
    isPrimary && "bg-none bg-primary border-white/20 text-white shadow-[0px_4px_12px_rgba(244,126,37,0.4)]"
  );

  const Content = () => (
    <>
      {children}
      {Icon && <Icon size={18} strokeWidth={2.5} className="ml-1" />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={wrapperClasses}>
        <div className={innerClasses}>
           <Content />
        </div>
      </a>
    );
  }

  return (
    <button 
      ref={ref}
      type={type}
      onClick={onClick} 
      className={wrapperClasses}
      {...props}
    >
      <div className={innerClasses}>
         <Content />
      </div>
    </button>
  );
});

Button.displayName = "Button";
