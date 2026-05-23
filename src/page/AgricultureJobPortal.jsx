import React, { useState } from 'react';
import {Box, Container,Typography,Grid,Card, CardContent,Button,TextField,Chip, useTheme,useMediaQuery,alpha,Stack,IconButton} from '@mui/material';
import {Search,TrendingUp,People,Business,Assignment,LocationOn,ArrowForward,PlayArrow} from '@mui/icons-material';
import { motion } from 'framer-motion';

// Theme configuration
// const themeConfig = {
//       palette: {
//             mode: 'dark',
//             primary: {
//                   main: '#00ff88',
//                   light: '#66ffaa',
//                   dark: '#00cc6a'
//             },
//             secondary: {
//                   main: '#7c4dff',
//                   light: '#9a76ff',
//                   dark: '#5a30d9'
//             },
//             background: {
//                   default: '#0a0f0b',
//                   paper: '#1a1f1c'
//             },
//             text: {
//                   primary: '#ffffff',
//                   secondary: '#b0b8b3'
//             }
//       },
//       typography: {
//             fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
//             h1: {
//                   fontWeight: 700,
//                   fontSize: '3rem'
//             },
//             h2: {
//                   fontWeight: 600,
//                   fontSize: '2.5rem'
//             },
//             h3: {
//                   fontWeight: 600,
//                   fontSize: '2rem'
//             },
//             h4: {
//                   fontWeight: 600,
//                   fontSize: '1.5rem'
//             }
//       }
// };

// Category data
const categories = [
      { name: "Agriculture", jobs: 1254, icon: "🌱", color: "#00ff88" },
      { name: "Metal Production", jobs: 816, icon: "⚒️", color: "#ff6b35" },
      { name: "Commerce", jobs: 2082, icon: "💰", color: "#7c4dff" },
      { name: "Construction", jobs: 1520, icon: "🏗️", color: "#ffd600" },
      { name: "Hotels & Tourism", jobs: 1022, icon: "🏨", color: "#ff4081" },
      { name: "Education", jobs: 1496, icon: "🎓", color: "#00b0ff" },
      { name: "Financial Services", jobs: 1529, icon: "💳", color: "#00e5ff" },
      { name: "Transport", jobs: 1244, icon: "🚚", color: "#ff9100" }
];

const stats = [
      { number: "12k+", label: "Clients Kuwait", description: "At eu lobortis pretium tincidunt amet lacus ut aenean aliquet. Blandit a massa elementum..." },
      { number: "20k+", label: "Active Resume", description: "At eu lobortis pretium tincidunt amet lacus ut aenean aliquet. Blandit a massa elementum..." },
      { number: "18k+", label: "Companies", description: "At eu lobortis pretium tincidunt amet lacus ut aenean aliquet. Blandit a massa elementum..." }
];

const AgricultureJobPortal = () => {
      const theme = useTheme();
      const isMobile = useMediaQuery(theme.breakpoints.down('md'));
      const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'lg'));

      const [searchTerm, setSearchTerm] = useState('');

      // Animation variants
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
            hidden: { y: 30, opacity: 0 },
            visible: {
                  y: 0,
                  opacity: 1,
                  transition: {
                        duration: 0.6,
                        ease: "easeOut"
                  }
            }
      };

      const cardHoverVariants = {
            initial: { scale: 1, y: 0 },
            hover: {
                  scale: 1.05,
                  y: -8,
                  transition: {
                        type: "spring",
                        stiffness: 300
                  }
            }
      };

      const pulseVariants = {
            initial: { scale: 1 },
            pulse: {
                  scale: [1, 1.02, 1],
                  transition: {
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                  }
            }
      };

      return (
            <Box sx={{
                  backgroundColor: 'background.default',
                  minHeight: '100vh',
                  background: 'linear-gradient(135deg, #000000ff 0%, #050505ff 50%, #000000ff 100%)',
                  color: 'text.primary',
                  overflow: 'hidden'
            }}>
                  <Container maxWidth="xl" sx={{ py: 4 }}>
                        {/* Header */}
                        <motion.div
                              initial={{ opacity: 0, y: -20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.5 }}
                        >
                              <Box sx={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    mb: 6
                              }}>
                                    <Typography variant="h4" sx={{
                                          fontWeight: 700,
                                          background: 'linear-gradient(45deg, #00ff88, #7c4dff)',
                                          backgroundClip: 'text',
                                          WebkitBackgroundClip: 'text',
                                          color: 'transparent'
                                    }}>
                                          Kuwait Jobs
                                    </Typography>
                                    <Button
                                          variant="outlined"
                                          endIcon={<ArrowForward />}
                                          sx={{
                                                borderColor: 'primary.main',
                                                color: 'primary.main',
                                                '&:hover': {
                                                      backgroundColor: alpha(theme.palette.primary.main, 0.1),
                                                      borderColor: 'primary.light'
                                                }
                                          }}
                                    >
                                          Sign In
                                    </Button>
                              </Box>
                        </motion.div>

                        {/* Categories Grid */}
                        <motion.div
                              variants={containerVariants}
                              initial="hidden"
                              animate="visible"
                        >
                              <Typography variant="h5" gutterBottom sx={{
                                    fontSize: isMobile ? '1rem' : isTablet ? '1.25em' : '1.25rem',
                                    mb: 4,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1
                              }}>
                                    <TrendingUp /> Popular Categories
                              </Typography>


                              {/*  ​‌‌‍⁡⁢⁣⁣Popular Categories ⁡​*/}
                              
                              <Grid container spacing={3} sx={{ mb: 8 }} >
                                    {categories.map((category, index) => (
                                          <Grid size={{xs:6, sm:4, md:3}}  key={category.name}>
                                                <motion.div
                                                      variants={itemVariants}
                                                      whileHover="hover"
                                                      initial="initial"
                                                >
                                                      <motion.div variants={cardHoverVariants}>
                                                            <Card sx={{
                                                                  backgroundColor: 'background.paper',
                                                                  border: `1px solid ${alpha(category.color, 0.2)}`,
                                                                  height: '100%',
                                                                  cursor: 'pointer',
                                                                  transition: 'all 0.3s ease',
                                                                  '&:hover': {
                                                                        borderColor: category.color,
                                                                        boxShadow: `0 8px 32px ${alpha(category.color, 0.3)}`
                                                                  }
                                                            }}>
                                                                  <CardContent sx={{
                                                                        textAlign: 'center',
                                                                        p: 3,
                                                                        '&:last-child': { pb: 3 }
                                                                  }}>
                                                                        <Typography variant="h3" sx={{ mb: 1 }}>
                                                                              {category.icon}
                                                                        </Typography>
                                                                        <Typography variant="h6" sx={{
                                                                              fontSize: isMobile ? '0.6rem' : isTablet ? '0.8em' : '1rem',
                                                                              fontWeight: 600,
                                                                              mb: 1
                                                                        }}>
                                                                              {category.name}
                                                                        </Typography>
                                                                        <Typography variant="body2" sx={{
                                                                              color: 'text.secondary',
                                                                              background: `linear-gradient(45deg, ${category.color}, ${alpha(category.color, 0.7)})`,
                                                                              backgroundClip: 'text',
                                                                              WebkitBackgroundClip: 'text',
                                                                              color: 'transparent',
                                                                              fontWeight: 500
                                                                        }}>
                                                                              {category.jobs.toLocaleString()} jobs
                                                                        </Typography>
                                                                  </CardContent>
                                                            </Card>
                                                      </motion.div>
                                                </motion.div>
                                          </Grid>
                                    ))}
                              </Grid>
                        </motion.div>

                        {/* Hero Section */}
                        <motion.div
                              variants={containerVariants}
                              initial="hidden"
                              animate="visible"
                        >
                              <Grid container spacing={6} alignItems="center" sx={{ mb: 8 }}>
                                    <Grid size={{xs:12, lg:6}} >
                                          <motion.div variants={itemVariants}>
                                                <Typography variant="h1" gutterBottom sx={{
                                                      fontSize: isMobile ? '2.5rem' : isTablet ? '3rem' : '4rem',
                                                      fontWeight: 700,
                                                      lineHeight: 1.2
                                                }}>
                                                      Good Life Begins With A{' '}
                                                      <Box component="span" sx={{
                                                            background: 'linear-gradient(45deg, #00ff88, #7c4dff)',
                                                            backgroundClip: 'text',
                                                            WebkitBackgroundClip: 'text',
                                                            color: 'transparent'
                                                      }}>
                                                            Good Company
                                                      </Box>
                                                </Typography>

                                                <Typography variant="h6" sx={{
                                                      fontSize: isMobile ? '0.75rem' : isTablet ? '1.2em' : '1.3rem',
                                                      color: 'text.secondary',
                                                      mb: 4,
                                                      lineHeight: 1.6
                                                }}>
                                                      Ultricies purus dolor viverra mi laoreet at cursus justo. Ultrices purus diam egestas amet faucibus tempor blandit. Elit velit mauris aliquam est diam. Leo sagittis consectetur diam morbi erat aenean. Vulputate praesent congue faucibus in euismod feugiat euismod volutpat...
                                                </Typography>

                                                <Stack direction={isMobile ? 'column' : 'row'} spacing={2}>
                                                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                                            <Button
                                                                  variant="contained"
                                                                  size="large"
                                                                  startIcon={<Search />}
                                                                  sx={{
                                                                        py: 2,
                                                                        px: 4,
                                                                        background: 'linear-gradient(45deg, #00ff88, #00cc6a)',
                                                                        fontWeight: 600,
                                                                        fontSize: '1.1rem',
                                                                        minWidth: isMobile ? '100%' : 'auto'
                                                                  }}
                                                            >
                                                                  Search Job
                                                            </Button>
                                                      </motion.div>

                                                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                                            <Button
                                                                  variant="outlined"
                                                                  size="large"
                                                                  endIcon={<PlayArrow />}
                                                                  sx={{
                                                                        py: 2,
                                                                        px: 4,
                                                                        borderColor: 'primary.main',
                                                                        color: 'primary.main',
                                                                        fontWeight: 600,
                                                                        fontSize: '1.1rem',
                                                                        minWidth: isMobile ? '100%' : 'auto',
                                                                        '&:hover': {
                                                                              backgroundColor: alpha(theme.palette.primary.main, 0.1)
                                                                        }
                                                                  }}
                                                            >
                                                                  Learn more
                                                            </Button>
                                                      </motion.div>
                                                </Stack>
                                          </motion.div>
                                    </Grid>

                                    <Grid size={{xs:12, lg:6}}>
                                          <motion.div
                                                variants={itemVariants}
                                                whileHover="pulse"
                                                initial="initial"
                                          >
                                                <motion.div variants={pulseVariants}>
                                                      <Card sx={{
                                                            backgroundColor: 'background.paper',
                                                            border: `2px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                                                            p: 4,
                                                            background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.8)} 0%, ${alpha(theme.palette.primary.main, 0.1)} 100%)`
                                                      }}>
                                                            <CardContent>
                                                                  <Grid container spacing={4}>
                                                                        {stats.map((stat, index) => (
                                                                              <Grid size={{xs:12}}  key={index}>
                                                                                    <motion.div
                                                                                          whileHover={{ scale: 1.02 }}
                                                                                          transition={{ type: "spring", stiffness: 300 }}
                                                                                    >
                                                                                          <Box sx={{ textAlign: isMobile ? 'center' : 'left' }}>
                                                                                                <Typography variant="h3" sx={{
                                                                                                      color: 'primary.main',
                                                                                                      fontWeight: 700,
                                                                                                      mb: 1
                                                                                                }}>
                                                                                                      {stat.number}
                                                                                                </Typography>
                                                                                                <Typography variant="h6" sx={{
                                                                                                      fontWeight: 600,
                                                                                                      mb: 1
                                                                                                }}>
                                                                                                      {stat.label}
                                                                                                </Typography>
                                                                                                <Typography variant="body2" sx={{
                                                                                                      color: 'text.secondary',
                                                                                                      lineHeight: 1.6
                                                                                                }}>
                                                                                                      {stat.description}
                                                                                                </Typography>
                                                                                          </Box>
                                                                                    </motion.div>
                                                                              </Grid>
                                                                        ))}
                                                                  </Grid>
                                                            </CardContent>
                                                      </Card>
                                                </motion.div>
                                          </motion.div>
                                    </Grid>
                              </Grid>
                        </motion.div>

                        {/* CTA Section */}
                        <motion.div
                              initial={{ opacity: 0, y: 50 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.7 }}
                              viewport={{ once: true }}
                        >
                              <Card sx={{
                                    backgroundColor: 'background.paper',
                                    border: `2px solid ${alpha(theme.palette.secondary.main, 0.3)}`,
                                    p: 6,
                                    textAlign: 'center',
                                    background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
                                    position: 'relative',
                                    overflow: 'hidden'
                              }}>
                                    {/* Background decoration */}
                                    <Box sx={{
                                          position: 'absolute',
                                          top: -100,
                                          right: -100,
                                          width: 300,
                                          height: 300,
                                          borderRadius: '50%',
                                          background: `radial-gradient(circle, ${alpha(theme.palette.secondary.main, 0.2)} 0%, transparent 70%)`,
                                          zIndex: 0
                                    }} />

                                    <CardContent sx={{ position: 'relative', zIndex: 1 }}>
                                          <Typography variant="h2" gutterBottom sx={{
                                                fontSize: isMobile ? '2rem' : '3rem',
                                                fontWeight: 700,
                                                mb: 3
                                          }}>
                                                Create A Better Future For Yourself
                                          </Typography>

                                          <Typography variant="h6" sx={{
                                                color: 'text.secondary',
                                                mb: 4,
                                                maxWidth: '600px',
                                                mx: 'auto',
                                                lineHeight: 1.6
                                          }}>
                                                At eu lobortis pretium tincidunt amet lacus ut aenean aliquet. Blandit a massa elementum id scelerisque rhoncus...
                                          </Typography>

                                          <motion.div
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                          >
                                                <Button
                                                      variant="contained"
                                                      size="large"
                                                      startIcon={<Search />}
                                                      sx={{
                                                            py: 2,
                                                            px: 6,
                                                            background: 'linear-gradient(45deg, #7c4dff, #5a30d9)',
                                                            fontWeight: 600,
                                                            fontSize: '1.1rem',
                                                            minWidth: '200px'
                                                      }}
                                                >
                                                      Search Job
                                                </Button>
                                          </motion.div>
                                    </CardContent>
                              </Card>
                        </motion.div>

                        {/* Search Bar */}
                        <motion.div
                              initial={{ opacity: 0, y: 30 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.5, delay: 0.2 }}
                        >
                              <Card sx={{
                                    mt: 4,
                                    p: 3,
                                    backgroundColor: 'background.paper',
                                    border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`
                              }}>
                                    <Grid container spacing={2} alignItems="center">
                                          <Grid size={{xs:12, md:8}} >
                                                <TextField
                                                      fullWidth
                                                      placeholder="Search for jobs, companies, or categories..."
                                                      value={searchTerm}
                                                      onChange={(e) => setSearchTerm(e.target.value)}
                                                      InputProps={{
                                                            startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />
                                                      }}
                                                      sx={{
                                                            '& .MuiOutlinedInput-root': {
                                                                  backgroundColor: alpha(theme.palette.background.default, 0.5)
                                                            }
                                                      }}
                                                />
                                          </Grid>
                                          <Grid size={{ xs: 12, md: 4 }}>
                                                <Button
                                                      fullWidth
                                                      variant="contained"
                                                      size="large"
                                                      sx={{
                                                            py: 1.5,
                                                            background: 'linear-gradient(45deg, #00ff88, #00cc6a)',
                                                            fontWeight: 600,
                                                            fontSize: '1rem'
                                                      }}
                                                >
                                                      Find Jobs
                                                </Button>
                                          </Grid>
                                    </Grid>
                              </Card>
                        </motion.div>
                  </Container>
            </Box>
      );
};



export default AgricultureJobPortal;