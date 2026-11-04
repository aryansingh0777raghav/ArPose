'use client';

import React, { useState, useEffect } from 'react';
import { WifiOff, Check } from 'lucide-react';

export const OfflineIndicator: React.FC = () => {
  const [isOffline, setIsOffline] = useState(false);
  const [showReconnected, setShowReconnected] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false);
      setShowReconnected(true);
      const timer = setTimeout(() => setShowReconnected(false), 3000);
      return () => clearTimeout(timer);
    };

    const handleOffline = () => {
      setIsOffline(true);
    };

    setIsOffline(!navigator.onLine);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!isOffline && !showReconnected) return null;

  return (
    <aside aria-label="Network status" className="fixed top-16 inset-x-4 max-w-sm mx-auto z-40 animate-fadeIn pointer-events-none">
      {isOffline && (
        <div className="p-2.5 px-3.5 rounded-full bg-obsidian/90 text-pure-white border border-white/20 shadow-lg backdrop-blur-md flex items-center justify-center gap-2 text-xs font-medium">
          <WifiOff className="w-3.5 h-3.5 text-neutral-400" />
          <span>Offline Mode — All Saved & Core Poses Available</span>
        </div>
      )}

      {showReconnected && (
        <div className="p-2.5 px-3.5 rounded-full bg-emerald-950/90 text-emerald-200 border border-emerald-500/30 shadow-lg backdrop-blur-md flex items-center justify-center gap-2 text-xs font-medium">
          <Check className="w-3.5 h-3.5 text-emerald-400" />
          <span>Connection Restored</span>
        </div>
      )}
    </aside>
  );
};
