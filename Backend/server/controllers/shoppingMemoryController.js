import {

    getShoppingMemory,

    addShoppingInteraction,

    refreshShoppingMemory

} from "../services/shoppingMemoryService.js";

// ==========================================
// Get Shopping Memory
// ==========================================

export const getMemory = async (req, res) => {

    try {

        const memory = await getShoppingMemory(

            req.user.id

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
// Add Shopping Interaction
// ==========================================

export const addMemoryInteraction = async (req, res) => {

    try {

        const {

            productId,

            action

        } = req.body;

        if (!productId) {

            return res.status(400).json({

                success: false,

                message: "Product id is required."

            });

        }

        const memory = await addShoppingInteraction(

            req.user.id,

            productId,

            action

        );

        return res.status(200).json({

            success: true,

            message: "Shopping memory updated successfully.",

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
// Refresh Shopping Memory
// ==========================================

export const refreshMemory = async (req, res) => {

    try {

        const memory = await refreshShoppingMemory(

            req.user.id

        );

        return res.status(200).json({

            success: true,

            message: "Shopping memory refreshed successfully.",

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
