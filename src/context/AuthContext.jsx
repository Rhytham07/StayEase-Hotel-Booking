
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const isLoggedIn =
      localStorage.getItem("stayeaseLoggedIn") === "true";

    if (!isLoggedIn) return null;

    return JSON.parse(localStorage.getItem("stayeaseUser") || "null");
  });

  const isAuthenticated = !!user;

  const signup = (userData) => {
    localStorage.setItem("stayeaseUser", JSON.stringify(userData));
    localStorage.setItem("stayeaseLoggedIn", "true");

    setUser(userData);

    return { success: true };
  };

  const login = (email, password) => {
    const savedUser = JSON.parse(
      localStorage.getItem("stayeaseUser") || "null"
    );

    if (
      !savedUser ||
      savedUser.email !== email ||
      savedUser.password !== password
    ) {
      return {
        success: false,
        error: "Invalid email or password",
      };
    }

    localStorage.setItem("stayeaseLoggedIn", "true");
    setUser(savedUser);

    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem("stayeaseLoggedIn");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, signup, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
