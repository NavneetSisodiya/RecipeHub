import { useState } from 'react';
import '../styles/Hero.css';

export default function Hero({ recipes, setFilteredRecipes }) {
  const [query, setQuery] = useState("");
  const [cuisineFilter, setCuisineFilter] = useState("");
  const [mealTypeFilter, setMealTypeFilter] = useState("");
  const [dietFilter, setDietFilter] = useState("");

  const handleSearch = () => {
    const results = recipes.filter(recipe =>
      recipe.name.toLowerCase().includes(query.toLowerCase()) &&
      (cuisineFilter === "" || recipe.cuisine === cuisineFilter) &&
      (mealTypeFilter === "" || recipe.mealType === mealTypeFilter) &&
      (dietFilter === "" || recipe.diet === dietFilter)
    );
    setFilteredRecipes(results);
  };

  return (
    <section className="hero" id="home">
      <h1>Discover Your Next Favorite Recipe</h1>
      <p>
        Personalized recipe recommendations, smart meal planning, and AI-powered cooking assistance.
        Transform your kitchen experience with our intelligent recipe management system.
      </p>

      <div className="hero-search">
        <input
          type="text"
          placeholder="Search for recipes, ingredients, or cuisines..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select onChange={(e) => setCuisineFilter(e.target.value)}>
          <option value="">All Cuisines</option>
          <option value="Indian">Indian</option>
          <option value="American">American</option>
          <option value="Italian">Italian</option>
        </select>
        <select onChange={(e) => setMealTypeFilter(e.target.value)}>
          <option value="">All Meal Types</option>
          <option value="Breakfast">Breakfast</option>
          <option value="Lunch">Lunch</option>
          <option value="Dinner">Dinner</option>
        </select>
        <select onChange={(e) => setDietFilter(e.target.value)}>
          <option value="">All Dietary Preferences</option>
          <option value="Vegan">Vegan</option>
          <option value="Vegetarian">Vegetarian</option>
          <option value="Gluten-Free">Gluten-Free</option>
        </select>
        <button onClick={handleSearch}>Search</button>
        <button className="get-started">Get Started Free</button>
      </div>
    </section>
  );
}
