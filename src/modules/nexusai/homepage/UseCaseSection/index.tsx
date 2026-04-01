'use client';
import { Box, Typography, Paper, Grid } from '@mui/material';
import { USE_CASES, NEXUS_COLORS } from '@/constants/nexusaiData';
import { styles } from './styles';

const UseCaseSection = () => (
  <Box sx={styles.wrapper()}>
    <Box sx={styles.maxWidth()}>
      <Typography sx={styles.title()}>Quick-Start by Use Case</Typography>
      <Grid container spacing={2}>
        {USE_CASES.map((uc) => (
          <Grid item xs={12} sm={6} md={3} lg={1.5} key={uc.id}>
            <Paper elevation={0} sx={styles.card()} role="button">
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 1.5,
                  mb: 1.5,
                }}
              >
                <Typography sx={{ fontSize: 22, flexShrink: 0 }}>
                  {uc.emoji}
                </Typography>
                <Typography sx={styles.cardTitle()}>{uc.title}</Typography>
              </Box>
              <Typography sx={styles.cardModels()}>{uc.models}</Typography>
              <Typography sx={styles.cta()}>{uc.cta}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  </Box>
);

export default UseCaseSection;
