import { NextRequest, NextResponse } from 'next/server';
import { LangGraphCarePathEngine } from '@/lib/agent/langGraphWorkflow';
import { AccessibilityMode } from '@/types';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const destination = searchParams.get('destination') || 'cardiology';
  const mode = (searchParams.get('mode') as AccessibilityMode) || 'STANDARD';

  const workflow = await LangGraphCarePathEngine.processWorkflow(destination, 'en', mode);

  return NextResponse.json({
    route: workflow.departmentRoute,
    accessibilityMode: mode
  });
}
