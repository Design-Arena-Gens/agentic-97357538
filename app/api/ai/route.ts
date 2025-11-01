import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { getCaseById } from '@/lib/medicalDatabase';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

export async function POST(req: NextRequest) {
  try {
    const { caseId, conversationHistory, requestType, studentInput } = await req.json();

    const medicalCase = getCaseById(caseId);
    if (!medicalCase) {
      return NextResponse.json({ error: 'Case not found' }, { status: 404 });
    }

    let systemPrompt = '';
    let userPrompt = '';

    switch (requestType) {
      case 'history':
        systemPrompt = `شما یک بیمار واقعی هستید با اطلاعات زیر:
شکایت اصلی: ${medicalCase.patientHistory.chiefComplaint}
شرح بیماری: ${medicalCase.patientHistory.presentIllness}
سابقه پزشکی: ${medicalCase.patientHistory.pastMedicalHistory}
داروها: ${medicalCase.patientHistory.medications.join(', ')}
آلرژی: ${medicalCase.patientHistory.allergies.join(', ')}
سابقه اجتماعی: ${medicalCase.patientHistory.socialHistory}
سابقه خانوادگی: ${medicalCase.patientHistory.familyHistory}

وظیفه شما: به سوالات دانشجو به صورت واقعی و طبیعی پاسخ دهید. اگر سوالی پرسیده شد که جواب آن در اطلاعات شماست، آن را بدهید. اگر سوال مربوط به چیزی است که در اطلاعات نیست، بگویید نمی‌دانید یا اطلاعی ندارید. مانند یک بیمار واقعی رفتار کنید، نه مانند یک پزشک.`;
        userPrompt = studentInput;
        break;

      case 'requestTest':
        const test = medicalCase.availableTests.find(t =>
          t.name.toLowerCase().includes(studentInput.toLowerCase())
        );
        if (test) {
          return NextResponse.json({
            response: `نتیجه ${test.name}:\n${test.results}`,
            testData: test
          });
        } else {
          return NextResponse.json({
            response: 'این آزمایش در دسترس نیست یا نامش را به درستی وارد نکرده‌اید. آزمایشات موجود: ' +
              medicalCase.availableTests.map(t => t.name).join(', ')
          });
        }

      case 'submitDiagnosis':
        systemPrompt = `شما یک سیستم ارزیابی پزشکی هستید. بیمار واقعی این تشخیص دارد: ${medicalCase.correctDiagnosis}

تشخیص‌های افتراقی صحیح: ${medicalCase.differentialDiagnoses.join(', ')}

دانشجو این تشخیص را داده است: ${studentInput.diagnosis}
و این تشخیص‌های افتراقی: ${studentInput.differentials?.join(', ')}

وظیفه شما:
1. تشخیص دانشجو را با تشخیص صحیح مقایسه کنید
2. ارزیابی کنید که آیا تشخیص‌های افتراقی منطقی هستند
3. فیدبک سازنده بدهید
4. اشتباهات رایج را که دانشجو مرتکب شده بیان کنید

اشتباهات رایج این کیس: ${medicalCase.commonMistakes.join(', ')}`;
        userPrompt = 'لطفا ارزیابی کامل ارائه دهید';
        break;

      case 'submitTreatment':
        systemPrompt = `شما یک سیستم ارزیابی درمان پزشکی هستید. برنامه درمانی صحیح:
${medicalCase.treatmentPlan}

داروهای صحیح: ${medicalCase.medications.join(', ')}

دانشجو این برنامه درمانی را پیشنهاد کرده:
${studentInput.treatment}

وظیفه شما:
1. برنامه درمانی را ارزیابی کنید
2. داروهای انتخابی را بررسی کنید
3. نکات مهم فراموش شده را یادآوری کنید
4. خطرات احتمالی را مطرح کنید

نکات کلیدی یادگیری: ${medicalCase.keyLearningPoints.join(', ')}`;
        userPrompt = 'لطفا برنامه درمانی را ارزیابی کنید';
        break;

      case 'getFeedback':
        systemPrompt = `شما یک استاد پزشکی هستید که بر اساس عملکرد دانشجو فیدبک جامع می‌دهید.

اطلاعات کیس:
- تشخیص صحیح: ${medicalCase.correctDiagnosis}
- نکات کلیدی: ${medicalCase.keyLearningPoints.join(', ')}
- اشتباهات رایج: ${medicalCase.commonMistakes.join(', ')}

تاریخچه مکالمات دانشجو را بررسی کنید و:
1. کیفیت شرح‌حالگیری را ارزیابی کنید
2. درخواست‌های آزمایشی را بررسی کنید (آیا مناسب بودند؟)
3. فرآیند تفکر بالینی را تحلیل کنید
4. نقاط قوت و ضعف را مشخص کنید
5. یک درس‌نامه مختصر 3-5 خطی برای یادگیری بهتر ارائه دهید

به فارسی پاسخ دهید.`;
        userPrompt = JSON.stringify(conversationHistory);
        break;

      default:
        return NextResponse.json({ error: 'Invalid request type' }, { status: 400 });
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        ...conversationHistory.map((msg: any) => ({
          role: msg.role,
          content: msg.content
        })),
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const response = completion.choices[0].message.content;

    return NextResponse.json({ response });
  } catch (error: any) {
    console.error('AI API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
