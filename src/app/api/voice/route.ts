import { NextRequest, NextResponse } from 'next/server';
import { LangGraphCarePathEngine } from '@/lib/agent/langGraphWorkflow';
import { AccessibilityMode, LanguageCode } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { transcript, language = 'en', accessibilityMode = 'STANDARD' } = body;

    if (!transcript) {
      return NextResponse.json({ error: 'Transcript is required' }, { status: 400 });
    }

    const workflow = await LangGraphCarePathEngine.processWorkflow(
      transcript,
      language as LanguageCode,
      accessibilityMode as AccessibilityMode
    );

    // Pick language specific text output
    let spokenText = workflow.replyText;
    if (language === 'ta' && workflow.replyTextTa) spokenText = workflow.replyTextTa;
    if (language === 'hi' && workflow.replyTextHi) spokenText = workflow.replyTextHi;
    if (language === 'te' && workflow.replyTextTe) spokenText = workflow.replyTextTe;

    return NextResponse.json({
      transcript,
      language,
      spokenResponse: spokenText,
      fullWorkflow: workflow
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Voice Processing Error' }, { status: 500 });
  }
}
