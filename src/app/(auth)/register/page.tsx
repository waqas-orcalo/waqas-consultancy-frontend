'use client';
import { useState } from 'react';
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
import { signupSchema } from '@/constants/validation';
import { useRegisterMutation } from '@/services/auth';
import { errorSnackbar, getErrorMessage, successSnackbar } from '@/utils/api';
import { ROUTES } from '@/constants';
import { SUCCESS_MESSAGES } from '@/constants/messages';
import { styles } from './styles';

interface RegisterFormValues {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber?: string;
}

const RegisterPage = () => {
  const router = useRouter();
  const [registerMutation, { isLoading }] = useRegisterMutation();

  const [focused, setFocused] = useState<Record<string, boolean>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const setFocus = (field: string, val: boolean) =>
    setFocused((prev) => ({ ...prev, [field]: val }));

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: yupResolver(signupSchema) as any,
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      phoneNumber: '',
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      // Strip confirmPassword — backend DTO doesn't include it
      const { confirmPassword: _skip, ...payload } = data;
      await registerMutation(payload).unwrap();
      successSnackbar(SUCCESS_MESSAGES.REGISTER);
      router.push(ROUTES.AUTH.LOGIN);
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
            Join 82K+
            <br />
            AI Builders
          </Typography>
          <Typography sx={styles.brandSubtitle()}>
            Access 525+ AI models, compare performance, and integrate in minutes
            with a single API key.
          </Typography>

          {/* Feature list */}
          <Box sx={{ mt: 5, display: 'flex', flexDirection: 'column', gap: 2 }}>
            {[
              'Free account — no credit card required',
              'Access to 525+ curated AI models',
              'Side-by-side benchmarks & pricing',
              'One-click API key generation',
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
          {/* Logo row */}
          <Box sx={styles.logoRow()}>
            <Box sx={styles.logoIcon()}>
              <BoltIcon sx={{ color: '#fff', fontSize: 18 }} />
            </Box>
            <Typography sx={styles.logoText()}>NexusAI</Typography>
          </Box>

          <Typography sx={styles.heading()}>Create your account</Typography>
          <Typography sx={styles.subheading()}>
            Start for free — no credit card required
          </Typography>

          <Box
            component="form"
            sx={styles.form()}
            onSubmit={handleSubmit(onSubmit)}
          >
            {/* First name + Last name */}
            <Box sx={styles.nameRow()}>
              <Box sx={{ flex: 1 }}>
                <Typography
                  component="label"
                  htmlFor="reg-first"
                  sx={styles.label()}
                >
                  First name
                </Typography>
                <Box
                  sx={styles.inputWrap(
                    !!focused['firstName'],
                    !!errors.firstName,
                  )}
                >
                  <InputBase
                    id="reg-first"
                    placeholder="Jane"
                    sx={styles.input()}
                    onFocus={() => setFocus('firstName', true)}
                    onBlur={() => setFocus('firstName', false)}
                    inputProps={{ ...register('firstName') }}
                  />
                </Box>
                {errors.firstName && (
                  <Typography sx={styles.errorText()}>
                    {errors.firstName.message}
                  </Typography>
                )}
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography
                  component="label"
                  htmlFor="reg-last"
                  sx={styles.label()}
                >
                  Last name
                </Typography>
                <Box
                  sx={styles.inputWrap(
                    !!focused['lastName'],
                    !!errors.lastName,
                  )}
                >
                  <InputBase
                    id="reg-last"
                    placeholder="Smith"
                    sx={styles.input()}
                    onFocus={() => setFocus('lastName', true)}
                    onBlur={() => setFocus('lastName', false)}
                    inputProps={{ ...register('lastName') }}
                  />
                </Box>
                {errors.lastName && (
                  <Typography sx={styles.errorText()}>
                    {errors.lastName.message}
                  </Typography>
                )}
              </Box>
            </Box>

            {/* Email */}
            <Box sx={styles.fieldGroup()}>
              <Typography
                component="label"
                htmlFor="reg-email"
                sx={styles.label()}
              >
                Email address
              </Typography>
              <Box sx={styles.inputWrap(!!focused['email'], !!errors.email)}>
                <InputBase
                  id="reg-email"
                  placeholder="you@company.com"
                  type="email"
                  sx={styles.input()}
                  onFocus={() => setFocus('email', true)}
                  onBlur={() => setFocus('email', false)}
                  inputProps={{ ...register('email') }}
                />
              </Box>
              {errors.email && (
                <Typography sx={styles.errorText()}>
                  {errors.email.message}
                </Typography>
              )}
            </Box>

            {/* Phone (optional) */}
            <Box sx={styles.fieldGroup()}>
              <Typography
                component="label"
                htmlFor="reg-phone"
                sx={styles.label()}
              >
                Phone number&nbsp;
                <Typography
                  component="span"
                  sx={{
                    fontWeight: 400,
                    fontSize: '0.75rem',
                    color: '#9CA3AF',
                  }}
                >
                  (optional)
                </Typography>
              </Typography>
              <Box sx={styles.inputWrap(!!focused['phoneNumber'], false)}>
                <InputBase
                  id="reg-phone"
                  placeholder="+1 (555) 000-0000"
                  type="tel"
                  sx={styles.input()}
                  onFocus={() => setFocus('phoneNumber', true)}
                  onBlur={() => setFocus('phoneNumber', false)}
                  inputProps={{ ...register('phoneNumber') }}
                />
              </Box>
            </Box>

            {/* Password */}
            <Box sx={styles.fieldGroup()}>
              <Typography
                component="label"
                htmlFor="reg-password"
                sx={styles.label()}
              >
                Password
              </Typography>
              <Box
                sx={styles.inputWrap(!!focused['password'], !!errors.password)}
              >
                <InputBase
                  id="reg-password"
                  placeholder="Min 8 chars, uppercase, number & symbol"
                  type={showPassword ? 'text' : 'password'}
                  sx={styles.input()}
                  onFocus={() => setFocus('password', true)}
                  onBlur={() => setFocus('password', false)}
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

            {/* Confirm password */}
            <Box sx={styles.fieldGroup()}>
              <Typography
                component="label"
                htmlFor="reg-confirm"
                sx={styles.label()}
              >
                Confirm password
              </Typography>
              <Box
                sx={styles.inputWrap(
                  !!focused['confirmPassword'],
                  !!errors.confirmPassword,
                )}
              >
                <InputBase
                  id="reg-confirm"
                  placeholder="••••••••"
                  type={showConfirm ? 'text' : 'password'}
                  sx={styles.input()}
                  onFocus={() => setFocus('confirmPassword', true)}
                  onBlur={() => setFocus('confirmPassword', false)}
                  inputProps={{ ...register('confirmPassword') }}
                />
                <IconButton
                  size="small"
                  onClick={() => setShowConfirm((v) => !v)}
                  tabIndex={-1}
                  sx={{ color: '#9CA3AF', p: 0.5 }}
                >
                  {showConfirm ? (
                    <VisibilityOffOutlinedIcon fontSize="small" />
                  ) : (
                    <VisibilityOutlinedIcon fontSize="small" />
                  )}
                </IconButton>
              </Box>
              {errors.confirmPassword && (
                <Typography sx={styles.errorText()}>
                  {errors.confirmPassword.message}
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
              {isLoading ? 'Creating account…' : 'Create free account'}
            </Button>
          </Box>

          {/* Divider */}
          <Box sx={styles.dividerRow()}>
            <Box sx={styles.dividerLine()} />
            <Typography sx={styles.dividerText()}>
              Already have an account?
            </Typography>
            <Box sx={styles.dividerLine()} />
          </Box>

          {/* Sign in link */}
          <Box sx={styles.signinRow()}>
            <Typography
              component="span"
              sx={styles.link()}
              onClick={() => router.push(ROUTES.AUTH.LOGIN)}
            >
              Sign in instead →
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default RegisterPage;
