import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Chip,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  LinearProgress,
  IconButton,
  Badge,
  Avatar,
  Divider,
  Menu,
  MenuItem,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  useTheme,
  alpha,
  MobileStepper,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
} from '@mui/material';
import {
  People as PeopleIcon,
  Assignment as AssignmentIcon,
  Home as HomeIcon,
  Add as AddIcon,
  Notifications as NotificationsIcon,
  CalendarToday as CalendarIcon,
  TrendingUp as TrendingUpIcon,
  LocalHospital as HealthIcon,
  LocationOn as LocationIcon,
  AccessTime as TimeIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
  Refresh as RefreshIcon,
  Campaign as CampaignIcon,
  ArrowBack as ArrowBackIcon,
  ArrowForward as ArrowForwardIcon,
  Person as PersonIcon,
  FilePresent as DocumentIcon,
  EventNote as EventIcon,
  Assessment as AssessmentIcon,
  MoreVert as MoreVertIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Download as DownloadIcon,
  Print as PrintIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  Announcement as AnnouncementIcon,
  Description as DescriptionIcon,
  AccessibilityNew as AccessibilityNewIcon,
  Groups as GroupsIcon,
  TrendingDown as TrendingDownIcon,
} from '@mui/icons-material';
import { Pause, PlayArrow } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const BarangayDashboard = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [activeTab, setActiveTab] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);
  const [activeStep, setActiveStep] = useState(0);
  const open = Boolean(anchorEl);
  const [demoStep, setDemoStep] = useState(0);
  

  // --- NEW STATE FOR DASHBOARD STATS ---
  const [stats, setStats] = useState({
    residents: { count: 0, change: { value: 0, type: 'neutral' } },
    households: { count: 0, change: { value: 0, type: 'neutral' } },
    certificates: { count: 0, change: { value: 0, type: 'neutral' } },
    healthCheckups: { count: 0, change: { value: 0, type: 'neutral' } },
    demographics: {
      seniorCitizens: { count: 0, change: { value: 0, type: 'neutral' } },
      soloParents: { count: 0, change: { value: 0, type: 'neutral' } },
      youth: { count: 0, change: { value: 0, type: 'neutral' } },
    },
  });
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState(null);

  // --- STATE FOR MODALS ---
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [officialsModalOpen, setOfficialsModalOpen] = useState(false);
  const [announcementModalOpen, setAnnouncementModalOpen] = useState(false);
  const [eventDetailsModalOpen, setEventDetailsModalOpen] = useState(false);
  const [selectedDayEvents, setSelectedDayEvents] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  
  // --- STATE FOR DATA ---
  const [events, setEvents] = useState([]);
  const [officials, setOfficials] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  
  // --- STATE FOR FORMS ---
  const [eventForm, setEventForm] = useState({
    title: '',
    date: new Date(),
    time: '09:00',
    type: 'Community',
    location: 'Barangay Hall'
  });
  const [officialForm, setOfficialForm] = useState({
    name: '',
    position: ''
  });
  const [announcementForm, setAnnouncementForm] = useState({
    title: '',
    content: '',
    type: 'Notice',
    date: new Date()
  });
  
  // --- STATE FOR EDITING ---
  const [editingEvent, setEditingEvent] = useState(null);
  const [editingOfficial, setEditingOfficial] = useState(null);
  const [editingAnnouncement, setEditingAnnouncement] = useState(null);

  // --- DUMMY DATA (for other parts of the dashboard) ---
  const quickActions = [
    { id: 1, title: 'Add Resident', description: 'Register new resident', icon: <AddIcon />, color: '#41644A' },
    { id: 2, title: 'Issue Certificate', description: 'Create new certificate', icon: <AssignmentIcon />, color: '#E9762B' },
    { id: 3, title: 'Schedule Event', description: 'Plan community event', icon: <EventIcon />, color: '#41644A' },
    { id: 4, title: 'Announcement', description: 'Create announcement', icon: <CampaignIcon />, color: '#E9762B' },
    { id: 5, title: 'Barangay Officials ', description: 'Manage barangay officials', icon: <HealthIcon />, color: '#41644A' },
    { id: 6, title: 'Generate Reports', description: 'Create barangay reports', icon: <AssessmentIcon />, color: '#E9762B' },
  ];
  
  const missionVision = { 
    mission: 'To provide quality public service and promote transparency, accountability, and good governance for the welfare of our constituents.', 
    vision: 'To be a model barangay with empowered citizens, sustainable development, and progressive community.' 
  };
  
  const about = { 
    description: 'Barangay 145 is a vibrant community located in the heart of the city. With a population of over 2,800 residents, we are committed to providing excellent public services and fostering community development.', 
    history: 'Established in 1975, Barangay 145 has grown from a small residential area to a thriving community with various commercial establishments and public facilities.', 
    officials: [] 
  };
  
  

  // --- NEW: Component to display trends ---
  const TrendDisplay = ({ change }) => {
    if (change.type === 'neutral') {
      return <Typography variant="body2" color="#757575">No change from last month</Typography>;
    }
    const isIncrease = change.type === 'increase';
    const iconColor = isIncrease ? '#4CAF50' : '#F44336';
    const textColor = isIncrease ? '#2E7D32' : '#C62828';
    const IconComponent = isIncrease ? TrendingUpIcon : TrendingDownIcon;

    return (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <IconComponent sx={{ color: iconColor, mr: 1, fontSize: '1rem' }} />
        <Typography variant="body2" color={textColor}>
          {change.value}% from last month
        </Typography>
      </Box>
    );
  };


  // Add these helper functions inside your component, before the return statement
const getIconComponent = (iconName) => {
  switch(iconName) {
    case 'People': return <PeopleIcon />;
    case 'Assignment': return <AssignmentIcon />;
    case 'LocalHospital': return <HealthIcon />;
    case 'Campaign': return <CampaignIcon />;
    case 'EventNote': return <EventIcon />;
    default: return <InfoIcon />;
  }
};

const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const past = new Date(timestamp);
    const diffInSeconds = Math.floor((now - past) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
};

  

  // --- UPDATED: demographicStats array uses new state ---
  const demographicStats = [
    { label: 'Senior Citizens', value: stats.demographics.seniorCitizens.count, change: stats.demographics.seniorCitizens.change, icon: <PersonIcon />, color1: '#41644A', color2: '#0D4715' },
    { label: 'Solo Parents', value: stats.demographics.soloParents.count, change: stats.demographics.soloParents.change, icon: <PeopleIcon />, color1: '#E9762B', color2: '#d4681f' },
    { label: 'Youth', value: stats.demographics.youth.count, change: stats.demographics.youth.change, icon: <GroupsIcon />, color1: '#41644A', color2: '#0D4715' },
  ];

 // --- NEW: useEffect to fetch data ---
useEffect(() => {
  const fetchStats = async () => {
    try {
      setStatsLoading(true);
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/home/stats', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch dashboard stats');
      }

      const data = await response.json();
      setStats(data);
      setStatsError(null);
    } catch (error) {
      setStatsError('Failed to fetch dashboard stats');
      console.error(error);
    } finally {
      setStatsLoading(false); // This is the key line that was missing!
    }
  };

  // Call all the fetch functions
  fetchStats();
  fetchEvents();
  fetchOfficials();
  fetchAnnouncements();
  fetchRecentActivities();
}, []); // The empty dependency array ensures this runs only once on mount

  // --- FETCH FUNCTIONS ---
  const fetchEvents = async () => {
    console.log("Fetching events...");
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/events', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      console.log("Events response status:", response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log("Fetched events data:", data);
        setEvents(data);
        
        // FIX: Update the state variable instead of mutating the const
        const formattedEvents = data.map(event => ({
          id: event.id,
          title: event.title,
          date: new Date(event.date).toLocaleDateString(),
          time: event.time,
          type: event.type
        }));
        setUpcomingEvents(formattedEvents); // Use the state setter function
        console.log("Formatted upcoming events:", formattedEvents);
      } else {
          console.error("Failed to fetch events, status:", response.status);
      }
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };
  
  const fetchOfficials = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/officials', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      if (response.ok) {
        const data = await response.json();
        setOfficials(data);
        // FIX: No longer need to update the static 'about' object
        // The UI will now read directly from the 'officials' state
      }
    } catch (error) {
      console.error('Error fetching officials:', error);
    }
  };
  
  
  const fetchAnnouncements = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/announcements', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      if (response.ok) {
        const data = await response.json();
        setAnnouncements(data);
        // Update announcements with real data
      //  announcements.length = 0;
     //   announcements.push(...data.map(announcement => ({
       //   id: announcement.id,
       //   title: announcement.title,
       //   content: announcement.content,
       //   date: new Date(announcement.date).toLocaleDateString(),
       //   type: announcement.type
     //   })));
      }
    } catch (error) {
      console.error('Error fetching announcements:', error);
    }
  };

  const fetchRecentActivities = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch('http://localhost:5000/activity/recent', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    if (response.ok) {
      const data = await response.json();
      // Map the icon names from the DB to actual icon components
      const activitiesWithIcons = data.map(activity => ({
        ...activity,
        icon: getIconComponent(activity.icon_name), // Helper function needed
        time: formatTimeAgo(activity.time) // Helper function needed
      }));
      setRecentActivities(activitiesWithIcons);
    }
  } catch (error) {
    console.error('Error fetching recent activities:', error);
  }
  };

  
  // --- HANDLERS ---
  // Find this function and fix the typo
const handleQuickAction = (action) => {
  switch (action) {
    case 'Add Resident':
      navigate('/residents', { state: { openModal: true } });
      break;
    case 'Issue Certificate':
      navigate('/certification-action');
      break;
    case 'Schedule Event':
      setEventModalOpen(true);
      break;
    // FIX: The title in quickActions has a trailing space. We need to match it exactly.
    case 'Barangay Officials ': // <-- ADD A TRAILING SPACE HERE
      setOfficialsModalOpen(true);
      break;
    case 'Announcement':
      setAnnouncementModalOpen(true);
      break;
    case 'Generate Reports':
      navigate('/reports');
      break;
    default:
      console.log(`Action ${action} not implemented yet`);
  }
};
  
  // Event handlers
  const handleEventSubmit = async () => {
    try {
      const token = localStorage.getItem('token');
      const url = editingEvent 
        ? `http://localhost:5000/events/${editingEvent.id}`
        : 'http://localhost:5000/events';
      
      const method = editingEvent ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...eventForm,
          date: eventForm.date.toISOString().split('T')[0] // Format date as YYYY-MM-DD
        }),
      });
      
      if (response.ok) {
        fetchEvents();
        setEventForm({
          title: '',
          date: new Date(),
          time: '09:00',
          type: 'Community',
          location: 'Barangay Hall'
        });
        setEditingEvent(null);
        setEventModalOpen(false);
      }
    } catch (error) {
      console.error('Error saving event:', error);
    }
  };
  
  const handleDeleteEvent = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/events/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        fetchEvents();
      }
    } catch (error) {
      console.error('Error deleting event:', error);
    }
  };
  
  const handleEditEvent = (event) => {
    setEventForm({
      title: event.title,
      date: new Date(event.date),
      time: event.time,
      type: event.type,
      location: event.location || 'Barangay Hall'
    });
    setEditingEvent(event);
    setEventModalOpen(true);
  };
  
  // Officials handlers
  const handleOfficialSubmit = async () => {
    try {
      const token = localStorage.getItem('token');
      const url = editingOfficial 
        ? `http://localhost:5000/officials/${editingOfficial.id}`
        : 'http://localhost:5000/officials';
      
      const method = editingOfficial ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(officialForm),
      });
      
      if (response.ok) {
        fetchOfficials();
        setOfficialForm({ name: '', position: '' });
        setEditingOfficial(null);
        setOfficialsModalOpen(false);
      }
    } catch (error) {
      console.error('Error saving official:', error);
    }
  };
  
  const handleDeleteOfficial = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/officials/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        fetchOfficials();
      }
    } catch (error) {
      console.error('Error deleting official:', error);
    }
  };
  
  const handleEditOfficial = (official) => {
    setOfficialForm({
      name: official.name,
      position: official.position
    });
    setEditingOfficial(official);
    setOfficialsModalOpen(true);
  };
  
  // Announcement handlers
  const handleAnnouncementSubmit = async () => {
    try {
      const token = localStorage.getItem('token');
      const url = editingAnnouncement 
        ? `http://localhost:5000/announcements/${editingAnnouncement.id}`
        : 'http://localhost:5000/announcements';
      
      const method = editingAnnouncement ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...announcementForm,
          date: announcementForm.date.toISOString().split('T')[0] // Format date as YYYY-MM-DD
        }),
      });
      
      if (response.ok) {
        fetchAnnouncements();
        setAnnouncementForm({
          title: '',
          content: '',
          type: 'Notice',
          date: new Date()
        });
        setEditingAnnouncement(null);
        setAnnouncementModalOpen(false);
      }
    } catch (error) {
      console.error('Error saving announcement:', error);
    }
  };
  
  const handleDeleteAnnouncement = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/announcements/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        fetchAnnouncements();
      }
    } catch (error) {
      console.error('Error deleting announcement:', error);
    }
  };
  
  const handleEditAnnouncement = (announcement) => {
    setAnnouncementForm({
      title: announcement.title,
      content: announcement.content,
      type: announcement.type,
      date: new Date(announcement.date)
    });
    setEditingAnnouncement(announcement);
    setAnnouncementModalOpen(true);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setDemoStep((prev) => (prev + 1) % demographicStats.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [demographicStats.length]);

  // ... (keep all other existing handler functions)
  const handleNext = () => { setActiveStep((prevActiveStep) => (prevActiveStep + 1) % 3); };
  const handleBack = () => { setActiveStep((prevActiveStep) => (prevActiveStep - 1 + 3) % 3); };
  const handleMenuClick = (event) => { setAnchorEl(event.currentTarget); };
  const handleMenuClose = () => { setAnchorEl(null); };
  const handleTabChange = (event, newValue) => { setActiveTab(newValue); };
  const handlePrevMonth = () => { setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)); };
  const handleNextMonth = () => { setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)); };
  const getDaysInMonth = (date) => { return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate(); };
  const getFirstDayOfMonth = (date) => { return new Date(date.getFullYear(), date.getMonth(), 1).getDay(); };
  
  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDayOfMonth = getFirstDayOfMonth(currentMonth);
    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(
        <Box
          key={`empty-${i}`}
          sx={{
            minHeight: 40,
            borderRight: '1px solid rgba(0,0,0,0.1)',
            borderBottom: '1px solid rgba(0,0,0,0.1)',
            backgroundColor: '#fafafa',
            '&:nth-of-type(7n)': {
              borderRight: 'none',
            },
          }}
        />
      );
    }

    // Add cells for each day of the month
    for (let day = 1; day <= daysInMonth; day++) {
      // Check if there's an event on this day
      const dayEvents = events.filter(event => {
        const eventDate = new Date(event.date);
        return eventDate.getDate() === day && 
               eventDate.getMonth() === currentMonth.getMonth() && 
               eventDate.getFullYear() === currentMonth.getFullYear();
      });
      
      const hasEvent = dayEvents.length > 0;
      const isToday =
        new Date().getDate() === day &&
        new Date().getMonth() === currentMonth.getMonth() &&
        new Date().getFullYear() === currentMonth.getFullYear();

      days.push(
        <Box
          key={day}
          sx={{
            minHeight: 40,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'flex-start',
            p: 0.5,
            borderRight: '1px solid rgba(0,0,0,0.1)',
            borderBottom: '1px solid rgba(0,0,0,0.1)',
            backgroundColor: isToday ? alpha('#E9762B', 0.15) : '#FFFFFF',
            cursor: hasEvent ? 'pointer' : 'default',
            position: 'relative',
            '&:hover': {
              backgroundColor: isToday
                ? alpha('#E9762B', 0.25)
                : alpha('#41644A', 0.05),
            },
            '&:nth-of-type(7n)': {
              borderRight: 'none',
            },
          }}
          onClick={() => {
  if (hasEvent) {
    setSelectedDayEvents(dayEvents); // Set the events for the modal
    setEventDetailsModalOpen(true); // Open the modal
  }
}}
        >
          <Typography
            variant="caption"
            sx={{
              fontSize: '0.75rem',
              fontWeight: isToday ? 'bold' : 'normal',
              color: isToday ? '#E9762B' : '#0D4715',
              lineHeight: 1.2,
            }}
          >
            {day}
          </Typography>
          {hasEvent && (
            <Box
              sx={{
                width: 5,
                height: 5,
                borderRadius: '50%',
                backgroundColor: '#E9762B',
                position: 'absolute',
                bottom: 4,
                right: 4,
              }}
            />
          )}
        </Box>
      );
    }

    return days;
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#F1F0E9' }}>
      {/* Header */}
      <Box sx={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 20px rgba(65, 100, 74, 0.15)', zIndex: 100, position: 'sticky', top: 0, borderBottom: '1px solid rgba(0, 0, 0, 0.05)' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', px: { xs: 3, md: 4 }, py: 2.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
            <Avatar sx={{ width: 56, height: 56, backgroundColor: '#41644A', border: '3px solid #F1F8E9', boxShadow: '0 2px 8px rgba(65, 100, 74, 0.2)' }}><PersonIcon sx={{ fontSize: 32 }} /></Avatar>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700, color: '#1B5E20', letterSpacing: '-0.5px', lineHeight: 1.2 }}>Welcome back, Secretary</Typography>
              <Typography variant="body2" sx={{ color: '#558B2F', fontWeight: 500, mt: 0.5 }}>Barangay 145 Management System</Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Main Content */}
      <Box sx={{ flexGrow: 1, p: 2, overflow: 'auto' }}>
        {activeTab === 0 && (
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
            {/* Left Content */}
            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, minHeight: 0 }}>
              {/* --- UPDATED: Stats Cards Section --- */}
              <Grid item xs={1} sx={{ display: 'flex', gap: 2 }}>
                {statsLoading ? (
                  // Loading skeleton
                  [1, 2, 3, 4, 5].map((i) => (
                    <Grid item xs={1} key={i} sx={{ display: 'flex' }}>
                      <Card sx={{ borderRadius: 2, boxShadow: '0 4px 8px rgba(0,0,0,0.05)', height: '100%', width: '100%' }}>
                        <Box sx={{ p: 2, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <CircularProgress />
                        </Box>
                      </Card>
                    </Grid>
                  ))
                ) : statsError ? (
                  // Error state
                  <Box sx={{ p: 2, width: '100%' }}>
                    <Typography color="error">{statsError}</Typography>
                    <Button variant="outlined" onClick={() => window.location.reload()}>Retry</Button>
                  </Box>
                ) : (
                  // Data loaded
                  <>
                    {/* Card 1: Residents */}
                    <Grid item xs={1} sx={{ display: 'flex' }}>
                      <Card sx={{ borderRadius: 2, boxShadow: '0 4px 8px rgba(0,0,0,0.05)', overflow: 'hidden', height: '100%', width: '100%', transition: 'transform 0.4s ease, box-shadow 0.4s ease', '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 15px 30px rgba(233, 118, 43, 0.4)' } }}>
                        <Box sx={{ p: 2, background: 'linear-gradient(135deg, #41644A 0%, #0D4715 100%)', color: '#FFFFFF' }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>{stats.residents.count}</Typography>
                            <Avatar sx={{ backgroundColor: 'rgba(255,255,255,0.2)' }}><PeopleIcon /></Avatar>
                          </Box>
                          <Typography variant="body2" sx={{ mt: 1 }}>Total Residents</Typography>
                        </Box>
                        <Box sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
                          <TrendDisplay change={stats.residents.change} />
                        </Box>
                      </Card>
                    </Grid>
                    {/* Card 2: Certificates */}
                    <Grid item xs={1} sx={{ display: 'flex' }}>
                      <Card sx={{ borderRadius: 2, boxShadow: '0 4px 8px rgba(0,0,0,0.05)', overflow: 'hidden', height: '100%', width: '100%', transition: 'transform 0.4s ease, box-shadow 0.4s ease', '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 15px 30px rgba(233, 118, 43, 0.4)' } }}>
                        <Box sx={{ p: 2, background: 'linear-gradient(135deg, #41644A 0%, #0D4715 100%)', color: '#FFFFFF' }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>{stats.certificates.count}</Typography>
                            <Avatar sx={{ backgroundColor: 'rgba(255,255,255,0.2)' }}><AssignmentIcon /></Avatar>
                          </Box>
                          <Typography variant="body2" sx={{ mt: 1 }}>Certificates Issued</Typography>
                        </Box>
                        <Box sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
                          <TrendDisplay change={stats.certificates.change} />
                        </Box>
                      </Card>
                    </Grid>
                    {/* Card 3: Households */}
                    <Grid item xs={1} sx={{ display: 'flex' }}>
                      <Card sx={{ borderRadius: 2, boxShadow: '0 4px 8px rgba(0,0,0,0.05)', overflow: 'hidden', height: '100%', width: '100%', transition: 'transform 0.4s ease, box-shadow 0.4s ease', '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 15px 30px rgba(233, 118, 43, 0.4)' } }}>
                        <Box sx={{ p: 2, background: 'linear-gradient(135deg, #41644A 0%, #0D4715 100%)', color: '#FFFFFF' }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>{stats.households.count}</Typography>
                            <Avatar sx={{ backgroundColor: 'rgba(255,255,255,0.2)' }}><HomeIcon /></Avatar>
                          </Box>
                          <Typography variant="body2" sx={{ mt: 1 }}>Total Households</Typography>
                        </Box>
                        <Box sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
                          <TrendDisplay change={stats.households.change} />
                        </Box>
                      </Card>
                    </Grid>
                    {/* Card 4: Health Checkups */}
                    <Grid item xs={1} sx={{ display: 'flex' }}>
                      <Card sx={{ borderRadius: 2, boxShadow: '0 4px 8px rgba(0,0,0,0.05)', overflow: 'hidden', height: '100%', width: '100%', transition: 'transform 0.4s ease, box-shadow 0.4s ease', '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 15px 30px rgba(233, 118, 43, 0.4)' } }}>
                        <Box sx={{ p: 2, background: 'linear-gradient(135deg, #41644A 0%, #0D4715 100%)', color: '#FFFFFF' }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>{stats.healthCheckups.count}</Typography>
                            <Avatar sx={{ backgroundColor: 'rgba(255,255,255,0.2)' }}><HealthIcon /></Avatar>
                          </Box>
                          <Typography variant="body2" sx={{ mt: 1 }}>Health Checkups</Typography>
                        </Box>
                        <Box sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
                          <TrendDisplay change={stats.healthCheckups.change} />
                        </Box>
                      </Card>
                    </Grid>
                    {/* Card 5: Demographic */}
                    <Grid item xs={1} sx={{ display: 'flex' }}>
                      <Card sx={{ borderRadius: 2, boxShadow: '0 4px 8px rgba(0,0,0,0.05)', overflow: 'hidden', height: '100%', width: '100%', transition: 'transform 0.4s ease, box-shadow 0.4s ease', '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 15px 30px rgba(233, 118, 43, 0.4)' } }}>
                        <Box sx={{ p: 2, background: 'linear-gradient(135deg, #41644A 0%, #0D4715 100%)', color: '#fff' }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="h4" fontWeight="bold">{demographicStats[demoStep].value}</Typography>
                            <Avatar sx={{ backgroundColor: 'rgba(255,255,255,0.2)' }}>{demographicStats[demoStep].icon}</Avatar>
                          </Box>
                          <Typography variant="body2" sx={{ mt: 1 }}>{demographicStats[demoStep].label}</Typography>
                        </Box>
                        <Box sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
                          <TrendDisplay change={demographicStats[demoStep].change} />
                        </Box>
                      </Card>
                    </Grid>
                  </>
                )}
              </Grid>

              {/* Carousel for Announcements and About/Mission/Vision */}
              <Card
                sx={{
                  borderRadius: 2,
                  boxShadow: '0 10px 25px rgba(233, 118, 43, 0.4)',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '600px',
                  overflow: 'hidden',
                }}
              >
                <Box
                  sx={{
                    p: 3,
                    borderBottom: '1px solid rgba(0,0,0,0.05)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexShrink: 0,
                    background:
                      'linear-gradient(135deg, #41644A 0%, #0D4715 100%)',
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 'bold',
                      color: '#FFFFFF',
                      fontSize: '1.25rem',
                    }}
                  >
                    {activeStep === 0
                      ? 'Announcements'
                      : activeStep === 1
                      ? 'Mission & Vision'
                      : 'About Barangay 145'}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
                    <IconButton
                      size="small"
                      onClick={handleBack}
                      sx={{
                        color: '#FFFFFF',
                        '&:hover': {
                          backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        },
                      }}
                    >
                      <KeyboardArrowLeft />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={handleNext}
                      sx={{
                        color: '#FFFFFF',
                        '&:hover': {
                          backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        },
                      }}
                    >
                      <KeyboardArrowRight />
                    </IconButton>
                  </Box>
                </Box>
                <Box
                  sx={{
                    p: 1.5,
                    flex: 1,
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      overflow: 'hidden',
                      width: '100%',
                      height: '100%',
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        transition:
                          'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                        transform: `translateX(-${activeStep * 100}%)`,
                        width: '100%',
                        height: '100%',
                      }}
                    >
                      {/* Announcements Slide */}
                      <Box
                        sx={{
                          minWidth: '100%',
                          px: 0.5,
                          height: '100%',
                          overflow: 'auto',
                        }}
                      >
                        <List dense sx={{ py: 0 }}>
                          {announcements.map((announcement) => (
                            <ListItem
                              key={announcement.id}
                              sx={{
                                mb: 0.75,
                                p: 1.25,
                                borderRadius: 1.5,
                                backgroundColor: 'rgba(65, 100, 74, 0.05)',
                                '&:last-child': { mb: 0 },
                              }}
                            >
                              <ListItemIcon sx={{ minWidth: 40 }}>
                                <Avatar sx={{ backgroundColor: '#41644A' }}>
                                  <AnnouncementIcon />
                                </Avatar>
                              </ListItemIcon>
                              <ListItemText
                                primary={announcement.title}
                                secondary={
                                  <Box>
                                    <Typography
                                      variant="body2"
                                      color="#41644A"
                                      sx={{ mb: 1 }}
                                    >
                                      {announcement.content}
                                    </Typography>
                                    <Box
                                      sx={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                      }}
                                    >
                                      <Chip
                                        label={announcement.type}
                                        size="small"
                                        sx={{
                                          backgroundColor: '#E9762B',
                                          color: '#FFFFFF',
                                        }}
                                      />
                                      <Typography
                                        variant="caption"
                                        color="#0D4715"
                                      >
                                        {announcement.date}
                                      </Typography>
                                    </Box>
                                  </Box>
                                }
                                primaryTypographyProps={{
                                  variant: 'h6',
                                  fontWeight: 'bold',
                                  color: '#0D4715',
                                }}
                                secondaryTypographyProps={{
                                  component: 'div',
                                }}
                              />
                            </ListItem>
                          ))}
                        </List>
                      </Box>

                      {/* Mission & Vision Slide */}
                      <Box
                        sx={{
                          minWidth: '100%',
                          px: 0.5,
                          height: '100%',
                          overflow: 'auto',
                        }}
                      >
                        {/* SINGLE BOX SPLIT INTO 2 */}
                        <Box
                          sx={{
                            display: 'flex',
                            flexDirection: 'row', // 🔴 THIS IS THE KEY
                            height: '100%',
                            borderRadius: 2,
                            overflow: 'hidden',
                            backgroundColor: 'rgba(65, 100, 74, 0.05)',
                          }}
                        >
                          {/* LEFT — MISSION */}
                          <Box
                            sx={{
                              flex: 1, // 50%
                              p: 2,
                              borderRight: '1px solid rgba(0,0,0,0.08)',
                              display: 'flex',
                              flexDirection: 'column',
                            }}
                          >
                            <Typography
                              variant="h6"
                              sx={{
                                fontWeight: 'bold',
                                color: '#0D4715',
                                mb: 1,
                                display: 'flex',
                                alignItems: 'center',
                              }}
                            >
                              <Avatar
                                sx={{
                                  width: 32,
                                  height: 32,
                                  mr: 1,
                                  backgroundColor: '#41644A',
                                }}
                              >
                                <DescriptionIcon />
                              </Avatar>
                              Mission
                            </Typography>

                            <Typography
                              variant="body2"
                              sx={{ color: '#41644A', lineHeight: 1.6 }}
                            >
                              {missionVision.mission}
                            </Typography>
                          </Box>

                          {/* RIGHT — VISION */}
                          <Box
                            sx={{
                              flex: 1, // 50%
                              p: 2,
                              display: 'flex',
                              flexDirection: 'column',
                              backgroundColor: 'rgba(233, 118, 43, 0.05)',
                            }}
                          >
                            <Typography
                              variant="h6"
                              sx={{
                                fontWeight: 'bold',
                                color: '#0D4715',
                                mb: 1,
                                display: 'flex',
                                alignItems: 'center',
                              }}
                            >
                              <Avatar
                                sx={{
                                  width: 32,
                                  height: 32,
                                  mr: 1,
                                  backgroundColor: '#E9762B',
                                }}
                              >
                                <InfoIcon />
                              </Avatar>
                              Vision
                            </Typography>

                            <Typography
                              variant="body2"
                              sx={{ color: '#41644A', lineHeight: 1.6 }}
                            >
                              {missionVision.vision}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>

                      {/* About Slide */}
                      <Box sx={{ minWidth: '100%', px: 1 }}>
                        <Grid container spacing={2} sx={{ height: '100%' }}>
                          <Grid item xs={12} md={6}>
                            <Box
                              sx={{
                                p: 2,
                                borderRadius: 2,
                                backgroundColor: 'rgba(65, 100, 74, 0.05)',
                                height: '100%',
                              }}
                            >
                              <Typography
                                variant="h6"
                                sx={{
                                  fontWeight: 'bold',
                                  color: '#0D4715',
                                  mb: 2,
                                  display: 'flex',
                                  alignItems: 'center',
                                }}
                              >
                                <Avatar
                                  sx={{
                                    width: 32,
                                    height: 32,
                                    mr: 1,
                                    backgroundColor: '#41644A',
                                  }}
                                >
                                  <LocationIcon />
                                </Avatar>
                                About Barangay 145
                              </Typography>
                              <Typography
                                variant="body2"
                                color="#41644A"
                                sx={{ lineHeight: 1.6, mb: 2 }}
                              >
                                {about.description}
                              </Typography>
                              <Typography
                                variant="body2"
                                color="#41644A"
                                sx={{ lineHeight: 1.6 }}
                              >
                                {about.history}
                              </Typography>
                            </Box>
                          </Grid>

                         {/* --- MODIFIED SECTION: BARANGAY OFFICIALS HORIZONTAL --- */}
                          <Grid item xs={12} md={6}>
                            <Box
                              sx={{
                                p: 2,
                                borderRadius: 2,
                                backgroundColor: 'rgba(233, 118, 43, 0.05)',
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                              }}
                            >
                              <Typography
                                variant="h6"
                                sx={{
                                  fontWeight: 'bold',
                                  color: '#0D4715',
                                  mb: 2,
                                  display: 'flex',
                                  alignItems: 'center',
                                }}
                              >
                                <Avatar
                                  sx={{
                                    width: 32,
                                    height: 32,
                                    mr: 1,
                                    backgroundColor: '#E9762B',
                                  }}
                                >
                                  <PeopleIcon />
                                </Avatar>
                                Barangay Officials
                              </Typography>

                              {/* Horizontal Scroll Container */}
                              <Box
                                sx={{
                                  display: 'flex',
                                  flexDirection: 'row',
                                  overflowX: 'auto',
                                  gap: 2,
                                  pb: 1, // Space for scrollbar
                                  // Custom Scrollbar Styling
                                  '&::-webkit-scrollbar': { height: 6 },
                                  '&::-webkit-scrollbar-thumb': {
                                    backgroundColor: '#E9762B',
                                    borderRadius: 10,
                                  },
                                }}
                              >
                                {/* FIX: Changed from 'about.officials' to 'officials' state variable */}
                                {officials.map((official, index) => (
                                  <Box
                                    key={official.id} // FIX: Use official.id for a more stable key
                                    sx={{
                                      minWidth: '140px', // Ensures items don't shrink
                                      flexShrink: 0,
                                      display: 'flex',
                                      flexDirection: 'column',
                                      alignItems: 'center',
                                      textAlign: 'center',
                                      p: 1.5,
                                      borderRadius: 2,
                                      backgroundColor: 'rgba(255,255,255, 0.4)',
                                      border:
                                        '1px solid rgba(233, 118, 43, 0.2)',
                                    }}
                                  >
                                    <Avatar
                                      sx={{
                                        width: 50,
                                        height: 50,
                                        mb: 1,
                                        bgcolor: '#E9762B',
                                        color: 'white',
                                      }}
                                    >
                                      {official.name.charAt(0)}
                                    </Avatar>
                                    <Typography
                                      variant="body2"
                                      sx={{
                                        fontWeight: 'bold',
                                        color: '#0D4715',
                                        fontSize: '0.85rem',
                                        mb: 0.25,
                                      }}
                                    >
                                      {official.name}
                                    </Typography>
                                    <Typography
                                      variant="caption"
                                      sx={{
                                        color: '#41644A',
                                        fontSize: '0.75rem',
                                        fontWeight: 500,
                                      }}
                                    >
                                      {official.position}
                                    </Typography>
                                  </Box>
                                ))}
                              </Box>
                            </Box>
                          </Grid>
                          {/* --- END MODIFIED SECTION --- */}
                        </Grid>
                      </Box>
                    </Box>
                  </Box>
                  <MobileStepper
                    steps={3}
                    position="static"
                    activeStep={activeStep}
                    sx={{ backgroundColor: 'transparent', mt: 1 }}
                    nextButton={
                      <IconButton
                        size="small"
                        onClick={handleNext}
                        disabled={activeStep === 2}
                      >
                        <KeyboardArrowRight />
                      </IconButton>
                    }
                    backButton={
                      <IconButton
                        size="small"
                        onClick={handleBack}
                        disabled={activeStep === 0}
                      >
                        <KeyboardArrowLeft />
                      </IconButton>
                    }
                  />
                </Box>
              </Card>

              {/* Recent Activities */}
              <Card
                sx={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 3,
                  boxShadow: '0 2px 12px rgba(0,0,0,0.03)',
                  display: 'flex',
                  flexDirection: 'column', // Ensures the footer sits at the bottom
                  height: '280px',
                  mt: 'auto',
                  cursor: 'pointer',
                  transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                  mb: 2, // Added margin bottom to ensure shadow isn't clipped
                  '&:active': {
                    boxShadow: '0 8px 24px rgba(255, 140, 0, 0.4)',
                    transform: 'scale(0.99)',
                  },
                }}
              >
                <Box
                  sx={{
                    p: 2.5,
                    borderBottom: '1px solid rgba(0,0,0,0.06)',
                    flexShrink: 0,
                    background:
                      'linear-gradient(135deg, #41644A 0%, #0D4715 100%)',
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: '700',
                      color: '#ffffff',
                      fontSize: '1.1rem',
                    }}
                  >
                    Recent Activities
                  </Typography>
                </Box>

                {/* Scrollable Content Area */}
                <Box
                  sx={{
                    p: 2,
                    flex: 1, // Takes up remaining space
                    overflow: 'auto',
                    minHeight: 0, // Critical for flex scrolling
                    '&::-webkit-scrollbar': { width: '6px' },
                    '&::-webkit-scrollbar-track': {
                      backgroundColor: 'transparent',
                    },
                    '&::-webkit-scrollbar-thumb': {
                      backgroundColor: '#E0E0E0',
                      borderRadius: '10px',
                    },
                  }}
                >
                  <List>
                    {recentActivities.map((activity) => (
                      <ListItem
                        key={activity.id}
                        sx={{
                          px: 0,
                          py: 1.5,
                          borderBottom: '1px dashed rgba(0,0,0,0.05)',
                          '&:last-child': { borderBottom: 'none' },
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: 40 }}>
                          <Avatar
                            sx={{
                              width: 36,
                              height: 36,
                              backgroundColor: activity.color,
                              fontSize: '1rem',
                            }}
                          >
                            {activity.icon}
                          </Avatar>
                        </ListItemIcon>
                        <ListItemText
                          primary={activity.action}
                          secondary={
                            <Box>
                              <Typography
                                variant="body2"
                                sx={{ color: '#37474F', fontWeight: 500 }}
                              >
                                {activity.detail}
                              </Typography>
                              <Typography
                                variant="caption"
                                sx={{
                                  color: '#78909C',
                                  display: 'block',
                                  mt: 0.3,
                                }}
                              >
                                {activity.time}
                              </Typography>
                            </Box>
                          }
                          primaryTypographyProps={{
                            variant: 'body2',
                            fontWeight: 'bold',
                            color: '#1B5E20',
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              </Card>
            </Box>

            {/* Right Sidebar */}
            <Box
              sx={{
                width: 380,
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
              }}
            >
              {/* Quick Actions - Regular Buttons */}
              <Card
                sx={{
                  borderRadius: 2,
                  boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
                  flexShrink: 0,
                }}
              >
                <Box
                  sx={{
                    p: 2,
                    borderBottom: '1px solid rgba(0,0,0,0.05)',
                    background:
                      'linear-gradient(135deg, #41644A 0%, #0D4715 100%)',
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 'bold', color: '#ffffff' }}
                  >
                    Quick Actions
                  </Typography>
                </Box>
                <Box sx={{ p: 2.2 }}>
                  <Grid container spacing={2} justifyContent="center">
                    {quickActions.map((action) => (
                      <Grid item xs={12} sm={6} md={6} key={action.id}>
                        <Button
                          fullWidth
                          variant="outlined"
                          onClick={() => handleQuickAction(action.title)}
                          sx={{
                            p: 1.5,
                            flexDirection: 'column',
                            height: 90,
                            minHeight: 90,
                            maxHeight: 90,
                            minWidth: 160,
                            width: '100%',
                            borderColor: action.color,
                            color: action.color,
                            borderRadius: 2,
                            '&:hover': {
                              borderColor: action.color,
                              backgroundColor: alpha(action.color, 0.04),
                            },
                          }}
                        >
                          <Avatar
                            sx={{
                              mb: 0.75,
                              width: 32,
                              height: 32,
                              backgroundColor: alpha(action.color, 0.1),
                              color: action.color,
                            }}
                          >
                            {action.icon}
                          </Avatar>
                          <Typography
                            variant="caption"
                            sx={{
                              textAlign: 'center',
                              lineHeight: 1.2,
                              fontSize: '0.7rem',
                              fontWeight: 'medium',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              maxWidth: '100%',
                            }}
                          >
                            {action.title}
                          </Typography>
                        </Button>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </Card>

              {/* Calendar */}
              <Card
                sx={{
                  borderRadius: 2,
                  boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
                  flexShrink: 0,
                  overflow: 'hidden',
                  height: '370px', // Fixed height to match layout
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Calendar Header */}
                <Box
                  sx={{
                    p: 2,
                    borderBottom: '1px solid rgba(0,0,0,0.1)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: '#41644A',
                    color: '#FFFFFF',
                  }}
                >
                  <IconButton
                    size="small"
                    onClick={handlePrevMonth}
                    sx={{
                      color: '#FFFFFF',
                      '&:hover': { backgroundColor: 'rgba(255,255,255,0.2)' },
                    }}
                  >
                    <ArrowBackIcon fontSize="small" />
                  </IconButton>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 'bold',
                      textTransform: 'capitalize',
                    }}
                  >
                    {currentMonth.toLocaleDateString('en-US', {
                      month: 'long',
                      year: 'numeric',
                    })}
                  </Typography>
                  <IconButton
                    size="small"
                    onClick={handleNextMonth}
                    sx={{
                      color: '#FFFFFF',
                      '&:hover': { backgroundColor: 'rgba(255,255,255,0.2)' },
                    }}
                  >
                    <ArrowForwardIcon fontSize="small" />
                  </IconButton>
                </Box>

                {/* Calendar Body */}
                <Box sx={{ p: 1.5 }}>
                  {/* Day Headers */}
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(7, 1fr)',
                      gap: 0,
                      mb: 0.5,
                    }}
                  >
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
                      <Box
                        key={index}
                        sx={{
                          textAlign: 'center',
                          py: 1,
                          fontWeight: 'bold',
                          fontSize: '0.75rem',
                          color: '#41644A',
                          backgroundColor: 'rgba(65, 100, 74, 0.05)',
                        }}
                      >
                        {day}
                      </Box>
                    ))}
                  </Box>

                  {/* Calendar Days */}
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(7, 1fr)',
                      gap: 0,
                      border: '1px solid rgba(0,0,0,0.1)',
                      borderTop: 'none',
                    }}
                  >
                    {renderCalendarDays()}
                  </Box>
                </Box>
              </Card>

              {/* Upcoming Events - Separate Card */}
              <Card
                sx={{
                  borderRadius: 2,
                  boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '280px',
                }}
              >
                <Box
                  sx={{
                    p: 2,
                    borderBottom: '1px solid rgba(0,0,0,0.05)',
                    flexShrink: 0,
                    background:
                      'linear-gradient(135deg, #41644A 0%, #0D4715 100%)',
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 'bold', color: '#ffffff' }}
                  >
                    Upcoming Events
                  </Typography>
                </Box>
                <Box sx={{ p: 2, flex: 1, overflow: 'auto', minHeight: 0 }}>
                  <List dense sx={{ p: 0 }}>
                    {upcomingEvents.map((event) => (
                      <ListItem
                        key={event.id}
                        sx={{
                          py: 0.75,
                          px: 0,
                          borderRadius: 1,
                          mb: 0.5,
                          '&:hover': {
                            backgroundColor: 'rgba(65, 100, 74, 0.05)',
                          },
                        }}
                      >
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            backgroundColor: '#E9762B',
                            mr: 1.5,
                            flexShrink: 0,
                          }}
                        />
                        <ListItemText
                          primary={event.title}
                          secondary={`${event.date.split(',')[0]} - ${
                            event.time
                          }`}
                          primaryTypographyProps={{
                            variant: 'body2',
                            fontWeight: 'bold',
                            color: '#0D4715',
                            sx: { fontSize: '0.75rem' },
                          }}
                          secondaryTypographyProps={{
                            variant: 'caption',
                            color: '#41644A',
                            sx: { fontSize: '0.65rem' },
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              </Card>
            </Box>
          </Box>
        )}

        {activeTab === 1 && (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Card
                sx={{
                  borderRadius: 2,
                  boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
                }}
              >
                <Box
                  sx={{
                    p: 2,
                    borderBottom: '1px solid rgba(0,0,0,0.05)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 'bold', color: '#0D4715' }}
                  >
                    Residents Management
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    sx={{ backgroundColor: '#41644A' }}
                  >
                    Add New Resident
                  </Button>
                </Box>
                <Box sx={{ p: 2 }}>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>ID</TableCell>
                          <TableCell>Name</TableCell>
                          <TableCell>Address</TableCell>
                          <TableCell>Contact</TableCell>
                          <TableCell>Age</TableCell>
                          <TableCell>Gender</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell align="right">Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {[1, 2, 3, 4, 5].map((id) => (
                          <TableRow key={id} hover>
                            <TableCell>{1000 + id}</TableCell>
                            <TableCell>Resident Name {id}</TableCell>
                            <TableCell>
                              Zone {id}, Street {id * 2}
                            </TableCell>
                            <TableCell>0912345678{id}</TableCell>
                            <TableCell>{20 + id * 5}</TableCell>
                            <TableCell>
                              {id % 2 === 0 ? 'Male' : 'Female'}
                            </TableCell>
                            <TableCell>
                              <Chip
                                label="Active"
                                size="small"
                                color="success"
                              />
                            </TableCell>
                            <TableCell align="right">
                              <IconButton size="small">
                                <ViewIcon fontSize="small" />
                              </IconButton>
                              <IconButton size="small">
                                <EditIcon fontSize="small" />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              </Card>
            </Grid>
          </Grid>
        )}

        {activeTab === 2 && (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Card
                sx={{
                  borderRadius: 2,
                  boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
                }}
              >
                <Box
                  sx={{
                    p: 2,
                    borderBottom: '1px solid rgba(0,0,0,0.05)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 'bold', color: '#0D4715' }}
                  >
                    Certificates Management
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    sx={{ backgroundColor: '#E9762B' }}
                  >
                    Issue New Certificate
                  </Button>
                </Box>
                <Box sx={{ p: 2 }}>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>ID</TableCell>
                          <TableCell>Resident Name</TableCell>
                          <TableCell>Type</TableCell>
                          <TableCell>Request Date</TableCell>
                          <TableCell>Pickup Date</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell align="right">Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {[1, 2, 3, 4, 5].map((id) => (
                          <TableRow key={id} hover>
                            <TableCell>{2000 + id}</TableCell>
                            <TableCell>Resident Name {id}</TableCell>
                            <TableCell>
                              {id % 2 === 0
                                ? 'Barangay Clearance'
                                : 'Certificate of Residency'}
                            </TableCell>
                            <TableCell>2023-06-{10 + id}</TableCell>
                            <TableCell>
                              {id % 3 === 0 ? 'Pending' : `2023-06-${15 + id}`}
                            </TableCell>
                            <TableCell>
                              <Chip
                                label={
                                  id % 3 === 0 ? 'Processing' : 'Completed'
                                }
                                size="small"
                                color={id % 3 === 0 ? 'warning' : 'success'}
                              />
                            </TableCell>
                            <TableCell align="right">
                              <IconButton size="small">
                                <ViewIcon fontSize="small" />
                              </IconButton>
                              <IconButton size="small">
                                <EditIcon fontSize="small" />
                              </IconButton>
                              <IconButton size="small">
                                <DownloadIcon fontSize="small" />
                              </IconButton>
                              <IconButton size="small">
                                <PrintIcon fontSize="small" />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              </Card>
            </Grid>
          </Grid>
        )}

        {activeTab === 3 && (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Card
                sx={{
                  borderRadius: 2,
                  boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
                }}
              >
                <Box
                  sx={{
                    p: 2,
                    borderBottom: '1px solid rgba(0,0,0,0.05)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 'bold', color: '#0D4715' }}
                  >
                    Events Management
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    sx={{ backgroundColor: '#41644A' }}
                  >
                    Schedule New Event
                  </Button>
                </Box>
                <Box sx={{ p: 2 }}>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>ID</TableCell>
                          <TableCell>Event Name</TableCell>
                          <TableCell>Date</TableCell>
                          <TableCell>Time</TableCell>
                          <TableCell>Location</TableCell>
                          <TableCell>Type</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell align="right">Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {events.map((event) => (
                          <TableRow key={event.id} hover>
                            <TableCell>{event.id}</TableCell>
                            <TableCell>{event.title}</TableCell>
                            <TableCell>{new Date(event.date).toLocaleDateString()}</TableCell>
                            <TableCell>{event.time}</TableCell>
                            <TableCell>{event.location || 'Barangay Hall'}</TableCell>
                            <TableCell>
                              <Chip label={event.type} size="small" />
                            </TableCell>
                            <TableCell>
                              <Chip
                                label="Upcoming"
                                size="small"
                                color="info"
                              />
                            </TableCell>
                            <TableCell align="right">
                              <IconButton size="small">
                                <ViewIcon fontSize="small" />
                              </IconButton>
                              <IconButton size="small" onClick={() => handleEditEvent(event)}>
                                <EditIcon fontSize="small" />
                              </IconButton>
                              <IconButton size="small" onClick={() => handleDeleteEvent(event.id)}>
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              </Card>
            </Grid>
          </Grid>
        )}

        {activeTab === 4 && (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Card
                sx={{
                  borderRadius: 2,
                  boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
                }}
              >
                <Box
                  sx={{
                    p: 2,
                    borderBottom: '1px solid rgba(0,0,0,0.05)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 'bold', color: '#0D4715' }}
                  >
                    Announcements Management
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    sx={{ backgroundColor: '#E9762B' }}
                  >
                    Create New Announcement
                  </Button>
                </Box>
                <Box sx={{ p: 2 }}>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>ID</TableCell>
                          <TableCell>Title</TableCell>
                          <TableCell>Content</TableCell>
                          <TableCell>Date Posted</TableCell>
                          <TableCell>Expiry Date</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell align="right">Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {announcements.map((announcement) => (
                          <TableRow key={announcement.id} hover>
                            <TableCell>{announcement.id}</TableCell>
                            <TableCell>{announcement.title}</TableCell>
                            <TableCell>{announcement.content}</TableCell>
                            <TableCell>{new Date(announcement.date).toLocaleDateString()}</TableCell>
                            <TableCell>{new Date(announcement.date).toLocaleDateString()}</TableCell>
                            <TableCell>
                              <Chip
                                label="Active"
                                size="small"
                                color="success"
                              />
                            </TableCell>
                            <TableCell align="right">
                              <IconButton size="small">
                                <ViewIcon fontSize="small" />
                              </IconButton>
                              <IconButton size="small" onClick={() => handleEditAnnouncement(announcement)}>
                                <EditIcon fontSize="small" />
                              </IconButton>
                              <IconButton size="small" onClick={() => handleDeleteAnnouncement(announcement.id)}>
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              </Card>
            </Grid>
          </Grid>
        )}

        {activeTab === 5 && (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Card
                sx={{
                  borderRadius: 2,
                  boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
                }}
              >
                <Box
                  sx={{
                    p: 2,
                    borderBottom: '1px solid rgba(0,0,0,0.05)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 'bold', color: '#0D4715' }}
                  >
                    Reports
                  </Typography>
                  <Box>
                    <Button
                      variant="outlined"
                      startIcon={<DownloadIcon />}
                      sx={{ mr: 1 }}
                    >
                      Export
                    </Button>
                    <Button variant="outlined" startIcon={<PrintIcon />}>
                      Print
                    </Button>
                  </Box>
                </Box>
                <Box sx={{ p: 2 }}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={4}>
                      <Card sx={{ p: 2, textAlign: 'center' }}>
                        <AssessmentIcon
                          sx={{ fontSize: 48, color: '#41644A', mb: 1 }}
                        />
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 'bold', color: '#0D4715' }}
                        >
                          Monthly Report
                        </Typography>
                        <Typography
                          variant="body2"
                          color="#41644A"
                          sx={{ mb: 2 }}
                        >
                          Generate monthly barangay report
                        </Typography>
                        <Button
                          variant="contained"
                          sx={{ backgroundColor: '#41644A' }}
                        >
                          Generate
                        </Button>
                      </Card>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Card sx={{ p: 2, textAlign: 'center' }}>
                        <PeopleIcon
                          sx={{ fontSize: 48, color: '#E9762B', mb: 1 }}
                        />
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 'bold', color: '#0D4715' }}
                        >
                          Residents Report
                        </Typography>
                        <Typography
                          variant="body2"
                          color="#41644A"
                          sx={{ mb: 2 }}
                        >
                          Generate residents demographics report
                        </Typography>
                        <Button
                          variant="contained"
                          sx={{ backgroundColor: '#E9762B' }}
                        >
                          Generate
                        </Button>
                      </Card>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Card sx={{ p: 2, textAlign: 'center' }}>
                        <AssignmentIcon
                          sx={{ fontSize: 48, color: '#41644A', mb: 1 }}
                        />
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 'bold', color: '#0D4715' }}
                        >
                          Certificates Report
                        </Typography>
                        <Typography
                          variant="body2"
                          color="#41644A"
                          sx={{ mb: 2 }}
                        >
                          Generate certificates issued report
                        </Typography>
                        <Button
                          variant="contained"
                          sx={{ backgroundColor: '#41644A' }}
                        >
                          Generate
                        </Button>
                      </Card>
                    </Grid>
                  </Grid>
                </Box>
              </Card>
            </Grid>
          </Grid>
        )}
      </Box>

      {/* Event Modal */}
      <Dialog 
        open={eventModalOpen} 
        onClose={() => {
          setEventModalOpen(false);
          setEditingEvent(null);
          setEventForm({
            title: '',
            date: new Date(),
            time: '09:00',
            type: 'Community',
            location: 'Barangay Hall'
          });
        }} 
        maxWidth="md" 
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 2,
            backgroundColor: '#FFFFFF',
            boxShadow: '0 10px 25px rgba(65, 100, 74, 0.2)',
          }
        }}
      >
        <DialogTitle sx={{ 
          background: 'linear-gradient(135deg, #41644A 0%, #0D4715 100%)',
          color: '#FFFFFF',
          fontWeight: 'bold'
        }}>
          {editingEvent ? 'Edit Event' : 'Schedule New Event'}
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <TextField
              label="Event Title"
              value={eventForm.title}
              onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
              fullWidth
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&.Mui-focused fieldset': {
                    borderColor: '#41644A',
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: '#41644A',
                },
              }}
            />
            <TextField
              label="Event Date"
              type="date"
              value={eventForm.date.toISOString().split('T')[0]}
              onChange={(e) => setEventForm({ ...eventForm, date: new Date(e.target.value) })}
              fullWidth
              variant="outlined"
              InputLabelProps={{
                shrink: true,
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&.Mui-focused fieldset': {
                    borderColor: '#41644A',
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: '#41644A',
                },
              }}
            />
            <TextField
              label="Event Time"
              type="time"
              value={eventForm.time}
              onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
              fullWidth
              variant="outlined"
              InputLabelProps={{
                shrink: true,
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&.Mui-focused fieldset': {
                    borderColor: '#41644A',
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: '#41644A',
                },
              }}
            />
            <FormControl fullWidth variant="outlined">
              <InputLabel>Event Type</InputLabel>
              <Select
                value={eventForm.type}
                onChange={(e) => setEventForm({ ...eventForm, type: e.target.value })}
                label="Event Type"
                sx={{
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#41644A',
                  },
                }}
              >
                <MenuItem value="Community">Community</MenuItem>
                <MenuItem value="Meeting">Meeting</MenuItem>
                <MenuItem value="Health">Health</MenuItem>
                <MenuItem value="Education">Education</MenuItem>
              </Select>
            </FormControl>
            <TextField
              label="Location"
              value={eventForm.location}
              onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
              fullWidth
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&.Mui-focused fieldset': {
                    borderColor: '#41644A',
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: '#41644A',
                },
              }}
            />
          </Box>
          
          {/* List of existing events */}
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, color: '#0D4715', fontWeight: 'bold' }}>Existing Events</Typography>
            <Box sx={{ maxHeight: 200, overflow: 'auto' }}>
              {events.map((event) => (
                <Box key={event.id} sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  p: 1.5,
                  mb: 1,
                  borderRadius: 1,
                  backgroundColor: 'rgba(65, 100, 74, 0.05)',
                  '&:hover': {
                    backgroundColor: 'rgba(65, 100, 74, 0.1)',
                  }
                }}>
                  <Box>
                    <Typography variant="body1" sx={{ fontWeight: 'bold', color: '#0D4715' }}>
                      {event.title}
                    </Typography>
                    <Typography variant="body2" color="#41644A">
                      {new Date(event.date).toLocaleDateString()} - {event.time} ({event.type})
                    </Typography>
                  </Box>
                  <Box>
                    <IconButton size="small" onClick={() => handleEditEvent(event)}>
                      <EditIcon fontSize="small" sx={{ color: '#41644A' }} />
                    </IconButton>
                    <IconButton size="small" onClick={() => handleDeleteEvent(event.id)}>
                      <DeleteIcon fontSize="small" sx={{ color: '#E9762B' }} />
                    </IconButton>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2, backgroundColor: 'rgba(65, 100, 74, 0.05)' }}>
          <Button 
            onClick={() => {
              setEventModalOpen(false);
              setEditingEvent(null);
              setEventForm({
                title: '',
                date: new Date(),
                time: '09:00',
                type: 'Community',
                location: 'Barangay Hall'
              });
            }} 
            sx={{ color: '#41644A' }}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleEventSubmit} 
            variant="contained" 
            sx={{ backgroundColor: '#41644A' }}
          >
            {editingEvent ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Officials Modal */}
      <Dialog 
        open={officialsModalOpen} 
        onClose={() => {
          setOfficialsModalOpen(false);
          setEditingOfficial(null);
          setOfficialForm({ name: '', position: '' });
        }} 
        maxWidth="md" 
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 2,
            backgroundColor: '#FFFFFF',
            boxShadow: '0 10px 25px rgba(65, 100, 74, 0.2)',
          }
        }}
      >
        <DialogTitle sx={{ 
          background: 'linear-gradient(135deg, #41644A 0%, #0D4715 100%)',
          color: '#FFFFFF',
          fontWeight: 'bold'
        }}>
          {editingOfficial ? 'Edit Official' : 'Add New Official'}
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <TextField
              label="Name"
              value={officialForm.name}
              onChange={(e) => setOfficialForm({ ...officialForm, name: e.target.value })}
              fullWidth
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&.Mui-focused fieldset': {
                    borderColor: '#41644A',
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: '#41644A',
                },
              }}
            />
            <TextField
              label="Position"
              value={officialForm.position}
              onChange={(e) => setOfficialForm({ ...officialForm, position: e.target.value })}
              fullWidth
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&.Mui-focused fieldset': {
                    borderColor: '#41644A',
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: '#41644A',
                },
              }}
            />
          </Box>
          
          {/* List of existing officials */}
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, color: '#0D4715', fontWeight: 'bold' }}>Barangay Officials</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', overflowX: 'auto', gap: 2, pb: 1 }}>
              {officials.map((official) => (
                <Box key={official.id} sx={{ 
                  minWidth: '140px', 
                  flexShrink: 0, 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  textAlign: 'center', 
                  p: 1.5, 
                  borderRadius: 2, 
                  backgroundColor: 'rgba(255,255,255, 0.4)', 
                  border: '1px solid rgba(233, 118, 43, 0.2)',
                  '&:hover': {
                    backgroundColor: 'rgba(233, 118, 43, 0.1)',
                  }
                }}>
                  <Avatar sx={{ width: 50, height: 50, mb: 1, bgcolor: '#E9762B', color: 'white' }}>
                    {official.name.charAt(0)}
                  </Avatar>
                  <Typography variant="body2" sx={{ fontWeight: 'bold', color: '#0D4715', fontSize: '0.85rem', mb: 0.25 }}>
                    {official.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#41644A', fontSize: '0.75rem', fontWeight: 500 }}>
                    {official.position}
                  </Typography>
                  <Box sx={{ display: 'flex', mt: 1 }}>
                    <IconButton size="small" onClick={() => handleEditOfficial(official)}>
                      <EditIcon fontSize="small" sx={{ color: '#41644A' }} />
                    </IconButton>
                    <IconButton size="small" onClick={() => handleDeleteOfficial(official.id)}>
                      <DeleteIcon fontSize="small" sx={{ color: '#E9762B' }} />
                    </IconButton>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2, backgroundColor: 'rgba(65, 100, 74, 0.05)' }}>
          <Button 
            onClick={() => {
              setOfficialsModalOpen(false);
              setEditingOfficial(null);
              setOfficialForm({ name: '', position: '' });
            }} 
            sx={{ color: '#41644A' }}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleOfficialSubmit} 
            variant="contained" 
            sx={{ backgroundColor: '#41644A' }}
          >
            {editingOfficial ? 'Update' : 'Add'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Announcement Modal */}
      <Dialog 
        open={announcementModalOpen} 
        onClose={() => {
          setAnnouncementModalOpen(false);
          setEditingAnnouncement(null);
          setAnnouncementForm({
            title: '',
            content: '',
            type: 'Notice',
            date: new Date()
          });
        }} 
        maxWidth="md" 
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 2,
            backgroundColor: '#FFFFFF',
            boxShadow: '0 10px 25px rgba(233, 118, 43, 0.2)',
          }
        }}
      >
        <DialogTitle sx={{ 
          background: 'linear-gradient(135deg, #E9762B 0%, #d4681f 100%)',
          color: '#FFFFFF',
          fontWeight: 'bold'
        }}>
          {editingAnnouncement ? 'Edit Announcement' : 'Create New Announcement'}
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <TextField
              label="Title"
              value={announcementForm.title}
              onChange={(e) => setAnnouncementForm({ ...announcementForm, title: e.target.value })}
              fullWidth
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&.Mui-focused fieldset': {
                    borderColor: '#E9762B',
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: '#E9762B',
                },
              }}
            />
            <TextField
              label="Content"
              value={announcementForm.content}
              onChange={(e) => setAnnouncementForm({ ...announcementForm, content: e.target.value })}
              fullWidth
              multiline
              rows={4}
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&.Mui-focused fieldset': {
                    borderColor: '#E9762B',
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: '#E9762B',
                },
              }}
            />
            <FormControl fullWidth variant="outlined">
              <InputLabel>Type</InputLabel>
              <Select
                value={announcementForm.type}
                onChange={(e) => setAnnouncementForm({ ...announcementForm, type: e.target.value })}
                label="Type"
                sx={{
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#E9762B',
                  },
                }}
              >
                <MenuItem value="Notice">Notice</MenuItem>
                <MenuItem value="Event">Event</MenuItem>
                <MenuItem value="Health">Health</MenuItem>
                <MenuItem value="Meeting">Meeting</MenuItem>
              </Select>
            </FormControl>
            <TextField
              label="Date"
              type="date"
              value={announcementForm.date.toISOString().split('T')[0]}
              onChange={(e) => setAnnouncementForm({ ...announcementForm, date: new Date(e.target.value) })}
              fullWidth
              variant="outlined"
              InputLabelProps={{
                shrink: true,
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&.Mui-focused fieldset': {
                    borderColor: '#E9762B',
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: '#E9762B',
                },
              }}
            />
          </Box>
          
          {/* List of existing announcements */}
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, color: '#0D4715', fontWeight: 'bold' }}>Existing Announcements</Typography>
            <Box sx={{ maxHeight: 200, overflow: 'auto' }}>
              {announcements.map((announcement) => (
                <Box key={announcement.id} sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  p: 1.5,
                  mb: 1,
                  borderRadius: 1,
                  backgroundColor: 'rgba(233, 118, 43, 0.05)',
                  '&:hover': {
                    backgroundColor: 'rgba(233, 118, 43, 0.1)',
                  }
                }}>
                  <Box>
                    <Typography variant="body1" sx={{ fontWeight: 'bold', color: '#0D4715' }}>
                      {announcement.title}
                    </Typography>
                    <Typography variant="body2" color="#41644A">
                      {announcement.type} - {new Date(announcement.date).toLocaleDateString()}
                    </Typography>
                  </Box>
                  <Box>
                    <IconButton size="small" onClick={() => handleEditAnnouncement(announcement)}>
                      <EditIcon fontSize="small" sx={{ color: '#41644A' }} />
                    </IconButton>
                    <IconButton size="small" onClick={() => handleDeleteAnnouncement(announcement.id)}>
                      <DeleteIcon fontSize="small" sx={{ color: '#E9762B' }} />
                    </IconButton>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2, backgroundColor: 'rgba(233, 118, 43, 0.05)' }}>
          <Button 
            onClick={() => {
              setAnnouncementModalOpen(false);
              setEditingAnnouncement(null);
              setAnnouncementForm({
                title: '',
                content: '',
                type: 'Notice',
                date: new Date()
              });
            }} 
            sx={{ color: '#E9762B' }}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleAnnouncementSubmit} 
            variant="contained" 
            sx={{ backgroundColor: '#E9762B' }}
          >
            {editingAnnouncement ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>

       {/* Event Details Modal */}
      <Dialog 
        open={eventDetailsModalOpen} 
        onClose={() => setEventDetailsModalOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 2,
            backgroundColor: '#FFFFFF',
            boxShadow: '0 10px 25px rgba(65, 100, 74, 0.2)',
          }
        }}
      >
        <DialogTitle sx={{ 
          background: 'linear-gradient(135deg, #41644A 0%, #0D4715 100%)',
          color: '#FFFFFF',
          fontWeight: 'bold'
        }}>
          Events for this Day
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          {selectedDayEvents.length > 0 ? (
            <List>
              {selectedDayEvents.map((event, index) => (
                <ListItem key={index} sx={{ p: 0, mb: 1 }}>
                  <ListItemIcon>
                    <Avatar sx={{ backgroundColor: '#E9762B', width: 32, height: 32 }}>
                      <EventIcon sx={{ fontSize: 18 }} />
                    </Avatar>
                  </ListItemIcon>
                  <ListItemText
                    primary={event.title}
                    secondary={`${event.time} - ${event.type}`}
                    primaryTypographyProps={{
                      variant: 'body1',
                      fontWeight: 'bold',
                      color: '#0D4715'
                    }}
                    secondaryTypographyProps={{
                      variant: 'body2',
                      color: '#41644A'
                    }}
                  />
                </ListItem>
              ))}
            </List>
          ) : (
            <Typography sx={{ textAlign: 'center', color: '#757575' }}>No events scheduled for this day.</Typography>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2, backgroundColor: 'rgba(65, 100, 74, 0.05)' }}>
          <Button onClick={() => setEventDetailsModalOpen(false)} sx={{ color: '#41644A' }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>

    
  );
};

export default BarangayDashboard;