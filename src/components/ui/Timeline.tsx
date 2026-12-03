import React from 'react';

export interface TimelineItem {
  id: string | number;
  title: string;
  description: string;
  time?: string;
  icon?: React.ReactNode;
  status?: 'completed' | 'current' | 'upcoming';
}

export interface TimelineProps {
  items: TimelineItem[];
  accentColor?: string;
}

export const Timeline: React.FC<TimelineProps> = ({
  items,
  accentColor = '#FF5A4E',
}) => {
  return (
    <div className="relative pl-6 space-y-8 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
      {items.map((item) => {
        const isCurrent = item.status === 'current';
        const isCompleted = item.status === 'completed';

        return (
          <div key={item.id} className="relative flex items-start gap-4 group">
            <div
              className={`absolute -left-6 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                isCompleted
                  ? 'bg-[#C6FF3D] border-[#C6FF3D] text-[#0B1020]'
                  : isCurrent
                  ? 'bg-[#0B1020] border-[#FF5A4E] text-[#FF5A4E] shadow-lg shadow-[#FF5A4E]/30 animate-pulse'
                  : 'bg-[#0B1020] border-white/20 text-white/40'
              }`}
              style={isCurrent ? { borderColor: accentColor } : undefined}
            >
              {item.icon ? (
                <span className="text-[10px]">{item.icon}</span>
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
              )}
            </div>
            <div className="flex-1 glass-panel p-5 rounded-2xl border border-white/10 hover:border-white/25 transition-all">
              <div className="flex items-center justify-between mb-1">
                <h5 className="font-bold font-heading text-[#FFF4E0] text-base">{item.title}</h5>
                {item.time && (
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-white/5 text-[#FFF4E0]/60">
                    {item.time}
                  </span>
                )}
              </div>
              <p className="text-sm text-[#FFF4E0]/70">{item.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
