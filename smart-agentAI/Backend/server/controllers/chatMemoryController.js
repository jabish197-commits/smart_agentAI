import {

    getChatMemory,

    saveChatMessage,

    buildChatMemoryContext,

    updateChatSummary,

    getChatHistory,

    clearChatMemory,

    findMessageProducts

} from "../services/chatMemoryService.js";

// ==========================================
// Get Chat Memory
// ==========================================

export const getMemory = async (req, res) => {

    try {

        const memory = await getChatMemory(

            req.user.id,

            req.query.sessionId

        );

        return res.status(200).json({

            success: true,

            memory

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Save Chat Message
// ==========================================

export const saveMessage = async (req, res) => {

    try {

        const {

            role,

            content,

            sessionId

        } = req.body;

        if (!role || !content) {

            return res.status(400).json({

                success: false,

                message: "Role and content are required."

            });

        }

        const products = role === "user"

            ? await findMessageProducts(content)

            : [];

        const memory = await saveChatMessage(

            req.user.id,

            role,

            content,

            products.map(product => product._id),

            sessionId

        );

        return res.status(200).json({

            success: true,

            message: "Chat memory saved successfully.",

            memory

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Get Chat Context
// ==========================================

export const getContext = async (req, res) => {

    try {

        const context = await buildChatMemoryContext(

            req.user.id,

            req.query.sessionId

        );

        return res.status(200).json({

            success: true,

            context

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Update Chat Summary
// ==========================================

export const updateSummary = async (req, res) => {

    try {

        const memory = await updateChatSummary(

            req.user.id,

            req.body.sessionId

        );

        return res.status(200).json({

            success: true,

            message: "Chat summary updated successfully.",

            memory

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Get Chat History
// ==========================================

export const getHistory = async (req, res) => {

    try {

        const history = await getChatHistory(

            req.user.id,

            req.query.sessionId

        );

        return res.status(200).json({

            success: true,

            totalMessages: history.length,

            history

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Clear Chat Memory
// ==========================================

export const clearMemory = async (req, res) => {

    try {

        const memory = await clearChatMemory(

            req.user.id,

            req.body.sessionId

        );

        return res.status(200).json({

            success: true,

            message: "Chat memory cleared successfully.",

            memory

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
