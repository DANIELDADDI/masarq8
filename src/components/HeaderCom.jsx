// src/components/Header.jsx
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {AppBar,Toolbar,Box,Button,IconButton,Menu,MenuItem,Drawer,List,ListItem,ListItemIcon,ListItemText,Divider,Avatar,Typography,Stack,Badge,Chip,useMediaQuery,useTheme,Container} from '@mui/material';
import {Menu as MenuIcon,Close as CloseIcon,Home as HomeIcon,Work as WorkIcon,Business as BusinessIcon,CreditCard as CreditCardIcon,History as HistoryIcon,
      Settings as SettingsIcon, Logout as LogoutIcon, Person as PersonIcon,Dashboard as DashboardIcon,Edit as EditIcon,Assessment as AssessmentIcon,
      Add,
      // Admin as AdminIcon
} from '@mui/icons-material';
import { ContactMail } from '@mui/icons-material';
import { AddBusinessOutlined } from '@mui/icons-material';
import { AdminPanelSettings } from '@mui/icons-material';
import { Build } from '@mui/icons-material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import authApi from '../apiClaude/authApi';
import { useToast } from './Toast';
const darkTheme = createTheme({
      palette: {
            mode: 'dark',
            primary: { main: '#1976d2' },
      },
});
export default function HeaderCom() {
      const navigate = useNavigate();
      const location = useLocation();
      const theme = useTheme();
      const isMobile = useMediaQuery(theme.breakpoints.down('md'));

      const user = authApi.getStoredUser();
      const [mobileOpen, setMobileOpen] = useState(false);
      const [anchorEl, setAnchorEl] = useState(null);

      const handleMenuOpen = (event) => {
            setAnchorEl(event.currentTarget);
      };

      const handleMenuClose = () => {
            setAnchorEl(null);
      };

      const handleDrawerToggle = () => {
            setMobileOpen(!mobileOpen);
      };

      const handleLogout = () => {
            authApi.logout();
            setMobileOpen(false);
            setAnchorEl(null);
            navigate('/');
      };

      const navigateTo = (path) => {
            navigate(path);
            setMobileOpen(false);
            setAnchorEl(null);
      };

      const isActive = (path) => location.pathname === path;

      // ==================== DESKTOP NAVIGATION ====================



      const desktopNavigation = (
            <>
                  {/* Logo/Brand */}
                  <Box
                        onClick={() => navigateTo('/')}
                        sx={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 1,
                              cursor: 'pointer',
                              fontWeight: 700,
                              fontSize: '1.3rem',
                              color: '#ffffff',
                              mr: 4
                        }}
                  >
                        MASAR Q8
                  </Box>



                  {/* Public Navigation */}
                  <Box sx={{ display: 'flex', gap: 1, flex: 1 }}>
                        <Button
                              color="inherit"
                              onClick={() => navigateTo('/')}
                              sx={{
                                    textTransform: 'none',
                                    fontSize: '0.95rem',
                                    borderBottom: isActive('/') ? '3px solid rgb(0, 255, 255)' : 'none',
                                    fontWeight: isActive('/') ? 700 : 500,
                                    color: isActive('/') ? '#ffffff' : '#666'
                              }}
                              // startIcon={<HomeIcon />}
                        >
                              Home
                        </Button>

                        <Button
                              color="inherit"
                              onClick={() => navigateTo('/jobs')}
                              sx={{
                                    textTransform: 'none',
                                    fontSize: '0.95rem',
                                    borderBottom: isActive('/jobs') ? '3px solid rgb(0, 255, 255)' : 'none',
                                    fontWeight: isActive('/jobs') ? 700 : 500,
                                    color: isActive('/jobs') ? '#ffffff' : '#666'
                              }}
                              // startIcon={<WorkIcon />}
                        >
                              Jobs
                        </Button>

                        <Button
                              color="inherit"
                              onClick={() => navigateTo('/jobs-enhanced')}
                              sx={{
                                    textTransform: 'none',
                                    fontSize: '0.95rem',
                                    borderBottom: isActive('/jobs-enhanced') ? '3px solid rgb(0, 255, 255)' : 'none',
                                    fontWeight: isActive('/jobs-enhanced') ? 700 : 500,
                                    color: isActive('/jobs-enhanced') ? '#ffffff' : '#666'
                              }}
                        // startIcon={<WorkIcon />}
                        >
                              Jobs Enhanced 
                        </Button>
                        <Button
                              color="inherit"
                              onClick={() => navigateTo('/about-us')}
                              sx={{
                                    textTransform: 'none',
                                    fontSize: '0.95rem',
                                    borderBottom: isActive('/about-us') ? '3px solid rgb(0, 255, 255)' : 'none',
                                    fontWeight: isActive('/about-us') ? 700 : 500,
                                    color: isActive('/about-us') ? '#fafcff' : '#666'
                              }}
                              // startIcon={<WorkIcon />}
                        >
                              About Us
                        </Button>
                        <Button
                              color="inherit"
                              onClick={() => navigateTo('/contact-us')}
                              sx={{
                                    textTransform: 'none',
                                    fontSize: '0.95rem',
                                    borderBottom: isActive('/contact-us') ? '3px solid rgb(0, 255, 255)' : 'none',
                                    fontWeight: isActive('/contact-us') ? 700 : 500,
                                    color: isActive('/contact-us') ? '#ffffff' : '#666'
                              }}
                              // startIcon={<WorkIcon />}
                        >
                              Contact Us
                        </Button>





                        {/* Conditional Navigation Based on Auth */}
                        {user && user.user_type === 'employer' && (
                              <>
                                    <Button
                                          color="inherit"
                                          onClick={() => navigateTo('/post-job')}
                                          sx={{
                                                textTransform: 'none',
                                                fontSize: '0.95rem',
                                                borderBottom: isActive('/post-job') ? '3px solid rgb(0, 255, 255)' : 'none',
                                                fontWeight: isActive('/post-job') ? 700 : 500,
                                                color: isActive('/post-job') ? '#ffffff' : '#666'
                                          }}
                                          startIcon={<EditIcon />}
                                    >
                                          Post Job
                                    </Button>

                                    <Button
                                          color="inherit"
                                          onClick={() => navigateTo('/subscriptions')}
                                          sx={{
                                                textTransform: 'none',
                                                fontSize: '0.95rem',
                                                borderBottom: isActive('/subscriptions') ? '3px solid rgb(0, 255, 255)' : 'none',
                                                fontWeight: isActive('/subscriptions') ? 700 : 500,
                                                color: isActive('/subscriptions') ? '#ffffff' : '#666'
                                          }}
                                          startIcon={<CreditCardIcon />}
                                    >
                                          Plans
                                    </Button>
                              </>
                        )}

                        {user && user.user_type === 'admin' && (
                              <Button
                                    color="inherit"
                                    onClick={() => navigateTo('/admin-dashboard')}
                                    sx={{
                                          textTransform: 'none',
                                          fontSize: '0.95rem',
                                          borderBottom: isActive('/admin-dashboard') ? '3px solid rgb(0, 255, 255)' : 'none',
                                          fontWeight: isActive('/admin-dashboard') ? 700 : 500,
                                          color: isActive('/admin-dashboard') ? '#ffffff' : '#666'
                                    }}
                                    // startIcon={<AdminIcon />}
                              >
                                    Admin
                              </Button>
                        )}
                  </Box>




                  {/* Auth Section */}
                  {!user ? (
                        <Box sx={{ display: 'flex', gap: 1 }}>
                              <Button
                                    variant="outlined"
                                    onClick={() => navigateTo('/login')}
                                    sx={{
                                          textTransform: 'none',
                                          fontSize: '0.95rem',
                                          borderColor: '#1976d2',
                                          color: '#ffffff'
                                    }}
                              >
                                    Login
                              </Button>
                              <Button
                                    variant="contained"
                                    onClick={() => navigateTo('/register')}
                                    sx={{
                                          textTransform: 'none',
                                          fontSize: '0.95rem',
                                          backgroundColor: '#1976d2',
                                          color: '#fff'
                                    }}
                              >
                                    Register
                              </Button>
                        </Box>
                  ) : (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                              {/* User Info Display */}
                              <Box sx={{ textAlign: 'right', mr: 1 }}>
                                    <Typography
                                          variant="body2"
                                          sx={{
                                                fontWeight: 700,
                                                fontSize: '0.9rem',
                                                color: '#ffffff'
                                          }}
                                    >
                                          {user.first_name || 'User'}
                                    </Typography>
                                    <Chip
                                          label={user.user_type === 'admin' ? '👨‍💼 Admin' : user.user_type === 'employer' ? '🏢 Employer' : '👤 Jobseeker'}
                                          size="small"
                                          variant="outlined"
                                          sx={{
                                                fontSize: '0.7rem',
                                                height: '22px',
                                                color: user.user_type === 'admin' ? '#ff1100' : user.user_type === 'employer' ? '#ff9800' : '#4caf50'
                                          }}
                                    />
                              </Box>



                              {/* Avatar with Dropdown */}
                              <IconButton
                                    onClick={handleMenuOpen}
                                    sx={{
                                          p: 0,
                                          '&:hover': {
                                                backgroundColor: '#f0f0f0'
                                          }
                                    }}
                              >
                                    <Avatar
                                          sx={{
                                                width: 40,
                                                height: 40,
                                                backgroundColor: '#1976d2',
                                                fontSize: '1rem',
                                                fontWeight: 700
                                          }}
                                    >
                                          {user.first_name ? user.first_name.charAt(0).toUpperCase() : 'U'}
                                    </Avatar>
                              </IconButton>






                              {/* User Dropdown Menu */}
                              <Menu
                                    anchorEl={anchorEl}
                                    open={Boolean(anchorEl)}
                                    onClose={handleMenuClose}
                                    PaperProps={{
                                          sx: {
                                                mt: 1.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                                          }
                                    }}
                              >
                                    {/* Profile */}
                                    <MenuItem onClick={() => navigateTo('/profile')}>
                                          <ListItemIcon>
                                                <PersonIcon fontSize="small" />
                                          </ListItemIcon>
                                          <Typography variant="body2">My Profile</Typography>
                                    </MenuItem>

                                    {/* Dashboard */}
                                    <MenuItem
                                          onClick={() =>
                                                navigateTo(
                                                      user.user_type === 'employer' ? '/employer-dashboard' : '/jobseeker-dashboard'
                                                )
                                          }
                                    >
                                          <ListItemIcon>
                                                <DashboardIcon fontSize="small" />
                                          </ListItemIcon>
                                          <Typography variant="body2">Dashboard</Typography>
                                    </MenuItem>

                                    {/* Employer Only - Company Profile */}
                                    {user.user_type === 'employer' && (
                                          <>
                                                <Divider />
                                                <MenuItem onClick={() => navigateTo('/company-profile')}>
                                                      <ListItemIcon>
                                                            <BusinessIcon fontSize="small" />
                                                      </ListItemIcon>
                                                      <Typography variant="body2">Company Profile</Typography>
                                                </MenuItem>

                                                <MenuItem onClick={() => navigateTo('/payment-history')}>
                                                      <ListItemIcon>
                                                            <HistoryIcon fontSize="small" />
                                                      </ListItemIcon>
                                                      <Typography variant="body2">Payment History</Typography>
                                                </MenuItem>
                                          </>
                                    )}

                                    {/* Settings */}
                                    <Divider />
                                    <MenuItem onClick={() => navigateTo('/profile')}>
                                          <ListItemIcon>
                                                <SettingsIcon fontSize="small" />
                                          </ListItemIcon>
                                          <Typography variant="body2">Settings</Typography>
                                    </MenuItem>

                                    {/* Logout */}
                                    <MenuItem onClick={handleLogout}>
                                          <ListItemIcon>
                                                <LogoutIcon fontSize="small" sx={{ color: '#f44336' }} />
                                          </ListItemIcon>
                                          <Typography variant="body2" sx={{ color: '#f44336' }}>
                                                Logout
                                          </Typography>
                                    </MenuItem>
                              </Menu>
                        </Box>
                  )}
            </>
      );



      // ==================== MOBILE NAVIGATION ====================

      const mobileDrawer = (
            <Drawer anchor="left" open={mobileOpen} onClose={handleDrawerToggle}>
                  <Box
                        sx={{
                              width: 280,
                              p: 2,
                              backgroundColor: '#323131',
                              height: '100%',
                              display: 'flex',
                              flexDirection: 'column'
                        }}
                  >


                        {/* Close Button & Logo */}
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                              <Typography sx={{ fontWeight: 700, fontSize: '1.2rem', color: '#ffffff' }}>
                              MASAR Q8
                              </Typography>
                              <IconButton onClick={handleDrawerToggle} size="small">
                                    <CloseIcon />
                              </IconButton>
                        </Box>




                        <Divider sx={{ mb: 2 }} />

                        {/* User Info Card */}
                        {user && (
                              <Box
                                    sx={{
                                          p: 2,
                                          backgroundColor: 'white',
                                          borderRadius: 1,
                                          mb: 3,
                                          textAlign: 'center'
                                    }}
                              >
                                    <Avatar
                                          sx={{
                                                width: 60,
                                                height: 60,
                                                backgroundColor: '#1976d2',
                                                fontSize: '1.5rem',
                                                fontWeight: 700,
                                                mx: 'auto',
                                                mb: 1
                                          }}
                                    >
                                          {user.first_name ? user.first_name.charAt(0).toUpperCase() : 'U'}
                                    </Avatar>
                                    <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>
                                          {user.first_name || 'User'}
                                    </Typography>
                                    <Chip
                                          label={user.user_type === 'admin' ? '👨‍💼 Admin' : user.user_type === 'employer' ? '🏢 Employer' : '👤 Jobseeker'}
                                          size="small"
                                          variant="outlined"
                                          sx={{
                                                fontSize: '0.7rem',
                                                height: '22px'
                                          }}
                                    />
                              </Box>
                        )}







                        {/* Navigation List */}
                        <List sx={{ flex: 1 }}>
                              {/* Public Items */}
                              <ListItem
                                    button
                                    onClick={() => navigateTo('/')}
                                    selected={isActive('/')}
                                    sx={{
                                          borderRadius: 1,
                                          mb: 1,
                                          backgroundColor: isActive('/') ? '#03cfea' : 'transparent'
                                    }}
                              >
                                    <ListItemIcon>
                                          <HomeIcon />
                                    </ListItemIcon>
                                    <ListItemText primary="Home" />
                              </ListItem>

                              <ListItem
                                    button
                                    onClick={() => navigateTo('/jobs')}
                                    selected={isActive('/jobs')}
                                    sx={{
                                          borderRadius: 1,
                                          mb: 1,
                                          backgroundColor: isActive('/jobs') ? '#03cfea' : 'transparent'
                                    }}
                              >
                                    <ListItemIcon>
                                          <WorkIcon />
                                    </ListItemIcon>
                                    <ListItemText primary="Jobs" />
                              </ListItem>

                              <ListItem
                                    button
                                    onClick={() => navigateTo('/about-us')}
                                    selected={isActive('/about-us')}
                                    sx={{
                                          borderRadius: 1,
                                          mb: 1,
                                          backgroundColor: isActive('/about-us') ? '#03cfea' : 'transparent'
                                    }}
                              >
                                    <ListItemIcon>
                                          <AddBusinessOutlined />
                                    </ListItemIcon>
                                    <ListItemText primary="About-us" />
                              </ListItem>

                              <ListItem
                                    button
                                    onClick={() => navigateTo('/contact-us')}
                                    selected={isActive('/contact-us')}
                                    sx={{
                                          borderRadius: 1,
                                          mb: 1,
                                          backgroundColor: isActive('/contact-us') ? '#03cfea' : 'transparent'
                                    }}
                              >
                                    <ListItemIcon>
                                          <ContactMail />
                                    </ListItemIcon>
                                    <ListItemText primary="Contact-us" />
                              </ListItem>






                              {/* Employer Items */}
                              {user && user.user_type === 'employer' && (
                                    <>
                                          <ListItem
                                                button
                                                onClick={() => navigateTo('/post-job')}
                                                selected={isActive('/post-job')}
                                                sx={{
                                                      borderRadius: 1,
                                                      mb: 1,
                                                      backgroundColor: isActive('/post-job') ? '#e3f2fd' : 'transparent'
                                                }}
                                          >
                                                <ListItemIcon>
                                                      <EditIcon />
                                                </ListItemIcon>
                                                <ListItemText primary="Post Job" />
                                          </ListItem>

                                          <ListItem
                                                button
                                                onClick={() => navigateTo('/subscriptions')}
                                                selected={isActive('/subscriptions')}
                                                sx={{
                                                      borderRadius: 1,
                                                      mb: 1,
                                                      backgroundColor: isActive('/subscriptions') ? '#e3f2fd' : 'transparent'
                                                }}
                                          >
                                                <ListItemIcon>
                                                      <CreditCardIcon />
                                                </ListItemIcon>
                                                <ListItemText primary="Plans" />
                                          </ListItem>

                                          <ListItem
                                                button
                                                onClick={() => navigateTo('/company-profile')}
                                                selected={isActive('/company-profile')}
                                                sx={{
                                                      borderRadius: 1,
                                                      mb: 1,
                                                      backgroundColor: isActive('/company-profile') ? '#e3f2fd' : 'transparent'
                                                }}
                                          >
                                                <ListItemIcon>
                                                      <BusinessIcon />
                                                </ListItemIcon>
                                                <ListItemText primary="Company Profile" />
                                          </ListItem>

                                          <ListItem
                                                button
                                                onClick={() => navigateTo('/payment-history')}
                                                selected={isActive('/payment-history')}
                                                sx={{
                                                      borderRadius: 1,
                                                      mb: 1,
                                                      backgroundColor: isActive('/payment-history') ? '#e3f2fd' : 'transparent'
                                                }}
                                          >
                                                <ListItemIcon>
                                                      <HistoryIcon />
                                                </ListItemIcon>
                                                <ListItemText primary="Payment History" />
                                          </ListItem>
                                    </>
                              )}






                              {/* Admin Items */}
                              {user && user.user_type === 'admin' && (
                                    <>
                                          <ListItem
                                                button
                                                onClick={() => navigateTo('/admin-dashboard')}
                                                selected={isActive('/admin-dashboard')}
                                                sx={{
                                                      borderRadius: 1,
                                                      mb: 1,
                                                      backgroundColor: isActive('/admin-dashboard') ? '#e3f2fd' : 'transparent'
                                                }}
                                          >
                                                <ListItemIcon>
                                                      <DashboardIcon />
                                                </ListItemIcon>
                                                <ListItemText primary="Dashboard" />
                                          </ListItem>

                                          <ListItem
                                                button
                                                onClick={() => navigateTo('/admin/jobs')}
                                                selected={isActive('/admin/jobs')}
                                                sx={{
                                                      borderRadius: 1,
                                                      mb: 1,
                                                      backgroundColor: isActive('/admin/jobs') ? '#e3f2fd' : 'transparent'
                                                }}
                                          >
                                                <ListItemIcon>
                                                      <WorkIcon />
                                                </ListItemIcon>
                                                <ListItemText primary="Jobs" />
                                          </ListItem>

                                          <ListItem
                                                button
                                                onClick={() => navigateTo('/admin/companies')}
                                                selected={isActive('/admin/companies')}
                                                sx={{
                                                      borderRadius: 1,
                                                      mb: 1,
                                                      backgroundColor: isActive('/admin/companies') ? '#e3f2fd' : 'transparent'
                                                }}
                                          >
                                                <ListItemIcon>
                                                      <BusinessIcon />
                                                </ListItemIcon>
                                                <ListItemText primary="Companies" />
                                          </ListItem>

                                          <ListItem
                                                button
                                                onClick={() => navigateTo('/admin/payments')}
                                                selected={isActive('/admin/payments')}
                                                sx={{
                                                      borderRadius: 1,
                                                      mb: 1,
                                                      backgroundColor: isActive('/admin/payments') ? '#e3f2fd' : 'transparent'
                                                }}
                                          >
                                                <ListItemIcon>
                                                      <CreditCardIcon />
                                                </ListItemIcon>
                                                <ListItemText primary="Payments" />
                                          </ListItem>
                                    </>
                              )}
                        </List>





                        <Divider sx={{ my: 2 }} />


                        {/* Account Actions */}
                        {user ? (
                              <List>
                                    <ListItem
                                          button
                                          onClick={() => navigateTo('/profile')}
                                          sx={{ borderRadius: 1, mb: 1 }}
                                    >
                                          <ListItemIcon>
                                                <PersonIcon />
                                          </ListItemIcon>
                                          <ListItemText primary="My Profile" />
                                    </ListItem>

                                    <ListItem
                                          button
                                          onClick={() => navigateTo('/profile')}
                                          sx={{ borderRadius: 1, mb: 1 }}
                                    >
                                          <ListItemIcon>
                                                <SettingsIcon />
                                          </ListItemIcon>
                                          <ListItemText primary="Settings" />
                                    </ListItem>

                                    <ListItem
                                          button
                                          onClick={handleLogout}
                                          sx={{ borderRadius: 1, color: '#f44336' }}
                                    >
                                          <ListItemIcon sx={{ color: '#f44336' }}>
                                                <LogoutIcon />
                                          </ListItemIcon>
                                          <ListItemText primary="Logout" />
                                    </ListItem>
                              </List>
                        ) : (
                              <Stack direction="column" spacing={1}>
                                    <Button
                                          variant="outlined"
                                          fullWidth
                                          onClick={() => navigateTo('/login')}
                                          sx={{
                                                textTransform: 'none',
                                                borderColor: '#0080ff',
                                                color: 'white',
                                                // color: '#0080ff'
                                          }}
                                    >
                                          Login
                                    </Button>
                                    <Button
                                          variant="contained"
                                          fullWidth
                                          onClick={() => navigateTo('/register')}
                                          sx={{
                                                textTransform: 'none',
                                                color: 'white',
                                                backgroundColor: '#0080ff'
                                          }}
                                    >
                                          Register
                                    </Button>
                              </Stack>
                        )}
                  </Box>
            </Drawer>
      );







      return (
            <>
                  <AppBar
                        position="sticky"
                        sx={{
                              backgroundColor: 'black',
                              color: '#ffffff',
                              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                              borderBottom: '1px solid #e0e0e0'
                        }}
                  >



                        <Container maxWidth="lg" sx={{ p: 0 }}>
                              <Toolbar
                                    sx={{
                                          display: 'flex',
                                          justifyContent: 'space-between',
                                          alignItems: 'center',
                                          py: { xs: 1, sm: 1.5, md: 2 }
                                    }}
                              >


                                    {/* Mobile Menu Button */}
                                    {isMobile && (
                                          <IconButton
                                                color="inherit"
                                                onClick={handleDrawerToggle}
                                                sx={{ mr: 2 }}
                                          >
                                                <MenuIcon />
                                          </IconButton>
                                    )}



                                    {/* Desktop Navigation */}
                                    {!isMobile && desktopNavigation}



                                    {/* Mobile Logo */}
                                    {isMobile && !mobileOpen && (
                                          <Box
                                                onClick={() => navigateTo('/')}
                                                sx={{
                                                      fontWeight: 700,
                                                      fontSize: '1.1rem',
                                                      color: '#ffffff',
                                                      cursor: 'pointer'
                                                }}
                                          >
                                                MASAR Q8
                                          </Box>
                                    )}
                              </Toolbar>



                        </Container>
                  </AppBar>

                  {/* Mobile Drawer */}
                  {isMobile && mobileDrawer}
            </>
      );
}