import dotenv from "dotenv";

import Product from "../models/Product.js";
import ImageSearch from "../models/ImageSearch.js";

dotenv.config();

const apiKey = process.env.OPENAI_API_KEY;

const defaultModel = process.env.OPENAI_VISION_MODEL || process.env.OPENAI_MODEL || "gpt-4.1-mini";

const openaiBaseUrl = "https://api.openai.com/v1";

// ==========================================
// Validate Image URL
// ==========================================

const validateImageUrl = (imageUrl) => {

    if (!imageUrl || typeof imageUrl !== "string") {

        throw new Error("Image URL is required.");

    }

    try {

        const parsedUrl = new URL(imageUrl);

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {

            throw new Error("Invalid image URL.");

        }

    }

    catch (error) {

        throw new Error("Invalid image URL.");

    }

};

// ==========================================
// Validate OpenAI Config
// ==========================================

const validateOpenAIConfig = () => {

    if (!apiKey) {

        throw new Error("OPENAI_API_KEY is missing in .env");

    }

    if (typeof fetch !== "function") {

        throw new Error("Fetch API is not available in this Node.js runtime.");

    }

};

// ==========================================
// Parse AI JSON
// ==========================================

const parseAIJSON = (value) => {

    try {

        return JSON.parse(

            value

                .replace(/```json/g, "")

                .replace(/```/g, "")

                .trim()

        );

    }

    catch (error) {

        throw new Error("OpenAI did not return valid image recognition JSON.");

    }

};

// ==========================================
// Extract OpenAI Text
// ==========================================

const extractOpenAIText = (data) => {

    if (data.output_text) {

        return data.output_text;

    }

    const output = data.output || [];

    return output

        .flatMap(item => item.content || [])

        .filter(content => content.type === "output_text")

        .map(content => content.text)

        .join("\n")

        .trim();

};

// ==========================================
// Escape Regex
// ==========================================

const escapeRegex = (value) => {

    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

};

// ==========================================
// Build Product Query
// ==========================================

const buildProductQuery = (analysis) => {

    const terms = [

        analysis.productName,

        analysis.category,

        analysis.brand,

        ...(analysis.tags || [])

    ].filter(Boolean);

    if (!terms.length) {

        return {};

    }

    return {

        $or: terms.flatMap(term => {

            const regex = {

                $regex: escapeRegex(term),

                $options: "i"

            };

            return [

                { name: regex },

                { brand: regex },

                { category: regex },

                { description: regex },

                { aiTags: regex }

            ];

        })

    };

};

// ==========================================
// Recognize Image
// ==========================================

export const recognizeImage = async (

    userId,

    imageUrl

) => {

    if (!userId) {

        throw new Error("User ID is required.");

    }

    validateImageUrl(imageUrl);

    validateOpenAIConfig();

    const prompt = `
Analyze this shopping product image.

Return only valid JSON with this exact shape:
{
  "productName": "",
  "category": "",
  "brand": "",
  "description": "",
  "tags": [],
  "confidence": 0
}

Rules:
- confidence must be a number from 0 to 100.
- use empty strings when a value is not visible.
- tags must contain short shopping search keywords only.
`;

    const response = await fetch(`${openaiBaseUrl}/responses`, {

        method: "POST",

        headers: {

            "Content-Type": "application/json",

            Authorization: `Bearer ${apiKey}`

        },

        body: JSON.stringify({

            model: defaultModel,

            input: [

                {

                    role: "user",

                    content: [

                        {

                            type: "input_text",

                            text: prompt

                        },

                        {

                            type: "input_image",

                            image_url: imageUrl

                        }

                    ]

                }

            ],

            temperature: 0.2,

            max_output_tokens: 700

        })

    });

    const data = await response.json();

    if (!response.ok) {

        throw new Error(

            data.error?.message || "OpenAI image recognition failed."

        );

    }

    const analysis = parseAIJSON(

        extractOpenAIText(data)

    );

    const products = await Product.find(

        buildProductQuery(analysis)

    )

        .sort({

            rating: -1,

            totalReviews: -1

        })

        .limit(20);

    const search = await ImageSearch.create({

        user: userId,

        imageUrl,

        detectedCategory: analysis.category || "",

        detectedBrand: analysis.brand || "",

        aiDescription: analysis.description || analysis.productName || "",

        matchedProducts: products.map(product => product._id),

        confidence: Number(analysis.confidence) || 0

    });

    return {

        analysis,

        search,

        products

    };

};
