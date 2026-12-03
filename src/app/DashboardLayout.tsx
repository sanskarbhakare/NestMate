import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import { 
  Building2, Dumbbell, Utensils, Activity, Bell, Search, 
  LogOut, User, Menu, X, ChevronLeft, ChevronRight, Sun, Moon, Sparkles, Shield
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { motion, AnimatePresence } from 'motion/react';

export default function DashboardLayout() {
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B1020] text-[#FFF4E0] flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FF5A4E]/20 flex items-center justify-center text-[#FF5A4E] font-bold text-xl">
            N
          </div>
          <p className="text-xs uppercase tracking-widest text-[#FFF4E0]/60">Loading NestMate OS...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    { title: 'Hostel', path: '/dashboard/hostel', icon: <Building2 className="w-5 h-5" />, accent: '#7C5CFF' },
    { title: 'Gym', path: '/dashboard/gym', icon: <Dumbbell className="w-5 h-5" />, accent: '#C6FF3D' },
    { title: 'Mess', path: '/dashboard/mess', icon: <Utensils className="w-5 h-5" />, accent: '#FFB020' },
    { title: 'Campus', path: '/dashboard/campus', icon: <Activity className="w-5 h-5" />, accent: '#19D3C5' },
  ];

  const notifications = [
    { id: 1, title: 'Gate Pass Approved', time: '2m ago', unread: true },
    { id: 2, title: 'New Menu Poll Active', time: '15m ago', unread: true },
    { id: 3, title: 'Maintenance Ticket Resolved', time: '1h ago', unread: false },
  ];

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-[#0B1020] text-[#FFF4E0]' : 'bg-[#FFF4E0] text-[#0B1020]'} transition-colors duration-300 grain-overlay flex flex-col md:flex-row`}>
      {/* Desktop Sidebar */}
      <aside className={`hidden md:flex flex-col glass-panel border-r border-white/10 transition-all duration-300 z-30 ${
        sidebarCollapsed ? 'w-20' : 'w-64'
      } sticky top-0 h-screen`}>
        {/* Logo & Collapse */}
        <div className="p-6 flex items-center justify-between border-b border-white/10">
          <Link to="/" className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF5A4E] to-[#7C5CFF] flex items-center justify-center text-[#FFF4E0] font-heading font-bold text-xl shrink-0 shadow-lg">
              N
            </div>
            {!sidebarCollapsed && (
              <div className="flex flex-col truncate">
                <span className="font-heading font-bold text-base text-[#FFF4E0] truncate">NestMate</span>
                <span className="text-[10px] text-[#FFF4E0]/60 uppercase">Campus OS</span>
              </div>
            )}
          </Link>
          <button 
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-1.5 rounded-xl bg-white/5 text-[#FFF4E0]/70 hover:text-[#FFF4E0] hover:bg-white/10 transition-colors"
          >
            {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname.includes(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-2xl transition-all group relative ${
                  isActive 
                    ? 'bg-white/10 text-[#FFF4E0] font-semibold shadow-lg border border-white/10' 
                    : 'text-[#FFF4E0]/70 hover:text-[#FFF4E0] hover:bg-white/5'
                }`}
              >
                <div 
                  className="p-2 rounded-xl shrink-0 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${item.accent}20`, color: item.accent }}
                >
                  {item.icon}
                </div>
                {!sidebarCollapsed && (
                  <span className="text-sm truncate">{item.title}</span>
                )}
                {isActive && (
                  <div className="absolute right-2 w-1.5 h-6 rounded-full" style={{ backgroundColor: item.accent }} />
                )}
              </Link>
            );
          })}
        </div>

        {/* User Card at bottom of sidebar */}
        <div className="p-4 border-t border-white/10">
          <div className={`glass-panel p-3 rounded-2xl flex items-center gap-3 ${sidebarCollapsed ? 'justify-center' : ''}`}>
            <div className="w-9 h-9 rounded-xl bg-[#FF5A4E]/20 text-[#FF5A4E] font-bold flex items-center justify-center shrink-0">
              {user.name.charAt(0)}
            </div>
            {!sidebarCollapsed && (
              <div className="overflow-hidden flex-1">
                <h5 className="font-bold text-xs truncate text-[#FFF4E0]">{user.name}</h5>
                <span className="text-[10px] text-[#19D3C5] font-medium block truncate">{user.role}</span>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 md:pb-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 glass-panel border-b border-white/10 px-6 py-4 flex items-center justify-between backdrop-blur-xl">
          <div className="flex items-center gap-4 flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-[#FFF4E0]/40" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search rooms, tickets, menu, residents..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-[#FFF4E0] placeholder-[#FFF4E0]/40 focus:outline-none focus:border-[#FF5A4E]"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2.5 rounded-xl glass-panel text-[#FFF4E0]/70 hover:text-[#FFF4E0] hover:bg-white/10 transition-colors"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-[#C6FF3D]" /> : <Moon className="w-4 h-4 text-[#7C5CFF]" />}
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button 
                onClick={() => { setNotificationsOpen(!notificationsOpen); setProfileMenuOpen(false); }}
                className="p-2.5 rounded-xl glass-panel text-[#FFF4E0]/70 hover:text-[#FFF4E0] hover:bg-white/10 transition-colors relative"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#FF5A4E] animate-pulse" />
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-3 w-80 glass-panel bg-[#131A30]/95 border border-white/15 rounded-2xl shadow-2xl p-4 z-50">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                    <h5 className="font-bold text-xs font-heading">Notifications</h5>
                    <span className="text-[10px] text-[#19D3C5]">2 unread</span>
                  </div>
                  <div className="space-y-2.5">
                    {notifications.map((n) => (
                      <div key={n.id} className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-xs text-[#FFF4E0]">{n.title}</span>
                          <span className="text-[10px] text-[#FFF4E0]/50">{n.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Menu */}
            <div className="relative">
              <button 
                onClick={() => { setProfileMenuOpen(!profileMenuOpen); setNotificationsOpen(false); }}
                className="flex items-center gap-2.5 p-1.5 rounded-xl glass-panel hover:bg-white/10 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF5A4E] to-[#7C5CFF] flex items-center justify-center text-white font-bold text-xs">
                  {user.name.charAt(0)}
                </div>
                <span className="hidden sm:inline-block text-xs font-semibold text-[#FFF4E0] pr-1">{user.name}</span>
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-3 w-64 glass-panel bg-[#131A30]/95 border border-white/15 rounded-2xl shadow-2xl p-4 z-50 space-y-3">
                  <div className="pb-3 border-b border-white/10">
                    <h5 className="font-bold text-sm text-[#FFF4E0]">{user.name}</h5>
                    <p className="text-xs text-[#FFF4E0]/60">{user.email}</p>
                    <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#19D3C5]/15 text-[#19D3C5] text-[10px] font-semibold">
                      <Shield className="w-3 h-3" />
                      {user.role}
                    </div>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-[#FF5A4E] hover:bg-[#FF5A4E]/10 transition-colors font-semibold"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dynamic Section Outlet with Page Transition */}
        <div className="flex-1 p-6 lg:p-10">
          {/* Greeting Banner */}
          <div className="mb-8 glass-panel p-6 rounded-[24px] border border-white/15 bg-gradient-to-r from-[#7C5CFF]/10 via-[#FF5A4E]/10 to-[#19D3C5]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-[#C6FF3D] font-medium mb-2">
                <Sparkles className="w-3 h-3 text-[#C6FF3D]" />
                <span>Active Portal Session</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#FFF4E0]">
                Welcome back, {user.name}! 👋
              </h2>
              <p className="text-xs sm:text-sm text-[#FFF4E0]/70 mt-1">
                You are logged in as <strong className="text-[#19D3C5]">{user.role}</strong> at Indira College Campus OS.
              </p>
            </div>
            <Button variant="primary" size="sm" onClick={() => navigate('/')}>
              View Landing Page
            </Button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Bottom Tab Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 glass-panel border-t border-white/10 bg-[#0B1020]/95 backdrop-blur-xl px-4 py-2 flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = location.pathname.includes(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-colors ${
                isActive ? 'text-[#FF5A4E]' : 'text-[#FFF4E0]/60 hover:text-[#FFF4E0]'
              }`}
            >
              <div style={{ color: isActive ? item.accent : 'inherit' }}>
                {item.icon}
              </div>
              <span className="text-[10px] font-medium">{item.title}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
