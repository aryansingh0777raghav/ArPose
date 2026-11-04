'use client';

import React, { Suspense } from 'react';
import { AIPoseAssistant } from '@/components/assistant/AIPoseAssistant';

function AssistantContent() {
  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-4xl font-editorial font-bold text-obsidian dark:text-pure-white">
          AI Photography Director
        </h1>
        <p className="text-xs sm:text-sm text-medium-grey">
          Personalized pose suggestions and photo critiques powered by optional Bring Your Own Key (BYOK) AI.
        </p>
      </div>

      <AIPoseAssistant />
    </div>
  );
}

export default function AssistantPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-xs font-mono text-medium-grey">Loading AI Director...</div>}>
      <AssistantContent />
    </Suspense>
  );
}
