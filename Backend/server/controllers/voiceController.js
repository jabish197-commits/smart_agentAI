import {
    processVoiceCommand,
    getVoiceHistory,
    clearVoiceHistory
} from "../services/voiceService.js";

// ==========================================
// POST /api/voice/text
// ==========================================

export const voiceText = async (req, res) => {

    try {

        const { transcript } = req.body;

        if (!transcript) {

            return res.status(400).json({

                success: false,

                message: "Transcript is required."

            });

        }

        const result = await processVoiceCommand(

            req.user.id,

            transcript

        );

        return res.status(200).json({

            success: true,

            message: "Voice command processed successfully.",

            result

        });

    }

    catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// GET /api/voice/history
// ==========================================

export const voiceHistory = async (req, res) => {

    try {

        const history = await getVoiceHistory(

            req.user.id

        );

        return res.status(200).json({

            success: true,

            totalRecords: history.length,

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
// DELETE /api/voice/history
// ==========================================

export const deleteVoiceHistory = async (

    req,

    res

) => {

    try {

        await clearVoiceHistory(

            req.user.id

        );

        return res.status(200).json({

            success: true,

            message: "Voice history cleared successfully."

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};