'use client';
import { useState, useRef, useEffect } from 'react';
import {
  Box,
  Typography,
  InputBase,
  IconButton,
  Paper,
  Chip,
  Avatar,
  CircularProgress,
} from '@mui/material';
import MicNoneIcon from '@mui/icons-material/MicNone';
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import VideocamOutlinedIcon from '@mui/icons-material/VideocamOutlined';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import SendIcon from '@mui/icons-material/Send';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import GridViewIcon from '@mui/icons-material/GridView';
import BoltIcon from '@mui/icons-material/Bolt';
import { NEXUS_COLORS, FEATURED_MODELS } from '@/constants/nexusaiData';

// ─── Types ────────────────────────────────────────────────────────────────────
interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  choices?: Choice[];
  timestamp: Date;
}

interface Choice {
  icon: string;
  label: string;
  sub: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────
const WHO_CHOICES: Choice[] = [
  { icon: '🧑', label: 'Just me', sub: 'Personal use' },
  { icon: '👥', label: 'My team', sub: 'Small group, work' },
  { icon: '🏢', label: 'My company', sub: 'Business / enterprise' },
  { icon: '👤', label: 'My customers', sub: 'Building for end-users' },
  { icon: '🎓', label: 'Students', sub: 'Education / learning' },
  { icon: '🌐', label: 'Anyone / public', sub: 'Open to the world' },
];

const TABS = [
  {
    id: 'use_cases',
    label: 'Use cases',
    icon: <GridViewIcon sx={{ fontSize: 14 }} />,
  },
  { id: 'monitor', label: 'Monitor the situation' },
  { id: 'prototype', label: 'Create a prototype' },
  { id: 'business', label: 'Build a business plan' },
  { id: 'content', label: 'Create content' },
  { id: 'research', label: 'Analyze & research' },
  { id: 'learn', label: 'Learn something' },
];

const SUGGESTIONS = [
  'Help me find the best AI model for my project',
  'Generate realistic images for my marketing campaign',
  'Create AI agents for workflow automation',
  'I want to build an AI chatbot for my website',
  'Analyse documents and extract key information',
  'Add voice and speech recognition to my app',
];

const QUICK_ACTIONS = {
  'NAVIGATION & TOOLS': [
    { emoji: '🗺️', label: 'Browse Marketplace' },
    { emoji: '🤖', label: 'Build an Agent' },
    { emoji: '📖', label: 'How to use Guide' },
    { emoji: '📐', label: 'Prompt Engineering' },
    { emoji: '💰', label: 'View Pricing' },
    { emoji: '📊', label: 'AI Models Analysis' },
  ],
  'CREATE & GENERATE': [
    { emoji: '🎨', label: 'Create image' },
    { emoji: '🎵', label: 'Generate Audio' },
    { emoji: '🎬', label: 'Create video' },
    { emoji: '📊', label: 'Create slides' },
    { emoji: '📈', label: 'Create Infographs' },
    { emoji: '❓', label: 'Create quiz' },
    { emoji: '🟨', label: 'Create Flashcards' },
    { emoji: '🧠', label: 'Create Mind map' },
  ],
  'ANALYZE & WRITE': [
    { emoji: '📉', label: 'Analyze Data' },
    { emoji: '✍️', label: 'Write content' },
    { emoji: '💻', label: 'Code Generation' },
  ],
};

// ─── Mock responses ───────────────────────────────────────────────────────────
const generateResponse = (
  q: string,
): { content: string; choices?: Choice[] } => {
  const lower = q.toLowerCase();
  if (
    lower.includes('image') ||
    lower.includes('create') ||
    lower.includes('generate')
  ) {
    return {
      content: `Great choice! 🎨 **"${q}"** — I can already think of some excellent models for that.\n\nNow, quick question:`,
      choices: WHO_CHOICES,
    };
  }
  if (
    lower.includes('cod') ||
    lower.includes('build') ||
    lower.includes('app')
  ) {
    return {
      content: `Perfect! 💻 For **"${q}"**, here are the top models:\n\n• **GPT-5** — best for complex logic & multi-file projects\n• **Claude Opus 4.6** — great for clean, well-documented code\n• **Devstral 2** — fastest open-source coding model`,
    };
  }
  return {
    content: `Got it! Let me help you with **"${q}"**.\n\nWho will be using this?`,
    choices: WHO_CHOICES,
  };
};

// ─── Component ───────────────────────────────────────────────────────────────
export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeTab, setActiveTab] = useState('use_cases');
  const [modelSearch, setModelSearch] = useState('');
  const [selectedModelId, setSelectedModelId] = useState('gpt-5');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const filteredModels = FEATURED_MODELS.filter(
    (m) =>
      m.name.toLowerCase().includes(modelSearch.toLowerCase()) ||
      m.lab.toLowerCase().includes(modelSearch.toLowerCase()),
  );

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    await new Promise((r) => setTimeout(r, 800 + Math.random() * 500));
    const { content, choices } = generateResponse(text);
    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content,
      choices,
      timestamp: new Date(),
    };
    setIsTyping(false);
    setMessages((prev) => [...prev, aiMsg]);
  };

  const handleChoice = (choice: Choice) => {
    sendMessage(choice.label);
  };

  const renderMd = (text: string) =>
    text
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n•/g, '<br/>•')
      .replace(/\n/g, '<br/>');

  const selectedModel = FEATURED_MODELS.find((m) => m.id === selectedModelId);

  return (
    <Box
      sx={{
        height: 'calc(100vh - 64px)',
        display: 'flex',
        backgroundColor: NEXUS_COLORS.bgCream,
        overflow: 'hidden',
      }}
    >
      {/* ══ LEFT: Models panel ══ */}
      <Box
        sx={{
          width: 200,
          flexShrink: 0,
          backgroundColor: '#fff',
          borderRight: `1px solid ${NEXUS_COLORS.border}`,
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <Box sx={{ px: 2, pt: 2.5, pb: 1.5 }}>
          <Typography
            sx={{
              fontSize: '0.6875rem',
              fontWeight: 700,
              color: NEXUS_COLORS.textMuted,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              mb: 1.25,
            }}
          >
            Models
          </Typography>
          {/* Search */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.75,
              backgroundColor: NEXUS_COLORS.bgCream,
              border: `1px solid ${NEXUS_COLORS.border}`,
              borderRadius: '8px',
              px: 1.25,
              py: 0.75,
            }}
          >
            <SearchIcon sx={{ fontSize: 14, color: NEXUS_COLORS.textMuted }} />
            <InputBase
              placeholder="Search 525 models..."
              value={modelSearch}
              onChange={(e) => setModelSearch(e.target.value)}
              sx={{ fontSize: '0.75rem', flex: 1 }}
            />
          </Box>
        </Box>

        {/* Model list */}
        <Box
          sx={{
            flex: 1,
            overflowY: 'auto',
            px: 1,
            pb: 2,
            '&::-webkit-scrollbar': { width: 3 },
            '&::-webkit-scrollbar-thumb': {
              borderRadius: 2,
              backgroundColor: NEXUS_COLORS.border,
            },
          }}
        >
          {filteredModels.map((model) => (
            <Box
              key={model.id}
              onClick={() => setSelectedModelId(model.id)}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                px: 1.25,
                py: 1,
                borderRadius: '8px',
                cursor: 'pointer',
                backgroundColor:
                  selectedModelId === model.id
                    ? `${NEXUS_COLORS.primary}12`
                    : 'transparent',
                '&:hover': {
                  backgroundColor:
                    selectedModelId === model.id
                      ? `${NEXUS_COLORS.primary}18`
                      : NEXUS_COLORS.bgCream,
                },
                transition: 'background 0.12s',
              }}
            >
              {/* Avatar */}
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: '7px',
                  backgroundColor: `${model.labColor}18`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.875rem',
                  flexShrink: 0,
                }}
              >
                {model.emoji}
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  noWrap
                  sx={{
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: NEXUS_COLORS.textPrimary,
                    lineHeight: 1.2,
                  }}
                >
                  {model.name}
                </Typography>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.4,
                    mt: 0.2,
                  }}
                >
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      backgroundColor: '#22C55E',
                      flexShrink: 0,
                    }}
                  />
                  <Typography
                    noWrap
                    sx={{
                      fontSize: '0.6875rem',
                      color: NEXUS_COLORS.textMuted,
                    }}
                  >
                    {model.lab}
                  </Typography>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* ══ CENTER: Chat area ══ */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          backgroundColor: NEXUS_COLORS.bgCream,
        }}
      >
        {/* Messages */}
        <Box
          sx={{
            flex: 1,
            overflowY: 'auto',
            px: { xs: 2, md: 5 },
            py: 4,
            display: 'flex',
            flexDirection: 'column',
            gap: 2.5,
            '&::-webkit-scrollbar': { width: 4 },
            '&::-webkit-scrollbar-thumb': {
              borderRadius: 2,
              backgroundColor: NEXUS_COLORS.border,
            },
          }}
        >
          {/* Welcome card */}
          {messages.length === 0 && !isTyping && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
              <Paper
                elevation={0}
                sx={{
                  backgroundColor: '#fff',
                  borderRadius: '20px',
                  border: `1px solid ${NEXUS_COLORS.border}`,
                  p: 4,
                  maxWidth: 520,
                  width: '100%',
                  textAlign: 'center',
                }}
              >
                {/* Sparkle icon */}
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    backgroundColor: '#F5EFE8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 2.5,
                  }}
                >
                  <AddIcon
                    sx={{ fontSize: 20, color: NEXUS_COLORS.textSecondary }}
                  />
                </Box>

                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: '1.25rem',
                    color: NEXUS_COLORS.textPrimary,
                    mb: 1,
                  }}
                >
                  Welcome! I&apos;m here to help you 👋
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.9rem',
                    color: NEXUS_COLORS.textSecondary,
                    mb: 3,
                    lineHeight: 1.5,
                  }}
                >
                  No tech background needed. Tell me what you&apos;d like to{' '}
                  <Box
                    component="span"
                    sx={{ fontWeight: 700, color: '#3B82F6' }}
                  >
                    achieve
                  </Box>{' '}
                  — I&apos;ll help you discover what&apos;s possible, step by
                  step.
                </Typography>

                {/* What would you like section */}
                <Paper
                  elevation={0}
                  sx={{
                    border: `1px solid ${NEXUS_COLORS.border}`,
                    borderRadius: '14px',
                    p: 2,
                    textAlign: 'left',
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      color: NEXUS_COLORS.primary,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      mb: 1.5,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                    }}
                  >
                    ✨ What would you like to do today?
                  </Typography>
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr 1fr',
                      gap: 1,
                    }}
                  >
                    {[
                      {
                        emoji: '✏️',
                        label: 'Write content',
                        sub: 'Emails, posts, stories',
                        msg: 'Help me write content',
                      },
                      {
                        emoji: '🎨',
                        label: 'Create images',
                        sub: 'Art, photos, designs',
                        msg: 'Help me create images',
                      },
                      {
                        emoji: '🔧',
                        label: 'Build something',
                        sub: 'Apps, tools, websites',
                        msg: 'Help me build something',
                      },
                      {
                        emoji: '⚡',
                        label: 'Automate work',
                        sub: 'Save hours every week',
                        msg: 'Help me automate work',
                      },
                      {
                        emoji: '📊',
                        label: 'Analyse data',
                        sub: 'PDFs, sheets, reports',
                        msg: 'Help me analyse data',
                      },
                      {
                        emoji: '🔍',
                        label: 'Just exploring',
                        sub: "Show me what's possible",
                        msg: "I'm just exploring",
                      },
                    ].map((tile) => (
                      <Box
                        key={tile.label}
                        onClick={() => sendMessage(tile.msg)}
                        sx={{
                          border: `1px solid ${NEXUS_COLORS.border}`,
                          borderRadius: '10px',
                          p: 1.5,
                          cursor: 'pointer',
                          textAlign: 'center',
                          transition: 'all 0.15s',
                          '&:hover': {
                            borderColor: NEXUS_COLORS.primary,
                            backgroundColor: `${NEXUS_COLORS.primary}06`,
                          },
                        }}
                      >
                        <Typography sx={{ fontSize: '1.5rem', mb: 0.5 }}>
                          {tile.emoji}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: '0.8125rem',
                            fontWeight: 600,
                            color: NEXUS_COLORS.textPrimary,
                            lineHeight: 1.2,
                            mb: 0.25,
                          }}
                        >
                          {tile.label}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: '0.6875rem',
                            color: NEXUS_COLORS.textMuted,
                            lineHeight: 1.3,
                          }}
                        >
                          {tile.sub}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Paper>
              </Paper>
            </Box>
          )}

          {/* Messages */}
          {messages.map((msg) => (
            <Box key={msg.id}>
              {msg.role === 'user' ? (
                /* User bubble */
                <Box
                  sx={{ display: 'flex', justifyContent: 'flex-end', mb: 0.5 }}
                >
                  <Box
                    sx={{
                      backgroundColor: NEXUS_COLORS.primary,
                      color: '#fff',
                      borderRadius: '20px 4px 20px 20px',
                      px: 2.5,
                      py: 1.25,
                      maxWidth: '70%',
                      fontSize: '0.9375rem',
                      fontWeight: 500,
                    }}
                  >
                    {msg.content}
                  </Box>
                </Box>
              ) : (
                /* Assistant response */
                <Box
                  sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}
                >
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      backgroundColor: NEXUS_COLORS.primary,
                      flexShrink: 0,
                      mt: 0.5,
                    }}
                  >
                    <BoltIcon sx={{ fontSize: 16 }} />
                  </Avatar>
                  <Box sx={{ flex: 1, maxWidth: 660 }}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2.5,
                        borderRadius: '4px 16px 16px 16px',
                        backgroundColor: '#fff',
                        border: `1px solid ${NEXUS_COLORS.border}`,
                        mb: msg.choices ? 1.5 : 0,
                      }}
                    >
                      <Typography
                        sx={{ fontSize: '0.9375rem', lineHeight: 1.65 }}
                        dangerouslySetInnerHTML={{
                          __html: renderMd(msg.content),
                        }}
                      />
                    </Paper>

                    {/* Choice cards */}
                    {msg.choices && (
                      <Box>
                        <Paper
                          elevation={0}
                          sx={{
                            p: 2.5,
                            borderRadius: '12px',
                            border: `1.5px solid ${NEXUS_COLORS.border}`,
                            backgroundColor: '#fff',
                          }}
                        >
                          <Box
                            sx={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 0.75,
                              backgroundColor: `${NEXUS_COLORS.primary}15`,
                              border: `1px solid ${NEXUS_COLORS.primary}40`,
                              borderRadius: '20px',
                              px: 1.5,
                              py: 0.4,
                              mb: 1.5,
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: '0.6875rem',
                                color: NEXUS_COLORS.primary,
                                fontWeight: 700,
                                letterSpacing: '0.06em',
                                textTransform: 'uppercase',
                              }}
                            >
                              ✦ Who it&apos;s for
                            </Typography>
                          </Box>
                          <Typography
                            sx={{
                              fontWeight: 700,
                              fontSize: '1rem',
                              mb: 0.5,
                            }}
                          >
                            Who will be using this AI?
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: '0.8125rem',
                              color: NEXUS_COLORS.textMuted,
                              mb: 2,
                            }}
                          >
                            This helps match the right tool style
                          </Typography>
                          <Box
                            sx={{
                              display: 'grid',
                              gridTemplateColumns: '1fr 1fr',
                              gap: 1,
                            }}
                          >
                            {msg.choices.map((c) => (
                              <Box
                                key={c.label}
                                onClick={() => handleChoice(c)}
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 1.25,
                                  p: 1.5,
                                  borderRadius: '10px',
                                  border: `1.5px solid ${NEXUS_COLORS.border}`,
                                  cursor: 'pointer',
                                  backgroundColor: '#fff',
                                  '&:hover': {
                                    borderColor: NEXUS_COLORS.primary,
                                    backgroundColor: `${NEXUS_COLORS.primary}08`,
                                  },
                                  transition: 'all 0.15s',
                                }}
                              >
                                <Typography sx={{ fontSize: '1.25rem' }}>
                                  {c.icon}
                                </Typography>
                                <Box>
                                  <Typography
                                    sx={{
                                      fontSize: '0.875rem',
                                      fontWeight: 600,
                                    }}
                                  >
                                    {c.label}
                                  </Typography>
                                  <Typography
                                    sx={{
                                      fontSize: '0.75rem',
                                      color: NEXUS_COLORS.textMuted,
                                    }}
                                  >
                                    {c.sub}
                                  </Typography>
                                </Box>
                              </Box>
                            ))}
                          </Box>
                          <Typography
                            sx={{
                              fontSize: '0.6875rem',
                              color: NEXUS_COLORS.textMuted,
                              mt: 2,
                              textAlign: 'right',
                            }}
                          >
                            NexusAI Hub · guided setup
                          </Typography>
                        </Paper>
                      </Box>
                    )}
                  </Box>
                </Box>
              )}
            </Box>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  backgroundColor: NEXUS_COLORS.primary,
                }}
              >
                <BoltIcon sx={{ fontSize: 16 }} />
              </Avatar>
              <Paper
                elevation={0}
                sx={{
                  px: 2,
                  py: 1.25,
                  borderRadius: '4px 16px 16px 16px',
                  backgroundColor: '#fff',
                  border: `1px solid ${NEXUS_COLORS.border}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.75,
                }}
              >
                <CircularProgress
                  size={12}
                  sx={{ color: NEXUS_COLORS.primary }}
                />
                <Typography
                  sx={{ fontSize: '0.8125rem', color: NEXUS_COLORS.textMuted }}
                >
                  Thinking…
                </Typography>
              </Paper>
            </Box>
          )}

          <div ref={bottomRef} />
        </Box>

        {/* ── Bottom input area ── */}
        <Box
          sx={{
            borderTop: `1px solid ${NEXUS_COLORS.border}`,
            backgroundColor: '#fff',
            px: { xs: 2, md: 5 },
            pt: 1.5,
            pb: 0,
          }}
        >
          {/* Textarea */}
          <InputBase
            placeholder="Describe your project, ask a question, or just say hi — I'm here to help..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage(input);
              }
            }}
            multiline
            maxRows={5}
            fullWidth
            sx={{ fontSize: '0.9375rem', pt: 0.5, pb: 1 }}
          />

          {/* Icon row */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              pb: 1.25,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}>
              {[
                <MicNoneIcon key="mic" sx={{ fontSize: 20 }} />,
                <FileUploadOutlinedIcon key="up" sx={{ fontSize: 20 }} />,
                <VideocamOutlinedIcon key="vid" sx={{ fontSize: 20 }} />,
                <ChatBubbleOutlineIcon key="chat" sx={{ fontSize: 20 }} />,
                <AttachFileIcon key="attach" sx={{ fontSize: 20 }} />,
                <ImageOutlinedIcon key="img" sx={{ fontSize: 20 }} />,
                <AddIcon key="plus" sx={{ fontSize: 20 }} />,
              ].map((icon, i) => (
                <IconButton
                  key={i}
                  size="small"
                  sx={{
                    color: NEXUS_COLORS.textMuted,
                    p: 0.75,
                    borderRadius: '7px',
                    '&:hover': {
                      backgroundColor: NEXUS_COLORS.bgCream,
                      color: NEXUS_COLORS.textPrimary,
                    },
                  }}
                >
                  {icon}
                </IconButton>
              ))}
            </Box>

            {/* Right: model selector + send */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  px: 1.25,
                  py: 0.5,
                  borderRadius: '7px',
                  cursor: 'pointer',
                  '&:hover': { backgroundColor: NEXUS_COLORS.bgCream },
                }}
              >
                <Typography
                  sx={{
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: NEXUS_COLORS.textSecondary,
                  }}
                >
                  {selectedModel?.name || 'GPT-5'}
                </Typography>
                <KeyboardArrowDownIcon
                  sx={{ fontSize: 16, color: NEXUS_COLORS.textMuted }}
                />
              </Box>

              <IconButton
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || isTyping}
                sx={{
                  width: 36,
                  height: 36,
                  backgroundColor: input.trim()
                    ? NEXUS_COLORS.primary
                    : NEXUS_COLORS.border,
                  borderRadius: '10px',
                  color: '#fff',
                  '&:hover': {
                    backgroundColor: input.trim()
                      ? NEXUS_COLORS.primaryDark
                      : NEXUS_COLORS.border,
                  },
                  '&.Mui-disabled': {
                    backgroundColor: NEXUS_COLORS.border,
                    color: '#fff',
                  },
                  transition: 'background 0.15s',
                }}
              >
                <SendIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Box>
          </Box>
        </Box>

        {/* ── Tab bar ── */}
        <Box
          sx={{
            backgroundColor: '#fff',
            borderTop: `1px solid ${NEXUS_COLORS.border}`,
            px: { xs: 2, md: 5 },
            py: 1.25,
            display: 'flex',
            gap: 0.75,
            overflowX: 'auto',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {TABS.map((tab) => (
            <Chip
              key={tab.id}
              label={tab.label}
              icon={tab.icon}
              onClick={() => setActiveTab(tab.id)}
              size="small"
              sx={{
                borderRadius: '20px',
                fontSize: '0.8125rem',
                fontWeight: activeTab === tab.id ? 700 : 500,
                backgroundColor:
                  activeTab === tab.id
                    ? NEXUS_COLORS.textPrimary
                    : 'transparent',
                color:
                  activeTab === tab.id ? '#fff' : NEXUS_COLORS.textSecondary,
                border: `1px solid ${activeTab === tab.id ? NEXUS_COLORS.textPrimary : NEXUS_COLORS.border}`,
                cursor: 'pointer',
                flexShrink: 0,
                '& .MuiChip-icon': {
                  color: activeTab === tab.id ? '#fff' : NEXUS_COLORS.textMuted,
                },
                '&:hover': { opacity: 0.8 },
              }}
            />
          ))}
        </Box>

        {/* ── Suggestion bullets ── */}
        <Box
          sx={{
            backgroundColor: '#fff',
            px: { xs: 2, md: 5 },
            pb: 1.5,
            display: 'flex',
            flexWrap: 'wrap',
            columnGap: 4,
            rowGap: 0.25,
          }}
        >
          {SUGGESTIONS.map((s) => (
            <Typography
              key={s}
              onClick={() => sendMessage(s)}
              sx={{
                fontSize: '0.8125rem',
                color: NEXUS_COLORS.primary,
                cursor: 'pointer',
                '&:hover': { textDecoration: 'underline' },
                '&::before': { content: '"• "', color: NEXUS_COLORS.textMuted },
              }}
            >
              {s}
            </Typography>
          ))}
        </Box>
      </Box>

      {/* ══ RIGHT: Quick actions panel ══ */}
      <Box
        sx={{
          width: 240,
          flexShrink: 0,
          backgroundColor: '#fff',
          borderLeft: `1px solid ${NEXUS_COLORS.border}`,
          display: { xs: 'none', lg: 'flex' },
          flexDirection: 'column',
          overflowY: 'auto',
          px: 2,
          py: 2.5,
          gap: 2.5,
          '&::-webkit-scrollbar': { width: 3 },
          '&::-webkit-scrollbar-thumb': {
            borderRadius: 2,
            backgroundColor: NEXUS_COLORS.border,
          },
        }}
      >
        <Typography
          sx={{
            fontSize: '0.6875rem',
            fontWeight: 700,
            color: NEXUS_COLORS.textMuted,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          Quick Actions
        </Typography>

        {Object.entries(QUICK_ACTIONS).map(([section, items]) => (
          <Box key={section}>
            <Typography
              sx={{
                fontSize: '0.625rem',
                fontWeight: 700,
                color: NEXUS_COLORS.textMuted,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                mb: 1,
              }}
            >
              {section}
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              {items.map((item) => (
                <Box
                  key={item.label}
                  onClick={() => sendMessage(item.label)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.25,
                    px: 1.25,
                    py: 0.875,
                    borderRadius: '8px',
                    border: `1px solid ${NEXUS_COLORS.border}`,
                    backgroundColor: '#fff',
                    cursor: 'pointer',
                    '&:hover': {
                      borderColor: NEXUS_COLORS.primary,
                      backgroundColor: `${NEXUS_COLORS.primary}06`,
                    },
                    transition: 'all 0.12s',
                  }}
                >
                  <Typography sx={{ fontSize: '1rem', lineHeight: 1 }}>
                    {item.emoji}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: '0.8125rem',
                      fontWeight: 500,
                      color: NEXUS_COLORS.textPrimary,
                    }}
                  >
                    {item.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
