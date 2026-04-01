'use client';
import { useState, useMemo } from 'react';
import {
  Box,
  Typography,
  InputBase,
  Chip,
  Grid,
  Checkbox,
  Slider,
  Paper,
  FormControlLabel,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import MicNoneIcon from '@mui/icons-material/MicNone';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import GridViewIcon from '@mui/icons-material/GridView';
import StarIcon from '@mui/icons-material/Star';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import {
  NEXUS_COLORS,
  FEATURED_MODELS,
  AIModel,
} from '@/constants/nexusaiData';
import ModelCard from '@/modules/nexusai/shared/ModelCard';

// ─── Data ─────────────────────────────────────────────────────────────────────
const CAPABILITY_CHIPS = [
  { id: 'all', label: 'All' },
  { id: 'language', label: 'Language' },
  { id: 'vision', label: 'Vision' },
  { id: 'code', label: 'Code' },
  { id: 'image_gen', label: 'Image Gen' },
  { id: 'audio', label: 'Audio' },
  { id: 'open_source', label: 'Open Source' },
];

const LAB_FILTERS = [
  { id: 'all', name: 'All Labs', count: 139, emoji: '🌐', color: '#C85A1E' },
  { id: 'openai', name: 'OpenAI', count: 11, emoji: '🧠', color: '#10A37F' },
  {
    id: 'anthropic',
    name: 'Anthropic',
    count: 8,
    emoji: '⚡',
    color: '#C47B3A',
  },
  {
    id: 'google',
    name: 'Google DeepMind',
    count: 8,
    emoji: '🔭',
    color: '#4285F4',
  },
  { id: 'meta', name: 'Meta', count: 8, emoji: '🦙', color: '#0668E1' },
  { id: 'deepseek', name: 'DeepSeek', count: 7, emoji: '🖥️', color: '#1A73E8' },
  {
    id: 'alibaba',
    name: 'Alibaba (Qwen)',
    count: 9,
    emoji: '🏮',
    color: '#FF6A00',
  },
  { id: 'xai', name: 'xAI / Grok', count: 6, emoji: '✕', color: '#111' },
  {
    id: 'mistral',
    name: 'Mistral AI',
    count: 8,
    emoji: '🌊',
    color: '#7B2D8B',
  },
  { id: 'cohere', name: 'Cohere', count: 5, emoji: '🔵', color: '#39A5DC' },
  {
    id: 'microsoft',
    name: 'Microsoft',
    count: 6,
    emoji: '🪟',
    color: '#00A4EF',
  },
  { id: 'amazon', name: 'Amazon', count: 5, emoji: '📦', color: '#FF9900' },
];

const PROVIDERS = [
  'OpenAI',
  'Anthropic',
  'Google',
  'Meta',
  'Mistral',
  'Cohere',
];
const PRICING_MODELS = [
  'Pay-per-use',
  'Subscription',
  'Free tier',
  'Enterprise',
];
const LICENCES = ['Commercial', 'Open source'];

const parsePrice = (p: string) => parseFloat(p.replace(/[^0-9.]/g, '') || '0');

// ─── Component ────────────────────────────────────────────────────────────────
export default function MarketplacePage() {
  const [search, setSearch] = useState('');
  const [activeCapability, setActiveCapability] = useState('all');
  const [activeLab, setActiveLab] = useState('all');
  const [providers, setProviders] = useState<string[]>([
    'OpenAI',
    'Anthropic',
    'Google',
    'Meta',
    'Mistral',
  ]);
  const [pricingModels, setPricingModels] = useState<string[]>([
    'Pay-per-use',
    'Subscription',
  ]);
  const [maxPrice, setMaxPrice] = useState<number>(100);
  const [minRating, setMinRating] = useState<number>(0);
  const [licences, setLicences] = useState<string[]>([
    'Commercial',
    'Open source',
  ]);

  const toggleArr = (
    arr: string[],
    setArr: (v: string[]) => void,
    val: string,
  ) => {
    setArr(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  };

  const filtered = useMemo(() => {
    return FEATURED_MODELS.filter((m: AIModel) => {
      if (
        search &&
        !m.name.toLowerCase().includes(search.toLowerCase()) &&
        !m.lab.toLowerCase().includes(search.toLowerCase())
      )
        return false;
      if (minRating > 0 && m.rating < minRating) return false;
      if (maxPrice < 100 && parsePrice(m.pricePer1M) > maxPrice) return false;
      return true;
    });
  }, [search, minRating, maxPrice]);

  return (
    <Box
      sx={{
        backgroundColor: NEXUS_COLORS.bgCream,
        minHeight: 'calc(100vh - 64px)',
      }}
    >
      {/* ── Top bar ── */}
      <Box
        sx={{
          backgroundColor: '#fff',
          borderBottom: `1px solid ${NEXUS_COLORS.border}`,
          px: 3,
          py: 1.5,
        }}
      >
        {/* Row 1: Title + Search + Category chips */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: '1.125rem',
              color: NEXUS_COLORS.textPrimary,
              whiteSpace: 'nowrap',
            }}
          >
            Model Marketplace
          </Typography>

          {/* Search */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              border: `1px solid ${NEXUS_COLORS.border}`,
              borderRadius: '8px',
              px: 1.5,
              py: 0.6,
              gap: 1,
              width: 280,
              backgroundColor: '#fff',
            }}
          >
            <SearchIcon sx={{ fontSize: 16, color: NEXUS_COLORS.textMuted }} />
            <InputBase
              placeholder="Search models, capabilities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ fontSize: '0.8125rem', flex: 1 }}
            />
            <MicNoneIcon
              sx={{
                fontSize: 16,
                color: NEXUS_COLORS.textMuted,
                cursor: 'pointer',
              }}
            />
            <AttachFileIcon
              sx={{
                fontSize: 16,
                color: NEXUS_COLORS.textMuted,
                cursor: 'pointer',
              }}
            />
            <GridViewIcon
              sx={{
                fontSize: 16,
                color: NEXUS_COLORS.textMuted,
                cursor: 'pointer',
              }}
            />
          </Box>

          {/* Capability chips */}
          <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap' }}>
            {CAPABILITY_CHIPS.map((chip) => (
              <Chip
                key={chip.id}
                label={chip.label}
                size="small"
                onClick={() => setActiveCapability(chip.id)}
                sx={{
                  height: 30,
                  fontWeight: 500,
                  fontSize: '0.8125rem',
                  border:
                    chip.id === activeCapability
                      ? 'none'
                      : `1px solid ${NEXUS_COLORS.border}`,
                  backgroundColor:
                    chip.id === activeCapability
                      ? NEXUS_COLORS.primary
                      : 'transparent',
                  color:
                    chip.id === activeCapability
                      ? '#fff'
                      : NEXUS_COLORS.textSecondary,
                  '&:hover': {
                    backgroundColor:
                      chip.id === activeCapability
                        ? NEXUS_COLORS.primaryDark
                        : NEXUS_COLORS.bgCream,
                  },
                  cursor: 'pointer',
                }}
              />
            ))}
          </Box>
        </Box>

        {/* Row 2: AI Labs */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            overflowX: 'auto',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          <Typography
            sx={{
              fontSize: '0.6875rem',
              fontWeight: 700,
              color: NEXUS_COLORS.textMuted,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
            }}
          >
            <GridViewIcon sx={{ fontSize: 13 }} /> AI Labs
          </Typography>
          {LAB_FILTERS.map((lab) => (
            <Chip
              key={lab.id}
              label={`${lab.name} (${lab.count})`}
              size="small"
              onClick={() => setActiveLab(lab.id)}
              icon={
                <Typography
                  component="span"
                  sx={{ fontSize: '0.75rem', ml: '6px !important' }}
                >
                  {lab.emoji}
                </Typography>
              }
              sx={{
                height: 28,
                fontWeight: lab.id === activeLab ? 600 : 400,
                fontSize: '0.75rem',
                backgroundColor:
                  lab.id === activeLab ? lab.color : 'transparent',
                color:
                  lab.id === activeLab ? '#fff' : NEXUS_COLORS.textSecondary,
                border:
                  lab.id === activeLab
                    ? 'none'
                    : `1px solid ${NEXUS_COLORS.border}`,
                whiteSpace: 'nowrap',
                flexShrink: 0,
                '&:hover': { opacity: 0.85 },
                cursor: 'pointer',
                '& .MuiChip-icon': { color: 'inherit' },
              }}
            />
          ))}
        </Box>
      </Box>

      {/* ── Main layout: Sidebar + Grid ── */}
      <Box sx={{ display: 'flex' }}>
        {/* Left sidebar */}
        <Box
          sx={{
            width: 180,
            flexShrink: 0,
            borderRight: `1px solid ${NEXUS_COLORS.border}`,
            backgroundColor: '#fff',
            minHeight: 'calc(100vh - 130px)',
            p: 2,
            display: { xs: 'none', md: 'block' },
          }}
        >
          {/* Need help card */}
          <Paper
            elevation={0}
            sx={{
              backgroundColor: '#FFF8F5',
              border: `1px solid #F0CEBA`,
              borderRadius: '10px',
              p: 1.5,
              mb: 2.5,
            }}
          >
            <Typography
              sx={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: NEXUS_COLORS.primary,
                mb: 0.5,
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
              }}
            >
              ✦ Need help choosing?
            </Typography>
            <Typography
              sx={{
                fontSize: '0.6875rem',
                color: NEXUS_COLORS.textSecondary,
                lineHeight: 1.4,
                mb: 1,
              }}
            >
              Chat with our AI guide for a personalised recommendation in 60
              seconds.
            </Typography>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                color: NEXUS_COLORS.textMuted,
                cursor: 'pointer',
                fontSize: '0.6875rem',
              }}
            >
              <ChatBubbleOutlineIcon sx={{ fontSize: 12 }} />
              <Typography sx={{ fontSize: '0.6875rem' }}>Start chat</Typography>
            </Box>
          </Paper>

          {/* PROVIDER */}
          <Typography
            sx={{
              fontSize: '0.6875rem',
              fontWeight: 700,
              color: NEXUS_COLORS.textMuted,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              mb: 1,
            }}
          >
            Provider
          </Typography>
          {PROVIDERS.map((p) => (
            <FormControlLabel
              key={p}
              control={
                <Checkbox
                  checked={providers.includes(p)}
                  onChange={() => toggleArr(providers, setProviders, p)}
                  size="small"
                  sx={{
                    color: NEXUS_COLORS.border,
                    '&.Mui-checked': { color: NEXUS_COLORS.primary },
                    p: 0.5,
                  }}
                />
              }
              label={
                <Typography
                  sx={{
                    fontSize: '0.8125rem',
                    color: NEXUS_COLORS.textPrimary,
                  }}
                >
                  {p}
                </Typography>
              }
              sx={{ display: 'flex', ml: 0, mb: 0.25 }}
            />
          ))}

          {/* PRICING MODEL */}
          <Typography
            sx={{
              fontSize: '0.6875rem',
              fontWeight: 700,
              color: NEXUS_COLORS.textMuted,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              mt: 2,
              mb: 1,
            }}
          >
            Pricing Model
          </Typography>
          {PRICING_MODELS.map((p) => (
            <FormControlLabel
              key={p}
              control={
                <Checkbox
                  checked={pricingModels.includes(p)}
                  onChange={() => toggleArr(pricingModels, setPricingModels, p)}
                  size="small"
                  sx={{
                    color: NEXUS_COLORS.border,
                    '&.Mui-checked': { color: NEXUS_COLORS.primary },
                    p: 0.5,
                  }}
                />
              }
              label={
                <Typography
                  sx={{
                    fontSize: '0.8125rem',
                    color: NEXUS_COLORS.textPrimary,
                  }}
                >
                  {p}
                </Typography>
              }
              sx={{ display: 'flex', ml: 0, mb: 0.25 }}
            />
          ))}

          {/* MAX PRICE SLIDER */}
          <Typography
            sx={{
              fontSize: '0.6875rem',
              fontWeight: 700,
              color: NEXUS_COLORS.textMuted,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              mt: 2,
              mb: 0.5,
            }}
          >
            Max Price /1M Tokens
          </Typography>
          <Slider
            value={maxPrice}
            min={0}
            max={100}
            onChange={(_, v) => setMaxPrice(v as number)}
            sx={{
              color: NEXUS_COLORS.primary,
              '& .MuiSlider-thumb': { width: 14, height: 14 },
            }}
          />
          <Typography
            sx={{
              fontSize: '0.75rem',
              color: NEXUS_COLORS.textSecondary,
              mt: 0.25,
            }}
          >
            Up to ${maxPrice}
          </Typography>

          {/* MIN RATING */}
          <Typography
            sx={{
              fontSize: '0.6875rem',
              fontWeight: 700,
              color: NEXUS_COLORS.textMuted,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              mt: 2,
              mb: 1,
            }}
          >
            Min Rating
          </Typography>
          <Box sx={{ display: 'flex', gap: 0.75 }}>
            {[
              { val: 0, label: 'Any' },
              { val: 4, label: '4+' },
              { val: 4.5, label: '4.5+' },
            ].map((opt) => (
              <Chip
                key={opt.label}
                label={
                  <Box
                    sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}
                  >
                    {opt.val > 0 && <StarIcon sx={{ fontSize: 11 }} />}
                    <span>{opt.label}</span>
                  </Box>
                }
                size="small"
                onClick={() => setMinRating(opt.val)}
                sx={{
                  height: 26,
                  fontSize: '0.75rem',
                  fontWeight: minRating === opt.val ? 600 : 400,
                  backgroundColor:
                    minRating === opt.val
                      ? NEXUS_COLORS.primary
                      : 'transparent',
                  color:
                    minRating === opt.val ? '#fff' : NEXUS_COLORS.textSecondary,
                  border:
                    minRating === opt.val
                      ? 'none'
                      : `1px solid ${NEXUS_COLORS.border}`,
                  cursor: 'pointer',
                }}
              />
            ))}
          </Box>

          {/* LICENCE */}
          <Typography
            sx={{
              fontSize: '0.6875rem',
              fontWeight: 700,
              color: NEXUS_COLORS.textMuted,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              mt: 2,
              mb: 1,
            }}
          >
            Licence
          </Typography>
          {LICENCES.map((l) => (
            <FormControlLabel
              key={l}
              control={
                <Checkbox
                  checked={licences.includes(l)}
                  onChange={() => toggleArr(licences, setLicences, l)}
                  size="small"
                  sx={{
                    color: NEXUS_COLORS.border,
                    '&.Mui-checked': { color: NEXUS_COLORS.primary },
                    p: 0.5,
                  }}
                />
              }
              label={
                <Typography
                  sx={{
                    fontSize: '0.8125rem',
                    color: NEXUS_COLORS.textPrimary,
                  }}
                >
                  {l}
                </Typography>
              }
              sx={{ display: 'flex', ml: 0, mb: 0.25 }}
            />
          ))}
        </Box>

        {/* ── Model grid ── */}
        <Box sx={{ flex: 1, p: 2.5 }}>
          <Grid container spacing={1.5}>
            {filtered.map((model: AIModel) => (
              <Grid item key={model.id} xs={12} sm={6} md={4} lg={3} xl={2.4}>
                <ModelCard model={model} />
              </Grid>
            ))}
          </Grid>

          {filtered.length === 0 && (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography
                sx={{ fontSize: '1rem', color: NEXUS_COLORS.textMuted }}
              >
                No models found. Try adjusting your filters.
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}
