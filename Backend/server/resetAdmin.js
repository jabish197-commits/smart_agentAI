import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import User from "./models/User.js";

dotenv.config();

// Connect MongoDB
await mongoose.connect(process.env.MONGO_URI);

try {

    const email = "jabish@gmail.com";

    const user = await User.findOne({ email });

    if (!user) {

        console.log("❌ User not found.");

        process.exit();

    }

    const hashedPassword = await bcrypt.hash("Admin@123", 10);

    user.password = hashedPassword;

    user.role = "admin";

    await user.save();

    console.log("====================================");
    console.log("✅ Admin password reset successfully.");
    console.log("Email    : jabish@gmail.com");
    console.log("Password : Admin@123");
    console.log("Role     : admin");
    console.log("====================================");

}
catch (error) {

    console.log(error);

}

process.exit();
