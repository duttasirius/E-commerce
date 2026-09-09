import express from "express";
import { chatWithAI } from "../controllers/chatController.js";

const chatRouter = express.Router();

chatRouter.post("/message", chatWithAI);

export default chatRouter;
