import { NEXUS_COLORS } from '@/constants/nexusaiData';

export const styles = {
  wrapper: () => ({
    backgroundColor: NEXUS_COLORS.bgCream,
    pb: 6,
    px: 2,
  }),
  inner: () => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    flexWrap: 'wrap',
  }),
  statItem: () => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    position: 'relative',
  }),
  value: () => ({
    fontSize: { xs: '1.75rem', md: '2.25rem' },
    fontWeight: 800,
    color: NEXUS_COLORS.textPrimary,
    letterSpacing: '-0.03em',
    lineHeight: 1,
  }),
  label: () => ({
    fontSize: '0.8125rem',
    color: NEXUS_COLORS.textMuted,
    fontWeight: 400,
    mt: 0.5,
  }),
  divider: () => ({
    position: 'absolute',
    right: -20,
    top: '50%',
    transform: 'translateY(-50%)',
    width: 1,
    height: 30,
    backgroundColor: NEXUS_COLORS.border,
  }),
};
