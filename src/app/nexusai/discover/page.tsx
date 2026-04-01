'use client';
import { useState } from 'react';
import { Box, Typography, Paper, Chip } from '@mui/material';
import { NEXUS_COLORS } from '@/constants/nexusaiData';

// ─── Data ─────────────────────────────────────────────────────────────────────
const RESEARCH_FEED = [
  {
    id: '1',
    month: 'MAR',
    day: '26',
    lab: 'Google DeepMind',
    labColor: '#4285F4',
    title: 'Gemini 2.5 Pro achieves new SOTA on reasoning benchmarks',
    description:
      'Scores 83.2% on AIME 2025 math competition, outperforming all prior models on reasoning-intensive tasks.',
    tags: ['Reasoning', 'Benchmark'],
  },
  {
    id: '2',
    month: 'MAR',
    day: '22',
    lab: 'MIT CSAIL',
    labColor: '#A31F34',
    title: 'Scaling laws for multimodal models: new empirical findings',
    description:
      'Research reveals unexpected scaling dynamics when combining vision and language — efficiency gains plateau earlier than expected.',
    tags: ['Multimodal', 'Scaling'],
  },
  {
    id: '3',
    month: 'MAR',
    day: '18',
    lab: 'Anthropic',
    labColor: '#C47B3A',
    title:
      'Constitutional AI v2: improved alignment through iterative refinement',
    description:
      'New methodology achieves 40% reduction in harmful outputs while preserving capability on standard benchmarks.',
    tags: ['Alignment', 'Safety'],
  },
  {
    id: '4',
    month: 'MAR',
    day: '15',
    lab: 'Meta AI',
    labColor: '#0668E1',
    title: 'Llama 4 Scout & Maverick: natively multimodal from the ground up',
    description:
      '17B MoE architecture trained on 40 trillion tokens with native understanding across text, image, and video.',
    tags: ['Multimodal', 'Open Source'],
  },
  {
    id: '5',
    month: 'MAR',
    day: '10',
    lab: 'Stanford NLP',
    labColor: '#8C1515',
    title: 'Long-context recall: how models handle 1M+ token windows',
    description:
      'Comprehensive evaluation shows sharp recall degradation beyond 200K tokens for most models tested.',
    tags: ['Long Context', 'Evaluation'],
  },
  {
    id: '6',
    month: 'MAR',
    day: '5',
    lab: 'DeepSeek',
    labColor: '#1A73E8',
    title:
      'DeepSeek-R1 open weights: reproducing frontier reasoning at minimal cost',
    description:
      'Full weight release enables fine-tuning for domain-specific reasoning at a fraction of frontier model costs.',
    tags: ['Open Source', 'Reasoning'],
  },
  {
    id: '7',
    month: 'FEB',
    day: '28',
    lab: 'OpenAI',
    labColor: '#10A37F',
    title:
      'GPT-5 technical report: chain-of-thought, tool use, and agentic loops',
    description:
      "Detailed analysis of GPT-5's reasoning pipeline, with new benchmarks for multi-step agentic task completion.",
    tags: ['Agents', 'Reasoning'],
  },
  {
    id: '8',
    month: 'FEB',
    day: '21',
    lab: 'Mistral AI',
    labColor: '#7B2D8B',
    title:
      'Mixture-of-experts at inference: efficient routing for billion-parameter models',
    description:
      'Novel routing algorithm reduces active parameter footprint by 60% while maintaining output quality on held-out tasks.',
    tags: ['Efficiency', 'MoE'],
  },
  {
    id: '9',
    month: 'FEB',
    day: '14',
    lab: 'UC Berkeley',
    labColor: '#FDB515',
    title: 'RLHF vs. DPO: a systematic comparison across 12 model families',
    description:
      'Controlled experiments reveal DPO converges faster but RLHF produces more robust alignment across distribution shifts.',
    tags: ['RLHF', 'Alignment'],
  },
  {
    id: '10',
    month: 'FEB',
    day: '7',
    lab: 'xAI',
    labColor: '#111111',
    title: 'Grok-3 multimodal: real-time web grounding and image generation',
    description:
      'Tightly coupled retrieval and generation pipeline enables sub-second factual queries with cited visual outputs.',
    tags: ['Multimodal', 'RAG'],
  },
];

const MONTH_LABELS: Record<string, string> = {
  MAR: 'Mar',
  FEB: 'Feb',
  JAN: 'Jan',
};

// ─── Component ────────────────────────────────────────────────────────────────
export default function DiscoverPage() {
  const [activeArticle, setActiveArticle] = useState<string | null>(null);

  return (
    <Box
      sx={{
        backgroundColor: NEXUS_COLORS.bgCream,
        minHeight: 'calc(100vh - 64px)',
        px: { xs: 2, md: 4 },
        py: 3,
      }}
    >
      {/* Page title */}
      <Typography
        sx={{
          fontWeight: 800,
          fontSize: '1.5rem',
          color: NEXUS_COLORS.textPrimary,
          mb: 3,
        }}
      >
        AI Research Feed
      </Typography>

      {/* Article list */}
      <Box sx={{ maxWidth: 740 }}>
        {RESEARCH_FEED.map((article) => (
          <Paper
            key={article.id}
            elevation={0}
            onClick={() =>
              setActiveArticle(activeArticle === article.id ? null : article.id)
            }
            sx={{
              display: 'flex',
              gap: 3,
              p: 3,
              mb: 1.5,
              borderRadius: '14px',
              border: `1px solid ${activeArticle === article.id ? NEXUS_COLORS.primary : NEXUS_COLORS.border}`,
              backgroundColor:
                activeArticle === article.id
                  ? `${NEXUS_COLORS.primary}04`
                  : '#fff',
              cursor: 'pointer',
              transition: 'all 0.15s',
              '&:hover': {
                borderColor: NEXUS_COLORS.primary,
                backgroundColor: `${NEXUS_COLORS.primary}04`,
              },
            }}
          >
            {/* Date column */}
            <Box
              sx={{
                textAlign: 'center',
                flexShrink: 0,
                width: 36,
                pt: 0.25,
              }}
            >
              <Typography
                sx={{
                  fontSize: '0.625rem',
                  fontWeight: 600,
                  color: NEXUS_COLORS.textMuted,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  lineHeight: 1,
                  mb: 0.25,
                }}
              >
                {MONTH_LABELS[article.month] ?? article.month}
              </Typography>
              <Typography
                sx={{
                  fontSize: '1.5rem',
                  fontWeight: 800,
                  color: NEXUS_COLORS.textPrimary,
                  lineHeight: 1,
                }}
              >
                {article.day}
              </Typography>
            </Box>

            {/* Content */}
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                sx={{
                  fontSize: '0.75rem',
                  color: article.labColor,
                  fontWeight: 600,
                  mb: 0.5,
                }}
              >
                {article.lab}
              </Typography>
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: '1rem',
                  color: NEXUS_COLORS.textPrimary,
                  mb: 0.5,
                  lineHeight: 1.35,
                }}
              >
                {article.title}
              </Typography>
              <Typography
                sx={{
                  fontSize: '0.875rem',
                  color: NEXUS_COLORS.textSecondary,
                  lineHeight: 1.5,
                  mb: 1.25,
                }}
              >
                {article.description}
              </Typography>
              <Box sx={{ display: 'flex', gap: 0.75 }}>
                {article.tags.map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    size="small"
                    sx={{
                      height: 20,
                      fontSize: '0.6875rem',
                      backgroundColor: NEXUS_COLORS.bgCream,
                      color: NEXUS_COLORS.textSecondary,
                      border: `1px solid ${NEXUS_COLORS.border}`,
                      fontWeight: 500,
                    }}
                  />
                ))}
              </Box>
            </Box>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}
