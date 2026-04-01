'use client';
import { useState } from 'react';
import { Box, Typography, Grid, Snackbar, Alert } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ModelCard from '../../shared/ModelCard';
import {
  FEATURED_MODELS,
  AIModel,
  NEXUS_COLORS,
} from '@/constants/nexusaiData';
import { styles } from './styles';

interface FeaturedModelsProps {
  onBrowseAll?: () => void;
}

const FeaturedModels = ({ onBrowseAll }: FeaturedModelsProps) => {
  const [snack, setSnack] = useState<string | null>(null);

  const handleModelClick = (model: AIModel) => {
    setSnack(`Opened: ${model.name}`);
  };

  return (
    <Box sx={styles.wrapper()}>
      <Box sx={styles.maxWidth()}>
        {/* Section header */}
        <Box sx={styles.sectionHeader()}>
          <Typography sx={styles.sectionTitle()}>Featured Models</Typography>
          <Box onClick={onBrowseAll} sx={styles.browseAll()}>
            <Typography
              sx={{
                fontSize: '0.875rem',
                fontWeight: 600,
                color: NEXUS_COLORS.primary,
              }}
            >
              Browse all 525 →
            </Typography>
          </Box>
        </Box>

        {/* Model grid */}
        <Grid container spacing={2.5}>
          {FEATURED_MODELS.map((model) => (
            <Grid item xs={12} sm={6} md={4} lg={2.4} key={model.id}>
              <ModelCard model={model} onClick={handleModelClick} />
            </Grid>
          ))}
        </Grid>
      </Box>

      <Snackbar
        open={!!snack}
        autoHideDuration={2000}
        onClose={() => setSnack(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="info" variant="filled" sx={{ borderRadius: 2 }}>
          {snack}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default FeaturedModels;
