import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRecipes();
    fetchCategories();
  }, []);

const fetchRecipes = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");
      const data = await res.json();
      setRecipes(data.meals || []);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch(
        "https://www.themealdb.com/api/json/v1/1/list.php?c=list"
      );
      const data = await res.json();
      setCategories(data.meals || []);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSearch = () => {
    fetchRecipes(query);
  };

  const handleCategoryChange = async (cat) => {
    setCategory(cat);
    if (!cat) {
      fetchRecipes();
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`
      );
      const data = await res.json();
      setRecipes(data.meals || []);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  return (
    <div className="px-6 py-8">
      {/* Search & Filter Section */}
      <div className="max-w-4xl mx-auto mb-8 bg-white shadow p-4 rounded-lg flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Search recipes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 border rounded px-4 py-2"
        />
        <select
          value={category}
          onChange={(e) => handleCategoryChange(e.target.value)}
          className="border rounded px-4 py-2"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.strCategory} value={cat.strCategory}>
              {cat.strCategory}
            </option>
          ))}
        </select>
        <button
          onClick={handleSearch}
          className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
        >
          Search
        </button>
      </div>

      {loading ? (
        <div className="text-center text-lg">Loading recipes...</div>
      ) : recipes.length > 0 ? (
        <div className="grid md:grid-cols-3 gap-6">
          {recipes.map((recipe) => (
            <div
              key={recipe.idMeal}
              className="bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer"
              onClick={() => navigate(`/recipe/${recipe.idMeal}`)}
            >
              <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2">{recipe.strMeal}</h3>
                {recipe.strCategory && (
                  <p className="text-sm text-gray-500 mb-2">
                    {recipe.strCategory}
                  </p>
                )}
                <span className="text-blue-500 hover:underline">
                  View Details
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center text-lg text-gray-500">
          No recipes found.
        </div>
      )}
    </div>
  );
}
