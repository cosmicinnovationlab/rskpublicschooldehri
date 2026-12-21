import Link from 'next/link';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export default function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  type = 'button'
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 whitespace-nowrap min-h-[44px] w-full sm:w-auto';
  
  const variantStyles = {
    primary: 'bg-cyan-700 hover:bg-cyan-800 text-white shadow-md hover:shadow-lg',
    secondary: 'bg-sky-600 hover:bg-sky-700 text-white shadow-md hover:shadow-lg',
    outline: 'bg-white hover:bg-sky-50 text-sky-900 border-2 border-cyan-600 hover:border-cyan-700 shadow-sm hover:shadow-md'
  };

  const sizeStyles = {
    sm: 'px-6 py-3 text-sm',
    md: 'px-8 py-4 text-base sm:px-10 sm:py-5',
    lg: 'px-10 py-5 text-base sm:px-12 sm:py-6 sm:text-lg'
  };

  const buttonClasses = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={buttonClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={buttonClasses}>
      {children}
    </button>
  );
}

