import { User } from './types';

export type { User };

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.nestmate.edu/v1';
const AUTH_STORAGE_KEY = 'nestmate_current_user';

async function delay(ms = 350) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function getCurrentUser(): User | null {
  try {
    const data = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!data) return null;
    return JSON.parse(data);
  } catch {
    return null;
  }
}

export async function login(email: string, role: User['role'], name?: string): Promise<User> {
  await delay();

  if (!USE_MOCK) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, role, name })
      });
      if (!res.ok) throw new Error('Network login failed');
      const user = await res.json();
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      return user;
    } catch (err) {
      console.warn('Real API login failed, falling back to mock implementation:', err);
    }
  }

  const derivedName = name || email.split('@')[0].replace('.', ' ').replace(/^./, str => str.toUpperCase()) || 'Aarav Sharma';
  const user: User = {
    name: derivedName,
    email: email || 'user@nestmate.edu',
    role: role || 'Student',
  };

  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  return user;
}

export async function logout(): Promise<void> {
  await delay(200);

  if (!USE_MOCK) {
    try {
      await fetch(`${API_BASE_URL}/auth/logout`, { method: 'POST' });
    } catch {}
  }

  localStorage.removeItem(AUTH_STORAGE_KEY);
}
