import { GoogleGenerativeAI } from "@google/generative-ai";
import searchProducts from "../utils/searchProducts.js";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const chatModel = genAI.getGenerativeModel({
  model: "gemini-3.6-flash",
  tools: [
    {
      functionDeclarations: [
        {
          name: "search_products",
          description:
            "Searches the store's product catalog. Use this whenever the user is looking for, describing, or asking about a product.",
          parameters: {
            type: "object",
            properties: {
              query: {
                type: "string",
                description: "A concise product search phrase.",
              },
            },
            required: ["query"],
          },
        },
      ],
    },
  ],
});

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const withTimeout = (promise, timeoutMs = 15000) =>
  Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(
        () => reject(new Error("Gemini request timed out. Please try again.")),
        timeoutMs,
      ),
    ),
  ]);

const sendMessageWithRetry = async (chat, content, attempts = 2) => {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await withTimeout(chat.sendMessage(content));
    } catch (error) {
      // Do not retry 429: Gemini supplies a longer quota-reset delay, and a
      // quick retry only consumes the browser's request timeout.
      const retryableStatuses = [500, 502, 503, 504];
      const isRetryable =
        retryableStatuses.includes(error.status) ||
        error.message?.includes("fetch failed") ||
        error.message?.includes("timed out");

      if (!isRetryable || attempt === attempts) throw error;

      console.warn("Gemini is temporarily unavailable; retrying once.");
      await sleep(1000);
    }
  }
};

// Handles POST /api/chat/message
const chatWithAI = async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (typeof message !== "string" || !message.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "A non-empty message is required." });
    }

    if (!Array.isArray(history)) {
      return res
        .status(400)
        .json({ success: false, message: "History must be an array." });
    }

    console.log("Gemini request received");
    const chat = chatModel.startChat({ history });
    const result = await sendMessageWithRetry(chat, message.trim());
    const response = result.response;
    const functionCall = response.functionCalls()?.[0];

    if (functionCall?.name === "search_products") {
      const query = functionCall.args?.query;
      if (typeof query !== "string" || !query.trim()) {
        throw new Error("Gemini requested product search without a valid query.");
      }

      const products = await searchProducts(query);
      const reply = products.length
        ? `I found ${products.length} matching product${products.length === 1 ? "" : "s"} for “${query}”.`
        : `I couldn't find a matching product for “${query}”. Try a broader search.`;

      console.log("Product search response sent", { productCount: products.length });
      return res.status(200).json({ success: true, reply, products });
    }

    const reply = response.text();
    if (!reply) throw new Error("Gemini returned an empty response.");

    console.log("Gemini response sent");
    return res.status(200).json({ success: true, reply, products: [] });
  } catch (err) {
    console.error("Gemini chat error:", err);
    if (err.status === 429) {
      return res.status(429).json({
        success: false,
        message:
          "The Gemini free-tier daily request limit has been reached. Wait for Google to reset the quota or enable billing/increase quota for this API project.",
      });
    }

    return res.status(500).json({ success: false, message: err.message });
  }
};

export { chatWithAI };
