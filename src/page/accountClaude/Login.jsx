// src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {Box,Typography,TextField,Button,Checkbox,FormControlLabel,Grid,Stack,CircularProgress,Alert} from '@mui/material';
import authApi from '../../apiClaude/authApi';
import { useToast } from '../../components/Toast';

export default function Login() {
      const navigate = useNavigate();
      const { showSuccess, showError, ToastComponent } = useToast();

      const [formData, setFormData] = useState({
            email: '',
            password: '',
            remember: false
      });

      const [loading, setLoading] = useState(false);
      const [errors, setErrors] = useState({});

      const handleChange = (e) => {
            const { name, value, type, checked } = e.target;
            setFormData(prev => ({
                  ...prev,
                  [name]: type === 'checkbox' ? checked : value
            }));
            // Clear error when user starts typing
            if (errors[name]) {
                  setErrors(prev => ({
                        ...prev,
                        [name]: ''
                  }));
            }
      };

      const validateForm = () => {
            const newErrors = {};

            if (!formData.email) {
                  newErrors.email = 'Email is required';
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
                  newErrors.email = 'Invalid email format';
            }

            if (!formData.password) {
                  newErrors.password = 'Password is required';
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
                  const result = await authApi.login({
                        email: formData.email,
                        password: formData.password
                  });

                  showSuccess('Login successful! Redirecting...');

                  // Redirect based on user type
                  const userType = result.user?.user_type;
                  setTimeout(() => {
                        if (userType === 'employer') {
                              navigate('/employer-dashboard');
                        } else if (userType === 'admin') {
                              navigate('/admin-dashboard');
                        } else {
                              navigate('/jobs');
                        }
                  }, 1500);

            } catch (error) {
                  showError(error.message || 'Login failed. Please try again.');
                  setErrors({ submit: error.message });
            } finally {
                  setLoading(false);
            }
      };

      return (
            <Box>
                  <ToastComponent />
                  <Grid container sx={{ minHeight: '100vh' }}>
                        {/* Left side form */}
                        <Grid size={{ xs: 12, md: 6 }} sx={{ p: { xs: 3, md: 6 }, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                              <Box sx={{ mb: 4 }}>
                                    <Link to="/login" style={{ textDecoration: 'none', color: '#1976d2', fontSize: '0.9rem', marginBottom: '16px', display: 'inline-block' }}>
                                          ← Back
                                    </Link>
                              </Box>

                              <Typography
                                    variant="h4"
                                    sx={{
                                          fontWeight: 700,
                                          mb: 2,
                                          fontSize: { xs: '1.5rem', md: '2rem' }
                                    }}
                              >
                                    Login
                              </Typography>

                              <Typography variant="body1" sx={{ mb: 3, color: '#666' }}>
                                    Login to access your account.
                              </Typography>

                              {errors.submit && (
                                    <Alert severity="error" sx={{ mb: 2 }}>
                                          {errors.submit}
                                    </Alert>
                              )}

                              <form onSubmit={handleSubmit}>
                                    <Stack spacing={2}>
                                          <TextField
                                                label="Email"
                                                type="email"
                                                fullWidth
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                error={!!errors.email}
                                                helperText={errors.email}
                                                disabled={loading}
                                                placeholder="you@example.com"
                                          />

                                          <TextField
                                                label="Password"
                                                type="password"
                                                fullWidth
                                                name="password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                error={!!errors.password}
                                                helperText={errors.password}
                                                disabled={loading}
                                                placeholder="••••••••"
                                          />

                                          <FormControlLabel
                                                control={
                                                      <Checkbox
                                                            name="remember"
                                                            checked={formData.remember}
                                                            onChange={handleChange}
                                                            disabled={loading}
                                                      />
                                                }
                                                label="Remember me"
                                          />

                                          <Link
                                                to="/forgot-password"
                                                style={{
                                                      textDecoration: 'none',
                                                      color: '#1976d2',
                                                      fontSize: '0.9rem',
                                                      marginTop: '-8px'
                                                }}
                                          >
                                                Forgot Password?
                                          </Link>

                                          <Button
                                                variant="contained"
                                                fullWidth
                                                type="submit"
                                                disabled={loading}
                                                sx={{ mt: 2, py: 1.2 }}
                                          >
                                                {loading ? (
                                                      <>
                                                            <CircularProgress size={20} sx={{ mr: 1 }} />
                                                            Logging in...
                                                      </>
                                                ) : (
                                                      'Login'
                                                )}
                                          </Button>

                                          <Typography variant="body2" sx={{ mt: 2, textAlign: 'center' }}>
                                                Don't have an account?{' '}
                                                <Link
                                                      to="/register"
                                                      style={{
                                                            textDecoration: 'none',
                                                            color: '#1976d2',
                                                            fontWeight: 600
                                                      }}
                                                >
                                                      Sign up
                                                </Link>
                                          </Typography>
                                    </Stack>
                              </form>
                        </Grid>

                        {/* Right side illustration */}
                        <Grid
                              size={{ xs: 12, md: 6 }}
                              sx={{
                                    bgcolor: '#f5f5f5',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                              }}
                        >
                              {/* <Box sx={{ textAlign: 'center', p: 4 }}>
                                    <Typography variant="h6" sx={{ color: '#999' }}>
                                          📊 Your Career Dashboard Awaits
                                    </Typography>
                              </Box> */}

                              <Box sx={{ textAlign: 'center', p: 4, width: '100%' }}>
                                    <Box
                                          component="img"
                                          src="/logoMara.png"
                                          alt="Mara Logo"
                                          sx={{
                                                width: '100%',
                                                maxWidth: 280,
                                                height: 'auto',
                                                mb: 2,
                                                mx: 'auto',
                                                display: 'block'
                                          }}
                                    />
                                    <Typography variant="h6" sx={{ color: '#999' }}>
                                          Welcome Masar Q8
                                    </Typography>
                              </Box>
                        </Grid>
                  </Grid>
            </Box>
      );
}
