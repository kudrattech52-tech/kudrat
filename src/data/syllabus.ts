export interface SyllabusTopic {
  id: string;
  module: number;
  titleBn: string;
  scope: 'Common' | 'HSC' | 'Alim' | 'Extra';
  importance: 'Very High' | 'High' | 'Medium';
  examFrequency: string;
  descriptionBn: string;
  officialEditions: string[];
}

export const SYLLABUS_INFO = {
  edition: 'NCTB একাদশ ও দ্বাদশ শ্রেণি (২০২৪-২০২৬ শিক্ষাবর্ষ ও আলিম সমমান)',
  curriculumBoard: 'বাংলাদেশ জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB) ও বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ড',
  chapterNumber: 5,
  chapterNameBn: 'প্রোগ্রামিং ভাষা (Programming Language)',
  overview:
    'এই অধ্যায়ে কম্পিউটার প্রোগ্রামিংয়ের মৌলিক তত্ত্ব, প্রজন্মের ভাষা, অনুবাদক প্রোগ্রাম, অ্যালগরিদম, ফ্লোচার্ট এবং সি (C) প্রোগ্রামিং ভাষার মৌলিক গঠন, ডেটা টাইপ, অপারেটর, কন্ডিশনাল স্টেটমেন্ট ও লুপের পুঙ্খানুপুঙ্খ প্রায়োগিক আলোচনা করা হয়েছে।',
  hscVsAlimNote:
    'HSC ও Alim উভয় পাঠ্যক্রমে অধ্যায় ৫ এর মূল বিষয়বস্তু (অ্যালগরিদম, ফ্লোচার্ট, ও সি প্রোগ্রামিংয়ের শর্ত এবং লুপ) হুবহু অভিন্ন। আলিম পরীক্ষায় প্রয়োগ ও অনুধাবনে সরাসরি ব্যবহারিক সমস্যা এবং নৈতিক প্রেক্ষিত ভিত্তিক প্রশ্নও মাঝে মাঝে দেখা যায়। এরে (Array) ও ফাংশন (Function) সাধারণ সিলেবাসে প্রাথমিক ধারণা হিসেবে থাকে এবং উচ্চতর অনুশীলনী হিসেবে রাখা হয়েছে।',
};

export const SYLLABUS_TOPICS: SyllabusTopic[] = [
  {
    id: 'prog_intro',
    module: 1,
    titleBn: 'প্রোগ্রাম ও প্রোগ্রামিং ভাষার ধারণা (1GL-5GL)',
    scope: 'Common',
    importance: 'Very High',
    examFrequency: 'প্রতিবছর ক ও খ প্রশ্নে প্রায় নিশ্চিত',
    descriptionBn: 'মেশিন ভাষা, অ্যাসেম্বলি ভাষা, উচ্চস্তরের ভাষা এবং চতুর্থ ও পঞ্চম প্রজন্মের ভাষার বৈশিষ্ট্য ও তুলনা।',
    officialEditions: ['HSC NCTB', 'Alim Madrasah Board'],
  },
  {
    id: 'translators',
    module: 1,
    titleBn: 'অনুবাদক প্রোগ্রাম (কম্পাইলার, ইন্টারপ্রেটার, অ্যাসেম্বলার)',
    scope: 'Common',
    importance: 'Very High',
    examFrequency: 'বোর্ড খ প্রশ্নের অন্যতম জনপ্রিয় টপিক',
    descriptionBn: 'কম্পাইলার ও ইন্টারপ্রেটারের মধ্যে বিশদ পার্থক্য, উৎস কোড (Source Code) ও অবজেক্ট কোড (Object Code)।',
    officialEditions: ['HSC NCTB', 'Alim Madrasah Board'],
  },
  {
    id: 'errors_debugging',
    module: 1,
    titleBn: 'প্রোগ্রামের ভুল (Syntax, Logical, Runtime) ও ডিবাগিং',
    scope: 'Common',
    importance: 'High',
    examFrequency: 'বহুনির্বাচনি ও খ প্রশ্নে বারবার আসে',
    descriptionBn: 'ভুলের প্রকারভেদ, কম্পাইলার কোন ভুল ধরতে পারে আর কোনটি পারে না।',
    officialEditions: ['HSC NCTB', 'Alim Madrasah Board'],
  },
  {
    id: 'algorithms_core',
    module: 2,
    titleBn: 'অ্যালগরিদম লিখন ও বৈশিষ্ট্য',
    scope: 'Common',
    importance: 'Very High',
    examFrequency: 'সৃজনশীল প্রশ্নের গ অংশে বাধ্যতামূলক',
    descriptionBn: 'ধাপে ধাপে সমস্যা সমাধান, শুরু ও শেষ, গাণিতিক হিসাব, ৩ সংখ্যার বড় নির্ণয়, লিপ ইয়ার, ধারা ও ফ্যাক্টরিয়াল।',
    officialEditions: ['HSC NCTB', 'Alim Madrasah Board'],
  },
  {
    id: 'flowcharts_core',
    module: 3,
    titleBn: 'ফ্লোচার্ট তৈরি ও প্রতীকসমূহের ব্যবহার',
    scope: 'Common',
    importance: 'Very High',
    examFrequency: 'সৃজনশীল প্রশ্নের গ/ঘ অংশে প্রধান আকর্ষণ',
    descriptionBn: 'ওভাল, সামান্তরিক, আয়তক্ষেত্র, রম্বস, তীরচিহ্ন এবং বৃত্ত সংযোগ প্রতীকের সঠিক ব্যবহার ও সিদ্ধান্ত শাখা।',
    officialEditions: ['HSC NCTB', 'Alim Madrasah Board'],
  },
  {
    id: 'c_fundamentals',
    module: 4,
    titleBn: 'সি ভাষার গঠন, ভেরিয়েবল, অপারেটর ও ফরম্যাট স্পেসিফায়ার',
    scope: 'Common',
    importance: 'Very High',
    examFrequency: 'MCQ ও লিখিত কোডিংয়ের ভিত্তি',
    descriptionBn: '#include <stdio.h>, main(), %d, %f, %c, scanf এ & এর ভূমিকা এবং অপারেটর প্রেসিডেন্স।',
    officialEditions: ['HSC NCTB', 'Alim Madrasah Board'],
  },
  {
    id: 'c_conditions',
    module: 4,
    titleBn: 'কন্ডিশনাল কন্ট্রোল স্টেটমেন্ট (if, if-else, else-if)',
    scope: 'Common',
    importance: 'Very High',
    examFrequency: 'সৃজনশীল প্রশ্নের ঘ অংশে বহুল ব্যবহৃত',
    descriptionBn: 'জোড়-বিজোড়, ধনাত্মক-ঋণাত্মক, বড়-ছোট নির্ণয়, গ্রেডিং সিস্টেম এবং লিপ ইয়ার প্রোগ্রামিং।',
    officialEditions: ['HSC NCTB', 'Alim Madrasah Board'],
  },
  {
    id: 'c_loops',
    module: 4,
    titleBn: 'লুপ কন্ট্রোল স্টেটমেন্ট (for, while, do-while)',
    scope: 'Common',
    importance: 'Very High',
    examFrequency: 'সৃজনশীল প্রশ্নের ঘ ও আউটপুট নির্ণয়ে অপরিহার্য',
    descriptionBn: 'ধারার যোগফল (১+২+...+N বা ১²+২²+...), গুণোত্তর ধারা, গুণন সারণী, মৌলিক সংখ্যা ও ফ্যাক্টরিয়াল।',
    officialEditions: ['HSC NCTB', 'Alim Madrasah Board'],
  },
  {
    id: 'c_arrays_extra',
    module: 5,
    titleBn: 'অ্যারে (Array) ও ইউজার-ডিফাইন্ড ফাংশন (উচ্চতর অনুশীলন)',
    scope: 'Extra',
    importance: 'Medium',
    examFrequency: 'কোনো কোনো কলেজে টেস্ট পরীক্ষায় ও ভর্তি পরীক্ষায় আসে',
    descriptionBn: 'একমাত্রিক অ্যারে ও ফাংশনের সাধারণ ধারণা। বোর্ড পরীক্ষায় এটি সাধারণত ঐচ্ছিক বা উচ্চতর অংশে থাকে।',
    officialEditions: ['Advanced Syllabus / Extra Practice'],
  },
];
