// utils/backfillEmbeddings.js
// One-time script: generates embeddings for products that don't have one yet.
// Run this once with: node utils/backfillEmbeddings.js
// Regenerate every embedding after changing embedding settings with:
// node utils/backfillEmbeddings.js --force
import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../congifg/db.js";
import productModel from "../models/productModel.js";
import generateEmbedding from "./generateEmbedding.js";

const run = async () => {
  await connectDB();

  const force = process.argv.includes("--force");

  // "embedding.0" checks whether the FIRST element of the array exists —
  // this is true only if the array has at least one item, and correctly
  // catches both "field missing entirely" and "field is an empty array"
  const products = await productModel.find(
    force ? {} : { "embedding.0": { $exists: false } },
  );

  console.log(
    force
      ? `Regenerating embeddings for ${products.length} products.`
      : `Found ${products.length} products missing embeddings.`,
  );

  for (let i = 0; i < products.length; i++) {
    const product = products[i];

    const textForEmbedding = `${product.name}. ${product.description}. Category: ${product.category}. Subcategory: ${product.subCategory}.`;

    const embedding = await generateEmbedding(
      textForEmbedding,
      "RETRIEVAL_DOCUMENT",
    );

    product.embedding = embedding;
    await product.save();

    console.log(
      `(${i + 1}/${products.length}) Updated: ${product.name} — embedding length: ${product.embedding.length}`,
    );
  }

  console.log("Backfill complete.");
  mongoose.connection.close();
};

run();
