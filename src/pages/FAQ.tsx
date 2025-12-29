import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  TextField,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  InputAdornment,
  Paper,
  Stack,
  Avatar
} from '@mui/material';
import {
  Search as SearchIcon,
  ExpandMore as ExpandMoreIcon,
  HelpOutline as HelpCircleIcon
} from '@mui/icons-material';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedPanels, setExpandedPanels] = useState<Set<number>>(new Set());

  const faqData: FAQItem[] = [
    {
      id: 1,
      question: "How do I reset my router to factory settings?",
      answer: "To reset your router: 1) Locate the reset button (usually a small recessed button on the back). 2) While the router is powered on, press and hold the reset button for 10-15 seconds using a paperclip. 3) Release the button and wait 2-3 minutes for the router to fully restart. 4) The router will return to its default settings, and you'll need to reconfigure your WiFi network name and password.",
      category: "Technical Support"
    },
    {
      id: 2,
      question: "How to understand my fiber optic internet bill?",
      answer: "Your fiber optic bill includes: 1) Monthly service fee for your internet plan speed (e.g., 100Mbps, 1Gbps). 2) Equipment rental fees for modem/router if applicable. 3) Taxes and regulatory fees. 4) Any one-time charges for installation or service calls. 5) Promotional discounts if you're in a contract period. The total amount due and payment due date are clearly marked at the top of your bill.",
      category: "Billing"
    },
    {
      id: 3,
      question: "How do I set up eSIM on my smartphone?",
      answer: "To set up eSIM: 1) Ensure your device supports eSIM technology. 2) Contact our customer service to activate eSIM service. 3) You'll receive a QR code via email. 4) Go to Settings > Cellular > Add Cellular Plan (iOS) or Settings > Network & Internet > Mobile Network (Android). 5) Scan the QR code with your camera. 6) Follow the on-screen prompts to complete setup. 7) You can now use your eSIM alongside your physical SIM card.",
      category: "Mobile Services"
    },
    {
      id: 4,
      question: "What are the available international roaming packages?",
      answer: "We offer several international roaming options: 1) Daily Pass ($10/day) - Unlimited data in 100+ countries. 2) Weekly Package ($45/week) - 5GB high-speed data internationally. 3) Monthly Global ($85/month) - 15GB data + unlimited texting. 4) Pay-per-use rates apply without a package. 5) Free roaming in Canada and Mexico with select plans. 6) You can add/remove packages anytime through our mobile app or website.",
      category: "Mobile Services"
    },
    {
      id: 5,
      question: "Why is my WiFi speed slower than advertised?",
      answer: "Several factors can affect WiFi speed: 1) Distance from router - speed decreases with distance and obstacles. 2) Number ofxxxxxxcted devices sharing bandwidth. 3) WiFi frequency band (5GHz is faster than 2.4GHz). 4) Interference from other electronics or neighboring networks. 5) Older devices may not support full speeds. 6) Time of day - peak hours may see network congestion. For best performance, use ethernet cable for high-bandwidth activities.",
      category: "Technical Support"
    },
    {
      id: 6,
      question: "How do I secure my home WiFi network?",
      answer: "To secure your WiFi network: 1) Change the default router admin password. 2) Use WPA3 or WPA2 security (avoid WEP). 3) Create a strong WiFi password with 12+ characters. 4) Change the default network name (SSID). 5) Disable WPS if not needed. 6) Enable guest network for visitors. 7) Keep router firmware updated. 8) Consider hiding your network name for added privacy. 9) Regularly monitor xxxxxcted devices and remove unknown ones.",
      category: "Security"
    },
    {
      id: 7,
      question: "How do I contact customer support?",
      answer: "Multiple ways to reach our support team: 1) Call our 24/7 hotline at 1-800-TELECOM for immediate assistance. 2) Live chat available on our website and mobile app. 3) Visit any of our retail store locations. 4) Submit a support ticket through your online account. 5) Social media support via Twitter @TelecomSupport. 6) Video chat support for technical troubleshooting. 7) Community forums for peer-to-peer help. Average wait times are displayed in real-time on our website.",
      category: "Support"
    },
    {
      id: 8,
      question: "What WiFi standards does my equipment support?",
      answer: "Our current equipment supports: 1) WiFi 6 (802.11ax) - Latest standard with speeds up to 9.6Gbps. 2) WiFi 5 (802.11ac) - Speeds up to 3.5Gbps, good for most homes. 3) Dual-band (2.4GHz and 5GHz) for maximum compatibility. 4) MU-MIMO technology for multiple devixxxxxxxxctions. 5) Beamforming for better signal direction. 6) Legacy support for older WiFi 4 (802.11n) devices. Check your equipment model number on our website for specific capabilities.",
      category: "Technical Support"
    }
  ];

  // Filter FAQs based on search query
  const filteredFAQs = faqData.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Auto-expand if only one result
  useEffect(() => {
    if (filteredFAQs.length === 1 && searchQuery.length > 0) {
      setExpandedPanels(new Set([filteredFAQs[0].id]));
    } else if (searchQuery.length === 0) {
      setExpandedPanels(new Set());
    }
  }, [filteredFAQs.length, searchQuery]);

  const handleAccordionChange = (panelId: number) => {
    const newExpandedPanels = new Set(expandedPanels);
    if (newExpandedPanels.has(panelId)) {
      newExpandedPanels.delete(panelId);
    } else {
      newExpandedPanels.add(panelId);
    }
    setExpandedPanels(newExpandedPanels);
  };

  return (
    <Box sx={{ 
      flexGrow: 1,
      display: 'flex',
      flexDirection: 'column'
    }}>
      <Container maxWidth="md" sx={{ pb: 4, pt: 2 }}>
        {/* Header Section */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Avatar sx={{ 
            width: 80, 
            height: 80, 
            backgroundColor: '#0062FF',
            margin: '0 auto',
            mb: 3
          }}>
            <HelpCircleIcon sx={{ fontSize: '2.5rem', color: 'white' }} />
          </Avatar>
          <Typography 
            variant="h3" 
            sx={{ 
              fontWeight: 800,
              color: '#1A2A35',
              fontFamily: 'Inter, sans-serif',
              mb: 2
            }}
          >
            Help Center
          </Typography>
          <Typography 
            variant="body1" 
            color="text.secondary"
            sx={{ fontSize: '1.2rem', maxWidth: 600, margin: '0 auto' }}
          >
            Find quick answers to common questions about our telecom services, technical support, and billing.
          </Typography>
        </Box>

        {/* Search Bar */}
        <Paper 
          elevation={0}
          sx={{ 
            p: 4, 
            borderRadius: '16px',
            border: '1px solid #E0E0E0',
            backgroundColor: '#FFFFFF',
            mb: 4
          }}
        >
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search our FAQ database..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: '#0062FF' }} />
                </InputAdornment>
              ),
              sx: {
                borderRadius: '50px',
                backgroundColor: '#F9F9F9',
                border: '2px solid transparent',
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: '#F5F7FA',
                  borderColor: '#0062FF'
                },
                '&.Mui-focused': {
                  backgroundColor: 'white',
                  borderColor: '#0062FF',
                  boxShadow: '0px 4px 20px rgba(0, 98, 255, 0.15)'
                },
                '& .MuiOutlinedInput-notchedOutline': {
                  border: 'none'
                }
              }
            }}
            sx={{
              '& .MuiInputBase-input': {
                padding: '16px 20px',
                fontSize: '1.1rem',
                color: '#1A2A35'
              }
            }}
          />
        </Paper>

        {/* Results Counter */}
        {searchQuery && (
          <Box sx={{ mb: 3 }}>
            <Typography 
              variant="body2" 
              color="text.secondary"
              sx={{ textAlign: 'center' }}
            >
              {filteredFAQs.length} result{filteredFAQs.length !== 1 ? 's' : ''} found
              {searchQuery && ` for "${searchQuery}"`}
            </Typography>
          </Box>
        )}

        {/* FAQ Accordions */}
        <Stack spacing={2}>
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq) => (
              <Accordion
                key={faq.id}
                expanded={expandedPanels.has(faq.id)}
                onChange={() => handleAccordionChange(faq.id)}
                elevation={0}
                sx={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '12px !important',
                  border: '1px solid #E8EDF4',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    boxShadow: '0px 4px 20px rgba(0, 98, 255, 0.08)',
                    borderColor: '#0062FF'
                  },
                  '&.Mui-expanded': {
                    boxShadow: '0px 8px 32px rgba(0, 98, 255, 0.12)',
                    borderColor: '#0062FF'
                  },
                  '&:before': {
                    display: 'none'
                  }
                }}
              >
                <AccordionSummary
                  expandIcon={
                    <ExpandMoreIcon 
                      sx={{ 
                        color: expandedPanels.has(faq.id) ? '#0062FF' : '#5A6B7D',
                        transition: 'color 0.2s ease'
                      }} 
                    />
                  }
                  sx={{
                    padding: '20px 24px',
                    '& .MuiAccordionSummary-content': {
                      margin: 0,
                      alignItems: 'center'
                    }
                  }}
                >
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ width: '100%' }}>
                    <Box sx={{ 
                      width: 6,
                      height: 40,
                      borderRadius: '3px',
                      backgroundColor: expandedPanels.has(faq.id) ? '#0062FF' : '#E0E6ED',
                      transition: 'all 0.2s ease'
                    }} />
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography 
                        variant="h6" 
                        sx={{ 
                          fontWeight: 600,
                          color: expandedPanels.has(faq.id) ? '#0062FF' : '#1A2A35',
                          transition: 'color 0.2s ease'
                        }}
                      >
                        {faq.question}
                      </Typography>
                      <Typography 
                        variant="caption" 
                        sx={{ 
                          color: '#5A6B7D',
                          fontWeight: 500,
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px'
                        }}
                      >
                        {faq.category}
                      </Typography>
                    </Box>
                  </Stack>
                </AccordionSummary>
                <AccordionDetails sx={{ 
                  padding: '0 24px 24px 32px',
                  backgroundColor: '#FAFBFC'
                }}>
                  <Typography 
                    variant="body1" 
                    sx={{ 
                      color: '#1A2A35',
                      lineHeight: 1.7,
                      fontSize: '1rem'
                    }}
                  >
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))
          ) : (
            /* No Results Found */
            <Paper 
              elevation={0}
              sx={{ 
                p: 6, 
                borderRadius: '16px',
                border: '1px solid #E0E0E0',
                backgroundColor: '#FFFFFF',
                textAlign: 'center'
              }}
            >
              <Avatar sx={{ 
                width: 80, 
                height: 80, 
                backgroundColor: 'rgba(90, 107, 125, 0.1)',
                color: '#5A6B7D',
                margin: '0 auto',
                mb: 3
              }}>
                <SearchIcon sx={{ fontSize: '2rem' }} />
              </Avatar>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 600,
                  color: '#1A2A35',
                  mb: 2
                }}
              >
                No results found
              </Typography>
              <Typography 
                variant="body1" 
                color="text.secondary"
                sx={{ maxWidth: 400, margin: '0 auto', mb: 3 }}
              >
                We couldn't find any FAQs matching "{searchQuery}". Try searching with different keywords or browse our categories.
              </Typography>
              <Typography 
                variant="body2" 
                color="text.secondary"
              >
                Still need help? <span style={{ color: '#0062FF', fontWeight: 600 }}>Contact our support team</span>
              </Typography>
            </Paper>
          )}
        </Stack>

        {/* Contact Support Footer */}
        <Paper 
          elevation={0}
          sx={{ 
            p: 4, 
            borderRadius: '16px',
            border: '1px solid #E0E0E0',
            backgroundColor: '#FFFFFF',
            mt: 4,
            textAlign: 'center'
          }}
        >
          <Typography 
            variant="h6" 
            sx={{ 
              fontWeight: 600,
              color: '#1A2A35',
              mb: 1
            }}
          >
            Still have questions?
          </Typography>
          <Typography 
            variant="body1" 
            color="text.secondary"
            sx={{ mb: 2 }}
          >
            Our customer support team is available 24/7 to help you with any questions.
          </Typography>
          <Typography 
            variant="body2" 
            sx={{ 
              color: '#0062FF',
              fontWeight: 600,
              cursor: 'pointer',
              '&:hover': {
                textDecoration: 'underline'
              }
            }}
          >
            ���� 1-800-TELECOM ��� ���� Live Chat ��� ���� support@helpdesk.com
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default FAQ;