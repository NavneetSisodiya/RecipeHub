import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./LandingPage";
import LoginPage from "./auth/login/Login";
import SignupPage from "./auth/signup/Signup";
import Header from "./components/Header"; 
import RecipesPage from "./pages/RecipesPage";
import RecipeDetails from "./pages/RecipeDetails";
import Recipes from "./pages/Recipes";
import ProfilePage from "./pages/ProfilePage";
import { AuthProvider } from "./context/AuthContext";
import AboutPage from "./pages/AboutPage";

import './index.css';

export default function App() {
  return (
      <AuthProvider>
    <Router>
    
      <Header />

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/recipes" element={<RecipesPage />} />
              <Route path="/recipes" element={<Recipes />} />
             <Route path="/recipe/:id" element={<RecipeDetails />} />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/signup" element={<SignupPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/about" element={<AboutPage />} /> 
              
      </Routes>
    </Router>
    </AuthProvider>
  );
}
