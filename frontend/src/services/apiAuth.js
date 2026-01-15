import apiClient from "./apiClient";

export const login = async (data) => {
  const res = await apiClient.post("/auth/login", data);
  return res.data;
};

export const logout = async () => {
  const res = await apiClient.get("/auth/logout");
  return res.data;
};

export const getCurrentUser = async () => {
  const res = await apiClient.get("/auth/getCurrentUser");
  return res.data;
};

export const updateMyPassword = async (data) => {
  const res = await apiClient.patch("/auth/updateMyPassword", data);
  return res.data;
};

export const updateMe = async (data) => {
  const res = await apiClient.patch("/auth/updateMe", data);
  return res.data;
};
