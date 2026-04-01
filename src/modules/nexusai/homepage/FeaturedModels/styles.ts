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
  sectionHeader: () => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    mb: 4,
  }),
  sectionTitle: () => ({
    fontSize: { xs: '1.5rem', md: '1.75rem' },
    fontWeight: 800,
    color: NEXUS_COLORS.textPrimary,
    letterSpacing: '-0.02em',
  }),
  browseAll: () => ({
    cursor: 'pointer',
    '&:hover': { opacity: 0.7 },
  }),
};
