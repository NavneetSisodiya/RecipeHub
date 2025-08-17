import express from "express";
import { addReview, getReviews } from "../controllers/reviewController.js";

const router = express.Router();

router.post("/", addReview);
router.get("/:recipeId", getReviews);

export default router;
