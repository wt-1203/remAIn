import { onAuthStateChanged, signInAnonymously, signOut, User } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { create } from 'zustand';
import { auth, db } from '../config/firebase';

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    hasProfile: boolean;
    login: () => Promise<void>;
    logout: () => Promise<void>;
    completeProfile: (nickname: string, gender: string, birthYear: string) => Promise<void>;
    initialize: () => () => void; // Returns unsubscribe
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    isAuthenticated: false,
    hasProfile: false,

    initialize: () => {
        return onAuthStateChanged(auth, (user) => {
            set({
                user,
                isAuthenticated: !!user
            });
        });
    },

    login: async () => {
        try {
            await signInAnonymously(auth);
        } catch (error) {
            console.error('Login failed', error);
        }
    },

    logout: async () => {
        await signOut(auth);
        set({ hasProfile: false });
    },

    completeProfile: async (nickname: string, gender: string, birthYear: string) => {
        const user = get().user;
        console.log('Current user:', user?.uid);

        if (!user) {
            console.error('No user found! Cannot save profile.');
            return;
        }

        try {
            console.log('Saving to Firestore...');
            await setDoc(doc(db, 'users', user.uid), {
                nickname,
                gender,
                birthYear,
                updatedAt: new Date(),
            }, { merge: true });
            console.log('Save successful!');

            set({ hasProfile: true });
        } catch (error) {
            console.error('Failed to save profile', error);
            throw error;
        }
    },
}));
