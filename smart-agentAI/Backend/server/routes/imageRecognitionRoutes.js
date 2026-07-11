import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {

    imageRecognition

} from "../controllers/imageRecognitionController.js";

const router = express.Router();

router.post(

    "/",

    authMiddleware,

    imageRecognition

);

export default router;
