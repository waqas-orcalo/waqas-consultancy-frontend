'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  useScrollTrigger,
} from '@mui/material';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import StorefrontIcon from '@mui/icons-material/Storefront';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import ExploreIcon from '@mui/icons-material/Explore';
import LanguageIcon from '@mui/icons-material/Language';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import { styles } from './styles';

interface NavItem {
  label: string;
  icon: React.ReactNode;
  href: string;
}

interface NexusNavbarProps {
  variant?: 'landing' | 'app';
  activePage?: string;
  onNavigate?: (page: string) => void;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: 'Chat Hub',
    icon: <ChatBubbleOutlineIcon sx={{ fontSize: 14 }} />,
    href: 'chat',
  },
  {
    label: 'Marketplace',
    icon: <StorefrontIcon sx={{ fontSize: 14 }} />,
    href: 'marketplace',
  },
  {
    label: 'Agents',
    icon: <SmartToyIcon sx={{ fontSize: 14 }} />,
    href: 'agents',
  },
  {
    label: 'Discover New',
    icon: <ExploreIcon sx={{ fontSize: 14 }} />,
    href: 'discover',
  },
];

const NexusNavbar = ({
  variant = 'landing',
  activePage,
  onNavigate,
}: NexusNavbarProps) => {
  const router = useRouter();
  const [langAnchor, setLangAnchor] = useState<null | HTMLElement>(null);
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 10 });

  return (
    <AppBar
      position="sticky"
      elevation={scrolled ? 1 : 0}
      sx={styles.appBar(scrolled, variant)}
    >
      <Toolbar sx={styles.toolbar()}>
        {/* Logo */}
        <Box
          sx={styles.logo()}
          onClick={() => {
            router.push('/nexusai');
            onNavigate?.('home');
          }}
          role="button"
        >
          <Box sx={styles.logoIcon()}>
            <Typography
              sx={{
                color: '#fff',
                fontWeight: 900,
                fontSize: 13,
                lineHeight: 1,
              }}
            >
              N
            </Typography>
          </Box>
          <Typography sx={styles.logoText()}>NexusAI</Typography>
        </Box>

        {/* Nav Links */}
        <Box sx={styles.navLinks()}>
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.href;
            return (
              <Box
                key={item.href}
                onClick={() => {
                  onNavigate?.(item.href);
                  router.push(`/nexusai/${item.href}`);
                }}
                sx={styles.navItem(isActive, variant)}
                role="button"
              >
                {variant === 'app' && (
                  <Box
                    sx={{
                      mr: 0.5,
                      display: 'flex',
                      alignItems: 'center',
                      opacity: 0.7,
                    }}
                  >
                    {item.icon}
                  </Box>
                )}
                <Typography sx={styles.navLabel(isActive)}>
                  {item.label}
                </Typography>
              </Box>
            );
          })}
        </Box>

        {/* Right actions */}
        <Box sx={styles.rightActions()}>
          {variant === 'landing' && (
            <>
              <Box
                onClick={(e) => setLangAnchor(e.currentTarget)}
                sx={styles.langButton()}
                role="button"
              >
                <LanguageIcon sx={{ fontSize: 16, mr: 0.5 }} />
                <Typography sx={{ fontSize: 13, fontWeight: 500 }}>
                  EN
                </Typography>
                <KeyboardArrowDownIcon sx={{ fontSize: 14, ml: 0.3 }} />
              </Box>
              <Menu
                anchorEl={langAnchor}
                open={Boolean(langAnchor)}
                onClose={() => setLangAnchor(null)}
                sx={{ '& .MuiPaper-root': { borderRadius: 2, minWidth: 120 } }}
              >
                {['EN', 'ES', 'FR', 'DE', 'ZH', 'JA', 'AR'].map((lang) => (
                  <MenuItem
                    key={lang}
                    onClick={() => setLangAnchor(null)}
                    sx={{ fontSize: 14 }}
                  >
                    {lang}
                  </MenuItem>
                ))}
              </Menu>
              <Button
                variant="outlined"
                sx={styles.signInBtn()}
                onClick={() => router.push('/login')}
              >
                Sign in
              </Button>
              <Button
                variant="contained"
                sx={styles.ctaBtn()}
                onClick={() => router.push('/register')}
              >
                Get Started →
              </Button>
            </>
          )}
          {variant === 'app' && (
            <>
              <IconButton size="small" sx={{ color: 'text.secondary' }}>
                <NotificationsNoneIcon sx={{ fontSize: 20 }} />
              </IconButton>
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  bgcolor: '#C85A1E',
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                U
              </Avatar>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default NexusNavbar;
