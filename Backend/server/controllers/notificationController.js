import Notification from "../models/Notification.js";

import {

    markRead,

    markAllRead

} from "../services/notificationService.js";

// =======================================
// Get Notifications
// =======================================

export const getNotifications = async (

    req,

    res

) => {

    try {

        const notifications = await Notification.find({

            user: req.user.id

        })

        .sort({

            createdAt: -1

        });

        res.json({

            success: true,

            total: notifications.length,

            notifications

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// Read One
// =======================================

export const readNotification = async (

    req,

    res

) => {

    try {

        const notification = await markRead(

            req.params.id,

            req.user.id

        );

        res.json({

            success: true,

            notification

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// Read All
// =======================================

export const readAllNotifications = async (

    req,

    res

) => {

    try {

        await markAllRead(

            req.user.id

        );

        res.json({

            success: true,

            message: "All notifications marked as read."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// Delete Notification
// =======================================

export const deleteNotification = async (

    req,

    res

) => {

    try {

        await Notification.findOneAndDelete({

            _id: req.params.id,

            user: req.user.id

        });

        res.json({

            success: true,

            message: "Notification deleted."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};