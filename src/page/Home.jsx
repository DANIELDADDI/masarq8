import React, { useEffect, useState } from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Button, TextField, MenuItem, Chip, AppBar, Toolbar, IconButton, useTheme, useMediaQuery, alpha } from '@mui/material';
import { Search, Work, People, Business, LocationOn, AccessTime, TrendingUp } from '@mui/icons-material';
import { motion } from 'framer-motion';
import AppBarMain from '../components/AppBarMain';
import SearchAutocomplete from '../components/SearchAutocomplete';
import axiosInstance from '../api/axiosInstance';
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet"
import AccessTimeIcon from "@mui/icons-material/AccessTime"
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter"

const pages = ['Home', 'Job', 'About Us', 'Contact Us'];
const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];



const stats = [
      { number: "25,850", label: "Jobs", icon: <Work /> },
      { number: "10,250", label: "Candidates", icon: <People /> },
      { number: "18,400", label: "Companies", icon: <Business /> }
];

const companies = ["KPC", "Alshaya", "Alganim", "Almula", "Burgan", "Kuwait Airline", "NBK"];

const Home = () => {
      const [jobData, setJobData] = useState([]);
      const [categories, setCategories] = useState([]);

      useEffect(() => {
            const fetchJobs = async () => {
                  try {
                        const response = await axiosInstance.get('/jobs/featured/top');
                        // ✅ drill down to the array
                        // console.log("Jobs response:", response.data);
                        // console.log("Jobs array:", response?.data?.data?.data);

                        const jobsArray = response?.data?.data?.data;
                        if (Array.isArray(jobsArray)) {
                              setJobData(jobsArray);
                        } else {
                              setJobData([]); // fallback
                        }
                  } catch (error) {
                        console.error("Error fetching jobs:", error);
                        setJobData([]);
                  }
            };
            fetchJobs();
      }, []);

      useEffect(() => {
            const fetchCategories = async () => {
                  try {
                        const response = await axiosInstance.get('/job-categories');
                        const categoryArray = response?.data?.data;
                        setCategories(Array.isArray(categoryArray) ? categoryArray : []);
                  } catch (error) {
                        console.error("Error fetching job categories:", error);
                        setCategories([]);
                  }
            };

            fetchCategories();
      }, []);






      const theme = useTheme();
      const isMobile = useMediaQuery(theme.breakpoints.down('md'));
      const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'lg'));

      const handleSearchSelect = (selectedOption) => {
            if (selectedOption.type === 'company') {
                  setFilters(prev => ({
                        ...prev,
                        search: selectedOption.data.company_name,
                        companyId: selectedOption.data.employer_id,
                        jobId: ''
                  }));
            } else if (selectedOption.type === 'job') {
                  setFilters(prev => ({
                        ...prev,
                        search: selectedOption.data.title,
                        jobId: selectedOption.data.id,
                        companyId: selectedOption.data.employer_id || ''
                  }));
            }
      };

      const handleSearchSubmit = async () => {
            try {
                  const response = await axiosInstance.get('/jobs', {
                        params: {
                              search: filters.search || undefined,
                              category_id: filters.category || undefined,
                              limit: 12
                        }
                  });
                  const jobsArray = response?.data?.data?.data;
                  setJobData(Array.isArray(jobsArray) ? jobsArray : []);
            } catch (error) {
                  console.error("Error searching jobs:", error);
                  setJobData([]);
            }
      };

      // const [filters, setFilters] = useState({
      //       jobTitle: '',
      //       location: '',
      //       category: ''
      // });

      const [filters, setFilters] = useState({
            search: '',
            location: '',
            category: '',
            companyId: '',
            jobId: ''
      });

      const containerVariants = {
            hidden: { opacity: 0 },
            visible: {
                  opacity: 1,
                  transition: {
                        staggerChildren: 0.1
                  }
            }
      };

      const itemVariants = {
            hidden: { y: 20, opacity: 0 },
            visible: {
                  y: 0,
                  opacity: 1,
                  transition: {
                        duration: 0.5
                  }
            }
      };

      const cardHoverVariants = {
            initial: { scale: 1, y: 0 },
            hover: {
                  scale: 1.02,
                  y: -5,
                  transition: { duration: 0.3 }
            }
      };

      return (
            <Box sx={{
                  backgroundColor: 'background.default',
                  minHeight: '100vh',
                  color: 'text.primary'
            }}>


                  <Container maxWidth="xl" sx={{ py: 1 }}>
                        {/* Hero Section */}
                        <motion.div
                              variants={containerVariants}
                              initial="hidden"
                              animate="visible"
                        >
                              <Grid container spacing={2} alignItems="center">
                                    <Grid size={{ xs: 12, lg: 6 }} >
                                          <motion.div variants={itemVariants}>
                                                <Typography variant="h1" gutterBottom sx={{
                                                      fontSize: isMobile ? '1.25rem' : '3rem',
                                                      fontWeight: 700
                                                }}>
                                                      Find Your <Box component="span" sx={{ color: 'primary.main' }}>Dream Job</Box> Today!
                                                </Typography>
                                                <Typography variant="h6" sx={{
                                                      color: 'text.secondary',
                                                      mb: 4,
                                                      fontSize: isMobile ? '0.8rem' : '1.25rem'
                                                }}>
                                                      Connecting Talent with Opportunity: Your Gateway to Career Success
                                                </Typography>
                                          </motion.div>
                                    </Grid>

                                    {/* Stats */}
                                    <Grid size={{ xs: 12, lg: 6 }}>
                                          <motion.div variants={itemVariants}>
                                                <Grid container spacing={3}>
                                                      {stats.map((stat, index) => (
                                                            <Grid size={{ xs: 4 }} key={index}>
                                                                  <motion.div
                                                                        whileHover={{ scale: 1.05 }}
                                                                        transition={{ type: "spring", stiffness: 300 }}
                                                                  >
                                                                        <Card sx={{
                                                                              backgroundColor: 'background.paper',
                                                                              textAlign: 'center',
                                                                              p: 0.5,
                                                                              border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`
                                                                        }}>
                                                                              <CardContent>
                                                                                    <Box sx={{
                                                                                          color: 'primary.main',
                                                                                          mb: 1,
                                                                                          fontSize: isMobile ? '0.5rem' : isTablet ? '1.25rem' : '2rem',
                                                                                          lineHeight: 1
                                                                                    }}>
                                                                                          {stat.icon}
                                                                                    </Box>
                                                                                    <Typography variant="h4" sx={{
                                                                                          fontWeight: 700,
                                                                                          color: 'primary.main',
                                                                                          fontSize: isMobile ? '0.5rem' : isTablet ? '1.25rem' : '2rem',
                                                                                          lineHeight: 1.1
                                                                                    }}>
                                                                                          {stat.number}
                                                                                    </Typography>
                                                                                    <Typography variant="body2" sx={{
                                                                                          color: 'text.secondary',
                                                                                          fontSize: isMobile ? '0.5rem' : isTablet ? '1.25rem' : '2rem',
                                                                                    }}>
                                                                                          {stat.label}
                                                                                    </Typography>
                                                                              </CardContent>
                                                                        </Card>
                                                                  </motion.div>
                                                            </Grid>
                                                      ))}
                                                </Grid>
                                          </motion.div>
                                    </Grid>
                              </Grid>


                              {/* Search Filters */}
                              <motion.div variants={itemVariants}>
                                    <Card sx={{
                                          mt: 4,
                                          p: 1,
                                          backgroundColor: 'background.paper',
                                          border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`
                                    }}>


                                          {/* <Card sx={{ p: 3, mb: 4 }}> */}
                                          <Grid container spacing={2} alignItems="center">
                                                <Grid size={{ xs: 12, md: 4 }} >
                                                      <SearchAutocomplete
                                                            onSearchSelect={handleSearchSelect}
                                                            onSearchChange={(search) => setFilters(prev => ({
                                                                  ...prev,
                                                                  search,
                                                                  companyId: '',
                                                                  jobId: ''
                                                            }))}
                                                            placeholder="Job Title or Company Name"
                                                      />
                                                </Grid>



                                                <Grid size={{ xs: 12, md: 3 }}>
                                                      <TextField
                                                            fullWidth
                                                            select
                                                            placeholder="Select Category"
                                                            value={filters.category}
                                                            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                                                      >
                                                            <MenuItem value="">Select Category</MenuItem>
                                                            {categories.map((category) => (
                                                                  <MenuItem key={category.id} value={category.id}>
                                                                        {category.name}
                                                                  </MenuItem>
                                                            ))}
                                                      </TextField>
                                                </Grid>

                                                <Grid size={{ xs: 12, md: 2 }}>
                                                      <Button
                                                            fullWidth
                                                            variant="contained"
                                                            size="large"
                                                            sx={{ py: 1.5 }}
                                                            onClick={handleSearchSubmit}
                                                      >
                                                            Search
                                                      </Button>
                                                </Grid>
                                          </Grid>
                                          {/* </Card> */}
                                    </Card>
                              </motion.div>



                              {/* ​‌‌‍⁡⁢⁣⁣Featured Companies⁡​ */}
                              {/* ​‌‌‍⁡⁢⁣⁣Top Hiring Companies⁡​ */}

                              <motion.div variants={itemVariants}>
                                    <Box sx={{ mt: 6, mb: 4 }}>
                                          <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <TrendingUp />Top Hiring Companies
                                          </Typography>
                                          <Grid container spacing={2} sx={{ mt: 1 }}>
                                                {companies.map((company, index) => (
                                                      <Grid key={company}>
                                                            <motion.div
                                                                  whileHover={{ scale: 1.05 }}
                                                                  whileTap={{ scale: 0.95 }}
                                                            >
                                                                  <Chip
                                                                        label={company}
                                                                        sx={{
                                                                              backgroundColor: alpha(theme.palette.primary.main, 0.1),
                                                                              color: 'primary.main',
                                                                              fontSize: isMobile ? '0.6rem' : isTablet ? '0.8em' : '1rem',
                                                                              fontWeight: 500,
                                                                              px: 2,
                                                                              py: 1
                                                                        }}
                                                                  />
                                                            </motion.div>
                                                      </Grid>
                                                ))}
                                          </Grid>
                                    </Box>
                              </motion.div>





                              {/* ​‌‌‍⁡⁢⁣⁣Recent Jobs Section⁡​ */}

                              <motion.div variants={itemVariants}>
                                    <Box sx={{ mt: 6 }}>
                                          <Box sx={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                                mb: 4
                                          }}>
                                                <Typography variant="h4" sx={{ fontSize: isMobile ? '0.9rem' : isTablet ? '1em' : '1rem', }}>
                                                      Recent Jobs Available
                                                </Typography>

                                                <Button
                                                      variant="outlined"
                                                      sx={{
                                                            borderColor: 'primary.main',
                                                            color: 'primary.main',
                                                            fontSize: isMobile ? '0.6rem' : isTablet ? '0.8em' : '1rem',
                                                            '&:hover': {
                                                                  backgroundColor: alpha(theme.palette.primary.main, 0.1)
                                                            }
                                                      }}
                                                >
                                                      View all
                                                </Button>
                                          </Box>

                                          <Typography variant="body1" sx={{
                                                color: 'text.secondary',
                                                mb: 4,
                                                maxWidth: '600px'
                                          }}>
                                                Get the letest job offers by top Kuwait Company
                                          </Typography>



                                          {/* Jobs Grid  for feature job list for premium subscribers */}
                                          <Grid container spacing={3}>
                                                

                                                {jobData.length > 0 ? (
                                                      jobData.map((job) => (
                                                            <Grid size={{ xs: 12, md: 6, lg: 4, }} key={job.id}>
                                                                  <motion.div
                                                                        variants={cardHoverVariants}
                                                                        initial="initial"
                                                                        whileHover="hover"
                                                                  >
                                                                        <Card sx={{
                                                                              height: '100%',
                                                                              backgroundColor: 'background.paper',
                                                                              border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                                                                              transition: 'all 0.3s ease',
                                                                              '&:hover': {
                                                                                    borderColor: 'primary.main',
                                                                                    boxShadow: `0 8px 32px ${alpha(theme.palette.primary.main, 0.2)}`
                                                                              }
                                                                        }}>
                                                                              <CardContent sx={{ p: 3 }}>
                                                                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                                                                          <Box sx={{
                                                                                                fontSize: isMobile ? '1.2rem' : isTablet ? '1.8em' : '2.4rem',
                                                                                                lineHeight: 1,
                                                                                                // fontSize: '2rem',
                                                                                                mr: 2
                                                                                          }}>
                                                                                                {job.logo}
                                                                                          </Box>
                                                                                          <Box>
                                                                                                <Typography variant="h6" sx={{
                                                                                                      fontWeight: 600,
                                                                                                      fontSize: isMobile ? '0.75rem' : isTablet ? '1.25rem' : '1.25rem',
                                                                                                }}>
                                                                                                      {job.title}
                                                                                                </Typography>
                                                                                                
                                                                                                <Typography variant="body2" sx={{
                                                                                                      color: 'text.secondary',
                                                                                                      fontSize: isMobile ? '0.5rem' : isTablet ? '0.75em' : '.7rem',
                                                                                                }}>
                                                                                                      {job.company_name}
                                                                                                </Typography>
                                                                                          </Box>
                                                                                    </Box>

                                                                                    <Box sx={{ mb: 3 }}>
                                                                                          <Chip
                                                                                                label={job.category_name}
                                                                                                size="small"
                                                                                                sx={{
                                                                                                      backgroundColor: alpha(theme.palette.secondary.main, 0.1),
                                                                                                      color: 'secondary.main',
                                                                                                      mb: 1,
                                                                                                      mr: 1
                                                                                                }}
                                                                                          />
                                                                                          <Chip
                                                                                                label={job.job_type}
                                                                                                size="small"
                                                                                                sx={{
                                                                                                      backgroundColor: alpha(theme.palette.primary.main, 0.1),
                                                                                                      color: 'primary.main',
                                                                                                      mb: 1,
                                                                                                      mr: 1
                                                                                                }}
                                                                                          />
                                                                                    </Box>

                                                                                    <Box sx={{
                                                                                          display: 'flex',
                                                                                          flexDirection: isMobile ? 'column' : 'row',
                                                                                          gap: 1,
                                                                                          mb: 3
                                                                                    }}>
                                                                                          <AccountBalanceWalletIcon sx={{ fontSize: '1rem', mr: 0.5 }} />
                                                                                          <Typography variant="body2" sx={{
                                                                                                color: 'primary.main',
                                                                                                fontWeight: 500
                                                                                          }}>
                                                                                                {/* {`${job.salary_min} - ${job.salary_max} ${job.currency}`} */}
                                                                                                {`${Number(job.salary_min).toLocaleString()} – ${Number(job.salary_max).toLocaleString()} ${job.currency}`}
                                                                                          </Typography>
                                                                                          <Box sx={{
                                                                                                display: 'flex',
                                                                                                alignItems: 'center',
                                                                                                color: 'text.secondary'
                                                                                          }}>
                                                                                                <LocationOn sx={{ fontSize: '1rem', mr: 0.5 }} />
                                                                                                <Typography variant="body2">
                                                                                                      {job.location}
                                                                                                </Typography>
                                                                                          </Box>
                                                                                    </Box>

                                                                                    <Button
                                                                                          fullWidth
                                                                                          variant="outlined"
                                                                                          sx={{
                                                                                                borderColor: alpha(theme.palette.primary.main, 0.3),
                                                                                                color: 'primary.main',
                                                                                                '&:hover': {
                                                                                                      borderColor: 'primary.main',
                                                                                                      backgroundColor: alpha(theme.palette.primary.main, 0.1)
                                                                                                }
                                                                                          }}
                                                                                    >
                                                                                          Job Details
                                                                                    </Button>
                                                                              </CardContent>
                                                                        </Card>
                                                                  </motion.div>
                                                            </Grid>
                                                      ))
                                                ) : (
                                                      <Typography variant="body2" color="text.secondary">
                                                            No featured jobs available
                                                      </Typography>
                                                )}
                                          </Grid>
                                    </Box>
                              </motion.div>
                        </motion.div>
                  </Container>
            </Box>
      );
};



export default Home;
