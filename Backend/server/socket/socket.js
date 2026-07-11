import { Server } from "socket.io";

let io;

// ==========================================
// Initialize Socket.IO
// ==========================================

export const initSocket = (server) => {

    io = new Server(server, {

        cors: {

            origin: "*",

            methods: ["GET", "POST"]

        }

    });

    io.on("connection", (socket) => {

        console.log("====================================");
        console.log("🟢 User Connected:", socket.id);
        console.log("====================================");

        // Join User Room
        socket.on("join", (userId) => {

            socket.join(userId);

            console.log(`User ${userId} joined room`);

        });

        // Disconnect
        socket.on("disconnect", () => {

            console.log("====================================");
            console.log("🔴 User Disconnected:", socket.id);
            console.log("====================================");

        });

    });

};

// ==========================================
// Get Socket Instance
// ==========================================

export const getIO = () => {

    if (!io) {

        throw new Error("Socket.IO not initialized.");

    }

    return io;

};