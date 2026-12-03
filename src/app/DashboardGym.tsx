import React, { useState, useEffect } from 'react';
import { 
  Dumbbell, Activity, Calendar, Plus, Check, X, Shield, Users, 
  Flame, Clock, AlertTriangle, Sparkles, RefreshCw 
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { StatCard } from '../components/ui/StatCard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Toast } from '../components/ui/Toast';
import { Skeleton } from '../components/ui/Skeleton';
import { Modal } from '../components/ui/Modal';
import { useModal } from '../hooks/useModal';
import { useAuth } from '../context/AuthContext';
import { 
  getGymInfo, getGymSlots, bookSlot, cancelSlot, 
  getEquipment, reportGymEquipment, getPersonalStats, getPeakHours, updateGymCapacity,
  GymInfo, GymSlot, EquipmentItem, PersonalStats, PeakHour 
} from '../lib/api/gym';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function DashboardGym() {
  const { user } = useAuth();
  const role = user?.role || 'Student';
  const reportModal = useModal();

  const [loading, setLoading] = useState(true);
  const [gymInfo, setGymInfo] = useState<GymInfo | null>(null);
  const [slots, setSlots] = useState<GymSlot[]>([]);
  const [equipment, setEquipment] = useState<EquipmentItem[]>([]);
  const [stats, setStats] = useState<PersonalStats | null>(null);
  const [peakHours, setPeakHours] = useState<PeakHour[]>([]);
  
  const [selectedEquip, setSelectedEquip] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [newCapInput, setNewCapInput] = useState('');

  const loadData = async () => {
    try {
      const [info, sList, eqList, pStats, pHours] = await Promise.all([
        getGymInfo(),
        getGymSlots(),
        getEquipment(),
        getPersonalStats(),
        getPeakHours(),
      ]);
      setGymInfo(info);
      setSlots(sList);
      setEquipment(eqList);
      setStats(pStats);
      setPeakHours(pHours);
      setNewCapInput(String(info.maxCapacity));
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleBookSlot = async (slotId: string, isBooked: boolean) => {
    if (isBooked) {
      const res = await cancelSlot(slotId);
      await loadData();
      setToastMessage(res.message);
      setShowToast(true);
    } else {
      const res = await bookSlot(slotId);
      await loadData();
      setToastMessage(res.message);
      setShowToast(true);
    }
  };

  const handleReportIssue = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEquip) return;
    await reportGymEquipment(selectedEquip);
    await loadData();
    reportModal.closeModal();
    setSelectedEquip('');
    setToastMessage(`Equipment issue reported for ${selectedEquip}! Ticket logged in Hostel Maintenance.`);
    setShowToast(true);
  };

  const handleUpdateCapacity = async (e: React.FormEvent) => {
    e.preventDefault();
    const cap = parseInt(newCapInput, 10);
    if (!isNaN(cap)) {
      const updated = await updateGymCapacity(cap);
      setGymInfo(updated);
      setToastMessage(`Max gym capacity updated to ${cap} students.`);
      setShowToast(true);
    }
  };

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

  // ==================== GYM STAFF VIEW ====================
  if (role === 'Gym Staff' || role === 'Warden') {
    return (
      <div className="space-y-10 pb-16">
        <div className="glass-panel p-6 rounded-[24px] border border-white/15 bg-gradient-to-r from-[#C6FF3D]/15 via-transparent to-[#19D3C5]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C6FF3D]/20 text-xs font-semibold text-[#C6FF3D] mb-2">
              <Dumbbell className="w-3.5 h-3.5" />
              <span>Gym Staff Command Room</span>
            </div>
            <h1 className="text-3xl font-bold font-heading">Fitness Center Control & Capacity</h1>
            <p className="text-xs text-[#FFF4E0]/70 mt-1">Monitor peak hour traffic, manage max capacity limits, and report equipment malfunction tickets.</p>
          </div>
          <Button variant="volt" size="sm" icon={<Plus className="w-4 h-4" />} onClick={reportModal.openModal}>
            Report Equipment Issue
          </Button>
        </div>

        {/* Capacity Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Current Occupancy" value={`${gymInfo?.currentOccupancy} / ${gymInfo?.maxCapacity}`} change="Live biometric" isPositive={true} accentColor="#C6FF3D" icon={<Users className="w-5 h-5" />} />
          <StatCard title="Active Bookings" value="132" change="Today" isPositive={true} accentColor="#19D3C5" icon={<Calendar className="w-5 h-5" />} />
          
          <Card variant="glass" className="flex flex-col justify-between">
            <h4 className="font-bold font-heading text-sm text-[#FFF4E0] mb-2">Configure Max Capacity</h4>
            <form onSubmit={handleUpdateCapacity} className="flex gap-2">
              <input 
                type="number" 
                value={newCapInput} 
                onChange={(e) => setNewCapInput(e.target.value)} 
                className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-2 text-xs text-[#FFF4E0]" 
              />
              <Button type="submit" variant="volt" size="sm">Save</Button>
            </form>
          </Card>
        </div>

        {/* Peak Hours Chart */}
        <div className="glass-panel p-6 rounded-[24px] border border-white/10">
          <h3 className="text-lg font-bold font-heading mb-4">Peak Hours Traffic Analysis</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={peakHours}>
                <XAxis dataKey="hour" stroke="#FFF4E0" opacity={0.6} />
                <YAxis stroke="#FFF4E0" opacity={0.6} />
                <Tooltip contentStyle={{ backgroundColor: '#131A30', borderRadius: '12px' }} />
                <Bar dataKey="count" fill="#C6FF3D" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Today's Bookings Table */}
        <div className="glass-panel p-6 rounded-[24px] border border-white/10 space-y-4">
          <h3 className="text-lg font-bold font-heading">Today's Workout Time Slots & Headcount</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-[#FFF4E0]/60">
                  <th className="pb-3 font-semibold">Time Slot</th>
                  <th className="pb-3 font-semibold">Capacity</th>
                  <th className="pb-3 font-semibold">Booked Count</th>
                  <th className="pb-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {slots.map((s) => (
                  <tr key={s.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 font-mono font-bold text-[#C6FF3D]">{s.time}</td>
                    <td className="py-3 text-[#FFF4E0]/80">{s.capacity} members</td>
                    <td className="py-3 font-bold text-[#FFF4E0]">{s.booked}</td>
                    <td className="py-3">
                      <StatusBadge status={s.status === 'Full' ? 'warning' : 'active'}>{s.status}</StatusBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Report Modal */}
        <Modal isOpen={reportModal.isOpen} onClose={reportModal.closeModal} title="Report Gym Equipment Issue">
          <form onSubmit={handleReportIssue} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#FFF4E0]/70 mb-1">Select Equipment</label>
              <select 
                value={selectedEquip}
                onChange={(e) => setSelectedEquip(e.target.value)}
                required
                className="w-full bg-[#131A30] border border-white/15 rounded-xl p-3 text-xs text-[#FFF4E0]"
              >
                <option value="">-- Choose equipment --</option>
                {equipment.map(e => (
                  <option key={e.id} value={e.name}>{e.name} ({e.zone})</option>
                ))}
              </select>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-[#FFF4E0]/70">
              💡 Submitting this will automatically create a high-priority maintenance ticket in the Hostel system for the technical team.
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button variant="outline" size="sm" onClick={reportModal.closeModal}>Cancel</Button>
              <Button variant="volt" size="sm" type="submit">Submit Ticket</Button>
            </div>
          </form>
        </Modal>

        <Toast isOpen={showToast} onClose={() => setShowToast(false)} title="Gym Staff Action Complete" message={toastMessage} type="success" />
      </div>
    );
  }

  // ==================== STUDENT VIEW ====================
  return (
    <div className="space-y-10 pb-16">
      {/* 1. HERO WITH LIVE OCCUPANCY RING */}
      {gymInfo && (
        <div className="relative rounded-[28px] overflow-hidden glass-panel border border-white/15 p-8 shadow-2xl group flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="absolute inset-0 z-0">
            <img src={gymInfo.image} alt={gymInfo.name} className="w-full h-full object-cover opacity-25 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B1020] via-[#0B1020]/90 to-transparent" />
          </div>

          <div className="relative z-10 max-w-xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C6FF3D]/20 border border-[#C6FF3D]/40 text-xs font-semibold text-[#C6FF3D]">
              <Dumbbell className="w-3.5 h-3.5" />
              <span>{gymInfo.name}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-[#FFF4E0]">
              Elite Conditioning & Fitness
            </h1>
            <p className="text-sm text-[#FFF4E0]/80">
              Head Trainer: <strong className="text-[#FFF4E0]">{gymInfo.trainer}</strong>
            </p>
            <div className="flex gap-4 pt-2">
              <div className="glass-panel px-4 py-2 rounded-xl text-xs flex items-center gap-2 border border-white/10">
                <Flame className="w-4 h-4 text-[#C6FF3D]" />
                <span>Visit Streak: <strong>{stats?.streak} Days</strong></span>
              </div>
            </div>
          </div>

          {/* Live Occupancy Ring Animation */}
          <div className="relative z-10 flex flex-col items-center justify-center p-6 glass-panel rounded-3xl border border-[#C6FF3D]/30 shadow-xl">
            <div className="relative w-28 h-28 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path className="text-white/10" strokeWidth="3.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path 
                  className="text-[#C6FF3D] transition-all duration-1000 ease-out" 
                  strokeDasharray={`${(gymInfo.currentOccupancy / gymInfo.maxCapacity) * 100}, 100`} 
                  strokeWidth="3.5" 
                  strokeLinecap="round" 
                  stroke="currentColor" 
                  fill="none" 
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xl font-bold font-heading text-[#C6FF3D]">
                  {gymInfo.currentOccupancy}/{gymInfo.maxCapacity}
                </span>
                <span className="text-[10px] text-[#FFF4E0]/60 uppercase tracking-widest">Occupancy</span>
              </div>
            </div>
            <span className="text-xs text-[#C6FF3D] font-medium mt-3 animate-pulse">● Live Gym Telemetry</span>
          </div>
        </div>
      )}

      {/* 2. WEEKLY SLOT BOOKING GRID */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold font-heading">Workout Slot Reservation</h3>
            <p className="text-xs text-[#FFF4E0]/60">Book your preferred training hour. Only one active slot allowed at a time.</p>
          </div>
          <StatusBadge status="active">Volt Lime Grid</StatusBadge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {slots.map((s) => {
            const isBooked = s.isBookedByStudent;
            const percent = Math.round((s.booked / s.capacity) * 100);

            return (
              <Card key={s.id} variant="glass" className={`space-y-4 border ${isBooked ? 'border-[#C6FF3D] bg-[#C6FF3D]/5' : 'border-white/10'}`}>
                <div>
                  <span className="text-[10px] font-mono text-[#C6FF3D] font-bold uppercase">{s.day}</span>
                  <h4 className="font-bold font-heading text-sm text-[#FFF4E0] mt-0.5">{s.time}</h4>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-[#FFF4E0]/60">Capacity</span>
                    <strong className="text-[#FFF4E0]">{s.booked}/{s.capacity}</strong>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
                    <div className="h-full bg-[#C6FF3D] transition-all duration-500" style={{ width: `${percent}%` }} />
                  </div>
                </div>

                <Button 
                  variant={isBooked ? 'outline' : 'volt'} 
                  size="sm" 
                  className={`w-full ${isBooked ? 'border-[#FF5A4E]/40 text-[#FF5A4E] hover:bg-[#FF5A4E]/10' : ''}`}
                  onClick={() => handleBookSlot(s.id, !!isBooked)}
                >
                  {isBooked ? 'Cancel Booking' : 'Book Slot'}
                </Button>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 3. EQUIPMENT STATUS & PERSONAL STATS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-panel p-6 rounded-[24px] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold font-heading">Equipment Availability</h3>
            <StatusBadge status="active">Real-Time Status</StatusBadge>
          </div>
          <div className="space-y-3">
            {equipment.map((e) => (
              <div key={e.id} className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                <div>
                  <strong className="text-[#FFF4E0]">{e.name}</strong>
                  <span className="text-[#FFF4E0]/50 block text-[11px]">Zone: {e.zone}</span>
                </div>
                <StatusBadge status={e.status === 'available' ? 'resolved' : e.status === 'in use' ? 'active' : 'warning'}>
                  {e.status.toUpperCase()}
                </StatusBadge>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 rounded-[24px] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold font-heading">Weekly Workout Minutes</h3>
            <span className="text-xs text-[#C6FF3D] font-semibold">Streak: {stats?.streak} Days 🔥</span>
          </div>
          <div className="h-64 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats?.weeklyAttendance || []}>
                <XAxis dataKey="day" stroke="#FFF4E0" opacity={0.6} />
                <YAxis stroke="#FFF4E0" opacity={0.6} />
                <Tooltip contentStyle={{ backgroundColor: '#131A30', borderRadius: '12px' }} />
                <Bar dataKey="minutes" fill="#C6FF3D" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <Toast isOpen={showToast} onClose={() => setShowToast(false)} title="Gym Operation Successful" message={toastMessage} type="success" />
    </div>
  );
}
