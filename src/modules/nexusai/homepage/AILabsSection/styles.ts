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
  seeAll: () => ({
    cursor: 'pointer',
    '&:hover': { opacity: 0.7 },
  }),
  labCard: (hovered: boolean) => ({
    p: 2.5,
    borderRadius: 3,
    border: `1px solid ${hovered ? NEXUS_COLORS.primary : NEXUS_COLORS.border}`,
    backgroundColor: hovered ? 'rgba(200,90,30,0.03)' : '#fff',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
    height: '100%',
    transform: hovered ? 'translateY(-2px)' : 'none',
    boxShadow: hovered ? '0 4px 16px rgba(0,0,0,0.08)' : 'none',
  }),
  labName: () => ({
    fontWeight: 700,
    fontSize: '0.875rem',
    color: NEXUS_COLORS.textPrimary,
    mb: 0.5,
    letterSpacing: '-0.01em',
  }),
  labModels: () => ({
    fontSize: '0.72rem',
    color: NEXUS_COLORS.textMuted,
    lineHeight: 1.4,
  }),
};
