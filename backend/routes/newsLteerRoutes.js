import express from "express";

import {
  getSubscribers,
  subscribeNewsletter,
} from "../controllers/newsletterController.js";

import adminAuth from "../middleware/adminAuth.js";

const newsLetterRouter = express.Router();

newsLetterRouter.post("/subscribe", subscribeNewsletter);

newsLetterRouter.get("/all", adminAuth, getSubscribers);

export default newsLetterRouter;
