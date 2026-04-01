import { NEXUS_COLORS } from '@/constants/nexusaiData';

export const styles = {
  wrapper: () => ({
    backgroundColor: NEXUS_COLORS.bgCream,
    pb: 5,
    px: 2,
  }),
  grid: () => ({
    display: 'flex',
    flexWrap: 'wrap',
    gap: 1.5,
    justifyContent: 'center',
    maxWidth: 700,
    mx: 'auto',
  }),
  chip: (selected: boolean) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 0.75,
    p: 1.75,
    width: 100,
    borderRadius: 3,
    border: `1.5px solid ${selected ? NEXUS_COLORS.primary : NEXUS_COLORS.border}`,
    backgroundColor: selected ? 'rgba(200,90,30,0.05)' : '#fff',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
    '&:hover': {
      borderColor: NEXUS_COLORS.primary,
      backgroundColor: 'rgba(200,90,30,0.04)',
      transform: 'translateY(-1px)',
      boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
    },
  }),
  chipLabel: (selected: boolean) => ({
    fontSize: '0.72rem',
    fontWeight: selected ? 600 : 500,
    color: selected ? NEXUS_COLORS.primary : NEXUS_COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 1.3,
  }),
};
