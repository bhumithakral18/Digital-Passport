import { createContext, useContext, useMemo, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("dp_user")); }
    catch { return null; }
  });

  // Demo login works without a backend. Replace with the real /auth/login API.
  async function login({ email, password, role }) {
    try {
      const response = await api.post("/auth/login", { email, password });
      const data = response.data;
      localStorage.setItem("dp_token", data.token);
      localStorage.setItem("dp_user", JSON.stringify(data.user));
      setUser(data.user);
      return data.user;
    } catch (error) {
      if (import.meta.env.VITE_API_URL && error.response) throw error;
      const demoUser = {
        id: "demo-" + role,
        name: email?.split("@")[0] || "Demo User",
        email: email || "demo@digitalpassport.in",
        role
      };
      localStorage.setItem("dp_token", "demo-token");
      localStorage.setItem("dp_user", JSON.stringify(demoUser));
      setUser(demoUser);
      return demoUser;
    }
  }

  function logout() {
    localStorage.removeItem("dp_token");
    localStorage.removeItem("dp_user");
    setUser(null);
  }

  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
