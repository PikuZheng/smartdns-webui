import * as React from 'react';
import type { Metadata, Viewport } from 'next';

import '@/styles/global.css';

import { Providers } from '@/components/core/providers';

export const metadata: Metadata = {
  title: 'SmartDNS',
  description: 'SmartDNS WebUI',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: 'SmartDNS',
    statusBarStyle: 'default',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/assets/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/assets/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/assets/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#090a0b',
};

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps): React.JSX.Element {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
