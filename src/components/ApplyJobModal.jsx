// src/components/ApplyJobModal.jsx
import { useState, useEffect } from 'react';
import {Dialog,DialogTitle,DialogContent,DialogActions,TextField,Button,Typography,Stack,Alert,CircularProgress,Box,Checkbox,FormControlLabel} from '@mui/material';
import { Send as SendIcon, Close as CloseIcon } from '@mui/icons-material';
import applicationsApi from '../apiClaude/applicationsApi';

export default function ApplyJobModal({ open, job, onClose, onSuccess }) {
      const [loading, setLoading] = useState(false);
      const [alreadyApplied, setAlreadyApplied] = useState(false);
      const [checkingApplication, setCheckingApplication] = useState(true);

      const [formData, setFormData] = useState({
            coverLetter: '',
            agreeToTerms: false
      });

      const [errors, setErrors] = useState({});

      useEffect(() => {
            if (open && job) {
                  checkIfApplied();
            }
      }, [open, job]);

      const checkIfApplied = async () => {
            try {
                  setCheckingApplication(true);
                  const result = await applicationsApi.checkApplicationExists(job.id);
                  if (result) {
                        setAlreadyApplied(true);
                  } else {
                        setAlreadyApplied(false);
                  }
            } catch (error) {
                  // 404 means not applied
                  setAlreadyApplied(false);
            } finally {
                  setCheckingApplication(false);
            }
      };

      const validateForm = () => {
            const newErrors = {};

            if (!formData.coverLetter.trim()) {
                  newErrors.coverLetter = 'Cover letter is required';
            } else if (formData.coverLetter.length < 50) {
                  newErrors.coverLetter = 'Cover letter must be at least 50 characters';
            }

            if (!formData.agreeToTerms) {
                  newErrors.agreeToTerms = 'You must agree to the terms';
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

      const handleSubmit = async () => {
            const newErrors = validateForm();
            if (Object.keys(newErrors).length > 0) {
                  setErrors(newErrors);
                  return;
            }

            try {
                  setLoading(true);

                  await applicationsApi.applyForJob(job.id, {
                        cover_letter: formData.coverLetter
                  });

                  // Reset form
                  setFormData({
                        coverLetter: '',
                        agreeToTerms: false
                  });

                  onSuccess && onSuccess();
                  onClose();
            } catch (error) {
                  setErrors({
                        submit: error.message || 'Failed to submit application'
                  });
            } finally {
                  setLoading(false);
            }
      };

      if (!job) return null;

      return (
            <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
                  <DialogTitle sx={{ pb: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                              Apply for {job.title}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#666' }}>
                              at {job.company_name}
                        </Typography>
                  </DialogTitle>

                  <DialogContent sx={{ pt: 2 }}>
                        {checkingApplication ? (
                              <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
                                    <CircularProgress />
                              </Box>
                        ) : alreadyApplied ? (
                              <Alert severity="info">
                                    You have already applied for this job. You can view your application in your profile.
                              </Alert>
                        ) : (
                              <Stack spacing={3}>
                                    {/* Job Summary */}
                                    <Box sx={{ p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                                          <Typography variant="body2" sx={{ color: '#666', mb: 0.5 }}>
                                                <strong>Job Type:</strong> {job.job_type}
                                          </Typography>
                                          <Typography variant="body2" sx={{ color: '#666', mb: 0.5 }}>
                                                <strong>Experience:</strong> {job.experience_level}
                                          </Typography>
                                          <Typography variant="body2" sx={{ color: '#666' }}>
                                                <strong>Location:</strong> {job.location} {job.remote && '(Remote Available)'}
                                          </Typography>
                                    </Box>

                                    {/* Cover Letter */}
                                    <TextField
                                          fullWidth
                                          multiline
                                          rows={4}
                                          label="Cover Letter"
                                          name="coverLetter"
                                          value={formData.coverLetter}
                                          onChange={handleChange}
                                          error={!!errors.coverLetter}
                                          helperText={errors.coverLetter}
                                          disabled={loading}
                                          placeholder="Tell the employer why you're a great fit for this position..."
                                          variant="outlined"
                                          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 1 } }}
                                    />

                                    {/* Terms Agreement */}
                                    <FormControlLabel
                                          control={
                                                <Checkbox
                                                      name="agreeToTerms"
                                                      checked={formData.agreeToTerms}
                                                      onChange={handleChange}
                                                      disabled={loading}
                                                      color="primary"
                                                />
                                          }
                                          label={
                                                <Typography variant="body2">
                                                      I confirm that the information I provided is accurate and complete
                                                </Typography>
                                          }
                                    />
                                    {errors.agreeToTerms && (
                                          <Typography variant="caption" sx={{ color: '#d32f2f' }}>
                                                {errors.agreeToTerms}
                                          </Typography>
                                    )}

                                    {/* Submit Error */}
                                    {errors.submit && (
                                          <Alert severity="error">{errors.submit}</Alert>
                                    )}
                              </Stack>
                        )}
                  </DialogContent>

                  <DialogActions sx={{ p: 2 }}>
                        <Button
                              onClick={onClose}
                              startIcon={<CloseIcon />}
                              disabled={loading}
                        >
                              Cancel
                        </Button>
                        {!alreadyApplied && (
                              <Button
                                    onClick={handleSubmit}
                                    variant="contained"
                                    startIcon={loading ? <CircularProgress size={20} /> : <SendIcon />}
                                    disabled={loading || checkingApplication}
                                    color="primary"
                              >
                                    {loading ? 'Applying...' : 'Apply Now'}
                              </Button>
                        )}
                  </DialogActions>
            </Dialog>
      );
}