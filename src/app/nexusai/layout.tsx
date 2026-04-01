'use client';
import { useState } from 'react';
import { Box } from '@mui/material';
import NexusNavbar from '@/modules/nexusai/shared/NexusNavbar';
import { useRouter, usePathname } from 'next/navigation';

export default function NexusAILayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const getActivePage = () => {
    if (pathname.includes('/marketplace')) return 'marketplace';
    if (pathname.includes('/agents')) return 'agents';
    if (pathname.includes('/discover')) return 'discover';
    if (pathname.includes('/chat')) return 'chat';
    return 'home';
  };

  const handleNavigate = (page: string) => {
    const routes: Record<string, string> = {
      home: '/nexusai',
      marketplace: '/nexusai/marketplace',
      agents: '/nexusai/agents',
      discover: '/nexusai/discover',
      chat: '/nexusai/chat',
    };
    if (routes[page]) router.push(routes[page]);
  };

  const isLanding = getActivePage() === 'home';

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NexusNavbar
        variant={isLanding ? 'landing' : 'app'}
        activePage={getActivePage()}
        onNavigate={handleNavigate}
      />
      <Box component="main" sx={{ flex: 1 }}>
        {children}
      </Box>
    </Box>
  );
}
