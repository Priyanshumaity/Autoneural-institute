export type ParticipantStatus =
  | 'Student'
  | 'Working Professional'
  | 'Job Seeker'
  | 'Freelancer'
  | 'Entrepreneur'
  | 'Business Owner'
  | 'Other';

export type PaymentStatus = 'pending' | 'confirmed' | 'failed';
export type OfferStatus = 'active' | 'expired' | 'closed';
export type SessionDay = 'Saturday' | 'Sunday';

export interface OrganizationAffiliation {
  name: string;
  shortMark: string;
  relationship: 'Current' | 'Former' | 'Alumnus' | 'Student' | 'Founder';
  roleDetail?: string;
}

export interface TrainerProfile {
  id: string;
  name: string;
  headline: string;
  featured: boolean;
  featuredLabel: string;
  yearsExperience: string;
  imageUrl: string;
  linkedinUrl: string;
  keyAchievement: string;
  highlights: string[];
  bioSummary: string;
  affiliations: OrganizationAffiliation[];
  displayOrder: number;
}

export interface BonusResource {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  formatLabel: string;
  includedLabel: string;
  footnote?: string;
  displayOrder: number;
}

export interface LearningModule {
  number: string;
  title: string;
  summary: string;
  outcomes: string[];
  toolsCovered: string[];
}

export interface LiveDemoItem {
  id: string;
  tabLabel: string;
  title: string;
  problem: string;
  workflowSteps: string[];
  outputPreview: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface WebinarConfig {
  title: string;
  originalPriceInr: number;
  offerPriceInr: number;
  gstNote: string;
  scheduleDays: string;
  scheduleTime: string;
  nextSessionDate: string;
  countdownDeadlineIso: string;
  offerStatus: OfferStatus;
  expiredMessage: string;
  updatedAt?: string;
}

export interface WebinarAccessConfig {
  liveJoinUrl: string;
  whatsappCommunityUrl: string;
  resourceVaultUrl: string;
  emailAutomationEnabled: boolean;
  whatsappAutomationEnabled: boolean;
  reminderHoursBefore: number;
  updatedAt?: string;
}

export interface RegistrationFormInput {
  fullName: string;
  email: string;
  mobile: string;
  currentStatus: ParticipantStatus;
  selectedSessionDay: SessionDay;
  background: string;
  consentAccepted: boolean;
}

export interface RegistrationRecord {
  id: string;
  registrationCode: string;
  fullName: string;
  email: string;
  mobile: string;
  currentStatus: ParticipantStatus;
  selectedSessionDay: SessionDay;
  background: string;
  consentAccepted: boolean;
  paymentStatus: PaymentStatus;
  amountInr: number;
  currency: string;
  razorpayOrderId: string;
  razorpayPaymentId: string;
  paymentMode: 'razorpay_live' | 'razorpay_test';
  failureReason?: string;
  verifiedAt?: string;
  communicationLog: {
    emailDispatched: boolean;
    whatsappDispatched: boolean;
    dispatchedAt?: string;
    note?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface PaymentOrderResponse {
  registrationId: string;
  registrationCode: string;
  orderId: string;
  amountPaise: number;
  amountInr: number;
  currency: string;
  mode: 'razorpay_live' | 'razorpay_test';
  razorpayKeyId?: string;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  idempotencyKey: string;
}

export interface VerifiedPaymentResult {
  verified: boolean;
  registration: RegistrationRecord;
  receiptNumber: string;
  accessPacket: {
    liveJoinUrl: string;
    whatsappCommunityUrl: string;
    resourceVaultUrl: string;
    scheduleSummary: string;
    nextSessionDate: string;
  };
}

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
  totalSecondsRemaining: number;
}
