import { AppBar, Toolbar, Container, Button, Box, Typography, Select, FormControl, MenuItem, InputAdornment, TextField } from '@mui/material';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Briefcase, Phone, Search } from 'lucide-react';
import { useState } from 'react';

// Country flags as emoji
const countryFlags: Record<string, string> = {
  india: '🇮🇳',
  usa: '🇺🇸',
  uk: '🇬🇧',
  canada: '🇨🇦',
  australia: '🇦🇺',
  germany: '🇩🇪',
  france: '🇫🇷',
  japan: '🇯🇵',
};

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [language, setLanguage] = useState('english');
  const [country, setCountry] = useState('india');
  
  // Treat header as global (non-auth) header — always show Sign In / Post A Jobs

  return (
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
              <Link to="/find-job" style={{ textDecoration: 'none' }}>
                <Typography sx={{ 
                  color: location.pathname === '/find-job' ? '#023047' : 'text.secondary',
                  fontWeight: location.pathname === '/find-job' ? 500 : 400,
                  cursor: 'pointer', 
                  fontSize: '0.875rem',
                  borderBottom: location.pathname === '/find-job' ? '2px solid' : 'none',
                  borderColor: '#023047',
                  pb: location.pathname === '/find-job' ? 0.5 : 0,
                  '&:hover': { color: '#023047' }
                }}>
                  Find Job
                </Typography>
              </Link>
              <Link to="/find-employers" style={{ textDecoration: 'none' }}>
                <Typography sx={{ 
                  color: location.pathname === '/find-employers' ? '#023047' : 'text.secondary',
                  fontWeight: location.pathname === '/find-employers' ? 500 : 400,
                  cursor: 'pointer', 
                  fontSize: '0.875rem',
                  borderBottom: location.pathname === '/find-employers' ? '2px solid' : 'none',
                  borderColor: '#023047',
                  pb: location.pathname === '/find-employers' ? 0.5 : 0,
                  '&:hover': { color: '#023047' }
                }}>
                  Employers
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
                  Candidates
                </Typography>
              </Link>
              <Typography sx={{ color: 'text.secondary', '&:hover': { color: '#023047' }, cursor: 'pointer', fontSize: '0.875rem' }}>
                Pricing Plans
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
                  <MenuItem value="french">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <span style={{ fontSize: '1.2rem' }}>🇫🇷</span>
                      <span>French</span>
                    </Box>
                  </MenuItem>
                  <MenuItem value="german">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <span style={{ fontSize: '1.2rem' }}>🇩🇪</span>
                      <span>German</span>
                    </Box>
                  </MenuItem>
                  <MenuItem value="chinese">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <span style={{ fontSize: '1.2rem' }}>🇨🇳</span>
                      <span>Chinese</span>
                    </Box>
                  </MenuItem>
                  <MenuItem value="japanese">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <span style={{ fontSize: '1.2rem' }}>🇯🇵</span>
                      <span>Japanese</span>
                    </Box>
                  </MenuItem>
                  <MenuItem value="hindi">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <span style={{ fontSize: '1.2rem' }}>🇮🇳</span>
                      <span>Hindi</span>
                    </Box>
                  </MenuItem>
                  <MenuItem value="arabic">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <span style={{ fontSize: '1.2rem' }}>🇸🇦</span>
                      <span>Arabic</span>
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
          <Toolbar sx={{ justifyContent: 'space-between', py: 1.5, gap: 2, flexWrap: 'wrap' }}>
            {/* Left - Logo, Country Selector, and Search Bar */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1, minWidth: 300 }}>
              <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Briefcase size={28} color="#023047" />
                <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 600 }}>
                  MyJob
                </Typography>
              </Link>
              
              <FormControl size="small" sx={{ minWidth: 130, display: { xs: 'none', sm: 'block' } }}>
                <Select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  sx={{ fontSize: '0.875rem' }}
                  renderValue={(value) => (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <span style={{ fontSize: '1.2rem' }}>{countryFlags[value as string]}</span>
                      <span>{value.charAt(0).toUpperCase() + value.slice(1)}</span>
                    </Box>
                  )}
                >
                  <MenuItem value="india">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <span style={{ fontSize: '1.2rem' }}>🇮🇳</span>
                      <span>India</span>
                    </Box>
                  </MenuItem>
                  <MenuItem value="usa">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <span style={{ fontSize: '1.2rem' }}>🇺🇸</span>
                      <span>USA</span>
                    </Box>
                  </MenuItem>
                  <MenuItem value="uk">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <span style={{ fontSize: '1.2rem' }}>🇬🇧</span>
                      <span>UK</span>
                    </Box>
                  </MenuItem>
                  <MenuItem value="canada">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <span style={{ fontSize: '1.2rem' }}>🇨🇦</span>
                      <span>Canada</span>
                    </Box>
                  </MenuItem>
                  <MenuItem value="australia">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <span style={{ fontSize: '1.2rem' }}>🇦🇺</span>
                      <span>Australia</span>
                    </Box>
                  </MenuItem>
                  <MenuItem value="germany">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <span style={{ fontSize: '1.2rem' }}>🇩🇪</span>
                      <span>Germany</span>
                    </Box>
                  </MenuItem>
                  <MenuItem value="france">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <span style={{ fontSize: '1.2rem' }}>🇫🇷</span>
                      <span>France</span>
                    </Box>
                  </MenuItem>
                  <MenuItem value="japan">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <span style={{ fontSize: '1.2rem' }}>🇯🇵</span>
                      <span>Japan</span>
                    </Box>
                  </MenuItem>
                </Select>
              </FormControl>

              {/* Search Bar - Near Country Selector */}
              <TextField
                placeholder="Job title, keyword, company"
                size="small"
                sx={{ 
                  flex: 1,
                  maxWidth: 350,
                  display: { xs: 'none', md: 'flex' },
                  '& .MuiOutlinedInput-root': {
                    bgcolor: 'background.default'
                  }
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={18} color="#023047" />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            {/* Right - Sign In and Post A Jobs */}
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <Button 
                variant="outlined" 
                onClick={() => navigate('/signin')}
                sx={{ 
                  display: { xs: 'none', sm: 'flex' },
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
                Sign In
              </Button>

              <Button 
                variant="contained" 
                onClick={() => navigate('/signup')}
                sx={{ 
                  bgcolor: '#023047',
                  color: '#ffffff',
                  '&:hover': { bgcolor: '#011a26' },
                  textTransform: 'none',
                  px: 3
                }}
              >
                Post A Jobs
              </Button>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </Box>
  );
};

export default Header;
