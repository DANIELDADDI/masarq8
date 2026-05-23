// // src/api/jobsApi.js
// import API from '../config/axios';

// export const jobsApi = {
//       // Get all published jobs (PUBLIC)
//       getAllJobs: async (page = 1, limit = 10, filters = {}) => {
//             try {
//                   const params = { page, limit, ...filters };
//                   const response = await API.get('/jobs', { params });
//                   return response.data.data;
//             } catch (error) {
//                   throw {
//                         success: false,
//                         message: error.response?.data?.message || 'Failed to fetch jobs'
//                   };
//             }
//       },

//       // Search jobs (PUBLIC)
//       searchJobs: async (searchTerm, page = 1, limit = 10) => {
//             try {
//                   const response = await API.get('/jobs/search', {
//                         params: { q: searchTerm, page, limit }
//                   });
//                   return response.data.data;
//             } catch (error) {
//                   throw {
//                         success: false,
//                         message: error.response?.data?.message || 'Failed to search jobs'
//                   };
//             }
//       },

//       // Get specific job (PUBLIC)
//       getJobById: async (jobId) => {
//             try {
//                   const response = await API.get(`/jobs/${jobId}`);
//                   return response.data.data;
//             } catch (error) {
//                   throw {
//                         success: false,
//                         message: error.response?.data?.message || 'Failed to fetch job'
//                   };
//             }
//       },

//       // ==================== FEATURED JOBS (PUBLIC) ====================

//       // Get all featured jobs (PUBLIC)
//       getFeaturedJobs: async (page = 1, limit = 10) => {
//             try {
//                   const response = await API.get('/jobs/featured', {
//                         params: { page, limit }
//                   });
//                   return response.data.data;
//             } catch (error) {
//                   throw {
//                         success: false,
//                         message: error.response?.data?.message || 'Failed to fetch featured jobs'
//                   };
//             }
//       },

//       // Get top featured jobs (PUBLIC)
//       getTopFeaturedJobs: async (limit = 5) => {
//             try {
//                   const response = await API.get('/jobs/featured/top', {
//                         params: { limit }
//                   });
//                   return response.data.data;
//             } catch (error) {
//                   throw {
//                         success: false,
//                         message: error.response?.data?.message || 'Failed to fetch top featured jobs'
//                   };
//             }
//       },

//       // Get featured jobs by category (PUBLIC)
//       getFeaturedJobsByCategory: async (categoryId, page = 1, limit = 10) => {
//             try {
//                   const response = await API.get(`/jobs/featured/category/${categoryId}`, {
//                         params: { page, limit }
//                   });
//                   return response.data.data;
//             } catch (error) {
//                   throw {
//                         success: false,
//                         message: error.response?.data?.message || 'Failed to fetch featured jobs'
//                   };
//             }
//       },

//       // Get featured jobs by location (PUBLIC)
//       getFeaturedJobsByLocation: async (location, page = 1, limit = 10) => {
//             try {
//                   const response = await API.get(`/jobs/featured/location/${encodeURIComponent(location)}`, {
//                         params: { page, limit }
//                   });
//                   return response.data.data;
//             } catch (error) {
//                   throw {
//                         success: false,
//                         message: error.response?.data?.message || 'Failed to fetch featured jobs'
//                   };
//             }
//       },

//       // Search featured jobs (PUBLIC)
//       searchFeaturedJobs: async (searchTerm, page = 1, limit = 10) => {
//             try {
//                   const response = await API.get('/jobs/featured/search', {
//                         params: { q: searchTerm, page, limit }
//                   });
//                   return response.data.data;
//             } catch (error) {
//                   throw {
//                         success: false,
//                         message: error.response?.data?.message || 'Failed to search featured jobs'
//                   };
//             }
//       },

//       // ==================== EMPLOYER JOBS (PROTECTED) ====================

//       // Create job (PROTECTED)
//       createJob: async (jobData) => {
//             try {
//                   const response = await API.post('/jobs', jobData);

//                   return {
//                         success: true,
//                         message: response.data.message,
//                         data: response.data.data
//                   };
//             } catch (error) {
//                   throw {
//                         success: false,
//                         message: error.response?.data?.message || 'Failed to create job',
//                         errors: error.response?.data?.errors
//                   };
//             }
//       },

//       // Get my jobs (PROTECTED - Employer)
//       getMyJobs: async (page = 1, limit = 10) => {
//             try {
//                   const response = await API.get('/jobs/employer/my-jobs', {
//                         params: { page, limit }
//                   });
//                   return response.data.data;
//             } catch (error) {
//                   throw {
//                         success: false,
//                         message: error.response?.data?.message || 'Failed to fetch your jobs'
//                   };
//             }
//       },

//       // Update job (PROTECTED)
//       updateJob: async (jobId, jobData) => {
//             try {
//                   const response = await API.put(`/jobs/${jobId}`, jobData);

//                   return {
//                         success: true,
//                         message: response.data.message,
//                         data: response.data.data
//                   };
//             } catch (error) {
//                   throw {
//                         success: false,
//                         message: error.response?.data?.message || 'Failed to update job',
//                         errors: error.response?.data?.errors
//                   };
//             }
//       },

//       // Delete job (PROTECTED)
//       deleteJob: async (jobId) => {
//             try {
//                   const response = await API.delete(`/jobs/${jobId}`);

//                   return {
//                         success: true,
//                         message: response.data.message
//                   };
//             } catch (error) {
//                   throw {
//                         success: false,
//                         message: error.response?.data?.message || 'Failed to delete job'
//                   };
//             }
//       },

//       // Publish job (PROTECTED)
//       publishJob: async (jobId) => {
//             try {
//                   const response = await API.patch(`/jobs/${jobId}/publish`);

//                   return {
//                         success: true,
//                         message: response.data.message,
//                         data: response.data.data
//                   };
//             } catch (error) {
//                   throw {
//                         success: false,
//                         message: error.response?.data?.message || 'Failed to publish job'
//                   };
//             }
//       },

//       // Close job (PROTECTED)
//       closeJob: async (jobId) => {
//             try {
//                   const response = await API.patch(`/jobs/${jobId}/close`);

//                   return {
//                         success: true,
//                         message: response.data.message,
//                         data: response.data.data
//                   };
//             } catch (error) {
//                   throw {
//                         success: false,
//                         message: error.response?.data?.message || 'Failed to close job'
//                   };
//             }
//       },

//       // Feature job (PROTECTED)
//       featureJob: async (jobId, durationDays = 30) => {
//             try {
//                   const response = await API.patch(`/jobs/${jobId}/feature`, {
//                         durationDays
//                   });

//                   return {
//                         success: true,
//                         message: response.data.message,
//                         data: response.data.data
//                   };
//             } catch (error) {
//                   throw {
//                         success: false,
//                         message: error.response?.data?.message || 'Failed to feature job'
//                   };
//             }
//       }
// };

// export default jobsApi;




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
      searchJobs: async (keyword, page = 1, limit = 10) => {
            try {
                  const response = await axios.get(`${BASE_URL}/search`, {
                        params: { keyword, page, limit }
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