


// src/pages/PostJob.jsx - UPDATED WITH DYNAMIC CATEGORIES
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {Box,Container,Card,CardContent,Typography,TextField,Button,Grid,Stack,CircularProgress,Alert,Chip,FormControl,InputLabel,Select,MenuItem,FormGroup,FormControlLabel,Checkbox,Divider,Paper} from '@mui/material';
import {Save as SaveIcon,Clear as ClearIcon,ArrowBack as ArrowBackIcon,Info as InfoIcon} from '@mui/icons-material';
import jobsApi from '../../apiClaude/jobsApi';
import subscriptionApi from '../../apiClaude/subscriptionApi';
import authApi from '../../apiClaude/authApi';
import { useToast } from '../../components/Toast';
import axios from '../../config/axios';

const JOB_TYPES = ['Full-Time', 'Part-Time', 'Contract', 'Freelance', 'Temporary'];
const EXPERIENCE_LEVELS = ['Entry-Level', 'Mid-Level', 'Senior', 'Executive'];

export default function PostJob() {
      const navigate = useNavigate();
      const { jobId } = useParams();
      const { showSuccess, showError, ToastComponent } = useToast();

      const user = authApi.getStoredUser();
      const [loading, setLoading] = useState(jobId ? true : false);
      const [submitting, setSubmitting] = useState(false);
      const [subscription, setSubscription] = useState(null);
      const [categories, setCategories] = useState([]);
      const [categoriesLoading, setCategoriesLoading] = useState(true);
      const [skillInput, setSkillInput] = useState('');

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
      });

      const [errors, setErrors] = useState({});

      useEffect(() => {
            if (user?.user_type !== 'employer') {
                  showError('Only employers can post jobs');
                  navigate('/');
                  return;
            }

            fetchInitialData();
      }, []);

      const fetchInitialData = async () => {
            try {
                  // Fetch categories from API
                  const categoriesResponse = await axios.get('/job-categories');
                  setCategories(categoriesResponse.data.data || []);

                  // Fetch subscription to check limits
                  const sub = await subscriptionApi.getMySubscription();
                  setSubscription(sub);

                  // If editing, fetch job details
                  if (jobId) {
                        const job = await jobsApi.getJobById(jobId);
                        setFormData({
                              title: job.title || '',
                              description: job.description || '',
                              requirements: job.requirements || '',
                              categoryId: job.category_id || '',
                              jobType: job.job_type || 'Full-Time',
                              experienceLevel: job.experience_level || 'Mid-Level',
                              salaryMin: job.salary_min || '',
                              salaryMax: job.salary_max || '',
                              location: job.location || '',
                              remote: job.remote || false,
                              skillsRequired: job.skills_required || [],
                        });
                  }
            } catch (error) {
                  showError(error.message || 'Failed to load data');
                  // If categories fail to load, show error and prevent form submission
                  if (error.message.includes('categories')) {
                        setErrors({ categories: 'Failed to load job categories. Please refresh the page.' });
                  }
            } finally {
                  setLoading(false);
                  setCategoriesLoading(false);
            }
      };

      const validateForm = () => {
            const newErrors = {};

            if (!formData.title.trim()) {
                  newErrors.title = 'Job title is required';
            }

            if (!formData.description.trim()) {
                  newErrors.description = 'Job description is required';
            } else if (formData.description.length < 100) {
                  newErrors.description = 'Description should be at least 100 characters';
            }

            if (!formData.categoryId) {
                  newErrors.categoryId = 'Job category is required';
            } else {
                  // Verify category exists
                  const categoryExists = categories.some(cat => cat.id == formData.categoryId);
                  if (!categoryExists) {
                        newErrors.categoryId = 'Invalid category selected. Please refresh and try again.';
                  }
            }

            if (!formData.location.trim()) {
                  newErrors.location = 'Location is required';
            }

            if (formData.salaryMin && formData.salaryMax) {
                  if (parseInt(formData.salaryMin) > parseInt(formData.salaryMax)) {
                        newErrors.salaryMax = 'Max salary must be greater than min salary';
                  }
            }

            if (formData.skillsRequired.length === 0) {
                  newErrors.skillsRequired = 'At least one skill is required';
            }

            return newErrors;
      };

      const handleChange = (e) => {
            const { name, value, type, checked } = e.target;
            setFormData(prev => ({
                  ...prev,
                  [name]: type === 'checkbox' ? checked : value
            }));
            if (errors[name]) {
                  setErrors(prev => ({
                        ...prev,
                        [name]: ''
                  }));
            }
      };

      const handleAddSkill = () => {
            if (skillInput.trim() && !formData.skillsRequired.includes(skillInput.trim())) {
                  setFormData(prev => ({
                        ...prev,
                        skillsRequired: [...prev.skillsRequired, skillInput.trim()]
                  }));
                  setSkillInput('');
            }
      };

      const handleRemoveSkill = (skill) => {
            setFormData(prev => ({
                  ...prev,
                  skillsRequired: prev.skillsRequired.filter(s => s !== skill)
            }));
      };

      const handleSubmit = async () => {
            const newErrors = validateForm();
            if (Object.keys(newErrors).length > 0) {
                  setErrors(newErrors);
                  showError('Please fix the errors before submitting');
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

                  if (jobId) {
                        await jobsApi.updateJob(jobId, jobData);
                        showSuccess('Job updated successfully!');
                  } else {
                        await jobsApi.createJob(jobData);
                        showSuccess('Job posted successfully!');
                  }

                  // setTimeout(() => navigate('/employer-dashboard'), 1500);
                  setTimeout(() => navigate('/employer-jobs'), 1500);
            } catch (error) {
                  console.error('Job submission error:', error);

                  // Better error messages for common issues
                  if (error.message.includes('foreign key')) {
                        showError('Invalid category selected. Please refresh and try again.');
                        setErrors({ categoryId: 'Invalid category. Please select a valid one.' });
                  } else if (error.message.includes('limit')) {
                        showError('You have reached your job posting limit. Please upgrade your plan.');
                  } else {
                        showError(error.message || 'Failed to save job');
                  }
            } finally {
                  setSubmitting(false);
            }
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
                  <Box sx={{ backgroundColor: '#000000', minHeight: '100vh', py: { xs: 2, sm: 3, md: 4 } }}>
                        <Container maxWidth="md">
                              {/* Header */}
                              <Box sx={{ mb: { xs: 2, sm: 3, md: 4 } }}>
                                    <Button
                                          startIcon={<ArrowBackIcon />}
                                          onClick={() => navigate('/employer-dashboard')}
                                          sx={{ mb: 2, textTransform: 'none', color: '#fff' }}
                                    >
                                          Back
                                    </Button>

                                    <Typography
                                          variant="h4"
                                          sx={{
                                                fontWeight: 700,
                                                fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' },
                                                mb: 1,
                                                color: '#fff'
                                          }}
                                    >
                                          {jobId ? '✏️ Edit Job Offer' : '📝 Post a New Job Offer'}
                                    </Typography>

                                    <Typography
                                          variant="body1"
                                          sx={{
                                                color: '#999',
                                                fontSize: { xs: '0.875rem', sm: '0.95rem', md: '1rem' }
                                          }}
                                    >
                                          {jobId
                                                ? 'Update your job listing details'
                                                : 'Create a new job opportunity and attract top talent'}
                                    </Typography>
                              </Box>

                              {/* Error Alert */}
                              {errors.categories && (
                                    <Alert severity="error" sx={{ mb: 3 }}>
                                          {errors.categories}
                                          <Button
                                                size="small"
                                                sx={{ ml: 2 }}
                                                onClick={() => window.location.reload()}
                                          >
                                                Reload Page
                                          </Button>
                                    </Alert>
                              )}

                              {/* Subscription Info */}
                              {subscription && (
                                    <Alert severity="info" sx={{ mb: 3 }}>
                                          <strong>{subscription.plan_name} Plan:</strong> You have{' '}
                                          {subscription.job_posts_limit === -1
                                                ? 'unlimited'
                                                : subscription.job_posts_limit - subscription.jobs_posted || subscription.job_posts_limit}{' '}
                                          job posts remaining this month
                                    </Alert>
                              )}

                              {/* Main Form */}
                              <Card sx={{ p: { xs: 2, sm: 3, md: 4 }, backgroundColor: '#1a1a1a', color: '#fff' }}>
                                    <CardContent sx={{ p: 0 }}>
                                          <Stack spacing={4}>
                                                {/* Basic Information */}
                                                <Box>
                                                      <Typography
                                                            variant="h6"
                                                            sx={{
                                                                  fontWeight: 700,
                                                                  mb: 2,
                                                                  fontSize: { xs: '1rem', sm: '1.1rem', md: '1.2rem' }
                                                            }}
                                                      >
                                                            📌 Basic Information
                                                      </Typography>

                                                      <Stack spacing={2}>
                                                            <TextField
                                                                  fullWidth
                                                                  label="Job Title"
                                                                  name="title"
                                                                  value={formData.title}
                                                                  onChange={handleChange}
                                                                  error={!!errors.title}
                                                                  helperText={errors.title}
                                                                  disabled={submitting}
                                                                  placeholder="e.g., Senior React Developer"
                                                                  variant="outlined"
                                                                  sx={{
                                                                        '& .MuiOutlinedInput-root': {
                                                                              color: '#fff',
                                                                              '& fieldset': { borderColor: '#444' },
                                                                              '&:hover fieldset': { borderColor: '#666' },
                                                                        },
                                                                        '& .MuiOutlinedInput-input::placeholder': {
                                                                              color: '#666',
                                                                              opacity: 1,
                                                                        },
                                                                  }}
                                                            />

                                                            <TextField
                                                                  fullWidth
                                                                  multiline
                                                                  rows={4}
                                                                  label="Job Description"
                                                                  name="description"
                                                                  value={formData.description}
                                                                  onChange={handleChange}
                                                                  error={!!errors.description}
                                                                  helperText={errors.description}
                                                                  disabled={submitting}
                                                                  placeholder="Describe the job, responsibilities, and what makes it interesting..."
                                                                  variant="outlined"
                                                                  sx={{
                                                                        '& .MuiOutlinedInput-root': {
                                                                              color: '#fff',
                                                                              '& fieldset': { borderColor: '#444' },
                                                                        },
                                                                  }}
                                                            />

                                                            <TextField
                                                                  fullWidth
                                                                  multiline
                                                                  rows={3}
                                                                  label="Requirements (Optional)"
                                                                  name="requirements"
                                                                  value={formData.requirements}
                                                                  onChange={handleChange}
                                                                  disabled={submitting}
                                                                  placeholder="List specific requirements or qualifications..."
                                                                  variant="outlined"
                                                                  sx={{
                                                                        '& .MuiOutlinedInput-root': {
                                                                              color: '#fff',
                                                                              '& fieldset': { borderColor: '#444' },
                                                                        },
                                                                  }}
                                                            />

                                                            {/* Category - Now from API */}
                                                            {categoriesLoading ? (
                                                                  <Box sx={{ py: 2 }}>
                                                                        <CircularProgress size={24} />
                                                                  </Box>
                                                            ) : (
                                                                  <FormControl fullWidth error={!!errors.categoryId}>
                                                                        <InputLabel sx={{ color: '#999' }}>Job Category *</InputLabel>
                                                                        <Select
                                                                              name="categoryId"
                                                                              value={formData.categoryId}
                                                                              onChange={handleChange}
                                                                              disabled={submitting || categories.length === 0}
                                                                              label="Job Category *"
                                                                              sx={{
                                                                                    color: '#fff',
                                                                                    '& .MuiOutlinedInput-notchedOutline': { borderColor: '#444' },
                                                                                    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#666' },
                                                                              }}
                                                                        >
                                                                              {categories.length === 0 ? (
                                                                                    <MenuItem disabled>
                                                                                          No categories available. Please refresh.
                                                                                    </MenuItem>
                                                                              ) : (
                                                                                    categories.map(cat => (
                                                                                          <MenuItem key={cat.id} value={cat.id}>
                                                                                                {cat.icon} {cat.name}
                                                                                          </MenuItem>
                                                                                    ))
                                                                              )}
                                                                        </Select>
                                                                        {errors.categoryId && (
                                                                              <Typography variant="caption" sx={{ color: '#f44336', mt: 1 }}>
                                                                                    {errors.categoryId}
                                                                              </Typography>
                                                                        )}
                                                                  </FormControl>
                                                            )}
                                                      </Stack>
                                                </Box>

                                                <Divider sx={{ borderColor: '#444' }} />

                                                {/* Job Details */}
                                                <Box>
                                                      <Typography
                                                            variant="h6"
                                                            sx={{
                                                                  fontWeight: 700,
                                                                  mb: 2,
                                                                  fontSize: { xs: '1rem', sm: '1.1rem', md: '1.2rem' }
                                                            }}
                                                      >
                                                            💼 Job Details
                                                      </Typography>

                                                      <Grid container spacing={2}>
                                                            <Grid item xs={12} sm={6}>
                                                                  <FormControl fullWidth>
                                                                        <InputLabel sx={{ color: '#999' }}>Job Type</InputLabel>
                                                                        <Select
                                                                              name="jobType"
                                                                              value={formData.jobType}
                                                                              onChange={handleChange}
                                                                              disabled={submitting}
                                                                              label="Job Type"
                                                                              sx={{
                                                                                    color: '#fff',
                                                                                    '& .MuiOutlinedInput-notchedOutline': { borderColor: '#444' },
                                                                              }}
                                                                        >
                                                                              {JOB_TYPES.map(type => (
                                                                                    <MenuItem key={type} value={type}>
                                                                                          {type}
                                                                                    </MenuItem>
                                                                              ))}
                                                                        </Select>
                                                                  </FormControl>
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                  <FormControl fullWidth>
                                                                        <InputLabel sx={{ color: '#999' }}>Experience Level</InputLabel>
                                                                        <Select
                                                                              name="experienceLevel"
                                                                              value={formData.experienceLevel}
                                                                              onChange={handleChange}
                                                                              disabled={submitting}
                                                                              label="Experience Level"
                                                                              sx={{
                                                                                    color: '#fff',
                                                                                    '& .MuiOutlinedInput-notchedOutline': { borderColor: '#444' },
                                                                              }}
                                                                        >
                                                                              {EXPERIENCE_LEVELS.map(level => (
                                                                                    <MenuItem key={level} value={level}>
                                                                                          {level}
                                                                                    </MenuItem>
                                                                              ))}
                                                                        </Select>
                                                                  </FormControl>
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                  <TextField
                                                                        fullWidth
                                                                        type="number"
                                                                        label="Min Salary (Optional)"
                                                                        name="salaryMin"
                                                                        value={formData.salaryMin}
                                                                        onChange={handleChange}
                                                                        disabled={submitting}
                                                                        placeholder="0"
                                                                        variant="outlined"
                                                                        sx={{
                                                                              '& .MuiOutlinedInput-root': {
                                                                                    color: '#fff',
                                                                                    '& fieldset': { borderColor: '#444' },
                                                                              },
                                                                        }}
                                                                  />
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                  <TextField
                                                                        fullWidth
                                                                        type="number"
                                                                        label="Max Salary (Optional)"
                                                                        name="salaryMax"
                                                                        value={formData.salaryMax}
                                                                        onChange={handleChange}
                                                                        error={!!errors.salaryMax}
                                                                        helperText={errors.salaryMax}
                                                                        disabled={submitting}
                                                                        placeholder="0"
                                                                        variant="outlined"
                                                                        sx={{
                                                                              '& .MuiOutlinedInput-root': {
                                                                                    color: '#fff',
                                                                                    '& fieldset': { borderColor: '#444' },
                                                                              },
                                                                        }}
                                                                  />
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                  <TextField
                                                                        fullWidth
                                                                        label="Location"
                                                                        name="location"
                                                                        value={formData.location}
                                                                        onChange={handleChange}
                                                                        error={!!errors.location}
                                                                        helperText={errors.location}
                                                                        disabled={submitting}
                                                                        placeholder="e.g., Kuwait City"
                                                                        variant="outlined"
                                                                        sx={{
                                                                              '& .MuiOutlinedInput-root': {
                                                                                    color: '#fff',
                                                                                    '& fieldset': { borderColor: '#444' },
                                                                              },
                                                                        }}
                                                                  />
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                  <FormControlLabel
                                                                        control={
                                                                              <Checkbox
                                                                                    name="remote"
                                                                                    checked={formData.remote}
                                                                                    onChange={handleChange}
                                                                                    disabled={submitting}
                                                                                    sx={{ color: '#1976d2' }}
                                                                              />
                                                                        }
                                                                        label={<Typography sx={{ color: '#fff' }}>Remote Available</Typography>}
                                                                  />
                                                            </Grid>
                                                      </Grid>
                                                </Box>

                                                <Divider sx={{ borderColor: '#444' }} />

                                                {/* Skills */}
                                                <Box>
                                                      <Typography
                                                            variant="h6"
                                                            sx={{
                                                                  fontWeight: 700,
                                                                  mb: 2,
                                                                  fontSize: { xs: '1rem', sm: '1.1rem', md: '1.2rem' }
                                                            }}
                                                      >
                                                            🎯 Required Skills
                                                      </Typography>

                                                      <Stack spacing={2}>
                                                            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                                                  <TextField
                                                                        placeholder="Add a skill"
                                                                        value={skillInput}
                                                                        onChange={(e) => setSkillInput(e.target.value)}
                                                                        onKeyPress={(e) => {
                                                                              if (e.key === 'Enter') {
                                                                                    e.preventDefault();
                                                                                    handleAddSkill();
                                                                              }
                                                                        }}
                                                                        disabled={submitting}
                                                                        size="small"
                                                                        sx={{
                                                                              flex: 1,
                                                                              minWidth: '200px',
                                                                              '& .MuiOutlinedInput-root': {
                                                                                    color: '#fff',
                                                                                    '& fieldset': { borderColor: '#444' },
                                                                              },
                                                                        }}
                                                                  />
                                                                  <Button
                                                                        variant="outlined"
                                                                        onClick={handleAddSkill}
                                                                        disabled={!skillInput.trim() || submitting}
                                                                        sx={{
                                                                              textTransform: 'none',
                                                                              borderColor: '#444',
                                                                              color: '#1976d2',
                                                                        }}
                                                                  >
                                                                        Add Skill
                                                                  </Button>
                                                            </Box>

                                                            {errors.skillsRequired && (
                                                                  <Typography variant="caption" sx={{ color: '#f44336' }}>
                                                                        {errors.skillsRequired}
                                                                  </Typography>
                                                            )}

                                                            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                                                  {formData.skillsRequired.map(skill => (
                                                                        <Chip
                                                                              key={skill}
                                                                              label={skill}
                                                                              onDelete={() => handleRemoveSkill(skill)}
                                                                              color="primary"
                                                                              variant="outlined"
                                                                        />
                                                                  ))}
                                                            </Box>
                                                      </Stack>
                                                </Box>
                                          </Stack>
                                    </CardContent>
                              </Card>





                              {/* Action Buttons */}
                              <Paper
                                    elevation={3}
                                    sx={{
                                          position: 'sticky',
                                          bottom: 0,
                                          p: { xs: 2, sm: 2.5, md: 3 },
                                          backgroundColor: '#181717',
                                          display: 'flex',
                                          gap: 1,
                                          justifyContent: 'center',
                                          flexDirection: { xs: 'column', sm: 'row' }
                                    }}
                              >
                                    <Button
                                          variant="outlined"
                                          startIcon={<ClearIcon />}
                                          onClick={() => {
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
                                                });
                                                setErrors({});
                                          }}
                                          disabled={submitting}
                                          fullWidth
                                          sx={{ fontSize: { xs: '0.85rem', sm: '0.9rem', md: '1rem' } }}
                                    >
                                          Clear Form
                                    </Button>

                                    <Button
                                          variant="contained"
                                          startIcon={<SaveIcon />}
                                          onClick={handleSubmit}
                                          disabled={submitting || categories.length === 0}
                                          fullWidth
                                          sx={{ fontSize: { xs: '0.85rem', sm: '0.9rem', md: '1rem' } }}
                                    >
                                          {submitting ? 'Saving...' : jobId ? 'Update Job' : 'Post Job'}
                                    </Button>
                              </Paper>

                              {/* Info Card */}
                              <Card sx={{ mt: 3, backgroundColor: '#181717' }}>
                                    <CardContent>
                                          <Stack direction="row" spacing={1} alignItems="flex-start">
                                                <InfoIcon sx={{ color: '#1976d2', mt: 0.5, flexShrink: 0 }} />
                                                <Box>
                                                      <Typography
                                                            variant="body2"
                                                            sx={{
                                                                  color: '#1976d2',
                                                                  fontWeight: 600,
                                                                  fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.95rem' }
                                                            }}
                                                      >
                                                            Pro Tips:
                                                      </Typography>
                                                      <Typography
                                                            variant="body2"
                                                            sx={{
                                                                  color: '#ffffff',
                                                                  mt: 1,
                                                                  fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.9rem' }
                                                            }}
                                                      >
                                                            • Make sure you select a valid job category from the list<br />
                                                            • Write detailed job descriptions to attract better candidates<br />
                                                            • Include specific requirements and qualifications<br />
                                                            • Add multiple relevant skills to increase visibility<br />
                                                            • Use realistic salary ranges for your market
                                                      </Typography>
                                                </Box>
                                          </Stack>
                                    </CardContent>
                              </Card>
                        </Container>
                  </Box>
            </Box>
      );
}
