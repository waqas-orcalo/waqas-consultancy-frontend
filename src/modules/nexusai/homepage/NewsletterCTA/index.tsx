'use client';
import { useState } from 'react';
import { Box, Typography, InputBase, Snackbar, Alert } from '@mui/material';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { NEXUS_COLORS } from '@/constants/nexusaiData';
import { styles } from './styles';

const schema = yup.object({
  email: yup.string().email('Invalid email').required('Email is required'),
});
type FormData = yup.InferType<typeof schema>;

const NewsletterCTA = () => {
  const [success, setSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 800));
    setSuccess(true);
    reset();
  };

  return (
    <Box sx={styles.wrapper()}>
      <Typography sx={styles.eyebrow()}>STAY AHEAD OF THE CURVE</Typography>
      <Typography sx={styles.heading()}>
        New models drop every week.
        <br />
        Don&apos;t miss a release.
      </Typography>
      <Typography sx={styles.subtitle()}>
        Get a curated weekly digest: new model releases, benchmark comparisons,
        pricing
        <br />
        changes, and prompt engineering tips — straight to your inbox.
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={styles.form()}
      >
        <InputBase
          {...register('email')}
          placeholder="your@email.com"
          sx={styles.input()}
          type="email"
        />
        <Box
          component="button"
          type="submit"
          disabled={isSubmitting}
          sx={styles.submitBtn(isSubmitting)}
        >
          {isSubmitting ? 'Subscribing...' : 'Subscribe free →'}
        </Box>
      </Box>
      {errors.email && (
        <Typography sx={{ color: '#ff6b6b', fontSize: '0.8rem', mt: 1 }}>
          {errors.email.message}
        </Typography>
      )}
      <Typography sx={styles.disclaimer()}>
        No spam. Unsubscribe any time. Trusted by 82K+ builders.
      </Typography>

      <Snackbar
        open={success}
        autoHideDuration={4000}
        onClose={() => setSuccess(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" sx={{ borderRadius: 2 }}>
          🎉 You&apos;re subscribed! Check your inbox.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default NewsletterCTA;
