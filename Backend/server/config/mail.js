import nodemailer from "nodemailer";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
    path: path.join(__dirname, "../.env")
});

const requiredEmailConfig = [
    "EMAIL_HOST",
    "EMAIL_PORT",
    "EMAIL_USER",
    "EMAIL_PASS",
    "EMAIL_FROM"
];

const missingEmailConfig = requiredEmailConfig.filter(
    (key) => !process.env[key]
);

if (missingEmailConfig.length > 0) {

    console.log("Mail config missing:", missingEmailConfig.join(", "));

}

const emailPort = Number(process.env.EMAIL_PORT);

const transporter = nodemailer.createTransport({

    host: process.env.EMAIL_HOST,

    port: emailPort,

    secure: emailPort === 465,

    auth: {

        user: process.env.EMAIL_USER,

        pass: process.env.EMAIL_PASS

    },

    tls: {

        rejectUnauthorized: false

    }

});

transporter.verify((error, success) => {

    if (error) {

        console.log("❌ Mail Server Error");

        console.log(error);

    } else {

        console.log("✅ Mail Server Connected");

    }

});

export default transporter;
