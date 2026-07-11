import dotenv from "dotenv";
import { readFile } from "fs/promises";
import path from "path";

dotenv.config();

const apiKey = process.env.OPENAI_API_KEY;

const transcriptionModel =
    process.env.OPENAI_TRANSCRIPTION_MODEL ||
    "gpt-4o-mini-transcribe";

const openaiBaseUrl = "https://api.openai.com/v1";

// ==========================================
// Validate Voice Recognition Config
// ==========================================

const validateVoiceRecognitionConfig = () => {

    if (!apiKey) {

        throw new Error("OPENAI_API_KEY is missing in .env");

    }

    if (typeof fetch !== "function") {

        throw new Error("Fetch API is not available in this Node.js runtime.");

    }

    if (typeof FormData !== "function") {

        throw new Error("FormData API is not available in this Node.js runtime.");

    }

};

// ==========================================
// Get Audio Blob From File
// ==========================================

const getAudioBlobFromFile = async (filePath) => {

    const buffer = await readFile(filePath);

    return new Blob([buffer]);

};

// ==========================================
// Get Audio Blob From URL
// ==========================================

const getAudioBlobFromUrl = async (audioUrl) => {

    const response = await fetch(audioUrl);

    if (!response.ok) {

        throw new Error("Unable to download audio file.");

    }

    return await response.blob();

};

// ==========================================
// Transcribe Audio
// ==========================================

export const transcribeAudio = async ({

    filePath,

    audioUrl,

    language = "en"

}) => {

    validateVoiceRecognitionConfig();

    if (!filePath && !audioUrl) {

        throw new Error("Audio file or audio URL is required.");

    }

    const audioBlob = filePath

        ? await getAudioBlobFromFile(filePath)

        : await getAudioBlobFromUrl(audioUrl);

    const filename = filePath

        ? path.basename(filePath)

        : "voice-audio.webm";

    const formData = new FormData();

    formData.append("model", transcriptionModel);

    formData.append("file", audioBlob, filename);

    if (language) {

        formData.append("language", language);

    }

    const response = await fetch(`${openaiBaseUrl}/audio/transcriptions`, {

        method: "POST",

        headers: {

            Authorization: `Bearer ${apiKey}`

        },

        body: formData

    });

    const data = await response.json();

    if (!response.ok) {

        throw new Error(

            data.error?.message || "Voice recognition failed."

        );

    }

    return {

        transcript: data.text || "",

        language,

        model: transcriptionModel

    };

};
