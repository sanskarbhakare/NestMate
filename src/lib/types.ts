export interface User {
  id?: string;
  name: string;
  email: string;
  role: 'Student' | 'Warden' | 'Security' | 'Mess Manager' | 'Gym Staff' | 'Maintenance';
}

export interface HostelInfo {
  blockName: string;
  roomNumber: string;
  roommates: Array<{ name: string; branch: string }>;
  warden: string;
  image: string;
}

export interface Outpass {
  id: string;
  studentName?: string;
  roomNumber?: string;
  destination: string;
  outTime: string;
  inTime: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected' | 'returned';
  qrCodeData: string;
  rejectionReason?: string;
  timeline: Array<{ title: string; time: string; status: 'completed' | 'current' | 'upcoming' }>;
}

export interface MaintenanceTicket {
  id: string;
  category: 'electrical' | 'plumbing' | 'wifi' | 'cleaning' | 'furniture';
  description: string;
  status: 'active' | 'pending' | 'resolved' | 'in-progress';
  assignedTo: string;
  createdAt: string;
  slaDeadline: string;
  proofPhoto?: string | null;
  timeline: Array<{ title: string; time: string; status: 'completed' | 'current' | 'upcoming' }>;
}

export interface GateLog {
  id: string;
  passId: string;
  studentName: string;
  type: 'CHECK-OUT' | 'CHECK-IN';
  time: string;
  status: 'VALID' | 'INVALID';
}

export interface Notice {
  id: string;
  title: string;
  date: string;
  content: string;
  pinned: boolean;
}

export interface MealItem {
  id: string;
  type: 'Breakfast' | 'Lunch' | 'Snacks' | 'Dinner';
  time: string;
  cutoffTime: string;
  items: string[];
  image: string;
  skipped: boolean;
}

export interface WeeklyMenuItem {
  day: string;
  breakfast: string;
  lunch: string;
  dinner: string;
}

export interface ManagerStats {
  mealCounts: Array<{ meal: string; expected: number; optOuts: number }>;
  wastageTrend: Array<{ day: string; kg: number }>;
  topDishes: Array<{ name: string; rating: number }>;
  bottomDishes: Array<{ name: string; rating: number }>;
  feedbackTags: Array<{ tag: string; count: number }>;
}

export interface MealRating {
  mealId: string;
  rating: number;
  tags: string[];
  comment: string;
  date: string;
}

export interface GymInfo {
  name: string;
  trainer: string;
  image: string;
  maxCapacity: number;
  currentOccupancy: number;
}

export interface GymSlot {
  id: string;
  day: string;
  time: string;
  capacity: number;
  booked: number;
  status: string;
  isBookedByStudent?: boolean;
}

export interface EquipmentItem {
  id: string;
  name: string;
  status: 'available' | 'in use' | 'maintenance';
  zone: string;
}

export interface PersonalStats {
  streak: number;
  weeklyAttendance: Array<{ day: string; minutes: number }>;
}

export interface PeakHour {
  hour: string;
  count: number;
}

export interface Facility {
  id: string;
  name: string;
  openTime: string;
  closeTime: string;
  status: string;
  zone: string;
}

export interface MapPin {
  id: string;
  name: string;
  coords: { x: number; y: number };
  desc: string;
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  badge: string;
}

export interface CampusEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
}

export interface TimetableItem {
  time: string;
  subject: string;
  room: string;
  faculty: string;
}

export interface BusRoute {
  route: string;
  departure: string;
  busNo: string;
}

export interface EmergencyContact {
  name: string;
  phone: string;
  role: string;
}

export interface AuditLog {
  id: string;
  action: string;
  user: string;
  time: string;
  category: string;
}
