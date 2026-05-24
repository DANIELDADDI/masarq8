// src/pages/CompanyProfilePage.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {Box,Container,Card,CardContent,Typography,TextField,Button,Grid,Stack,CircularProgress,Alert,Avatar,Paper,Divider,Tab,Tabs,Dialog, DialogTitle, DialogContent, DialogActions, IconButton, Chip, InputAdornment} from '@mui/material';
import {Edit as EditIcon,Save as SaveIcon,Cancel as CancelIcon,PhotoCamera as PhotoCameraIcon,Close as CloseIcon,Build,
      Public as PublicIcon,LocationOn as LocationIcon,Phone as PhoneIcon,Cake as CakeIcon,People as PeopleIcon,Business as BusinessIcon,Email as EmailIcon,Info as InfoIcon
} from '@mui/icons-material';
import companyApi from '../../apiClaude/companyApi';
import authApi from '../../apiClaude/authApi';
import { useToast } from '../../components/Toast';

function TabPanel(props) {
      const { children, value, index, ...other } = props;
      return (
            <div role="tabpanel" hidden={value !== index} {...other}>
                  {value === index && <Box sx={{ py: { xs: 2, sm: 3, md: 4 } }}>{children}</Box>}
            </div>
      );
}

export default function CompanyProfileClaude() {
      const navigate = useNavigate();
      const { showSuccess, showError, ToastComponent } = useToast();

      const user = authApi.getStoredUser();
      const [tabValue, setTabValue] = useState(0);
      const [loading, setLoading] = useState(true);
      const [editing, setEditing] = useState(false);
      const [submitting, setSubmitting] = useState(false);
      const [profile, setProfile] = useState(null);

      const [formData, setFormData] = useState({
            companyName: '',
            companyWebsite: '',
            companyDescription: '',
            companySize: '',
            industry: '',
            location: '',
            phone: '',
            email: '',
            establishedYear: new Date().getFullYear(),
      });

      const [imageDialog, setImageDialog] = useState({
            open: false,
            type: 'logo',
            file: null,
            preview: null
      });

      const [errors, setErrors] = useState({});

      useEffect(() => {
            if (user?.user_type !== 'employer') {
                  showError('Company profiles are for employers only');
                  navigate('/');
                  return;
            }

            fetchProfile();
      }, []);

      const fetchProfile = async () => {
            try {
                  setLoading(true);
                  const data = await companyApi.getProfile();
                  setProfile(data);

                  if (data) {
                        setFormData({
                              companyName: data.company_name || '',
                              companyWebsite: data.company_website || '',
                              companyDescription: data.company_description || '',
                              companySize: data.company_size || '',
                              industry: data.industry || '',
                              location: data.location || '',
                              phone: data.phone || '',
                              email: user?.email || '',
                              establishedYear: data.established_year || new Date().getFullYear(),
                        });
                  }
            } catch (error) {
                  showError(error.message || 'Failed to load profile');
            } finally {
                  setLoading(false);
            }
      };

      const validateForm = () => {
            const newErrors = {};

            if (!formData.companyName.trim()) {
                  newErrors.companyName = 'Company name is required';
            }

            if (!formData.location.trim()) {
                  newErrors.location = 'Location is required';
            }

            if (formData.phone && !/^[0-9\s\-\+\(\)]+$/.test(formData.phone)) {
                  newErrors.phone = 'Invalid phone number';
            }

            if (formData.companyWebsite && !/^https?:\/\/.+/.test(formData.companyWebsite)) {
                  newErrors.companyWebsite = 'Invalid website URL (must start with http:// or https://)';
            }

            if (formData.establishedYear && (formData.establishedYear < 1900 || formData.establishedYear > new Date().getFullYear())) {
                  newErrors.establishedYear = 'Invalid year';
            }

            return newErrors;
      };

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

      const handleSubmit = async () => {
            const newErrors = validateForm();
            if (Object.keys(newErrors).length > 0) {
                  setErrors(newErrors);
                  showError('Please fix all errors before saving');
                  return;
            }

            try {
                  setSubmitting(true);

                  const data = {
                        company_name: formData.companyName,
                        company_website: formData.companyWebsite,
                        company_description: formData.companyDescription,
                        company_size: formData.companySize,
                        industry: formData.industry,
                        location: formData.location,
                        phone: formData.phone,
                        established_year: formData.establishedYear,
                  };

                  // Remove optional empty values to avoid server-side validation failures
                  Object.keys(data).forEach((key) => {
                        if (data[key] === '' || data[key] === null || data[key] === undefined) {
                              delete data[key];
                        }
                  });

                  if (profile?.id) {
                        await companyApi.updateProfile(data);
                  } else {
                        await companyApi.createProfile(data);
                  }

                  showSuccess('Profile saved successfully!');
                  setEditing(false);
                  await fetchProfile();
            } catch (error) {
                  showError(error.message || 'Failed to save profile');
            } finally {
                  setSubmitting(false);
            }
      };

      const handleImageSelect = (e) => {
            const file = e.target.files[0];
            if (file) {
                  const reader = new FileReader();
                  reader.onloadend = () => {
                        setImageDialog(prev => ({
                              ...prev,
                              file,
                              preview: reader.result
                        }));
                  };
                  reader.readAsDataURL(file);
            }
      };

      const handleImageUpload = async () => {
            if (!imageDialog.file) return;

            try {
                  setSubmitting(true);

                  if (imageDialog.type === 'logo') {
                        await companyApi.uploadLogo(imageDialog.file);
                        showSuccess('Logo uploaded successfully!');
                  } else {
                        await companyApi.uploadCover(imageDialog.file);
                        showSuccess('Cover image uploaded successfully!');
                  }

                  setImageDialog({ open: false, type: 'logo', file: null, preview: null });
                  await fetchProfile();
            } catch (error) {
                  showError(error.message || 'Failed to upload image');
            } finally {
                  setSubmitting(false);
            }
      };

      if (loading) {
            return (
                  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
                        <CircularProgress size={60} />
                  </Box>
            );
      }

      return (
            <Box>
                  <ToastComponent />
                  <Box sx={{ backgroundColor: '#000000', minHeight: '100vh', py: { xs: 2, sm: 3, md: 4 } }}>
                        <Container maxWidth="lg">
                              {/* Page Header */}
                              <Box sx={{ mb: { xs: 2, sm: 3, md: 4 } }}>
                                    <Typography
                                          variant="h4"
                                          sx={{
                                                fontWeight: 700,
                                                fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2.2rem' },
                                                mb: { xs: 1, sm: 1.5 },
                                                color: '#ffffff'
                                          }}
                                    >
                                          🏢 Company Profile
                                    </Typography>
                                    <Typography
                                          variant="body1"
                                          sx={{
                                                color: '#8a8a8a',
                                                fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1.05rem' }
                                          }}
                                    >
                                          Manage and showcase your company information
                                    </Typography>
                              </Box>

                              {/* Cover Image Section */}
                              <Paper
                                    elevation={0}
                                    sx={{
                                          position: 'relative',
                                          height: { xs: '180px', sm: '220px', md: '280px' },
                                          backgroundColor: '#e0e0e0',
                                          borderRadius: { xs: 1, sm: 1.5, md: 2 },
                                          mb: { xs: 2, sm: 3, md: 4 },
                                          overflow: 'hidden',
                                          backgroundImage: profile?.cover_image_url
                                                ? `url(${profile.cover_image_url})`
                                                : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                          backgroundSize: 'cover',
                                          backgroundPosition: 'center'
                                    }}
                              >
                                    <Box
                                          sx={{
                                                position: 'absolute',
                                                bottom: { xs: 8, sm: 12, md: 16 },
                                                right: { xs: 8, sm: 12, md: 16 },
                                                display: 'flex',
                                                gap: { xs: 0.5, sm: 1 },
                                                zIndex: 10
                                          }}
                                    >
                                          <Button
                                                variant="contained"
                                                size="small"
                                                startIcon={<PhotoCameraIcon />}
                                                onClick={() => setImageDialog({ ...imageDialog, type: 'cover', open: true })}
                                                sx={{
                                                      backgroundColor: '#1976d2',
                                                      color: '#ffffff',
                                                      fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' },
                                                      padding: { xs: '6px 12px', sm: '8px 16px' },
                                                      fontWeight: 600,
                                                      '&:hover': { backgroundColor: '#1565c0' }
                                                }}
                                          >
                                                Change Cover
                                          </Button>
                                    </Box>
                              </Paper>



                              {/* Company Info Card */}
                              <Card sx={{ mb: 4, position: 'relative', top: { xs: '-60px', sm: '-70px', md: '-100px' }, mx: 'auto', maxWidth: '100%' }}>
                                    <CardContent sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
                                          <Grid container spacing={{ xs: 2, sm: 3, md: 4 }} alignItems="flex-start">

                                                {/* Logo */}
                                                <Grid size={{ xs: 6, }} sm="auto" sx={{ display: 'flex', justifyContent: { xs: 'flex-start' } }}>
                                                      <Box sx={{ position: 'relative' }}>
                                                            <Avatar
                                                                  src={profile?.logo_url}
                                                                  alt={profile?.company_name}
                                                                  sx={{
                                                                        width: { xs: 80, sm: 100, md: 120 },
                                                                        height: { xs: 80, sm: 100, md: 120 },
                                                                        bgcolor: '#1976d2',
                                                                        fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' },
                                                                        fontWeight: 700,
                                                                        border: '3px solid white',
                                                                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                                                                  }}
                                                            >
                                                                  {profile?.company_name?.[0]?.toUpperCase() || 'C'}
                                                            </Avatar>
                                                            <IconButton
                                                                  size="small"
                                                                  sx={{
                                                                        position: 'absolute',
                                                                        bottom: 0,
                                                                        right: 0,
                                                                        bgcolor: '#1976d2',
                                                                        color: 'white',
                                                                        '&:hover': { bgcolor: '#1565c0' }
                                                                  }}
                                                                  onClick={() => setImageDialog({ ...imageDialog, type: 'logo', open: true })}
                                                            >
                                                                  <PhotoCameraIcon fontSize="small" />
                                                            </IconButton>
                                                      </Box>
                                                </Grid>

                                                {/* Company Info */}
                                                <Grid size={{xs:6, }}  sx={{ flex: 1 }}>
                                                      <Typography
                                                            variant="h5"
                                                            sx={{
                                                                  fontWeight: 700,
                                                                  fontSize: { xs: '1.2rem', sm: '1.4rem', md: '1.6rem' },
                                                                  mb: { xs: 1, sm: 1.5 },
                                                                  color: '#ffffff'
                                                            }}
                                                      >
                                                            {profile?.company_name || 'Your Company'}
                                                      </Typography>

                                                      <Stack direction="row" spacing={{ xs: 1, sm: 2 }} sx={{ flexWrap: 'wrap', gap: { xs: 0.5, sm: 1 }, mb: { xs: 2, sm: 3 } }}>
                                                            {profile?.industry && (
                                                                  <Chip
                                                                        icon={<BusinessIcon />}
                                                                        label={profile.industry}
                                                                        variant="outlined"
                                                                        size="small"
                                                                        sx={{ fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.85rem' } }}
                                                                  />
                                                            )}
                                                            {profile?.location && (
                                                                  <Chip
                                                                        icon={<LocationIcon />}
                                                                        label={profile.location}
                                                                        variant="outlined"
                                                                        size="small"
                                                                        sx={{ fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.85rem' } }}
                                                                  />
                                                            )}
                                                            {profile?.established_year && (
                                                                  <Chip
                                                                        icon={<CakeIcon />}
                                                                        label={`Est. ${profile.established_year}`}
                                                                        variant="outlined"
                                                                        size="small"
                                                                        sx={{ fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.85rem' } }}
                                                                  />
                                                            )}
                                                      </Stack>

                                                      <Box>
                                                            {!editing ? (
                                                                  <Button
                                                                        variant="contained"
                                                                        startIcon={<EditIcon />}
                                                                        onClick={() => setEditing(true)}
                                                                        size="small"
                                                                        sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}
                                                                  >
                                                                        Edit Profile
                                                                  </Button>
                                                            ) : (
                                                                  <Stack direction="row" spacing={1}>
                                                                        <Button
                                                                              variant="contained"
                                                                              startIcon={<SaveIcon />}
                                                                              onClick={handleSubmit}
                                                                              disabled={submitting}
                                                                              size="small"
                                                                              sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}
                                                                        >
                                                                              Save Changes
                                                                        </Button>
                                                                        <Button
                                                                              variant="outlined"
                                                                              startIcon={<CancelIcon />}
                                                                              onClick={() => setEditing(false)}
                                                                              disabled={submitting}
                                                                              size="small"
                                                                              sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}
                                                                        >
                                                                              Cancel
                                                                        </Button>
                                                                  </Stack>
                                                            )}
                                                      </Box>
                                                </Grid>
                                          </Grid>
                                    </CardContent>
                              </Card>

                              {/* Main Content Tabs */}
                              <Card>
                                    <Tabs
                                          value={tabValue}
                                          onChange={(e, newValue) => setTabValue(newValue)}
                                          variant="scrollable"
                                          scrollButtons="auto"
                                          sx={{
                                                borderBottom: '1px solid #e0e0e0',
                                                '& .MuiTab-root': {
                                                      textTransform: 'none',
                                                      fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
                                                      minWidth: { xs: 'auto', sm: '160px' }
                                                }
                                          }}
                                    >
                                          <Tab label="📋 Basic Info" id="tab-0" />
                                          <Tab label="📝 Description" id="tab-1" />
                                          <Tab label="📞 Contact" id="tab-2" />
                                    </Tabs>

                                    {/* Basic Info Tab */}
                                    <TabPanel value={tabValue} index={0}>
                                          {editing ? (
                                                <CardContent sx={{ px: { xs: 1, sm: 2, md: 3 } }}>
                                                      <Grid container spacing={{ xs: 2, sm: 2, md: 3 }}>
                                                            <Grid item xs={12} sm={6}>
                                                                  <TextField
                                                                        fullWidth
                                                                        label="Company Name"
                                                                        name="companyName"
                                                                        value={formData.companyName}
                                                                        onChange={handleChange}
                                                                        error={!!errors.companyName}
                                                                        helperText={errors.companyName}
                                                                        disabled={submitting}
                                                                        size="small"
                                                                        sx={{
                                                                              '& .MuiInputBase-input': {
                                                                                    fontSize: { xs: '0.85rem', sm: '0.9rem', md: '1rem' }
                                                                              }
                                                                        }}
                                                                  />
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                  <TextField
                                                                        fullWidth
                                                                        label="Website"
                                                                        name="companyWebsite"
                                                                        value={formData.companyWebsite}
                                                                        onChange={handleChange}
                                                                        error={!!errors.companyWebsite}
                                                                        helperText={errors.companyWebsite || 'https://example.com'}
                                                                        disabled={submitting}
                                                                        size="small"
                                                                        sx={{
                                                                              '& .MuiInputBase-input': {
                                                                                    fontSize: { xs: '0.85rem', sm: '0.9rem', md: '1rem' }
                                                                              }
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
                                                                        size="small"
                                                                        sx={{
                                                                              '& .MuiInputBase-input': {
                                                                                    fontSize: { xs: '0.85rem', sm: '0.9rem', md: '1rem' }
                                                                              }
                                                                        }}
                                                                  />
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                  <TextField
                                                                        fullWidth
                                                                        label="Industry"
                                                                        name="industry"
                                                                        value={formData.industry}
                                                                        onChange={handleChange}
                                                                        disabled={submitting}
                                                                        size="small"
                                                                        sx={{
                                                                              '& .MuiInputBase-input': {
                                                                                    fontSize: { xs: '0.85rem', sm: '0.9rem', md: '1rem' }
                                                                              }
                                                                        }}
                                                                  />
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                  <TextField
                                                                        fullWidth
                                                                        label="Company Size"
                                                                        name="companySize"
                                                                        value={formData.companySize}
                                                                        onChange={handleChange}
                                                                        disabled={submitting}
                                                                        size="small"
                                                                        placeholder="e.g., 100-500"
                                                                        sx={{
                                                                              '& .MuiInputBase-input': {
                                                                                    fontSize: { xs: '0.85rem', sm: '0.9rem', md: '1rem' }
                                                                              }
                                                                        }}
                                                                  />
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                  <TextField
                                                                        fullWidth
                                                                        label="Year Established"
                                                                        name="establishedYear"
                                                                        type="number"
                                                                        value={formData.establishedYear}
                                                                        onChange={handleChange}
                                                                        error={!!errors.establishedYear}
                                                                        helperText={errors.establishedYear}
                                                                        disabled={submitting}
                                                                        size="small"
                                                                        sx={{
                                                                              '& .MuiInputBase-input': {
                                                                                    fontSize: { xs: '0.85rem', sm: '0.9rem', md: '1rem' }
                                                                              }
                                                                        }}
                                                                  />
                                                            </Grid>
                                                      </Grid>
                                                </CardContent>
                                          ) : (
                                                <CardContent sx={{ px: { xs: 1, sm: 2, md: 3 } }}>
                                                      <Grid container spacing={{ xs: 2, sm: 3, md: 4 }}>
                                                            <Grid item xs={12} sm={6}>
                                                                  <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.9rem' }, mb: 0.5 }}>
                                                                        Company Name
                                                                  </Typography>
                                                                  <Typography variant="body1" sx={{ fontWeight: 600, fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' } }}>
                                                                        {profile?.company_name || 'Not provided'}
                                                                  </Typography>
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                  <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.9rem' }, mb: 0.5 }}>
                                                                        Website
                                                                  </Typography>
                                                                  <Typography
                                                                        component="a"
                                                                        href={profile?.company_website}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        variant="body1"
                                                                        sx={{ fontWeight: 600, color: '#1976d2', textDecoration: 'none', fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' } }}
                                                                  >
                                                                        {profile?.company_website || 'Not provided'}
                                                                  </Typography>
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                  <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.9rem' }, mb: 0.5 }}>
                                                                        Location
                                                                  </Typography>
                                                                  <Typography variant="body1" sx={{ fontWeight: 600, fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' } }}>
                                                                        {profile?.location || 'Not provided'}
                                                                  </Typography>
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                  <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.9rem' }, mb: 0.5 }}>
                                                                        Industry
                                                                  </Typography>
                                                                  <Typography variant="body1" sx={{ fontWeight: 600, fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' } }}>
                                                                        {profile?.industry || 'Not provided'}
                                                                  </Typography>
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                  <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.9rem' }, mb: 0.5 }}>
                                                                        Company Size
                                                                  </Typography>
                                                                  <Typography variant="body1" sx={{ fontWeight: 600, fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' } }}>
                                                                        {profile?.company_size || 'Not provided'}
                                                                  </Typography>
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                  <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.9rem' }, mb: 0.5 }}>
                                                                        Year Established
                                                                  </Typography>
                                                                  <Typography variant="body1" sx={{ fontWeight: 600, fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' } }}>
                                                                        {profile?.established_year || 'Not provided'}
                                                                  </Typography>
                                                            </Grid>
                                                      </Grid>
                                                </CardContent>
                                          )}
                                    </TabPanel>

                                    {/* Description Tab */}
                                    <TabPanel value={tabValue} index={1}>
                                          <CardContent sx={{ px: { xs: 1, sm: 2, md: 3 } }}>
                                                {editing ? (
                                                      <TextField
                                                            fullWidth
                                                            multiline
                                                            rows={{ xs: 4, sm: 5, md: 6 }}
                                                            label="Company Description"
                                                            name="companyDescription"
                                                            value={formData.companyDescription}
                                                            onChange={handleChange}
                                                            disabled={submitting}
                                                            placeholder="Tell us about your company, mission, values, and what makes you unique..."
                                                            sx={{
                                                                  '& .MuiInputBase-input': {
                                                                        fontSize: { xs: '0.85rem', sm: '0.9rem', md: '1rem' }
                                                                  }
                                                            }}
                                                      />
                                                ) : (
                                                      <Box>
                                                            <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', fontSize: { xs: '0.9rem', sm: '0.95rem', md: '1.05rem' }, lineHeight: 1.6 }}>
                                                                  {profile?.company_description || 'No description provided yet'}
                                                            </Typography>
                                                      </Box>
                                                )}
                                          </CardContent>
                                    </TabPanel>

                                    {/* Contact Tab */}
                                    <TabPanel value={tabValue} index={2}>
                                          <CardContent sx={{ px: { xs: 1, sm: 2, md: 3 } }}>
                                                {editing ? (
                                                      <Grid container spacing={2}>
                                                            <Grid item xs={12} sm={6}>
                                                                  <TextField
                                                                        fullWidth
                                                                        label="Phone"
                                                                        name="phone"
                                                                        value={formData.phone}
                                                                        onChange={handleChange}
                                                                        error={!!errors.phone}
                                                                        helperText={errors.phone}
                                                                        disabled={submitting}
                                                                        size="small"
                                                                        sx={{
                                                                              '& .MuiInputBase-input': {
                                                                                    fontSize: { xs: '0.85rem', sm: '0.9rem', md: '1rem' }
                                                                              }
                                                                        }}
                                                                  />
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                  <TextField
                                                                        fullWidth
                                                                        label="Email"
                                                                        name="email"
                                                                        value={formData.email}
                                                                        disabled
                                                                        size="small"
                                                                        sx={{
                                                                              '& .MuiInputBase-input': {
                                                                                    fontSize: { xs: '0.85rem', sm: '0.9rem', md: '1rem' }
                                                                              }
                                                                        }}
                                                                  />
                                                            </Grid>
                                                      </Grid>
                                                ) : (
                                                      <Grid container spacing={3}>
                                                            <Grid item xs={12} sm={6}>
                                                                  <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.9rem' }, mb: 0.5 }}>
                                                                        Phone
                                                                  </Typography>
                                                                  <Typography variant="body1" sx={{ fontWeight: 600, fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' } }}>
                                                                        {profile?.phone || 'Not provided'}
                                                                  </Typography>
                                                            </Grid>

                                                            <Grid item xs={12} sm={6}>
                                                                  <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.9rem' }, mb: 0.5 }}>
                                                                        Email
                                                                  </Typography>
                                                                  <Typography variant="body1" sx={{ fontWeight: 600, fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' } }}>
                                                                        {user?.email}
                                                                  </Typography>
                                                            </Grid>
                                                      </Grid>
                                                )}
                                          </CardContent>
                                    </TabPanel>
                              </Card>

                              {/* Info Box */}
                              <Card sx={{ mt: 3, backgroundColor: '#181717' }}>
                                    <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
                                          <Stack direction="row" spacing={1} alignItems="flex-start">
                                                <InfoIcon sx={{ color: '#ffffff', mt: 0.5, flexShrink: 0, fontSize: { xs: '1.2rem', sm: '1.4rem', md: '1.5rem' } }} />
                                                <Box>
                                                      <Typography
                                                            variant="body2"
                                                            sx={{
                                                                  color: '#ffffff',
                                                                  fontWeight: 700,
                                                                  fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' }
                                                            }}
                                                      >
                                                            Profile Tips:
                                                      </Typography>
                                                      <Typography
                                                            variant="body2"
                                                            sx={{
                                                                  color: '#ffffff',
                                                                  mt: { xs: 0.5, sm: 1 },
                                                                  fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' },
                                                                  lineHeight: 1.5
                                                            }}
                                                      >
                                                            • Add a professional logo to build brand recognition<br />
                                                            • Write a compelling company description to attract talent<br />
                                                            • Keep your contact information up to date<br />
                                                            • A complete profile improves job visibility
                                                      </Typography>
                                                </Box>
                                          </Stack>
                                    </CardContent>
                              </Card>

                              {/* Quick Actions */}
                              <Paper sx={{ mt: 3, p: { xs: 2, sm: 2.5, md: 3 }, backgroundColor: '#181717', borderRadius: 2 }}>
                                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1rem', sm: '1.1rem', md: '1.2rem' } }}>
                                          Quick Actions
                                    </Typography>
                                    <Grid container spacing={{ xs: 1.5, sm: 2, md: 2.5 }}>
                                          <Grid item xs={12} sm={6} md={3}>
                                                <Button
                                                      fullWidth
                                                      variant="contained"
                                                      onClick={() => navigate('/post-job')}
                                                      sx={{
                                                            fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.95rem' },
                                                            py: { xs: 1, sm: 1.2 }
                                                      }}
                                                >
                                                      Post New Job
                                                </Button>
                                          </Grid>
                                          <Grid item xs={12} sm={6} md={3}>
                                                <Button
                                                      fullWidth
                                                      variant="outlined"
                                                      onClick={() => navigate('/employer-jobs')}
                                                      sx={{
                                                            fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.95rem' },
                                                            py: { xs: 1, sm: 1.2 }
                                                      }}
                                                >
                                                      My Jobs
                                                </Button>
                                          </Grid>
                                          <Grid item xs={12} sm={6} md={3}>
                                                <Button
                                                      fullWidth
                                                      variant="outlined"
                                                      onClick={() => navigate('/subscriptions')}
                                                      sx={{
                                                            fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.95rem' },
                                                            py: { xs: 1, sm: 1.2 }
                                                      }}
                                                >
                                                      Upgrade Plan
                                                </Button>
                                          </Grid>
                                          <Grid item xs={12} sm={6} md={3}>
                                                <Button
                                                      fullWidth
                                                      variant="outlined"
                                                      onClick={() => navigate('/employer-dashboard')}
                                                      sx={{
                                                            fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.95rem' },
                                                            py: { xs: 1, sm: 1.2 }
                                                      }}
                                                >
                                                 Dashboard
                                                </Button>
                                          </Grid>
                                    </Grid>
                              </Paper>
                        </Container>
                  </Box>

                  {/* Image Upload Dialog */}
                  <Dialog open={imageDialog.open} onClose={() => setImageDialog({ ...imageDialog, open: false })} maxWidth="sm" fullWidth>
                        <DialogTitle sx={{ fontSize: { xs: '1rem', sm: '1.1rem', md: '1.25rem' } }}>
                              Upload {imageDialog.type === 'logo' ? 'Logo' : 'Cover Image'}
                        </DialogTitle>
                        <DialogContent sx={{ pt: 2 }}>
                              <Stack spacing={2}>
                                    {imageDialog.preview && (
                                          <Box
                                                component="img"
                                                src={imageDialog.preview}
                                                alt="Preview"
                                                sx={{
                                                      width: '100%',
                                                      maxHeight: '300px',
                                                      borderRadius: 1,
                                                      objectFit: 'cover'
                                                }}
                                          />
                                    )}
                                    <Button
                                          variant="outlined"
                                          component="label"
                                          fullWidth
                                          sx={{ fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1rem' } }}
                                    >
                                          Choose Image
                                          <input type="file" accept="image/*" hidden onChange={handleImageSelect} />
                                    </Button>
                                    <Typography variant="caption" sx={{ color: '#666', fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.85rem' } }}>
                                          Recommended size: {imageDialog.type === 'logo' ? '400x400px' : '1200x300px'}
                                    </Typography>
                              </Stack>
                        </DialogContent>
                        <DialogActions>
                              <Button onClick={() => setImageDialog({ ...imageDialog, open: false })} sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>
                                    Cancel
                              </Button>
                              <Button
                                    variant="contained"
                                    onClick={handleImageUpload}
                                    disabled={!imageDialog.file || submitting}
                                    sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}
                              >
                                    Upload
                              </Button>
                        </DialogActions>
                  </Dialog>
            </Box>
      );
}