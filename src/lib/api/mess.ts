import messData from '../../../data/mess.json';
import { MealItem, WeeklyMenuItem, ManagerStats } from '../types';

export type { MealItem, WeeklyMenuItem, ManagerStats };

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.nestmate.edu/v1';

async function delay(ms = 300) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const MEALS_KEY = 'nestmate_mess_meals_v1';
const WEEKLY_KEY = 'nestmate_mess_weekly_v1';

export async function getMessInfo() {
  await delay();
  if (!USE_MOCK) {
    try {
      const res = await fetch(`${API_BASE_URL}/mess/info`);
      if (res.ok) return await res.json();
    } catch {}
  }
  return messData.messInfo;
}

export async function getTodayMeals(): Promise<MealItem[]> {
  await delay();
  if (!USE_MOCK) {
    try {
      const res = await fetch(`${API_BASE_URL}/mess/meals/today`);
      if (res.ok) return await res.json();
    } catch {}
  }
  try {
    const saved = localStorage.getItem(MEALS_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return messData.todayMeals as MealItem[];
}

export async function toggleSkipMeal(mealId: string): Promise<MealItem[]> {
  await delay();
  const meals = await getTodayMeals();
  const updated = meals.map(m => {
    if (m.id === mealId) {
      const isPastCutoff = new Date() > new Date(m.cutoffTime);
      if (isPastCutoff) {
        throw new Error('Cut-off time has passed. Meal skip locked.');
      }
      return { ...m, skipped: !m.skipped };
    }
    return m;
  });
  localStorage.setItem(MEALS_KEY, JSON.stringify(updated));
  return updated;
}

export async function submitMealRating(mealId: string, rating: number, tags: string[], comment: string): Promise<void> {
  await delay();
  const feedbackList = JSON.parse(localStorage.getItem('nestmate_mess_feedback') || '[]');
  feedbackList.push({ mealId, rating, tags, comment, date: new Date().toISOString() });
  localStorage.setItem('nestmate_mess_feedback', JSON.stringify(feedbackList));
}

export async function getWeeklyMenu(): Promise<WeeklyMenuItem[]> {
  await delay();
  if (!USE_MOCK) {
    try {
      const res = await fetch(`${API_BASE_URL}/mess/menu/weekly`);
      if (res.ok) return await res.json();
    } catch {}
  }
  try {
    const saved = localStorage.getItem(WEEKLY_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return messData.weeklyMenu as WeeklyMenuItem[];
}

export async function updateWeeklyMenu(menu: WeeklyMenuItem[]): Promise<void> {
  await delay();
  localStorage.setItem(WEEKLY_KEY, JSON.stringify(menu));
}

export async function getManagerStats(): Promise<ManagerStats> {
  await delay();
  try {
    const saved = localStorage.getItem('nestmate_mess_stats');
    if (saved) return JSON.parse(saved);
  } catch {}
  return messData.managerStats as ManagerStats;
}

export async function logWastage(day: string, kg: number): Promise<void> {
  await delay();
  const stats = await getManagerStats();
  const updatedTrend = stats.wastageTrend.map((w: { day: string; kg: number }) => w.day === day ? { ...w, kg: Number(kg) } : w);
  const newStats = { ...stats, wastageTrend: updatedTrend };
  localStorage.setItem('nestmate_mess_stats', JSON.stringify(newStats));
}
