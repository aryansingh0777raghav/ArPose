'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Camera, Clock, BookOpen, CheckCircle, Lightbulb, ArrowRight } from 'lucide-react';
import { PHOTOGRAPHY_TIPS, PhotographyTipArticle } from '@/data/photographyTips';

export default function TipsPage() {
  const [selectedArticle, setSelectedArticle] = useState<PhotographyTipArticle>(PHOTOGRAPHY_TIPS[0]);

  return (
    <div className="space-y-10 max-w-6xl mx-auto pb-16 animate-fadeIn">
      {/* Title */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-4xl font-editorial font-bold text-obsidian dark:text-pure-white">
          Photography Craft & Pose Guides
        </h1>
        <p className="text-xs sm:text-sm text-medium-grey">
          Master smartphone camera angles, natural lighting direction, and unforced body presence.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Article List / Navigation */}
        <div className="lg:col-span-4 space-y-3">
          <span className="text-[11px] font-mono uppercase tracking-widest text-medium-grey block mb-2">
            Masterclasses ({PHOTOGRAPHY_TIPS.length})
          </span>
          {PHOTOGRAPHY_TIPS.map((art) => {
            const isSelected = selectedArticle.id === art.id;
            return (
              <button
                key={art.id}
                onClick={() => setSelectedArticle(art)}
                type="button"
                className={`w-full text-left p-4 rounded-xl border transition-all flex flex-col space-y-1.5 ${
                  isSelected
                    ? 'border-obsidian bg-obsidian text-pure-white dark:border-pure-white dark:bg-pure-white dark:text-obsidian shadow-sm'
                    : 'border-light-grey dark:border-brand-800 bg-white dark:bg-[#141414] text-obsidian dark:text-pure-white hover:border-medium-grey'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider opacity-75">
                  <span>{art.category}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-2.5 h-2.5" />
                    {art.readTime}
                  </span>
                </div>
                <h3 className="text-xs font-semibold line-clamp-2 leading-snug">
                  {art.title}
                </h3>
              </button>
            );
          })}

          <div className="p-4 rounded-xl border border-light-grey dark:border-brand-800 bg-soft-white/60 dark:bg-brand-900/30 space-y-2 mt-4">
            <span className="text-xs font-semibold text-obsidian dark:text-pure-white flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5" />
              Put Knowledge Into Practice
            </span>
            <p className="text-[11px] text-medium-grey leading-relaxed">
              Launch the camera guide to view translucent pose reference overlays directly on your live viewfinder.
            </p>
            <Link
              href="/camera"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-obsidian dark:text-pure-white hover:underline pt-1"
            >
              <span>Open Viewfinder</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Right: Selected Article Editorial Reader */}
        <article className="lg:col-span-8 space-y-6 bg-white dark:bg-[#141414] p-6 sm:p-8 rounded-2xl border border-light-grey/80 dark:border-brand-800 shadow-sm">
          {/* Article Header */}
          <div className="space-y-3 border-b border-light-grey/80 dark:border-brand-800 pb-6">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white border border-light-grey dark:border-brand-800">
                {selectedArticle.category}
              </span>
              <span className="text-xs font-mono text-medium-grey">
                {selectedArticle.readTime}
              </span>
            </div>

            <h2 className="text-xl sm:text-3xl font-editorial font-bold text-obsidian dark:text-pure-white tracking-tight leading-snug">
              {selectedArticle.title}
            </h2>

            <p className="text-xs sm:text-sm text-medium-grey font-light italic leading-relaxed">
              &ldquo;{selectedArticle.tagline}&rdquo;
            </p>
          </div>

          {/* Featured Editorial Photo */}
          <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-light-grey dark:border-brand-800 shadow-sm">
            <Image
              src={selectedArticle.coverImage}
              alt={selectedArticle.title}
              fill
              className="object-cover filter grayscale contrast-125"
            />
          </div>

          {/* Key Takeaways */}
          <div className="p-4 rounded-xl bg-soft-white dark:bg-brand-900/40 border border-light-grey/80 dark:border-brand-800/80 space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-obsidian dark:text-pure-white font-semibold flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
              Core Takeaways
            </span>
            <ul className="space-y-1.5 text-xs text-medium-grey">
              {selectedArticle.keyTakeaways.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-obsidian dark:text-pure-white font-mono">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Detailed Content Sections */}
          <div className="space-y-6 pt-2">
            {selectedArticle.sections.map((sec, idx) => (
              <div key={idx} className="space-y-2 text-xs sm:text-sm">
                <h3 className="text-sm sm:text-base font-semibold text-obsidian dark:text-pure-white">
                  {sec.heading}
                </h3>
                <p className="text-dark-grey dark:text-brand-300 leading-relaxed font-light">
                  {sec.content}
                </p>
                {sec.proTip && (
                  <div className="p-3 rounded-lg bg-soft-white/60 dark:bg-brand-900/20 border-l-2 border-obsidian dark:border-pure-white text-xs text-medium-grey flex items-start gap-2 mt-2">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-obsidian dark:text-pure-white font-medium">Pro-Tip:</strong> {sec.proTip}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
