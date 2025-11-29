import { Container, Box, Typography, Button, Chip, Card, CardContent, IconButton, Dialog, DialogTitle, DialogContent, TextField, Select, MenuItem, FormControl, InputLabel, Grid } from '@mui/material';
import { MapPin, Clock, Bookmark, ArrowRight, ArrowLeft, Briefcase, DollarSign, Calendar, X, Bold, Italic, Underline, Link as LinkIcon, List as ListIcon, ListOrdered } from 'lucide-react';
import { Phone as PhoneIcon, Email as EmailIcon } from '@mui/icons-material';
import { Facebook, Twitter, Pinterest, Instagram as InstagramIcon, YouTube as YouTubeIcon } from '@mui/icons-material';
import AuthHeader from '@/components/AuthHeader';
import { useState, useRef, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const JobDetails = () => {
  const { id } = useParams();
  const [applyOpen, setApplyOpen] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [selectedResume, setSelectedResume] = useState<File | null>(null);
  const coverLetterRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (applyOpen && coverLetterRef.current && !coverLetterRef.current.innerHTML) {
      coverLetterRef.current.innerHTML = coverLetter || '';
    }
  }, [applyOpen]);

  // Jobs data with unique information for each job
  const jobsData: Record<string, any> = {
    '1': {
      company: 'Reddit',
      title: 'Senior UX Designer',
      type: 'Full Time',
      featured: true,
      logo: '👽',
      logoColor: '#FF4500',
      website: 'https://reddit.com',
      phone: '+1-202-555-0145',
      email: 'careers@reddit.com',
      location: 'San Francisco, California',
      description: 'We are looking for an experienced Senior UX Designer to join our team and help shape the future of online communities. You will work on designing user experiences that make Reddit more engaging and accessible.',
      responsibilities: [
        'Design user interfaces and experiences for web and mobile platforms',
        'Collaborate with product managers and engineers to define product strategy',
        'Create wireframes, prototypes, and high-fidelity designs',
        'Conduct user research and usability testing',
        'Work with design systems and maintain design consistency',
        'Present design solutions to stakeholders and gather feedback',
        'Iterate on designs based on user feedback and data insights',
        'Mentor junior designers and contribute to design culture'
      ],
      expireDate: 'June 30, 2021',
      postedDate: '14 June, 2021',
      expireIn: '14 July, 2021',
      education: 'Graduation',
      salary: '$50k-80k/month',
      experience: '10-15 Years'
    },
    '2': {
      company: 'Instagram',
      title: 'Senior UX Designer',
      type: 'Full Time',
      featured: true,
      logo: '📸',
      logoColor: '#E1306C',
      website: 'https://instagram.com',
      phone: '(406) 555-0120',
      email: 'career@instagram.com',
      location: 'New York, USA',
      description: 'Integer aliquet pretium consequat. Donec et sapien id leo accumsan pellentesque eget maximus tellus. Duis et est ac leo rhoncus tincidunt vitae vehicula augue.',
      responsibilities: [
        'Quisque semper gravida est et consectetur.',
        'Curabitur blandit lorem velit, vitae pretium leo placerat eget.',
        'Morbi mattis in ipsum ac tempus.',
        'Curabitur eu vehicula libero. Vestibulum sed purus ullamcorper, lobortis lectus nec,',
        'vulputate turpis. Quisque ante odio, iaculis a porttitor sit amet.',
        'lobortis vel lectus. Nulla at risus vel diam.',
        'commodo feugiat. Nullam laoreet, diam placerat dapibus tincidunt.',
        'odio metus posuere lorem, id condimentum nelit nec velit nec neque.'
      ],
      expireDate: 'June 30, 2021',
      postedDate: '14 June, 2021',
      expireIn: '14 July, 2021',
      education: 'Graduation',
      salary: '$50k-80k/month',
      experience: '10-15 Years'
    },
    '3': {
      company: 'Google',
      title: 'Senior UX Designer',
      type: 'Full Time',
      featured: true,
      logo: 'G',
      logoColor: '#4285F4',
      website: 'https://google.com',
      phone: '+1-650-253-0000',
      email: 'jobs@google.com',
      location: 'Mountain View, California',
      description: 'Join Google\'s design team to create innovative user experiences for millions of users worldwide. Work on cutting-edge products and help shape the future of technology.',
      responsibilities: [
        'Design user-centered experiences for Google products',
        'Work with cross-functional teams including engineering and product',
        'Create comprehensive design systems and guidelines',
        'Conduct user research and translate insights into design solutions',
        'Prototype and test design concepts',
        'Present and defend design decisions to stakeholders'
      ],
      expireDate: 'July 15, 2021',
      postedDate: '15 June, 2021',
      expireIn: '15 July, 2021',
      education: 'Master Degree',
      salary: '$80k-120k/month',
      experience: '7-10 Years'
    },
    '4': {
      company: 'Apple',
      title: 'Senior UX Designer',
      type: 'Full Time',
      featured: false,
      logo: '🍎',
      logoColor: '#000000',
      website: 'https://apple.com',
      phone: '+1-408-996-1010',
      email: 'jobs@apple.com',
      location: 'Cupertino, California',
      description: 'Design beautiful and intuitive user experiences for Apple products. Work on iOS, macOS, and other platforms to create seamless user interactions.',
      responsibilities: [
        'Design interfaces for Apple ecosystem products',
        'Collaborate with industrial design and engineering teams',
        'Create design specifications and guidelines',
        'Prototype interactions and animations',
        'Ensure design consistency across platforms'
      ],
      expireDate: 'August 1, 2021',
      postedDate: '20 June, 2021',
      expireIn: '1 August, 2021',
      education: 'Bachelor Degree',
      salary: '$90k-130k/month',
      experience: '8-12 Years'
    },
    '5': {
      company: 'Facebook',
      title: 'Senior UX Designer',
      type: 'Full Time',
      featured: true,
      logo: 'f',
      logoColor: '#1877F2',
      website: 'https://facebook.com',
      phone: '+1-650-543-4800',
      email: 'careers@facebook.com',
      location: 'Menlo Park, California',
      description: 'Design social experiences that connect billions of people around the world. Work on Facebook, Messenger, and other Meta products.',
      responsibilities: [
        'Design social features and interactions',
        'Work on mobile and web platforms',
        'Create user flows and wireframes',
        'Collaborate with research and data science teams',
        'Design for accessibility and international audiences'
      ],
      expireDate: 'July 20, 2021',
      postedDate: '18 June, 2021',
      expireIn: '20 July, 2021',
      education: 'Graduation',
      salary: '$85k-115k/month',
      experience: '6-9 Years'
    },
    '6': {
      company: 'Microsoft',
      title: 'Senior UX Designer',
      type: 'Full Time',
      featured: false,
      logo: 'M',
      logoColor: '#00A4EF',
      website: 'https://microsoft.com',
      phone: '+1-425-882-8080',
      email: 'jobs@microsoft.com',
      location: 'Redmond, Washington',
      description: 'Design enterprise software and cloud services that empower organizations worldwide. Work on Office, Azure, and other Microsoft products.',
      responsibilities: [
        'Design enterprise software interfaces',
        'Create design systems for Microsoft products',
        'Work with product managers and developers',
        'Design for productivity and efficiency',
        'Ensure accessibility and compliance standards'
      ],
      expireDate: 'August 5, 2021',
      postedDate: '22 June, 2021',
      expireIn: '5 August, 2021',
      education: 'Master Degree',
      salary: '$75k-105k/month',
      experience: '7-11 Years'
    }
  };

  // Get current job data based on ID, default to Instagram if not found
  const currentJob = jobsData[id || '2'] || jobsData['2'];

  const relatedJobs = [
    {
      id: 'r1',
      company: 'Freepik',
      title: 'Visual Designer',
      location: 'China',
      type: 'Full Time',
      salary: '$10K-$15K',
      tag: 'Featured',
      logo: 'FP',
      logoBg: '#3558F4',
    },
    {
      id: 'r2',
      company: 'Upwork',
      title: 'Technical Support Specialist',
      location: 'France',
      type: 'Full Time',
      salary: '$35K-$40K',
      logo: 'Up',
      logoBg: '#4ADE80',
    },
    {
      id: 'r3',
      company: 'Facebook',
      title: 'Software Engineer',
      location: 'United Kingdom',
      type: 'Part Time',
      salary: '$15K-$20K',
      logo: 'f',
      logoBg: '#2563EB',
    },
    {
      id: 'r4',
      company: 'Microsoft',
      title: 'Product Designer',
      location: 'Australia',
      type: 'Full Time',
      salary: '$40K-$50K',
      logo: 'ms',
      logoBg: '#F97316',
    },
    {
      id: 'r5',
      company: 'Youtube',
      title: 'Interaction Designer',
      location: 'Germany',
      type: 'Full Time',
      salary: '$20K-$25K',
      logo: 'YT',
      logoBg: '#EF4444',
    },
    {
      id: 'r6',
      company: 'Dribbble',
      title: 'Product Designer',
      location: 'Remote',
      type: 'Full Time',
      salary: '$60K-$90K',
      logo: 'Db',
      logoBg: '#EC4899',
    },
    {
      id: 'r7',
      company: 'Behance',
      title: 'UI/UX Specialist',
      location: 'Netherlands',
      type: 'Contract Base',
      salary: '$40K-$70K',
      logo: 'Be',
      logoBg: '#3B82F6',
    },
    {
      id: 'r8',
      company: 'Figma',
      title: 'Design Systems Engineer',
      location: 'USA',
      type: 'Full Time',
      salary: '$90K-$120K',
      logo: 'Fg',
      logoBg: 'linear-gradient(135deg,#22C55E,#EF4444)',
    },
  ];

  return (
    <Box>
      <AuthHeader />
      
      {/* Page heading + breadcrumb — centered container with spacing like the design */}
      <Box sx={{ bgcolor: 'hsl(220, 40%, 98%)', py: 4 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Job Details
            </Typography>

            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Home / Find Job / Graphics & Design / Job Details
            </Typography>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
          <Grid container spacing={4}>
          <Grid item xs={12} md={8}>
            <Box sx={{ display: 'flex', gap: 3, mb: 4, alignItems: 'flex-start' }}>
              <Box sx={{ 
                width: 80, 
                height: 80, 
                borderRadius: 2, 
                bgcolor: currentJob.logoColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
                color: 'white'
              }}>
                {currentJob.logo}
              </Box>
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', gap: 1, mb: 1, alignItems: 'center' }}>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {currentJob.title}
                  </Typography>
                  {currentJob.featured && (
                    <Chip label="Featured" size="small" sx={{ bgcolor: 'rgba(255,193,7,0.1)', color: '#ffc107' }} />
                  )}
                  <Chip label={currentJob.type} size="small" color="primary" />
                </Box>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', color: 'text.secondary', mb: 2, fontSize: '0.95rem', flexWrap: 'wrap' }}>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                    <LinkIcon size={14} />
                    <a href={currentJob.website} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                      {currentJob.website.replace('https://', '')}
                    </a>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                    <PhoneIcon sx={{ width: 16, height: 16, color: '#6B7280' }} />
                    <a href={`tel:${currentJob.phone.replace(/[^0-9+]/g, '')}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                      {currentJob.phone}
                    </a>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                    <EmailIcon sx={{ width: 16, height: 16, color: '#6B7280' }} />
                    <a href={`mailto:${currentJob.email}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                      {currentJob.email}
                    </a>
                  </Box>
                </Box>
              </Box>
              {/* apply/bookmark moved to right column for screenshot-aligned layout */}
            </Box>

            <Card sx={{ mb: 4 }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
                  Job Description
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.8 }}>
                  {currentJob.description}
                </Typography>
              </CardContent>
            </Card>

            <Card sx={{ mb: 4 }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
                  Responsibilities
                </Typography>
                <Box component="ul" sx={{ pl: 3, listStyleType: 'disc', listStylePosition: 'outside', '& li': { mb: 1, color: 'text.secondary' } }}>
                  {currentJob.responsibilities.map((resp: string, index: number) => (
                    <li key={index}>{resp}</li>
                  ))}
                </Box>
              </CardContent>
            </Card>

            {/* share row */}
            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
              <Typography variant="body2" sx={{ color: 'text.secondary', minWidth: 120 }}>
                Share this job:
              </Typography>
              <Button startIcon={<Facebook />} variant="outlined" size="small">Facebook</Button>
              <Button startIcon={<Twitter />} variant="outlined" size="small">Twitter</Button>
              <Button startIcon={<Pinterest />} variant="outlined" size="small">Pinterest</Button>
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            {/* Top-right action area: bookmark + Apply button + expiry */}
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mb: 1 }}>
              <IconButton sx={{ border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
                <Bookmark size={18} />
              </IconButton>
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowRight />}
                onClick={() => setApplyOpen(true)}
              >
                Apply Now
              </Button>
            </Box>

            <Typography variant="body2" sx={{ color: '#DC3545', textAlign: 'right', mb: 2 }}>
              Job expire in: {currentJob.expireDate}
            </Typography>

            <Card sx={{ mb: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Job Overview</Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6} sm={6} md={6}>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                      <Calendar size={18} />
                      <Box>
                        <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary' }}>JOB POSTED</Typography>
                        <Typography sx={{ fontWeight: 600 }}>{currentJob.postedDate}</Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={6} sm={6} md={6}>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                      <Clock size={18} />
                      <Box>
                        <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary' }}>JOB EXPIRE IN</Typography>
                        <Typography sx={{ fontWeight: 600 }}>{currentJob.expireIn}</Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={6} sm={6} md={6}>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                      <Briefcase size={18} />
                      <Box>
                        <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary' }}>EDUCATION</Typography>
                        <Typography sx={{ fontWeight: 600 }}>{currentJob.education}</Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={6} sm={6} md={6}>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                      <DollarSign size={18} />
                      <Box>
                        <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary' }}>SALARY</Typography>
                        <Typography sx={{ fontWeight: 600 }}>{currentJob.salary}</Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={6} sm={6} md={6}>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                      <MapPin size={18} />
                      <Box>
                        <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary' }}>LOCATION</Typography>
                        <Typography sx={{ fontWeight: 600 }}>{currentJob.location}</Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={6} sm={6} md={6}>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                      <Briefcase size={18} />
                      <Box>
                        <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary' }}>JOB TYPE</Typography>
                        <Typography sx={{ fontWeight: 600 }}>{currentJob.type}</Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={12} sm={12} md={12}>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                      <Clock size={18} />
                      <Box>
                        <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary' }}>EXPERIENCE</Typography>
                        <Typography sx={{ fontWeight: 600 }}>{currentJob.experience}</Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
            {/* removed duplicate right-column detail card (Salary/Expire/Education/Location/Job Type) per request */}

            <Card>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                  <Box sx={{ 
                    width: 64, 
                    height: 64, 
                    borderRadius: 2, 
                    bgcolor: currentJob.logoColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    color: 'white'
                  }}>
                    {currentJob.logo}
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                      {currentJob.company}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {currentJob.company === 'Reddit' ? 'Social news aggregation platform' :
                       currentJob.company === 'Instagram' ? 'Social networking service' :
                       currentJob.company === 'Google' ? 'Technology company' :
                       currentJob.company === 'Apple' ? 'Technology corporation' :
                       currentJob.company === 'Facebook' ? 'Social media platform' :
                       currentJob.company === 'Microsoft' ? 'Technology corporation' :
                       'Technology company'}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                    <Box sx={{ width: 44, height: 44, borderRadius: '50%', bgcolor: 'linear-gradient(135deg,#E1306C,#F77737)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <InstagramIcon sx={{ color: 'white' }} />
                    </Box>
                    <Box />
                  </Box>

                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 0.5 }}>
                    <strong>Founded in:</strong> {
                      currentJob.company === 'Reddit' ? 'June 23, 2005' :
                      currentJob.company === 'Instagram' ? 'October 6, 2010' :
                      currentJob.company === 'Google' ? 'September 4, 1998' :
                      currentJob.company === 'Apple' ? 'April 1, 1976' :
                      currentJob.company === 'Facebook' ? 'February 4, 2004' :
                      currentJob.company === 'Microsoft' ? 'April 4, 1975' :
                      'N/A'
                    }
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 0.5 }}>
                    <strong>Organization type:</strong> Private Company
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 0.5 }}>
                    <strong>Company size:</strong> {
                      currentJob.company === 'Reddit' ? '500-1000 Employees' :
                      currentJob.company === 'Instagram' ? '1000-5000 Employees' :
                      currentJob.company === 'Google' ? '100000+ Employees' :
                      currentJob.company === 'Apple' ? '150000+ Employees' :
                      currentJob.company === 'Facebook' ? '70000+ Employees' :
                      currentJob.company === 'Microsoft' ? '200000+ Employees' :
                      '100-500 Employees'
                    }
                  </Typography>

                  <Box sx={{ mt: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <PhoneIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>{currentJob.phone}</Typography>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <EmailIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>{currentJob.email}</Typography>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <LinkIcon size={16} />
                      <a href={currentJob.website} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                        {currentJob.website}
                      </a>
                    </Box>
                  </Box>

                {/* social icons for the company */}
                <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                  <IconButton size="small" aria-label="facebook"><Facebook sx={{ color: '#1877F2' }} /></IconButton>
                  <IconButton size="small" aria-label="twitter"><Twitter sx={{ color: '#1DA1F2' }} /></IconButton>
                  <IconButton size="small" aria-label="instagram"><InstagramIcon sx={{ color: '#E1306C' }} /></IconButton>
                  <IconButton size="small" aria-label="youtube"><YouTubeIcon sx={{ color: '#FF0000' }} /></IconButton>
                </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Related Jobs */}
      <Container maxWidth="lg" sx={{ mt: 4, mb: 12 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Related Jobs
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton size="small" sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
              <ArrowLeft size={16} />
            </IconButton>
            <IconButton size="small" sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
              <ArrowRight size={16} />
            </IconButton>
          </Box>
        </Box>

        <Grid container spacing={3}>
          {relatedJobs.map((job) => (
            <Grid item xs={12} sm={6} md={4} key={job.id}>
              <Card sx={{ height: '100%', borderRadius: 3, boxShadow: '0 12px 35px rgba(15, 23, 42, 0.05)' }}>
                <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: 2,
                          background: job.logoBg,
                          color: 'white',
                          fontWeight: 700,
                          fontSize: 16,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          textTransform: 'uppercase',
                        }}
                      >
                        {job.logo}
                      </Box>
                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                          {job.company}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
                          <MapPin size={14} />
                          <Typography variant="body2">{job.location}</Typography>
                        </Box>
                      </Box>
                    </Box>
                    {job.tag && (
                      <Chip
                        label={job.tag}
                        size="small"
                        sx={{
                          bgcolor: 'rgba(248, 113, 113, 0.15)',
                          color: '#F97316',
                          height: 26,
                          fontWeight: 600,
                        }}
                      />
                    )}
                  </Box>

                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {job.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {job.type} • {job.salary}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Apply Dialog */}
      <Dialog open={applyOpen} onClose={() => setApplyOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Apply Job: {currentJob.title}
          </Typography>
          <IconButton onClick={() => setApplyOpen(false)}>
            <X size={20} />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
              Choose Resume
            </Typography>
            <Button 
              variant="outlined" 
              component="label" 
              fullWidth
              sx={{ 
                py: 1.5,
                borderStyle: 'dashed',
                borderWidth: 2,
                textTransform: 'none'
              }}
            >
              {selectedResume ? selectedResume.name : 'Choose Resume File'}
              <input
                type="file"
                hidden
                accept=".pdf,.doc,.docx"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setSelectedResume(file);
                  }
                }}
              />
            </Button>
            {selectedResume && (
              <Box sx={{ mt: 1.5, p: 1.5, bgcolor: 'rgba(2, 48, 71, 0.05)', borderRadius: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {selectedResume.name} ({(selectedResume.size / 1024).toFixed(2)} KB)
                </Typography>
                <IconButton 
                  size="small" 
                  onClick={() => setSelectedResume(null)}
                  sx={{ color: 'error.main' }}
                >
                  <X size={16} />
                </IconButton>
              </Box>
            )}
          </Box>

          <Typography variant="subtitle2" sx={{ mb: 1 }}>
            Cover Letter
          </Typography>
          
          <Box sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', gap: 1, mb: 1, p: 1, border: '1px solid', borderColor: 'divider', borderRadius: 1, bgcolor: 'background.paper' }}>
              <IconButton 
                size="small" 
                onClick={() => handleFormat('bold')}
                sx={{ '&:hover': { bgcolor: 'action.hover' } }}
                title="Bold"
              >
                <Bold size={18} />
              </IconButton>
              <IconButton 
                size="small" 
                onClick={() => handleFormat('italic')}
                sx={{ '&:hover': { bgcolor: 'action.hover' } }}
                title="Italic"
              >
                <Italic size={18} />
              </IconButton>
              <IconButton 
                size="small" 
                onClick={() => handleFormat('underline')}
                sx={{ '&:hover': { bgcolor: 'action.hover' } }}
                title="Underline"
              >
                <Underline size={18} />
              </IconButton>
              <IconButton 
                size="small" 
                onClick={handleLink}
                sx={{ '&:hover': { bgcolor: 'action.hover' } }}
                title="Insert Link"
              >
                <LinkIcon size={18} />
              </IconButton>
              <IconButton 
                size="small" 
                onClick={() => handleFormat('insertUnorderedList')}
                sx={{ '&:hover': { bgcolor: 'action.hover' } }}
                title="Bullet List"
              >
                <ListIcon size={18} />
              </IconButton>
              <IconButton 
                size="small" 
                onClick={() => handleFormat('insertOrderedList')}
                sx={{ '&:hover': { bgcolor: 'action.hover' } }}
                title="Numbered List"
              >
                <ListOrdered size={18} />
              </IconButton>
            </Box>
            
            <Box
              ref={coverLetterRef}
              contentEditable
              suppressContentEditableWarning
              onInput={(e) => {
                if (coverLetterRef.current) {
                  setCoverLetter(coverLetterRef.current.innerHTML);
                }
              }}
              onBlur={() => {
                if (coverLetterRef.current) {
                  setCoverLetter(coverLetterRef.current.innerHTML);
                }
              }}
              data-placeholder="Write down your biography here. Let the employers know who you are..."
              sx={{
                minHeight: 150,
                p: 2,
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 1,
                bgcolor: 'background.paper',
                outline: 'none',
                '&:focus': {
                  borderColor: 'primary.main',
                  borderWidth: 2
                },
                '&:empty:before': {
                  content: 'attr(data-placeholder)',
                  color: 'text.disabled',
                  pointerEvents: 'none'
                }
              }}
            />
          </Box>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button variant="outlined" fullWidth onClick={() => setApplyOpen(false)}>
              Cancel
            </Button>
            <Button variant="contained" fullWidth endIcon={<ArrowRight />}>
              Apply Now
            </Button>
          </Box>
        </DialogContent>
      </Dialog>

    </Box>
  );
};

export default JobDetails;
