import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../../services/apiClient";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(false);

  const saveAuth = (token, user) => {
    setToken(token);
    setUser(user);
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
  };

  const clearAuth = () => {
    setToken("");
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const signup = async (payload) => {
    setLoading(true);
    try {
      const data = await api("/auth/signup", { method: "POST", body: payload });
      saveAuth(data.token, data.user);
      return data.user;
    } finally {
      setLoading(false);
    }
  };

  const login = async (payload) => {
    setLoading(true);
    try {
      const data = await api("/auth/login", { method: "POST", body: payload });
      saveAuth(data.token, data.user);
      return data.user;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => clearAuth();

  useEffect(() => {
    const check = async () => {
      if (!token) return;
      try {
        const me = await api("/auth/me");
        setUser(me);
        localStorage.setItem("user", JSON.stringify(me));
      } catch {
        clearAuth();
      }
    };
    check();
  }, []);

  const value = useMemo(
    () => ({ user, token, loading, signup, login, logout }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
