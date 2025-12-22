import { collection, doc, getDocs, orderBy, query, setDoc, writeBatch } from 'firebase/firestore';
import { create } from 'zustand';
import { auth, db } from '../config/firebase';
import { LOVE_QUESTIONS, QuestionData as LoveQuestionData } from '../data/loveQuestions';
import { determineLoveType, LoveType } from '../data/loveTypes';
import { determinePersonalityType, PersonalityType } from '../data/personalityTypes';
import { QuestionData as PersonalityQuestionData, QUESTIONS } from '../data/questions';
import { WORK_QUESTIONS, QuestionData as WorkQuestionData } from '../data/workQuestions';
import { determineWorkType, WorkType } from '../data/workTypes';

export type DiagnosticType = 'personality' | 'love' | 'work';
export type QuestionData = PersonalityQuestionData | LoveQuestionData | WorkQuestionData;

interface DiagnosticsState {
    questions: QuestionData[];
    cache: {
        personality: QuestionData[];
        love: QuestionData[];
        work: QuestionData[];
    };
    personalityResult: PersonalityType | null;
    loveResult: LoveType | null;
    workResult: WorkType | null;

    fetchQuestions: (type: DiagnosticType) => Promise<void>;
    seedQuestions: (type: DiagnosticType) => Promise<void>;
    saveResults: (type: DiagnosticType, answers: Record<string, number>) => Promise<void>;
    setResult: (type: DiagnosticType, result: any) => void;
    reset: () => void;
}

export const useDiagnosticsStore = create<DiagnosticsState>((set, get) => ({
    questions: [],
    cache: {
        personality: [],
        love: [],
        work: []
    },
    personalityResult: null,
    loveResult: null,
    workResult: null,

    fetchQuestions: async (type: DiagnosticType) => {
        try {
            const collectionPath = `diagnostics/${type}/questions`;
            // Only fetch if a valid type
            if (!['personality', 'love', 'work'].includes(type)) return;

            // Check Cache
            const currentCache = get().cache[type];
            if (currentCache && currentCache.length > 0) {
                console.log(`Using cached questions for ${type}`);
                set({ questions: currentCache });
                return;
            }

            const q = query(collection(db, collectionPath), orderBy('order'));
            const querySnapshot = await getDocs(q);
            const questions: QuestionData[] = [];
            querySnapshot.forEach((doc) => {
                questions.push(doc.data() as QuestionData);
            });

            // Update State & Cache
            set((state) => ({
                questions,
                cache: { ...state.cache, [type]: questions }
            }));
        } catch (error) {
            console.error(`Error fetching ${type} questions:`, error);
        }
    },

    seedQuestions: async (type: DiagnosticType) => {
        try {
            if (!['personality', 'love', 'work'].includes(type)) return;

            const batch = writeBatch(db);
            const collectionPath = `diagnostics/${type}/questions`;
            const collectionRef = collection(db, collectionPath);

            let data: QuestionData[] = [];
            if (type === 'personality') data = QUESTIONS;
            else if (type === 'love') data = LOVE_QUESTIONS;
            else if (type === 'work') data = WORK_QUESTIONS;

            data.forEach((q) => {
                const docRef = doc(collectionRef, q.id);
                batch.set(docRef, q);
            });

            await batch.commit();
            console.log(`Seeding ${type} completed`);
        } catch (error) {
            console.error(`Error seeding ${type} questions:`, error);
        }
    },

    saveResults: async (type: DiagnosticType, answers: Record<string, number>) => {
        try {
            const { questions } = get();

            // Generic sum/average logic
            const sums: Record<string, number> = {};
            const counts: Record<string, number> = {};

            questions.forEach(q => {
                const rawValue = answers[q.id];
                if (!rawValue) return;

                const finalValue = q.isReverse ? (6 - rawValue) : rawValue;

                if (sums[q.category] === undefined) {
                    sums[q.category] = 0;
                    counts[q.category] = 0;
                }
                sums[q.category] += finalValue;
                counts[q.category]++;
            });

            const averages: Record<string, number> = {};
            Object.keys(sums).forEach(key => {
                const count = counts[key];
                averages[key] = count > 0 ? Number((sums[key] / count).toFixed(2)) : 0;
            });

            let calculatedResult: any = null;

            if (type === 'personality') {
                calculatedResult = determinePersonalityType(averages);
                set({ personalityResult: calculatedResult });
            } else if (type === 'love') {
                calculatedResult = determineLoveType(averages);
                set({ loveResult: calculatedResult });
            } else if (type === 'work') {
                calculatedResult = determineWorkType(averages);
                set({ workResult: calculatedResult });
            }

            const user = auth.currentUser;
            if (user) {
                const resultRef = doc(db, 'users', user.uid, 'diagnostics', type);
                await setDoc(resultRef, {
                    averages,
                    answers,
                    result: calculatedResult, // Save the determined result object or string
                    updatedAt: new Date()
                });
            }

        } catch (error) {
            console.error(`Error saving ${type} results:`, error);
            throw error;
        }
    },

    setResult: (type, result) => set((state) => {
        switch (type) {
            case 'personality': return { personalityResult: result };
            case 'love': return { loveResult: result };
            case 'work': return { workResult: result };
            default: return state;
        }
    }),
    reset: () => set({ personalityResult: null, loveResult: null, workResult: null }),
}));
