import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, User, Shield, Activity } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { StatCard } from '../components/ui/StatCard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Modal } from '../components/ui/Modal';
import { Toast } from '../components/ui/Toast';
import { Skeleton } from '../components/ui/Skeleton';
import { EmptyState } from '../components/ui/EmptyState';
import { Timeline } from '../components/ui/Timeline';
import { useModal } from '../hooks/useModal';

export default function DesignSystemPage() {
  const modalState = useModal();
  const [showToast, setShowToast] = useState(false);
  const [toastType, setToastType] = useState<'success' | 'error' | 'info'>('success');

  const colors = [
    { name: 'Ink', hex: '#0B1020', desc: 'Main dark background' },
    { name: 'Cream', hex: '#FFF4E0', desc: 'Primary text & warmth' },
    { name: 'Coral', hex: '#FF5A4E', desc: 'Primary brand accent' },
    { name: 'Cyan', hex: '#19D3C5', desc: 'Campus & active accent' },
    { name: 'Volt', hex: '#C6FF3D', desc: 'Success & Gym accent' },
    { name: 'Hostel Accent', hex: '#7C5CFF', desc: 'Hostel module badge' },
    { name: 'Gym Accent', hex: '#C6FF3D', desc: 'Gym module badge' },
    { name: 'Mess Accent', hex: '#FFB020', desc: 'Mess module badge' },
    { name: 'Campus Accent', hex: '#19D3C5', desc: 'Campus module badge' },
  ];

  const timelineItems = [
    { id: 1, title: 'Request Submitted', description: 'Student logs maintenance ticket for Room 304.', time: '10:30 AM', status: 'completed' as const },
    { id: 2, title: 'Smart Router', description: 'AI assigns ticket to Electrician Team Alpha based on proximity.', time: '10:31 AM', status: 'current' as const },
    { id: 3, title: 'Track Progress', description: 'Warden monitors live GPS and SLA timer.', time: 'Pending', status: 'upcoming' as const },
    { id: 4, title: 'Resolution & Review', description: 'Work completed, student rates 5 stars.', time: 'Pending', status: 'upcoming' as const },
  ];

  return (
    <div className="min-h-screen bg-[#0B1020] text-[#FFF4E0] pb-24 grain-overlay">
      <div className="sticky top-0 z-40 glass-panel border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/">
            <Button variant="outline" size="sm" icon={<ArrowLeft className="w-4 h-4" />}>
              Back to Home
            </Button>
          </Link>
          <h1 className="text-xl font-bold font-heading">NestMate Design System</h1>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status="active">v1.0 System Ready</StatusBadge>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 space-y-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#FF5A4E] px-3 py-1 rounded-full bg-[#FF5A4E]/10 border border-[#FF5A4E]/20">
            UI Component Library
          </span>
          <h2 className="text-4xl font-extrabold font-heading mt-4 mb-3">Design Token & Component Showcase</h2>
          <p className="text-[#FFF4E0]/70 text-sm">
            Inspect all design tokens, typography scales, interactive components, and feedback elements powering NestMate.
          </p>
        </div>

        <section className="space-y-6">
          <div className="border-b border-white/10 pb-3">
            <h3 className="text-2xl font-bold font-heading">1. Color Palette & Tokens</h3>
            <p className="text-sm text-[#FFF4E0]/60">Core brand colors and section accents.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {colors.map((c) => (
              <div key={c.name} className="glass-panel p-4 rounded-2xl border border-white/10 flex flex-col justify-between">
                <div 
                  className="w-full h-16 rounded-xl mb-3 shadow-inner border border-white/10" 
                  style={{ backgroundColor: c.hex }}
                />
                <div>
                  <h4 className="font-bold font-heading text-sm">{c.name}</h4>
                  <p className="text-xs font-mono text-[#FFF4E0]/60">{c.hex}</p>
                  <p className="text-[11px] text-[#FFF4E0]/50 mt-1">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="border-b border-white/10 pb-3">
            <h3 className="text-2xl font-bold font-heading">2. Typography</h3>
            <p className="text-sm text-[#FFF4E0]/60">Space Grotesk (Headings) & Inter (Body).</p>
          </div>
          <div className="glass-panel p-8 rounded-[24px] space-y-6">
            <div>
              <span className="text-xs text-[#FFF4E0]/50 uppercase tracking-widest">Display Heading (Space Grotesk)</span>
              <h1 className="text-5xl font-extrabold font-heading tracking-tight mt-1">Everything a hostel needs. One nest.</h1>
            </div>
            <div>
              <span className="text-xs text-[#FFF4E0]/50 uppercase tracking-widest">Section Heading</span>
              <h2 className="text-3xl font-bold font-heading mt-1">Four dashboards. One platform.</h2>
            </div>
            <div>
              <span className="text-xs text-[#FFF4E0]/50 uppercase tracking-widest">Body Text (Inter)</span>
              <p className="text-base text-[#FFF4E0]/80 mt-1">
                NestMate replaces messy paper registers, WhatsApp chaos, and Excel sheets with an integrated real-time digital campus ecosystem. Designed with precision for Indira College of Engineering and Management.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="border-b border-white/10 pb-3">
            <h3 className="text-2xl font-bold font-heading">3. Buttons</h3>
            <p className="text-sm text-[#FFF4E0]/60">Primary coral, outline, ghost, volt, and cyan variants.</p>
          </div>
          <div className="glass-panel p-6 rounded-[24px] flex flex-wrap gap-4 items-center">
            <Button variant="primary" size="lg" icon={<Sparkles className="w-5 h-5" />}>Primary Coral</Button>
            <Button variant="volt" size="md">Volt Action</Button>
            <Button variant="cyan" size="md">Cyan Feature</Button>
            <Button variant="outline" size="md">Outline Button</Button>
            <Button variant="ghost" size="sm">Ghost Link</Button>
            <Button variant="primary" size="sm" disabled>Disabled State</Button>
          </div>
        </section>

        <section className="space-y-6">
          <div className="border-b border-white/10 pb-3">
            <h3 className="text-2xl font-bold font-heading">4. Cards & Stat Cards</h3>
            <p className="text-sm text-[#FFF4E0]/60">20-28px rounded containers with glassmorphism.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard title="Active Residents" value="1,248" change="+12% this mo" isPositive={true} icon={<User className="w-5 h-5" />} accentColor="#7C5CFF" />
            <StatCard title="Mess Attendance Today" value="894" change="+5% vs avg" isPositive={true} icon={<Activity className="w-5 h-5" />} accentColor="#FFB020" />
            <StatCard title="Pending Tickets" value="14" change="-22%" isPositive={true} icon={<Shield className="w-5 h-5" />} accentColor="#FF5A4E" />
          </div>
        </section>

        <section className="space-y-6">
          <div className="border-b border-white/10 pb-3">
            <h3 className="text-2xl font-bold font-heading">5. Status Badges</h3>
            <p className="text-sm text-[#FFF4E0]/60">Pulsing status pills for live states.</p>
          </div>
          <div className="glass-panel p-6 rounded-[24px] flex flex-wrap gap-4">
            <StatusBadge status="active">Active Now</StatusBadge>
            <StatusBadge status="pending">Pending Approval</StatusBadge>
            <StatusBadge status="resolved">Resolved Ticket</StatusBadge>
            <StatusBadge status="warning">High Priority</StatusBadge>
            <StatusBadge status="info">System Info</StatusBadge>
            <StatusBadge status="success">Verified User</StatusBadge>
          </div>
        </section>

        <section className="space-y-6">
          <div className="border-b border-white/10 pb-3">
            <h3 className="text-2xl font-bold font-heading">6. Interactive Modals & Toasts</h3>
            <p className="text-sm text-[#FFF4E0]/60">Popup dialogs and floating toast feedback notifications.</p>
          </div>
          <div className="glass-panel p-6 rounded-[24px] flex flex-wrap gap-4">
            <Button variant="primary" onClick={modalState.openModal}>Open Demo Modal</Button>
            <Button variant="volt" onClick={() => { setShowToast(true); setToastType('success'); }}>Trigger Success Toast</Button>
            <Button variant="outline" onClick={() => { setShowToast(true); setToastType('error'); }}>Trigger Error Toast</Button>
          </div>
        </section>

        <section className="space-y-6">
          <div className="border-b border-white/10 pb-3">
            <h3 className="text-2xl font-bold font-heading">7. Loading Skeletons & Empty States</h3>
            <p className="text-sm text-[#FFF4E0]/60">Placeholders for asynchronous states.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel p-6 rounded-[24px] space-y-4">
              <h4 className="font-bold font-heading text-sm text-[#FFF4E0]/70">Skeleton Loaders</h4>
              <Skeleton variant="text" />
              <Skeleton variant="rectangular" className="h-24 w-full" />
              <div className="flex gap-4">
                <Skeleton variant="circular" className="w-12 h-12" />
                <div className="flex-1 space-y-2">
                  <Skeleton variant="text" className="w-3/4" />
                  <Skeleton variant="text" className="w-1/2" />
                </div>
              </div>
            </div>
            <div>
              <EmptyState title="No Gym Check-ins" description="No active members logged into the facility at this exact hour." actionLabel="View Schedule" onAction={() => alert('Action clicked!')} />
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="border-b border-white/10 pb-3">
            <h3 className="text-2xl font-bold font-heading">8. Timeline & Workflow Component</h3>
            <p className="text-sm text-[#FFF4E0]/60">Multi-step progress tracker.</p>
          </div>
          <div className="glass-panel p-6 rounded-[24px]">
            <Timeline items={timelineItems} accentColor="#FF5A4E" />
          </div>
        </section>
      </div>

      <Modal isOpen={modalState.isOpen} onClose={modalState.closeModal} title="NestMate Interactive Modal">
        <div className="space-y-4">
          <p className="text-sm text-[#FFF4E0]/80">
            This is a fully accessible, glassmorphic modal built with motion animations and keyboard trap support. Perfect for quick actions, booking slots, or reviewing ticket details.
          </p>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <span className="text-xs font-semibold text-[#FF5A4E]">Quick Tip</span>
            <p className="text-xs text-[#FFF4E0]/70 mt-1">Press ESC or click the backdrop to close this dialog instantly.</p>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" size="sm" onClick={modalState.closeModal}>Cancel</Button>
            <Button variant="primary" size="sm" onClick={() => { modalState.closeModal(); setShowToast(true); setToastType('success'); }}>Confirm Action</Button>
          </div>
        </div>
      </Modal>

      <Toast isOpen={showToast} onClose={() => setShowToast(false)} title={toastType === 'success' ? 'Action Completed Successfully!' : 'Attention Required'} message={toastType === 'success' ? 'Your preferences have been saved to the NestMate secure core.' : 'An error occurred while processing your request.'} type={toastType} />
    </div>
  );
}
