// src/api/applicationsApi.js
import axiosInstance from "./axiosInstance.js";

export const applyForJob = (jobId, data) => axiosInstance.post(`/applications/job/${jobId}`, data);
export const getMyApplications = () => axiosInstance.get("/applications/my-applications");
export const withdrawApplication = (id) => axiosInstance.delete(`/applications/${id}/withdraw`);
export const getApplicationById = (id) => axiosInstance.get(`/applications/${id}`);
export const getJobApplications = (jobId) => axiosInstance.get(`/applications/job/${jobId}/applications`);
export const updateApplicationStatus = (id, data) => axiosInstance.put(`/applications/${id}/status`, data);
export const shortlistApplication = (id) => axiosInstance.patch(`/applications/${id}/shortlist`);
export const scheduleInterview = (id) => axiosInstance.patch(`/applications/${id}/interview`);
export const makeOffer = (id) => axiosInstance.patch(`/applications/${id}/offer`);
export const rejectApplication = (id) => axiosInstance.patch(`/applications/${id}/reject`);
