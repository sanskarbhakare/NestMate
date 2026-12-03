import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Menu, X, Palette } from 'lucide-react';
import { Button } from '../ui/Button';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      scrolled ? 'glass-panel border-b border-white/10 py-3 shadow-2xl' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF5A4E] to-[#7C5CFF] flex items-center justify-center text-[#FFF4E0] font-heading font-bold text-xl shadow-lg shadow-[#FF5A4E]/30 group-hover:scale-105 transition-transform">
            N
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-lg tracking-tight text-[#FFF4E0] flex items-center gap-1.5">
              NestMate
              <span className="w-2 h-2 rounded-full bg-[#C6FF3D]" />
            </span>
            <span className="text-[10px] text-[#FFF4E0]/60 tracking-wider uppercase">Campus OS</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#FFF4E0]/80">
          <a href="/#features" className="hover:text-[#FFF4E0] transition-colors">Features</a>
          <a href="/#dashboards" className="hover:text-[#FFF4E0] transition-colors">Dashboards</a>
          <a href="/#how-it-works" className="hover:text-[#FFF4E0] transition-colors">How it works</a>
          <a href="/#roles" className="hover:text-[#FFF4E0] transition-colors">Roles</a>
          <Link to="/design-system" className="flex items-center gap-1.5 text-[#19D3C5] hover:text-[#19D3C5]/80 transition-colors">
            <Palette className="w-4 h-4" />
            Design System
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => navigate('/dashboard/hostel')}>
            Portal Login
          </Button>
          <Button variant="primary" size="sm" icon={<Sparkles className="w-4 h-4" />} onClick={() => navigate('/dashboard/hostel')}>
            Get Started
          </Button>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl text-[#FFF4E0] hover:bg-white/10 transition-colors"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-b border-white/10 px-6 py-6 space-y-4">
          <a href="/#features" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-[#FFF4E0]">Features</a>
          <a href="/#dashboards" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-[#FFF4E0]">Dashboards</a>
          <a href="/#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-[#FFF4E0]">How it works</a>
          <a href="/#roles" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-[#FFF4E0]">Roles</a>
          <Link to="/design-system" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 text-base font-medium text-[#19D3C5]">
            <Palette className="w-4 h-4" /> Design System
          </Link>
          <div className="pt-2 flex flex-col gap-3">
            <Button variant="outline" size="md" onClick={() => { setMobileMenuOpen(false); navigate('/dashboard/hostel'); }}>Portal Login</Button>
            <Button variant="primary" size="md" onClick={() => { setMobileMenuOpen(false); navigate('/dashboard/hostel'); }}>Get Started</Button>
          </div>
        </div>
      )}
    </nav>
  );
};
