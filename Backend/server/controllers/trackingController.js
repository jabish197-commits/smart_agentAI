import {

    createTracking,
    getTrackingByOrder,
    getTrackingByNumber,
    updateTrackingStatus,
    getTrackingHistory,
    cancelTracking

} from "../services/trackingService.js";

// ==========================================
// Create Tracking
// ==========================================

export const create = async (req, res) => {

    try {

        const tracking = await createTracking(

            req.params.orderId

        );

        res.status(201).json({

            success: true,

            message: "Tracking created successfully.",

            tracking

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Get Tracking By Order
// ==========================================

export const getByOrder = async (req, res) => {

    try {

        const tracking = await getTrackingByOrder(

            req.params.orderId

        );

        if (!tracking) {

            return res.status(404).json({

                success: false,

                message: "Tracking not found."

            });

        }

        res.status(200).json({

            success: true,

            tracking

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Get Tracking By Tracking Number
// ==========================================

export const getByTrackingNumber = async (req, res) => {

    try {

        const tracking = await getTrackingByNumber(

            req.params.trackingNumber

        );

        if (!tracking) {

            return res.status(404).json({

                success: false,

                message: "Tracking not found."

            });

        }

        res.status(200).json({

            success: true,

            tracking

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Update Tracking Status
// ==========================================

export const updateStatus = async (req, res) => {

    try {

        const {

            status,

            message,

            location

        } = req.body;

        const tracking = await updateTrackingStatus(

            req.params.trackingId,

            status,

            message,

            location

        );

        res.status(200).json({

            success: true,

            message: "Tracking updated successfully.",

            tracking

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Get Tracking History
// ==========================================

export const history = async (req, res) => {

    try {

        const trackingHistory = await getTrackingHistory(

            req.params.trackingId

        );

        res.status(200).json({

            success: true,

            history: trackingHistory

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Cancel Tracking
// ==========================================

export const cancel = async (req, res) => {

    try {

        const tracking = await cancelTracking(

            req.params.trackingId

        );

        res.status(200).json({

            success: true,

            message: "Tracking cancelled successfully.",

            tracking

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};