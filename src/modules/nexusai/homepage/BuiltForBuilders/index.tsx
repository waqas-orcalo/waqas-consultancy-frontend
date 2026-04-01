'use client';
import { Box, Typography, Paper, Grid } from '@mui/material';
import { BUILDER_FEATURES, NEXUS_COLORS } from '@/constants/nexusaiData';
import { styles } from './styles';

const BuiltForBuilders = () => (
  <Box sx={styles.wrapper()}>
    <Box sx={styles.maxWidth()}>
      <Typography sx={styles.title()}>Built for every builder</Typography>
      <Grid container spacing={2.5}>
        {BUILDER_FEATURES.map((feature) => (
          <Grid item xs={12} sm={6} md={4} lg={2} key={feature.id}>
            <Paper elevation={0} sx={styles.card()}>
              <Typography sx={{ fontSize: 28, mb: 1.5 }}>
                {feature.emoji}
              </Typography>
              <Typography sx={styles.featureTitle()}>
                {feature.title}
              </Typography>
              <Typography sx={styles.featureDesc()}>
                {feature.description}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  </Box>
);

export default BuiltForBuilders;
