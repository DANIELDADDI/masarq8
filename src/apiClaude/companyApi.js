// src/api/companyApi.js
import API from '../config/axios';

export const companyApi = {
      // Get company profile (PROTECTED)
      getProfile: async () => {
            try {
                  const response = await API.get('/company/profile');
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch profile'
                  };
            }
      },

      // Create company profile (PROTECTED)
      createProfile: async (profileData) => {
            try {
                  const response = await API.post('/company/profile', profileData);
                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to create profile',
                        errors: error.response?.data?.errors
                  };
            }
      },

      // Update company profile (PROTECTED)
      updateProfile: async (profileData) => {
            try {
                  const response = await API.put('/company/profile', profileData);
                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to update profile',
                        errors: error.response?.data?.errors
                  };
            }
      },

      // Upload logo (PROTECTED)
      uploadLogo: async (file) => {
            try {
                  const formData = new FormData();
                  formData.append('logo', file);

                  const response = await API.post('/company/upload-logo', formData, {
                        headers: {
                              // ensure axios doesn't send the global JSON content-type so browser can set multipart boundary
                              'Content-Type': undefined
                        }
                  });

                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to upload logo'
                  };
            }
      },

      // Upload cover image (PROTECTED)
      uploadCover: async (file) => {
            try {
                  const formData = new FormData();
                  formData.append('cover', file);

                  const response = await API.post('/company/upload-cover', formData, {
                        headers: {
                              // ensure axios doesn't send the global JSON content-type so browser can set multipart boundary
                              'Content-Type': undefined
                        }
                  });

                  return {
                        success: true,
                        message: response.data.message,
                        data: response.data.data
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to upload cover'
                  };
            }
      }
};

export default companyApi;