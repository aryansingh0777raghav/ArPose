'use client';

import React, { useState, useEffect } from 'react';
import { Download, Share, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export const PWAInstallBanner: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isIOSHint, setIsIOSHint] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem('arpose_pwa_dismissed');
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;

    if (isStandalone || dismissed) return;

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setIsVisible(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    // Subtle iOS Safari install prompt when running in browser tab
    const ua = window.navigator.userAgent;
    const isIOS = /iPad|iPhone|iPod/.test(ua) && !(window as unknown as { MSStream?: unknown }).MSStream;
    const isSafari = /^((?!chrome|android).)*safari/i.test(ua);
    if (isIOS && isSafari) {
      setIsIOSHint(true);
      setIsVisible(true);
    }

    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setIsVisible(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('arpose_pwa_dismissed', 'true');
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 left-4 sm:left-auto sm:max-w-sm z-40 p-4 rounded-2xl bg-obsidian text-white border border-white/20 shadow-2xl backdrop-blur-md animate-fadeIn flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-white text-obsidian flex items-center justify-center font-bold font-editorial text-base shadow-sm flex-shrink-0">
          Ar.
        </div>
        <div>
          <h4 className="text-xs font-semibold">Install ArPose. App</h4>
          <p className="text-[11px] text-neutral-400">
            {isIOSHint
              ? 'Tap Share below, then "Add to Home Screen"'
              : 'Offline camera & pose guides on home screen'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 flex-shrink-0">
        {!isIOSHint ? (
          <button
            onClick={handleInstall}
            type="button"
            className="px-3 py-1.5 rounded-lg bg-white text-black hover:bg-neutral-200 text-xs font-medium transition-colors inline-flex items-center gap-1"
          >
            <Download className="w-3 h-3" />
            Install
          </button>
        ) : (
          <span className="p-1.5 rounded-lg bg-white/10 text-white" title="Use Safari Share menu">
            <Share className="w-3.5 h-3.5" />
          </span>
        )}
        <button
          onClick={handleDismiss}
          type="button"
          aria-label="Dismiss install banner"
          className="p-1 rounded-md text-neutral-400 hover:text-white transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
