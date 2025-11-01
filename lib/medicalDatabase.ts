// Medical case database with patient cases organized by topics
export interface MedicalCase {
  id: string;
  topic: string;
  patientHistory: {
    chiefComplaint: string;
    presentIllness: string;
    pastMedicalHistory: string;
    medications: string[];
    allergies: string[];
    socialHistory: string;
    familyHistory: string;
  };
  physicalExam: {
    vitalSigns: Record<string, string>;
    generalAppearance: string;
    systemicExam: Record<string, string>;
  };
  availableTests: {
    id: string;
    name: string;
    category: 'lab' | 'imaging' | 'other';
    results: string;
    imageUrl?: string;
  }[];
  correctDiagnosis: string;
  differentialDiagnoses: string[];
  treatmentPlan: string;
  medications: string[];
  keyLearningPoints: string[];
  commonMistakes: string[];
}

export const medicalCases: MedicalCase[] = [
  {
    id: 'cardio-001',
    topic: 'Cardiovascular',
    patientHistory: {
      chiefComplaint: 'درد قفسه سینه',
      presentIllness: 'بیمار مرد 55 ساله با شکایت از درد فشاری قفسه سینه که به بازوی چپ تابش می‌دهد. درد از 2 ساعت پیش شروع شده و با استراحت بهتر نمی‌شود.',
      pastMedicalHistory: 'سابقه دیابت نوع 2 و فشار خون بالا',
      medications: ['متفورمین 1000mg', 'لوزارتان 50mg'],
      allergies: ['پنی‌سیلین'],
      socialHistory: 'سیگاری، 20 نخ در روز به مدت 30 سال',
      familyHistory: 'پدر فوت شده بر اثر سکته قلبی در سن 60 سالگی'
    },
    physicalExam: {
      vitalSigns: {
        'BP': '150/95 mmHg',
        'HR': '95 bpm',
        'RR': '20/min',
        'Temp': '37°C',
        'O2 Sat': '96%'
      },
      generalAppearance: 'بیمار در حال تعریق و مضطرب به نظر می‌رسد',
      systemicExam: {
        'Cardiac': 'S1, S2 طبیعی، سوفل شنیده نمی‌شود',
        'Respiratory': 'صدای تنفسی دوطرفه برابر',
        'Abdomen': 'نرم و بدون حساسیت'
      }
    },
    availableTests: [
      {
        id: 'ecg-001',
        name: 'ECG',
        category: 'other',
        results: 'ST elevation در لیدهای V2-V4، Q wave در لیدهای مقدمی',
        imageUrl: '/ecg-stemi.png'
      },
      {
        id: 'troponin-001',
        name: 'Troponin I',
        category: 'lab',
        results: 'تروپونین I: 2.5 ng/mL (طبیعی: <0.04)'
      },
      {
        id: 'cbc-001',
        name: 'CBC',
        category: 'lab',
        results: 'WBC: 11,000, Hb: 14.5, PLT: 250,000'
      },
      {
        id: 'cxr-001',
        name: 'Chest X-ray',
        category: 'imaging',
        results: 'سایز قلب طبیعی، علائم ادم ریوی خفیف'
      }
    ],
    correctDiagnosis: 'Acute ST-Elevation Myocardial Infarction (STEMI)',
    differentialDiagnoses: [
      'Unstable Angina',
      'Aortic Dissection',
      'Pulmonary Embolism',
      'Pericarditis'
    ],
    treatmentPlan: 'Primary PCI فوری، Dual antiplatelet therapy، Beta blocker، ACE inhibitor، Statin',
    medications: [
      'آسپرین 325mg stat',
      'کلوپیدوگرل 600mg loading',
      'هپارین IV',
      'مورفین برای کنترل درد',
      'نیتروگلیسیرین sublingual'
    ],
    keyLearningPoints: [
      'STEMI یک اورژانس پزشکی است که نیاز به درمان فوری دارد',
      'زمان از دست رفته = میوکارد از دست رفته',
      'Primary PCI در صورت امکان بهترین درمان است',
      'ECG باید ظرف 10 دقیقه از ورود انجام شود'
    ],
    commonMistakes: [
      'تاخیر در تشخیص و درمان',
      'عدم توجه به کنتراندیکاسیون‌های نیتروگلیسیرین',
      'فراموش کردن dual antiplatelet therapy',
      'عدم کنترل فاکتورهای ریسک در فالوآپ'
    ]
  },
  {
    id: 'resp-001',
    topic: 'Respiratory',
    patientHistory: {
      chiefComplaint: 'تنگی نفس و سرفه',
      presentIllness: 'بیمار زن 35 ساله با شکایت از تنگی نفس ناگهانی، سرفه خشک و درد قفسه سینه هنگام تنفس عمیق. علائم از دیروز شروع شده است.',
      pastMedicalHistory: 'سابقه جراحی زانو 3 هفته پیش',
      medications: ['مسکن در صورت نیاز'],
      allergies: ['ندارد'],
      socialHistory: 'مصرف قرص ضد بارداری، سیگار نمی‌کشد',
      familyHistory: 'سابقه خاص خانوادگی ندارد'
    },
    physicalExam: {
      vitalSigns: {
        'BP': '110/70 mmHg',
        'HR': '110 bpm',
        'RR': '28/min',
        'Temp': '37.8°C',
        'O2 Sat': '88% on room air'
      },
      generalAppearance: 'بیمار تاکی‌پنه و مضطرب',
      systemicExam: {
        'Cardiac': 'تاکی‌کارد، S1 S2 طبیعی',
        'Respiratory': 'کاهش صدای تنفسی در قاعده ریه راست',
        'Extremities': 'ادم و گرمی پای چپ'
      }
    },
    availableTests: [
      {
        id: 'dimer-001',
        name: 'D-dimer',
        category: 'lab',
        results: 'D-dimer: 850 ng/mL (طبیعی: <500)'
      },
      {
        id: 'abg-001',
        name: 'ABG',
        category: 'lab',
        results: 'pH: 7.48, PaCO2: 32, PaO2: 65, HCO3: 24'
      },
      {
        id: 'cta-001',
        name: 'CT Angiography',
        category: 'imaging',
        results: 'لخته در شاخه‌های لوبار ریه راست',
        imageUrl: '/pe-cta.png'
      },
      {
        id: 'echo-001',
        name: 'Echocardiography',
        category: 'imaging',
        results: 'علائم strain بطن راست'
      },
      {
        id: 'doppler-001',
        name: 'Doppler Ultrasound',
        category: 'imaging',
        results: 'DVT در ورید فمورال چپ'
      }
    ],
    correctDiagnosis: 'Pulmonary Embolism with DVT',
    differentialDiagnoses: [
      'Pneumonia',
      'Pneumothorax',
      'Acute Coronary Syndrome',
      'Anxiety Attack'
    ],
    treatmentPlan: 'Anticoagulation با LMWH یا DOAC، اکسیژن‌درمانی، در صورت هموديناميک ناپایدار thrombolysis',
    medications: [
      'Enoxaparin 1mg/kg SC هر 12 ساعت',
      'یا Rivaroxaban 15mg هر 12 ساعت',
      'اکسیژن برای حفظ Sat>90%',
      'مسکن در صورت نیاز'
    ],
    keyLearningPoints: [
      'فکر کردن به PE در بیماران با فاکتورهای ریسک',
      'استفاده از Wells Score برای ارزیابی احتمال',
      'D-dimer تست حساس اما غیر اختصاصی است',
      'CTA طلای استاندارد تشخیص است'
    ],
    commonMistakes: [
      'نادیده گرفتن فاکتورهای ریسک',
      'تاخیر در شروع anticoagulation',
      'فراموش کردن جستجوی DVT',
      'عدم توجه به پروفیلاکسی در بیماران بستری'
    ]
  },
  {
    id: 'endo-001',
    topic: 'Endocrinology',
    patientHistory: {
      chiefComplaint: 'خستگی و تشنگی زیاد',
      presentIllness: 'بیمار مرد 42 ساله با شکایت از خستگی شدید، تشنگی و دفع ادرار زیاد از 2 ماه پیش. 10 کیلو وزن کم کرده است.',
      pastMedicalHistory: 'هیچ سابقه پزشکی قبلی',
      medications: ['ندارد'],
      allergies: ['ندارد'],
      socialHistory: 'کارمند اداری، چاقی، فعالیت بدنی کم',
      familyHistory: 'مادر و برادر مبتلا به دیابت نوع 2'
    },
    physicalExam: {
      vitalSigns: {
        'BP': '135/85 mmHg',
        'HR': '88 bpm',
        'RR': '16/min',
        'Temp': '36.8°C',
        'BMI': '32'
      },
      generalAppearance: 'چاق، کمی dehydrated به نظر می‌رسد',
      systemicExam: {
        'Skin': 'Acanthosis nigricans در گردن',
        'Cardiac': 'طبیعی',
        'Abdomen': 'چاقی مرکزی',
        'Neurological': 'کاهش حس لمسی در پاها'
      }
    },
    availableTests: [
      {
        id: 'fbs-001',
        name: 'Fasting Blood Sugar',
        category: 'lab',
        results: 'FBS: 285 mg/dL (طبیعی: 70-100)'
      },
      {
        id: 'hba1c-001',
        name: 'HbA1c',
        category: 'lab',
        results: 'HbA1c: 10.5% (طبیعی: <5.7%)'
      },
      {
        id: 'lipid-001',
        name: 'Lipid Panel',
        category: 'lab',
        results: 'Cholesterol: 240, LDL: 160, HDL: 35, TG: 280'
      },
      {
        id: 'urine-001',
        name: 'Urinalysis',
        category: 'lab',
        results: 'گلوکز +3، کتون منفی، پروتئین trace'
      },
      {
        id: 'creat-001',
        name: 'Creatinine',
        category: 'lab',
        results: 'Creatinine: 1.1 mg/dL (طبیعی)'
      }
    ],
    correctDiagnosis: 'Type 2 Diabetes Mellitus with complications',
    differentialDiagnoses: [
      'Type 1 Diabetes',
      'MODY',
      'Secondary Diabetes',
      'Diabetes Insipidus'
    ],
    treatmentPlan: 'تغییرات سبک زندگی، متفورمین، آموزش دیابت، کنترل فشار خون و لیپید، اسکرینینگ عوارض',
    medications: [
      'متفورمین 500mg شروع، افزایش تدریجی تا 2000mg',
      'در صورت نیاز افزودن داروی دوم',
      'استاتین برای کنترل لیپید',
      'آسپرین دوز پایین'
    ],
    keyLearningPoints: [
      'دیابت نوع 2 اغلب بدون علامت است و با اسکرینینگ تشخیص داده می‌شود',
      'HbA1c معیار خوبی برای کنترل بلندمدت است',
      'کنترل فاکتورهای ریسک cardiovascular ضروری است',
      'اسکرینینگ منظم عوارض (چشم، کلیه، پا) لازم است'
    ],
    commonMistakes: [
      'عدم توجه به تغییرات سبک زندگی',
      'شروع با دوز بالای متفورمین',
      'فراموش کردن اسکرینینگ عوارض',
      'عدم آموزش کافی به بیمار'
    ]
  },
  {
    id: 'neuro-001',
    topic: 'Neurology',
    patientHistory: {
      chiefComplaint: 'سردرد شدید ناگهانی',
      presentIllness: 'بیمار زن 50 ساله با شکایت از شدیدترین سردرد زندگی‌اش که ناگهان شروع شده. همراه با تهوع و استفراغ.',
      pastMedicalHistory: 'فشار خون کنترل نشده',
      medications: ['آملودیپین 5mg'],
      allergies: ['ندارد'],
      socialHistory: 'سیگاری',
      familyHistory: 'خواهر فوت شده بر اثر خونریزی مغزی'
    },
    physicalExam: {
      vitalSigns: {
        'BP': '180/110 mmHg',
        'HR': '75 bpm',
        'RR': '18/min',
        'Temp': '37.2°C',
        'GCS': '15'
      },
      generalAppearance: 'بیمار در درد و photophobic',
      systemicExam: {
        'Neurological': 'سفتی گردن مثبت، Kernig sign مثبت، بدون deficit فوکال',
        'Fundoscopy': 'پاپیل ادم دیده نمی‌شود',
        'Motor/Sensory': 'قدرت و حس طبیعی'
      }
    },
    availableTests: [
      {
        id: 'ct-001',
        name: 'Non-contrast Head CT',
        category: 'imaging',
        results: 'هیپردنسیته در cisterns بازال و fissure sylvian که نشان‌دهنده خونریزی subarachnoid است',
        imageUrl: '/sah-ct.png'
      },
      {
        id: 'lp-001',
        name: 'Lumbar Puncture',
        category: 'lab',
        results: 'CSF: خونی، xanthochromia مثبت'
      },
      {
        id: 'cta-neuro-001',
        name: 'CT Angiography',
        category: 'imaging',
        results: 'آنوریسم شریان communicating قدامی 7mm',
        imageUrl: '/aneurysm-cta.png'
      },
      {
        id: 'cbc-neuro-001',
        name: 'CBC & Coagulation',
        category: 'lab',
        results: 'WBC: 13,000, PT/PTT: طبیعی'
      }
    ],
    correctDiagnosis: 'Subarachnoid Hemorrhage secondary to ruptured aneurysm',
    differentialDiagnoses: [
      'Migraine',
      'Meningitis',
      'Intracerebral Hemorrhage',
      'Cerebral Venous Thrombosis'
    ],
    treatmentPlan: 'بستری در ICU، کنترل فشار خون، پیشگیری از vasospasm، کنسولت neurosurgery برای clipping یا coiling',
    medications: [
      'نیموديپین 60mg هر 4 ساعت برای پیشگیری از vasospasm',
      'مسکن',
      'آنتی‌اپیلپتیک در صورت تشنج',
      'کنترل دقیق فشار خون'
    ],
    keyLearningPoints: [
      'سردرد thunderclap باید SAH را مطرح کند',
      'CT طلای استاندارد اولیه است اما ممکن است منفی کاذب باشد',
      'LP در صورت شک بالا و CT منفی ضروری است',
      'Vasospasm عارضه جدی است که در روزهای 4-14 رخ می‌دهد'
    ],
    commonMistakes: [
      'نادیده گرفتن علائم warning leak',
      'تاخیر در انجام imaging',
      'عدم شروع نیموديپین',
      'کنترل نادرست فشار خون (نه زیاد پایین، نه زیاد بالا)'
    ]
  },
  {
    id: 'gi-001',
    topic: 'Gastroenterology',
    patientHistory: {
      chiefComplaint: 'درد شکم و استفراغ خونی',
      presentIllness: 'بیمار مرد 60 ساله با شکایت از درد اپیگاستر و استفراغ coffee ground از صبح. سابقه مصرف NSAIDs برای آرتریت.',
      pastMedicalHistory: 'آرتریت روماتوئید، فشار خون',
      medications: ['ایبوپروفن 600mg سه بار در روز', 'لوزارتان 50mg'],
      allergies: ['ندارد'],
      socialHistory: 'مصرف الکل اجتماعی، سیگار نمی‌کشد',
      familyHistory: 'سابقه خاص ندارد'
    },
    physicalExam: {
      vitalSigns: {
        'BP': '95/60 mmHg',
        'HR': '115 bpm',
        'RR': '20/min',
        'Temp': '36.9°C',
        'O2 Sat': '98%'
      },
      generalAppearance: 'رنگ پریده، عرق کرده',
      systemicExam: {
        'Abdomen': 'حساسیت اپیگاستر، بدون rigidity، صدای روده طبیعی',
        'Rectal': 'ملنا در معاینه رکتال',
        'Skin': 'خشک، turgor کاهش یافته'
      }
    },
    availableTests: [
      {
        id: 'cbc-gi-001',
        name: 'CBC',
        category: 'lab',
        results: 'Hb: 8.5 g/dL (کاهش از 13)، Hct: 26%، MCV: 78'
      },
      {
        id: 'bun-001',
        name: 'BUN/Creatinine',
        category: 'lab',
        results: 'BUN: 45 mg/dL، Creatinine: 1.2 mg/dL، BUN/Cr ratio: 37'
      },
      {
        id: 'coag-001',
        name: 'Coagulation',
        category: 'lab',
        results: 'PT/INR: طبیعی، PTT: طبیعی'
      },
      {
        id: 'endoscopy-001',
        name: 'Upper GI Endoscopy',
        category: 'imaging',
        results: 'زخم عمیق در آنتروم معده با لخته چسبیده، Forrest IIa',
        imageUrl: '/peptic-ulcer.png'
      }
    ],
    correctDiagnosis: 'Acute Upper GI Bleeding secondary to NSAID-induced peptic ulcer',
    differentialDiagnoses: [
      'Esophageal Varices',
      'Mallory-Weiss Tear',
      'Gastric Cancer',
      'Erosive Gastritis'
    ],
    treatmentPlan: 'احیای مایعات، transfusion در صورت نیاز، PPI دوز بالا IV، آندوسکوپی فوری، قطع NSAIDs',
    medications: [
      'Pantoprazole 80mg IV bolus سپس 8mg/hr infusion',
      'ادامه PPI خوراکی دوز بالا',
      'در صورت H. pylori مثبت: triple therapy',
      'جایگزینی NSAID با سلکوکسیب یا استامینوفن'
    ],
    keyLearningPoints: [
      'NSAIDs فاکتور ریسک مهم برای زخم پپتیک هستند',
      'BUN/Cr ratio بالا نشان‌دهنده خونریزی فوقانی است',
      'آندوسکوپی فوری در خونریزی فعال ضروری است',
      'PPI دوز بالا IV در 72 ساعت اول ضروری است'
    ],
    commonMistakes: [
      'تجویز PPI با دوز کافی نبودن',
      'تاخیر در انجام آندوسکوپی',
      'عدم توجه به hemodynamic instability',
      'فراموش کردن تست H. pylori'
    ]
  }
];

// Function to get random case from a specific topic
export function getRandomCase(topic: string): MedicalCase | null {
  const topicCases = medicalCases.filter(c =>
    c.topic.toLowerCase().includes(topic.toLowerCase())
  );

  if (topicCases.length === 0) return null;

  const randomIndex = Math.floor(Math.random() * topicCases.length);
  return topicCases[randomIndex];
}

// Function to get all available topics
export function getAvailableTopics(): string[] {
  return [...new Set(medicalCases.map(c => c.topic))];
}

// Function to get case by ID
export function getCaseById(id: string): MedicalCase | null {
  return medicalCases.find(c => c.id === id) || null;
}
