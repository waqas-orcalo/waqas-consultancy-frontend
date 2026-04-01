import { NEXUS_COLORS } from '@/constants/nexusaiData';

export const styles = {
  /* ── Outer wrapper ── */
  root: () => ({
    minHeight: '100vh',
    display: 'flex',
    backgroundColor: NEXUS_COLORS.bgCream,
  }),

  /* ── Left brand panel (desktop only) ── */
  leftPanel: () => ({
    display: { xs: 'none', lg: 'flex' },
    flexDirection: 'column' as const,
    justifyContent: 'space-between',
    width: 460,
    flexShrink: 0,
    backgroundColor: NEXUS_COLORS.bgDark,
    p: 6,
    position: 'relative',
    overflow: 'hidden',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: -80,
      right: -80,
      width: 300,
      height: 300,
      borderRadius: '50%',
      backgroundColor: `${NEXUS_COLORS.primary}20`,
    },
    '&::after': {
      content: '""',
      position: 'absolute',
      bottom: -60,
      left: -60,
      width: 220,
      height: 220,
      borderRadius: '50%',
      backgroundColor: `${NEXUS_COLORS.primary}12`,
    },
  }),

  /* ── Right form panel ── */
  rightPanel: () => ({
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    p: { xs: 3, sm: 5 },
  }),

  formCard: () => ({
    width: '100%',
    maxWidth: 440,
  }),

  logoRow: () => ({
    display: 'flex',
    alignItems: 'center',
    gap: 1,
    mb: 4,
  }),

  logoIcon: () => ({
    width: 34,
    height: 34,
    borderRadius: '8px',
    backgroundColor: NEXUS_COLORS.primary,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }),

  logoText: () => ({
    fontWeight: 800,
    fontSize: '1.125rem',
    color: NEXUS_COLORS.textPrimary,
    letterSpacing: '-0.02em',
  }),

  heading: () => ({
    fontSize: '1.75rem',
    fontWeight: 800,
    color: NEXUS_COLORS.textPrimary,
    letterSpacing: '-0.03em',
    mb: 0.75,
  }),

  subheading: () => ({
    fontSize: '0.9375rem',
    color: NEXUS_COLORS.textSecondary,
    mb: 4,
    lineHeight: 1.5,
  }),

  form: () => ({
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 0,
  }),

  fieldGroup: () => ({
    mb: 2.5,
  }),

  label: () => ({
    fontSize: '0.8125rem',
    fontWeight: 600,
    color: NEXUS_COLORS.textPrimary,
    mb: 0.75,
    display: 'block',
  }),

  inputWrap: (focused: boolean, hasError: boolean) => ({
    display: 'flex',
    alignItems: 'center',
    border: `1.5px solid ${hasError ? '#EF4444' : focused ? NEXUS_COLORS.primary : NEXUS_COLORS.border}`,
    borderRadius: '10px',
    backgroundColor: '#fff',
    px: 1.75,
    transition: 'all 0.15s ease',
    boxShadow:
      focused && !hasError ? `0 0 0 3px ${NEXUS_COLORS.primary}18` : 'none',
  }),

  input: () => ({
    flex: 1,
    fontSize: '0.9375rem',
    py: 1.25,
    '& .MuiInputBase-input': { p: 0 },
    '& fieldset': { display: 'none' },
  }),

  errorText: () => ({
    fontSize: '0.75rem',
    color: '#EF4444',
    mt: 0.5,
    ml: 0.5,
  }),

  forgotLink: () => ({
    fontSize: '0.8125rem',
    fontWeight: 600,
    color: NEXUS_COLORS.primary,
    cursor: 'pointer',
    textDecoration: 'none',
    '&:hover': { textDecoration: 'underline' },
  }),

  submitBtn: () => ({
    width: '100%',
    py: 1.5,
    backgroundColor: NEXUS_COLORS.primary,
    color: '#fff',
    borderRadius: '10px',
    fontWeight: 700,
    fontSize: '0.9375rem',
    textTransform: 'none' as const,
    boxShadow: 'none',
    mt: 1,
    '&:hover': { backgroundColor: NEXUS_COLORS.primaryDark, boxShadow: 'none' },
    '&.Mui-disabled': {
      backgroundColor: `${NEXUS_COLORS.primary}80`,
      color: '#fff',
    },
  }),

  dividerRow: () => ({
    display: 'flex',
    alignItems: 'center',
    gap: 2,
    my: 3,
  }),

  dividerLine: () => ({
    flex: 1,
    height: '1px',
    backgroundColor: NEXUS_COLORS.border,
  }),

  dividerText: () => ({
    fontSize: '0.75rem',
    color: NEXUS_COLORS.textMuted,
    fontWeight: 500,
    whiteSpace: 'nowrap' as const,
  }),

  signupRow: () => ({
    textAlign: 'center' as const,
    fontSize: '0.875rem',
    color: NEXUS_COLORS.textSecondary,
    mt: 1,
  }),

  link: () => ({
    color: NEXUS_COLORS.primary,
    fontWeight: 700,
    cursor: 'pointer',
    textDecoration: 'none',
    '&:hover': { textDecoration: 'underline' },
  }),

  // Left panel specific
  brandLogo: () => ({
    display: 'flex',
    alignItems: 'center',
    gap: 1.5,
    zIndex: 1,
    position: 'relative' as const,
  }),
  brandTitle: () => ({
    fontSize: '2rem',
    fontWeight: 900,
    color: '#fff',
    letterSpacing: '-0.03em',
    lineHeight: 1.1,
    mt: 3,
    zIndex: 1,
    position: 'relative' as const,
  }),
  brandSubtitle: () => ({
    fontSize: '1rem',
    color: 'rgba(255,255,255,0.55)',
    lineHeight: 1.6,
    mt: 1.5,
    zIndex: 1,
    position: 'relative' as const,
    maxWidth: 340,
  }),
  featureItem: () => ({
    display: 'flex',
    alignItems: 'center',
    gap: 1.5,
    zIndex: 1,
    position: 'relative' as const,
  }),
  featureDot: () => ({
    width: 8,
    height: 8,
    borderRadius: '50%',
    backgroundColor: NEXUS_COLORS.primary,
    flexShrink: 0,
  }),
  featureText: () => ({
    fontSize: '0.875rem',
    color: 'rgba(255,255,255,0.7)',
    fontWeight: 500,
  }),
  statsRow: () => ({
    display: 'flex',
    gap: 4,
    zIndex: 1,
    position: 'relative' as const,
  }),
  statValue: () => ({
    fontSize: '1.5rem',
    fontWeight: 800,
    color: '#fff',
    letterSpacing: '-0.02em',
  }),
  statLabel: () => ({
    fontSize: '0.75rem',
    color: 'rgba(255,255,255,0.45)',
    fontWeight: 400,
    mt: 0.25,
  }),
};
