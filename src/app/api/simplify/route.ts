import { NextRequest, NextResponse } from 'next/server';
import { LangGraphCarePathEngine } from '@/lib/agent/langGraphWorkflow';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text = "Hypertension with elevated systolic blood pressure and suspected arrhythmia." } = body;

    const workflow = await LangGraphCarePathEngine.processWorkflow(text, 'en', 'STANDARD');

    return NextResponse.json({
      originalText: text,
      simplifiedResponse: workflow.simplifiedResponse || {
        originalText: text,
        simplifiedText: "Your blood pressure is higher than normal and your heart rhythm should be checked by a specialist.",
        keyTakeaways: [
          "Blood pressure is higher than normal.",
          "Heart rhythm needs a quick routine check.",
          "Preserve health by keeping appointments."
        ],
        glossary: [
          { term: "Hypertension", explanation: "High blood pressure." },
          { term: "Arrhythmia", explanation: "Irregular heartbeat." }
        ],
        languages: {
          en: "Your blood pressure is higher than normal and should be monitored.",
          ta: "உங்கள் ரத்த அழுத்தம் இயல்பை விட அதிகமாக உள்ளது, மருத்துவரைக் கலந்தாலோசிக்கவும்.",
          hi: "आपका रक्तचाप सामान्य से अधिक है और इसकी निगरानी की जानी चाहिए।",
          te: "మీ రక్తపోటు సాధారణం కంటే ఎక్కువగా ఉంది మరియు పర్యవేక్షించబడాలి."
        },
        disclaimer: "CarePath AI simplifies medical terms for patient understanding. Never ignore doctor instructions."
      }
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Simplification failed' }, { status: 500 });
  }
}
