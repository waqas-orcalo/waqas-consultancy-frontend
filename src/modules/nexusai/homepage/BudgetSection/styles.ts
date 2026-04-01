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
  card: (bgColor: string, borderColor: string, hovered: boolean) => ({
    p: 3,
    borderRadius: 3,
    border: `2px solid ${hovered ? borderColor : `${borderColor}99`}`,
    backgroundColor: bgColor,
    cursor: 'pointer',
    height: '100%',
    minHeight: 200,
    display: 'flex',
    flexDirection: 'column',
    transition: 'all 0.15s ease',
    transform: hovered ? 'translateY(-2px)' : 'none',
    boxShadow: hovered ? '0 6px 20px rgba(0,0,0,0.07)' : 'none',
  }),
  tierLabel: (color: string) => ({
    fontWeight: 700,
    fontSize: '1rem',
    color,
    mb: 1,
    letterSpacing: '-0.01em',
  }),
  tierModels: () => ({
    fontSize: '0.8125rem',
    color: NEXUS_COLORS.textSecondary,
    lineHeight: 1.5,
  }),
};
