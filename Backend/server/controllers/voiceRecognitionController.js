import {

    transcribeAudio

} from "../services/voiceRecognitionService.js";
import {

    processVoiceCommand

} from "../services/voiceService.js";
import {

    aiSearchProducts

} from "../services/aiSearchService.js";

// ==========================================
// Recognize Voice
// ==========================================

export const recognizeVoice = async (req, res) => {

    try {

        const {

            audioUrl,

            language,

            transcript,

            processCommand = true

        } = req.body;

        const filePath = req.file?.path;

        if (!filePath && !audioUrl && !transcript?.trim()) {

            return res.status(400).json({

                success: false,

                message: "Audio file, audio URL or transcript is required."

            });

        }

        const recognition = transcript?.trim()

            ? {

                transcript: transcript.trim(),

                language: language || "en",

                model: "browser-speech-recognition"

            }

            : await transcribeAudio({

            filePath,

            audioUrl,

            language

        });

        let commandResult = null;

        let productSearch = null;

        if (

            processCommand !== false &&

            processCommand !== "false" &&

            recognition.transcript

        ) {

            commandResult = await processVoiceCommand(

                req.user.id,

                recognition.transcript

            );

            productSearch = await aiSearchProducts(

                recognition.transcript

            );

        }

        return res.status(200).json({

            success: true,

            message: "Voice recognized successfully.",

            recognition,

            commandResult,

            productSearch

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
