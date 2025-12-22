/**
 * useAIChat Hook
 * Custom hook for managing AI chat interactions
 */

import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { ChatMessage, DisplayMessage, sendChatRequest, UserContext } from '../services/openaiService';
import { useChatStore } from '../stores/chatStore';
import { useDiagnosticsStore } from '../stores/diagnosticsStore';

interface UseAIChatOptions {
    category: 'talk' | 'love' | 'work';
    nickname?: string;
}

export function useAIChat({ category, nickname }: UseAIChatOptions) {
    const { t } = useTranslation();
    const {
        messages,
        isLoading,
        error,
        addMessage,
        removeTypingIndicator,
        setLoading,
        setError,
        setMessages,
        saveSession
    } = useChatStore();

    const { personalityResult, loveResult, workResult } = useDiagnosticsStore();

    /**
     * Build user context from diagnostic results
     */
    const buildUserContext = useCallback((): UserContext => {
        const { conversationSummary } = useChatStore.getState();
        const context: UserContext = {
            conversationSummary: conversationSummary || undefined
        };

        if (nickname) {
            context.nickname = nickname;
        }

        if (personalityResult) {
            context.personalityType = {
                name: typeof personalityResult.name === 'string'
                    ? personalityResult.name
                    : personalityResult.name?.ja || '',
                description: typeof personalityResult.description === 'string'
                    ? personalityResult.description
                    : personalityResult.description?.ja || '',
            };
        }

        if (loveResult) {
            context.loveType = {
                name: typeof loveResult.name === 'string'
                    ? loveResult.name
                    : loveResult.name?.ja || '',
                description: typeof loveResult.description === 'string'
                    ? loveResult.description
                    : loveResult.description?.ja || '',
            };
        }

        if (workResult) {
            context.workType = {
                name: typeof workResult.name === 'string'
                    ? workResult.name
                    : workResult.name?.ja || '',
                description: typeof workResult.description === 'string'
                    ? workResult.description
                    : workResult.description?.ja || '',
            };
        }

        return context;
    }, [nickname, personalityResult, loveResult, workResult]);

    /**
     * Convert display messages to API format (limited to recent messages for cost efficiency)
     */
    const MAX_API_MESSAGES = 10; // 5 turns (user + AI each)

    const toApiMessages = useCallback((displayMessages: DisplayMessage[]): ChatMessage[] => {
        const filtered = displayMessages
            .filter(m => !m.isTyping && m.id !== 'initial')
            .map(m => ({
                role: m.sender === 'user' ? 'user' as const : 'assistant' as const,
                content: m.text,
            }));

        // Only send the most recent messages to save tokens
        return filtered.slice(-MAX_API_MESSAGES);
    }, []);

    /**
     * Send a message and get AI response
     */
    const sendMessage = useCallback(async (text: string) => {
        if (!text.trim()) return;

        setError(null);

        // Add user message
        const userMessage: DisplayMessage = {
            id: Date.now().toString(),
            text: text.trim(),
            sender: 'user',
        };

        // Add typing indicator
        const typingMessage: DisplayMessage = {
            id: 'typing',
            text: '・・・',
            sender: 'ai',
            isTyping: true,
        };

        addMessage(userMessage);
        addMessage(typingMessage);
        setLoading(true);

        try {
            const context = buildUserContext();
            const apiMessages = toApiMessages([...messages, userMessage]);

            const response = await sendChatRequest(apiMessages, context, category);

            // Replace typing indicator with actual response
            const aiMessage: DisplayMessage = {
                id: (Date.now() + 1).toString(),
                text: response,
                sender: 'ai',
            };

            removeTypingIndicator();
            addMessage(aiMessage);

            // Persist after response
            saveSession();
        } catch (err) {
            // Remove typing indicator and show error
            removeTypingIndicator();
            setError(err instanceof Error ? err.message : t('chat.errors.default'));

            // Add fallback message
            const errorMessage: DisplayMessage = {
                id: (Date.now() + 1).toString(),
                text: t('chat.errors.connection'),
                sender: 'ai',
            };
            addMessage(errorMessage);
        } finally {
            setLoading(false);
        }
    }, [messages, category, buildUserContext, toApiMessages, addMessage, removeTypingIndicator, setLoading, setError, saveSession]);

    /**
     * Clear all messages
     */
    const clearMessages = useCallback(() => {
        const { clearMessages: clear } = useChatStore.getState();
        clear();
    }, []);

    /**
     * Add initial greeting message
     */
    const addInitialMessage = useCallback((text: string) => {
        setMessages([{
            id: 'initial',
            text,
            sender: 'ai',
        }]);
    }, [setMessages]);

    return {
        messages,
        isLoading,
        error,
        sendMessage,
        clearMessages,
        addInitialMessage,
    };
}

