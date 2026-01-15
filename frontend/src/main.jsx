import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { Toaster } from "react-hot-toast";

import "./index.css";
import App from "./App.jsx";
import AuthProvider from "./contexts/AuthContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <App />
      <Toaster />
      <Toaster
        position="top-center"
        gutter={12}
        containerStyle={{ margin: "8px" }}
      />
    </AuthProvider>
  </StrictMode>
);
