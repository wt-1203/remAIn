import { onAuthStateChanged, signInAnonymously, signOut, User } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { create } from 'zustand';
import { auth, db } from '../config/firebase';

interface AuthState {
    user: User | null;
    nickname: string | null;
    isAuthenticated: boolean;
    hasProfile: boolean;
    login: () => Promise<void>;
    logout: () => Promise<void>;
    completeProfile: (nickname: string, gender: string, birthYear: string) => Promise<void>;
    initialize: () => () => void; // Returns unsubscribe
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    nickname: null,
    isAuthenticated: false,
    hasProfile: false,

    initialize: () => {
        return onAuthStateChanged(auth, async (user) => {
            if (user) {
                // Fetch nickname from Firestore
                try {
                    const { getDoc, doc } = await import('firebase/firestore');
                    const userDoc = await getDoc(doc(db, 'users', user.uid));
                    if (userDoc.exists()) {
                        const data = userDoc.data();
                        set({
                            user,
                            nickname: data.nickname || null,
                            isAuthenticated: true,
                            hasProfile: !!data.nickname
                        });
                        return;
                    }
                } catch (error) {
                    console.error('Failed to fetch user profile', error);
                }
            }

            set({
                user,
                nickname: null,
                isAuthenticated: !!user,
                hasProfile: false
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
        set({ user: null, nickname: null, hasProfile: false, isAuthenticated: false });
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

            set({ hasProfile: true, nickname });
        } catch (error) {
            console.error('Failed to save profile', error);
            throw error;
        }
    },
}));
