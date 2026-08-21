import { NextRequest, NextResponse } from 'next/server';
import { FhirService } from '@/lib/fhir/fhirService';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ resource: string; id: string }> }
) {
  const { resource, id } = await params;

  if (resource.toLowerCase() === 'bundle') {
    return NextResponse.json(FhirService.generateMockBundle());
  }

  if (resource.toLowerCase() === 'patient') {
    return NextResponse.json(
      FhirService.createPatientResource(id, 'MRN-884920', 'Harini Rajan', 'female', '1995-05-20', '+91-9876543210', 'ta')
    );
  }

  if (resource.toLowerCase() === 'careplan') {
    return NextResponse.json(
      FhirService.createCarePlanResource(id, 'pat-1001', 'Harini Rajan', 'Cardiac Evaluation Care Plan', [
        { title: 'Registration & Check-In', department: 'Atrium Reception', status: 'COMPLETED' },
        { title: 'Specialist Consult', department: 'Cardiology (Floor 2, Rm 214)', status: 'IN_PROGRESS' },
        { title: 'Resting ECG', department: 'Diagnostic Imaging (Rm 218)', status: 'UPCOMING' }
      ])
    );
  }

  if (resource.toLowerCase() === 'referralrequest') {
    return NextResponse.json(
      FhirService.createReferralRequestResource(id, 'pat-1001', 'Harini Rajan', 'Dr. S. K. Gupta', 'Cardiology', 'URGENT', 'Hypertension & Arrhythmia evaluation')
    );
  }

  return NextResponse.json({
    resourceType: resource,
    id,
    status: 'active',
    meta: {
      lastUpdated: new Date().toISOString()
    }
  });
}
