import dotenv from "dotenv";
dotenv.config();
import dashboardRoutes from "./routes/dashboardRoutes.js";
import express from "express";
import cors from "cors";
import addressRoutes from "./routes/addressRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import "./config/mail.js";
import trackingRoutes from "./routes/trackingRoutes.js";
import socketRoutes from "./routes/socketRoutes.js";
import connectDB from "./config/database.js";
import cloudinary from "./config/cloudinary.js";
import emailRoutes from "./routes/emailRoutes.js";
import inventoryRoutes from "./routes/inventoryRoutes.js";
import couponRoutes from "./routes/couponRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import openaiRoutes from "./routes/openaiRoutes.js";
import recommendationRoutes from "./routes/recommendationRoutes.js";
import productRankingRoutes from "./routes/productRankingRoutes.js";
import similarProductRoutes from "./routes/similarProductRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import adminDashboardRoutes from "./routes/adminDashboardRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import User from "./models/User.js";
import searchRoutes from "./routes/searchRoutes.js";
import aiSearchRoutes from "./routes/aiSearchRoutes.js";
import pricePredictionRoutes from "./routes/pricePredictionRoutes.js";
import cheapestPriceRoutes from "./routes/cheapestPriceRoutes.js";
import imageSearchRoutes from "./routes/imageSearchRoutes.js";
import imageRecognitionRoutes from "./routes/imageRecognitionRoutes.js";
import voiceRoutes from "./routes/voiceRoutes.js";
import voiceRecognitionRoutes from "./routes/voiceRecognitionRoutes.js";
import reviewAnalysisRoutes from "./routes/reviewAnalysisRoutes.js";
import shoppingMemoryRoutes from "./routes/shoppingMemoryRoutes.js";
import chatMemoryRoutes from "./routes/chatMemoryRoutes.js";
import aiDashboardRoutes from "./routes/aiDashboardRoutes.js";
const app = express();

// ===============================
// Connect Database
// ===============================
connectDB();

// ===============================
// Middleware
// ===============================
app.use(cors());
app.use(express.json());
app.use("/api/upload", uploadRoutes);
// ===============================
// API Routes
// ===============================
app.use("/api/auth", authRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/ai-search", aiSearchRoutes);
app.use("/api/email", emailRoutes);
app.use("/api/user", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/address", addressRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/ai-dashboard", aiDashboardRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/tracking", trackingRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/price-prediction", pricePredictionRoutes);
app.use("/api/cheapest-price", cheapestPriceRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/image-search",imageSearchRoutes);
app.use("/api/image-recognition", imageRecognitionRoutes);
app.use("/api/review-analysis", reviewAnalysisRoutes);
app.use("/api/shopping-memory", shoppingMemoryRoutes);
app.use("/api/chat-memory", chatMemoryRoutes);
app.use("/api/coupons", couponRoutes);
app.use("/api/socket", socketRoutes);
//Uncomment when Razorpay keys are configured
app.use("/api/payment", paymentRoutes);
app.use("/api/voice", voiceRoutes);
app.use("/api/voice-recognition", voiceRecognitionRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/openai", openaiRoutes);
app.use("/api/recommendations", recommendationRoutes);
app.use("/api/product-ranking", productRankingRoutes);
app.use("/api/similar-products", similarProductRoutes);
app.use("/api/admin/dashboard", adminDashboardRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/notifications", notificationRoutes);


app.get("/cloudinary-test", async (req, res) => {

    try {

        const result = await cloudinary.api.ping();

        res.status(200).json({

            success: true,

            result

        });

    }

    catch (error) {

        console.error("Cloudinary Error:", error);

        res.status(500).json({

            success: false,

            message: error.message,

            error

        });

    }

});

// ===============================
// Home Route
// ===============================
app.get("/", (req, res) => {

    res.json({

        success: true,

        message: "🚀 ShopTalk AI Backend Running"

    });

});

// ===============================
// Test Database Route
// ===============================
app.get("/test-user", async (req, res) => {

    try {

        const users = await User.find();

        res.json(users);

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

});

// ===============================
// Start Server
// ===============================
const PORT = process.env.PORT || 5000;

import http from "http";
import { initSocket } from "./socket/socket.js";

const server = http.createServer(app);

initSocket(server);

server.listen(PORT, () => {

    console.log("====================================");
    console.log(`🚀 Server Running on Port ${PORT}`);
    console.log(`🌐 http://localhost:${PORT}`);
    console.log("🔥 Socket.IO Enabled");
    console.log("====================================");

});
