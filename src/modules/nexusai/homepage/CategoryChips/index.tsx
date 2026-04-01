'use client';
import { useState } from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { CATEGORY_CHIPS, NEXUS_COLORS } from '@/constants/nexusaiData';
import { styles } from './styles';

interface CategoryChipsProps {
  onSelect?: (id: string) => void;
}

const CategoryChips = ({ onSelect }: CategoryChipsProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected((prev) => (prev === id ? null : id));
    onSelect?.(id);
  };

  return (
    <Box sx={styles.wrapper()}>
      <Box sx={styles.grid()}>
        {CATEGORY_CHIPS.map((chip) => (
          <Paper
            key={chip.id}
            onClick={() => handleSelect(chip.id)}
            elevation={0}
            sx={styles.chip(selected === chip.id)}
          >
            <Typography sx={{ fontSize: 24, lineHeight: 1 }}>
              {chip.emoji}
            </Typography>
            <Typography sx={styles.chipLabel(selected === chip.id)}>
              {chip.label}
            </Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  );
};

export default CategoryChips;
