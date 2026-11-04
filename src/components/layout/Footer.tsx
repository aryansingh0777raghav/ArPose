'use client';

import React from 'react';
import Link from 'next/link';
import { CreatorSignature } from '../creator/CreatorSignature';

interface FooterProps {
  onOpenCreatorModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCreatorModal }) => {
  return (
    <footer className="w-full border-t border-light-grey/80 dark:border-brand-800 bg-soft-white/40 dark:bg-brand-950/40 text-xs text-medium-grey mt-20 pb-24 md:pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-light-grey/60 dark:border-brand-800/60">
          {/* Brand info */}
          <div className="space-y-2 max-w-sm">
            <Link href="/" className="font-editorial text-xl font-bold tracking-tight text-obsidian dark:text-pure-white">
              ArPose<span className="font-sans text-neutral-400">.</span>
            </Link>
            <p className="text-xs text-medium-grey leading-relaxed">
              Every Pose Has a Story. A monochromatic photography companion designed for discovering poses, body positioning, and smartphone photography craft.
            </p>
          </div>

          {/* Quick Sitemap Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs">
            <div className="space-y-2">
              <span className="font-mono uppercase text-[10px] tracking-wider text-obsidian dark:text-pure-white font-medium block">
                Discovery
              </span>
              <ul className="space-y-1.5">
                <li><Link href="/explore?gender=men" className="hover:text-obsidian dark:hover:text-pure-white transition-colors">Men Poses</Link></li>
                <li><Link href="/explore?gender=women" className="hover:text-obsidian dark:hover:text-pure-white transition-colors">Women Poses</Link></li>
                <li><Link href="/camera" className="hover:text-obsidian dark:hover:text-pure-white transition-colors">Camera Guide</Link></li>
              </ul>
            </div>

            <div className="space-y-2">
              <span className="font-mono uppercase text-[10px] tracking-wider text-obsidian dark:text-pure-white font-medium block">
                Knowledge
              </span>
              <ul className="space-y-1.5">
                <li><Link href="/tips" className="hover:text-obsidian dark:hover:text-pure-white transition-colors">Photography Guides</Link></li>
                <li><Link href="/assistant" className="hover:text-obsidian dark:hover:text-pure-white transition-colors">AI Director (BYOK)</Link></li>
                <li><Link href="/saved" className="hover:text-obsidian dark:hover:text-pure-white transition-colors">Saved Collections</Link></li>
              </ul>
            </div>

            <div className="space-y-2 col-span-2 sm:col-span-1">
              <span className="font-mono uppercase text-[10px] tracking-wider text-obsidian dark:text-pure-white font-medium block">
                Platform
              </span>
              <ul className="space-y-1.5">
                <li><Link href="/profile" className="hover:text-obsidian dark:hover:text-pure-white transition-colors">Preferences & Cache</Link></li>
                <li>
                  <button
                    onClick={onOpenCreatorModal}
                    type="button"
                    className="hover:text-obsidian dark:hover:text-pure-white transition-colors text-left"
                  >
                    Architect Profile
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Credits & Signature */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} ArPose.</span>
            <span>•</span>
            <span>Local-First & Monochrome Photography Standard</span>
          </div>

          {/* Understated Creator Signature Pill */}
          <CreatorSignature onOpenModal={onOpenCreatorModal} />
        </div>
      </div>
    </footer>
  );
};
