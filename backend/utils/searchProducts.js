// utils/searchProducts.js
import productModel from "../models/productModel.js";
import generateEmbedding from "./generateEmbedding.js";

// Takes a natural language query and finds the closest-matching
// products by comparing "meaning vectors" instead of exact text
const searchProducts = async (query, limit = 5) => {
  // "RETRIEVAL_QUERY" tells Gemini this text is a search, not a document —
  // pairs correctly with products indexed as RETRIEVAL_DOCUMENT
  const queryEmbedding = await generateEmbedding(query, "RETRIEVAL_QUERY");

  const results = await productModel.aggregate([
    {
      $vectorSearch: {
        index: "product_vector_index",
        path: "embedding",
        queryVector: queryEmbedding,
        numCandidates: 100,
        limit: limit,
      },
    },
    {
      $project: {
        name: 1,
        description: 1,
        price: 1,
        category: 1,
        subCategory: 1,
        image: 1,
        sizes: 1,
        score: { $meta: "vectorSearchScore" },
      },
    },
  ]);

  return results;
};

export default searchProducts;
