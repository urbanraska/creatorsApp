// Mock auth backend (localStorage). Demo rules:
//  - existing account:  aanya@example.com  / password  Password@123   (phone +91 98765 43210)
//  - OTP code that works: 123456
//  - username already taken: aanya
const KEY = 'creators:accounts';
const SESSION = 'creators:session';

type Account = { id: string; password?: string; profileDone: boolean };

const seed: Record<string, Account> = {
  'aanya@example.com': { id: 'aanya@example.com', password: 'Password@123', profileDone: true },
  '+919876543210': { id: '+919876543210', profileDone: true },
};

function read(): Record<string, Account> {
  try {
    return { ...seed, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return { ...seed };
  }
}
function write(a: Record<string, Account>) {
  try { localStorage.setItem(KEY, JSON.stringify(a)); } catch { /* ignore */ }
}

export const OTP_CODE = '123456';
export const TAKEN_USERNAMES = ['aanya', 'admin', 'creators'];

export const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const isStrongPassword = (v: string) => v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v) && /[^A-Za-z0-9]/.test(v);

export const normalizePhone = (v: string) => '+91' + v.replace(/\D/g, '').slice(-10);
export const formatPhone = (digits: string) => {
  const d = digits.replace(/\D/g, '').slice(-10);
  return `+91 ${d.slice(0, 5)} ${d.slice(5)}`.trim();
};

export const accountExists = (id: string) => !!read()[id.toLowerCase()] || !!read()[id];
export const checkPassword = (id: string, pw: string) => read()[id.toLowerCase()]?.password === pw;

export function createAccount(id: string, password?: string) {
  const all = read();
  all[id.toLowerCase()] = { id, password, profileDone: false };
  write(all);
}
export function markProfileDone(id: string) {
  const all = read();
  if (all[id]) all[id].profileDone = true;
  write(all);
}
export const needsProfile = (id: string) => !(read()[id.toLowerCase()] ?? read()[id])?.profileDone;

export function signIn(id: string) {
  try { localStorage.setItem(SESSION, id); } catch { /* ignore */ }
}
export const currentUser = () => {
  try { return localStorage.getItem(SESSION); } catch { return null; }
};

export function signOut() {
  try { localStorage.removeItem(SESSION); } catch { /* ignore */ }
}
