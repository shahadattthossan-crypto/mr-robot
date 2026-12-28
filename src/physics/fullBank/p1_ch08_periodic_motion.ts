import type { FullBankChapterData } from "./types";

export const FULL_BANK_P1_CH08_PERIODIC_MOTION: FullBankChapterData = {
  "subject": "physics",
  "paper": 1,
  "chapterNumber": 8,
  "chapterId": "ch08-periodic-motion",
  "chapterNameBn": "পর্যায়বৃত্ত গতি",
  "sourceKind": "full-md",
  "totalMcqCount": 107,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "ch08-periodic-motion:t1",
      "title": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি",
      "questions": [
        {
          "typeId": 10801,
          "prompt": "6cm বিস্তারের সরল ছন্দিত স্পন্দনে একটি বস্তু চলমান। সাম্যাবস্থা থেকে কত দূরত্বে তার গতিশক্তি স্থিতিশক্তির দ্বিগুণ হয়?",
          "options": [
            "$2\\sqrt{2}$",
            "$2\\sqrt{3}$",
            "$3\\sqrt{2}$",
            "$3\\sqrt{3}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি",
            "whyThisValue": "সমাধান: প্রশ্নে দেওয়া আছে, বিস্তার, $A = 6 \\text{ cm}$ আমরা জানি, সরল ছন্দিত স্পন্দনের ক্ষেত্রে মোট শক্তি ($E$), গতিশক্তি ($E_K$) এবং স্থিতিশক্তি ($E_P$) এর সূত্রগুলো হলো: মোট শক্তি, $E = \\frac{1}{2} m \\omega^2 A^2$ গতিশক্তি, $E_K = \\frac{1}{2} m \\omega^2 (A^2 - x^2)$ স্থিতিশক্তি, $E_P = \\frac{1}{2} m \\omega^2 x^2$ এখানে, $m$ হলো বস্তুর ভর, $\\omega$ হলো কৌণিক কম্পাঙ্ক, $A$ হলো বিস্তার, $x$ হলো সাম্যাবস্থা থেকে সরণ। প্রশ্নানুসারে, গতিশক্তি স্থিতিশক্তির দ্বিগুণ হবে, অর্থাৎ, $E_K = 2 E_P$ এখন, আমরা গতিশক্তি এবং স্থিতিশক্তির সূত্রগুলো এই সমীকরণে বসাবো: $\\frac{1}{2} m \\omega^2 (A^2 - x^2) = 2 \\left( \\frac{1}{2} m \\omega^2 x^2 \\right)$ উভয় পক্ষ থেকে $\\frac{1}{2} m \\omega^2$ বাদ দিলে পাই: $A^2 - x^2 = 2x^2$ এখন, $x^2$ পদগুলোকে একপাশে নিয়ে আসি: $A^2 = 2x^2 + x^2$ $A^2 = 3x^2$ এখন, আমরা $x$ এর মান বের করব: $x^2 = \\frac{A^2}{3} \\Rightarrow x = \\sqrt{\\frac{A^2}{3}} \\Rightarrow x = \\frac{A}{\\sqrt{3}}$ প্রশ্নে দেওয়া আছে, বিস্তার $A = 6 \\text{ cm}$ । এই মানটি বসিয়ে পাই: $x = \\frac{6}{\\sqrt{3}}$ হর ও লবকে $\\sqrt{3}$ দিয়ে গুণ করে পাই: $x = \\frac{6 \\sqrt{3}}{\\sqrt{3} \\cdot \\sqrt{3}} = \\frac{6 \\sqrt{3}}{3} = 2 \\sqrt{3} \\text{ cm}$ সুতরাং, সাম্যাবস্থা থেকে $2 \\sqrt{3}$ সেমি দূরত্বে তার গতিশক্তি স্থিতিশক্তির দ্বিগুণ হবে।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t1:q1",
          "sourceTag": "RU C 25-26 (Shift-1)",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি"
        },
        {
          "typeId": 10801,
          "prompt": "দোলন সংখ্যা N, সময় t এবং কম্পাঙ্ক n-এর মধ্যে সম্পর্ক হলো-",
          "options": [
            "$N=n / t$",
            "$n=t / N$",
            "$n=N / t$",
            "$\\mathrm{N}=\\mathrm{n} / \\mathrm{t}^{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি",
            "whyThisValue": "(ব্যাখ্যায় কোনো টেক্সট নেই, ছবি সংযুক্ত আছে)",
            "steps": [
              "ব্যাখ্যার ছবি: চিত্র"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t1:q2",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি"
        },
        {
          "typeId": 10801,
          "prompt": "পর্যায়বৃত্ত গতি নিচের কোনটি দ্বারা প্রকাশ করা যায়?",
          "options": [
            "বৃত্তাকার পথের গতি",
            "রৈখিক পথে স্প্রিং-এর গতি",
            "সরল দোলকের গতি",
            "সব কয়টিই"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি",
            "whyThisValue": "পর্যাবৃত্ত গতি হলো যে গতি নির্দিষ্ট সময় পর পর একই অবস্থান ও একই দিক পুনরায় অতিক্রম করে। বৃত্তাকার পথে কোনো বস্তুর গতি নির্দিষ্ট সময় পর পর পুনরাবৃত্ত হয়। স্প্রিংয়ের সঙ্গে যুক্ত বস্তুর রৈখিক দোলনও পর্যাবৃত্ত গতি। সরল দোলকের দোলনও নির্দিষ্ট সময় পর পর পুনরাবৃত্ত হয়। অতএব, তিনটিই পর্যাবৃত্ত গতির উদাহরণ। সঠিক উত্তর: (ঘ) সব কয়টিই",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t1:q3",
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি"
        },
        {
          "typeId": 10801,
          "prompt": "দুইটি কণার সরল গতির সমীকরণ $x_1 = \\sin\\left(50\\pi t + \\frac{\\pi}{3}\\right)$ এবং $x_2 = \\cos(50\\pi t)$ । দ্বিতীয় কণাটির বেগের সাপেক্ষে প্রথম কণাটির বেগের দশা পার্থক্য কত?",
          "options": [
            "$-\\frac{\\pi}{6}$",
            "$\\frac{2\\pi}{3}$",
            "$-\\frac{\\pi}{2}$",
            "$\\frac{3\\pi}{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি",
            "whyThisValue": "প্রদত্ত মানসমূহ: $x_1 = \\sin\\left(50\\pi t + \\frac{\\pi}{3}\\right)$ $x_2 = \\cos(50\\pi t)$ বেগের দশা পার্থক্য = ? সূত্র: $v = \\frac{dx}{dt}$, $\\cos(\\theta) = \\sin\\left(\\theta + \\frac{\\pi}{2}\\right)$ সমাধান: প্রথম কণার বেগের সমীকরণ: $v_1 = \\frac{dx_1}{dt} = \\frac{d}{dt} \\left[\\sin\\left(50\\pi t + \\frac{\\pi}{3}\\right)\\right]$ $v_1 = 50\\pi \\cos\\left(50\\pi t + \\frac{\\pi}{3}\\right)$ $v_1 = 50\\pi \\sin\\left(50\\pi t + \\frac{\\pi}{3} + \\frac{\\pi}{2}\\right) = 50\\pi \\sin\\left(50\\pi t + \\frac{5\\pi}{6}\\right)$ দ্বিতীয় কণার বেগের সমীকরণ: $x_2 = \\cos(50\\pi t) = \\sin\\left(50\\pi t + \\frac{\\pi}{2}\\right)$ $v_2 = \\frac{dx_2}{dt} = \\frac{d}{dt} \\left[\\sin\\left(50\\pi t + \\frac{\\pi}{2}\\right)\\right]$ $v_2 = 50\\pi \\cos\\left(50\\pi t + \\frac{\\pi}{2}\\right)$ $v_2 = 50\\pi \\sin\\left(50\\pi t + \\frac{\\pi}{2} + \\frac{\\pi}{2}\\right) = 50\\pi \\sin\\left(50\\pi t + \\pi\\right)$ বেগের দশা পার্থক্য: $\\Delta\\phi = \\phi_1 - \\phi_2$ $\\Delta\\phi = \\left(50\\pi t + \\frac{5\\pi}{6}\\right) - \\left(50\\pi t + \\pi\\right)$ $\\Delta\\phi = \\frac{5\\pi}{6} - \\pi = -\\frac{\\pi}{6}$ সঠিক উত্তর: (A) $-\\frac{\\pi}{6}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t1:q4",
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি"
        },
        {
          "typeId": 10801,
          "prompt": "সরল ছন্দিত স্পন্দনে চলমান বস্তুর ত্বরণ, সরণের_____.",
          "options": [
            "Proportional",
            "Equal",
            "Inversely proportional",
            "Less than"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি",
            "whyThisValue": "$a=-\\omega^{2} x \\Rightarrow a \\propto x$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t1:q5",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি"
        },
        {
          "typeId": 10801,
          "prompt": "গরমের ফলে একটি সেকেন্ড দোলকের দৈর্ঘ্য বৃদ্ধি পেল। এর ফলে দোলকটি দিনে 200 sec ধীরে চলে। পরিবর্তিত দোলনকাল কত?",
          "options": [
            "1.09 sec",
            "0.99 sec",
            "2.004 sec",
            "1.00 sec"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি",
            "whyThisValue": "$\\mathrm{T}^{\\prime}=\\frac{86400 \\times 2}{86400-200}=2.004 \\mathrm{~s}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t1:q6",
          "sourceTag": "GST A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি"
        },
        {
          "typeId": 10801,
          "prompt": "পৃথিবীর ব্যাস বরাবর সুড়ঙ্গের মধ্যে বস্তুর গতি- (i) পর্যাবৃত্ত (ii) স্পন্দন (iii) সরলরৈখিক নিচের কোনটি সঠিক?",
          "options": [
            "i ও ii",
            "ii ও iii",
            "i, ii ও iii",
            "i ও iii"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি",
            "whyThisValue": "পৃথিবীর ব্যাস বরাবর সুড়ঙ্গের মধ্যে বস্তুর গতি একটি সরল ছন্দিত স্পন্দন গতি, যা একটি পর্যাবৃত্ত গতি। যেহেতু ব্যাস বরাবর সুড়ঙ্গ সরলরৈখিক তাই এক্ষেত্রে বস্তুর গতিও সরলরৈখিক হবে।",
            "steps": [
              "ব্যাখ্যার ছবি: চিত্র"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t1:q7",
          "sourceTag": "JU A 24-25 SET-7",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি"
        },
        {
          "typeId": 10801,
          "prompt": "সরল ছন্দিত স্পন্দন সম্পন্ন কণার সর্বোচ্চ বেগ ও সর্বোচ্চ ত্বরণ যথাক্রমে 24 $\\text{ms}^{-1}$ ও 40 $\\text{ms}^{-2}$ হলে কৌণিক কম্পাঙ্ক কত?",
          "options": [
            "$\\frac{3}{2} \\text{ rads}^{-1}$",
            "$\\frac{2}{3} \\text{ rads}^{-1}$",
            "$\\frac{5}{3} \\text{ rads}^{-1}$",
            "$\\frac{1}{4} \\text{ rads}^{-1}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি",
            "whyThisValue": "সর্বোচ্চ বেগ, $V_{\\text{max}} = A\\omega = 24 \\text{ ms}^{-1}$ এবং সর্বোচ্চ ত্বরণ, $a_{\\text{max}} = A\\omega^2 = 40 \\text{ ms}^{-2}$ । এখন, এই দুটি সমীকরণ ব্যবহার করে কৌণিক কম্পাঙ্ক ($\\omega$) বের করা যায়: $\\frac{A\\omega^2}{A\\omega} = \\frac{40}{24}$ $\\omega = \\frac{40}{24} = \\frac{5 \\times 8}{3 \\times 8} = \\frac{5}{3} \\text{ rads}^{-1}$ সুতরাং, কৌণিক কম্পাঙ্ক হলো $\\frac{5}{3} \\text{ rads}^{-1}$ ।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t1:q8",
          "sourceTag": "JU A 2024-25 Set 13",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি"
        },
        {
          "typeId": 10801,
          "prompt": "সরল ছন্দিত গতি সম্পন্নকারী কোনো কণার সর্বোচ্চ বেগ 0.02 m/s ও বিস্তার 0.04m হলে কণাটির পর্যায়কাল-",
          "options": [
            "12.56s",
            "3.256s",
            "3.254s",
            "11.156s"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি",
            "whyThisValue": "$\\begin{aligned} & V=\\omega A \\ \\Rightarrow & 0.02=\\frac{2 \\pi}{T} \\times 0.04 \\ \\Rightarrow & T=12.56 \\mathrm{~sec}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t1:q9",
          "sourceTag": "BUP FST 17-18",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি"
        },
        {
          "typeId": 10801,
          "prompt": "সরল দোল গতিসম্পন্ন একটি কণার গতির সমীকরণ $x = 10 \\sin{\\left ( \\frac{\\pi}{3} t + \\frac{\\pi}{4} \\right )} m$ । ঐ গতির পর্যায়কাল কত?",
          "options": [
            "4 s",
            "6 s",
            "8 s",
            "10 s"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি",
            "whyThisValue": "$x = A \\sin(\\omega t + \\delta)$ এর সাথে $x = 10 \\sin\\left(\\frac{\\pi}{3} t + \\frac{\\pi}{4}\\right)\\ \\mathrm{m}$ তুলনা করে পাই, কৌণিক কম্পাঙ্ক $= \\omega = \\frac{\\pi}{3}$ এবং পর্যায়কাল $T = \\frac{2\\pi}{\\omega} = \\frac{2\\pi}{\\pi / 3} = 6\\ \\mathrm{s}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t1:q10",
          "sourceTag": "RU C 21-22 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি"
        },
        {
          "typeId": 10801,
          "prompt": "একটি সরল দোলকের দোলনকাল T। দোলকটির দৈর্ঘ্য দ্বিগুণ করা হলে পরিবর্তিত দোলনকাল কত হবে?",
          "options": [
            "√2 T",
            "1/2 T",
            "2 T",
            "1/√2 T"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি",
            "whyThisValue": "আমরা জানি, সরলদোলকের দোলনকাল, $\\begin{array}{l} T=2 \\pi \\sqrt{\\frac{L}{g}} \\\\ \\therefore \\mathrm{T} \\propto \\sqrt{\\mathrm{L}} \\\\ \\end{array}$ ; [এখানে L = দোলকের দৈর্ঘ্য, g = অভিকর্ষজ ত্বরণ।] $T_2 = \\sqrt{2}T_1$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t1:q11",
          "sourceTag": "RU C 20-21 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি"
        },
        {
          "typeId": 10801,
          "prompt": "মহাকাশে একটি সেকেন্ড দোলকের কম্পাঙ্ক কত?",
          "options": [
            "0 Hz",
            "1 Hz",
            "2 Hz",
            "অসীম"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি",
            "whyThisValue": "মহাকাশে, $g = 0 \\text{ m/s}^2$ $\\therefore T = 2\\pi\\sqrt{\\frac{L}{g}} = \\infty$ $\\therefore f = \\frac{1}{T} = \\frac{1}{\\infty} = 0\\text{ Hz}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t1:q12",
          "sourceTag": "JU A 21-22 SET F",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি"
        },
        {
          "typeId": 10801,
          "prompt": "সরল ছন্দিত গতিসম্পন্ন কণার গতিপথের মধ্য অবস্থানের জন্য কোনটি সঠিক?",
          "options": [
            "বেগ সর্বনিম্ন,সরণ সর্বোচ্চ",
            "বেগ সর্বাধিক, সরণ সর্বনিম্ন",
            "বেগ সর্বনিম্ন, সরণ সর্বনিম্ন",
            "বেগ সর্বাধিক, সরণ সর্বাধিক"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি",
            "whyThisValue": "সরল ছন্দিত গতিসম্পন্ন (Simple Harmonic Motion) কোনো কণার গতিপথের মধ্য অবস্থানে (Mean Position) গতির বৈশিষ্ট্যগুলো নিচে ব্যাখ্যা করা হলো: সরল ছন্দিত গতির ক্ষেত্রে আমরা জানি:",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t1:q13",
          "sourceTag": "RU C 17-18",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি"
        },
        {
          "typeId": 10801,
          "prompt": "হাত ঘড়ির ঘন্টার কাটার পর্যায়কাল কত?",
          "options": [
            "২৪ ঘণ্টা",
            "১২ ঘণ্টা",
            "৬ ঘণ্টা",
            "১ ঘণ্টা"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি",
            "whyThisValue": "হাত ঘড়ির ঘন্টার কাটার পর্যায়কাল ১২ ঘণ্টা কারণ, ১২ ঘণ্টা পরপর তা একই দশা প্রাপ্ত হয় বা একই স্থানে এসে পৌঁছাই।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t1:q14",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি"
        },
        {
          "typeId": 10801,
          "prompt": "সরল ছন্দিত গতি বা স্পন্দন এর ক্ষেত্রে ত্বরণ-",
          "options": [
            "a=ω2x",
            "a=ωx2",
            "a=ωx",
            "a=-ω2x"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি",
            "whyThisValue": "সরল ছন্দিত স্পন্দনের ক্ষেত্রে :",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t1:q15",
          "sourceTag": "JGCC 24, JU A 10-11 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়বৃত্ত গতি, সরল ছন্দিত গতি"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "ch08-periodic-motion:t2",
      "title": "সরল দোলন গতিসম্পন্ন বস্তুর অন্তরক সমীকরণ",
      "questions": [
        {
          "typeId": 10802,
          "prompt": "সরল ছন্দিত গতিতে স্পন্দনরত দুটি কণার সরণ $x_1 = A \\sin \\omega t$ এবং $x_2 = A \\cos \\omega t$ । যে কোন সময়ে এদের দশা পার্থক্য কত হবে?",
          "options": [
            "$2\\pi$",
            "$\\pi$",
            "$\\pi/2$",
            "$\\pi/4$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সরল দোলন গতিসম্পন্ন বস্তুর অন্তরক সমীকরণ",
            "whyThisValue": "সঠিক উত্তর: (গ) $\\pi/2$ প্রদত্ত কণা দুটির সরণের সমীকরণ হলো: $x_1 = A \\sin \\omega t$ $x_2 = A \\cos \\omega t$ আমরা জানি, $\\cos \\theta = \\sin (\\theta + \\frac{\\pi}{2})$ অথবা $\\sin \\theta = \\cos (\\theta - \\frac{\\pi}{2})$ হয়। সুতরাং, দ্বিতীয় কণার সরণের সমীকরণটিকে আমরা এভাবে লিখতে পারি: $x_2 = A \\sin (\\omega t + \\frac{\\pi}{2})$ এখন, প্রথম কণার দশা $\\phi_1 = \\omega t$ এবং দ্বিতীয় কণার দশা $\\phi_2 = \\omega t + \\frac{\\pi}{2}$ । দুটি কণার দশা পার্থক্য হলো: $\\Delta\\phi = \\phi_2 - \\phi_1$ $\\Delta\\phi = (\\omega t + \\frac{\\pi}{2}) - \\omega t$ $\\Delta\\phi = \\frac{\\pi}{2}$ সুতরাং, দুটি কণার দশা পার্থক্য $\\frac{\\pi}{2}$ হবে।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t2:q1",
          "sourceTag": "GST A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলন গতিসম্পন্ন বস্তুর অন্তরক সমীকরণ"
        },
        {
          "typeId": 10802,
          "prompt": "$6 \\frac{\\mathrm{d}^2 \\mathrm{x}}{\\mathrm{dt}^2} + 150\\mathrm{x} = 0$ তরঙ্গের কৌণিক কম্পাংক কত?",
          "options": [
            "6",
            "5",
            "25",
            "150"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরল দোলন গতিসম্পন্ন বস্তুর অন্তরক সমীকরণ",
            "whyThisValue": "$6 \\frac{\\mathrm{d}^{2} \\mathrm{x}}{\\mathrm{dt}^{2}}+150 \\mathrm{x}=0 \\Rightarrow \\frac{\\mathrm{d}^{2} \\mathrm{x}}{\\mathrm{dt}^{2}}+\\frac{150}{6} \\mathrm{x}=0$ সমীকরণকে $\\frac{\\mathrm{d}^{2} \\mathrm{x}}{\\mathrm{dt}^{2}}+\\omega^{2} \\mathrm{x}=0$ সমীকরণের সাথে তুলনা করে পাই, $\\omega^{2}=\\frac{150}{6}=25 \\therefore$ কৌণিক কম্পাঙ্ক $\\omega=5$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t2:q2",
          "sourceTag": "DU A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলন গতিসম্পন্ন বস্তুর অন্তরক সমীকরণ"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "ch08-periodic-motion:t3",
      "title": "সরল দোলক",
      "questions": [
        {
          "typeId": 10803,
          "prompt": "একটি সরল দোলককে পৃথিবীর কেন্দ্রে নিয়ে গেলে এর পর্যায়কাল কত হবে?",
          "options": [
            "শূন্য",
            "অসীম",
            "অর্ধেক",
            "অপরিবর্তিত"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "পৃথিবীর কেন্দ্রে অভিকর্ষজ ত্বরণ শূন্য, অর্থাৎ $g=0$ । সরল দোলকের পর্যায়কালের সূত্র $T=2\\pi\\sqrt{\\frac{L}{g}}$ এখানে $g=0$ বসালে, $T=2\\pi\\sqrt{\\frac{L}{0}}$ অভিকর্ষজ পুনঃস্থাপন বল না থাকায় দোলকটি দোলন সম্পন্ন করতে পারে না। গাণিতিকভাবে পর্যায়কাল অসীম ধরা হয়। সঠিক উত্তর: (খ) অসীম",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q1",
          "sourceTag": "BUP 25-26 (FST)",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "যেখানে অভিকর্ষজ ত্বরণ g=9.8 $\\text{ms}^{-2}$ সেখানে একটি সেকেন্ড দোলকের দৈর্ঘ্য কত?",
          "options": [
            "99.29 m",
            "99.3 cm",
            "99.29 m²",
            "99.29 cm²"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "সরল দোলকের দোলনকালের সূত্র হলো: $T = 2\\pi\\sqrt{\\frac{L}{g}}$ যেখানে $T$ হলো দোলনকাল, $L$ হলো দোলকের দৈর্ঘ্য এবং $g$ হলো অভিকর্ষজ ত্বরণ। উপরের সূত্র থেকে দোলকের দৈর্ঘ্য $L$ বের করার জন্য সূত্রটিকে এভাবে লেখা যায়: $\\sqrt{\\frac{L}{g}} = \\frac{T}{2\\pi} \\Rightarrow \\frac{L}{g} = \\left(\\frac{T}{2\\pi}\\right)^2 \\Rightarrow L = \\frac{gT^2}{4\\pi^2}$ \"সেকেন্ড দোলক\" হওয়ায় এর দোলনকাল $T = 2$ সেকেন্ড। প্রদত্ত অভিকর্ষজ ত্বরণ $g = 9.8 \\text{ ms}^{-2}$ ও $\\pi \\approx 3.14159$ মানগুলো সূত্রে বসিয়ে পাই: $L = \\frac{9.8 \\times (2)^2}{4\\pi^2} = \\frac{9.8 \\times 4}{4\\pi^2} = \\frac{9.8}{\\pi^2} \\approx \\frac{9.8}{(3.14159)^2} \\approx \\frac{9.8}{9.8696} \\approx 0.993 \\text{ m}$ সেকেন্ড দোলকের দৈর্ঘ্য প্রায় $0.993$ m (মিটার) বা $99.3$ cm (সেন্টিমিটার)।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q2",
          "sourceTag": "KhU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "একটি সরল দোলকের পর্যায়কাল $T = 2\\pi\\sqrt{g^{-1}}$ । দোলকটির দৈর্ঘ্য 4 গুণ বৃদ্ধি করলে ‘g’- এর মান কত গুণ পরিবর্তন হবে?",
          "options": [
            "2 গুণ",
            "4 গুণ",
            "$\\frac{1}{2}$ গুণ",
            "কোনো পরিবর্তন হবে না"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "প্রদত্ত প্রশ্নে সরল দোলকের পর্যায়কালের সূত্র দেওয়া হয়েছে: $T = 2\\pi\\sqrt{g^{-1}}$ । এই সূত্রটি ভুল। সরল দোলকের পর্যায়কালের সঠিক সূত্রটি হলো $T = 2\\pi\\sqrt{\\frac{L}{g}}$ । এখানে $L$ হলো দোলকের দৈর্ঘ্য এবং $g$ হলো অভিকর্ষজ ত্বরণ। প্রশ্ন অনুযায়ী, \"দোলকটির দৈর্ঘ্য 4 গুণ বৃদ্ধি করলে ‘g’- এর মান কত গুণ পরিবর্তন হবে?\" এটি একটি বিভ্রান্তিকর প্রশ্ন কারণ 'g' (অভিকর্ষজ ত্বরণ) হলো একটি মৌলিক ভৌত রাশি যা দোলকের দৈর্ঘ্য পরিবর্তনের সাথে পরিবর্তিত হয় না। 'g'-এর মান স্থানের ওপর নির্ভর করে এবং পৃথিবীর বিভিন্ন স্থানে এর মান সামান্য ভিন্ন হতে পারে, কিন্তু দোলকের দৈর্ঘ্য বাড়ানো বা কমানোর সাথে এর মান পরিবর্তিত হয় না। সুতরাং, দোলকের দৈর্ঘ্য 4 গুণ বৃদ্ধি করলে 'g'-এর মানের কোনো পরিবর্তন হবে না। সঠিক উত্তর: (D) কোনো পরিবর্তন হবে না",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q3",
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "একটি সরল দোলকের দোলনকাল তিনগুন করতে হলে তার দৈর্ঘ্য কতটুকু করতে হবে?",
          "options": [
            "$\\frac{1}{9}$ গুণ",
            "9 গুণ",
            "$\\frac{1}{3}$ গুণ",
            "3 গুণ"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "একটি সরল দোলকের দোলনকাল তিনগুণ করতে হলে তার দৈর্ঘ্য 9 গুণ করতে হবে। কারণ সরল দোলকের দোলনকাল (T) তার দৈর্ঘ্যের (L) বর্গমূলের সমানুপাতিক, অর্থাৎ T ∝ √L। যদি দোলনকাল তিনগুণ (3T) করতে হয়, তাহলে 3T ∝ √L' হবে। উভয় পক্ষকে বর্গ করলে (3T)² ∝ L' বা 9T² ∝ L' হয়। যেহেতু T² ∝ L, তাই 9L ∝ L'। সুতরাং, দৈর্ঘ্য 9 গুণ করতে হবে।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q4",
          "sourceTag": "CU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "একটি সরলদোলক পৃথিবীর কেন্দ্রে নিলে ইহার দোলনকাল হবে-",
          "options": [
            "শূণ্য",
            "অসীম",
            "ভূপৃষ্ঠের চেয়ে কম",
            "ভূপৃষ্ঠের চেয়ে বেশি"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "পৃথিবীর কেন্দ্রে অভিকর্ষজ ত্বরণ $g = 0 , \\text{ms}^{-2}$ । $\\therefore$ দোলনকাল, $T = 2\\pi \\sqrt{\\frac{L}{g}} = 2\\pi \\sqrt{\\frac{L}{0}} = \\infty$ (অসীম) ।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q5",
          "sourceTag": "GST A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "একটি সেকেন্ড দোলকের কার্যকর দৈর্ঘ্য কত? g = 9.8 $\\text{ms}^{-2}$",
          "options": [
            "$9.93 \\text{ m}$",
            "$0.993 \\text{ m}$",
            "$0.983 \\text{ m}$",
            "$99.3 \\text{ m}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "একটি সেকেন্ড দোলকের পর্যায়কাল (T) সর্বদা 2 সেকেন্ড হয়। প্রদত্ত অভিকর্ষজ ত্বরণ (g) হল $9.8 \\text{ ms}^{-2}$ সরল দোলকের পর্যায়কালের সুত্রটি হল $T = 2\\pi \\sqrt{\\frac{L}{g}}$ । এই সুত্রটিকে কার্যকর দৈর্ঘ্যের জন্য পুনর্বিন্যাস করা যেতে পারে: $L = \\frac{T^2g}{4\\pi^2}$ মানগুলো বসিয়ে পাই: $L = \\frac{(2\\text{s})^2 \\times (9.8 \\text{ ms}^{-2})}{4\\pi^2} = \\frac{4 \\times 9.8}{4\\pi^2} = \\frac{9.8}{\\pi^2} \\approx 0.993 \\text{ m}$ কার্যকর দৈর্ঘ্য প্রায় $0.993 \\text{ m}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q6",
          "sourceTag": "Jnu A 24-25(Shift-2)",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "পর্যায়কাল দ্বিগুণ করলে সরল দোলকের দৈর্ঘ্য কতগুণ বৃদ্ধি পাবে?",
          "options": [
            "1/4",
            "½",
            "2",
            "4"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "আমরা জানি, $\\frac{T_{1}}{T_{2}} = \\sqrt{\\frac{L_{1}}{L_{2}}} \\Rightarrow \\frac{T_{1}}{2 T_{1}} = \\sqrt{\\frac{L_{1}}{L_{2}}} \\Rightarrow \\frac{L_{1}}{L_{2}} = \\frac{1}{4} \\therefore L_{2} = 4 L_{1}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q7",
          "sourceTag": "KhU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "পর্যায়কাল দ্বিগুণ করতে সরল দোলকের দৈর্ঘ্য কতগুণ করতে হবে?",
          "options": [
            "$\\frac{1}{4}$",
            "$\\frac{1}{2}$",
            "2",
            "4"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "পর্যায়কাল (T), দোলকের দৈর্ঘ্য L এর বর্গমূলের সমানুপাতিক অর্থাৎ T ∝ √L দৈর্ঘ্য চারগুণ করলে পর্যায়কাল দ্বিগুণ হবে।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q8",
          "sourceTag": "CU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "সরল দোলন গতিসম্পন্ন বস্তুর সর্বোচ্চ গতিশক্তি এর সমীকরণ-",
          "options": [
            "$E = \\frac{1}{2} kA^2$",
            "$E = \\frac{1}{2}m\\omega^2 A^2$",
            "a এবং b উভয়ই",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "সর্বোচ্চ গতিশক্তির সমীকরণ হল $\\frac{1}{2}kA^2$ এবং $\\frac{1}{2}m\\omega^2 A^2$ । এই দুটি সমীকরণই সরল দোলন গতি সম্পন্ন বস্তুর সর্বোচ্চ গতিশক্তিকে প্রকাশ করে। এখানে, $k$ হল বল ধ্রুবক, $m$ হল বস্তুর ভর, $\\omega$ হল কৌণিক কম্পাঙ্ক এবং $A$ হল বিস্তার।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q9",
          "sourceTag": "JnU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "নির্দিষ্ট দৈর্ঘ্যের একটি সরল দোলকের ববের ভর 3 গুণ কমালে পর্যায়কাল কেমন হবে?",
          "options": [
            "3 গুণ কমবে",
            "3 গুণ বাড়বে",
            "9 গুণ বাড়বে",
            "অপরিবর্তিত থাকবে"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "দোলনকাল ববের ভরের ফাংশন না। অর্থাৎ, দোলনকাল ববের ভরের উপর নির্ভর করে না।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q10",
          "sourceTag": "JnU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "একটি কণা A বিস্তারে সরল ছন্দিত স্পন্দনে স্পন্দিত হচ্ছে। সাম্যাবস্থা থেকে কতদূরত্বে কণাটির বিভবশক্তি তার মোট শক্তির এক-চতুর্থাংশ হয়?",
          "options": [
            "$\\frac{\\mathrm{A}}{4}$",
            "$\\frac{\\mathrm{A}}{2}$",
            "$\\frac{\\mathrm{A}}{\\sqrt{2}}$",
            "$\\mathrm{A}\\sqrt{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "বিভব শক্তি = ¼ মোট শক্তি $\\begin{array}{l}\\Rightarrow \\frac{1}{2} K x^{2}=\\frac{1}{4} \\times \\frac{1}{2}\\times K A^{2} \\\\ \\Rightarrow x^{2}=\\frac{1}{4} A^{2} \\\\ \\Rightarrow \\quad x=\\frac{A}{2} \\\\ \\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q11",
          "sourceTag": "DU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "সরল দোলগতি সম্পন্ন কোন বস্তুর সর্বোচ্চ গতিশক্তির সমীকরণ -",
          "options": [
            "$E_{k \\left( \\max \\right )} = \\frac{1}{2} m \\omega^{2} A^{2}$",
            "$E_{k \\left( \\max \\right )} = \\frac{1}{2} m \\omega^{2} k^{2}$",
            "$E_{k \\left( \\max \\right )} = \\frac{1}{2} m \\omega r$",
            "$E_{k \\left( \\max \\right )} = \\frac{1}{2} m \\omega k^{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "k = বল ধ্রুবক, w = কৌণিক কম্পাঙ্ক, A = বিস্তার, m = ভর $\\begin{array}{l}E_{k}(\\text { max })=\\frac{1}{2} k A^{2} \\\\ E_{k}(\\text { max })=\\frac{1}{2} m \\omega^{2} A^{2} \\ {\\left[k=m \\omega^{2}\\right]}\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q12",
          "sourceTag": "JnU A 16-17, ইস্‌হাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "1 m দৈর্ঘ্যের একটি দোলক একটি অর্ধবৃত্তে দোল দেয়। এর ববের ভর 0.1 kg। সর্বনিম্ন অবস্থানে গতিশক্তি কত?",
          "options": [
            "0.098 J",
            "0.049 J",
            "0.98 J",
            "0.49 J"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "সর্বনিম্ন অবস্থানে গতিশক্তি = সর্বোচ্চ অবস্থানে বিভবশক্তি $\\Rightarrow E_{k_{max}} = mgh = 0.1 \\times 9.8 \\times 1 = 0.98 J$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q13",
          "sourceTag": "JU A 24-25 [Set : 4]",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "নির্দিষ্ট দৈর্ঘ্য এর একটি সরল দোলকের ববের ভর 5 গুণ কমালে পর্যায়কাল কেমন হবে?",
          "options": [
            "5 গুণ কমবে",
            "5 গুণ বাড়বে",
            "15 গুণ কমবে",
            "অপরিবর্তিত থাকবে"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "সরলদোলকের দৈর্ঘ্য অপরিবর্তিত রেখে ববের ভর বৃদ্ধি বা হ্রাস করলে দোলকটির দোলনকালের কোনো পরিবর্তন হয় না। কারণ পর্যায়কাল ববের ভরের ওপর নির্ভর করে না।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q14",
          "sourceTag": "JU A 24-25 [Set : 4]",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "সরল দোল গতি সম্পন্ন একটি বস্তু যখন তার সাম্যাবস্থান থেকে 2 cm দূরে, তখন তার গতিশক্তি স্থিতিশক্তির 3 গুণ। বস্তুটির দোলনের বিস্তার কত হবে?",
          "options": [
            "3 cm",
            "1 cm",
            "2 cm",
            "4 cm"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "সরল দোলগতিতে মোট শক্তি $E = \\frac{1}{2}kA^2$ এবং x সরণে স্থিতিশক্তি $U = \\frac{1}{2}kx^2$ গতিশক্তি স্থিতিশক্তির 3 গুণ হলে, $E = K + U = 3U + U = 4U$ $\\frac{1}{2}kA^2 = 4 \\times \\frac{1}{2}kx^2 \\Rightarrow A = 2x = 2 \\times 2 = 4,\\mathrm{cm}$ সঠিক উত্তর: (ঘ) 4 cm",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q15",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "2 N/m স্প্রিং ধ্রুবকবিশিষ্ট কোন স্প্রিংকে শিথিল অবস্থা থেকে 0.1 m সংকুচিত করা হলো। এই অবস্থায় স্প্রিংটির ভেতর শক্তি কত জুল?",
          "options": [
            "0.001 J",
            "0.01 J",
            "0.05 J",
            "0.005 J"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "$U = \\frac{1}{2} kx^2 = \\frac{1}{2} \\times 2 \\times (0.1)^2 = 0.01 J$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q16",
          "sourceTag": "JU A 24-25 [Set : 6]",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "দোলককে খনির ভিতর দিয়ে পাথরের উপর দিয়ে নিলে-",
          "options": [
            "দোলক দ্রুত চলবে",
            "ধীরে চলবে",
            "কোন পরিবর্তন হবে না",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "সরল দোলকের দোলনকালের সূত্রটি হলো: $T = 2 \\pi \\sqrt{\\frac{l}{g}}$ এখানে দোলনকাল ($T$) অভিকর্ষজ ত্বরণের ($g$) বর্গমূলের ব্যস্তানুপাতিক ($T \\propto \\frac{1}{\\sqrt{g}}$) । যখন একটি দোলককে পৃথিবীর অভ্যন্তরে বা খনির ভিতর নিয়ে যাওয়া হয়, তখন পৃথিবীর কেন্দ্রের দূরত্ব কমে যাওয়ার কারণে বা ভূগর্ভে গভীরতা বৃদ্ধির ফলে কার্যকর অভিকর্ষজ ত্বরণের মান ($g$) হ্রাস পায়। অভিকর্ষজ ত্বরণ ($g$) কমে যাওয়ায় দোলকের দোলনকাল ($T$) বৃদ্ধি পায়। দোলনকাল বেড়ে যাওয়ার অর্থ হলো দোলকটির একটি পূর্ণাঙ্গ দোলন সম্পন্ন করতে বেশি সময় লাগবে, অর্থাৎ দোলকটি ধীরে চলবে (সেকেন্ড দোলক হলে এটি সুসময় হারাবে বা স্লো হয়ে যাবে)।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q17",
          "sourceTag": "JU A 2024-25 Set 13",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "সরল ছন্দিত গতিসম্পন্ন বস্তুর সরণের সমীকরণ, x = 2 sin 3t এবং স্প্রিং ধ্রুবক $\\mathrm{k}=30 \\mathrm{Nm}^{-1}$ হলে $\\mathrm{t}=\\frac{\\pi}{9}$ সময়ে এর বিভব শক্তি কত একক?",
          "options": [
            "40",
            "45",
            "80",
            "90"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "$\\mathrm{E}=\\frac{1}{2} k x^{2}, t=\\frac{\\pi}{9}$ সময় $\\mathrm{x}=2 \\sin \\left(3 \\times \\frac{\\pi}{9}\\right) \\therefore \\mathrm{x}=\\sqrt{3} \\therefore E=\\frac{1}{2} \\times 30 \\times 3 \\mathrm{~J}=45 \\mathrm{~J}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q18",
          "sourceTag": "GST A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "স্প্রিং কে টেনে লম্বা করা হলে কোন শক্তি সঞ্চিত হবে?",
          "options": [
            "তাপশক্তি",
            "স্থিতিশক্তি",
            "গতিশক্তি",
            "অন্তস্থশক্তি"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "স্প্রিং কে টেনে লম্বা করা হলে স্থিতিশক্তি সঞ্চিত হবে। যেকোনো বস্তুকে সাম্যাবস্থা থেকে বিচ্চ্যুত করলে তাতে বিভবশক্তি / স্থিতিশক্তি জমা হয়।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q19",
          "sourceTag": "RU C 21-22 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "কোনো সরল দোলকের দোলক পিন্ডের ভর 200 kg, কার্যকর দৈর্ঘ্য 4 m, এবং দোলক পিন্ডের সর্বোচ্চ বেগ 6.30 m/sec হলে, কৌণিক বিস্তার কত?",
          "options": [
            "60°",
            "30°",
            "45°",
            "15°"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "আমরা জানি, $\\theta = \\frac{v_{\\text{max}}}{\\sqrt{\\text{gL}}} = \\frac{6.30}{\\sqrt{9.8 \\times 4}} = 1.006 \\text{ rad} \\approx 60^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q20",
          "sourceTag": "JU A 23-24 SET-N",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "কোন সরল দোলকের দোলক পিণ্ডের ভর এবং সর্বোচ্চ বেগ যথাক্রমে $5 \\text{ gm}$ ও $5 \\text{ ms}^{-1}$ । ভারসাম্য অবস্থান থেকে দোলক পিণ্ডের বিস্তার $60^\\circ$ হলে দোলকটির কার্যকর দৈর্ঘ্য কত?",
          "options": [
            "$5.10 \\text{ m}$",
            "$8.55 \\text{ m}$",
            "$2.55 \\text{ m}$",
            "$3.05 \\text{ m}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "ধরি, দোলকের কার্যকর দৈর্ঘ্য = $x$ সর্বোচ্চ উচ্চতায় স্থিতিশক্তি এবং সর্বোচ্চ বেগের গতিশক্তি সমান। $\\therefore \\frac{1}{2} mv^2 = mgh \\Rightarrow \\frac{1}{2} \\times 5^2 = 9.8 \\times h \\Rightarrow h = 1.2755 \\text{ m}$ উক্ত চিত্র হতে, $\\cos60^\\circ = \\frac{x-h}{x}$ বা, $x \\cos60^\\circ = x - 1.2755$ $x = 2.55 \\text{ m}$",
            "steps": [
              "ব্যাখ্যার ছবি: চিত্র"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q21",
          "sourceTag": "JU A 23-24 SET-L",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "কোনো সরল দোলকের কৌণিক বিস্তার $65^\\circ$ , দোলক পিণ্ডের ভর 100 gm এবং কার্যকর দৈর্ঘ্য 4 m হলে, দোলক পিণ্ডের সর্বোচ্চ বেগ কত?",
          "options": [
            "3.5 m/sec",
            "4.5 m/sec",
            "8.6 m/sec",
            "6.73 m/sec"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "আমরা জানি, $v = \\sqrt{2gL (1 - \\cos\\theta)} = 6.73$ m/sec",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q22",
          "sourceTag": "JU A 23-24 SET-Q",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "সাম্য অবস্থা থেকে একটি সরল দোল গতিসম্পন্ন বস্তুর কি পরিমাণ সরণ হলে এর গতিশক্তি ও স্থিতিশক্তি সমান হবে?",
          "options": [
            "$\\pm \\sqrt{\\left(\\frac{A}{2}\\right)}$",
            "$\\pm \\frac{A}{\\sqrt{3}}$",
            "$\\pm \\frac{A}{\\sqrt{2}}$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "গতিশক্তি = $E_k$ বিভবশক্তি = $E_p$ বিস্তার = $A$ সরণ = $x$ স্প্রিং ধ্রুবক = $k$ $\\begin{array}{l} E_{k}=E_{p} \\Rightarrow \\frac{1}{2} k\\left(A^{2}-x^{2}\\right)=\\frac{1}{2} kx^{2} \\\\ \\Rightarrow A^{2}=x^{2}+x^{2} \\Rightarrow A^{2}=2 x^{2} \\Rightarrow x^{2}=\\frac{A^{2}}{2} \\quad \\therefore x= \\pm \\frac{A}{\\sqrt{2}}\\end{array}$",
            "steps": [
              "ব্যাখ্যার ছবি: চিত্র"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q23",
          "sourceTag": "JU A 21-22 SET M",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "একটি সেকেন্ড দোলকের দৈর্ঘ্য কত?",
          "options": [
            "L = g/π2",
            "L = g2/π2",
            "L = π2g",
            "L = π2/g"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "আমরা জানি, সরল দোলকের দোলনকাল: $T = 2\\pi \\sqrt{\\frac{L}{g}}$ একটি সেকেন্ড দোলকের দোলনকাল $T = 2 \\text{ s}$ । সুতরাং, $2 = 2\\pi \\sqrt{\\frac{L}{g}}$ উভয় পক্ষকে $2$ দ্বারা ভাগ করে পাই: $1 = \\pi \\sqrt{\\frac{L}{g}}$ উভয় পক্ষকে বর্গ করে পাই: $1^2 = (\\pi \\sqrt{\\frac{L}{g}})^2$ $1 = \\pi^2 \\frac{L}{g}$ $L$ এর জন্য সমাধান করে পাই: $L = \\frac{g}{\\pi^2}$ অতএব, সঠিক উত্তর হলো A।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q24",
          "sourceTag": "JU A 20-21 SET C, CU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "সরল ছন্দিত গতিতে চলমান একটি বস্তুর মোট শক্তি E। কম্পাঙ্ক অপরিবর্তিত রেখে বিস্তার দ্বিগুণ করলে সরল ছন্দিত গতিতে চলমান বস্তুটির মোটশক্তি কত হবে?",
          "options": [
            "E",
            "2E",
            "E/2",
            "4E"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "মোট শক্তি, $E=\\frac{1}{2} k A^{2}$ $E \\propto A^{2} \\therefore \\frac{E_{1}}{A_{1}^{2}} = \\frac{E_{2}}{A_{2}^{2}} \\Rightarrow \\frac{E}{A^{2}} = \\frac{E_{2}}{4A^{2}} \\Rightarrow E_{2} = 4E$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q25",
          "sourceTag": "BSMRSTU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        },
        {
          "typeId": 10803,
          "prompt": "মঙ্গল গ্রহের ব্যাসার্ধ ও ভর যথাক্রমে পৃথিবীর ব্যাসার্ধ ও ভরের 0.532 গুণ ও 0.11 গুণ। মঙ্গল গ্রহে একটি সেকেন্ড দোলকের দোলনকাল কত?",
          "options": [
            "4s",
            "3.2s",
            "1.25s",
            "0.75s"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরল দোলক",
            "whyThisValue": "আমরা জানি, $g=\\frac{GM}{R^2}$ পৃথিবীর অভিকর্ষজ ত্বরণ, $g_e=\\frac{GM_e}{R_e^2}$ মঙ্গলের অভিকর্ষজ ত্বরণ, $g_m=\\frac{GM_m}{R_m^2}$ $\\therefore\\frac{g_m}{g_e}=\\frac{GM_m}{R_m^2}\\times\\frac{R_e^2}{GM_e}=\\left(\\frac{R_e}{R_m}\\right)^2\\times\\frac{M_m}{M_e}=\\left(\\frac{R_e}{0.532R_e}\\right)^2\\times\\frac{0.11M_e}{M_e}=0.389$ $\\therefore\\frac{g_e}{g_m}=2.57$ এখন, দোলনকাল, $T\\propto\\sqrt{\\frac{1}{g}}$ $\\therefore\\frac{T_m}{T_e}=\\sqrt{\\frac{g_e}{g_m}}=\\sqrt{2.57}$ $\\therefore T_m=1.6\\times T_e=1.6\\times2=3.2s$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t3:q26",
          "sourceTag": "DU A 03-04",
          "formulaIndex": 0,
          "formulaLabel": "সরল দোলক"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "ch08-periodic-motion:t4",
      "title": "সেকেন্ড দোলক",
      "questions": [
        {
          "typeId": 10804,
          "prompt": "কোন সেকেন্ড দোলকের কার্যকরী দৈর্ঘ্য $1.96$ গুণ করলে এর দোলনকাল হবে-",
          "options": [
            "$2.8 s$",
            "$3.4 s$",
            "$3.92 s$",
            "$1.44 s$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "প্রদত্ত মানসমূহ: দোলাকের আদি দোলনকাল, $T_1 = 2\\text{ s}$ (সেকেন্ড দোলকের ক্ষেত্রে) দোলাকের আদি কার্যকরী দৈর্ঘ্য, $L_1$ দোলাকের পরিবর্তিত কার্যকরী দৈর্ঘ্য, $L_2 = 1.96 \\times L_1$ দোলাকের পরিবর্তিত দোলনকাল, $T_2 = ?$",
            "steps": [
              "সূত্র: সরল দোলকের দোলনকালের সূত্রটি হলো: $T = 2\\pi \\sqrt{\\frac{L}{g}}$ যেখানে $T$ দোলনকাল, $L$ কার্যকরী দৈর্ঘ্য এবং $g$ অভিকর্ষজ ত্বরণ। এখান থেকে পাই, $T \\propto \\sqrt{L}$ অতএব, $\\frac{T_2}{T_1} = \\sqrt{\\frac{L_2}{L_1}}$",
              "সমাধান: প্রদত্ত তথ্য অনুযায়ী, $L_2 = 1.96 L_1$ এবং $T_1 = 2\\text{ s}$ $\\frac{T_2}{2} = \\sqrt{\\frac{1.96 L_1}{L_1}}$ $\\frac{T_2}{2} = \\sqrt{1.96}$ $\\frac{T_2}{2} = 1.4$ $T_2 = 1.4 \\times 2$ $T_2 = 2.8\\text{ s}$ সঠিক উত্তর: (A) $2.8\\text{ s}$"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q1",
          "sourceTag": "GST A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "What is the velocity of an object with a simple rhythmic motion at a distance of a $0.005 \\mathrm{~m}$ if its spread is $0.01 \\mathrm{~m}$ and frequency is $12 \\mathrm{~Hz}$ ?",
          "options": [
            "0.55",
            "0.6",
            "0.7",
            "0.65"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "এখানে, $\\mathrm{A}=0.01 \\mathrm{~m}, f=12 \\mathrm{~Hz}, \\mathrm{x}=0.005, \\mathrm{v}=$ ? $\\begin{array}{l} v=\\omega\\sqrt{A^{2}-x^{2}}=2 \\pi f \\sqrt{A^{2}-x^{2}} \\ =0.65 \\mathrm{~ms}^{-1} \\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q2",
          "sourceTag": "FET 22-23",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "একটি বস্তু সরল ছন্দিত স্পন্দনে চলছে। ৩ সেকেন্ড পরে বস্তুটির বেগ নির্ণয় কর। $x = 10 \\cos \\left(6\\pi t + \\frac{\\pi}{3}\\right)$",
          "options": [
            "133 m/s",
            "-163 m/s",
            "83 m/s",
            "-83 m/s"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "বেগ $= -10 \\sin\\left(6\\pi t + \\frac{\\pi}{3}\\right) \\times 6\\pi = -10 \\sin\\left(6 \\times \\pi \\times 3 + \\frac{\\pi}{3}\\right) \\times 6\\pi = -10 \\sin\\left(18\\pi + \\frac{\\pi}{3}\\right) \\times 6\\pi = -10 \\sin\\left(\\frac{\\pi}{3}\\right) \\times 6\\pi = -\\left(10 \\times \\frac{\\sqrt{3}}{2} \\times 6\\pi\\right) = -163.24 \\approx -163\\ \\mathrm{ms}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q3",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "একটি বস্তু সরল ছন্দিত স্পন্দনে চলমান যার সমীকরণ $x=10 \\cos \\left(6 \\pi t+\\frac{\\pi}{3}\\right)$ । 3 সেকেন্ড পরে বস্তুর ত্বরণ নির্ণয় কর।",
          "options": [
            "$1344 \\mathrm{~m} / \\mathrm{s}^{2}$",
            "$-160 \\mathrm{~m} / \\mathrm{s}^{2}$",
            "$177 \\mathrm{~m} / \\mathrm{s}^{2}$",
            "$-1776 \\mathrm{~m} / \\mathrm{s}^{2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "$t = 3s,$ $x = 10\\cos(6\\pi t + \\frac{\\pi}{3})$ $= 10\\cos(6\\pi \\times 3 + \\frac{\\pi}{3})$ $= 5$ $\\therefore a = -\\omega^2 x$ $= -(6\\pi)^2 \\times 5$ $= -1777 \\text{ms}^{-2}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q4",
          "sourceTag": "FET 21-22",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "সরলদোলন গতির পর্যায়কালের সমীকরণ-",
          "options": [
            "$\\mathrm{g}=4 \\pi^{2} \\frac{\\mathrm{~L}}{\\mathrm{~T}^{2}}$",
            "$\\mathrm{g}=4 \\pi \\frac{\\mathrm{~L}}{\\mathrm{~T}^{2}}$",
            "$g=4 \\pi^{2} \\frac{\\mathrm{~L}}{\\mathrm{~T}}$",
            "$g=4 \\pi \\frac{\\mathrm{~L}}{\\mathrm{~T}}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "সরল দোলকের পর্যায়কালের সূত্র হলো: $T = 2\\pi \\sqrt{\\frac{L}{g}}$ এখানে, $T$ হলো পর্যায়কাল, $L$ হলো সরল দোলকের কার্যকরী দৈর্ঘ্য, এবং $g$ হলো অভিকর্ষজ ত্বরণ। এই সমীকরণটিকে $g$ এর জন্য সমাধান করলে পাই: $T^2 = (2\\pi)^2 \\frac{L}{g}$ $T^2 = 4\\pi^2 \\frac{L}{g}$ $g T^2 = 4\\pi^2 L$ $g = 4\\pi^2 \\frac{L}{T^2}$ সুতরাং, সঠিক সমীকরণটি হলো $g = 4\\pi^2 \\frac{L}{T^2}$ ।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q5",
          "sourceTag": "KhU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "সরল ছন্দিত গতি সম্পন্ন একটি কণার পর্যায়কাল 1 মিনিট হলে কৌণিক বেগ কত rad/s?",
          "options": [
            "0.08",
            "0.10",
            "0.14",
            "0.16"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "$\\omega = \\frac{2\\pi}{T} = \\frac{2\\pi}{60} = \\frac{\\pi}{30} = 0.10 \\text{ rads}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q6",
          "sourceTag": "RU C 24-25",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "কোনো একটি তরঙ্গের সমীকরণ $3 \\frac{d^{2} x}{dt^{2}} + 27 x = 0$ হলে তরঙ্গটির কৌণিক কম্পাঙ্ক কত?",
          "options": [
            "$9 \\text{ rad s}^{-1}$",
            "$\\frac{1}{3} \\text{ rad s}^{-1}$",
            "$27 \\text{ rad s}^{-1}$",
            "$3 \\text{ rad s}^{-1}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "$\\begin{array}{l} 3 \\frac{d^{2} x}{d t^{2}}+2 7 x=0 \\\\ \\Rightarrow \\frac{d^{2} x}{d t^{2}}+9 x=0 \\\\ w^{2}=9 \\\\ \\Rightarrow w=3 \\operatorname{rads}^{-1}\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q7",
          "sourceTag": "BUP FST 21-22",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "সরল ছন্দিত গতির সমীকরণ-",
          "options": [
            "$\\frac{\\mathrm{d}^{2} \\mathrm{x}}{\\mathrm{dt}^{2}}+\\mathrm{k}^{2} \\mathrm{x}^{2}=0$",
            "$\\frac{d^{2} x}{d t^{2}}+\\omega^{2} x=0$",
            "$\\frac{\\mathrm{dx}}{\\mathrm{dt}}+\\omega^{2} \\mathrm{x}=0$",
            "$\\frac{d x}{d t}-\\omega^{2} x=0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "$\\frac{d^{2} x}{d t^{2}}+\\omega^{2} x=0$ ইহা সরল সরল ছন্দিত গতির ব্যবকলনীয় সমীকরন।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q8",
          "sourceTag": "GST A 22-23",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "একটি সরল ছন্দিত দোলকের সর্বোচ্চ বেগ $0.3\\ \\mathrm{ms}^{-1}$ ও বিস্তার $0.06 \\mathrm{~m}$ হলে পর্যায়কাল কত s?",
          "options": [
            "$2 \\pi / 5$",
            "$\\pi / 5$",
            "$\\pi$",
            "$3 \\pi / 2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "$\\begin{aligned} V_{\\text {max }} & =W A \\ \\Rightarrow 0.3 & =\\frac{2 \\pi}{T} \\times 0.06 \\ \\Rightarrow T & =2 \\pi \\times \\frac{0.06}{0.3}\\end{aligned}$ $\\Rightarrow T=\\frac{2 \\pi}{5}~ sec.$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q9",
          "sourceTag": "GST A 22-23",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "কোন স্প্রিংয়ের এক প্রান্তে একটি বস্তু ঝুলালে এটি 10cm প্রসারিত হয়। বস্তুটি একটু টেনে ছেড়ে দিলে কম্পাঙ্ক কত হবে?",
          "options": [
            "1.11Hz",
            "1.57Hz",
            "3.0Hz",
            "4.0Hz"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "স্থিতাবস্থায় $ke=mg\\Rightarrow\\frac{m}{k}=\\frac{e}{g}$ । তাই আলাদা করে ভর বা স্প্রিং ধ্রুবক লাগে না; প্রসারণ $e$ ও $g$ ই যথেষ্ট। $T=2\\pi\\sqrt{\\frac{m}{k}}=2\\pi\\sqrt{\\frac{e}{g}}=2\\pi\\sqrt{\\frac{0.1}{9.8}}\\approx0.635\\text{ s}$ $f=\\frac{1}{T}\\approx1.58\\text{ Hz}\\approx1.57\\text{ Hz}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q10",
          "sourceTag": "BUP FST 20-21",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "সরল ছন্দিত স্পন্দন এর ক্ষেত্রে কোনটি সঠিক সমীকরণ?",
          "options": [
            "$\\frac{d^{2} x}{dy^{2}} + \\omega ^{2} x = 0$",
            "$\\frac{d^{2} x}{dt^{2}} + \\omega ^{2} x = 0$",
            "$\\frac{d^{2} x}{dy^{2}} + \\omega ^{2} t = 0$",
            "$\\frac{d^{2} x}{dy^{2}} + \\omega ^{2} y = 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "$\\frac{d^{2} x}{dt^{2}} + \\omega ^{2} x = 0$ সরল দোলন গতির ব্যবকলনীয় সমীকরন। যেখানে $\\omega$ দ্বারা কৌণিক কম্পাঙ্ক বুঝায়।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q11",
          "sourceTag": "JnU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "একটি সরল দোলকের দোলনকাল 50% বাড়াতে এর কার্যকর দৈর্ঘ্যের পরিবর্তন কত হবে?",
          "options": [
            "25%",
            "100%",
            "125%",
            "67%"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "$T=2\\pi.\\sqrt{\\frac{L}{g}}$",
            "steps": [
              "দোলনকাল 50% বৃদ্ধি করলে নতুন দোলনকাল, T' = T+(50÷100)T=1.5T তবে, $\\frac{T'}{T}=\\sqrt{\\frac{L'}{L}}$",
              "=> $1.5=\\sqrt{\\frac{L'}{L}}$ => $L'=2.25L$",
              "কার্যকর দৈর্ঘের পরিবর্তন, $\\delta L\\ =\\ \\left(2.25-1\\right)$ = 1.25 $\\therefore$ শতকরায় = 125%"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q12",
          "sourceTag": "DU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "একটি অগ্রগামী তরঙ্গের সমীকরণ y= 0.2sin(18πt - 3πx/100), x, y মিটারে ও t সেকেন্ডে প্রকাশিত, তরঙ্গের কম্পাংক ও বেগ যথাক্রমে Hz ও $\\text{ms}^{-1}$ এ কত?",
          "options": [
            "9, 300",
            "18, 300",
            "9, 600",
            "18, 600"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "$y=a \\sin \\left(\\omega t-\\frac{2 \\pi}{\\lambda} x\\right)$ এর সাথে তুলনা করে পাই",
            "steps": [
              "$\\begin{array}{l} \\omega=18 \\pi \\\\ \\Rightarrow 2 \\pi f=18 \\pi \\\\ \\Rightarrow f=9 H z \\\\ \\frac{2 \\pi x}{\\lambda}=\\frac{3 \\pi x}{100} \\\\ \\Rightarrow \\lambda=\\frac{200}{3} m \\\\ \\therefore V=f \\lambda=9 \\times \\frac{200}{3} \\ =600 \\mathrm{~ms}^{-1} \\end{array}$"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q13",
          "sourceTag": "BUP FST 18 19",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "সরল দোলন গতিসম্পন্ন কোনো বস্তুকণার গতির সমীকরণ x=20sin(31t-π/6), সর্বাধিক বেগ কত m/s?",
          "options": [
            "520",
            "640",
            "580",
            "620"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "ওপরের প্রদত্ত সমীকরণের সাথে তুলনা করে, $A=20, \\omega=31$ সর্বোচ্চ গতিবেগ $\\mathrm{V}_{\\max }=\\omega \\mathrm{A}=31 \\times 20=620$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q14",
          "sourceTag": "BUP FST 18 19, SUST A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "সরল ছন্দিত গতিতে স্পন্দনরত দুটি কণার সরণ x1 = Asinωt এবং x2 = Acosωt, যে কোন সময়ে এদের মধ্যে দশা পার্থক্য কত হবে?",
          "options": [
            "2π",
            "π",
            "π/2",
            "π/4"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "আমরা জানি, $x = A\\sin(\\omega t + \\delta)$ (যেখানে $\\delta \\to$ আদি দশা) এখানে, $x _{1}=Asin(\\omega t)$ $x_2=A\\ Cos\\left(wt\\right)\\ A\\ Sin\\ \\left(\\pi/2+wt\\right)$ $=A\\ Sin\\ \\left(wt+\\pi/2\\right)$ বলা যায়, $x_1$ ও $x_2$ এর মধ্যে শুধু থেকেই $\\pi/2$ দশা পার্থক্য থাকবে। আর স্বাভাবিকভাবেই বুঝা যায় $Sin\\ Graph$ শূন্য বা সাম্যবস্থা থেকে শুরু হয় এবং $Cos\\ Graph\\ 1$ বা শীর্ষমান থেকে শুরু হয়। তাই তাদের মধ্যে $\\pi/2$ দশা পার্থক্য থাকে।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q15",
          "sourceTag": "DU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "সরল ছন্দিত গতি সম্পন্ন একটি কণার গতির সমীকরণ $y=10 \\sin (\\omega t+\\delta)$ , পর্যায়কাল $4 \\mathrm{~s}$ হলে, কৌণিক কম্পাঙ্ক কত?",
          "options": [
            "$2.5 \\mathrm{rad} \\mathrm{s}^{-1}$",
            "$10 \\mathrm{rad} \\mathrm{s}^{-1}$",
            "$1.57 \\mathrm{rad} \\mathrm{s}^{-1}$",
            "$0.57 \\mathrm{rad} \\mathrm{s}^{-1}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "কৌণিক কম্পাঙ্ক= $\\omega =2\\pi /T$ পর্যায়কাল= $T=4sec$",
            "steps": [
              "কৌণিক কম্পাঙ্ক, $\\omega = \\frac{2\\pi}{T} = \\frac{2\\pi}{4} = \\frac{\\pi}{2} = 1.57 \\text{ rad/s}$"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q16",
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "কোনো সরল দোলকের গোলক পিন্ডের ভর ও সর্বোচ্চ বেগ যথাক্রমে 300 gm এবং $6.30 \\text{ ms}^{-1}$ । দোলকটিতে গোলক পিন্ডের কৌণিক বিস্তার $60^\\circ$ হলে কার্যকর দৈর্ঘ্য কত?",
          "options": [
            "4 m",
            "6 m",
            "3 m",
            "কোনোটি নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "ধরি, দোলনটির কার্যকরী দৈর্ঘ্য $=$ x সর্বোচ্চ বেগে গতিশক্তি এবং সর্বোচ্চ উচ্চতার স্থিতিশক্তি সমান। $\\therefore \\frac{1}{2}mv^2 = mgh$ $\\Rightarrow \\frac{1}{2} \\times 6.3^2 = 9.8 \\times h \\Rightarrow h = 2.025$ চিত্র থেকে পাই, $\\cos 60^\\circ = \\frac{x-h}{x} \\Rightarrow x\\cos 60^\\circ = x - 2.025$ $\\therefore x = 4.05 \\approx 4 \\text{ m}$",
            "steps": [
              "ব্যাখ্যার ছবি: চিত্র"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q17",
          "sourceTag": "JU A 23-24 SET-I",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "সরল দোল গতি সম্পন্ন একটি কণার বিস্তার 0.02 m এবং কম্পাঙ্ক 2.5 Hz হলে এর সর্বোচ্চ দ্রুতি কত হবে?",
          "options": [
            "0.05 $\\text{ms}^{-1}$",
            "0.125 $\\text{ms}^{-1}$",
            "0.157 $\\text{ms}^{-1}$",
            "0.314 $\\text{ms}^{-1}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "$\\mathrm{V}_{\\max }=\\omega \\mathrm{A}=2 \\pi \\mathrm{fA}=2 \\pi \\times 2.5 \\times 0.02=2 \\pi \\times \\frac{5}{2} \\times \\frac{2}{100}=0.314 \\mathrm{~ms}^{-1}$",
            "steps": [
              "দেয়া আছে, বিস্তার A = 0.02m কম্পাঙ্ক $f = 2.5 hz$",
              ".: কৌণিক কম্পাঙ্ক, $\\omega = 2\\pi f = 2\\pi \\times 2.5 = 15.7079633$ .: সর্বোচ্চ বেগ, $V_{max} = \\omega A = 15.7079633 \\times 0.02 = 0.314159266$"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q18",
          "sourceTag": "DU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "একটি তারের ভিতর দিয়ে সাইনুসোইডাল তরঙ্গ প্রবাহিত হলে তারের কণার সর্বোচ্চ দ্রুতি vs । তারের একটি কণার সর্বোচ্চ সরণের অর্ধেক হলে ঐ কণার দ্রুতি হলো -",
          "options": [
            "vs /2",
            "$\\frac{\\sqrt{3}}{2} v_{s}$",
            "2 vs",
            "$\\frac{3}{4} v_{s}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "কৌণিক কম্পাঙ্ক $\\omega$ , বিস্তার A, সরণ x, হলে=> $V_s = \\omega A$ $V = \\omega\\sqrt{ A² - x²} = \\omega \\sqrt{A² - (A²/4) }$ ; x = A/2 = $\\omega (\\frac{\\sqrt{3}}{2} A) = \\frac{\\sqrt{3}}{2} V_s$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q19",
          "sourceTag": "DU A 18-19, তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "পৃথিবী পৃষ্ঠে একটি সেকেন্ড দোলকের কার্যকরী দৈর্ঘ্য কত? [g =9.81 $\\text{ms}^{-2}$]",
          "options": [
            "0.248",
            "9.81",
            "0.252",
            "0.994"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "পর্যায়কাল T=2s, কার্যকরী দৈর্ঘ্য L ও অভিকর্ষজ ত্বরণ g=9.81 m/s² হলে, $T = 2 \\pi \\sqrt{\\frac{L}{g}} \\implies L = 0.994 m$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q20",
          "sourceTag": "CU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "$4 \\frac{d^{2} x}{dt^{2}} + 16 x = 0$ সমীকরণটি একটি সরল ছন্দিত স্পন্দন বর্ণন করে। এর স্পন্দনের কৌণিক কম্পাঙ্ক কত?",
          "options": [
            "4 $\\text{rad s}^{-1}$",
            "16 $\\text{rad s}^{-1}$",
            "2 $\\text{rad s}^{-1}$",
            "$\\frac{1}{2}$ $\\text{rad s}^{-1}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "$4 \\frac{d^{2} x}{dt^{2}} + 16 x = 0$ $\\frac{d^{2} x}{dt^{2}} + 4 x = 0$ সরল দোলকের ব্যবকলনীয় সমীকরন, $\\frac{d^{2} x}{dt^{2}}$ +ω² x=0 এর সাথে তুলনা করে পাই কৌণিক কম্পাঙ্ক w² = 4 .: w = 2 rad/s",
            "steps": [
              "কৌণিক কম্পাংক ও কৌণিক বেগ একই কম্পাঙ্ক ও কৌণিক বেগ আলাদা"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q21",
          "sourceTag": "RU C 20-21 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "একটি সরল দোলক, x এর দৈর্ঘ্য অপর একটি সরল দোলক, y এর দৈর্ঘ্যের 3 গুণ। y দোলকের দোলনকাল $\\frac{1}{3}$ sec হলে, x এর দোলনকাল কত হবে?",
          "options": [
            "$\\sqrt{3}$ sec",
            "$\\frac{\\sqrt{3}}{2}$ sec",
            "3 sec",
            "$\\frac{1}{\\sqrt{3}}$ sec"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "সরলদোলকের দোলনকাল, $T=2 \\pi \\sqrt{\\frac{L}{g}}$ ; [এখানে L = দোলকের দৈর্ঘ্য, g = অভিকর্ষজ ত্বরণ।] $\\therefore \\mathrm{T} \\propto \\sqrt{\\mathrm{L}}$",
            "steps": [
              "$L_x = 3 L_y$ $L_y = L_y$ $T_x = ?$",
              "$T_y = \\frac{1}{3}$ $\\frac{T_x}{T_y} = \\sqrt{\\frac{L_x}{L_y}}$ $\\Rightarrow T_x = \\sqrt{\\frac{3 L_y}{L_y}} \\times \\frac{1}{3}$ $\\Rightarrow T_x = \\frac{\\sqrt{3}}{3}$ $\\Rightarrow T_x = \\frac{1}{\\sqrt{3}} \\text{ sec}$"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q22",
          "sourceTag": "RU C 20-21 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "যদি একটি সরল দোলকের বিস্তার দ্বিগুণ করা হয়, তাহলে সরল দোলকটির পর্যায়কাল-",
          "options": [
            "দ্বিগুণ হবে",
            "অর্ধেক হবে",
            "চারগুণ হবে",
            "অপরিবর্তিত থাকবে"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "সরল দোলকের পর্যায়কাল বিস্তারের উপর নির্ভর করে না । অর্থাৎ,দোলকের বিস্তার দ্বিগুণ করা হয়, তাহলে সরল দোলকটির পর্যায়কাল এর পরিবর্তন হবে না । অর্থাৎ, $T=2\\pi\\sqrt{\\frac{L}{g}}$ সরল দোলকের পর্যায়ে কাল দোলকের কার্যকরী দৈর্ঘ্য ও অভিকর্ষজ ত্বরণের উপর নির্ভরশীল। দোলনের দোলনকাল ববের ভর ,আকৃতি, উপাদানের ওপর নির্ভর করে না।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q23",
          "sourceTag": "DU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "সরল দোলন গতিসম্পন্ন কোনো কণার ত্বরণ -",
          "options": [
            "$\\alpha = \\omega x^{2}$",
            "$\\alpha = - \\omega ^{2} x$",
            "$3 x^{2}$",
            "$\\alpha = \\omega ^{2} x$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "কৌণিক কম্পাঙ্ক w, সময় t, আদিদশা $\\delta$ , বিস্তার A হলে, সরণ, $x = A \\sin(\\omega t + \\delta)$; বেগ, $v = A \\omega \\cos(\\omega t + \\delta)$; ত্বরণ, $a = -A \\omega^{2} \\sin(\\omega t + \\delta) = -\\omega^{2} x$ $[A \\sin(\\omega t + \\delta) = x]$",
            "steps": [
              "(শুদ্ধি নোট: অপশনগুলোতে ত্বরণের প্রতীক $a$-এর পরিবর্তে $\\alpha$ Chorcha-র মুদ্রণ/OCR ত্রুটি; সঠিক সম্পর্ক $a = -\\omega^2 x$।)"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q24",
          "sourceTag": "MCC 24, CU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "$\\frac{d^2x}{dt^2}+25x=0$ সমীকরণটি একটি সরল ছন্দিত স্পন্দন বর্ণনা করে । এই স্পন্দনের কৌণিক কম্পাঙ্ক কত?",
          "options": [
            "$100\\ rads^{-1}$",
            "$50\\ rads^{-1}$",
            "$10\\ rads^{-1}$",
            "$5\\ rads^{-1}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "$\\frac{d^2x}{dt^2}+5^2x=0\\ \\ \\therefore\\omega=5\\ rads^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q25",
          "sourceTag": "DU A 15-16, DU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "সরল ছন্দিত গতিসম্পন্ন একটি কণার গতির সমীকরণ $\\mathbf{y}=$ $4 \\sin [2 \\pi(360 t-0.2)] ;$ কণাটির বিস্তার কত ?",
          "options": [
            "360",
            "0.2",
            "4",
            "2"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "$X = A\\sin{\\left ( \\omega t \\right )}$ এর সাথে তুলনা করে পাই A=4, যেখানে A বিস্তার নির্দেশ করে।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q26",
          "sourceTag": "CU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "সরল ছন্দিত স্পন্দনরত কোনো কণার গতি সরণের সর্বোচ্চ অবস্থান থেকে শুরু হলে আদি দশা হবে-",
          "options": [
            "$\\rm \\frac{\\pi}{2}$",
            "$\\rm \\pi$",
            "0",
            "$\\rm \\frac{3\\pi}{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "বিস্তার অবস্থান থেকে যাত্রা শুরু হলে বা সরণের সর্বোচ্চ অবস্থান থেকে শুরু হলে আদি দশা হবে π/2",
            "steps": [
              "ব্যাখ্যার ছবি: চিত্র"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q27",
          "sourceTag": "JU A 19-20 SET P, ইস্‌হাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "সরল দোলন গতির ক্ষেত্রে বলের বৈশিষ্ট্য-",
          "options": [
            "বলের মান সাম্যাবস্থান থেকে সরণের মানের ব্যস্তানুপাতিক",
            "বল সর্বদা একটি নির্দিষ্ট বিন্দু অভিমুখী",
            "সদা ঘূর্ণায়মান",
            "বল হবে সরল রৈখিক"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "সরল ছন্দিত স্পন্দন গতির ক্ষেত্রে বল সর্বদা একটি নির্দিষ্ট বিনন্দু অভিমুখী থাকে। কারণ বল হচ্ছে ভর ও ত্বরণের গুণফলের সমান। সরল ছন্দিত গতি ত্বরণ সরণের সমানুপাতিক এবং সাম্যবস্থান থেকে বিপরীতমুখী।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q28",
          "sourceTag": "RU C 15-16",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "15 kg ভরের এক শিশু 4m দৈর্ঘ্যের একটি দোলনায় ঝুলছে। দোলনের বিস্তার 0.5m। দোলন কাল কত?",
          "options": [
            "6 s",
            "5 s",
            "8 s",
            "4 s"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "পর্যায়কাল = $T$ কার্যকরী দৈর্ঘ্য= $L=4m$ অভিকর্ষজ ত্বরণ = $g=9.8m/s²$ $T=2 \\pi \\sqrt{\\frac{\\mathrm{L}}{\\mathrm{g}}}=2 \\times 3.14 \\times \\sqrt{\\frac{4}{9.8}}=4 \\mathrm{~s}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q29",
          "sourceTag": "JU A 17-18 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "একটি কণা একটি বৃত্তাকার পথে প্রতি মিনিটে 300 বার আবর্তন করে। এর পর্যায়কাল কত?",
          "options": [
            "0.2 s",
            "0.3 s",
            "0.4 s",
            "0.5 s"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "কোনো কণার একটি বৃত্তাকার পথ একবার আবর্তন করতে যে সময় লাগে তাকে পর্যায়কাল বলে।",
            "steps": [
              "$300$ বার আবর্তনে সময় লাগে $= 60\\text{ s}$ $1$ বার আবর্তনে সময় লাগে $= \\frac{60}{300}\\text{ s}$ $= 0.2\\text{ s}$",
              "$T=\\frac{60}{300}=0.2 \\mathrm{~s}$"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q30",
          "sourceTag": "JU A 16-17 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "একটি সরলদোলক A এর দৈর্ঘ্য অপর একটি দোলক B এর দৈর্ঘ্যের 4 গুণ।দোলক B এর দোলনকাল 2.5 sec হলে A এর দোলনকাল কত হবে?",
          "options": [
            "10",
            "15",
            "5",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "$\\begin{aligned} & \\frac{T_{A}}{T_{B}}=\\sqrt{\\frac{L_{A}}{L_{B}}}=\\sqrt{\\frac{4 L}{L}}=2 \\ \\Rightarrow & T_{A}=2 \\times 2.5=5 \\mathrm{~sec}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q31",
          "sourceTag": "RU H 15-16",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "একটি বস্তু সর্বোচ্চ বিস্তার 5.0 m এবং 8.0 s দোলনকালে সরল ছন্দিত গতি সম্পন্ন । বস্তুটির সর্বোচ্চ বেগ কত?",
          "options": [
            "3.93 m/s",
            "3.13 m/s",
            "7.81 m/s",
            "6.20 m/s"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "বিস্তার A = 5m পর্যায়কাল T = 8s কৌণিক কম্পাঙ্ক $\\omega$ হলে, $V_{\\max}=\\omega A=\\frac{2\\pi}{T}A=\\frac{2\\times3.1416\\times5}{8}=3.93\\ m/s$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q32",
          "sourceTag": "DU A 09-10",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "একটি সেকেন্ড দোলকের দোলনকাল পরিবর্তিত হয়ে 1 সেকেন্ডে পরিণত হয়েছে। সঠিক দোলন কাল পাওয়ার জন্য এর দৈর্ঘ্য -",
          "options": [
            "বাড়াতে হবে",
            "কমাতে হবে",
            "কিছুই করতে হবে না",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "দোলনকাল দৈর্ঘের বর্গমুলে সমানুপাতিক।তাই দোলনকাল বাড়াতে হলে দৈর্ঘ বাড়াতে হবে।",
            "steps": [
              "সরলদোলকের দোলনকাল, $\\begin{array}{l} T=2 \\pi \\sqrt{\\frac{L}{g}} \\\\ \\therefore \\mathrm{T} \\propto \\sqrt{\\mathrm{L}} \\\\ \\end{array}$ ; [এখানে L = দোলকের দৈর্ঘ্য, g = অভিকর্ষজ ত্বরণ।]"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q33",
          "sourceTag": "RU H 14-15",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "সরল দোলকের পর্যাকালের সমীকরণ কোনটি?",
          "options": [
            "$T = 2 \\pi \\sqrt{\\frac{L}{g}}$",
            "$T = \\frac{1}{2 \\pi} \\sqrt{\\frac{L}{g}}$",
            "$T = 2 \\pi \\sqrt{\\frac{g}{L}}$",
            "$T = \\frac{1}{2 \\pi} \\sqrt{\\frac{g}{L}}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "সরল দোলকের পর্যায়কাল এর কার্যকরী দৈর্ঘ্যের বর্গমূলের সমানুপাতিক এবং অভিকর্ষজ ত্বরণের বর্গমূলের ব্যস্তানুপাতিক। সরল দোলকের পর্যায়কাল ববের ভরের উপর নির্ভর করে না। সরল দোলকের পর্যায়কালের সমীকরণ, $T=2 \\pi \\sqrt{\\frac{L}{g}}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q34",
          "sourceTag": "JU A 13-14 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "একটি সরল দোলকপিন্ডের সর্বোচ্চ ত্বরণ হয় কোন বিন্দুতে?",
          "options": [
            "সর্বোচ্চ বিস্তার বিন্দুতে",
            "মাঝের সর্বনিম্ন বিন্দুতে (শূন্য বিস্তার বিন্দু)",
            "উপরের ক ও খ এর মাঝামাঝি কোন বিন্দুতে",
            "দোলকপিন্ডটি সমত্বরণে নড়ে, তাই সর্বোচ্চ ত্বরণের কোনো বিশেষ বিন্দু নেই"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "$a = - \\omega^2 A \\sin (\\omega t + \\delta)$",
            "steps": [
              "$\\therefore$ সর্বোচ্চ ত্বরণে $~~~~~~~~ \\sin (\\omega t + \\delta) = 1$",
              "$\\therefore ~~~~~~~~ \\omega t + \\delta = 90^\\circ$",
              "$\\therefore$ দশা $= 90^\\circ$",
              "$\\therefore$ সর্বোচ্চ বিস্তার বিন্দুতে সর্বোচ্চ ত্বরণ হয়।",
              "ব্যাখ্যার ছবি: চিত্র"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q35",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "একটি সরল দোলকের দোলনকাল পৃথিবীর কেন্দ্রে কত?",
          "options": [
            "0 s",
            "∞ s",
            "980 s",
            "বলা যাবে না"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "$T = 2\\pi \\cdot \\sqrt{\\frac{l}{g}}$",
            "steps": [
              "দোলনকালের সাথে অভিকর্ষজ ত্বরণের ব্যস্তানুপাতিক সম্পর্ক।",
              "ভু অভ্যন্তরে গেলে অভিকর্ষজ ত্বরণের মান কমতে থাকবে এরফলে দোলনকাল বাড়তে থাকবে কিন্তু একদম কেন্দ্রে নিয়ে গেলে দোলনকাল অসীম হবে। কারণ, g এর মান একমাত্র কেন্দ্রেই শূণ্য,বাকিজায়গায় এরমান পৃষ্ঠের চেয়ে কম। একই কথা মহাকাশে গেলে প্রযোজ্য হবে।",
              "কেন্দ্রে অভিকর্ষজ ত্বরনের মান শুন্য। তাই দোলনকাল অসীম হবে।"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q36",
          "sourceTag": "RU H 10-11",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "সরল দোলকের চতুর্থ সূত্র কোনটি?",
          "options": [
            "দৈর্ঘ্যের সূত্র",
            "ত্বরণের সূত্র",
            "সমকাল সূত্র",
            "ভরের সূত্র"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "সরল দোলকের সূত্রসমূহ ১ম সূত্র বা সমকাল সূত্র: কৌণিক বিস্তার অল্প হলে এবং দোলকের কার্যকরী দৈর্ঘ্য অপরিবর্তিত থাকলে কোন নির্দিষ্ট স্থানে একটি সরল দোলকের প্রতিটি দোলনের জন্য সমান সময় লাগবে। ২য় সূত্র বা দৈর্ঘ্যের সূত্র: কৌণিক বিস্তার অল্প হলে কোন নির্দিষ্ট স্থানে সরল দোলকের দোলনকাল, এর কার্যকরী দৈর্ঘ্যের বর্গমূলের সমানুপাতিক। ৩য় সূত্র বা ত্বরণের সূত্র: কৌণিক বিস্তার অল্প হলে এবং দোলকের কার্যকরী দৈর্ঘ্য অপরিবর্তিত থাকলে এর দোলনকাল অভিকর্ষজ ত্বরণের বর্গমূলের ব্যস্তানুপাতিক। ৪র্থ সূত্র বা ভরের সূত্র: কৌণিক বিস্তার অল্প হলে এবং কার্যকরী দৈর্ঘ্য অপরিবর্তিত থাকলে কোন নির্দিষ্ট স্থানে সরল দোলকের দোলনকাল ববের ভর, আয়তন, উপাদান ইত্যাদির উপর নির্ভর করে না ।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q37",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "$4\\frac{d^2x}{dt^2}+100x=0$ সমীকরণ দ্বারা বর্ণিত সরল ছন্দিত গতির কৌণিক কম্পাঙ্ক?",
          "options": [
            "$4\\ rads^{-1}$",
            "$100\\ rads^{-1}$",
            "$25\\ rads^{-1}$",
            "$5\\ rads^{-1}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "$4 \\frac{d^{2} x}{dt^{2}} + 100 x = 0$ $\\frac{d^{2} x}{dt^{2}} + 25 x = 0$ সরল দোলকের ব্যবকলনীয় সমীকরন, $\\frac{d^{2} x}{dt^{2}}$ +ω² x=0 এর সাথে তুলনা করে পাই কৌণিক কম্পাঙ্ক w² = 25 .: w = 5 rad/s",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q38",
          "sourceTag": "DU A 07-08",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "একটি সরল দোলকের দোলনকাল $T$ । দোলকটির দৈর্ঘ্য দ্বিগুণ করা হলে পরিবর্তিত দোলনকাল হবে?",
          "options": [
            "$\\sqrt{2}T$",
            "$2T$",
            "$\\frac{1}{2}T$",
            "$\\frac{1}{\\sqrt{2}}T$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "$T=2\\pi\\sqrt{\\frac{L}{g}}$ দৈর্ঘ্য, $L$ দ্বিগুণ হলে, পরিবর্তীত দোলনকাল $=\\sqrt{2}T$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q39",
          "sourceTag": "DU A 06-07",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "0.2m দৈর্ঘ্য বিশিষ্ট একটি সরল দোলকের দোলন কাল 0.9 sec পাওয়া গেল। দোলনকাল 1.8 sec করতে হলে, দোলকটির দৈর্ঘ্য হবে-",
          "options": [
            "0.1m",
            "0.28 m",
            "0.4 m",
            "0.8 m"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "দোলনকাল 1.8 sec করতে হলে, দোলকটির দৈর্ঘ্য হবে- $L_{2}$ দোলন কাল = $T_{2}=1.8s$ আদি পর্যায় কাল = $T_{1}=0.9s$ আদি দৈর্ঘ্য = $L_{1}=0.2m$",
            "steps": [
              "$\\left(\\frac{\\mathrm{T}{2}}{\\mathrm{~T}{1}}\\right)^{2}=\\frac{\\mathrm{L}{2}}{\\mathrm{~L}{1}} \\Rightarrow \\frac{\\mathrm{L}{2}}{0.2}=\\left(\\frac{1.8}{0.9}\\right)^{2} \\Rightarrow \\mathrm{L}{2}=0.8 \\mathrm{~m}$"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q40",
          "sourceTag": "DU A 02-03",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "সরল ছন্দিত স্পন্দনশীল একটি কনার দোলনকাল ১০সেকেন্ড। কোন সমীকরণটি এর ত্বরণ 'a' এবং সরণ 'x' এর সম্পর্ক প্রকাশ করে?",
          "options": [
            "a = -10πx",
            "a = -(20π)x",
            "a = -(2π/10)2x",
            "a = -(20π)2x"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "$\\begin{aligned} a & =-\\omega^{2} x \\ & =-\\left(\\frac{2 \\pi}{T}\\right)^{2} x \\ & =-\\left(\\frac{2 \\pi}{10}\\right)^{2} x\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q41",
          "sourceTag": "RU G 16-17",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        },
        {
          "typeId": 10804,
          "prompt": "একটি সরল দোলনগতির বিস্তার A এবং দোলনকাল T এর সর্বোচ্চ বেগ কত?",
          "options": [
            "$\\frac{2 \\pi A}{T}$",
            "$\\frac{2 A}{T}$",
            "$\\frac{2 \\pi A}{3}$",
            "None"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সেকেন্ড দোলক",
            "whyThisValue": "একটি সরল দোলনগতির বিস্তার A এবং দোলনকাল T হলে, কৌণিক কম্পাঙ্ক = $\\omega =2\\pi /T$ সর্বোচ্চ বেগ = $V {max}$ $\\begin{aligned} & V{\\text {max }}=w A \\ \\Rightarrow & V_{\\text {max }}=\\frac{2 \\pi }{T} A\\end{aligned}$ $\\Rightarrow V_{\\text {max }}=\\frac{2 \\pi A}{T}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t4:q42",
          "sourceTag": "DU A 00-01",
          "formulaIndex": 0,
          "formulaLabel": "সেকেন্ড দোলক"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "ch08-periodic-motion:t5",
      "title": "স্প্রিং দোলক",
      "questions": [
        {
          "typeId": 10805,
          "prompt": "একটি k স্প্রিংধ্রুবক বিশিষ্ট ভরহীন স্প্রিং-কে সঙ্কুচিত করে m ভরের একটি বলকে নিক্ষেপ করা হলো। বলটিকে v বেগ অর্জনের জন্য স্প্রিংটিকে কী পরিমাণ সঙ্কুচিত করতে হবে? (A massless spring with force constant k launches a ball of mass m. In order for the ball to reach a speed v, by what displacement x should the spring be compressed?)",
          "options": [
            "$x = v \\sqrt{\\frac{m}{k}}$",
            "$x = v^2 \\sqrt{\\frac{k}{m}}$",
            "$x = \\frac{vk}{m}$",
            "$x = v \\sqrt{\\frac{k}{m}}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্প্রিং দোলক",
            "whyThisValue": "$E_p = E_k \\Rightarrow \\frac{1}{2}mv^2 = \\frac{1}{2}kx^2 \\Rightarrow x^2 = \\frac{mv^2}{k} \\therefore x = v\\sqrt{\\frac{m}{k}}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t5:q1",
          "sourceTag": "DU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং দোলক"
        },
        {
          "typeId": 10805,
          "prompt": "L দৈর্ঘ্য ও k স্প্রিং ধ্রুবক বিশিষ্ট একটি স্প্রিং কে কেটে সমান চার টুকরা করা হলে প্রতি টুকরার স্প্রিং ধ্রুবক কত হবে?",
          "options": [
            "k/4",
            "k/2",
            "2k",
            "4k"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্প্রিং দোলক",
            "whyThisValue": "k স্প্রিং ধ্রুবক বিশিষ্টি একটি স্প্রিং কে সমান n ভাগে ভাগ করলে প্রতিটুকরার স্প্রিং ধ্রুবক হবে nk.. Ans: 4k",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t5:q2",
          "sourceTag": "GST A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং দোলক"
        },
        {
          "typeId": 10805,
          "prompt": "কোন স্প্রিং-এর এক প্রান্তে একটি বস্তু ঝুলালে সেটি 39.2 m প্রসারিত হয়। বস্তুটিকে একটু টেনে ছেড়ে দিলে স্প্রিং-এর দোলনকাল কত হবে?",
          "options": [
            "$2\\pi\\text{ s}$",
            "$\\frac{2}{3}\\pi\\text{ s}$",
            "$\\frac{4}{3}\\pi\\text{ s}$",
            "$4\\pi\\text{ s}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্প্রিং দোলক",
            "whyThisValue": "প্রদত্ত মানসমূহ: প্রসারণ, $l = 39.2\\text{ m}$ অভিকর্ষজ ত্বরণ, $g = 9.8\\text{ m/s}^2$ দোলনকাল, $T = ?$",
            "steps": [
              "সূত্র: স্প্রিং-এর দোলনকালের সূত্রটি হলো: $T = 2\\pi \\sqrt{\\frac{l}{g}}$",
              "সমাধান: মান বসিয়ে পাই, $T = 2\\pi \\sqrt{\\frac{39.2}{9.8}}$ $T = 2\\pi \\sqrt{4}$ $T = 2\\pi \\times 2$ $T = 4\\pi\\text{ s}$ সুতরাং, স্প্রিং-এর দোলনকাল $4\\pi\\text{ s}$ হবে। সঠিক উত্তর: (D) $4\\pi\\text{ s}$"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t5:q3",
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং দোলক"
        },
        {
          "typeId": 10805,
          "prompt": "$50 \\text{ Nm}^{-1}$ স্প্রিং ধ্রুবকবিশিষ্ট একটি স্প্রিংকে সমান তিন ভাগে কাটা হলো। প্রতিটি খণ্ডের স্প্রিং ধ্রুবক কত?",
          "options": [
            "$50 \\text{ Nm}^{-1}$",
            "$100 \\text{ Nm}^{-1}$",
            "$150 \\text{ Nm}^{-1}$",
            "$17 \\text{ Nm}^{-1}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্প্রিং দোলক",
            "whyThisValue": "এখানে, $N$ = টুকরোর বা খণ্ডের সংখ্যা $K$ = সুত্রর স্প্রিং ধ্রুবক $n_1$ = টুকরোর অংশ $k_1$ = টুকরোর স্প্রিং ধ্রুবক $k_2 = \\frac{3 \\times 50}{1} = 150 \\text{ Nm}^{-1}$",
            "steps": [
              "$n_1k_1=n_2k_2 \\Rightarrow k_2 = \\frac{n_1k_1}{n_2} = \\frac{NK}{n}$ ."
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t5:q4",
          "sourceTag": "JU A 24-25 SET-2",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং দোলক"
        },
        {
          "typeId": 10805,
          "prompt": "m ভরের একটি বস্তু একটি অনুভূমিক স্প্রিং-এর সাথে সংযুক্ত আছে। স্প্রিংটি A পরিমাণ প্রসারিত করে ছেড়ে দেওয়া হলে এটি T পর্যায়কাল নিয়ে ঘর্ষণবিহীন তলে স্পন্দিত হতে থাকল। যদি বস্তুর ভর 4m করা হয় তবে নতুন পর্যায়কাল কত হবে?",
          "options": [
            "2T",
            "T",
            "4T",
            "T/4"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্প্রিং দোলক",
            "whyThisValue": "বস্তুর ভর 4m করা হয় তবে নতুন পর্যায়কাল = $T_{2}$ আদি পর্যায় কাল = $T_{1}=T$ আদি ভর =m নতুন ভর =4m $T=2 \\pi \\sqrt{\\frac{m}{K}} ;$ সুতরাং, $T \\propto \\sqrt{\\mathrm{m}}$ $\\frac{\\mathrm{T}{2}}{\\mathrm{~T}{1}}=\\sqrt{\\frac{\\mathrm{m}{2}}{\\mathrm{~m}{1}}}=\\sqrt{\\frac{4 \\mathrm{~m}}{\\mathrm{~m}}} \\therefore \\mathrm{T}{2}=2 \\mathrm{~T}{1}=2 \\mathrm{~T}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t5:q5",
          "sourceTag": "DU A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং দোলক"
        },
        {
          "typeId": 10805,
          "prompt": "একটি স্প্রিং এর একক প্রান্তে 50 kg ভরের একটি বস্তু 2.28 s পর্যায়কালেস্পন্দিত হচ্ছে। বস্তুটির কৌণিক কম্পাঙ্ক কত?",
          "options": [
            "$\\frac{\\pi}{1.14}\\ \\text{rads}^{-1}$",
            "$\\frac{\\pi}{2.28}\\ \\text{ms}^{-1}$",
            "$\\frac{\\pi}{200}\\ \\text{ms}^{-1}$",
            "$\\frac{\\pi}{50}\\ \\text{rads}^{-1}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্প্রিং দোলক",
            "whyThisValue": "$\\omega = \\frac{2\\pi}{T} = \\frac{2\\pi}{2.28} = \\frac{\\pi}{1.14}\\ \\text{rads}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t5:q6",
          "sourceTag": "JU A 24-25 SET-7",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং দোলক"
        },
        {
          "typeId": 10805,
          "prompt": "একটি আদর্শ স্প্রিং-এর শেষ প্রান্তে ঝুলানো একটি ভর (m) এবং পর্যায়কাল (T) নিয়ে উলম্বভাবে স্পন্দিত হয়। এখন স্পন্দনের বিস্তার দ্বিগুণ করা হলে, নতুন দোলনকাল হবে-",
          "options": [
            "T",
            "2T",
            "T/2",
            "4T"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্প্রিং দোলক",
            "whyThisValue": "একটি আদর্শ স্পিং এর পর্যায়কাল বিস্তারের উপর নির্ভর করে না । কারন স্প্রিং এর দৈর্ঘ্য বৃদ্ধি e, অভিকর্ষজ ত্বরণ g হলে পর্যায়কাল, $T = 2 \\pi \\sqrt{\\frac{e}{g}}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t5:q7",
          "sourceTag": "DU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং দোলক"
        },
        {
          "typeId": 10805,
          "prompt": "যদি m ভরবিশিষ্ট সরল ছন্দিত দোলকের বল ধ্রুবক k কে দ্বিগুণ করা হয় তবে দোলকের আদি দোলনকাল T পরিবর্তিত হয় নিম্নরুপে-",
          "options": [
            "T/√2",
            "√2T",
            "2T",
            "1/2T"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্প্রিং দোলক",
            "whyThisValue": "$\\mathrm{T} \\propto \\frac{1}{\\sqrt{\\mathrm{k}}}$ $m$ ভর বিশিষ্ট একটি সরল দোলকের বল ধ্রুবক k দ্বিগুণ করা হলে দোলকের আদি দোলনকাল T এর পরিবর্তন হবে $\\frac{\\mathrm{T}}{\\sqrt{2}}$ আকারে।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t5:q8",
          "sourceTag": "DU A 01-02",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং দোলক"
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "ch08-periodic-motion:t7",
      "title": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া",
      "questions": [
        {
          "typeId": 10807,
          "prompt": "একটি দোলকের দৈর্ঘ্য, অপরটির 4 গুণ। দ্বিতীয়টির দোলনকাল 4s হলে, প্রথমটির দোলনকাল কত?",
          "options": [
            "4 s",
            "8 s",
            "2 s",
            "1 s"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া",
            "whyThisValue": "সরল দোলকের সূত্রানুসারে, দোলনকাল $T$ তার কার্যকরী দৈর্ঘ্যের $L$ বর্গমূলের সমানুপাতিক। $T \\propto \\sqrt{L}$ এই সম্পর্ক থেকে আমরা লিখতে পারি: $\\frac{T_1}{T_2} = \\sqrt{\\frac{L_1}{L_2}}$ তথ্য বিশ্লেষণ প্রশ্নে দেওয়া তথ্যগুলো হলো: দ্বিতীয় দোলকের দৈর্ঘ্য = $L_2$ প্রথম দোলকের দৈর্ঘ্য, $L_1 = 4L_2$ (যেহেতু এটি দ্বিতীয়টির ৪ গুণ) দ্বিতীয় দোলকের দোলনকাল, $T_2 = 4s$ প্রথম দোলকের দোলনকাল, $T_1 =?$",
            "steps": [
              "সমাধান সূত্রে মানগুলো বসিয়ে পাই: $\\frac{T_1}{4} = \\sqrt{\\frac{4L_2}{L_2}}$ $\\frac{T_1}{4} = \\sqrt{4}$ $\\frac{T_1}{4} = 2$ $T_1 = 4 \\times 2$ $T_1 = 8s$"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t7:q1",
          "sourceTag": "BUP FST 21-22",
          "formulaIndex": 0,
          "formulaLabel": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া"
        },
        {
          "typeId": 10807,
          "prompt": "স্প্রিং এর দোলনের ক্ষেত্রে দোলনকালের সমীকরণ কত?",
          "options": [
            "$T = 2 \\pi \\sqrt{\\frac{m}{k}}$",
            "$T = \\frac{1}{2 \\pi} \\sqrt{\\frac{m}{k}}$",
            "$T = 2 \\pi \\sqrt{\\frac{k}{m}}$",
            "$T = \\frac{1}{2 \\pi} \\sqrt{\\frac{k}{m}}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া",
            "whyThisValue": "$a \\propto x$ অর্থাৎ ত্বরণ সরণের সমানুপাতিক এবং বিপরীতমুখি যা সরল দোলকের শর্ত। স্পন্দনের দোলনকাল, $\\mathrm{T}=\\frac{2 \\pi}{\\omega}=\\frac{2 \\pi}{\\sqrt{\\frac{\\mathrm{K}}{x}}}=2 \\pi \\sqrt{\\frac{m}{\\mathrm{~K}}}$ স্প্রিং-এর উলম্ব এবং অনুভূমিক স্পন্দনের দোলনকাল সমান হবে।",
            "steps": [
              "(শুদ্ধি নোট: ব্যাখ্যায় $\\sqrt{\\frac{K}{x}}$ হলো $\\sqrt{\\frac{K}{m}}$-এর মুদ্রণ ত্রুটি; সঠিক রূপ $T = \\frac{2\\pi}{\\omega} = \\frac{2\\pi}{\\sqrt{k/m}} = 2\\pi\\sqrt{\\frac{m}{k}}$।)"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t7:q2",
          "sourceTag": "CU-A 19-20 Set-1",
          "formulaIndex": 0,
          "formulaLabel": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া"
        },
        {
          "typeId": 10807,
          "prompt": "একটি সরল দোলকের দোলনকাল T; দোলকটির দৈর্ঘ্য দ্বিগুণ হলে পরিবর্তিত দোলনকাল কত হবে?",
          "options": [
            "$\\frac{T}{\\sqrt{2}}$",
            "$\\sqrt{2} T$",
            "$2 T$",
            "$\\frac{T}{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া",
            "whyThisValue": "পর্যায়কাল T, কার্যকরী দৈর্ঘ্য L ও অভিকর্ষজ ত্বরণ g হলে, $\\mathrm{T}=2 \\pi \\sqrt{\\frac{\\mathrm{L}}{\\mathrm{g}}}$ $\\mathrm{T} \\propto \\sqrt{\\mathrm{L}}$ অর্থাৎ $\\mathrm{L}$ এর মান দ্বিগুণ করলে $\\mathrm{T}$ এর মান $\\sqrt{2}$ গুণ বৃদ্ধি পাবে।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t7:q3",
          "sourceTag": "CU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া"
        },
        {
          "typeId": 10807,
          "prompt": "একটি সরল ছন্দিত দোলকের পর্যায়কালের ফর্মূলা কোনটি ?",
          "options": [
            "$T = 2 \\pi \\sqrt{\\frac{m}{k}}$",
            "$T = 2 \\pi \\sqrt{\\frac{k}{m}}$",
            "$T = 4 \\pi \\sqrt{\\frac{\\omega}{k}}$",
            "$T = 2 \\pi \\sqrt{\\omega k}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া",
            "whyThisValue": "সরল ছন্দিত স্পন্দনের : • পর্যায়কাল, $\\mathrm{T}=2 \\pi \\sqrt{\\frac{\\mathrm{m}}{\\mathrm{k}}}$ কম্পাঙ্ক, $f=\\frac{1}{2 \\pi} \\sqrt{\\frac{k}{m}} \\cdot$ কৌণিক কম্পাঙ্ক $\\omega$ $=\\sqrt{\\frac{k}{m}}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t7:q4",
          "sourceTag": "CU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া"
        },
        {
          "typeId": 10807,
          "prompt": "একটি সরল দোলকের বিস্তার দিগুন করা হলে এর পর্যায়কাল পূর্বের পর্যায়কালের ------",
          "options": [
            "দিগুন হবে",
            "অর্ধেক হবে",
            "সমান হবে",
            "চারগুন হবে"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া",
            "whyThisValue": "পর্যায়কাল বিস্তারের উপর নির্ভরশীল নয়। পর্যায়কাল সরল দোলকের কার্যকরী দৈর্ঘ্য ও অভিকর্ষজ ত্বরণের মান এর ওপর নির্ভর করে। বিস্তার ও ববের ভর, উপাদানের উপর নয়।",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t7:q5",
          "sourceTag": "CU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া"
        },
        {
          "typeId": 10807,
          "prompt": "একটি সেকেন্ড দোলকের দৈর্ঘ্য 4 গুন করলে দোলনকাল কত হবে?",
          "options": [
            "5s",
            "6s",
            "3s",
            "4s"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া",
            "whyThisValue": "সরলদোলকের দোলনকাল, $\\begin{array}{l} T=2 \\pi \\sqrt{\\frac{L}{g}} \\\\ \\therefore \\mathrm{T} \\propto \\sqrt{\\mathrm{L}} \\\\ \\end{array}$ ; [এখানে L = দোলকের দৈর্ঘ্য, g = অভিকর্ষজ ত্বরণ।] $T \\propto \\sqrt{4} \\Rightarrow T \\propto 2$ অর্থাৎ দৈর্ঘ্য চারগুণ করূলে দোলনকাল পূর্বের দ্বিগুণ হবে।",
            "steps": [
              "সেকেন্ড দোলকের দোলনকাল ২ সেকেন্ড। ২গুণ হওয়ার পর দোলনকাল ৪সেকেন্ড।"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t7:q6",
          "sourceTag": "CU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া"
        },
        {
          "typeId": 10807,
          "prompt": "একটি স্থির লিফটের মধ্যে রাখা একটি সরল দোলকের দোলনকাল T , যদি দোলকটি লিফটের সাথে উপরের দিকে g/4 ত্বরণ নিয়ে উঠে তাহলে দোলকটির দোলনকাল হবে-",
          "options": [
            "0.321 T",
            "0.894 T",
            "2.212 T",
            "0.312 T"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া",
            "whyThisValue": "স্থির লিফটে কার্যকরী ত্বরণ শুধুমাত্র অভিকর্ষজ ত্বরণ $g$ এর সমান। তখন দোলনকাল: $T = 2\\pi\\sqrt{\\frac{l}{g}}$ — (i)",
            "steps": [
              "যখন লিফটটি $a$ ত্বরণে উপরে উঠে, তখন দোলকের ওপর একটি নিম্নমুখী কাল্পনিক বল (Pseudo force) কাজ করে। ফলে কার্যকরী ত্বরণ ( $g'$ ) বৃদ্ধি পায়: $g' = g+a$ যেহেতু লিফটটি $a = \\frac{g}{4}$ ত্বরণে উপরে উঠছে, তাই: $g' = g + \\frac{g}{4} = \\frac{5g}{4}$",
              "নতুন দোলনকাল হবে: $T' = 2\\pi\\sqrt{\\frac{l}{g'}} = 2\\pi\\sqrt{\\frac{l}{\\frac{5g}{4}}}$ $T' = 2\\pi\\sqrt{\\frac{4l}{5g}} = \\sqrt{\\frac{4}{5}} \\times \\left(2\\pi\\sqrt{\\frac{l}{g}}\\right)$",
              "সমীকরণ (i) হতে মান বসিয়ে পাই: $T' = \\sqrt{\\frac{4}{5}}T = \\frac{2}{\\sqrt{5}}T$",
              "দোলকটির নতুন দোলনকাল হবে $\\frac{2}{\\sqrt{5}}T$ ।"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t7:q7",
          "sourceTag": "JU A 19-20 SET-C",
          "formulaIndex": 0,
          "formulaLabel": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া"
        },
        {
          "typeId": 10807,
          "prompt": "একটি সরল দোলকের দোলন কাল T, দৈর্ঘ্য দ্বিগুন হলে পরিবর্তিত দোলন কাল কত?",
          "options": [
            "2T",
            "T/√2",
            "T/2",
            "T√2"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া",
            "whyThisValue": "$T \\propto \\sqrt{L}$; এখন, $\\frac{T_{2}}{T_{1}} = \\sqrt{\\frac{L_{2}}{L_{1}}} \\Rightarrow T_{2} = T_{1} \\times \\sqrt{2} = \\sqrt{2}T$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t7:q8",
          "sourceTag": "JU A 18-19 SET A",
          "formulaIndex": 0,
          "formulaLabel": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া"
        },
        {
          "typeId": 10807,
          "prompt": "দুটি সরল দোলকের দোলনকালের অনুপাত $1:2$ হলে, কার্যকর দৈর্ঘ্যের অনুপাত কত?",
          "options": [
            "$1:\\sqrt{2}$",
            "$1:4$",
            "$1:2$",
            "$2:1$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া",
            "whyThisValue": "$\\begin{array}{l}T_{1}: T_{2}=1: 2 \\\\ \\Rightarrow \\frac{T_{1}}{T_{2}}=\\frac{1}{2} \\\\ \\frac{T_{1}}{T_{2}}=\\sqrt{\\frac{L_{1}}{L_{2}}} \\\\ \\Rightarrow \\frac{L_{1}}{L_{2}}=\\left(\\frac{T_{1}}{T_{2}}\\right)^{2}=\\left(\\frac{1}{2}\\right)^{2} \\\\ \\therefore L_{1} L_{2}=1: 4\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t7:q9",
          "sourceTag": "JU A 18-10 SET D",
          "formulaIndex": 0,
          "formulaLabel": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া"
        },
        {
          "typeId": 10807,
          "prompt": "ধরি, দুইটি সরল দোলক A এবং B । যদি A এর দৈর্ঘ্য B এর অর্ধেক এবং A এর দোলনকাল 3s হয়, তবে B এর দোলনকাল কত ?",
          "options": [
            "5.25 s",
            "4.24 s",
            "3.45 s",
            "6.20 s"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া",
            "whyThisValue": "A এর দোলনকাল 3s হলে, $T_{A}=3s$ B এর দোলনকাল হবে= $T_{B}$ A এর দৈর্ঘ্য= $L_{A}=L/2$ B এর দৈর্ঘ্য = $L_{B}=L$ $\\frac{T_A}{T_B}=\\sqrt{\\frac{L_A}{L_B}}=\\sqrt{\\frac{1}{2}}\\ \\ \\Rightarrow T_B=\\sqrt{2}\\times3=4.24\\ s$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t7:q10",
          "sourceTag": "DU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া"
        },
        {
          "typeId": 10807,
          "prompt": "পর্যায়কাল দ্বিগুণ করতে সরল দোলকের দৈর্ঘ্য কতগুণ করতে হবে?",
          "options": [
            "1/4",
            "1/2",
            "2",
            "4"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া",
            "whyThisValue": "আদি সময়কাল $=T_{1}$ পরিবর্তিত সময়কাল $=T_{2}$ $T_{2}=2 T_{1}$ আদি দৈর্ঘ্য $=L_{1}$ পরিবর্তিত দৈর্ঘ্য $=L_{2}$ $\\begin{aligned}\\left(\\frac{T_{2}}{T_{1}}\\right)^{2} & =\\frac{L_{2}}{L_{1}} \\ \\Rightarrow & \\frac{L_{2}}{L_{1}}=\\left(\\frac{2 T_{1}}{T_{1}}\\right)^{2}=4 \\ \\therefore L_{2} & =4 L_{1}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t7:q11",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া"
        },
        {
          "typeId": 10807,
          "prompt": "কোন দোলক ঘড়িকে কোন খনিতে নিয়ে গেলে কি ঘটবে?",
          "options": [
            "সময় হারাবে",
            "সময় লাভ করবে",
            "সময় একই থাকবে",
            "ঘড়িটি বন্ধ হয়ে যাবে"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া",
            "whyThisValue": "পর্যায়কাল T, কার্যকরী দৈর্ঘ্য L ও অভিকর্ষজ ত্বরণ g হলে, $T = 2 \\pi \\sqrt{\\frac{L}{g}}$ $T \\propto \\sqrt{\\frac{1}{g}}$ খনিতে অভিকর্ষীয় ত্বরনের মান কম হবে ফলে দোলনকাল বেশি হবে অর্থাৎ ধীরে চলবে ফলে সময় হারাবে। $T\\downarrow$ Fast, সময় লাভ",
            "steps": [
              "$T\\uparrow$ Slow, সময় হারাবে"
            ]
          },
          "signature": "fullmd:ch08-periodic-motion:t7:q12",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া"
        },
        {
          "typeId": 10807,
          "prompt": "একটি সেকেন্ড দোলকের দৈর্ঘ্য তাপের ফলে এমনভাবে বৃদ্ধি পেল যে দোলনকালে পরিবর্তিত হয়ে 2.05 সেকেন্ড হল। পরিবর্তিত অবস্থায় দোলকটি ঘন্টায় কত সেকেন্ড দেরীতে যাবে?",
          "options": [
            "97",
            "1.1",
            "56",
            "87"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া",
            "whyThisValue": "ধরি, দোলনকাল $T_1$ এবং পরিবর্তিত দোলনকাল $T_2$ । সূত্রানুসারে ঘড়িটি ধীরে চললে, $\\frac{T_{2}}{T_{1}} = \\frac{3600}{3600 - x}$ বা, $\\frac{2.05}{2} = \\frac{3600}{3600 - x}$ বা, $x = 87.80\\ \\mathrm{sec}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t7:q13",
          "sourceTag": "RU H 12-13",
          "formulaIndex": 0,
          "formulaLabel": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া"
        },
        {
          "typeId": 10807,
          "prompt": "যদি একটি দোলকের পর্যায়কাল T এবং দৈর্ঘ্য L হয় তাহলে-",
          "options": [
            "$T \\propto \\frac{1}{\\sqrt{L}}$",
            "$T \\propto \\sqrt{L}$",
            "$T \\propto \\frac{1}{L}$",
            "$T \\propto L$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া",
            "whyThisValue": "$\\mathrm{T}=2 \\pi \\sqrt{\\frac{\\mathrm{L}}{\\mathrm{g}}} \\quad \\therefore \\mathrm{T} \\propto \\sqrt{\\mathrm{L}}$",
            "steps": []
          },
          "signature": "fullmd:ch08-periodic-motion:t7:q14",
          "sourceTag": "JU A 11-12 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "দোলক ঘড়ি দ্রুত বা ধীরে যাওয়া"
        }
      ]
    }
  ]
};
