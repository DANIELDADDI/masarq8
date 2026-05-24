import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import { createTheme, CssBaseline, ThemeProvider } from '@mui/material';
// import JobPortal from './page/JobPortal';
// import AgricultureJobPortal from './page/AgricultureJobPortal';
// import FooterPortal from './components/FooterPortal';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Contact from './page/Contact';
import About from './page/About';
import Jobs from './page/Jobs';
import Home from './page/home';
import AppBarMain from './components/AppBarMain';
import FooterPortal from './components/FooterPortal';
import Header from './components/Header';
import AgricultureJobPortal from './page/AgricultureJobPortal';
import CompanyJobs from './page/CompanyJobs';
import JobDetails from './page/JobDetails';
import SubscriptionPlans from './page/accountClaude/SubscriptionPlans';
import Login from './page/accountClaude/Login';
import Register from './page/accountClaude/Register';
import ForgetPassword from './page/accountClaude/ForgotPassword';
import ResetPassword from './page/accountClaude/ResetPassword';
import ProtectedRoute from './components/ProtectedRoute';
import EmployerDashboard from './page/dashboard/EmployerDashboard';
import JobseekerDashbord from './page/dashboard/JobseekerDashboard';
// import PostNewJob from './page/dashboard/PostNewJob';
// import CompanyProfile from './page/dashboard/CompanyProfile';
import CompanyProfileClaude from './page/dashboard/CompanyProfileClaude';
import PostJob from './page/dashboard/PostJob';
import AdminDashboard from './page/adminDashboard/Admindashboard';
import AdminJobsManagement from './page/adminDashboard/Adminjobsmanagement';
import AdminCompaniesManagement from './page/adminDashboard/Admincompaniesmanagement';
import AdminPaymentsManagement from './page/adminDashboard/Adminpaymentsmanagement';
import PaymentCheckout from './page/payment/PaymentCheckout';
import PaymentHistory from './page/payment/PaymentHistory';
import HeaderCom from './components/HeaderCom';
import ContactUs from './page/ContactUs';
import JobApplications from './page/JobApplications';
import EmployerApplicationsManagement from './page/EmployerApplicationsManagement';
import Jobs_Enhanced from './page/Jobs_Enhanced';
import EmployerJobsPage from './page/dashboard/EmployerJobsPage';
import FeaturedJobsPage from './page/dashboard/FeaturedJobsPage';
import EmployerDashboard_FIXED from './page/dashboard/EmployerDashboard_FIXED';






function App() {
      // Theme configuration
      const themeConfig = {
            palette: {
                  mode: 'dark',
                  primary: {
                        main: '#00e5ff',
                        light: '#00e5ff',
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
                  h1: {
                        fontWeight: 700,
                        fontSize: '2.5rem'
                  },
                  h2: {
                        fontWeight: 600,
                        fontSize: '2rem'
                  },
                  h3: {
                        fontWeight: 600,
                        fontSize: '1.5rem'
                  }
            }
      };

      return (
            <>
                  {/* <AppBarMain/> */}
                  <BrowserRouter>
                        {/* <Header /> */}
                        <HeaderCom />
                        <Routes>
                              <Route path="/" element={<Home />} />

                              <Route path="/jobs" element={<Jobs />} />
                              <Route path='jobs-enhanced' element={<Jobs_Enhanced />} />
                              
                              <Route path="/about-us" element={<About />} />
                              <Route path="/contact-us" element={<Contact />} />
                              {/* <Route path="/profile" element={<Profile />} /> */}

                              <Route path="/company/:companyId/jobs" element={<CompanyJobs />} />
                              <Route path="/jobdetails/:id" element={<JobDetails />} />


                              <Route path="/login" element={<Login />} />
                              <Route path="/register" element={<Register />} />
                              <Route path="/reset-password" element={<ResetPassword />} />
                              <Route path="/forgot-password" element={<ForgetPassword />} />




                              {/* Protected routes */}
                              <Route path="/subscriptions" element={<SubscriptionPlans />} />
                              <Route path="/jobseeker-dashboard" element={<JobseekerDashbord />} />
                              <Route path="/employer-dashboard" element={<EmployerDashboard />} />

                              {/* Employer routes */}
                              <Route path="/post-job" element={<PostJob />} />
                              <Route path="/company-profile" element={<CompanyProfileClaude />} />

                              <Route path="/edit-job/:jobId" element={<PostJob />} />
                              {/* <Route path="/employer-jobs" element={<EmployerJobs />} /> */}
                             

                              {/* <Route path="/admin-dashboard" element={<ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>} />
                              <Route path="/admin/jobs" element={<ProtectedRoute requiredRole="admin"><AdminJobsManagement /></ProtectedRoute>} />
                              <Route path="/admin/companies" element={<ProtectedRoute requiredRole="admin"><AdminCompaniesManagement /></ProtectedRoute>} />
                              <Route path="/admin/payments" element={<ProtectedRoute requiredRole="admin"><AdminPaymentsManagement /></ProtectedRoute>} /> */}

                              {/* Admin Features */}
                              <Route path="/admin-dashboard" element={<AdminDashboard />} />
                              <Route path="/admin/jobs" element={<AdminJobsManagement />} />
                              <Route path="/admin/companies" element={<AdminCompaniesManagement />} />
                              <Route path="/admin/payments" element={<AdminPaymentsManagement />} />


                              <Route path="/payment-checkout" element={<PaymentCheckout />} />
                              <Route path="/payment-history" element={<PaymentHistory />} />


                              <Route path="/contact-us" element={<ContactUs />} />
                              <Route path="/applications" element={<JobApplications />} />
                              <Route path="/employer/applications" element={<EmployerApplicationsManagement />} />


                              <Route
                                    path="/employer-jobs"
                                    element={
                                          <ProtectedRoute requiredRole="employer">
                                                <EmployerJobsPage />
                                          </ProtectedRoute>
                                    }
                              />
                              <Route
                                    path="/featured-jobs"
                                    element={
                                          <ProtectedRoute requiredRole="employer">
                                                <FeaturedJobsPage />
                                          </ProtectedRoute>
                                    }
                              />

                        </Routes>

                  </BrowserRouter>
                  {/* <SubscriptionPlans /> */}
                  {/* <AgricultureJobPortal /> */}
                  <FooterPortal />
            </>
      )
}

export default App
