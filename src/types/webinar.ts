export type OfferStatus = 'active' | 'expired' | 'closed';

export type ParticipantStatus =
  | 'Student'
  | 'IT / Software'
  | 'Working Professional (Non-Tech)'
  | 'Freelancer'
  | 'Business Owner / Entrepreneur'
  | 'Job Seeker';

export type AgeGroup = '18-20' | '21-25' | '26-30' | '31-40' | '40+';

export type SessionDay = 'Saturday' | 'Sunday';

export type PaymentStatus = 'pending' | 'confirmed' | 'failed';

export interface WebinarConfig {
  title: string;
  checkoutTitle: string;
  originalPriceInr: number;
  offerPriceInr: number;
  gstLabel: string;
  gstNote: string;
  scheduleDays: string;
  saturdayDate: string;
  sundayDate: string;
  scheduleTime: string;
  durationLabel: string;
  meetingPlatform: string;
  liveJoinUrl: string;
  whatsappCommunityUrl: string;
  showJoiningLink: boolean;
  nextSessionDate: string;
  countdownDeadlineIso: string;
  offerStatus: OfferStatus;
  expiredMessage: string;
}

export interface OrganizationAffiliation {
  name: string;
  shortMark: string;
  relationship: 'Current' | 'Former' | 'Founder' | 'Alumnus' | 'Student';
  roleDetail: string;
}

export interface TrainerProfile {
  id: string;
  name: string;
  roleLine: string;
  primaryOrg: string;
  headline: string;
  featured: boolean;
  featuredLabel: string;
  yearsExperience: string;
  imageUrl: string;
  linkedinUrl: string;
  keyAchievement: string;
  highlights: string[];
  bioSummary: string;
  shortCardSummary: string;
  tags: string[];
  affiliations: OrganizationAffiliation[];
  displayOrder: number;
}

export interface ProgrammeClass {
  classNumber: number;
  title: string;
  learningOutcome: string;
  topics: string[];
  livePractical: string;
  assignment: string;
  suggestedTools: string[];
}

export interface ProgrammeWeek {
  weekNumber: number;
  title: string;
  objective: string;
  phaseLabel: string;
  classes: ProgrammeClass[];
}

export interface CapstoneOption {
  title: string;
  expectedBuild: string;
  weekFocus: string;
}

export interface CrossIndustryExample {
  industry: string;
  useCase: string;
  benefit: string;
}

export interface AssessmentWeight {
  component: string;
  weightPercent: number;
}

export interface ToolStackArea {
  area: string;
  tools: string[];
}

export interface LearningModule {
  number: string;
  title: string;
  summary: string;
  outcomes: string[];
  toolsCovered: string[];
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

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface RegistrationInput {
  fullName: string;
  email: string;
  mobile: string;
  ageGroup: AgeGroup;
  currentStatus: ParticipantStatus;
  selectedSessionDay: SessionDay;
  portalPassword: string;
  background?: string;
  consentAccepted: boolean;
}

export interface EmailDispatchRecord {
  id: string;
  registrationId: string;
  registrationCode: string;
  toEmail: string;
  fromEmail: string;
  subject: string;
  sentAtIso: string;
  deliveryMode: 'smtp_live' | 'transactional_log';
  status: 'sent';
  previewLines: string[];
  sessionDay: SessionDay;
  sessionDateLabel: string;
  sessionTimeLabel: string;
  portalPath: string;
}

export interface SupportTicket {
  id: string;
  registrationId: string;
  studentName: string;
  studentEmail: string;
  topic: string;
  message: string;
  createdAtIso: string;
  status: 'open' | 'answered';
}

export interface RegistrationRecord {
  id: string;
  registrationCode: string;
  fullName: string;
  email: string;
  mobile: string;
  ageGroup: AgeGroup;
  currentStatus: ParticipantStatus;
  selectedSessionDay: SessionDay;
  background: string;
  portalPasswordHash?: string;
  amountInr: number;
  currency: 'INR';
  paymentStatus: PaymentStatus;
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  failureReason?: string;
  createdAtIso: string;
  confirmedAtIso?: string;
  checklistCompletedIds: string[];
  rescheduledCount: number;
  communicationLog: {
    emailStatus: 'queued' | 'sent' | 'not_sent';
    whatsappStatus: 'queued' | 'sent' | 'not_sent';
    note: string;
    lastEmailId?: string;
  };
}

export interface PaymentOrderResponse {
  registrationId: string;
  registrationCode: string;
  orderId: string;
  amountInr: number;
  amountPaise: number;
  currency: 'INR';
  mode: 'razorpay_live' | 'razorpay_test_sandbox';
  razorpayKeyId?: string;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
}

export interface VerifiedPaymentResult {
  verified: boolean;
  receiptNumber: string;
  portalToken: string;
  registration: RegistrationRecord;
  confirmationEmail: EmailDispatchRecord;
  accessPacket: {
    liveJoinUrl: string;
    whatsappCommunityUrl: string;
    resourceVaultUrl: string;
    nextSessionDate: string;
  };
}

export interface PortalMeResponse {
  registration: RegistrationRecord;
  webinarConfig: WebinarConfig;
  bonuses: BonusResource[];
  latestEmail?: EmailDispatchRecord;
  tickets: SupportTicket[];
}

export interface AdminAuthStatus {
  configured: boolean;
  needsBootstrap: boolean;
  source: 'env' | 'claimed' | 'unconfigured';
}
