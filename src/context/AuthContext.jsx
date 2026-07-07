import { createContext, useContext, useEffect, useState } from "react";
import { DEFAULT_USERS } from "../data/seed";

const AuthContext = createContext(null);

function loadUsers() {
  const raw = localStorage.getItem("sams_users");
  if (raw) return JSON.parse(raw);
  localStorage.setItem("sams_users", JSON.stringify(DEFAULT_USERS));
  return DEFAULT_USERS;
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(loadUsers);
  const [currentUser, setCurrentUser] = useState(() => {
    const raw = localStorage.getItem("sams_session");
    return raw ? JSON.parse(raw) : null;
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("sams_session", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("sams_session");
    }
  }, [currentUser]);

  const persistUsers = (next) => {
    setUsers(next);
    localStorage.setItem("sams_users", JSON.stringify(next));
  };

  const login = (email, password) => {
    const match = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!match) {
      setError("Email or password is incorrect.");
      return false;
    }
    setError("");
    setCurrentUser(match);
    return true;
  };

  const register = ({ name, email, phone, password, role, department }) => {
    const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (exists) {
      setError("An account with this email already exists.");
      return false;
    }
    const isFirstUser = users.length === 0;
    const newUser = {
      id: `u-${Date.now()}`,
      name,
      email: email.trim(),
      phone,
      password,
      role: isFirstUser ? "Super Admin" : role,
      department,
    };
    const next = [...users, newUser];
    persistUsers(next);
    setError("");
    setCurrentUser(newUser);
    return true;
  };

  const logout = () => setCurrentUser(null);

  return (
    <AuthContext.Provider value={{ currentUser, users, login, register, logout, error, setError }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
