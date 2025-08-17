import React from "react";
import "./recipes.css";

const RecipeCard = ({ recipe }) => {
  return (
    <div className="recipe-card">
      <img src={recipe.image} alt={recipe.title} />
      <div className="recipe-info">
        <h3>{recipe.title}</h3>
        <p>⏱ {recipe.readyInMinutes} min</p>
        <p>🍽 Servings: {recipe.servings}</p>
      </div>
    </div>
  );
};

export default RecipeCard;
