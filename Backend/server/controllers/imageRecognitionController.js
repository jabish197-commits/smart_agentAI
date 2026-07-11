import {

    recognizeImage

} from "../services/imageRecognitionService.js";

// ==========================================
// Recognize Image
// ==========================================

export const imageRecognition = async (

    req,

    res

) => {

    try {

        const {

            imageUrl

        } = req.body;

        if (!imageUrl) {

            return res.status(400).json({

                success: false,

                message: "Image URL required."

            });

        }

        const result = await recognizeImage(

            req.user.id,

            imageUrl

        );

        return res.status(200).json({

            success: true,

            result

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
