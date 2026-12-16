'use client';

import React, { createContext, useContext, useState } from 'react';
import type { VerifiedPaymentResult } from '@/types/webinar';

interface AppSessionContextValue {
  portalToken: string | null;
  setPortalToken: (token: string | null) => void;
  adminToken: string | null;
  setAdminToken: (token: string | null) => void;
  lastVerifiedPayment: VerifiedPaymentResult | null;
  setLastVerifiedPayment: (result: VerifiedPaymentResult | null) => void;
}

const AppSessionContext = createContext<AppSessionContextValue | null>(null);

/**
 * Holds verified student LMS and Master Admin Bearer tokens strictly in React memory
 * (never written to localStorage or sessionStorage).
 */
export function AppSessionProvider({ children }: { children: React.ReactNode }) {
  const [portalToken, setPortalToken] = useState<string | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [lastVerifiedPayment, setLastVerifiedPayment] =
    useState<VerifiedPaymentResult | null>(null);

  return (
    <AppSessionContext.Provider
      value={{
        portalToken,
        setPortalToken,
        adminToken,
        setAdminToken,
        lastVerifiedPayment,
        setLastVerifiedPayment,
      }}
    >
      {children}
    </AppSessionContext.Provider>
  );
}

export function useAppSession() {
  const ctx = useContext(AppSessionContext);
  if (!ctx) {
    throw new Error('useAppSession must be used inside AppSessionProvider.');
  }
  return ctx;
}
