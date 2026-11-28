'use client';

import React, { useState, useEffect } from 'react';
import {
  Sun,
  Moon,
  Monitor,
  Camera,
  Key,
  Database,
  Trash2,
  CheckCircle,
  ExternalLink,
  User,
  Shield,
  Layers,
  Sparkles,
  Download,
  Upload
} from 'lucide-react';
import { useTheme } from '@/components/theme/ThemeProvider';
import {
  getUserPreferences,
  saveUserPreferences,
  getSavedFavorites,
  getSavedCollections,
  getRecentPoses,
  getCustomUserPoses,
  getAIConfig,
  exportUserBackup,
  importUserBackup
} from '@/utils/storage';
import { getStudioPhotos, clearStudioPhotos } from '@/utils/galleryStorage';
import { AISettingsModal } from '@/components/assistant/AISettingsModal';
import { CREATOR_PROFILE } from '@/data/creatorProfile';
import { CreatorProfileModal } from '@/components/creator/CreatorProfileModal';

export default function ProfilePage() {
  const { theme, setTheme } = useTheme();

  const [cameraTimer, setCameraTimer] = useState<0 | 3 | 5 | 10>(3);
  const [gridType, setGridType] = useState<'none' | 'ruleOfThirds' | 'goldenSpiral' | 'crosshair'>('ruleOfThirds');
  const [ghostOpacity, setGhostOpacity] = useState(0.35);

  const [favCount, setFavCount] = useState(0);
  const [colCount, setColCount] = useState(0);
  const [recentCount, setRecentCount] = useState(0);
  const [customCount, setCustomCount] = useState(0);
  const [studioCount, setStudioCount] = useState(0);
  const [backupStatus, setBackupStatus] = useState<string | null>(null);

  const [mounted, setMounted] = useState(false);
  const [aiConfig, setAIConfig] = useState({ provider: 'groq', apiKey: '', model: 'meta-llama/llama-4-scout-17b-16e-instruct' });
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [isCreatorModalOpen, setIsCreatorModalOpen] = useState(false);

  const [cacheCleared, setCacheCleared] = useState(false);

  const refreshStats = async () => {
    setFavCount(getSavedFavorites().length);
    setColCount(getSavedCollections().length);
    setRecentCount(getRecentPoses().length);
    setCustomCount(getCustomUserPoses().length);
    setStudioCount((await getStudioPhotos()).length);
  };

  useEffect(() => {
    setMounted(true);
    const prefs = getUserPreferences();
    setCameraTimer(prefs.cameraTimer);
    setGridType(prefs.gridType);
    setGhostOpacity(prefs.ghostOpacity);

    refreshStats();
    setAIConfig(getAIConfig());

    const handleConfig = () => setAIConfig(getAIConfig());
    window.addEventListener('arpose-ai-config-changed', handleConfig);
    return () => window.removeEventListener('arpose-ai-config-changed', handleConfig);
  }, []);

  const handleUpdateTimer = (val: 0 | 3 | 5 | 10) => {
    setCameraTimer(val);
    saveUserPreferences({ cameraTimer: val });
  };

  const handleUpdateGrid = (val: 'none' | 'ruleOfThirds' | 'goldenSpiral' | 'crosshair') => {
    setGridType(val);
    saveUserPreferences({ gridType: val });
  };

  const handleUpdateOpacity = (val: number) => {
    setGhostOpacity(val);
    saveUserPreferences({ ghostOpacity: val });
  };

  const handleClearCache = async () => {
    if (confirm('Clear local session history and Studio Roll? Favourites and collections stay safe.')) {
      localStorage.removeItem('arpose_recent');
      await clearStudioPhotos();
      setRecentCount(0);
      setStudioCount(0);
      setCacheCleared(true);
      setTimeout(() => setCacheCleared(false), 2500);
    }
  };

  const handleExportBackup = () => {
    const json = exportUserBackup();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `arpose-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setBackupStatus('Backup exported (JSON downloaded).');
    setTimeout(() => setBackupStatus(null), 3000);
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const content = ev.target?.result as string;
      const res = importUserBackup(content);
      setBackupStatus(res.message);
      if (res.success) {
        const prefs = getUserPreferences();
        setCameraTimer(prefs.cameraTimer);
        setGridType(prefs.gridType);
        setGhostOpacity(prefs.ghostOpacity);
        await refreshStats();
      }
      setTimeout(() => setBackupStatus(null), 3500);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-10 max-w-3xl mx-auto pb-16 animate-fadeIn">
      {/* Title */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-4xl font-editorial font-bold text-obsidian dark:text-pure-white">
          Preferences & Architecture
        </h1>
        <p className="text-xs sm:text-sm text-medium-grey">
          Configure interface theme, camera guide defaults, local storage, and BYOK AI credentials.
        </p>
      </div>

      {/* 1. Interface Theme */}
      <section className="p-5 rounded-2xl border border-light-grey dark:border-brand-800 bg-white dark:bg-[#141414] space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-obsidian dark:text-pure-white">
              Visual Theme
            </h2>
            <p className="text-xs text-medium-grey">
              Choose your monochrome lighting appearance.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { mode: 'light' as const, label: 'Light', icon: Sun },
            { mode: 'dark' as const, label: 'Dark', icon: Moon },
            { mode: 'system' as const, label: 'System', icon: Monitor },
          ].map(({ mode, label, icon: Icon }) => (
            <button
              key={mode}
              type="button"
              onClick={() => setTheme(mode)}
              className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${
                theme === mode
                  ? 'border-obsidian bg-obsidian text-white dark:border-pure-white dark:bg-pure-white dark:text-obsidian shadow-sm'
                  : 'border-light-grey dark:border-brand-800 bg-soft-white/60 dark:bg-brand-900/30 text-dark-grey dark:text-brand-300 hover:border-medium-grey'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-xs font-medium">{label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 2. Camera Viewfinder Defaults */}
      <section className="p-5 rounded-2xl border border-light-grey dark:border-brand-800 bg-white dark:bg-[#141414] space-y-5 shadow-sm">
        <div>
          <h2 className="text-sm font-semibold text-obsidian dark:text-pure-white flex items-center gap-2">
            <Camera className="w-4 h-4" />
            Camera Viewfinder Defaults
          </h2>
          <p className="text-xs text-medium-grey">
            Pre-configure timer countdown and composition overlays.
          </p>
        </div>

        {/* Default Timer */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono uppercase text-medium-grey">
            Default Shutter Timer
          </label>
          <div className="grid grid-cols-4 gap-2">
            {([0, 3, 5, 10] as (0 | 3 | 5 | 10)[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => handleUpdateTimer(t)}
                className={`py-2 rounded-lg border text-xs font-mono transition-all ${
                  cameraTimer === t
                    ? 'border-obsidian bg-obsidian text-white dark:border-pure-white dark:bg-pure-white dark:text-obsidian'
                    : 'border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900/40 text-medium-grey'
                }`}
              >
                {t === 0 ? 'Instant (0s)' : `${t} seconds`}
              </button>
            ))}
          </div>
        </div>

        {/* Default Grid Overlay */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono uppercase text-medium-grey">
            Default Composition Grid
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'ruleOfThirds' as const, label: 'Rule of Thirds' },
              { id: 'goldenSpiral' as const, label: 'Golden Ratio' },
              { id: 'crosshair' as const, label: 'Crosshair' },
              { id: 'none' as const, label: 'Off' },
            ].map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => handleUpdateGrid(g.id)}
                className={`py-2 px-3 rounded-lg border text-xs font-medium transition-all ${
                  gridType === g.id
                    ? 'border-obsidian bg-obsidian text-white dark:border-pure-white dark:bg-pure-white dark:text-obsidian'
                    : 'border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900/40 text-medium-grey'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        {/* Default Ghost Opacity */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-medium-grey font-mono">
            <span>Reference Ghost Opacity</span>
            <span>{Math.round(ghostOpacity * 100)}%</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="0.8"
            step="0.05"
            value={ghostOpacity}
            onChange={(e) => handleUpdateOpacity(parseFloat(e.target.value))}
            className="w-full accent-obsidian dark:accent-pure-white h-1.5 bg-neutral-200 dark:bg-neutral-800 rounded-lg cursor-pointer"
          />
        </div>
      </section>

      {/* 3. AI & BYOK Configuration */}
      <section className="p-5 rounded-2xl border border-light-grey dark:border-brand-800 bg-white dark:bg-[#141414] space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-obsidian text-white dark:bg-pure-white dark:text-obsidian">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-obsidian dark:text-pure-white">
                Bring Your Own Key (BYOK) AI
              </h2>
              <p className="text-xs text-medium-grey">
                {mounted && aiConfig.apiKey ? `Configured for ${aiConfig.provider.toUpperCase()}` : 'No API key set (Running Offline Engine)'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAIModalOpen(true)}
            type="button"
            className="px-3.5 py-1.5 rounded-xl border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white hover:bg-light-grey dark:hover:bg-brand-800 text-xs font-medium transition-colors"
          >
            {aiConfig.apiKey ? 'Edit Settings' : 'Add API Key'}
          </button>
        </div>

        <div className="p-3.5 rounded-xl bg-soft-white/60 dark:bg-brand-900/20 border border-light-grey/60 dark:border-brand-800/40 text-xs text-medium-grey flex items-start gap-2.5">
          <Shield className="w-4 h-4 flex-shrink-0 mt-0.5 text-medium-grey" />
          <p className="text-[11px] leading-relaxed">
            ArPose is strictly local-first. When you add a BYOK key (Groq, OpenAI, Gemini), it remains saved in your browser&apos;s localStorage and is sent directly to the respective model provider API with zero telemetry or intermediate proxy server.
          </p>
        </div>
      </section>

      {/* 4. Local Storage & Data */}
      <section className="p-5 rounded-2xl border border-light-grey dark:border-brand-800 bg-white dark:bg-[#141414] space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-soft-white dark:bg-brand-900 border border-light-grey dark:border-brand-800 text-obsidian dark:text-pure-white">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-obsidian dark:text-pure-white">
                Local-First Storage & Offline State
              </h2>
              <p className="text-xs text-medium-grey">
                All saved collections and pose bookmarks are stored locally on this machine.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center">
          <div className="p-3 rounded-xl bg-soft-white/60 dark:bg-brand-900/30 border border-light-grey/60 dark:border-brand-800/40">
            <span className="text-base font-mono font-bold text-obsidian dark:text-pure-white block">{favCount}</span>
            <span className="text-[10px] font-mono uppercase text-medium-grey">Favourites</span>
          </div>

          <div className="p-3 rounded-xl bg-soft-white/60 dark:bg-brand-900/30 border border-light-grey/60 dark:border-brand-800/40">
            <span className="text-base font-mono font-bold text-obsidian dark:text-pure-white block">{colCount}</span>
            <span className="text-[10px] font-mono uppercase text-medium-grey">Collections</span>
          </div>

          <div className="p-3 rounded-xl bg-soft-white/60 dark:bg-brand-900/30 border border-light-grey/60 dark:border-brand-800/40">
            <span className="text-base font-mono font-bold text-obsidian dark:text-pure-white block">{customCount}</span>
            <span className="text-[10px] font-mono uppercase text-medium-grey">Custom AI</span>
          </div>

          <div className="p-3 rounded-xl bg-soft-white/60 dark:bg-brand-900/30 border border-light-grey/60 dark:border-brand-800/40">
            <span className="text-base font-mono font-bold text-obsidian dark:text-pure-white block">{studioCount}</span>
            <span className="text-[10px] font-mono uppercase text-medium-grey">Studio Roll</span>
          </div>

          <div className="p-3 rounded-xl bg-soft-white/60 dark:bg-brand-900/30 border border-light-grey/60 dark:border-brand-800/40 col-span-2 sm:col-span-1">
            <span className="text-base font-mono font-bold text-obsidian dark:text-pure-white block">{recentCount}</span>
            <span className="text-[10px] font-mono uppercase text-medium-grey">Recent</span>
          </div>
        </div>

        {/* Portable Export / Import Backup */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-light-grey/60 dark:border-brand-800/60">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportBackup}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white hover:bg-light-grey dark:hover:bg-brand-800 text-xs transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Backup</span>
            </button>

            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white hover:bg-light-grey dark:hover:bg-brand-800 text-xs transition-colors cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              <span>Import Backup</span>
              <input type="file" accept=".json,application/json" onChange={handleImportBackup} className="hidden" />
            </label>
          </div>

          <button
            onClick={handleClearCache}
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-950 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 text-xs transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{cacheCleared ? 'Cleared' : 'Clear History & Roll'}</span>
          </button>
        </div>

        {backupStatus && (
          <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
            <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{backupStatus}</span>
          </div>
        )}
      </section>

      {/* 5. Creator & Platform Architect Signature Section */}
      <section className="p-6 rounded-2xl border border-light-grey dark:border-brand-800 bg-soft-white/60 dark:bg-brand-900/30 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-obsidian dark:bg-pure-white" />
            <span className="text-[11px] font-mono uppercase tracking-widest text-medium-grey">
              Platform Architect & Creator
            </span>
          </div>
          <span className="text-[10px] font-mono text-medium-grey">Independently Built</span>
        </div>

        <div className="space-y-1.5">
          <h3 className="text-xl font-editorial font-bold text-obsidian dark:text-pure-white">
            {CREATOR_PROFILE.name}
          </h3>
          <p className="text-xs text-medium-grey">
            {CREATOR_PROFILE.tagline} • {CREATOR_PROFILE.location}
          </p>
          <p className="text-xs text-dark-grey dark:text-brand-300 font-light leading-relaxed pt-1">
            &ldquo;{CREATOR_PROFILE.bio}&rdquo;
          </p>
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setIsCreatorModalOpen(true)}
            type="button"
            className="px-4 py-2 rounded-xl bg-obsidian text-white dark:bg-pure-white dark:text-obsidian hover:opacity-90 text-xs font-medium transition-all shadow-sm"
          >
            Open Architect Profile
          </button>

          <a
            href={CREATOR_PROFILE.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-xl border border-light-grey dark:border-brand-800 bg-white dark:bg-brand-900 text-obsidian dark:text-pure-white hover:bg-light-grey dark:hover:bg-brand-800 text-xs font-medium transition-colors inline-flex items-center gap-1.5"
          >
            <span>Portfolio</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <a
            href={CREATOR_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-xl border border-light-grey dark:border-brand-800 bg-white dark:bg-brand-900 text-obsidian dark:text-pure-white hover:bg-light-grey dark:hover:bg-brand-800 text-xs font-medium transition-colors"
          >
            GitHub
          </a>

          <a
            href={CREATOR_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-xl border border-light-grey dark:border-brand-800 bg-white dark:bg-brand-900 text-obsidian dark:text-pure-white hover:bg-light-grey dark:hover:bg-brand-800 text-xs font-medium transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* Modals */}
      <AISettingsModal
        isOpen={isAIModalOpen}
        onClose={() => setIsAIModalOpen(false)}
        onSaved={() => setAIConfig(getAIConfig())}
      />

      <CreatorProfileModal
        isOpen={isCreatorModalOpen}
        onClose={() => setIsCreatorModalOpen(false)}
      />
    </div>
  );
}
