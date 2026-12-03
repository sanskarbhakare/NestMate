import React from 'react';
import { Card } from './Card';

export interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  icon?: React.ReactNode;
  accentColor?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  isPositive = true,
  icon,
  accentColor = '#FF5A4E',
}) => {
  return (
    <Card variant="glass" className="relative overflow-hidden group">
      <div 
        className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-10 pointer-events-none transition-opacity group-hover:opacity-20"
        style={{ backgroundColor: accentColor }}
      />
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-[#FFF4E0]/70">{title}</span>
        {icon && (
          <div 
            className="p-2.5 rounded-xl bg-white/5 border border-white/10"
            style={{ color: accentColor }}
          >
            {icon}
          </div>
        )}
      </div>
      <div className="flex items-baseline justify-between">
        <div className="text-3xl font-bold font-heading tracking-tight text-[#FFF4E0]">
          {value}
        </div>
        {change && (
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
            isPositive ? 'bg-[#C6FF3D]/15 text-[#C6FF3D]' : 'bg-[#FF5A4E]/15 text-[#FF5A4E]'
          }`}>
            {change}
          </span>
        )}
      </div>
    </Card>
  );
};
