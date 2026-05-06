import { create } from 'zustand';
import { Cat, CareRecord, User, CareType } from '../types';
import { cats, mockRecords, mockUsers } from '../data/mockData';

interface CatCareStore {
  cats: Cat[];
  records: CareRecord[];
  users: User[];
  currentUser: User | null;
  isLoggedIn: boolean;

  login: (email: string, password: string) => boolean;
  logout: () => void;
  register: (email: string, password: string, name: string) => boolean;
  
  addRecord: (catId: string, type: CareType, notes?: string) => void;
  deleteRecord: (recordId: string) => void;
  updateRecord: (recordId: string, updates: Partial<CareRecord>) => void;
  
  getTodayRecords: () => CareRecord[];
  getRecordsByCat: (catId: string) => CareRecord[];
  getRecordsByType: (type: CareType) => CareRecord[];
  getTodayStats: () => Record<CareType, number>;
}

export const useCatCareStore = create<CatCareStore>((set, get) => ({
  cats,
  records: mockRecords,
  users: mockUsers,
  currentUser: null,
  isLoggedIn: false,

  login: (email, password) => {
    const user = get().users.find(u => u.email === email);
    if (user && password === '123456') {
      set({ currentUser: user, isLoggedIn: true });
      return true;
    }
    return false;
  },

  logout: () => {
    set({ currentUser: null, isLoggedIn: false });
  },

  register: (email, password, name) => {
    const existingUser = get().users.find(u => u.email === email);
    if (existingUser) return false;
    
    const newUser: User = {
      id: String(Date.now()),
      email,
      name,
      createdAt: new Date(),
    };
    set(state => ({ users: [...state.users, newUser], currentUser: newUser, isLoggedIn: true }));
    return true;
  },

  addRecord: (catId, type, notes) => {
    const newRecord: CareRecord = {
      id: String(Date.now()),
      userId: get().currentUser?.id || '1',
      catId,
      type,
      notes,
      createdAt: new Date(),
    };
    set(state => ({ records: [newRecord, ...state.records] }));
  },

  deleteRecord: (recordId) => {
    set(state => ({ records: state.records.filter(r => r.id !== recordId) }));
  },

  updateRecord: (recordId, updates) => {
    set(state => ({
      records: state.records.map(r =>
        r.id === recordId ? { ...r, ...updates } : r
      ),
    }));
  },

  getTodayRecords: () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return get().records.filter(r => r.createdAt >= today);
  },

  getRecordsByCat: (catId) => {
    return get().records.filter(r => r.catId === catId);
  },

  getRecordsByType: (type) => {
    return get().records.filter(r => r.type === type);
  },

  getTodayStats: () => {
    const todayRecords = get().getTodayRecords();
    const stats: Record<CareType, number> = {
      feeding: 0,
      litter: 0,
      water: 0,
      medicine: 0,
    };
    todayRecords.forEach(r => {
      stats[r.type]++;
    });
    return stats;
  },
}));
