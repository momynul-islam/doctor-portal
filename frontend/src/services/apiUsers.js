import apiClient from "./apiClient";

export const getUsers = async () => {
  const res = await apiClient.get("/users");
  return res.data;
};

export const getUser = async (userId) => {
  const res = await apiClient.get(`/users/${userId}`);
  return res.data;
};

export const createUser = async (data) => {
  const res = await apiClient.post("/users", data, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.data;
};

export const updateUser = async (userId, data) => {
  const res = await apiClient.patch(`/users/${userId}`, data, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.data;
};

export const deleteUser = async (userId) => {
  const res = await apiClient.delete(`/users/${userId}`);
  return res.data;
};
