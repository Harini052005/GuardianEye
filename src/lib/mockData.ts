import { CarePassport, FollowUpRisk } from '@/types';

export const MOCK_PATIENTS = [
  {
    id: 'pat-1001',
    mrn: 'MRN-884920',
    name: 'Harini Rajan',
    dob: '1995-05-20',
    gender: 'female',
    phone: '+91-9876543210',
    language: 'ta',
    accessibilityNeed: 'STANDARD'
  },
  {
    id: 'pat-1002',
    mrn: 'MRN-339102',
    name: 'Ramesh Kumar',
    dob: '1962-11-14',
    gender: 'male',
    phone: '+91-9840123456',
    language: 'hi',
    accessibilityNeed: 'WHEELCHAIR'
  },
  {
    id: 'pat-1003',
    mrn: 'MRN-772194',
    name: 'Priya Sharma',
    dob: '1988-08-04',
    gender: 'female',
    phone: '+91-9962345678',
    language: 'en',
    accessibilityNeed: 'ELDERLY'
  },
  {
    id: 'pat-1004',
    mrn: 'MRN-551048',
    name: 'Venkatesh Rao',
    dob: '1970-03-29',
    gender: 'male',
    phone: '+91-9789012345',
    language: 'te',
    accessibilityNeed: 'BLIND'
  }
];

export const MOCK_CARE_PASSPORT: CarePassport = {
  id: 'pass-881',
  patientId: 'pat-1001',
  patientName: 'Harini Rajan',
  mrn: 'MRN-884920',
  currentDepartment: 'Cardiology (Floor 2, Room 214)',
  completedSteps: [
    'Main Atrium Check-In & Vitals',
    'Primary Doctor Triage Consultation'
  ],
  nextStep: '12-Lead Resting ECG Diagnostic Test (Room 218)',
  upcomingAppointments: [
    {
      id: 'apt-301',
      doctor: 'Dr. Aris Thorne',
      department: 'Cardiology Specialist Clinic',
      date: 'Today',
      time: '11:15 AM',
      room: 'Room 214 (Floor 2)'
    },
    {
      id: 'apt-302',
      doctor: 'Dr. Neha Sharma',
      department: 'Phlebotomy & Blood Lab',
      date: 'Tomorrow',
      time: '08:30 AM',
      room: 'Room 112 (Floor 1)'
    }
  ],
  requiredDocuments: [
    'Government ID Card / Aadhaar',
    'Physician Referral Note #REF-901',
    'Recent Blood Pressure Log'
  ],
  followUpDate: '2026-08-28',
  languagePreference: 'ta',
  accessibilityNeeds: 'STANDARD',
  qrCodeToken: 'CP-PASSPORT-HARINI-884920-VERIFIED'
};

export const MOCK_FOLLOW_UP_RISKS: FollowUpRisk[] = [
  {
    patientId: 'pat-1002',
    patientName: 'Ramesh Kumar',
    mrn: 'MRN-339102',
    riskScore: 88,
    riskLevel: 'HIGH',
    missedAppointmentsCount: 2,
    lastVisitDate: '2026-07-15',
    primaryCondition: 'Hypertension & Arrhythmia',
    suggestedAction: 'Dispatch Urgent SMS + Call by Care Coordinator. Schedule Home ECG Monitor delivery.',
    phone: '+91-9840123456'
  },
  {
    patientId: 'pat-1004',
    patientName: 'Venkatesh Rao',
    mrn: 'MRN-551048',
    riskScore: 65,
    riskLevel: 'MEDIUM',
    missedAppointmentsCount: 1,
    lastVisitDate: '2026-08-01',
    primaryCondition: 'Diabetic Retinopathy Check',
    suggestedAction: 'Send automated WhatsApp voice message in Telugu for eye clinic appointment.',
    phone: '+91-9789012345'
  },
  {
    patientId: 'pat-1003',
    patientName: 'Priya Sharma',
    mrn: 'MRN-772194',
    riskScore: 25,
    riskLevel: 'LOW',
    missedAppointmentsCount: 0,
    lastVisitDate: '2026-08-18',
    primaryCondition: 'Routine Orthopedic Checkup',
    suggestedAction: 'Standard 3-day reminder prior to follow-up date.',
    phone: '+91-9962345678'
  }
];

export const MOCK_ANALYTICS_DATA = {
  summary: {
    totalPatients: 1420,
    navigationRequestsToday: 384,
    referralVolume: 126,
    missedFollowUps: 14,
    avgJourneyCompletionTime: '24 mins',
    accessibilityRequests: 89
  },
  departmentWorkload: [
    { name: 'Cardiology', patients: 112, avgWait: 15 },
    { name: 'Orthopedics', patients: 84, avgWait: 22 },
    { name: 'Neurology', patients: 65, avgWait: 18 },
    { name: 'Phlebotomy Lab', patients: 145, avgWait: 8 },
    { name: 'Radiology Imaging', patients: 92, avgWait: 12 },
    { name: 'General Outpatient', patients: 160, avgWait: 25 }
  ],
  dailyNavigationTrend: [
    { time: '08:00 AM', requests: 24, voice: 8 },
    { time: '10:00 AM', requests: 78, voice: 32 },
    { time: '12:00 PM', requests: 95, voice: 41 },
    { time: '02:00 PM', requests: 82, voice: 35 },
    { time: '04:00 PM', requests: 64, voice: 26 },
    { time: '06:00 PM', requests: 41, voice: 14 }
  ],
  languageDistribution: [
    { name: 'English', value: 45, fill: '#4f46e5' },
    { name: 'Tamil (தமிழ்)', value: 30, fill: '#0d9488' },
    { name: 'Hindi (हिंदी)', value: 15, fill: '#f59e0b' },
    { name: 'Telugu (తెలుగు)', value: 10, fill: '#ec4899' }
  ],
  accessibilityDistribution: [
    { mode: 'Standard', count: 295 },
    { mode: 'Wheelchair', count: 48 },
    { mode: 'Elderly Large Font', count: 26 },
    { mode: 'Blind Audio', count: 9 },
    { mode: 'Deaf Visual', count: 6 }
  ]
};
