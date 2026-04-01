'use client';
import { useState, useRef } from 'react';
import { Box, Typography, InputBase, IconButton, Chip } from '@mui/material';
import MicIcon from '@mui/icons-material/Mic';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import VideocamIcon from '@mui/icons-material/Videocam';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import ImageIcon from '@mui/icons-material/Image';
import SearchIcon from '@mui/icons-material/Search';
import { NEXUS_COLORS } from '@/constants/nexusaiData';
import { styles } from './styles';

interface HeroSectionProps {
  onSearch?: (query: string) => void;
}

const HeroSection = ({ onSearch }: HeroSectionProps) => {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearch = () => {
    if (query.trim()) onSearch?.(query.trim());
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <Box sx={styles.wrapper()}>
      {/* Live badge */}
      <Box sx={styles.liveBadge()}>
        <Box sx={styles.liveDot()} />
        <Typography sx={styles.liveBadgeText()}>
          347 models live · Updated daily
        </Typography>
      </Box>

      {/* Heading */}
      <Typography component="h1" sx={styles.heading()}>
        Find your perfect{' '}
        <Box component="span" sx={{ color: NEXUS_COLORS.primary }}>
          AI model
        </Box>{' '}
        with guided
        <br />
        discovery
      </Typography>

      {/* Subtitle */}
      <Typography sx={styles.subtitle()}>
        You don&apos;t need to know anything about AI to get started. Just
        <br />
        click the box below — we&apos;ll do the rest together. ✨
      </Typography>

      {/* Search bar */}
      <Box sx={styles.searchWrap(focused)}>
        <InputBase
          inputRef={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Click here and type anything — or just say hi"
          sx={styles.searchInput()}
          fullWidth
        />
        {/* Action icons */}
        <Box sx={styles.iconGroup()}>
          {[
            { icon: <MicIcon sx={{ fontSize: 18 }} />, title: 'Voice input' },
            {
              icon: <UploadFileIcon sx={{ fontSize: 18 }} />,
              title: 'Upload file',
            },
            { icon: <VideocamIcon sx={{ fontSize: 18 }} />, title: 'Video' },
            {
              icon: <ChatBubbleOutlineIcon sx={{ fontSize: 18 }} />,
              title: 'Chat',
            },
            { icon: <AttachFileIcon sx={{ fontSize: 18 }} />, title: 'Attach' },
            { icon: <ImageIcon sx={{ fontSize: 18 }} />, title: 'Image' },
          ].map(({ icon, title }) => (
            <IconButton
              key={title}
              size="small"
              title={title}
              sx={styles.iconBtn()}
            >
              {icon}
            </IconButton>
          ))}
        </Box>
        {/* CTA button */}
        <Box onClick={handleSearch} sx={styles.goBtn()}>
          <SearchIcon sx={{ fontSize: 16, mr: 0.5 }} />
          <Typography sx={{ fontWeight: 700, fontSize: '0.9rem' }}>
            Let&apos;s go
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default HeroSection;
