'use client';
import { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Chip,
} from '@mui/material';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import DisabledByDefaultIcon from '@mui/icons-material/DisabledByDefault';
import BoltIcon from '@mui/icons-material/Bolt';
import { COMPARISON_TABLE, NEXUS_COLORS } from '@/constants/nexusaiData';
import { styles } from './styles';

const SpeedChip = ({ speed }: { speed: string }) => {
  const isfast = speed === 'Fastest';
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
      {isfast && <BoltIcon sx={{ fontSize: 13, color: '#F59E0B' }} />}
      <Box
        sx={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: isfast ? '#F59E0B' : '#EF4444',
        }}
      />
      <Typography
        sx={{
          fontSize: '0.78rem',
          fontWeight: 500,
          color: NEXUS_COLORS.textSecondary,
        }}
      >
        {speed}
      </Typography>
    </Box>
  );
};

const ComparisonTable = () => {
  const [sortCol, setSortCol] = useState<string>('model');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const toggleSort = (col: string) => {
    if (sortCol === col) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortCol(col);
      setSortDir('asc');
    }
  };

  const sorted = [...COMPARISON_TABLE].sort((a, b) => {
    const aVal = (a as any)[sortCol] ?? '';
    const bVal = (b as any)[sortCol] ?? '';
    const cmp = String(aVal).localeCompare(String(bVal), undefined, {
      numeric: true,
    });
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const COLS = [
    { id: 'model', label: 'MODEL' },
    { id: 'lab', label: 'LAB' },
    { id: 'context', label: 'CONTEXT' },
    { id: 'inputPrice', label: 'INPUT $/1M' },
    { id: 'outputPrice', label: 'OUTPUT $/1M' },
    { id: 'multimodal', label: 'MULTIMODAL' },
    { id: 'speed', label: 'SPEED' },
    { id: 'bestFor', label: 'BEST FOR' },
  ];

  return (
    <Box sx={styles.wrapper()}>
      <Box sx={styles.maxWidth()}>
        <Box sx={styles.header()}>
          <Box>
            <Typography sx={styles.title()}>
              Flagship Model Comparison
            </Typography>
            <Typography sx={styles.subtitle()}>
              Side-by-side view of the leading models across all major labs.
              Input/Output prices per 1M tokens.
            </Typography>
          </Box>
          <Box sx={styles.compareAll()}>
            <Typography
              sx={{
                fontSize: '0.875rem',
                fontWeight: 600,
                color: NEXUS_COLORS.primary,
              }}
            >
              Compare all →
            </Typography>
          </Box>
        </Box>

        <Paper elevation={0} sx={styles.tablePaper()}>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  {COLS.map((col) => (
                    <TableCell
                      key={col.id}
                      onClick={() => toggleSort(col.id)}
                      sx={styles.th(sortCol === col.id)}
                    >
                      {col.label}
                      {sortCol === col.id && (
                        <Box component="span" sx={{ ml: 0.5, opacity: 0.6 }}>
                          {sortDir === 'asc' ? '↑' : '↓'}
                        </Box>
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {sorted.map((row, i) => (
                  <TableRow key={row.model} sx={styles.tr(i)}>
                    <TableCell sx={styles.modelCell()}>
                      <Box
                        sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
                      >
                        <Typography sx={{ fontSize: 16 }}>
                          {row.emoji}
                        </Typography>
                        <Typography
                          sx={{ fontWeight: 600, fontSize: '0.875rem' }}
                        >
                          {row.model}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={styles.td()}>{row.lab}</TableCell>
                    <TableCell sx={styles.contextCell()}>
                      {row.context}
                    </TableCell>
                    <TableCell sx={styles.priceCell()}>
                      {row.inputPrice}
                    </TableCell>
                    <TableCell sx={styles.priceCell()}>
                      {row.outputPrice}
                    </TableCell>
                    <TableCell sx={styles.td()}>
                      {row.multimodal ? (
                        <CheckBoxIcon sx={{ fontSize: 18, color: '#22C55E' }} />
                      ) : (
                        <DisabledByDefaultIcon
                          sx={{ fontSize: 18, color: '#EF4444' }}
                        />
                      )}
                    </TableCell>
                    <TableCell sx={styles.td()}>
                      <SpeedChip speed={row.speed} />
                    </TableCell>
                    <TableCell sx={styles.bestForCell()}>
                      {row.bestFor}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Typography sx={styles.footnote()}>
            * Prices shown are approximate. Free self-hosted models exclude
            infrastructure costs. Beta pricing may change.
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
};

export default ComparisonTable;
