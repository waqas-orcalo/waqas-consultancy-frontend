'use client';
import { useState } from 'react';
import { Box, Typography, Paper, Grid } from '@mui/material';
import { AI_LABS, NEXUS_COLORS } from '@/constants/nexusaiData';
import { styles } from './styles';

interface AILabsSectionProps {
  onLabClick?: (labId: string) => void;
}

const AILabsSection = ({ onLabClick }: AILabsSectionProps) => {
  const [hoveredLab, setHoveredLab] = useState<string | null>(null);

  return (
    <Box sx={styles.wrapper()}>
      <Box sx={styles.maxWidth()}>
        <Box sx={styles.header()}>
          <Typography sx={styles.title()}>Browse by AI Lab</Typography>
          <Box sx={styles.seeAll()} onClick={() => onLabClick?.('all')}>
            <Typography
              sx={{
                fontSize: '0.875rem',
                fontWeight: 600,
                color: NEXUS_COLORS.primary,
              }}
            >
              See all labs →
            </Typography>
          </Box>
        </Box>
        <Grid container spacing={2}>
          {AI_LABS.map((lab) => (
            <Grid item xs={6} sm={4} md={3} lg={1.09} key={lab.id}>
              <Paper
                elevation={0}
                onClick={() => onLabClick?.(lab.id)}
                onMouseEnter={() => setHoveredLab(lab.id)}
                onMouseLeave={() => setHoveredLab(null)}
                sx={styles.labCard(hoveredLab === lab.id)}
              >
                <Typography sx={{ fontSize: 28, mb: 1 }}>
                  {lab.emoji}
                </Typography>
                <Typography sx={styles.labName()}>{lab.name}</Typography>
                <Typography sx={styles.labModels()}>
                  {lab.count} models · {lab.models}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default AILabsSection;
