'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Box,
  Typography,
  Button,
  CircularProgress,
  InputBase,
  IconButton,
} from '@mui/material';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import BoltIcon from '@mui/icons-material/Bolt';
import { loginSchema } from '@/constants/validation';
import { useLoginMutation } from '@/services/auth';
import useAuth from '@/hooks/useAuth';
import { errorSnackbar, getErrorMessage, successSnackbar } from '@/utils/api';
import { ROUTES } from '@/constants';
import { SUCCESS_MESSAGES } from '@/constants/messages';
import { styles } from './styles';

interface LoginFormValues {
  email: string;
  password: string;
}

const LoginPage = () => {
  const router = useRouter();
  const { isAuthenticated, login } = useAuth();
  const [loginMutation, { isLoading }] = useLoginMutation();

  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema) as any,
    defaultValues: { email: '', password: '' },
  });

  useEffect(() => {
    if (isAuthenticated) {
      router.push(ROUTES.DASHBOARD);
    }
  }, [isAuthenticated, router]);

  const onSubmit = async (data: LoginFormValues) => {
    try {
      const response = await loginMutation(data).unwrap();
      await login(response);
      successSnackbar(SUCCESS_MESSAGES.LOGIN);
      router.push(ROUTES.DASHBOARD);
    } catch (error) {
      errorSnackbar(getErrorMessage(error));
    }
  };

  return (
    <Box sx={styles.root()}>
      {/* ── Left branding panel ── */}
      <Box sx={styles.leftPanel()}>
        {/* Logo */}
        <Box sx={styles.brandLogo()}>
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: '9px',
              backgroundColor: '#C85A1E',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <BoltIcon sx={{ color: '#fff', fontSize: 22 }} />
          </Box>
          <Typography
            sx={{
              color: '#fff',
              fontWeight: 800,
              fontSize: '1.125rem',
              letterSpacing: '-0.02em',
            }}
          >
            NexusAI
          </Typography>
        </Box>

        {/* Headline */}
        <Box sx={{ zIndex: 1, position: 'relative' }}>
          <Typography sx={styles.brandTitle()}>
            The AI Model
            <br />
            Marketplace
          </Typography>
          <Typography sx={styles.brandSubtitle()}>
            Discover, compare, and deploy the world&apos;s best AI models — all
            in one place.
          </Typography>

          {/* Feature list */}
          <Box sx={{ mt: 5, display: 'flex', flexDirection: 'column', gap: 2 }}>
            {[
              '525+ curated AI models',
              'Side-by-side model comparison',
              'One-click API integration',
              'Usage analytics & cost tracking',
            ].map((feat) => (
              <Box key={feat} sx={styles.featureItem()}>
                <Box sx={styles.featureDot()} />
                <Typography sx={styles.featureText()}>{feat}</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Stats */}
        <Box sx={styles.statsRow()}>
          {[
            { value: '525+', label: 'AI Models' },
            { value: '82K', label: 'Builders' },
            { value: '4.8★', label: 'Avg Rating' },
          ].map((stat) => (
            <Box key={stat.label}>
              <Typography sx={styles.statValue()}>{stat.value}</Typography>
              <Typography sx={styles.statLabel()}>{stat.label}</Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* ── Right form panel ── */}
      <Box sx={styles.rightPanel()}>
        <Box sx={styles.formCard()}>
          {/* Logo row (mobile / form header) */}
          <Box sx={styles.logoRow()}>
            <Box sx={styles.logoIcon()}>
              <BoltIcon sx={{ color: '#fff', fontSize: 18 }} />
            </Box>
            <Typography sx={styles.logoText()}>NexusAI</Typography>
          </Box>

          <Typography sx={styles.heading()}>Welcome back</Typography>
          <Typography sx={styles.subheading()}>
            Sign in to your account to continue
          </Typography>

          <Box
            component="form"
            sx={styles.form()}
            onSubmit={handleSubmit(onSubmit)}
          >
            {/* Email field */}
            <Box sx={styles.fieldGroup()}>
              <Typography
                component="label"
                htmlFor="login-email"
                sx={styles.label()}
              >
                Email address
              </Typography>
              <Box sx={styles.inputWrap(emailFocused, !!errors.email)}>
                <InputBase
                  id="login-email"
                  placeholder="you@company.com"
                  type="email"
                  sx={styles.input()}
                  onFocus={() => setEmailFocused(true)}
                  onBlur={() => setEmailFocused(false)}
                  inputProps={{ ...register('email') }}
                />
              </Box>
              {errors.email && (
                <Typography sx={styles.errorText()}>
                  {errors.email.message}
                </Typography>
              )}
            </Box>

            {/* Password field */}
            <Box sx={styles.fieldGroup()}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 0.75,
                }}
              >
                <Typography
                  component="label"
                  htmlFor="login-password"
                  sx={{ ...styles.label(), mb: 0 }}
                >
                  Password
                </Typography>
                <Typography sx={styles.forgotLink()} onClick={() => {}}>
                  Forgot password?
                </Typography>
              </Box>
              <Box sx={styles.inputWrap(passwordFocused, !!errors.password)}>
                <InputBase
                  id="login-password"
                  placeholder="••••••••"
                  type={showPassword ? 'text' : 'password'}
                  sx={styles.input()}
                  onFocus={() => setPasswordFocused(true)}
                  onBlur={() => setPasswordFocused(false)}
                  inputProps={{ ...register('password') }}
                />
                <IconButton
                  size="small"
                  onClick={() => setShowPassword((v) => !v)}
                  tabIndex={-1}
                  sx={{ color: '#9CA3AF', p: 0.5 }}
                >
                  {showPassword ? (
                    <VisibilityOffOutlinedIcon fontSize="small" />
                  ) : (
                    <VisibilityOutlinedIcon fontSize="small" />
                  )}
                </IconButton>
              </Box>
              {errors.password && (
                <Typography sx={styles.errorText()}>
                  {errors.password.message}
                </Typography>
              )}
            </Box>

            {/* Submit */}
            <Button
              variant="contained"
              type="submit"
              disabled={isLoading}
              sx={styles.submitBtn()}
              startIcon={
                isLoading ? (
                  <CircularProgress size={16} color="inherit" />
                ) : undefined
              }
            >
              {isLoading ? 'Signing in…' : 'Sign in'}
            </Button>
          </Box>

          {/* Divider */}
          <Box sx={styles.dividerRow()}>
            <Box sx={styles.dividerLine()} />
            <Typography sx={styles.dividerText()}>
              Don&apos;t have an account?
            </Typography>
            <Box sx={styles.dividerLine()} />
          </Box>

          {/* Sign up link */}
          <Box sx={styles.signupRow()}>
            <Typography
              component="span"
              sx={styles.link()}
              onClick={() => router.push(ROUTES.AUTH.REGISTER)}
            >
              Create a free account →
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default LoginPage;
