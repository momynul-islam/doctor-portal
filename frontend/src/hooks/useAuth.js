import { useContext } from "react";
import { AuthContext } from "../utils/constants";

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return {
    ...context,
    isAuthenticated: !!context.user,
    isAdmin: context.user?.role === "admin",
  };
};
