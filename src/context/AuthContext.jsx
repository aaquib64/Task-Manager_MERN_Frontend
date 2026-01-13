import { createContext, useState } from "react";
import axios from "../api/axios";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    const res = await axios.post("/auth/login", { email, password });
    localStorage.setItem("token", res.data.token);
    fetchProfile();
  };

  const register = async (name, email, password) => {
    await axios.post("/auth/register", { name, email, password });
  };

  const fetchProfile = async () => {
    const res = await axios.get("/users/profile");
    setUser(res.data);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
