'use client';

import React, { useState, useEffect } from 'react';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { Navbar } from '@/components/layout/Navbar';
import { BottomNav } from '@/components/layout/BottomNav';
import { Footer } from '@/components/layout/Footer';
import { PWAInstallBanner } from '@/components/pwa/PWAInstallBanner';
import { OfflineIndicator } from '@/components/pwa/OfflineIndicator';
import { CreatorProfileModal } from '@/components/creator/CreatorProfileModal';

export function Providers({ children }: { children: React.ReactNode }) {
  const [creatorModalOpen, setCreatorModalOpen] = useState(false);

  useEffect(() => {
    // Register Service Worker for PWA
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch((err) => {
          console.warn('SW registration failed:', err);
        });
      });
    }
  }, []);

  return (
    <ThemeProvider>
      <div className="flex flex-col min-h-screen">
        <OfflineIndicator />
        <Navbar onOpenCreatorModal={() => setCreatorModalOpen(true)} />
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-12">
          {children}
        </main>
        <Footer onOpenCreatorModal={() => setCreatorModalOpen(true)} />
        <BottomNav />
        <PWAInstallBanner />
        <CreatorProfileModal
          isOpen={creatorModalOpen}
          onClose={() => setCreatorModalOpen(false)}
        />
      </div>
    </ThemeProvider>
  );
}
