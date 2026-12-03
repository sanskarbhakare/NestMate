import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles, Shield, User, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { User as UserType } from '../lib/auth';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [email, setEmail] = useState('student@indira.edu');
  const [password, setPassword] = useState('password123');
  const [role, setRole] = useState<UserType['role']>('Student');
  const [name, setName] = useState('Aarav Sharma');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const roles: UserType['role'][] = [
    'Student',
    'Warden',
    'Security',
    'Mess Manager',
    'Gym Staff',
    'Maintenance',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(email, role, name);
      
      // Redirect by role
      if (role === 'Warden' || role === 'Security') {
        navigate('/dashboard/hostel');
      } else if (role === 'Gym Staff') {
        navigate('/dashboard/gym');
      } else if (role === 'Mess Manager') {
        navigate('/dashboard/mess');
      } else if (role === 'Maintenance') {
        navigate('/dashboard/campus');
      } else {
        navigate('/dashboard/hostel');
      }
    } catch {
      setError('Failed to login. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1020] text-[#FFF4E0] flex flex-col md:flex-row grain-overlay">
      {/* Left side: Photo & branding */}
      <div className="hidden md:flex md:w-1/2 relative overflow-hidden bg-[#131A30] items-center justify-center p-12 border-r border-white/10">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80" 
            alt="Campus hostel students" 
            className="w-full h-full object-cover opacity-30 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1020] via-[#0B1020]/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-lg space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-[#FF5A4E]/30 text-xs font-semibold text-[#FFF4E0]">
            <Sparkles className="w-3.5 h-3.5 text-[#FF5A4E]" />
            <span>Indira College of Engineering & Management</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-extrabold font-heading tracking-tight leading-tight">
            Welcome back to your <span className="text-[#FF5A4E]">Nest</span>.
          </h1>
          <p className="text-sm text-[#FFF4E0]/70 leading-relaxed">
            Secure login for students, wardens, security guards, mess managers, gym trainers, and maintenance engineers.
          </p>

          <div className="space-y-3 pt-4">
            <div className="flex items-center gap-3 text-xs text-[#FFF4E0]/80">
              <CheckCircle2 className="w-4 h-4 text-[#C6FF3D]" />
              <span>Unified role-based campus control rooms</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-[#FFF4E0]/80">
              <CheckCircle2 className="w-4 h-4 text-[#C6FF3D]" />
              <span>Instant WhatsApp & SMS gate pass verification</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-[#FFF4E0]/80">
              <CheckCircle2 className="w-4 h-4 text-[#C6FF3D]" />
              <span>Group STEALTH • FE Division A (2026-27)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right side: Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 relative z-10">
        <div className="max-w-md w-full glass-panel p-8 rounded-[28px] border border-white/15 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF5A4E] to-[#7C5CFF] flex items-center justify-center text-[#FFF4E0] font-heading font-bold text-lg shadow-lg">
                N
              </div>
              <span className="font-heading font-bold text-lg text-[#FFF4E0]">NestMate</span>
            </Link>
            <Link to="/" className="text-xs text-[#FFF4E0]/60 hover:text-[#FFF4E0] transition-colors">
              Back to Home
            </Link>
          </div>

          <div>
            <h2 className="text-2xl font-bold font-heading text-[#FFF4E0]">Sign in to portal</h2>
            <p className="text-xs text-[#FFF4E0]/60 mt-1">Select your designated campus role and enter credentials.</p>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-[#FF5A4E]/15 border border-[#FF5A4E]/30 text-xs text-[#FF5A4E]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#FFF4E0]/70 mb-1">Select Role</label>
              <select 
                value={role} 
                onChange={(e) => setRole(e.target.value as UserType['role'])}
                className="w-full bg-[#131A30] border border-white/15 rounded-xl p-3 text-xs text-[#FFF4E0] focus:outline-none focus:border-[#FF5A4E]"
              >
                {roles.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#FFF4E0]/70 mb-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-4 h-4 text-[#FFF4E0]/40" />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-white/5 border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#FFF4E0] focus:outline-none focus:border-[#FF5A4E]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#FFF4E0]/70 mb-1">College Email</label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-xs text-[#FFF4E0]/40">@</span>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-white/5 border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#FFF4E0] focus:outline-none focus:border-[#FF5A4E]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#FFF4E0]/70 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-[#FFF4E0]/40" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-white/5 border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#FFF4E0] focus:outline-none focus:border-[#FF5A4E]"
                />
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full mt-2" disabled={loading}>
              {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </form>

          <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
            <span className="text-[11px] text-[#FFF4E0]/60">
              Mock Auth enabled • Instant role switching supported.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
