import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  setDoc,
  collection,
  query,
  orderBy,
  limit,
  serverTimestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type { BonusResource, TrainerProfile, WebinarAccessConfig, WebinarConfig } from '../types/webinar';

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleAuthProvider = new GoogleAuthProvider();

export const BOOTSTRAPPED_ADMIN_EMAIL = 'maitypriyanshu998@gmail.com';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Startup connectivity validation required by Firebase integration rules
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
if (typeof window !== 'undefined') {
  void testConnection();
}

export async function fetchPublicWebinarConfig(): Promise<WebinarConfig | null> {
  const path = 'webinar_config/active';
  try {
    const snap = await getDoc(doc(db, 'webinar_config', 'active'));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      title: String(d.title ?? ''),
      originalPriceInr: Number(d.originalPriceInr ?? 5000),
      offerPriceInr: Number(d.offerPriceInr ?? 9),
      gstNote: String(d.gstNote ?? ''),
      scheduleDays: String(d.scheduleDays ?? 'Saturday or Sunday (Pick 1 Day)'),
      scheduleTime: String(d.scheduleTime ?? '3:00 PM IST onwards'),
      nextSessionDate: String(d.nextSessionDate ?? ''),
      countdownDeadlineIso: String(d.countdownDeadlineIso ?? ''),
      offerStatus: (d.offerStatus as WebinarConfig['offerStatus']) ?? 'active',
      expiredMessage: String(d.expiredMessage ?? ''),
      updatedAt: d.updatedAt?.toDate ? d.updatedAt.toDate().toISOString() : undefined,
    };
  } catch (error) {
    // Permission denied on missing default or network offline falls back cleanly to server config
    if (error instanceof Error && error.message.toLowerCase().includes('permission')) {
      handleFirestoreError(error, OperationType.GET, path);
    }
    return null;
  }
}

export async function saveWebinarConfigToFirestore(config: WebinarConfig): Promise<void> {
  const path = 'webinar_config/active';
  try {
    await setDoc(doc(db, 'webinar_config', 'active'), {
      title: config.title.trim().slice(0, 200),
      originalPriceInr: Number(config.originalPriceInr),
      offerPriceInr: Number(config.offerPriceInr),
      gstNote: config.gstNote.trim().slice(0, 200),
      scheduleDays: config.scheduleDays.trim().slice(0, 100),
      scheduleTime: config.scheduleTime.trim().slice(0, 100),
      nextSessionDate: config.nextSessionDate.trim().slice(0, 100),
      countdownDeadlineIso: config.countdownDeadlineIso.trim().slice(0, 40),
      offerStatus: config.offerStatus,
      expiredMessage: config.expiredMessage.trim().slice(0, 240),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveWebinarAccessToFirestore(access: WebinarAccessConfig): Promise<void> {
  const path = 'webinar_access/live';
  try {
    await setDoc(doc(db, 'webinar_access', 'live'), {
      liveJoinUrl: access.liveJoinUrl.trim().slice(0, 300),
      whatsappCommunityUrl: access.whatsappCommunityUrl.trim().slice(0, 300),
      resourceVaultUrl: access.resourceVaultUrl.trim().slice(0, 300),
      emailAutomationEnabled: Boolean(access.emailAutomationEnabled),
      whatsappAutomationEnabled: Boolean(access.whatsappAutomationEnabled),
      reminderHoursBefore: Number(access.reminderHoursBefore) || 2,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchTrainersFromFirestore(): Promise<Partial<TrainerProfile>[]> {
  const path = 'trainers';
  try {
    const q = query(collection(db, path), orderBy('displayOrder', 'asc'), limit(20));
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => ({
      id: docSnap.id,
      ...(docSnap.data() as Partial<TrainerProfile>),
    }));
  } catch {
    return [];
  }
}

export async function saveTrainerToFirestore(trainer: TrainerProfile): Promise<void> {
  const safeId = trainer.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
  const path = `trainers/${safeId}`;
  try {
    await setDoc(doc(db, 'trainers', safeId), {
      name: trainer.name.trim().slice(0, 120),
      headline: trainer.headline.trim().slice(0, 200),
      featured: Boolean(trainer.featured),
      featuredLabel: trainer.featuredLabel.trim().slice(0, 100),
      yearsExperience: trainer.yearsExperience.trim().slice(0, 40),
      imageUrl: trainer.imageUrl.trim().slice(0, 300),
      linkedinUrl: trainer.linkedinUrl.trim().slice(0, 300),
      keyAchievement: trainer.keyAchievement.trim().slice(0, 400),
      bioSummary: trainer.bioSummary.trim().slice(0, 600),
      displayOrder: Number(trainer.displayOrder) || 1,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveBonusToFirestore(bonus: BonusResource): Promise<void> {
  const safeId = bonus.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
  const path = `bonuses/${safeId}`;
  try {
    await setDoc(doc(db, 'bonuses', safeId), {
      code: bonus.code.trim().slice(0, 40),
      title: bonus.title.trim().slice(0, 160),
      subtitle: bonus.subtitle.trim().slice(0, 200),
      description: bonus.description.trim().slice(0, 600),
      formatLabel: bonus.formatLabel.trim().slice(0, 80),
      displayOrder: Number(bonus.displayOrder) || 1,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
