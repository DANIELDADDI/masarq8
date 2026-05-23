// src/hooks/useAuth.js
import { useEffect, useState, useCallback } from 'react';
import authApi from '../api/authApi';

export const useAuth = () => {
      const [user, setUser] = useState(null);
      const [token, setToken] = useState(null);
      const [isLoading, setIsLoading] = useState(true);
      const [error, setError] = useState(null);

      // Initialize auth state from localStorage
      useEffect(() => {
            const storedToken = localStorage.getItem('token');
            const storedUser = localStorage.getItem('user');

            if (storedToken) {
                  setToken(storedToken);
                  setUser(storedUser ? JSON.parse(storedUser) : null);
            }

            setIsLoading(false);
      }, []);

      const login = useCallback(async (email, password) => {
            try {
                  setIsLoading(true);
                  setError(null);
                  const result = await authApi.login({ email, password });

                  setToken(result.token);
                  setUser(result.user);

                  return {
                        success: true,
                        user: result.user,
                        token: result.token
                  };
            } catch (err) {
                  setError(err.message);
                  return {
                        success: false,
                        message: err.message
                  };
            } finally {
                  setIsLoading(false);
            }
      }, []);

      const register = useCallback(async (userData) => {
            try {
                  setIsLoading(true);
                  setError(null);
                  const result = await authApi.register(userData);

                  return {
                        success: true,
                        message: result.message
                  };
            } catch (err) {
                  setError(err.message);
                  return {
                        success: false,
                        message: err.message,
                        errors: err.errors
                  };
            } finally {
                  setIsLoading(false);
            }
      }, []);

      const logout = useCallback(() => {
            authApi.logout();
            setUser(null);
            setToken(null);
            setError(null);
      }, []);

      const updateProfile = useCallback(async (profileData) => {
            try {
                  setIsLoading(true);
                  setError(null);
                  const result = await authApi.updateProfile(profileData);

                  setUser(result.data);

                  return {
                        success: true,
                        user: result.data
                  };
            } catch (err) {
                  setError(err.message);
                  return {
                        success: false,
                        message: err.message
                  };
            } finally {
                  setIsLoading(false);
            }
      }, []);

      const changePassword = useCallback(async (passwordData) => {
            try {
                  setIsLoading(true);
                  setError(null);
                  const result = await authApi.changePassword(passwordData);

                  return {
                        success: true,
                        message: result.message
                  };
            } catch (err) {
                  setError(err.message);
                  return {
                        success: false,
                        message: err.message
                  };
            } finally {
                  setIsLoading(false);
            }
      }, []);

      return {
            user,
            token,
            isLoading,
            error,
            isAuthenticated: !!token,
            login,
            register,
            logout,
            updateProfile,
            changePassword
      };
};

export default useAuth;