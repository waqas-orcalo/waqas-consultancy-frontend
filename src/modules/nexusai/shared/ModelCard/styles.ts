import { NEXUS_COLORS } from '@/constants/nexusaiData';

export const styles = {
  card: (clickable: boolean) => ({
    p: 2.5,
    borderRadius: 3,
    border: `1px solid ${NEXUS_COLORS.border}`,
    backgroundColor: NEXUS_COLORS.cardBg,
    cursor: clickable ? 'pointer' : 'default',
    transition: 'all 0.2s ease',
    display: 'flex',
    flexDirection: 'column',
    gap: 1.5,
    '&:hover': clickable
      ? {
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          borderColor: 'rgba(200,90,30,0.3)',
          transform: 'translateY(-1px)',
        }
      : {},
  }),
  header: () => ({
    display: 'flex',
    alignItems: 'flex-start',
    gap: 1.5,
  }),
  avatarWrap: () => ({
    width: 40,
    height: 40,
    borderRadius: '50%',
    backgroundColor: '#F5F0E8',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  }),
  modelName: (compact: boolean) => ({
    fontWeight: 700,
    fontSize: compact ? '0.875rem' : '1rem',
    color: NEXUS_COLORS.textPrimary,
    letterSpacing: '-0.01em',
  }),
  labName: () => ({
    fontSize: '0.75rem',
    color: NEXUS_COLORS.textSecondary,
    fontWeight: 400,
  }),
  badge: (color: string) => ({
    backgroundColor: color,
    color: '#fff',
    fontWeight: 700,
    fontSize: '0.65rem',
    height: 18,
    borderRadius: '4px',
    '& .MuiChip-label': { px: 0.75 },
  }),
  description: () => ({
    fontSize: '0.8125rem',
    color: NEXUS_COLORS.textSecondary,
    lineHeight: 1.5,
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  }),
  tags: () => ({
    display: 'flex',
    flexWrap: 'wrap',
    gap: 0.5,
  }),
  tag: () => ({
    backgroundColor: '#F5F0E8',
    color: NEXUS_COLORS.textSecondary,
    fontSize: '0.7rem',
    fontWeight: 500,
    height: 22,
    borderRadius: '6px',
    '& .MuiChip-label': { px: 1 },
  }),
  footer: () => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    mt: 'auto',
    pt: 1,
    borderTop: `1px solid ${NEXUS_COLORS.border}`,
  }),
  rating: () => ({
    fontSize: '0.8125rem',
    fontWeight: 600,
    color: NEXUS_COLORS.textPrimary,
  }),
  reviewCount: () => ({
    fontSize: '0.75rem',
    color: NEXUS_COLORS.textMuted,
  }),
  price: () => ({
    fontSize: '0.8125rem',
    fontWeight: 600,
    color: NEXUS_COLORS.textSecondary,
  }),
  tryLink: () => ({
    fontSize: '0.8125rem',
    fontWeight: 600,
    color: NEXUS_COLORS.primary,
    cursor: 'pointer',
    '&:hover': { textDecoration: 'underline' },
  }),
};
