import React from 'react';

export default function Loading() {
  return (
    <div className="space-y-6 py-8 animate-pulse">
      <div className="space-y-2">
        <div className="h-8 w-56 bg-light-grey/70 dark:bg-brand-800/60 rounded-lg" />
        <div className="h-4 w-80 max-w-full bg-light-grey/50 dark:bg-brand-800/40 rounded-md" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <div
            key={n}
            className="aspect-[3/4] rounded-xl bg-light-grey/50 dark:bg-brand-900/50 border border-light-grey/60 dark:border-brand-800/60"
          />
        ))}
      </div>
    </div>
  );
}
