'use client';

import * as React from 'react';

export function SwRegistrar(): null {
  React.useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
      return;
    }

    const register = (): void => {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Service Worker registration is optional; ignore failures.
      });
    };

    if (document.readyState === 'complete') {
      register();
      return;
    }

    window.addEventListener('load', register, { once: true });
    return () => window.removeEventListener('load', register);
  }, []);

  return null;
}
