import gymData from '../../../data/gym.json';
import { createMaintenanceTicket } from './hostel';
import { GymInfo, GymSlot, EquipmentItem, PersonalStats, PeakHour } from '../types';

export type { GymInfo, GymSlot, EquipmentItem, PersonalStats, PeakHour };

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.nestmate.edu/v1';

async function delay(ms = 300) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const GYM_INFO_KEY = 'nestmate_gym_info_v1';
const SLOTS_KEY = 'nestmate_gym_slots_v1';
const EQUIPMENT_KEY = 'nestmate_gym_equipment_v1';
const BOOKINGS_KEY = 'nestmate_gym_student_bookings_v1';

export async function getGymInfo(): Promise<GymInfo> {
  await delay();
  if (!USE_MOCK) {
    try {
      const res = await fetch(`${API_BASE_URL}/gym/info`);
      if (res.ok) return await res.json();
    } catch {}
  }
  try {
    const saved = localStorage.getItem(GYM_INFO_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return gymData.gymInfo;
}

export async function updateGymCapacity(newCap: number): Promise<GymInfo> {
  await delay();
  const info = await getGymInfo();
  const updated = { ...info, maxCapacity: newCap };
  localStorage.setItem(GYM_INFO_KEY, JSON.stringify(updated));
  return updated;
}

export async function getGymSlots(): Promise<GymSlot[]> {
  await delay();
  if (!USE_MOCK) {
    try {
      const res = await fetch(`${API_BASE_URL}/gym/slots`);
      if (res.ok) return await res.json();
    } catch {}
  }
  try {
    const saved = localStorage.getItem(SLOTS_KEY);
    const bookedIds = JSON.parse(localStorage.getItem(BOOKINGS_KEY) || '[]');
    const slots = saved ? JSON.parse(saved) : gymData.slots;
    return slots.map((s: GymSlot) => ({
      ...s,
      isBookedByStudent: bookedIds.includes(s.id)
    }));
  } catch {}
  return gymData.slots;
}

export async function bookSlot(slotId: string): Promise<{ success: boolean; message: string }> {
  await delay();
  const slots = await getGymSlots();
  const bookedIds: string[] = JSON.parse(localStorage.getItem(BOOKINGS_KEY) || '[]');

  if (bookedIds.length > 0) {
    return { success: false, message: 'You already have an active workout slot booked. Please cancel it before booking another.' };
  }

  const updatedSlots = slots.map(s => {
    if (s.id === slotId) {
      return { ...s, booked: s.booked + 1 };
    }
    return s;
  });

  localStorage.setItem(SLOTS_KEY, JSON.stringify(updatedSlots));
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify([...bookedIds, slotId]));
  return { success: true, message: 'Workout slot successfully booked!' };
}

export async function cancelSlot(slotId: string): Promise<{ success: boolean; message: string }> {
  await delay();
  const slots = await getGymSlots();
  const bookedIds: string[] = JSON.parse(localStorage.getItem(BOOKINGS_KEY) || '[]');

  const updatedSlots = slots.map(s => {
    if (s.id === slotId) {
      return { ...s, booked: Math.max(0, s.booked - 1) };
    }
    return s;
  });

  localStorage.setItem(SLOTS_KEY, JSON.stringify(updatedSlots));
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookedIds.filter(id => id !== slotId)));
  return { success: true, message: 'Workout slot booking cancelled.' };
}

export async function getEquipment(): Promise<EquipmentItem[]> {
  await delay();
  if (!USE_MOCK) {
    try {
      const res = await fetch(`${API_BASE_URL}/gym/equipment`);
      if (res.ok) return await res.json();
    } catch {}
  }
  try {
    const saved = localStorage.getItem(EQUIPMENT_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return gymData.equipment as EquipmentItem[];
}

export async function reportGymEquipment(equipmentName: string): Promise<void> {
  await delay();
  const equipment = await getEquipment();
  const updated = equipment.map(e => {
    if (e.name === equipmentName) {
      return { ...e, status: 'maintenance' as const };
    }
    return e;
  });
  localStorage.setItem(EQUIPMENT_KEY, JSON.stringify(updated));

  await createMaintenanceTicket({
    category: 'furniture',
    description: `Gym Equipment Malfunction: ${equipmentName} requires immediate maintenance.`,
    proofPhoto: null
  });
}

export async function getPersonalStats(): Promise<PersonalStats> {
  await delay();
  return gymData.personalStats;
}

export async function getPeakHours(): Promise<PeakHour[]> {
  await delay();
  return gymData.peakHours;
}
