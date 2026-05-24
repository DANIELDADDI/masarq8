// src/pages/FeaturedJobsPage.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {Box,Container,Card,CardContent,Typography,Button,Grid,Chip,Stack,CircularProgress,Alert,Paper,} from '@mui/material';
import { ArrowBack as ArrowBackIcon, Edit as EditIcon, Delete as DeleteIcon,  Star as StarIcon, LocationOn as LocationIcon, WorkOutline as WorkIcon,} from '@mui/icons-material';
import VisibilityIcon from "@mui/icons-material/Visibility"

import jobsApi from '../../apiClaude/jobsApi';
import authApi from '../../apiClaude/authApi';
import useToast from '../../components/Toast';

export default function FeaturedJobsPage() {
      const navigate = useNavigate();
      const { showSuccess, showError, ToastComponent } = useToast();

      const user = authApi.getStoredUser();
      const [loading, setLoading] = useState(true);
      const [jobs, setJobs] = useState([]);
      const [stats, setStats] = useState({
            totalFeatured: 0,
            featuredLimit: 0,
            remaining: 0,
      });

      useEffect(() => {
            if (!user || user.user_type !== 'employer') {
                  showError('Only employers can access this page');
                  navigate('/');
                  return;
            }

            fetchFeaturedJobs();
      }, [user, navigate]);

      const fetchFeaturedJobs = async () => {
            try {
                  setLoading(true);
                  const result = await jobsApi.getFeaturedJobs();
                  const payload = result?.data || result;
                  const jobsData = Array.isArray(payload) ? payload : payload?.data || [];
                  setJobs(jobsData);

                  // Calculate stats - you might need to adjust based on your API response
                  setStats({
                        totalFeatured: jobsData.length || 0,
                        featuredLimit: payload?.limit || 10,
                        remaining: (payload?.limit || 10) - jobsData.length,
                  });
            } catch (error) {
                  showError(error.message || 'Failed to fetch featured jobs');
            } finally {
                  setLoading(false);
            }
      };

      const handleRemoveFeatured = async (jobId) => {
            try {
                  await jobsApi.removeFeatured(jobId);
                  showSuccess('Job removed from featured');
                  fetchFeaturedJobs();
            } catch (error) {
                  showError(error.message || 'Failed to remove featured');
            }
      };

      const handleEditJob = (jobId) => {
            navigate(`/edit-job/${jobId}`);
      };

      const formatDate = (dateString) => {
            return new Date(dateString).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
            });
      };

      if (loading) {
            return (
                  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
                        <CircularProgress />
                  </Box>
            );
      }

      return (
            <>
                  <ToastComponent />
                  <Box sx={{ backgroundColor: '#f5f5f5', minHeight: '100vh', py: { xs: 3, sm: 4, md: 6 } }}>
                        <Container maxWidth="lg">
                              {/* Header */}
                              <Box sx={{ mb: { xs: 3, sm: 4, md: 6 } }}>
                                    <Button
                                          startIcon={<ArrowBackIcon />}
                                          onClick={() => navigate('/employer-dashboard')}
                                          sx={{ mb: 2, textTransform: 'none' }}
                                    >
                                          Back to Dashboard
                                    </Button>

                                    <Typography
                                          variant="h4"
                                          sx={{
                                                fontWeight: 700,
                                                fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' },
                                                mb: 1,
                                          }}
                                    >
                                          ⭐ Featured Jobs
                                    </Typography>
                                    <Typography
                                          variant="body1"
                                          sx={{
                                                color: '#666',
                                                fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                                          }}
                                    >
                                          Manage your featured job listings
                                    </Typography>
                              </Box>

                              {/* Statistics */}
                              <Grid container spacing={{ xs: 2, sm: 3, md: 4 }} sx={{ mb: { xs: 3, sm: 4, md: 6 } }}>
                                    <Grid item xs={12} sm={6} md={3}>
                                          <Card>
                                                <CardContent sx={{ textAlign: 'center' }}>
                                                      <Typography variant="h4" sx={{ fontWeight: 700, color: '#ff9800', mb: 1 }}>
                                                            {stats.totalFeatured}
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ color: '#666' }}>
                                                            Featured Jobs
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid item xs={12} sm={6} md={3}>
                                          <Card>
                                                <CardContent sx={{ textAlign: 'center' }}>
                                                      <Typography variant="h4" sx={{ fontWeight: 700, color: '#1976d2', mb: 1 }}>
                                                            {stats.featuredLimit}
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ color: '#666' }}>
                                                            Featured Limit
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid item xs={12} sm={6} md={6}>
                                          <Card>
                                                <CardContent>
                                                      <Stack direction="row" spacing={2} alignItems="center">
                                                            <Box>
                                                                  <Typography variant="caption" sx={{ color: '#666' }}>
                                                                        Featured Slots Remaining
                                                                  </Typography>
                                                                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#4caf50' }}>
                                                                        {stats.remaining} / {stats.featuredLimit}
                                                                  </Typography>
                                                            </Box>
                                                            <Box
                                                                  sx={{
                                                                        flex: 1,
                                                                        height: '8px',
                                                                        backgroundColor: '#e0e0e0',
                                                                        borderRadius: '4px',
                                                                        overflow: 'hidden',
                                                                  }}
                                                            >
                                                                  <Box
                                                                        sx={{
                                                                              height: '100%',
                                                                              backgroundColor: '#4caf50',
                                                                              width: `${((stats.featuredLimit - stats.remaining) / stats.featuredLimit) * 100}%`,
                                                                              transition: 'width 0.3s ease',
                                                                        }}
                                                                  />
                                                            </Box>
                                                      </Stack>
                                                </CardContent>
                                          </Card>
                                    </Grid>
                              </Grid>

                              {/* Featured Jobs */}
                              {jobs.length > 0 ? (
                                    <Grid container spacing={3}>
                                          {jobs.map((job) => (
                                                <Grid item xs={12} sm={6} md={4} key={job.id}>
                                                      <Card
                                                            sx={{
                                                                  height: '100%',
                                                                  border: '2px solid #ff9800',
                                                                  background: 'linear-gradient(135deg, #fff8e1 0%, #fff 100%)',
                                                                  transition: 'all 0.3s ease',
                                                                  '&:hover': {
                                                                        boxShadow: '0 20px 40px rgba(255, 152, 0, 0.3)',
                                                                        transform: 'translateY(-8px)',
                                                                  },
                                                            }}
                                                      >
                                                            {/* Featured Badge */}
                                                            <Box
                                                                  sx={{
                                                                        position: 'absolute',
                                                                        top: -12,
                                                                        right: 16,
                                                                        background: '#ff9800',
                                                                        color: '#fff',
                                                                        padding: '6px 12px',
                                                                        borderRadius: '20px',
                                                                        fontWeight: 700,
                                                                        fontSize: '0.75rem',
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        gap: 0.5,
                                                                  }}
                                                            >
                                                                  <StarIcon sx={{ fontSize: '1rem' }} />
                                                                  FEATURED
                                                            </Box>

                                                            <CardContent sx={{ pb: 1 }}>
                                                                  <Typography
                                                                        variant="h6"
                                                                        sx={{
                                                                              fontWeight: 700,
                                                                              mb: 1.5,
                                                                              fontSize: { xs: '1rem', sm: '1.2rem', md: '1.3rem' },
                                                                              color: '#1a1a1a',
                                                                              lineHeight: 1.3,
                                                                        }}
                                                                  >
                                                                        {job.title}
                                                                  </Typography>

                                                                  {/* Job Details Chips */}
                                                                  <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap' }}>
                                                                        <Chip
                                                                              icon={<WorkIcon />}
                                                                              label={job.job_type}
                                                                              size="small"
                                                                              variant="outlined"
                                                                              sx={{ fontSize: '0.75rem' }}
                                                                        />
                                                                        <Chip
                                                                              label={job.experience_level}
                                                                              size="small"
                                                                              variant="outlined"
                                                                              sx={{ fontSize: '0.75rem' }}
                                                                        />
                                                                  </Stack>

                                                                  {/* Location */}
                                                                  <Stack direction="row" spacing={0.5} sx={{ mb: 2 }}>
                                                                        <LocationIcon
                                                                              sx={{
                                                                                    fontSize: '1rem',
                                                                                    color: '#666',
                                                                                    flexShrink: 0,
                                                                              }}
                                                                        />
                                                                        <Typography
                                                                              variant="body2"
                                                                              sx={{
                                                                                    color: '#666',
                                                                                    fontSize: '0.9rem',
                                                                              }}
                                                                        >
                                                                              {job.location}
                                                                              {job.remote && ' • Remote Available'}
                                                                        </Typography>
                                                                  </Stack>

                                                                  {/* Salary */}
                                                                  {job.salary_min && job.salary_max && (
                                                                        <Typography
                                                                              variant="body2"
                                                                              sx={{
                                                                                    color: '#ff9800',
                                                                                    fontWeight: 700,
                                                                                    fontSize: '1rem',
                                                                                    mb: 2,
                                                                              }}
                                                                        >
                                                                              💰 {Number(job.salary_min).toLocaleString()} –{' '}
                                                                              {Number(job.salary_max).toLocaleString()} {job.currency || 'KWD'}
                                                                        </Typography>
                                                                  )}

                                                                  {/* Posted Date */}
                                                                  <Typography
                                                                        variant="caption"
                                                                        sx={{
                                                                              color: '#999',
                                                                              display: 'block',
                                                                              mb: 2,
                                                                        }}
                                                                  >
                                                                        Posted: {formatDate(job.created_at)}
                                                                  </Typography>
                                                            </CardContent>

                                                            {/* Action Buttons */}
                                                            <CardContent sx={{ pt: 0 }}>
                                                                  <Stack spacing={1}>
                                                                        <Button
                                                                              variant="outlined"
                                                                              fullWidth
                                                                              startIcon={<VisibilityIcon />}
                                                                              onClick={() => navigate(`/jobDetails/${job.id}`)}
                                                                        >
                                                                              View Public
                                                                        </Button>
                                                                        <Button
                                                                              variant="outlined"
                                                                              fullWidth
                                                                              startIcon={<EditIcon />}
                                                                              onClick={() => handleEditJob(job.id)}
                                                                        >
                                                                              Edit
                                                                        </Button>
                                                                        <Button
                                                                              variant="contained"
                                                                              color="error"
                                                                              fullWidth
                                                                              startIcon={<DeleteIcon />}
                                                                              onClick={() => handleRemoveFeatured(job.id)}
                                                                        >
                                                                              Remove Featured
                                                                        </Button>
                                                                  </Stack>
                                                            </CardContent>
                                                      </Card>
                                                </Grid>
                                          ))}
                                    </Grid>
                              ) : (
                                    <Alert severity="info">
                                          You don't have any featured jobs yet. Featured jobs get more visibility and applications!
                                    </Alert>
                              )}
                        </Container>
                  </Box>
            </>
      );
}