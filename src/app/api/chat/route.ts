import { NextRequest, NextResponse } from 'next/server';
import { LangGraphCarePathEngine } from '@/lib/agent/langGraphWorkflow';
import { AccessibilityMode, LanguageCode } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, language = 'en', accessibilityMode = 'STANDARD' } = body;

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Field "message" is required.' }, { status: 400 });
    }

    const result = await LangGraphCarePathEngine.processWorkflow(
      message,
      language as LanguageCode,
      accessibilityMode as AccessibilityMode
    );

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Error in /api/chat route:', error);
    return NextResponse.json(
      { error: error.message || 'Internal Agent Workflow Error' },
      { status: 500 }
    );
  }
}
