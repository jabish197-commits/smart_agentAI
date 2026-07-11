import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { sendWelcomeEmail } from "../services/emailService.js";
export const loginUser = async (req, res) => {

    try {

        const {

            email,

            password

        } = req.body;

        if (!email || !password) {

            return res.status(400).json({

                success:false,

                message:"Email and Password are required."

            });

        }

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(404).json({

                success:false,

                message:"User not found."

            });

        }

        if (user.isBlocked) {

            return res.status(403).json({

                success:false,

                message:"Your account is deactivated. Please contact admin."

            });

        }

        const isMatch = await bcrypt.compare(

            password,

            user.password

        );

        if (!isMatch) {

            return res.status(401).json({

                success:false,

                message:"Invalid password."

            });

        }

        const token = jwt.sign(

            {

                id:user._id,

                email:user.email,

                role:user.role

            },

            process.env.JWT_SECRET,

            {

                expiresIn:"7d"

            }

        );

      const { password: userPassword, ...userData } = user.toObject();

res.status(200).json({

    success: true,

    message: "Login Successful",

    token,

    user: userData

});

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};

export const registerUser = async (req, res) => {

    try {

        const {

            fullName,

            email,

            phone,

            password,

            profileImage

        } = req.body;

        // Validation

        if (!fullName || !email || !phone || !password) {

            return res.status(400).json({

                success: false,

                message: "Please fill all required fields."

            });

        }

        // Check Email

        const emailExists = await User.findOne({ email });

        if (emailExists) {

            return res.status(400).json({

                success: false,

                message: "Email already registered."

            });

        }

        // Check Phone

        const phoneExists = await User.findOne({ phone });

        if (phoneExists) {

            return res.status(400).json({

                success: false,

                message: "Phone number already exists."

            });

        }

        // Hash Password

        const hashedPassword = await bcrypt.hash(password, 10);

        // Create User

        const user = await User.create({

            fullName,

            email,

            phone,

            password: hashedPassword,

            profileImage

        });

        const { password: userPassword, ...userData } = user.toObject();

        // Send Welcome Email Automatically

        try {

            await sendWelcomeEmail(userData);

            console.log("Welcome email sent to:", userData.email);

        } catch (emailError) {

            console.log("Welcome Email Error:", emailError.message);

        }

res.status(201).json({

    success: true,

    message: "Account created successfully.",

    user: userData

});
    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }
    

};
