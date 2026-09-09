import { v2 as cloudinary } from "cloudinary";
import productModel from "../models/productModel.js";
import generateEmbedding from "../utils/generateEmbedding.js";

// adding product
export const addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      subCategory,
      sizes,
      bestseller,
    } = req.body;

    // Extract uploaded images from multer
    const image1 = req.files?.image1?.[0];
    const image2 = req.files?.image2?.[0];
    const image3 = req.files?.image3?.[0];
    const image4 = req.files?.image4?.[0];

    // Remove undefined/null files
    const images = [image1, image2, image3, image4].filter(Boolean);

    // Upload images to Cloudinary one by one
    const imagesUrl = [];

    for (let i = 0; i < images.length; i++) {
      const item = images[i];

      console.log(`Uploading image ${i + 1}/${images.length}...`);

      if (item.originalname) {
        console.log(`File: ${item.originalname}`);
      }

      if (item.size) {
        console.log(`Size: ${(item.size / 1024 / 1024).toFixed(2)} MB`);
      }

      const result = await cloudinary.uploader.upload(item.path, {
        resource_type: "image",
      });

      console.log(`Image ${i + 1} uploaded successfully`);

      imagesUrl.push(result.secure_url);
    }

    // Combine the searchable text fields into one string so the AI chat
    // can match this product from meaning, not just exact keywords.
    // e.g. a user asking for "something for a summer party" should be able
    // to find a product even if those exact words aren't in the name.
    const textForEmbedding = `${name}. ${description}. Category: ${category}. Subcategory: ${subCategory}.`;

    console.log("Generating embedding for product...");

    const embedding = await generateEmbedding(
      textForEmbedding,
      "RETRIEVAL_DOCUMENT",
    );

    console.log("Embedding generated successfully");

    const productData = {
      name,
      description,
      price: Number(price),
      category,
      subCategory,
      sizes: JSON.parse(sizes),
      bestseller: bestseller === "true" ? true : false,
      image: imagesUrl,
      date: Date.now(),
      embedding,
    };

    console.log("Product Data:", productData);

    const product = new productModel(productData);

    await product.save();

    return res.json({
      success: true,
      message: "PRODUCT ADDED",
      productData,
    });
  } catch (error) {
    console.error("ADD PRODUCT ERROR:", error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// list product
export const listProduct = async (req, res) => {
  try {
    const products = await productModel.find({});

    res.json({
      success: true,
      products,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// remove product
export const removeProduct = async (req, res) => {
  try {
    await productModel.findByIdAndDelete(req.body.id);

    res.json({
      success: true,
      message: "PRODUCT DELETED",
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// single product info
export const singleProduct = async (req, res) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.json({
        success: false,
        message: "productId is required",
      });
    }

    const product = await productModel.findById(productId);

    res.json({
      success: true,
      product,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};
