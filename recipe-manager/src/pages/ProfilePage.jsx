import React from "react";
import { useAuth } from "../context/AuthContext";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

export default function ProfilePage() {
  const { user } = useAuth();

  if (!user)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-yellow-100 via-red-100 to-pink-100 p-4">
        <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-2xl p-8 w-full max-w-md text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-gray-900 dark:text-white">
            Please login to view your profile
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Go to <a href="/auth/login" className="text-pink-500 font-semibold underline">Login</a> page.
          </p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-yellow-100 via-red-100 to-pink-100 p-4">
      <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-2xl p-6 sm:p-8 w-full max-w-lg">
        <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-center text-gray-900 dark:text-white">
          My Profile
        </h1>

        <div className="space-y-4">
          <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg shadow">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
          </div>

          {user.cookingSkill && (
            <div className="p-4 bg-blue-50 dark:bg-blue-900 rounded-lg shadow">
              <p><strong>Cooking Skill:</strong> {user.cookingSkill}</p>
            </div>
          )}

          {user.dietaryPreferences?.length > 0 && (
            <div className="p-4 bg-green-50 dark:bg-green-900 rounded-lg shadow">
              <p><strong>Dietary:</strong> {user.dietaryPreferences.join(", ")}</p>
            </div>
          )}

          {user.allergies?.length > 0 && (
            <div className="p-4 bg-red-50 dark:bg-red-900 rounded-lg shadow">
              <p><strong>Allergies:</strong> {user.allergies.join(", ")}</p>
            </div>
          )}

          {user.likedIngredients?.length > 0 && (
            <div className="p-4 bg-yellow-50 dark:bg-yellow-900 rounded-lg shadow">
              <p><strong>Likes:</strong> {user.likedIngredients.join(", ")}</p>
            </div>
          )}

          {user.dislikedIngredients?.length > 0 && (
            <div className="p-4 bg-purple-50 dark:bg-purple-900 rounded-lg shadow">
              <p><strong>Dislikes:</strong> {user.dislikedIngredients.join(", ")}</p>
            </div>
          )}
        </div>

        <div className="flex justify-center gap-6 mt-6 text-gray-700 dark:text-gray-300">
          <FaFacebook className="hover:text-blue-500 cursor-pointer transition" size={28} />
          <FaTwitter className="hover:text-blue-400 cursor-pointer transition" size={28} />
          <FaInstagram className="hover:text-pink-500 cursor-pointer transition" size={28} />
        </div>
      </div>
    </div>
  );
}
