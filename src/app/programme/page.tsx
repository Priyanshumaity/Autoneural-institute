import type { Metadata } from 'next';
import { ProgrammeSyllabusClient } from '@/components/ProgrammeSyllabusClient';
import { getStore } from '@/lib/serverStore';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: '8-Week Programme Syllabus | AutoNeural Institute of Technology',
  description:
    'Complete 8-week, 24-class, 48-hour syllabus for AI Productivity, Development & Business Automation at AutoNeural Institute of Technology.',
};

export default function ProgrammePage() {
  const store = getStore();
  return <ProgrammeSyllabusClient config={store.webinarConfig} />;
}
