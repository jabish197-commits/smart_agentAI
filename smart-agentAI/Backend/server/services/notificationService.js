import Notification from "../models/Notification.js";

// =======================================
// Create Notification
// =======================================

export const createNotification = async (

    user,

    title,

    message,

    type = "SYSTEM",

    data = {}

) => {

    return await Notification.create({

        user,

        title,

        message,

        type,

        data

    });

};

// =======================================
// Mark Notification Read
// =======================================

export const markRead = async (

    notificationId,

    userId

) => {

    return await Notification.findOneAndUpdate(

        {

            _id: notificationId,

            user: userId

        },

        {

            isRead: true

        },

        {

            new: true

        }

    );

};

// =======================================
// Mark All Read
// =======================================

export const markAllRead = async (

    userId

) => {

    return await Notification.updateMany(

        {

            user: userId,

            isRead: false

        },

        {

            isRead: true

        }

    );

};