import { NEXUS_COLORS } from '@/constants/nexusaiData';

export const styles = {
  wrapper: () => ({
    backgroundColor: NEXUS_COLORS.bgCream,
    py: 7,
    px: 2,
  }),
  maxWidth: () => ({
    maxWidth: 1280,
    mx: 'auto',
  }),
  title: () => ({
    fontSize: { xs: '1.5rem', md: '1.75rem' },
    fontWeight: 800,
    color: NEXUS_COLORS.textPrimary,
    letterSpacing: '-0.02em',
    mb: 4,
  }),
  card: () => ({
    p: 3,
    borderRadius: 3,
    border: `1px solid ${NEXUS_COLORS.border}`,
    backgroundColor: '#fff',
    height: '100%',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 6px 20px rgba(0,0,0,0.07)',
    },
  }),
  featureTitle: () => ({
    fontWeight: 700,
    fontSize: '0.9375rem',
    color: NEXUS_COLORS.textPrimary,
    mb: 1,
    letterSpacing: '-0.01em',
  }),
  featureDesc: () => ({
    fontSize: '0.8125rem',
    color: NEXUS_COLORS.textSecondary,
    lineHeight: 1.55,
  }),
};
