import { Box, Container, Grid, TextField, Button, Typography, Checkbox, FormControlLabel, Select, MenuItem, FormControl, InputLabel, InputAdornment, IconButton, Divider, Dialog, DialogTitle, DialogContent, DialogActions, DialogContentText } from '@mui/material';
import { Briefcase, Eye, EyeOff, Facebook, ArrowRight, Building } from 'lucide-react';
import chessPattern from '@/assets/chess-pattern.png';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

const SignUp = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    accountType: 'employers',
    fullName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });
  const [termsDialogOpen, setTermsDialogOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/verify-email');
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex' }}>
      {/* Left Side - Form */}
      <Box sx={{ flex: { xs: '1', md: '0 0 45%' }, bgcolor: 'white', display: 'flex', alignItems: 'center', py: 4 }}>
        <Container maxWidth="sm">
          <Link to="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '32px' }}>
            <Briefcase size={28} color="#023047" />
            <Typography variant="h6" sx={{ color: 'foreground', fontWeight: 600 }}>
              MyJob
            </Typography>
          </Link>

          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
            Create account.
          </Typography>
          <Typography variant="body2" sx={{ mb: 4, color: 'text.secondary' }}>
            Already have account? <Link to="/signin" style={{ color: '#023047', textDecoration: 'none' }}>Log In</Link>
          </Typography>

          <form onSubmit={handleSubmit}>
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Account Type</InputLabel>
              <Select
                value={formData.accountType}
                label="Account Type"
                onChange={(e) => setFormData({ ...formData, accountType: e.target.value })}
              >
                <MenuItem value="candidates">Candidates</MenuItem>
                <MenuItem value="employers">Employers</MenuItem>
              </Select>
            </FormControl>

            <Grid container spacing={2} sx={{ mb: 2 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Full Name"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Username"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                />
              </Grid>
            </Grid>

            <TextField
              fullWidth
              label="Email address"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              sx={{ mb: 2 }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />

            <TextField
              fullWidth
              label="Confirm Password"
              type={showConfirmPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              sx={{ mb: 2 }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)} edge="end">
                      {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />

            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.agreeTerms}
                  onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                />
              }
              label={
                <Typography variant="body2">
                  I've read and agree with your{' '}
                  <Link 
                    to="#" 
                    onClick={(e) => {
                      e.preventDefault();
                      setTermsDialogOpen(true);
                    }}
                    style={{ color: '#023047', textDecoration: 'none', cursor: 'pointer' }}
                  >
                    Terms of Services
                  </Link>
                </Typography>
              }
              sx={{ mb: 3 }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              endIcon={<ArrowRight />}
              sx={{ mb: 3 }}
            >
              Create Account
            </Button>

            <Divider sx={{ mb: 3 }}>or</Divider>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<Facebook size={20} />}
              >
                Sign up with Facebook
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<img src="https://www.google.com/favicon.ico" alt="Google" width="20" />}
              >
                Sign up with Google
              </Button>
            </Box>
          </form>
        </Container>
      </Box>

      {/* Terms and Conditions Dialog */}
      <Dialog 
        open={termsDialogOpen} 
        onClose={() => setTermsDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 700, fontSize: '1.5rem' }}>
          Terms of Services
        </DialogTitle>
        <DialogContent>
          <DialogContentText component="div">
            <Typography variant="body1" sx={{ mb: 2, fontWeight: 600 }}>
              Last Updated: {new Date().toLocaleDateString()}
            </Typography>
            
            <Typography variant="body1" sx={{ mb: 2 }}>
              <strong>1. Acceptance of Terms</strong>
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
              By accessing and using MyJob, you accept and agree to be bound by the terms and provision of this agreement. 
              If you do not agree to abide by the above, please do not use this service.
            </Typography>

            <Typography variant="body1" sx={{ mb: 2 }}>
              <strong>2. User Accounts</strong>
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
              You are responsible for maintaining the confidentiality of your account and password. You agree to accept 
              responsibility for all activities that occur under your account or password. You must be at least 18 years 
              old to create an account.
            </Typography>

            <Typography variant="body1" sx={{ mb: 2 }}>
              <strong>3. User Responsibilities</strong>
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
              You agree to provide accurate, current, and complete information during the registration process. You agree 
              not to use the service for any unlawful purpose or to solicit others to perform unlawful acts. You agree not 
              to violate any local, state, national, or international law or regulation.
            </Typography>

            <Typography variant="body1" sx={{ mb: 2 }}>
              <strong>4. Job Postings and Applications</strong>
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
              Employers are responsible for the accuracy of job postings. Candidates are responsible for the accuracy of 
              their applications and resumes. MyJob does not guarantee job placement or hiring outcomes.
            </Typography>

            <Typography variant="body1" sx={{ mb: 2 }}>
              <strong>5. Privacy Policy</strong>
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
              Your use of MyJob is also governed by our Privacy Policy. Please review our Privacy Policy to understand our 
              practices regarding the collection and use of your personal information.
            </Typography>

            <Typography variant="body1" sx={{ mb: 2 }}>
              <strong>6. Prohibited Activities</strong>
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
              You may not use the service to transmit any viruses, malware, or other harmful code. You may not attempt to 
              gain unauthorized access to any portion of the service. You may not use automated systems to access the 
              service without permission.
            </Typography>

            <Typography variant="body1" sx={{ mb: 2 }}>
              <strong>7. Intellectual Property</strong>
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
              The service and its original content, features, and functionality are owned by MyJob and are protected by 
              international copyright, trademark, patent, trade secret, and other intellectual property laws.
            </Typography>

            <Typography variant="body1" sx={{ mb: 2 }}>
              <strong>8. Limitation of Liability</strong>
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
              MyJob shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting 
              from your use of or inability to use the service.
            </Typography>

            <Typography variant="body1" sx={{ mb: 2 }}>
              <strong>9. Changes to Terms</strong>
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
              We reserve the right to modify these terms at any time. We will notify users of any material changes. Your 
              continued use of the service after such modifications constitutes acceptance of the updated terms.
            </Typography>

            <Typography variant="body1" sx={{ mb: 2 }}>
              <strong>10. Contact Information</strong>
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              If you have any questions about these Terms of Services, please contact us at support@myjob.com or call 
              +1-202-555-0178.
            </Typography>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setTermsDialogOpen(false)} color="primary">
            Close
          </Button>
          <Button 
            onClick={() => {
              setFormData({ ...formData, agreeTerms: true });
              setTermsDialogOpen(false);
            }}
            variant="contained"
            color="primary"
          >
            I Agree
          </Button>
        </DialogActions>
      </Dialog>

      {/* Right Side - Info */}
      <Box 
        sx={{ 
          flex: { xs: '0', md: '0 0 55%' },
          display: { xs: 'none', md: 'flex' },
          backgroundImage: `url(${chessPattern})`,
          backgroundSize: '100% 100%',
          backgroundRepeat: 'no-repeat',
          color: 'white',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          alignItems: 'center',
          p: 6,
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            bgcolor: 'rgba(30, 41, 59, 0.85)',
            zIndex: 0
          }
        }}
      >

        <Box sx={{ textAlign: 'center', zIndex: 1, maxWidth: 600, pb: 8 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 6, lineHeight: 1.3 }}>
            Over 1,75,324 candidates waiting for good employees.
          </Typography>

          <Grid container spacing={4}>
            <Grid item xs={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Briefcase size={40} style={{ marginBottom: 16 }} />
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                  1,75,324
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Live Job
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Building size={40} style={{ marginBottom: 16 }} />
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                  97,354
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Companies
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Briefcase size={40} style={{ marginBottom: 16 }} />
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                  7,532
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  New Jobs
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
};

export default SignUp;
