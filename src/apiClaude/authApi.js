// src/api/authApi.js
import API from '../config/axios';

let cachedUser = null;
let cachedUserString = null;

export const authApi = {
      // Register user
      register: async (userData) => {
            console.log("user data for registeration");
            console.log(userData.firstName, userData.lastName, userData.email);
            try {
                  const response = await API.post('/auth/register', {
                        email: userData.email,
                        password: userData.password,
                        first_name: userData.firstName,
                        last_name: userData.lastName,
                        phone: userData.phone,
                        user_type: userData.userType || 'jobseeker'
                  });

                  if (response.data.success) {
                        return {
                              success: true,
                              message: response.data.message,
                              data: response.data.data
                        };
                  }
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Registration failed',
                        errors: error.response?.data?.errors
                  };
            }
      },

      // Login user
      login: async (credentials) => {
            try {
                  const response = await API.post('/auth/login', {
                        email: credentials.email,
                        password: credentials.password
                  });

                  if (response.data.success) {
                        // Store token in localStorage
                        localStorage.setItem('token', response.data.data.token);
                        localStorage.setItem('user', JSON.stringify(response.data.data.user));
                        cachedUser = response.data.data.user;
                        cachedUserString = JSON.stringify(response.data.data.user);

                        return {
                              success: true,
                              message: response.data.message,
                              data: response.data.data,
                              token: response.data.data.token,
                              user: response.data.data.user
                        };
                  }
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Login failed',
                        errors: error.response?.data?.errors
                  };
            }
      },

      // Get user profile
      getProfile: async () => {
            try {
                  const response = await API.get('/auth/profile');
                  return response.data.data;
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to fetch profile'
                  };
            }
      },

      // Update profile
      updateProfile: async (profileData) => {
            try {
                  const response = await API.put('/auth/profile', profileData);

                  if (response.data.success) {
                        // Update stored user data
                        localStorage.setItem('user', JSON.stringify(response.data.data));
                        cachedUser = response.data.data;
                        cachedUserString = JSON.stringify(response.data.data);

                        return {
                              success: true,
                              message: response.data.message,
                              data: response.data.data
                        };
                  }
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to update profile',
                        errors: error.response?.data?.errors
                  };
            }
      },

      // Change password
      changePassword: async (passwordData) => {
            try {
                  const response = await API.put('/auth/change-password', {
                        old_password: passwordData.oldPassword,
                        new_password: passwordData.newPassword,
                        confirm_password: passwordData.confirmPassword
                  });

                  return {
                        success: true,
                        message: response.data.message
                  };
            } catch (error) {
                  throw {
                        success: false,
                        message: error.response?.data?.message || 'Failed to change password',
                        errors: error.response?.data?.errors
                  };
            }
      },

      // Logout
      logout: () => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            cachedUser = null;
            cachedUserString = null;
      },

      // Check if user is authenticated
      isAuthenticated: () => {
            return !!localStorage.getItem('token');
      },

      // Get stored user
      getStoredUser: () => {
            const userString = localStorage.getItem('user');
            if (!userString) {
                  cachedUser = null;
                  cachedUserString = null;
                  return null;
            }

            if (userString === cachedUserString && cachedUser) {
                  return cachedUser;
            }

            try {
                  cachedUser = JSON.parse(userString);
                  cachedUserString = userString;
                  return cachedUser;
            } catch (error) {
                  cachedUser = null;
                  cachedUserString = null;
                  return null;
            }
      },

      // Get token
      getToken: () => {
            return localStorage.getItem('token');
      }
};

export default authApi;