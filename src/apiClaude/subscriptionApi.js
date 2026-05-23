// src/api/subscriptionApi.js
import API from '../config/axios';

export const subscriptionApi = {
      // Get all available plans (PUBLIC)
      getPlans: async () => {
            try {
                  const response = await API.get('/subscriptions/plans');
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch plans'
                  };
            }
      },

      getSubscriptionPlans: async () => {
            return subscriptionApi.getPlans();
      },

      // Get specific plan (PUBLIC)
      getPlanById: async (planId) => {
            try {
                  const response = await API.get(`/subscriptions/plans/${planId}`);
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch plan'
                  };
            }
      },

      // Get my subscription (PROTECTED)
      getMySubscription: async () => {
            try {
                  const response = await API.get('/subscriptions/my-subscription');
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch subscription'
                  };
            }
      },

      // Create subscription (PROTECTED)
      createSubscription: async (planId, billingCycle = 'monthly') => {
            try {
                  const response = await API.post('/subscriptions/subscribe', {
                        plan_id: planId,
                        billing_cycle: billingCycle
                  });

                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to create subscription',
                        errors: error.response?.data?.errors
                  };
            }
      },

      // Upgrade subscription (PROTECTED)
      upgradeSubscription: async (planId, billingCycle = 'monthly') => {
            try {
                  const response = await API.put('/subscriptions/upgrade', {
                        plan_id: planId,
                        billing_cycle: billingCycle
                  });

                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to upgrade subscription',
                        errors: error.response?.data?.errors
                  };
            }
      },

      // Downgrade subscription (PROTECTED)
      downgradeSubscription: async (planId, billingCycle = 'monthly') => {
            try {
                  const response = await API.put('/subscriptions/downgrade', {
                        plan_id: planId,
                        billing_cycle: billingCycle
                  });

                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to downgrade subscription',
                        errors: error.response?.data?.errors
                  };
            }
      },

      // Cancel subscription (PROTECTED)
      cancelSubscription: async (reason = null) => {
            try {
                  const response = await API.delete('/subscriptions/cancel', {
                        data: { reason }
                  });

                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to cancel subscription'
                  };
            }
      },

      // Renew subscription (PROTECTED)
      renewSubscription: async () => {
            try {
                  const response = await API.post('/subscriptions/renew');

                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to renew subscription'
                  };
            }
      },

      // Check job posting limit (PROTECTED)
      checkPostingLimit: async () => {
            try {
                  const response = await API.get('/subscriptions/limits/posting');
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to check posting limit'
                  };
            }
      },

      // Check featured job limit (PROTECTED)
      checkFeaturedLimit: async () => {
            try {
                  const response = await API.get('/subscriptions/limits/featured');
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to check featured limit'
                  };
            }
      },

      // Get transactions (PROTECTED)
      getTransactions: async (page = 1, limit = 10) => {
            try {
                  const response = await API.get('/subscriptions/transactions', {
                        params: { page, limit }
                  });
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch transactions'
                  };
            }
      },

      // Complete payment (PROTECTED)
      completePayment: async (transactionId) => {
            try {
                  const response = await API.post(`/subscriptions/transactions/${transactionId}/complete`);

                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to complete payment'
                  };
            }
      },

      // Get usage history (PROTECTED)
      getUsageHistory: async (page = 1, limit = 20) => {
            try {
                  const response = await API.get('/subscriptions/usage/history', {
                        params: { page, limit }
                  });
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch usage history'
                  };
            }
      }
};

// Legacy export
export const getSubscriptionPlans = () => subscriptionApi.getPlans();

export default subscriptionApi;