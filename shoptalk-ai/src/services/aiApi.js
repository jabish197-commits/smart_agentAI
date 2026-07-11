import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const aiApi = axios.create({

  baseURL: API_URL,

  headers: {

    "Content-Type": "application/json"

  }

});

// ==========================================
// Auth Token
// ==========================================

const getToken = () => {

  return (

    localStorage.getItem("token") ||

    localStorage.getItem("authToken") ||

    localStorage.getItem("smartBuyToken")

  );

};

const getRequiredProductId = (payload) => {

  const productId = typeof payload === "string"

    ? payload

    : payload?.productId;

  const normalizedProductId = String(productId || "").trim();

  if (!normalizedProductId) {

    throw new Error("Product id is required.");

  }

  return encodeURIComponent(normalizedProductId);

};

aiApi.interceptors.request.use((config) => {

  const token = getToken();

  if (token) {

    config.headers.Authorization = `Bearer ${token}`;

  }

  return config;

});

// ==========================================
// AI Dashboard
// ==========================================

export const getAIDashboard = async () => {

  const response = await aiApi.get("/ai-dashboard");

  return response.data;

};

// ==========================================
// AI Search
// ==========================================

export const searchProductsWithAI = async (payload) => {

  const query = typeof payload === "string"

    ? payload

    : payload?.query || payload?.keyword || "";

  const normalizedQuery = String(query || "").trim();

  if (!normalizedQuery) {

    throw new Error("Search query is required.");

  }

  const response = await aiApi.get("/ai-search", {

    params: {

      query: normalizedQuery

    }

  });

  return response.data;

};

// ==========================================
// Product Ranking
// ==========================================

export const rankProducts = async (payload) => {

  const response = await aiApi.get("/product-ranking", {

    params: payload

  });

  return response.data;

};

// ==========================================
// Cheapest Price
// ==========================================

export const findCheapestPrice = async (payload) => {

  const productId = typeof payload === "string"

    ? payload

    : payload?.productId;

  const normalizedProductId = String(productId || "").trim();

  const response = normalizedProductId

    ? await aiApi.get(`/cheapest-price/${encodeURIComponent(normalizedProductId)}`)

    : await aiApi.get("/cheapest-price", {

      params: payload

    });

  return response.data;

};

export const syncProductPrices = async (payload = {}) => {

  const response = await aiApi.post("/cheapest-price/sync", payload);

  return response.data;

};

// ==========================================
// Similar Products
// ==========================================

export const findSimilarProducts = async (payload) => {

  const productId = getRequiredProductId(payload);

  const response = await aiApi.get(`/similar-products/${productId}`, {

    params: {

      limit: payload?.limit

    }

  });

  return response.data;

};

// ==========================================
// Review Analysis
// ==========================================

export const analyzeReviews = async (payload) => {

  const productId = getRequiredProductId(payload);

  const response = await aiApi.get(`/review-analysis/${productId}`);

  return response.data;

};

// ==========================================
// Shopping Memory
// ==========================================

export const getShoppingMemory = async () => {

  const response = await aiApi.get("/shopping-memory");

  return response.data;

};

export const saveShoppingMemory = async (payload) => {

  const response = await aiApi.post("/shopping-memory/interaction", payload);

  return response.data;

};

export const refreshShoppingMemory = async () => {

  const response = await aiApi.post("/shopping-memory/refresh");

  return response.data;

};

// ==========================================
// Chat Memory
// ==========================================

export const getChatMemory = async (payload) => {

  const response = await aiApi.get("/chat-memory", {

    params: payload

  });

  return response.data;

};

export const getChatHistory = async (payload) => {

  const response = await aiApi.get("/chat-memory/history", {

    params: payload

  });

  return response.data;

};

export const saveChatMemory = async (payload) => {

  const response = await aiApi.post("/chat-memory/message", payload);

  return response.data;

};

export const summarizeChatMemory = async (payload) => {

  const response = await aiApi.post("/chat-memory/summary", payload);

  return response.data;

};

export const clearChatMemory = async (payload) => {

  const response = await aiApi.delete("/chat-memory", {

    data: payload

  });

  return response.data;

};

// ==========================================
// OpenAI
// ==========================================

export const askOpenAI = async (payload) => {

  const endpoint = payload?.mode === "json"

    ? "/openai/json"

    : "/openai/text";

  const response = await aiApi.post(endpoint, payload);

  return response.data;

};

// ==========================================
// Voice Recognition
// ==========================================

export const recognizeVoice = async (payload) => {

  const response = await aiApi.post("/voice-recognition", payload);

  return response.data;

};

// ==========================================
// Image Recognition
// ==========================================

export const recognizeImage = async (payload) => {

  const response = await aiApi.post("/image-recognition", payload);

  return response.data;

};

export default aiApi;
