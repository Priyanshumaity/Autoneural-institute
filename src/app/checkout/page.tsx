import { Suspense } from 'react';
import { CheckoutClient } from '@/components/CheckoutClient';
import { getStore } from '@/lib/serverStore';

export const dynamic = 'force-dynamic';

export default function CheckoutPage() {
  const store = getStore();
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center text-sm font-bold text-[#4B5563]">
          Loading secure checkout...
        </div>
      }
    >
      <CheckoutClient initialConfig={store.webinarConfig} />
    </Suspense>
  );
}
