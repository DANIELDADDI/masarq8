




// frontend/src/api/jobsApi.js
import axios from '../config/axios';

const BASE_URL = '/jobs';

const jobsApi = {
      /**
       * Get all jobs with optional filters
       */
      getAllJobs: async (filters = {}, page = 1, limit = 10) => {
            try {
                  const queryParams = new URLSearchParams({
                        page,
                        limit,
                        ...filters
                  });
                  const response = await axios.get(`${BASE_URL}?${queryParams}`);
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch jobs');
            }
      },

      /**
       * Search jobs by keyword
       */
      searchJobs: async (keyword = '', page = 1, limit = 10) => {
            try {
                  if (!keyword?.trim()) {
                        return jobsApi.getAllJobs({}, page, limit);
                  }

                  const response = await axios.get(`${BASE_URL}/search`, {
                        params: { q: keyword, page, limit }
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to search jobs');
            }
      },

      /**
       * Get job by ID
       */
      getJobById: async (jobId) => {
            try {
                  const response = await axios.get(`${BASE_URL}/${jobId}`);
                  return response.data.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch job');
            }
      },

      /**
       * Create a new job (requires authentication)
       */
      createJob: async (jobData) => {
            try {
                  const response = await axios.post(BASE_URL, jobData);
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to create job');
            }
      },

      /**
       * Update an existing job (requires authentication)
       */
      updateJob: async (jobId, jobData) => {
            try {
                  const response = await axios.put(`${BASE_URL}/${jobId}`, jobData);
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to update job');
            }
      },

      /**
       * Delete a job (requires authentication)
       */
      deleteJob: async (jobId) => {
            try {
                  const response = await axios.delete(`${BASE_URL}/${jobId}`);
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to delete job');
            }
      },

      /**
       * Publish/activate a job
       */
      publishJob: async (jobId) => {
            try {
                  const response = await axios.patch(`${BASE_URL}/${jobId}/publish`);
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to publish job');
            }
      },

      /**
       * Close a job (stop accepting applications)
       */
      closeJob: async (jobId) => {
            try {
                  const response = await axios.patch(`${BASE_URL}/${jobId}/close`);
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to close job');
            }
      },

      /**
       * Feature a job (make it stand out)
       */
      featureJob: async (jobId) => {
            try {
                  const response = await axios.patch(`${BASE_URL}/${jobId}/feature`);
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to feature job');
            }
      },

      /**
       * Get employer's jobs
       */
      getEmployerJobs: async (page = 1, limit = 10) => {
            try {
                  const response = await axios.get(`${BASE_URL}/employer/my-jobs`, {
                        params: { page, limit }
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch your jobs');
            }
      },

      /**
       * Get featured jobs
       */
      getFeaturedJobs: async (limit = 10) => {
            try {
                  const response = await axios.get(`${BASE_URL}/featured`, {
                        params: { limit }
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch featured jobs');
            }
      },

      /**
       * Get top featured jobs
       */
      getTopFeaturedJobs: async (limit = 5) => {
            try {
                  const response = await axios.get(`${BASE_URL}/featured/top`, {
                        params: { limit }
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch top jobs');
            }
      },

      /**
       * Get featured jobs by category
       */
      getFeaturedJobsByCategory: async (categoryId, limit = 10) => {
            try {
                  const response = await axios.get(`${BASE_URL}/featured/category/${categoryId}`, {
                        params: { limit }
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch jobs by category');
            }
      },

      /**
       * Get featured jobs by location
       */
      getFeaturedJobsByLocation: async (location, limit = 10) => {
            try {
                  const response = await axios.get(`${BASE_URL}/featured/location/${location}`, {
                        params: { limit }
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch jobs by location');
            }
      },

      /**
       * Search featured jobs
       */
      searchFeaturedJobs: async (keyword, limit = 10) => {
            try {
                  const response = await axios.get(`${BASE_URL}/featured/search`, {
                        params: { keyword, limit }
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to search featured jobs');
            }
      }
};

export default jobsApi;