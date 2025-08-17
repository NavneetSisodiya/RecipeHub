import { useState } from "react";
import { submitReview } from "../services/reviewApi";

const ReviewForm = ({ recipeId, onReviewAdded }) => {
  const [reviewer, setReviewer] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newReview = await submitReview(recipeId, { reviewer, comment, rating });
      onReviewAdded(newReview); 
      setReviewer("");
      setComment("");
      setRating(5);
    } catch (err) {
      alert("Failed to submit review");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded shadow-md mt-4">
      <h3 className="text-lg font-bold mb-2">Write a Review</h3>
      <input
        type="text"
        placeholder="Your Name"
        value={reviewer}
        onChange={(e) => setReviewer(e.target.value)}
        className="border p-2 w-full mb-2 rounded"
        required
      />
      <textarea
        placeholder="Your Review"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="border p-2 w-full mb-2 rounded"
        required
      />
      <select
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        className="border p-2 w-full mb-2 rounded"
      >
        {[1, 2, 3, 4, 5].map((num) => (
          <option key={num} value={num}>
            {num} Stars
          </option>
        ))}
      </select>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Submit Review
      </button>
    </form>
  );
};

export default ReviewForm;
