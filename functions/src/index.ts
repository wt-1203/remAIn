/**
 * Firebase Cloud Functions - OpenAI Proxy
 * Securely handles OpenAI API requests
 */

import * as admin from "firebase-admin";
import * as functions from "firebase-functions";
import OpenAI from "openai";

admin.initializeApp();

// Get OpenAI API key from Firebase config
const openaiApiKey = functions.config().openai?.key || process.env.OPENAI_API_KEY;

interface ChatRequest {
    messages: Array<{
        role: "system" | "user" | "assistant";
        content: string;
    }>;
    category: "talk" | "love" | "work";
}

interface SummarizeRequest {
    messages: Array<{
        role: "system" | "user" | "assistant";
        content: string;
    }>;
}

/**
 * Chat endpoint - proxies requests to OpenAI
 */
export const chat = functions
    .region("asia-northeast1") // Tokyo region for low latency
    .https.onCall(async (data: ChatRequest, context: functions.https.CallableContext) => {
        // Verify user is authenticated
        if (!context.auth) {
            throw new functions.https.HttpsError(
                "unauthenticated",
                "User must be authenticated to use chat."
            );
        }

        if (!openaiApiKey) {
            throw new functions.https.HttpsError(
                "failed-precondition",
                "OpenAI API key not configured."
            );
        }

        const openai = new OpenAI({ apiKey: openaiApiKey });

        try {
            const response = await openai.chat.completions.create({
                model: "gpt-4o-mini",
                messages: data.messages,
                temperature: 0.7,
                max_tokens: 300,
            });

            return {
                content: response.choices[0]?.message?.content || "",
                usage: response.usage,
            };
        } catch (error: unknown) {
            console.error("OpenAI API error:", error);
            const errorMessage = error instanceof Error ? error.message : "Unknown error";
            throw new functions.https.HttpsError(
                "internal",
                `Failed to get AI response: ${errorMessage}`
            );
        }
    });

/**
 * Summarize endpoint - summarizes conversation history
 */
export const summarize = functions
    .region("asia-northeast1")
    .https.onCall(async (data: SummarizeRequest, context: functions.https.CallableContext) => {
        if (!context.auth) {
            throw new functions.https.HttpsError(
                "unauthenticated",
                "User must be authenticated."
            );
        }

        if (!openaiApiKey) {
            throw new functions.https.HttpsError(
                "failed-precondition",
                "OpenAI API key not configured."
            );
        }

        const openai = new OpenAI({ apiKey: openaiApiKey });

        const conversationText = data.messages
            .filter((m) => m.role !== "system")
            .map((m) => `${m.role === "user" ? "ユーザー" : "AI"}: ${m.content}`)
            .join("\n");

        try {
            const response = await openai.chat.completions.create({
                model: "gpt-4o-mini",
                messages: [
                    {
                        role: "system",
                        content:
                            "以下の会話履歴を簡潔に要約してください。重要なポイント、ユーザーの悩み、感情の変化などを箇条書きで2-3文でまとめてください。",
                    },
                    {
                        role: "user",
                        content: conversationText,
                    },
                ],
                temperature: 0.3,
                max_tokens: 200,
            });

            return {
                summary: response.choices[0]?.message?.content || "",
            };
        } catch (error: unknown) {
            console.error("Summarization error:", error);
            return { summary: "" };
        }
    });
