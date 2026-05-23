// src/api/paymentApi.js
import API from '../config/axios';

export const paymentApi = {
      /**
       * Create a payment order
       * Initiates payment process for subscription
       */
      createPaymentOrder: async (orderData) => {
            try {
                  const response = await API.post('/payments/create-order', {
                        amount: orderData.amount,
                        planId: orderData.planId,
                        billingCycle: orderData.billingCycle,
                        customerEmail: orderData.customerEmail,
                        customerPhone: orderData.customerPhone,
                        customerName: orderData.customerName,
                        subscriptionId: orderData.subscriptionId
                  });

                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to create payment order',
                        error: error.response?.data
                  };
            }
      },

      /**
       * Process direct payment with card
       * Execute payment without redirect
       */
      processPayment: async (paymentData) => {
            try {
                  const response = await API.post('/payments/process', {
                        invoiceId: paymentData.invoiceId,
                        paymentMethodId: paymentData.paymentMethodId,
                        customerEmail: paymentData.customerEmail,
                        customerPhone: paymentData.customerPhone,
                        customerName: paymentData.customerName,
                        amount: paymentData.amount,
                        cardToken: paymentData.cardToken,
                        saveCard: paymentData.saveCard || false
                  });

                  return {
                        success: response.data.success,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Payment processing failed',
                        error: error.response?.data
                  };
            }
      },

      /**
       * Initialize payment session
       */
      initializePayment: async (paymentData) => {
            try {
                  const response = await API.post('/payments/initialize', {
                        amount: paymentData.amount,
                        customerEmail: paymentData.customerEmail,
                        customerPhone: paymentData.customerPhone,
                        customerName: paymentData.customerName
                  });

                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to initialize payment',
                        error: error.response?.data
                  };
            }
      },

      /**
       * Get payment status
       * Check payment completion status
       */
      getPaymentStatus: async (invoiceId) => {
            try {
                  const response = await API.get(`/payments/${invoiceId}/status`);

                  return {
                        success: true,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch payment status',
                        error: error.response?.data
                  };
            }
      },

      /**
       * Get available payment methods
       */
      getPaymentMethods: async () => {
            try {
                  const response = await API.get('/payments/methods');

                  return {
                        success: true,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch payment methods',
                        error: error.response?.data
                  };
            }
      },

      /**
       * Refund a payment
       */
      refundPayment: async (invoiceId, refundData) => {
            try {
                  const response = await API.post(`/payments/${invoiceId}/refund`, {
                        amount: refundData.amount,
                        reason: refundData.reason
                  });

                  return {
                        success: response.data.success,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Refund failed',
                        error: error.response?.data
                  };
            }
      },

      /**
       * Validate card details
       */
      validateCard: async (cardData) => {
            try {
                  const response = await API.post('/payments/validate-card', {
                        cardNumber: cardData.cardNumber,
                        expiryMonth: cardData.expiryMonth,
                        expiryYear: cardData.expiryYear,
                        cvv: cardData.cvv
                  });

                  return {
                        success: response.data.success,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: 'Card validation failed',
                        isValid: false
                  };
            }
      },

      /**
       * Get payment history
       */
      getPaymentHistory: async (page = 1, limit = 10) => {
            try {
                  const response = await API.get('/payments/history', {
                        params: { page, limit }
                  });

                  return {
                        success: true,
                        data: response.data.data,
                        pagination: response.data.pagination
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch payment history',
                        error: error.response?.data
                  };
            }
      }
};

export default paymentApi;