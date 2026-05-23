
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {AppBar, Box, Container, Toolbar, IconButton, Typography, Menu, MenuItem, Button, Tooltip, Avatar, Badge, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Divider, Stack} from '@mui/material';
import {Menu as MenuIcon, Home as HomeIcon, Info as InfoIcon, Phone as PhoneIcon, Work as WorkIcon, PostAdd as PostAddIcon, Login as LoginIcon, AppRegistration as AppRegistrationIcon,
      Logout as LogoutIcon, Dashboard as DashboardIcon, Person as PersonIcon, ShoppingCart as ShoppingCartIcon, Star as StarIcon, 
} from '@mui/icons-material';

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

export default function Header() {
      const navigate = useNavigate();
      const { showSuccess, ToastComponent } = useToast();

      const isAuthenticated = authApi.isAuthenticated();
      const user = authApi.getStoredUser();

      const [mobileOpen, setMobileOpen] = useState(false);
      const [anchorElUser, setAnchorElUser] = useState(null);

      // Public menu items (always visible)
      const publicPages = [
            { title: 'Home', link: '', icon: HomeIcon },
            { title: 'Jobs', link: 'jobs', icon: WorkIcon },
            { title: 'Featured Jobs', link: 'featured-jobs', icon: StarIcon },
            { title: 'About Us', link: 'about-us', icon: InfoIcon },
            { title: 'Contact Us', link: 'contact-us', icon: PhoneIcon },
      ];

      const settings = ['Profile', 'Dashboard', 'Admin Dashboard', 'Logout'];

      // Employer-only pages
      const employerPages = [
            { title: 'Post Job', link: 'post-job', icon: PostAddIcon },
            { title: 'My Jobs', link: 'employer-jobs', icon: WorkIcon },
      ];

      // All pages to display (public + conditional)
      const pages = isAuthenticated && user?.user_type === 'employer'
            ? [...publicPages, ...employerPages]
            : publicPages;

      // Auth menu items
      const authMenuItems = [
            { title: 'Profile', link: 'profile', icon: PersonIcon },
            { title: 'Dashboard', link: user?.user_type === 'employer' ? 'employer-dashboard' : 'jobseeker-dashboard', icon: DashboardIcon },
            { title: 'Subscriptions', link: 'subscriptions', icon: ShoppingCartIcon },
            { title: 'Company Profile', link: 'company-profile', icon: Build },
            { title: 'Post Job', link: 'post-job', icon: PostAddIcon }
      ];

      const handleOpenUserMenu = (event) => {
            setAnchorElUser(event.currentTarget);
      };

      const handleCloseUserMenu = () => {
            setAnchorElUser(null);
      };

      const handleLogout = () => {
            authApi.logout();
            handleCloseUserMenu();
            showSuccess('Logged out successfully');
            setTimeout(() => navigate('/'), 1500);
      };

      const toggleDrawer = (newOpen) => (event) => {
            if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
                  return;
            }
            setMobileOpen(newOpen);
      };

      // Mobile drawer content
      const DrawerList = (
            <Box sx={{ width: 280 }} role="presentation">
                  <Box sx={{ p: 2 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                              Masar Q8
                        </Typography>
                        {isAuthenticated && (
                              <Stack direction="row" spacing={1} alignItems="center">
                                    <Avatar
                                          sx={{
                                                width: 32,
                                                height: 32,
                                                bgcolor: '#1976d2',
                                          }}
                                    >
                                          {user?.first_name?.[0]?.toUpperCase() || 'U'}
                                    </Avatar>
                                    <Box>
                                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                {user?.first_name} {user?.last_name}
                                          </Typography>
                                          <Typography variant="caption" sx={{ color: '#999' }}>
                                                {user?.user_type === 'employer' ? '💼 Employer' : '👨‍💼 Job Seeker'}
                                          </Typography>
                                    </Box>
                              </Stack>
                        )}
                  </Box>

                  <Divider />

                  <List>
                        {pages.map((item, index) => {
                              const IconComponent = item.icon;
                              return (
                                    <ListItem key={index} disablePadding>
                                          <ListItemButton
                                                onClick={() => {
                                                      navigate(`/${item.link}`);
                                                      setMobileOpen(false);
                                                }}
                                          >
                                                <ListItemIcon>
                                                      <IconComponent fontSize="small" />
                                                </ListItemIcon>
                                                <ListItemText primary={item.title} />
                                          </ListItemButton>
                                    </ListItem>
                              );
                        })}
                  </List>

                  {isAuthenticated && (
                        <>
                              <Divider />
                              <List>
                                    {authMenuItems.map((item, index) => {
                                          const IconComponent = item.icon;
                                          return (
                                                <ListItem key={index} disablePadding>
                                                      <ListItemButton
                                                            onClick={() => {
                                                                  navigate(`/${item.link}`);
                                                                  setMobileOpen(false);
                                                            }}
                                                      >
                                                            <ListItemIcon>
                                                                  <IconComponent fontSize="small" />
                                                            </ListItemIcon>
                                                            <ListItemText primary={item.title} />
                                                      </ListItemButton>
                                                </ListItem>
                                          );
                                    })}
                                    <ListItem disablePadding>
                                          <ListItemButton onClick={handleLogout}>
                                                <ListItemIcon>
                                                      <LogoutIcon fontSize="small" />
                                                </ListItemIcon>
                                                <ListItemText primary="Logout" />
                                          </ListItemButton>
                                    </ListItem>
                              </List>
                        </>
                  )}

                  {!isAuthenticated && (
                        <>
                              <Divider />
                              <List>
                                    <ListItem disablePadding>
                                          <ListItemButton onClick={() => {
                                                navigate('/login');
                                                setMobileOpen(false);
                                          }}>
                                                <ListItemIcon>
                                                      <LoginIcon fontSize="small" />
                                                </ListItemIcon>
                                                <ListItemText primary="Login" />
                                          </ListItemButton>
                                    </ListItem>
                                    <ListItem disablePadding>
                                          <ListItemButton onClick={() => {
                                                navigate('/register');
                                                setMobileOpen(false);
                                          }}>
                                                <ListItemIcon>
                                                      <AppRegistrationIcon fontSize="small" />
                                                </ListItemIcon>
                                                <ListItemText primary="Register" />
                                          </ListItemButton>
                                    </ListItem>
                              </List>
                        </>
                  )}
            </Box>
      );

      return (
            <>
                  <ToastComponent />
                  <ThemeProvider theme={darkTheme}>
                        <AppBar position="sticky" sx={{ boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                              <Container maxWidth="lg">
                                    <Toolbar disableGutters>
                                          {/* Logo - Desktop */}
                                          <Typography
                                                variant="h6"
                                                noWrap
                                                component="div"
                                                onClick={() => navigate('/')}
                                                sx={{
                                                      mr: 2,
                                                      display: { xs: 'none', md: 'flex' },
                                                      fontFamily: 'monospace',
                                                      fontWeight: 700,
                                                      letterSpacing: '.3rem',
                                                      color: 'inherit',
                                                      textDecoration: 'none',
                                                      cursor: 'pointer',
                                                      fontSize: '1.3rem',
                                                }}
                                          >
                                                🏢 Masar
                                          </Typography>

                                          {/* Mobile Menu Button */}
                                          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                                                <IconButton
                                                      size="large"
                                                      onClick={toggleDrawer(true)}
                                                      color="inherit"
                                                >
                                                      <MenuIcon />
                                                </IconButton>
                                                <Drawer
                                                      anchor="left"
                                                      open={mobileOpen}
                                                      onClose={toggleDrawer(false)}
                                                >
                                                      {DrawerList}
                                                </Drawer>
                                          </Box>

                                          {/* Logo - Mobile */}
                                          <Typography
                                                variant="h5"
                                                noWrap
                                                component="div"
                                                onClick={() => navigate('/')}
                                                sx={{
                                                      mr: 2,
                                                      display: { xs: 'flex', md: 'none' },
                                                      flexGrow: 1,
                                                      fontFamily: 'monospace',
                                                      fontWeight: 700,
                                                      letterSpacing: '.3rem',
                                                      color: 'inherit',
                                                      cursor: 'pointer',
                                                }}
                                          >
                                                🏢 Masar
                                          </Typography>






                                          {/* Desktop Navigation */}
                                          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center', gap: 1 }}>
                                                {pages.map((page, index) => (
                                                      <Button
                                                            key={index}
                                                            onClick={() => navigate(`/${page.link}`)}
                                                            sx={{
                                                                  color: 'white',
                                                                  textTransform: 'none',
                                                                  fontSize: '0.95rem',
                                                                  '&:hover': {
                                                                        backgroundColor: 'rgba(255,255,255,0.1)',
                                                                        borderRadius: '4px',
                                                                  }
                                                            }}
                                                      >
                                                            {page.title}
                                                      </Button>
                                                ))}
                                                <Button onClick={() => navigate('/subscriptions')}>
                                                      Plans
                                                </Button>
                                          </Box>




                                          {/* Right Side - Desktop */}
                                          <Box sx={{ flexGrow: 0, display: { xs: 'none', md: 'flex' }, gap: 1, alignItems: 'center' }}>
                                                {isAuthenticated ? (
                                                      <>
                                                            {/* User Avatar & Menu */}
                                                            <Tooltip title="Open menu">
                                                                  <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                                                                        <Avatar
                                                                              sx={{
                                                                                    width: 40,
                                                                                    height: 40,
                                                                                    bgcolor: '#1976d2',
                                                                                    cursor: 'pointer',
                                                                                    fontSize: '1rem',
                                                                                    fontWeight: 700,
                                                                              }}
                                                                        >
                                                                              {user?.first_name?.[0]?.toUpperCase() || 'U'}
                                                                        </Avatar>
                                                                  </IconButton>

                                                                  <MenuItem onClick={() => navigate('/admin-dashboard')}>
                                                                        <AdminPanelSettings /> Admin Dashboard
                                                                  </MenuItem>
                                                            </Tooltip>






                                                            <Menu
                                                                  sx={{ mt: '45px' }}
                                                                  id="menu-appbar"
                                                                  anchorEl={anchorElUser}
                                                                  anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                                                                  transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                                                                  open={Boolean(anchorElUser)}
                                                                  onClose={handleCloseUserMenu}
                                                            >
                                                                  {/* User Info Header */}
                                                                  <Box sx={{ px: 2, py: 1.5 }}>
                                                                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                                                                              {user?.first_name} {user?.last_name}
                                                                        </Typography>
                                                                        <Typography variant="caption" sx={{ color: '#666' }}>
                                                                              {user?.email}
                                                                        </Typography>
                                                                        <Box sx={{ mt: 0.5 }}>
                                                                              <Typography variant="caption" sx={{
                                                                                    display: 'inline-block',
                                                                                    backgroundColor: '#e3f2fd',
                                                                                    color: '#1976d2',
                                                                                    px: 1,
                                                                                    py: 0.3,
                                                                                    borderRadius: '4px',
                                                                                    fontWeight: 600
                                                                              }}>
                                                                                    {user?.user_type === 'employer' ? '💼 Employer' : '👨‍💼 Job Seeker'}
                                                                              </Typography>
                                                                        </Box>
                                                                  </Box>

                                                                  <Divider />

                                                                  {/* Menu Items */}
                                                                  {authMenuItems.map((item, index) => {
                                                                        const IconComponent = item.icon;
                                                                        return (
                                                                              <MenuItem
                                                                                    key={index}
                                                                                    onClick={() => {
                                                                                          navigate(`/${item.link}`);
                                                                                          handleCloseUserMenu();
                                                                                    }}
                                                                                    sx={{
                                                                                          display: 'flex',
                                                                                          gap: 1.5,
                                                                                          py: 1
                                                                                    }}
                                                                              >
                                                                                    <IconComponent fontSize="small" />
                                                                                    <Typography>{item.title}</Typography>
                                                                              </MenuItem>
                                                                        );
                                                                  })}

                                                                  <Divider />

                                                                  {/* Logout */}
                                                                  <MenuItem
                                                                        onClick={handleLogout}
                                                                        sx={{
                                                                              display: 'flex',
                                                                              gap: 1.5,
                                                                              py: 1,
                                                                              color: '#d32f2f',
                                                                        }}
                                                                  >
                                                                        <LogoutIcon fontSize="small" />
                                                                        <Typography>Logout</Typography>
                                                                  </MenuItem>
                                                            </Menu>
                                                      </>
                                                ) : (
                                                      <>
                                                            <Button
                                                                  variant="text"
                                                                  onClick={() => navigate('/login')}
                                                                  sx={{
                                                                        color: 'white',
                                                                        textTransform: 'none',
                                                                        '&:hover': {
                                                                              backgroundColor: 'rgba(255,255,255,0.1)',
                                                                        }
                                                                  }}
                                                                  startIcon={<LoginIcon />}
                                                            >
                                                                  Login
                                                            </Button>
                                                            <Button
                                                                  variant="contained"
                                                                  onClick={() => navigate('/register')}
                                                                  sx={{
                                                                        backgroundColor: '#4caf50',
                                                                        textTransform: 'none',
                                                                        '&:hover': {
                                                                              backgroundColor: '#45a049',
                                                                        }
                                                                  }}
                                                                  startIcon={<AppRegistrationIcon />}
                                                            >
                                                                  Register
                                                            </Button>

                                                           
                                                      </>
                                                )}
                                          </Box>
                                    </Toolbar>
                              </Container>
                        </AppBar>
                  </ThemeProvider>
            </>
      );
}
