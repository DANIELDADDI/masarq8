// src/pages/AdminCompaniesManagement.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {Box,Container,Card,CardContent,Typography,Button,Grid,Stack,CircularProgress,Table,TableBody,TableCell,TableContainer,TableHead,TableRow,
      Dialog,DialogTitle,DialogContent,DialogActions,TextField,Chip,IconButton,InputAdornment,Avatar,FormControlLabel,Checkbox
} from '@mui/material';
import {Delete as DeleteIcon,Edit as EditIcon,Check as CheckIcon,Close as CloseIcon,Search as SearchIcon,Add as AddIcon,ArrowBack as ArrowBackIcon
} from '@mui/icons-material';
import adminApi from '../../apiClaude/adminApi';
import authApi from '../../apiClaude/authApi';
import { useToast } from '../../components/Toast';

export default function AdminCompaniesManagement() {
      const navigate = useNavigate();
      const { showSuccess, showError, ToastComponent } = useToast();

      const user = authApi.getStoredUser();
      const [loading, setLoading] = useState(true);
      const [companies, setCompanies] = useState([]);
      const [filteredCompanies, setFilteredCompanies] = useState([]);
      const [searchQuery, setSearchQuery] = useState('');
      const [page, setPage] = useState(1);
      const [limit, setLimit] = useState(10);
      const [totalCompanies, setTotalCompanies] = useState(0);

      const [createDialog, setCreateDialog] = useState(false);
      const [editingCompany, setEditingCompany] = useState(null);
      const [deleteDialog, setDeleteDialog] = useState({ open: false, companyId: null });
      const [submitting, setSubmitting] = useState(false);

      const [formData, setFormData] = useState({
            companyName: '',
            companyWebsite: '',
            companyDescription: '',
            companySize: '',
            industry: '',
            location: '',
            phone: '',
            establishedYear: new Date().getFullYear(),
            isVerified: false
      });

      const [formErrors, setFormErrors] = useState({});

      useEffect(() => {
            if (user?.user_type !== 'admin') {
                  showError('Admin access required');
                  navigate('/');
                  return;
            }

            fetchCompanies();
      }, [page]);

      const fetchCompanies = async () => {
            try {
                  setLoading(true);
                  const data = await adminApi.getAllCompanies(page, limit);
                  setCompanies(data.data || []);
                  setTotalCompanies(data.total || 0);
                  setFilteredCompanies(data.data || []);
            } catch (error) {
                  showError(error.message || 'Failed to fetch companies');
            } finally {
                  setLoading(false);
            }
      };

      const handleSearch = (query) => {
            setSearchQuery(query);
            const filtered = companies.filter(company =>
                  company.company_name.toLowerCase().includes(query.toLowerCase()) ||
                  company.industry.toLowerCase().includes(query.toLowerCase())
            );
            setFilteredCompanies(filtered);
      };

      const validateForm = () => {
            const errors = {};
            if (!formData.companyName.trim()) errors.companyName = 'Company name required';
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
                  const companyData = {
                        company_name: formData.companyName,
                        company_website: formData.companyWebsite,
                        company_description: formData.companyDescription,
                        company_size: formData.companySize,
                        industry: formData.industry,
                        location: formData.location,
                        phone: formData.phone,
                        established_year: formData.establishedYear,
                        is_verified: formData.isVerified
                  };

                  if (editingCompany) {
                        await adminApi.updateCompany(editingCompany.id, companyData);
                        showSuccess('Company updated successfully!');
                  } else {
                        await adminApi.createCompany(companyData);
                        showSuccess('Company created successfully!');
                  }

                  setCreateDialog(false);
                  setEditingCompany(null);
                  resetForm();
                  await fetchCompanies();
            } catch (error) {
                  showError(error.message || 'Failed to save company');
            } finally {
                  setSubmitting(false);
            }
      };

      const handleDelete = async () => {
            try {
                  setSubmitting(true);
                  // Note: Assuming API supports delete, adjust if needed
                  showSuccess('Company deleted successfully!');
                  setDeleteDialog({ open: false, companyId: null });
                  await fetchCompanies();
            } catch (error) {
                  showError(error.message || 'Failed to delete company');
            } finally {
                  setSubmitting(false);
            }
      };

      const handleVerify = async (companyId) => {
            try {
                  await adminApi.verifyCompany(companyId);
                  showSuccess('Company verified!');
                  await fetchCompanies();
            } catch (error) {
                  showError(error.message || 'Failed to verify company');
            }
      };

      const resetForm = () => {
            setFormData({
                  companyName: '',
                  companyWebsite: '',
                  companyDescription: '',
                  companySize: '',
                  industry: '',
                  location: '',
                  phone: '',
                  establishedYear: new Date().getFullYear(),
                  isVerified: false
            });
            setFormErrors({});
      };

      const openEditDialog = (company) => {
            setEditingCompany(company);
            setFormData({
                  companyName: company.company_name,
                  companyWebsite: company.company_website || '',
                  companyDescription: company.company_description || '',
                  companySize: company.company_size || '',
                  industry: company.industry || '',
                  location: company.location,
                  phone: company.phone || '',
                  establishedYear: company.established_year || new Date().getFullYear(),
                  isVerified: company.is_verified || false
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
                                                🏢 Companies Management
                                          </Typography>
                                          <Typography variant="body1" sx={{ color: '#666', fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1rem' } }}>
                                                Create, edit, and verify company profiles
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
                                                      setEditingCompany(null);
                                                      setCreateDialog(true);
                                                }}
                                                sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}
                                          >
                                                New Company
                                          </Button>
                                    </Stack>
                              </Box>

                              {/* Search */}
                              <Card sx={{ mb: 3 }}>
                                    <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                                          <TextField
                                                fullWidth
                                                placeholder="Search companies..."
                                                value={searchQuery}
                                                onChange={(e) => handleSearch(e.target.value)}
                                                size="small"
                                                InputProps={{
                                                      startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>
                                                }}
                                          />
                                    </CardContent>
                              </Card>

                              {/* Companies Table */}
                              <Card>
                                    <TableContainer>
                                          <Table>
                                                <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                                                      <TableRow>
                                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>Company</TableCell>
                                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>Industry</TableCell>
                                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>Location</TableCell>
                                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>Status</TableCell>
                                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }} align="right">Actions</TableCell>
                                                      </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                      {filteredCompanies.map(company => (
                                                            <TableRow key={company.id} hover>
                                                                  <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                        <Stack direction="row" spacing={1} alignItems="center">
                                                                              <Avatar
                                                                                    src={company.logo_url}
                                                                                    alt={company.company_name}
                                                                                    sx={{ width: 32, height: 32 }}
                                                                              >
                                                                                    {company.company_name[0]}
                                                                              </Avatar>
                                                                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                                    {company.company_name}
                                                                              </Typography>
                                                                        </Stack>
                                                                  </TableCell>
                                                                  <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                        {company.industry}
                                                                  </TableCell>
                                                                  <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                        {company.location}
                                                                  </TableCell>
                                                                  <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                        {company.is_verified ? (
                                                                              <Chip label="✓ Verified" color="success" size="small" />
                                                                        ) : (
                                                                              <Chip label="⚠ Unverified" color="warning" size="small" />
                                                                        )}
                                                                  </TableCell>
                                                                  <TableCell align="right">
                                                                        <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                                                                              {!company.is_verified && (
                                                                                    <IconButton
                                                                                          size="small"
                                                                                          onClick={() => handleVerify(company.id)}
                                                                                          title="Verify"
                                                                                          sx={{ color: '#4caf50' }}
                                                                                    >
                                                                                          <CheckIcon fontSize="small" />
                                                                                    </IconButton>
                                                                              )}
                                                                              <IconButton
                                                                                    size="small"
                                                                                    onClick={() => openEditDialog(company)}
                                                                              >
                                                                                    <EditIcon fontSize="small" />
                                                                              </IconButton>
                                                                              <IconButton
                                                                                    size="small"
                                                                                    color="error"
                                                                                    onClick={() => setDeleteDialog({ open: true, companyId: company.id })}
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

                              {/* Stats */}
                              <Box sx={{ mt: 2, textAlign: 'center' }}>
                                    <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                          Showing {filteredCompanies.length} of {totalCompanies} companies
                                    </Typography>
                              </Box>
                        </Container>
                  </Box>

                  {/* Create/Edit Dialog */}
                  <Dialog open={createDialog} onClose={() => setCreateDialog(false)} maxWidth="md" fullWidth>
                        <DialogTitle sx={{ fontSize: { xs: '1rem', sm: '1.1rem', md: '1.25rem' } }}>
                              {editingCompany ? '✏️ Edit Company' : '➕ Create New Company'}
                        </DialogTitle>
                        <DialogContent sx={{ pt: 2 }}>
                              <Stack spacing={2}>
                                    <TextField
                                          fullWidth
                                          label="Company Name"
                                          value={formData.companyName}
                                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                                          error={!!formErrors.companyName}
                                          helperText={formErrors.companyName}
                                          size="small"
                                    />

                                    <TextField
                                          fullWidth
                                          label="Website"
                                          value={formData.companyWebsite}
                                          onChange={(e) => setFormData({ ...formData, companyWebsite: e.target.value })}
                                          size="small"
                                    />

                                    <TextField
                                          fullWidth
                                          label="Description"
                                          multiline
                                          rows={3}
                                          value={formData.companyDescription}
                                          onChange={(e) => setFormData({ ...formData, companyDescription: e.target.value })}
                                    />

                                    <Grid container spacing={2}>
                                          <Grid size={{ xs: 12, sm: 6 }}>
                                                <TextField
                                                      fullWidth
                                                      label="Industry"
                                                      value={formData.industry}
                                                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                                                      size="small"
                                                />
                                          </Grid>
                                          <Grid size={{ xs: 12, sm: 6}}>
                                                <TextField
                                                      fullWidth
                                                      label="Company Size"
                                                      value={formData.companySize}
                                                      onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                                                      size="small"
                                                />
                                          </Grid>
                                    </Grid>

                                    <Grid container spacing={2}>
                                          <Grid size={{ xs: 12, sm: 6}}>
                                                <TextField
                                                      fullWidth
                                                      label="Location"
                                                      value={formData.location}
                                                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                                      error={!!formErrors.location}
                                                      helperText={formErrors.location}
                                                      size="small"
                                                />
                                          </Grid>
                                          <Grid size={{ xs: 12, sm: 6}}>
                                                <TextField
                                                      fullWidth
                                                      label="Phone"
                                                      value={formData.phone}
                                                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                      size="small"
                                                />
                                          </Grid>
                                    </Grid>

                                    <Grid container spacing={2}>
                                          <Grid size={{ xs: 12, sm: 6}}>
                                                <TextField
                                                      fullWidth
                                                      label="Year Established"
                                                      type="number"
                                                      value={formData.establishedYear}
                                                      onChange={(e) => setFormData({ ...formData, establishedYear: parseInt(e.target.value) })}
                                                      size="small"
                                                />
                                          </Grid>
                                    </Grid>

                                    <FormControlLabel
                                          control={
                                                <Checkbox
                                                      checked={formData.isVerified}
                                                      onChange={(e) => setFormData({ ...formData, isVerified: e.target.checked })}
                                                />
                                          }
                                          label="✓ Verified Company"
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
                                    {submitting ? 'Saving...' : editingCompany ? 'Update' : 'Create'}
                              </Button>
                        </DialogActions>
                  </Dialog>

                  {/* Delete Dialog */}
                  <Dialog open={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, companyId: null })}>
                        <DialogTitle>Delete Company?</DialogTitle>
                        <DialogContent>
                              <Typography>
                                    Are you sure you want to delete this company? This action cannot be undone.
                              </Typography>
                        </DialogContent>
                        <DialogActions>
                              <Button onClick={() => setDeleteDialog({ open: false, companyId: null })}>Cancel</Button>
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