// frontend/src/api/applicationsApi.js
import axios from '../config/axios';
const BASE_URL = '/applications';

const applicationsApi = {
      /**
       * Get all applications (admin/employer)
       */
      getAllApplications: async (page = 1, limit = 10, filters = {}) => {
            try {
                  const params = new URLSearchParams({
                        page,
                        limit,
                        ...filters
                  });
                  const response = await axios.get(`${BASE_URL}?${params}`);
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch applications');
            }
      },

      /**
       * Get application by ID
       */
      getApplicationById: async (applicationId) => {
            try {
                  const response = await axios.get(`${BASE_URL}/${applicationId}`);
                  return response.data.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch application');
            }
      },

      /**
       * Get applications for a specific job
       */
      getJobApplications: async (jobId, page = 1, limit = 10) => {
            try {
                  const response = await axios.get(`${BASE_URL}`, {
                        params: { job_id: jobId, page, limit }
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch applications');
            }
      },

      /**
       * Get user's applications (jobseeker)
       */
      getMyApplications: async (page = 1, limit = 10) => {
            try {
                  const response = await axios.get(`${BASE_URL}/user/my-applications`, {
                        params: { page, limit }
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch your applications');
            }
      },

      /**
       * Apply for a job
       */
      applyForJob: async (jobId, applicationData) => {
            try {
                  const response = await axios.post(BASE_URL, {
                        job_id: jobId,
                        ...applicationData
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to submit application');
            }
      },

      /**
       * Update application status (employer/admin)
       */
      updateApplicationStatus: async (applicationId, status) => {
            try {
                  const response = await axios.patch(`${BASE_URL}/${applicationId}/status`, {
                        status
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to update application status');
            }
      },

      /**
       * Reject application
       */
      rejectApplication: async (applicationId, rejectionReason = '') => {
            try {
                  const response = await axios.patch(`${BASE_URL}/${applicationId}/reject`, {
                        rejection_reason: rejectionReason
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to reject application');
            }
      },

      /**
       * Shortlist application
       */
      shortlistApplication: async (applicationId) => {
            try {
                  const response = await axios.patch(`${BASE_URL}/${applicationId}/shortlist`);
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to shortlist application');
            }
      },

      /**
       * Withdraw application (jobseeker)
       */
      withdrawApplication: async (applicationId) => {
            try {
                  const response = await axios.patch(`${BASE_URL}/${applicationId}/withdraw`);
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to withdraw application');
            }
      },

      /**
       * Get applications for employer's jobs
       */
      getEmployerApplications: async (page = 1, limit = 10) => {
            try {
                  const response = await axios.get(`${BASE_URL}/employer/applications`, {
                        params: { page, limit }
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch applications');
            }
      },

      /**
       * Get application statistics
       */
      getApplicationStats: async () => {
            try {
                  const response = await axios.get(`${BASE_URL}/stats`);
                  return response.data.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch statistics');
            }
      },

      /**
       * Get application by job and user (check if already applied)
       */
      checkApplicationExists: async (jobId) => {
            try {
                  const response = await axios.get(`${BASE_URL}/check/${jobId}`);
                  return response.data.data;
            } catch (error) {
                  // 404 means not applied yet (expected)
                  if (error.response?.status === 404) {
                        return null;
                  }
                  throw new Error(error.response?.data?.message || 'Error checking application');
            }
      },

      /**
       * Export applications (admin)
       */
      exportApplications: async (format = 'csv') => {
            try {
                  const response = await axios.get(`${BASE_URL}/export`, {
                        params: { format },
                        responseType: format === 'csv' ? 'blob' : 'json'
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to export applications');
            }
      }
};

export default applicationsApi;