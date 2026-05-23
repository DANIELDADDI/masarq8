// // src/pages/PostJob.jsx
// import { useState, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import {Box,Container,Card,CardContent,Typography,TextField,Button,Grid,Stack,CircularProgress,Alert,Chip,FormControl,InputLabel,
//       Select,MenuItem,FormGroup,FormControlLabel,Checkbox,Divider,Paper
// } from '@mui/material';
// import {Save as SaveIcon,Clear as ClearIcon,ArrowBack as ArrowBackIcon,Info as InfoIcon} from '@mui/icons-material';
// import jobsApi from '../../apiClaude/jobsApi';
// import subscriptionApi from '../../apiClaude/subscriptionApi';
// import authApi from '../../apiClaude/authApi';
// import { useToast } from '../../components/Toast';


// const JOB_TYPES = ['Full-Time', 'Part-Time', 'Contract', 'Freelance', 'Temporary'];
// const EXPERIENCE_LEVELS = ['Entry-Level', 'Mid-Level', 'Senior', 'Executive'];

// export default function PostJob() {
//       const navigate = useNavigate();
//       const { jobId } = useParams();
//       const { showSuccess, showError, ToastComponent } = useToast();

//       const user = authApi.getStoredUser();
//       const [loading, setLoading] = useState(jobId ? true : false);
//       const [submitting, setSubmitting] = useState(false);
//       const [subscription, setSubscription] = useState(null);
//       const [categories, setCategories] = useState([]);
//       const [skillInput, setSkillInput] = useState('');

//       const [formData, setFormData] = useState({
//             title: '',
//             description: '',
//             requirements: '',
//             categoryId: '',
//             jobType: 'Full-Time',
//             experienceLevel: 'Mid-Level',
//             salaryMin: '',
//             salaryMax: '',
//             location: '',
//             remote: false,
//             skillsRequired: [],
//       });

//       const [errors, setErrors] = useState({});

//       useEffect(() => {
//             if (user?.user_type !== 'employer') {
//                   showError('Only employers can post jobs');
//                   navigate('/');
//                   return;
//             }

//             fetchInitialData();
//       }, []);

//       const fetchInitialData = async () => {
//             try {
//                   // Fetch subscription to check limits
//                   const sub = await subscriptionApi.getMySubscription();
//                   setSubscription(sub);

//                   // Fetch categories (from jobs API or static)
//                   // For now using static categories
//                   const jobCategories = [
//                         { id: 1, name: 'Technology' },
//                         { id: 2, name: 'Finance' },
//                         { id: 3, name: 'Healthcare' },
//                         { id: 4, name: 'Sales & Marketing' },
//                         { id: 5, name: 'Education' },
//                         { id: 6, name: 'Engineering' },
//                         { id: 7, name: 'Hospitality' },
//                         { id: 8, name: 'Agriculture' }
//                   ];
//                   setCategories(jobCategories);

//                   // If editing, fetch job details
//                   if (jobId) {
//                         const job = await jobsApi.getJobById(jobId);
//                         setFormData({
//                               title: job.title || '',
//                               description: job.description || '',
//                               requirements: job.requirements || '',
//                               categoryId: job.category_id || '',
//                               jobType: job.job_type || 'Full-Time',
//                               experienceLevel: job.experience_level || 'Mid-Level',
//                               salaryMin: job.salary_min || '',
//                               salaryMax: job.salary_max || '',
//                               location: job.location || '',
//                               remote: job.remote || false,
//                               skillsRequired: job.skills_required || [],
//                         });
//                   }
//             } catch (error) {
//                   showError(error.message || 'Failed to load data');
//             } finally {
//                   setLoading(false);
//             }
//       };

//       const validateForm = () => {
//             const newErrors = {};

//             if (!formData.title.trim()) {
//                   newErrors.title = 'Job title is required';
//             }

//             if (!formData.description.trim()) {
//                   newErrors.description = 'Job description is required';
//             } else if (formData.description.length < 100) {
//                   newErrors.description = 'Description should be at least 100 characters';
//             }

//             if (!formData.categoryId) {
//                   newErrors.categoryId = 'Job category is required';
//             }

//             if (!formData.location.trim()) {
//                   newErrors.location = 'Location is required';
//             }

//             if (formData.salaryMin && formData.salaryMax) {
//                   if (parseInt(formData.salaryMin) > parseInt(formData.salaryMax)) {
//                         newErrors.salaryMax = 'Max salary must be greater than min salary';
//                   }
//             }

//             if (formData.skillsRequired.length === 0) {
//                   newErrors.skillsRequired = 'At least one skill is required';
//             }

//             return newErrors;
//       };

//       const handleChange = (e) => {
//             const { name, value, type, checked } = e.target;
//             setFormData(prev => ({
//                   ...prev,
//                   [name]: type === 'checkbox' ? checked : value
//             }));
//             if (errors[name]) {
//                   setErrors(prev => ({
//                         ...prev,
//                         [name]: ''
//                   }));
//             }
//       };

//       const handleAddSkill = () => {
//             if (skillInput.trim() && !formData.skillsRequired.includes(skillInput.trim())) {
//                   setFormData(prev => ({
//                         ...prev,
//                         skillsRequired: [...prev.skillsRequired, skillInput.trim()]
//                   }));
//                   setSkillInput('');
//             }
//       };

//       const handleRemoveSkill = (skill) => {
//             setFormData(prev => ({
//                   ...prev,
//                   skillsRequired: prev.skillsRequired.filter(s => s !== skill)
//             }));
//       };

//       const handleSubmit = async () => {
//             const newErrors = validateForm();
//             if (Object.keys(newErrors).length > 0) {
//                   setErrors(newErrors);
//                   showError('Please fix the errors before submitting');
//                   return;
//             }

//             try {
//                   setSubmitting(true);

//                   const jobData = {
//                         title: formData.title,
//                         description: formData.description,
//                         requirements: formData.requirements,
//                         category_id: formData.categoryId,
//                         job_type: formData.jobType,
//                         experience_level: formData.experienceLevel,
//                         salary_min: formData.salaryMin ? parseInt(formData.salaryMin) : null,
//                         salary_max: formData.salaryMax ? parseInt(formData.salaryMax) : null,
//                         location: formData.location,
//                         remote: formData.remote,
//                         skills_required: formData.skillsRequired,
//                   };

//                   if (jobId) {
//                         await jobsApi.updateJob(jobId, jobData);
//                         showSuccess('Job updated successfully!');
//                   } else {
//                         await jobsApi.createJob(jobData);
//                         showSuccess('Job posted successfully!');
//                   }

//                   setTimeout(() => navigate('/employer-jobs'), 1500);
//             } catch (error) {
//                   showError(error.message || 'Failed to save job');
//             } finally {
//                   setSubmitting(false);
//             }
//       };

//       if (loading) {
//             return (
//                   <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
//                         <CircularProgress />
//                   </Box>
//             );
//       }

//       return (
//             <>
//                   <ToastComponent />
//                   <Box sx={{ backgroundColor: '#000000', minHeight: '100vh', py: { xs: 2, sm: 3, md: 4 } }}>
//                         <Container maxWidth="md">
//                               {/* Header */}
//                               <Box  sx={{ mb: { xs: 2, sm: 3, md: 4 } }}>
//                                     <Button
//                                           startIcon={<ArrowBackIcon />}
//                                           onClick={() => navigate('/employer-jobs')}
//                                           sx={{ mb: 2, textTransform: 'none' }}
//                                     >
//                                           Back
//                                     </Button>

//                                     <Typography
//                                           variant="h4"
//                                           sx={{
//                                                 fontWeight: 700,
//                                                 fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' },
//                                                 mb: 1
//                                           }}
//                                     >
//                                           {jobId ? '✏️ Edit Job Offer' : '📝 Post a New Job Offer'}
//                                     </Typography>

//                                     <Typography
//                                           variant="body1"
//                                           sx={{
//                                                 color: '#666',
//                                                 fontSize: { xs: '0.875rem', sm: '0.95rem', md: '1rem' }
//                                           }}
//                                     >
//                                           {jobId
//                                                 ? 'Update your job listing details'
//                                                 : 'Create a new job opportunity and attract top talent'}
//                                     </Typography>
//                               </Box>

//                               {/* Subscription Alert */}
//                               {subscription && (
//                                     <Alert
//                                           severity={subscription.remaining_posts > 5 ? 'success' : 'warning'}
//                                           sx={{ mb: 3, fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}
//                                     >
//                                           📊 Posts Remaining: <strong>{subscription.remaining_posts}</strong> / {subscription.job_posts_limit === -1 ? '∞' : subscription.job_posts_limit}
//                                           {subscription.remaining_posts <= 0 && (
//                                                 <>
//                                                       {' '}
//                                                       <Button
//                                                             size="small"
//                                                             onClick={() => navigate('/subscriptions')}
//                                                             sx={{ ml: 1, textDecoration: 'underline' }}
//                                                       >
//                                                             Upgrade Plan
//                                                       </Button>
//                                                 </>
//                                           )}
//                                     </Alert>
//                               )}




//                               {/* Main Form */}
//                               <Card sx={{ mb: 3 }}>
//                                     <CardContent sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
//                                           <Stack spacing={3}>

                                                
//                                                 {/* Basic Information */}
//                                                 <Box>
//                                                       <Typography
//                                                             variant="h6"
//                                                             sx={{
//                                                                   fontWeight: 700,
//                                                                   fontSize: { xs: '0.95rem', sm: '1.1rem', md: '1.25rem' },
//                                                                   mb: 2
//                                                             }}
//                                                       >
//                                                             💼 Basic Information
//                                                       </Typography>

//                                                       <Grid container spacing={2}>
//                                                             <Grid size={{xs:12}} >
//                                                                   <TextField
//                                                                         fullWidth
//                                                                         label="Job Title"
//                                                                         name="title"
//                                                                         value={formData.title}
//                                                                         onChange={handleChange}
//                                                                         error={!!errors.title}
//                                                                         helperText={errors.title}
//                                                                         disabled={submitting}
//                                                                         placeholder="e.g., Senior React Developer"
//                                                                         inputProps={{ style: { fontSize: { xs: '0.9rem', sm: '1rem' } } }}
//                                                                   />
//                                                             </Grid>

//                                                             <Grid size={{xs:12, sm:6}} >
//                                                                   <FormControl fullWidth error={!!errors.categoryId}>
//                                                                         <InputLabel>Job Category</InputLabel>
//                                                                         <Select
//                                                                               name="categoryId"
//                                                                               value={formData.categoryId}
//                                                                               onChange={handleChange}
//                                                                               label="Job Category"
//                                                                               disabled={submitting}
//                                                                         >
//                                                                               <MenuItem value="">Select Category</MenuItem>
//                                                                               {categories.map(cat => (
//                                                                                     <MenuItem key={cat.id} value={cat.id}>
//                                                                                           {cat.name}
//                                                                                     </MenuItem>
//                                                                               ))}
//                                                                         </Select>
//                                                                   </FormControl>
//                                                                   {errors.categoryId && (
//                                                                         <Typography variant="caption" sx={{ color: '#d32f2f', mt: 0.5, display: 'block' }}>
//                                                                               {errors.categoryId}
//                                                                         </Typography>
//                                                                   )}
//                                                             </Grid>

//                                                             <Grid size={{ xs: 12, sm: 6 }}>
//                                                                   <FormControl fullWidth>
//                                                                         <InputLabel>Job Type</InputLabel>
//                                                                         <Select
//                                                                               name="jobType"
//                                                                               value={formData.jobType}
//                                                                               onChange={handleChange}
//                                                                               label="Job Type"
//                                                                               disabled={submitting}
//                                                                         >
//                                                                               {JOB_TYPES.map(type => (
//                                                                                     <MenuItem key={type} value={type}>
//                                                                                           {type}
//                                                                                     </MenuItem>
//                                                                               ))}
//                                                                         </Select>
//                                                                   </FormControl>
//                                                             </Grid>

//                                                             <Grid size={{ xs: 12, sm: 6 }}>
//                                                                   <FormControl fullWidth>
//                                                                         <InputLabel>Experience Level</InputLabel>
//                                                                         <Select
//                                                                               name="experienceLevel"
//                                                                               value={formData.experienceLevel}
//                                                                               onChange={handleChange}
//                                                                               label="Experience Level"
//                                                                               disabled={submitting}
//                                                                         >
//                                                                               {EXPERIENCE_LEVELS.map(level => (
//                                                                                     <MenuItem key={level} value={level}>
//                                                                                           {level}
//                                                                                     </MenuItem>
//                                                                               ))}
//                                                                         </Select>
//                                                                   </FormControl>
//                                                             </Grid>

//                                                             <Grid size={{ xs: 12, sm: 6 }}>
//                                                                   <FormControlLabel
//                                                                         control={
//                                                                               <Checkbox
//                                                                                     name="remote"
//                                                                                     checked={formData.remote}
//                                                                                     onChange={handleChange}
//                                                                                     disabled={submitting}
//                                                                               />
//                                                                         }
//                                                                         label="🌍 Remote Position"
//                                                                   />
//                                                             </Grid>
//                                                       </Grid>
//                                                 </Box>



//                                                 <Divider />

//                                                 {/* Location & Salary */}
//                                                 <Box>
//                                                       <Typography
//                                                             variant="h6"
//                                                             sx={{
//                                                                   fontWeight: 700,
//                                                                   fontSize: { xs: '0.95rem', sm: '1.1rem', md: '1.25rem' },
//                                                                   mb: 2
//                                                             }}
//                                                       >
//                                                             📍 Location & Salary
//                                                       </Typography>

//                                                       <Grid container spacing={2}>
//                                                             <Grid item xs={12}>
//                                                                   <TextField
//                                                                         fullWidth
//                                                                         label="Location"
//                                                                         name="location"
//                                                                         value={formData.location}
//                                                                         onChange={handleChange}
//                                                                         error={!!errors.location}
//                                                                         helperText={errors.location}
//                                                                         disabled={submitting}
//                                                                         placeholder="e.g., Kuwait City, Salmiya"
//                                                                   />
//                                                             </Grid>

//                                                             <Grid item xs={12} sm={6}>
//                                                                   <TextField
//                                                                         fullWidth
//                                                                         label="Minimum Salary (KWD)"
//                                                                         name="salaryMin"
//                                                                         type="number"
//                                                                         value={formData.salaryMin}
//                                                                         onChange={handleChange}
//                                                                         disabled={submitting}
//                                                                         placeholder="5000"
//                                                                   />
//                                                             </Grid>

//                                                             <Grid item xs={12} sm={6}>
//                                                                   <TextField
//                                                                         fullWidth
//                                                                         label="Maximum Salary (KWD)"
//                                                                         name="salaryMax"
//                                                                         type="number"
//                                                                         value={formData.salaryMax}
//                                                                         onChange={handleChange}
//                                                                         error={!!errors.salaryMax}
//                                                                         helperText={errors.salaryMax}
//                                                                         disabled={submitting}
//                                                                         placeholder="10000"
//                                                                   />
//                                                             </Grid>
//                                                       </Grid>
//                                                 </Box>

//                                                 <Divider />

//                                                 {/* Job Details */}
//                                                 <Box>
//                                                       <Typography
//                                                             variant="h6"
//                                                             sx={{
//                                                                   fontWeight: 700,
//                                                                   fontSize: { xs: '0.95rem', sm: '1.1rem', md: '1.25rem' },
//                                                                   mb: 2
//                                                             }}
//                                                       >
//                                                             📄 Job Details
//                                                       </Typography>

//                                                       <Stack spacing={2}>
//                                                             <TextField
//                                                                   fullWidth
//                                                                   multiline
//                                                                   rows={5}
//                                                                   label="Job Description"
//                                                                   name="description"
//                                                                   value={formData.description}
//                                                                   onChange={handleChange}
//                                                                   error={!!errors.description}
//                                                                   helperText={errors.description || 'Minimum 100 characters'}
//                                                                   disabled={submitting}
//                                                                   placeholder="Describe the job role, responsibilities, and what you're looking for in a candidate..."
//                                                             />

//                                                             <TextField
//                                                                   fullWidth
//                                                                   multiline
//                                                                   rows={4}
//                                                                   label="Requirements & Qualifications"
//                                                                   name="requirements"
//                                                                   value={formData.requirements}
//                                                                   onChange={handleChange}
//                                                                   disabled={submitting}
//                                                                   placeholder="List the qualifications, experience, and other requirements..."
//                                                             />
//                                                       </Stack>
//                                                 </Box>

//                                                 <Divider />

//                                                 {/* Skills Required */}
//                                                 <Box>
//                                                       <Typography
//                                                             variant="h6"
//                                                             sx={{
//                                                                   fontWeight: 700,
//                                                                   fontSize: { xs: '0.95rem', sm: '1.1rem', md: '1.25rem' },
//                                                                   mb: 2
//                                                             }}
//                                                       >
//                                                             🎯 Required Skills
//                                                       </Typography>

//                                                       <Stack spacing={2}>
//                                                             <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                                                                   <TextField
//                                                                         placeholder="Add a skill"
//                                                                         value={skillInput}
//                                                                         onChange={(e) => setSkillInput(e.target.value)}
//                                                                         onKeyPress={(e) => {
//                                                                               if (e.key === 'Enter') {
//                                                                                     e.preventDefault();
//                                                                                     handleAddSkill();
//                                                                               }
//                                                                         }}
//                                                                         disabled={submitting}
//                                                                         size="small"
//                                                                         sx={{ flex: 1, minWidth: '200px' }}
//                                                                   />
//                                                                   <Button
//                                                                         variant="outlined"
//                                                                         onClick={handleAddSkill}
//                                                                         disabled={!skillInput.trim() || submitting}
//                                                                         sx={{ textTransform: 'none' }}
//                                                                   >
//                                                                         Add Skill
//                                                                   </Button>
//                                                             </Box>

//                                                             {errors.skillsRequired && (
//                                                                   <Typography variant="caption" sx={{ color: '#d32f2f' }}>
//                                                                         {errors.skillsRequired}
//                                                                   </Typography>
//                                                             )}

//                                                             <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                                                                   {formData.skillsRequired.map(skill => (
//                                                                         <Chip
//                                                                               key={skill}
//                                                                               label={skill}
//                                                                               onDelete={() => handleRemoveSkill(skill)}
//                                                                               color="primary"
//                                                                               variant="outlined"
//                                                                         />
//                                                                   ))}
//                                                             </Box>
//                                                       </Stack>
//                                                 </Box>
//                                           </Stack>
//                                     </CardContent>
//                               </Card>

//                               {/* Action Buttons */}
//                               <Paper
//                                     elevation={3}
//                                     sx={{
//                                           position: 'sticky',
//                                           bottom: 0,
//                                           p: { xs: 2, sm: 2.5, md: 3 },
//                                           backgroundColor: '#181717',
//                                           display: 'flex',
//                                           gap: 1,
//                                           justifyContent: 'center',
//                                           flexDirection: { xs: 'column', sm: 'row' }
//                                     }}
//                               >
//                                     <Button
//                                           variant="outlined"
//                                           startIcon={<ClearIcon />}
//                                           onClick={() => {
//                                                 setFormData({
//                                                       title: '',
//                                                       description: '',
//                                                       requirements: '',
//                                                       categoryId: '',
//                                                       jobType: 'Full-Time',
//                                                       experienceLevel: 'Mid-Level',
//                                                       salaryMin: '',
//                                                       salaryMax: '',
//                                                       location: '',
//                                                       remote: false,
//                                                       skillsRequired: [],
//                                                 });
//                                                 setErrors({});
//                                           }}
//                                           disabled={submitting}
//                                           fullWidth
//                                           sx={{ fontSize: { xs: '0.85rem', sm: '0.9rem', md: '1rem' } }}
//                                     >
//                                           Clear Form
//                                     </Button>

//                                     <Button
//                                           variant="contained"
//                                           startIcon={<SaveIcon />}
//                                           onClick={handleSubmit}
//                                           disabled={submitting}
//                                           fullWidth
//                                           sx={{ fontSize: { xs: '0.85rem', sm: '0.9rem', md: '1rem' } }}
//                                     >
//                                           {submitting ? 'Saving...' : jobId ? 'Update Job' : 'Post Job'}
//                                     </Button>
//                               </Paper>

//                               {/* Info Card */}
//                               <Card sx={{ mt: 3, backgroundColor: '#181717' }}>
//                                     <CardContent>
//                                           <Stack direction="row" spacing={1} alignItems="flex-start">
//                                                 <InfoIcon sx={{ color: '#1976d2', mt: 0.5, flexShrink: 0 }} />
//                                                 <Box>
//                                                       <Typography
//                                                             variant="body2"
//                                                             sx={{
//                                                                   color: '#1976d2',
//                                                                   fontWeight: 600,
//                                                                   fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.95rem' }
//                                                             }}
//                                                       >
//                                                             Pro Tips:
//                                                       </Typography>
//                                                       <Typography
//                                                             variant="body2"
//                                                             sx={{
//                                                                   color: '#ffffff',
//                                                                   mt: 1,
//                                                                   fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.9rem' }
//                                                             }}
//                                                       >
//                                                             • Write detailed job descriptions to attract better candidates<br />
//                                                             • Include specific requirements and qualifications<br />
//                                                             • Add multiple relevant skills to increase visibility<br />
//                                                             • Use realistic salary ranges for your market
//                                                       </Typography>
//                                                 </Box>
//                                           </Stack>
//                                     </CardContent>
//                               </Card>
//                         </Container>
//                   </Box>
//             </>
//       );
// }




// src/pages/PostJob.jsx
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
      Box, Container, Card, CardContent, Typography, TextField, Button, Grid, Stack, CircularProgress, Alert, Chip, FormControl, InputLabel,
      Select, MenuItem, FormGroup, FormControlLabel, Checkbox, Divider, Paper
} from '@mui/material';
import { Save as SaveIcon, Clear as ClearIcon, ArrowBack as ArrowBackIcon, Info as InfoIcon } from '@mui/icons-material';
import jobsApi from '../../apiClaude/jobsApi';
import subscriptionApi from '../../apiClaude/subscriptionApi';
import authApi from '../../apiClaude/authApi';
import { useToast } from '../../components/Toast';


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
                  // Fetch subscription to check limits
                  const sub = await subscriptionApi.getMySubscription();
                  setSubscription(sub);

                  // Fetch categories (from jobs API or static)
                  // For now using static categories
                  const jobCategories = [
                        { id: 1, name: 'Technology' },
                        { id: 2, name: 'Finance' },
                        { id: 3, name: 'Healthcare' },
                        { id: 4, name: 'Sales & Marketing' },
                        { id: 5, name: 'Education' },
                        { id: 6, name: 'Engineering' },
                        { id: 7, name: 'Hospitality' },
                        { id: 8, name: 'Agriculture' }
                  ];
                  setCategories(jobCategories);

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
            } finally {
                  setLoading(false);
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

                  setTimeout(() => navigate('/employer-jobs'), 1500);
            } catch (error) {
                  showError(error.message || 'Failed to save job');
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
            <>
                  <ToastComponent />
                  <Box sx={{ backgroundColor: '#000000', minHeight: '100vh', py: { xs: 2, sm: 3, md: 4 } }}>
                        <Container maxWidth="md">
                              {/* Header */}
                              <Box sx={{ mb: { xs: 2, sm: 3, md: 4 } }}>
                                    <Button
                                          startIcon={<ArrowBackIcon />}
                                          onClick={() => navigate('/employer-jobs')}
                                          sx={{ mb: 2, textTransform: 'none' }}
                                    >
                                          Back
                                    </Button>

                                    <Typography
                                          variant="h4"
                                          sx={{
                                                fontWeight: 700,
                                                fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' },
                                                mb: 1
                                          }}
                                    >
                                          {jobId ? '✏️ Edit Job Offer' : '📝 Post a New Job Offer'}
                                    </Typography>

                                    <Typography
                                          variant="body1"
                                          sx={{
                                                color: '#666',
                                                fontSize: { xs: '0.875rem', sm: '0.95rem', md: '1rem' }
                                          }}
                                    >
                                          {jobId
                                                ? 'Update your job listing details'
                                                : 'Create a new job opportunity and attract top talent'}
                                    </Typography>
                              </Box>

                              {/* Subscription Alert */}
                              {subscription && (
                                    <Alert
                                          severity={subscription.remaining_posts > 5 ? 'success' : 'warning'}
                                          sx={{ mb: 3, fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}
                                    >
                                          📊 Posts Remaining: <strong>{subscription.remaining_posts}</strong> / {subscription.job_posts_limit === -1 ? '∞' : subscription.job_posts_limit}
                                          {subscription.remaining_posts <= 0 && (
                                                <>
                                                      {' '}
                                                      <Button
                                                            size="small"
                                                            onClick={() => navigate('/subscriptions')}
                                                            sx={{ ml: 1, textDecoration: 'underline' }}
                                                      >
                                                            Upgrade Plan
                                                      </Button>
                                                </>
                                          )}
                                    </Alert>
                              )}




                              {/* Main Form */}
                              <Card sx={{ mb: 3 }}>
                                    <CardContent sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
                                          <Stack spacing={3}>


                                                {/* Basic Information */}
                                                <Box>
                                                      <Typography
                                                            variant="h6"
                                                            sx={{
                                                                  fontWeight: 700,
                                                                  fontSize: { xs: '0.95rem', sm: '1.1rem', md: '1.25rem' },
                                                                  mb: 2
                                                            }}
                                                      >
                                                            💼 Basic Information
                                                      </Typography>

                                                      <Grid container spacing={2}>
                                                            <Grid size={{ xs: 12 }} >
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
                                                                        inputProps={{ style: { fontSize: { xs: '0.9rem', sm: '1rem' } } }}
                                                                  />
                                                            </Grid>

                                                            <Grid size={{ xs: 12, sm: 6 }} >
                                                                  <FormControl fullWidth error={!!errors.categoryId}>
                                                                        <InputLabel>Job Category</InputLabel>
                                                                        <Select
                                                                              name="categoryId"
                                                                              value={formData.categoryId}
                                                                              onChange={handleChange}
                                                                              label="Job Category"
                                                                              disabled={submitting}
                                                                        >
                                                                              <MenuItem value="">Select Category</MenuItem>
                                                                              {categories.map(cat => (
                                                                                    <MenuItem key={cat.id} value={cat.id}>
                                                                                          {cat.name}
                                                                                    </MenuItem>
                                                                              ))}
                                                                        </Select>
                                                                  </FormControl>
                                                                  {errors.categoryId && (
                                                                        <Typography variant="caption" sx={{ color: '#d32f2f', mt: 0.5, display: 'block' }}>
                                                                              {errors.categoryId}
                                                                        </Typography>
                                                                  )}
                                                            </Grid>

                                                            <Grid size={{ xs: 12, sm: 6 }}>
                                                                  <FormControl fullWidth>
                                                                        <InputLabel>Job Type</InputLabel>
                                                                        <Select
                                                                              name="jobType"
                                                                              value={formData.jobType}
                                                                              onChange={handleChange}
                                                                              label="Job Type"
                                                                              disabled={submitting}
                                                                        >
                                                                              {JOB_TYPES.map(type => (
                                                                                    <MenuItem key={type} value={type}>
                                                                                          {type}
                                                                                    </MenuItem>
                                                                              ))}
                                                                        </Select>
                                                                  </FormControl>
                                                            </Grid>

                                                            <Grid size={{ xs: 12, sm: 6 }}>
                                                                  <FormControl fullWidth>
                                                                        <InputLabel>Experience Level</InputLabel>
                                                                        <Select
                                                                              name="experienceLevel"
                                                                              value={formData.experienceLevel}
                                                                              onChange={handleChange}
                                                                              label="Experience Level"
                                                                              disabled={submitting}
                                                                        >
                                                                              {EXPERIENCE_LEVELS.map(level => (
                                                                                    <MenuItem key={level} value={level}>
                                                                                          {level}
                                                                                    </MenuItem>
                                                                              ))}
                                                                        </Select>
                                                                  </FormControl>
                                                            </Grid>

                                                            <Grid size={{ xs: 12, sm: 6 }}>
                                                                  <FormControlLabel
                                                                        control={
                                                                              <Checkbox
                                                                                    name="remote"
                                                                                    checked={formData.remote}
                                                                                    onChange={handleChange}
                                                                                    disabled={submitting}
                                                                              />
                                                                        }
                                                                        label="🌍 Remote Position"
                                                                  />
                                                            </Grid>
                                                      </Grid>
                                                </Box>



                                                <Divider />

                                                {/* Location & Salary */}
                                                <Box>
                                                      <Typography
                                                            variant="h6"
                                                            sx={{
                                                                  fontWeight: 700,
                                                                  fontSize: { xs: '0.95rem', sm: '1.1rem', md: '1.25rem' },
                                                                  mb: 2
                                                            }}
                                                      >
                                                            📍 Location & Salary
                                                      </Typography>

                                                      <Grid container spacing={2}>
                                                            <Grid item xs={12}>
                                                                  <TextField
                                                                        fullWidth
                                                                        label="Location"
                                                                        name="location"
                                                                        value={formData.location}
                                                                        onChange={handleChange}
                                                                        error={!!errors.location}
                                                                        helperText={errors.location}
                                                                        disabled={submitting}
                                                                        placeholder="e.g., Kuwait City, Salmiya"
                                                                  />
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                  <TextField
                                                                        fullWidth
                                                                        label="Minimum Salary (KWD)"
                                                                        name="salaryMin"
                                                                        type="number"
                                                                        value={formData.salaryMin}
                                                                        onChange={handleChange}
                                                                        disabled={submitting}
                                                                        placeholder="5000"
                                                                  />
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                  <TextField
                                                                        fullWidth
                                                                        label="Maximum Salary (KWD)"
                                                                        name="salaryMax"
                                                                        type="number"
                                                                        value={formData.salaryMax}
                                                                        onChange={handleChange}
                                                                        error={!!errors.salaryMax}
                                                                        helperText={errors.salaryMax}
                                                                        disabled={submitting}
                                                                        placeholder="10000"
                                                                  />
                                                            </Grid>
                                                      </Grid>
                                                </Box>

                                                <Divider />

                                                {/* Job Details */}
                                                <Box>
                                                      <Typography
                                                            variant="h6"
                                                            sx={{
                                                                  fontWeight: 700,
                                                                  fontSize: { xs: '0.95rem', sm: '1.1rem', md: '1.25rem' },
                                                                  mb: 2
                                                            }}
                                                      >
                                                            📄 Job Details
                                                      </Typography>

                                                      <Stack spacing={2}>
                                                            <TextField
                                                                  fullWidth
                                                                  multiline
                                                                  rows={5}
                                                                  label="Job Description"
                                                                  name="description"
                                                                  value={formData.description}
                                                                  onChange={handleChange}
                                                                  error={!!errors.description}
                                                                  helperText={errors.description || 'Minimum 100 characters'}
                                                                  disabled={submitting}
                                                                  placeholder="Describe the job role, responsibilities, and what you're looking for in a candidate..."
                                                            />

                                                            <TextField
                                                                  fullWidth
                                                                  multiline
                                                                  rows={4}
                                                                  label="Requirements & Qualifications"
                                                                  name="requirements"
                                                                  value={formData.requirements}
                                                                  onChange={handleChange}
                                                                  disabled={submitting}
                                                                  placeholder="List the qualifications, experience, and other requirements..."
                                                            />
                                                      </Stack>
                                                </Box>

                                                <Divider />

                                                {/* Skills Required */}
                                                <Box>
                                                      <Typography
                                                            variant="h6"
                                                            sx={{
                                                                  fontWeight: 700,
                                                                  fontSize: { xs: '0.95rem', sm: '1.1rem', md: '1.25rem' },
                                                                  mb: 2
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
                                                                        sx={{ flex: 1, minWidth: '200px' }}
                                                                  />
                                                                  <Button
                                                                        variant="outlined"
                                                                        onClick={handleAddSkill}
                                                                        disabled={!skillInput.trim() || submitting}
                                                                        sx={{ textTransform: 'none' }}
                                                                  >
                                                                        Add Skill
                                                                  </Button>
                                                            </Box>

                                                            {errors.skillsRequired && (
                                                                  <Typography variant="caption" sx={{ color: '#d32f2f' }}>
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
                                          disabled={submitting}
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
            </>
      );
}