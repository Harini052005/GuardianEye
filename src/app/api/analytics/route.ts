import { NextRequest, NextResponse } from 'next/server';
import { MOCK_ANALYTICS_DATA, MOCK_FOLLOW_UP_RISKS } from '@/lib/mockData';

export async function GET(req: NextRequest) {
  return NextResponse.json({
    analytics: MOCK_ANALYTICS_DATA,
    followUpRisks: MOCK_FOLLOW_UP_RISKS,
    timestamp: new Date().toISOString()
  });
}
