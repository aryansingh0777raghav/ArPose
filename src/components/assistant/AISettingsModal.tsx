'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Key,
  ShieldCheck,
  Eye,
  EyeOff,
  Sparkles,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Info
} from 'lucide-react';
import { AIConfig, AIProvider } from '@/types/ai';
import { getAIConfig, saveAIConfig, clearAIConfig } from '@/utils/storage';
import { PROVIDER_MODELS, testAIConnection } from '@/utils/aiService';

interface AISettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved?: () => void;
}

export const AISettingsModal: React.FC<AISettingsModalProps> = ({
  isOpen,
  onClose,
  onSaved,
}) => {
  const [provider, setProvider] = useState<AIProvider>('groq');
  const [apiKey, setApiKey] = useState('');
  const [model, setModel] = useState('');
  const [customEndpoint, setCustomEndpoint] = useState('');
  const [showKey, setShowKey] = useState(false);

  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      const config = getAIConfig();
      setProvider(config.provider || 'groq');
      setApiKey(config.apiKey || '');
      setModel(config.model || PROVIDER_MODELS[config.provider || 'groq'][0].value);
      setCustomEndpoint(config.customEndpoint || '');
      setTestResult(null);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  // When provider changes, select its first model
  const handleProviderChange = (newProvider: AIProvider) => {
    setProvider(newProvider);
    const available = PROVIDER_MODELS[newProvider];
    if (available && available.length > 0) {
      setModel(available[0].value);
    }
    setTestResult(null);
  };

  const handleTestConnection = async () => {
    setTesting(true);
    setTestResult(null);
    const config: AIConfig = {
      provider,
      apiKey,
      model,
      customEndpoint: provider === 'custom' ? customEndpoint : undefined,
    };
    const res = await testAIConnection(config);
    setTestResult(res);
    setTesting(false);
  };

  const handleSave = () => {
    const config: AIConfig = {
      provider,
      apiKey: apiKey.trim(),
      model,
      customEndpoint: provider === 'custom' ? customEndpoint.trim() : undefined,
    };
    saveAIConfig(config);
    onSaved?.();
    onClose();
  };

  const handleRemoveKey = () => {
    clearAIConfig();
    setApiKey('');
    setTestResult(null);
  };

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 bg-obsidian/70 dark:bg-black/80 backdrop-blur-md"
    >
      <div className="relative w-full max-w-lg bg-white dark:bg-[#131313] border border-light-grey dark:border-brand-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-light-grey/80 dark:border-brand-800 bg-soft-white/40 dark:bg-brand-900/30">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-obsidian text-white dark:bg-pure-white dark:text-obsidian">
              <Key className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-obsidian dark:text-pure-white">
                AI & Bring Your Own Key (BYOK)
              </h3>
              <p className="text-xs text-medium-grey">
                Local-first client storage. Zero server retention.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            type="button"
            className="p-1.5 rounded-full hover:bg-light-grey dark:hover:bg-brand-800 text-medium-grey hover:text-obsidian dark:hover:text-pure-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 overflow-y-auto text-xs text-dark-grey dark:text-brand-300">
          {/* Security Notice */}
          <div className="p-3.5 rounded-xl bg-soft-white dark:bg-brand-900/40 border border-light-grey/80 dark:border-brand-800/80 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-medium-grey flex-shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed text-medium-grey">
              Your API key is stored strictly inside your browser’s localStorage. ArPose does not host any backend database or telemetry proxy for your keys.
            </p>
          </div>

          {/* Provider Selection */}
          <div className="space-y-1.5">
            <label className="font-mono uppercase text-[10px] tracking-wider text-medium-grey block">
              AI Provider
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(['groq', 'openai', 'gemini', 'custom'] as AIProvider[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => handleProviderChange(p)}
                  className={`py-2 px-3 rounded-lg border text-xs font-medium uppercase tracking-wider transition-all ${
                    provider === p
                      ? 'border-obsidian bg-obsidian text-white dark:border-white dark:bg-pure-white dark:text-obsidian shadow-sm'
                      : 'border-light-grey dark:border-brand-800 bg-soft-white/60 dark:bg-brand-900/40 text-dark-grey dark:text-brand-300 hover:border-medium-grey'
                  }`}
                >
                  {p}
                  {p === 'groq' && <span className="block text-[8px] font-mono lowercase opacity-75">rec</span>}
                </button>
              ))}
            </div>
          </div>

          {/* API Key Input */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="font-mono uppercase text-[10px] tracking-wider text-medium-grey">
                {provider.toUpperCase()} API Key
              </label>
              {apiKey && (
                <button
                  onClick={handleRemoveKey}
                  type="button"
                  className="text-[10px] text-red-500 hover:underline flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" />
                  Remove
                </button>
              )}
            </div>

            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={`Paste your ${provider} API key here...`}
                className="w-full pl-3 pr-10 py-2 text-xs bg-soft-white dark:bg-brand-900/50 border border-light-grey dark:border-brand-800 rounded-lg text-obsidian dark:text-pure-white placeholder-medium-grey focus:outline-none focus:ring-1 focus:ring-obsidian dark:focus:ring-white font-mono"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-medium-grey hover:text-obsidian dark:hover:text-pure-white"
              >
                {showKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Model Selector */}
          <div className="space-y-1.5">
            <label className="font-mono uppercase text-[10px] tracking-wider text-medium-grey block">
              Model Selection
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full p-2 text-xs bg-soft-white dark:bg-brand-900/50 border border-light-grey dark:border-brand-800 rounded-lg text-obsidian dark:text-pure-white focus:outline-none focus:ring-1 focus:ring-obsidian dark:focus:ring-white"
            >
              {PROVIDER_MODELS[provider]?.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label} {m.vision ? '• Vision Ready' : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Custom Endpoint if provider === custom */}
          {provider === 'custom' && (
            <div className="space-y-1.5">
              <label className="font-mono uppercase text-[10px] tracking-wider text-medium-grey block">
                Custom Endpoint URL
              </label>
              <input
                type="url"
                value={customEndpoint}
                onChange={(e) => setCustomEndpoint(e.target.value)}
                placeholder="https://your-custom-ai.internal/v1/chat/completions"
                className="w-full p-2 text-xs bg-soft-white dark:bg-brand-900/50 border border-light-grey dark:border-brand-800 rounded-lg text-obsidian dark:text-pure-white font-mono"
              />
            </div>
          )}

          {/* Test Connection Button & Status */}
          <div className="pt-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTestConnection}
                disabled={testing || !apiKey}
                className="px-3.5 py-1.5 rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900/60 hover:bg-light-grey dark:hover:bg-brand-800 text-obsidian dark:text-pure-white font-medium text-xs disabled:opacity-50 transition-colors inline-flex items-center gap-1.5"
              >
                {testing ? 'Testing...' : 'Test Connection'}
              </button>

              <span className="text-[11px] text-medium-grey">
                {!apiKey ? 'Optional: app functions offline without a key.' : ''}
              </span>
            </div>

            {testResult && (
              <div
                className={`mt-2.5 p-2.5 rounded-lg text-xs flex items-center gap-2 ${
                  testResult.success
                    ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                    : 'bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400'
                }`}
              >
                {testResult.success ? (
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                )}
                <span>{testResult.message}</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 px-5 border-t border-light-grey/80 dark:border-brand-800 bg-soft-white/60 dark:bg-brand-900/50 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="text-xs text-medium-grey hover:text-obsidian dark:hover:text-pure-white"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 rounded-xl bg-obsidian text-white dark:bg-pure-white dark:text-obsidian hover:opacity-90 font-medium text-xs shadow-sm transition-all"
          >
            Save Configuration
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
