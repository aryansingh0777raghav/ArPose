'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, Camera, Bookmark, User } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const pathname = usePathname();

  const tabs = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/explore', label: 'Explore', icon: Compass },
    { href: '/camera', label: 'Camera', icon: Camera, isCenter: true },
    { href: '/saved', label: 'Saved', icon: Bookmark },
    { href: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <nav aria-label="Mobile Navigation" className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/90 dark:bg-[#111111]/90 backdrop-blur-lg border-t border-light-grey/80 dark:border-brand-800 pb-safe">
      <div className="flex items-center justify-around h-16 px-2">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          const Icon = tab.icon;

          if (tab.isCenter) {
            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-label="Open Camera Guide"
                className="relative -top-3 flex flex-col items-center group"
              >
                <div className="w-13 h-13 p-3 rounded-full bg-obsidian text-pure-white dark:bg-pure-white dark:text-obsidian shadow-xl border-2 border-white dark:border-brand-950 transition-transform active:scale-90 group-hover:scale-105 flex items-center justify-center">
                  <Camera className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-medium text-obsidian dark:text-pure-white mt-1">
                  Camera
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center justify-center w-14 py-1 transition-colors ${
                isActive
                  ? 'text-obsidian dark:text-pure-white'
                  : 'text-medium-grey hover:text-obsidian dark:hover:text-pure-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className={`text-[10px] mt-1 ${isActive ? 'font-semibold' : 'font-normal'}`}>
                {tab.label}
              </span>
              {isActive && (
                <span className="w-1 h-1 rounded-full bg-obsidian dark:bg-pure-white mt-0.5" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
