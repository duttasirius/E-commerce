import newsLetterModel from "../models/newsLetterModel.js";

export const subscribeNewsletter = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingSubscriber = await newsLetterModel.findOne({
      email: normalizedEmail,
    });

    if (existingSubscriber) {
      return res.status(409).json({
        success: false,
        message: "Email is already subscribed",
      });
    }

    const subscriber = await newsLetterModel.create({
      email: normalizedEmail,
    });

    return res.status(201).json({
      success: true,
      message: "Successfully subscribed to newsletter",
      subscriber,
    });
  } catch (error) {
    console.error("SUBSCRIBE NEWSLETTER ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSubscribers = async (req, res) => {
  try {
    const subscribers = await newsLetterModel.find({}).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      subscribers,
    });
  } catch (error) {
    console.error("GET SUBSCRIBERS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
