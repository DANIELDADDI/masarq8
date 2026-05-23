// src/pages/Register.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {Box,Typography,TextField,Button,Checkbox,FormControlLabel,Grid,Stack,CircularProgress,Alert,FormControl,InputLabel,Select,MenuItem} from '@mui/material';
import authApi from '../../apiClaude/authApi';
import {useToast} from '../../components/Toast'




export default function Register() {
      const navigate = useNavigate();
      const { showSuccess, showError, ToastComponent } = useToast();

      const [formData, setFormData] = useState({
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            password: '',
            confirmPassword: '',
            userType: 'jobseeker',
            agree: false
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

            if (!formData.firstName.trim()) {
                  newErrors.firstName = 'First name is required';
            }

            if (!formData.lastName.trim()) {
                  newErrors.lastName = 'Last name is required';
            }

            if (!formData.email) {
                  newErrors.email = 'Email is required';
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
                  newErrors.email = 'Invalid email format';
            }

            if (!formData.phone.trim()) {
                  newErrors.phone = 'Phone number is required';
            }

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

            if (!formData.agree) {
                  newErrors.agree = 'You must agree to the terms and privacy policy';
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
                  const result = await authApi.register({
                        email: formData.email,
                        password: formData.password,
                        firstName: formData.firstName,
                        lastName: formData.lastName,
                        phone: formData.phone,
                        userType: formData.userType
                  });

                  showSuccess('Registration successful! Redirecting to login...');

                  setTimeout(() => {
                        navigate('/login');
                  }, 1500);

            } catch (error) {
                  showError(error.message || 'Registration failed. Please try again.');
                  setErrors({ submit: error.message });
            } finally {
                  setLoading(false);
            }
      };



      
      return (
            <Box>
                  <ToastComponent />
                  <Grid container sx={{ minHeight: '100vh' }}>
                        {/* Left side illustration */}
                        <Grid
                              size={{ xs: 12, md: 6 }}
                              sx={{
                                    bgcolor: '#f5f5f5',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    order: { xs: 2, md: 1 }
                              }}
                        >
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
                                          Start Your Career Journey
                                    </Typography>
                              </Box>
                        </Grid>

                        {/* Right side form */}
                        <Grid
                              size={{ xs: 12, md: 6 }}
                              sx={{ p: { xs: 3, md: 6 }, display: 'flex', flexDirection: 'column', justifyContent: 'center', order: { xs: 1, md: 2 } }}
                        >
                              <Typography
                                    variant="h4"
                                    sx={{
                                          fontWeight: 700,
                                          mb: 2,
                                          fontSize: { xs: '1.5rem', md: '2rem' }
                                    }}
                              >
                                    Sign up
                              </Typography>

                              <Typography variant="body1" sx={{ mb: 3, color: '#666' }}>
                                    Let's get you all set up so you can access your account.
                              </Typography>

                              {errors.submit && (
                                    <Alert severity="error" sx={{ mb: 2 }}>
                                          {errors.submit}
                                    </Alert>
                              )}

                              <form onSubmit={handleSubmit}>
                                    <Stack spacing={2}>
                                          <Grid container spacing={2}>
                                                <Grid size={{ xs: 12, sm: 6 }}>
                                                      <TextField
                                                            label="First Name"
                                                            fullWidth
                                                            name="firstName"
                                                            value={formData.firstName}
                                                            onChange={handleChange}
                                                            error={!!errors.firstName}
                                                            helperText={errors.firstName}
                                                            disabled={loading}
                                                      />
                                                </Grid>
                                                <Grid size={{ xs: 12, sm: 6 }}>
                                                      <TextField
                                                            label="Last Name"
                                                            fullWidth
                                                            name="lastName"
                                                            value={formData.lastName}
                                                            onChange={handleChange}
                                                            error={!!errors.lastName}
                                                            helperText={errors.lastName}
                                                            disabled={loading}
                                                      />
                                                </Grid>
                                          </Grid>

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
                                                label="Phone Number"
                                                fullWidth
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                error={!!errors.phone}
                                                helperText={errors.phone}
                                                disabled={loading}
                                                placeholder="+965 XXXX XXXX"
                                          />

                                          <FormControl fullWidth disabled={loading}>
                                                <InputLabel>I am a...</InputLabel>
                                                <Select
                                                      name="userType"
                                                      value={formData.userType}
                                                      onChange={handleChange}
                                                      label="I am a..."
                                                >
                                                      <MenuItem value="jobseeker">Job Seeker</MenuItem>
                                                      <MenuItem value="employer">Employer</MenuItem>
                                                </Select>
                                          </FormControl>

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

                                          <TextField
                                                label="Confirm Password"
                                                type="password"
                                                fullWidth
                                                name="confirmPassword"
                                                value={formData.confirmPassword}
                                                onChange={handleChange}
                                                error={!!errors.confirmPassword}
                                                helperText={errors.confirmPassword}
                                                disabled={loading}
                                                placeholder="••••••••"
                                          />

                                          <FormControlLabel
                                                control={
                                                      <Checkbox
                                                            name="agree"
                                                            checked={formData.agree}
                                                            onChange={handleChange}
                                                            disabled={loading}
                                                      />
                                                }
                                                label="I agree to all the Terms and Privacy Policies"
                                          />
                                          {errors.agree && (
                                                <Typography variant="caption" sx={{ color: '#d32f2f', mt: -1 }}>
                                                      {errors.agree}
                                                </Typography>
                                          )}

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
                                                            Creating account...
                                                      </>
                                                ) : (
                                                      'Create account'
                                                )}
                                          </Button>

                                          <Typography variant="body2" sx={{ mt: 2, textAlign: 'center' }}>
                                                Already have an account?{' '}
                                                <Link
                                                      to="/login"
                                                      style={{
                                                            textDecoration: 'none',
                                                            color: '#1976d2',
                                                            fontWeight: 600
                                                      }}
                                                >
                                                      Login
                                                </Link>
                                          </Typography>
                                    </Stack>
                              </form>
                        </Grid>
                  </Grid>
            </Box>
      );
}
