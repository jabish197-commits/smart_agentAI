import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {

    imageSearch

} from "../controllers/imageSearchController.js";

const router = express.Router();

router.post(

    "/",

    authMiddleware,

    imageSearch

);

export default router;