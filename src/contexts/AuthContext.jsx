import React, { useState, useEffect } from "react";
import { AuthContext } from "./AuthContextValue";

export const AuthProvider = ({ children }) => {
  const [mockUsers, setMockUsers] = useState(() => {
    const saved = localStorage.getItem("mockUsers");
    if (saved) return JSON.parse(saved);

    const initialUsers = {
      "admin@test.com": {
        uid: "admin1",
        email: "admin@test.com",
        name: "Admin User",
        role: "admin",
        password: "admin123",
      },
      "employee@test.com": {
        uid: "emp1",
        email: "employee@test.com",
        name: "John Employee",
        role: "employee",
        password: "emp123",
      },
    };

    localStorage.setItem("mockUsers", JSON.stringify(initialUsers));
    return initialUsers;
  });

  // Load user WITHOUT an effect (best practice)
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  const [loading] = useState(false);

  // Update users storage whenever mockUsers changes
  useEffect(() => {
    localStorage.setItem("mockUsers", JSON.stringify(mockUsers));
  }, [mockUsers]);

  const signup = async (email, password, name, role = "employee") => {
    if (mockUsers[email]) {
      throw new Error("User already exists");
    }

    const newUser = {
      uid: "user_" + Date.now(),
      email,
      name,
      role,
      password,
    };

    const updatedUsers = { ...mockUsers, [email]: newUser };
    setMockUsers(updatedUsers);

    const userWithoutPassword = { ...newUser };
    delete userWithoutPassword.password;

    setUser(userWithoutPassword);
    localStorage.setItem("user", JSON.stringify(userWithoutPassword));

    return userWithoutPassword;
  };

  const login = async (email, password) => {
    const foundUser = mockUsers[email];

    if (!foundUser || foundUser.password !== password) {
      throw new Error("Invalid email or password");
    }

    const userWithoutPassword = { ...foundUser };
    delete userWithoutPassword.password;

    setUser(userWithoutPassword);
    localStorage.setItem("user", JSON.stringify(userWithoutPassword));

    return userWithoutPassword;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Note: `useAuth` hook was moved to `src/hooks/useAuth.jsx` to keep
// this file exporting only the context and provider. Import the hook
// with: `import { useAuth } from '../hooks/useAuth'` (adjust path as needed).
