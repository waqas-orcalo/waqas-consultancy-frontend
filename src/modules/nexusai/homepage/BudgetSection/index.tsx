'use client';
import { useState } from 'react';
import { Box, Typography, Paper, Grid } from '@mui/material';
import { BUDGET_TIERS, NEXUS_COLORS } from '@/constants/nexusaiData';
import { styles } from './styles';

const BudgetSection = () => {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <Box sx={styles.wrapper()}>
      <Box sx={styles.maxWidth()}>
        <Typography sx={styles.title()}>Find Models by Budget</Typography>
        <Grid container spacing={2.5}>
          {BUDGET_TIERS.map((tier) => (
            <Grid item xs={12} sm={6} md={3} key={tier.id}>
              <Paper
                elevation={0}
                onMouseEnter={() => setHovered(tier.id)}
                onMouseLeave={() => setHovered(null)}
                sx={styles.card(
                  tier.bgColor,
                  tier.borderColor,
                  hovered === tier.id,
                )}
                role="button"
              >
                <Typography sx={{ fontSize: '1.5rem', mb: 1 }}>
                  {tier.emoji}
                </Typography>
                <Typography sx={styles.tierLabel(tier.color)}>
                  {tier.label}
                </Typography>
                <Typography sx={styles.tierModels()}>
                  {tier.models}
                  {tier.description ? ` — ${tier.description}` : ''}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: tier.color,
                    mt: 'auto',
                    pt: 2,
                    cursor: 'pointer',
                    '&:hover': { textDecoration: 'underline' },
                  }}
                >
                  {tier.count} models available →
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default BudgetSection;
