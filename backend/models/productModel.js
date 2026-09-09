import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    description: { type: String, required: true },

    price: { type: Number, required: true },

    image: [{ type: String, required: true }],

    category: { type: String, required: true },

    subCategory: { type: String, required: true },

    sizes: [{ type: String, required: true }],

    bestseller: { type: Boolean, default: false },

    date: { type: Date, required: true },

    // Stores 768 numbers representing the product's "meaning" —
    // generated automatically when the product is created (see productController.js)
    // This is what lets the AI chat find products from vague descriptions
    embedding: {
      type: [Number],
      default: [],
    },
  },
  { timestamps: true },
);

const productModel =
  mongoose.models.product || mongoose.model("product", productSchema);

export default productModel;
