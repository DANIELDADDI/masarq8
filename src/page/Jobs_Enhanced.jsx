// src/pages/Jobs.jsx - ENHANCED VERSION
import { useEffect, useState } from "react";
import { Box, Typography, Grid, Card, CardContent, Chip, Button, Stack, TextField, InputAdornment, CircularProgress, Paper, useTheme, useMediaQuery, Skeleton, Alert, FormControl, InputLabel, Select, MenuItem, Divider, } from "@mui/material";
import { Search as SearchIcon, LocationOn as LocationIcon, WorkOutline as WorkIcon, TrendingUp as TrendingIcon, Star as StarIcon, Business as BusinessIcon, } from "@mui/icons-material";
import jobsApi from "../apiClaude/jobsApi";
import { useNavigate, useLocation } from "react-router-dom";
import ApplyJobModal from "../components/ApplyJobModal";
import { useToast } from "../components/Toast";



const planOrder = ["Premium", "Standard", "Basic", "Free"];

const planConfig = {
      Premium: {
            color: "#FFD700",
            bgColor: "#fff8e1",
            borderColor: "#FBC02D",
            // icon: "👑",
            label: "Premium",
      },
      Standard: {
            color: "#2196F3",
            bgColor: "#e3f2fd",
            borderColor: "#1976D2",
            // icon: "⭐",
            label: "Standard",
      },
      Basic: {
            color: "#4CAF50",
            bgColor: "#e8f5e9",
            borderColor: "#388E3C",
            // icon: "✓",
            label: "Basic",
      },
      Free: {
            color: "#9E9E9E",
            bgColor: "#f5f5f5",
            borderColor: "#757575",
            // icon: "📋",
            label: "Free",
      },
};

export default function Jobs_Enhanced() {
      const [jobs, setJobs] = useState([]);
      const [loading, setLoading] = useState(true);
      const [searchTerm, setSearchTerm] = useState("");
      const [selectedPlan, setSelectedPlan] = useState("all");
      const [selectedJobType, setSelectedJobType] = useState("all");
      const [applyOpen, setApplyOpen] = useState(false);
      const [selectedJob, setSelectedJob] = useState(null);

      const navigate = useNavigate();
      const location = useLocation();
      const { showSuccess, ToastComponent } = useToast();
      const theme = useTheme();
      const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
      const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));
      const isLaptop = useMediaQuery(theme.breakpoints.up("md"));

      useEffect(() => {
            fetchJobs();
      }, [location.pathname]);

      const fetchJobs = async () => {
            try {
                  setLoading(true);
                  const response = await jobsApi.getAllJobs({}, 1, 1000);
                  const jobList =
                        Array.isArray(response) ? response :
                              Array.isArray(response?.data) ? response.data :
                                    Array.isArray(response?.data?.data) ? response.data.data :
                                          [];
                  setJobs(jobList);
            } catch (error) {
                  console.error("Error fetching jobs:", error);
            } finally {
                  setLoading(false);
            }
      };

      const getFontSize = (mobileSize, tabletSize, laptopSize) => {
            if (isMobile) return mobileSize;
            if (isTablet) return tabletSize;
            if (isLaptop) return laptopSize;
            return laptopSize;
      };

      // Filter jobs based on search and filters
      const filteredJobs = jobs.filter((job) => {
            const matchesSearch =
                  job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  job.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  job.location.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesPlan =
                  selectedPlan === "all" || (job.plan_name || "Free") === selectedPlan;

            const matchesJobType =
                  selectedJobType === "all" || job.job_type === selectedJobType;

            return matchesSearch && matchesPlan && matchesJobType;
      });

      // Group filtered jobs by subscription plan
      const groupedJobs = filteredJobs.reduce((acc, job) => {
            const plan = job.plan_name || "Free";
            if (!acc[plan]) acc[plan] = [];
            acc[plan].push(job);
            return acc;
      }, {});

      const handleApplyClick = (job) => {
            setSelectedJob(job);
            setApplyOpen(true);
      };

      const totalJobCount = filteredJobs.length;
      const uniqueCompanies = new Set(filteredJobs.map((job) => job.company_name))
            .size;

      const jobTypes = [...new Set(jobs.map((job) => job.job_type))];

      return (
            <Box>
                  <ToastComponent />
                  <ApplyJobModal
                        open={applyOpen}
                        job={selectedJob}
                        onClose={() => setApplyOpen(false)}
                        onSuccess={() => {
                              showSuccess("Application submitted successfully!");
                              setApplyOpen(false);
                        }}
                  />




                  <Box sx={{ background: "linear-gradient(135deg, #068181 0%, #048787 100%)", minHeight: "100vh", pb: 4 }}>
                        {/* Hero Section */}
                        <Box
                              sx={{
                                    p: { xs: 2, md: 4 },
                                    textAlign: "center",
                                    color: "#fff",
                                    mb: 2,
                              }}
                        >
                              <Typography
                                    variant="h3"
                                    sx={{
                                          mb: 2,
                                          fontWeight: 800,
                                          fontSize: getFontSize("1.8rem", "2.4rem", "3rem"),
                                          textShadow: "0 2px 4px rgba(0,0,0,0.2)",
                                    }}
                              >
                                    Find Your Perfect Job
                              </Typography>
                              <Typography
                                    variant="h6"
                                    sx={{
                                          mb: 3,
                                          fontSize: getFontSize("0.9rem", "1rem", "1.1rem"),
                                          opacity: 0.95,
                                    }}
                              >
                                    Discover opportunities from our top companies
                              </Typography>




                              {/* Stats */}
                              <Grid container spacing={2} sx={{ mb: 3 }}>
                                    <Grid size={{ xs: 6, sm: 3 }} >
                                          <Paper
                                                sx={{
                                                      p: 2,
                                                      background: "rgba(255,255,255,0.1)",
                                                      backdropFilter: "blur(10px)",
                                                      border: "1px solid rgba(255,255,255,0.2)",
                                                      color: "#fff",
                                                }}
                                          >
                                                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                                                      {totalJobCount}
                                                </Typography>
                                                <Typography variant="caption">Jobs</Typography>
                                          </Paper>
                                    </Grid>
                                    <Grid size={{ xs: 6, sm: 3 }} >
                                          <Paper
                                                sx={{
                                                      p: 2,
                                                      background: "rgba(255,255,255,0.1)",
                                                      backdropFilter: "blur(10px)",
                                                      border: "1px solid rgba(255,255,255,0.2)",
                                                      color: "#fff",
                                                }}
                                          >
                                                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                                                      {uniqueCompanies}
                                                </Typography>
                                                <Typography variant="caption">Companies</Typography>
                                          </Paper>
                                    </Grid>
                                    <Grid size={{ xs: 6, sm: 3 }} >
                                          <Paper
                                                sx={{
                                                      p: 2,
                                                      background: "rgba(255,255,255,0.1)",
                                                      backdropFilter: "blur(10px)",
                                                      border: "1px solid rgba(255,255,255,0.2)",
                                                      color: "#fff",
                                                }}
                                          >
                                                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                                                      {planOrder.filter((p) => groupedJobs[p]).length}
                                                </Typography>
                                                <Typography variant="caption">Plan Types</Typography>
                                          </Paper>
                                    </Grid>
                                    <Grid size={{ xs: 6, sm: 3 }} >
                                          <Paper
                                                sx={{
                                                      p: 2,
                                                      background: "rgba(255,255,255,0.1)",
                                                      backdropFilter: "blur(10px)",
                                                      border: "1px solid rgba(255,255,255,0.2)",
                                                      color: "#fff",
                                                }}
                                          >
                                                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                                                      {groupedJobs["Premium"]?.length || 0}
                                                </Typography>
                                                <Typography variant="caption">Premium</Typography>
                                          </Paper>
                                    </Grid>
                              </Grid>
                        </Box>





                        {/* Filters Section */}
                        <Box
                              sx={{
                                    p: { xs: 2, md: 4 },
                                    background: "#282828",
                                    borderRadius: "24px 24px 0 0",
                                    minHeight: "100vh",
                              }}
                        >

                              {/* Search and Filter Bar */}
                              <Box sx={{ mb: 4 }}>
                                    <Grid container spacing={2} sx={{ mb: 3 }}>
                                          {/* Search */}
                                          <Grid size={{ xs: 12, sm: 6, md: 4 }} >
                                                <TextField
                                                      fullWidth
                                                      placeholder="Search by job, company, location..."
                                                      value={searchTerm}
                                                      onChange={(e) => setSearchTerm(e.target.value)}
                                                      variant="outlined"
                                                      size="small"
                                                      InputProps={{
                                                            startAdornment: (
                                                                  <InputAdornment position="start">
                                                                        <SearchIcon />
                                                                  </InputAdornment>
                                                            ),
                                                      }}
                                                      sx={{
                                                            "& .MuiOutlinedInput-root": {
                                                                  borderRadius: "12px",
                                                            },
                                                      }}
                                                />
                                          </Grid>

                                          {/* Plan Filter */}
                                          <Grid size={{ xs: 12, sm: 6, md: 4 }} >
                                                <FormControl fullWidth size="small">
                                                      <InputLabel>Plan Type</InputLabel>
                                                      <Select
                                                            value={selectedPlan}
                                                            onChange={(e) => setSelectedPlan(e.target.value)}
                                                            label="Plan Type"
                                                      >
                                                            <MenuItem value="all">All Plans</MenuItem>
                                                            {planOrder.map((plan) => (
                                                                  <MenuItem key={plan} value={plan}>
                                                                        {planConfig[plan].icon} {plan}
                                                                  </MenuItem>
                                                            ))}
                                                      </Select>
                                                </FormControl>
                                          </Grid>

                                          {/* Job Type Filter */}
                                          <Grid size={{ xs: 12, sm: 6, md: 4 }} >
                                                <FormControl fullWidth size="small">
                                                      <InputLabel>Job Type</InputLabel>
                                                      <Select
                                                            value={selectedJobType}
                                                            onChange={(e) => setSelectedJobType(e.target.value)}
                                                            label="Job Type"
                                                      >
                                                            <MenuItem value="all">All Types</MenuItem>
                                                            {jobTypes.map((type) => (
                                                                  <MenuItem key={type} value={type}>
                                                                        {type}
                                                                  </MenuItem>
                                                            ))}
                                                      </Select>
                                                </FormControl>
                                          </Grid>
                                    </Grid>


                                    {/* Results Info */}
                                    {filteredJobs.length > 0 && (
                                          <Typography variant="body2" sx={{ color: "#666" }}>
                                                Showing {filteredJobs.length} job
                                                {filteredJobs.length !== 1 ? "s" : ""} from{" "}
                                                {uniqueCompanies} compan
                                                {uniqueCompanies !== 1 ? "ies" : "y"}
                                          </Typography>
                                    )}
                              </Box>




                              {loading ? (
                                    // Loading Skeleton
                                    <Box>
                                          {[1, 2, 3].map((i) => (
                                                <Box key={i} sx={{ mb: 3 }}>
                                                      <Skeleton variant="text" width="30%" height={40} />
                                                      <Grid container spacing={3} sx={{ mt: 1 }}>
                                                            {[1, 2, 3].map((j) => (
                                                                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={j}>
                                                                        <Skeleton variant="rectangular" height={300} />
                                                                  </Grid>
                                                            ))}
                                                      </Grid>
                                                </Box>
                                          ))}
                                    </Box>
                              ) : filteredJobs.length === 0 ? (
                                    <Alert severity="info" sx={{ mt: 3 }}>
                                          No jobs found matching your criteria. Try adjusting your filters!
                                    </Alert>
                              ) : (
                                    // Jobs by Plan
                                    planOrder.map((plan) =>
                                          groupedJobs[plan] && groupedJobs[plan].length > 0 ? (
                                                <Box key={plan} sx={{ mb: 6 }}>


                                                      {/* Plan Header */}
                                                      <Box
                                                            sx={{
                                                                  display: "flex",
                                                                  alignItems: "center",
                                                                  gap: 2,
                                                                  mb: 3,
                                                                  pb: 2,
                                                                  borderBottom: `3px solid ${planConfig[plan].borderColor}`,
                                                            }}
                                                      >
                                                            {/* <Box
                                                                  sx={{
                                                                        fontSize: "2rem",
                                                                        background: planConfig[plan].bgColor,
                                                                        padding: "10px 15px",
                                                                        borderRadius: "12px",
                                                                        border: `2px solid ${planConfig[plan].borderColor}`,
                                                                  }}
                                                            >
                                                                  {planConfig[plan].icon}
                                                            </Box> */}
                                                            {/* <Box sx={{ flex: 1 }}>
                                                                  <Typography
                                                                        variant="h5"
                                                                        sx={{
                                                                              fontWeight: 700,
                                                                              color: planConfig[plan].color,
                                                                              fontSize: getFontSize("1.2rem", "1.5rem", "1.8rem"),
                                                                        }}
                                                                  >
                                                                        {plan} Subscribers
                                                                  </Typography>
                                                                  <Typography variant="caption" sx={{ color: "#666" }}>
                                                                        {groupedJobs[plan].length} job
                                                                        {groupedJobs[plan].length !== 1 ? "s" : ""} available
                                                                  </Typography>
                                                            </Box> */}
                                                            {plan === "Premium" && (
                                                                  <Chip
                                                                        icon={<TrendingIcon />}
                                                                        label="Featured"
                                                                        color="primary"
                                                                        variant="outlined"
                                                                        sx={{ fontWeight: 700 }}
                                                                  />
                                                            )}
                                                      </Box>







                                                      {/* Jobs Grid */}
                                                      <Grid container spacing={3} sx={{ mb: 4 }}>
                                                            {groupedJobs[plan].map((job) => (
                                                                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={job.id}
                                                                  >
                                                                        <Card
                                                                              sx={{
                                                                                    height: "100%",
                                                                                    display: "flex",
                                                                                    flexDirection: "column",
                                                                                    // border: `2px solid ${planConfig[plan].borderColor}`,
                                                                                    background:
                                                                                          plan === "Premium"
                                                                                                ? `linear-gradient(135deg, ${planConfig[plan].bgColor} 0%, #000000 100%)`
                                                                                                : "#252424",
                                                                                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                                                    position: "relative",
                                                                                    overflow: "visible",
                                                                                    "&:hover": {
                                                                                          transform: plan === "Premium" ? "translateY(-8px)" : "translateY(-4px)",
                                                                                          boxShadow:
                                                                                                plan === "Premium"
                                                                                                      ? "0 20px 40px rgba(255, 215, 0, 0.3)"
                                                                                                      : "0 12px 24px rgba(0, 0, 0, 0.1)",
                                                                                          borderColor: planConfig[plan].color,
                                                                                    },
                                                                              }}
                                                                        >
                                                                              {/* Premium Badge */}
                                                                              {plan === "Premium" && (
                                                                                    <Box
                                                                                          sx={{
                                                                                                position: "absolute",
                                                                                                top: -12,
                                                                                                right: 16,
                                                                                                background: planConfig[plan].color,
                                                                                                color: "#000",
                                                                                                padding: "6px 12px",
                                                                                                borderRadius: "20px",
                                                                                                fontWeight: 700,
                                                                                                fontSize: "0.75rem",
                                                                                                display: "flex",
                                                                                                alignItems: "center",
                                                                                                gap: 0.5,
                                                                                          }}
                                                                                    >
                                                                                          <StarIcon sx={{ fontSize: "1rem" }} />
                                                                                          FEATURED
                                                                                    </Box>
                                                                              )}




                                                                              <CardContent sx={{ flex: 1 }}>
                                                                                    {/* Company and Plan Badge */}
                                                                                    <Stack
                                                                                          direction="row"
                                                                                          spacing={1}
                                                                                          sx={{ mb: 2, alignItems: "center" }}
                                                                                    >
                                                                                          <BusinessIcon
                                                                                                sx={{ fontSize: "1.2rem", color: "#666" }}
                                                                                          />
                                                                                          <Typography
                                                                                                variant="caption"
                                                                                                sx={{
                                                                                                      fontWeight: 700,
                                                                                                      color: planConfig[plan].color,
                                                                                                      fontSize: getFontSize(
                                                                                                            "0.65rem",
                                                                                                            "0.75rem",
                                                                                                            "0.85rem"
                                                                                                      ),
                                                                                                }}
                                                                                          >
                                                                                                {job.company_name}
                                                                                          </Typography>
                                                                                          <Chip
                                                                                                label={plan}
                                                                                                size="small"
                                                                                                sx={{
                                                                                                      height: "20px",
                                                                                                      background: planConfig[plan].bgColor,
                                                                                                      color: planConfig[plan].color,
                                                                                                      fontWeight: 700,
                                                                                                      border: `1px solid ${planConfig[plan].borderColor}`,
                                                                                                      fontSize: "0.65rem",
                                                                                                }}
                                                                                          />
                                                                                    </Stack>




                                                                                    {/* Job Title */}
                                                                                    <Typography
                                                                                          variant="h6"
                                                                                          sx={{
                                                                                                fontWeight: 700,
                                                                                                mb: 1.5,
                                                                                                fontSize: getFontSize("1rem", "1.2rem", "1.3rem"),
                                                                                                color: "#ffffff",
                                                                                                lineHeight: 1.3,
                                                                                          }}
                                                                                    >
                                                                                          {job.title}
                                                                                    </Typography>





                                                                                    {/* Job Details Chips */}
                                                                                    <Stack
                                                                                          direction="row"
                                                                                          spacing={1}
                                                                                          sx={{ mb: 2, flexWrap: "wrap" }}
                                                                                    >
                                                                                          <Chip
                                                                                                // icon={<WorkIcon />}
                                                                                                label={job.job_type}
                                                                                                size="small"
                                                                                                variant="outlined"
                                                                                                sx={{
                                                                                                      fontSize: getFontSize(
                                                                                                            "0.5rem",
                                                                                                            "0.5rem",
                                                                                                            "0.5rem"
                                                                                                      ),
                                                                                                }}
                                                                                          />
                                                                                          <Chip
                                                                                                label={job.experience_level}
                                                                                                size="small"
                                                                                                variant="outlined"
                                                                                                sx={{
                                                                                                      fontSize: getFontSize(
                                                                                                            "0.5rem",
                                                                                                            "0.5rem",
                                                                                                            "0.5rem"
                                                                                                      ),
                                                                                                }}
                                                                                          />

                                                                                          <Chip
                                                                                                icon={<LocationIcon
                                                                                                      sx={{
                                                                                                            fontSize: "0.3rem",
                                                                                                            color: "#666",
                                                                                                            flexShrink: 0,
                                                                                                      }}
                                                                                                />}
                                                                                                label={job.location}
                                                                                                size="small"
                                                                                                variant="outlined"
                                                                                                sx={{
                                                                                                      fontSize: getFontSize(
                                                                                                            "0.5rem",
                                                                                                            "0.5rem",
                                                                                                            "0.5rem"
                                                                                                      ),
                                                                                                }}



                                                                                          />
                                                                                          <Chip
                                                                                                label={job.salary_min && job.salary_max && (
                                                                                                      <Typography
                                                                                                            // size="small"
                                                                                                            sx={{
                                                                                                                  color: planConfig[plan].color,
                                                                                                                  fontSize: getFontSize(
                                                                                                                        "0.5rem",
                                                                                                                        "0.5rem",
                                                                                                                        "0.5rem"
                                                                                                                  ),
                                                                                                                 
                                                                                                            }}
                                                                                                      >
                                                                                                            {Number(job.salary_min).toLocaleString()} –{" "}
                                                                                                            {Number(job.salary_max).toLocaleString()}{" "}
                                                                                                            {job.currency || "KWD"}
                                                                                                      </Typography>
                                                                                                )}
                                                                                                size="small"
                                                                                                variant="outlined"
                                                                                                sx={{
                                                                                                      fontSize: getFontSize(
                                                                                                            "0.5rem",
                                                                                                            "0.5rem",
                                                                                                            "0.5rem"
                                                                                                      ),
                                                                                                }}

                                                                                          />

                                                                                    </Stack>




                                                                                    {/* Location */}
                                                                                    <Stack direction="row" spacing={0.5} sx={{ mb: 2 }}>
                                                                                          <LocationIcon
                                                                                                sx={{
                                                                                                      fontSize: "0.5rem",
                                                                                                      color: "#666",
                                                                                                      flexShrink: 0,
                                                                                                }}
                                                                                          />
                                                                                          <Typography
                                                                                                variant="body2"
                                                                                                sx={{
                                                                                                      color: "#666",
                                                                                                      fontSize: getFontSize(
                                                                                                            "0.5rem",
                                                                                                            "0.5rem",
                                                                                                            "0.5rem"
                                                                                                      ),
                                                                                                }}
                                                                                          >
                                                                                                {job.location}
                                                                                                {job.remote && " • Remote Available"}
                                                                                          </Typography>
                                                                                    </Stack>

                                                                                    <Divider sx={{ my: 1.5 }} />

                                                                                    {/* Salary */}
                                                                                    {job.salary_min && job.salary_max && (
                                                                                          <Typography
                                                                                                variant="body2"
                                                                                                sx={{
                                                                                                      color: planConfig[plan].color,
                                                                                                      fontWeight: 700,
                                                                                                      fontSize: getFontSize(
                                                                                                            "0.5rem",
                                                                                                            "0.5rem",
                                                                                                            "0.5rem"
                                                                                                      ),
                                                                                                      mb: 1,
                                                                                                }}
                                                                                          >
                                                                                                {Number(job.salary_min).toLocaleString()} –{" "}
                                                                                                {Number(job.salary_max).toLocaleString()}{" "}
                                                                                                {job.currency || "KWD"}
                                                                                          </Typography>
                                                                                    )}






                                                                                    {/* Skills Preview */}
                                                                                    {job.skills_required &&
                                                                                          job.skills_required.length > 0 && (
                                                                                                <Box sx={{ mb: 2 }}>
                                                                                                      <Typography
                                                                                                            variant="caption"
                                                                                                            sx={{
                                                                                                                  display: "block",
                                                                                                                  fontWeight: 600,
                                                                                                                  mb: 0.5,
                                                                                                                  color: "#ffffff",
                                                                                                            }}
                                                                                                      >
                                                                                                            Required Skills:
                                                                                                      </Typography>
                                                                                                      <Stack
                                                                                                            direction="row"
                                                                                                            spacing={0.5}
                                                                                                            sx={{
                                                                                                                  flexWrap: "wrap",
                                                                                                                  gap: 0.5,
                                                                                                            }}
                                                                                                      >
                                                                                                            {job.skills_required
                                                                                                                  .slice(0, 3)
                                                                                                                  .map((skill, idx) => (
                                                                                                                        <Chip
                                                                                                                              key={idx}
                                                                                                                              label={skill}
                                                                                                                              size="small"
                                                                                                                              sx={{
                                                                                                                                    fontSize: "0.7rem",
                                                                                                                                    height: "22px",
                                                                                                                              }}
                                                                                                                              variant="outlined"
                                                                                                                        />
                                                                                                                  ))}
                                                                                                            {job.skills_required.length > 3 && (
                                                                                                                  <Chip
                                                                                                                        label={`+${job.skills_required.length - 3}`}
                                                                                                                        size="small"
                                                                                                                        sx={{
                                                                                                                              fontSize: "0.7rem",
                                                                                                                              height: "22px",
                                                                                                                        }}
                                                                                                                        variant="outlined"
                                                                                                                  />
                                                                                                            )}
                                                                                                      </Stack>
                                                                                                </Box>
                                                                                          )}
                                                                              </CardContent>






                                                                              {/* Action Buttons */}
                                                                              <CardContent sx={{ pt: 0 }}>
                                                                                    <Stack spacing={1}>
                                                                                          <Button
                                                                                                variant="contained"
                                                                                                fullWidth
                                                                                                sx={{
                                                                                                      background: planConfig[plan].color,
                                                                                                      color:
                                                                                                            plan === "Premium"
                                                                                                                  ? "#000"
                                                                                                                  : "#fff",
                                                                                                      fontWeight: 700,
                                                                                                      borderRadius: "8px",
                                                                                                      textTransform: "none",
                                                                                                      fontSize: getFontSize(
                                                                                                            "0.8rem",
                                                                                                            "0.9rem",
                                                                                                            "1rem"
                                                                                                      ),
                                                                                                      "&:hover": {
                                                                                                            background:
                                                                                                                  plan === "Premium"
                                                                                                                        ? "#FBC02D"
                                                                                                                        : planConfig[plan].borderColor,
                                                                                                      },
                                                                                                }}
                                                                                                onClick={() => handleApplyClick(job)}
                                                                                          >
                                                                                                Apply Now
                                                                                          </Button>
                                                                                          <Button
                                                                                                variant="outlined"
                                                                                                fullWidth
                                                                                                sx={{
                                                                                                      borderColor: planConfig[plan].borderColor,
                                                                                                      color: planConfig[plan].color,
                                                                                                      fontWeight: 600,
                                                                                                      textTransform: "none",
                                                                                                      fontSize: getFontSize(
                                                                                                            "0.8rem",
                                                                                                            "0.9rem",
                                                                                                            "1rem"
                                                                                                      ),
                                                                                                      borderRadius: "8px",
                                                                                                }}
                                                                                                onClick={() => navigate(`/jobdetails/${job.id}`)}
                                                                                          >
                                                                                                View Details
                                                                                          </Button>
                                                                                    </Stack>
                                                                              </CardContent>
                                                                        </Card>
                                                                  </Grid>
                                                            ))}
                                                      </Grid>
                                                </Box>
                                          ) : null
                                    )
                              )}
                        </Box>
                  </Box>
            </Box>
      );
}
