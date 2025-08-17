import axios from "axios";

const BACKEND_URL = "http://localhost:5000/api"; 


export const submitReview = async (recipeId, reviewData) => {
  try {
    const res = await axios.post(`${BACKEND_URL}/reviews/${recipeId}`, reviewData);
    return res.data;
  } catch (err) {
    console.error("Error submitting review:", err.response?.data || err.message);
    throw err;
  }
};

export const getReviews = async (recipeId) => {
  try {
    const res = await axios.get(`${BACKEND_URL}/reviews/${recipeId}`);
    return res.data;
  } catch (err) {
    console.error("Error fetching reviews:", err.response?.data || err.message);
    return [];
  }
};
