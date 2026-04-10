"use client";

import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({
    user: null,
    token: null,
    status: "loading", // "loading" | "authenticated" | "unauthenticated"
  });

  // 🔹 helper
  const getCookie = (name) => {
    if (typeof document === "undefined") return null;
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(";").shift();
  };

  // ✅ Initialize auth (runs only on client)
  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = getCookie("token");

        if (!token) {
          setAuth({
            user: null,
            token: null,
            status: "unauthenticated",
          });
          return;
        }

        // 🔥 BEST PRACTICE → verify user from backend
        const res = await api.get("/auth/me");

        setAuth({
          user: res.data.user,
          token,
          status: "authenticated",
        });
      } catch (err) {
        setAuth({
          user: null,
          token: null,
          status: "unauthenticated",
        });
      }
    };

    initAuth();
  }, []);

  // ✅ Login
  const login = async (email, password) => {
    const res = await api.post("/auth/login", { email, password });

    document.cookie = `token=${res.data.token}; path=/`;

    setAuth({
      user: res.data.user,
      token: res.data.token,
      status: "authenticated",
    });

    return res.data.user;
  };

  // ✅ Register
  const register = async (name, email, password) => {
    const res = await api.post("/auth/register", {
      name,
      email,
      password,
    });

    document.cookie = `token=${res.data.token}; path=/`;

    setAuth({
      user: res.data.user,
      token: res.data.token,
      status: "authenticated",
    });

    return res.data.user;
  };

  // ✅ Logout
  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (e) {}

    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";

    setAuth({
      user: null,
      token: null,
      status: "unauthenticated",
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user: auth.user,
        token: auth.token,
        status: auth.status,
        isAuthenticated: auth.status === "authenticated",
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
