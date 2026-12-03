import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-[#0B1020] text-[#FFF4E0]/70 pt-16 pb-12 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-gradient-to-r from-[#FF5A4E]/10 via-[#7C5CFF]/10 to-[#19D3C5]/10 blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#FF5A4E] flex items-center justify-center text-[#FFF4E0] font-heading font-bold text-lg">
                N
              </div>
              <span className="font-heading font-bold text-lg text-[#FFF4E0]">NestMate</span>
            </div>
            <p className="text-xs text-[#FFF4E0]/60 leading-relaxed">
              Everything a hostel needs. One nest. The unified campus OS for hostels, gyms, mess, and maintenance.
            </p>
            <div className="text-xs font-semibold text-[#C6FF3D] bg-[#C6FF3D]/10 px-3 py-1.5 rounded-xl border border-[#C6FF3D]/20 inline-block">
              Indira College of Engineering & Management
            </div>
          </div>

          <div>
            <h5 className="font-bold font-heading text-[#FFF4E0] text-sm mb-4">Dashboards</h5>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/dashboard/hostel" className="hover:text-[#FFF4E0] transition-colors">Hostel Management</Link></li>
              <li><Link to="/dashboard/gym" className="hover:text-[#FFF4E0] transition-colors">Gym & Fitness Hub</Link></li>
              <li><Link to="/dashboard/mess" className="hover:text-[#FFF4E0] transition-colors">Mess & Dining Ops</Link></li>
              <li><Link to="/dashboard/campus" className="hover:text-[#FFF4E0] transition-colors">Campus & Ticketing</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold font-heading text-[#FFF4E0] text-sm mb-4">Resources</h5>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/design-system" className="hover:text-[#FFF4E0] transition-colors">Design System Showcase</Link></li>
              <li><a href="/#features" className="hover:text-[#FFF4E0] transition-colors">Core Features</a></li>
              <li><a href="/#how-it-works" className="hover:text-[#FFF4E0] transition-colors">Smart Routing Workflow</a></li>
              <li><a href="/#roles" className="hover:text-[#FFF4E0] transition-colors">Role-Based Portals</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold font-heading text-[#FFF4E0] text-sm mb-4">Project Team</h5>
            <div className="glass-panel p-4 rounded-2xl border border-white/10 space-y-2 text-xs">
              <div className="font-bold text-[#FFF4E0]">Group STEALTH</div>
              <div className="text-[#FFF4E0]/70">First Year (FE) Division A</div>
              <div className="text-[#FFF4E0]/70">Academic Year 2026-27</div>
              <div className="text-[11px] text-[#19D3C5] font-medium pt-1">
                Indira College of Engineering and Management
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FFF4E0]/50 gap-4">
          <p>© 2026-2027 NestMate OS. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Engineered with <Heart className="w-3.5 h-3.5 text-[#FF5A4E] fill-current" /> by Group STEALTH
          </p>
        </div>
      </div>
    </footer>
  );
};
