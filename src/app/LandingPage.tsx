import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Sparkles, Shield, Activity, Utensils, Building2, Dumbbell, 
  ArrowRight, CheckCircle2, XCircle, Users, Cpu,
  ChevronRight
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Timeline } from '../components/ui/Timeline';

export default function LandingPage() {
  const navigate = useNavigate();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 20;
    const y = (clientY / innerHeight - 0.5) * 20;
    setMousePos({ x, y });
  };

  const dashboards = [
    {
      id: 'hostel',
      title: 'Hostel Management',
      subtitle: 'Room allocations & visitor logs',
      description: 'Streamline check-ins, bed assignments, gate passes, and room inspections in real-time.',
      accent: '#7C5CFF',
      icon: <Building2 className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80',
      alt: 'Modern hostel rooms and study lounge',
      path: '/dashboard/hostel',
      stats: '1,248 Residents'
    },
    {
      id: 'gym',
      title: 'Gym & Fitness Hub',
      subtitle: 'Equipment booking & peak tracking',
      description: 'Manage workout slots, trainer schedules, equipment maintenance, and biometric pass logs.',
      accent: '#C6FF3D',
      icon: <Dumbbell className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
      alt: 'Well-equipped campus gymnasium with weights and cardio',
      path: '/dashboard/gym',
      stats: '340 Daily Active'
    },
    {
      id: 'mess',
      title: 'Mess & Dining Ops',
      subtitle: 'Menu voting & QR attendance',
      description: 'Zero food wastage with AI demand prediction, weekly menu voting, and contactless QR meal passes.',
      accent: '#FFB020',
      icon: <Utensils className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
      alt: 'Clean modern campus dining hall and buffet',
      path: '/dashboard/mess',
      stats: '2,800 Meals/Day'
    },
    {
      id: 'campus',
      title: 'Campus Ticketing',
      subtitle: 'Smart maintenance & SLA routing',
      description: 'Instant ticket logging with AI-powered auto-routing to electricians, plumbers, and carpenters.',
      accent: '#19D3C5',
      icon: <Activity className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
      alt: 'Students collaborating on campus with tablets',
      path: '/dashboard/campus',
      stats: '98% SLA Resolved'
    },
  ];

  const howItWorksSteps = [
    { id: 1, title: 'Request', description: 'Student submits a grievance, room change, or meal feedback via app.', time: 'Step 1', status: 'completed' as const },
    { id: 2, title: 'Smart Route', description: 'NestMate AI instantly routes the ticket to the right staff member based on proximity and skill.', time: 'Step 2', status: 'current' as const },
    { id: 3, title: 'Track', description: 'Wardens and managers monitor live progress, GPS dispatch, and SLA countdown timers.', time: 'Step 3', status: 'upcoming' as const },
    { id: 4, title: 'Resolve', description: 'Work completed, instant digital sign-off, and resident satisfaction feedback.', time: 'Step 4', status: 'upcoming' as const },
  ];

  const roles = [
    { title: 'Student', desc: 'Book gym slots, vote on mess menu, log repair tickets.', color: '#19D3C5', icon: <Users className="w-5 h-5" /> },
    { title: 'Warden', desc: 'Approve gate passes, inspect rooms, review attendance.', color: '#7C5CFF', icon: <Shield className="w-5 h-5" /> },
    { title: 'Security', desc: 'Visitor check-in logs, biometric gate scans, vehicle passes.', color: '#FF5A4E', icon: <Activity className="w-5 h-5" /> },
    { title: 'Mess Manager', desc: 'Track daily headcount, publish menus, reduce food waste.', color: '#FFB020', icon: <Utensils className="w-5 h-5" /> },
    { title: 'Gym Staff', desc: 'Equipment maintenance schedules, capacity monitoring.', color: '#C6FF3D', icon: <Dumbbell className="w-5 h-5" /> },
    { title: 'Maintenance', desc: 'Receive auto-routed tickets, update progress, close tasks.', color: '#19D3C5', icon: <Cpu className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-[#0B1020] text-[#FFF4E0] grain-overlay overflow-x-hidden pt-20">
      <section 
        onMouseMove={handleMouseMove}
        className="relative min-h-[90vh] flex items-center justify-center px-6 py-20 overflow-hidden"
      >
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#FF5A4E]/20 via-[#7C5CFF]/15 to-[#19D3C5]/20 blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto text-center relative z-10 space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-[#FF5A4E]/30 text-xs font-semibold text-[#FFF4E0] shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-[#FF5A4E]" />
            <span>Group STEALTH • Indira College of Engineering & Management</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6FF3D]" />
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold font-heading tracking-tight leading-none">
            Everything a hostel needs. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5A4E] via-[#C6FF3D] to-[#19D3C5]">
              One nest.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-[#FFF4E0]/70 leading-relaxed font-sans">
            The unified campus OS replacing messy paper registers and WhatsApp chaos with intelligent real-time workflows for hostels, gyms, mess, and maintenance.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button 
              variant="primary" 
              size="lg" 
              icon={<ArrowRight className="w-5 h-5" />}
              onClick={() => navigate('/dashboard/hostel')}
            >
              Explore Live Dashboards
            </Button>
            <Link to="/design-system">
              <Button variant="outline" size="lg">
                View Design System
              </Button>
            </Link>
          </div>

          <div className="pt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {dashboards.map((d, i) => (
              <div
                key={d.id}
                style={{
                  transform: `translate(${mousePos.x * (i % 2 === 0 ? 0.5 : -0.5)}px, ${mousePos.y * (i > 1 ? 0.5 : -0.5)}px)`,
                  transition: 'transform 0.1s ease-out'
                }}
              >
                <div 
                  onClick={() => navigate(d.path)}
                  className="glass-panel p-4 rounded-2xl border border-white/15 cursor-pointer hover:border-[#FF5A4E]/50 transition-all text-left group shadow-xl"
                >
                  <div className="relative h-28 rounded-xl overflow-hidden mb-3">
                    <img src={d.image} alt={d.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1020] via-transparent to-transparent opacity-80" />
                    <span 
                      className="absolute top-2 left-2 px-2 py-0.5 rounded-lg text-[10px] font-bold text-[#0B1020]"
                      style={{ backgroundColor: d.accent }}
                    >
                      {d.stats}
                    </span>
                  </div>
                  <h4 className="font-bold font-heading text-sm text-[#FFF4E0] flex items-center justify-between">
                    {d.title}
                    <ChevronRight className="w-4 h-4 text-[#FFF4E0]/40 group-hover:text-[#FF5A4E] transition-colors" />
                  </h4>
                  <p className="text-xs text-[#FFF4E0]/60 mt-1 truncate">{d.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 glass-panel py-12 my-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl sm:text-5xl font-extrabold font-heading text-[#C6FF3D]">1,248</div>
            <div className="text-sm text-[#FFF4E0]/60 mt-1">Hostel Residents</div>
          </div>
          <div>
            <div className="text-4xl sm:text-5xl font-extrabold font-heading text-[#19D3C5]">2,800</div>
            <div className="text-sm text-[#FFF4E0]/60 mt-1">Daily Mess Meals</div>
          </div>
          <div>
            <div className="text-4xl sm:text-5xl font-extrabold font-heading text-[#FFB020]">99.4%</div>
            <div className="text-sm text-[#FFF4E0]/60 mt-1">SLA Resolution Rate</div>
          </div>
          <div>
            <div className="text-4xl sm:text-5xl font-extrabold font-heading text-[#FF5A4E]">0 secs</div>
            <div className="text-sm text-[#FFF4E0]/60 mt-1">Paper Register Lag</div>
          </div>
        </div>
      </section>

      <section id="dashboards" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#19D3C5] px-3 py-1 rounded-full bg-[#19D3C5]/10 border border-[#19D3C5]/20">
            Unified Ecosystem
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-heading">Four dashboards. One platform.</h2>
          <p className="text-[#FFF4E0]/70 text-sm sm:text-base">
            Every department connected seamlessly. Click any module to enter its live operational control room.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {dashboards.map((d) => (
            <Card 
              key={d.id} 
              variant="glass" 
              className="group cursor-pointer overflow-hidden border border-white/10 hover:border-white/30 transition-all"
              onClick={() => navigate(d.path)}
            >
              <div className="flex flex-col sm:flex-row gap-6 items-center">
                <div className="w-full sm:w-1/2 h-52 rounded-2xl overflow-hidden relative">
                  <img src={d.image} alt={d.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1020] via-transparent to-transparent opacity-60" />
                  <div 
                    className="absolute top-3 left-3 p-2.5 rounded-xl text-[#0B1020] shadow-lg"
                    style={{ backgroundColor: d.accent }}
                  >
                    {d.icon}
                  </div>
                </div>
                <div className="w-full sm:w-1/2 space-y-3">
                  <div className="flex items-center justify-between">
                    <span 
                      className="text-xs font-bold px-2.5 py-1 rounded-full text-[#0B1020]"
                      style={{ backgroundColor: d.accent }}
                    >
                      {d.stats}
                    </span>
                    <span className="text-xs text-[#FFF4E0]/50">Live Control</span>
                  </div>
                  <h3 className="text-2xl font-bold font-heading text-[#FFF4E0] group-hover:text-[#FF5A4E] transition-colors">
                    {d.title}
                  </h3>
                  <p className="text-sm text-[#FFF4E0]/70 leading-relaxed">
                    {d.description}
                  </p>
                  <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-[#FFF4E0]">
                    <span>Launch dashboard</span>
                    <ArrowRight className="w-4 h-4 text-[#FF5A4E] group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#FF5A4E] px-3 py-1 rounded-full bg-[#FF5A4E]/10 border border-[#FF5A4E]/20">
            Transformation
          </span>
          <h2 className="text-4xl font-extrabold font-heading">Paper registers vs. NestMate</h2>
          <p className="text-[#FFF4E0]/70 text-sm">
            Why modern campuses are ditching legacy friction for intelligent automation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-panel p-8 rounded-[28px] border border-[#FF5A4E]/20 bg-[#FF5A4E]/5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-[#FF5A4E]/20 text-[#FF5A4E]">
                <XCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-heading text-[#FFF4E0]">The Old Way (Paper & WhatsApp)</h3>
                <p className="text-xs text-[#FFF4E0]/60">Prone to loss, delay, and zero accountability.</p>
              </div>
            </div>
            <ul className="space-y-4 text-sm text-[#FFF4E0]/80">
              <li className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-[#FF5A4E] shrink-0 mt-0.5" />
                <span>Lost maintenance requests buried in endless WhatsApp group chats.</span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-[#FF5A4E] shrink-0 mt-0.5" />
                <span>Manual paper registers for gate passes leading to long security queues.</span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-[#FF5A4E] shrink-0 mt-0.5" />
                <span>Unpredictable mess meal counts resulting in massive food wastage.</span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-[#FF5A4E] shrink-0 mt-0.5" />
                <span>Zero analytics or SLA tracking for college wardens and administrators.</span>
              </li>
            </ul>
          </div>

          <div className="glass-panel p-8 rounded-[28px] border border-[#C6FF3D]/30 bg-[#C6FF3D]/5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-[#C6FF3D]/20 text-[#C6FF3D]">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-heading text-[#FFF4E0]">The NestMate Way (Intelligent OS)</h3>
                <p className="text-xs text-[#FFF4E0]/60">Automated, transparent, lightning-fast.</p>
              </div>
            </div>
            <ul className="space-y-4 text-sm text-[#FFF4E0]/80">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#C6FF3D] shrink-0 mt-0.5" />
                <span>Smart AI ticket routing directly to electricians and plumbers with SLA timers.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#C6FF3D] shrink-0 mt-0.5" />
                <span>Digital QR gate passes with instant parent notifications and warden sign-off.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#C6FF3D] shrink-0 mt-0.5" />
                <span>AI-driven mess attendance predictions saving tons of food daily.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#C6FF3D] shrink-0 mt-0.5" />
                <span>Real-time executive dashboards for college directors and staff.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#7C5CFF] px-3 py-1 rounded-full bg-[#7C5CFF]/10 border border-[#7C5CFF]/20">
            Workflow Engine
          </span>
          <h2 className="text-4xl font-extrabold font-heading">How NestMate works in 4 steps</h2>
          <p className="text-[#FFF4E0]/70 text-sm">
            From initial request to resolved ticket in record time.
          </p>
        </div>

        <div className="max-w-3xl mx-auto glass-panel p-8 rounded-[28px] border border-white/10">
          <Timeline items={howItWorksSteps} accentColor="#FF5A4E" />
        </div>
      </section>

      <section id="roles" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C6FF3D] px-3 py-1 rounded-full bg-[#C6FF3D]/10 border border-[#C6FF3D]/20">
            Role-Based Access
          </span>
          <h2 className="text-4xl font-extrabold font-heading">Tailored portals for every campus stakeholder</h2>
          <p className="text-[#FFF4E0]/70 text-sm">
            Secure permissions and customized views for students, staff, and management.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roles.map((r, i) => (
            <div key={i} className="glass-panel p-6 rounded-[24px] border border-white/10 hover:border-white/25 transition-all group">
              <div 
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-[#0B1020] mb-4 shadow-lg group-hover:scale-110 transition-transform"
                style={{ backgroundColor: r.color }}
              >
                {r.icon}
              </div>
              <h4 className="font-bold font-heading text-lg text-[#FFF4E0] mb-2">{r.title} Portal</h4>
              <p className="text-sm text-[#FFF4E0]/70">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
