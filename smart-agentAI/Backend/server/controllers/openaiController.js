import {

    askOpenAI,

    askOpenAIJSON

} from "../services/openaiService.js";

// ==========================================
// Ask OpenAI
// ==========================================

export const openAIText = async (req, res) => {

    try {

        const {

            prompt,

            model,

            temperature,

            maxOutputTokens

        } = req.body;

        if (!prompt) {

            return res.status(400).json({

                success: false,

                message: "Prompt is required."

            });

        }

        const aiResponse = await askOpenAI(

            prompt,

            {

                model,

                temperature,

                maxOutputTokens

            }

        );

        return res.status(200).json({

            success: true,

            prompt,

            aiResponse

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
// Ask OpenAI JSON
// ==========================================

export const openAIJson = async (req, res) => {

    try {

        const {

            prompt,

            model,

            temperature,

            maxOutputTokens

        } = req.body;

        if (!prompt) {

            return res.status(400).json({

                success: false,

                message: "Prompt is required."

            });

        }

        const aiResponse = await askOpenAIJSON(

            prompt,

            {

                model,

                temperature,

                maxOutputTokens

            }

        );

        return res.status(200).json({

            success: true,

            prompt,

            aiResponse

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
