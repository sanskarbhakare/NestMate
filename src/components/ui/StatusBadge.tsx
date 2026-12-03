import React from 'react';

export interface StatusBadgeProps {
  status: 'active' | 'pending' | 'resolved' | 'warning' | 'info' | 'success';
  children: React.ReactNode;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  children,
  size = 'md',
}) => {
  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
  }[size];

  const statusClasses = {
    active: 'bg-[#19D3C5]/15 text-[#19D3C5] border border-[#19D3C5]/30',
    pending: 'bg-[#FFB020]/15 text-[#FFB020] border border-[#FFB020]/30',
    resolved: 'bg-[#C6FF3D]/15 text-[#C6FF3D] border border-[#C6FF3D]/30',
    warning: 'bg-[#FF5A4E]/15 text-[#FF5A4E] border border-[#FF5A4E]/30',
    info: 'bg-[#7C5CFF]/15 text-[#7C5CFF] border border-[#7C5CFF]/30',
    success: 'bg-[#C6FF3D]/15 text-[#C6FF3D] border border-[#C6FF3D]/30',
  }[status];

  return (
    <span className={`inline-flex items-center font-medium rounded-full ${sizeClasses} ${statusClasses}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 animate-pulse" />
      {children}
    </span>
  );
};
