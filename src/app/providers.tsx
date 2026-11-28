'use client';

import React, { useState, useEffect } from 'react';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { Navbar } from '@/components/layout/Navbar';
import { BottomNav } from '@/components/layout/BottomNav';
import { Footer } from '@/components/layout/Footer';
import { PWAInstallBanner } from '@/components/pwa/PWAInstallBanner';
import { OfflineIndicator } from '@/components/pwa/OfflineIndicator';
import { CreatorProfileModal } from '@/components/creator/CreatorProfileModal';
import { CommandSearchModal } from '@/components/layout/CommandSearchModal';
import { RefreshCw } from 'lucide-react';

export function Providers({ children }: { children: React.ReactNode }) {
  const [creatorModalOpen, setCreatorModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [waitingWorker, setWaitingWorker] = useState<ServiceWorker | null>(null);

  useEffect(() => {
    // Global Ctrl+K / Cmd+K Command Search shortcut
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  useEffect(() => {
    // Register Service Worker for PWA & handle seamless updates
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      const registerSW = () => {
        navigator.serviceWorker
          .register('/sw.js')
          .then((reg) => {
            if (reg.waiting) {
              setWaitingWorker(reg.waiting);
            }
            reg.addEventListener('updatefound', () => {
              const newWorker = reg.installing;
              if (!newWorker) return;
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                  setWaitingWorker(newWorker);
                }
              });
            });
          })
          .catch((err) => {
            console.warn('SW registration failed:', err);
          });
      };

      if (document.readyState === 'complete') {
        registerSW();
      } else {
        window.addEventListener('load', registerSW);
        return () => window.removeEventListener('load', registerSW);
      }
    }
  }, []);

  const handleApplyUpdate = () => {
    if (!waitingWorker) return;
    waitingWorker.postMessage({ type: 'SKIP_WAITING' });
    setWaitingWorker(null);
    window.location.reload();
  };

  return (
    <ThemeProvider>
      <div className="flex flex-col min-h-screen">
        <OfflineIndicator />
        <Navbar
          onOpenCreatorModal={() => setCreatorModalOpen(true)}
          onOpenSearchModal={() => setSearchModalOpen(true)}
        />
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-12">
          {children}
        </main>
        <Footer onOpenCreatorModal={() => setCreatorModalOpen(true)} />
        <BottomNav />
        <PWAInstallBanner />

        {waitingWorker && (
          <div className="fixed bottom-20 sm:bottom-6 left-4 right-4 sm:right-auto sm:max-w-xs z-50 p-3.5 rounded-2xl bg-obsidian text-white border border-white/20 shadow-2xl flex items-center justify-between gap-3">
            <span className="text-xs font-medium">New version of ArPose. ready</span>
            <button
              type="button"
              onClick={handleApplyUpdate}
              className="px-3 py-1 rounded-lg bg-white text-black text-xs font-semibold inline-flex items-center gap-1 hover:bg-neutral-200 transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              Update
            </button>
          </div>
        )}

        <CommandSearchModal
          isOpen={searchModalOpen}
          onClose={() => setSearchModalOpen(false)}
        />
        <CreatorProfileModal
          isOpen={creatorModalOpen}
          onClose={() => setCreatorModalOpen(false)}
        />
      </div>
    </ThemeProvider>
  );
}
