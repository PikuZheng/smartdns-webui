'use client';

import * as React from 'react';

import { UserProvider } from '@/contexts/user-context';
import { LocalizationProvider } from '@/components/core/localization-provider';
import { SwRegistrar } from '@/components/core/sw-registrar';
import { ThemeProvider } from '@/components/core/theme-provider/theme-provider';

export interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps): React.JSX.Element {
  return (
    <LocalizationProvider>
      <UserProvider>
        <ThemeProvider>
          <SwRegistrar />
          {children}
        </ThemeProvider>
      </UserProvider>
    </LocalizationProvider>
  );
}
