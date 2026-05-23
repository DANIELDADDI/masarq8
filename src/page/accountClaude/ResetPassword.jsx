// src/pages/ResetPassword.jsx
import { useState } from 'react';
import { useNavigate, useSearchParams, useParams } from 'react-router-dom';
import {Box,Typography,TextField,Button,Grid,Stack,CircularProgress,Alert} from '@mui/material';
import authApi from '../../apiClaude/authApi'

import { useToast } from '../../components/Toast';

export default function ResetPassword() {
      const navigate = useNavigate();
      const { showSuccess, showError, ToastComponent } = useToast();
      const [searchParams] = useSearchParams();

      const [formData, setFormData] = useState({
            password: '',
            confirmPassword: ''
      });

      const [loading, setLoading] = useState(false);
      const [errors, setErrors] = useState({});
      const [reset, setReset] = useState(false);

      // Get token from URL query params
      const token = searchParams.get('token');

      const handleChange = (e) => {
            const { name, value } = e.target;
            setFormData(prev => ({
                  ...prev,
                  [name]: value
            }));
            if (errors[name]) {
                  setErrors(prev => ({
                        ...prev,
                        [name]: ''
                  }));
            }
      };

      const validateForm = () => {
            const newErrors = {};

            if (!formData.password) {
                  newErrors.password = 'Password is required';
            } else if (formData.password.length < 8) {
                  newErrors.password = 'Password must be at least 8 characters';
            }

            if (!formData.confirmPassword) {
                  newErrors.confirmPassword = 'Please confirm your password';
            } else if (formData.password !== formData.confirmPassword) {
                  newErrors.confirmPassword = 'Passwords do not match';
            }

            return newErrors;
      };

      const handleSubmit = async (e) => {
            e.preventDefault();

            const newErrors = validateForm();
            if (Object.keys(newErrors).length > 0) {
                  setErrors(newErrors);
                  return;
            }

            try {
                  setLoading(true);

                  // TODO: Call password reset API with token when available
                  // For now, showing success
                  await authApi.changePassword({
                        oldPassword: '', // Not needed for reset
                        newPassword: formData.password,
                        confirmPassword: formData.confirmPassword
                  });

                  showSuccess('Password reset successfully! Redirecting to login...');
                  setReset(true);

                  setTimeout(() => {
                        navigate('/login');
                  }, 2000);

            } catch (error) {
                  showError(error.message || 'Failed to reset password');
                  setErrors({ submit: error.message });
            } finally {
                  setLoading(false);
            }
      };

      return (
            <Box>
                  <ToastComponent />
                  <Grid container sx={{ minHeight: '100vh' }}>
                        <Grid
                              size={{ xs: 12, md: 6 }}
                              sx={{ p: { xs: 3, md: 6 }, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
                        >
                              <Typography
                                    variant="h4"
                                    sx={{
                                          fontWeight: 700,
                                          mb: 2,
                                          fontSize: { xs: '1.5rem', md: '2rem' }
                                    }}
                              >
                                    Set a password
                              </Typography>

                              <Typography variant="body1" sx={{ mb: 3, color: '#666' }}>
                                    Your previous password has been reset. Please set a new password for your account.
                              </Typography>

                              {!reset ? (
                                    <>
                                          {errors.submit && (
                                                <Alert severity="error" sx={{ mb: 2 }}>
                                                      {errors.submit}
                                                </Alert>
                                          )}

                                          {!token && (
                                                <Alert severity="warning" sx={{ mb: 2 }}>
                                                      Invalid or missing reset token. Please request a new password reset.
                                                </Alert>
                                          )}

                                          <form onSubmit={handleSubmit} style={{ display: token ? 'block' : 'none' }}>
                                                <Stack spacing={2}>
                                                      <TextField
                                                            label="Create Password"
                                                            type="password"
                                                            fullWidth
                                                            name="password"
                                                            value={formData.password}
                                                            onChange={handleChange}
                                                            error={!!errors.password}
                                                            helperText={errors.password}
                                                            disabled={loading || !token}
                                                            placeholder="••••••••"
                                                      />

                                                      <TextField
                                                            label="Re-enter Password"
                                                            type="password"
                                                            fullWidth
                                                            name="confirmPassword"
                                                            value={formData.confirmPassword}
                                                            onChange={handleChange}
                                                            error={!!errors.confirmPassword}
                                                            helperText={errors.confirmPassword}
                                                            disabled={loading || !token}
                                                            placeholder="••••••••"
                                                      />

                                                      <Button
                                                            variant="contained"
                                                            fullWidth
                                                            type="submit"
                                                            disabled={loading || !token}
                                                            sx={{ py: 1.2, mt: 2 }}
                                                      >
                                                            {loading ? (
                                                                  <>
                                                                        <CircularProgress size={20} sx={{ mr: 1 }} />
                                                                        Setting Password...
                                                                  </>
                                                            ) : (
                                                                  'Set password'
                                                            )}
                                                      </Button>
                                                </Stack>
                                          </form>

                                          {!token && (
                                                <Button
                                                      variant="outlined"
                                                      fullWidth
                                                      href="/forgot-password"
                                                      sx={{ mt: 2, py: 1.2 }}
                                                >
                                                      Request New Password Reset
                                                </Button>
                                          )}
                                    </>
                              ) : (
                                    <Alert severity="success" sx={{ py: 2 }}>
                                          <Typography variant="body2" sx={{ mb: 2 }}>
                                                ✅ Password has been reset successfully!
                                          </Typography>
                                          <Typography variant="body2">
                                                Redirecting to login page...
                                          </Typography>
                                    </Alert>
                              )}
                        </Grid>

                        <Grid
                              size={{ xs: 12, md: 6 }}
                              sx={{
                                    bgcolor: '#f5f5f5',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                              }}
                        >
                              <Box sx={{ textAlign: 'center', p: 4 }}>
                                    <Typography variant="h6" sx={{ color: '#999' }}>
                                          🔑 Create Your New Password
                                    </Typography>
                              </Box>
                        </Grid>
                  </Grid>
            </Box>
      );
}
