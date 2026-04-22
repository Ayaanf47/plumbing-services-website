import React, { createContext, useCallback, useEffect, useMemo, useState } from "react";
import {
  ensureSeedAdmin,
  getStoredUser,
  getStoredUsers,
  setStoredUser,
  setStoredUsers,
} from "./authStorage";

const AuthContext = createContext(null);

function sanitizeUser(user) {
  if (!user) return null;
  const { password, ...safe } = user;
  return safe;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser());

  useEffect(() => {
    ensureSeedAdmin();
    setUser(getStoredUser());
  }, []);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === "cf_auth_user_v1") {
        setUser(getStoredUser());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const login = useCallback(async ({ email, password }) => {
    const normalizedEmail = String(email || "").trim().toLowerCase();
    const pass = String(password || "");

    if (!normalizedEmail) throw new Error("Please enter your email.");
    if (!pass) throw new Error("Please enter your password.");

    const users = getStoredUsers();
    const match = users.find(
      (u) =>
        u &&
        String(u.email || "").trim().toLowerCase() === normalizedEmail &&
        String(u.password || "") === pass
    );

    if (!match) {
      throw new Error("Invalid email or password.");
    }

    const authUser = sanitizeUser(match);
    setStoredUser(authUser);
    setUser(authUser);
    return authUser;
  }, []);

  const register = useCallback(async ({ name, email, password }) => {
    const displayName = String(name || "").trim();
    const normalizedEmail = String(email || "").trim().toLowerCase();
    const pass = String(password || "");

    if (!displayName) throw new Error("Please enter your name.");
    if (!normalizedEmail) throw new Error("Please enter your email.");
    if (!pass) throw new Error("Please enter a password.");
    if (pass.length < 6) throw new Error("Password must be at least 6 characters.");

    const users = getStoredUsers();
    const exists = users.some(
      (u) => u && String(u.email || "").trim().toLowerCase() === normalizedEmail
    );
    if (exists) throw new Error("An account with this email already exists.");

    const newUser = {
      id: `user_${Date.now()}`,
      name: displayName,
      email: normalizedEmail,
      password: pass,
      role: "user",
      createdAt: new Date().toISOString(),
    };

    const nextUsers = [newUser, ...users];
    setStoredUsers(nextUsers);

    const authUser = sanitizeUser(newUser);
    setStoredUser(authUser);
    setUser(authUser);
    return authUser;
  }, []);

  const logout = useCallback(() => {
    setStoredUser(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === "admin",
      login,
      register,
      logout,
    }),
    [user, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within <AuthProvider />");
  }
  return ctx;
}

