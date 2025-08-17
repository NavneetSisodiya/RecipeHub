import Review from "../models/reviewModel.js";

export const addReview = async (req, res) => {
  try {
    const { recipeId, user, rating, comment } = req.body;

    if (!recipeId || !user || !rating || !comment) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const review = new Review({ recipeId, user, rating, comment });
    await review.save();

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getReviews = async (req, res) => {
  try {
    const { recipeId } = req.params;
    const reviews = await Review.find({ recipeId }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
