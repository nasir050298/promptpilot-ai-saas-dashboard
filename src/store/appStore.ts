import { create } from 'zustand';
import toast from 'react-hot-toast';
import { SavedOutput, User } from '../types';
import { savedOutputs, users } from '../data/mockData';

interface AppState {
  theme: 'light' | 'dark';
  currentUser: User | null;
  outputs: SavedOutput[];
  creditsUsed: number;
  login: (email: string) => void;
  logout: () => void;
  toggleTheme: () => void;
  saveOutput: (output: SavedOutput) => void;
  deleteOutput: (id: string) => void;
}

const storedTheme = (localStorage.getItem('pp-theme') as 'light'|'dark') || 'dark';
if (storedTheme === 'dark') document.documentElement.classList.add('dark');

export const useAppStore = create<AppState>((set, get) => ({
  theme: storedTheme,
  currentUser: JSON.parse(localStorage.getItem('pp-user') || 'null'),
  outputs: JSON.parse(localStorage.getItem('pp-outputs') || 'null') || savedOutputs,
  creditsUsed: Number(localStorage.getItem('pp-credits') || 430),
  login: (email) => {
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase()) || users[1];
    localStorage.setItem('pp-user', JSON.stringify(user));
    set({ currentUser: user });
    toast.success(`Welcome back, ${user.name}`);
  },
  logout: () => { localStorage.removeItem('pp-user'); set({ currentUser: null }); toast.success('Logged out'); },
  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', next === 'dark');
    localStorage.setItem('pp-theme', next); set({ theme: next });
  },
  saveOutput: (output) => {
    const next = [output, ...get().outputs];
    localStorage.setItem('pp-outputs', JSON.stringify(next));
    set({ outputs: next, creditsUsed: get().creditsUsed + output.words });
    localStorage.setItem('pp-credits', String(get().creditsUsed + output.words));
    toast.success('Output saved');
  },
  deleteOutput: (id) => { const next = get().outputs.filter(o => o.id !== id); localStorage.setItem('pp-outputs', JSON.stringify(next)); set({ outputs: next }); toast.success('Deleted'); },
}));
