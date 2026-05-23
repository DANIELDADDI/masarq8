// frontend/src/api/contactApi.js
import axios from '../config/axios';
const BASE_URL = '/contact';

const contactApi = {
      /**
       * Submit contact form
       */
      submitContactForm: async (contactData) => {
            try {
                  const response = await axios.post(`${BASE_URL}`, contactData);
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to send message');
            }
      },

      /**
       * Get all contact messages (admin)
       */
      getAllMessages: async (page = 1, limit = 10, filters = {}) => {
            try {
                  const params = new URLSearchParams({
                        page,
                        limit,
                        ...filters
                  });
                  const response = await axios.get(`${BASE_URL}?${params}`);
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch messages');
            }
      },

      /**
       * Get contact message by ID
       */
      getMessageById: async (messageId) => {
            try {
                  const response = await axios.get(`${BASE_URL}/${messageId}`);
                  return response.data.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch message');
            }
      },

      /**
       * Mark message as read
       */
      markAsRead: async (messageId) => {
            try {
                  const response = await axios.patch(`${BASE_URL}/${messageId}/read`);
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to update message');
            }
      },

      /**
       * Mark message as replied
       */
      markAsReplied: async (messageId, reply) => {
            try {
                  const response = await axios.patch(`${BASE_URL}/${messageId}/reply`, {
                        reply_message: reply
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to reply to message');
            }
      },

      /**
       * Delete contact message
       */
      deleteMessage: async (messageId) => {
            try {
                  const response = await axios.delete(`${BASE_URL}/${messageId}`);
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to delete message');
            }
      },

      /**
       * Get unread message count
       */
      getUnreadCount: async () => {
            try {
                  const response = await axios.get(`${BASE_URL}/unread/count`);
                  return response.data.data.count;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch count');
            }
      },

      /**
       * Search messages
       */
      searchMessages: async (keyword, page = 1, limit = 10) => {
            try {
                  const response = await axios.get(`${BASE_URL}/search`, {
                        params: { keyword, page, limit }
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to search messages');
            }
      },

      /**
       * Get message statistics
       */
      getMessageStats: async () => {
            try {
                  const response = await axios.get(`${BASE_URL}/stats`);
                  return response.data.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to fetch statistics');
            }
      },

      /**
       * Export messages (admin)
       */
      exportMessages: async (format = 'csv') => {
            try {
                  const response = await axios.get(`${BASE_URL}/export`, {
                        params: { format },
                        responseType: format === 'csv' ? 'blob' : 'json'
                  });
                  return response.data;
            } catch (error) {
                  throw new Error(error.response?.data?.message || 'Failed to export messages');
            }
      }
};

export default contactApi;