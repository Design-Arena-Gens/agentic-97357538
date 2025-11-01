'use client';

import { useState, useEffect } from 'react';
import { Send, Stethoscope, FlaskConical, FileText, CheckCircle, AlertCircle } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface CurrentCase {
  id: string;
  topic: string;
  chiefComplaint: string;
  vitalSigns: Record<string, string>;
}

type Stage = 'selectTopic' | 'history' | 'tests' | 'diagnosis' | 'treatment' | 'feedback';

export default function Home() {
  const [topics, setTopics] = useState<string[]>([]);
  const [selectedTopic, setSelectedTopic] = useState('');
  const [currentCase, setCurrentCase] = useState<CurrentCase | null>(null);
  const [stage, setStage] = useState<Stage>('selectTopic');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [requestedTests, setRequestedTests] = useState<any[]>([]);
  const [diagnosis, setDiagnosis] = useState('');
  const [differentials, setDifferentials] = useState('');
  const [treatment, setTreatment] = useState('');

  useEffect(() => {
    fetchTopics();
  }, []);

  const fetchTopics = async () => {
    const res = await fetch('/api/cases?action=topics');
    const data = await res.json();
    setTopics(data.topics);
  };

  const startCase = async (topic: string) => {
    setLoading(true);
    const res = await fetch(`/api/cases?action=random&topic=${encodeURIComponent(topic)}`);
    const data = await res.json();
    setCurrentCase(data);
    setSelectedTopic(topic);
    setStage('history');
    setMessages([
      {
        role: 'system',
        content: `کیس جدید شروع شد. بیمار با این شکایت مراجعه کرده: "${data.chiefComplaint}"\n\nعلائم حیاتی:\n${Object.entries(data.vitalSigns).map(([key, val]) => `${key}: ${val}`).join('\n')}`
      }
    ]);
    setLoading(false);
  };

  const sendMessage = async () => {
    if (!input.trim() || !currentCase) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          caseId: currentCase.id,
          conversationHistory: [...messages, userMessage],
          requestType: 'history',
          studentInput: input
        })
      });

      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, { role: 'system', content: 'خطا در ارتباط با سرور' }]);
    }

    setLoading(false);
  };

  const requestTest = async () => {
    if (!input.trim() || !currentCase) return;

    setLoading(true);
    const testName = input;
    setInput('');

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          caseId: currentCase.id,
          requestType: 'requestTest',
          studentInput: testName
        })
      });

      const data = await res.json();

      if (data.testData) {
        setRequestedTests(prev => [...prev, data.testData]);
      }

      setMessages(prev => [...prev,
        { role: 'user', content: `درخواست: ${testName}` },
        { role: 'assistant', content: data.response }
      ]);
    } catch (error) {
      console.error('Error:', error);
    }

    setLoading(false);
  };

  const submitDiagnosis = async () => {
    if (!diagnosis.trim() || !currentCase) return;

    setLoading(true);

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          caseId: currentCase.id,
          conversationHistory: messages,
          requestType: 'submitDiagnosis',
          studentInput: {
            diagnosis,
            differentials: differentials.split(',').map(d => d.trim()).filter(d => d)
          }
        })
      });

      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
      setStage('treatment');
    } catch (error) {
      console.error('Error:', error);
    }

    setLoading(false);
  };

  const submitTreatment = async () => {
    if (!treatment.trim() || !currentCase) return;

    setLoading(true);

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          caseId: currentCase.id,
          conversationHistory: messages,
          requestType: 'submitTreatment',
          studentInput: { treatment }
        })
      });

      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
      setStage('feedback');
    } catch (error) {
      console.error('Error:', error);
    }

    setLoading(false);
  };

  const getFinalFeedback = async () => {
    if (!currentCase) return;

    setLoading(true);

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          caseId: currentCase.id,
          conversationHistory: messages,
          requestType: 'getFeedback',
          studentInput: ''
        })
      });

      const data = await res.json();
      setMessages(prev => [...prev, {
        role: 'system',
        content: '=== ارزیابی نهایی و درس‌نامه ===\n\n' + data.response
      }]);
    } catch (error) {
      console.error('Error:', error);
    }

    setLoading(false);
  };

  const resetCase = () => {
    setCurrentCase(null);
    setStage('selectTopic');
    setMessages([]);
    setRequestedTests([]);
    setDiagnosis('');
    setDifferentials('');
    setTreatment('');
    setInput('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" dir="rtl">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-indigo-900 mb-2 flex items-center justify-center gap-3">
            <Stethoscope className="w-10 h-10" />
            سیستم آموزش بالینی هوشمند
          </h1>
          <p className="text-gray-600">پلتفرم تمرین شرح‌حالگیری و تشخیص با هوش مصنوعی</p>
        </header>

        {stage === 'selectTopic' && (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">انتخاب موضوع کیس</h2>
            <div className="grid grid-cols-2 gap-4">
              {topics.map(topic => (
                <button
                  key={topic}
                  onClick={() => startCase(topic)}
                  disabled={loading}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-6 rounded-lg transition-all transform hover:scale-105 disabled:opacity-50"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        )}

        {stage !== 'selectTopic' && currentCase && (
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{selectedTopic}</h2>
                  <p className="text-gray-600">شکایت اصلی: {currentCase.chiefComplaint}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={resetCase}
                    className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
                  >
                    کیس جدید
                  </button>
                </div>
              </div>

              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => setStage('history')}
                  className={`px-4 py-2 rounded-lg ${stage === 'history' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
                >
                  شرح‌حال
                </button>
                <button
                  onClick={() => setStage('tests')}
                  className={`px-4 py-2 rounded-lg ${stage === 'tests' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
                >
                  آزمایشات
                </button>
                <button
                  onClick={() => setStage('diagnosis')}
                  className={`px-4 py-2 rounded-lg ${stage === 'diagnosis' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
                >
                  تشخیص
                </button>
                <button
                  onClick={() => setStage('treatment')}
                  className={`px-4 py-2 rounded-lg ${stage === 'treatment' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
                >
                  درمان
                </button>
                <button
                  onClick={() => { setStage('feedback'); getFinalFeedback(); }}
                  className={`px-4 py-2 rounded-lg ${stage === 'feedback' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}
                >
                  ارزیابی
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="col-span-2 bg-white rounded-2xl shadow-xl p-6">
                <div className="h-96 overflow-y-auto mb-4 space-y-3">
                  {messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-lg ${
                        msg.role === 'user'
                          ? 'bg-indigo-100 mr-12'
                          : msg.role === 'assistant'
                          ? 'bg-gray-100 ml-12'
                          : 'bg-yellow-50 border border-yellow-200'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  ))}
                  {loading && (
                    <div className="text-center text-gray-500">
                      <div className="animate-pulse">در حال پردازش...</div>
                    </div>
                  )}
                </div>

                {stage === 'history' && (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      placeholder="سوال خود را از بیمار بپرسید..."
                      className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      onClick={sendMessage}
                      disabled={loading}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg disabled:opacity-50 flex items-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      ارسال
                    </button>
                  </div>
                )}

                {stage === 'tests' && (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && requestTest()}
                      placeholder="نام آزمایش را وارد کنید (مثال: CBC, ECG, CT)..."
                      className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      onClick={requestTest}
                      disabled={loading}
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg disabled:opacity-50 flex items-center gap-2"
                    >
                      <FlaskConical className="w-5 h-5" />
                      درخواست
                    </button>
                  </div>
                )}

                {stage === 'diagnosis' && (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={diagnosis}
                      onChange={(e) => setDiagnosis(e.target.value)}
                      placeholder="تشخیص نهایی خود را وارد کنید..."
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <input
                      type="text"
                      value={differentials}
                      onChange={(e) => setDifferentials(e.target.value)}
                      placeholder="تشخیص‌های افتراقی (با کاما جدا کنید)..."
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      onClick={submitDiagnosis}
                      disabled={loading}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-5 h-5" />
                      ثبت تشخیص
                    </button>
                  </div>
                )}

                {stage === 'treatment' && (
                  <div className="space-y-3">
                    <textarea
                      value={treatment}
                      onChange={(e) => setTreatment(e.target.value)}
                      placeholder="برنامه درمانی و داروها را وارد کنید..."
                      rows={4}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      onClick={submitTreatment}
                      disabled={loading}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      <FileText className="w-5 h-5" />
                      ثبت برنامه درمانی
                    </button>
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <FlaskConical className="w-6 h-6" />
                  آزمایشات درخواستی
                </h3>
                <div className="space-y-3">
                  {requestedTests.length === 0 ? (
                    <p className="text-gray-500 text-sm">هنوز آزمایشی درخواست نشده</p>
                  ) : (
                    requestedTests.map((test, idx) => (
                      <div key={idx} className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <p className="font-semibold text-green-800">{test.name}</p>
                        <p className="text-sm text-gray-600 mt-1">{test.category}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
