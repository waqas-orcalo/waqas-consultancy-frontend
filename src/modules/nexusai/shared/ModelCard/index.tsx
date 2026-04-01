'use client';
import { Box, Typography, Chip, Paper } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import { AIModel, NEXUS_COLORS } from '@/constants/nexusaiData';
import { styles } from './styles';

interface ModelCardProps {
  model: AIModel;
  onClick?: (model: AIModel) => void;
  compact?: boolean;
}

const ModelCard = ({ model, onClick, compact = false }: ModelCardProps) => (
  <Paper
    onClick={() => onClick?.(model)}
    elevation={0}
    sx={styles.card(!!onClick)}
  >
    {/* Header */}
    <Box sx={styles.header()}>
      <Box sx={styles.avatarWrap()}>
        <Typography sx={{ fontSize: compact ? 20 : 24 }}>
          {model.emoji}
        </Typography>
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <Typography sx={styles.modelName(compact)} noWrap>
            {model.name}
          </Typography>
          {model.badge && (
            <Chip
              label={model.badge}
              size="small"
              sx={styles.badge(model.badgeColor || NEXUS_COLORS.primary)}
            />
          )}
        </Box>
        <Typography sx={styles.labName()}>{model.lab}</Typography>
      </Box>
    </Box>

    {/* Description */}
    {!compact && (
      <Typography sx={styles.description()} variant="body2">
        {model.description}
      </Typography>
    )}

    {/* Tags */}
    <Box sx={styles.tags()}>
      {model.tags.slice(0, 3).map((tag) => (
        <Chip key={tag} label={tag} size="small" sx={styles.tag()} />
      ))}
    </Box>

    {/* Footer */}
    <Box sx={styles.footer()}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <StarIcon sx={{ fontSize: 14, color: '#F59E0B' }} />
        <Typography sx={styles.rating()}>{model.rating}</Typography>
        <Typography sx={styles.reviewCount()}>
          ({model.reviewCount.toLocaleString()})
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography sx={styles.price()}>{model.pricePer1M}</Typography>
        <Typography
          sx={styles.tryLink()}
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          Try →
        </Typography>
      </Box>
    </Box>
  </Paper>
);

export default ModelCard;
