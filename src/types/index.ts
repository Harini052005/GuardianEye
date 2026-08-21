export type Role = 'PATIENT' | 'CAREGIVER' | 'RECEPTIONIST' | 'CARE_COORDINATOR' | 'DOCTOR' | 'ADMIN';

export type LanguageCode = 'en' | 'ta' | 'hi' | 'te';

export type AccessibilityMode = 'STANDARD' | 'WHEELCHAIR' | 'BLIND' | 'DEAF' | 'ELDERLY';

export interface DepartmentInfo {
  id: string;
  name: string;
  code: string;
  floor: number;
  roomNumber: string;
  wing: string;
  avgWaitTimeMinutes: number;
  isWheelchairAccessible: boolean;
  description: string;
  headDoctor: string;
}

export interface NavigationStep {
  stepNumber: number;
  instruction: string;
  instructionTa?: string;
  instructionHi?: string;
  instructionTe?: string;
  landmark: string;
  distanceMeters: number;
  isAccessible: boolean;
  floorChange?: string; // "elevator" | "stairs" | "ramp"
  audioPrompt?: string;
}

export interface NavigationRoute {
  source: string;
  destinationDepartment: DepartmentInfo;
  estimatedWalkingMinutes: number;
  totalDistanceMeters: number;
  accessibilityMode: AccessibilityMode;
  steps: NavigationStep[];
  mapFloorUrl: string;
  pathCoordinates: { x: number; y: number }[];
}

export interface CareStep {
  id: string;
  stepNumber: number;
  title: string;
  department: string;
  location: string;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'UPCOMING' | 'PENDING';
  estimatedDuration: string;
  notes?: string;
}

export interface CarePathway {
  id: string;
  patientId: string;
  title: string;
  createdAt: string;
  currentStepIndex: number;
  steps: CareStep[];
}

export interface CarePassport {
  id: string;
  patientId: string;
  patientName: string;
  mrn: string;
  currentDepartment: string;
  completedSteps: string[];
  nextStep: string;
  upcomingAppointments: {
    id: string;
    doctor: string;
    department: string;
    date: string;
    time: string;
    room: string;
  }[];
  requiredDocuments: string[];
  followUpDate: string;
  languagePreference: LanguageCode;
  accessibilityNeeds: AccessibilityMode;
  qrCodeToken: string;
}

export interface SimplifiedMedicalText {
  originalText: string;
  simplifiedText: string;
  keyTakeaways: string[];
  glossary: { term: string; explanation: string }[];
  languages: {
    en: string;
    ta: string;
    hi: string;
    te: string;
  };
  disclaimer: string;
}

export interface ReferralAnalysis {
  id: string;
  patientName: string;
  referringDoctor: string;
  targetDepartment: string;
  priority: 'EMERGENCY' | 'URGENT' | 'ROUTINE';
  followUpWindow: string;
  clinicalReason: string;
  extractedDiagnoses: string[];
  requiredPreTests: string[];
  suggestedCareSteps: string[];
  confidenceScore: number;
}

export interface FollowUpRisk {
  patientId: string;
  patientName: string;
  mrn: string;
  riskScore: number; // 0 - 100
  riskLevel: 'HIGH' | 'MEDIUM' | 'LOW';
  missedAppointmentsCount: number;
  lastVisitDate: string;
  primaryCondition: string;
  suggestedAction: string;
  phone: string;
}

export interface AgentWorkflowResult {
  intent: 'NAVIGATION' | 'REFERRAL' | 'MEDICAL_SIMPLIFICATION' | 'APPOINTMENT' | 'CARE_JOURNEY' | 'GENERAL_FAQ';
  confidence: number;
  ragContextUsed: string[];
  departmentRoute?: NavigationRoute;
  carePathway?: CarePathway;
  simplifiedResponse?: SimplifiedMedicalText;
  replyText: string;
  replyTextTa?: string;
  replyTextHi?: string;
  replyTextTe?: string;
  auditLogId: string;
  safetyVerified: boolean;
}

// FHIR R4 Minimal Interfaces
export interface FhirPatient {
  resourceType: 'Patient';
  id: string;
  identifier: { system: string; value: string }[];
  active: boolean;
  name: { family: string; given: string[] }[];
  telecom: { system: string; value: string; use: string }[];
  gender: 'male' | 'female' | 'other' | 'unknown';
  birthDate: string;
  communication: { language: { coding: { system: string; code: string; display: string }[] }; preferred: boolean }[];
}

export interface FhirCarePlan {
  resourceType: 'CarePlan';
  id: string;
  status: 'draft' | 'active' | 'completed' | 'cancelled';
  intent: 'plan';
  subject: { reference: string; display: string };
  title: string;
  description: string;
  activity: {
    detail: {
      code: { coding: { display: string }[] };
      status: 'not-started' | 'in-progress' | 'completed';
      location?: { display: string };
    };
  }[];
}

export interface FhirReferralRequest {
  resourceType: 'ReferralRequest';
  id: string;
  status: 'draft' | 'active' | 'completed';
  intent: 'order';
  priority: 'routine' | 'urgent' | 'stat';
  subject: { reference: string; display: string };
  requester: { display: string };
  recipient: { display: string }[];
  reasonCode: { text: string }[];
}
