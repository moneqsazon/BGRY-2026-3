import React, { useEffect, useState, useRef } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  InputAdornment,
  Autocomplete,
  Chip,
  Avatar,
  Button,
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import SearchIcon from '@mui/icons-material/Search';
import { Report, ReportSharp, Print as PrintIcon } from '@mui/icons-material';
import axios from 'axios';

// Import your logo images
import CaloocanLogo from '../assets/CaloocanLogo.png'; // Update with your actual path
import BagongPilipinas from '../assets/BagongPilipinas.png'; // Update with your actual path
import Logo145 from '../assets/Logo145.png'; // Update with your actual path

const COLORS = [
  '#E9762B',
  '#41644A',
  '#0D4715',
  '#F1F0E9',
  '#FF6B6B',
  '#4ECDC4',
];

// Create a context for authentication
const AuthContext = React.createContext();

const Reports = ({ getToken }) => {
  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();

  const [certificates, setCertificates] = useState([]);
  const [residents, setResidents] = useState([]);
  const [selectedResident, setSelectedResident] = useState(null);
  const [monthFilter, setMonthFilter] = useState(currentMonth);
  const [yearFilter, setYearFilter] = useState(currentYear);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to get token from localStorage or sessionStorage
  const getAuthToken = () => {
    // Try multiple methods to get the token
    try {
      // First try the provided getToken function if it exists
      if (typeof getToken === 'function') {
        return getToken();
      }
      
      // Try to get token from localStorage
      const token = localStorage.getItem('token');
      if (token) return token;
      
      // Try to get token from sessionStorage
      const sessionToken = sessionStorage.getItem('token');
      if (sessionToken) return sessionToken;
      
      // Try to get from a cookie
      const cookies = document.cookie.split(';');
      for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i].trim();
        if (cookie.substring(0, 6) === 'token=') {
          return cookie.substring(6);
        }
      }
      
      return null;
    } catch (error) {
      console.error('Error getting authentication token:', error);
      return null;
    }
  };

   // Add a print function
  const handlePrintReport = () => {
  // Create a new window for printing
  const printWindow = window.open('', '_blank');
  
  // Get the filtered data based on current filters
  const filteredCertificates = filterDataByDateAndResident(certificates);
  
  // Generate the HTML content for the print window
  const printContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Barangay 145 Report</title>
        <style>
          @page {
            size: letter;
            margin: 0;
            padding: 0;
          }
          body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            color: #333;
          }
          .header {
            position: relative;
            height: 200px;
            background: #f5f5f5;
            border-bottom: 1px solid #ddd;
            display: flex;
            justify-content: center;
            align-items: center;
          }
          .header-text {
            text-align: center;
            position: absolute;
            width: 100%;
            left: 0;
          }
          .content {
            padding: 20px;
            line-height: 1.6;
          }
          .report-title {
            text-align: center;
            margin-bottom: 30px;
            font-size: 24px;
            font-weight: bold;
            color: #41644A;
          }
          .report-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
          }
          .report-table th, .report-table td {
            border: 1px solid #ddd;
            padding: 8px 12px;
            text-align: left;
          }
          .report-table th {
            background-color: #f2f2f2;
            font-weight: bold;
          }
          .report-table tr:nth-child(even) {
            background-color: #f9f9f9;
          }
          .footer {
            margin-top: 30px;
            text-align: center;
            font-size: 12px;
            color: #777;
          }
          .no-data {
            text-align: center;
            padding: 20px;
            font-style: italic;
            color: #777;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div id="certificate-preview" style="position: relative; width: 100%; height: 200px; background: #fff;">
            <img style="position: absolute; width: 80px; height: 80px; top: 60px; left: 40px;" src="${CaloocanLogo}" alt="Logo 1" />
            <img style="position: absolute; width: 80px; height: 80px; top: 60px; left: 130px;" src="${BagongPilipinas}" alt="Logo 2" />
            <img style="position: absolute; width: 100px; height: 100px; top: 50px; right: 40px;" src="${Logo145}" alt="Logo 3" />
            <img style="position: absolute; opacity: 0.1; width: 550px; left: 50%; top: 270px; transform: translateX(-50%);" src="${Logo145}" alt="Watermark" />
            
            <div class="header-text" style="top: 50px;">
              <div style="font-size: 20px; font-weight: bold; font-family: 'Lucida Calligraphy', cursive; color: #000;">
                Republic of the Philippines
              </div>
            </div>
            <div class="header-text" style="top: 84px;">
              <div style="font-size: 13pt; font-weight: bold; font-family: 'Arial, sans-serif'; color: #000;">
                CITY OF CALOOCAN
              </div>
            </div>
            <div class="header-text" style="top: 110px;">
              <div style="font-size: 18px; font-weight: bold; font-family: 'Arial Black', sans-serif; color: #000;">
                BARANGAY 145 ZONES 13 DIST. 1
              </div>
            </div>
            <div class="header-text" style="top: 138px;">
              <div style="font-size: 18px; font-weight: bold; font-family: 'Arial Black', sans-serif'; color: #000;">
                Tel. No. 8711 - 7134
              </div>
            </div>
            <div class="header-text" style="top: 166px;">
              <div style="font-size: 19px; font-weight: bold; font-family: 'Arial Black', sans-serif'; color: #000;">
                OFFICE OF THE BARANGAY CHAIRMAN
              </div>
            </div>
          </div>
        </div>
        
        <div class="content">
          <h1 class="report-title">Certificate Report</h1>
          
          <div style="margin-bottom: 20px;">
            <p><strong>Report Period:</strong> ${monthFilter === 'all' ? 'All Months' : months[monthFilter - 1]} ${yearFilter === 'all' ? 'All Years' : yearFilter}</p>
            ${selectedResident ? `<p><strong>Resident:</strong> ${selectedResident.full_name}</p>` : ''}
          </div>
          
          ${filteredCertificates.length > 0 ? `
            <table class="report-table">
              <thead>
                <tr>
                  <th>Certificate ID</th>
                  <th>Resident Name</th>
                  <th>Certificate Type</th>
                  <th>Reason</th>
                  <th>Date Issued</th>
                  <th>Validity Period</th>
                </tr>
              </thead>
              <tbody>
                ${filteredCertificates.map(cert => `
                  <tr>
                    <td>${cert.id}</td>
                    <td>${cert.full_name}</td>
                    <td>${cert.certificate_type}</td>
                    <td>${cert.reason || 'Not specified'}</td>
                    <td>${new Date(cert.date_issued).toLocaleDateString()}</td>
                    <td>${cert.validity_period || 'Not specified'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          ` : '<div class="no-data">No certificates found for the selected criteria.</div>'}
          
          <div class="footer">
            <p>Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}</p>
            <p>Barangay 145 Management System</p>
          </div>
        </div>
      </body>
    </html>
  `;
  
  // Write the content to the new window
  printWindow.document.write(printContent);
  printWindow.document.close();
  
  // Wait for the content to be loaded before printing
  printWindow.onload = function() {
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };
};

  

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        await Promise.all([fetchCertificates(), fetchResidents()]);
      } catch (err) {
        setError('Failed to load data. Please try again.');
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const fetchCertificates = async () => {
    try {
      const token = getAuthToken();
      if (!token) {
        throw new Error('No authentication token available');
      }
      
      const config = { 
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        } 
      };
      
      // Updated endpoint to match your backend route
      const response = await axios.get('http://localhost:5000/certificates', config);
      
      console.log('Certificates data:', response.data);
      
      // Transform the data to match the expected format
      const transformedData = response.data.map(cert => ({
        id: cert.certificate_id,
        certificate_type: cert.certificate_type,
        reason: cert.reason || 'Not specified',
        date_issued: cert.date_issued,
        resident_id: cert.resident_id,
        full_name: cert.full_name,
        validity_period: cert.validity_period,
      }));
      
      setCertificates(transformedData);
    } catch (error) {
      console.error('Error fetching certificate data:', error.response?.data || error.message);
      throw error;
    }
  };

  const fetchResidents = async () => {
    try {
      const token = getAuthToken();
      if (!token) {
        throw new Error('No authentication token available');
      }
      
      const config = { 
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        } 
      };
      
      // Updated endpoint to match your backend route
      const response = await axios.get('http://localhost:5000/residents', config);
      
      console.log('Residents data:', response.data);
      
      setResidents(response.data);
    } catch (error) {
      console.error('Error fetching residents:', error.response?.data || error.message);
      throw error;
    }
  };

  const filterDataByDateAndResident = (data) => {
    let filteredData = data;

    if (monthFilter !== 'all') {
      filteredData = filteredData.filter((item) => {
        const itemMonth = new Date(item.date_issued).getMonth() + 1;
        return itemMonth === parseInt(monthFilter);
      });
    }

    if (yearFilter !== 'all') {
      filteredData = filteredData.filter((item) => {
        const itemYear = new Date(item.date_issued).getFullYear();
        return itemYear === parseInt(yearFilter);
      });
    }

    if (selectedResident) {
      filteredData = filteredData.filter(
        (item) => item.resident_id === selectedResident.resident_id
      );
    }

    return filteredData;
  };

  const generateReportData = (certificateType) => {
    const filteredCertificates = filterDataByDateAndResident(
      certificates
    ).filter((cert) => cert.certificate_type === certificateType);

    const counts = {};
    filteredCertificates.forEach((item) => {
      const reason = item.reason || 'Not specified';
      counts[reason] = (counts[reason] || 0) + 1;
    });

    return Object.keys(counts).map((reason) => ({
      name: reason,
      value: counts[reason],
    }));
  };

  const certificateTypes = [
    {
      title: 'Barangay Indigency',
      type: 'Barangay Indigency',
      chartType: 'pie',
      color: '#E9762B',
    },
    {
      title: 'Barangay Clearance',
      type: 'Barangay Clearance',
      chartType: 'bar',
      color: '#41644A',
    },
    {
      title: 'Business Clearance',
      type: 'Business Clearance',
      chartType: 'pie',
      color: '#0D4715',
    },
    {
      title: 'Certificate of Residency',
      type: 'Certificate of Residency',
      chartType: 'bar',
      color: '#E9762B',
    },
    {
      title: 'Permit to Travel',
      type: 'Permit to Travel',
      chartType: 'pie',
      color: '#41644A',
    },
    {
      title: 'Oath of Undertaking',
      type: 'Oath of Undertaking Job Seeker',
      chartType: 'bar',
      color: '#0D4715',
    },
    {
      title: 'Cash Assistance',
      type: 'Cash Assistance',
      chartType: 'area',
      color: '#E9762B',
    },
    {
      title: 'Financial Assistance',
      type: 'Financial Assistance',
      chartType: 'area',
      color: '#41644A',
    },
    {
      title: 'BHERT Positive',
      type: 'BHERT Certificate Positive',
      chartType: 'bar',
      color: '#0D4715',
    },
    {
      title: 'BHERT Normal',
      type: 'BHERT Certificate Normal',
      chartType: 'bar',
      color: '#E9762B',
    },
    {
      title: 'Certificate of Action',
      type: 'Certificate of Action',
      chartType: 'pie',
      color: '#41644A',
    },
    {
      title: 'Cohabitation',
      type: 'Cohabitation',
      chartType: 'bar',
      color: '#0D4715',
    },
    {
      title: 'Solo Parent',
      type: 'Solo Parent',
      chartType: 'area',
      color: '#E9762B',
    },
  ];

  const years = Array.from(
    new Set(
      certificates.map((item) => new Date(item.date_issued).getFullYear())
    )
  );
  if (!years.includes(currentYear)) years.push(currentYear);

  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  const renderChart = (chartType, data, color) => {
    if (data.length === 0) {
      return (
        <Box
          sx={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            color: 'text.secondary',
          }}
        >
          <Typography variant="h6" gutterBottom color="text.secondary">
            No Data Available
          </Typography>
          <Typography variant="body2" color="text.secondary">
            No requests found for this certificate type
          </Typography>
        </Box>
      );
    }

    switch (chartType) {
      case 'pie':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={70}
                label
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
            </PieChart>
          </ResponsiveContainer>
        );

      case 'bar':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="value" fill={color} radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );

      case 'area':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="value"
                stroke={color}
                fill={color}
                fillOpacity={0.6}
              />
            </AreaChart>
          </ResponsiveContainer>
        );

      default:
        return null;
    }
  };

  const hasAnyCertificates =
    selectedResident && filterDataByDateAndResident(certificates).length > 0;

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          flexDirection: 'column',
          gap: 2
        }}
      >
        <CircularProgress />
        <Typography variant="body1" color="text.secondary">
          Loading reports data...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert 
          severity="error" 
          action={
            <Button 
              color="inherit" 
              size="small" 
              onClick={() => window.location.reload()}
            >
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        minHeight: '100vh',
      }}
    >
      <Box
        sx={{
          p: { xs: 2, md: 3 },
          minHeight: '120px',
          background: 'linear-gradient(135deg, #41644A 0%, #0D4715 100%)',
          color: 'white',
          borderRadius: 3,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          mb: 4,
        }}
      >
        <Avatar
          sx={{
            bgcolor: '#F1F0E9',
            color: '#0D4715',
            width: 56,
            height: 56,
          }}
        >
          <ReportSharp sx={{ fontSize: 32 }} />
        </Avatar>

        <Box>
          <Typography
            variant="h4"
            fontWeight={700}
            sx={{ lineHeight: 1.2, fontSize: { xs: 24, sm: 28, md: 32 } }}
          >
            Reports
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            Overview of certificate requests and resident activity
          </Typography>
        </Box>
      </Box>

      {/* Filters Card */}
      <Paper
        sx={{
          p: { xs: 2, md: 3 },
          mb: 3,
          borderRadius: 3,
          border: '1px solid #e0e0e0',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          background:
            'linear-gradient(135deg, #ffffff 0%, rgba(241,240,233,0.3) 100%)',
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
            borderColor: '#41644A',
          },
        }}
      >
        <Grid container spacing={2} alignItems="center">
          <Grid item xs="auto" sx={{ minWidth: 130 }}>
            <FormControl fullWidth sx={{ minHeight: 60 }}>
              <InputLabel>Month</InputLabel>
              <Select
                value={monthFilter}
                onChange={(e) => setMonthFilter(e.target.value)}
                label="Month"
                sx={{
                  borderRadius: 2,
                  height: 56,
                  transition: 'all 0.3s ease',
                  width: '100%',
                  '& .MuiSelect-select': {
                    display: 'flex',
                    alignItems: 'center',
                    height: '100%',
                  },
                  '&:hover': {
                    backgroundColor: 'rgba(65,100,74,0.04)',
                    borderColor: '#41644A',
                    boxShadow: '0 0 0 2px rgba(65,100,74,0.2)',
                  },
                  '&.Mui-focused': {
                    borderColor: '#41644A',
                    boxShadow: '0 0 0 2px rgba(65,100,74,0.2)',
                  },
                }}
              >
                <MenuItem value="all">All Months</MenuItem>
                {months.map((month, i) => (
                  <MenuItem key={i + 1} value={i + 1}>
                    {month}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs="auto" sx={{ minWidth: 110 }}>
            <FormControl fullWidth sx={{ minHeight: 60 }}>
              <InputLabel>Year</InputLabel>
              <Select
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                label="Year"
                sx={{
                  borderRadius: 2,
                  height: 56,
                  transition: 'all 0.3s ease',
                  width: '100%',
                  '& .MuiSelect-select': {
                    display: 'flex',
                    alignItems: 'center',
                    height: '100%',
                  },
                  '&:hover': {
                    backgroundColor: 'rgba(65,100,74,0.04)',
                    borderColor: '#41644A',
                    boxShadow: '0 0 0 2px rgba(65,100,74,0.2)',
                  },
                  '&.Mui-focused': {
                    borderColor: '#41644A',
                    boxShadow: '0 0 0 2px rgba(65,100,74,0.2)',
                  },
                }}
              >
                <MenuItem value="all">All Years</MenuItem>
                {years
                  .sort((a, b) => b - a)
                  .map((year) => (
                    <MenuItem key={year} value={year}>
                      {year}
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs>
            <Autocomplete
              fullWidth
              options={residents}
              getOptionLabel={(option) => option.full_name}
              value={selectedResident}
              onChange={(event, newValue) => setSelectedResident(newValue)}
              sx={{ minHeight: 60, width: '100%' }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Search by Resident Name"
                  InputProps={{
                    ...params.InputProps,
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      height: 56,
                      width: 250,
                      transition: 'all 0.3s ease',
                      '& .MuiAutocomplete-input': { padding: '12px 8px' },
                      '&:hover': {
                        backgroundColor: 'rgba(65,100,74,0.04)',
                        borderColor: '#41644A',
                        boxShadow: '0 0 0 2px rgba(65,100,74,0.2)',
                      },
                      '&.Mui-focused': {
                        borderColor: '#41644A',
                        boxShadow: '0 0 0 2px rgba(65,100,74,0.2)',
                      },
                    },
                  }}
                />
              )}
              renderTags={(value, getTagProps) =>
                value.map((option, index) => (
                  <Chip
                    variant="outlined"
                    label={option.full_name}
                    {...getTagProps({ index })}
                    sx={{
                      backgroundColor: '#41644A',
                      color: 'white',
                      fontWeight: 'bold',
                      '& .MuiChip-deleteIcon': { color: 'white' },
                    }}
                  />
                ))
              }
            />
          </Grid>

          <Grid
            item
            xs="auto"
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: { xs: 'flex-start', md: 'flex-end' },
            }}
          >
            <Button
              variant="contained"
              color="success"
              onClick={() => {
                setMonthFilter('all');
                setYearFilter('all');
                setSelectedResident(null);
              }}
              sx={{
                height: 56,
                borderRadius: 2,
                fontWeight: 'bold',
                px: 3,
                textTransform: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              Reset Filters
            </Button>

             
            {/* NEW: Print Button */}
            <Button
              variant="contained"
              startIcon={<PrintIcon />}
              onClick={handlePrintReport}
              sx={{
                height: 56,
                borderRadius: 2,
                fontWeight: 'bold',
                px: 3,
                textTransform: 'none',
                whiteSpace: 'nowrap',
                ml: 1,
                backgroundColor: '#E9762B',
                '&:hover': {
                  backgroundColor: '#d4681f',
                },
              }}
            >
              Print Report
            </Button>
            
          </Grid>
        </Grid>
      </Paper>

      {/* Certificate Cards Grid */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(1, 1fr)',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
            lg: 'repeat(4, 1fr)',
          },
          gap: 2,
        }}
      >
        {certificateTypes.map((cert, index) => {
          const data = generateReportData(cert.type);
          const total = data.reduce((sum, item) => sum + item.value, 0);
          const filteredData = filterDataByDateAndResident(certificates).filter(
            (c) => c.certificate_type === cert.type
          );

          if (selectedResident && filteredData.length === 0) return null;

          return (
            <Paper
              key={index}
              sx={{
                height: 380,
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 2,
                overflow: 'hidden',
                backgroundColor: '#ffffff',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                border: '1px solid #e0e0e0',
                width: '100%',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
                },
              }}
            >
              <Box
                sx={{
                  p: 2,
                  backgroundColor: '#41644A',
                  color: 'white',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 0.5,
                }}
              >
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 'bold',
                    fontSize: '1rem',
                    lineHeight: 1.2,
                  }}
                >
                  {cert.title}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    opacity: 0.95,
                    fontSize: '0.75rem',
                  }}
                >
                  Total Requests
                </Typography>
              </Box>

              <Box
                sx={{
                  py: 2,
                  px: 2,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '1px solid #e0e0e0',
                }}
              >
                <Typography variant="body2" sx={{ color: '#41644A' }}>
                  {total} requests
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    color: '#41644A',
                    fontWeight: 'bold',
                  }}
                >
                  {total}
                </Typography>
              </Box>

              <Box sx={{ p: 2.5, flexGrow: 1 }}>
                {renderChart(cert.chartType, data, '#41644A')}
              </Box>
            </Paper>
          );
        })}
      </Box>

      {selectedResident && !hasAnyCertificates && (
        <Paper
          sx={{
            p: 4,
            mt: 3,
            textAlign: 'center',
            borderRadius: 3,
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            background:
              'linear-gradient(135deg, #ffffff 0%, rgba(241,240,233,0.3) 100%)',
          }}
        >
          <Typography
            variant="h6"
            sx={{ color: '#0D4715', fontWeight: 'bold' }}
          >
            No certificates found for {selectedResident.full_name} in selected
            period
          </Typography>
        </Paper>
      )}
    </Box>
  );
};

export default Reports;