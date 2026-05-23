// // src/components/TopCompanies.jsx
// import React from "react";
// import {Box,Grid,Card,CardContent,Typography,Button,Avatar,useTheme,useMediaQuery,} from "@mui/material";
// import { useNavigate } from "react-router-dom"; // if using react-router

// const TopCompanies = ({ companies }) => {
//       const theme = useTheme();
//       const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
//       const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));
//       const isLaptop = useMediaQuery(theme.breakpoints.up("md"));
//       const navigate = useNavigate();

//       const getFontSize = (mobileSize, tabletSize, laptopSize) => {
//             if (isMobile) return mobileSize;
//             if (isTablet) return tabletSize;
//             if (isLaptop) return laptopSize;
//             return laptopSize;
//       };

//       const handleOpenJobs = (companyId) => {
//             // Option 1: Navigate to a jobs page
//             navigate(`/company/${companyId}/jobs`);

//             // Option 2: Or trigger API call directly here
//             // axios.get(`/api/v1/jobs/company/${companyId}`).then(...)
//       };

//       return (
//             <Box sx={{ p: { xs: 2, md: 4 } }}>
//                   <Typography
//                         variant="h4"
//                         sx={{
//                               fontWeight: 700,
//                               mb: 3,
//                               fontSize: getFontSize("1.5rem", "2rem", "2.5rem"),
//                         }}
//                   >
//                         Top Company
//                   </Typography>

//                   <Grid container spacing={3}>
//                         {companies.map((company) => (
//                               <Grid size={{xs:6, sm:6, md:3}} key={company.id}>
//                                     <Card
//                                           sx={{
//                                                 height: "100%",
//                                                 border: `1px solid ${theme.palette.divider}`,
//                                                 transition: "all 0.3s ease",
//                                                 "&:hover": {
//                                                       boxShadow: `0 8px 24px ${theme.palette.primary.main}33`,
//                                                       borderColor: theme.palette.primary.main,
//                                                 },
//                                           }}
//                                     >
//                                           <CardContent sx={{ textAlign: "center" }}>
//                                                 <Avatar
//                                                       src={company.logo_url}
//                                                       alt={company.name}
//                                                       sx={{
//                                                             width: 64,
//                                                             height: 64,
//                                                             mx: "auto",
//                                                             mb: 2,
//                                                       }}
//                                                 />
//                                                 <Typography
//                                                       variant="h6"
//                                                       sx={{
//                                                             fontWeight: 600,
//                                                             mb: 1,
//                                                             fontSize: getFontSize("1rem", "1.25rem", "1.5rem"),
//                                                       }}
//                                                 >
//                                                       {company.name}
//                                                 </Typography>
//                                                 <Typography
//                                                       variant="body2"
//                                                       sx={{
//                                                             color: "text.secondary",
//                                                             mb: 2,
//                                                             fontSize: getFontSize("0.75rem", "0.9rem", "1rem"),
//                                                       }}
//                                                 >
//                                                       {company.description}
//                                                 </Typography>
//                                                 <Button
//                                                       variant="outlined"
//                                                       fullWidth
//                                                       onClick={() => handleOpenJobs(company.id)}
//                                                       sx={{
//                                                             borderColor: theme.palette.primary.main,
//                                                             color: theme.palette.primary.main,
//                                                             fontSize: getFontSize("0.7rem", "0.85rem", "0.9rem"),
//                                                             "&:hover": {
//                                                                   backgroundColor: `${theme.palette.primary.main}11`,
//                                                                   borderColor: theme.palette.primary.main,
//                                                             },
//                                                       }}
//                                                 >
//                                                       {company.open_jobs} open jobs
//                                                 </Button>
//                                           </CardContent>
//                                     </Card>
//                               </Grid>
//                         ))}
//                   </Grid>
//             </Box>
//       );
// };

// export default TopCompanies;



import { useEffect, useState } from "react";
import axios from "axios";
import { Grid, Card, CardContent, Typography, Button, Avatar, Box, useTheme, useMediaQuery } from "@mui/material";
import { useNavigate } from "react-router-dom";

function TopCompanies() {
      const [companies, setCompanies] = useState([]);
      const navigate = useNavigate();

      useEffect(() => {
            const fetchCompanies = async () => {
                  try {
                        const response = await axios.get("http://localhost:5000/api/v1/jobs/featured/top");
                        console.log(response?.data?.data?.data);
                        const topCompanyJobs = response?.data?.data?.data;
                        if (Array.isArray(topCompanyJobs)) {
                              setCompanies(topCompanyJobs);
                        } else {
                              setCompanies([]); // fallback
                        }
                        // setCompanies('jobs array: ',response.data.data.data); // adjust to your backend response

                  } catch (error) {
                        console.error("Error fetching companies:", error);
                  }
            };
            fetchCompanies();
      }, []);

      const theme = useTheme();
      const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
      const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));
      const isLaptop = useMediaQuery(theme.breakpoints.up("md"));

      const getFontSize = (mobileSize, tabletSize, laptopSize) => {
            if (isMobile) return mobileSize;
            if (isTablet) return tabletSize;
            if (isLaptop) return laptopSize;
            return laptopSize;
      };


      return (
            <Box sx={{ p: { xs: 2, md: 4 } }}>
                  <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
                        Top Companies Hiring
                  </Typography>
                  <Grid container spacing={3}>
                        {companies.map((company) => (
                              <Grid size={{ xs: 6, sm: 6, md: 3 }} key={company.id}>
                                    <Card sx={{
                                          "&:hover": {
                                                boxShadow: `0 8px 24px ${theme.palette.primary.main}33`,
                                                borderColor: theme.palette.primary.main,
                                          },
                                    }}   >
                                          <CardContent sx={{ textAlign: "center" }}>
                                                <Avatar
                                                      src={company.logo_url}
                                                      alt={company.company_name}
                                                      sx={{
                                                            width: 64,
                                                            height: 64,
                                                            mx: "auto",
                                                            mb: 2,
                                                            fontSize: getFontSize("0.75rem", "0.9rem", "1rem"),
                                                      }}
                                                />

                                                <Typography
                                                      variant="h6"
                                                      sx={{
                                                            fontWeight: 600,
                                                            mb: 1,
                                                            fontSize: getFontSize("0.75rem", "0.9rem", "1rem"),
                                                      }}
                                                >
                                                      {company.company_name}
                                                </Typography>

                                                <Typography
                                                      variant="body2"
                                                      color="text.secondary"
                                                      sx={{ mb: 2, fontSize: getFontSize("0.75rem", "0.9rem", "1rem"), }}
                                                >
                                                      {company.company_description}
                                                </Typography>

                                                <Button
                                                      variant="outlined"
                                                      fullWidth
                                                      sx={{
                                                            fontSize: getFontSize("0.75rem", "0.9rem", "1rem"),
                                                            "&:hover": {
                                                                  backgroundColor: `${theme.palette.primary.main}11`,
                                                                  borderColor: theme.palette.primary.main,
                                                            },
                                                      }}
                                                      onClick={() => navigate(`/company/${company.id}/jobs`)}
                                                >
                                                      {company.open_jobs} open jobs
                                                </Button>
                                          </CardContent>
                                    </Card>
                              </Grid>
                        ))}
                  </Grid>
            </Box>
      );
}

export default TopCompanies;






