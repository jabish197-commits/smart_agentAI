import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing in .env");
}

const genAI = new GoogleGenerativeAI(apiKey);

// Use the same model that worked in testGemini.js
const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash"
});

const isQuotaError = (error) => {

    const message = error?.message || "";

    return (
        error?.status === 429 ||
        message.includes("429") ||
        message.toLowerCase().includes("quota") ||
        message.toLowerCase().includes("too many requests")
    );

};

const getFallbackResponse = (prompt) => {

    if (prompt.includes('"keyword"') && prompt.includes('"sortBy"')) {

        const searchMatch = prompt.match(/User search:\s*([\s\S]*?)\s*Extract shopping intent/i);

        const keyword = searchMatch?.[1]?.trim() || "products";

        return JSON.stringify({
            keyword,
            category: "",
            brand: "",
            minPrice: 0,
            maxPrice: 0,
            minRating: 0,
            inStockOnly: false,
            sortBy: "relevance"
        });

    }

    if (prompt.includes('"positivePoints"') && prompt.includes('"buyingAdvice"')) {

        return JSON.stringify({
            aiSummary: "AI review analysis is temporarily limited because the Gemini quota is currently exhausted.",
            sentiment: "neutral",
            positivePoints: [],
            negativePoints: [],
            commonIssues: [],
            bestFor: [],
            buyingAdvice: "Please try again after the Gemini quota resets."
        });

    }

    return "AI summary is temporarily limited because the Gemini quota is currently exhausted. Core product results are still available.";

};

export const askGemini = async (prompt) => {

    try {

        const result = await model.generateContent(prompt);

        return result.response.text();

    } catch (error) {

        if (isQuotaError(error)) {

            console.warn("Gemini quota exhausted. Using local fallback response.");

            return getFallbackResponse(prompt);

        }

        console.error("========== GEMINI ERROR ==========");
        console.error(error.message || error);
        console.error("==================================");

        throw error;

    }

};
