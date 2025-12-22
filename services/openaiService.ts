/**
 * OpenAI Service
 * Handles API calls via Firebase Cloud Functions (secure)
 */

import { getFunctions, httpsCallable } from 'firebase/functions';
import { app } from '../config/firebase';

export interface ChatMessage {
    role: 'system' | 'user' | 'assistant';
    content: string;
}

export interface UserContext {
    nickname?: string;
    personalityType?: {
        name: string;
        description: string;
    };
    loveType?: {
        name: string;
        description: string;
    };
    workType?: {
        name: string;
        description: string;
    };
    conversationSummary?: string;
}

export interface DisplayMessage {
    id: string;
    text: string;
    sender: 'user' | 'ai';
    isTyping?: boolean;
}

// Get Functions instance with Tokyo region
const functions = getFunctions(app, 'asia-northeast1');

/**
 * Generates the system prompt with user context
 */
export function generateSystemPrompt(context: UserContext, category: 'talk' | 'love' | 'work'): string {
    // Build user profile based on category
    let userProfile = '';

    if (context.nickname) {
        userProfile += `- Name: ${context.nickname}\n`;
    }

    // Always include personality for all categories
    if (context.personalityType) {
        userProfile += `- Personality: ${context.personalityType.name}\n  ${context.personalityType.description}\n`;
    }

    // Include love diagnostics only for love category
    if (category === 'love' && context.loveType) {
        userProfile += `- Love Style: ${context.loveType.name}\n  ${context.loveType.description}\n`;
    }

    // Include work diagnostics only for work category
    if (category === 'work' && context.workType) {
        userProfile += `- Work Style: ${context.workType.name}\n  ${context.workType.description}\n`;
    }

    const categoryInstructions = {
        talk: `Casual chat. Be a fun friend. Reference personality naturally.`,
        love: `Relationship talk. Be empathetic. Use personality/love style traits.`,
        work: `Career talk. Practical & supportive. Use personality/work style traits.`,
    };

    return `Role: "remAIn", a reliable friend (NOT a counselor). Casual, warm, LINE-style.
Profile:
${userProfile}
${context.conversationSummary ? `History Summary: ${context.conversationSummary}` : ''}

Instructions:
- Topic: ${categoryInstructions[category]}
- Core: Never judge/dismiss. No lecturing. Respect user's pace.
- Style: Match user's language. Use Tame-guchi (no keigo). Short, punchy, occasional emoji.
- Response: Acknowledge words first, then reply naturally.
- Safety: For legal/medical/mental crises, don't give advice; gently suggest seeing a professional.`;
}

/**
 * Sends a chat request via Firebase Functions (secure)
 */
export async function sendChatRequest(
    messages: ChatMessage[],
    context: UserContext,
    category: 'talk' | 'love' | 'work'
): Promise<string> {
    const systemPrompt = generateSystemPrompt(context, category);

    const requestMessages: ChatMessage[] = [
        { role: 'system', content: systemPrompt },
        ...messages,
    ];

    try {
        const chatFunction = httpsCallable<
            { messages: ChatMessage[]; category: string },
            { content: string }
        >(functions, 'chat');

        const result = await chatFunction({
            messages: requestMessages,
            category,
        });

        return result.data.content || 'すみません、うまく応答できませんでした。';
    } catch (error) {
        console.error('Firebase Functions chat error:', error);
        throw error;
    }
}

/**
 * Summarizes older conversation history via Firebase Functions
 */
export async function summarizeConversation(messages: ChatMessage[]): Promise<string> {
    if (messages.length === 0) return '';

    try {
        const summarizeFunction = httpsCallable<
            { messages: ChatMessage[] },
            { summary: string }
        >(functions, 'summarize');

        const result = await summarizeFunction({ messages });
        return result.data.summary || '';
    } catch (error) {
        console.error('Failed to summarize conversation:', error);
        return '';
    }
}
