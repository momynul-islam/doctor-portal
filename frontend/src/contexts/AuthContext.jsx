import { useEffect, useState } from "react";

import toast from "react-hot-toast";

import {
  login as loginApi,
  logout as logoutApi,
  getCurrentUser,
} from "../services/apiAuth";
import { AuthContext } from "../utils/constants";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const res = await getCurrentUser();
        setUser(res.data);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = async (credentials) => {
    try {
      const res = await loginApi(credentials);
      setUser(res.data);
      toast.success("Logged in successfully!");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Login failed!");
      throw err;
    }
  };

  const logout = async () => {
    try {
      await logoutApi();
      setUser(null);
      toast.success("Logged out successfully!");
    } catch {
      toast.error("Logout failed!");
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
