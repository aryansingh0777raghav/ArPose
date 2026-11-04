'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CREATOR_PROFILE } from '@/data/creatorProfile';

interface CreatorSignatureProps {
  onOpenModal: () => void;
  className?: string;
}

export const CreatorSignature: React.FC<CreatorSignatureProps> = ({ onOpenModal, className = '' }) => {
  return (
    <button
      onClick={onOpenModal}
      type="button"
      aria-label="View Creator and Lead Platform Architect Profile"
      className={`group inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono tracking-tight text-medium-grey hover:text-obsidian dark:hover:text-pure-white bg-soft-white/60 dark:bg-brand-900/60 hover:bg-light-grey/80 dark:hover:bg-brand-800/80 border border-light-grey dark:border-brand-800 rounded-full transition-all duration-200 shadow-sm backdrop-blur-sm ${className}`}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-medium-grey opacity-40"></span>
        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-obsidian dark:bg-pure-white"></span>
      </span>
      <span>{CREATOR_PROFILE.signatureText.replace(' ↗', '')}</span>
      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </button>
  );
};
