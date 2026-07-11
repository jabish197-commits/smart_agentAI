import {
    getAdminDashboardData,
    updateUserStatus
} from "../services/adminService.js";

// ==========================================
// Get Admin Dashboard
// ==========================================

export const getAdminDashboard = async (req, res) => {
    try {
        const dashboard = await getAdminDashboardData();

        return res.status(200).json({
            success: true,
            message: "Admin dashboard fetched successfully.",
            dashboard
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
// Update User Status
// ==========================================

export const changeUserStatus = async (req, res) => {
    try {
        const { userId } = req.params;
        const { status } = req.body;

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "User id is required."
            });
        }

        if (!status) {
            return res.status(400).json({
                success: false,
                message: "Status is required."
            });
        }

        const user = await updateUserStatus(userId, status);

        return res.status(200).json({
            success: true,
            message: "User status updated successfully.",
            user
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
