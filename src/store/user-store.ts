import {create} from 'zustand';
import {combine, createJSONStorage, persist} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// @types
export type User = {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'user';
};
export type Action = {
  setUser: (user: User) => void;
  clear: () => void;
};

// @INITIAL STATE
const INTIAL_STATE: User = {
  id: '',
  username: '',
  email: '',
  role: 'user',
};

// @global state
export const userStore = create(
  persist(
    combine<User, Action>(INTIAL_STATE, set => ({
      setUser: user => set(() => ({...user})),
      clear: () => set(() => ({...INTIAL_STATE})),
    })),
    {
      name: 'user-storage',
      partialize: state => ({id: state.id}),
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

export const useUserStore = () => userStore(state => state);
