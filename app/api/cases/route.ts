import { NextRequest, NextResponse } from 'next/server';
import { getRandomCase, getAvailableTopics, getCaseById } from '@/lib/medicalDatabase';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const action = searchParams.get('action');

  if (action === 'topics') {
    return NextResponse.json({ topics: getAvailableTopics() });
  }

  if (action === 'random') {
    const topic = searchParams.get('topic');
    if (!topic) {
      return NextResponse.json({ error: 'Topic required' }, { status: 400 });
    }

    const medicalCase = getRandomCase(topic);
    if (!medicalCase) {
      return NextResponse.json({ error: 'No cases found for this topic' }, { status: 404 });
    }

    // Return only initial information (chief complaint and basic vitals)
    return NextResponse.json({
      id: medicalCase.id,
      topic: medicalCase.topic,
      chiefComplaint: medicalCase.patientHistory.chiefComplaint,
      vitalSigns: medicalCase.physicalExam.vitalSigns
    });
  }

  if (action === 'get') {
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Case ID required' }, { status: 400 });
    }

    const medicalCase = getCaseById(id);
    if (!medicalCase) {
      return NextResponse.json({ error: 'Case not found' }, { status: 404 });
    }

    return NextResponse.json(medicalCase);
  }

  return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
}
