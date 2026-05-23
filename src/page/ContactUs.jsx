// src/pages/ContactUs.jsx
import { useState } from 'react';
import {Box,Container,Grid,Card,CardContent,Typography,TextField,Button,Stack,CircularProgress,Alert,Paper,InputAdornment,FormControlLabel,Checkbox} from '@mui/material';
import {Send as SendIcon,Phone as PhoneIcon,Email as EmailIcon,LocationOn as LocationIcon,AccessTime as TimeIcon,Check as CheckIcon} from '@mui/icons-material';
import contactApi from '../apiClaude/contactApi';
import { useToast } from '../components/Toast';

export default function ContactUs() {
      const { showSuccess, showError, ToastComponent } = useToast();
      const [loading, setLoading] = useState(false);
      const [agreeTerms, setAgreeTerms] = useState(false);

      const [formData, setFormData] = useState({
            name: '',
            email: '',
            phone: '',
            subject: '',
            message: '',
            category: 'general' // general, support, inquiry, complaint
      });

      const [errors, setErrors] = useState({});

      const validateForm = () => {
            const newErrors = {};

            if (!formData.name.trim()) {
                  newErrors.name = 'Name is required';
            }

            if (!formData.email.trim()) {
                  newErrors.email = 'Email is required';
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
                  newErrors.email = 'Invalid email format';
            }

            if (!formData.phone.trim()) {
                  newErrors.phone = 'Phone is required';
            }

            if (!formData.subject.trim()) {
                  newErrors.subject = 'Subject is required';
            }

            if (!formData.message.trim()) {
                  newErrors.message = 'Message is required';
            } else if (formData.message.length < 20) {
                  newErrors.message = 'Message must be at least 20 characters';
            }

            if (!agreeTerms) {
                  newErrors.terms = 'You must agree to the privacy policy';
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

      const handleSubmit = async (e) => {
            e.preventDefault();

            const newErrors = validateForm();
            if (Object.keys(newErrors).length > 0) {
                  setErrors(newErrors);
                  showError('Please fix the errors before submitting');
                  return;
            }

            try {
                  setLoading(true);

                  await contactApi.submitContactForm(formData);

                  showSuccess('Message sent successfully! We will get back to you soon.');

                  // Reset form
                  setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        subject: '',
                        message: '',
                        category: 'general'
                  });
                  setAgreeTerms(false);
            } catch (error) {
                  showError(error.message || 'Failed to send message');
            } finally {
                  setLoading(false);
            }
      };

      return (
            <Box>
                  <ToastComponent />
                  <Box sx={{ backgroundColor: '#f5f5f5', minHeight: '100vh', py: { xs: 3, sm: 4, md: 6 } }}>
                        <Container maxWidth="lg">
                              {/* Header */}
                              <Box sx={{ mb: { xs: 4, sm: 6, md: 8 }, textAlign: 'center' }}>
                                    <Typography
                                          variant="h3"
                                          sx={{
                                                fontWeight: 700,
                                                fontSize: { xs: '1.8rem', sm: '2.2rem', md: '2.8rem' },
                                                mb: 2,
                                                background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
                                                backgroundClip: 'text',
                                                WebkitBackgroundClip: 'text',
                                                WebkitTextFillColor: 'transparent'
                                          }}
                                    >
                                          📞 Get In Touch
                                    </Typography>
                                    <Typography
                                          variant="h6"
                                          sx={{
                                                color: '#666',
                                                fontSize: { xs: '0.95rem', sm: '1.1rem', md: '1.25rem' }
                                          }}
                                    >
                                          We're here to help and answer any question you might have
                                    </Typography>
                              </Box>

                              <Grid container spacing={{ xs: 2, sm: 3, md: 4 }}>
                                    {/* Contact Information */}
                                    <Grid item xs={12} md={4}>
                                          <Stack spacing={3}>
                                                {/* Email */}
                                                <Card
                                                      sx={{
                                                            transition: 'all 0.3s ease',
                                                            '&:hover': {
                                                                  boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
                                                                  transform: 'translateY(-4px)'
                                                            }
                                                      }}
                                                >
                                                      <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
                                                            <Stack direction="row" spacing={2} alignItems="flex-start">
                                                                  <EmailIcon sx={{ color: '#1976d2', fontSize: 30, mt: 0.5 }} />
                                                                  <Box sx={{ flex: 1 }}>
                                                                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                                                                              Email
                                                                        </Typography>
                                                                        <Typography
                                                                              variant="body2"
                                                                              sx={{
                                                                                    color: '#666',
                                                                                    mb: 1,
                                                                                    fontSize: { xs: '0.85rem', sm: '0.9rem', md: '0.95rem' }
                                                                              }}
                                                                        >
                                                                              Send us an email and we'll respond as soon as possible
                                                                        </Typography>
                                                                        <Typography
                                                                              sx={{
                                                                                    color: '#1976d2',
                                                                                    fontWeight: 600,
                                                                                    cursor: 'pointer',
                                                                                    '&:hover': { textDecoration: 'underline' },
                                                                                    fontSize: { xs: '0.85rem', sm: '0.9rem', md: '0.95rem' }
                                                                              }}
                                                                              component="a"
                                                                              href="mailto:support@jobhub.com"
                                                                        >
                                                                              support@jobhub.com
                                                                        </Typography>
                                                                  </Box>
                                                            </Stack>
                                                      </CardContent>
                                                </Card>

                                                {/* Phone */}
                                                <Card
                                                      sx={{
                                                            transition: 'all 0.3s ease',
                                                            '&:hover': {
                                                                  boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
                                                                  transform: 'translateY(-4px)'
                                                            }
                                                      }}
                                                >
                                                      <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
                                                            <Stack direction="row" spacing={2} alignItems="flex-start">
                                                                  <PhoneIcon sx={{ color: '#ff9800', fontSize: 30, mt: 0.5 }} />
                                                                  <Box sx={{ flex: 1 }}>
                                                                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                                                                              Phone
                                                                        </Typography>
                                                                        <Typography
                                                                              variant="body2"
                                                                              sx={{
                                                                                    color: '#666',
                                                                                    mb: 1,
                                                                                    fontSize: { xs: '0.85rem', sm: '0.9rem', md: '0.95rem' }
                                                                              }}
                                                                        >
                                                                              Call us during business hours
                                                                        </Typography>
                                                                        <Typography
                                                                              sx={{
                                                                                    color: '#1976d2',
                                                                                    fontWeight: 600,
                                                                                    cursor: 'pointer',
                                                                                    '&:hover': { textDecoration: 'underline' },
                                                                                    fontSize: { xs: '0.85rem', sm: '0.9rem', md: '0.95rem' }
                                                                              }}
                                                                              component="a"
                                                                              href="tel:+96599999999"
                                                                        >
                                                                              +965 9999 9999
                                                                        </Typography>
                                                                  </Box>
                                                            </Stack>
                                                      </CardContent>
                                                </Card>

                                                {/* Location */}
                                                <Card
                                                      sx={{
                                                            transition: 'all 0.3s ease',
                                                            '&:hover': {
                                                                  boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
                                                                  transform: 'translateY(-4px)'
                                                            }
                                                      }}
                                                >
                                                      <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
                                                            <Stack direction="row" spacing={2} alignItems="flex-start">
                                                                  <LocationIcon sx={{ color: '#4caf50', fontSize: 30, mt: 0.5 }} />
                                                                  <Box sx={{ flex: 1 }}>
                                                                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                                                                              Location
                                                                        </Typography>
                                                                        <Typography
                                                                              variant="body2"
                                                                              sx={{
                                                                                    color: '#666',
                                                                                    fontSize: { xs: '0.85rem', sm: '0.9rem', md: '0.95rem' }
                                                                              }}
                                                                        >
                                                                              Kuwait City, State of Kuwait
                                                                        </Typography>
                                                                  </Box>
                                                            </Stack>
                                                      </CardContent>
                                                </Card>

                                                {/* Business Hours */}
                                                <Card
                                                      sx={{
                                                            transition: 'all 0.3s ease',
                                                            '&:hover': {
                                                                  boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
                                                                  transform: 'translateY(-4px)'
                                                            }
                                                      }}
                                                >
                                                      <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
                                                            <Stack direction="row" spacing={2} alignItems="flex-start">
                                                                  <TimeIcon sx={{ color: '#f44336', fontSize: 30, mt: 0.5 }} />
                                                                  <Box sx={{ flex: 1 }}>
                                                                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                                                                              Business Hours
                                                                        </Typography>
                                                                        <Typography
                                                                              variant="body2"
                                                                              sx={{
                                                                                    color: '#666',
                                                                                    fontSize: { xs: '0.85rem', sm: '0.9rem', md: '0.95rem' }
                                                                              }}
                                                                        >
                                                                              Saturday - Wednesday: 8:00 AM - 6:00 PM
                                                                              <br />
                                                                              Thursday - Friday: Closed
                                                                        </Typography>
                                                                  </Box>
                                                            </Stack>
                                                      </CardContent>
                                                </Card>
                                          </Stack>
                                    </Grid>

                                    {/* Contact Form */}
                                    <Grid item xs={12} md={8}>
                                          <Card sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
                                                <Typography
                                                      variant="h5"
                                                      sx={{
                                                            fontWeight: 700,
                                                            mb: 3,
                                                            fontSize: { xs: '1.3rem', sm: '1.5rem', md: '1.7rem' }
                                                      }}
                                                >
                                                      Send us a Message
                                                </Typography>

                                                <Box component="form" onSubmit={handleSubmit}>
                                                      <Stack spacing={3}>
                                                            {/* Name */}
                                                            <TextField
                                                                  fullWidth
                                                                  label="Your Name"
                                                                  name="name"
                                                                  value={formData.name}
                                                                  onChange={handleChange}
                                                                  error={!!errors.name}
                                                                  helperText={errors.name}
                                                                  disabled={loading}
                                                                  placeholder="Enter your full name"
                                                                  size="medium"
                                                                  variant="outlined"
                                                                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 1 } }}
                                                            />

                                                            {/* Email */}
                                                            <TextField
                                                                  fullWidth
                                                                  type="email"
                                                                  label="Email Address"
                                                                  name="email"
                                                                  value={formData.email}
                                                                  onChange={handleChange}
                                                                  error={!!errors.email}
                                                                  helperText={errors.email}
                                                                  disabled={loading}
                                                                  placeholder="your@email.com"
                                                                  size="medium"
                                                                  variant="outlined"
                                                                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 1 } }}
                                                            />

                                                            {/* Phone */}
                                                            <TextField
                                                                  fullWidth
                                                                  label="Phone Number"
                                                                  name="phone"
                                                                  value={formData.phone}
                                                                  onChange={handleChange}
                                                                  error={!!errors.phone}
                                                                  helperText={errors.phone}
                                                                  disabled={loading}
                                                                  placeholder="+965 XXXX XXXX"
                                                                  size="medium"
                                                                  variant="outlined"
                                                                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 1 } }}
                                                            />

                                                            {/* Subject */}
                                                            <TextField
                                                                  fullWidth
                                                                  label="Subject"
                                                                  name="subject"
                                                                  value={formData.subject}
                                                                  onChange={handleChange}
                                                                  error={!!errors.subject}
                                                                  helperText={errors.subject}
                                                                  disabled={loading}
                                                                  placeholder="What is this about?"
                                                                  size="medium"
                                                                  variant="outlined"
                                                                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 1 } }}
                                                            />

                                                            {/* Message */}
                                                            <TextField
                                                                  fullWidth
                                                                  multiline
                                                                  rows={5}
                                                                  label="Message"
                                                                  name="message"
                                                                  value={formData.message}
                                                                  onChange={handleChange}
                                                                  error={!!errors.message}
                                                                  helperText={errors.message}
                                                                  disabled={loading}
                                                                  placeholder="Tell us more details..."
                                                                  variant="outlined"
                                                                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 1 } }}
                                                            />

                                                            {/* Terms Agreement */}
                                                            <FormControlLabel
                                                                  control={
                                                                        <Checkbox
                                                                              checked={agreeTerms}
                                                                              onChange={(e) => setAgreeTerms(e.target.checked)}
                                                                              disabled={loading}
                                                                              color="primary"
                                                                        />
                                                                  }
                                                                  label={
                                                                        <Typography
                                                                              variant="body2"
                                                                              sx={{
                                                                                    fontSize: { xs: '0.85rem', sm: '0.9rem', md: '0.95rem' }
                                                                              }}
                                                                        >
                                                                              I agree to the privacy policy and terms of service
                                                                        </Typography>
                                                                  }
                                                            />
                                                            {errors.terms && (
                                                                  <Typography variant="caption" sx={{ color: '#d32f2f' }}>
                                                                        {errors.terms}
                                                                  </Typography>
                                                            )}

                                                            {/* Submit Button */}
                                                            <Button
                                                                  type="submit"
                                                                  variant="contained"
                                                                  size="large"
                                                                  disabled={loading}
                                                                  startIcon={loading ? <CircularProgress size={20} /> : <SendIcon />}
                                                                  sx={{
                                                                        py: 1.5,
                                                                        fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                                                                        fontWeight: 600,
                                                                        backgroundColor: '#1976d2',
                                                                        '&:hover': {
                                                                              backgroundColor: '#1565c0'
                                                                        }
                                                                  }}
                                                            >
                                                                  {loading ? 'Sending...' : 'Send Message'}
                                                            </Button>
                                                      </Stack>
                                                </Box>
                                          </Card>
                                    </Grid>
                              </Grid>

                              {/* FAQ Section */}
                              <Box sx={{ mt: { xs: 4, sm: 6, md: 8 } }}>
                                    <Typography
                                          variant="h4"
                                          sx={{
                                                fontWeight: 700,
                                                mb: 4,
                                                fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' },
                                                textAlign: 'center'
                                          }}
                                    >
                                          Frequently Asked Questions
                                    </Typography>

                                    <Grid container spacing={3}>
                                          <Grid item xs={12} sm={6}>
                                                <Card>
                                                      <CardContent>
                                                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                                                                  How quickly will you respond?
                                                            </Typography>
                                                            <Typography variant="body2" sx={{ color: '#666' }}>
                                                                  We aim to respond to all inquiries within 24 hours during business days. Urgent matters may be addressed sooner.
                                                            </Typography>
                                                      </CardContent>
                                                </Card>
                                          </Grid>

                                          <Grid item xs={12} sm={6}>
                                                <Card>
                                                      <CardContent>
                                                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                                                                  What are your business hours?
                                                            </Typography>
                                                            <Typography variant="body2" sx={{ color: '#666' }}>
                                                                  We're open Saturday to Wednesday, 8:00 AM - 6:00 PM (Kuwait Time). We're closed on Thursday and Friday.
                                                            </Typography>
                                                      </CardContent>
                                                </Card>
                                          </Grid>

                                          <Grid item xs={12} sm={6}>
                                                <Card>
                                                      <CardContent>
                                                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                                                                  Can I track my inquiry?
                                                            </Typography>
                                                            <Typography variant="body2" sx={{ color: '#666' }}>
                                                                  Yes! After submitting, you'll receive a confirmation email with a reference number to track your message.
                                                            </Typography>
                                                      </CardContent>
                                                </Card>
                                          </Grid>

                                          <Grid item xs={12} sm={6}>
                                                <Card>
                                                      <CardContent>
                                                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                                                                  How is my data used?
                                                            </Typography>
                                                            <Typography variant="body2" sx={{ color: '#666' }}>
                                                                  Your data is only used to respond to your inquiry and improve our service. We respect your privacy completely.
                                                            </Typography>
                                                      </CardContent>
                                                </Card>
                                          </Grid>
                                    </Grid>
                              </Box>
                        </Container>
                  </Box>
            </Box>
      );
}