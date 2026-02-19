'use client';

import { type ReactNode } from 'react';

type AppProvidersProps = {
  children: ReactNode;
};

/** Proveedores globales (theme, auth context, etc.). Solo orquesta. */
export function AppProviders({ children }: AppProvidersProps) {
  return <>{children}</>;
}
