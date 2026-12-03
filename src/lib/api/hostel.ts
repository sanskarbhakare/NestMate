import hostelData from '../../../data/hostel.json';
import { Outpass, MaintenanceTicket, Notice, GateLog, HostelInfo } from '../types';

export type { Outpass, MaintenanceTicket, Notice, GateLog, HostelInfo };

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.nestmate.edu/v1';

async function delay(ms = 300) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const OUTPASSES_KEY = 'nestmate_hostel_outpasses_v1';
const TICKETS_KEY = 'nestmate_hostel_tickets_v1';
const GATE_LOGS_KEY = 'nestmate_hostel_gate_logs_v1';

export async function getHostelInfo(): Promise<HostelInfo> {
  await delay();
  if (!USE_MOCK) {
    try {
      const res = await fetch(`${API_BASE_URL}/hostel/info`);
      if (res.ok) return await res.json();
    } catch {}
  }
  return hostelData.hostelInfo as HostelInfo;
}

export async function getOutpasses(): Promise<Outpass[]> {
  await delay();
  if (!USE_MOCK) {
    try {
      const res = await fetch(`${API_BASE_URL}/hostel/outpasses`);
      if (res.ok) return await res.json();
    } catch {}
  }
  try {
    const saved = localStorage.getItem(OUTPASSES_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return [
    ...(hostelData.outpasses as Outpass[]),
    {
      id: 'PASS-9402',
      studentName: 'Rohan Patil',
      roomNumber: 'Room B-112',
      destination: 'Mumbai Central',
      outTime: '2026-12-04T10:00',
      inTime: '2026-12-04T22:00',
      reason: 'Passport interview appointment',
      status: 'pending',
      qrCodeData: 'PASS-9402-INDIRA-HOSTEL-SECURE',
      timeline: [{ title: 'Applied', time: '10m ago', status: 'current' }]
    }
  ];
}

export async function createOutpass(data: { destination: string; outTime: string; inTime: string; reason: string }, studentName = 'Aarav Sharma', roomNumber = 'Room 304'): Promise<Outpass> {
  await delay();
  const outpasses = await getOutpasses();
  const newPass: Outpass = {
    id: `PASS-${Math.floor(1000 + Math.random() * 9000)}`,
    studentName,
    roomNumber,
    destination: data.destination,
    outTime: data.outTime,
    inTime: data.inTime,
    reason: data.reason,
    status: 'pending',
    qrCodeData: `PASS-${Math.floor(1000 + Math.random() * 9000)}-INDIRA-HOSTEL-SECURE`,
    timeline: [
      { title: 'Applied', time: 'Just now', status: 'completed' },
      { title: 'Warden Review Pending', time: 'In Queue', status: 'current' },
      { title: 'Pass Issued', time: 'Pending', status: 'upcoming' },
      { title: 'Returned', time: 'Pending', status: 'upcoming' },
    ]
  };

  const updated = [newPass, ...outpasses];
  localStorage.setItem(OUTPASSES_KEY, JSON.stringify(updated));
  return newPass;
}

export async function updateOutpassStatus(passId: string, status: 'approved' | 'rejected', rejectionReason?: string): Promise<Outpass[]> {
  await delay();
  const outpasses = await getOutpasses();
  const updated = outpasses.map(p => {
    if (p.id === passId) {
      return {
        ...p,
        status,
        rejectionReason: rejectionReason || p.rejectionReason,
        timeline: [
          { title: 'Applied', time: 'Earlier', status: 'completed' as const },
          { title: status === 'approved' ? 'Warden Approved' : 'Warden Rejected', time: 'Just now', status: 'completed' as const },
          { title: status === 'approved' ? 'Pass Issued & QR Ready' : 'Cancelled', time: 'Active', status: 'current' as const },
        ]
      };
    }
    return p;
  });
  localStorage.setItem(OUTPASSES_KEY, JSON.stringify(updated));
  return updated;
}

export async function getMaintenanceTickets(): Promise<MaintenanceTicket[]> {
  await delay();
  if (!USE_MOCK) {
    try {
      const res = await fetch(`${API_BASE_URL}/hostel/tickets`);
      if (res.ok) return await res.json();
    } catch {}
  }
  try {
    const saved = localStorage.getItem(TICKETS_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return hostelData.maintenanceTickets as MaintenanceTicket[];
}

export async function createMaintenanceTicket(data: { category: MaintenanceTicket['category']; description: string; proofPhoto?: string | null }): Promise<MaintenanceTicket> {
  await delay();
  const tickets = await getMaintenanceTickets();
  const newTicket: MaintenanceTicket = {
    id: `TKT-${Math.floor(1000 + Math.random() * 9000)}`,
    category: data.category,
    description: data.description,
    status: 'active',
    assignedTo: data.category === 'electrical' ? 'Electrician Ramesh' : data.category === 'plumbing' ? 'Plumber Suresh' : data.category === 'wifi' ? 'IT Support Team' : 'Maintenance Staff',
    createdAt: new Date().toISOString(),
    slaDeadline: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    proofPhoto: data.proofPhoto || null,
    timeline: [
      { title: 'Ticket Logged', time: 'Just now', status: 'completed' },
      { title: 'Auto-Routed to Staff', time: '1 min ago', status: 'completed' },
      { title: 'In Progress (SLA Active)', time: 'Live', status: 'current' },
      { title: 'Resolved', time: 'Pending', status: 'upcoming' },
    ]
  };

  const updated = [newTicket, ...tickets];
  localStorage.setItem(TICKETS_KEY, JSON.stringify(updated));
  return newTicket;
}

export async function updateTicketStatus(ticketId: string, status: 'resolved' | 'active' | 'in-progress', proofPhoto?: string | null): Promise<MaintenanceTicket[]> {
  await delay();
  const tickets = await getMaintenanceTickets();
  const updated = tickets.map(t => {
    if (t.id === ticketId) {
      return {
        ...t,
        status,
        proofPhoto: proofPhoto || t.proofPhoto,
        timeline: t.timeline.map(item => ({ ...item, status: status === 'resolved' ? 'completed' as const : 'current' as const }))
      };
    }
    return t;
  });
  localStorage.setItem(TICKETS_KEY, JSON.stringify(updated));
  return updated;
}

export async function getGateLogs(): Promise<GateLog[]> {
  await delay();
  try {
    const saved = localStorage.getItem(GATE_LOGS_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return [
    { id: 'LOG-1', passId: 'PASS-8843', studentName: 'Aditya Kulkarni', type: 'CHECK-OUT', time: '02:15 PM', status: 'VALID' },
    { id: 'LOG-2', passId: 'PASS-8842', studentName: 'Sneha Deshmukh', type: 'CHECK-IN', time: '11:30 AM', status: 'VALID' }
  ];
}

export async function verifyAndLogPass(passId: string) {
  await delay();
  const outpasses = await getOutpasses();
  const pass = outpasses.find(p => p.id.toUpperCase() === passId.toUpperCase() || p.qrCodeData.toUpperCase().includes(passId.toUpperCase()));

  const logs = await getGateLogs();
  
  if (pass && pass.status === 'approved') {
    const newLog: GateLog = {
      id: `LOG-${Date.now()}`,
      passId: pass.id,
      studentName: pass.studentName || 'Aarav Sharma',
      type: 'CHECK-OUT',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'VALID'
    };
    localStorage.setItem(GATE_LOGS_KEY, JSON.stringify([newLog, ...logs]));
    return { success: true, message: `VALID PASS: ${pass.studentName || 'Student'} (${pass.destination})`, log: newLog };
  } else {
    const invalidLog: GateLog = {
      id: `LOG-${Date.now()}`,
      passId: passId || 'UNKNOWN',
      studentName: 'Unverified ID',
      type: 'CHECK-OUT',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'INVALID'
    };
    localStorage.setItem(GATE_LOGS_KEY, JSON.stringify([invalidLog, ...logs]));
    return { success: false, message: 'INVALID OR EXPIRED PASS ID', log: invalidLog };
  }
}

export async function getNotices(): Promise<Notice[]> {
  await delay();
  return hostelData.notices as Notice[];
}
