// src/api/authApi.js
import axiosInstance from "./axiosInstance.js";

export const register = (data) => axiosInstance.post("/auth/register", data);
export const login = (data) => axiosInstance.post("/auth/login", data);
export const getProfile = () => axiosInstance.get("/auth/profile");
export const updateProfile = (data) => axiosInstance.put("/auth/profile", data);
export const changePassword = (data) => axiosInstance.put("/auth/change-password", data);
