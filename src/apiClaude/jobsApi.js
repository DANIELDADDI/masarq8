
// // frontend/src/api/jobsApi.js
// import axios from '../config/axios';

// const BASE_URL = '/jobs';

// const jobsApi = {
//       /**
//        * Get all jobs with optional filters
//        */
//       getAllJobs: async (filters = {}, page = 1, limit = 10) => {
//             try {
//                   const queryParams = new URLSearchParams({
//                         page,
//                         limit,
//                         ...filters
//                   });
//                   const response = await axios.get(`${BASE_URL}?${queryParams}`);
//                   return response.data;
//             } catch (error) {
//                   throw new Error(error.response?.data?.message || 'Failed to fetch jobs');
//             }
//       },

//       /**
//        * Search jobs by keyword
//        */
//       searchJobs: async (keyword = '', page = 1, limit = 10) => {
//             try {
//                   if (!keyword?.trim()) {
//                         return jobsApi.getAllJobs({}, page, limit);
//                   }

//                   const response = await axios.get(`${BASE_URL}/search`, {
//                         params: { q: keyword, page, limit }
//                   });
//                   return response.data;
//             } catch (error) {
//                   throw new Error(error.response?.data?.message || 'Failed to search jobs');
//             }
//       },

//       /**
//        * Get job by ID
//        */
//       getJobById: async (jobId) => {
//             try {
//                   const response = await axios.get(`${BASE_URL}/${jobId}`);
//                   return response.data.data;
//             } catch (error) {
//                   throw new Error(error.response?.data?.message || 'Failed to fetch job');
//             }
//       },

//       /**
//        * Create a new job (requires authentication)
//        */
//       createJob: async (jobData) => {
//             try {
//                   const response = await axios.post(BASE_URL, jobData);
//                   return response.data;
//             } catch (error) {
//                   throw new Error(error.response?.data?.message || 'Failed to create job');
//             }
//       },

//       /**
//        * Update an existing job (requires authentication)
//        */
//       updateJob: async (jobId, jobData) => {
//             try {
//                   const response = await axios.put(`${BASE_URL}/${jobId}`, jobData);
//                   return response.data;
//             } catch (error) {
//                   throw new Error(error.response?.data?.message || 'Failed to update job');
//             }
//       },

//       /**
//        * Delete a job (requires authentication)
//        */
//       deleteJob: async (jobId) => {
//             try {
//                   const response = await axios.delete(`${BASE_URL}/${jobId}`);
//                   return response.data;
//             } catch (error) {
//                   throw new Error(error.response?.data?.message || 'Failed to delete job');
//             }
//       },

//       /**
//        * Publish/activate a job
//        */
//       publishJob: async (jobId) => {
//             try {
//                   const response = await axios.patch(`${BASE_URL}/${jobId}/publish`);
//                   return response.data;
//             } catch (error) {
//                   throw new Error(error.response?.data?.message || 'Failed to publish job');
//             }
//       },

//       /**
//        * Close a job (stop accepting applications)
//        */
//       closeJob: async (jobId) => {
//             try {
//                   const response = await axios.patch(`${BASE_URL}/${jobId}/close`);
//                   return response.data;
//             } catch (error) {
//                   throw new Error(error.response?.data?.message || 'Failed to close job');
//             }
//       },

//       /**
//        * Feature a job (make it stand out)
//        */
//       featureJob: async (jobId) => {
//             try {
//                   const response = await axios.patch(`${BASE_URL}/${jobId}/feature`);
//                   return response.data;
//             } catch (error) {
//                   throw new Error(error.response?.data?.message || 'Failed to feature job');
//             }
//       },

//       /**
//        * Get employer's jobs
//        */
//       getEmployerJobs: async (page = 1, limit = 10) => {
//             try {
//                   const response = await axios.get(`${BASE_URL}/employer/my-jobs`, {
//                         params: { page, limit }
//                   });
//                   return response.data;
//             } catch (error) {
//                   throw new Error(error.response?.data?.message || 'Failed to fetch your jobs');
//             }
//       },

//       /**
//        * Get featured jobs
//        */
//       getFeaturedJobs: async (limit = 10) => {
//             try {
//                   const response = await axios.get(`${BASE_URL}/featured`, {
//                         params: { limit }
//                   });
//                   return response.data;
//             } catch (error) {
//                   throw new Error(error.response?.data?.message || 'Failed to fetch featured jobs');
//             }
//       },

//       /**
//        * Get top featured jobs
//        */
//       getTopFeaturedJobs: async (limit = 5) => {
//             try {
//                   const response = await axios.get(`${BASE_URL}/featured/top`, {
//                         params: { limit }
//                   });
//                   return response.data;
//             } catch (error) {
//                   throw new Error(error.response?.data?.message || 'Failed to fetch top jobs');
//             }
//       },

//       /**
//        * Get featured jobs by category
//        */
//       getFeaturedJobsByCategory: async (categoryId, limit = 10) => {
//             try {
//                   const response = await axios.get(`${BASE_URL}/featured/category/${categoryId}`, {
//                         params: { limit }
//                   });
//                   return response.data;
//             } catch (error) {
//                   throw new Error(error.response?.data?.message || 'Failed to fetch jobs by category');
//             }
//       },

//       /**
//        * Get featured jobs by location
//        */
//       getFeaturedJobsByLocation: async (location, limit = 10) => {
//             try {
//                   const response = await axios.get(`${BASE_URL}/featured/location/${location}`, {
//                         params: { limit }
//                   });
//                   return response.data;
//             } catch (error) {
//                   throw new Error(error.response?.data?.message || 'Failed to fetch jobs by location');
//             }
//       },

//       /**
//        * Search featured jobs
//        */
//       searchFeaturedJobs: async (keyword, limit = 10) => {
//             try {
//                   const response = await axios.get(`${BASE_URL}/featured/search`, {
//                         params: { keyword, limit }
//                   });
//                   return response.data;
//             } catch (error) {
//                   throw new Error(error.response?.data?.message || 'Failed to search featured jobs');
//             }
//       }
// };

// export default jobsApi;



// frontend/src/api/jobsApi.js - COMPLETE VERSION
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
       * Get all published jobs (public)
       */
      getPublishedJobs: async (page = 1, limit = 10) => {
            try {
                  const response = await axios.get(`${BASE_URL}`, {
                        params: { page, limit, status: 'active' }
                  });
                  return response.data.data || [];
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch published jobs');
            }
      },

      /**
       * Search jobs (public)
       */
      searchJobs: async (keyword = '', params = {}) => {
            try {
                  const response = await axios.get(`${BASE_URL}/search`, {
                        params: { keyword, ...params }
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to search jobs');
            }
      },

      /**
       * Get featured jobs (public)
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
       * Get featured jobs by category
       */
      getFeaturedJobsByCategory: async (categoryId, limit = 10) => {
            try {
                  const response = await axios.get(`${BASE_URL}/featured/category/${categoryId}`, {
                        params: { limit }
                  });
                  return response.data.data || [];
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch featured jobs by category');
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
                  return response.data.data || [];
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch featured jobs by location');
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
                  return response.data.data || [];
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch top featured jobs');
            }
      },

      /**
       * Get job by ID (public)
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
       * ⭐ GET MY JOBS (Employer - for dashboard) ⭐
       */
      getMyJobs: async (page = 1, limit = 10) => {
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
       * Get all employer jobs
       */
      getEmployerJobs: async (page = 1, limit = 10) => {
            try {
                  const response = await axios.get(`${BASE_URL}/employer/my-jobs`, {
                        params: { page, limit }
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch employer jobs');
            }
      },

      /**
       * Get employer's featured jobs
       */
      getEmployerFeaturedJobs: async () => {
            try {
                  const response = await axios.get(`${BASE_URL}/employer/featured`);
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch featured jobs');
            }
      },

      /**
       * Create a new job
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
       * Update job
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
       * Delete job (soft delete)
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
       * Publish/Activate job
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
       * Close job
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
       * Feature a job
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
       * Remove featured status
       */
      removeFeatured: async (jobId) => {
            try {
                  const response = await axios.patch(`${BASE_URL}/${jobId}/unfeature`);
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to remove featured');
            }
      },

      /**
       * Get job statistics (for dashboard)
       */
      getJobStats: async () => {
            try {
                  const response = await axios.get(`${BASE_URL}/stats`);
                  return response.data.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch statistics');
            }
      },

      /**
       * Get job applications count
       */
      getJobApplicationsCount: async (jobId) => {
            try {
                  const response = await axios.get(`${BASE_URL}/${jobId}/applications/count`);
                  return response.data.data.count;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch applications count');
            }
      },

      /**
       * Get all job categories
       */
      getCategories: async () => {
            try {
                  const response = await axios.get('/categories');
                  return response.data.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch categories');
            }
      },

      /**
       * Export jobs as CSV (admin)
       */
      exportJobs: async (format = 'csv') => {
            try {
                  const response = await axios.get(`${BASE_URL}/export`, {
                        params: { format },
                        responseType: format === 'csv' ? 'blob' : 'json'
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to export jobs');
            }
      },

      /**
       * Search jobs with advanced filters
       */
      searchAdvanced: async (filters = {}) => {
            try {
                  const response = await axios.get(`${BASE_URL}/search`, {
                        params: filters
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to search jobs');
            }
      },

      /**
       * Get trending jobs
       */
      getTrendingJobs: async (limit = 10) => {
            try {
                  const response = await axios.get(`${BASE_URL}/trending`, {
                        params: { limit }
                  });
                  return response.data.data || [];
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch trending jobs');
            }
      }
};

export default jobsApi;