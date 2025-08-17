import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function SignupPage() {
  const { signup, loading } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    cookingSkill: "Beginner",
    dietaryPreferences: "",
    allergies: "",
    likedIngredients: "",
    dislikedIngredients: "",
  });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        dietaryPreferences: toArray(form.dietaryPreferences),
        allergies: toArray(form.allergies),
        likedIngredients: toArray(form.likedIngredients),
        dislikedIngredients: toArray(form.dislikedIngredients),
      };
      await signup(payload);
      navigate("/");
    } catch (err) {
      alert(err.message);
    }
  };

  const toArray = (v) =>
    Array.isArray(v)
      ? v
      : String(v)
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-yellow-100 via-red-100 to-pink-100">
      <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-2xl p-10 w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-900 dark:text-white">
          Create Your Account
        </h1>
        <form onSubmit={onSubmit} className="space-y-4">
          <input
            className="w-full p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-pink-400 focus:outline-none dark:bg-gray-700 dark:text-white"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={onChange}
            required
          />
          <input
            className="w-full p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-pink-400 focus:outline-none dark:bg-gray-700 dark:text-white"
            name="email"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={onChange}
            required
          />
          <input
            className="w-full p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-pink-400 focus:outline-none dark:bg-gray-700 dark:text-white"
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={onChange}
            required
          />

          <select
            className="w-full p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-pink-400 focus:outline-none dark:bg-gray-700 dark:text-white"
            name="cookingSkill"
            value={form.cookingSkill}
            onChange={onChange}
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Expert</option>
          </select>

          {}
          <input
            className="w-full p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-pink-400 focus:outline-none dark:bg-gray-700 dark:text-white"
            name="dietaryPreferences"
            placeholder="Dietary (e.g. vegetarian, vegan)"
            value={form.dietaryPreferences}
            onChange={onChange}
          />
          <input
            className="w-full p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-pink-400 focus:outline-none dark:bg-gray-700 dark:text-white"
            name="allergies"
            placeholder="Allergies (e.g. peanuts, dairy)"
            value={form.allergies}
            onChange={onChange}
          />
          <input
            className="w-full p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-pink-400 focus:outline-none dark:bg-gray-700 dark:text-white"
            name="likedIngredients"
            placeholder="Liked ingredients (comma separated)"
            value={form.likedIngredients}
            onChange={onChange}
          />
          <input
            className="w-full p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-pink-400 focus:outline-none dark:bg-gray-700 dark:text-white"
            name="dislikedIngredients"
            placeholder="Disliked ingredients (comma separated)"
            value={form.dislikedIngredients}
            onChange={onChange}
          />

          <button
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 text-white font-bold rounded-full shadow-lg hover:scale-105 transform transition"
          >
            {loading ? "Creating..." : "Sign Up"}
          </button>
        </form>

        <p className="text-center mt-4 text-gray-600 dark:text-gray-300">
          Already have an account?{" "}
          <Link to="/auth/login" className="text-pink-500 font-semibold underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
