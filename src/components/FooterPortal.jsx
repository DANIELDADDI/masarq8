import React, { useState } from 'react';
import {Box,Container,Typography,Grid,Card,CardContent,Button,TextField,Link,IconButton,useTheme,useMediaQuery,alpha,Stack, Divider, Chip} from '@mui/material';
import {Instagram,Twitter,LinkedIn, Facebook, Send,  ArrowForward,  Work,  Business,  LocationOn, Email} from '@mui/icons-material';
import { motion } from 'framer-motion';

// Theme configuration
const themeConfig = {
      palette: {
            mode: 'dark',
            primary: {
                  main: '#00e5ff',
                  light: '#69f0ff',
                  dark: '#00b2cc'
            },
            secondary: {
                  main: '#ff4081',
                  light: '#ff79b0',
                  dark: '#c60055'
            },
            background: {
                  default: '#0a0a0a',
                  paper: '#1a1a1a'
            },
            text: {
                  primary: '#ffffff',
                  secondary: '#b0b0b0'
            }
      },
      typography: {
            fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
            h4: {
                  fontWeight: 700,
                  fontSize: '2rem'
            },
            h5: {
                  fontWeight: 600,
                  fontSize: '1.5rem'
            },
            h6: {
                  fontWeight: 600,
                  fontSize: '1.25rem'
            }
      }
};

// Company data
const companies = [
      {
            name: "Instagram",
            description: "Etti velit mauris aliquam est diam. Leo sagittis consectetur diam morbi erat",
            jobs: 8,
            icon: "📱",
            color: "#E4405F"
      },
      {
            name: "Tesla",
            description: "At pellentesque amet odio cras imperdiet nisl. Ac magna aliquet massa leo",
            jobs: 18,
            icon: "⚡",
            color: "#E82127"
      },
      {
            name: "McDonald's",
            description: "Odio aliquet tellus tellus maccenas. Faucibus in viverra venenatis phasellus",
            jobs: 12,
            icon: "🍔",
            color: "#FFBC0D"
      },
      {
            name: "Apple",
            description: "Et odio sem tellus ultrices posuere consequat. Tristique nascetur sapien",
            jobs: 9,
            icon: "🍎",
            color: "#A2AAAD"
      }
];

const jobCategories = [
      "Telecommunications",
      "Hotels & Tourism",
      "Construction",
      "Education",
      "Financial Services",
      "Technology",
      "Healthcare",
      "Manufacturing"
];

const companyLinks = [
      "About Us",
      "Our Team Partners",
      "For Candidates",
      "For Employers",
      "Success Stories",
      "Careers"
];

const FooterPortal = () => {
      const theme = useTheme();
      const isMobile = useMediaQuery(theme.breakpoints.down('md'));
      const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'lg'));

      const [email, setEmail] = useState('');
      const [hoveredCompany, setHoveredCompany] = useState(null);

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
                  scale: 1.03,
                  y: -5,
                  transition: { duration: 0.3 }
            }
      };

      const handleSubscribe = (e) => {
            e.preventDefault();
            console.log('Subscribed with email:', email);
            setEmail('');
      };

      return (
            <Box sx={{
                  backgroundColor: 'background.default',
                  minHeight: '100vh',
                  color: 'text.primary',
                  pt: 8
            }}>
                  <Container maxWidth="xl">
                    
                        
                        <motion.div
                              variants={containerVariants}
                              initial="hidden"
                              whileInView="visible"
                              viewport={{ once: true }}
                        
                        >
                              <Box sx={{ textAlign: 'center', mb: 8, }}>
                                    <motion.div variants={itemVariants}>
                                          <Typography variant="h4" gutterBottom sx={{
                                                background: 'linear-gradient(45deg, #00e5ff, #ff4081)',
                                                backgroundClip: 'text',
                                                WebkitBackgroundClip: 'text',
                                                color: 'transparent',
                                                fontWeight: 700
                                          }}>
                                                Top Company
                                          </Typography>
                                    </motion.div>

                                    <motion.div variants={itemVariants}>
                                          <Typography variant="h6" sx={{
                                                color: 'text.secondary',
                                                maxWidth: '600px',
                                                mx: 'auto',
                                                mb: 6
                                          }}>
                                                At eu lobortis pretium tincidunt amet lacus ut aenean aliquet. Blandit a massa elementum
                                          </Typography>
                                    </motion.div>

                                    {/* Companies Grid */}
                                    <Grid container spacing={3}>
                                          {companies.map((company, index) => (
                                                <Grid size={{xs:12, md:6}}  key={company.name}>
                                                      <motion.div
                                                            variants={itemVariants}
                                                            whileHover="hover"
                                                            initial="initial"
                                                            onHoverStart={() => setHoveredCompany(index)}
                                                            onHoverEnd={() => setHoveredCompany(null)}
                                                      >
                                                            <motion.div variants={cardHoverVariants}>
                                                                  <Card sx={{
                                                                        backgroundColor: 'background.paper',
                                                                        border: `1px solid ${alpha(company.color, hoveredCompany === index ? 0.5 : 0.2)}`,
                                                                        transition: 'all 0.3s ease',
                                                                        cursor: 'pointer',
                                                                        height: '100%',
                                                                        '&:hover': {
                                                                              borderColor: company.color,
                                                                              boxShadow: `0 8px 32px ${alpha(company.color, 0.3)}`
                                                                        }
                                                                  }}>
                                                                        <CardContent sx={{ p: 3 }}>
                                                                              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                                                                                    <Box sx={{
                                                                                          fontSize: '2.5rem',
                                                                                          flexShrink: 0
                                                                                    }}>
                                                                                          {company.icon}
                                                                                    </Box>

                                                                                    <Box sx={{ flexGrow: 1 }}>
                                                                                          <Typography variant="h6" gutterBottom sx={{
                                                                                                fontWeight: 600,
                                                                                                color: company.color
                                                                                          }}>
                                                                                                {company.name}
                                                                                          </Typography>

                                                                                          <Typography variant="body2" sx={{
                                                                                                color: 'text.secondary',
                                                                                                mb: 2,
                                                                                                lineHeight: 1.5
                                                                                          }}>
                                                                                                {company.description}
                                                                                          </Typography>

                                                                                          <Box sx={{
                                                                                                display: 'flex',
                                                                                                alignItems: 'center',
                                                                                                justifyContent: 'space-between'
                                                                                          }}>
                                                                                                <Typography variant="body2" sx={{
                                                                                                      color: 'primary.main',
                                                                                                      fontWeight: 500
                                                                                                }}>
                                                                                                      {company.jobs} open jobs
                                                                                                </Typography>

                                                                                                <motion.div
                                                                                                      whileHover={{ x: 5 }}
                                                                                                      transition={{ type: "spring", stiffness: 400 }}
                                                                                                >
                                                                                                      <IconButton
                                                                                                            size="small"
                                                                                                            sx={{
                                                                                                                  color: 'primary.main',
                                                                                                                  '&:hover': {
                                                                                                                        backgroundColor: alpha(theme.palette.primary.main, 0.1)
                                                                                                                  }
                                                                                                            }}
                                                                                                      >
                                                                                                            <ArrowForward />
                                                                                                      </IconButton>
                                                                                                </motion.div>
                                                                                          </Box>
                                                                                    </Box>
                                                                              </Box>
                                                                        </CardContent>
                                                                  </Card>
                                                            </motion.div>
                                                      </motion.div>
                                                </Grid>
                                          ))}
                                    </Grid>
                              </Box>
                        </motion.div>

                        <Divider sx={{
                              my: 8,
                              borderColor: alpha(theme.palette.primary.main, 0.2)
                        }} />

                        {/* Footer Sections */}
                        <motion.div
                              initial={{ opacity: 0, y: 30 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.6 }}
                              viewport={{ once: true }}
                        >
                              <Grid container spacing={4}>
                                    {/* Job Description Column */}
                                    <Grid size={{xs:12, md:3}}>
                                          <motion.div variants={itemVariants}>
                                                <Typography variant="h6" gutterBottom sx={{
                                                      fontWeight: 600,
                                                      mb: 3,
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      gap: 1
                                                }}>
                                                      <Work /> Job
                                                </Typography>
                                                <Typography variant="body2" sx={{
                                                      color: 'text.secondary',
                                                      lineHeight: 1.6
                                                }}>
                                                      Quis enim pellentesque viverra tellus eget malesuada facilisis. Congue nibh vivamus aliquet nunc mauris d...
                                                </Typography>

                                                {/* Social Links */}
                                                <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
                                                      {[Instagram, Twitter, LinkedIn, Facebook].map((Icon, index) => (
                                                            <motion.div
                                                                  key={index}
                                                                  whileHover={{ scale: 1.1, y: -2 }}
                                                                  whileTap={{ scale: 0.95 }}
                                                            >
                                                                  <IconButton
                                                                        sx={{
                                                                              color: 'text.secondary',
                                                                              backgroundColor: alpha(theme.palette.primary.main, 0.1),
                                                                              '&:hover': {
                                                                                    color: 'primary.main',
                                                                                    backgroundColor: alpha(theme.palette.primary.main, 0.2)
                                                                              }
                                                                        }}
                                                                  >
                                                                        <Icon />
                                                                  </IconButton>
                                                            </motion.div>
                                                      ))}
                                                </Stack>
                                          </motion.div>
                                    </Grid>

                                    {/* Company Links Column */}
                                    <Grid size={{xs:12, md:3}} >
                                          <motion.div variants={itemVariants}>
                                                <Typography variant="h6" gutterBottom sx={{
                                                      fontWeight: 600,
                                                      mb: 3,
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      gap: 1
                                                }}>
                                                      <Business /> Company
                                                </Typography>
                                                <Stack spacing={1}>
                                                      {companyLinks.map((link) => (
                                                            <motion.div
                                                                  key={link}
                                                                  whileHover={{ x: 5 }}
                                                                  transition={{ type: "spring", stiffness: 400 }}
                                                            >
                                                                  <Link
                                                                        href="#"
                                                                        underline="none"
                                                                        sx={{
                                                                              color: 'text.secondary',
                                                                              '&:hover': {
                                                                                    color: 'primary.main'
                                                                              },
                                                                              display: 'block'
                                                                        }}
                                                                  >
                                                                        {link}
                                                                  </Link>
                                                            </motion.div>
                                                      ))}
                                                </Stack>
                                          </motion.div>
                                    </Grid>

                                    {/* Job Categories Column */}
                                    <Grid size={{ xs: 12, md: 3 }}>
                                          <motion.div variants={itemVariants}>
                                                <Typography variant="h6" gutterBottom sx={{
                                                      fontWeight: 600,
                                                      mb: 3,
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      gap: 1
                                                }}>
                                                      <LocationOn /> Job Categories
                                                </Typography>
                                                <Grid container spacing={1}>
                                                      {jobCategories.map((category) => (
                                                            <Grid size={{xs:6}}  key={category}>
                                                                  <motion.div
                                                                        whileHover={{ scale: 1.05 }}
                                                                        whileTap={{ scale: 0.95 }}
                                                                  >
                                                                        <Chip
                                                                              label={category}
                                                                              size="small"
                                                                              sx={{
                                                                                    backgroundColor: alpha(theme.palette.primary.main, 0.1),
                                                                                    color: 'primary.main',
                                                                                    fontWeight: 500,
                                                                                    width: '100%',
                                                                                    mb: 1,
                                                                                    '&:hover': {
                                                                                          backgroundColor: alpha(theme.palette.primary.main, 0.2)
                                                                                    }
                                                                              }}
                                                                        />
                                                                  </motion.div>
                                                            </Grid>
                                                      ))}
                                                </Grid>
                                          </motion.div>
                                    </Grid>

                                    {/* Newsletter Column */}
                                    <Grid size={{ xs: 12, md: 3 }}>
                                          <motion.div variants={itemVariants}>
                                                <Typography variant="h6" gutterBottom sx={{
                                                      fontWeight: 600,
                                                      mb: 3,
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      gap: 1
                                                }}>
                                                      <Email /> Newsletter
                                                </Typography>
                                                <Typography variant="body2" sx={{
                                                      color: 'text.secondary',
                                                      mb: 3,
                                                      lineHeight: 1.6
                                                }}>
                                                      Eu nunc pretium vitae plates. Non netus elementum vulputate
                                                </Typography>

                                                <form onSubmit={handleSubscribe}>
                                                      <TextField
                                                            fullWidth
                                                            type="email"
                                                            placeholder="Email Address"
                                                            value={email}
                                                            onChange={(e) => setEmail(e.target.value)}
                                                            required
                                                            size="small"
                                                            sx={{ mb: 2 }}
                                                            InputProps={{
                                                                  sx: {
                                                                        backgroundColor: alpha(theme.palette.background.paper, 0.8)
                                                                  }
                                                            }}
                                                      />

                                                      <motion.div
                                                            whileHover={{ scale: 1.02 }}
                                                            whileTap={{ scale: 0.98 }}
                                                      >
                                                            <Button
                                                                  type="submit"
                                                                  fullWidth
                                                                  variant="contained"
                                                                  endIcon={<Send />}
                                                                  sx={{
                                                                        py: 1,
                                                                        background: 'linear-gradient(45deg, #00e5ff, #0099cc)',
                                                                        fontWeight: 600
                                                                  }}
                                                            >
                                                                  Subscribe now
                                                            </Button>
                                                      </motion.div>
                                                </form>
                                          </motion.div>
                                    </Grid>
                              </Grid>

                              {/* Bottom Footer */}
                              <motion.div
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ duration: 0.5, delay: 0.3 }}
                                    viewport={{ once: true }}
                              >
                                    <Box sx={{
                                          mt: 6,
                                          pt: 4,
                                          borderTop: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`
                                    }}>
                                          <Grid container spacing={2} alignItems="center">
                                                <Grid size={{ xs: 12, md: 6 }}>
                                                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                                            © Copyright Masar q8 2026. Design and Develope By Daniel D
                                                      </Typography>
                                                </Grid>

                                                <Grid size={{ xs: 12, md: 6 }}>
                                                      <Stack
                                                            direction={isMobile ? 'column' : 'row'}
                                                            spacing={2}
                                                            justifyContent={isMobile ? 'flex-start' : 'flex-end'}
                                                      >
                                                            <Link
                                                                  href="#"
                                                                  underline="none"
                                                                  sx={{
                                                                        color: 'text.secondary',
                                                                        '&:hover': { color: 'primary.main' }
                                                                  }}
                                                            >
                                                                  Privacy Policy
                                                            </Link>
                                                            <Link
                                                                  href="#"
                                                                  underline="none"
                                                                  sx={{
                                                                        color: 'text.secondary',
                                                                        '&:hover': { color: 'primary.main' }
                                                                  }}
                                                            >
                                                                  Terms & Conditions
                                                            </Link>
                                                      </Stack>
                                                </Grid>
                                          </Grid>
                                    </Box>
                              </motion.div>
                        </motion.div>

                        
                  </Container>
            </Box>
      );
};



export default FooterPortal;