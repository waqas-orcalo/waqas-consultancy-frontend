import { NEXUS_COLORS } from '@/constants/nexusaiData';

export const styles = {
  wrapper: () => ({
    backgroundColor: '#fff',
    py: 7,
    px: 2,
  }),
  maxWidth: () => ({
    maxWidth: 1280,
    mx: 'auto',
  }),
  header: () => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    mb: 4,
  }),
  title: () => ({
    fontSize: { xs: '1.5rem', md: '1.75rem' },
    fontWeight: 800,
    color: NEXUS_COLORS.textPrimary,
    letterSpacing: '-0.02em',
  }),
  viewAll: () => ({
    cursor: 'pointer',
    '&:hover': { opacity: 0.7 },
  }),
  card: () => ({
    p: 2.5,
    borderRadius: 3,
    border: `1px solid ${NEXUS_COLORS.border}`,
    backgroundColor: '#fff',
    cursor: 'pointer',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: 1,
    transition: 'all 0.15s ease',
    '&:hover': {
      boxShadow: '0 4px 16px rgba(0,0,0,0.07)',
      borderColor: 'rgba(200,90,30,0.25)',
      transform: 'translateY(-1px)',
    },
  }),
  cardTop: () => ({
    display: 'flex',
    alignItems: 'center',
    gap: 1,
    mb: 0.5,
  }),
  labLabel: () => ({
    fontSize: '0.72rem',
    color: NEXUS_COLORS.textMuted,
    fontWeight: 500,
  }),
  cardTitle: () => ({
    fontWeight: 700,
    fontSize: '0.875rem',
    color: NEXUS_COLORS.textPrimary,
    lineHeight: 1.3,
    letterSpacing: '-0.01em',
  }),
  cardDesc: () => ({
    fontSize: '0.78rem',
    color: NEXUS_COLORS.textSecondary,
    lineHeight: 1.5,
    flex: 1,
  }),
};
