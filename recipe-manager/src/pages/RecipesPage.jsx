import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaFilter, FaSearch, FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

export default function RecipesPage() {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    category: "Any",
    area: "Any",
    maxTime: "Any",
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          "https://www.themealdb.com/api/json/v1/1/search.php?s="
        );
        const data = await res.json();
        if (data.meals) {
          const withPrepTime = data.meals.map((m) => ({
            ...m,
            prepTimeMinutes: Math.floor(Math.random() * 51) + 10,
          }));
          setRecipes(withPrepTime);
          setFilteredRecipes(withPrepTime);
        } else {
          setRecipes([]);
          setFilteredRecipes([]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const applyFilters = () => {
    let filtered = recipes;
    if (searchQuery.trim()) {
      filtered = filtered.filter((r) =>
        r.strMeal.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (filters.category !== "Any") {
      filtered = filtered.filter((r) => r.strCategory === filters.category);
    }
    if (filters.area !== "Any") {
      filtered = filtered.filter((r) => r.strArea === filters.area);
    }
    if (filters.maxTime !== "Any") {
      const maxMinutes = parseInt(filters.maxTime);
      filtered = filtered.filter((r) => r.prepTimeMinutes <= maxMinutes);
    }
    setFilteredRecipes(filtered);
    setShowFilters(false);
  };

  return (
    <div className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-700 min-h-screen text-gray-100">
      <div className="px-6 py-10 max-w-7xl mx-auto">

        <div className="bg-gray-800 p-4 rounded-xl shadow flex flex-col md:flex-row items-center gap-3 mb-6">
          <div className="flex items-center border border-gray-600 rounded-lg flex-1 px-3 py-2">
            <FaSearch className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search recipes, ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 outline-none bg-gray-800 text-gray-100 placeholder-gray-400"
            />
          </div>
          <div className="flex gap-2 mt-2 md:mt-0">
            <button
              onClick={applyFilters}
              className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 flex items-center gap-2 transition"
            >
              <FaSearch /> Search
            </button>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-400 rounded-lg hover:bg-gray-700 transition"
            >
              <FaFilter /> Filters
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="bg-gray-800 p-4 mt-4 rounded-xl shadow space-y-4 transition-all duration-300">
            <div>
              <label className="font-semibold">Category</label>
              <select
                className="w-full border border-gray-600 rounded-lg p-2 mt-1 bg-gray-700 text-gray-100"
                value={filters.category}
                onChange={(e) =>
                  setFilters({ ...filters, category: e.target.value })
                }
              >
                <option>Any</option>
                <option>Beef</option>
                <option>Chicken</option>
                <option>Dessert</option>
                <option>Lamb</option>
                <option>Miscellaneous</option>
                <option>Pasta</option>
                <option>Pork</option>
                <option>Seafood</option>
                <option>Side</option>
                <option>Starter</option>
                <option>Vegan</option>
                <option>Vegetarian</option>
                <option>Breakfast</option>
                <option>Goat</option>
              </select>
            </div>

            <div>
              <label className="font-semibold">Cuisine (Area)</label>
              <select
                className="w-full border border-gray-600 rounded-lg p-2 mt-1 bg-gray-700 text-gray-100"
                value={filters.area}
                onChange={(e) =>
                  setFilters({ ...filters, area: e.target.value })
                }
              >
                <option>Any</option>
                <option>American</option>
                <option>British</option>
                <option>Canadian</option>
                <option>Chinese</option>
                <option>Croatian</option>
                <option>Dutch</option>
                <option>Egyptian</option>
                <option>French</option>
                <option>Greek</option>
                <option>Indian</option>
                <option>Irish</option>
                <option>Italian</option>
                <option>Jamaican</option>
                <option>Japanese</option>
                <option>Kenyan</option>
                <option>Malaysian</option>
                <option>Mexican</option>
                <option>Moroccan</option>
                <option>Polish</option>
                <option>Portuguese</option>
                <option>Russian</option>
                <option>Spanish</option>
                <option>Thai</option>
                <option>Tunisian</option>
                <option>Turkish</option>
                <option>Unknown</option>
                <option>Vietnamese</option>
              </select>
            </div>

            <div>
              <label className="font-semibold">Max Prep Time (minutes)</label>
              <select
                className="w-full border border-gray-600 rounded-lg p-2 mt-1 bg-gray-700 text-gray-100"
                value={filters.maxTime}
                onChange={(e) =>
                  setFilters({ ...filters, maxTime: e.target.value })
                }
              >
                <option>Any</option>
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="45">45 minutes</option>
                <option value="60">1 hour</option>
              </select>
            </div>
          </div>
        )}

        {loading ? (
          <p className="text-center text-gray-400 mt-10">Loading recipes...</p>
        ) : filteredRecipes.length === 0 ? (
          <p className="text-center text-gray-400 mt-10">No recipes found.</p>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
            {filteredRecipes.map((recipe) => (
              <div
                key={recipe.idMeal}
                className="bg-gray-800 shadow-lg rounded-xl p-4 cursor-pointer hover:shadow-2xl hover:scale-105 transition transform"
                onClick={() => navigate(`/recipe/${recipe.idMeal}`)}
              >
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={recipe.strMealThumb}
                    alt={recipe.strMeal}
                    className="w-full h-48 object-cover rounded-xl transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <h3 className="text-lg font-bold mt-3 text-white">{recipe.strMeal}</h3>
                <p className="text-sm text-gray-300 mt-1">
                  {recipe.strCategory} • {recipe.strArea} • {recipe.prepTimeMinutes} min
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <footer className="bg-gray-900 text-gray-100 py-12">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8">
  
          <div>
            <h4 className="text-xl font-bold mb-4">RecipeHub</h4>
            <p className="text-gray-400">
              Discover, plan, and cook amazing recipes with ease. Join thousands of food lovers today!
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4">Quick Links</h4>
            <ul>
              <li className="mb-2 hover:text-yellow-400 transition"><Link to="/">Home</Link></li>
              <li className="mb-2 hover:text-yellow-400 transition"><Link to="/recipes">Recipes</Link></li>
              <li className="mb-2 hover:text-yellow-400 transition"><Link to="/about">About</Link></li>
              <li className="mb-2 hover:text-yellow-400 transition"><Link to="/auth/login">Login</Link></li>
              <li className="mb-2 hover:text-yellow-400 transition"><Link to="/auth/signup">Signup</Link></li>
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
