import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="backdrop-blur-md bg-white/50 dark:bg-gray-900/50 border-b shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between h-20">
     
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.svg" alt="RecipeHub Logo" className="h-10 w-10" />
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">RecipeHub</h1>
        </Link>

 
        <nav className="hidden md:flex flex-1 justify-center gap-10 ml-8 text-gray-700 dark:text-gray-200 font-medium text-lg">
          <Link to="/" className="hover:text-yellow-500 transition-colors duration-300">Home</Link>
          <Link to="/recipes" className="hover:text-yellow-500 transition-colors duration-300">Recipes</Link>
          <Link to="/about" className="hover:text-yellow-500 transition-colors duration-300">About</Link>
        </nav>

     
        <div className="hidden md:flex items-center gap-3">
          {!user ? (
            <>
              <Link 
                to="/auth/login" 
                className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition"
              >
                Login
              </Link>
              <Link 
                to="/auth/signup" 
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold hover:from-yellow-500 hover:to-orange-600 transition"
              >
                Signup
              </Link>
            </>
          ) : (
            <>
              <span className="text-gray-800 dark:text-white font-semibold">
                Welcome Back, {user.name?.split(" ")[0] || "User"}!
              </span>
              <button
                onClick={() => navigate("/profile")}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-400 to-teal-500 text-white font-semibold hover:from-green-500 hover:to-teal-600 transition"
              >
                {user.name?.split(" ")[0] || "Profile"}
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-red-500 text-white font-semibold hover:from-pink-600 hover:to-red-600 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>

      
        <button 
          className="md:hidden text-gray-800 dark:text-white text-3xl" 
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>
      </div>

     
      {menuOpen && (
        <div className="md:hidden bg-white/90 dark:bg-gray-900/90 backdrop-blur-md w-full px-6 pb-4 flex flex-col gap-3">
          <Link to="/" className="hover:text-yellow-500 transition-colors duration-300" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/recipes" className="hover:text-yellow-500 transition-colors duration-300" onClick={() => setMenuOpen(false)}>Recipes</Link>
          <Link to="/about" className="hover:text-yellow-500 transition-colors duration-300" onClick={() => setMenuOpen(false)}>About</Link>

          {!user ? (
            <>
              <Link 
                to="/auth/login" 
                className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>
              <Link 
                to="/auth/signup" 
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold hover:from-yellow-500 hover:to-orange-600 transition"
                onClick={() => setMenuOpen(false)}
              >
                Signup
              </Link>
            </>
          ) : (
            <>
              <span className="text-gray-800 dark:text-white font-semibold">
                Welcome Back, {user.name?.split(" ")[0] || "User"}!
              </span>
              <button
                onClick={() => { navigate("/profile"); setMenuOpen(false); }}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-400 to-teal-500 text-white font-semibold hover:from-green-500 hover:to-teal-600 transition"
              >
                {user.name?.split(" ")[0] || "Profile"}
              </button>
              <button
                onClick={() => { handleLogout(); setMenuOpen(false); }}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-red-500 text-white font-semibold hover:from-pink-600 hover:to-red-600 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
