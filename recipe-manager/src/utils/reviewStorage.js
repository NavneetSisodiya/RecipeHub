
export const getReviews = (recipeId) => {
  const reviews = JSON.parse(localStorage.getItem("reviews")) || {};
  return reviews[recipeId] || [];
};

export const addReview = (recipeId, newReview) => {
  const reviews = JSON.parse(localStorage.getItem("reviews")) || {};

  if (!reviews[recipeId]) {
    reviews[recipeId] = [];
  }

  reviews[recipeId].push(newReview);

  localStorage.setItem("reviews", JSON.stringify(reviews));
};

export const getAverageRating = (recipeId) => {
  const recipeReviews = getReviews(recipeId);
  if (recipeReviews.length === 0) return 0;

  const sum = recipeReviews.reduce((acc, r) => acc + r.rating, 0);
  return (sum / recipeReviews.length).toFixed(1);
};
