/**
 * Chat History Service
 * Handles Firebase persistence and summarization of conversation history
 */

import { collection, deleteDoc, doc, getDocs, limit, orderBy, query, setDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import { ChatMessage, summarizeConversation } from './openaiService';

const MAX_RECENT_MESSAGES = 5;
const SUMMARIZE_THRESHOLD = 15; // Option A: Batch summarize to reduce API calls

export interface StoredChatSession {
    id: string;
    category: 'talk' | 'love' | 'work';
    messages: ChatMessage[];
    summary?: string;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * Get the current user's chat collection path
 */
function getChatCollectionPath(): string | null {
    const user = auth.currentUser;
    if (!user) return null;
    return `users/${user.uid}/chats`;
}

/**
 * Load the most recent chat session for a category
 */
export async function loadChatSession(category: 'talk' | 'love' | 'work'): Promise<StoredChatSession | null> {
    const collectionPath = getChatCollectionPath();
    if (!collectionPath) return null;

    try {
        const q = query(
            collection(db, collectionPath),
            orderBy('updatedAt', 'desc'),
            limit(1)
        );

        const snapshot = await getDocs(q);
        if (snapshot.empty) return null;

        const docData = snapshot.docs[0].data();

        // Only return if it matches the category
        if (docData.category !== category) return null;

        return {
            id: snapshot.docs[0].id,
            category: docData.category,
            messages: docData.messages || [],
            summary: docData.summary,
            createdAt: docData.createdAt?.toDate() || new Date(),
            updatedAt: docData.updatedAt?.toDate() || new Date(),
        };
    } catch (error) {
        console.error('Failed to load chat session:', error);
        return null;
    }
}

/**
 * Save chat session to Firebase
 * Automatically summarizes old messages when they exceed threshold
 */
export async function saveChatSession(
    sessionId: string | null,
    category: 'talk' | 'love' | 'work',
    messages: ChatMessage[],
    existingSummary?: string
): Promise<string> {
    const collectionPath = getChatCollectionPath();
    if (!collectionPath) throw new Error('User not authenticated');

    try {
        let summary = existingSummary || '';
        let recentMessages = messages;

        // Only summarize when we hit the threshold to save costs (Option A)
        if (messages.length > SUMMARIZE_THRESHOLD) {
            const oldMessages = messages.slice(0, messages.length - MAX_RECENT_MESSAGES);
            recentMessages = messages.slice(-MAX_RECENT_MESSAGES);

            // Generate new summary (replaces old summary)
            const newSummary = await summarizeConversation(oldMessages);
            if (newSummary) {
                summary = newSummary; // Overwrite
            }
        }

        const docId = sessionId || `${category}_${Date.now()}`;
        const docRef = doc(db, collectionPath, docId);

        await setDoc(docRef, {
            category,
            messages: recentMessages,
            summary,
            createdAt: sessionId ? undefined : new Date(), // Only set on create
            updatedAt: new Date(),
        }, { merge: true });

        return docId;
    } catch (error) {
        console.error('Failed to save chat session:', error);
        throw error;
    }
}

/**
 * Clear a chat session
 */
export async function clearChatSession(sessionId: string): Promise<void> {
    const collectionPath = getChatCollectionPath();
    if (!collectionPath) return;

    try {
        await deleteDoc(doc(db, collectionPath, sessionId));
    } catch (error) {
        console.error('Failed to clear chat session:', error);
    }
}

/**
 * Get conversation summary for system prompt
 */
export async function getConversationContext(
    category: 'talk' | 'love' | 'work'
): Promise<{ summary?: string; recentMessages: ChatMessage[] }> {
    const session = await loadChatSession(category);

    if (!session) {
        return { recentMessages: [] };
    }

    return {
        summary: session.summary,
        recentMessages: session.messages,
    };
}
