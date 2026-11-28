'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  ExternalLink,
  Github,
  Linkedin,
  Film,
  Instagram,
  Mail,
  MapPin,
  Briefcase,
  Layers,
  Copy,
  Check
} from 'lucide-react';
import { CREATOR_PROFILE } from '@/data/creatorProfile';

interface CreatorProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreatorProfileModal: React.FC<CreatorProfileModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !mounted) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CREATOR_PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-obsidian/60 dark:bg-black/80 backdrop-blur-md transition-opacity duration-300 animate-fadeIn"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal / Bottom Sheet */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="creator-modal-title"
        className="relative w-full max-w-xl max-h-[90vh] sm:max-h-[85vh] flex flex-col bg-white dark:bg-[#121212] border-t sm:border border-light-grey/80 dark:border-brand-800 rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden z-10 animate-fadeIn"
      >
        {/* Top Drag bar for mobile */}
        <div className="sm:hidden flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-light-grey dark:bg-brand-700" />
        </div>

        {/* Modal Header */}
        <div className="flex items-start justify-between p-6 pb-4 border-b border-light-grey/60 dark:border-brand-800/80 bg-soft-white/40 dark:bg-brand-900/30">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] uppercase tracking-widest font-mono text-medium-grey">
                Product Architecture
              </span>
              <span className="w-1 h-1 rounded-full bg-medium-grey" />
              <span className="text-[11px] font-mono text-obsidian dark:text-soft-white">
                v1.0
              </span>
            </div>
            <h2 id="creator-modal-title" className="text-xl font-semibold tracking-tight text-obsidian dark:text-pure-white">
              {CREATOR_PROFILE.name}
            </h2>
            <p className="text-xs text-medium-grey mt-0.5">
              {CREATOR_PROFILE.role}
            </p>
          </div>

          <button
            onClick={onClose}
            type="button"
            aria-label="Close dialog"
            className="p-2 rounded-full text-medium-grey hover:text-obsidian dark:hover:text-pure-white hover:bg-light-grey dark:hover:bg-brand-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body (Scrollable) */}
        <div className="overflow-y-auto p-6 space-y-6 text-sm text-dark-grey dark:text-brand-200">
          {/* Bio / Manifesto */}
          <div className="p-4 rounded-xl bg-soft-white dark:bg-brand-900/40 border border-light-grey/80 dark:border-brand-800/60">
            <p className="text-xs uppercase tracking-wider font-mono text-medium-grey mb-1.5">
              Philosophy & Engineering
            </p>
            <p className="text-sm font-light leading-relaxed text-obsidian dark:text-soft-white">
              &ldquo;{CREATOR_PROFILE.bio}&rdquo;
            </p>
          </div>

          {/* Profile Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="flex items-center gap-2.5 p-3 rounded-lg bg-soft-white/60 dark:bg-brand-900/20 border border-light-grey/60 dark:border-brand-800/40">
              <MapPin className="w-4 h-4 text-medium-grey flex-shrink-0" />
              <div className="truncate">
                <span className="text-medium-grey block text-[10px] uppercase font-mono">Location</span>
                <span className="font-medium text-obsidian dark:text-pure-white truncate">{CREATOR_PROFILE.location}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 p-3 rounded-lg bg-soft-white/60 dark:bg-brand-900/20 border border-light-grey/60 dark:border-brand-800/40">
              <Briefcase className="w-4 h-4 text-medium-grey flex-shrink-0" />
              <div className="truncate">
                <span className="text-medium-grey block text-[10px] uppercase font-mono">Discipline</span>
                <span className="font-medium text-obsidian dark:text-pure-white truncate">Platform Architect & Filmmaker</span>
              </div>
            </div>
          </div>

          {/* Quick Action Primary Pills */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-medium-grey mb-2.5">
              Direct Channels
            </h3>
            <div className="grid grid-cols-3 gap-2.5">
              <a
                href={CREATOR_PROFILE.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 p-2.5 rounded-lg border border-obsidian/20 dark:border-white/20 bg-obsidian text-white dark:bg-pure-white dark:text-obsidian hover:opacity-90 transition-all font-medium text-xs shadow-sm"
              >
                <span>Portfolio</span>
                <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={CREATOR_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 p-2.5 rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900/60 hover:bg-light-grey dark:hover:bg-brand-800 text-obsidian dark:text-pure-white transition-all text-xs"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href={CREATOR_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 p-2.5 rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900/60 hover:bg-light-grey dark:hover:bg-brand-800 text-obsidian dark:text-pure-white transition-all text-xs"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Selected Works / Flagship Projects */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-xs font-mono uppercase tracking-wider text-medium-grey flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                Selected Works
              </h3>
              <span className="text-[11px] font-mono text-medium-grey">5 Flagship Systems</span>
            </div>

            <div className="space-y-2">
              {CREATOR_PROFILE.flagshipProjects.map((project, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between p-3 rounded-lg border border-light-grey/80 dark:border-brand-800/60 bg-soft-white/40 dark:bg-brand-900/20 hover:border-obsidian/30 dark:hover:border-white/30 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-xs text-obsidian dark:text-pure-white">
                        {project.title}
                      </span>
                      {project.highlight && (
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-obsidian text-white dark:bg-pure-white dark:text-obsidian">
                          Core
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-medium-grey mt-0.5">
                      {project.tagline}
                    </p>
                  </div>
                  <span className="text-[10px] font-mono text-medium-grey whitespace-nowrap ml-2">
                    {project.category}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Secondary Social & Professional Links */}
          <div className="pt-2 border-t border-light-grey/60 dark:border-brand-800/60">
            <h3 className="text-xs font-mono uppercase tracking-wider text-medium-grey mb-2.5">
              Extended Network & Reach
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={CREATOR_PROFILE.imdbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border border-light-grey dark:border-brand-800 bg-soft-white/60 dark:bg-brand-900/40 hover:bg-light-grey dark:hover:bg-brand-800 text-obsidian dark:text-pure-white transition-colors"
              >
                <Film className="w-3 h-3 text-medium-grey" />
                <span>IMDb nm18214429</span>
                <ExternalLink className="w-2.5 h-2.5 text-medium-grey" />
              </a>

              <a
                href={CREATOR_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border border-light-grey dark:border-brand-800 bg-soft-white/60 dark:bg-brand-900/40 hover:bg-light-grey dark:hover:bg-brand-800 text-obsidian dark:text-pure-white transition-colors"
              >
                <Instagram className="w-3 h-3 text-medium-grey" />
                <span>@iam_aryannnn07</span>
                <ExternalLink className="w-2.5 h-2.5 text-medium-grey" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border border-light-grey dark:border-brand-800 bg-soft-white/60 dark:bg-brand-900/40 hover:bg-light-grey dark:hover:bg-brand-800 text-obsidian dark:text-pure-white transition-colors"
              >
                <Mail className="w-3 h-3 text-medium-grey" />
                <span>{CREATOR_PROFILE.email}</span>
                {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-2.5 h-2.5 text-medium-grey" />}
              </button>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 px-6 border-t border-light-grey/60 dark:border-brand-800/80 bg-soft-white/60 dark:bg-brand-900/50 flex items-center justify-between text-xs text-medium-grey">
          <span>ArPose. Platform Architecture</span>
          <a
            href={CREATOR_PROFILE.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-obsidian dark:text-pure-white font-medium hover:underline inline-flex items-center gap-1"
          >
            Visit Portfolio ↗
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
};
