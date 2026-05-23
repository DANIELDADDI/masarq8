// src/pages/AdminJobsManagement.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Container, Card, CardContent, Typography, Button, Grid, Stack, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead,
      TableRow,Dialog,DialogTitle,DialogContent,DialogActions,TextField,Select,MenuItem,FormControl,InputLabel,Chip,
      IconButton,Toolbar,Paper,InputAdornment,FormControlLabel,Checkbox
} from '@mui/material';
import {Delete as DeleteIcon,Edit as EditIcon,Visibility as ViewIcon,Search as SearchIcon,
      Add as AddIcon,Close as CloseIcon,Check as CheckIcon,ArrowBack as ArrowBackIcon
} from '@mui/icons-material';
import adminApi from '../../apiClaude/adminApi';
import authApi from '../../apiClaude/authApi';
import { useToast } from '../../components/Toast';

const JOB_TYPES = ['Full-Time', 'Part-Time', 'Contract', 'Freelance'];
const EXPERIENCE_LEVELS = ['Entry-Level', 'Mid-Level', 'Senior', 'Executive'];

export default function AdminJobsManagement() {
      const navigate = useNavigate();
      const { showSuccess, showError, ToastComponent } = useToast();

      const user = authApi.getStoredUser();
      const [loading, setLoading] = useState(true);
      const [jobs, setJobs] = useState([]);
      const [filteredJobs, setFilteredJobs] = useState([]);
      const [searchQuery, setSearchQuery] = useState('');
      const [statusFilter, setStatusFilter] = useState('all');
      const [page, setPage] = useState(1);
      const [limit, setLimit] = useState(10);
      const [totalJobs, setTotalJobs] = useState(0);

      const [createDialog, setCreateDialog] = useState(false);
      const [editingJob, setEditingJob] = useState(null);
      const [deleteDialog, setDeleteDialog] = useState({ open: false, jobId: null });
      const [submitting, setSubmitting] = useState(false);

      const [formData, setFormData] = useState({
            title: '',
            description: '',
            requirements: '',
            categoryId: '',
            jobType: 'Full-Time',
            experienceLevel: 'Mid-Level',
            salaryMin: '',
            salaryMax: '',
            location: '',
            remote: false,
            skillsRequired: [],
            companyId: ''
      });

      const [formErrors, setFormErrors] = useState({});

      useEffect(() => {
            if (user?.user_type !== 'admin') {
                  showError('Admin access required');
                  navigate('/');
                  return;
            }

            fetchJobs();
      }, [page, statusFilter]);

      const fetchJobs = async () => {
            try {
                  setLoading(true);
                  const filters = statusFilter !== 'all' ? { status: statusFilter } : {};
                  const data = await adminApi.getAllJobs(page, limit, filters);
                  setJobs(data.data || []);
                  setTotalJobs(data.total || 0);
                  setFilteredJobs(data.data || []);
            } catch (error) {
                  showError(error.message || 'Failed to fetch jobs');
            } finally {
                  setLoading(false);
            }
      };

      const handleSearch = (query) => {
            setSearchQuery(query);
            const filtered = jobs.filter(job =>
                  job.title.toLowerCase().includes(query.toLowerCase()) ||
                  job.location.toLowerCase().includes(query.toLowerCase())
            );
            setFilteredJobs(filtered);
      };

      const validateForm = () => {
            const errors = {};
            if (!formData.title.trim()) errors.title = 'Title required';
            if (!formData.description.trim()) errors.description = 'Description required';
            if (!formData.categoryId) errors.categoryId = 'Category required';
            if (!formData.location.trim()) errors.location = 'Location required';
            return errors;
      };

      const handleSubmit = async () => {
            const errors = validateForm();
            if (Object.keys(errors).length > 0) {
                  setFormErrors(errors);
                  return;
            }

            try {
                  setSubmitting(true);
                  const jobData = {
                        title: formData.title,
                        description: formData.description,
                        requirements: formData.requirements,
                        category_id: formData.categoryId,
                        job_type: formData.jobType,
                        experience_level: formData.experienceLevel,
                        salary_min: formData.salaryMin ? parseInt(formData.salaryMin) : null,
                        salary_max: formData.salaryMax ? parseInt(formData.salaryMax) : null,
                        location: formData.location,
                        remote: formData.remote,
                        skills_required: formData.skillsRequired,
                  };

                  if (editingJob) {
                        await adminApi.updateJob(editingJob.id, jobData);
                        showSuccess('Job updated successfully!');
                  } else {
                        await adminApi.createJob(jobData);
                        showSuccess('Job created successfully!');
                  }

                  setCreateDialog(false);
                  setEditingJob(null);
                  resetForm();
                  await fetchJobs();
            } catch (error) {
                  showError(error.message || 'Failed to save job');
            } finally {
                  setSubmitting(false);
            }
      };

      const handleDelete = async () => {
            try {
                  setSubmitting(true);
                  await adminApi.deleteJob(deleteDialog.jobId);
                  showSuccess('Job deleted successfully!');
                  setDeleteDialog({ open: false, jobId: null });
                  await fetchJobs();
            } catch (error) {
                  showError(error.message || 'Failed to delete job');
            } finally {
                  setSubmitting(false);
            }
      };

      const resetForm = () => {
            setFormData({
                  title: '',
                  description: '',
                  requirements: '',
                  categoryId: '',
                  jobType: 'Full-Time',
                  experienceLevel: 'Mid-Level',
                  salaryMin: '',
                  salaryMax: '',
                  location: '',
                  remote: false,
                  skillsRequired: [],
                  companyId: ''
            });
            setFormErrors({});
      };

      const openEditDialog = (job) => {
            setEditingJob(job);
            setFormData({
                  title: job.title,
                  description: job.description,
                  requirements: job.requirements || '',
                  categoryId: job.category_id,
                  jobType: job.job_type,
                  experienceLevel: job.experience_level,
                  salaryMin: job.salary_min || '',
                  salaryMax: job.salary_max || '',
                  location: job.location,
                  remote: job.remote || false,
                  skillsRequired: job.skills_required || [],
                  companyId: job.employer_id
            });
            setCreateDialog(true);
      };

      if (loading) {
            return (
                  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
                        <CircularProgress />
                  </Box>
            );
      }

      return (
            <Box>
                  <ToastComponent />
                  <Box sx={{ backgroundColor: '#f5f5f5', minHeight: '100vh', py: { xs: 2, sm: 3, md: 4 } }}>
                        <Container maxWidth="xl">
                              {/* Header */}
                              <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                                    <Box>
                                          <Typography variant="h4" sx={{ fontWeight: 700, fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' }, mb: 1 }}>
                                                📋 Jobs Management
                                          </Typography>
                                          <Typography variant="body1" sx={{ color: '#666', fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1rem' } }}>
                                                Create, edit, and manage job postings
                                          </Typography>
                                    </Box>
                                    <Stack direction="row" spacing={1}>
                                          <Button
                                                startIcon={<ArrowBackIcon />}
                                                onClick={() => navigate('/admin-dashboard')}
                                                sx={{ textTransform: 'none', fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}
                                          >
                                                Back
                                          </Button>
                                          <Button
                                                variant="contained"
                                                startIcon={<AddIcon />}
                                                onClick={() => {
                                                      resetForm();
                                                      setEditingJob(null);
                                                      setCreateDialog(true);
                                                }}
                                                sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}
                                          >
                                                New Job
                                          </Button>
                                    </Stack>
                              </Box>

                              {/* Filters */}
                              <Card sx={{ mb: 3 }}>
                                    <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                                          <Grid container spacing={2}>
                                                <Grid size={{ xs: 12, sm: 6, md:4 }}>
                                                      <TextField
                                                            fullWidth
                                                            placeholder="Search jobs..."
                                                            value={searchQuery}
                                                            onChange={(e) => handleSearch(e.target.value)}
                                                            size="small"
                                                            InputProps={{
                                                                  startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>
                                                            }}
                                                      />
                                                </Grid>
                                                <Grid size={{ xs: 12, sm: 6, md:4 }}>
                                                      <FormControl fullWidth size="small">
                                                            <InputLabel>Status</InputLabel>
                                                            <Select
                                                                  value={statusFilter}
                                                                  onChange={(e) => setStatusFilter(e.target.value)}
                                                                  label="Status"
                                                            >
                                                                  <MenuItem value="all">All Status</MenuItem>
                                                                  <MenuItem value="published">Published</MenuItem>
                                                                  <MenuItem value="draft">Draft</MenuItem>
                                                                  <MenuItem value="closed">Closed</MenuItem>
                                                            </Select>
                                                      </FormControl>
                                                </Grid>
                                          </Grid>
                                    </CardContent>
                              </Card>

                              {/* Jobs Table */}
                              <Card>
                                    <TableContainer>
                                          <Table>
                                                <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                                                      <TableRow>
                                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>Job Title</TableCell>
                                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>Company</TableCell>
                                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>Location</TableCell>
                                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>Status</TableCell>
                                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }} align="right">Actions</TableCell>
                                                      </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                      {filteredJobs.map(job => (
                                                            <TableRow key={job.id} hover>
                                                                  <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                              {job.title}
                                                                        </Typography>
                                                                  </TableCell>
                                                                  <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                        {job.company_name}
                                                                  </TableCell>
                                                                  <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                        {job.location}
                                                                  </TableCell>
                                                                  <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                        <Chip
                                                                              label={job.status}
                                                                              color={job.status === 'published' ? 'success' : job.status === 'draft' ? 'warning' : 'error'}
                                                                              size="small"
                                                                        />
                                                                  </TableCell>
                                                                  <TableCell align="right">
                                                                        <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                                                                              <IconButton
                                                                                    size="small"
                                                                                    onClick={() => openEditDialog(job)}
                                                                                    sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem' } }}
                                                                              >
                                                                                    <EditIcon fontSize="small" />
                                                                              </IconButton>
                                                                              <IconButton
                                                                                    size="small"
                                                                                    color="error"
                                                                                    onClick={() => setDeleteDialog({ open: true, jobId: job.id })}
                                                                              >
                                                                                    <DeleteIcon fontSize="small" />
                                                                              </IconButton>
                                                                        </Stack>
                                                                  </TableCell>
                                                            </TableRow>
                                                      ))}
                                                </TableBody>
                                          </Table>
                                    </TableContainer>
                              </Card>

                              {/* Pagination Info */}
                              <Box sx={{ mt: 2, textAlign: 'center' }}>
                                    <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                          Showing {filteredJobs.length} of {totalJobs} jobs
                                    </Typography>
                              </Box>
                        </Container>
                  </Box>

                  {/* Create/Edit Job Dialog */}
                  <Dialog open={createDialog} onClose={() => setCreateDialog(false)} maxWidth="md" fullWidth>
                        <DialogTitle sx={{ fontSize: { xs: '1rem', sm: '1.1rem', md: '1.25rem' } }}>
                              {editingJob ? '✏️ Edit Job' : '➕ Create New Job'}
                        </DialogTitle>
                        <DialogContent sx={{ pt: 2 }}>
                              <Stack spacing={2}>
                                    <TextField
                                          fullWidth
                                          label="Job Title"
                                          value={formData.title}
                                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                          error={!!formErrors.title}
                                          helperText={formErrors.title}
                                          size="small"
                                    />

                                    <TextField
                                          fullWidth
                                          label="Description"
                                          multiline
                                          rows={4}
                                          value={formData.description}
                                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                          error={!!formErrors.description}
                                          helperText={formErrors.description}
                                    />

                                    <Grid container spacing={2}>
                                          <Grid size={{ xs: 12, sm: 6 }}>
                                                <FormControl fullWidth size="small">
                                                      <InputLabel>Category</InputLabel>
                                                      <Select
                                                            value={formData.categoryId}
                                                            onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                                                            label="Category"
                                                      >
                                                            <MenuItem value="">Select Category</MenuItem>
                                                            <MenuItem value="1">Technology</MenuItem>
                                                            <MenuItem value="2">Finance</MenuItem>
                                                      </Select>
                                                </FormControl>
                                          </Grid>
                                          <Grid size={{ xs: 12, sm: 6 }}>
                                                <FormControl fullWidth size="small">
                                                      <InputLabel>Job Type</InputLabel>
                                                      <Select
                                                            value={formData.jobType}
                                                            onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
                                                            label="Job Type"
                                                      >
                                                            {JOB_TYPES.map(type => <MenuItem key={type} value={type}>{type}</MenuItem>)}
                                                      </Select>
                                                </FormControl>
                                          </Grid>
                                    </Grid>

                                    <TextField
                                          fullWidth
                                          label="Location"
                                          value={formData.location}
                                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                          error={!!formErrors.location}
                                          helperText={formErrors.location}
                                          size="small"
                                    />

                                    <FormControlLabel
                                          control={
                                                <Checkbox
                                                      checked={formData.remote}
                                                      onChange={(e) => setFormData({ ...formData, remote: e.target.checked })}
                                                />
                                          }
                                          label="Remote Position"
                                    />
                              </Stack>
                        </DialogContent>
                        <DialogActions>
                              <Button onClick={() => setCreateDialog(false)}>Cancel</Button>
                              <Button
                                    variant="contained"
                                    onClick={handleSubmit}
                                    disabled={submitting}
                              >
                                    {submitting ? 'Saving...' : editingJob ? 'Update' : 'Create'}
                              </Button>
                        </DialogActions>
                  </Dialog>

                  {/* Delete Dialog */}
                  <Dialog open={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, jobId: null })}>
                        <DialogTitle>Delete Job?</DialogTitle>
                        <DialogContent>
                              <Typography>
                                    Are you sure you want to delete this job? This action cannot be undone.
                              </Typography>
                        </DialogContent>
                        <DialogActions>
                              <Button onClick={() => setDeleteDialog({ open: false, jobId: null })}>Cancel</Button>
                              <Button
                                    variant="contained"
                                    color="error"
                                    onClick={handleDelete}
                                    disabled={submitting}
                              >
                                    {submitting ? 'Deleting...' : 'Delete'}
                              </Button>
                        </DialogActions>
                  </Dialog>
            </Box>
      );
}