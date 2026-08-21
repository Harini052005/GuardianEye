import { NextRequest, NextResponse } from 'next/server';
import { LangGraphCarePathEngine } from '@/lib/agent/langGraphWorkflow';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const patientId = searchParams.get('patientId') || 'pat-1001';

  const workflow = await LangGraphCarePathEngine.processWorkflow('care journey', 'en', 'STANDARD');

  return NextResponse.json({
    patientId,
    carePathway: workflow.carePathway
  });
}
