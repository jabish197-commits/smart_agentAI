import Product from "../models/Product.js";
import { askGemini } from "../services/geminiService.js";
import { buildPrompt } from "../utils/promptBuilder.js";

// ==========================================
// AI Shopping Chat
// ==========================================
export const chatWithAI = async (req, res) => {

    try {

        const { message } = req.body;

        if (!message) {

            return res.status(400).json({

                success: false,

                message: "Message is required."

            });

        }

        // Get all products
        let products = await Product.find();

        // Smart filtering
        const keywords = message.toLowerCase();

        products = products.filter(product =>

            product.name.toLowerCase().includes(keywords) ||

            product.brand.toLowerCase().includes(keywords) ||

            product.category.toLowerCase().includes(keywords) ||

            (product.aiTags &&
                product.aiTags.some(tag =>
                    keywords.includes(tag.toLowerCase())
                ))

        );

        // If nothing found, send first 20 products
        if (products.length === 0) {

            products = await Product.find().limit(20);

        }

        // Build prompt
        const prompt = buildPrompt(message, products);

        // Ask Gemini
        const aiResponse = await askGemini(prompt);

        res.status(200).json({

            success: true,

            userMessage: message,

            aiResponse,

            totalProducts: products.length,

            products

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// AI Product Comparison
// ==========================================
export const compareProducts = async (req, res) => {

    try {

        const { message } = req.body;

        if (!message) {

            return res.status(400).json({

                success: false,

                message: "Message is required."

            });

        }

        // Get all products
        const products = await Product.find();

        // Build comparison prompt
        const prompt = `
You are an AI Shopping Assistant.

User Question:

${message}

Available Products:

${JSON.stringify(products, null, 2)}

Instructions:

1. Identify the two products mentioned by the user.
2. Compare them in a clean markdown table.
3. Compare:
   - Price
   - Brand
   - Specifications
   - Rating
   - Reviews
   - Advantages
   - Disadvantages
4. Recommend the better product.
5. Explain why.
6. If one or both products are unavailable, clearly mention it.
`;

        // Ask Gemini
        const aiResponse = await askGemini(prompt);

        res.status(200).json({

            success: true,

            userMessage: message,

            aiResponse

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};