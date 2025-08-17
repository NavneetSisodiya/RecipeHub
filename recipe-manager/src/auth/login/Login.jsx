import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const onChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(form);
      navigate("/"); 
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-yellow-100 via-red-100 to-pink-100 p-4">
      <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-2xl p-10 w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-900 dark:text-white">
          Welcome Back
        </h1>

        <form onSubmit={onSubmit} className="space-y-4">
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

          <button
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 text-white font-bold rounded-full shadow-lg hover:scale-105 transform transition disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="text-center mt-4 text-gray-600 dark:text-gray-300">
          New here?{" "}
          <Link
            to="/auth/signup"
            className="text-pink-500 font-semibold underline hover:text-pink-400"
          >
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}
