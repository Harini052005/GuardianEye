import { NextRequest, NextResponse } from 'next/server';
import { MOCK_CARE_PASSPORT } from '@/lib/mockData';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const patientId = searchParams.get('patientId') || 'pat-1001';

  return NextResponse.json({
    passport: MOCK_CARE_PASSPORT
  });
}
