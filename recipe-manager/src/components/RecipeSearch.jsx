import React, { useState, useEffect } from "react";
import "../styles/RecipeSearch.css";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error in RecipeSearch:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: "2rem", textAlign: "center" }}>
          <h2>Something went wrong while loading recipes.</h2>
          <p>Please try again later.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function RecipeSearch() {
  const [recipes, setRecipes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
   
    fetch("/api/recipes")
      .then((res) => res.json())
      .then((data) => {
        setRecipes(data || []);
        setFilteredRecipes(data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredRecipes(recipes);
    } else {
      const filtered = recipes.filter((recipe) =>
        recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredRecipes(filtered);
    }
  }, [searchTerm, recipes]);

  if (loading) return <p>Loading recipes...</p>;
  if (!filteredRecipes.length) return <p>No recipes found.</p>;

  return (
    <ErrorBoundary>
      <div className="recipe-search-container">
        <input
          type="text"
          placeholder="Search recipes by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={() => setFilteredRecipes(recipes)}>Reset</button>
      </div>

      <div className="recipe-list">
        {filteredRecipes.map((recipe, index) => {
          const dietArray =
            recipe.diet && Array.isArray(recipe.diet) ? recipe.diet : [];
          const ingredientsArray =
            recipe.ingredients && Array.isArray(recipe.ingredients)
              ? recipe.ingredients
              : [];

          return (
            <div key={index} className="recipe-card">
              <h3>{recipe.name || "No Name"}</h3>
              <p>
                <strong>Diet: </strong>
                {dietArray.length > 0 ? dietArray.join(", ") : "Not specified"}
              </p>
              <p>
                <strong>Ingredients: </strong>
                {ingredientsArray.length > 0
                  ? ingredientsArray.join(", ")
                  : "Not specified"}
              </p>
              <p>
                <strong>Instructions: </strong>
                {recipe.instructions || "No instructions available."}
              </p>
              {recipe.image && (
                <img
                  src={recipe.image}
                  alt={recipe.name}
                />
              )}
            </div>
          );
        })}
      </div>
    </ErrorBoundary>
  );
}
