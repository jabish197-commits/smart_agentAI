import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.OPENAI_API_KEY;

const defaultModel = process.env.OPENAI_MODEL || "gpt-4.1-mini";

const openaiBaseUrl = "https://api.openai.com/v1";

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
// Ask OpenAI
// ==========================================

export const askOpenAI = async (

    prompt,

    options = {}

) => {

    validateOpenAIConfig();

    if (!prompt) {

        throw new Error("Prompt is required.");

    }

    const {

        model = defaultModel,

        temperature = 0.4,

        maxOutputTokens = 800

    } = options;

    const response = await fetch(`${openaiBaseUrl}/responses`, {

        method: "POST",

        headers: {

            "Content-Type": "application/json",

            Authorization: `Bearer ${apiKey}`

        },

        body: JSON.stringify({

            model,

            input: prompt,

            temperature,

            max_output_tokens: maxOutputTokens

        })

    });

    const data = await response.json();

    if (!response.ok) {

        throw new Error(

            data.error?.message || "OpenAI request failed."

        );

    }

    return extractOpenAIText(data);

};

// ==========================================
// Ask OpenAI JSON
// ==========================================

export const askOpenAIJSON = async (

    prompt,

    options = {}

) => {

    const response = await askOpenAI(

        `${prompt}

Return only valid JSON.`,

        options

    );

    try {

        return JSON.parse(

            response

                .replace(/```json/g, "")

                .replace(/```/g, "")

                .trim()

        );

    }

    catch (error) {

        throw new Error("OpenAI did not return valid JSON.");

    }

};
