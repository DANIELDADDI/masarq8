// src/api/adminApi.js
import API from '../config/axios';

export const adminApi = {
      // ==================== DASHBOARD & ANALYTICS ====================

      // Get dashboard statistics
      getDashboardStats: async () => {
            try {
                  const response = await API.get('/admin/dashboard/stats');
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch stats'
                  };
            }
      },

      // Get analytics data
      getAnalytics: async (period = '30d') => {
            try {
                  const response = await API.get('/admin/analytics', {
                        params: { period }
                  });
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch analytics'
                  };
            }
      },

      // Get revenue analytics
      getRevenueAnalytics: async (period = '30d') => {
            try {
                  const response = await API.get('/admin/analytics/revenue', {
                        params: { period }
                  });
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch revenue'
                  };
            }
      },

      // ==================== JOBS MANAGEMENT ====================

      // Get all jobs
      getAllJobs: async (page = 1, limit = 10, filters = {}) => {
            try {
                  const response = await API.get('/admin/jobs', {
                        params: { page, limit, ...filters }
                  });
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch jobs'
                  };
            }
      },

      // Create job as admin
      createJob: async (jobData) => {
            try {
                  const response = await API.post('/admin/jobs', jobData);
                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to create job',
                        errors: error.response?.data?.errors
                  };
            }
      },

      // Update job
      updateJob: async (jobId, jobData) => {
            try {
                  const response = await API.put(`/admin/jobs/${jobId}`, jobData);
                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to update job'
                  };
            }
      },

      // Delete job
      deleteJob: async (jobId) => {
            try {
                  const response = await API.delete(`/admin/jobs/${jobId}`);
                  return {
                        success: true,
                        message: response.data.message
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to delete job'
                  };
            }
      },

      // Publish/unpublish job
      toggleJobStatus: async (jobId, status) => {
            try {
                  const response = await API.patch(`/admin/jobs/${jobId}/status`, { status });
                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to update status'
                  };
            }
      },

      // ==================== USERS MANAGEMENT ====================

      // Get all users
      getAllUsers: async (page = 1, limit = 10, filters = {}) => {
            try {
                  const response = await API.get('/admin/users', {
                        params: { page, limit, ...filters }
                  });
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch users'
                  };
            }
      },

      // Get user details
      getUserDetails: async (userId) => {
            try {
                  const response = await API.get(`/admin/users/${userId}`);
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch user'
                  };
            }
      },

      // Update user
      updateUser: async (userId, userData) => {
            try {
                  const response = await API.put(`/admin/users/${userId}`, userData);
                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to update user'
                  };
            }
      },

      // Deactivate user
      deactivateUser: async (userId) => {
            try {
                  const response = await API.patch(`/admin/users/${userId}/deactivate`);
                  return {
                        success: true,
                        message: response.data.message
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to deactivate user'
                  };
            }
      },

      // ==================== COMPANIES MANAGEMENT ====================

      // Get all companies
      getAllCompanies: async (page = 1, limit = 10, filters = {}) => {
            try {
                  const response = await API.get('/admin/companies', {
                        params: { page, limit, ...filters }
                  });
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch companies'
                  };
            }
      },

      // Create company as admin
      createCompany: async (companyData) => {
            try {
                  const response = await API.post('/admin/companies', companyData);
                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to create company',
                        errors: error.response?.data?.errors
                  };
            }
      },

      // Update company
      updateCompany: async (companyId, companyData) => {
            try {
                  const response = await API.put(`/admin/companies/${companyId}`, companyData);
                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to update company'
                  };
            }
      },

      // Verify company
      verifyCompany: async (companyId) => {
            try {
                  const response = await API.patch(`/admin/companies/${companyId}/verify`);
                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to verify company'
                  };
            }
      },

      // ==================== PAYMENTS MANAGEMENT ====================

      // Get all transactions
      getAllTransactions: async (page = 1, limit = 10, filters = {}) => {
            try {
                  const response = await API.get('/admin/transactions', {
                        params: { page, limit, ...filters }
                  });
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch transactions'
                  };
            }
      },

      // Get subscription payments
      getSubscriptionPayments: async (page = 1, limit = 10) => {
            try {
                  const response = await API.get('/admin/subscriptions/payments', {
                        params: { page, limit }
                  });
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch payments'
                  };
            }
      },

      // Get revenue report
      getRevenueReport: async (startDate, endDate) => {
            try {
                  const response = await API.get('/admin/reports/revenue', {
                        params: { startDate, endDate }
                  });
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch report'
                  };
            }
      },

      // Process refund
      processRefund: async (transactionId, reason) => {
            try {
                  const response = await API.post(`/admin/transactions/${transactionId}/refund`, {
                        reason
                  });
                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to process refund'
                  };
            }
      },

      // ==================== SETTINGS ====================

      // Get settings
      getSettings: async () => {
            try {
                  const response = await API.get('/admin/settings');
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch settings'
                  };
            }
      },

      // Update settings
      updateSettings: async (settings) => {
            try {
                  const response = await API.put('/admin/settings', settings);
                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to update settings'
                  };
            }
      },

      // ==================== REPORTS ====================

      // Get job posting report
      getJobPostingReport: async (startDate, endDate) => {
            try {
                  const response = await API.get('/admin/reports/jobs', {
                        params: { startDate, endDate }
                  });
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch report'
                  };
            }
      },

      // Get user growth report
      getUserGrowthReport: async (period = '30d') => {
            try {
                  const response = await API.get('/admin/reports/users', {
                        params: { period }
                  });
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch report'
                  };
            }
      },

      // Export data
      exportData: async (dataType, format = 'csv') => {
            try {
                  const response = await API.get(`/admin/export/${dataType}`, {
                        params: { format },
                        responseType: 'blob'
                  });
                  return response.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to export data'
                  };
            }
      }
};

export default adminApi;