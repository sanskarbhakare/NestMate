import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'volt' | 'cyan';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  className = '',
  ...props
}) => {
  let baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF5A4E]/50 disabled:opacity-50 disabled:pointer-events-none cursor-pointer active:scale-95";
  
  let sizeStyles = {
    sm: "px-3 py-1.5 text-xs gap-1.5",
    md: "px-5 py-2.5 text-sm gap-2",
    lg: "px-7 py-3.5 text-base gap-2.5 font-semibold",
  }[size];

  let variantStyles = {
    primary: "bg-[#FF5A4E] text-[#FFF4E0] hover:bg-[#ff4335] shadow-lg shadow-[#FF5A4E]/25 hover:shadow-[#FF5A4E]/40",
    outline: "border border-[#FFF4E0]/20 text-[#FFF4E0] hover:bg-[#FFF4E0]/10 hover:border-[#FFF4E0]/40",
    ghost: "text-[#FFF4E0] hover:bg-[#FFF4E0]/10",
    volt: "bg-[#C6FF3D] text-[#0B1020] hover:bg-[#b5f02c] shadow-lg shadow-[#C6FF3D]/20 hover:shadow-[#C6FF3D]/35 font-semibold",
    cyan: "bg-[#19D3C5] text-[#0B1020] hover:bg-[#15bdb1] shadow-lg shadow-[#19D3C5]/20 hover:shadow-[#19D3C5]/35 font-semibold",
  }[variant];

  return (
    <button
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
};
