import React, { useState, useEffect, useMemo } from 'react';
import {Box, TextField,Autocomplete,Typography,Chip,Paper,ListItem,ListItemText,ListItemIcon,Divider,useTheme,alpha,CircularProgress} from '@mui/material';
import {Search,Business,Work,LocationOn,TrendingUp} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

// Mock data simulating your database tables
const mockEmployers = [
      { id: 1, company_name: "TechCorp Inc", industry: "Technology", location: "San Francisco, CA" },
      { id: 2, company_name: "HealthPlus Medical", industry: "Healthcare", location: "Boston, MA" },
      { id: 3, company_name: "FinancePro Solutions", industry: "Finance", location: "New York, NY" },
      { id: 4, company_name: "MarketingGenius Agency", industry: "Marketing", location: "Chicago, IL" },
      { id: 5, company_name: "StartupInnovate", industry: "Technology", location: "Austin, TX" },
      { id: 6, company_name: "GlobalTech Systems", industry: "Technology", location: "Seattle, WA" },
      { id: 7, company_name: "EduLearn Platforms", industry: "Education", location: "Denver, CO" },
      { id: 8, company_name: "GreenEnergy Solutions", industry: "Energy", location: "Portland, OR" }
];

const mockJobs = [
      { id: 1, title: "Senior Frontend Developer", company_id: 1, location: "San Francisco, CA", type: "Full Time" },
      { id: 2, title: "Data Scientist", company_id: 2, location: "Boston, MA", type: "Full Time" },
      { id: 3, title: "Financial Analyst", company_id: 3, location: "New York, NY", type: "Full Time" },
      { id: 4, title: "Digital Marketing Manager", company_id: 4, location: "Chicago, IL", type: "Full Time" },
      { id: 5, title: "Full Stack Developer", company_id: 5, location: "Austin, TX", type: "Full Time" },
      { id: 6, title: "Cloud Architect", company_id: 6, location: "Seattle, WA", type: "Full Time" },
      { id: 7, title: "Product Manager", company_id: 7, location: "Denver, CO", type: "Full Time" },
      { id: 8, title: "DevOps Engineer", company_id: 1, location: "Remote", type: "Full Time" },
      { id: 9, title: "UX Designer", company_id: 5, location: "Austin, TX", type: "Full Time" },
      { id: 10, title: "Sales Manager", company_id: 3, location: "New York, NY", type: "Full Time" }
];

// Custom Paper component for Autocomplete
const CustomPaper = (props) => {
      const theme = useTheme();
      return (
            <Paper
                  {...props}
                  sx={{
                        backgroundColor: theme.palette.background.paper,
                        border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                        boxShadow: `0 8px 32px ${alpha(theme.palette.primary.main, 0.1)}`,
                        mt: 1,
                        overflow: 'hidden'
                  }}
            />
      );
};

const SearchAutocomplete = ({ onSearchSelect, placeholder = "Job Title or Company Name..." }) => {
      const [inputValue, setInputValue] = useState('');
      const [value, setValue] = useState(null);
      const [open, setOpen] = useState(false);
      const [loading, setLoading] = useState(false);
      const [options, setOptions] = useState([]);
      const theme = useTheme();

      // Simulate API call to search database
      const searchDatabase = async (searchTerm) => {
            setLoading(true);

            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 300));

            const searchTermLower = searchTerm.toLowerCase();

            // Search employers table
            const companyResults = mockEmployers
                  .filter(employer =>
                        employer.company_name.toLowerCase().includes(searchTermLower) ||
                        employer.industry.toLowerCase().includes(searchTermLower)
                  )
                  .map(employer => ({
                        id: `company_${employer.id}`,
                        type: 'company',
                        primary: employer.company_name,
                        secondary: `${employer.industry} • ${employer.location}`,
                        icon: <Business />,
                        data: employer
                  }));

            // Search jobs table
            const jobResults = mockJobs
                  .filter(job =>
                        job.title.toLowerCase().includes(searchTermLower)
                  )
                  .map(job => {
                        const company = mockEmployers.find(emp => emp.id === job.company_id);
                        return {
                              id: `job_${job.id}`,
                              type: 'job',
                              primary: job.title,
                              secondary: `${company?.company_name || 'Unknown'} • ${job.location}`,
                              icon: <Work />,
                              data: { ...job, company }
                        };
                  });

            // Combine and limit results
            const combinedResults = [...companyResults, ...jobResults].slice(0, 10);

            setLoading(false);
            return combinedResults;
      };

      // Debounced search effect
      useEffect(() => {
            if (inputValue.length < 2) {
                  setOptions([]);
                  return;
            }

            const timer = setTimeout(async () => {
                  const results = await searchDatabase(inputValue);
                  setOptions(results);
            }, 200);

            return () => clearTimeout(timer);
      }, [inputValue]);

      // ! Popular searches (could come from analytics in real app)
      const popularSearches = useMemo(() => [
            { id: 'pop_1', type: 'popular', primary: 'Frontend Developer', icon: <TrendingUp /> },
            { id: 'pop_2', type: 'popular', primary: 'Data Scientist', icon: <TrendingUp /> },
            { id: 'pop_3', type: 'popular', primary: 'Product Manager', icon: <TrendingUp /> },
            { id: 'pop_4', type: 'popular', primary: 'TechCorp', icon: <TrendingUp /> }
      ], []);

      const handleInputChange = (event, newInputValue) => {
            setInputValue(newInputValue);
      };

      const handleChange = (event, newValue) => {
            setValue(newValue);
            if (newValue && onSearchSelect) {
                  onSearchSelect(newValue);
            }
            setOpen(false);
      };

      const getOptionLabel = (option) => {
            return option.primary || '';
      };

      const renderOption = (props, option) => (
            <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
            >
                  <ListItem
                        {...props}
                        sx={{
                              py: 1.5,
                              borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                              '&:last-child': { borderBottom: 'none' },
                              '&:hover': {
                                    backgroundColor: alpha(theme.palette.primary.main, 0.05)
                              }
                        }}
                  >
                        <ListItemIcon sx={{
                              minWidth: 40,
                              color: option.type === 'company' ? theme.palette.secondary.main : theme.palette.primary.main
                        }}>
                              {option.icon}
                        </ListItemIcon>
                        <ListItemText
                              primary={
                                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                          {option.primary}
                                    </Typography>
                              }
                              secondary={
                                    <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                                          {option.secondary}
                                    </Typography>
                              }
                        />
                        {option.type === 'popular' && (
                              <Chip
                                    label="Popular"
                                    size="small"
                                    sx={{
                                          backgroundColor: alpha(theme.palette.primary.main, 0.1),
                                          color: theme.palette.primary.main,
                                          fontSize: '0.7rem'
                                    }}
                              />
                        )}
                  </ListItem>
            </motion.div>
      );

      const groupBy = (option) => {
            if (option.type === 'popular') return 'Popular Searches';
            if (option.type === 'company') return 'Companies';
            return 'Job Titles';
      };

      return (
            <Box sx={{ width: '100%' }}>
                  <Autocomplete
                        freeSolo
                        value={value}
                        onChange={handleChange}
                        inputValue={inputValue}
                        onInputChange={handleInputChange}
                        open={open}
                        onOpen={() => setOpen(true)}
                        onClose={() => setOpen(false)}
                        loading={loading}
                        options={inputValue.length < 2 ? popularSearches : options}
                        // options={inputValue.length < 2 ? options : ''}

                        groupBy={inputValue.length < 2 ? undefined : groupBy}
                        getOptionLabel={getOptionLabel}
                        renderOption={renderOption}
                        PaperComponent={CustomPaper}
                        renderInput={(params) => (
                              <TextField
                                    {...params}
                                    placeholder={placeholder}
                                    InputProps={{
                                          ...params.InputProps,
                                          startAdornment: (
                                                <>
                                                      <Search sx={{
                                                            color: 'text.secondary',
                                                            mr: 1,
                                                            ml: 1
                                                      }} />
                                                      {params.InputProps.startAdornment}
                                                </>
                                          ),
                                          endAdornment: (
                                                <>
                                                      {loading ? <CircularProgress color="inherit" size={20} /> : null}
                                                      {params.InputProps.endAdornment}
                                                </>
                                          ),
                                          sx: {
                                                backgroundColor: alpha(theme.palette.background.paper, 0.8),
                                                borderRadius: 2,
                                                '&:hover': {
                                                      backgroundColor: alpha(theme.palette.background.paper, 0.9),
                                                },
                                                '&.Mui-focused': {
                                                      backgroundColor: theme.palette.background.paper,
                                                      boxShadow: `0 0 0 2px ${alpha(theme.palette.primary.main, 0.2)}`
                                                }
                                          }
                                    }}
                              />
                        )}
                        sx={{
                              '& .MuiAutocomplete-listbox': {
                                    padding: 0
                              },
                              '& .MuiAutocomplete-groupLabel': {
                                    backgroundColor: alpha(theme.palette.primary.main, 0.05),
                                    color: theme.palette.primary.main,
                                    fontWeight: 600,
                                    fontSize: '0.875rem',
                                    padding: '8px 16px',
                                    borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`
                              }
                        }}
                  />

                  {/* Recent Searches Chip Display */}
                  {/* <AnimatePresence>
                        {inputValue.length === 0 && (
                              <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                              >
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
                                          <Typography variant="body2" sx={{ color: 'text.secondary', width: '100%', mb: 1 }}>
                                                Try searching for:
                                          </Typography>
                                          {['Developer', 'Designer', 'Manager', 'Engineer', 'Marketing', 'Sales'].map((term) => (
                                                <motion.div
                                                      key={term}
                                                      whileHover={{ scale: 1.05 }}
                                                      whileTap={{ scale: 0.95 }}
                                                >
                                                      <Chip
                                                            label={term}
                                                            size="small"
                                                            onClick={() => setInputValue(term)}
                                                            sx={{
                                                                  backgroundColor: alpha(theme.palette.primary.main, 0.1),
                                                                  color: theme.palette.primary.main,
                                                                  cursor: 'pointer',
                                                                  '&:hover': {
                                                                        backgroundColor: alpha(theme.palette.primary.main, 0.2)
                                                                  }
                                                            }}
                                                      />
                                                </motion.div>
                                          ))}
                                    </Box>
                              </motion.div>
                        )}
                  </AnimatePresence> */}
            </Box>
      );
};

// Usage example in a search component
// const SearchFilterSection = () => {
//       const theme = useTheme();

//       const handleSearchSelect = (selectedOption) => {
//             console.log('Selected:', selectedOption);
//             // Handle the selection - could be navigation, filtering, etc.
//             if (selectedOption.type === 'company') {
//                   // Navigate to company page or filter by company
//                   console.log('Company selected:', selectedOption.data);
//             } else if (selectedOption.type === 'job') {
//                   // Navigate to job page or filter by job
//                   console.log('Job selected:', selectedOption.data);
//             }
//       };

//       return (
//             <Box sx={{
//                   p: 3,
//                   backgroundColor: theme.palette.background.default,
//                   borderRadius: 2
//             }}>
//                   <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
//                         Find Your Dream Job
//                   </Typography>

//                   <SearchAutocomplete
//                         onSearchSelect={handleSearchSelect}
//                         placeholder="Search for jobs, companies, or titles..."
//                   />
//             </Box>
//       );
// };


// export { SearchFilterSection };

export default SearchAutocomplete;