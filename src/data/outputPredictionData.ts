import { OutputPredictionItem } from '../types';

export const OUTPUT_PREDICTIONS: OutputPredictionItem[] = [
  {
    id: 'op-1',
    titleBn: '১. ইনক্রিমেন্ট অপারেটরের কারসাজি (++i বনাম i++)',
    category: 'অপারেটর ও প্রেসিডেন্স',
    code: `#include <stdio.h>

int main() {
    int a = 5;
    int b = ++a + 10;
    int c = a++ + 10;
    printf("%d %d %d\\n", a, b, c);
    return 0;
}`,
    options: [
      { id: 'A', text: '7 16 16', isCorrect: true },
      { id: 'B', text: '6 16 16', isCorrect: false },
      { id: 'C', text: '7 15 16', isCorrect: false },
      { id: 'D', text: '6 15 17', isCorrect: false },
    ],
    correctOutput: '7 16 16',
    keyConcept: 'Pre-increment (++a) আগে মান বাড়িয়ে ৬ করে, ফলে b = 6 + 10 = 16। এরপর a++ বর্তমান মান ৬ ব্যবহার করায় c = 6 + 10 = 16 হয় এবং পরবর্তীতে a এর মান বেড়ে ৭ হয়।',
    dryRunSteps: [
      { step: 'লাইন ৪', variables: 'a = 5', note: 'ইনিশিয়ালাইজেশন' },
      { step: 'লাইন ৫', variables: '++a হয় 6, b = 6 + 10 = 16', evaluation: 'Pre-increment: আগে যোগ, পরে কাজ', note: 'a = 6, b = 16' },
      { step: 'লাইন ৬', variables: 'c = 6 + 10 = 16, এরপর a বেড়ে 7', evaluation: 'Post-increment: আগে কাজ, পরে যোগ', note: 'a = 7, c = 16' },
      { step: 'লাইন ৭', variables: 'a=7, b=16, c=16', note: 'আউটপুট প্রিন্ট: 7 16 16' },
    ],
    distractorExplanations: [
      { option: 'B (6 16 16)', whyWrong: 'a++ এর পর a এর মান যে পুনরায় ১ বেড়ে ৭ হয়েছিল তা অগ্রাহ্য করা হয়েছে।' },
      { option: 'C (7 15 16)', whyWrong: '++a এর প্রি-ইনক্রিমেন্ট না করে পূর্বের ৫ বিবেচনা করায় b এর মান ১৫ ধরা ভুল।' },
      { option: 'D (6 15 17)', whyWrong: 'প্রি ও পোস্ট ইনক্রিমেন্টের সম্পূর্ণ উল্টো হিসাব করা হয়েছে।' },
    ],
  },
  {
    id: 'op-2',
    titleBn: '২. পূর্ণসংখ্যার ভাগফল বনাম ভাগশেষ (/ বনাম %)',
    category: 'অ্যারিথমেটিক অপারেটর',
    code: `#include <stdio.h>

int main() {
    int x = 17, y = 5;
    int p = x / y;
    int q = x % y;
    printf("p = %d, q = %d\\n", p, q);
    return 0;
}`,
    options: [
      { id: 'A', text: 'p = 3.4, q = 2', isCorrect: false },
      { id: 'B', text: 'p = 3, q = 2', isCorrect: true },
      { id: 'C', text: 'p = 3, q = 0', isCorrect: false },
      { id: 'D', text: 'p = 2, q = 3', isCorrect: false },
    ],
    correctOutput: 'p = 3, q = 2',
    keyConcept: 'সি ভাষায় দুটি int চলকের মধ্যে ভাগ (/) করলে দশমিক অংশ সম্পূর্ণ বাদ গিয়ে শুধু পূর্ণসংখ্যা ভাগফল থাকে। আর % দেয় ভাগশেষ।',
    dryRunSteps: [
      { step: 'লাইন ৪', variables: 'x = 17, y = 5', note: 'মান নির্ধারণ' },
      { step: 'লাইন ৫', variables: 'p = 17 / 5 = 3', evaluation: 'ইন্টিজার ডিভিশনে ৩.৪ না হয়ে ৩ হয়', note: 'ভাগফল ৩' },
      { step: 'লাইন ৬', variables: 'q = 17 % 5 = 2', evaluation: '১৭ কে ৫ দিয়ে ভাগ করলে ভাগশেষ ২', note: 'ভাগশেষ ২' },
    ],
    distractorExplanations: [
      { option: 'A (p = 3.4)', whyWrong: 'p একটি int চলক এবং উভয় অপারেন্ড int হওয়ায় কোনো দশমিক মান থাকতে পারে না।' },
      { option: 'C (q = 0)', whyWrong: '১৭ কে ৫ দিয়ে ভাগ করলে নিঃশেষে বিভাজ্য হয় না, ভাগশেষ অবশ্যই ২।' },
    ],
  },
  {
    id: 'op-3',
    titleBn: '৩. for লুপের সমাপ্তিকালীন ভেরিয়েবল মান',
    category: 'লুপ ও কাউন্টার',
    code: `#include <stdio.h>

int main() {
    int i;
    for (i = 1; i <= 5; i += 2) {
        printf("%d ", i);
    }
    printf("-> final i = %d\\n", i);
    return 0;
}`,
    options: [
      { id: 'A', text: '1 3 5 -> final i = 5', isCorrect: false },
      { id: 'B', text: '1 3 5 -> final i = 7', isCorrect: true },
      { id: 'C', text: '1 3 -> final i = 5', isCorrect: false },
      { id: 'D', text: '1 2 3 4 5 -> final i = 6', isCorrect: false },
    ],
    correctOutput: '1 3 5 -> final i = 7',
    keyConcept: 'লুপ থেকে বের হওয়ার জন্য i <= 5 শর্তটি মিথ্যা (False) হতে হয়। i এর মান ৫ এ লুপ ঘোরার পর i += 2 হয়ে ৭ হয়; এরপর ৭ <= ৫ মিথ্যা হওয়ায় লুপ শেষ হয় এবং i এর মান ৭ থাকে!',
    dryRunSteps: [
      { step: 'আবর্তন ১', variables: 'i = 1', evaluation: '1 <= 5 (সত্য)', note: 'প্রিন্ট: 1 ' },
      { step: 'আবর্তন ২', variables: 'i = 3', evaluation: '3 <= 5 (সত্য)', note: 'প্রিন্ট: 3 ' },
      { step: 'আবর্তন ৩', variables: 'i = 5', evaluation: '5 <= 5 (সত্য)', note: 'প্রিন্ট: 5 ' },
      { step: 'লুপ ব্রেক', variables: 'i = 7', evaluation: '7 <= 5 (মিথ্যা)', note: 'লুপ সমাপ্ত, প্রিন্ট -> final i = 7' },
    ],
    distractorExplanations: [
      { option: 'A (final i = 5)', whyWrong: 'i এর মান ৫ এ পৌঁছানোর পর পরবর্তী আপডেটে ৭ না হলে লুপ বন্ধই হতো না!' },
    ],
  },
  {
    id: 'op-4',
    titleBn: '৪. লুপের ভেতর break বনাম continue এর আচরণ',
    category: 'লুপ কন্ট্রোল',
    code: `#include <stdio.h>

int main() {
    int i;
    for (i = 1; i <= 6; i++) {
        if (i == 3) continue;
        if (i == 5) break;
        printf("%d ", i);
    }
    return 0;
}`,
    options: [
      { id: 'A', text: '1 2 4', isCorrect: true },
      { id: 'B', text: '1 2 3 4', isCorrect: false },
      { id: 'C', text: '1 2 4 5 6', isCorrect: false },
      { id: 'D', text: '1 2', isCorrect: false },
    ],
    correctOutput: '1 2 4',
    keyConcept: 'i == 3 হলে continue বর্তমান চক্র বাদ দেয় (৩ প্রিন্ট হয় না)। i == 5 হলে break পুরো লুপ বন্ধ করে দেয় (৫ এবং ৬ আর এক্সিকিউট হয় না)। ফলে শুধু ১, ২ এবং ৪ প্রিন্ট হয়।',
    dryRunSteps: [
      { step: 'i = 1', variables: 'প্রিন্ট: 1 ', note: 'স্বাভাবিক' },
      { step: 'i = 2', variables: 'প্রিন্ট: 2 ', note: 'স্বাভাবিক' },
      { step: 'i = 3', variables: 'continue কার্যকর', note: 'প্রিন্ট এড়িয়ে পরবর্তী চক্রে যায়' },
      { step: 'i = 4', variables: 'প্রিন্ট: 4 ', note: 'স্বাভাবিক' },
      { step: 'i = 5', variables: 'break কার্যকর', note: 'লুপ তাৎক্ষণিক সমাপ্ত' },
    ],
    distractorExplanations: [
      { option: 'B (1 2 3 4)', whyWrong: 'continue এর কারণে ৩ প্রিন্ট হতে পারে না।' },
      { option: 'C (1 2 4 5 6)', whyWrong: 'break এর কারণে ৫ ও ৬ কখনোই আসবে না।' },
    ],
  },
  {
    id: 'op-5',
    titleBn: '৫. অ্যাসাইনমেন্ট (=) বনাম সমতা (==) এর মারাত্মক ফাঁদ',
    category: 'শর্ত ও অ্যাসাইনমেন্ট',
    code: `#include <stdio.h>

int main() {
    int x = 0;
    if (x = 5) {
        printf("Condition True, x = %d\\n", x);
    } else {
        printf("Condition False\\n");
    }
    return 0;
}`,
    options: [
      { id: 'A', text: 'Condition False', isCorrect: false },
      { id: 'B', text: 'Condition True, x = 5', isCorrect: true },
      { id: 'C', text: 'Condition True, x = 0', isCorrect: false },
      { id: 'D', text: 'Compile Error', isCorrect: false },
    ],
    correctOutput: 'Condition True, x = 5',
    keyConcept: 'if(x = 5) এ দুটি সমান (==) নয়, একটি সমান (=) ব্যবহৃত হয়েছে! এটি x-এ ৫ বসিয়ে দেয়। যেহেতু ৫ একটি অশূন্য (Non-zero) মান, সি ভাষায় অশূন্য মানেই সত্য (True)! ফলে if ব্লক কার্যকর হয়।',
    dryRunSteps: [
      { step: 'লাইন ৪', variables: 'x = 0', note: 'প্রাথমিক মান' },
      { step: 'লাইন ৫', variables: 'x = 5 নির্ধারিত হলো', evaluation: 'মান 5 (অশূন্য = TRUE)', note: 'if সত্য হিসেবে বিবেচিত' },
      { step: 'লাইন ৬', output: 'Condition True, x = 5', note: 'আউটপুট প্রস্তুত' },
    ],
    distractorExplanations: [
      { option: 'A (Condition False)', whyWrong: 'শিক্ষার্থীরা ভুলবশত x == 5 ভেবে মিথ্যা মনে করে, অথচ এটি অ্যাসাইনমেন্ট (=)।' },
      { option: 'D (Compile Error)', whyWrong: 'C ভাষায় শর্তের ভেতর অ্যাসাইনমেন্ট বৈধ সিনট্যাক্স, কোনো কম্পাইল এরর হয় না।' },
    ],
  },
  {
    id: 'op-6',
    titleBn: '৬. do-while লুপের ন্যূনতম একবার চলার নিয়ম',
    category: 'লুপ ও কন্ডিশন',
    code: `#include <stdio.h>

int main() {
    int num = 10;
    do {
        printf("%d ", num);
        num++;
    } while (num < 5);
    return 0;
}`,
    options: [
      { id: 'A', text: 'কোনো আউটপুট আসবে না', isCorrect: false },
      { id: 'B', text: '10', isCorrect: true },
      { id: 'C', text: '10 11', isCorrect: false },
      { id: 'D', text: 'Infinite loop', isCorrect: false },
    ],
    correctOutput: '10',
    keyConcept: 'do-while হলো Exit-controlled লুপ। শর্ত (num < 5) শুরুতেই মিথ্যা হলেও do ব্লকটি শর্ত পরীক্ষার পূর্বেই একবার চলে এবং ১০ প্রিন্ট করে।',
    dryRunSteps: [
      { step: 'প্রবেশ', variables: 'num = 10', note: 'do ব্লকে সোজা প্রবেশ' },
      { step: 'প্রিন্ট', variables: 'num = 10 প্রিন্ট হলো', note: 'output: 10' },
      { step: 'বৃদ্ধি', variables: 'num++ হয়ে 11 হলো', note: 'মান আপডেট' },
      { step: 'শর্ত পরীক্ষা', evaluation: '11 < 5 is FALSE', note: 'লুপ থেকে বের হয়ে যায়' },
    ],
    distractorExplanations: [
      { option: 'A (কোনো আউটপুট আসবে না)', whyWrong: 'for বা while লুপে এমন হতো, কিন্তু do-while কমপক্ষে একবার চলবেই।' },
    ],
  },
];
