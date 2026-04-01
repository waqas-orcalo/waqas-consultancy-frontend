'use client';
import { Box, Typography } from '@mui/material';
import { styles } from './styles';

const STATS = [
  { value: '525+', label: 'AI Models' },
  { value: '82K', label: 'Builders' },
  { value: '28', label: 'AI Labs' },
  { value: '4.8 ⭐', label: 'Avg Rating' },
];

const StatsBar = () => (
  <Box sx={styles.wrapper()}>
    <Box sx={styles.inner()}>
      {STATS.map((stat, i) => (
        <Box key={stat.label} sx={styles.statItem()}>
          <Typography sx={styles.value()}>{stat.value}</Typography>
          <Typography sx={styles.label()}>{stat.label}</Typography>
          {i < STATS.length - 1 && <Box sx={styles.divider()} />}
        </Box>
      ))}
    </Box>
  </Box>
);

export default StatsBar;
