import campusData from '../../../data/campus.json';
import { Facility, MapPin, Announcement, CampusEvent, TimetableItem, BusRoute, EmergencyContact, AuditLog } from '../types';

export type { Facility, MapPin, Announcement, CampusEvent, TimetableItem, BusRoute, EmergencyContact, AuditLog };

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.nestmate.edu/v1';

async function delay(ms = 300) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function getCampusInfo() {
  await delay();
  if (!USE_MOCK) {
    try {
      const res = await fetch(`${API_BASE_URL}/campus/info`);
      if (res.ok) return await res.json();
    } catch {}
  }
  return campusData.campusInfo;
}

export async function getAnnouncements(): Promise<Announcement[]> {
  await delay();
  return campusData.announcements as Announcement[];
}

export async function getEvents(): Promise<CampusEvent[]> {
  await delay();
  return campusData.events as CampusEvent[];
}

export async function getFacilities(): Promise<Facility[]> {
  await delay();
  return campusData.facilities as Facility[];
}

export async function getMapPins(): Promise<MapPin[]> {
  await delay();
  return campusData.mapPins as MapPin[];
}

export async function getTimetable(): Promise<TimetableItem[]> {
  await delay();
  return campusData.timetable as TimetableItem[];
}

export async function getBusTimings(): Promise<BusRoute[]> {
  await delay();
  return campusData.busTimings as BusRoute[];
}

export async function getEmergencyContacts(): Promise<EmergencyContact[]> {
  await delay();
  return campusData.emergencyContacts as EmergencyContact[];
}

export async function getAdminAuditLogs(): Promise<AuditLog[]> {
  await delay();
  try {
    const saved = localStorage.getItem('nestmate_campus_audit_v1');
    if (saved) return JSON.parse(saved);
  } catch {}
  return campusData.adminAuditLogs as AuditLog[];
}
