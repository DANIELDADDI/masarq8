
import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api/v1"; // adjust if deployed

export const getFeaturedJobs = async () => {
      const response = await axios.get(`${API_BASE_URL}/jobs/featured/top`);
      return response.data;
};



export const getPublishedJobs = async () => {
      const response = await axios.get(`${API_BASE_URL}/jobs`);
      return response.data.data.data; // jobs array
};

export const getJobById = async (id) => {
      const response = await axios.get(`${API_BASE_URL}/jobs/${id}`);
      return response.data.data; // single job object
};
