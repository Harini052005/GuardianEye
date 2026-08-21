import { FhirPatient, FhirCarePlan, FhirReferralRequest } from '@/types';

export class FhirService {
  static createPatientResource(
    id: string,
    mrn: string,
    name: string,
    gender: 'male' | 'female' | 'other' | 'unknown',
    dob: string,
    phone: string,
    language: string
  ): FhirPatient {
    const nameParts = name.trim().split(' ');
    const family = nameParts.length > 1 ? nameParts[nameParts.length - 1] : nameParts[0];
    const given = nameParts.length > 1 ? nameParts.slice(0, nameParts.length - 1) : [nameParts[0]];

    return {
      resourceType: 'Patient',
      id: id || `pat-${mrn.toLowerCase()}`,
      identifier: [
        {
          system: 'urn:oid:2.16.840.1.113883.4.1',
          value: mrn
        }
      ],
      active: true,
      name: [
        {
          family,
          given
        }
      ],
      telecom: [
        {
          system: 'phone',
          value: phone,
          use: 'mobile'
        }
      ],
      gender,
      birthDate: dob,
      communication: [
        {
          language: {
            coding: [
              {
                system: 'urn:ietf:bcp:47',
                code: language,
                display: language === 'ta' ? 'Tamil' : language === 'hi' ? 'Hindi' : language === 'te' ? 'Telugu' : 'English'
              }
            ]
          },
          preferred: true
        }
      ]
    };
  }

  static createCarePlanResource(
    id: string,
    patientId: string,
    patientName: string,
    title: string,
    steps: { title: string; department: string; status: 'COMPLETED' | 'IN_PROGRESS' | 'UPCOMING' | 'PENDING' }[]
  ): FhirCarePlan {
    return {
      resourceType: 'CarePlan',
      id: id || `cp-${Date.now()}`,
      status: 'active',
      intent: 'plan',
      subject: {
        reference: `Patient/${patientId}`,
        display: patientName
      },
      title,
      description: `CarePath AI Generated Patient Pathway for ${patientName}`,
      activity: steps.map(step => ({
        detail: {
          code: {
            coding: [{ display: step.title }]
          },
          status: step.status === 'COMPLETED' ? 'completed' : step.status === 'IN_PROGRESS' ? 'in-progress' : 'not-started',
          location: {
            display: step.department
          }
        }
      }))
    };
  }

  static createReferralRequestResource(
    id: string,
    patientId: string,
    patientName: string,
    referringDoctor: string,
    targetDept: string,
    priority: 'EMERGENCY' | 'URGENT' | 'ROUTINE',
    reason: string
  ): FhirReferralRequest {
    return {
      resourceType: 'ReferralRequest',
      id: id || `ref-${Date.now()}`,
      status: 'active',
      intent: 'order',
      priority: priority === 'EMERGENCY' ? 'stat' : priority === 'URGENT' ? 'urgent' : 'routine',
      subject: {
        reference: `Patient/${patientId}`,
        display: patientName
      },
      requester: {
        display: referringDoctor
      },
      recipient: [
        {
          display: `${targetDept} Department`
        }
      ],
      reasonCode: [
        {
          text: reason
        }
      ]
    };
  }

  static generateMockBundle() {
    const samplePatient = this.createPatientResource(
      'pat-1001',
      'MRN-884920',
      'Harini Rajan',
      'female',
      '1995-05-20',
      '+91-9876543210',
      'ta'
    );

    const sampleCarePlan = this.createCarePlanResource(
      'cp-501',
      'pat-1001',
      'Harini Rajan',
      'Cardiac Evaluation Pathway',
      [
        { title: 'Patient Registration & Vitals Check', department: 'Atrium Reception', status: 'COMPLETED' },
        { title: 'Cardiology Specialist Consultation', department: 'Cardiology (Floor 2, Rm 214)', status: 'IN_PROGRESS' },
        { title: '12-Lead Electrocardiogram (ECG)', department: 'Diagnostic Imaging (Floor 2, Rm 218)', status: 'UPCOMING' },
        { title: 'Lipid Profile Blood Test', department: 'Central Lab (Floor 1, Rm 112)', status: 'UPCOMING' },
        { title: 'Follow-up Consultation', department: 'Cardiology (Floor 2, Rm 214)', status: 'PENDING' }
      ]
    );

    const sampleReferral = this.createReferralRequestResource(
      'ref-901',
      'pat-1001',
      'Harini Rajan',
      'Dr. S. K. Gupta (General Physician)',
      'Cardiology',
      'URGENT',
      'Persistent hypertension (155/95 mmHg) and episodic palpitations'
    );

    return {
      resourceType: 'Bundle',
      type: 'collection',
      timestamp: new Date().toISOString(),
      entry: [
        { resource: samplePatient },
        { resource: sampleCarePlan },
        { resource: sampleReferral }
      ]
    };
  }
}
