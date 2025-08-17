import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getReviews, addReview, getAverageRating } from "../utils/reviewStorage";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

export default function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [userReview, setUserReview] = useState("");
  const [userRating, setUserRating] = useState(0);

  useEffect(() => {
    const fetchRecipe = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        const data = await res.json();
        setRecipe(data.meals ? data.meals[0] : null);
      } catch (err) {
        console.error(err);
        setRecipe(null);
      }
      setLoading(false);
    };
    fetchRecipe();
  }, [id]);

  useEffect(() => {
    setReviews(getReviews(id));
  }, [id]);

  const handleAddReview = () => {
    if (!userReview || userRating === 0) {
      alert("Please add a review and rating!");
      return;
    }

    const newReview = { id: Date.now(), text: userReview, rating: userRating };
    addReview(id, newReview);
    setReviews(getReviews(id));
    setUserReview("");
    setUserRating(0);
  };

  if (loading) return <div className="text-center mt-6 text-gray-700 dark:text-gray-300">Loading recipe details...</div>;
  if (!recipe) return <div className="text-center text-red-500 mt-6">Recipe not found</div>;

  const instructionSteps = recipe.strInstructions
    ? recipe.strInstructions.split(/\r?\n/).map(s => s.trim()).filter(s => s.length > 0)
    : [];
  const averageRating = getAverageRating(id);

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-6xl mx-auto p-4 sm:p-6">

        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center text-gray-900 dark:text-white">{recipe.strMeal}</h1>

        <img src={recipe.strMealThumb} alt={recipe.strMeal} className="w-full h-auto rounded-lg shadow-lg mb-8" />

        <div className="grid sm:grid-cols-3 gap-4 text-center mb-8">
          <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-700 dark:text-blue-300">Cuisine</h3>
            <p>{recipe.strArea || "N/A"}</p>
          </div>
          <div className="bg-green-50 dark:bg-green-900 p-4 rounded-lg">
            <h3 className="font-semibold text-green-700 dark:text-green-300">Category</h3>
            <p>{recipe.strCategory || "N/A"}</p>
          </div>
          <div className="bg-yellow-50 dark:bg-yellow-900 p-4 rounded-lg">
            <h3 className="font-semibold text-yellow-700 dark:text-yellow-300">Tags</h3>
            <p>{recipe.strTags || "No tags"}</p>
          </div>
        </div>

        <h2 className="text-3xl font-semibold mb-4 text-gray-900 dark:text-white">Ingredients</h2>
        <ul className="list-disc list-inside mb-8 text-gray-800 dark:text-gray-200">
          {Array.from({ length: 20 }, (_, i) => i + 1).map(num => {
            const ingredient = recipe[`strIngredient${num}`];
            const measure = recipe[`strMeasure${num}`];
            return ingredient ? <li key={num}>{measure} {ingredient}</li> : null;
          })}
        </ul>

        <h2 className="text-3xl font-semibold mb-4 text-gray-900 dark:text-white">Instructions</h2>
        <ol className="list-decimal list-inside space-y-2 mb-8 text-gray-800 dark:text-gray-200">
          {instructionSteps.map((step, index) => <li key={index}>{step}</li>)}
        </ol>

        {recipe.strYoutube && (
          <div className="mb-8">
            <h2 className="text-3xl font-semibold mb-4 text-gray-900 dark:text-white">Video Tutorial</h2>
            <iframe
              className="w-full h-64 md:h-96 rounded-lg shadow-lg"
              src={`https://www.youtube.com/embed/${recipe.strYoutube.split("v=")[1]}`}
              title="YouTube video player"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>
        )}

        {recipe.strSource && (
          <div className="text-center mb-8">
            <a
              href={recipe.strSource}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 text-white font-bold rounded-full shadow-lg hover:scale-105 transform transition"
            >
              View Original Recipe
            </a>
          </div>
        )}

        <div className="mt-12">
          <h2 className="text-3xl font-semibold mb-4 text-gray-900 dark:text-white">Reviews ({reviews.length})</h2>
          <p className="mb-6 text-gray-700 dark:text-gray-300">Average Rating: {averageRating} ⭐</p>

          <div className="mb-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <textarea
              className="w-full p-3 border rounded mb-3 dark:bg-gray-700 dark:text-white"
              placeholder="Write your review..."
              value={userReview}
              onChange={(e) => setUserReview(e.target.value)}
            />
            <select
              className="w-full p-3 border rounded mb-3 dark:bg-gray-700 dark:text-white"
              value={userRating}
              onChange={(e) => setUserRating(Number(e.target.value))}
            >
              <option value={0}>Select Rating</option>
              {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} ⭐</option>)}
            </select>
            <button
              className="w-full py-3 bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 text-white font-bold rounded-full shadow-lg hover:scale-105 transform transition"
              onClick={handleAddReview}
            >
              Submit Review
            </button>
          </div>

          <div className="space-y-4">
            {reviews.map(r => (
              <div key={r.id} className="p-4 border rounded shadow-sm bg-white dark:bg-gray-800">
                <p className="font-medium text-gray-900 dark:text-white">{r.text}</p>
                <p className="text-yellow-500">Rating: {r.rating} ⭐</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer className="bg-gray-900 text-gray-100 py-12 mt-12">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-xl font-bold mb-4">RecipeHub</h4>
            <p className="text-gray-400">Discover, plan, and cook amazing recipes with ease. Join thousands of food lovers today!</p>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-4">Quick Links</h4>
            <ul>
              {["Home","Recipes","About","Login","Signup"].map((link,i) => (
                <li key={i} className="mb-2 hover:text-yellow-400 transition">
                  <Link to={link === "Home"?"/": link==="Recipes"?"/recipes": link==="About"?"/about": link== "Login"?"/auth/login":"/auth/signup"}>{link}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-4">Contact</h4>
            <p className="text-gray-400 mb-2">Email: support@recipehub.com</p>
            <p className="text-gray-400 mb-4">Phone: +91 1234567890</p>
            <div className="flex gap-3 mt-2">
              <FaFacebook className="hover:text-blue-500 cursor-pointer" />
              <FaTwitter className="hover:text-blue-400 cursor-pointer" />
              <FaInstagram className="hover:text-pink-500 cursor-pointer" />
            </div>
          </div>
        </div>
        <div className="text-center mt-12 text-gray-500">&copy; {new Date().getFullYear()} RecipeHub. All rights reserved.</div>
      </footer>
    </div>
  );
}
