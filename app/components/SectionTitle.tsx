import { ReactNode } from 'react';

interface SectionTitleProps {
  children: ReactNode;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionTitle({ 
  children, 
  subtitle, 
  centered = false,
  className = '' 
}: SectionTitleProps) {
  const isLight = className.includes('text-white');

  return (
    <div className={`mb-10 sm:mb-12 md:mb-14 ${centered ? 'text-center' : ''} ${className}`}>
      <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold mb-3 ${isLight ? 'text-white' : 'text-sky-950'}`}>
        {children}
      </h2>
      {subtitle && (
        <p className={`text-base sm:text-lg max-w-2xl mx-auto ${isLight ? 'text-sky-100' : 'text-slate-600'}`}>
          {subtitle}
        </p>
      )}
      <div className={`w-16 sm:w-20 h-1 bg-gradient-to-r ${isLight ? 'from-cyan-400 to-sky-300' : 'from-cyan-600 to-sky-500'} mt-4 ${centered ? 'mx-auto' : ''}`} />
    </div>
  );
}

