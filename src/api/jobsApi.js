// src/api/jobsApi.js
import axiosInstance from "./axiosInstance.js";

export const getJobs = (params) => axiosInstance.get("/jobs", { params });
export const searchJobs = (keyword) => axiosInstance.get(`/jobs/search?q=${keyword}`);
export const getJobById = (id) => axiosInstance.get(`/jobs/${id}`);
export const createJob = (data) => axiosInstance.post("/jobs", data);
export const getEmployerJobs = () => axiosInstance.get("/jobs/employer/my-jobs");
export const updateJob = (id, data) => axiosInstance.put(`/jobs/${id}`, data);
export const deleteJob = (id) => axiosInstance.delete(`/jobs/${id}`);
export const publishJob = (id) => axiosInstance.patch(`/jobs/${id}/publish`);
export const closeJob = (id) => axiosInstance.patch(`/jobs/${id}/close`);

// Featured jobs
export const getFeaturedJobs = () => axiosInstance.get("/jobs/featured");
export const getTopFeaturedJobs = () => axiosInstance.get("/jobs/featured/top");
export const getFeaturedJobsByCategory = (id) => axiosInstance.get(`/jobs/featured/category/${id}`);
export const getFeaturedJobsByLocation = (loc) => axiosInstance.get(`/jobs/featured/location/${loc}`);
export const searchFeaturedJobs = (keyword) => axiosInstance.get(`/jobs/featured/search?q=${keyword}`);
