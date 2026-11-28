import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: {
    default: 'ArPose. — Photography & Pose Discovery PWA',
    template: '%s | ArPose.',
  },
  description:
    'Every Pose Has a Story. Discover 50+ monochrome editorial poses, reverse-engineer reference shots with AI, and shoot with live ghost camera alignment.',
  keywords: [
    'photography poses',
    'pose guide',
    'portrait photography',
    'camera pose overlay',
    'monochrome photography',
    'PWA camera',
  ],
  manifest: '/manifest.json',
  applicationName: 'ArPose.',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'ArPose.',
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: 'website',
    siteName: 'ArPose.',
    title: 'ArPose. — Every Pose Has a Story.',
    description:
      'Discover editorial photography poses, master lighting & angles, and capture better smartphone portraits with live ghost alignment.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ArPose. — Photography & Pose Discovery',
    description: 'Monochromatic editorial pose companion & live camera viewfinder guide.',
  },
  icons: {
    icon: '/icons/icon-192.svg',
    apple: '/icons/icon-512.svg',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
    { media: '(prefers-color-scheme: dark)', color: '#111111' },
  ],
};

// Runs synchronously before React hydrates to eliminate dark-mode white flicker (FOUC)
const THEME_INIT_SCRIPT = `
(function() {
  try {
    var raw = localStorage.getItem('arpose_preferences');
    var theme = raw ? (JSON.parse(raw).theme || 'light') : 'light';
    var isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white dark:bg-[#0e0e0e] text-obsidian dark:text-pure-white transition-colors duration-200">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
