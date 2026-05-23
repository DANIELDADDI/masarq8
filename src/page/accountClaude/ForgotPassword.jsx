// src/pages/ForgotPassword.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Box, Typography, TextField, Button, Grid, Stack, CircularProgress, Alert} from '@mui/material';
import { useToast } from '../../components/Toast';

export default function ForgotPassword() {
      const { showSuccess, showError, ToastComponent } = useToast();

      const [email, setEmail] = useState('');
      const [loading, setLoading] = useState(false);
      const [error, setError] = useState('');
      const [submitted, setSubmitted] = useState(false);

      const handleSubmit = async (e) => {
            e.preventDefault();

            if (!email) {
                  setError('Email is required');
                  return;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                  setError('Invalid email format');
                  return;
            }

            try {
                  setLoading(true);
                  setError('');

                  // TODO: Call password reset API when available
                  // For now, showing success message
                  showSuccess('Password reset link sent to your email. Check your inbox.');
                  setSubmitted(true);

            } catch (err) {
                  showError(err.message || 'Failed to send reset email');
                  setError(err.message);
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
                              <Link
                                    to="/login"
                                    style={{
                                          textDecoration: 'none',
                                          color: '#1976d2',
                                          fontSize: '0.9rem',
                                          marginBottom: '16px',
                                          display: 'inline-block'
                                    }}
                              >
                                    ← Back to login
                              </Link>

                              <Typography
                                    variant="h4"
                                    sx={{
                                          fontWeight: 700,
                                          mb: 2,
                                          fontSize: { xs: '1.5rem', md: '2rem' }
                                    }}
                              >
                                    Forgot your password?
                              </Typography>

                              <Typography variant="body1" sx={{ mb: 3, color: '#666' }}>
                                    Don't worry, happens to all of us. Enter your email below to recover your password.
                              </Typography>

                              {!submitted ? (
                                    <>
                                          {error && (
                                                <Alert severity="error" sx={{ mb: 2 }}>
                                                      {error}
                                                </Alert>
                                          )}

                                          <form onSubmit={handleSubmit}>
                                                <Stack spacing={2}>
                                                      <TextField
                                                            label="Email Address"
                                                            type="email"
                                                            fullWidth
                                                            value={email}
                                                            onChange={(e) => {
                                                                  setEmail(e.target.value);
                                                                  if (error) setError('');
                                                            }}
                                                            disabled={loading}
                                                            placeholder="you@example.com"
                                                            error={!!error}
                                                      />

                                                      <Button
                                                            variant="contained"
                                                            fullWidth
                                                            type="submit"
                                                            disabled={loading}
                                                            sx={{ py: 1.2 }}
                                                      >
                                                            {loading ? (
                                                                  <>
                                                                        <CircularProgress size={20} sx={{ mr: 1 }} />
                                                                        Sending...
                                                                  </>
                                                            ) : (
                                                                  'Send Reset Link'
                                                            )}
                                                      </Button>
                                                </Stack>
                                          </form>
                                    </>
                              ) : (
                                    <Alert severity="success" sx={{ py: 2 }}>
                                          <Typography variant="body2" sx={{ mb: 2 }}>
                                                ✅ Password reset link has been sent to <strong>{email}</strong>
                                          </Typography>
                                          <Typography variant="body2" sx={{ mb: 2 }}>
                                                Please check your email (including spam folder) for instructions to reset your password.
                                          </Typography>
                                          <Typography variant="body2">
                                                Didn't receive the email?{' '}
                                                <Link
                                                      to="/forgot-password"
                                                      onClick={() => {
                                                            setSubmitted(false);
                                                            setEmail('');
                                                      }}
                                                      style={{ color: '#1976d2', fontWeight: 600, textDecoration: 'none' }}
                                                >
                                                      Try again
                                                </Link>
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
                                          🔐 Secure Password Recovery
                                    </Typography>
                              </Box>
                        </Grid>
                  </Grid>
            </Box>
      );
}
