import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import Footer from '@/components/Footer';
import { Briefcase, Phone, Bell } from 'lucide-react';
import {
  Box,
  Container,
  TextField,
  InputAdornment,
  Button,
  Grid,
  Card,
  CardContent,
  Typography,
  Select,
  MenuItem,
  FormControl,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Radio,
  RadioGroup,
  FormControlLabel,
  IconButton,
  Breadcrumbs,
  Link as MuiLink,
  Avatar,
  Checkbox,
  AppBar,
  Toolbar,
  Dialog,
  DialogTitle,
  DialogContent,
  Divider,
  Chip,
} from '@mui/material';
import {
  Search,
  LocationOn,
  Category,
  FilterList,
  GridView,
  ViewList,
  ExpandMore,
  NavigateNext,
  ArrowForward,
  BookmarkBorder,
  Bookmark,
  WorkOutline,
  Download,
  Email,
  Facebook,
  Twitter,
  LinkedIn,
  Instagram,
  YouTube,
  CalendarToday,
  Public,
  Favorite,
  Person,
  School,
  Language,
} from '@mui/icons-material';
import { X, Bold, Italic, Underline, Link as LinkIcon, List as ListIcon, ListOrdered } from 'lucide-react';

const initialCandidates = [
  { id: 1, name: 'Cody Fisher', title: 'Marketing Officer', location: 'New York', experience: '3 Years experience', bookmarked: false },
  { id: 2, name: 'Darrell Steward', title: 'Interaction Designer', location: 'New York', experience: '3 Years experience', bookmarked: true },
  { id: 3, name: 'Guy Hawkins', title: 'Senior Graphic Designer', location: 'New York', experience: '3 Years experience', bookmarked: true },
  { id: 4, name: 'Jane Cooper', title: 'Senior UX Designer', location: 'New York', experience: '3 Years experience', bookmarked: false },
  { id: 5, name: 'Theresa Webb', title: 'Front End Developer', location: 'New York', experience: '3 Years experience', bookmarked: false },
  { id: 6, name: 'Kathryn Murphy', title: 'Technical Support Specialist', location: 'New York', experience: '3 Years experience', bookmarked: true },
  { id: 7, name: 'Marvin McKinney', title: 'UI/UX Designer', location: 'New York', experience: '3 Years experience', bookmarked: false },
  { id: 8, name: 'Jenny Wilson', title: 'Marketing Manager', location: 'New York', experience: '3 Years experience', bookmarked: false },
  { id: 9, name: 'Leslie Alexander', title: 'Project Manager', location: 'New York', experience: '3 Years experience', bookmarked: false },
  { id: 10, name: 'Wade Warren', title: 'Software Engineer', location: 'New York', experience: '3 Years experience', bookmarked: false },
  { id: 11, name: 'Courtney Henry', title: 'Visual Designer', location: 'New York', experience: '3 Years experience', bookmarked: true },
];

const FindCandidate = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [locationRadius, setLocationRadius] = useState(32);
  const [candidateLevel, setCandidateLevel] = useState('mid');
  const [experience, setExperience] = useState('4-6');
  const [education, setEducation] = useState<string[]>(['graduation']);
  const [gender, setGender] = useState('male');
  const [candidates, setCandidates] = useState(initialCandidates);
  const [language, setLanguage] = useState('english');
  const [profileOpen, setProfileOpen] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const coverLetterRef = useRef<HTMLDivElement>(null);

  const toggleBookmark = (id: number) => {
    setCandidates(candidates.map(candidate => 
      candidate.id === id ? { ...candidate, bookmarked: !candidate.bookmarked } : candidate
    ));
    if (selectedCandidate && selectedCandidate.id === id) {
      setSelectedCandidate({ ...selectedCandidate, bookmarked: !selectedCandidate.bookmarked });
    }
  };

  const handleViewProfile = (candidate: any) => {
    const defaultCoverLetter = `Dear Sir,

I am writing to express my interest in the fourth grade instructional position that is currently available in the Fort Wayne Community School System. I learned of the opening through a notice posted on JobZone, IPFW's job database. I am confident that my academic background and curriculum development skills would be successfully utilized in this teaching position.

I have just completed my Bachelor of Science degree in Elementary Education and have successfully completed Praxis I and Praxis II. During my student teaching experience, I developed and initiated a three-week curriculum sequence on animal species and earth resources. This collaborative unit involved working with three other third grade teachers within my team, and culminated in a field trip to the Indianapolis Zoo Animal Research Unit.

Sincerely,

Esther Howard`;

    setSelectedCandidate({
      ...candidate,
      biography: "I am passionate about graphic design and digital art. I have expertise in Website and Mobile Application User Interfaces (UI/UX) for professional and personal websites, and iOS/Android/Hybrid mobile applications. I am proficient in Adobe Photoshop, Illustrator, XD, and Figma. I specialize in Wireframe Designs.",
      dateOfBirth: "14 June, 2021",
      nationality: "Bangladesh",
      maritalStatus: "Single",
      gender: "Male",
      experience: "7 Years",
      education: "Master Degree",
      website: "www.estherhoward.com",
      location: "Beverly Hills, California 90202 and Zone/Block Basement 1 Unit B2, 1372 Spring Avenue, Portland",
      phone: "+1-202-555-0141",
      secondaryPhone: "+1-202-555-0189",
      email: "esther.howard@gmail.com",
      coverLetter: defaultCoverLetter,
      socialMedia: {
        facebook: "https://facebook.com",
        twitter: "https://twitter.com",
        linkedin: "https://linkedin.com",
        reddit: "https://reddit.com",
        instagram: "https://instagram.com",
        youtube: "https://youtube.com"
      }
    });
    setCoverLetter(defaultCoverLetter);
    setProfileOpen(true);
  };

  const handleFormat = (command: string, value?: string) => {
    coverLetterRef.current?.focus();
    document.execCommand(command, false, value);
    if (coverLetterRef.current) {
      setCoverLetter(coverLetterRef.current.innerHTML);
    }
  };

  const handleLink = () => {
    const url = prompt('Enter URL:');
    if (url) {
      handleFormat('createLink', url);
    }
  };

  const handleDownloadResume = () => {
    // Create a dummy PDF download
    const link = document.createElement('a');
    link.href = '#';
    link.download = `${selectedCandidate?.name || 'resume'}.pdf`;
    link.click();
  };

  useEffect(() => {
    if (profileOpen && coverLetterRef.current) {
      if (selectedCandidate?.coverLetter) {
        coverLetterRef.current.textContent = selectedCandidate.coverLetter;
      } else if (!coverLetterRef.current.textContent) {
        coverLetterRef.current.textContent = coverLetter || '';
      }
    }
  }, [profileOpen, selectedCandidate]);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Custom Navigation Header */}
      <Box sx={{ position: 'sticky', top: 0, zIndex: 1100, bgcolor: 'background.paper' }}>
        {/* Top Navigation Bar */}
        <Box sx={{ bgcolor: '#F7F7F8', borderBottom: '1px solid', borderColor: 'divider', py: 1.5 }}>
          <Container maxWidth="lg">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              {/* Left side - Navigation Links */}
              <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3, alignItems: 'center' }}>
                <Link to="/" style={{ textDecoration: 'none' }}>
                  <Typography sx={{ 
                    color: location.pathname === '/' ? '#023047' : 'text.secondary', 
                    fontWeight: location.pathname === '/' ? 500 : 400,
                    cursor: 'pointer', 
                    fontSize: '0.875rem', 
                    borderBottom: location.pathname === '/' ? '2px solid' : 'none',
                    borderColor: '#023047', 
                    pb: location.pathname === '/' ? 0.5 : 0,
                    '&:hover': { color: '#023047' }
                  }}>
                    Home
                  </Typography>
                </Link>
                <Link to="/find-candidate" style={{ textDecoration: 'none' }}>
                  <Typography sx={{ 
                    color: location.pathname === '/find-candidate' ? '#023047' : 'text.secondary',
                    fontWeight: location.pathname === '/find-candidate' ? 500 : 400,
                    cursor: 'pointer', 
                    fontSize: '0.875rem',
                    borderBottom: location.pathname === '/find-candidate' ? '2px solid' : 'none',
                    borderColor: '#023047',
                    pb: location.pathname === '/find-candidate' ? 0.5 : 0,
                    '&:hover': { color: '#023047' }
                  }}>
                    Find Candidate
                  </Typography>
                </Link>
                <Link to="/dashboard" style={{ textDecoration: 'none' }}>
                  <Typography sx={{ 
                    color: location.pathname === '/dashboard' ? '#023047' : 'text.secondary',
                    fontWeight: location.pathname === '/dashboard' ? 500 : 400,
                    cursor: 'pointer', 
                    fontSize: '0.875rem',
                    borderBottom: location.pathname === '/dashboard' ? '2px solid' : 'none',
                    borderColor: '#023047',
                    pb: location.pathname === '/dashboard' ? 0.5 : 0,
                    '&:hover': { color: '#023047' }
                  }}>
                    Dashboard
                  </Typography>
                </Link>
                <Typography sx={{ color: 'text.secondary', '&:hover': { color: '#023047' }, cursor: 'pointer', fontSize: '0.875rem' }}>
                  My Jobs
                </Typography>
                <Typography sx={{ color: 'text.secondary', '&:hover': { color: '#023047' }, cursor: 'pointer', fontSize: '0.875rem' }}>
                  Applications
                </Typography>
                <Typography sx={{ color: 'text.secondary', '&:hover': { color: '#023047' }, cursor: 'pointer', fontSize: '0.875rem' }}>
                  Customer Supports
                </Typography>
              </Box>

              {/* Right side - Phone and Language */}
              <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 3, alignItems: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Phone size={16} color="#666" />
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                    +1-202-555-0178
                  </Typography>
                </Box>

                <FormControl size="small" sx={{ minWidth: 120 }}>
                  <Select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    sx={{ 
                      fontSize: '0.875rem', 
                      '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                      '& .MuiSelect-select': { display: 'flex', alignItems: 'center', gap: 1 }
                    }}
                    renderValue={(value) => (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <span style={{ fontSize: '1.2rem' }}>🇺🇸</span>
                        <span>English</span>
                      </Box>
                    )}
                  >
                    <MenuItem value="english">
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <span style={{ fontSize: '1.2rem' }}>🇺🇸</span>
                        <span>English</span>
                      </Box>
                    </MenuItem>
                    <MenuItem value="spanish">
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <span style={{ fontSize: '1.2rem' }}>🇪🇸</span>
                        <span>Spanish</span>
                      </Box>
                    </MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>
          </Container>
        </Box>

        {/* Main Navigation Bar */}
        <AppBar position="static" sx={{ bgcolor: 'background.paper', boxShadow: '0 2px 4px rgba(0,0,0,0.08)' }}>
          <Container maxWidth="lg">
            <Toolbar sx={{ justifyContent: 'space-between', py: 1.5, gap: 2 }}>
              {/* Left - Logo */}
              <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Briefcase size={28} color="#023047" />
                <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 600 }}>
                  MyJob
                </Typography>
              </Link>

              {/* Right - Bell, Post A Jobs, and Profile */}
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <IconButton sx={{ position: 'relative' }}>
                  <Bell size={24} color="#023047" />
                  <Box sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    width: 8,
                    height: 8,
                    bgcolor: '#EF4444',
                    borderRadius: '50%'
                  }} />
                </IconButton>
                <Button 
                  variant="outlined" 
                  onClick={() => navigate('/signup')}
                  sx={{ 
                    color: '#023047',
                    borderColor: '#023047',
                    bgcolor: 'white',
                    textTransform: 'none',
                    fontWeight: 500,
                    '&:hover': { 
                      borderColor: '#023047',
                      bgcolor: 'rgba(2, 48, 71, 0.04)'
                    }
                  }}
                >
                  Post A Jobs
                </Button>
                <Avatar sx={{ width: 32, height: 32, bgcolor: '#023047' }}>
                  <Typography sx={{ fontSize: '0.875rem', color: 'white' }}>JD</Typography>
                </Avatar>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
      </Box>
      
      <Box sx={{ bgcolor: 'grey.50', py: 3, borderBottom: 1, borderColor: 'grey.200' }}>
        <Container maxWidth="lg">
          <Breadcrumbs separator={<NavigateNext fontSize="small" />}>
            <MuiLink component={Link} to="/" underline="hover" color="inherit">Home</MuiLink>
            <Typography color="text.primary">Find Candidate</Typography>
          </Breadcrumbs>
          <Typography variant="h4" sx={{ mt: 2, fontWeight: 700 }}>Find Candidate</Typography>
          
          <Grid container spacing={2} sx={{ mt: 2 }}>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Job title, Keyword..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                placeholder="Location"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LocationOn />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <Select
                  displayEmpty
                  startAdornment={
                    <InputAdornment position="start">
                      <Category />
                    </InputAdornment>
                  }
                  defaultValue=""
                >
                  <MenuItem value="">Select Category</MenuItem>
                  <MenuItem value="tech">Technology</MenuItem>
                  <MenuItem value="design">Design</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={2}>
              <Button variant="contained" fullWidth sx={{ height: '56px' }}>
                Find Job
              </Button>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={3}>
            <Button
              variant="contained"
              startIcon={<FilterList />}
              fullWidth
              sx={{ mb: 2 }}
            >
              Filter
            </Button>

            <Accordion defaultExpanded>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography fontWeight={600}>Location Radius</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography color="primary" sx={{ mb: 1 }}>
                  {locationRadius} miles
                </Typography>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={locationRadius}
                  onChange={(e) => setLocationRadius(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </AccordionDetails>
            </Accordion>

            <Accordion defaultExpanded>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography fontWeight={600}>Candidate Level</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <RadioGroup value={candidateLevel} onChange={(e) => setCandidateLevel(e.target.value)}>
                  <FormControlLabel value="entry" control={<Radio />} label="Entry Level" />
                  <FormControlLabel value="mid" control={<Radio />} label="Mid Level" />
                  <FormControlLabel value="expert" control={<Radio />} label="Expert Level" />
                </RadioGroup>
              </AccordionDetails>
            </Accordion>

            <Accordion defaultExpanded>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography fontWeight={600}>Experiences</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <RadioGroup value={experience} onChange={(e) => setExperience(e.target.value)}>
                  <FormControlLabel value="fresher" control={<Radio />} label="Fresher" />
                  <FormControlLabel value="1-2" control={<Radio />} label="1 - 2 Years" />
                  <FormControlLabel value="2-4" control={<Radio />} label="2 - 4 Years" />
                  <FormControlLabel value="4-6" control={<Radio />} label="4 - 6 Years" />
                  <FormControlLabel value="6-8" control={<Radio />} label="6 - 8 Years" />
                  <FormControlLabel value="8-10" control={<Radio />} label="8 - 10 Years" />
                  <FormControlLabel value="10-15" control={<Radio />} label="10 - 15 Years" />
                  <FormControlLabel value="15+" control={<Radio />} label="15+ Years" />
                </RadioGroup>
              </AccordionDetails>
            </Accordion>

            <Accordion defaultExpanded>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography fontWeight={600}>Education</Typography>
              </AccordionSummary>
              <AccordionDetails>
                {['All', 'High School', 'Intermediate', 'Graduation', 'Master Degree', 'Bachelor Degree'].map((level) => (
                  <Box key={level} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Checkbox
                      checked={education.includes(level.toLowerCase().replace(' ', '-'))}
                      onChange={(e) => {
                        const val = level.toLowerCase().replace(' ', '-');
                        if (e.target.checked) {
                          setEducation([...education, val]);
                        } else {
                          setEducation(education.filter((ed) => ed !== val));
                        }
                      }}
                    />
                    <Typography>{level}</Typography>
                  </Box>
                ))}
              </AccordionDetails>
            </Accordion>

            <Accordion defaultExpanded>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography fontWeight={600}>Gender</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <RadioGroup value={gender} onChange={(e) => setGender(e.target.value)}>
                  <FormControlLabel value="male" control={<Radio />} label="Male" />
                  <FormControlLabel value="female" control={<Radio />} label="Female" />
                  <FormControlLabel value="others" control={<Radio />} label="Others" />
                </RadioGroup>
              </AccordionDetails>
            </Accordion>
          </Grid>

          <Grid item xs={12} md={9}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <FormControl size="small" sx={{ minWidth: 120 }}>
                  <Select defaultValue="latest">
                    <MenuItem value="latest">Latest</MenuItem>
                    <MenuItem value="oldest">Oldest</MenuItem>
                  </Select>
                </FormControl>
                <FormControl size="small" sx={{ minWidth: 120 }}>
                  <Select defaultValue="12">
                    <MenuItem value="12">12 per page</MenuItem>
                    <MenuItem value="24">24 per page</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Box>
                <IconButton
                  onClick={() => setViewMode('grid')}
                  sx={{
                    ...(viewMode === 'grid' && {
                      bgcolor: '#FFC300',
                      color: '#000000',
                      '&:hover': {
                        bgcolor: '#E6B000',
                      }
                    })
                  }}
                >
                  <GridView />
                </IconButton>
                <IconButton
                  onClick={() => setViewMode('list')}
                  sx={{
                    ...(viewMode === 'list' && {
                      bgcolor: '#FFC300',
                      color: '#000000',
                      '&:hover': {
                        bgcolor: '#E6B000',
                      }
                    })
                  }}
                >
                  <ViewList />
                </IconButton>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {candidates.map((candidate, index) => (
                <Card
                  key={candidate.id}
                  sx={{
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    border: index === 3 ? 2 : 1,
                    borderColor: index === 3 ? 'primary.main' : 'grey.200',
                    '&:hover': {
                      boxShadow: 4,
                    },
                  }}
                >
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar sx={{ width: 64, height: 64, bgcolor: 'grey.400' }} />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="h6" fontWeight={600} gutterBottom>
                          {candidate.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          {candidate.title}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <LocationOn fontSize="small" color="action" />
                            <Typography variant="caption" color="text.secondary">
                              {candidate.location}
                            </Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <WorkOutline fontSize="small" color="action" />
                            <Typography variant="caption" color="text.secondary">
                              {candidate.experience}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <IconButton onClick={(e) => {
                          e.stopPropagation();
                          toggleBookmark(candidate.id);
                        }}>
                          {candidate.bookmarked ? <Bookmark color="primary" /> : <BookmarkBorder />}
                        </IconButton>
                        <Button
                          variant="outlined"
                          endIcon={<ArrowForward />}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleViewProfile(candidate);
                          }}
                        >
                          View Profile
                        </Button>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, gap: 1 }}>
              {[1, 2, 3, 4, 5].map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? 'contained' : 'outlined'}
                  onClick={() => setCurrentPage(page)}
                  sx={{ 
                    minWidth: 40,
                    ...(currentPage === page && {
                      bgcolor: '#FFC300',
                      color: '#000000',
                      '&:hover': {
                        bgcolor: '#E6B000',
                      }
                    })
                  }}
                >
                  {page === 4 ? '04' : page}
                </Button>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Candidate Profile Modal */}
      <Dialog 
        open={profileOpen} 
        onClose={() => setProfileOpen(false)} 
        maxWidth="md" 
        fullWidth
        PaperProps={{
          sx: { maxHeight: '95vh', height: '95vh' }
        }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', pb: 2 }}>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start', flex: 1 }}>
            <Avatar sx={{ width: 80, height: 80, bgcolor: 'grey.400' }} />
            <Box sx={{ flex: 1 }}>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                {selectedCandidate?.name || 'Candidate Name'}
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', mb: 2 }}>
                {selectedCandidate?.title || 'Job Title'}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <IconButton 
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                if (selectedCandidate) {
                  toggleBookmark(selectedCandidate.id);
                }
              }}
              sx={{ border: '1px solid', borderColor: 'divider' }}
            >
              {selectedCandidate?.bookmarked ? <Bookmark color="primary" /> : <BookmarkBorder />}
            </IconButton>
            <Button 
              variant="contained" 
              startIcon={<Email />}
              sx={{ textTransform: 'none' }}
              onClick={() => {
                if (selectedCandidate?.email) {
                  window.location.href = `mailto:${selectedCandidate.email}?subject=Job Opportunity&body=Dear ${selectedCandidate.name},`;
                }
              }}
            >
              Send Mail
            </Button>
            <IconButton onClick={() => setProfileOpen(false)}>
              <X size={20} />
            </IconButton>
          </Box>
        </DialogTitle>
        
        <DialogContent dividers sx={{ overflowY: 'auto' }}>
          <Grid container spacing={3}>
            {/* Left Column */}
            <Grid item xs={12} md={7}>
              {/* Biography */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  BIOGRAPHY
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                  {selectedCandidate?.biography || 'No biography available.'}
                </Typography>
              </Box>

              <Divider sx={{ my: 3 }} />

              {/* Cover Letter */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  COVER LETTER
                </Typography>
                <Box
                  sx={{
                    minHeight: 250,
                    p: 2,
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 1,
                    bgcolor: 'background.paper',
                    whiteSpace: 'pre-wrap',
                    lineHeight: 1.8,
                    color: 'text.primary'
                  }}
                >
                  <Typography variant="body2" component="div" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>
                    Dear Sir,<br /><br />
                    I am writing to express my interest in the fourth grade instructional position that is currently available in the Fort Wayne Community School System. I learned of the opening through a notice posted on JobZone, IPFW's job database. I am confident that my academic background and curriculum development skills would be successfully utilized in this teaching position.<br /><br />
                    I have just completed my Bachelor of Science degree in Elementary Education and have successfully completed Praxis I and Praxis II. During my student teaching experience, I developed and initiated a three-week curriculum sequence on animal species and earth resources. This collaborative unit involved working with three other third grade teachers within my team, and culminated in a field trip to the Indianapolis Zoo Animal Research Unit.<br /><br />
                    Sincerely,<br /><br />
                    Esther Howard
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ my: 3 }} />

              {/* Related Profiles */}
              

              {/* Social Media */}
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Follow me Social Media
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <IconButton 
                    size="small" 
                    onClick={() => window.open(selectedCandidate?.socialMedia?.facebook, '_blank')}
                    sx={{ color: '#1877F2' }}
                  >
                    <Facebook />
                  </IconButton>
                  <IconButton 
                    size="small" 
                    onClick={() => window.open(selectedCandidate?.socialMedia?.twitter, '_blank')}
                    sx={{ color: '#1DA1F2' }}
                  >
                    <Twitter />
                  </IconButton>
                  <IconButton 
                    size="small" 
                    onClick={() => window.open(selectedCandidate?.socialMedia?.linkedin, '_blank')}
                    sx={{ color: '#0077B5' }}
                  >
                    <LinkedIn />
                  </IconButton>
                  <IconButton 
                    size="small" 
                    onClick={() => window.open(selectedCandidate?.socialMedia?.reddit, '_blank')}
                    sx={{ color: '#FF4500' }}
                  >
                    <Box component="span" sx={{ fontSize: '1.2rem' }}>👽</Box>
                  </IconButton>
                  <IconButton 
                    size="small" 
                    onClick={() => window.open(selectedCandidate?.socialMedia?.instagram, '_blank')}
                    sx={{ color: '#E1306C' }}
                  >
                    <Instagram />
                  </IconButton>
                  <IconButton 
                    size="small" 
                    onClick={() => window.open(selectedCandidate?.socialMedia?.youtube, '_blank')}
                    sx={{ color: '#FF0000' }}
                  >
                    <YouTube />
                  </IconButton>
                </Box>
              </Box>
            </Grid>

            {/* Right Column */}
            <Grid item xs={12} md={5}>
              {/* Personal Details */}
              <Card sx={{ mb: 3 }}>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Personal Details
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={4}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <CalendarToday sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            DATE OF BIRTH
                          </Typography>
                        </Box>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {selectedCandidate?.dateOfBirth || 'N/A'}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={4}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Public sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            NATIONALITY
                          </Typography>
                        </Box>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {selectedCandidate?.nationality || 'N/A'}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={4}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Favorite sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            MARITAL STATUS
                          </Typography>
                        </Box>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {selectedCandidate?.maritalStatus || 'N/A'}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={4}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Person sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            GENDER
                          </Typography>
                        </Box>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {selectedCandidate?.gender || 'N/A'}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={4}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <WorkOutline sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            EXPERIENCE
                          </Typography>
                        </Box>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {selectedCandidate?.experience || 'N/A'}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={4}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <School sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            EDUCATION
                          </Typography>
                        </Box>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {selectedCandidate?.education || 'N/A'}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>

              {/* Download Resume */}
              <Card sx={{ mb: 3 }}>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Download My Resume
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {selectedCandidate?.name || 'Resume'}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        PDF
                      </Typography>
                    </Box>
                    <IconButton 
                      onClick={handleDownloadResume}
                      sx={{ bgcolor: 'primary.main', color: 'white', '&:hover': { bgcolor: 'primary.dark' } }}
                    >
                      <Download />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Contact Information
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                      <Language sx={{ fontSize: 18, color: 'text.secondary', mt: 0.5 }} />
                      <Box>
                        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                          WEBSITE
                        </Typography>
                        <MuiLink href={`https://${selectedCandidate?.website || ''}`} target="_blank" rel="noopener" sx={{ color: 'primary.main' }}>
                          {selectedCandidate?.website || 'N/A'}
                        </MuiLink>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                      <LocationOn sx={{ fontSize: 18, color: 'text.secondary', mt: 0.5 }} />
                      <Box>
                        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                          LOCATION
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {selectedCandidate?.location || 'N/A'}
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                      <Box component="span" sx={{ fontSize: 18, color: 'text.secondary', mt: 0.5 }}>📞</Box>
                      <Box>
                        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                          PHONE
                        </Typography>
                        <MuiLink href={`tel:${selectedCandidate?.phone || ''}`} sx={{ color: 'primary.main' }}>
                          {selectedCandidate?.phone || 'N/A'}
                        </MuiLink>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                      <Box component="span" sx={{ fontSize: 18, color: 'text.secondary', mt: 0.5 }}>📞</Box>
                      <Box>
                        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                          SECONDARY PHONE
                        </Typography>
                        <MuiLink href={`tel:${selectedCandidate?.secondaryPhone || ''}`} sx={{ color: 'primary.main' }}>
                          {selectedCandidate?.secondaryPhone || 'N/A'}
                        </MuiLink>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                      <Email sx={{ fontSize: 18, color: 'text.secondary', mt: 0.5 }} />
                      <Box>
                        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                          EMAIL ADDRESS
                        </Typography>
                        <MuiLink href={`mailto:${selectedCandidate?.email || ''}`} sx={{ color: 'primary.main' }}>
                          {selectedCandidate?.email || 'N/A'}
                        </MuiLink>
                      </Box>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </DialogContent>
      </Dialog>

      <Footer />
    </Box>
  );
};

export default FindCandidate;
