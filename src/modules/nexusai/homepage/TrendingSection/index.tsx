'use client';
import { Box, Typography, Paper, Grid, Chip } from '@mui/material';
import { TRENDING_ITEMS, NEXUS_COLORS } from '@/constants/nexusaiData';
import { styles } from './styles';

const TrendingSection = () => (
  <Box sx={styles.wrapper()}>
    <Box sx={styles.maxWidth()}>
      <Box sx={styles.header()}>
        <Typography sx={styles.title()}>🔥 Trending This Week</Typography>
        <Box sx={styles.viewAll()}>
          <Typography
            sx={{
              fontSize: '0.875rem',
              fontWeight: 600,
              color: NEXUS_COLORS.primary,
            }}
          >
            View research feed →
          </Typography>
        </Box>
      </Box>
      <Grid container spacing={2.5}>
        {TRENDING_ITEMS.map((item) => (
          <Grid item xs={12} sm={6} md={4} lg={2} key={item.id}>
            <Paper elevation={0} sx={styles.card()} role="button">
              {/* Top: tag + lab */}
              <Box sx={styles.cardTop()}>
                <Chip
                  label={item.tag}
                  size="small"
                  sx={{
                    backgroundColor: `${item.tagColor}22`,
                    color: item.tagColor,
                    fontWeight: 700,
                    fontSize: '0.68rem',
                    height: 20,
                    borderRadius: '4px',
                    '& .MuiChip-label': { px: 0.75 },
                  }}
                />
                <Typography sx={styles.labLabel()}>{item.lab}</Typography>
              </Box>
              {/* Emoji + title */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 1.5,
                  mb: 1,
                }}
              >
                <Typography sx={{ fontSize: 22, flexShrink: 0 }}>
                  {item.emoji}
                </Typography>
                <Typography sx={styles.cardTitle()}>{item.title}</Typography>
              </Box>
              {/* Description */}
              <Typography sx={styles.cardDesc()}>{item.description}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  </Box>
);

export default TrendingSection;
