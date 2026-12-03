import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

let aiInstance: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiInstance;
}

export interface AssistantRequest {
  action: 'explain_code' | 'problem_to_algo_flowchart' | 'algo_to_code' | 'debug_code' | 'ask_concept' | 'generate_practice';
  input: string;
  syllabusContext?: string;
}

const SYSTEM_INSTRUCTION = `
You are an expert ICT Teacher and Exam Specialist for HSC and Alim students in Bangladesh, strictly covering Chapter 5: Programming Language (প্রোগ্রামিং ভাষা) of the National Curriculum and Textbook Board (NCTB).
Always reply primarily in Bengali (বাংলা) with clear, student-friendly, exam-oriented language. Keep C keywords, variable names, format specifiers, and code blocks in clean English.
Follow these rules strictly:
1. Focus on standard ANSI C as tested in HSC & Alim board exams.
2. Explain the rationale behind syntax (e.g. why & in scanf, why #include <stdio.h>, format specifiers like %d, %f).
3. If providing an algorithm, use standard numbered steps (ধাপ ১: শুরু করি, ধাপ ২: ...).
4. If providing a flowchart, describe symbols clearly (ওভাল: শুরু/শেষ, সামান্তরিক: ইনপুট/আউটপুট, ইত্যাদি).
5. If debugging code, point out the exact line, why it failed (Syntax error, Logical error, or Runtime error), and provide the corrected code.
6. Never fabricate past board years or claim a question is guaranteed. Provide helpful mnemonic tricks (স্মার্ট ট্রিক).
`;

export async function handleAssistantQuery(req: AssistantRequest): Promise<string> {
  const ai = getGeminiClient();

  if (!ai) {
    // High-quality offline built-in knowledge response fallback
    return getOfflineTutorResponse(req);
  }

  try {
    let promptText = '';
    switch (req.action) {
      case 'explain_code':
        promptText = `নিচের C প্রোগ্রামটি লাইন বাই লাইন সহজ বাংলায় ব্যাখ্যা করো এবং HSC/Alim পরীক্ষার জন্য এর ড্রাইভান (Dry-run) ও সতর্কতা উল্লেখ করো:\n\n\`\`\`c\n${req.input}\n\`\`\``;
        break;
      case 'problem_to_algo_flowchart':
        promptText = `নিচের সমস্যাটির জন্য HSC/Alim পরীক্ষার উপযোগী আদর্শ অ্যালগরিদম ও ফ্লোচার্টের বিবরণ দাও:\nসমস্যা: ${req.input}`;
        break;
      case 'algo_to_code':
        promptText = `নিচের অ্যালগরিদমটি থেকে আদর্শ ও নির্ভুল C কোড লিখে দাও এবং কোডের প্রতিটি অংশের কাজ ব্যাখ্যা করো:\n\n${req.input}`;
        break;
      case 'debug_code':
        promptText = `নিচের C কোডের ভুলগুলো (Syntax, Logical বা Runtime error) চিহ্নিত করো, কোন লাইনে কী ভুল এবং কীভাবে সংশোধন করতে হবে তা বুঝিয়ে সম্পূর্ণ সঠিক কোড দাও:\n\n\`\`\`c\n${req.input}\n\`\`\``;
        break;
      case 'generate_practice':
        promptText = `HSC/Alim আইসিটি অধ্যায় ৫ এর সিলেবাসের আলোকে নিচের টপিকের উপর বোর্ড স্ট্যান্ডার্ড সৃজনশীল প্রশ্ন (ক, খ, গ, ঘ) অথবা অনুধাবনমূলক প্রশ্ন ও উত্তর তৈরি করো:\nটপিক: ${req.input}`;
        break;
      case 'ask_concept':
      default:
        promptText = `HSC/Alim আইসিটি অধ্যায় ৫ (প্রোগ্রামিং ভাষা) এর আলোকে নিচের প্রশ্নটির বিশদ ও সহজবোধ্য উত্তর দাও:\n${req.input}`;
        break;
    }

    if (req.syllabusContext) {
      promptText += `\n\nশিক্ষার্থীর সিলেবাস বা পাঠ্যবই তথ্য: ${req.syllabusContext}`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: promptText,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.6,
      },
    });

    const outputText = response.text;
    if (outputText) {
      return outputText;
    }
    return getOfflineTutorResponse(req);
  } catch (error) {
    console.error('Gemini API Error:', error);
    return getOfflineTutorResponse(req);
  }
}

function getOfflineTutorResponse(req: AssistantRequest): string {
  const query = req.input.toLowerCase();

  if (req.action === 'debug_code' || query.includes('error') || query.includes('ভুল')) {
    return `### 🔍 কোড ডিবাগিং ও বিশ্লেষণ (ICT Exam Guide)

C প্রোগ্রামিংয়ে শিক্ষার্থীরা সাধারণত ৩ ধরনের ভুল করে থাকে:
1. **সিনট্যাক্স এরর (Syntax Error):** ব্যাকরণগত ভুল—যেমন স্টেটমেন্টের শেষে সেমিকোলন (\`;\`) না দেওয়া, ভেরিয়েবল ডিক্লেয়ার না করে ব্যবহার করা, বা কার্লি ব্র্যাকেট \`{}\` মিস করা। কম্পাইলার এটি ধরতে পারে।
2. **লজিক্যাল এরর (Logical Error):** সূত্রের ভুল—যেমন যোগের জায়গায় বিয়োগ লেখা বা শর্তে \`>\` এর জায়গায় \`<\` দেওয়া। কম্পাইলার এটি ধরতে পারে না, ভুল আউটপুট আসে।
3. **রানটাইম এরর (Runtime Error):** প্রোগ্রাম চলাকালীন ক্র্যাশ—যেমন শূন্য দিয়ে ভাগ (\`/ 0\`) করা।

**সাধারণ চেকলিস্ট:**
- \`scanf\` এ সাধারণ চলকের ক্ষেত্রে \`&\` (অ্যাম্পারস্যান্ড) দেওয়া হয়েছে তো? যেমন: \`scanf("%d", &n);\`
- \`printf\` এ কিন্তু সাধারণত \`&\` দেওয়া যাবে না! যেমন: \`printf("%d", n);\`
- \`==\` (তুলনামূলক সমান) এবং \`=\` (অ্যাসাইনমেন্ট) এর পার্থক্য খেয়াল করুন।`;
  }

  if (req.action === 'explain_code') {
    return `### 💡 C প্রোগ্রামটির লাইন বাই লাইন বিশ্লেষণ

1. **\`#include <stdio.h>\`**: এটি একটি হেডার ফাইল (Standard Input Output Header), যা \`printf\` ও \`scanf\` ফাংশন ব্যবহারের সুযোগ দেয়।
2. **\`int main()\`**: প্রোগ্রামের মূল এক্সিকিউশন শুরু হয় এখান থেকে।
3. **ভেরিয়েবল ডিক্লারেশন**: ডেটার ধরন অনুযায়ী মেমোরিতে জায়গা বরাদ্দ করে (যেমন: \`int\`, \`float\`, \`char\`)।
4. **\`scanf()\`**: কিবোর্ড থেকে ব্যবহারকারীর ইনপুট গ্রহণ করে।
5. **ক্যালকুলেশন বা শর্ত (if/else/loop)**: প্রসেসিংয়ের মূল কাজ সম্পন্ন করে।
6. **\`printf()\`**: ফলাফল কনসোলে প্রিন্ট করে।
7. **\`return 0;\`**: অপারেটিং সিস্টেমকে প্রোগ্রামটি সফলভাবে শেষ হওয়ার সংকেত পাঠায়।`;
  }

  return `### 📘 আইসিটি অধ্যায় ৫ সহায়িকা

আপনার প্রশ্ন: "${req.input}"

**মূল ধারণা ও পরীক্ষার টিপস:**
- অ্যালগরিদম হলো কোনো সমস্যা সমাধানের ধাপে ধাপে লিখিত নির্দেশ।
- ফ্লোচার্ট হলো অ্যালগরিদমের চিত্ররূপ (ওভাল = শুরু/শেষ, সামান্তরিক = ইনপুট/আউটপুট, আয়তক্ষেত্র = প্রসেসিং, রম্বস = সিদ্ধান্ত)।
- C ভাষায় লুপ মূলত ৩ প্রকার: \`for\`, \`while\`, \`do-while\`। \`for\` লুপ নির্দিষ্ট সংখ্যক পুনরাবৃত্তির জন্য সবচেয়ে জনপ্রিয়।
- যে কোনো সৃজনশীল প্রশ্নের (গ ও ঘ অংশে) পূর্ণাঙ্গ অ্যালগরিদম ও C প্রোগ্রাম লেখার ক্ষেত্রে সঠিক ফরম্যাট স্পেসিফায়ার (%d, %f) ব্যবহার অত্যন্ত গুরুত্বপূর্ণ।`;
}
