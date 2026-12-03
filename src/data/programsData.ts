import { ProgramItem } from '../types';

export const PROGRAMS_LIBRARY: ProgramItem[] = [
  // A. Basic Programs (1-8)
  {
    id: 1,
    num: 1,
    titleBn: '১. কনসোলে একটি বার্তা প্রদর্শন (Hello World / Message)',
    titleEn: 'Print a message on screen',
    category: 'Basic',
    difficulty: 'Basic',
    syllabus: 'Common',
    boardQuestion: 'সি প্রোগ্রামিং ভাষায় স্ক্রিনে "Hello Bangladesh!" বার্তাটি প্রদর্শনের জন্য একটি C প্রোগ্রাম রচনা করো। [ঢাকা বোর্ড ২০১৭]',
    conceptTested: 'বেসিক সি সিনট্যাক্স, হেডার ফাইল, main() ফাংশন এবং printf() ফাংশনের ব্যবহার।',
    inputDesc: 'কোনো ইনপুট প্রয়োজন নেই।',
    outputDesc: 'স্ক্রিনে "Hello Bangladesh!" প্রদর্শিত হবে।',
    cCode: `#include <stdio.h>

int main() {
    printf("Hello Bangladesh!\\n");
    return 0;
}`,
    lineByLineExplanation: [
      { line: 1, code: '#include <stdio.h>', explanationBn: 'Standard Input Output হেডার ফাইল যুক্ত করে printf() ফাংশন ব্যবহারের অনুমতি দেয়।', tag: 'include' },
      { line: 3, code: 'int main() {', explanationBn: 'প্রোগ্রামের মূল সূচনা ফাংশন যা অপারেটিং সিস্টেমে পূর্ণসংখ্যা রিটার্ন করে।', tag: 'main' },
      { line: 4, code: '    printf("Hello Bangladesh!\\n");', explanationBn: 'স্ক্রিনে টেক্সট প্রদর্শন করে। \\n নতুন লাইন নির্দেশ করে।', tag: 'output' },
      { line: 5, code: '    return 0;', explanationBn: 'অপারেটিং সিস্টেমকে সংকেত পাঠায় যে প্রোগ্রামটি ত্রুটিমুক্তভাবে শেষ হয়েছে।', tag: 'return' },
      { line: 6, code: '}', explanationBn: 'মেইন ফাংশনের কাজ সমাপ্ত নির্দেশ করে।', tag: 'main' },
    ],
    codeAnnotations: [
      { element: '#include', purpose: 'প্রিপ্রসেসর ডিরেক্টিভ', whyUsed: 'লাইব্রেরি ফাইল যুক্ত করতে', commonMistake: 'শেষে সেমিকোলন দেওয়া' },
      { element: 'printf()', purpose: 'আউটপুট ফাংশন', whyUsed: 'স্ক্রিনে ফলাফল প্রদর্শন করতে', commonMistake: 'কোটেশন মার্ক বা সেমিকোলন মিস করা' },
      { element: '\\n', purpose: 'এস্কেপ সিকোয়েন্স', whyUsed: 'নতুন লাইনে কার্সর স্থানান্তর করতে', commonMistake: 'ফরওয়ার্ড স্ল্যাশ (/n) লেখা' },
    ],
    sampleInput: '(কোনো ইনপুট নেই)',
    expectedOutput: 'Hello Bangladesh!',
    dryRunTable: [
      { step: 1, variableValues: 'নেই', note: 'main() আরম্ভ হয়' },
      { step: 2, variableValues: 'নেই', output: 'Hello Bangladesh!', note: 'printf প্রিন্ট করে' },
      { step: 3, variableValues: '0', note: 'সফলভাবে সমাপ্ত' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: "Hello Bangladesh!" প্রদর্শন করি।',
      'ধাপ ৩: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'output', label: 'PRINT "Hello Bangladesh!"' },
      { id: '3', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: [
      'printf এর ভেতর ডাবল কোটেশন ("") বন্ধ না করা।',
      'main এর পর ফাস্ট ব্র্যাকেট () না দেওয়া।',
    ],
    challengingVariation: 'একই প্রোগ্রামে দুটি পৃথক লাইনে তোমার নাম ও কলেজের নাম প্রদর্শন করো।',
    memoryTrick: '#include দিয়ে দরজা খোলো, printf দিয়ে কথা বলো, return 0 দিয়ে শেষ করো।',
    frequentlyAskedBoards: ['Dhaka Board', 'Rajshahi Board'],
  },
  {
    id: 2,
    num: 2,
    titleBn: '২. দুটি পূর্ণসংখ্যার যোগফল নির্ণয়',
    titleEn: 'Add Two Integers',
    category: 'Basic',
    difficulty: 'Basic',
    syllabus: 'Common',
    boardQuestion: 'কিবোর্ড থেকে দুটি পূর্ণসংখ্যা গ্রহণ করে তাদের যোগফল নির্ণয়ের সি প্রোগ্রাম লিখো। [দিনাজপুর বোর্ড ২০১৯]',
    conceptTested: 'int ডেটা টাইপ, চলক ডিক্লারেশন, scanf() দিয়ে ইনপুট গ্রহণ ও অ্যারিথমেটিক যোগ (+)।',
    inputDesc: 'দুটি পূর্ণসংখ্যা a এবং b (যেমন: 10 এবং 20)',
    outputDesc: 'তাদের যোগফল Sum (যেমন: 30)',
    cCode: `#include <stdio.h>

int main() {
    int a, b, sum;
    printf("Enter two integers: ");
    scanf("%d %d", &a, &b);
    sum = a + b;
    printf("Sum = %d\\n", sum);
    return 0;
}`,
    lineByLineExplanation: [
      { line: 1, code: '#include <stdio.h>', explanationBn: 'হেডার ফাইল সংযুক্ত করা হলো।', tag: 'include' },
      { line: 3, code: 'int main() {', explanationBn: 'প্রধান ফাংশন শুরু।', tag: 'main' },
      { line: 4, code: '    int a, b, sum;', explanationBn: 'পূর্ণসংখ্যা ধারণের জন্য a, b ও sum চলক ঘোষণা করা হলো।', tag: 'declaration' },
      { line: 5, code: '    printf("Enter two integers: ");', explanationBn: 'ব্যবহারকারীকে মান প্রবেশের নির্দেশনা দেয়।', tag: 'output' },
      { line: 6, code: '    scanf("%d %d", &a, &b);', explanationBn: 'কিবোর্ড থেকে দুটি ইন্টিজার ইনপুট নিয়ে মেমোরি ঠিকানায় রাখে।', tag: 'input' },
      { line: 7, code: '    sum = a + b;', explanationBn: 'a ও b এর যোগফল sum চলকে অ্যাসাইন করে।', tag: 'declaration' },
      { line: 8, code: '    printf("Sum = %d\\n", sum);', explanationBn: 'যোগফলের মান স্ক্রিনে প্রিন্ট করে।', tag: 'output' },
      { line: 9, code: '    return 0;', explanationBn: 'প্রোগ্রাম সফলভাবে শেষ হলো।', tag: 'return' },
    ],
    codeAnnotations: [
      { element: 'int', purpose: 'ডেটা টাইপ', whyUsed: 'পূর্ণসংখ্যা মেমরিতে সংরক্ষণে', commonMistake: 'দশমিক সংখ্যার ক্ষেত্রে int ব্যবহার করা' },
      { element: '%d', purpose: 'ফরম্যাট স্পেসিফায়ার', whyUsed: 'ইন্টিজার ডেটা আদান-প্রদানে', commonMistake: '%f বা %c লিখে ফেলা' },
      { element: '&a', purpose: 'অ্যাড্রেস অব অপারেটর', whyUsed: 'চলক a এর মেমরি অ্যাড্রেস বোঝাতে', commonMistake: 'scanf-এ & চিহ্ন বাদ দেওয়া' },
    ],
    sampleInput: '15 25',
    expectedOutput: 'Sum = 40',
    dryRunTable: [
      { step: 1, variableValues: 'a=?, b=?, sum=?', note: 'চলক তৈরি হলো' },
      { step: 2, variableValues: 'a=15, b=25, sum=?', note: 'ইনপুট গ্রহণ সম্পন্ন' },
      { step: 3, variableValues: 'a=15, b=25, sum=40', note: 'sum = 15 + 25' },
      { step: 4, variableValues: 'sum=40', output: 'Sum = 40', note: 'ফলাফল প্রিন্ট হলো' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: a এবং b এর মান ইনপুট নিই।',
      'ধাপ ৩: sum = a + b হিসাব করি।',
      'ধাপ ৪: sum এর মান প্রদর্শন করি।',
      'ধাপ ৫: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT a, b' },
      { id: '3', type: 'process', label: 'sum = a + b' },
      { id: '4', type: 'output', label: 'PRINT sum' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: [
      'scanf এ চলকের আগে & না দেওয়া।',
      'printf এ ভুলবশত &sum লিখে মেমরি ঠিকানা প্রিন্ট করে ফেলা।',
    ],
    challengingVariation: 'দুটি চলকের মান তৃতীয় কোনো চলক ছাড়াই যোগফল থেকে বিয়োগ করে অদলবদল (Swap) করো।',
    memoryTrick: 'ইনপুটে & লাগবে মেমরির বাড়ি খুঁজতে, প্রিন্টে & লাগবে না মান পেতে।',
    frequentlyAskedBoards: ['Dinajpur 2019', 'Sylhet 2018'],
  },
  {
    id: 3,
    num: 3,
    titleBn: '৩. দুটি সংখ্যার বিয়োগ, গুণ ও ভাগফল নির্ণয়',
    titleEn: 'Subtract, Multiply and Divide Two Numbers',
    category: 'Basic',
    difficulty: 'Basic',
    syllabus: 'Common',
    boardQuestion: 'দুটি সংখ্যা ইনপুট নিয়ে তাদের বিয়োগফল, গুণফল ও ভাগফল নির্ণয়ের সি প্রোগ্রাম লিখো।',
    conceptTested: 'অ্যারিথমেটিক অপারেটর -, *, / এবং ফ্লোট টাইপ কাস্টিং।',
    inputDesc: 'দুটি বাস্তব সংখ্যা x এবং y',
    outputDesc: 'বিয়োগফল, গুণফল ও ভগ্নাংশ ভাগফল',
    cCode: `#include <stdio.h>

int main() {
    float x, y;
    printf("Enter two numbers: ");
    scanf("%f %f", &x, &y);
    printf("Difference = %.2f\\n", x - y);
    printf("Product = %.2f\\n", x * y);
    if (y != 0) {
        printf("Quotient = %.2f\\n", x / y);
    } else {
        printf("Division by zero is undefined!\\n");
    }
    return 0;
}`,
    lineByLineExplanation: [
      { line: 4, code: 'float x, y;', explanationBn: 'ভগ্নাংশ সংখ্যা রাখার জন্য float চলক ঘোষণা।', tag: 'declaration' },
      { line: 6, code: 'scanf("%f %f", &x, &y);', explanationBn: '%f দিয়ে দুটি ফ্লোটিং সংখ্যা ইনপুট নেওয়া হলো।', tag: 'input' },
      { line: 9, code: 'if (y != 0)', explanationBn: 'শূন্য দিয়ে ভাগজনিত রানটাইম এরর এড়াতে শর্ত পরীক্ষা।', tag: 'condition' },
    ],
    codeAnnotations: [
      { element: 'float', purpose: 'ভগ্নাংশ চলক টাইপ', whyUsed: 'দশমিক মান নিখুঁত রাখতে', commonMistake: '%d দিয়ে ইনপুট নেওয়া' },
      { element: '%.2f', purpose: 'ফরম্যাট মডিফায়ার', whyUsed: 'দশমিকের পর মাত্র ২ ঘর দেখাতে', commonMistake: 'দশমিক বিন্দু ভুলে বাদ দেওয়া' },
    ],
    sampleInput: '20 4',
    expectedOutput: 'Difference = 16.00\nProduct = 80.00\nQuotient = 5.00',
    dryRunTable: [
      { step: 1, variableValues: 'x=20.0, y=4.0', note: 'ইনপুট গৃহীত' },
      { step: 2, variableValues: 'x-y=16.0', output: 'Difference = 16.00', note: 'বিয়োগফল' },
      { step: 3, variableValues: 'x*y=80.0', output: 'Product = 80.00', note: 'গুণফল' },
      { step: 4, variableValues: 'y!=0 is true', output: 'Quotient = 5.00', note: 'ভাগফল' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: x এবং y ইনপুট নিই।',
      'ধাপ ৩: বিয়োগফল = x - y ও গুণফল = x * y হিসাব করি।',
      'ধাপ ৪: যদি y != 0 হয়, তবে ভাগফল = x / y প্রদর্শন করি।',
      'ধাপ ৫: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT x, y' },
      { id: '3', type: 'process', label: 'diff=x-y, prod=x*y' },
      { id: '4', type: 'decision', label: 'y != 0?' },
      { id: '5', type: 'output', label: 'PRINT diff, prod, quot' },
      { id: '6', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['ভাগফল করার সময় শূন্য দিয়ে ভাগ পরীক্ষা না করা।'],
    challengingVariation: 'ভাগফল ও ভাগশেষ উভয়ই পৃথকভাবে প্রদর্শন করো।',
    memoryTrick: 'দশমিকে %.2f লিখলে আউটপুট হবে পরিচ্ছন্ন ও নিখুঁত।',
  },
  {
    id: 4,
    num: 4,
    titleBn: '৪. তিনটি সংখ্যার গড় (Average) নির্ণয়',
    titleEn: 'Calculate Average of Three Numbers',
    category: 'Basic',
    difficulty: 'Basic',
    syllabus: 'Common',
    boardQuestion: 'তিনটি সংখ্যার গড় নির্ণয়ের জন্য অ্যালগরিদম, ফ্লোচার্ট ও সি প্রোগ্রাম তৈরি করো। [কুমিল্লা বোর্ড ২০১৬]',
    conceptTested: 'ভগ্নাংশ গড় হিসাব, চলকের মান রূপান্তর ও গাণিতিক সূত্র।',
    inputDesc: 'তিনটি সংখ্যা a, b, c',
    outputDesc: 'তাদের গড় Avg',
    cCode: `#include <stdio.h>

int main() {
    float a, b, c, avg;
    printf("Enter 3 numbers: ");
    scanf("%f %f %f", &a, &b, &c);
    avg = (a + b + c) / 3.0;
    printf("Average = %.2f\\n", avg);
    return 0;
}`,
    lineByLineExplanation: [
      { line: 7, code: 'avg = (a + b + c) / 3.0;', explanationBn: 'তিনটি সংখ্যার যোগফলকে 3.0 দিয়ে ভাগ করে গড় avg-তে রাখা হয়। বন্ধনী বাধ্যতামূলক।', tag: 'declaration' },
    ],
    codeAnnotations: [
      { element: '(a+b+c)/3.0', purpose: 'গড়ের গাণিতিক এক্সপ্রেশন', whyUsed: 'অপারেটর অগ্রাধিকার বজায় রাখতে', commonMistake: 'বন্ধনী না দিলে a + b + (c/3) হয়ে যাবে!' },
    ],
    sampleInput: '10 15 20',
    expectedOutput: 'Average = 15.00',
    dryRunTable: [
      { step: 1, variableValues: 'a=10, b=15, c=20', note: 'মান ইনপুট' },
      { step: 2, variableValues: 'sum=45, avg=15.00', output: 'Average = 15.00', note: 'গড় হিসাব' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: তিনটি সংখ্যা a, b, c ইনপুট গ্রহণ করি।',
      'ধাপ ৩: avg = (a + b + c) / 3 হিসাব করি।',
      'ধাপ ৪: avg এর মান প্রদর্শন করি।',
      'ধাপ ৫: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT a, b, c' },
      { id: '3', type: 'process', label: 'avg = (a+b+c)/3' },
      { id: '4', type: 'output', label: 'PRINT avg' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['বন্ধনী ছাড়া a + b + c / 3.0 লেখা।'],
    challengingVariation: 'এন (N) টি সংখ্যার গড় নির্ণয়ের জন্য লুপ ব্যবহার করো।',
    memoryTrick: 'যোগফলে বন্ধনী না দিলে সবার আগে ভাগ হয়ে সর্বনাশ হবে!',
    frequentlyAskedBoards: ['Comilla Board 2016'],
  },
  {
    id: 5,
    num: 5,
    titleBn: '৫. আয়তক্ষেত্রের ক্ষেত্রফল ও পরিসীমা নির্ণয়',
    titleEn: 'Area and Perimeter of Rectangle',
    category: 'Basic',
    difficulty: 'Basic',
    syllabus: 'Common',
    boardQuestion: 'একটি আয়তক্ষেত্রের দৈর্ঘ্য (length) ও প্রস্থ (width) ইনপুট নিয়ে ক্ষেত্রফল ও পরিসীমা নির্ণয়ের সি প্রোগ্রাম লিখো।',
    conceptTested: 'জ্যামিতিক সূত্র প্রয়োগ, একাধিক চলক আউটপুট।',
    inputDesc: 'দৈর্ঘ্য length ও প্রস্থ width',
    outputDesc: 'ক্ষেত্রফল Area ও পরিসীমা Perimeter',
    cCode: `#include <stdio.h>

int main() {
    float length, width, area, perimeter;
    printf("Enter length and width: ");
    scanf("%f %f", &length, &width);
    area = length * width;
    perimeter = 2 * (length + width);
    printf("Area = %.2f sq units\\n", area);
    printf("Perimeter = %.2f units\\n", perimeter);
    return 0;
}`,
    lineByLineExplanation: [
      { line: 7, code: 'area = length * width;', explanationBn: 'দৈর্ঘ্য ও প্রস্থের গুণফল হলো ক্ষেত্রফল।', tag: 'declaration' },
      { line: 8, code: 'perimeter = 2 * (length + width);', explanationBn: 'পরিসীমা = ২ × (দৈর্ঘ্য + প্রস্থ)।', tag: 'declaration' },
    ],
    codeAnnotations: [
      { element: '2 * (length + width)', purpose: 'পরিসীমা সূত্র', whyUsed: 'চারপাশের মোট সীমানা নির্ণয়ে', commonMistake: '২ এর পর গুণ চিহ্ন (*) না দেওয়া' },
    ],
    sampleInput: '10 5',
    expectedOutput: 'Area = 50.00 sq units\nPerimeter = 30.00 units',
    dryRunTable: [
      { step: 1, variableValues: 'length=10, width=5', note: 'ইনপুট গ্রহণ' },
      { step: 2, variableValues: 'area=50.0, perimeter=30.0', output: 'Area=50, Peri=30', note: 'হিসাব সম্পন্ন' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: length এবং width ইনপুট নিই।',
      'ধাপ ৩: area = length * width এবং perimeter = 2 * (length + width) হিসাব করি।',
      'ধাপ ৪: area এবং perimeter প্রদর্শন করি।',
      'ধাপ ৫: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT length, width' },
      { id: '3', type: 'process', label: 'area = length*width\nperi = 2*(length+width)' },
      { id: '4', type: 'output', label: 'PRINT area, peri' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['2(length+width) লিখে ফেলা যা C তে অবৈধ (অবশ্যই 2 * লিখতে হবে)।'],
    challengingVariation: 'বর্গক্ষেত্রের ক্ষেত্রে শুধুমাত্র এক বাহুর দৈর্ঘ্য দিয়ে ক্ষেত্রফল ও পরিসীমা নির্ণয়।',
    memoryTrick: 'সি ভাষায় গুণের চিহ্ন সবসময় স্টার (*), ব্র্যাকেটের পাশে স্বয়ংক্রিয় গুণ হয় না।',
  },
  {
    id: 6,
    num: 6,
    titleBn: '৬. ত্রিভুজের ক্ষেত্রফল নির্ণয় (ভূমি ও উচ্চতা সাপেক্ষে)',
    titleEn: 'Area of a Triangle',
    category: 'Basic',
    difficulty: 'Basic',
    syllabus: 'Common',
    boardQuestion: 'ত্রিভুজের ভূমি ও উচ্চতার মান নিয়ে ক্ষেত্রফল নির্ণয়ের সি প্রোগ্রাম লিখো। [যশোর বোর্ড ২০১৮]',
    conceptTested: 'ভগ্নাংশ হিসাব ও 0.5 ধ্রুবক ব্যবহার।',
    inputDesc: 'ভূমি base এবং উচ্চতা height',
    outputDesc: 'ক্ষেত্রফল area',
    cCode: `#include <stdio.h>

int main() {
    float base, height, area;
    printf("Enter base and height: ");
    scanf("%f %f", &base, &height);
    area = 0.5 * base * height;
    printf("Triangle Area = %.2f\\n", area);
    return 0;
}`,
    lineByLineExplanation: [
      { line: 7, code: 'area = 0.5 * base * height;', explanationBn: '১/২ এর বদলে ০.৫ ব্যবহার করে দশমিক ভগ্নাংশ সঠিকভাবে নির্ণয় করা হয়েছে।', tag: 'declaration' },
    ],
    codeAnnotations: [
      { element: '0.5', purpose: 'ভগ্নাংশ ধ্রুবক', whyUsed: 'ইন্টিজার ডিভিশনের ঝুঁকি এড়াতে', commonMistake: '1/2 লিখলে মান 0 হয়ে যাবে' },
    ],
    sampleInput: '8 6',
    expectedOutput: 'Triangle Area = 24.00',
    dryRunTable: [
      { step: 1, variableValues: 'base=8, height=6', note: 'ইনপুট মান' },
      { step: 2, variableValues: 'area=24.00', output: 'Triangle Area = 24.00', note: 'হিসাব' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: base ও height ইনপুট নিই।',
      'ধাপ ৩: area = 0.5 * base * height হিসাব করি।',
      'ধাপ ৪: area প্রদর্শন করি।',
      'ধাপ ৫: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT base, height' },
      { id: '3', type: 'process', label: 'area = 0.5 * base * height' },
      { id: '4', type: 'output', label: 'PRINT area' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['1/2 * base * height লেখা। C তে 1/2 এর মান 0 হয়, ফলে পুরো এরিয়া 0 হবে!'],
    challengingVariation: 'সমবাহু ত্রিভুজের ক্ষেত্রফল নির্ণয় করো (area = sqrt(3)/4 * a * a)।',
    memoryTrick: 'হাফ এর জন্য 0.5 লেখাই বুদ্ধিমানের কাজ।',
    frequentlyAskedBoards: ['Jessore Board 2018'],
  },
  {
    id: 7,
    num: 7,
    titleBn: '৭. বৃত্তের ক্ষেত্রফল ও পরিধি নির্ণয়',
    titleEn: 'Area and Circumference of a Circle',
    category: 'Basic',
    difficulty: 'Basic',
    syllabus: 'Common',
    boardQuestion: 'বৃত্তের ব্যাসার্ধ r ইনপুট নিয়ে তার ক্ষেত্রফল ও পরিধি নির্ণয়ের সি প্রোগ্রাম লিখো (PI = 3.1416)। [বরিশাল বোর্ড ২০১৯]',
    conceptTested: '#define বা const দ্বারা পাই (PI) এর মান নির্ধারণ ও জ্যামিতিক হিসাব।',
    inputDesc: 'ব্যাসার্ধ r',
    outputDesc: 'ক্ষেত্রফল ও পরিধি',
    cCode: `#include <stdio.h>
#define PI 3.1416

int main() {
    float r, area, circumference;
    printf("Enter radius of circle: ");
    scanf("%f", &r);
    area = PI * r * r;
    circumference = 2 * PI * r;
    printf("Area = %.2f\\n", area);
    printf("Circumference = %.2f\\n", circumference);
    return 0;
}`,
    lineByLineExplanation: [
      { line: 2, code: '#define PI 3.1416', explanationBn: 'PI কে একটি কনস্ট্যান্ট ম্যাক্রো হিসেবে মান দেওয়া হলো।', tag: 'declaration' },
      { line: 8, code: 'area = PI * r * r;', explanationBn: 'ক্ষেত্রফল = π × r²', tag: 'declaration' },
      { line: 9, code: 'circumference = 2 * PI * r;', explanationBn: 'পরিধি = ২ × π × r', tag: 'declaration' },
    ],
    codeAnnotations: [
      { element: '#define PI', purpose: 'ম্যাক্রো ধ্রুবক', whyUsed: 'স্থির মান বারবার সহজে ব্যবহারের জন্য', commonMistake: 'শেষে সেমিকোলন দিয়ে মান নষ্ট করা' },
    ],
    sampleInput: '7',
    expectedOutput: 'Area = 153.94\nCircumference = 43.98',
    dryRunTable: [
      { step: 1, variableValues: 'r=7, PI=3.1416', note: 'ইনপুট' },
      { step: 2, variableValues: 'area=153.9384, circ=43.9824', output: 'Area=153.94, Circ=43.98', note: 'প্রিন্ট' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: ব্যাসার্ধ r ইনপুট নিই।',
      'ধাপ ৩: area = 3.1416 * r * r এবং circ = 2 * 3.1416 * r হিসাব করি।',
      'ধাপ ৪: area এবং circ প্রদর্শন করি।',
      'ধাপ ৫: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT r' },
      { id: '3', type: 'process', label: 'area = PI*r*r\ncirc = 2*PI*r' },
      { id: '4', type: 'output', label: 'PRINT area, circ' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['r^2 লেখা। C ভাষায় পাওয়ার বোঝাতে ^ নয়, pow(r,2) বা r*r লিখতে হয়।'],
    challengingVariation: 'গোলকের আয়তন (Volume = 4/3 * PI * r³) নির্ণয় করো।',
    memoryTrick: 'C তে পাওয়ার হলো গুণ (r * r), কখনোই r^2 নয়।',
    frequentlyAskedBoards: ['Barisal Board 2019'],
  },
  {
    id: 8,
    num: 8,
    titleBn: '৮. তাপমাত্রা রূপান্তর (সেলসিয়াস থেকে ফারেনহাইট ও বিপরীত)',
    titleEn: 'Temperature Conversion (Celsius to Fahrenheit)',
    category: 'Basic',
    difficulty: 'Basic',
    syllabus: 'Common',
    boardQuestion: 'সেলসিয়াস তাপমাত্রাকে ফারেনহাইটে রূপান্তরের সি প্রোগ্রাম লিখো (সূত্র: F = (9*C/5) + 32)। [চট্টগ্রাম বোর্ড ২০১৭]',
    conceptTested: 'জটিল গাণিতিক সূত্রের ক্রম এবং ফ্লোটিং পয়েন্ট রূপান্তর।',
    inputDesc: 'সেলসিয়াসে তাপমাত্রা C',
    outputDesc: 'ফারেনহাইটে তাপমাত্রা F',
    cCode: `#include <stdio.h>

int main() {
    float c, f;
    printf("Enter temperature in Celsius: ");
    scanf("%f", &c);
    f = (c * 9.0 / 5.0) + 32.0;
    printf("Temperature in Fahrenheit = %.2f F\\n", f);
    return 0;
}`,
    lineByLineExplanation: [
      { line: 7, code: 'f = (c * 9.0 / 5.0) + 32.0;', explanationBn: 'ফারেনহাইট রূপান্তর সূত্র প্রয়োগ।', tag: 'declaration' },
    ],
    codeAnnotations: [
      { element: '9.0 / 5.0', purpose: 'ভগ্নাংশ ধ্রুবক', whyUsed: 'নিখুঁত ১.৮ মান বজায় রাখতে', commonMistake: '9/5 লিখলে পূর্ণসংখ্যা 1 হয়ে যাবে' },
    ],
    sampleInput: '37',
    expectedOutput: 'Temperature in Fahrenheit = 98.60 F',
    dryRunTable: [
      { step: 1, variableValues: 'c=37', note: 'ইনপুট গ্রহণ' },
      { step: 2, variableValues: 'c*9/5 = 66.6, f = 98.6', output: '98.60 F', note: 'ফারেনহাইটে রূপান্তর' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: সেলসিয়াস তাপমাত্রা c ইনপুট নিই।',
      'ধাপ ৩: f = (c * 9/5) + 32 হিসাব করি।',
      'ধাপ ৪: f এর মান প্রদর্শন করি।',
      'ধাপ ৫: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT c' },
      { id: '3', type: 'process', label: 'f = (c*9/5)+32' },
      { id: '4', type: 'output', label: 'PRINT f' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['9/5 লিখে ফেলা যার ফলে ১ হয়ে যায়।'],
    challengingVariation: 'ফারেনহাইট থেকে সেলসিয়াসে রূপান্তরের প্রোগ্রাম লিখো: C = (F - 32) * 5.0 / 9.0',
    memoryTrick: 'সেলসিয়াসের সাথে ৯ গুণ করে ৫ দিয়ে ভাগ, তারপর ৩২ যোগ।',
    frequentlyAskedBoards: ['Chittagong Board 2017'],
  },

  // B. Conditional Programs (9-17)
  {
    id: 9,
    num: 9,
    titleBn: '৯. সংখ্যাটি জোড় না বিজোড় যাচাই',
    titleEn: 'Check Even or Odd',
    category: 'Conditional',
    difficulty: 'Basic',
    syllabus: 'Common',
    boardQuestion: 'একটি পূর্ণসংখ্যা ইনপুট নিয়ে তা জোড় নাকি বিজোড় তা নির্ণয়ের সি প্রোগ্রাম লিখো। [রাজশাহী বোর্ড ২০১৬]',
    conceptTested: 'মডুলাস (%) অপারেটর ও if-else সিদ্ধান্ত স্টেটমেন্ট।',
    inputDesc: 'যেকোনো একটি পূর্ণসংখ্যা n',
    outputDesc: '"Even" অথবা "Odd"',
    cCode: `#include <stdio.h>

int main() {
    int n;
    printf("Enter an integer: ");
    scanf("%d", &n);
    if (n % 2 == 0) {
        printf("%d is Even.\\n", n);
    } else {
        printf("%d is Odd.\\n", n);
    }
    return 0;
}`,
    lineByLineExplanation: [
      { line: 7, code: 'if (n % 2 == 0)', explanationBn: 'n কে ২ দিয়ে ভাগ করলে ভাগশেষ শূন্য কিনা যাচাই করে।', tag: 'condition' },
      { line: 8, code: 'printf("%d is Even.\\n", n);', explanationBn: 'শর্ত সত্য হলে জোড় প্রদর্শন করে।', tag: 'output' },
      { line: 9, code: '} else {', explanationBn: 'শর্ত মিথ্যা হলে বিপরীত নির্দেশ।', tag: 'condition' },
    ],
    codeAnnotations: [
      { element: '%', purpose: 'মডুলাস বা ভাগশেষ অপারেটর', whyUsed: 'ভাগশেষ ০ কিনা দেখতে', commonMistake: '/ (ভাগফল) লিখে ফেলা' },
      { element: '==', purpose: 'সমতা তুলনাকারী অপারেটর', whyUsed: 'মান সমান কিনা পরীক্ষা করতে', commonMistake: 'একটি সমান (=) দিয়ে অ্যাসাইন করে ফেলা' },
    ],
    sampleInput: '17',
    expectedOutput: '17 is Odd.',
    dryRunTable: [
      { step: 1, variableValues: 'n=17', note: 'ইনপুট' },
      { step: 2, variableValues: '17 % 2 = 1', condition: '1 == 0 is FALSE', note: 'else ব্লকে যায়' },
      { step: 3, variableValues: 'n=17', output: '17 is Odd.', note: 'আউটপুট প্রিন্ট' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: সংখ্যা n ইনপুট নিই।',
      'ধাপ ৩: যদি n % 2 == 0 হয়, তবে "Even" প্রদর্শন করি;',
      '       অন্যথায় "Odd" প্রদর্শন করি।',
      'ধাপ ৪: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT n' },
      { id: '3', type: 'decision', label: 'n % 2 == 0?', branchYes: 'Even', branchNo: 'Odd' },
      { id: '4', type: 'output', label: 'PRINT result' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['if(n % 2 = 0) লেখা; দুটি সমান চিহ্ন (==) না দিলে প্রোগ্রাম ভুল আচরণ করবে।'],
    challengingVariation: 'টারনারি অপারেটর (condition ? true : false) দিয়ে এক লাইনে কোডটি সমাধান করো।',
    memoryTrick: 'ভাগশেষ ০ মানে জোড়, ভাগশেষ ১ মানে বিজোড়।',
    frequentlyAskedBoards: ['Rajshahi 2016', 'Madrasah Board 2019'],
  },
  {
    id: 10,
    num: 10,
    titleBn: '১০. সংখ্যাটি ধনাত্মক, ঋণাত্মক না শূন্য যাচাই',
    titleEn: 'Check Positive, Negative or Zero',
    category: 'Conditional',
    difficulty: 'Basic',
    syllabus: 'Common',
    boardQuestion: 'একটি সংখ্যা ইনপুট নিয়ে তা ধনাত্মক, ঋণাত্মক নাকি শূন্য তা যাচাই করো। [সিলেট বোর্ড ২০১৭]',
    conceptTested: 'else-if ল্যাডার স্টেটমেন্ট।',
    inputDesc: 'একটি সংখ্যা n',
    outputDesc: '"Positive", "Negative", বা "Zero"',
    cCode: `#include <stdio.h>

int main() {
    float n;
    printf("Enter a number: ");
    scanf("%f", &n);
    if (n > 0) {
        printf("%.2f is Positive.\\n", n);
    } else if (n < 0) {
        printf("%.2f is Negative.\\n", n);
    } else {
        printf("The number is Zero.\\n", n);
    }
    return 0;
}`,
    lineByLineExplanation: [
      { line: 7, code: 'if (n > 0)', explanationBn: 'শূন্যের চেয়ে বড় হলে ধনাত্মক।', tag: 'condition' },
      { line: 9, code: '} else if (n < 0) {', explanationBn: 'শূন্যের চেয়ে ছোট হলে ঋণাত্মক।', tag: 'condition' },
      { line: 11, code: '} else {', explanationBn: 'বড় বা ছোট না হলে নিশ্চিতভাবে শূন্য।', tag: 'condition' },
    ],
    codeAnnotations: [
      { element: 'else if', purpose: 'একাধিক বিকল্প শর্ত', whyUsed: 'ধারাবাহিক যাচাইকরণে', commonMistake: 'else এর পরে শর্ত ব্র্যাকেটে না দিয়ে সরাসরি লেখা' },
    ],
    sampleInput: '-8.5',
    expectedOutput: '-8.50 is Negative.',
    dryRunTable: [
      { step: 1, variableValues: 'n = -8.5', note: 'ইনপুট' },
      { step: 2, condition: '-8.5 > 0 is FALSE', note: 'পরের শর্তে যায়' },
      { step: 3, condition: '-8.5 < 0 is TRUE', output: '-8.50 is Negative.', note: 'প্রিন্ট হয়' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: সংখ্যা n ইনপুট নিই।',
      'ধাপ ৩: যদি n > 0 হয়, তবে "Positive" প্রদর্শন করি।',
      'ধাপ ৪: অন্যথায় যদি n < 0 হয়, তবে "Negative" প্রদর্শন করি।',
      'ধাপ ৫: অন্যথায় "Zero" প্রদর্শন করি।',
      'ধাপ ৬: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT n' },
      { id: '3', type: 'decision', label: 'n > 0?' },
      { id: '4', type: 'decision', label: 'n < 0?' },
      { id: '5', type: 'output', label: 'PRINT result' },
      { id: '6', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['শূন্যের জন্য আলাদা শর্ত না লিখে শুধুমাত্র ধনাত্মক-ঋণাত্মক বিবেচনা করা।'],
    challengingVariation: 'সংখ্যাটি জোড়-ধনাত্মক নাকি বিজোড়-ঋণাত্মক তা যৌথভাবে যাচাই করো।',
    memoryTrick: 'শূন্যের ডানদিক ধনাত্মক, বাঁদিক ঋণাত্মক, মাঝখানে খোদ শূন্য।',
  },
  {
    id: 11,
    num: 11,
    titleBn: '১১. দুটি সংখ্যার মধ্যে বড় সংখ্যাটি নির্ণয়',
    titleEn: 'Find Largest of Two Numbers',
    category: 'Conditional',
    difficulty: 'Basic',
    syllabus: 'Common',
    boardQuestion: 'দুটি অসমান সংখ্যার মধ্যে বড় সংখ্যাটি খুঁজে বের করার সি প্রোগ্রাম লিখো।',
    conceptTested: 'রিলেশনাল গ্রেটার দ্যান (>) অপারেটর।',
    inputDesc: 'দুটি সংখ্যা a এবং b',
    outputDesc: 'বৃহত্তর সংখ্যা',
    cCode: `#include <stdio.h>

int main() {
    int a, b;
    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);
    if (a > b) {
        printf("%d is larger.\\n", a);
    } else if (b > a) {
        printf("%d is larger.\\n", b);
    } else {
        printf("Both numbers are equal.\\n");
    }
    return 0;
}`,
    lineByLineExplanation: [
      { line: 7, code: 'if (a > b)', explanationBn: 'a এর মান b এর চেয়ে বড় কিনা যাচাই করে।', tag: 'condition' },
    ],
    codeAnnotations: [
      { element: '>', purpose: 'গ্রেটার দ্যান অপারেটর', whyUsed: 'তুলনা করতে', commonMistake: 'উল্টো চিহ্ন (<) দিয়ে বড় খোঁজা' },
    ],
    sampleInput: '45 78',
    expectedOutput: '78 is larger.',
    dryRunTable: [
      { step: 1, variableValues: 'a=45, b=78', note: 'ইনপুট' },
      { step: 2, condition: '45 > 78 is FALSE', note: 'পরবর্তী শর্তে যায়' },
      { step: 3, condition: '78 > 45 is TRUE', output: '78 is larger.', note: 'প্রিন্ট হলো' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: a এবং b ইনপুট নিই।',
      'ধাপ ৩: যদি a > b হয়, তবে a বড়; অন্যথায় b বড়।',
      'ধাপ ৪: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT a, b' },
      { id: '3', type: 'decision', label: 'a > b?' },
      { id: '4', type: 'output', label: 'PRINT result' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['উভয় সংখ্যা সমান হতে পারে—সেই শর্ত মিস করা।'],
    challengingVariation: 'দুটি সংখ্যার মধ্যে ছোট সংখ্যাটি (Smallest) নির্ণয় করো।',
    memoryTrick: 'মুখ যেদিকে হাঁ করা থাকে, সেদিকই বড় (a > b মানে a বড়)।',
  },
  {
    id: 12,
    num: 12,
    titleBn: '১২. তিনটি সংখ্যার মধ্যে বৃহত্তম সংখ্যা নির্ণয়',
    titleEn: 'Find Largest Among Three Numbers',
    category: 'Conditional',
    difficulty: 'Intermediate',
    syllabus: 'Common',
    boardQuestion: 'তিনটি সংখ্যা ইনপুট নিয়ে তাদের মধ্যে সবচেয়ে বড় সংখ্যাটি নির্ণয়ের অ্যালগরিদম ও সি প্রোগ্রাম তৈরি করো। [ঢাকা বোর্ড ২০১৯, কুমিল্লা ২০১৮]',
    conceptTested: 'যৌক্তিক অ্যান্ড (&&) অপারেটর ও কম্পাউন্ড শর্ত।',
    inputDesc: 'তিনটি সংখ্যা a, b, c',
    outputDesc: 'সর্ববৃহৎ সংখ্যা',
    cCode: `#include <stdio.h>

int main() {
    int a, b, c;
    printf("Enter three numbers: ");
    scanf("%d %d %d", &a, &b, &c);
    if (a >= b && a >= c) {
        printf("%d is the largest.\\n", a);
    } else if (b >= a && b >= c) {
        printf("%d is the largest.\\n", b);
    } else {
        printf("%d is the largest.\\n", c);
    }
    return 0;
}`,
    lineByLineExplanation: [
      { line: 7, code: 'if (a >= b && a >= c)', explanationBn: 'a যদি b এর সমান বা বড় এবং c এর সমান বা বড় হয়, তবে a-ই নিশ্চিতভাবে সবচেয়ে বড়।', tag: 'condition' },
      { line: 9, code: '} else if (b >= a && b >= c) {', explanationBn: 'a না হলে b যদি বাকিদের চেয়ে বড় হয়।', tag: 'condition' },
    ],
    codeAnnotations: [
      { element: '&&', purpose: 'Logical AND', whyUsed: 'উভয় শর্ত সত্য হতে বাধ্য করতে', commonMistake: '& (একটি) ব্যবহার করা যা বিটওয়াইজ অপারেটর' },
    ],
    sampleInput: '34 89 52',
    expectedOutput: '89 is the largest.',
    dryRunTable: [
      { step: 1, variableValues: 'a=34, b=89, c=52', note: 'ইনপুট গ্রহণ' },
      { step: 2, condition: '(34>=89 && 34>=52) -> FALSE', note: 'প্রথম শর্ত মিথ্যা' },
      { step: 3, condition: '(89>=34 && 89>=52) -> TRUE', output: '89 is the largest.', note: 'দ্বিতীয় শর্ত সত্য' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: a, b, c ইনপুট নিই।',
      'ধাপ ৩: যদি a >= b এবং a >= c হয়, তবে a বৃহত্তম প্রদর্শন করি।',
      'ধাপ ৪: অন্যথায় যদি b >= a এবং b >= c হয়, তবে b বৃহত্তম প্রদর্শন করি।',
      'ধাপ ৫: অন্যথায় c বৃহত্তম প্রদর্শন করি।',
      'ধাপ ৬: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT a, b, c' },
      { id: '3', type: 'decision', label: 'a>=b and a>=c?' },
      { id: '4', type: 'decision', label: 'b>=c?' },
      { id: '5', type: 'output', label: 'PRINT Largest' },
      { id: '6', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['a > b > c একসাথে লেখা! C ভাষায় a > b > c এর অর্থ সম্পূর্ণ ভিন্ন এবং ভুল ফলাফল দেবে।'],
    challengingVariation: 'নেস্টেড if-else (if এর ভেতর if) ব্যবহার করে একই সমস্যা সমাধান করো।',
    memoryTrick: 'গণিতের মতো a > b > c লেখা যাবে না, অবশ্যই (a>b && a>c) লিখতে হবে।',
    frequentlyAskedBoards: ['Dhaka Board 2019', 'Comilla Board 2018'],
  },
  {
    id: 13,
    num: 13,
    titleBn: '১৩. তিনটি সংখ্যার মধ্যে ক্ষুদ্রতম সংখ্যা নির্ণয়',
    titleEn: 'Find Smallest Among Three Numbers',
    category: 'Conditional',
    difficulty: 'Intermediate',
    syllabus: 'Common',
    boardQuestion: 'তিনটি সংখ্যার মধ্যে ক্ষুদ্রতম সংখ্যাটি নির্ণয়ের জন্য সি প্রোগ্রাম লেখো।',
    conceptTested: 'রিলেশনাল লেস দ্যান (<=) এবং লজিক্যাল অ্যান্ড (&&)।',
    inputDesc: 'তিনটি সংখ্যা a, b, c',
    outputDesc: 'সবচেয়ে ছোট সংখ্যা',
    cCode: `#include <stdio.h>

int main() {
    int a, b, c;
    printf("Enter three numbers: ");
    scanf("%d %d %d", &a, &b, &c);
    if (a <= b && a <= c) {
        printf("%d is the smallest.\\n", a);
    } else if (b <= a && b <= c) {
        printf("%d is the smallest.\\n", b);
    } else {
        printf("%d is the smallest.\\n", c);
    }
    return 0;
}`,
    lineByLineExplanation: [
      { line: 7, code: 'if (a <= b && a <= c)', explanationBn: 'a যদি b ও c উভয়ের চেয়ে ছোট বা সমান হয়।', tag: 'condition' },
    ],
    codeAnnotations: [
      { element: '<=', purpose: 'লেস দ্যান অর ইকুয়াল', whyUsed: 'ছোট সংখ্যা যাচাইয়ে', commonMistake: 'বৃহত্তমের শর্ত কপি করে চিহ্ন পরিবর্তন না করা' },
    ],
    sampleInput: '75 12 43',
    expectedOutput: '12 is the smallest.',
    dryRunTable: [
      { step: 1, variableValues: 'a=75, b=12, c=43', note: 'ইনপুট' },
      { step: 2, condition: '75 <= 12 is FALSE', note: 'পরের শর্ত' },
      { step: 3, condition: '12 <= 75 && 12 <= 43 is TRUE', output: '12 is the smallest.', note: 'প্রিন্ট' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: a, b, c ইনপুট নিই।',
      'ধাপ ৩: যদি a <= b এবং a <= c হয়, তবে a ক্ষুদ্রতম।',
      'ধাপ ৪: অন্যথায় b <= c হলে b ক্ষুদ্রতম; নতুবা c ক্ষুদ্রতম।',
      'ধাপ ৫: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT a, b, c' },
      { id: '3', type: 'decision', label: 'a<=b and a<=c?' },
      { id: '4', type: 'output', label: 'PRINT Smallest' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['চিহ্ন গোলমাল করে বড় সংখ্যা প্রিন্ট করা।'],
    challengingVariation: 'চারটি সংখ্যার মধ্যে ক্ষুদ্রতম সংখ্যাটি নির্ণয় করো।',
    memoryTrick: 'বৃহত্তমে গ্রেটার (>), ক্ষুদ্রতমে লেস (<)।',
  },
  {
    id: 14,
    num: 14,
    titleBn: '১৪. পরীক্ষায় পাস বা ফেল নির্ধারণ',
    titleEn: 'Determine Pass or Fail',
    category: 'Conditional',
    difficulty: 'Basic',
    syllabus: 'Common',
    boardQuestion: 'প্রাপ্ত নম্বর ইনপুট নিয়ে শিক্ষার্থী পাস করেছে নাকি ফেল করেছে তা যাচাইয়ের সি প্রোগ্রাম লিখো (পাস নম্বর ৩৩)।',
    conceptTested: 'বেসিক কন্ডিশনাল বাউন্ডারি টেস্টিং।',
    inputDesc: 'প্রাপ্ত নম্বর marks (যেমন: 45)',
    outputDesc: '"Passed" অথবা "Failed"',
    cCode: `#include <stdio.h>

int main() {
    int marks;
    printf("Enter marks (0-100): ");
    scanf("%d", &marks);
    if (marks >= 33) {
        printf("Result: PASSED!\\n");
    } else {
        printf("Result: FAILED.\\n");
    }
    return 0;
}`,
    lineByLineExplanation: [
      { line: 7, code: 'if (marks >= 33)', explanationBn: 'নম্বর ৩৩ বা তার বেশি হলে শিক্ষার্থী উত্তীর্ণ।', tag: 'condition' },
    ],
    codeAnnotations: [
      { element: '>=', purpose: 'সমান বা বড়', whyUsed: '৩৩ পেলেও যেন পাস দেখায়', commonMistake: 'শুধু > দিলে ৩৩ পাওয়া শিক্ষার্থী ফেল করবে!' },
    ],
    sampleInput: '33',
    expectedOutput: 'Result: PASSED!',
    dryRunTable: [
      { step: 1, variableValues: 'marks=33', note: 'ইনপুট' },
      { step: 2, condition: '33 >= 33 is TRUE', output: 'Result: PASSED!', note: 'পাস প্রিন্ট' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: marks ইনপুট নিই।',
      'ধাপ ৩: যদি marks >= 33 হয়, তবে "PASSED"; নতুবা "FAILED" প্রদর্শন করি।',
      'ধাপ ৪: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT marks' },
      { id: '3', type: 'decision', label: 'marks >= 33?' },
      { id: '4', type: 'output', label: 'PRINT Result' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['marks > 33 লিখলে ৩৩ পাওয়া ছাত্র ফেল দেখাবে! অবশ্যই >= দিতে হবে।'],
    challengingVariation: 'নম্বরটি বৈধ (০ থেকে ১০০ এর মাঝে) কিনা তা প্রথমে যাচাই করো।',
    memoryTrick: 'বাউন্ডারিতে সর্বদা সমান চিহ্ন (>=) রাখতে ভুলবেন না।',
  },
  {
    id: 15,
    num: 15,
    titleBn: '১৫. গ্রেডিং সিস্টেম (নম্বর অনুযায়ী লেটার গ্রেড A+, A, B...)',
    titleEn: 'Calculate Grade Based on Marks',
    category: 'Conditional',
    difficulty: 'Intermediate',
    syllabus: 'Common',
    boardQuestion: 'একজন শিক্ষার্থীর প্রাপ্ত নম্বর গ্রহণ করে জাতীয় শিক্ষাক্রম অনুযায়ী লেটার গ্রেড (A+, A, A-, B, C, D, F) প্রকাশের সি প্রোগ্রাম লিখো। [দিনাজপুর বোর্ড ২০১৭]',
    conceptTested: 'বহুস্তরীয় else-if ল্যাডার ও রেঞ্জ ভ্যালিডেশন।',
    inputDesc: 'প্রাপ্ত নম্বর marks (0-100)',
    outputDesc: 'লেটার গ্রেড',
    cCode: `#include <stdio.h>

int main() {
    int marks;
    printf("Enter student marks: ");
    scanf("%d", &marks);
    if (marks > 100 || marks < 0) {
        printf("Invalid marks! Enter between 0 and 100.\\n");
    } else if (marks >= 80) {
        printf("Grade: A+\\n");
    } else if (marks >= 70) {
        printf("Grade: A\\n");
    } else if (marks >= 60) {
        printf("Grade: A-\\n");
    } else if (marks >= 50) {
        printf("Grade: B\\n");
    } else if (marks >= 40) {
        printf("Grade: C\\n");
    } else if (marks >= 33) {
        printf("Grade: D\\n");
    } else {
        printf("Grade: F (Fail)\\n");
    }
    return 0;
}`,
    lineByLineExplanation: [
      { line: 7, code: 'if (marks > 100 || marks < 0)', explanationBn: 'ভুল ইনপুট ফিল্টার করার লজিক্যাল OR (||) শর্ত।', tag: 'condition' },
      { line: 9, code: '} else if (marks >= 80) {', explanationBn: '৮০ বা তদূর্ধ্ব হলে A+।', tag: 'condition' },
    ],
    codeAnnotations: [
      { element: '||', purpose: 'Logical OR', whyUsed: 'যেকোনো একটি শর্ত সত্য হলেই অবৈধ ইনপুট নির্দেশ করতে', commonMistake: '&& দিলে কোনো নম্বরই অবৈধ হবে না' },
    ],
    sampleInput: '74',
    expectedOutput: 'Grade: A',
    dryRunTable: [
      { step: 1, variableValues: 'marks=74', note: 'ইনপুট' },
      { step: 2, condition: '74>=80 is FALSE', note: 'পরবর্তী ধাপে যায়' },
      { step: 3, condition: '74>=70 is TRUE', output: 'Grade: A', note: 'প্রিন্ট হয়' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: marks ইনপুট নিই।',
      'ধাপ ৩: যদি marks >= 80 হয় তবে A+; নতুবা >= 70 হলে A; ... নতুবা >= 33 হলে D; অন্যথায় F প্রদর্শন করি।',
      'ধাপ ৪: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT marks' },
      { id: '3', type: 'decision', label: 'marks >= 80?' },
      { id: '4', type: 'output', label: 'PRINT Grade' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['ল্যাডারের ক্রম উল্টে দেওয়া (যেমন প্রথমে >= 33 লিখলে সবাই পাস হয়ে যাবে)।'],
    challengingVariation: 'switch-case স্টেটমেন্ট ব্যবহার করে গ্রেড নির্ণয় করো (marks / 10 দিয়ে)।',
    memoryTrick: 'গ্রেড ল্যাডারে বড় নম্বর (৮০) থেকে নামতে হয়, ছোট নম্বর থেকে নয়।',
    frequentlyAskedBoards: ['Dinajpur 2017', 'Rajshahi 2018'],
  },
  {
    id: 16,
    num: 16,
    titleBn: '১৬. একটি সাল লিপ ইয়ার (অধিবর্ষ) কিনা যাচাই',
    titleEn: 'Check Leap Year',
    category: 'Conditional',
    difficulty: 'Intermediate',
    syllabus: 'Common',
    boardQuestion: 'একটি সাল লিপ ইয়ার কিনা তা নির্ণয়ের সি প্রোগ্রাম লিখো। [চট্টগ্রাম বোর্ড ২০১৯, ঢাকা ২০১৬]',
    conceptTested: 'লজিক্যাল অ্যান্ড (&&) ও অর (||) এর সমন্বিত জটিল শর্ত।',
    inputDesc: 'একটি বছর year (যেমন: 2024)',
    outputDesc: '"Leap Year" অথবা "Not a Leap Year"',
    cCode: `#include <stdio.h>

int main() {
    int year;
    printf("Enter a year: ");
    scanf("%d", &year);
    if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0)) {
        printf("%d is a Leap Year.\\n", year);
    } else {
        printf("%d is NOT a Leap Year.\\n", year);
    }
    return 0;
}`,
    lineByLineExplanation: [
      { line: 7, code: 'if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0))', explanationBn: 'বছরটি ৪০০ দিয়ে নিঃশেষে বিভাজ্য অথবা (৪ দিয়ে বিভাজ্য কিন্তু ১০০ দিয়ে নয়)।', tag: 'condition' },
    ],
    codeAnnotations: [
      { element: '!=', purpose: 'নট ইকুয়াল (অসমান)', whyUsed: '১০০ দ্বারা নিঃশেষে বিভাজ্য না হওয়া নিশ্চিত করতে', commonMistake: '১০০ দিয়ে ভাগ হওয়ার শর্ত বাদ দেওয়া' },
    ],
    sampleInput: '2024',
    expectedOutput: '2024 is a Leap Year.',
    dryRunTable: [
      { step: 1, variableValues: 'year=2024', note: 'ইনপুট' },
      { step: 2, condition: '2024%400==0 (FALSE)', note: 'প্রথম অংশ মিথ্যা' },
      { step: 3, condition: '2024%4==0 (TRUE) && 2024%100!=0 (TRUE)', note: 'দ্বিতীয় অংশ সত্য' },
      { step: 4, output: '2024 is a Leap Year.', note: 'প্রিন্ট হলো' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: year ইনপুট নিই।',
      'ধাপ ৩: যদি (year % 400 == 0) অথবা (year % 4 == 0 এবং year % 100 != 0) হয়, তবে "Leap Year"; নতুবা "Not Leap Year" প্রদর্শন করি।',
      'ধাপ ৪: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT year' },
      { id: '3', type: 'decision', label: 'year%400==0 or (year%4==0 and year%100!=0)?' },
      { id: '4', type: 'output', label: 'PRINT result' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['শুধুমাত্র year % 4 == 0 লিখে দেওয়া। এতে ১৯০০ সাল লিপ ইয়ার দেখাবে, যা ভুল।'],
    challengingVariation: 'নেস্টেড if দিয়ে ব্র্যাকেটহীন লিপ ইয়ার কোড লেখো।',
    memoryTrick: '৪০০ এর জন্য সোজা পাস, নতুবা ৪ দিয়ে ভাগ কিন্তু ১০০ দিয়ে নয়।',
    frequentlyAskedBoards: ['Chittagong 2019', 'Dhaka 2016'],
  },
  {
    id: 17,
    num: 17,
    titleBn: '১৭. বিদ্যুৎ বিল বা ডিসকাউন্ট হিসাব',
    titleEn: 'Electricity Bill or Discount Calculation',
    category: 'Conditional',
    difficulty: 'Intermediate',
    syllabus: 'Common',
    boardQuestion: 'বিদ্যুৎ ইউনিটের ব্যবহারের ওপর ভিত্তি করে বিল নির্ধারণের সি প্রোগ্রাম লিখো (প্রথম ১০০ ইউনিট প্রতি ইউনিট ৫ টাকা, পরবর্তী ২০০ ইউনিট প্রতি ইউনিট ৭ টাকা, তার অতিরিক্ত ইউনিট ৯ টাকা)।',
    conceptTested: 'স্ল্যাব বা স্তরভিত্তিক বিলিং হিসাব।',
    inputDesc: 'ব্যবহৃত ইউনিট units',
    outputDesc: 'মোট বিল totalBill',
    cCode: `#include <stdio.h>

int main() {
    float units, bill;
    printf("Enter units consumed: ");
    scanf("%f", &units);
    if (units <= 100) {
        bill = units * 5.0;
    } else if (units <= 300) {
        bill = (100 * 5.0) + ((units - 100) * 7.0);
    } else {
        bill = (100 * 5.0) + (200 * 7.0) + ((units - 300) * 9.0);
    }
    printf("Total Electricity Bill = %.2f Taka\\n", bill);
    return 0;
}`,
    lineByLineExplanation: [
      { line: 9, code: 'bill = (100 * 5.0) + ((units - 100) * 7.0);', explanationBn: 'প্রথম ১০০ ইউনিটের পর অবশিষ্ট ইউনিটে ৭ টাকা হারে বিল।', tag: 'declaration' },
    ],
    codeAnnotations: [
      { element: 'units - 100', purpose: 'অতিরিক্ত ইউনিট বের করা', whyUsed: 'স্ল্যাবভিত্তিক সঠিক হিসাব রাখতে', commonMistake: 'পুরো ইউনিটকে ৭ দিয়ে গুণ করে দেওয়া' },
    ],
    sampleInput: '150',
    expectedOutput: 'Total Electricity Bill = 850.00 Taka',
    dryRunTable: [
      { step: 1, variableValues: 'units=150', note: 'ইনপুট' },
      { step: 2, condition: 'units <= 300 is TRUE', note: 'দ্বিতীয় স্ল্যাবে পড়ে' },
      { step: 3, variableValues: 'bill = 500 + (50 * 7) = 850', output: '850.00 Taka', note: 'বিল প্রস্তুত' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: units ইনপুট নিই।',
      'ধাপ ৩: স্ল্যাব অনুযায়ী বিল হিসাব করি।',
      'ধাপ ৪: bill প্রদর্শন করি।',
      'ধাপ ৫: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT units' },
      { id: '3', type: 'decision', label: 'units <= 100?' },
      { id: '4', type: 'output', label: 'PRINT bill' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['আগের স্ল্যাবের টাকা যোগ না করে সরাসরি পুরো ইউনিটের ওপর উচ্চ হার বসানো।'],
    challengingVariation: 'বিলের সাথে ১৫% ভ্যাট (VAT) এবং ৫০ টাকা মিটার চার্জ যুক্ত করো।',
    memoryTrick: 'স্ল্যাবের হিসাবে আগের কোটার টাকা ফিক্সড রেখে বাড়তি অংশের গুণ করতে হয়।',
  },

  // C. Loop-Based Programs (18-30)
  {
    id: 18,
    num: 18,
    titleBn: '১৮. ১ থেকে N পর্যন্ত সংখ্যা প্রদর্শন',
    titleEn: 'Print Numbers From 1 to N',
    category: 'Loop',
    difficulty: 'Basic',
    syllabus: 'Common',
    boardQuestion: '১ থেকে N পর্যন্ত ক্রমিক সংখ্যাগুলো স্ক্রিনে প্রদর্শনের জন্য একটি সি প্রোগ্রাম লিখো।',
    conceptTested: 'for লুপের প্রারম্ভিক মান, শর্ত ও ইনক্রিমেন্ট।',
    inputDesc: 'শেষ পদ N (যেমন: 5)',
    outputDesc: '1 2 3 4 5',
    cCode: `#include <stdio.h>

int main() {
    int n, i;
    printf("Enter N: ");
    scanf("%d", &n);
    for (i = 1; i <= n; i++) {
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`,
    lineByLineExplanation: [
      { line: 7, code: 'for (i = 1; i <= n; i++)', explanationBn: 'i = 1 থেকে শুরু; i <= n শর্ত সত্য থাকা পর্যন্ত চলবে; প্রতি ধাপে i এর মান ১ বাড়বে।', tag: 'loop' },
    ],
    codeAnnotations: [
      { element: 'i++', purpose: 'ইনক্রিমেন্ট', whyUsed: 'প্রতি আবর্তনে i এর মান ১ বৃদ্ধি করতে', commonMistake: 'i++ না লিখলে অসীম লুপে ফেঁসে যাবে' },
    ],
    sampleInput: '5',
    expectedOutput: '1 2 3 4 5 ',
    dryRunTable: [
      { step: 1, variableValues: 'i=1, n=5', condition: '1<=5 (T)', output: '1 ', note: 'প্রিন্ট' },
      { step: 2, variableValues: 'i=2, n=5', condition: '2<=5 (T)', output: '2 ', note: 'প্রিন্ট' },
      { step: 3, variableValues: 'i=5, n=5', condition: '5<=5 (T)', output: '5 ', note: 'প্রিন্ট' },
      { step: 4, variableValues: 'i=6, n=5', condition: '6<=5 (F)', note: 'লুপ সমাপ্ত' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: N ইনপুট নিই।',
      'ধাপ ৩: i = 1 নির্ধারণ করি।',
      'ধাপ ৪: যদি i <= N হয়, তবে i প্রদর্শন করি, i = i + 1 করি এবং ধাপ ৪ এ ফিরে যাই।',
      'ধাপ ৫: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT N' },
      { id: '3', type: 'process', label: 'i = 1' },
      { id: '4', type: 'decision', label: 'i <= N?' },
      { id: '5', type: 'output', label: 'PRINT i' },
      { id: '6', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['for লুপের প্যারেন্থেসিসের শেষে ভুল করে সেমিকোলন দেওয়া (for(...);)। এতে লুপ বডি একবারও ঘুরবে না!'],
    challengingVariation: 'একই প্রোগ্রাম while লুপ দিয়ে বাস্তবায়ন করো।',
    memoryTrick: 'লুপের মাথায় সেমিকোলন মানে লুপের গর্দান কাটা!',
  },
  {
    id: 19,
    num: 19,
    titleBn: '১৯. ১ থেকে N পর্যন্ত স্বাভাবিক সংখ্যার যোগফল',
    titleEn: 'Sum of Numbers From 1 to N',
    category: 'Loop',
    difficulty: 'Basic',
    syllabus: 'Common',
    boardQuestion: '১ + ২ + ৩ + ... + N ধারার যোগফল নির্ণয়ের জন্য অ্যালগরিদম, ফ্লোচার্ট ও সি প্রোগ্রাম লিখো। [ঢাকা বোর্ড ২০১৭, রাজশাহী ২০১৮]',
    conceptTested: 'অ্যাকুমুলেটর (সংগ্রাহক চলক sum) প্যাটার্ন।',
    inputDesc: 'N এর মান (যেমন: 10)',
    outputDesc: 'Sum = 55',
    cCode: `#include <stdio.h>

int main() {
    int n, i, sum = 0;
    printf("Enter N: ");
    scanf("%d", &n);
    for (i = 1; i <= n; i++) {
        sum = sum + i;
    }
    printf("Sum = %d\\n", sum);
    return 0;
}`,
    lineByLineExplanation: [
      { line: 4, code: 'int n, i, sum = 0;', explanationBn: 'sum এর প্রাথমিক মান অবশ্যই ০ ধরতে হবে যাতে গারবেজ ভ্যালু যুক্ত না হয়।', tag: 'declaration' },
      { line: 8, code: 'sum = sum + i;', explanationBn: 'বর্তমান i এর মান পূর্বের যোগফলের সাথে যুক্ত হচ্ছে।', tag: 'loop' },
    ],
    codeAnnotations: [
      { element: 'sum = 0', purpose: 'ইনিশিয়ালাইজেশন', whyUsed: 'যোগের নিরপেক্ষ উপাদান ০', commonMistake: 'sum = 0 না লিখলে উল্টাপাল্টা বড় মান আসবে' },
    ],
    sampleInput: '10',
    expectedOutput: 'Sum = 55',
    dryRunTable: [
      { step: 1, variableValues: 'i=1, sum=1', note: 'sum = 0 + 1' },
      { step: 2, variableValues: 'i=2, sum=3', note: 'sum = 1 + 2' },
      { step: 3, variableValues: 'i=3, sum=6', note: 'sum = 3 + 3' },
      { step: 4, variableValues: 'i=10, sum=55', output: 'Sum = 55', note: 'চূড়ান্ত যোগফল' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: N ইনপুট নিই।',
      'ধাপ ৩: sum = 0, i = 1 করি।',
      'ধাপ ৪: যতক্ষণ i <= N হয়: sum = sum + i এবং i = i + 1 করি।',
      'ধাপ ৫: sum প্রদর্শন করি।',
      'ধাপ ৬: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT N' },
      { id: '3', type: 'process', label: 'sum = 0, i = 1' },
      { id: '4', type: 'decision', label: 'i <= N?' },
      { id: '5', type: 'output', label: 'PRINT sum' },
      { id: '6', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['লুপের ভেতর printf দিয়ে বারবার যোগফল দেখানো।'],
    challengingVariation: 'লুপ ছাড়া গাণিতিক সূত্র n*(n+1)/2 দিয়ে সমাধান করো।',
    memoryTrick: 'যোগের পাত্র sum শুরুতে থাকবে শূন্য (sum = 0)।',
    frequentlyAskedBoards: ['Dhaka 2017', 'Rajshahi 2018', 'Sylhet 2019'],
  },
  {
    id: 20,
    num: 20,
    titleBn: '২০. যেকোনো সংখ্যার নামতা (Multiplication Table) তৈরি',
    titleEn: 'Multiplication Table of a Number',
    category: 'Loop',
    difficulty: 'Basic',
    syllabus: 'Common',
    boardQuestion: 'একটি সংখ্যা ইনপুট নিয়ে তার ১ থেকে ১০ পর্যন্ত গুণের নামতা প্রদর্শনের সি প্রোগ্রাম লিখো।',
    conceptTested: 'নির্দিষ্ট ১০ বার লুপ পুনরাবৃত্তি ও সুন্দর ফরম্যাট আউটপুট।',
    inputDesc: 'সংখ্যা n (যেমন: 5)',
    outputDesc: '5 x 1 = 5 থেকে 5 x 10 = 50',
    cCode: `#include <stdio.h>

int main() {
    int n, i;
    printf("Enter number for table: ");
    scanf("%d", &n);
    for (i = 1; i <= 10; i++) {
        printf("%d x %d = %d\\n", n, i, n * i);
    }
    return 0;
}`,
    lineByLineExplanation: [
      { line: 8, code: 'printf("%d x %d = %d\\n", n, i, n * i);', explanationBn: 'n, গুণক i এবং তাদের গুণফল সারিবদ্ধভাবে প্রিন্ট করে।', tag: 'output' },
    ],
    codeAnnotations: [
      { element: 'n * i', purpose: 'প্রতি ধাপের গুণফল', whyUsed: 'অতিরিক্ত চলক ছাড়া সরাসরি মান প্রদর্শনে', commonMistake: 'i <= 10 এর জায়গায় i < 10 দেওয়া' },
    ],
    sampleInput: '5',
    expectedOutput: '5 x 1 = 5\n5 x 2 = 10\n...\n5 x 10 = 50',
    dryRunTable: [
      { step: 1, variableValues: 'n=5, i=1', output: '5 x 1 = 5', note: 'প্রথম লাইন' },
      { step: 2, variableValues: 'n=5, i=2', output: '5 x 2 = 10', note: 'দ্বিতীয় লাইন' },
      { step: 3, variableValues: 'n=5, i=10', output: '5 x 10 = 50', note: 'দশম লাইন' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: n ইনপুট নিই।',
      'ধাপ ৩: i = 1 থেকে 10 পর্যন্ত n * i প্রদর্শন করি।',
      'ধাপ ৪: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT n' },
      { id: '3', type: 'process', label: 'i = 1' },
      { id: '4', type: 'output', label: 'PRINT n x i = n*i' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['লুপ ১ থেকে শুরু না করে ০ থেকে শুরু করা।'],
    challengingVariation: '১ থেকে ১০ পর্যন্ত সকল সংখ্যার নামতা নেস্টেড লুপ দিয়ে প্রিন্ট করো।',
    memoryTrick: 'নামতা মানে ১ থেকে ১০ পর্যন্ত গুণকের পরিভ্রমণ।',
  },
  {
    id: 21,
    num: 21,
    titleBn: '২১. একটি সংখ্যার ফ্যাক্টরিয়াল (N!) নির্ণয়',
    titleEn: 'Calculate Factorial of a Number',
    category: 'Loop',
    difficulty: 'Intermediate',
    syllabus: 'Common',
    boardQuestion: 'যেকোনো ধনাত্মক সংখ্যার ফ্যাক্টরিয়াল (N!) নির্ণয়ের অ্যালগরিদম ও সি প্রোগ্রাম তৈরি করো। [যশোর বোর্ড ২০১৭, চট্টগ্রাম ২০১৮]',
    conceptTested: 'সংগ্রাহক গুণফল চলক (fact = 1) এবং ধারাবাহিক গুণ।',
    inputDesc: 'সংখ্যা n (যেমন: 5)',
    outputDesc: 'Factorial = 120',
    cCode: `#include <stdio.h>

int main() {
    int n, i;
    long long fact = 1;
    printf("Enter a positive integer: ");
    scanf("%d", &n);
    if (n < 0) {
        printf("Factorial of negative numbers does not exist!\\n");
    } else {
        for (i = 1; i <= n; i++) {
            fact = fact * i;
        }
        printf("Factorial of %d = %lld\\n", n, fact);
    }
    return 0;
}`,
    lineByLineExplanation: [
      { line: 5, code: 'long long fact = 1;', explanationBn: 'ফ্যাক্টরিয়াল মান খুব দ্রুত বৃদ্ধি পায় বলে বড় সংখ্যা ধারণের জন্য long long ব্যবহার করা হয়েছে। প্রাথমিক মান ১।', tag: 'declaration' },
      { line: 12, code: 'fact = fact * i;', explanationBn: 'ধারাবাহিক গুণন সম্পন্ন হচ্ছে।', tag: 'loop' },
    ],
    codeAnnotations: [
      { element: 'fact = 1', purpose: 'প্রাথমিক মান', whyUsed: 'গুণের নিরপেক্ষ উপাদান ১', commonMistake: 'fact = 0 দিলে পুরো ফলাফল ০ হয়ে যাবে!' },
      { element: '%lld', purpose: 'ফরম্যাট স্পেসিফায়ার', whyUsed: 'long long টাইপ মান প্রদর্শনে', commonMistake: '%d ব্যবহার করলে ওভারফ্লো হবে' },
    ],
    sampleInput: '5',
    expectedOutput: 'Factorial of 5 = 120',
    dryRunTable: [
      { step: 1, variableValues: 'i=1, fact=1', note: 'fact = 1 * 1' },
      { step: 2, variableValues: 'i=2, fact=2', note: 'fact = 1 * 2' },
      { step: 3, variableValues: 'i=3, fact=6', note: 'fact = 2 * 3' },
      { step: 4, variableValues: 'i=4, fact=24', note: 'fact = 6 * 4' },
      { step: 5, variableValues: 'i=5, fact=120', output: 'Fact = 120', note: 'fact = 24 * 5' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: n ইনপুট নিই।',
      'ধাপ ৩: fact = 1, i = 1 করি।',
      'ধাপ ৪: যতক্ষণ i <= n: fact = fact * i এবং i = i + 1 করি।',
      'ধাপ ৫: fact প্রদর্শন করি।',
      'ধাপ ৬: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT n' },
      { id: '3', type: 'process', label: 'fact = 1, i = 1' },
      { id: '4', type: 'decision', label: 'i <= n?' },
      { id: '5', type: 'output', label: 'PRINT fact' },
      { id: '6', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['fact = 0 ধরা যার ফলে ০ আসবে।', 'ঋণাত্মক সংখ্যার ক্ষেত্রে ফ্যাক্টরিয়াল না থাকা বিবেচনা না করা।'],
    challengingVariation: 'রিকার্শন (Recursion) ব্যবহার করে ফ্যাক্টরিয়াল ফাংশন লিখো।',
    memoryTrick: 'যোগের বেলায় শূন্য (০), গুণের বেলায় এক (১)।',
    frequentlyAskedBoards: ['Jessore 2017', 'Chittagong 2018'],
  },
  {
    id: 22,
    num: 22,
    titleBn: '২২. সমান্তর বা গুণোত্তর ধারা তৈরি (Generate Series)',
    titleEn: 'Generate Arithmetic or Geometric Series',
    category: 'Loop',
    difficulty: 'Basic',
    syllabus: 'Common',
    boardQuestion: '২, ৪, ৬, ৮, ... ধারার N-তম পদ পর্যন্ত প্রদর্শনের সি প্রোগ্রাম লিখো।',
    conceptTested: 'লুপের স্টেপ সাইজ বা ইনক্রিমেন্ট মান পরিবর্তন (i += 2)।',
    inputDesc: 'N পদ সংখ্যা',
    outputDesc: '2 4 6 8 ...',
    cCode: `#include <stdio.h>

int main() {
    int n, i;
    printf("Enter last value N: ");
    scanf("%d", &n);
    for (i = 2; i <= n; i += 2) {
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`,
    lineByLineExplanation: [
      { line: 7, code: 'for (i = 2; i <= n; i += 2)', explanationBn: 'i = 2 থেকে শুরু হয়ে প্রতি ধাপে ২ করে বাড়ছে।', tag: 'loop' },
    ],
    codeAnnotations: [
      { element: 'i += 2', purpose: '২ করে বৃদ্ধি', whyUsed: 'জোড় সংখ্যার ধারা বজায় রাখতে', commonMistake: 'i + 2 লিখে মান অ্যাসাইন না করা' },
    ],
    sampleInput: '10',
    expectedOutput: '2 4 6 8 10 ',
    dryRunTable: [
      { step: 1, variableValues: 'i=2', output: '2 ', note: 'প্রথম পদ' },
      { step: 2, variableValues: 'i=4', output: '4 ', note: 'দ্বিতীয় পদ' },
      { step: 3, variableValues: 'i=10', output: '10 ', note: 'শেষ পদ' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: N ইনপুট নিই।',
      'ধাপ ৩: i = 2 থেকে N পর্যন্ত i = i + 2 আকারে প্রদর্শন করি।',
      'ধাপ ৪: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT N' },
      { id: '3', type: 'process', label: 'i = 2' },
      { id: '4', type: 'output', label: 'PRINT i' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['i + 2 লেখা (অবশ্যই i = i + 2 বা i += 2 লিখতে হবে)।'],
    challengingVariation: '১, ৩, ৯, ২৭, ... ৩ গুণ করে বাড়া গুণোত্তর ধারা তৈরি করো।',
    memoryTrick: 'ধারার ব্যবধান যত, লুপের আপডেটে যোগ হবে তত।',
  },
  {
    id: 23,
    num: 23,
    titleBn: '২৩. বর্গের ধারার যোগফল (১² + ২² + ৩² + ... + N²)',
    titleEn: 'Sum of Square Series',
    category: 'Loop',
    difficulty: 'Intermediate',
    syllabus: 'Common',
    boardQuestion: '১² + ২² + ৩² + ... + N² ধারার যোগফল নির্ণয়ের অ্যালগরিদম ও সি প্রোগ্রাম লিখো। [বরিশাল বোর্ড ২০১৬]',
    conceptTested: 'লুপের ভেতর বর্গের মান গুণ করে অ্যাকুমুলেশন।',
    inputDesc: 'N এর মান',
    outputDesc: 'বর্গের ধারার মোট যোগফল',
    cCode: `#include <stdio.h>

int main() {
    int n, i;
    long sum = 0;
    printf("Enter N: ");
    scanf("%d", &n);
    for (i = 1; i <= n; i++) {
        sum = sum + (i * i);
    }
    printf("Sum of squares = %ld\\n", sum);
    return 0;
}`,
    lineByLineExplanation: [
      { line: 8, code: 'sum = sum + (i * i);', explanationBn: 'প্রতি পদের বর্গ (i * i) যোগফলে যুক্ত হচ্ছে।', tag: 'loop' },
    ],
    codeAnnotations: [
      { element: 'i * i', purpose: 'বর্গ নির্ণয়', whyUsed: 'i^2 সি ভাষায় কাজ করে না তাই', commonMistake: 'i^2 লিখে ফেলা যা বিটওয়াইজ XOR করে' },
    ],
    sampleInput: '3',
    expectedOutput: 'Sum of squares = 14',
    dryRunTable: [
      { step: 1, variableValues: 'i=1, sum=1', note: '1² = 1' },
      { step: 2, variableValues: 'i=2, sum=5', note: '1 + 2² = 5' },
      { step: 3, variableValues: 'i=3, sum=14', output: 'Sum = 14', note: '5 + 3² = 14' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: N ইনপুট নিই।',
      'ধাপ ৩: sum = 0, i = 1 করি।',
      'ধাপ ৪: যতক্ষণ i <= N: sum = sum + (i * i), i = i + 1 করি।',
      'ধাপ ৫: sum প্রদর্শন করি।',
      'ধাপ ৬: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT N' },
      { id: '3', type: 'process', label: 'sum=0, i=1' },
      { id: '4', type: 'decision', label: 'i <= N?' },
      { id: '5', type: 'output', label: 'PRINT sum' },
      { id: '6', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['সি তে i^2 লেখা। সি ভাষায় ক্যারট (^) চিহ্নের অর্থ এক্সক্লুসিভ অর (XOR)!'],
    challengingVariation: '১³ + ২³ + ৩³ + ... + N³ ঘনের ধারার যোগফল নির্ণয় করো।',
    memoryTrick: 'বর্গ চাইলে (i * i), ঘন চাইলে (i * i * i)।',
    frequentlyAskedBoards: ['Barisal Board 2016'],
  },
  {
    id: 24,
    num: 24,
    titleBn: '২৪. একটি সংখ্যার মোট অঙ্ক (Digits) সংখ্যা গণনা',
    titleEn: 'Count Digits in an Integer',
    category: 'Loop',
    difficulty: 'Intermediate',
    syllabus: 'Common',
    boardQuestion: 'একটি পূর্ণসংখ্যা ইনপুট নিয়ে তাতে কয়টি ডিজিট বা অঙ্ক আছে তা গণনার সি প্রোগ্রাম লিখো।',
    conceptTested: 'while লুপ ও ১০ দিয়ে ইন্টিজার ডিভিশন (n = n / 10)।',
    inputDesc: 'একটি পূর্ণসংখ্যা n (যেমন: 4582)',
    outputDesc: 'মোট অঙ্ক সংখ্যা (যেমন: 4)',
    cCode: `#include <stdio.h>

int main() {
    long long n;
    int count = 0;
    printf("Enter an integer: ");
    scanf("%lld", &n);
    if (n == 0) {
        count = 1;
    } else {
        while (n != 0) {
            n = n / 10;
            count++;
        }
    }
    printf("Total digits: %d\\n", count);
    return 0;
}`,
    lineByLineExplanation: [
      { line: 11, code: 'n = n / 10;', explanationBn: '১০ দিয়ে ভাগ করলে ডানদিকের একটি অঙ্ক বাদ পড়ে যায়।', tag: 'loop' },
      { line: 12, code: 'count++;', explanationBn: 'অঙ্কের সংখ্যা ১ করে বৃদ্ধি পায়।', tag: 'loop' },
    ],
    codeAnnotations: [
      { element: 'n / 10', purpose: 'শেষ ডিজিট অপসারণ', whyUsed: 'অঙ্কগুলো এক এক করে কমাতে', commonMistake: 'দশমিক ভাগ বিবেচনা করা' },
    ],
    sampleInput: '4582',
    expectedOutput: 'Total digits: 4',
    dryRunTable: [
      { step: 1, variableValues: 'n=4582, count=0', note: 'শুরু' },
      { step: 2, variableValues: 'n=458, count=1', note: 'প্রথম ভাগ' },
      { step: 3, variableValues: 'n=45, count=2', note: 'দ্বিতীয় ভাগ' },
      { step: 4, variableValues: 'n=4, count=3', note: 'তৃতীয় ভাগ' },
      { step: 5, variableValues: 'n=0, count=4', output: '4', note: 'n==0 হয়ে লুপ শেষ' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: n ইনপুট নিই। count = 0 করি।',
      'ধাপ ৩: যদি n == 0 হয়, count = 1 করি।',
      'ধাপ ৪: যতক্ষণ n != 0 হয়: n = n / 10 এবং count = count + 1 করি।',
      'ধাপ ৫: count প্রদর্শন করি।',
      'ধাপ ৬: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT n' },
      { id: '3', type: 'decision', label: 'n != 0?' },
      { id: '4', type: 'process', label: 'n = n/10, count++' },
      { id: '5', type: 'output', label: 'PRINT count' },
      { id: '6', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['n = 0 হলে গণনা ১ না ধরা।'],
    challengingVariation: 'সংখ্যাটিতে কয়টি জোড় অঙ্ক ও কয়টি বিজোড় অঙ্ক আছে তা আলাদাভাবে গণনা করো।',
    memoryTrick: '১০ দিয়ে ভাগ মানে ডানদিকের একটা অঙ্ক হাওয়া!',
  },
  {
    id: 25,
    num: 25,
    titleBn: '২৫. একটি সংখ্যাকে উল্টানো (Reverse a Number)',
    titleEn: 'Reverse a Number',
    category: 'Loop',
    difficulty: 'Intermediate',
    syllabus: 'Common',
    boardQuestion: 'একটি ধনাত্মক পূর্ণসংখ্যাকে উল্টে (Reverse) প্রদর্শনের সি প্রোগ্রাম তৈরি করো। [দিনাজপুর বোর্ড ২০১৮]',
    conceptTested: 'মডুলাস (%) দিয়ে শেষ অঙ্ক সংগ্রহ ও rev = rev * 10 + rem সূত্র।',
    inputDesc: 'সংখ্যা n (যেমন: 1234)',
    outputDesc: 'বিপরীত সংখ্যা (যেমন: 4321)',
    cCode: `#include <stdio.h>

int main() {
    int n, rev = 0, rem;
    printf("Enter an integer: ");
    scanf("%d", &n);
    while (n != 0) {
        rem = n % 10;
        rev = rev * 10 + rem;
        n = n / 10;
    }
    printf("Reversed Number = %d\\n", rev);
    return 0;
}`,
    lineByLineExplanation: [
      { line: 7, code: 'rem = n % 10;', explanationBn: 'n এর শেষ অঙ্কটিকে ভাগশেষ হিসেবে আলাদা করা।', tag: 'loop' },
      { line: 8, code: 'rev = rev * 10 + rem;', explanationBn: 'পূর্বের মানকে ১০ দিয়ে গুণ করে নতুন অঙ্ককে এককের ঘরে বসানো।', tag: 'loop' },
      { line: 9, code: 'n = n / 10;', explanationBn: 'মূল সংখ্যা থেকে শেষ অঙ্কটি কেটে ছোট করা।', tag: 'loop' },
    ],
    codeAnnotations: [
      { element: 'rev * 10 + rem', purpose: 'উল্টানো সংখ্যা গঠনের সূত্র', whyUsed: 'স্থানিক মান দশগুণ করে নতুন অঙ্ক জোড়া লাগাতে', commonMistake: 'rev * 10 না করে rev + rem লিখে ফেলা' },
    ],
    sampleInput: '1234',
    expectedOutput: 'Reversed Number = 4321',
    dryRunTable: [
      { step: 1, variableValues: 'n=1234, rem=4, rev=4', note: 'rev = 0*10 + 4' },
      { step: 2, variableValues: 'n=123, rem=3, rev=43', note: 'rev = 4*10 + 3' },
      { step: 3, variableValues: 'n=12, rem=2, rev=432', note: 'rev = 43*10 + 2' },
      { step: 4, variableValues: 'n=1, rem=1, rev=4321', output: '4321', note: 'rev = 432*10 + 1' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: n ইনপুট নিই। rev = 0 করি।',
      'ধাপ ৩: যতক্ষণ n != 0 হয়: rem = n % 10, rev = rev * 10 + rem, n = n / 10 করি।',
      'ধাপ ৪: rev প্রদর্শন করি।',
      'ধাপ ৫: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT n' },
      { id: '3', type: 'decision', label: 'n != 0?' },
      { id: '4', type: 'output', label: 'PRINT rev' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['rev = 0 শুরু না করা।'],
    challengingVariation: 'সংখ্যাটির আগের ও পরের মান সমান কিনা তা দিয়ে প্যালিনড্রোম পরীক্ষা।',
    memoryTrick: 'ভাগশেষে ডিজিট নাও, গুণ ১০ করে জুড়ে দাও!',
    frequentlyAskedBoards: ['Dinajpur 2018'],
  },
  {
    id: 26,
    num: 26,
    titleBn: '২৬. একটি সংখ্যার অঙ্কগুলোর যোগফল (Sum of Digits)',
    titleEn: 'Sum of Digits of a Number',
    category: 'Loop',
    difficulty: 'Intermediate',
    syllabus: 'Common',
    boardQuestion: 'একটি সংখ্যার প্রতিটি অঙ্কের যোগফল বের করার জন্য সি প্রোগ্রাম লিখো (যেমন ৫২৩ = ৫+২+৩ = ১০)।',
    conceptTested: 'ডিজিট এক্সট্রাকশন ও যোগফল অ্যাকুমুলেশন।',
    inputDesc: 'সংখ্যা n (যেমন: 523)',
    outputDesc: 'অঙ্কগুলোর যোগফল (যেমন: 10)',
    cCode: `#include <stdio.h>

int main() {
    int n, sum = 0, rem;
    printf("Enter an integer: ");
    scanf("%d", &n);
    while (n != 0) {
        rem = n % 10;
        sum = sum + rem;
        n = n / 10;
    }
    printf("Sum of digits = %d\\n", sum);
    return 0;
}`,
    lineByLineExplanation: [
      { line: 8, code: 'sum = sum + rem;', explanationBn: 'প্রতি ধাপে প্রাপ্ত শেষ অঙ্কটিকে মোট যোগফলের সাথে যুক্ত করা হচ্ছে।', tag: 'loop' },
    ],
    codeAnnotations: [
      { element: 'sum + rem', purpose: 'ডিজিট যোগ', whyUsed: 'অঙ্কের সমষ্টি পেতে', commonMistake: 'sum + n লিখে ফেলা' },
    ],
    sampleInput: '523',
    expectedOutput: 'Sum of digits = 10',
    dryRunTable: [
      { step: 1, variableValues: 'n=523, rem=3, sum=3', note: '৩ যোগ' },
      { step: 2, variableValues: 'n=52, rem=2, sum=5', note: '২ যোগ' },
      { step: 3, variableValues: 'n=5, rem=5, sum=10', output: '10', note: '৫ যোগ' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: n ইনপুট নিই। sum = 0 করি।',
      'ধাপ ৩: যতক্ষণ n != 0 হয়: rem = n % 10, sum = sum + rem, n = n / 10 করি।',
      'ধাপ ৪: sum প্রদর্শন করি।',
      'ধাপ ৫: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT n' },
      { id: '3', type: 'decision', label: 'n != 0?' },
      { id: '4', type: 'output', label: 'PRINT sum' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['ঋণাত্মক সংখ্যা হলে মডুলাস ঋণাত্মক আসতে পারে, তা পজিটিভ না করা।'],
    challengingVariation: 'ডিজিটগুলোর গুণফল (Product of Digits) নির্ণয় করো।',
    memoryTrick: 'ভাগশেষ নাও, যোগে বসাও, ১০ দিয়ে ভাগ করে ডিজিট কমাও।',
  },
  {
    id: 27,
    num: 27,
    titleBn: '২৭. সংখ্যাটি মৌলিক (Prime) কিনা যাচাই',
    titleEn: 'Check Prime Number',
    category: 'Loop',
    difficulty: 'Advanced',
    syllabus: 'Common',
    boardQuestion: 'একটি ধনাত্মক পূর্ণসংখ্যা ইনপুট নিয়ে তা মৌলিক নাকি যৌগিক সংখ্যা তা যাচাইয়ের সি প্রোগ্রাম রচনা করো। [কুমিল্লা বোর্ড ২০১৯, রাজশাহী ২০১৭]',
    conceptTested: 'ফ্ল্যাগ ভেরিয়েবল (isPrime), লুপ ব্রেক এবং অপটিমাইজড সীমানা (i <= n/2)।',
    inputDesc: 'পূর্ণসংখ্যা n (যেমন: 29)',
    outputDesc: '"Prime Number" অথবা "Not a Prime Number"',
    cCode: `#include <stdio.h>

int main() {
    int n, i, isPrime = 1;
    printf("Enter a positive integer: ");
    scanf("%d", &n);
    if (n <= 1) {
        isPrime = 0;
    } else {
        for (i = 2; i <= n / 2; i++) {
            if (n % i == 0) {
                isPrime = 0;
                break;
            }
        }
    }
    if (isPrime == 1) {
        printf("%d is a Prime Number.\\n", n);
    } else {
        printf("%d is NOT a Prime Number.\\n", n);
    }
    return 0;
}`,
    lineByLineExplanation: [
      { line: 4, code: 'int n, i, isPrime = 1;', explanationBn: 'isPrime হলো একটি ফ্ল্যাগ চলক; ১ মানে মৌলিক, ০ মানে যৌগিক।', tag: 'declaration' },
      { line: 7, code: 'if (n <= 1) isPrime = 0;', explanationBn: '০ এবং ১ মৌলিক সংখ্যা নয়।', tag: 'condition' },
      { line: 11, code: 'if (n % i == 0) { isPrime = 0; break; }', explanationBn: '২ থেকে n/2 এর মধ্যে কোনো সংখ্যা দিয়ে ভাগ মিললে সঙ্গে সঙ্গে break দিয়ে লুপ থামানো।', tag: 'loop' },
    ],
    codeAnnotations: [
      { element: 'break;', purpose: 'লুপ থেকে প্রস্থান', whyUsed: 'বিভাজ্য পেয়ে গেলে অহেতুক লুপ চালানো থামাতে', commonMistake: 'break না দিয়ে সময় অপচয় করা' },
      { element: 'isPrime', purpose: 'ফ্ল্যাগ বা স্টেট চলক', whyUsed: 'সিদ্ধান্তটি মেমরিতে ধরে রাখতে', commonMistake: 'লুপের ভেতরেই printf দিয়ে ফেলা' },
    ],
    sampleInput: '29',
    expectedOutput: '29 is a Prime Number.',
    dryRunTable: [
      { step: 1, variableValues: 'n=29, isPrime=1', note: 'শুরু' },
      { step: 2, condition: 'i=2 to 14, 29%i == 0 কোনোটিতেই সত্য নয়', note: 'ভাগ মেলেনি' },
      { step: 3, output: '29 is a Prime Number.', note: 'মৌলিক প্রমাণিত' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: n ইনপুট নিই। isPrime = 1 করি।',
      'ধাপ ৩: যদি n <= 1 হয়, isPrime = 0 করি।',
      'ধাপ ৪: i = 2 থেকে n/2 পর্যন্ত: যদি n % i == 0 হয়, isPrime = 0 করে লুপ থেকে বের হই।',
      'ধাপ ৫: isPrime == 1 হলে "Prime", অন্যথায় "Not Prime" প্রদর্শন করি।',
      'ধাপ ৬: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT n' },
      { id: '3', type: 'decision', label: 'n <= 1?' },
      { id: '4', type: 'decision', label: 'n % i == 0?' },
      { id: '5', type: 'output', label: 'PRINT result' },
      { id: '6', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['১ কে মৌলিক ধরে নেওয়া। ১ মৌলিক সংখ্যা নয়!', 'লুপের ভেতরে printf দিলে প্রতি ধাপে প্রিন্ট হতে থাকবে।'],
    challengingVariation: 'sqrt(n) পর্যন্ত লুপ চালিয়ে আরো দ্রুত মৌলিক সংখ্যা যাচাই করো।',
    memoryTrick: 'ভাগ মিললেই ফ্ল্যাগ জিরো (০) ও ব্রেক, ভাগ না মিললে মৌলিক (১)।',
    frequentlyAskedBoards: ['Comilla 2019', 'Rajshahi 2017', 'Dhaka 2015'],
  },
  {
    id: 28,
    num: 28,
    titleBn: '২৮. একটি সীমার মধ্যে মৌলিক সংখ্যাসমূহ প্রদর্শন',
    titleEn: 'Display Prime Numbers Within a Range',
    category: 'Loop',
    difficulty: 'Advanced',
    syllabus: 'Common',
    boardQuestion: '১ থেকে ৫০ এর মধ্যবর্তী সকল মৌলিক সংখ্যা প্রদর্শনের সি প্রোগ্রাম লিখো।',
    conceptTested: 'নেস্টেড লুপ (লুপের ভেতর আরেকটি লুপ)।',
    inputDesc: 'নিম্নসীমা low ও উচ্চসীমা high (যেমন: 1 ও 20)',
    outputDesc: '2 3 5 7 11 13 17 19',
    cCode: `#include <stdio.h>

int main() {
    int low, high, n, i, isPrime;
    printf("Enter lower and upper range: ");
    scanf("%d %d", &low, &high);
    printf("Prime numbers between %d and %d: ", low, high);
    for (n = low; n <= high; n++) {
        if (n <= 1) continue;
        isPrime = 1;
        for (i = 2; i <= n / 2; i++) {
            if (n % i == 0) {
                isPrime = 0;
                break;
            }
        }
        if (isPrime == 1) {
            printf("%d ", n);
        }
    }
    printf("\\n");
    return 0;
}`,
    lineByLineExplanation: [
      { line: 9, code: 'if (n <= 1) continue;', explanationBn: 'n এর মান ১ বা তার কম হলে পরবর্তী সংখ্যায় চলে যাও (continue)।', tag: 'loop' },
    ],
    codeAnnotations: [
      { element: 'continue;', purpose: 'স্কিপ স্টেটমেন্ট', whyUsed: 'অপ্রয়োজনীয় ১ বাদ দিয়ে পরের সংখ্যায় যেতে', commonMistake: 'break দিলে সম্পূর্ণ প্রোগ্রাম বন্ধ হয়ে যাবে' },
    ],
    sampleInput: '1 20',
    expectedOutput: 'Prime numbers between 1 and 20: 2 3 5 7 11 13 17 19 ',
    dryRunTable: [
      { step: 1, variableValues: 'n=2', output: '2 ', note: 'মৌলিক প্রিন্ট' },
      { step: 2, variableValues: 'n=3', output: '3 ', note: 'মৌলিক প্রিন্ট' },
      { step: 3, variableValues: 'n=4', note: '৪ যৌগিক, বাদ' },
      { step: 4, variableValues: 'n=5', output: '5 ', note: 'মৌলিক প্রিন্ট' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: low এবং high ইনপুট নিই।',
      'ধাপ ৩: n = low থেকে high পর্যন্ত প্রতিটি সংখ্যার মৌলিকত্ব পরীক্ষা করি এবং মৌলিক হলে প্রদর্শন করি।',
      'ধাপ ৪: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT low, high' },
      { id: '3', type: 'process', label: 'nested loop for primes' },
      { id: '4', type: 'output', label: 'PRINT primes' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['continue এর বদলে break লিখে পুরো লুপ ভেঙে ফেলা।'],
    challengingVariation: 'একটি সীমার মধ্যে মোট কয়টি মৌলিক সংখ্যা আছে তার কাউন্ট বের করো।',
    memoryTrick: 'বাইরের লুপ সংখ্যা বাড়ায়, ভেতরের লুপ মৌলিকত্ব যাচাই করে।',
  },
  {
    id: 29,
    num: 29,
    titleBn: '২৯. ফিবোনাচ্চি ধারা তৈরি (০, ১, ১, ২, ৩, ৫, ৮...)',
    titleEn: 'Generate Fibonacci Sequence',
    category: 'Loop',
    difficulty: 'Intermediate',
    syllabus: 'Common',
    boardQuestion: 'প্রথম N সংখ্যক পদের ফিবোনাচ্চি ধারা প্রদর্শনের সি প্রোগ্রাম লিখো। [সিলেট বোর্ড ২০১৯]',
    conceptTested: 'পূর্ববর্তী দুটি পদের যোগফল দিয়ে পরবর্তী পদ তৈরির অ্যালগরিদম।',
    inputDesc: 'পদ সংখ্যা N (যেমন: 7)',
    outputDesc: '0 1 1 2 3 5 8',
    cCode: `#include <stdio.h>

int main() {
    int n, i;
    long long t1 = 0, t2 = 1, nextTerm;
    printf("Enter number of terms: ");
    scanf("%d", &n);
    printf("Fibonacci Series: ");
    for (i = 1; i <= n; i++) {
        printf("%lld ", t1);
        nextTerm = t1 + t2;
        t1 = t2;
        t2 = nextTerm;
    }
    printf("\\n");
    return 0;
}`,
    lineByLineExplanation: [
      { line: 5, code: 'long long t1 = 0, t2 = 1, nextTerm;', explanationBn: 'ফিবোনাচ্চির প্রথম দুই পদ ০ এবং ১।', tag: 'declaration' },
      { line: 11, code: 'nextTerm = t1 + t2;', explanationBn: 'পরের পদ = পূর্ববর্তী দুই পদের যোগফল।', tag: 'loop' },
      { line: 12, code: 't1 = t2; t2 = nextTerm;', explanationBn: 'পদ দুটিকে একধাপ সামনে এগিয়ে নেওয়া।', tag: 'loop' },
    ],
    codeAnnotations: [
      { element: 't1 = t2; t2 = nextTerm;', purpose: 'পদ স্থানান্তর', whyUsed: 'পরবর্তী চক্রের হিসাবের জন্য', commonMistake: 'ক্রম উল্টে দেওয়া' },
    ],
    sampleInput: '7',
    expectedOutput: 'Fibonacci Series: 0 1 1 2 3 5 8 ',
    dryRunTable: [
      { step: 1, variableValues: 't1=0, t2=1', output: '0 ', note: '১ম পদ' },
      { step: 2, variableValues: 't1=1, t2=1', output: '1 ', note: '২য় পদ' },
      { step: 3, variableValues: 't1=1, t2=2', output: '1 ', note: '৩য় পদ' },
      { step: 4, variableValues: 't1=2, t2=3', output: '2 ', note: '৪র্থ পদ' },
      { step: 5, variableValues: 't1=3, t2=5', output: '3 ', note: '৫ম পদ' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: পদ সংখ্যা n ইনপুট নিই। t1 = 0, t2 = 1 করি।',
      'ধাপ ৩: i = 1 থেকে n পর্যন্ত: t1 প্রদর্শন করি, next = t1 + t2, t1 = t2, t2 = next করি।',
      'ধাপ ৪: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT n' },
      { id: '3', type: 'process', label: 't1 = 0, t2 = 1' },
      { id: '4', type: 'output', label: 'PRINT t1' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['t1 ও t2 অদলবদলের ক্রম ভুল করা।'],
    challengingVariation: 'ধারার যোগফল বের করো।',
    memoryTrick: 'আগের দুইজন যোগ হয়ে পরেরজন জন্ম নেয়।',
    frequentlyAskedBoards: ['Sylhet Board 2019'],
  },
  {
    id: 30,
    num: 30,
    titleBn: '৩০. সংখ্যাটি প্যালিনড্রোম (Palindrome) কিনা পরীক্ষা',
    titleEn: 'Check Palindrome Number',
    category: 'Loop',
    difficulty: 'Intermediate',
    syllabus: 'Common',
    boardQuestion: 'একটি সংখ্যা ইনপুট নিয়ে তা প্যালিনড্রোম কিনা তা যাচাইয়ের সি প্রোগ্রাম লিখো (যেমন: ১২১ উল্টালেও ১২১)। [ঢাকা বোর্ড ২০১৮]',
    conceptTested: 'সংখ্যার মূল মান সংরক্ষণ (temp = n) ও উল্টানো মানের তুলনা।',
    inputDesc: 'সংখ্যা n (যেমন: 121)',
    outputDesc: '"Palindrome" অথবা "Not a Palindrome"',
    cCode: `#include <stdio.h>

int main() {
    int n, original, rev = 0, rem;
    printf("Enter an integer: ");
    scanf("%d", &n);
    original = n;
    while (n > 0) {
        rem = n % 10;
        rev = rev * 10 + rem;
        n = n / 10;
    }
    if (original == rev) {
        printf("%d is a Palindrome Number.\\n", original);
    } else {
        printf("%d is NOT a Palindrome Number.\\n", original);
    }
    return 0;
}`,
    lineByLineExplanation: [
      { line: 6, code: 'original = n;', explanationBn: 'লুপ ঘোরার পর n এর মান শূন্য হয়ে যাবে, তাই মূল সংখ্যাটিকে ব্যাকআপ হিসেবে রাখা হলো।', tag: 'declaration' },
      { line: 13, code: 'if (original == rev)', explanationBn: 'আসল সংখ্যা এবং উল্টানো সংখ্যা সমান কিনা পরীক্ষা।', tag: 'condition' },
    ],
    codeAnnotations: [
      { element: 'original = n', purpose: 'ব্যাকআপ কপি', whyUsed: 'তুলনা করার জন্য মূল মান অক্ষুণ্ণ রাখতে', commonMistake: 'ব্যাকআপ না রেখে if(n == rev) লেখা (যা সর্বদা 0 == rev হবে!)' },
    ],
    sampleInput: '121',
    expectedOutput: '121 is a Palindrome Number.',
    dryRunTable: [
      { step: 1, variableValues: 'n=121, original=121, rev=0', note: 'শুরু' },
      { step: 2, variableValues: 'n=0, rev=121', note: 'উল্টানো সমাপ্ত' },
      { step: 3, condition: '121 == 121 is TRUE', output: 'Palindrome', note: 'মিলে গেছে' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: n ইনপুট নিই। original = n, rev = 0 করি।',
      'ধাপ ৩: সংখ্যাটিকে উল্টে rev বের করি।',
      'ধাপ ৪: original == rev হলে প্যালিনড্রোম; নতুবা নয়।',
      'ধাপ ৫: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT n' },
      { id: '3', type: 'process', label: 'reverse number logic' },
      { id: '4', type: 'decision', label: 'original == rev?' },
      { id: '5', type: 'output', label: 'PRINT result' },
      { id: '6', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['n এর মূল মান ব্যাকআপ না রাখা।'],
    challengingVariation: 'স্ট্রিং বা শব্দের ক্ষেত্রে প্যালিনড্রোম যাচাই করো (যেমন: "MADAM")।',
    memoryTrick: 'সামনে থেকে পড়লেও যা, পেছন থেকে পড়লেও তা = প্যালিনড্রোম।',
    frequentlyAskedBoards: ['Dhaka Board 2018'],
  },

  // D. Advanced or Syllabus-Dependent Programs (31-36)
  {
    id: 31,
    num: 31,
    titleBn: '৩১. গরিষ্ঠ সাধারণ গুণনীয়ক বা গসাগু (GCD) নির্ণয়',
    titleEn: 'Find Greatest Common Divisor (GCD)',
    category: 'Advanced',
    difficulty: 'Advanced',
    syllabus: 'Common',
    boardQuestion: 'ইউক্লিডীয় পদ্ধতিতে দুটি ধনাত্মক পূর্ণসংখ্যার গসাগু (GCD) নির্ণয়ের সি প্রোগ্রাম তৈরি করো। [কুমিল্লা বোর্ড ২০১৭]',
    conceptTested: 'ইউক্লিডীয় ভাগশেষ অ্যালগরিদম ও হোয়াইল লুপ।',
    inputDesc: 'দুটি সংখ্যা a এবং b (যেমন: 12 এবং 18)',
    outputDesc: 'GCD = 6',
    cCode: `#include <stdio.h>

int main() {
    int n1, n2, a, b, rem;
    printf("Enter two positive integers: ");
    scanf("%d %d", &n1, &n2);
    a = n1;
    b = n2;
    while (b != 0) {
        rem = a % b;
        a = b;
        b = rem;
    }
    printf("GCD of %d and %d is %d\\n", n1, n2, a);
    return 0;
}`,
    lineByLineExplanation: [
      { line: 9, code: 'while (b != 0)', explanationBn: 'যতক্ষণ ভাজক b শূন্য না হয় ততক্ষণ ইউক্লিডীয় ভাগ চলতে থাকবে।', tag: 'loop' },
      { line: 11, code: 'a = b; b = rem;', explanationBn: 'পূর্বের ভাজক হয় নতুন ভাজ্য, আর ভাগশেষ হয় নতুন ভাজক।', tag: 'loop' },
    ],
    codeAnnotations: [
      { element: 'rem = a % b', purpose: 'ইউক্লিড ভাগশেষ', whyUsed: 'দ্রুততম উপায়ে গসাগু পেতে', commonMistake: '১ থেকে শুরু করে লুপ দিয়ে ধীরগতির কোড লেখা' },
    ],
    sampleInput: '12 18',
    expectedOutput: 'GCD of 12 and 18 is 6',
    dryRunTable: [
      { step: 1, variableValues: 'a=12, b=18', note: 'শুরু' },
      { step: 2, variableValues: 'rem = 12%18 = 12 -> a=18, b=12', note: 'চক্র ১' },
      { step: 3, variableValues: 'rem = 18%12 = 6 -> a=12, b=6', note: 'চক্র ২' },
      { step: 4, variableValues: 'rem = 12%6 = 0 -> a=6, b=0', output: 'GCD = 6', note: 'b==0 হওয়ায় a=6 গসাগু' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: a এবং b ইনপুট নিই।',
      'ধাপ ৩: যতক্ষণ b != 0: rem = a % b, a = b, b = rem করি।',
      'ধাপ ৪: a প্রদর্শন করি (এটিই গসাগু)।',
      'ধাপ ৫: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT a, b' },
      { id: '3', type: 'decision', label: 'b != 0?' },
      { id: '4', type: 'output', label: 'PRINT a (GCD)' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['ভাগশেষ ০ হওয়ার পর b প্রিন্ট করা (সঠিক উত্তর হবে a)।'],
    challengingVariation: 'গসাগু দিয়ে লসাগু হিসাব করো।',
    memoryTrick: 'ভাজক যায় ভাজ্যে, ভাগশেষ আসে ভাজকে; ভাগশেষ ০ হলেই ভাজ্যই রাজা।',
    frequentlyAskedBoards: ['Comilla Board 2017'],
  },
  {
    id: 32,
    num: 32,
    titleBn: '৩২. লঘিষ্ঠ সাধারণ গুণিতক বা লসাগু (LCM) নির্ণয়',
    titleEn: 'Find Least Common Multiple (LCM)',
    category: 'Advanced',
    difficulty: 'Advanced',
    syllabus: 'Common',
    boardQuestion: 'দুটি সংখ্যার লসাগু (LCM) নির্ণয়ের অ্যালগরিদম ও সি প্রোগ্রাম তৈরি করো (সূত্র: সংখ্যাদ্বয়ের গুণফল = গসাগু × লসাগু)।',
    conceptTested: 'গসাগু ও লসাগুর পারস্পরিক সম্পর্ক সূত্র।',
    inputDesc: 'দুটি সংখ্যা n1 এবং n2 (যেমন: 4 এবং 6)',
    outputDesc: 'LCM = 12',
    cCode: `#include <stdio.h>

int main() {
    int n1, n2, a, b, rem, gcd, lcm;
    printf("Enter two numbers: ");
    scanf("%d %d", &n1, &n2);
    a = n1;
    b = n2;
    while (b != 0) {
        rem = a % b;
        a = b;
        b = rem;
    }
    gcd = a;
    lcm = (n1 * n2) / gcd;
    printf("GCD = %d\\n", gcd);
    printf("LCM = %d\\n", lcm);
    return 0;
}`,
    lineByLineExplanation: [
      { line: 15, code: 'lcm = (n1 * n2) / gcd;', explanationBn: 'দুটি সংখ্যার গুণফলকে গসাগু দিয়ে ভাগ করলে লসাগু পাওয়া যায়।', tag: 'declaration' },
    ],
    codeAnnotations: [
      { element: '(n1 * n2) / gcd', purpose: 'লসাগু সূত্র', whyUsed: 'সরাসরি দ্রুত মান পেতে', commonMistake: 'a * b লেখা (যেখানে a ও b পরিবর্তিত হয়ে গেছে)' },
    ],
    sampleInput: '4 6',
    expectedOutput: 'GCD = 2\nLCM = 12',
    dryRunTable: [
      { step: 1, variableValues: 'n1=4, n2=6', note: 'ইনপুট' },
      { step: 2, variableValues: 'gcd = 2', note: 'গসাগু হিসাব' },
      { step: 3, variableValues: 'lcm = (4*6)/2 = 12', output: 'LCM = 12', note: 'লসাগু হিসাব' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: n1 ও n2 ইনপুট নিই।',
      'ধাপ ৩: gcd নির্ণয় করি।',
      'ধাপ ৪: lcm = (n1 * n2) / gcd হিসাব করি।',
      'ধাপ ৫: lcm প্রদর্শন করি।',
      'ধাপ ৬: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT n1, n2' },
      { id: '3', type: 'process', label: 'compute gcd\nlcm = (n1*n2)/gcd' },
      { id: '4', type: 'output', label: 'PRINT gcd, lcm' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['মূল মান n1 ও n2 এর বদলে পরিবর্তিত a ও b দিয়ে লসাগু হিসাব করা।'],
    challengingVariation: 'লসাগু নির্ণয়ের পর যাচাই করো সংখ্যা দুটি সহমৌলিক (Co-prime) কিনা (যদি GCD == 1 হয়)।',
    memoryTrick: 'লসাগু = (সংখ্যার গুণফল) ÷ গসাগু।',
  },
  {
    id: 33,
    num: 33,
    titleBn: '৩৩. অ্যারে দিয়ে N সংখ্যার যোগফল ও বৃহত্তম মান (Extra Practice)',
    titleEn: 'Array Sum and Max Value (Advanced / Syllabus Option)',
    category: 'Extra',
    difficulty: 'Advanced',
    syllabus: 'Extra',
    boardQuestion: 'একটি একমাত্রিক অ্যারেতে ৫টি সংখ্যা সংরক্ষণ করে তাদের যোগফল ও বৃহত্তম সংখ্যা নির্ণয়ের সি প্রোগ্রাম লিখো। [উচ্চতর পাঠ্য]',
    conceptTested: 'অ্যারে ডিক্লারেশন, ইন্ডেক্সিং (০ থেকে শুরু) ও ট্রাভার্সাল।',
    inputDesc: '৫টি উপাদান (যেমন: 12, 45, 7, 89, 34)',
    outputDesc: 'Sum এবং Max মান',
    cCode: `#include <stdio.h>

int main() {
    int arr[5], i, sum = 0, max;
    printf("Enter 5 elements: ");
    for (i = 0; i < 5; i++) {
        scanf("%d", &arr[i]);
        sum += arr[i];
    }
    max = arr[0];
    for (i = 1; i < 5; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    printf("Sum = %d\\n", sum);
    printf("Maximum Element = %d\\n", max);
    return 0;
}`,
    lineByLineExplanation: [
      { line: 4, code: 'int arr[5];', explanationBn: 'একই জাতীয় ৫টি পূর্ণসংখ্যা রাখার জন্য মেমরিতে অ্যারে তৈরি।', tag: 'declaration' },
      { line: 10, code: 'max = arr[0];', explanationBn: 'অ্যারের প্রথম উপাদানকে প্রাথমিক বৃহত্তম মান ধরে তুলনা শুরু।', tag: 'declaration' },
    ],
    codeAnnotations: [
      { element: 'arr[i]', purpose: 'সাবস্ক্রিপ্ট বা ইনডেক্স', whyUsed: 'অ্যারের নির্দিষ্ট ঘর পড়তে বা লিখতে', commonMistake: '১ থেকে ৫ পর্যন্ত লুপ চালানো (C তে ইনডেক্স ০ থেকে শুরু)' },
    ],
    sampleInput: '12 45 7 89 34',
    expectedOutput: 'Sum = 187\nMaximum Element = 89',
    dryRunTable: [
      { step: 1, variableValues: 'arr=[12, 45, 7, 89, 34]', note: 'ইনপুট গ্রহণ' },
      { step: 2, variableValues: 'sum=187', note: 'যোগফল' },
      { step: 3, variableValues: 'max=89', output: 'Sum=187, Max=89', note: 'সর্বোচ্চ মান' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: ৫টি উপাদান অ্যারেতে ইনপুট নিই।',
      'ধাপ ৩: যোগফল ও সর্বোচ্চ মান খুঁজি।',
      'ধাপ ৪: প্রদর্শন করি।',
      'ধাপ ৫: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT arr[5]' },
      { id: '3', type: 'process', label: 'find sum and max' },
      { id: '4', type: 'output', label: 'PRINT sum, max' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['অ্যারের ইনডেক্স ০ এর বদলে ১ থেকে শুরু করা।'],
    challengingVariation: 'অ্যারের উপাদানগুলো ছোট থেকে বড় ক্রমানুসারে (Sorting) সাজাও।',
    memoryTrick: 'সি ভাষায় অ্যারের প্রথম বাড়ির নম্বর শূন্য (০)।',
  },
  {
    id: 34,
    num: 34,
    titleBn: '৩৪. ইউজার ডিফাইনড ফাংশন দিয়ে বর্গ নির্ণয় (Extra Practice)',
    titleEn: 'User-Defined Function for Square',
    category: 'Extra',
    difficulty: 'Advanced',
    syllabus: 'Extra',
    boardQuestion: 'একটি সংখ্যার বর্গ নির্ণয়ের জন্য একটি ইউজার-ডিফাইন্ড ফাংশন square() তৈরি করে সি প্রোগ্রাম লিখো। [উচ্চতর পাঠ্য]',
    conceptTested: 'ফাংশন প্রোটোটাইপ, আর্গুমেন্ট পাস ও রিটার্ন ভ্যালু।',
    inputDesc: 'একটি সংখ্যা n (যেমন: 6)',
    outputDesc: 'Square = 36',
    cCode: `#include <stdio.h>

// ফাংশন প্রোটোটাইপ
int square(int num) {
    return num * num;
}

int main() {
    int n, result;
    printf("Enter a number: ");
    scanf("%d", &n);
    result = square(n); // ফাংশন কল
    printf("Square of %d is %d\\n", n, result);
    return 0;
}`,
    lineByLineExplanation: [
      { line: 4, code: 'int square(int num)', explanationBn: 'ইউজার ডিফাইনড ফাংশন যা একটি পূর্ণসংখ্যা গ্রহণ করে তার বর্গ রিটার্ন করে।', tag: 'declaration' },
      { line: 12, code: 'result = square(n);', explanationBn: 'মেইন ফাংশন থেকে square() ফাংশন কল করা হলো।', tag: 'declaration' },
    ],
    codeAnnotations: [
      { element: 'return num * num;', purpose: 'মান ফেরত পাঠানো', whyUsed: 'ফলাফল মেইন ফাংশনে পাঠাতে', commonMistake: 'ফাংশনের ডেটা টাইপ void দিয়ে return লেখা' },
    ],
    sampleInput: '6',
    expectedOutput: 'Square of 6 is 36',
    dryRunTable: [
      { step: 1, variableValues: 'n=6', note: 'ইনপুট' },
      { step: 2, variableValues: 'num=6, return 36', note: 'ফাংশন এক্সিকিউশন' },
      { step: 3, output: 'Square of 6 is 36', note: 'প্রিন্ট' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: n ইনপুট নিই।',
      'ধাপ ৩: square(n) কল করে n * n রিটার্ন গ্রহণ করি।',
      'ধাপ ৪: প্রদর্শন করি।',
      'ধাপ ৫: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT n' },
      { id: '3', type: 'process', label: 'call square(n)' },
      { id: '4', type: 'output', label: 'PRINT result' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['ফাংশন কলের সময় টাইপ উল্লেখ করা যেমন: square(int n) যা ভুল।'],
    challengingVariation: 'দুটি সংখ্যার যোগফল নির্ণয়ের জন্য একটি add(a, b) ফাংশন তৈরি করো।',
    memoryTrick: 'ফাংশন হলো কাজের ছোট কারখানা, মাল দিলে প্রস্তুত পণ্য ফেরত পাঠায়।',
  },
  {
    id: 35,
    num: 35,
    titleBn: '৩৫. পাঠ্যবইয়ের ধারা ১ + ৩ + ৫ + ... + (2N - 1) এর যোগফল',
    titleEn: 'Sum of Odd Series (Textbook Problem)',
    category: 'Loop',
    difficulty: 'Intermediate',
    syllabus: 'Common',
    boardQuestion: 'প্রথম N সংখ্যক বিজোড় সংখ্যার যোগফল নির্ণয়ের সি প্রোগ্রাম লিখো (১ + ৩ + ৫ + ... + (২N - ১) = N²)। [বোর্ড বহুল জিজ্ঞাসিত]',
    conceptTested: 'বিজোড় ধারা ও লুপ কন্ট্রোল।',
    inputDesc: 'N এর মান (যেমন: 4)',
    outputDesc: 'Sum = 16 (যেহেতু 1+3+5+7 = 16 = 4²)',
    cCode: `#include <stdio.h>

int main() {
    int n, i, term, sum = 0;
    printf("Enter number of terms N: ");
    scanf("%d", &n);
    for (i = 1; i <= n; i++) {
        term = 2 * i - 1; // i-তম বিজোড় সংখ্যা
        sum += term;
    }
    printf("Sum of first %d odd numbers = %d\\n", n, sum);
    return 0;
}`,
    lineByLineExplanation: [
      { line: 8, code: 'term = 2 * i - 1;', explanationBn: 'যে কোনো বিজোড় সংখ্যার সাধারণ পদ হলো ২i - ১।', tag: 'loop' },
    ],
    codeAnnotations: [
      { element: '2 * i - 1', purpose: 'সাধারণ পদ', whyUsed: 'প্রতিটি বিজোড় সংখ্যা সরাসরি তৈরি করতে', commonMistake: '২ * i + ১ লিখে ৩ থেকে শুরু করে ফেলা' },
    ],
    sampleInput: '4',
    expectedOutput: 'Sum of first 4 odd numbers = 16',
    dryRunTable: [
      { step: 1, variableValues: 'i=1, term=1, sum=1', note: '১ম পদ' },
      { step: 2, variableValues: 'i=2, term=3, sum=4', note: '২য় পদ' },
      { step: 3, variableValues: 'i=3, term=5, sum=9', note: '৩য় পদ' },
      { step: 4, variableValues: 'i=4, term=7, sum=16', output: '16', note: '৪র্থ পদ' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: N ইনপুট নিই। sum = 0 করি।',
      'ধাপ ৩: i = 1 থেকে N পর্যন্ত: term = 2*i - 1, sum = sum + term করি।',
      'ধাপ ৪: sum প্রদর্শন করি।',
      'ধাপ ৫: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT N' },
      { id: '3', type: 'process', label: 'sum=0, i=1' },
      { id: '4', type: 'output', label: 'PRINT sum' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['N কে শেষ মান মনে করা বনাম N কে পদসংখ্যা মনে করার দ্বিধা।'],
    challengingVariation: '১ - ২ + ৩ - ৪ + ৫ - ... অল্টারনেটিং ধারার যোগফল বের করো।',
    memoryTrick: 'প্রথম N টি বিজোড় সংখ্যার যোগফল সবসময় N এর বর্গের সমান (N²)।',
  },
  {
    id: 36,
    num: 36,
    titleBn: '৩৬. বোর্ড প্রশ্ন সমাধান: ১.২ + ২.৩ + ৩.৪ + ... + N.(N+১) ধারা',
    titleEn: 'Sum of Product Series (Board Standard)',
    category: 'Loop',
    difficulty: 'Advanced',
    syllabus: 'Common',
    boardQuestion: '১×২ + ২×৩ + ৩×৪ + ... + N×(N+১) ধারার সমষ্টি নির্ণয়ের জন্য একটি পূর্ণাঙ্গ সি প্রোগ্রাম রচনা করো। [ঢাকা বোর্ড ২০২০, চট্টগ্রাম ২০১৭]',
    conceptTested: 'দ্বিপদী গুণনযুক্ত ধারা ও লুপ অ্যাকুমুলেটর।',
    inputDesc: 'শেষ পদ N (যেমন: 3)',
    outputDesc: 'Sum = 20 (যেহেতু 1*2 + 2*3 + 3*4 = 2+6+12 = 20)',
    cCode: `#include <stdio.h>

int main() {
    int n, i;
    long long sum = 0;
    printf("Enter value of N: ");
    scanf("%d", &n);
    for (i = 1; i <= n; i++) {
        sum = sum + ((long long)i * (i + 1));
    }
    printf("Series Sum = %lld\\n", sum);
    return 0;
}`,
    lineByLineExplanation: [
      { line: 8, code: 'sum = sum + ((long long)i * (i + 1));', explanationBn: 'i-তম পদের মান i × (i+1) হিসাব করে সমষ্টির সাথে যুক্ত করা।', tag: 'loop' },
    ],
    codeAnnotations: [
      { element: 'i * (i + 1)', purpose: 'প্রতি পদের মান', whyUsed: 'ধারার বীজগণিতীয় কাঠামো অনুসরণে', commonMistake: 'বন্ধনী না দেওয়া' },
    ],
    sampleInput: '3',
    expectedOutput: 'Series Sum = 20',
    dryRunTable: [
      { step: 1, variableValues: 'i=1, পদ = 1*2 = 2, sum = 2', note: '১ম পদ' },
      { step: 2, variableValues: 'i=2, পদ = 2*3 = 6, sum = 8', note: '২য় পদ' },
      { step: 3, variableValues: 'i=3, পদ = 3*4 = 12, sum = 20', output: '20', note: '৩য় পদ' },
    ],
    algorithm: [
      'ধাপ ১: শুরু করি।',
      'ধাপ ২: N ইনপুট নিই। sum = 0, i = 1 করি।',
      'ধাপ ৩: যতক্ষণ i <= N: sum = sum + (i * (i+1)), i = i + 1 করি।',
      'ধাপ ৪: sum প্রদর্শন করি।',
      'ধাপ ৫: শেষ করি।',
    ],
    flowchartSteps: [
      { id: '1', type: 'start', label: 'START' },
      { id: '2', type: 'input', label: 'INPUT N' },
      { id: '3', type: 'process', label: 'sum = sum + i*(i+1)' },
      { id: '4', type: 'output', label: 'PRINT sum' },
      { id: '5', type: 'stop', label: 'STOP' },
    ],
    commonMistakes: ['১.২ কে দশমিক সংখ্যা মনে করা! এটি আসলে ১ × ২ এর গুণন ধারা।'],
    challengingVariation: '১.৩ + ২.৫ + ৩.৭ + ... + N.(২N+১) ধারার যোগফল নির্ণয় করো।',
    memoryTrick: 'ডটের দুই পাশের চলককে আলাদা ব্র্যাকেটে গুণ করুন (i) * (i+1)।',
    frequentlyAskedBoards: ['Dhaka Board 2020', 'Chittagong Board 2017'],
  },
];
