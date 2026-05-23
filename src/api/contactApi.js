// src/api/contactApi.js
import axiosInstance from "./axiosInstance.js";

export const submitContactForm = (data) => axiosInstance.post("/contact", data);
export const getAllMessages = () => axiosInstance.get("/contact");
export const getMessageById = (id) => axiosInstance.get(`/contact/${id}`);
export const markMessageRead = (id) => axiosInstance.patch(`/contact/${id}/read`);
export const deleteMessage = (id) => axiosInstance.delete(`/contact/${id}`);
