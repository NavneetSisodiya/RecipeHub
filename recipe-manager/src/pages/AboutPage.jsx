import React from "react";
import { Link } from "react-router-dom";
import { FaLeaf, FaClock, FaStar, FaUsers, FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

export default function AboutPage() {
  return (
    <div className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen">

      <section className="py-24 px-4 bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Welcome to RecipeHub
          </h1>
          <p className="text-base sm:text-lg md:text-xl mb-6">
            Your ultimate cooking companion! Discover, cook, and share recipes from around the world with ease and inspiration.
          </p>
          <Link
            to="/recipes"
            className="inline-block px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-white text-pink-500 font-bold rounded-full shadow-lg hover:scale-105 transform transition"
          >
            Explore Recipes
          </Link>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center md:justify-end">
            <img
              src="/images/about.jpg"
              alt="About RecipeHub"
              className="w-full max-w-md rounded-xl shadow-lg"
            />
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl md:text-4xl font-bold mb-6">About RecipeHub</h2>
            <p className="text-base sm:text-lg md:text-lg mb-4">
              RecipeHub is a modern platform for food lovers. Explore thousands of recipes, create meal plans, and learn new cooking techniques. From quick weeknight dinners to gourmet meals, RecipeHub inspires everyone to cook delicious dishes effortlessly.
            </p>
            <p className="text-base sm:text-lg md:text-lg mb-6">
              Join our community to share your favorite recipes, get expert tips, and discover new cuisines. We make cooking fun, easy, and accessible for everyone.
            </p>
            <Link
              to="/signup"
              className="inline-block px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 text-white font-bold rounded-full shadow-lg hover:scale-105 transform transition"
            >
              Try it for Free
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-200 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto text-center px-2">
          <h2 className="text-3xl sm:text-4xl md:text-4xl font-bold mb-12">Why Choose RecipeHub?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow hover:shadow-lg transition">
              <FaLeaf className="text-yellow-400 text-4xl mb-4 mx-auto" />
              <h3 className="font-bold text-xl mb-2">Healthy Recipes</h3>
              <p>Discover a wide range of nutritious recipes that suit every diet and lifestyle.</p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow hover:shadow-lg transition">
              <FaClock className="text-red-400 text-4xl mb-4 mx-auto" />
              <h3 className="font-bold text-xl mb-2">Quick & Easy</h3>
              <p>Recipes designed for fast preparation without compromising taste or quality.</p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow hover:shadow-lg transition">
              <FaStar className="text-pink-400 text-4xl mb-4 mx-auto" />
              <h3 className="font-bold text-xl mb-2">Top Rated</h3>
              <p>Explore recipes rated highly by our community and professional chefs.</p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow hover:shadow-lg transition">
              <FaUsers className="text-green-400 text-4xl mb-4 mx-auto" />
              <h3 className="font-bold text-xl mb-2">Community Driven</h3>
              <p>Share your creations, get tips, and connect with thousands of food enthusiasts.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-100">
        <div className="max-w-6xl mx-auto text-center px-2">
          <h3 className="text-3xl sm:text-4xl font-extrabold mb-6">What Our Users Say</h3>
          <p className="text-base sm:text-lg mb-12 text-gray-600 max-w-3xl mx-auto">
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
              <div className="flex gap-3 mt-2 justify-center sm:justify-start">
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
