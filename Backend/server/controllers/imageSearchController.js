import {

    searchByImage

} from "../services/imageSearchService.js";

// ==========================================
// Upload Image & Search
// ==========================================

export const imageSearch = async (

    req,

    res

) => {

    try {

        const {

            imageUrl,

            category,

            brand

        } = req.body;

        if (!imageUrl) {

            return res.status(400).json({

                success: false,

                message: "Image URL required."

            });

        }

        const result = await searchByImage(

            req.user.id,

            imageUrl,

            category,

            brand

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