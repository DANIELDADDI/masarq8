// src/pages/EmployerJobsPage.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {Box,Container,Card,CardContent,Typography,Table,TableBody,TableCell,TableContainer,TableHead,TableRow,Button,Stack,CircularProgress,
      Alert, Chip, Dialog, DialogTitle, DialogContent, DialogActions, Grid, Paper,
} from '@mui/material';
import { ArrowBack as ArrowBackIcon, Edit as EditIcon, Delete as DeleteIcon,  Star as StarIcon, CheckCircle as CheckCircleIcon, Close as CloseIcon,
      // FileText as FileTextIcon,
} from '@mui/icons-material';
import VisibilityIcon from "@mui/icons-material/Visibility"
import jobsApi from '../../apiClaude/jobsApi';

import authApi from '../../apiClaude/authApi';

import useToast from '../../components/Toast';

export default function EmployerJobsPage() {
      const navigate = useNavigate();
      const { showSuccess, showError, ToastComponent } = useToast();

      const user = authApi.getStoredUser();
      const [loading, setLoading] = useState(true);
      const [jobs, setJobs] = useState([]);
      const [selectedJob, setSelectedJob] = useState(null);
      const [deleteOpen, setDeleteOpen] = useState(false);
      const [detailsOpen, setDetailsOpen] = useState(false);
      const [stats, setStats] = useState({
            total: 0,
            active: 0,
            closed: 0,
            applications: 0,
      });

      useEffect(() => {
            if (!user || user.user_type !== 'employer') {
                  showError('Only employers can access this page');
                  navigate('/');
                  return;
            }

            fetchJobs();
      }, [user, navigate]);

      const fetchJobs = async () => {
            try {
                  setLoading(true);
                  const result = await jobsApi.getEmployerJobs();
                  const payload = result?.data || result;
                  const jobsData = Array.isArray(payload) ? payload : payload?.data || [];
                  setJobs(jobsData);

                  // Calculate stats
                  const active = jobsData.filter(j => j.status === 'active' && !j.is_deleted).length || 0;
                  const closed = jobsData.filter(j => j.status === 'closed' || j.is_deleted).length || 0;

                  setStats({
                        total: jobsData.length || 0,
                        active,
                        closed,
                        applications: jobsData.reduce((sum, j) => sum + (j.applications_count || 0), 0) || 0,
                  });
            } catch (error) {
                  showError(error.message || 'Failed to fetch jobs');
            } finally {
                  setLoading(false);
            }
      };

      const handleEditJob = (jobId) => {
            navigate(`/edit-job/${jobId}`);
      };

      const handleDeleteClick = (job) => {
            setSelectedJob(job);
            setDeleteOpen(true);
      };

      const handleDeleteConfirm = async () => {
            try {
                  await jobsApi.deleteJob(selectedJob.id);
                  showSuccess('Job deleted successfully');
                  setDeleteOpen(false);
                  fetchJobs();
            } catch (error) {
                  showError(error.message || 'Failed to delete job');
            }
      };

      const handleViewDetails = (job) => {
            setSelectedJob(job);
            setDetailsOpen(true);
      };

      const handlePublishJob = async (jobId) => {
            try {
                  await jobsApi.publishJob(jobId);
                  showSuccess('Job published successfully');
                  fetchJobs();
            } catch (error) {
                  showError(error.message || 'Failed to publish job');
            }
      };

      const handleCloseJob = async (jobId) => {
            try {
                  await jobsApi.closeJob(jobId);
                  showSuccess('Job closed successfully');
                  fetchJobs();
            } catch (error) {
                  showError(error.message || 'Failed to close job');
            }
      };

      const getStatusColor = (status) => {
            switch (status) {
                  case 'active':
                        return 'success';
                  case 'closed':
                        return 'error';
                  case 'draft':
                        return 'warning';
                  default:
                        return 'default';
            }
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
                  <Box sx={{ backgroundColor: '#000000', minHeight: '100vh', py: { xs: 3, sm: 4, md: 6 } }}>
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

                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                                          <Box>
                                                <Typography
                                                      variant="h4"
                                                      sx={{
                                                            fontWeight: 700,
                                                            fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' },
                                                            mb: 1,
                                                      }}
                                                >
                                                      📋 My Job Listings
                                                </Typography>
                                                <Typography
                                                      variant="body1"
                                                      sx={{
                                                            color: '#666',
                                                            fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                                                      }}
                                                >
                                                      Manage all your job postings
                                                </Typography>
                                          </Box>
                                          <Button
                                                variant="contained"
                                                onClick={() => navigate('/post-job')}
                                                sx={{ minWidth: '150px' }}
                                          >
                                                + Post New Job
                                          </Button>
                                    </Box>
                              </Box>

                              {/* Statistics */}
                              <Grid container spacing={{ xs: 2, sm: 3, md: 4 }} sx={{ mb: { xs: 3, sm: 4, md: 6 } }}>
                                    <Grid item xs={12} sm={6} md={3}>
                                          <Card>
                                                <CardContent sx={{ textAlign: 'center' }}>
                                                      <Typography variant="h4" sx={{ fontWeight: 700, color: '#1976d2', mb: 1 }}>
                                                            {stats.total}
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ color: '#666' }}>
                                                            Total Jobs
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid item xs={12} sm={6} md={3}>
                                          <Card>
                                                <CardContent sx={{ textAlign: 'center' }}>
                                                      <Typography variant="h4" sx={{ fontWeight: 700, color: '#4caf50', mb: 1 }}>
                                                            {stats.active}
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ color: '#666' }}>
                                                            Active
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid item xs={12} sm={6} md={3}>
                                          <Card>
                                                <CardContent sx={{ textAlign: 'center' }}>
                                                      <Typography variant="h4" sx={{ fontWeight: 700, color: '#f44336', mb: 1 }}>
                                                            {stats.closed}
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ color: '#666' }}>
                                                            Closed
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid item xs={12} sm={6} md={3}>
                                          <Card>
                                                <CardContent sx={{ textAlign: 'center' }}>
                                                      <Typography variant="h4" sx={{ fontWeight: 700, color: '#ff9800', mb: 1 }}>
                                                            {stats.applications}
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ color: '#666' }}>
                                                            Applications
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>
                              </Grid>

                              {/* Jobs Table */}
                              {jobs.length > 0 ? (
                                    <Card>
                                          <TableContainer>
                                                <Table>
                                                      <TableHead>
                                                            <TableRow sx={{ backgroundColor: '#3d3b3b' }}>
                                                                  <TableCell sx={{ fontWeight: 700 }}>Job Title</TableCell>
                                                                  <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                                                                  <TableCell sx={{ fontWeight: 700 }}>Posted Date</TableCell>
                                                                  <TableCell sx={{ fontWeight: 700 }}>Applications</TableCell>
                                                                  <TableCell sx={{ fontWeight: 700, textAlign: 'right' }}>Actions</TableCell>
                                                            </TableRow>
                                                      </TableHead>
                                                      <TableBody>
                                                            {jobs.map((job) => (
                                                                  <TableRow key={job.id} hover>
                                                                        <TableCell>
                                                                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                                    {job.title}
                                                                              </Typography>
                                                                        </TableCell>
                                                                        <TableCell>
                                                                              <Chip
                                                                                    label={job.status?.charAt(0).toUpperCase() + job.status?.slice(1) || 'Draft'}
                                                                                    color={getStatusColor(job.status)}
                                                                                    size="small"
                                                                                    variant="outlined"
                                                                              />
                                                                        </TableCell>
                                                                        <TableCell>
                                                                              <Typography variant="body2">
                                                                                    {formatDate(job.created_at)}
                                                                              </Typography>
                                                                        </TableCell>
                                                                        <TableCell>
                                                                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                                    {job.applications_count || 0}
                                                                              </Typography>
                                                                        </TableCell>
                                                                        <TableCell sx={{ textAlign: 'right' }}>
                                                                              <Stack direction="row" spacing={1} justifyContent="flex-end">
                                                                                    <Button
                                                                                          size="small"
                                                                                          variant="outlined"
                                                                                          startIcon={<VisibilityIcon />}
                                                                                          onClick={() => handleViewDetails(job)}
                                                                                    >
                                                                                          View
                                                                                    </Button>
                                                                                    <Button
                                                                                          size="small"
                                                                                          variant="outlined"
                                                                                          startIcon={<EditIcon />}
                                                                                          onClick={() => handleEditJob(job.id)}
                                                                                    >
                                                                                          Edit
                                                                                    </Button>
                                                                                    <Button
                                                                                          size="small"
                                                                                          variant="outlined"
                                                                                          color="error"
                                                                                          startIcon={<DeleteIcon />}
                                                                                          onClick={() => handleDeleteClick(job)}
                                                                                    >
                                                                                          Delete
                                                                                    </Button>
                                                                              </Stack>
                                                                        </TableCell>
                                                                  </TableRow>
                                                            ))}
                                                      </TableBody>
                                                </Table>
                                          </TableContainer>
                                    </Card>
                              ) : (
                                    <Alert severity="info">
                                          You haven't posted any jobs yet. Start by posting a new job!
                                    </Alert>
                              )}
                        </Container>
                  </Box>

                  {/* Details Dialog */}
                  <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} maxWidth="sm" fullWidth>
                        <DialogTitle>Job Details</DialogTitle>
                        <DialogContent sx={{ pt: 2 }}>
                              {selectedJob && (
                                    <Stack spacing={2}>
                                          <Box>
                                                <Typography variant="caption" sx={{ color: '#666' }}>
                                                      Job Title
                                                </Typography>
                                                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                                      {selectedJob.title}
                                                </Typography>
                                          </Box>

                                          <Box>
                                                <Typography variant="caption" sx={{ color: '#666' }}>
                                                      Description
                                                </Typography>
                                                <Typography variant="body2" sx={{ mt: 1 }}>
                                                      {selectedJob.description}
                                                </Typography>
                                          </Box>

                                          <Box>
                                                <Typography variant="caption" sx={{ color: '#666' }}>
                                                      Location
                                                </Typography>
                                                <Typography variant="body1">
                                                      {selectedJob.location}
                                                </Typography>
                                          </Box>

                                          <Box>
                                                <Typography variant="caption" sx={{ color: '#666' }}>
                                                      Salary Range
                                                </Typography>
                                                <Typography variant="body1">
                                                      {selectedJob.salary_min} - {selectedJob.salary_max} {selectedJob.currency}
                                                </Typography>
                                          </Box>

                                          <Box>
                                                <Typography variant="caption" sx={{ color: '#666' }}>
                                                      Status
                                                </Typography>
                                                <Chip
                                                      label={selectedJob.status?.charAt(0).toUpperCase() + selectedJob.status?.slice(1)}
                                                      color={getStatusColor(selectedJob.status)}
                                                      size="small"
                                                      sx={{ mt: 0.5 }}
                                                />
                                          </Box>
                                    </Stack>
                              )}
                        </DialogContent>
                        <DialogActions>
                              <Button onClick={() => setDetailsOpen(false)}>Close</Button>
                        </DialogActions>
                  </Dialog>

                  {/* Delete Dialog */}
                  <Dialog open={deleteOpen} onClose={() => setDeleteOpen(false)}>
                        <DialogTitle>Delete Job</DialogTitle>
                        <DialogContent>
                              <Typography variant="body2" sx={{ mt: 2 }}>
                                    Are you sure you want to delete this job? This action cannot be undone.
                              </Typography>
                        </DialogContent>
                        <DialogActions>
                              <Button onClick={() => setDeleteOpen(false)}>Cancel</Button>
                              <Button
                                    onClick={handleDeleteConfirm}
                                    variant="contained"
                                    color="error"
                                    startIcon={<DeleteIcon />}
                              >
                                    Delete
                              </Button>
                        </DialogActions>
                  </Dialog>
            </>
      );
}