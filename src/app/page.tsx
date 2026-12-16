import { LandingClient } from '@/components/LandingClient';
import { getStore } from '@/lib/serverStore';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const store = getStore();
  return (
    <LandingClient
      initialConfig={store.webinarConfig}
      initialTrainers={store.trainers}
      initialBonuses={store.bonuses}
      initialServerTimeIso={new Date().toISOString()}
    />
  );
}
