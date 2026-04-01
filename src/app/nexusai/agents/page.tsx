'use client';
import { useState } from 'react';
import { Box, Typography, Paper, Chip, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { NEXUS_COLORS } from '@/constants/nexusaiData';

// ─── Data ─────────────────────────────────────────────────────────────────────
const AGENT_TEMPLATES = [
  {
    id: 'research',
    emoji: '🔍',
    name: 'Research Agent',
    description:
      'Automates web research, summarises findings, and generates structured reports on demand.',
    tags: ['GPT-5.4', 'Web search', 'Reports'],
    tagColors: ['#10A37F', '#3B82F6', '#6B7280'],
  },
  {
    id: 'support',
    emoji: '💼',
    name: 'Customer Support Agent',
    description:
      'Handles tickets, FAQs, and escalates complex issues with full conversation context.',
    tags: ['GPT-5.4', 'Ticketing', 'Escalation'],
    tagColors: ['#10A37F', '#8B5CF6', '#EF4444'],
  },
  {
    id: 'code',
    emoji: '🖥️',
    name: 'Code Review Agent',
    description:
      'Reviews pull requests, flags bugs, suggests improvements, and explains changes inline.',
    tags: ['Claude Opus 4.6', 'GitHub', 'Code'],
    tagColors: ['#C47B3A', '#24292E', '#3B82F6'],
  },
  {
    id: 'data',
    emoji: '📊',
    name: 'Data Analysis Agent',
    description:
      'Processes spreadsheets, generates insights, creates visualisations, and answers data questions.',
    tags: ['Gemini', 'Spreadsheets', 'Charts'],
    tagColors: ['#4285F4', '#22C55E', '#F59E0B'],
  },
  {
    id: 'content',
    emoji: '✏️',
    name: 'Content Writer Agent',
    description:
      'Creates blog posts, social content, and marketing copy tailored to your brand voice.',
    tags: ['GPT-5.4', 'SEO', 'Marketing'],
    tagColors: ['#10A37F', '#EC4899', '#F97316'],
  },
  {
    id: 'sales',
    emoji: '📈',
    name: 'Sales Outreach Agent',
    description:
      'Personalises cold outreach at scale using enriched prospect data and past conversations.',
    tags: ['GPT-5', 'CRM', 'Outreach'],
    tagColors: ['#10A37F', '#6366F1', '#F59E0B'],
  },
];

// ─── Component ────────────────────────────────────────────────────────────────
export default function AgentsPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [agentStarted, setAgentStarted] = useState(false);

  return (
    <Box
      sx={{
        backgroundColor: NEXUS_COLORS.bgCream,
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Page header */}
      <Box sx={{ px: 4, pt: 3, pb: 2 }}>
        <Typography
          sx={{
            fontWeight: 800,
            fontSize: '1.5rem',
            color: NEXUS_COLORS.textPrimary,
            mb: 0.5,
          }}
        >
          Agent Builder
        </Typography>
        <Typography
          sx={{ fontSize: '0.9rem', color: NEXUS_COLORS.textSecondary }}
        >
          Create powerful AI agents using any model. Pick a template or start
          from scratch.
        </Typography>
      </Box>

      {/* 2-panel layout */}
      <Box sx={{ flex: 1, display: 'flex', px: 4, pb: 3, gap: 3 }}>
        {/* Left: Canvas */}
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <Paper
            elevation={0}
            sx={{
              flex: 1,
              backgroundColor: '#fff',
              borderRadius: '16px',
              border: `1px solid ${NEXUS_COLORS.border}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: 420,
            }}
          >
            {!agentStarted ? (
              <Box sx={{ textAlign: 'center', maxWidth: 420, px: 3 }}>
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    backgroundColor: '#F5EFE8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 2,
                  }}
                >
                  <AddIcon
                    sx={{ fontSize: 18, color: NEXUS_COLORS.textSecondary }}
                  />
                </Box>
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: '0.9375rem',
                    color: NEXUS_COLORS.textPrimary,
                    mb: 0.75,
                  }}
                >
                  Not sure where to start?
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.8375rem',
                    color: NEXUS_COLORS.textSecondary,
                    mb: 2.5,
                    lineHeight: 1.5,
                  }}
                >
                  Chat with our AI guide — describe what you want your agent to
                  do and get a personalised setup plan.
                </Typography>
                <Button
                  variant="outlined"
                  onClick={() => setAgentStarted(true)}
                  sx={{
                    borderColor: NEXUS_COLORS.border,
                    color: NEXUS_COLORS.textPrimary,
                    borderRadius: '20px',
                    textTransform: 'none',
                    fontWeight: 500,
                    fontSize: '0.875rem',
                    px: 2.5,
                    '&:hover': {
                      borderColor: NEXUS_COLORS.primary,
                      color: NEXUS_COLORS.primary,
                      backgroundColor: 'transparent',
                    },
                  }}
                >
                  Ask the Hub →
                </Button>
              </Box>
            ) : (
              <Box sx={{ width: '100%', height: '100%', p: 3 }}>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: '1rem',
                    color: NEXUS_COLORS.textPrimary,
                    mb: 2,
                  }}
                >
                  Configure your agent
                  {selectedTemplate && (
                    <Box
                      component="span"
                      sx={{
                        fontSize: '0.8rem',
                        color: NEXUS_COLORS.primary,
                        ml: 1,
                      }}
                    >
                      (
                      {
                        AGENT_TEMPLATES.find((t) => t.id === selectedTemplate)
                          ?.name
                      }
                      )
                    </Box>
                  )}
                </Typography>
                {[
                  'Choose a model',
                  'Name & goal',
                  'Add tools',
                  'Set guardrails',
                  'Deploy',
                ].map((step, i) => (
                  <Box
                    key={step}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5,
                      mb: 1.5,
                      p: 1.5,
                      borderRadius: '10px',
                      border: `1px solid ${i === 0 ? NEXUS_COLORS.primary : NEXUS_COLORS.border}`,
                      backgroundColor:
                        i === 0 ? `${NEXUS_COLORS.primary}08` : 'transparent',
                      cursor: 'pointer',
                    }}
                  >
                    <Box
                      sx={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        backgroundColor:
                          i === 0 ? NEXUS_COLORS.primary : NEXUS_COLORS.border,
                        color: i === 0 ? '#fff' : NEXUS_COLORS.textMuted,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.6875rem',
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {i + 1}
                    </Box>
                    <Typography
                      sx={{
                        fontSize: '0.875rem',
                        color:
                          i === 0
                            ? NEXUS_COLORS.textPrimary
                            : NEXUS_COLORS.textMuted,
                        fontWeight: i === 0 ? 600 : 400,
                      }}
                    >
                      {step}
                    </Typography>
                  </Box>
                ))}
              </Box>
            )}
          </Paper>

          <Box sx={{ mt: 2 }}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => {
                setAgentStarted(true);
                setSelectedTemplate(null);
              }}
              sx={{
                backgroundColor: NEXUS_COLORS.primary,
                color: '#fff',
                borderRadius: '20px',
                textTransform: 'none',
                fontWeight: 600,
                px: 2.5,
                '&:hover': { backgroundColor: NEXUS_COLORS.primaryDark },
              }}
            >
              New Agent
            </Button>
          </Box>
        </Box>

        {/* Right: Templates */}
        <Box sx={{ width: 520, flexShrink: 0 }}>
          <Typography
            sx={{
              fontSize: '0.6875rem',
              fontWeight: 700,
              color: NEXUS_COLORS.textMuted,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              mb: 1.5,
            }}
          >
            Agent Templates
          </Typography>

          <Box
            sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}
          >
            {AGENT_TEMPLATES.map((t) => (
              <Paper
                key={t.id}
                elevation={0}
                onClick={() => {
                  setSelectedTemplate(t.id);
                  setAgentStarted(true);
                }}
                sx={{
                  border: `1px solid ${selectedTemplate === t.id ? NEXUS_COLORS.primary : NEXUS_COLORS.border}`,
                  borderRadius: '14px',
                  p: 2,
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                  backgroundColor:
                    selectedTemplate === t.id
                      ? `${NEXUS_COLORS.primary}06`
                      : '#fff',
                  '&:hover': {
                    borderColor: NEXUS_COLORS.primary,
                    backgroundColor: `${NEXUS_COLORS.primary}04`,
                  },
                }}
              >
                <Typography sx={{ fontSize: '1.5rem', mb: 1 }}>
                  {t.emoji}
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    color: NEXUS_COLORS.textPrimary,
                    mb: 0.5,
                  }}
                >
                  {t.name}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.8rem',
                    color: NEXUS_COLORS.textSecondary,
                    lineHeight: 1.4,
                    mb: 1.5,
                  }}
                >
                  {t.description}
                </Typography>
                <Box
                  sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 1.5 }}
                >
                  {t.tags.map((tag, i) => (
                    <Chip
                      key={tag}
                      label={tag}
                      size="small"
                      sx={{
                        height: 20,
                        fontSize: '0.6875rem',
                        backgroundColor: `${t.tagColors[i]}18`,
                        color: t.tagColors[i],
                        border: 'none',
                        fontWeight: 500,
                      }}
                    />
                  ))}
                </Box>
                <Typography
                  sx={{
                    fontSize: '0.8125rem',
                    color: NEXUS_COLORS.primary,
                    fontWeight: 600,
                    '&:hover': { textDecoration: 'underline' },
                  }}
                >
                  Use template →
                </Typography>
              </Paper>
            ))}

            {/* Build from Scratch */}
            <Paper
              elevation={0}
              onClick={() => {
                setSelectedTemplate(null);
                setAgentStarted(true);
              }}
              sx={{
                border: `2px dashed ${NEXUS_COLORS.border}`,
                borderRadius: '14px',
                p: 2,
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: 160,
                backgroundColor: 'transparent',
                transition: 'all 0.15s',
                '&:hover': {
                  borderColor: NEXUS_COLORS.primary,
                  backgroundColor: `${NEXUS_COLORS.primary}04`,
                },
              }}
            >
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  border: `2px solid ${NEXUS_COLORS.border}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 1,
                }}
              >
                <AddIcon sx={{ fontSize: 20, color: NEXUS_COLORS.textMuted }} />
              </Box>
              <Typography
                sx={{
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  color: NEXUS_COLORS.textSecondary,
                }}
              >
                Build from Scratch
              </Typography>
            </Paper>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
