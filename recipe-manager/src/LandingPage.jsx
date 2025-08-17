import React, { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { Card, CardContent } from "./ui/card"; 
import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

const fetchRecipes = async (query) => {
  try {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );
    const data = await res.json();
    return data.meals || [];
  } catch (error) {
    console.error("Error fetching recipes:", error);
    return [];
  }
};

export default function LandingPage() {
  const [recipes, setRecipes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = ["/images/img1.png","/images/img2.png","/images/img3.png","/images/img4.png"];

  useEffect(() => {
    const getRecipes = async () => {
      setLoading(true);
      const data = await fetchRecipes(searchQuery);
      setRecipes(data);
      setLoading(false);
    };
    getRecipes();
  }, [searchQuery]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dark:bg-gray-100">
     
      <section className="relative w-full h-screen flex flex-col justify-center items-center text-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Hero ${index + 1}`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                index === currentIndex ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 bg-clip-text text-transparent z-10 px-4 leading-relaxed">
          Discover Delicious Recipes Every Day
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-gray-100 mb-6 max-w-xl md:max-w-2xl z-10 px-4 ">
          Explore curated recipes, plan your meals smartly, and cook like a pro with AI-powered suggestions.
        </p>

        <div className="relative max-w-xl w-full mb-6 z-10 px-4">
          <input
            type="text"
            placeholder="Search recipes, ingredients, or cuisines..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-20 py-3 sm:py-4 text-base sm:text-lg rounded-full border-2 border-white bg-white/90 focus:outline-none focus:ring-4 focus:ring-yellow-400 text-gray-800 w-full transition"
          />
          <button
            onClick={() => fetchRecipes(searchQuery)}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold shadow-lg transition"
          >
            Search
          </button>
        </div>

        <a
          href="/auth/signup"
          className="px-8 sm:px-10 py-3 sm:py-4 text-lg rounded-full bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 text-white font-bold shadow-xl hover:scale-105 transform transition z-10"
        >
          Start Cooking Today
        </a>
      </section>

      <section className="py-16 px-4 bg-gray-900 dark:bg-gray-800 text-gray-100">
        <div className="text-center mb-8 px-2">
          <h3 className="text-4xl font-bold mb-4">Trending Recipes</h3>
          <p className="max-w-xl mx-auto text-gray-200 text-base sm:text-lg">
            Explore our handpicked popular recipes loved by food enthusiasts. Discover easy-to-cook meals, healthy options, and chef-inspired dishes.
          </p>
        </div>

        {loading ? (
          <div className="text-center text-gray-200">Loading recipes...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {recipes.slice(0, 24).map((recipe) => (
              <Card key={recipe.idMeal} className="hover:shadow-lg transition">
                <CardContent>
                  <Link to={`/recipe/${recipe.idMeal}`}>
                    <div className="bg-gray-800 dark:bg-gray-900 shadow rounded-lg p-4 cursor-pointer transition hover:scale-105">
                      <img
                        src={recipe.strMealThumb}
                        alt={recipe.strMeal}
                        className="w-full h-40 object-cover rounded"
                      />
                      <h3 className="text-lg font-bold mt-2 text-gray-100">{recipe.strMeal}</h3>
                    </div>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            to="/recipes"
            className="inline-block px-6 sm:px-8 py-2 sm:py-3 bg-yellow-400 text-gray-900 font-bold rounded-full shadow-lg hover:bg-yellow-500 transition transform hover:scale-105"
          >
            Browse More Recipes
          </Link>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 text-gray-900">
        <div className="max-w-6xl mx-auto text-center px-2">
          <h3 className="text-3xl sm:text-4xl font-extrabold mb-6">Why Choose RecipeHub?</h3>
          <p className="text-base sm:text-lg mb-12 text-gray-100 max-w-xl md:max-w-3xl mx-auto">
            RecipeHub helps you discover, plan, and cook delicious meals effortlessly. From personalized recommendations to AI-powered meal planning, we make cooking fun and easy.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition transform hover:scale-105">
                <Star className="h-8 w-8 text-yellow-400 mb-4" />
                <h4 className="text-xl font-bold mb-2">
                  {i === 0 ? "Personalized Recipes" : i === 1 ? "Smart Meal Planning" : "AI-Powered Assistance"}
                </h4>
                <p className="text-gray-600">
                  {i === 0
                    ? "Find recipes that match your taste and dietary preferences effortlessly."
                    : i === 1
                    ? "Plan your meals for the week with ease using our smart tools."
                    : "Get intelligent suggestions for recipes and cooking tips tailored to you."}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-100">
        <div className="max-w-6xl mx-auto text-center px-2">
          <h3 className="text-3xl sm:text-4xl font-extrabold mb-6">What Our Users Say</h3>
          <p className="text-base sm:text-lg mb-12 text-gray-600 max-w-xl mx-auto">
            Hear from our happy users who love exploring and cooking with RecipeHub.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              { name: "Alice Johnson", review: "RecipeHub makes cooking so easy! I find recipes that fit my taste every time.", avatar: "https://i.pravatar.cc/150?img=47" },
              { name: "Michael Lee", review: "The meal planning feature is a game-changer. Highly recommended!", avatar: "https://i.pravatar.cc/150?img=12" },
              { name: "Sofia Martinez", review: "Love the AI-powered recipe suggestions. Always something new to try!", avatar: "https://i.pravatar.cc/150?img=56" }
            ].map((t, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition transform hover:scale-105">
                <img src={t.avatar} alt={t.name} className="w-16 h-16 rounded-full mx-auto mb-4" />
                <p className="text-gray-700 mb-4">"{t.review}"</p>
                <h4 className="font-bold">{t.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-100 py-12 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-xl font-bold mb-4">RecipeHub</h4>
            <p className="text-gray-400">Discover, plan, and cook amazing recipes with ease. Join thousands of food lovers today!</p>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4">Quick Links</h4>
            <ul>
              {["Home","Recipes","About","Login","Signup"].map((link, i) => (
                <li key={i} className="mb-2 hover:text-yellow-400 transition">
                  <Link to={link === "Home" ? "/" : link === "Recipes" ? "/recipes" : link === "About" ? "/about" : link === "Login" ? "/auth/login" : "/auth/signup"}>{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4">Contact</h4>
            <p className="text-gray-400 mb-2">Email: support@recipehub.com</p>
            <p className="text-gray-400 mb-4">Phone: +91 1234567890</p>
            <div className="flex flex-col gap-2">
              <h3 className="font-semibold text-white">Follow Us</h3>
              <div className="flex gap-3 mt-2">
                <FaFacebook className="hover:text-blue-500 cursor-pointer" />
                <FaTwitter className="hover:text-blue-400 cursor-pointer" />
                <FaInstagram className="hover:text-pink-500 cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
        <div className="text-center mt-12 text-gray-500">
          &copy; {new Date().getFullYear()} RecipeHub. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
