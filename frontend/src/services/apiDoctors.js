import apiClient from "./apiClient";

export const getDoctors = async (params) => {
  const res = await apiClient.get("/doctors", { params });
  return res.data;
};

export const getDoctor = async (id) => {
  const res = await apiClient.get(`/doctors/${id}`);
  return res.data;
};

export const createDoctor = async (data) => {
  const res = await apiClient.post("/doctors", data, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.data;
};

export const updateDoctor = async (id, data) => {
  const res = await apiClient.patch(`/doctors/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

export const deleteDoctor = async (id) => {
  const res = await apiClient.delete(`/doctors/${id}`);
  return res.data;
};
