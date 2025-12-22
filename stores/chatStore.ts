/**
 * Chat Store
 * Zustand store for managing chat state
 */

import { create } from 'zustand';
import { getConversationContext, saveChatSession } from '../services/chatHistoryService';
import { ChatMessage, DisplayMessage } from '../services/openaiService';


interface ChatState {
    // Current session
    sessionId: string | null;
    category: 'talk' | 'love' | 'work';
    messages: DisplayMessage[];
    conversationSummary: string | null;

    // State
    isLoading: boolean;
    error: string | null;

    // Actions
    setCategory: (category: 'talk' | 'love' | 'work') => void;
    addMessage: (message: DisplayMessage) => void;
    removeTypingIndicator: () => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    loadSession: (category: 'talk' | 'love' | 'work') => Promise<void>;
    saveSession: () => Promise<void>;
    setMessages: (messages: DisplayMessage[]) => void;
    clearMessages: () => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
    sessionId: null,
    category: 'talk',
    messages: [],
    conversationSummary: null,
    isLoading: false,
    error: null,

    setCategory: (category) => set({ category }),

    addMessage: (message) => set((state) => ({
        messages: [...state.messages, message],
    })),

    removeTypingIndicator: () => set((state) => ({
        messages: state.messages.filter(m => !m.isTyping),
    })),

    setLoading: (isLoading) => set({ isLoading }),
    setError: (error) => set({ error }),

    loadSession: async (category) => {
        try {
            const context = await getConversationContext(category);

            // Convert API messages to display messages
            const displayMessages: DisplayMessage[] = context.recentMessages.map((m, i) => ({
                id: `loaded_${i}`,
                text: m.content,
                sender: m.role === 'user' ? 'user' : 'ai',
            }));

            set({
                category,
                messages: displayMessages,
                conversationSummary: context.summary || null,
            });
        } catch (error) {
            console.error('Failed to load session:', error);
        }
    },

    saveSession: async () => {
        const { sessionId, category, messages, conversationSummary } = get();

        // Convert display messages to API format
        const apiMessages: ChatMessage[] = messages
            .filter(m => !m.isTyping && m.id !== 'initial')
            .map(m => ({
                role: m.sender === 'user' ? 'user' as const : 'assistant' as const,
                content: m.text,
            }));

        if (apiMessages.length === 0) return;

        try {
            const newSessionId = await saveChatSession(
                sessionId,
                category,
                apiMessages,
                conversationSummary || undefined
            );
            set({ sessionId: newSessionId });
        } catch (error) {
            console.error('Failed to save session:', error);
        }
    },

    setMessages: (messages) => set({ messages }),

    clearMessages: () => set({
        messages: [],
        sessionId: null,
        conversationSummary: null,
    }),
}));
