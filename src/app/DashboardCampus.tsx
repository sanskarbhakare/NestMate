import React, { useState, useEffect } from 'react';
import { 
  Activity, MapPin, Phone, Clock, Calendar, Shield, Search, 
  AlertTriangle, CheckCircle2, ChevronRight, Bus, BookOpen, Sparkles, Building 
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { StatCard } from '../components/ui/StatCard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Modal } from '../components/ui/Modal';
import { Toast } from '../components/ui/Toast';
import { Skeleton } from '../components/ui/Skeleton';
import { useModal } from '../hooks/useModal';
import { useAuth } from '../context/AuthContext';
import { 
  getCampusInfo, getAnnouncements, getEvents, getFacilities, 
  getMapPins, getTimetable, getBusTimings, getEmergencyContacts, getAdminAuditLogs,
  Facility, MapPin as MapPinType, Announcement, CampusEvent, TimetableItem, BusRoute, EmergencyContact, AuditLog 
} from '../lib/api/campus';

export default function DashboardCampus() {
  const { user } = useAuth();
  const role = user?.role || 'Student';
  const pinModal = useModal();

  const [loading, setLoading] = useState(true);
  const [campusInfo, setCampusInfo] = useState<any>(null);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [mapPins, setMapPins] = useState<MapPinType[]>([]);
  const [timetable, setTimetable] = useState<TimetableItem[]>([]);
  const [busTimings, setBusTimings] = useState<BusRoute[]>([]);
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);

  const [selectedPin, setSelectedPin] = useState<MapPinType | null>(null);
  const [searchLogQuery, setSearchLogQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  const loadData = async () => {
    try {
      const [info, anns, evs, facs, pins, tTable, buses, contacts, logs] = await Promise.all([
        getCampusInfo(),
        getAnnouncements(),
        getEvents(),
        getFacilities(),
        getMapPins(),
        getTimetable(),
        getBusTimings(),
        getEmergencyContacts(),
        getAdminAuditLogs(),
      ]);
      setCampusInfo(info);
      setAnnouncements(anns);
      setEvents(evs);
      setFacilities(facs);
      setMapPins(pins);
      setTimetable(tTable);
      setBusTimings(buses);
      setEmergencyContacts(contacts);
      setAuditLogs(logs);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <Skeleton variant="rectangular" className="h-64 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton variant="rectangular" className="h-80 w-full" />
          <Skeleton variant="rectangular" className="h-80 w-full" />
        </div>
      </div>
    );
  }

  // ==================== ADMIN VIEW ====================
  if (role === 'Warden' || role === 'Maintenance' || role === 'Security') {
    const filteredLogs = auditLogs.filter(l => {
      const matchesSearch = l.action.toLowerCase().includes(searchLogQuery.toLowerCase()) || l.user.toLowerCase().includes(searchLogQuery.toLowerCase());
      const matchesCategory = filterCategory === 'All' || l.category === filterCategory;
      return matchesSearch && matchesCategory;
    });

    return (
      <div className="space-y-10 pb-16">
        <div className="glass-panel p-6 rounded-[24px] border border-white/15 bg-gradient-to-r from-[#19D3C5]/15 via-transparent to-[#7C5CFF]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#19D3C5]/20 text-xs font-semibold text-[#19D3C5] mb-2">
              <Shield className="w-3.5 h-3.5" />
              <span>Campus Administrator Dashboard</span>
            </div>
            <h1 className="text-3xl font-bold font-heading">Facility Health & Audit Analytics</h1>
            <p className="text-xs text-[#FFF4E0]/70 mt-1">Review facility status, audit logs, and security escalation alerts across Indira campus.</p>
          </div>
          <StatusBadge status="active">System Health: 99.4%</StatusBadge>
        </div>

        {/* Facility Health Analytics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Facilities Operational" value="4 / 4" change="100% Online" isPositive={true} accentColor="#19D3C5" />
          <StatCard title="Active Network Nodes" value="128" change="Zero downtime" isPositive={true} accentColor="#C6FF3D" />
          <StatCard title="Security Check-ins Today" value="840" change="+12%" isPositive={true} accentColor="#FFB020" />
          <StatCard title="Escalation Alerts" value="0" change="All clear" isPositive={true} accentColor="#7C5CFF" />
        </div>

        {/* Audit Log Table with Search & Filters */}
        <div className="glass-panel p-6 rounded-[24px] border border-white/10 space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <h3 className="text-lg font-bold font-heading">System Audit Trail</h3>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#FFF4E0]/40" />
                <input 
                  type="text" 
                  value={searchLogQuery}
                  onChange={(e) => setSearchLogQuery(e.target.value)}
                  placeholder="Search audit logs..." 
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-[#FFF4E0] placeholder-[#FFF4E0]/40 focus:outline-none focus:border-[#19D3C5]"
                />
              </div>
              <select 
                value={filterCategory} 
                onChange={(e) => setFilterCategory(e.target.value)}
                className="bg-[#131A30] border border-white/10 rounded-xl px-3 py-2 text-xs text-[#FFF4E0]"
              >
                <option value="All">All Categories</option>
                <option value="Hostel">Hostel</option>
                <option value="Campus">Campus</option>
                <option value="Safety">Safety</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-[#FFF4E0]/60">
                  <th className="pb-3 font-semibold">Log ID</th>
                  <th className="pb-3 font-semibold">Action Performed</th>
                  <th className="pb-3 font-semibold">User / Authority</th>
                  <th className="pb-3 font-semibold">Category</th>
                  <th className="pb-3 font-semibold text-right">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 font-mono text-[#19D3C5] font-bold">{log.id}</td>
                    <td className="py-3 font-medium text-[#FFF4E0]">{log.action}</td>
                    <td className="py-3 text-[#FFF4E0]/80">{log.user}</td>
                    <td className="py-3">
                      <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-medium">{log.category}</span>
                    </td>
                    <td className="py-3 text-right text-[#FFF4E0]/60">{log.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // ==================== STUDENT VIEW ====================
  return (
    <div className="space-y-10 pb-16">
      {/* 1. HERO WITH ANNOUNCEMENTS & EVENT CARDS */}
      {campusInfo && (
        <div className="relative rounded-[28px] overflow-hidden glass-panel border border-white/15 p-8 shadow-2xl group flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="absolute inset-0 z-0">
            <img src={campusInfo.image} alt={campusInfo.name} className="w-full h-full object-cover opacity-25 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B1020] via-[#0B1020]/90 to-transparent" />
          </div>

          <div className="relative z-10 max-w-xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#19D3C5]/20 border border-[#19D3C5]/40 text-xs font-semibold text-[#19D3C5]">
              <Building className="w-3.5 h-3.5" />
              <span>{campusInfo.name}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-[#FFF4E0]">
              Smart Campus Hub
            </h1>
            <p className="text-sm text-[#FFF4E0]/80">
              Location: <strong className="text-[#FFF4E0]">{campusInfo.location}</strong>
            </p>

            <div className="space-y-2 pt-2">
              <span className="text-xs font-semibold text-[#19D3C5] uppercase tracking-wider block">Announcements Feed</span>
              {announcements.map((ann) => (
                <div key={ann.id} className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#FFF4E0]">{ann.title}</span>
                  <span className="px-2 py-0.5 rounded-md bg-[#19D3C5]/20 text-[#19D3C5] font-mono text-[10px]">{ann.badge}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Event Cards with Date Badges */}
          <div className="relative z-10 w-full lg:w-96 space-y-4">
            <h4 className="font-bold font-heading text-sm text-[#FFF4E0]">Upcoming Campus Events</h4>
            {events.map((ev) => (
              <div key={ev.id} className="glass-panel p-4 rounded-2xl border border-white/15 flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-[#19D3C5] text-[#0B1020] flex flex-col items-center justify-center font-heading font-extrabold text-xs shrink-0 shadow-lg shadow-[#19D3C5]/30">
                  <span>{ev.date.split(' ')[0]}</span>
                  <span className="text-sm">{ev.date.split(' ')[1]}</span>
                </div>
                <div className="overflow-hidden">
                  <h5 className="font-bold text-xs text-[#FFF4E0] truncate">{ev.title}</h5>
                  <p className="text-[11px] text-[#FFF4E0]/60 mt-0.5">{ev.time} • {ev.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. FACILITY STATUS GRID */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold font-heading">Campus Facility Live Status</h3>
            <p className="text-xs text-[#FFF4E0]/60">Real-time open/closed availability based on current campus hours.</p>
          </div>
          <StatusBadge status="active">Live Hours Check</StatusBadge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((fac) => {
            // Live Open/Closed check based on time
            const now = new Date();
            const currentHour = now.getHours() + now.getMinutes() / 60;
            const [openH, openM] = fac.openTime.split(':').map(Number);
            const [closeH, closeM] = fac.closeTime.split(':').map(Number);
            const openVal = openH + openM / 60;
            const closeVal = closeH + closeM / 60;
            const isOpenNow = currentHour >= openVal && currentHour <= closeVal;

            return (
              <Card key={fac.id} variant="glass" className="space-y-4 border border-white/10">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#19D3C5] font-semibold">{fac.zone}</span>
                  <StatusBadge status={isOpenNow ? 'resolved' : 'warning'}>
                    {isOpenNow ? 'OPEN NOW' : 'CLOSED'}
                  </StatusBadge>
                </div>
                <div>
                  <h4 className="font-bold font-heading text-lg text-[#FFF4E0]">{fac.name}</h4>
                  <p className="text-xs text-[#FFF4E0]/60 mt-1 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#19D3C5]" />
                    <span>{fac.openTime} - {fac.closeTime}</span>
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 3. STYLIZED CAMPUS MAP (SVG) */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold font-heading">Interactive Campus Blueprint</h3>
            <p className="text-xs text-[#FFF4E0]/60">Click any interactive pin on the map to inspect location details.</p>
          </div>
          <StatusBadge status="active">Blueprint SVG</StatusBadge>
        </div>

        <div className="glass-panel p-6 rounded-[28px] border border-white/15 relative overflow-hidden h-96 flex items-center justify-center bg-black/40">
          {/* Stylized SVG Map Background */}
          <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M100 50 L700 80 L750 450 L50 420 Z" stroke="#19D3C5" strokeWidth="2" strokeDasharray="8 8" fill="rgba(25, 211, 197, 0.03)" />
            <path d="M250 50 Q 300 250 200 430" stroke="#19D3C5" strokeWidth="4" opacity="0.4" fill="none" />
            <path d="M50 200 Q 400 150 720 250" stroke="#19D3C5" strokeWidth="4" opacity="0.4" fill="none" />
            <circle cx="400" cy="250" r="80" stroke="#19D3C5" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
          </svg>

          {/* Clickable Map Pins */}
          <div className="relative w-full h-full max-w-3xl">
            {mapPins.map((pin) => (
              <button
                key={pin.id}
                onClick={() => { setSelectedPin(pin); pinModal.openModal(); }}
                style={{ left: `${pin.coords.x}%`, top: `${pin.coords.y}%` }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none"
              >
                <div className="w-10 h-10 rounded-full bg-[#19D3C5]/20 border-2 border-[#19D3C5] flex items-center justify-center text-[#19D3C5] shadow-lg shadow-[#19D3C5]/40 group-hover:scale-125 transition-transform animate-pulse">
                  <MapPin className="w-5 h-5 fill-current" />
                </div>
                <div className="absolute top-12 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg bg-[#131A30] border border-white/20 text-[11px] font-bold text-[#FFF4E0] shadow-xl opacity-90 group-hover:opacity-100">
                  {pin.name}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. QUICK ACCESS: TIMETABLE, BUS TIMINGS & EMERGENCY CONTACTS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Timetable */}
        <div className="glass-panel p-6 rounded-[24px] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold font-heading flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#19D3C5]" />
              Today's Timetable
            </h3>
            <span className="text-xs text-[#19D3C5] font-mono">FE Div A</span>
          </div>
          <div className="space-y-3">
            {timetable.map((t, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs space-y-1">
                <div className="flex items-center justify-between font-bold text-[#FFF4E0]">
                  <span>{t.subject}</span>
                  <span className="text-[#19D3C5] font-mono text-[11px]">{t.room}</span>
                </div>
                <p className="text-[#FFF4E0]/60">{t.time} • {t.faculty}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bus Timings */}
        <div className="glass-panel p-6 rounded-[24px] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold font-heading flex items-center gap-2">
              <Bus className="w-5 h-5 text-[#19D3C5]" />
              Campus Bus Timings
            </h3>
            <span className="text-xs text-[#19D3C5] font-mono">Fleet active</span>
          </div>
          <div className="space-y-3">
            {busTimings.map((b, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs space-y-1">
                <div className="font-bold text-[#FFF4E0]">{b.route}</div>
                <div className="text-[#FFF4E0]/70 flex items-center justify-between pt-1">
                  <span>{b.departure}</span>
                  <span className="font-mono text-[11px] text-[#19D3C5]">{b.busNo}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Contacts Card */}
        <div className="glass-panel p-6 rounded-[24px] border border-[#FF5A4E]/30 bg-[#FF5A4E]/5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold font-heading flex items-center gap-2 text-[#FF5A4E]">
              <Phone className="w-5 h-5 animate-pulse" />
              Emergency Contacts
            </h3>
            <StatusBadge status="warning">24/7 Helpline</StatusBadge>
          </div>
          <div className="space-y-3">
            {emergencyContacts.map((c, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                <div>
                  <strong className="text-xs text-[#FFF4E0] block">{c.name}</strong>
                  <span className="text-[10px] text-[#FF5A4E] font-medium">{c.role}</span>
                </div>
                <a 
                  href={`tel:${c.phone}`} 
                  className="px-3.5 py-2 rounded-xl bg-[#FF5A4E] text-white font-bold text-xs shadow-lg shadow-[#FF5A4E]/30 hover:bg-[#ff4335] transition-all flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Map Pin Detail Modal */}
      <Modal isOpen={pinModal.isOpen} onClose={pinModal.closeModal} title={selectedPin?.name || 'Campus Location'}>
        {selectedPin && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#19D3C5]/10 border border-[#19D3C5]/30">
              <span className="text-xs font-semibold text-[#19D3C5]">Coordinates: X: {selectedPin.coords.x}%, Y: {selectedPin.coords.y}%</span>
              <p className="text-sm text-[#FFF4E0] mt-2 leading-relaxed">{selectedPin.desc}</p>
            </div>
            <div className="flex justify-end pt-2">
              <Button variant="cyan" size="sm" onClick={pinModal.closeModal}>Close Details</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
