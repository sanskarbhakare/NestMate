import React, { useState, useEffect } from 'react';
import { 
  Building2, Plus, QrCode, Clock, Shield, AlertCircle, CheckCircle2, 
  Pin, User, Calendar, FileText, Camera, Check, RotateCcw, X, ChevronRight, Sparkles, 
  Scan, AlertTriangle, ThumbsUp, ThumbsDown
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Modal } from '../components/ui/Modal';
import { Toast } from '../components/ui/Toast';
import { Skeleton } from '../components/ui/Skeleton';
import { EmptyState } from '../components/ui/EmptyState';
import { useModal } from '../hooks/useModal';
import { QRCodeSVG } from 'qrcode.react';
import { useAuth } from '../context/AuthContext';
import { 
  getHostelInfo, getOutpasses, createOutpass, updateOutpassStatus,
  getMaintenanceTickets, createMaintenanceTicket, updateTicketStatus, 
  getNotices, getGateLogs, verifyAndLogPass,
  HostelInfo, Outpass, MaintenanceTicket, Notice, GateLog 
} from '../lib/api/hostel';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export default function DashboardHostel() {
  const { user } = useAuth();
  const role = user?.role || 'Student';

  const outpassModal = useModal();
  const complaintModal = useModal();
  const ticketDetailModal = useModal();
  const rejectModal = useModal();

  const [loading, setLoading] = useState(true);
  const [hostelInfo, setHostelInfo] = useState<HostelInfo | null>(null);
  const [outpasses, setOutpasses] = useState<Outpass[]>([]);
  const [tickets, setTickets] = useState<MaintenanceTicket[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [gateLogs, setGateLogs] = useState<GateLog[]>([]);
  
  const [selectedTicket, setSelectedTicket] = useState<MaintenanceTicket | null>(null);
  const [selectedPassIdForRejection, setSelectedPassIdForRejection] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Security Scanner state
  const [scanPassId, setScanPassId] = useState('');
  const [scanResult, setScanResult] = useState<{ success: boolean; message: string } | null>(null);

  // Outpass Form State
  const [destination, setDestination] = useState('');
  const [outTime, setOutTime] = useState('');
  const [inTime, setInTime] = useState('');
  const [reason, setReason] = useState('');

  // Complaint Form State
  const [category, setCategory] = useState<MaintenanceTicket['category']>('electrical');
  const [description, setDescription] = useState('');
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  // Maintenance photo resolution upload state
  const [resolutionPhoto, setResolutionPhoto] = useState<string | null>(null);

  const loadData = async () => {
    try {
      const [info, passes, tks, nts, logs] = await Promise.all([
        getHostelInfo(),
        getOutpasses(),
        getMaintenanceTickets(),
        getNotices(),
        getGateLogs(),
      ]);
      setHostelInfo(info);
      setOutpasses(passes);
      setTickets(tks);
      setNotices(nts);
      setGateLogs(logs);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateOutpass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination || !outTime || !inTime || !reason) return;

    await createOutpass({ destination, outTime, inTime, reason }, user?.name, user ? 'Room 304' : undefined);
    await loadData();
    outpassModal.closeModal();
    setDestination('');
    setOutTime('');
    setInTime('');
    setReason('');
    setToastMessage('Outpass request submitted to Warden queue!');
    setShowToast(true);
  };

  const handleApprovePass = async (passId: string) => {
    await updateOutpassStatus(passId, 'approved');
    await loadData();
    setToastMessage(`Outpass ${passId} approved successfully.`);
    setShowToast(true);
  };

  const handleRejectPass = async () => {
    if (!selectedPassIdForRejection) return;
    await updateOutpassStatus(selectedPassIdForRejection, 'rejected', rejectionReason);
    await loadData();
    rejectModal.closeModal();
    setSelectedPassIdForRejection(null);
    setRejectionReason('');
    setToastMessage('Outpass rejected with reason.');
    setShowToast(true);
  };

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description) return;

    await createMaintenanceTicket({ category, description, proofPhoto: photoPreview });
    await loadData();
    complaintModal.closeModal();
    setDescription('');
    setPhotoPreview(null);
    setToastMessage('Maintenance ticket logged and auto-routed.');
    setShowToast(true);
  };

  const handleUpdateTicket = async (ticketId: string, status: 'resolved' | 'active' | 'in-progress', photo?: string | null) => {
    await updateTicketStatus(ticketId, status, photo);
    await loadData();
    ticketDetailModal.closeModal();
    setResolutionPhoto(null);
    setToastMessage(status === 'resolved' ? 'Ticket marked resolved with proof photo!' : 'Ticket updated.');
    setShowToast(true);
  };

  const handleVerifyPassSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scanPassId) return;
    const res = await verifyAndLogPass(scanPassId);
    setScanResult(res);
    setScanPassId('');
    await loadData();
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, isResolution = false) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (isResolution) {
          setResolutionPhoto(reader.result as string);
        } else {
          setPhotoPreview(reader.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <Skeleton variant="rectangular" className="h-64 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton variant="rectangular" className="h-96 w-full" />
          <Skeleton variant="rectangular" className="h-96 w-full" />
        </div>
      </div>
    );
  }

  // ==================== WARDEN VIEW ====================
  if (role === 'Warden') {
    const pendingPasses = outpasses.filter(p => p.status === 'pending');
    const overdueTickets = tickets.filter(t => new Date(t.slaDeadline) < new Date() && t.status !== 'resolved');

    const categoryCounts = [
      { name: 'Electrical', count: tickets.filter(t => t.category === 'electrical').length },
      { name: 'Plumbing', count: tickets.filter(t => t.category === 'plumbing').length },
      { name: 'Wi-Fi', count: tickets.filter(t => t.category === 'wifi').length },
      { name: 'Cleaning', count: tickets.filter(t => t.category === 'cleaning').length },
    ];

    const resolutionTrend = [
      { day: 'Mon', hours: 1.8 },
      { day: 'Tue', hours: 1.4 },
      { day: 'Wed', hours: 1.2 },
      { day: 'Thu', hours: 0.9 },
      { day: 'Fri', hours: 1.1 },
    ];

    return (
      <div className="space-y-10 pb-16">
        <div className="glass-panel p-6 rounded-[24px] border border-white/15 bg-gradient-to-r from-[#7C5CFF]/15 via-transparent to-[#FF5A4E]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C5CFF]/20 text-xs font-semibold text-[#7C5CFF] mb-2">
              <Shield className="w-3.5 h-3.5" />
              <span>Warden Executive Command Center</span>
            </div>
            <h1 className="text-3xl font-bold font-heading">Hostel Administration & Approvals</h1>
            <p className="text-xs text-[#FFF4E0]/70 mt-1">Review student outpass queues, monitor overdue escalations, and analyze campus health.</p>
          </div>
          <StatusBadge status="warning">{pendingPasses.length} Pending Passes</StatusBadge>
        </div>

        {/* 1. Pending Outpass Approval Queue */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold font-heading">Pending Outpass Approval Queue</h3>
          {pendingPasses.length === 0 ? (
            <EmptyState title="Queue Clear" description="No outpass requests awaiting warden approval right now." />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pendingPasses.map((pass) => (
                <Card key={pass.id} variant="glass" className="space-y-4 border border-[#7C5CFF]/30">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#7C5CFF] font-bold">{pass.id}</span>
                    <StatusBadge status="pending">PENDING REVIEW</StatusBadge>
                  </div>
                  <div>
                    <h4 className="font-bold font-heading text-lg text-[#FFF4E0]">{pass.studentName || 'Student'} ({pass.roomNumber || 'Room 304'})</h4>
                    <p className="text-xs text-[#FFF4E0]/70 mt-1">Destination: <strong className="text-[#FFF4E0]">{pass.destination}</strong></p>
                    <p className="text-xs text-[#FFF4E0]/70">Reason: {pass.reason}</p>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button variant="volt" size="sm" icon={<Check className="w-4 h-4" />} onClick={() => handleApprovePass(pass.id)} className="flex-1">
                      Approve Pass
                    </Button>
                    <Button variant="outline" size="sm" icon={<X className="w-4 h-4 text-[#FF5A4E]" />} onClick={() => { setSelectedPassIdForRejection(pass.id); rejectModal.openModal(); }} className="flex-1 border-[#FF5A4E]/30 text-[#FF5A4E] hover:bg-[#FF5A4E]/10">
                      Reject
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>

        {/* 2. Overdue Ticket Escalations */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-[#FF5A4E]" />
            <h3 className="text-xl font-bold font-heading text-[#FF5A4E]">Overdue Ticket Escalations</h3>
          </div>
          {overdueTickets.length === 0 ? (
            <div className="glass-panel p-6 rounded-2xl border border-white/10 text-center text-xs text-[#C6FF3D]">
              ✨ Zero overdue maintenance tickets! All SLA deadlines met.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {overdueTickets.map((t) => (
                <div key={t.id} className="glass-panel p-5 rounded-2xl border border-[#FF5A4E]/40 bg-[#FF5A4E]/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#FF5A4E]">{t.id}</span>
                    <StatusBadge status="warning">SLA BREACHED</StatusBadge>
                  </div>
                  <h4 className="font-bold font-heading text-sm text-[#FFF4E0]">{t.description}</h4>
                  <p className="text-xs text-[#FFF4E0]/70">Assigned: {t.assignedTo}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 3. Heatmap of recurring issues by block and floor */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold font-heading">Issue Heatmap by Block & Floor</h3>
          <div className="glass-panel p-6 rounded-[24px] border border-white/10">
            <div className="grid grid-cols-4 gap-4 text-center text-xs font-heading">
              <div className="p-4 rounded-xl bg-[#7C5CFF]/30 border border-[#7C5CFF]/50 text-[#FFF4E0]">
                <strong>Block A - Floor 1</strong>
                <p className="text-xs text-[#FFF4E0]/70 mt-1">2 Electrical</p>
              </div>
              <div className="p-4 rounded-xl bg-[#FF5A4E]/30 border border-[#FF5A4E]/50 text-[#FFF4E0]">
                <strong>Block A - Floor 2 (Hotspot)</strong>
                <p className="text-xs text-[#FFF4E0]/70 mt-1">5 Plumbing / Wi-Fi</p>
              </div>
              <div className="p-4 rounded-xl bg-[#7C5CFF]/20 border border-white/10 text-[#FFF4E0]">
                <strong>Block B - Floor 1</strong>
                <p className="text-xs text-[#FFF4E0]/70 mt-1">1 Electrical</p>
              </div>
              <div className="p-4 rounded-xl bg-[#C6FF3D]/20 border border-white/10 text-[#FFF4E0]">
                <strong>Block C - Floor 3</strong>
                <p className="text-xs text-[#FFF4E0]/70 mt-1">0 Issues (Clean)</p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass-panel p-6 rounded-[24px] border border-white/10">
            <h3 className="text-lg font-bold font-heading mb-4">Tickets by Category</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryCounts}>
                  <XAxis dataKey="name" stroke="#FFF4E0" opacity={0.6} />
                  <YAxis stroke="#FFF4E0" opacity={0.6} />
                  <Tooltip contentStyle={{ backgroundColor: '#131A30', borderRadius: '12px' }} />
                  <Bar dataKey="count" fill="#7C5CFF" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-[24px] border border-white/10">
            <h3 className="text-lg font-bold font-heading mb-4">Avg Resolution Time (Hours)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={resolutionTrend}>
                  <XAxis dataKey="day" stroke="#FFF4E0" opacity={0.6} />
                  <YAxis stroke="#FFF4E0" opacity={0.6} />
                  <Tooltip contentStyle={{ backgroundColor: '#131A30', borderRadius: '12px' }} />
                  <Line type="monotone" dataKey="hours" stroke="#C6FF3D" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Reject Modal */}
        <Modal isOpen={rejectModal.isOpen} onClose={rejectModal.closeModal} title="Reject Outpass Request">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#FFF4E0]/70 mb-1">Reason for Rejection</label>
              <textarea 
                rows={3} 
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="e.g. Mid-semester attendance shortage / Exam week restriction" 
                className="w-full bg-white/5 border border-white/15 rounded-xl p-3 text-xs text-[#FFF4E0]"
              />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button variant="outline" size="sm" onClick={rejectModal.closeModal}>Cancel</Button>
              <Button variant="primary" size="sm" onClick={handleRejectPass} className="bg-[#FF5A4E] hover:bg-[#ff4335]">
                Confirm Rejection
              </Button>
            </div>
          </div>
        </Modal>

        <Toast isOpen={showToast} onClose={() => setShowToast(false)} title="Warden Action Successful" message={toastMessage} type="success" />
      </div>
    );
  }

  // ==================== SECURITY VIEW (Mobile-First) ====================
  if (role === 'Security') {
    return (
      <div className="max-w-md mx-auto space-y-6 pb-20">
        <div className="glass-panel p-6 rounded-[24px] border border-white/15 text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#19D3C5]/20 text-[#19D3C5] flex items-center justify-center mx-auto mb-2">
            <Scan className="w-6 h-6 animate-pulse" />
          </div>
          <h1 className="text-2xl font-bold font-heading">Gate Scanner & Pass Verification</h1>
          <p className="text-xs text-[#FFF4E0]/70">Scan student QR or enter Pass ID to verify exit/entry.</p>
        </div>

        {/* Simulated Camera Viewfinder Frame */}
        <div className="glass-panel p-6 rounded-[28px] border-2 border-dashed border-[#19D3C5]/50 flex flex-col items-center justify-center space-y-4 relative overflow-hidden bg-black/40">
          <div className="absolute inset-0 bg-gradient-to-b from-[#19D3C5]/5 via-transparent to-[#19D3C5]/5 pointer-events-none" />
          <div className="w-48 h-48 rounded-2xl border-2 border-[#19D3C5] flex items-center justify-center relative shadow-2xl">
            <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-[#19D3C5]" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-[#19D3C5]" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-[#19D3C5]" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-[#19D3C5]" />
            <span className="text-xs text-[#19D3C5] font-mono animate-pulse">Align QR Code Here</span>
          </div>

          <form onSubmit={handleVerifyPassSubmit} className="w-full space-y-3 z-10">
            <div className="flex gap-2">
              <input 
                type="text" 
                value={scanPassId}
                onChange={(e) => setScanPassId(e.target.value)}
                placeholder="Enter Pass ID (e.g. PASS-9021)" 
                className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-xs text-[#FFF4E0] uppercase placeholder-[#FFF4E0]/40 focus:outline-none focus:border-[#19D3C5]"
              />
              <Button type="submit" variant="cyan" size="md">
                Verify
              </Button>
            </div>
          </form>
        </div>

        {/* Scan Result Card */}
        {scanResult && (
          <div className={`glass-panel p-5 rounded-2xl border ${scanResult.success ? 'border-[#C6FF3D] bg-[#C6FF3D]/10' : 'border-[#FF5A4E] bg-[#FF5A4E]/10'} flex items-center gap-4`}>
            {scanResult.success ? (
              <div className="w-10 h-10 rounded-full bg-[#C6FF3D] text-[#0B1020] flex items-center justify-center font-bold text-lg">✓</div>
            ) : (
              <div className="w-10 h-10 rounded-full bg-[#FF5A4E] text-white flex items-center justify-center font-bold text-lg">✕</div>
            )}
            <div>
              <h4 className={`font-bold font-heading text-base ${scanResult.success ? 'text-[#C6FF3D]' : 'text-[#FF5A4E]'}`}>
                {scanResult.success ? 'VALID PASS' : 'INVALID PASS'}
              </h4>
              <p className="text-xs text-[#FFF4E0]/80 mt-0.5">{scanResult.message}</p>
            </div>
          </div>
        )}

        {/* Today's Check-out & Check-in Log */}
        <div className="glass-panel p-6 rounded-[24px] border border-white/10 space-y-4">
          <h3 className="text-lg font-bold font-heading">Today's Gate Logs</h3>
          <div className="space-y-2">
            {gateLogs.map((log) => (
              <div key={log.id} className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                <div>
                  <strong className="text-[#FFF4E0]">{log.studentName}</strong>
                  <span className="text-[#FFF4E0]/60 block font-mono text-[11px]">{log.passId} • {log.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-white/10 text-[10px] font-mono">{log.type}</span>
                  <StatusBadge status={log.status === 'VALID' ? 'resolved' : 'warning'}>{log.status}</StatusBadge>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Toast isOpen={showToast} onClose={() => setShowToast(false)} title="Gate Verification Updated" message={toastMessage} type="success" />
      </div>
    );
  }

  // ==================== MAINTENANCE STAFF VIEW ====================
  if (role === 'Maintenance' || role === 'Gym Staff' || role === 'Mess Manager') {
    const assignedTickets = tickets.filter(t => t.status !== 'resolved');

    return (
      <div className="space-y-10 pb-16">
        <div className="glass-panel p-6 rounded-[24px] border border-white/15 bg-gradient-to-r from-[#19D3C5]/15 via-transparent to-[#7C5CFF]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#19D3C5]/20 text-xs font-semibold text-[#19D3C5] mb-2">
              <Building2 className="w-3.5 h-3.5" />
              <span>Technical & Maintenance Work Dispatch</span>
            </div>
            <h1 className="text-3xl font-bold font-heading">Assigned Maintenance Tickets</h1>
            <p className="text-xs text-[#FFF4E0]/70 mt-1">Review active room complaints sorted by SLA urgency, update progress, and upload resolution proof.</p>
          </div>
          <StatusBadge status="active">{assignedTickets.length} Active Tasks</StatusBadge>
        </div>

        <div className="space-y-4">
          {assignedTickets.length === 0 ? (
            <EmptyState title="All Clear" description="No active maintenance tickets assigned to your queue." />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {assignedTickets.map((t) => (
                <Card key={t.id} variant="glass" className="space-y-4 border border-white/15">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#19D3C5] font-bold">{t.id}</span>
                    <StatusBadge status={t.status === 'in-progress' ? 'active' : 'warning'}>
                      {t.status.toUpperCase()}
                    </StatusBadge>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#7C5CFF] font-semibold">{t.category}</span>
                    <h4 className="font-bold font-heading text-base text-[#FFF4E0] mt-1">{t.description}</h4>
                  </div>
                  
                  <div className="space-y-2 pt-2 border-t border-white/10">
                    <label className="block text-xs font-medium text-[#FFF4E0]/70">Upload Resolution Proof Photo</label>
                    <div className="flex items-center gap-3">
                      <label className="cursor-pointer glass-panel px-3 py-2 rounded-xl text-xs flex items-center gap-2 border border-white/15 hover:border-[#19D3C5]">
                        <Camera className="w-3.5 h-3.5 text-[#19D3C5]" />
                        <span>Select Photo</span>
                        <input type="file" accept="image/*" onChange={(e) => handlePhotoUpload(e, true)} className="hidden" />
                      </label>
                      {resolutionPhoto && <span className="text-xs text-[#C6FF3D]">Photo ready!</span>}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-3">
                    <Button variant="outline" size="sm" onClick={() => handleUpdateTicket(t.id, 'in-progress')} className="flex-1">
                      Mark In-Progress
                    </Button>
                    <Button variant="cyan" size="sm" icon={<Check className="w-4 h-4" />} onClick={() => handleUpdateTicket(t.id, 'resolved', resolutionPhoto)} className="flex-1">
                      Mark Resolved
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        <Toast isOpen={showToast} onClose={() => setShowToast(false)} title="Maintenance Updated" message={toastMessage} type="success" />
      </div>
    );
  }

  // ==================== STUDENT VIEW (Unchanged as requested) ====================
  const hostelInfoData = hostelInfo;
  return (
    <div className="space-y-10 pb-16">
      {hostelInfoData && (
        <div className="relative rounded-[28px] overflow-hidden glass-panel border border-white/15 p-8 shadow-2xl group">
          <div className="absolute inset-0 z-0">
            <img src={hostelInfoData.image} alt={hostelInfoData.blockName} className="w-full h-full object-cover opacity-25 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B1020] via-[#0B1020]/90 to-transparent" />
          </div>

          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C5CFF]/20 border border-[#7C5CFF]/40 text-xs font-semibold text-[#7C5CFF]">
              <Building2 className="w-3.5 h-3.5" />
              <span>{hostelInfoData.blockName}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-[#FFF4E0]">
              {hostelInfoData.roomNumber} • Student Portal
            </h1>

            <p className="text-sm text-[#FFF4E0]/80">
              Assigned Warden: <strong className="text-[#FFF4E0]">{hostelInfoData.warden}</strong>
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <div className="glass-panel px-4 py-2 rounded-xl text-xs flex items-center gap-2 border border-white/10">
                <User className="w-4 h-4 text-[#7C5CFF]" />
                <span>Roommates: {hostelInfoData.roommates.map(r => r.name).join(', ')}</span>
              </div>
              <div className="glass-panel px-4 py-2 rounded-xl text-xs flex items-center gap-2 border border-white/10">
                <Sparkles className="w-4 h-4 text-[#C6FF3D]" />
                <span>Status: All Dues Cleared</span>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button variant="primary" size="md" icon={<Plus className="w-4 h-4" />} onClick={outpassModal.openModal} className="bg-[#7C5CFF] hover:bg-[#6c4be8] shadow-[#7C5CFF]/30">
                Apply for Outpass
              </Button>
              <Button variant="outline" size="md" icon={<AlertCircle className="w-4 h-4" />} onClick={complaintModal.openModal}>
                Raise Complaint
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Notice Board */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold font-heading flex items-center gap-2">
            <Pin className="w-5 h-5 text-[#FF5A4E]" />
            Hostel Notice Board
          </h3>
          <StatusBadge status="active">Pinned Circulars</StatusBadge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {notices.map((n) => (
            <Card key={n.id} variant="glass" className="border-l-4 border-l-[#7C5CFF] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#7C5CFF] font-semibold">{n.date}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-[#FFF4E0]/60">Circular</span>
              </div>
              <h4 className="font-bold font-heading text-base text-[#FFF4E0]">{n.title}</h4>
              <p className="text-xs text-[#FFF4E0]/70 leading-relaxed">{n.content}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Outpass Module */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold font-heading">Digital Outpasses & QR Passes</h3>
            <p className="text-xs text-[#FFF4E0]/60">Manage gate leaves, warden approvals, and secure QR passes.</p>
          </div>
          <Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />} onClick={outpassModal.openModal} className="bg-[#7C5CFF] hover:bg-[#6c4be8]">
            New Outpass
          </Button>
        </div>

        {outpasses.length === 0 ? (
          <EmptyState title="No Outpasses Found" description="You haven't requested any gate passes yet." actionLabel="Apply Now" onAction={outpassModal.openModal} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {outpasses.map((pass) => (
              <Card key={pass.id} variant="glass" className="space-y-6 flex flex-col justify-between border border-white/10">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#7C5CFF] font-bold">{pass.id}</span>
                    <StatusBadge status={pass.status === 'approved' ? 'active' : pass.status === 'returned' ? 'resolved' : pass.status === 'rejected' ? 'warning' : 'pending'}>
                      {pass.status.toUpperCase()}
                    </StatusBadge>
                  </div>
                  <h4 className="font-bold font-heading text-lg text-[#FFF4E0]">{pass.destination}</h4>
                  <p className="text-xs text-[#FFF4E0]/70">Reason: {pass.reason}</p>
                  {pass.rejectionReason && (
                    <p className="text-xs text-[#FF5A4E]">Rejection Reason: {pass.rejectionReason}</p>
                  )}
                  
                  <div className="grid grid-cols-2 gap-4 pt-2 text-xs">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                      <span className="text-[#FFF4E0]/50 block">Out Time</span>
                      <strong className="text-[#FFF4E0]">{new Date(pass.outTime).toLocaleString()}</strong>
                    </div>
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                      <span className="text-[#FFF4E0]/50 block">In Time</span>
                      <strong className="text-[#FFF4E0]">{new Date(pass.inTime).toLocaleString()}</strong>
                    </div>
                  </div>
                </div>

                {pass.status === 'approved' && (
                  <div className="p-4 rounded-2xl bg-[#0B1020] border border-[#7C5CFF]/30 flex items-center gap-4">
                    <div className="bg-white p-2 rounded-xl shrink-0">
                      <QRCodeSVG value={pass.qrCodeData} size={72} />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#C6FF3D]">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Warden Approved Pass</span>
                      </div>
                      <p className="text-[11px] text-[#FFF4E0]/60">Scan this secure QR code at Indira Main Gate for instant exit & entry.</p>
                      <span className="text-[10px] font-mono text-[#7C5CFF]">ID: {pass.id}</span>
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Maintenance Tickets */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold font-heading">Room Maintenance & Complaints</h3>
            <p className="text-xs text-[#FFF4E0]/60">Log electrical, plumbing, Wi-Fi, or cleaning tickets with live SLA.</p>
          </div>
          <Button variant="outline" size="sm" icon={<Plus className="w-4 h-4" />} onClick={complaintModal.openModal}>
            Raise Complaint
          </Button>
        </div>

        {tickets.length === 0 ? (
          <EmptyState title="No Complaints Logged" description="Your room is in pristine shape!" actionLabel="Raise Complaint" onAction={complaintModal.openModal} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tickets.map((t) => (
              <Card 
                key={t.id} 
                variant="glass" 
                className="cursor-pointer group hover:border-[#7C5CFF]/50 transition-all space-y-4"
                onClick={() => { setSelectedTicket(t); ticketDetailModal.openModal(); }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#19D3C5] font-bold">{t.id}</span>
                  <StatusBadge status={t.status === 'resolved' ? 'resolved' : 'active'}>
                    {t.status.toUpperCase()}
                  </StatusBadge>
                </div>

                <div>
                  <span className="text-xs uppercase tracking-wider text-[#7C5CFF] font-semibold">{t.category}</span>
                  <h4 className="font-bold font-heading text-base text-[#FFF4E0] mt-1">{t.description}</h4>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                  <span className="text-[#FFF4E0]/60">Assigned: <strong className="text-[#FFF4E0]">{t.assignedTo}</strong></span>
                  <div className="flex items-center gap-1 text-[#C6FF3D]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>SLA Active</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Outpass Modal */}
      <Modal isOpen={outpassModal.isOpen} onClose={outpassModal.closeModal} title="Apply for Digital Outpass">
        <form onSubmit={handleCreateOutpass} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#FFF4E0]/70 mb-1">Destination</label>
            <input 
              type="text" 
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              required
              placeholder="e.g. Wakad, Pune / Home Visit" 
              className="w-full bg-white/5 border border-white/15 rounded-xl p-3 text-xs text-[#FFF4E0]"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#FFF4E0]/70 mb-1">Out Date & Time</label>
              <input 
                type="datetime-local" 
                value={outTime}
                onChange={(e) => setOutTime(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/15 rounded-xl p-3 text-xs text-[#FFF4E0]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#FFF4E0]/70 mb-1">In Date & Time</label>
              <input 
                type="datetime-local" 
                value={inTime}
                onChange={(e) => setInTime(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/15 rounded-xl p-3 text-xs text-[#FFF4E0]"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#FFF4E0]/70 mb-1">Reason</label>
            <textarea 
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
              placeholder="Detailed reason for leaving campus..." 
              className="w-full bg-white/5 border border-white/15 rounded-xl p-3 text-xs text-[#FFF4E0]"
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" size="sm" onClick={outpassModal.closeModal}>Cancel</Button>
            <Button variant="primary" size="sm" type="submit" className="bg-[#7C5CFF] hover:bg-[#6c4be8]">
              Submit for Warden Review
            </Button>
          </div>
        </form>
      </Modal>

      {/* Raise Complaint Modal */}
      <Modal isOpen={complaintModal.isOpen} onClose={complaintModal.closeModal} title="Raise Maintenance Ticket">
        <form onSubmit={handleCreateTicket} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#FFF4E0]/70 mb-1">Category</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value as MaintenanceTicket['category'])}
              className="w-full bg-[#131A30] border border-white/15 rounded-xl p-3 text-xs text-[#FFF4E0]"
            >
              <option value="electrical">Electrical (Fan, Light, Switch)</option>
              <option value="plumbing">Plumbing (Tap, Leakage, Geyser)</option>
              <option value="wifi">Wi-Fi / LAN Network</option>
              <option value="cleaning">Room Cleaning & Pest</option>
              <option value="furniture">Furniture (Bed, Chair, Desk)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#FFF4E0]/70 mb-1">Issue Description</label>
            <textarea 
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              placeholder="Describe the issue clearly..." 
              className="w-full bg-white/5 border border-white/15 rounded-xl p-3 text-xs text-[#FFF4E0]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#FFF4E0]/70 mb-1">Attach Photo (Optional)</label>
            <div className="flex items-center gap-4">
              <label className="cursor-pointer glass-panel px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 border border-white/15 hover:border-[#7C5CFF]">
                <Camera className="w-4 h-4 text-[#7C5CFF]" />
                <span>Upload Photo</span>
                <input type="file" accept="image/*" onChange={(e) => handlePhotoUpload(e, false)} className="hidden" />
              </label>
              {photoPreview && <span className="text-xs text-[#C6FF3D]">Photo attached!</span>}
            </div>
            {photoPreview && (
              <div className="mt-3 relative w-24 h-24 rounded-xl overflow-hidden border border-white/20">
                <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
              </div>
            )}
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" size="sm" onClick={complaintModal.closeModal}>Cancel</Button>
            <Button variant="primary" size="sm" type="submit" className="bg-[#7C5CFF] hover:bg-[#6c4be8]">
              Dispatch Ticket
            </Button>
          </div>
        </form>
      </Modal>

      <Toast isOpen={showToast} onClose={() => setShowToast(false)} title="Operation Successful" message={toastMessage} type="success" />
    </div>
  );
}
