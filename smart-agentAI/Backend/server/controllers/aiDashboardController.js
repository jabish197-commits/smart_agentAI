import {

    getAIDashboardOverview

} from "../services/aiDashboardService.js";

// ==========================================
// AI Dashboard Overview
// ==========================================

export const aiDashboardOverview = async (req, res) => {

    try {

        const dashboard = await getAIDashboardOverview();

        return res.status(200).json({

            success: true,

            message: "AI dashboard generated successfully.",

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
