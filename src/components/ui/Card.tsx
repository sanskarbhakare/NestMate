import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'glass' | 'solid' | 'bordered';
  rounded?: '2xl' | '3xl';
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'glass',
  rounded = '2xl',
  hoverEffect = true,
  className = '',
  ...props
}) => {
  const roundedClass = rounded === '3xl' ? 'rounded-[28px]' : 'rounded-[20px]';
  
  const variantStyles = {
    glass: 'glass-panel shadow-2xl',
    solid: 'bg-[#131A30] text-[#FFF4E0] shadow-xl',
    bordered: 'bg-[#0B1020]/80 border border-[#FFF4E0]/15 shadow-lg',
  }[variant];

  const hoverStyles = hoverEffect 
    ? 'transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5A4E]/30 hover:shadow-[#FF5A4E]/10' 
    : '';

  return (
    <div
      className={`${roundedClass} ${variantStyles} ${hoverStyles} p-6 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
