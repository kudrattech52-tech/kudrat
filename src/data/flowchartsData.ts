export interface FlowchartNodeDef {
  id: string;
  type: 'oval' | 'parallelogram' | 'rect' | 'diamond' | 'circle';
  text: string;
  subtext?: string;
  yesNext?: string;
  noNext?: string;
  next?: string;
  role: 'start' | 'stop' | 'input' | 'output' | 'process' | 'decision' | 'connector';
}

export interface FlowchartProblem {
  id: string;
  titleBn: string;
  category: string;
  relatedProgramId?: number;
  descriptionBn: string;
  matchingAlgo: string;
  nodes: FlowchartNodeDef[];
  examTips: string;
}

export const FLOWCHART_SYMBOLS_GUIDE = [
  {
    symbol: 'ওভাল (Oval / Ellipse)',
    meaning: 'শুরু ও শেষ (Start & Stop)',
    color: '#3b82f6',
    description: 'প্রোগ্রামের প্রবাহের সূচনা এবং সমাপ্তি নির্দেশ করতে ব্যবহৃত হয়।',
  },
  {
    symbol: 'সামান্তরিক (Parallelogram)',
    meaning: 'ইনপুট ও আউটপুট (Input & Output)',
    color: '#06b6d4',
    description: 'ডেটা গ্রহণ (যেমন: scanf) এবং ফলাফল প্রদর্শন (যেমন: printf) নির্দেশ করে।',
  },
  {
    symbol: 'আয়তক্ষেত্র (Rectangle)',
    meaning: 'প্রক্রিয়াকরণ (Processing)',
    color: '#8b5cf6',
    description: 'গাণিতিক সূত্র প্রয়োগ, মান নির্ধারণ বা প্রক্রিয়া সম্পন্ন করতে ব্যবহৃত হয়।',
  },
  {
    symbol: 'রম্বস বা হীরক (Diamond)',
    meaning: 'সিদ্ধান্ত বা শর্ত (Decision)',
    color: '#f59e0b',
    description: 'তুলনা বা শর্ত যাচাই করা হয়। এখান থেকে একাধিক শাখা (হ্যাঁ/না বা সত্য/মিথ্যা) বের হয়।',
  },
  {
    symbol: 'তীরচিহ্ন (Flowline / Arrow)',
    meaning: 'প্রবাহের দিক (Direction)',
    color: '#64748b',
    description: 'নির্দেশনাগুলো কোন ক্রম অনুযায়ী কার্যকর হচ্ছে তা নির্দেশ করে।',
  },
  {
    symbol: 'ছোট বৃত্ত (Circle)',
    meaning: 'সংযোগ প্রতীক (Connector)',
    color: '#ec4899',
    description: 'জটিল ফ্লোচার্টের বিভিন্ন অংশকে এক লাইনে মেলাতে বা অন্য পৃষ্ঠার সাথে সংযুক্ত করতে ব্যবহৃত হয়।',
  },
];

export const FLOWCHARTS_DATA: FlowchartProblem[] = [
  {
    id: 'fc-two-sum',
    titleBn: 'দুটি সংখ্যার যোগফল নির্ণয়ের ফ্লোচার্ট',
    category: 'মৌলিক হিসাব',
    relatedProgramId: 2,
    descriptionBn: 'দুটি সংখ্যা A ও B ইনপুট নিয়ে তাদের যোগফল Sum হিসাব ও প্রিন্ট করার সম্পূর্ণ ফ্লোচার্ট।',
    matchingAlgo: 'ধাপ ১: শুরু -> ধাপ ২: ইনপুট A, B -> ধাপ ৩: Sum = A + B -> ধাপ ৪: প্রদর্শন Sum -> ধাপ ৫: শেষ',
    examTips: 'সামান্তরিকে সর্বদা ইনপুট ও আউটপুট এবং আয়তক্ষেত্রে কেবল সূত্র লিখবেন।',
    nodes: [
      { id: '1', type: 'oval', text: 'START', role: 'start', next: '2' },
      { id: '2', type: 'parallelogram', text: 'INPUT A, B', role: 'input', next: '3' },
      { id: '3', type: 'rect', text: 'Sum = A + B', role: 'process', next: '4' },
      { id: '4', type: 'parallelogram', text: 'PRINT Sum', role: 'output', next: '5' },
      { id: '5', type: 'oval', text: 'STOP', role: 'stop' },
    ],
  },
  {
    id: 'fc-triangle-area',
    titleBn: 'ত্রিভুজের ক্ষেত্রফল নির্ণয়ের ফ্লোচার্ট',
    category: 'মৌলিক হিসাব',
    relatedProgramId: 6,
    descriptionBn: 'ভূমি (b) ও উচ্চতা (h) এর মান ইনপুট নিয়ে ক্ষেত্রফল Area = 0.5 * b * h হিসাব করা।',
    matchingAlgo: 'শুরু -> ইনপুট b, h -> Area = 0.5 * b * h -> প্রদর্শন Area -> শেষ',
    examTips: 'সূত্রে ০.৫ লিখলে সি প্রোগ্রামিংয়ে ফ্র্যাকশন ভ্যালু নির্ভুল আসে।',
    nodes: [
      { id: '1', type: 'oval', text: 'START', role: 'start', next: '2' },
      { id: '2', type: 'parallelogram', text: 'INPUT b, h', role: 'input', next: '3' },
      { id: '3', type: 'rect', text: 'Area = 0.5 * b * h', role: 'process', next: '4' },
      { id: '4', type: 'parallelogram', text: 'PRINT Area', role: 'output', next: '5' },
      { id: '5', type: 'oval', text: 'STOP', role: 'stop' },
    ],
  },
  {
    id: 'fc-even-odd',
    titleBn: 'সংখ্যাটি জোড় না বিজোড় যাচাইয়ের ফ্লোচার্ট',
    category: 'শর্তভিত্তিক',
    relatedProgramId: 9,
    descriptionBn: 'সংখ্যা N ইনপুট নিয়ে ২ দিয়ে নিঃশেষে বিভাজ্য কিনা যাচাই করার ফ্লোচার্ট।',
    matchingAlgo: 'শুরু -> ইনপুট N -> N % 2 == 0 ? -> হ্যাঁ হলে Even, না হলে Odd -> শেষ',
    examTips: 'রম্বসের দুটি শাখা স্পষ্টভাবে "YES" এবং "NO" লেবেল করতে হবে।',
    nodes: [
      { id: '1', type: 'oval', text: 'START', role: 'start', next: '2' },
      { id: '2', type: 'parallelogram', text: 'INPUT N', role: 'input', next: '3' },
      { id: '3', type: 'diamond', text: 'Is N % 2 == 0?', role: 'decision', yesNext: '4a', noNext: '4b' },
      { id: '4a', type: 'parallelogram', text: 'PRINT "Even"', role: 'output', next: '5' },
      { id: '4b', type: 'parallelogram', text: 'PRINT "Odd"', role: 'output', next: '5' },
      { id: '5', type: 'oval', text: 'STOP', role: 'stop' },
    ],
  },
  {
    id: 'fc-largest-three',
    titleBn: 'তিনটি সংখ্যার মধ্যে বৃহত্তম সংখ্যা নির্ণয়ের ফ্লোচার্ট',
    category: 'শর্তভিত্তিক',
    relatedProgramId: 12,
    descriptionBn: 'A, B ও C এর মান তুলনা করে সবচেয়ে বড় সংখ্যাটি শনাক্ত করার সম্পূর্ণ ফ্লোচার্ট।',
    matchingAlgo: 'শুরু -> ইনপুট A, B, C -> (A>B && A>C)? -> (B>C)? -> শেষ',
    examTips: 'নেস্টেড সিদ্ধান্তের ক্ষেত্রে প্রতিটি শাখা সংযোগ হয়ে শেষ পর্যন্ত পৌঁছাতে হবে।',
    nodes: [
      { id: '1', type: 'oval', text: 'START', role: 'start', next: '2' },
      { id: '2', type: 'parallelogram', text: 'INPUT A, B, C', role: 'input', next: '3' },
      { id: '3', type: 'diamond', text: 'Is A > B and A > C?', role: 'decision', yesNext: '4a', noNext: '3b' },
      { id: '4a', type: 'parallelogram', text: 'PRINT A is Largest', role: 'output', next: '5' },
      { id: '3b', type: 'diamond', text: 'Is B > C?', role: 'decision', yesNext: '4b', noNext: '4c' },
      { id: '4b', type: 'parallelogram', text: 'PRINT B is Largest', role: 'output', next: '5' },
      { id: '4c', type: 'parallelogram', text: 'PRINT C is Largest', role: 'output', next: '5' },
      { id: '5', type: 'oval', text: 'STOP', role: 'stop' },
    ],
  },
  {
    id: 'fc-pos-neg-zero',
    titleBn: 'সংখ্যাটি ধনাত্মক, ঋণাত্মক না শূন্য যাচাই',
    category: 'শর্তভিত্তিক',
    relatedProgramId: 10,
    descriptionBn: 'একটি সংখ্যার মান শূন্যের চেয়ে বড়, ছোট বা সমান কিনা নির্ণয়।',
    matchingAlgo: 'শুরু -> ইনপুট N -> N > 0 ? -> N < 0 ? -> প্রদর্শন -> শেষ',
    examTips: 'তিনটি সম্ভাব্য ফলাফলের জন্য দুটি সিদ্ধান্ত রম্বস ব্যবহার করতে হয়।',
    nodes: [
      { id: '1', type: 'oval', text: 'START', role: 'start', next: '2' },
      { id: '2', type: 'parallelogram', text: 'INPUT N', role: 'input', next: '3' },
      { id: '3', type: 'diamond', text: 'Is N > 0?', role: 'decision', yesNext: '4a', noNext: '3b' },
      { id: '4a', type: 'parallelogram', text: 'PRINT "Positive"', role: 'output', next: '5' },
      { id: '3b', type: 'diamond', text: 'Is N < 0?', role: 'decision', yesNext: '4b', noNext: '4c' },
      { id: '4b', type: 'parallelogram', text: 'PRINT "Negative"', role: 'output', next: '5' },
      { id: '4c', type: 'parallelogram', text: 'PRINT "Zero"', role: 'output', next: '5' },
      { id: '5', type: 'oval', text: 'STOP', role: 'stop' },
    ],
  },
  {
    id: 'fc-series-sum-1-n',
    titleBn: '১ + ২ + ৩ + ... + N ধারার যোগফলের লুপ ফ্লোচার্ট',
    category: 'লুপ বা পুনরাবৃত্তি',
    relatedProgramId: 19,
    descriptionBn: 'লুপের পুনরাবৃত্তি চক্র এবং শর্ত মিথ্যা হলে লুপ থেকে বের হওয়ার প্রবাহ চিত্র।',
    matchingAlgo: 'শুরু -> ইনপুট N -> Sum=0, i=1 -> Is i <= N? -> Sum=Sum+i, i=i+1 -> লুপব্যাক -> প্রদর্শন Sum -> শেষ',
    examTips: 'লুপ ব্যাক অ্যারোটি অবশ্যই সিদ্ধান্ত চিহ্নের উপরে বা শুরুতে ফেরত যেতে হবে।',
    nodes: [
      { id: '1', type: 'oval', text: 'START', role: 'start', next: '2' },
      { id: '2', type: 'parallelogram', text: 'INPUT N', role: 'input', next: '3' },
      { id: '3', type: 'rect', text: 'Sum = 0, i = 1', role: 'process', next: '4' },
      { id: '4', type: 'diamond', text: 'Is i <= N?', role: 'decision', yesNext: '5', noNext: '6' },
      { id: '5', type: 'rect', text: 'Sum = Sum + i\ni = i + 1', role: 'process', next: '4' },
      { id: '6', type: 'parallelogram', text: 'PRINT Sum', role: 'output', next: '7' },
      { id: '7', type: 'oval', text: 'STOP', role: 'stop' },
    ],
  },
  {
    id: 'fc-factorial',
    titleBn: 'ফ্যাক্টরিয়াল (N!) নির্ণয়ের লুপ ফ্লোচার্ট',
    category: 'লুপ বা পুনরাবৃত্তি',
    relatedProgramId: 21,
    descriptionBn: 'গুণফল পুনরাবৃত্তি ও প্রাথমিক মান Fact = 1 দিয়ে ফ্যাক্টরিয়াল হিসাব।',
    matchingAlgo: 'শুরু -> ইনপুট N -> Fact=1, i=1 -> Is i <= N? -> Fact=Fact*i, i=i+1 -> প্রদর্শন Fact -> শেষ',
    examTips: 'Fact এর প্রারম্ভিক মান কোনো অবস্থাতেই ০ ধরা যাবে না।',
    nodes: [
      { id: '1', type: 'oval', text: 'START', role: 'start', next: '2' },
      { id: '2', type: 'parallelogram', text: 'INPUT N', role: 'input', next: '3' },
      { id: '3', type: 'rect', text: 'Fact = 1, i = 1', role: 'process', next: '4' },
      { id: '4', type: 'diamond', text: 'Is i <= N?', role: 'decision', yesNext: '5', noNext: '6' },
      { id: '5', type: 'rect', text: 'Fact = Fact * i\ni = i + 1', role: 'process', next: '4' },
      { id: '6', type: 'parallelogram', text: 'PRINT Fact', role: 'output', next: '7' },
      { id: '7', type: 'oval', text: 'STOP', role: 'stop' },
    ],
  },
  {
    id: 'fc-prime-check',
    titleBn: 'মৌলিক সংখ্যা (Prime Number) যাচাইয়ের ফ্লোচার্ট',
    category: 'লুপ ও শর্ত',
    relatedProgramId: 27,
    descriptionBn: '২ থেকে N/2 পর্যন্ত বিভাজ্যতা যাচাই করে মৌলিক সংখ্যা নির্ধারণ।',
    matchingAlgo: 'শুরু -> ইনপুট N -> N<=1 হলে Not Prime -> i=2 -> i <= N/2? -> N%i==0? -> Not Prime / Prime -> শেষ',
    examTips: 'কোনো একটি সংখ্যা দিয়ে ভাগ মিলে গেলেই সরাসরি Not Prime এ চলে যায়।',
    nodes: [
      { id: '1', type: 'oval', text: 'START', role: 'start', next: '2' },
      { id: '2', type: 'parallelogram', text: 'INPUT N', role: 'input', next: '3' },
      { id: '3', type: 'diamond', text: 'Is N <= 1?', role: 'decision', yesNext: '7a', noNext: '4' },
      { id: '4', type: 'rect', text: 'i = 2', role: 'process', next: '5' },
      { id: '5', type: 'diamond', text: 'Is i <= N / 2?', role: 'decision', yesNext: '6', noNext: '7b' },
      { id: '6', type: 'diamond', text: 'Is N % i == 0?', role: 'decision', yesNext: '7a', noNext: '6b' },
      { id: '6b', type: 'rect', text: 'i = i + 1', role: 'process', next: '5' },
      { id: '7a', type: 'parallelogram', text: 'PRINT "Not Prime"', role: 'output', next: '8' },
      { id: '7b', type: 'parallelogram', text: 'PRINT "Prime Number"', role: 'output', next: '8' },
      { id: '8', type: 'oval', text: 'STOP', role: 'stop' },
    ],
  },
];
