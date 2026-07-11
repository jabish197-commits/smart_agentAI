import ChatMemory from "../models/ChatMemory.js";
import Product from "../models/Product.js";
import { askGemini } from "./geminiService.js";

// ==========================================
// Get Chat Memory
// ==========================================

export const getChatMemory = async (

    userId,

    sessionId = "default"

) => {

    if (!userId) {

        throw new Error("User id is required.");

    }

    let memory = await ChatMemory.findOne({

        user: userId,

        sessionId

    }).populate("messages.products");

    if (!memory) {

        memory = await ChatMemory.create({

            user: userId,

            sessionId

        });

    }

    return memory;

};

// ==========================================
// Save Chat Message
// ==========================================

export const saveChatMessage = async (

    userId,

    role,

    content,

    products = [],

    sessionId = "default"

) => {

    if (!content) {

        throw new Error("Message content is required.");

    }

    const allowedRoles = [

        "user",

        "assistant"

    ];

    if (!allowedRoles.includes(role)) {

        throw new Error("Invalid chat role.");

    }

    const memory = await getChatMemory(

        userId,

        sessionId

    );

    memory.messages.push({

        role,

        content,

        products

    });

    memory.messages = memory.messages.slice(-30);

    memory.lastMessageAt = new Date();

    await memory.save();

    return memory;

};

// ==========================================
// Build Chat Context
// ==========================================

export const buildChatMemoryContext = async (

    userId,

    sessionId = "default"

) => {

    const memory = await getChatMemory(

        userId,

        sessionId

    );

    const recentMessages = memory.messages

        .slice(-10)

        .map(item => `${item.role}: ${item.content}`)

        .join("\n");

    return `
Previous Chat Summary:
${memory.summary || "No previous summary available."}

Recent Conversation:
${recentMessages || "No recent conversation available."}
`;

};

// ==========================================
// Update Chat Summary
// ==========================================

export const updateChatSummary = async (

    userId,

    sessionId = "default"

) => {

    const memory = await getChatMemory(

        userId,

        sessionId

    );

    if (memory.messages.length < 8) {

        return memory;

    }

    const chatText = memory.messages

        .slice(-20)

        .map(item => `${item.role}: ${item.content}`)

        .join("\n");

    const prompt = `
You are summarizing an AI shopping chat memory.

Existing Summary:
${memory.summary || "No existing summary."}

Recent Messages:
${chatText}

Write a compact summary of the user's shopping preferences, budget, product interests, and unresolved needs.
Keep it under 120 words.
`;

    memory.summary = await askGemini(prompt);

    await memory.save();

    return memory;

};

// ==========================================
// Get Chat History
// ==========================================

export const getChatHistory = async (

    userId,

    sessionId = "default"

) => {

    const memory = await getChatMemory(

        userId,

        sessionId

    );

    return memory.messages;

};

// ==========================================
// Clear Chat Memory
// ==========================================

export const clearChatMemory = async (

    userId,

    sessionId = "default"

) => {

    const memory = await getChatMemory(

        userId,

        sessionId

    );

    memory.messages = [];

    memory.summary = "";

    memory.lastMessageAt = new Date();

    await memory.save();

    return memory;

};

// ==========================================
// Find Message Products
// ==========================================

export const findMessageProducts = async (message) => {

    if (!message) {

        return [];

    }

    const keywords = message.toLowerCase();

    const products = await Product.find();

    return products.filter(product =>

        product.name.toLowerCase().includes(keywords) ||

        product.brand.toLowerCase().includes(keywords) ||

        product.category.toLowerCase().includes(keywords) ||

        (

            product.aiTags &&

            product.aiTags.some(tag =>

                keywords.includes(tag.toLowerCase())

            )

        )

    ).slice(0, 10);

};
