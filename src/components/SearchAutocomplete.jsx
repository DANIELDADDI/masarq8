import React, { useState, useEffect } from 'react';
import { Box, TextField, Autocomplete, Typography, Paper, ListItem, ListItemText, ListItemIcon, useTheme, alpha, CircularProgress } from '@mui/material';
import { Search, Business, Work } from '@mui/icons-material';
import { motion } from 'framer-motion';
import axiosInstance from '../api/axiosInstance';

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

const SearchAutocomplete = ({ onSearchSelect, onSearchChange, placeholder = "Job Title or Company Name..." }) => {
      const [inputValue, setInputValue] = useState('');
      const [value, setValue] = useState(null);
      const [open, setOpen] = useState(false);
      const [loading, setLoading] = useState(false);
      const [options, setOptions] = useState([]);
      const theme = useTheme();

      const searchDatabase = async (searchTerm, signal) => {
            setLoading(true);

            try {
                  const response = await axiosInstance.get('/jobs/search', {
                        params: { q: searchTerm, limit: 10 },
                        signal
                  });
                  const jobs = response?.data?.data?.data || [];
                  const companiesByName = new Map();

                  const jobResults = jobs.map((job) => {
                        if (job.company_name) {
                              companiesByName.set(job.company_name, job);
                        }

                        const fallbackCompany = `${job.first_name || ''} ${job.last_name || ''}`.trim();

                        return {
                              id: `job_${job.id}`,
                              type: 'job',
                              primary: job.title,
                              secondary: `${job.company_name || fallbackCompany || 'Unknown company'} - ${job.location || 'Location not specified'}`,
                              icon: <Work />,
                              data: job
                        };
                  });

                  const companyResults = Array.from(companiesByName.values()).map((job) => ({
                        id: `company_${job.employer_id || job.company_name}`,
                        type: 'company',
                        primary: job.company_name,
                        secondary: `${job.category_name || 'Company'} - ${job.location || 'Kuwait'}`,
                        icon: <Business />,
                        data: job
                  }));

                  return [...companyResults, ...jobResults].slice(0, 10);
            } finally {
                  setLoading(false);
            }
      };

      useEffect(() => {
            if (inputValue.length < 2) {
                  setOptions([]);
                  return;
            }

            const controller = new AbortController();
            const timer = setTimeout(async () => {
                  try {
                        const results = await searchDatabase(inputValue, controller.signal);
                        setOptions(results);
                  } catch (error) {
                        if (error.name !== 'CanceledError' && error.name !== 'AbortError') {
                              console.error('Error searching jobs:', error);
                              setOptions([]);
                        }
                  }
            }, 200);

            return () => {
                  clearTimeout(timer);
                  controller.abort();
            };
      }, [inputValue]);

      const handleInputChange = (event, newInputValue) => {
            setInputValue(newInputValue);
            if (onSearchChange) {
                  onSearchChange(newInputValue);
            }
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
                  </ListItem>
            </motion.div>
      );

      const groupBy = (option) => {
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
                        options={options}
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
            </Box>
      );
};

export default SearchAutocomplete;
