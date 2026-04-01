'use client';
import { Box, Typography } from '@mui/material';
import { NEXUS_COLORS } from '@/constants/nexusaiData';

const FOOTER_LINKS = ['Models', 'Research', 'API', 'Privacy', 'Terms'];

const NexusFooter = () => (
  <Box
    sx={{
      backgroundColor: NEXUS_COLORS.bgDark,
      borderTop: '1px solid rgba(255,255,255,0.08)',
      py: 3,
      px: 4,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 2,
    }}
  >
    <Typography
      sx={{
        fontSize: '0.8125rem',
        color: 'rgba(255,255,255,0.45)',
        fontWeight: 500,
      }}
    >
      NexusAI Model Marketplace
    </Typography>
    <Box sx={{ display: 'flex', gap: 3 }}>
      {FOOTER_LINKS.map((link) => (
        <Typography
          key={link}
          sx={{
            fontSize: '0.8125rem',
            color: 'rgba(255,255,255,0.45)',
            cursor: 'pointer',
            fontWeight: 500,
            '&:hover': { color: 'rgba(255,255,255,0.8)' },
            transition: 'color 0.15s ease',
          }}
        >
          {link}
        </Typography>
      ))}
    </Box>
  </Box>
);

export default NexusFooter;
