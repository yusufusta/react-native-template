import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { zustandStorage } from './mmkv-storage';

export interface User {
    id: string;
    username: string;
}

interface AuthStore {
    user: User | null;
    setUser: (user: User | null) => void;
}

export const auth = create<AuthStore>()(
    persist(
        (set) => ({
            user: null,
            setUser: (user) => set({ user }),
        }),
        {
            name: 'user-storage',
            storage: createJSONStorage(() => zustandStorage),
        }
    )
);
