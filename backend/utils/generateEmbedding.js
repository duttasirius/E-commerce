import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Converts any text into a list of 768 numbers representing its "meaning"
// Similar meanings produce similar numbers — this is what lets
// "warm winter coat" match a product called "insulated jacket"
//
// Note: text-embedding-004 was shut down by Google on Jan 14, 2026.
// gemini-embedding-001 is the current model. It outputs 3072 dimensions
// by default, so we truncate to 768 to match our Atlas vector index.
const generateEmbedding = async (text, taskType) => {
  const model = genAI.getGenerativeModel({ model: "gemini-embedding-001" });

  const result = await model.embedContent({
    content: { parts: [{ text }] },
    taskType,
    outputDimensionality: 768,
  });

  return result.embedding.values;
};

export default generateEmbedding;
