import type { FullBankChapterData } from '../../physics/fullBank/types';

export const FULL_BANK_M2_CH04_POLYNOMIAL: FullBankChapterData = {
  "subject": "math",
  "paper": 2,
  "chapterNumber": 4,
  "chapterId": "p2-ch04-polynomial",
  "chapterNameBn": "বহুপদী ও বহুপদী সমীকরণ",
  "sourceKind": "full-md",
  "totalMcqCount": 164,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "p2-ch04-polynomial:t1",
      "mappedTypeId": 40401,
      "title": "ত্রিঘাত সমীকরণ সংক্রান্ত",
      "questions": [
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t1:q1",
          "typeId": 40401,
          "formulaIndex": 0,
          "formulaLabel": "ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "$x^3 + px + q = 0$ সমীকরণটির মূলগুলো $\\alpha$, $\\beta$, $\\gamma$ হলে, $(\\alpha + \\beta - \\gamma)(\\beta + \\gamma - \\alpha)(\\gamma + \\alpha - \\beta)$ এর মান কত?",
          "options": [
            "$8p$",
            "$8q$",
            "$-8p$",
            "$-8q$"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU Unit-A 2025-26, KhU A 25-26",
          "explanation": {
            "formulaUsed": "ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "$8q$।",
            "steps": [
              "প্রদত্ত সমীকরণটি হলো $x^3 + px + q = 0$। এই সমীকরণটির মূলগুলো $\\alpha$, $\\beta$, $\\gamma$। মূল ও সহগের সম্পর্ক থেকে আমরা পাই: $\\alpha + \\beta + \\gamma = 0$ (কারণ $x^2$ এর সহগ $0$) $\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha = p\\alpha\\beta\\gamma = -q$ এখন, আমাদের $(\\alpha + \\beta - \\gamma)(\\beta + \\gamma - \\alpha)(\\gamma + \\alpha - \\beta)$ এর মান নির্ণয় করতে হবে। যেহেতু $\\alpha + \\beta + \\gamma = 0$, আমরা লিখতে পারি: $\\alpha + \\beta = -\\gamma\\beta + \\gamma = -\\alpha\\gamma + \\alpha = -\\beta$ এই মানগুলো প্রদত্ত রাশিতে বসিয়ে পাই: $(\\alpha + \\beta - \\gamma) = (-\\gamma - \\gamma) = -2\\gamma(\\beta + \\gamma - \\alpha) = (-\\alpha - \\alpha) = -2\\alpha(\\gamma + \\alpha - \\beta) = (-\\beta - \\beta) = -2\\beta$ সুতরাং, $(\\alpha + \\beta - \\gamma)(\\beta + \\gamma - \\alpha)(\\gamma + \\alpha - \\beta) = (-2\\gamma)(-2\\alpha)(-2\\beta) = -8\\alpha\\beta\\gamma$ আমরা জানি, $\\alpha\\beta\\gamma = -q$। অতএব, $-8\\alpha\\beta\\gamma = -8(-q) = 8q$ সুতরাং, $(\\alpha + \\beta - \\gamma)(\\beta + \\gamma - \\alpha)(\\gamma + \\alpha - \\beta)$ এর মান হলো $8q$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t1:q2",
          "typeId": 40401,
          "formulaIndex": 0,
          "formulaLabel": "ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "$x^3 - x^2 + x - 1 = 0$ সমীকরণের দুটি মূল $1$ ও $i$ হলে অন্য মূলের মান হবে-",
          "options": [
            "$-1$",
            "$0$",
            "$-i^2$",
            "$-i$"
          ],
          "correctIndex": 3,
          "sourceTag": "GST A 25-26",
          "explanation": {
            "formulaUsed": "ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "$-i$।",
            "steps": [
              "প্রদত্ত সমীকরণ, $x^3 - x^2 + x - 1 = 0$ দুটি মূল $1$ ও $i$ সমীকরণের সহগগুলো বাস্তব, তাই জটিল মূল $i$-এর অনুবন্ধী $-i$ অপর একটি মূল হবে। যাচাই: $x^3 - x^2 + x - 1 = (x - 1)(x^2 + 1) = (x - 1)(x - i)(x + i) = 0$ অতএব, অন্য মূলটি $\\boxed{-i}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t1:q3",
          "typeId": 40401,
          "formulaIndex": 0,
          "formulaLabel": "ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "x3+ ax² + bx + c = 0 সমীকরণের মূলগুলো সমান্তর প্রগমনে থাকলে একটি মূল নিচের কোনটি?",
          "options": [
            "-a",
            "a/3",
            "-a/3",
            "-3a"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 25-26 (Shift-1)",
          "explanation": {
            "formulaUsed": "ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "-a/3।",
            "steps": [
              "আমরা জানি যে, একটি ত্রিঘাত সমীকরণ $x^3 + ax^2 + bx + c = 0$ এর মূলগুলি যদি সমান্তর প্রগমনে (Arithmetic Progression) থাকে, তবে আমরা মূলগুলিকে $p-d$, $p$, এবং $p+d$ দ্বারা প্রকাশ করতে পারি, যেখানে $p$ হলো মধ্যপদ এবং $d$ হলো সাধারণ অন্তর। ভিয়েটার সূত্র (Vieta's formulas) অনুসারে, মূলগুলির যোগফল হলো: (p-d) + p + (p+d) = -(x² এর সহগ)/(x³ এর সহগ) $3p = -\\frac{a}{1}3p = -a$ এখন, $p$ এর মান বের করার জন্য উভয় পক্ষকে $3$ দ্বারা ভাগ করি: $p = -\\frac{a}{3}$ যেহেতু $p$ হলো সমান্তর প্রগমনের একটি মূল, তাই $-a/3$ এই সমীকরণের একটি মূল। সুতরাং, সঠিক উত্তর হলো $-a/3$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t1:q4",
          "typeId": 40401,
          "formulaIndex": 0,
          "formulaLabel": "ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "x³-6x² + 12x - 16 = 0 সমীকরণের একটি মূল 1+ √3i হলে বাস্তব মূলটি কত?",
          "options": [
            "1",
            "2",
            "3",
            "4"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 25-26 (Shift-1)",
          "explanation": {
            "formulaUsed": "ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "4।",
            "steps": [
              "যেহেতু, প্রদত্ত সমীকরণটি একটি ত্রিঘাত সমীকরণ, এর তিনটি মূল থাকবে। যদি একটি মূল $1 + \\sqrt{3}i$ হয়, তবে এর অনুবন্ধী মূল $1 - \\sqrt{3}i$ হবে, কারণ জটিল মূলগুলি অনুবন্ধী জোড়ায় থাকে। ধরি, সমীকরণের তিনটি মূল হলো $\\alpha$, $\\beta$, এবং $\\gamma$। এখানে, $\\alpha = 1 + \\sqrt{3}i$ এবং $\\beta = 1 - \\sqrt{3}i$। ধরি, তৃতীয় মূলটি (বাস্তব মূল) $\\gamma = x$। আমরা জানি, একটি ত্রিঘাত সমীকরণ $ax^3 + bx^2 + cx + d = 0$ এর মূলগুলির যোগফল হলো $-\\frac{b}{a}$। প্রদত্ত সমীকরণটি হলো $x^3 - 6x^2 + 12x - 16 = 0$। এই সমীকরণে $a = 1$, $b = -6$, $c = 12$, এবং $d = -16$। অতএব, মূলগুলির যোগফল $\\alpha + \\beta + \\gamma = -\\frac{-6}{1} = 6$। এখন, মূলগুলির মান বসিয়ে পাই: $(1 + \\sqrt{3}i) + (1 - \\sqrt{3}i) + x = 6$। বন্ধনীর ভিতরের পদগুলি যোগ করি: $(1 + 1) + (\\sqrt{3}i - \\sqrt{3}i) + x = 6$, $2 + 0 + x = 6$, $2 + x = 6$। এখন, $x$ এর মান বের করার জন্য $2$ কে সমীকরণের ডান পাশে নিয়ে যাই: $x = 6 - 2$, $x = 4$। সুতরাং, বাস্তব মূলটি হলো $4$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t1:q5",
          "typeId": 40401,
          "formulaIndex": 0,
          "formulaLabel": "ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "x³-3x²-16x + 48 = 0 সমীকরণের দুইটি মূলের যোগফল শূন্য হলে তৃতীয় মূলটি হবে-",
          "options": [
            "4",
            "3",
            "-3",
            "4"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 24-25",
          "explanation": {
            "formulaUsed": "ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "3।",
            "steps": [
              "ধরি, তৃতীয় মূল $\\alpha\\therefore 0 + \\alpha = -\\frac{(-3)}{1} = 3 \\Rightarrow \\alpha = 3$ (শুদ্ধি নোট: অপশন ক ও ঘ উভয়েই 4 (সম্ভাব্য মুদ্রণত্রুটি: একটি -4 হওয়ার কথা)। সমীকরণটির মূলগুলো -4, 3, 4 হওয়ায় চিহ্নিত উত্তর খ) 3 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t1:q6",
          "typeId": 40401,
          "formulaIndex": 0,
          "formulaLabel": "ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "$3x^3 - 2x^2 + 1 = 0$ সমীকরণটির মূলগুলো $\\alpha, \\beta, \\gamma$ হলে, $\\frac{1}{\\alpha\\beta} + \\frac{1}{\\beta\\gamma} + \\frac{1}{\\gamma\\alpha}$ এর মান কত?",
          "options": [
            "2",
            "-2",
            "0",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "explanation": {
            "formulaUsed": "ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "-2।",
            "steps": [
              "সমাধান: (b); $3x^3 - 2x^2 + 1 = 0$ এর মূলগুলো $\\alpha, \\beta, \\gamma\\therefore \\alpha + \\beta + \\gamma = \\frac{2}{3}$; $\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha = 0$ এবং $\\alpha\\beta\\gamma = -\\frac{1}{3}$ প্রদত্ত রাশি $= \\frac{1}{\\alpha\\beta} + \\frac{1}{\\beta\\gamma} + \\frac{1}{\\gamma\\alpha} = \\frac{\\gamma+\\alpha+\\beta}{\\alpha\\beta\\gamma} = \\frac{\\frac{2}{3}}{-\\frac{1}{3}} = -2$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t1:q7",
          "typeId": 40401,
          "formulaIndex": 0,
          "formulaLabel": "ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "x3 + px + q = 0 সমীকরণের মূলগুলি a, b ও c হলে, a² + b² + c² এর মান কত?",
          "options": [
            "2p",
            "-p",
            "-2p",
            "-q"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 21-22 (SET 2)",
          "explanation": {
            "formulaUsed": "ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "-2p।",
            "steps": [
              "ব্যাখ্যা: $x^3 + px + q = 0$ সমীকরণের মূলগুলো $a, b$ ও $c$ হলে, $a + b + c = 0, ab + bc + ca = p, abc = -q\\therefore a^2 + b^2 + c^2 = (a + b + c)^2 - 2(ab + bc + ca) = 0 - 2p = -2p$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t1:q8",
          "typeId": 40401,
          "formulaIndex": 0,
          "formulaLabel": "ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "x3-5x² + 17x- 13 = 0 সমীকরণটির একটি মূল 2+ 3i হলে, অপর মূল দুটি-",
          "options": [
            "4,5",
            "2, 2- 3i",
            "2, 3- 3i",
            "1, $2 - 3i$"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 20-21 (SET 1)",
          "explanation": {
            "formulaUsed": "ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "1, $2 - 3i$।",
            "steps": [
              "দেওয়া আছে যে $x^3 - 5x^2 + 17x - 13 = 0$ সমীকরণটির একটি মূল হলো $2 + 3i$। যেহেতু সমীকরণটির সহগগুলো বাস্তব সংখ্যা, তাই জটিল মূলগুলো সর্বদা অনুবন্ধী জোড়ায় (conjugate pairs) থাকে। সুতরাং, যদি $2 + 3i$ একটি মূল হয়, তবে এর অনুবন্ধী মূল $2 - 3i$ অবশ্যই আরেকটি মূল হবে। আমরা জানি যে একটি ত্রিঘাত সমীকরণের মূলগুলো যদি $\\alpha, \\beta, \\gamma$ হয়, তবে মূলগুলোর যোগফল হবে -(x² এর সহগ)/(x³ এর সহগ)। এই ক্ষেত্রে, মূলগুলোর যোগফল $= -\\frac{(-5)}{1} = 5$। আমরা ইতিমধ্যে দুটি মূল পেয়েছি: $\\alpha = 2 + 3i$ এবং $\\beta = 2 - 3i$। ধরি, তৃতীয় মূলটি $\\gamma$। তাহলে, মূলগুলোর যোগফল থেকে পাই: $\\alpha + \\beta + \\gamma = 5$, $(2 + 3i) + (2 - 3i) + \\gamma = 5$, $4 + \\gamma = 5$, $\\gamma = 5 - 4$, $\\gamma = 1$। সুতরাং, সমীকরণটির অপর দুটি মূল হলো $1$ এবং $2 - 3i$।"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "p2-ch04-polynomial:t2",
      "mappedTypeId": 40402,
      "title": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
      "questions": [
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t2:q1",
          "typeId": 40402,
          "formulaIndex": 0,
          "formulaLabel": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
          "prompt": "$k$ এর মান কত হলে $(k^2-3)x^2+3kx+3k+1=0$ সমীকরণের মূলদ্বয় পরস্পর উল্টো হবে?",
          "options": [
            "$-4$",
            "1",
            "3",
            "4"
          ],
          "correctIndex": 3,
          "sourceTag": "JU 25-26 (A Unit-Set M), RU C 25-26 (Shift-2)",
          "explanation": {
            "formulaUsed": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
            "whyThisValue": "4।",
            "steps": [
              "মূলদ্বয় পরস্পর উল্টো হওয়ার অর্থ হলো তাদের গুণফল 1 হবে। প্রদত্ত সমীকরণটি হলো $(k^2 - 3)x^2 + 3kx + 3k + 1 = 0$। এই সমীকরণের মূলদ্বয়ের গুণফল হলো (ধ্রুবক পদ)/(x^2 এর সহগ) = (3k + 1)/(k^2 - 3)। যেহেতু মূলদ্বয়ের গুণফল 1, আমরা লিখতে পারি: $\\frac{3k + 1}{k^2 - 3} = 1$ এখন এই সমীকরণটি সমাধান করি: $3k + 1 = k^2 - 3k^2 - 3k - 3 - 1 = 0k^2 - 3k - 4 = 0$ এটি একটি দ্বিঘাত সমীকরণ। আমরা এটিকে উৎপাদকে বিশ্লেষণ করতে পারি: $k^2 - 4k + k - 4 = 0k(k - 4) + 1(k - 4) = 0(k - 4)(k + 1) = 0$ সুতরাং, $k - 4 = 0 \\implies k = 4$ অথবা $k + 1 = 0 \\implies k = -1$। প্রশ্ন অনুযায়ী, প্রদত্ত বিকল্পগুলির মধ্যে $k$-এর মান 4 উপস্থিত আছে। তাই, $k$-এর মান হবে 4। (শুদ্ধি নোট: অফ-টাইপ: এটি পরস্পর উল্টো মূল সংক্রান্ত প্রশ্ন (টাইপ ২-এর অন্তর্গত, নিশ্চায়ক নয়)। সমাধান থেকে $k = 4, -1$; অপশনে কেবল 4 থাকায় উত্তর গ) 4 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t2:q2",
          "typeId": 40402,
          "formulaIndex": 0,
          "formulaLabel": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
          "prompt": "kx² + 8x + (k + 2) = 0 এর মূলদ্বয়ের যোগফল ও গুণফল সমান হলে k এর মান হবে-",
          "options": [
            "10",
            "-10",
            "6",
            "-6"
          ],
          "correctIndex": 1,
          "sourceTag": "CU A 25-26",
          "explanation": {
            "formulaUsed": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
            "whyThisValue": "-10।",
            "steps": [
              "যোগফল $= -\\frac{8}{k}$, গুণফল $= \\frac{k+2}{k}-\\frac{8}{k} = \\frac{k+2}{k} \\Rightarrow k+2 = -8 \\Rightarrow k = -10$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t2:q3",
          "typeId": 40402,
          "formulaIndex": 0,
          "formulaLabel": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
          "prompt": "যদি x³ + 3x² + ax + 4 = 0 সমীকরণের একটি মূল 1 হয় তবে অপর মূলদ্বয়ের যোগফল ও গুণফল কত?",
          "options": [
            "4, 4",
            "4,-4",
            "-4, 4",
            "-4,-4"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 25-26 (Shift-2)",
          "explanation": {
            "formulaUsed": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
            "whyThisValue": "-4,-4।",
            "steps": [
              "আমরা জানি, একটি ত্রিঘাত সমীকরণ $Ax^3 + Bx^2 + Cx + D = 0$ এর মূলগুলি যদি $\\alpha, \\beta, \\gamma$ হয়, তবে তাদের যোগফল $\\alpha + \\beta + \\gamma = -\\frac{B}{A}$, দুটি করে মূলের গুণফলের যোগফল $\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha = \\frac{C}{A}$ এবং মূলগুলির গুণফল $\\alpha\\beta\\gamma = -\\frac{D}{A}$। প্রদত্ত সমীকরণটি হলো $x^3 + 3x^2 + ax + 4 = 0$। এই সমীকরণের একটি মূল $1$ দেওয়া আছে। যদি $x=1$ সমীকরণের একটি মূল হয়, তাহলে এটি সমীকরণটিকে সিদ্ধ করবে। $1^3 + 3(1)^2 + a(1) + 4 = 01 + 3 + a + 4 = 08 + a = 0a = -8$ এখন, সমীকরণটি হবে $x^3 + 3x^2 - 8x + 4 = 0$। ধরি, সমীকরণের তিনটি মূল হলো $1, \\beta, \\gamma$। মূলগুলির যোগফল: $1 + \\beta + \\gamma = -\\frac{3}{1}1 + \\beta + \\gamma = -3\\beta + \\gamma = -3 - 1\\beta + \\gamma = -4$ সুতরাং, অপর মূলদ্বয়ের যোগফল হলো $-4$। মূলগুলির গুণফল: $1 \\cdot \\beta \\cdot \\gamma = -\\frac{4}{1}\\beta\\gamma = -4$ সুতরাং, অপর মূলদ্বয়ের গুণফল হলো $-4$। অতএব, অপর মূলদ্বয়ের যোগফল $-4$ এবং গুণফল $-4$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t2:q4",
          "typeId": 40402,
          "formulaIndex": 0,
          "formulaLabel": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
          "prompt": "$27x^2 + 6x - (p + 2) = 0$ সমীকরণের একটি মূল অপরটির বর্গ হলে, $p$ এর মান কত?",
          "options": [
            "$1$",
            "$3$",
            "$4$",
            "$6$"
          ],
          "correctIndex": 3,
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "explanation": {
            "formulaUsed": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
            "whyThisValue": "$6$।",
            "steps": [
              "প্রদত্ত সমীকরণটি হলো: $27x^2 + 6x - (p + 2) = 0$ এই সমীকরণটিকে $ax^2 + bx + c = 0$ এর সাথে তুলনা করে পাই: $a = 27$, $b = 6$, $c = -(p + 2)$ ধরি, সমীকরণের একটি মূল $\\alpha$ এবং অপর মূলটি তার বর্গ, অর্থাৎ $\\alpha^2$। মূলদ্বয়ের যোগফল: $\\alpha + \\alpha^2 = -\\frac{b}{a} = -\\frac{6}{27} = -\\frac{2}{9}$ মূলদ্বয়ের গুণফল: $\\alpha \\cdot \\alpha^2 = \\alpha^3 = \\frac{c}{a} = \\frac{-(p + 2)}{27}$ প্রথম সমীকরণ থেকে $\\alpha$ এর মান নির্ণয় করি: $\\alpha + \\alpha^2 = -\\frac{2}{9}9\\alpha^2 + 9\\alpha + 2 = 09\\alpha^2 + 6\\alpha + 3\\alpha + 2 = 03\\alpha(3\\alpha + 2) + 1(3\\alpha + 2) = 0(3\\alpha + 1)(3\\alpha + 2) = 0$ সুতরাং, $3\\alpha + 1 = 0 \\implies \\alpha = -\\frac{1}{3}$ অথবা $3\\alpha + 2 = 0 \\implies \\alpha = -\\frac{2}{3}$ এখন, $\\alpha$ এর প্রতিটি মান দ্বিতীয় সমীকরণে বসিয়ে $p$ এর মান নির্ণয় করি। কেস 1: যখন $\\alpha = -\\frac{1}{3}$: $\\left(-\\frac{1}{3}\\right)^3 = -\\frac{p + 2}{27} \\implies -\\frac{1}{27} = -\\frac{p + 2}{27} \\implies 1 = p + 2 \\implies p = -1$ কেস 2: যখন $\\alpha = -\\frac{2}{3}$: $\\left(-\\frac{2}{3}\\right)^3 = -\\frac{p + 2}{27} \\implies -\\frac{8}{27} = -\\frac{p + 2}{27} \\implies 8 = p + 2 \\implies p = 6$ সুতরাং, $p$ এর সম্ভাব্য মানগুলি হলো $-1$ এবং $6$। প্রদত্ত বিকল্পগুলির মধ্যে $6$ আছে। সঠিক উত্তর: (D) $6$ (শুদ্ধি নোট: মূলদ্বয় $\\alpha, \\alpha^2$ ধরে সমাধান করলে $\\alpha = -\\frac{1}{3}, -\\frac{2}{3}$ এবং $p = -1, 6$ পাওয়া যায়; অপশনে কেবল 6 থাকায় ঘ) 6 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t2:q5",
          "typeId": 40402,
          "formulaIndex": 0,
          "formulaLabel": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
          "prompt": "$x^2+px+q=0$ সমীকরণের মূলদ্বয়ের পার্থক্য 1 হলে $p^2+4q^2$ এর মান-",
          "options": [
            "$1+4 q^{2}$",
            "$(1+2 q)^{2}$",
            "$2 p+q$",
            "$4 q^{2}$"
          ],
          "correctIndex": 1,
          "sourceTag": "GST A 24-25",
          "explanation": {
            "formulaUsed": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
            "whyThisValue": "$(1+2 q)^{2}$।",
            "steps": [
              "$x^2 + px + q = 0(\\alpha + \\beta) = -p$, $\\alpha – \\beta = 1$, $\\alpha\\beta = q$; $(\\alpha – \\beta)^2 = (\\alpha + \\beta)^2 – 4\\alpha\\beta = (-p)^2 - 4q = p^2 - 4q\\therefore p^2 - 4q = 1 \\Rightarrow p^2 = 1 + 4q\\Rightarrow p^2 + 4q^2 = 1 + 4q + 4q^2 = 1 + 2.1.2q + (2q)^2 = (1 + 2q)^2$ শর্টকাট: $ax^2 + bx + c = 0$ সমীকরণের মূলদ্বয়ের পার্থক্য 1 হলে, $b^2 - 4ac = a^2\\therefore x^2 + px + q = 0$ সমীকরণের মূলদ্বয়ের পার্থক্য 1 হলে, $p^2 - 4q = 1\\therefore p^2 + 4q^2 = 1 + 4q + 4q^2 = (1 + 2q)^2$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t2:q6",
          "typeId": 40402,
          "formulaIndex": 0,
          "formulaLabel": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
          "prompt": "$x^{3}-7 x^{2}+8 x+10=0$ সমীকরণের একটি মূল $1+\\sqrt{3}$ হলে, তৃতীয় মূলটি কত?",
          "options": [
            "$1-\\sqrt{3}$",
            "$1-i \\sqrt{3}$",
            "5",
            "$-1+i \\sqrt{3}$"
          ],
          "correctIndex": 2,
          "sourceTag": "KhU A 18-19",
          "explanation": {
            "formulaUsed": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
            "whyThisValue": "5।",
            "steps": [
              "$1+\\sqrt{3}+1-\\sqrt{3}+\\alpha=7 \\Rightarrow \\alpha=7-2=5$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t2:q7",
          "typeId": 40402,
          "formulaIndex": 0,
          "formulaLabel": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
          "prompt": "$x^{2}-2 x-5=0$ সমীকরণের মূলদ্বয় $p, q$ হলে $p-q=$ ? (পেজে মুদ্রণ: মূলন্বয়)",
          "options": [
            "24",
            "-24",
            "$\\sqrt{24}$",
            "$\\sqrt{34}$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 24-25",
          "explanation": {
            "formulaUsed": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
            "whyThisValue": "$\\sqrt{24}$।",
            "steps": [
              "শর্তমতে, $p + q = -(-2) = 2$ ও $pq = -5\\therefore (p - q)^2 = (p + q)^2 - 4pq = 2^2 - 4(-5) = 4 + 20 = 24\\therefore p - q = \\pm \\sqrt{24}$ (শুদ্ধি নোট: গাণিতিকভাবে $(p - q)^2 = 24 \\Rightarrow p - q = \\pm\\sqrt{24}$; অপশনে চিহ্নবিহীন ধনাত্মক মান গ) $\\sqrt{24}$ দেওয়া আছে।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t2:q8",
          "typeId": 40402,
          "formulaIndex": 0,
          "formulaLabel": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
          "prompt": "একটি দ্বিঘাত সমীকরণের একটি মূল $2-\\sqrt{-3}$ হলে মূলদ্বয়ের গুণফল কত?",
          "options": [
            "$1$",
            "$-1$",
            "$13$",
            "$7$"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 24-25 SET-2",
          "explanation": {
            "formulaUsed": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
            "whyThisValue": "$7$।",
            "steps": [
              "অপর মূল $2+\\sqrt{-3}$ মূলদ্বয়ের গুণফল $= (2-\\sqrt{-3})(2+\\sqrt{-3}) = 2^2 - (\\sqrt{-3})^2 = 4+3 = 7$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t2:q9",
          "typeId": 40402,
          "formulaIndex": 0,
          "formulaLabel": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
          "prompt": "দ্বিঘাত সমীকরণের একটি মূল $i^{3}$ হলে অপর মূল কোনটি?",
          "options": [
            "0",
            "$i$",
            "$-i$",
            "1"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "explanation": {
            "formulaUsed": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
            "whyThisValue": "$i$।",
            "steps": [
              "মূলটি সরলীকরণ করে পাই: একটি মূল, $a = i^3 = -i$ (যেহেতু $i^2 = -1$) জটিল মূলের বৈশিষ্ট্য: আমরা জানি, বাস্তব সহগবিশিষ্ট কোনো দ্বিঘাত সমীকরণের জটিল মূলগুলো সবসময় অনুবন্ধী যুগল (Conjugate pair) হিসেবে থাকে। অর্থাৎ, একটি মূল যদি $(0 - i)$ হয়, তবে অপর মূলটি হবে $(0 + i)$ ফলাফল: অপর মূলটি হলো $+i$ বা $-i^3$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t2:q10",
          "typeId": 40402,
          "formulaIndex": 0,
          "formulaLabel": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
          "prompt": "$x^{2}+2 x-2=0$ সমীকরণের মূলদ্বয় $p$ ও $q$ হলে $\\frac{1}{p}+\\frac{1}{q}$ এর মান কোনটি?",
          "options": [
            "1",
            "-1",
            "2",
            "-2"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "explanation": {
            "formulaUsed": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
            "whyThisValue": "1।",
            "steps": [
              "$\\frac{1}{p}+\\frac{1}{q}=\\frac{p+q}{p q}=\\frac{-2}{-2}=1$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t2:q11",
          "typeId": 40402,
          "formulaIndex": 0,
          "formulaLabel": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
          "prompt": "x²-4x+3 =0 সমীকরণের মূল দুইটির যোগফল ও গুণফল সমষ্টি কত?",
          "options": [
            "4",
            "7",
            "3",
            "-1"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 24-25 SET-7, JU A 24-25 SET 7",
          "explanation": {
            "formulaUsed": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
            "whyThisValue": "7।",
            "steps": [
              "$\\alpha + \\beta + \\alpha\\beta = 4 + 3 = 7$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t2:q12",
          "typeId": 40402,
          "formulaIndex": 0,
          "formulaLabel": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
          "prompt": "6x$^{2}$ - 5x + 1 = 0 সমীকরণটির মূলদ্বয় $\\alpha$, $\\beta$ হলে $\\frac{1}{\\alpha}$, $\\frac{1}{\\beta}$ মূলবিশিষ্ট সমীকরণ কোনটি?",
          "options": [
            "$x^{2}-5x+6=0$",
            "$x^{2}-4x+3=0$",
            "$x^{2}-11x+30=0$",
            "$x^{2}-2x+1=0$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 24-25 SET-10",
          "explanation": {
            "formulaUsed": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
            "whyThisValue": "$x^{2}-5x+6=0$।",
            "steps": [
              "$6\\cdot\\left(\\frac{1}{x}\\right)^{2} - 5\\cdot\\frac{1}{x} + 1 = 0 \\Rightarrow x^{2} - 5x + 6 = 0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t2:q13",
          "typeId": 40402,
          "formulaIndex": 0,
          "formulaLabel": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
          "prompt": "4x2 - px + 25 = 0 সমীকরণের একটি মূল অপরটির 4 গুণ হলে p-এর মান কত?",
          "options": [
            "25",
            "-25",
            "$\\pm 5$",
            "$\\pm 25$"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 2024-25 Set 13",
          "explanation": {
            "formulaUsed": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
            "whyThisValue": "$\\pm 25$।",
            "steps": [
              "প্রদত্ত সমীকরণটি হলো $4x^2 - px + 25 = 0$ আমরা জানি, একটি দ্বিঘাত সমীকরণ $ax^2 + bx + c = 0$ এর মূলদ্বয় $\\alpha$ এবং $\\beta$ হলে, মূলদ্বয়ের সমষ্টি $\\alpha + \\beta = -b/a$ মূলদ্বয়ের গুণফল $\\alpha\\beta = c/a$ এখানে $a = 4$, $b = -p$, $c = 25$ ধরি, সমীকরণের একটি মূল $\\alpha = x$ প্রশ্নানুযায়ী, অপর মূলটি প্রথম মূলের 4 গুণ, সুতরাং $\\beta = 4x$ মূলদ্বয়ের সমষ্টি থেকে পাই: $x + 4x = -(-p)/4 \\implies 5x = p/4 \\implies 20x = p$ (1) মূলদ্বয়ের গুণফল থেকে পাই: $x \\times 4x = 25/4 \\implies 4x^2 = 25/4 \\implies x^2 = 25/16 \\implies x = \\pm \\sqrt{25/16} \\implies x = \\pm 5/4$ এখন $x$-এর মান (1) নং সমীকরণে বসিয়ে $p$-এর মান নির্ণয় করি: $p = 20x = 20 \\times (\\pm 5/4) = \\pm (20 \\times 5)/4 = \\pm 100/4 = \\pm 25$ সুতরাং, $p$-এর মান $\\pm 25$। সঠিক উত্তর: (ঘ) $\\pm 25$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t2:q14",
          "typeId": 40402,
          "formulaIndex": 0,
          "formulaLabel": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
          "prompt": "কোন শর্তে $\\mathrm{x}^{3}-\\mathrm{mx}^{2}+\\mathrm{nx}+\\mathrm{r}=0$ সমীকরণের দুইটি মূলের সমষ্টি শূন্য হবে?",
          "options": [
            "$\\mathrm{mn}-\\mathrm{r}=0$",
            "$\\mathrm{mn}+\\mathrm{r}=0$",
            "$\\mathrm{mr}+\\mathrm{n}=0$",
            "$\\mathrm{mr}-\\mathrm{n}=0$"
          ],
          "correctIndex": 1,
          "sourceTag": "GST A 20-21",
          "explanation": {
            "formulaUsed": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
            "whyThisValue": "$\\mathrm{mn}+\\mathrm{r}=0$।",
            "steps": [
              "ধরি, মূলত্রয় a, b এবং c; a ও b এর যোগফল 0। (পেজে মুদ্রণ: a, b এবং ci a ও ৮ এর যোগফল ০।) $a+b+c = -\\frac{-m}{1} = m \\Rightarrow 0+c = m \\Rightarrow c = mab+bc+ca = n \\Rightarrow ab+c(b+a) = n \\Rightarrow ab = nabc = -r \\Rightarrow nm = -r \\Rightarrow mn+r = 0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t2:q15",
          "typeId": 40402,
          "formulaIndex": 0,
          "formulaLabel": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
          "prompt": "x3 - 5x2 + 17x - 13 = 0 সমীকরণটির একটি মূল 1 হলে, অপর মূলগুলি কত?",
          "options": [
            "4 ± 3i",
            "3 ± 2i",
            "2 ± 3i",
            "- 2 ± 3i"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 21-22 (SET 1)",
          "explanation": {
            "formulaUsed": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
            "whyThisValue": "2 ± 3i।",
            "steps": [
              "$x^{3}-5 x^{2}+17 x-13=0$ মনে করি, সমীকরণটির অন্য দুইটি মূল $\\alpha$ এবং $\\beta\\alpha+\\beta+1=\\frac{-(-5)}{1}$ বা, $\\alpha+\\beta+1=5\\therefore \\alpha+\\beta=4 \\dots\\dots\\dots (i)$ again, $\\alpha\\beta \\cdot 1=\\frac{-(-13)}{1}\\therefore \\alpha\\beta=13\\therefore (\\alpha-\\beta)^{2}=(\\alpha+\\beta)^{2}-4\\alpha\\beta = 16-52\\Rightarrow (\\alpha-\\beta)^{2}=-36=36\\times(-1)=36 i^{2}\\therefore \\alpha-\\beta=6i \\dots\\dots\\dots (ii)$ (i) + (ii) হতেঃ $2\\alpha = 4+6i \\Rightarrow \\alpha = 2+3i$ আবার (i) - (ii) হতে, $2\\beta = 4-6i \\Rightarrow \\beta = 2-3i$ the ans is $2 \\pm 3i$."
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t2:q16",
          "typeId": 40402,
          "formulaIndex": 0,
          "formulaLabel": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
          "prompt": "k -এর মান কত হলে, (k² – 3) x² + 3kx + (3k + 1) = 0 সমীকরণের মূল দুটি পরস্পর বিপরীত হবে?",
          "options": [
            "4,-1",
            "-4, 1",
            "4, 2",
            "1,4"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 22-23 SET-P",
          "explanation": {
            "formulaUsed": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
            "whyThisValue": "4,-1।",
            "steps": [
              "মূল দুটি পরস্পর বিপরীত হওয়ার অর্থ হলো তাদের গুণফল 1 হবে। প্রদত্ত দ্বিঘাত সমীকরণটি হলো $(k^2 - 3)x^2 + 3kx + (3k + 1) = 0$ একটি আদর্শ দ্বিঘাত সমীকরণ $ax^2 + bx + c = 0$ এর মূলদ্বয়ের গুণফল হলো $\\frac{c}{a}$। এখানে, $a = k^2 - 3$, $b = 3k$, এবং $c = 3k + 1$। অতএব, মূলদ্বয়ের গুণফল হবে $\\frac{3k + 1}{k^2 - 3}$ যেহেতু মূলদ্বয় পরস্পর বিপরীত, তাই তাদের গুণফল 1 হবে। $\\frac{3k + 1}{k^2 - 3} = 1$ এখন এই সমীকরণটি সমাধান করি: $3k + 1 = 1 \\cdot (k^2 - 3)3k + 1 = k^2 - 3$ একপাশে সমস্ত পদ নিয়ে আসি: $k^2 - 3k - 3 - 1 = 0k^2 - 3k - 4 = 0$ এটি একটি দ্বিঘাত সমীকরণ, যা মধ্যপদ বিশ্লেষণ করে সমাধান করা যেতে পারে: $k^2 - 4k + k - 4 = 0k(k - 4) + 1(k - 4) = 0(k - 4)(k + 1) = 0$ এখান থেকে আমরা দুটি সম্ভাব্য মান পাই: $k - 4 = 0 \\implies k = 4$ অথবা $k + 1 = 0 \\implies k = -1$ সুতরাং, k এর মান 4 অথবা -1 হলে সমীকরণের মূল দুটি পরস্পর বিপরীত হবে।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t2:q17",
          "typeId": 40402,
          "formulaIndex": 0,
          "formulaLabel": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
          "prompt": "4x²-kx + 5 = 0 সমীকরণটির একটি মূল অপরটির দ্বিগুণ হলে k এর মান কত?",
          "options": [
            "$3\\sqrt{10}$",
            "$\\sqrt{80}$",
            "$2\\sqrt{10}$",
            "$\\sqrt{10}$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 21-22 SET F",
          "explanation": {
            "formulaUsed": "মূলগুলোর মধ্যে সম্পর্ক সংক্রান্ত",
            "whyThisValue": "$3\\sqrt{10}$।",
            "steps": [
              "টেকনিক: $ax^2 + bx + c = 0$ সমীকরণের একটি মূল অপরটির $n$ গুণ হলে, $nb^2 = (n+1)^2ac$ হবে। এখানে, $a = 4, b = -k, c = 5, n = 2\\therefore 2(-k)^2 = (2+1)^2 \\times 4 \\times 5 \\Rightarrow k^2 = 90 \\Rightarrow k = \\pm 3\\sqrt{10}$ (শুদ্ধি নোট: $2(-k)^2 = (2+1)^2 \\cdot 4 \\cdot 5 \\Rightarrow k^2 = 90 \\Rightarrow k = \\pm 3\\sqrt{10}$; অপশনে কেবল ধনাত্মক মান ক) $3\\sqrt{10}$ দেওয়া আছে।)"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "p2-ch04-polynomial:t3",
      "mappedTypeId": 40403,
      "title": "মান নির্ণয় ও সমীকরণ গঠন",
      "questions": [
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q1",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$x^2 + x + 1 = 0$ হলে $x^3$ এর মান কত?",
          "options": [
            "0",
            "1",
            "-1",
            "-1, 1"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU B 25-26",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "1।",
            "steps": [
              "প্রদত্ত সমীকরণ হলো $x^2 + x + 1 = 0$। আমরা জানি যে $a^3 - b^3 = (a-b)(a^2+ab+b^2)$। এই সূত্র ব্যবহার করে আমরা পাই: $x^3 - 1^3 = (x-1)(x^2+x \\times 1+1^2)$। অতএব, $x^3 - 1 = (x-1)(x^2+x+1)$। যেহেতু $x^2+x+1 = 0$, তাহলে আমরা এই মানটি সমীকরণে বসাতে পারি: $x^3 - 1 = (x-1)(0)$। $x^3 - 1 = 0$। $x^3 = 1$। সুতরাং, $x^3$ এর মান $1$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q2",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$4x^2 + 5x + k = 0$ এর মূলদ্বয়ের একটি অপরটির বিপরীত হলে $k$ এর মান হবে-",
          "options": [
            "-4",
            "4",
            "$\\frac{5}{4}$",
            "$-\\frac{5}{4}$"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU B 25-26",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "4।",
            "steps": [
              "$4x^2 + 5x + k = 0$ সমীকরণের মূলদ্বয় একটি অপরটির বিপরীত হলে, তাদের গুণফল হবে ১। ধরি, মূলদ্বয় $\\alpha$ এবং $\\frac{1}{\\alpha}$। মূলদ্বয়ের গুণফলের সূত্র থেকে পাই: $\\alpha \\cdot \\frac{1}{\\alpha} = \\frac{k}{4}1 = \\frac{k}{4}\\therefore k = 4$ উত্তর: $k = 4$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q3",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$4x^3 + 12x^2 - 3x + 52 = 0$ সমীকরণটির একটি মূল $\\frac{1}{2} - \\sqrt{3}i$ হলে, এর বাস্তব মূলটি কত?",
          "options": [
            "-5",
            "-4",
            "4",
            "5"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU Unit-A 2025-26, KhU A 25-26, CCC 24",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "-4।",
            "steps": [
              "মূলসমূহের বৈশিষ্ট্য: যেহেতু সমীকরণটির সহগগুলো বাস্তব, তাই জটিল মূলগুলো অনুবন্ধী যুগল হিসেবে থাকে। ধরি, মূল তিনটি $x_1, x_2$ এবং $x_3$ দেওয়া আছে, $x_1 = \\frac{1}{2} - \\sqrt{3}i\\therefore$ অপর জটিল মূল, $x_2 = \\frac{1}{2} + \\sqrt{3}i$ মূল ও সহগের সম্পর্ক (মূলের সমষ্টি): আমরা জানি, $x_1 + x_2 + x_3 = -\\frac{b}{a}$ এখানে, $a = 4$ এবং $b = 12$ মান বসিয়ে পাই: $(\\frac{1}{2} - \\sqrt{3}i) + (\\frac{1}{2} + \\sqrt{3}i) + x_3 = -\\frac{12}{4}(\\frac{1}{2} + \\frac{1}{2}) + x_3 = -31 + x_3 = -3x_3 = -3 - 1x_3 = -4$ বাস্তব মূলটি হলো -4।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q4",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$bx^2 + cx + c = 0$ সমীকরণের মূল দুটি $\\alpha$ এবং $\\beta$ হলে নিচের কোনটি সঠিক?",
          "options": [
            "$\\sqrt{\\frac{\\alpha}{\\beta}} + \\sqrt{\\frac{\\beta}{\\alpha}} = 0$",
            "$\\sqrt{\\frac{\\alpha}{\\beta}} + \\sqrt{\\frac{\\beta}{\\alpha}} = -\\sqrt{\\frac{c}{b}}$",
            "$\\sqrt{\\frac{\\alpha}{\\beta}} + \\sqrt{\\frac{\\beta}{\\alpha}} = \\sqrt{\\frac{c}{b}}$",
            "$\\sqrt{\\frac{\\alpha}{\\beta}} + \\sqrt{\\frac{\\beta}{\\alpha}} = -\\sqrt{\\frac{b}{c}}$"
          ],
          "correctIndex": 1,
          "sourceTag": "BUP 25-26 (FST)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "$\\sqrt{\\frac{\\alpha}{\\beta}} + \\sqrt{\\frac{\\beta}{\\alpha}} = -\\sqrt{\\frac{c}{b}}$।",
            "steps": [
              "প্রদত্ত মানসমূহ: সমীকরণটি $bx^2+cx+c=0$ মূলদ্বয় $\\alpha,\\beta$ নির্ণেয়: $\\sqrt{\\frac{\\alpha}{\\beta}}+\\sqrt{\\frac{\\beta}{\\alpha}}=?$ সূত্র: বীজগণিতের সূত্র অনুযায়ী, $\\alpha+\\beta=-\\frac{c}{b},\\qquad \\alpha\\beta=\\frac{c}{b}$ এখন, $\\sqrt{\\frac{\\alpha}{\\beta}}+\\sqrt{\\frac{\\beta}{\\alpha}} =\\frac{\\alpha+\\beta}{\\sqrt{\\alpha\\beta}}$ সূত্রে মান বসিয়ে, $\\frac{-\\frac{c}{b}}{\\sqrt{\\frac{c}{b}}}$ সমাধান: $\\frac{-\\frac{c}{b}}{\\sqrt{\\frac{c}{b}}} =-\\sqrt{\\frac{c}{b}}$ অতএব, $\\sqrt{\\frac{\\alpha}{\\beta}}+\\sqrt{\\frac{\\beta}{\\alpha}}=-\\sqrt{\\frac{c}{b}}$ সঠিক উত্তর: (B)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q5",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$6x^2 - 5x + 1 = 0$ সমীকরণটির মূলদ্বয় $\\alpha$ ও $\\beta$ হলে $\\frac{1}{\\alpha}$ ও $\\frac{1}{\\beta}$ মূল বিশিষ্ট সমীকরণ কোনটি?",
          "options": [
            "x²-5x-1=0",
            "x²-5x+1= 0",
            "x²- x+5 = 0",
            "$x^2 - 5x + 6 = 0$"
          ],
          "correctIndex": 3,
          "sourceTag": "JnU A 25-26",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "$x^2 - 5x + 6 = 0$।",
            "steps": [
              "প্রদত্ত সমীকরণ, $6x^2 - 5x + 1 = 0$ ধরি, এর মূলদ্বয় $\\alpha, \\beta$। তাহলে, $\\alpha + \\beta = \\frac{5}{6}, \\quad \\alpha\\beta = \\frac{1}{6}$ এখন নতুন মূলদ্বয় হবে $\\frac{1}{\\alpha}, \\quad \\frac{1}{\\beta}$ এদের যোগফল, $\\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{\\alpha + \\beta}{\\alpha\\beta} = \\frac{\\frac{5}{6}}{\\frac{1}{6}} = 5$ এবং গুণফল, $\\frac{1}{\\alpha} \\cdot \\frac{1}{\\beta} = \\frac{1}{\\alpha\\beta} = \\frac{1}{\\frac{1}{6}} = 6$ যদি নতুন সমীকরণ $x^2 - Sx + P = 0$ হয়, তবে $S = 5, \\quad P = 6$ অতএব সমীকরণটি, $x^2 - 5x + 6 = 0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q6",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$x^5 = 1$ সমীকরণের কাল্পনিক মূলগুলো কোন সমীকরণের মূল?",
          "options": [
            "x4-x3 + x²− x+1=0",
            "x4 +x³ + x² + x +1 = 0",
            "x4 +x² +1= 0",
            "x4+2x³ + 3x² +4x+1 = 0"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 25-26 (Shift-1)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "x4 +x³ + x² + x +1 = 0।",
            "steps": [
              "আমরা জানি যে, $x^5 = 1$ সমীকরণের মূলগুলি হল $x = 1, \\omega, \\omega^2, \\omega^3, \\omega^4$, যেখানে $\\omega = e^{i \\frac{2\\pi}{5}}$ হল ঐক্যের একটি জটিল পঞ্চম মূল। আমরা সমীকরণটিকে এভাবে লিখতে পারি: $x^5 - 1 = 0$ এটিকে আমরা উৎপাদকে বিশ্লেষণ করতে পারি: $(x - 1)(x^4 + x^3 + x^2 + x + 1) = 0$ এখানে একটি মূল হল $x = 1$। বাকি কাল্পনিক মূলগুলি $(x^4 + x^3 + x^2 + x + 1) = 0$ সমীকরণ থেকে আসে। সুতরাং, $x^5 = 1$ সমীকরণের কাল্পনিক মূলগুলি $x^4 + x^3 + x^2 + x + 1 = 0$ সমীকরণের মূল।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q7",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "m এর কোন মানের জন্য $x^2 - (m+7)x + 5 = 0$ সমীকরণের মূলদ্বয়ের যোগফল এদের গুণফলের 5 গুণ হবে?",
          "options": [
            "18",
            "15",
            "5",
            "3"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 25-26 (Shift-2)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "18।",
            "steps": [
              "আপনি যে সমীকরণটি দিয়েছেন তা হলো: $x^2 - (m+7)x + 5 = 0$। আমরা জানি যে একটি দ্বিঘাত সমীকরণ $ax^2 + bx + c = 0$ এর জন্য, মূলদ্বয়ের যোগফল হলো $-\\frac{b}{a}$ এবং মূলদ্বয়ের গুণফল হলো $\\frac{c}{a}$। আপনার প্রদত্ত সমীকরণে, $a = 1$, $b = -(m+7)$, এবং $c = 5$। সুতরাং, মূলদ্বয়ের যোগফল $= -\\frac{-(m+7)}{1} = m+7$। মূলদ্বয়ের গুণফল $= \\frac{5}{1} = 5$। প্রশ্নানুসারে, মূলদ্বয়ের যোগফল এদের গুণফলের 5 গুণ। অর্থাৎ, মূলদ্বয়ের যোগফল $= 5 \\times$ মূলদ্বয়ের গুণফল। $m+7 = 5 \\times 5m+7 = 25$ এখন, $m$ এর মান নির্ণয় করি: $m = 25 - 7m = 18$ সুতরাং, $m$ এর মান $18$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q8",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$2x^2 - 3x + 5 = 0$ দ্বিঘাত সমীকরণের মূলদ্বয় $\\alpha$ এবং $\\beta$ হলে $\\alpha^3 + \\beta^3 = ?$",
          "options": [
            "$-\\frac{63}{8}$",
            "$\\frac{8}{63}$",
            "8",
            "$\\frac{63}{8}$"
          ],
          "correctIndex": 0,
          "sourceTag": "BUP FST 24-25",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "$-\\frac{63}{8}$।",
            "steps": [
              "$\\alpha + \\beta = \\frac{3}{2}, \\alpha\\beta = \\frac{5}{2}\\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta)= \\left(\\frac{3}{2}\\right)^3 - 3 \\times \\frac{5}{2} \\times \\frac{3}{2} = \\frac{27}{8} - \\frac{45}{4} = \\frac{27 - 90}{8} = -\\frac{63}{8}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q9",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "দ্বিঘাত সমীকরণের একটি মূল $\\frac{1}{2-\\sqrt{5}}$ হলে অপর মূল কোনটি?",
          "options": [
            "$-2-\\sqrt{5}$",
            "$2-\\sqrt{5}$",
            "$-2+\\sqrt{5}$",
            "$2+\\sqrt{5}$"
          ],
          "correctIndex": 2,
          "sourceTag": "All.B 18, BUP FST 23-24",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "$-2+\\sqrt{5}$।",
            "steps": [
              "\\begin{array}{l} \\frac{1}{2-\\sqrt{5}}=\\frac{1}{2-\\sqrt{5}} \\times \\frac{2+\\sqrt{5}}{2+\\sqrt{5}} \\ =\\frac{2+\\sqrt{5}}{2^{2}-(\\sqrt{5})^{2}}=-2-\\sqrt{5} \\end{array} আমরা জানি, অমূলদ মূলগুলো জোড়ায় জোড়ায় থাকে এবং একটি অপরটির অনুবন্ধী হয়। $\\therefore$ অপর মূল $=-2+\\sqrt{5}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q10",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$x^2-x+1=0$ সমীকরণের মূলদ্বয় $\\alpha, \\beta$ হলে $\\alpha^{3}+\\beta^{3}$ এর মান-",
          "options": [
            "2",
            "-2",
            "3",
            "-3"
          ],
          "correctIndex": 1,
          "sourceTag": "GST A 24-25",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "-2।",
            "steps": [
              "$\\alpha + \\beta = 1$এবং $\\alpha\\beta = 1\\therefore \\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta)= 1^3 - 3 \\times 1 \\times 1= -2$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q11",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "যদি $x^2 - 8x + k = 0$ এর একটি মূল 4 হয়, তাহলে অপর মূল হবে-",
          "options": [
            "$k - 4$",
            "$4 - k$",
            "4",
            "-4"
          ],
          "correctIndex": 2,
          "sourceTag": "Jnu A 24-25 (Shift-3)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "4।",
            "steps": [
              "যেহেতু একটি দ্বিঘাত সমীকরণ $ax^2 + bx + c = 0$ এর মূলদ্বয়ের সমষ্টি $-\\frac{b}{a}$ এবং গুণফল $\\frac{c}{a}$। প্রদত্ত সমীকরণটি হলো $x^2 - 8x + k = 0$। এখানে, $a=1, b=-8, c=k$। যদি একটি মূল $\\alpha = 4$ হয় এবং অপর মূল $\\beta$ হয়, তাহলে: মূলদ্বয়ের সমষ্টি: $\\alpha + \\beta = -\\frac{b}{a}4 + \\beta = -\\frac{-8}{1}4 + \\beta = 8\\beta = 8 - 4\\beta = 4$ অতএব, অপর মূলটি হবে 4। (বিকল্পভাবে, মূলদ্বয়ের গুণফল ব্যবহার করেও একই ফলাফল পাওয়া যায়:) মূলদ্বয়ের গুণফল: $\\alpha \\cdot \\beta = \\frac{c}{a}4 \\cdot \\beta = \\frac{k}{1}4\\beta = k$ যেহেতু মূল $x=4$ সমীকরণটিকে সিদ্ধ করে, তাই আমরা $k$ এর মান বের করতে পারি: $4^2 - 8(4) + k = 016 - 32 + k = 0-16 + k = 0k = 16$ এখন $k$ এর মান গুণফল সমীকরণে বসিয়ে পাই: $4\\beta = 16\\beta = \\frac{16}{4}\\beta = 4$ সুতরাং, অপর মূলটি হবে 4।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q12",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$x^{2}+3 x-4=0$ সমীকরণের মূলদ্বয় $a, b$ হলে $\\frac{1}{a}+\\frac{1}{b}+a b$ এর মান হবে-",
          "options": [
            "$-\\frac{12}{5}$",
            "$\\frac{13}{4}$",
            "$\\frac{12}{5}$",
            "$-\\frac{13}{4}$"
          ],
          "correctIndex": 3,
          "sourceTag": "DU A 24-25",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "$-\\frac{13}{4}$।",
            "steps": [
              "$x^{2}+3x-4=0$ এর মূলদ্বয় $a, b$ হলে, $a+b=-3$ এবং $ab=-4\\therefore \\frac{1}{a}+\\frac{1}{b}+ab=\\frac{a+b}{ab}+ab=\\frac{-3}{-4}+(-4)=\\frac{3}{4}-4=-\\frac{13}{4}$ যাচাই: $x^2+3x-4=(x+4)(x-1)=0 \\Rightarrow x=-4, 1$। রাশিটি $a$ ও $b$ তে প্রতিসম, তাই $a=-4, b=1$ বা $a=1, b=-4$ — যেভাবেই ধরা হোক, মান $-\\frac{1}{4}+1-4=-\\frac{13}{4}$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q13",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$3x^2 + x + 2 = 0$ সমীকরণটির মূলদ্বয় $\\alpha$ ও $\\beta$ হলে, $\\frac{1}{\\alpha} + \\frac{1}{\\beta} = ?$",
          "options": [
            "$-\\frac{1}{2}$",
            "$-\\frac{2}{3}$",
            "$\\frac{1}{2}$",
            "$\\frac{2}{3}$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 24-25 SET-2",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "$-\\frac{1}{2}$।",
            "steps": [
              "$\\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{\\alpha + \\beta}{\\alpha\\beta} = \\frac{-\\frac{1}{3}}{\\frac{2}{3}} = -\\frac{1}{3} \\times \\frac{3}{2} = -\\frac{1}{2}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q14",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "দ্বিঘাত সমীকরণে একটি মূল 1/(2 + i) হলে সমীকরণটি হবে-",
          "options": [
            "$9 x^{2}-12 x+5=0$",
            "$5 x^{2}-4 x+1=0$",
            "$5 x^{2}+4 x+1=0$",
            "$25 x^{2}-20 x+3=0$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 24-25",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "$5 x^{2}-4 x+1=0$।",
            "steps": [
              "প্রদত্ত মূল, $= \\frac{1}{2+\\text{i}} = \\frac{2-\\text{i}}{4-\\text{i}^2} = \\frac{2}{5} - \\frac{\\text{i}}{5} = \\text{p}$ (ধরি) $\\therefore$ অপর অনুবন্ধী মূল $= \\frac{2}{5} + \\frac{\\text{i}}{5} = \\text{q}$ (ধরি) এখন, $\\text{p} + \\text{q} = \\frac{4}{5}$ এবং $\\text{pq} = \\left(\\frac{2}{5}\\right)^2 + \\left(\\frac{1}{5}\\right)^2 = \\frac{1}{5}\\therefore$ নির্ণেয় সমীকরণ: $\\text{x}^2 - \\frac{4}{5}\\text{x} + \\frac{1}{5} = 0\\therefore 5\\text{x}^2 - 4\\text{x} + 1 = 0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q15",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$x = -1 + i$ হলে $x^3 + 3x^2 + 4x + 7$ এর মান কোনটি?",
          "options": [
            "6+i",
            "8",
            "5",
            "9+2i"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 24-25 [Set : 4], JU A 24-25 [SET:4]",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "5।",
            "steps": [
              "$x = -1 + i\\Rightarrow x + 1 = i\\Rightarrow x^2 + 2x + 1 = i^2 = -1\\Rightarrow x^2 + 2x + 2 = 0x^3 + 2x^2 + 2x + x^2 + 2x + 2 + 5= x(x^2 + 2x + 2) + 1(x^2 + 2x + 2) + 5= x \\cdot 0 + 1 \\cdot 0 + 5 = 5$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q16",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$x^2 - 2x - 3 = 0$ সমীকরণের মূলদ্বয় $\\alpha$ ও $\\beta$ হলে $\\alpha - \\beta = ?$",
          "options": [
            "$\\pm 4$",
            "$\\pm 8$",
            "$\\pm \\sqrt{-4}$",
            "$\\pm \\sqrt{-8}$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 24-25 [Set : 4], JU A 24-25 [SET:4]",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "$\\pm 4$।",
            "steps": [
              "$\\alpha - \\beta = \\pm \\frac{\\sqrt{b^2 - 4ac}}{a}= \\pm \\frac{\\sqrt{(-2)^2 - 4 \\cdot 1 \\cdot (-3)}}{1}= \\pm \\sqrt{4 + 12} = \\pm 4$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q17",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "(-2+3i) এবং (- 2-3i) মূলবিশিষ্ট সমীকরণ নিচের কোনটি?",
          "options": [
            "x²-4x+6=0",
            "x²-4x+13=0",
            "x² +4x+13=0",
            "x²+4x+9 = 0"
          ],
          "correctIndex": 2,
          "sourceTag": "BUP FST 21-22",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "x² +4x+13=0।",
            "steps": [
              "x²-(-2+3i -2-3i)x + (−2 + 3i) (– 2-3i) =0 ⇒ x²+4x+13=0"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q18",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "k এর কোন মানের জন্য 2x² - kx + 1 = 0 সমীকরণের একটি মূল অপর মূলের বর্গের চারগুণের সমান হবে?",
          "options": [
            "$\\frac{1}{2}$",
            "3",
            "1",
            "-3"
          ],
          "correctIndex": 1,
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "3।",
            "steps": [
              "শর্তমতে, $\\beta = 4\\alpha^2 \\therefore$ ধরি, $2x^2 - kx + 1= 0$ এর মূলদ্বয় $\\alpha, 4\\alpha^2\\therefore \\alpha \\times 4\\alpha^2=\\frac{1}{2} \\Rightarrow \\alpha^3=\\frac{1}{8} \\therefore \\alpha=\\frac{1}{2}$ আবার, $\\alpha+4\\alpha^2=\\frac{k}{2} \\Rightarrow \\frac{1}{2}+4 \\times \\frac{1}{4}=\\frac{k}{2}\\Rightarrow \\frac{1}{2}+1=\\frac{k}{2} \\Rightarrow \\frac{3}{2}=\\frac{k}{2} \\therefore k=3$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q19",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$x^{2}+4 x+5=0$ সমীকরণের মূলদ্বয় $\\alpha, \\beta$ হলে $\\alpha+2$ এবং $\\beta+2$ মূলবিশিষ্ট সমীকরণ কোনটি?",
          "options": [
            "$x^{2}-1=0$",
            "$x^{2}-8 x+1=0$",
            "$x^{2}+1=0$",
            "$x^{2}+8 x+1=0$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "$x^{2}+1=0$।",
            "steps": [
              "প্রথমে $x^2 + 4x + 5 = 0$ এর মূলদ্বয় $\\alpha$, $\\beta$। যোগফল ও গুণফল নির্ণয়: $\\alpha + \\beta = -\\frac{4}{1} = -4\\alpha\\beta = \\frac{5}{1} = 5$ ধরি, নতুন মূল $m = \\alpha + 2$ এবং $n = \\beta + 2$। নতুন যোগফল: $m + n = (\\alpha + 2) + (\\beta + 2) = \\alpha + \\beta + 4 = -4 + 4 = 0$ নতুন গুণফল: $mn = (\\alpha + 2)(\\beta + 2) = \\alpha\\beta + 2(\\alpha + \\beta) + 4$ মান বসাই: $mn = 5 + 2(-4) + 4 = 5 - 8 + 4 = 1$ নতুন দ্বিঘাত সমীকরণ: $x^2 - (m+n)x + mn = 0x^2 - 0 \\cdot x + 1 = 0x^2 + 1 = 0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q20",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "x²-4x+3=0 সমীকরণের মূল দুইটির যোগফল ও গুণফলের সমষ্টি কত?",
          "options": [
            "4",
            "7",
            "3",
            "-1"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 24-25 [Set : 6]",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "7।",
            "steps": [
              "$\\alpha + \\beta + \\alpha\\beta = 4 + 3 = 7$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q21",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$1-\\sqrt{-3}$ মূলবিশিষ্ট দ্বিঘাত সমীকরণ কোনটি?",
          "options": [
            "$x^{2}-2 x-4=0$",
            "$x^{2}-2 x+4=0$",
            "$x^{2}+2 x-4=0$",
            "$x^{2}+2 x+4=0$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "$x^{2}-2 x+4=0$।",
            "steps": [
              "একটি দ্বিঘাত সমীকরণের মূল যদি $\\alpha$ হয়, তবে অপর মূলটি হবে $\\bar{\\alpha}$ (অনুবন্ধী জটিল সংখ্যা)। এখানে একটি মূল দেওয়া আছে $1 - \\sqrt{-3} = 1 - i\\sqrt{3}$। সুতরাং, অপর মূলটি হবে $1 + i\\sqrt{3}$। একটি দ্বিঘাত সমীকরণের মূলদ্বয় $\\alpha$ এবং $\\beta$ হলে, সমীকরণটি হবে: $x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0$ এখানে, $\\alpha = 1 - i\\sqrt{3}$ এবং $\\beta = 1 + i\\sqrt{3}$। মূলদ্বয়ের যোগফল: $\\alpha + \\beta = (1 - i\\sqrt{3}) + (1 + i\\sqrt{3}) = 1 - i\\sqrt{3} + 1 + i\\sqrt{3} = 2$ মূলদ্বয়ের গুণফল: $\\alpha\\beta = (1 - i\\sqrt{3})(1 + i\\sqrt{3})$ আমরা জানি, $(a-b)(a+b) = a^2 - b^2\\alpha\\beta = 1^2 - (i\\sqrt{3})^2 = 1 - (i^2 \\cdot 3) = 1 - (-1 \\cdot 3) = 1 - (-3) = 1 + 3 = 4$ এখন, এই মানগুলো সমীকরণে বসিয়ে পাই: $x^2 - (2)x + 4 = 0x^2 - 2x + 4 = 0$ সুতরাং, $1 - \\sqrt{-3}$ মূলবিশিষ্ট দ্বিঘাত সমীকরণটি হলো $x^2 - 2x + 4 = 0$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q22",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$x^{19}-6 x^{11}+k$ রাশির একটি উৎপাদক $(x-1)$ হলে $k=$ ?",
          "options": [
            "5",
            "-5",
            "6",
            "-6"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "5।",
            "steps": [
              "$1^{19}-6 \\times 1^{11}+k=0 \\Rightarrow 1-6+k=0 \\Rightarrow k=5$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q23",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "1-i মূল বিশিষ্ট সমীকরণ কোনটি?",
          "options": [
            "$x^{2}+2 x+2=0$",
            "$x^{2}-2 x+2=0$",
            "$x^{2}-2 x-2=0$",
            "$x^{2}+2 x-2=0$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "$x^{2}-2 x+2=0$।",
            "steps": [
              "\\begin{array}{l} x=1-i \\Rightarrow(x-1)^{2}=(-i)^{2} \\ \\Rightarrow x^{2}-2 x+1=i^{2} \\Rightarrow x^{2}-2 x+2=0 \\end{array}"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q24",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "k-এর কোন মানের জন্য 2x² – kx +1 = 0 এর একটি মূল অপর মূলের বর্গের চারগুণের সমান হবে?",
          "options": [
            "$\\frac{1}{2}$",
            "3",
            "1",
            "-3"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 21-22",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "3।",
            "steps": [
              "প্রদত্ত সমীকরণটি হলো $2x^2 - kx + 1 = 0$। ধরি, সমীকরণের একটি মূল $\\alpha$। প্রশ্নানুসারে, অপর মূলটি হবে $\\alpha^2 \\times 4 = 4\\alpha^2$। আমরা জানি, একটি দ্বিঘাত সমীকরণ $ax^2 + bx + c = 0$ এর মূলদ্বয়ের যোগফল $\\frac{-b}{a}$ এবং গুণফল $\\frac{c}{a}$। এখানে, $a=2$, $b=-k$, $c=1$। মূলদ্বয়ের গুণফল: $\\alpha \\times 4\\alpha^2 = \\frac{1}{2}4\\alpha^3 = \\frac{1}{2}\\alpha^3 = \\frac{1}{8}\\alpha = \\sqrt[3]{\\frac{1}{8}}\\alpha = \\frac{1}{2}$ মূলদ্বয়ের যোগফল: $\\alpha + 4\\alpha^2 = \\frac{-(-k)}{2}\\alpha + 4\\alpha^2 = \\frac{k}{2}$ এখন $\\alpha = \\frac{1}{2}$ মানটি যোগফলের সমীকরণে বসিয়ে পাই: $\\frac{1}{2} + 4\\left(\\frac{1}{2}\\right)^2 = \\frac{k}{2}\\frac{1}{2} + 4\\left(\\frac{1}{4}\\right) = \\frac{k}{2}\\frac{1}{2} + 1 = \\frac{k}{2}\\frac{1+2}{2} = \\frac{k}{2}\\frac{3}{2} = \\frac{k}{2}k = 3$ সুতরাং, k-এর মান 3। সঠিক উত্তর: (B) 3"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q25",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$\\frac{1}{x} + a - bx = 0$ সমীকরণের মূলদ্বয় সমান হলে কোনটি সঠিক?",
          "options": [
            "a2 - 4b = 0",
            "b² - 4a = 0",
            "b2 + 4a = 0",
            "a² + 4b = 0"
          ],
          "correctIndex": 3,
          "sourceTag": "DU A 21-22",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "a² + 4b = 0।",
            "steps": [
              "প্রদত্ত সমীকরণটি হলো: $\\frac{1}{x} + a - bx = 0$ সমীকরণটিকে $x$ দ্বারা গুণ করে পাই: $1 + ax - bx^2 = 0$ বা, $-bx^2 + ax + 1 = 0$ সাধারণত দ্বিঘাত সমীকরণকে $Ax^2 + Bx + C = 0$ আকারে লেখা হয়। ঋণাত্মক চিহ্ন অপসারণের জন্য উভয় পক্ষকে $-1$ দ্বারা গুণ করি: $bx^2 - ax - 1 = 0$ এটি $Ax^2 + Bx + C = 0$ আকারের একটি দ্বিঘাত সমীকরণ, যেখানে $A = b$, $B = -a$ এবং $C = -1$। একটি দ্বিঘাত সমীকরণের মূলদ্বয় সমান হওয়ার শর্ত হলো, এর নিশ্চায়ক (discriminant) শূন্য হবে। অর্থাৎ, $B^2 - 4AC = 0$ প্রদত্ত সমীকরণের জন্য, $A = b$, $B = -a$ এবং $C = -1$ বসিয়ে পাই: $(-a)^2 - 4(b)(-1) = 0a^2 - (-4b) = 0a^2 + 4b = 0$ সুতরাং, সঠিক বিকল্পটি হলো (D) $a^2 + 4b = 0$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q26",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "কোন দ্বিঘাত সমীকরণের একটি মূল $\\frac{1}{1+\\text{i}}$ হলে সমীকরণটি হবে-",
          "options": [
            "$x^2 - x + 1 = 0$",
            "$2x^2 - 2x + 1 = 0$",
            "$x^2 + x + 1 = 0$",
            "$2x^2 + 2x + 1 = 0$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 24-25 SET-10",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "$2x^2 - 2x + 1 = 0$।",
            "steps": [
              "সমীকরণ, $(a^2 + b^2) x^2 - 2ax + 1 = 0 \\Rightarrow (1^2 + 1^2) x^2 - 2 \\times 1 \\times x + 1 = 0\\Rightarrow 2x^2 - 2x + 1 = 0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q27",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "কোন সমীকরণের একটি মূল $2 + i\\sqrt{3}$?",
          "options": [
            "$x^2 + 4x - 7 = 0$",
            "$x^2 - 3x + 2 = 0$",
            "$x^2 - 4x + 7 = 0$",
            "$x^2 - 4x - 7 = 0$"
          ],
          "correctIndex": 2,
          "sourceTag": "GST A 21-22",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "$x^2 - 4x + 7 = 0$।",
            "steps": [
              "একটি মূল $2+i\\sqrt{3}$ হলে, অপরটি হবে $2-i\\sqrt{3}\\therefore$ সমীকরণটি হবে, $x^2 - (2+i\\sqrt{3} + 2-i\\sqrt{3})x + (2+i\\sqrt{3})(2-i\\sqrt{3})=0\\Rightarrow x^2-4x+(4+3)=0 \\Rightarrow x^2-4x+7=0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q28",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "x² - 5x– 1 =0 সমীকরণের মূলদ্বয় হতে 2 কম মূল বিশিষ্টসমীকরণ হলো-",
          "options": [
            "x2 + 2x+3= 0",
            "x² - x -7= 0",
            "x² - 5x +6=0",
            "6x2 - 5x+1 = 0"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "x² - x -7= 0।",
            "steps": [
              "সমাধান: (b); প্রদত্ত সমীকরণের মূলদ্বয় $\\alpha, \\beta$. $\\alpha + \\beta = 5, \\alpha\\beta = -1\\therefore$ নতুন সমীকরণের মূলদ্বয় $\\alpha - 2, \\beta - 2\\therefore \\alpha - 2 + \\beta - 2 = \\alpha + \\beta - 4 = 5 - 4 = 1$ এবং $(\\alpha - 2)(\\beta - 2) = \\alpha\\beta - 2(\\alpha + \\beta) + 4 = -1 - 10 + 4 = -7\\therefore$ সমীকরণ হবে $x^2 - x - 7 = 0$ বিকল্প: $x^2 - 5x - 1 = 0$ সমীকরণের একটি মূল $\\alpha$ শর্তমতে, $x = \\alpha - 2 \\Rightarrow \\alpha = x + 2$ প্রাপ্ত $\\alpha$ এর মান প্রদত্ত সমীকরণে বসিয়ে পাই, $(x + 2)^2 - 5(x + 2) - 1 = 0\\Rightarrow x^2 + 4x + 4 - 5x - 10 - 1 = 0\\Rightarrow x^2 - x - 7 = 0$, যা নির্ণেয় সমীকরণ।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q29",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "দ্বিঘাত সমীকরণের একটি মূল $\\frac{1}{1+\\sqrt{-3}}$ হলে সমীকরণটি হবে-",
          "options": [
            "$4x^2-2x+1=0$",
            "$10x^2-2x+1=0$",
            "$2x^2-4x+1=0$",
            "$2x^2+4x+1=0$"
          ],
          "correctIndex": 0,
          "sourceTag": "FET 22-23, BB 19",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "$4x^2-2x+1=0$।",
            "steps": [
              "\\begin{aligned} & \\frac{1}{1+\\sqrt{-3}} \\ = & \\frac{1}{1+\\sqrt{3} i} \\ = & \\frac{1(1-\\sqrt{3} i)}{(1+\\sqrt{3} i)(1-\\sqrt{3} i)} \\ = & \\frac{1-\\sqrt{3} i}{1-\\sqrt{3} i+\\sqrt{3} i-3 i^{2}} \\ = & \\frac{1-\\sqrt{3} i}{1-3 i^{2}} \\ = & \\frac{1-\\sqrt{3} i}{1+3} \\ = & \\frac{1-\\sqrt{3} i}{4} \\ = & \\frac{1}{4}-\\frac{\\sqrt{3}}{4} i \\end{aligned} অন্যমূলটি $\\frac{1}{4}+\\frac{\\sqrt{3}}{4} i$ আমরা জানি, $x^{2}-$ (মূল এর যোগফল) + মূলের গুনফল = 0 \\begin{array}{l}=x^{2}-\\left(\\frac{1}{4}+\\frac{\\sqrt{3}}{4} i+\\frac{1}{4}-\\frac{\\sqrt{3}}{4} i\\right) x+\\left(\\frac{1}{4}+\\frac{\\sqrt{3}}{4}\\right)\\left(\\frac{1}{4}-\\frac{\\sqrt{3}}{4} i\\right) \\ =x^{2}-\\left(\\frac{1}{4}+\\frac{1}{4}\\right) x+\\frac{1}{16}-\\frac{3}{16} i^{2}=0 \\ =x^{2}-\\left(\\frac{1+1}{4}\\right) x+\\frac{1}{16}+\\frac{3}{16}=0 \\ =x^{2}-\\frac{2}{4} x+\\frac{1+3}{16}=0 \\ =x^{2}-\\frac{1}{2} x+\\frac{4}{16}=0 \\end{array} \\begin{array}{l}x^{2}-\\frac{1}{2} x+\\frac{1}{4}=0 \\ 4 x^{2}-\\frac{4}{2} x+1=0 \\ 4 x^{2}-2 x+1=0\\end{array} (শুদ্ধি নোট: মূল পেজের ব্যাখ্যার গুণফলের ধাপে প্রথম উৎপাদকে $i$ বাদ পড়েছে; সঠিক রূপ $\\left(\\frac{1}{4}+\\frac{\\sqrt{3}}{4}i\\right)\\left(\\frac{1}{4}-\\frac{\\sqrt{3}}{4}i\\right) = \\frac{1}{4}$। চূড়ান্ত উত্তর ক) $4x^2 - 2x + 1 = 0$ সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q30",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "2+√3i মূলবিশিষ্ট দ্বিঘাত সমীকরণ কোনটি?",
          "options": [
            "x² + 4x+13 = 0",
            "x² - 4x + 13 = 0",
            "x2 - 4x+7 = 0",
            "x² + 4x − 7 = 0"
          ],
          "correctIndex": 2,
          "sourceTag": "CU-A 19-20 Set-1",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "x2 - 4x+7 = 0।",
            "steps": [
              "একটি মূল $2 + \\sqrt{3}i$ এবং অপর মূল $2 - \\sqrt{3}i\\Rightarrow x^2 - (2 + \\sqrt{3}i + 2 - \\sqrt{3}i)x + (2 + \\sqrt{3}i)(2 - \\sqrt{3}i) = 0\\Rightarrow x^2 - 4x + 7 = 0$ বিকল্প: $x = 2 + \\sqrt{3}i \\Rightarrow (x - 2)^2 = (\\sqrt{3}i)^2\\Rightarrow x^2 - 4x + 4 = -3 \\Rightarrow x^2 - 4x + 7 = 0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q31",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$x^3 - 7x^2 + 8x + 10 = 0$ সমীকরণের তিনটি মূল $\\alpha, \\beta$ এবং $\\gamma$ হলে $\\Sigma \\alpha \\beta$ এর মান কোনটি?",
          "options": [
            "1",
            "7",
            "-8",
            "8"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 23-24 SET-I",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "8।",
            "steps": [
              "$\\Sigma \\alpha \\beta = \\alpha \\beta + \\beta \\gamma + \\gamma \\alpha = \\frac{c}{a} = \\frac{8}{1} = 8$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q32",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "3x² - kx + 4= 0 সমীকরণের একটি মূল অপরটির 3 গুণ হলে, k-এর মান কত?",
          "options": [
            "±4/3",
            "±12",
            "±8",
            "±7 w"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "±8।",
            "steps": [
              "টেকনিক: $ax^2 + bx + c = 0$ সমীকরণের একটি মূল অপরটির n গুণ হলে, $nb^2 = (n+1)^2 ac$ হবে। এখানে, $3(-k)^2 = (3+1)^2 \\cdot 3 \\cdot 4 \\Rightarrow k^2 = 64 \\Rightarrow k = \\pm 8$ (শুদ্ধি নোট: অপশন ঘ-এর শেষে অপ্রাসঙ্গিক w মুদ্রিত আছে; চিহ্নিত উত্তর গ) ±8 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q33",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$3x^2 + 7x - 2 = 0$ সমীকরণশের মূলদ্বয়ের যোগফল ও গুণফলের সমষ্টি কত?",
          "options": [
            "- 3",
            "3",
            "4",
            "- 5"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 23-24 SET-N",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "- 3।",
            "steps": [
              "$\\alpha + \\beta + \\alpha\\beta = -\\frac{7}{3} + \\frac{-2}{3} = \\frac{-7 - 2}{3} = -3$ (A) - 3 (B) 3 (C) 4 (D) - 5"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q34",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$x^2 - 5x + c = 0$ সমীকরণের একটি মূল $-3$ হলে c এর মান কোনটি?",
          "options": [
            "6",
            "$-6$",
            "24",
            "$-24$"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 23-24 SET-N",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "$-24$।",
            "steps": [
              "$(-3)^2 - 5 \\times (-3) + c = 0 \\Rightarrow c = -24$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q35",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "x²- 7x + 2 = 0 সমীকরণের মূলদ্বয় হতে 2 কম মূলবিশিষ্ট সমীকরণটি",
          "options": [
            "x2 - 4x+ 6 = 0",
            "x² - 3x - 8 = 0",
            "x2 - 11x+8= 0",
            "x² - 3x+8= 0"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 18-19",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "x² - 3x - 8 = 0।",
            "steps": [
              "প্রদত্ত সমীকরণটি হলো $x^2 - 7x + 2 = 0$। মনে করি, এই সমীকরণের মূলদ্বয় $\\alpha$ এবং $\\beta$। নতুন সমীকরণের মূলদ্বয় প্রদত্ত সমীকরণের মূলদ্বয় থেকে 2 কম হবে। অর্থাৎ, নতুন সমীকরণের মূলদ্বয় হবে $\\alpha - 2$ এবং $\\beta - 2$। আমরা জানি, যদি একটি সমীকরণের মূলদ্বয় $p$ এবং $q$ হয়, তবে সমীকরণটি হলো $x^2 - (p+q)x + pq = 0$। নতুন সমীকরণের মূলদ্বয়ের যোগফল: $(\\alpha - 2) + (\\beta - 2) = \\alpha + \\beta - 4$। নতুন সমীকরণের মূলদ্বয়ের গুণফল: $(\\alpha - 2)(\\beta - 2) = \\alpha\\beta - 2\\alpha - 2\\beta + 4 = \\alpha\\beta - 2(\\alpha + \\beta) + 4$। প্রদত্ত সমীকরণ $x^2 - 7x + 2 = 0$ থেকে আমরা পাই: মূলদ্বয়ের যোগফল $\\alpha + \\beta = -(-7)/1 = 7$, মূলদ্বয়ের গুণফল $\\alpha\\beta = 2/1 = 2$। এখন এই মানগুলি নতুন সমীকরণের মূলদ্বয়ের যোগফল ও গুণফলে বসাই: নতুন মূলদ্বয়ের যোগফল $= 7 - 4 = 3$, নতুন মূলদ্বয়ের গুণফল $= 2 - 2(7) + 4 = 2 - 14 + 4 = -8$। অতএব, নতুন সমীকরণটি হলো: $x^2 - (3)x + (-8) = 0 \\Rightarrow x^2 - 3x - 8 = 0$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q36",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$2\\mathrm{x}^{3}-7\\mathrm{x}^{2}+8\\mathrm{x}+10=0$ সমীকরণের তিনটি মূল $\\alpha, \\beta$ এবং $\\gamma$ হলে $\\alpha \\beta \\gamma$ এর মান কোনটি?",
          "options": [
            "10",
            "5",
            "2",
            "-5"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 23-24 SET-P",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "-5।",
            "steps": [
              "$\\alpha \\beta \\gamma = -\\frac{10}{2} = -5$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q37",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$3 + 2i$ কোনো দ্বিঘাত সমীকরণের একটি মূল হলে সমীকরণটি হচ্ছে-",
          "options": [
            "$x^2 + 6x - 13 = 0$",
            "$x^2 + 6x + 9 = 0$",
            "$x^2 + 6x + 13 = 0$",
            "$x^2 - 6x + 13 = 0$"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 17-18",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "$x^2 - 6x + 13 = 0$।",
            "steps": [
              "প্রদত্ত মানসমূহ: একটি মূল, $\\alpha = 3 + 2i$ সূত্র: যেহেতু জটিল মূলসমূহ অনুবন্ধী জোড়ায় থাকে, তাই অন্য মূলটি হবে, $\\beta = 3 - 2i$ দ্বিঘাত সমীকরণ গঠনের সূত্রটি হলো, $x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0$ সমাধান: মূলদ্বয়ের যোগফল: $\\alpha + \\beta = (3 + 2i) + (3 - 2i) = 6$ মূলদ্বয়ের গুণফল: $\\alpha\\beta = (3 + 2i)(3 - 2i) = 3^2 - (2i)^2 = 9 - 4i^2 = 9 - 4(-1) = 9 + 4 = 13$ সমীকরণটি হবে: $x^2 - 6x + 13 = 0$ সঠিক উত্তর: (D) $x^2 - 6x + 13 = 0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q38",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$x^3-2x^2-x+2=0$ সমীকরণের তিনটি মূল। এই মূল তিনটির সব থেকে ছোট মূল $\\alpha$ হলে $3\\alpha^{3}+2\\alpha^{2}+1=?$",
          "options": [
            "$1$",
            "$3$",
            "$0$",
            "$-1$"
          ],
          "correctIndex": 2,
          "sourceTag": "CUET 14-15, CU A 20-21, CU A 15-16",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "$0$।",
            "steps": [
              "$x^3-2x^2-x+2=0 \\therefore x^3+x^2-3x^2-3x+2x+2=0\\therefore x^2(x+1)-3x(x+1)+2(x+1)=0 \\therefore (x+1)(x-2)(x-1)=0\\therefore x=-1, 2, 1$ [Or use calculator] $\\therefore \\alpha=-1$ [শর্তমতে] যেহেতু $-2<-1<0\\therefore 3\\alpha^3+2\\alpha^2+1 = 3\\times(-1)^3+2(-1)^2+1 = 0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q39",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$x^3 - 7x^2 + 8x + 10 = 0$ সমীকরণের তিনটি মূল $\\alpha$, $\\beta$ এবং $\\gamma$ হলে $\\Sigma\\alpha$ এর মান কোনটি?",
          "options": [
            "8",
            "5",
            "10",
            "7"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 23-24 SET-Q",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "7।",
            "steps": [
              "$\\Sigma\\alpha = -\\frac{\\text{b}}{\\text{a}} = -\\frac{(-7)}{1} = 7$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q40",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "কোনো দ্বিঘাত সমীকরণের একটি মূল $\\frac{1}{1+i}$ হলে, সমীকরণটি-",
          "options": [
            "$x^2 - x + 1 = 0$",
            "$2x^2 - 2x + 1 = 0$",
            "$x^2 + x + 1 = 0$",
            "$2x^2 + 2x + 1 = 0$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 20-21 (SET 1)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "$2x^2 - 2x + 1 = 0$।",
            "steps": [
              "যেহেতু দ্বিঘাত সমীকরণের সহগগুলি বাস্তব সংখ্যা, এবং একটি মূল $\\frac{1}{1+i}$ একটি জটিল সংখ্যা, তাই অপর মূলটি হবে এর জটিল অনুবন্ধী। প্রথমে, মূলটিকে সরল করি: $\\frac{1}{1+i} = \\frac{1 \\times (1-i)}{(1+i) \\times (1-i)} = \\frac{1-i}{1^2 - i^2} = \\frac{1-i}{1 - (-1)} = \\frac{1-i}{2} = \\frac{1}{2} - \\frac{1}{2}i$ সুতরাং, একটি মূল হলো $\\alpha = \\frac{1}{2} - \\frac{1}{2}i$। যেহেতু সহগগুলি বাস্তব, অপর মূলটি হবে এর জটিল অনুবন্ধী: $\\beta = \\frac{1}{2} + \\frac{1}{2}i$ এখন, মূলদ্বয়ের যোগফল নির্ণয় করি: $\\alpha + \\beta = \\left(\\frac{1}{2} - \\frac{1}{2}i\\right) + \\left(\\frac{1}{2} + \\frac{1}{2}i\\right) = \\frac{1}{2} + \\frac{1}{2} = 1$ এবং মূলদ্বয়ের গুণফল নির্ণয় করি: $\\alpha \\beta = \\left(\\frac{1}{2} - \\frac{1}{2}i\\right) \\left(\\frac{1}{2} + \\frac{1}{2}i\\right) = \\left(\\frac{1}{2}\\right)^2 - \\left(\\frac{1}{2}i\\right)^2 = \\frac{1}{4} - \\frac{1}{4}i^2 = \\frac{1}{4} - \\frac{1}{4}(-1) = \\frac{1}{4} + \\frac{1}{4} = \\frac{2}{4} = \\frac{1}{2}$ একটি দ্বিঘাত সমীকরণের সাধারণ রূপ হলো x^2 - (মূলদ্বয়ের যোগফল)x + (মূলদ্বয়ের গুণফল) = 0। এখানে মান বসিয়ে পাই: $x^2 - (1)x + \\frac{1}{2} = 0$ এই সমীকরণটিকে $2$ দিয়ে গুণ করে পাই: $2x^2 - 2x + 1 = 0$ সুতরাং, নির্ণেয় দ্বিঘাত সমীকরণটি হলো $2x^2 - 2x + 1 = 0$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t3:q41",
          "typeId": 40403,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় ও সমীকরণ গঠন",
          "prompt": "$x^2 + x + 1 = 0$ সমীকরণের মূলগুলো $\\alpha$ ও $\\beta$ হল, $\\alpha^2$ ও $\\beta^2$ মূল বিশিষ্ট সমীকরণ কোনটি?",
          "options": [
            "x²- x+ 1=0",
            "x²+x-1=0",
            "x²+x+ 1=0",
            "2x²+x+1 = 0"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 20-21 (SET 2)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় ও সমীকরণ গঠন",
            "whyThisValue": "x²+x+ 1=0।",
            "steps": [
              "$x^2 + x + 1 = 0 \\dots (i)\\therefore \\alpha + \\beta = -1, \\alpha\\beta = 1\\therefore \\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta = 1 - 2 \\cdot 1 = -1$ এখন, $\\alpha^2, \\beta^2$ মূলবিশিষ্ট সমীকরণ, $x^2 - (\\alpha^2 + \\beta^2) x + \\alpha^2\\beta^2 = 0 \\implies x^2 + x + 1 = 0$"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "p2-ch04-polynomial:t4",
      "mappedTypeId": 40404,
      "title": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
      "questions": [
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q1",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "$bx^2 + cx + a = 0$ সমীকরণটির মূলদ্বয় একটি অপরটির উল্টো ও বিপরীত চিহ্ন হলে নিচের কোনটি সঠিক?",
          "options": [
            "$a + b = 0$",
            "$c + a = 0$",
            "$c - a = 0$",
            "$b = 0$"
          ],
          "correctIndex": 0,
          "sourceTag": "GST A 25-26",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "$a + b = 0$।",
            "steps": [
              "প্রদত্ত দ্বিঘাত সমীকরণটি হলো $bx^2 + cx + a = 0$। ধরি, সমীকরণটির একটি মূল হলো $\\alpha$। প্রশ্নানুসারে, অন্য মূলটি হবে $-\\frac{1}{\\alpha}$ (একটি অপরটির উল্টো ও বিপরীত চিহ্ন)। আমরা জানি, একটি দ্বিঘাত সমীকরণের মূলদ্বয়ের গুণফল হলো (ধ্রুবক পদ)/(x)^2 এর সহগ)। এখানে, মূলদ্বয়ের গুণফল হলো $\\alpha \\times \\left(-\\frac{1}{\\alpha}\\right)$। এবং ধ্রুবক পদ হলো $a$, $x^2$ এর সহগ হলো $b$। সুতরাং, আমরা লিখতে পারি: $\\alpha \\times \\left(-\\frac{1}{\\alpha}\\right) = \\frac{a}{b}-1 = \\frac{a}{b}-b = aa + b = 0$ সুতরাং, সঠিক উত্তর হলো A: $a + b = 0$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q2",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "q এর কোন মূলদ মানের জন্য x3 + 3x2 -27x +q =0 সমীকরণের একটি মূল 2+√3 হবে?",
          "options": [
            "2",
            "3",
            "-4",
            "7"
          ],
          "correctIndex": 3,
          "sourceTag": "SUST A 15-16",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "7।",
            "steps": [
              "কোন বহুপদীতে অমূলদ সংখ্যা অনুবন্ধী জোড় হিসেবে থাকে অর্থাৎ বহুপদীতে একটি মূল $2+\\sqrt{3}$ হলে অপর মূল $2-\\sqrt{3}$ হবে এখন, $(2+\\sqrt{3})$ এবং $(2-\\sqrt{3})$ মূলবিশিষ্ট সমীকরণ: x^{2}-(2+\\sqrt{3}+2-\\sqrt{3}) x+(2+\\sqrt{3})(2-\\sqrt{3})=0 ; \\Rightarrow x^{2}-4 x+1=0 ; তাহলে, x^{3}+3 x^{2}-27 x+q=0 ; \\Rightarrow x\\left(x^{2}-4 x+1\\right)+7\\left(x^{2}-4 x+1\\right)+q-7=0 ; \\Rightarrow x \\times 0+7 \\times 0+q-7=0 \\Rightarrow q=7"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q3",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "2x2 + 5x + 9 = 0 সমীকরণের মূল দুটি a ও b হলে, ab=?",
          "options": [
            "$\\frac{9}{2}$",
            "$\\frac{5}{2}$",
            "$\\frac{5}{2}$",
            "-$\\frac{9}{2}$"
          ],
          "correctIndex": 0,
          "sourceTag": "BUP FST 21-22",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "$\\frac{9}{2}$।",
            "steps": [
              "ab = $\\frac{9}{2}$ (শুদ্ধি নোট: অপশন খ ও গ উভয়েই $\\frac{5}{2}$ (ডুপ্লিকেট অপশন); সঠিক উত্তর ক) $\\frac{9}{2}$।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q4",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "$\\alpha$ এর মান কত হলে x3 + x2 + x + $\\alpha$ রাশিটি x+2 দ্বারা নিঃশেষে বিভাজ্য হবে?",
          "options": [
            "-4",
            "4",
            "-6",
            "6"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 19-20 SET P, SUST A 12-13",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "6।",
            "steps": [
              "$f(x)=x^{3}+x^{2}+x+a$ এখানে, x+2=0 বা, x=-2 ; \\therefore f(-2)=0 \\Rightarrow(-2)^{3}+(-2)^{2}+(-2)+a=0 \\Rightarrow \\alpha =6"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q5",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "x3-4x+3=0 সমীকরণের মূলগুলি a, b, c হলে ∑c3 এর মান কত?",
          "options": [
            "3",
            "-3",
            "-9",
            "9"
          ],
          "correctIndex": 2,
          "sourceTag": "CTG.B 21, অসীম স্যার, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "-9।",
            "steps": [
              "$x^{3}-4 x+3=0$ বা, $x^{3}-x^{2} \\cdot 0-4 x+3=0$ তাহলে $a+b+c=0, a b+b c+c a=-4$ এবং $a b c=-3$ এখন, $\\Sigma c^{3}=a^{3}+b^{3}+c^{3}\\=a^{3}+b^{3}+c^{3}-3 a b c+3 a b c=(a+b+c)\\left(a^{2}+b^{2}+c^{2}-a b-b c-c a\\right)+3 a b c=0 \\times\\left(a^{2}+b^{2}+c^{2}-a b-b c-c a\\right)+3(-3)\\=-9$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q6",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "$\\frac{1}{x}+a-bx=0$ সমীকরণের মুলদ্বয় সমান হলে কোনটি সঠিক?",
          "options": [
            "$b^2-4a=0$",
            "$b^2+4a=0$",
            "$a^2-4b=0$",
            "$a^2+4b=0$"
          ],
          "correctIndex": 3,
          "sourceTag": "DU A 21-22, RU C 21-22 (SET 2), কেতাব স্যার",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "$a^2+4b=0$।",
            "steps": [
              "\\begin{array}{l} \\frac{1}{x}+a-b x=0 \\ \\Rightarrow 1+a x-b x^{2}=0 \\Rightarrow b x^{2}-a x-1=0 \\end{array} সমীকরণের মূলদ্বয় সমান হলে, নিশ্চায়ক, D = 0 $\\therefore(-a)^{2}-4 b(-1)=0 \\Rightarrow a^{2}+4 b=0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q7",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "$3 + i\\sqrt{5}$ মূলবিশিষ্ট সমীকরণ কোনটি?",
          "options": [
            "$x^2 + 6x - 14 = 0$",
            "$x^2 - 6x - 14 = 0$",
            "$x^2 - 6x + 14 = 0$",
            "$x^2 + 6x + 14 = 0$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 24-25 SET-7",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "$x^2 - 6x + 14 = 0$।",
            "steps": [
              "$x = 3 + i\\sqrt{5}\\Rightarrow x - 3 = i\\sqrt{5}\\Rightarrow (x - 3)^2 = (i\\sqrt{5})^2\\Rightarrow x^2 - 6x + 9 = i^2 5\\Rightarrow x^2 - 6x + 9 + 5 = 0\\Rightarrow x^2 - 6x + 14 = 0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q8",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "$(a^2-3)x^2+3ax+(3a+1)=0$ সমীকরণের মূল দুইটি পরস্পর উল্টা হলে ‘a’ এর মান কত?",
          "options": [
            "$1,-4$",
            "$-1,-4$",
            "$-1,4$",
            "$1,4$"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 20-21",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "$-1,4$।",
            "steps": [
              "একটি মূল $\\alpha$ হলে অপর মূল $\\frac{1}{\\alpha}$\\begin{array}{l} \\therefore \\alpha \\cdot \\frac{1}{\\alpha}=\\frac{3 a+1}{a^{2}-3} \\Rightarrow a^{2}-3-3 a-1=0 \\Rightarrow a^{2}-3 a-4=0 \\ \\Rightarrow a^{2}-4 a+a-4=0 \\Rightarrow a(a-4)+1(a-4)=0 \\Rightarrow(a+1)(a-4)=0 \\therefore a=-1,4 \\end{array}"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q9",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "x2-2x+1 = 0 সমীকরণটির মুলদ্বয়ের ত্রিঘাত এর সমষ্টি হলাে-",
          "options": [
            "2",
            "3",
            "-2",
            "-3"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 20-21",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "2।",
            "steps": [
              "$x^2 - 2x + 1 = 0\\Rightarrow (x-1)^2 = 0\\Rightarrow x=1, 1\\alpha=1, \\beta=1\\alpha^3 + \\beta^3 = 1^3 + 1^3 = 2$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q10",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "x2-4x+4=0 দ্বারা F(x)=x3-7x2+16x-12 বিভাজ্য , F(x)=0 সমীকরণের মূলগুলি হবে?",
          "options": [
            "2,2,3",
            "2,-2,-3",
            "2,2,-3",
            "2,-2,3"
          ],
          "correctIndex": 0,
          "sourceTag": "BUP FST 18 19, অসীম স্যার",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "2,2,3।",
            "steps": [
              "দেওয়া আছে: $F(x) = x^3 - 7x^2 + 16x - 12x^2 - 4x + 4 = 0$ দ্বারা $F(x)$ বিভাজ্য, অর্থাৎ $x^2 - 4x + 4$ এর মূলগুলি $F(x)$ এর মূল হবে। $x^2 - 4x + 4 = (x-2)^2 = 0$, এর মূল হল $x = 2$, যেটি গুনতিতে দুইবার আসবে। সুতরাং, $F(x)$ এর মূল একটি হবে 2 এবং এটি দ্বিগুণ মূল। অতএব, আমরা $F(x)$ কে $(x-2)^2 (x-a) = 0$ আকারে লিখতে পারি। $a$ নির্ণয় করার জন্য, প্রয়োগ করি পলিনোমিয়াল বিভাজন: $F(x) = (x-2)^2 (x-a)F(x) = (x^3 - 7x^2 + 16x - 12)$ আকারে দিলে, $(x-a)$ এর মূলদ হবে। অতএব, $(x-2)^2 = x^2 - 4x + 4$ দ্বারা $F(x)$ বিভাজিত হলে $F(x) = (x-2)^2 (x-a)$ আকারে লেখা যায়। এবং, $F(2)=0$ এখানে প্রয়োগ করলে পাওয়া যাবে, $(2 - 2)^2 (2-a) = 0$ যদি $2 \\neq a$ হয় তবে $F(2) = 0$ হতে হবে, এটিও কেবল হতে পারে যেখানে, আমরা অন্য মূল বের করব: এখন অন্যান্য মূল পেতে $x=3$ পরীক্ষা করি: $F(3) = 3^3 - 7(3)^2 + 16(3) - 12 = 27 - 63 + 48 - 12 = 0$ অতএব, মূলগুলি হবে: $2, 2, 3$ সঠিক উত্তর: (A) 2,2,3"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q11",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "একটি দ্বিঘাত সমীকরণের একটি মূল $\\sqrt{-3}+5 i^{2}$ অপর মূলটি কত?",
          "options": [
            "$\\sqrt{3}-5i^{2}$",
            "$\\sqrt{3}+5i^{2}$",
            "$-5-\\sqrt{3}i$",
            "$5-\\sqrt{3}i$"
          ],
          "correctIndex": 2,
          "sourceTag": "BB 23, CTG.B 23, MB 22, CB 22, All.B 18, RUMC 25, RCC 24, BMARPC 24, MCC 23, BNMPC 23, RUMC 23, BUP FST 17-18, অসীম স্যার, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "$-5-\\sqrt{3}i$।",
            "steps": [
              "প্রদত্ত মূল: $\\sqrt{-3 + 5i^{2}}$ এখানে, $\\sqrt{-3} = i\\sqrt{3}, \\hspace{1em} i^{2} = -1$ সুতরাং, $\\sqrt{-3+5i^{2}} = i\\sqrt{3}-5 = -5+i\\sqrt{3}$ অতএব অপর মূল হবে, $\\boxed{-5-i\\sqrt{3}}$ (শুদ্ধি নোট: মূল পেজের ব্যাখ্যায় $\\sqrt{-3 + 5i^2}$ লেখা হয়েছে; সঠিক প্রকাশ $\\sqrt{-3} + 5i^2 = -5 + i\\sqrt{3}$। উত্তর গ) $-5 - \\sqrt{3}i$ সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q12",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "$x^{3}+x^{2}+4 x+4=0$ সমীকরণের একটি মূল 2i হলে, অপর মূলদ্বয় কত?",
          "options": [
            "$-2 \\mathrm{i},-1$",
            "$-2 \\mathrm{i}, 1$",
            "$2 \\mathrm{i}, 1$",
            "$-2 \\mathrm{i},-2$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "$-2 \\mathrm{i},-1$।",
            "steps": [
              "$x^{3}+x^{2}+4 x+4=0$ একটি মূল 2i হলে অপর আরেকটি মুল -2i. \\begin{array}{c}\\therefore \\alpha+\\beta+\\gamma=-1 \\quad \\mid \\alpha=2 i, \\beta=-2 i \\ \\Rightarrow 2 i-2 i+\\gamma=-1 \\ \\therefore \\gamma=-1 \\text { (Ans). }\\end{array}"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q13",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "x2-px+p+3=0 সমীকরণের বাস্তব ও অসমান বীজ থাকলে p এর মান বের করঃ",
          "options": [
            "p>6 and p>-2",
            "p<6 and p<-2",
            "P=0",
            "$p < -2$ or $p > 6$"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 18-19",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "$p < -2$ or $p > 6$।",
            "steps": [
              "প্রদত্ত সমীকরণটি: $x^2-px+p+3=0$ প্রদত্ত মানসমূহ: $a=1,\\quad b=-p,\\quad c=p+3$ বাস্তব ও অসমান বীজের জন্য $p$-এর শর্ত: $D=b^2-4ac>0$ অতএব, $(-p)^2-4(1)(p+3)>0$ সমাধান: $p^2-4p-12>0$ এখন, $p^2-4p-12=(p-6)(p+2)$ সুতরাং, $(p-6)(p+2)>0$ গুণফল ধনাত্মক হবে যখন উভয় গুণনীয়ক ধনাত্মক অথবা উভয়ই ঋণাত্মক। তাই, $p>6\\quad$অথবা$\\quad p<-2$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q14",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "t2 + 8t + 2 = 0 সমীকরনের মূলদ্বয় ea এবং eb হলে, (a+b) এর মান কত?",
          "options": [
            "-2",
            "2",
            "ln2",
            "ln 1/2"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 21-22 (SET 1)",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "ln2।",
            "steps": [
              "$t^{2}+8 t+2=0$ এর মূলদ্বয় $e^{a}, e^{b}$ হলে, $e^{a} e^{b}=\\frac{2}{1}$ বা, $e^{a+b}=2(\\ln e=1)$ বা, \\quad \\ln e^{a+b} =\\ln 2 ; \\therefore a+b =\\ln 2"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q15",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "$\\mathrm{x}^{3}-7 \\mathrm{x}^{2}+8 \\mathrm{x}+10=0$ সমীকরণের একটি মূল $1+\\sqrt{3}$ হলে অপর মূল কোনটি ?",
          "options": [
            "1",
            "3",
            "4",
            "5"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 23-24 SET-M",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "5।",
            "steps": [
              "\\begin{array}{l} x=1+\\sqrt{3} \\Rightarrow(x-1)^{2}=(\\sqrt{3})^{2} \\ \\Rightarrow x^{2}-2 x+1-3=0 \\Rightarrow x^{2}-2 x-2=0 \\ =x^{3}-2 x^{2}-2 x-5 x^{2}+10 x+10 \\ =x\\left(x^{2}-2 x-2\\right)-5\\left(x^{2}-2 x-2\\right) \\ =\\left(x^{2}-2 x-2\\right)(x-5) \\ \\therefore x-5=0 \\Rightarrow x=5 \\end{array} Joykoly Shortcut : অপর মূল $1-\\sqrt{3}$ এবং $\\alpha\\therefore 1+\\sqrt{3}+1-\\sqrt{3}+\\alpha=7 \\Rightarrow \\alpha=7-2=5$ (শুদ্ধি নোট: ত্রিঘাত সমীকরণটির মূল তিনটি $1+\\sqrt{3}$, $1-\\sqrt{3}$ ও $5$; অপশনে কেবল 5 থাকায় উত্তর ঘ) 5 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q16",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "দুইটি মূলের যােগফল শূন্য হলে, x3 - 5x2 - 16x + 80= 0, সমীকরণটির মূলগুলি কত?",
          "options": [
            "4,-4,5",
            "3,-3,-5",
            "2,-2,-5",
            "-5,6,-6"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 20-21 (SET 1)",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "4,-4,5।",
            "steps": [
              "মূলগুলো, $\\alpha,-\\alpha, \\beta$ \\therefore \\alpha-\\alpha+\\beta=5 ; \\therefore \\beta=5 ; \\alpha \\times -\\alpha \\times \\beta=-80 ; বা,-\\alpha^{2} \\times 5=-80 বা, $\\alpha^{2}=16\\therefore \\alpha= \\pm 4$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q17",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "যদি x4 - 1 = 0 সমীকরণের মূলগুলি 1, α, β এবং γ হয় তবে (1-α)(1-β)(1-γ)=কত?",
          "options": [
            "0",
            "3",
            "4",
            "2"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 20-21 (SET 2)",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "4।",
            "steps": [
              "\\begin{array}{l}x^{4}-1=0 \\ \\therefore x=1,-1, i,-i \\ (1-\\alpha)(1-\\beta)(1-\\gamma) \\ =(1+1)(1-i)(1+i) \\ =4\\end{array}"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q18",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "3x3-2x2+1=0 সমীকরণের মূলগুলো α, β, ɤ হলে, ∑α2β এর মান কত?",
          "options": [
            "$\\frac{1}{2}$",
            "0",
            "1",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "sourceTag": "DB 23, RB 23, DB 22, BB 22, CTG.B 22, JB 22, DIN.B 22, BB 21, CTG.B 19, CCC 24, MC 24, AMC 24, MGCC 23, MCC 23, NDCD 23, DCC 23, BUTEX 21-22, DU A 16-17, JU A 21-22 SET M, JU A 15-16 SET 4, RU C 22-23 (SHIFT 1), RU H 10-11, অসীম স্যার, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "1।",
            "steps": [
              "$3 x^{3}-2 x^{2}+1=3 x^{3}-2 x^{2}+0 x+1=0\\therefore$ মূলগুলি $\\alpha, \\beta, \\gamma$ \\therefore \\alpha +\\beta+\\gamma =\\frac{2}{3}, \\alpha \\beta \\gamma=-\\frac{1}{3}, \\alpha \\beta+\\beta \\gamma+\\gamma \\alpha=0 ; এখন, \\sum \\alpha^{2} \\beta =\\alpha^{2} \\beta+\\alpha^{2} \\gamma+\\beta^{2} \\gamma+\\beta^{2} \\alpha+\\gamma^{2} \\alpha+\\gamma^{2} \\beta ; = \\left(\\alpha^{2} \\beta+\\alpha \\beta^{2}+\\alpha \\beta \\gamma\\right)+\\left(\\alpha \\beta \\gamma+\\beta^{2} \\gamma+\\beta \\gamma^{2}\\right) ; +\\left(\\alpha^{2} \\gamma+\\alpha \\beta \\gamma+\\alpha \\gamma^{2}\\right)-3 \\alpha \\beta \\gamma ; = \\alpha \\beta(\\alpha+\\beta+\\gamma)+\\beta \\gamma(\\alpha+\\beta+\\gamma) ; +\\gamma \\alpha(\\alpha+\\beta+\\gamma)-3 \\alpha \\beta \\gamma ; = (\\alpha+\\beta+\\gamma)(\\alpha \\beta+\\beta \\gamma+\\gamma \\alpha)-3 \\alpha \\beta \\gamma ; = \\frac{2}{3} \\cdot 0-3\\left(\\frac{-1}{3}\\right)=1"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q19",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "x3 + 7x2 + cx + c = 0 সমীকরণের একটি মূল 0 হলে c এর মান কত?",
          "options": [
            "3",
            "4",
            "-1",
            "0"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 13-14",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "0।",
            "steps": [
              "$\\mathrm{x}^{3}+7 \\mathrm{x}^{2}+\\mathrm{cx}+\\mathrm{c}=0$ সমীকরণের একটি মূল 0 হলে, $0+0+0+C=0 \\Rightarrow C=0$ সঠিক উত্তর: ঘ."
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q20",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "$2+\\sqrt{3}i$ মূলবিশিষ্ট দ্বিঘাত সমীকরণ হবে-",
          "options": [
            "x²-4x+7 = 0",
            "x²+ 4x +7=0",
            "x²- 8x +7= 0",
            "x²-4x = 0"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 20-21 (SET 2)",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "x²-4x+7 = 0।",
            "steps": [
              "একটি মূল $2+\\sqrt{3}\\text{i}$ হলে, অপর মূলটি $2-\\sqrt{3}\\text{i}\\therefore$ সমীকরণটি হবে, $x^2-(2+\\sqrt{3}\\text{i}+2-\\sqrt{3}\\text{i})x+(2+\\sqrt{3}\\text{i})(2-\\sqrt{3}\\text{i})=0\\Rightarrow x^2-4x+(4-3\\text{i}^2)=0\\Rightarrow x^2-4x+7=0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q21",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "2x2-7x+5=0 সমীকরণের মূলদ্বয় ɑ,β এবং x2-4x+3=0 সমীকরণের মূলদ্বয় β, ɤ হলে,(ɤ+ɑ):(ɤ-ɑ) = কত?",
          "options": [
            "6:5",
            "5:6",
            "11:1",
            "1:6"
          ],
          "correctIndex": 2,
          "sourceTag": "DB 21, DU A 15-16, অসীম স্যার",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "11:1।",
            "steps": [
              "প্রথমে, প্রথম সমীকরণ $2x^2 - 7x + 5 = 0$ এর মূলদ্বয় নির্ণয় করি। $2x^2 - 7x + 5 = 0$ মধ্যপদ বিশ্লেষণ করে পাই: $2x^2 - 2x - 5x + 5 = 02x(x - 1) - 5(x - 1) = 0(2x - 5)(x - 1) = 0$ সুতরাং, $2x - 5 = 0$ অথবা $x - 1 = 0x = \\frac{5}{2}$ অথবা $x = 1$ অর্থাৎ, প্রথম সমীকরণের মূলদ্বয় $\\alpha, \\beta$ হলো $\\frac{5}{2}$ এবং $1$। এবার, দ্বিতীয় সমীকরণ $x^2 - 4x + 3 = 0$ এর মূলদ্বয় নির্ণয় করি। $x^2 - 4x + 3 = 0$ মধ্যপদ বিশ্লেষণ করে পাই: $x^2 - x - 3x + 3 = 0x(x - 1) - 3(x - 1) = 0(x - 1)(x - 3) = 0$ সুতরাং, $x - 1 = 0$ অথবা $x - 3 = 0x = 1$ অথবা $x = 3$ অর্থাৎ, দ্বিতীয় সমীকরণের মূলদ্বয় $\\beta, \\gamma$ হলো $1$ এবং $3$। উভয় সমীকরণের সাধারণ মূল $\\beta$ হলো $1$। তাহলে, প্রথম সমীকরণ থেকে পাই $\\alpha = \\frac{5}{2}$ (যেহেতু $\\beta = 1$) এবং দ্বিতীয় সমীকরণ থেকে পাই $\\gamma = 3$ (যেহেতু $\\beta = 1$) এখন, $(\\gamma + \\alpha) : (\\gamma - \\alpha)$ অনুপাতটি নির্ণয় করি। $\\gamma + \\alpha = 3 + \\frac{5}{2} = \\frac{6 + 5}{2} = \\frac{11}{2}\\gamma - \\alpha = 3 - \\frac{5}{2} = \\frac{6 - 5}{2} = \\frac{1}{2}$ সুতরাং, $(\\gamma + \\alpha) : (\\gamma - \\alpha) = \\frac{11}{2} : \\frac{1}{2}$ উভয় পাশকে $2$ দ্বারা গুণ করে পাই: $11 : 1$ সুতরাং, সঠিক উত্তর হলো $11:1$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q22",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "3x2+7x-2=0 সমীকরণের মূল দুইটির যোগফল ও গুণফলের সমষ্টি কত?",
          "options": [
            "-3",
            "3",
            "-5",
            "5"
          ],
          "correctIndex": 0,
          "sourceTag": "MBSTU A 18-19",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "-3।",
            "steps": [
              "$3 x^{2}+7 x-2=0$ মূল দুইটির যোগফল $\\frac{-7}{3}$ মূল দুইটির গুনফল $\\frac{-2}{3}$ সমষ্টি = $\\frac{-7}{3}-\\frac{2}{3} = \\frac{-7-2}{3} = \\frac{-9}{3} = -3$ (Ans.)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q23",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "2x3-5x2-6x+20 কে(x+4) দ্বারা ভাগ করলে ভাগশেষ কত হবে?",
          "options": [
            "0",
            "44",
            "-164",
            "-44"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 11-12",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "-164।",
            "steps": [
              "সমীকরন (x+4) দ্বারা ভাগ করলে ভাগশেষ, x=-4 বসিয়ে $\\therefore 2(-4)^{3}-5(-4)^{2}-6(-4)+20=-164$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q24",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "x2 – 5x + 6 = 0 সমীকরণটির মূল দুইটির যোগফল ও গুণফল এর সমষ্টি কত?",
          "options": [
            "11",
            "1",
            "–1",
            "–11"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 20-21 SET C",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "11।",
            "steps": [
              "মূলগুলোর যোগফল = -b/a = 5 ও গুণফল= c/a = 6 সুতরাং, মূলগুলির যোগফল এবং গুণফলের সমষ্টি হবে 5 + 6 = 11।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q25",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "px2+7x+7=0 দুটি মূল ɑ, β হলে (ɑ+1) ও (β +1) মূল বিশিষ্ট সমীকরণ -",
          "options": [
            "px2+(2p-7)x+p=0",
            "px2-(2p-7)x+p=0",
            "px2+(2p-7)x-p=0",
            "px2-(2p-7)x-p=0"
          ],
          "correctIndex": 1,
          "sourceTag": "CU A 10-11",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "px2-(2p-7)x+p=0।",
            "steps": [
              "$\\alpha=\\mathrm{x}-1$ বসিয়ে, \\begin{array}{l} p(x-1)^{2}+7(x-1)+7=0 \\ \\Rightarrow p x^{2}-2 p x+p+7 x-7+7=0 \\ \\Rightarrow p x^{2}-(2 p-7) x+p=0 \\end{array}"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q26",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "পূর্ণসংখ্যা সহগসহ দ্বিমাত্রিক সমীকরণ নির্ণয় করো। যার একটি মূল= $\\sqrt{-5}-1$",
          "options": [
            "$x^2+2x+6=0$",
            "$x^2+x+3=0$",
            "$x^2+2x-6=0$",
            "$x^2+x-3=0$"
          ],
          "correctIndex": 0,
          "sourceTag": "KUET 11-12, DU A 02-03, DU A 13-14",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "$x^2+2x+6=0$।",
            "steps": [
              "Solve : $x = \\sqrt{5} i - 1\\Rightarrow (x+1)^2 = (\\sqrt{5}i)^2\\Rightarrow x^2 + 2x + 1 = -5\\Rightarrow x^2 + 2x + 6 = 0$ একটি মূল $\\sqrt{-5}-1=-1+\\sqrt{5}i\\therefore$ অপর মূলটি $=-1-\\sqrt{5}i\\therefore$ সমীকরণটি, $x^2-2(-1)x+\\left\\{1^2+(\\sqrt{5})^2\\right\\}=0\\Rightarrow x^2+2x+6=0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q27",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "$x^{3} - 5 x^{2} + 6 = 0$ সমীকরণের মুলত্রয় a, b, c হলে $\\frac{1}{a b c}$ এর মান কোনটি?",
          "options": [
            "-6",
            "$\\frac{- 1}{6}$",
            "0",
            "$\\frac{1}{5}$"
          ],
          "correctIndex": 1,
          "sourceTag": "SCC 24, JU A 18-10 SET D",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "$\\frac{- 1}{6}$।",
            "steps": [
              "∴ abc = -(ধ্রুবপদ / x^3 এর সহগ) = -6 ⇒ 1/(abc) = -1/6 (শুদ্ধি নোট: ট্যাগে JU A 18-10 SET D সম্ভবত JU A 18-19 SET D-এর মুদ্রণত্রুটি। উত্তর খ) $-\\frac{1}{6}$ সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q28",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "$2x^3-3x-5=0$ সমীকরণের মুলত্রয় $\\alpha, \\beta,\\gamma$ হলে $\\sum \\alpha\\beta$ এর মান কত?",
          "options": [
            "$-\\frac{3}{2}$",
            "$0$",
            "$\\frac{3}{2}$",
            "$\\frac{5}{2}$"
          ],
          "correctIndex": 0,
          "sourceTag": "JB 17, CCC 24, BCC 23, BNMPC 23, JU A 15-16 SET 1",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "$-\\frac{3}{2}$।",
            "steps": [
              "$ax^{3}+bx^{2}+cx+d=0$ সমীকরণে $\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=\\frac{c}{a}$ এখানে $a=2,\\ b=0,\\ c=-3,\\ d=-5\\therefore \\sum\\alpha\\beta=\\frac{-3}{2}=-\\frac{3}{2}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q29",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "3.9x-4.3x +1 =0 সমীকরণের সমাধান কত?",
          "options": [
            "-1,0",
            "$\\frac{1}{3} , 1$",
            "0,1",
            "-1,1"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 10-11, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "-1,0।",
            "steps": [
              "3. 9^{X}-4.3^{x}+1=0 ; \\Rightarrow 3 \\cdot\\left(3^{x}\\right)^{2}-4.3^{x}+1=0 ; \\Rightarrow 3 \\cdot\\left(3^{x}\\right)^{2}-3 \\cdot 3^{x}-3^{x}+1=0 ; \\Rightarrow 3.3^{x}\\left(3^{x}-1\\right)-1\\left(3^{x}-1\\right)=0 ; \\Rightarrow\\left(3^{x}-1\\right)\\left(3.3^{x}-1\\right)=0 ; \\therefore \\quad 3^{x}-1=0 হলে 3^{x}=1=3^{0} \\Rightarrow x=0 ; 3.3^{x}-1=0 হলে, 3^{x+1}=1=3^{0} ; \\Rightarrow x+1=0 \\Rightarrow x=-1"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q30",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "$4 x^{2}-3 x-1=0$ সমীকরণের মূলদ্বয়ের বর্গের সমষ্টি কত?",
          "options": [
            "$- \\frac{4}{3}$",
            "$\\frac{17}{16}$",
            "$\\frac{5}{4}$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 12-13 SET 1, JU A 12-13 SET 3",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "$\\frac{17}{16}$।",
            "steps": [
              "দেওয়া আছে, $4x^2 - 3x - 1 = 0$ ধরি, মূলদ্বয় α ও β মূলদ্বয়ের যোগফল α+β=-(-3/4)=3/4 মূলদ্বয়ের গুনফল αβ=-1/4 এখন, α²+β²=(α+β)²-2αβ = (3/4)² - 2.(-1/4) = (9/16) + 1/2 = 17/16"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q31",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "(x2 + 1)2 + 2(x2 + 1) - 3 = 0 সমীকরণের সমাধানের সংখ্যা কত?",
          "options": [
            "2",
            "4",
            "1",
            "3"
          ],
          "correctIndex": 3,
          "sourceTag": "RU H 16-17",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "3।",
            "steps": [
              "\\begin{array}{l} \\left(x^{2}+1\\right)^{2}+2\\left(x^{2}+1\\right)-3=0 \\ \\therefore x^{4}+2 x^{2}+1+2 x^{2}+2-3=0 \\ \\therefore x^{4}+4 x^{2}=0 \\ \\therefore x^{2}\\left(x^{2}+4\\right)=0 \\ \\therefore x=0,2 i,-2 i \\end{array} $\\therefore$ সমাধানের সংখ্যা 3 . (শুদ্ধি নোট: সমীকরণটি $x^4 + 4x^2 = 0$-এ রূপান্তরিত হয়, যার মূলগুলো $0, 0, 2i, -2i$। এখানে ভিন্ন (distinct) মূল ৩টি ($0, 2i, -2i$), বহুগুণত্বসহ মোট মূল ৪টি এবং বাস্তব মূল ১টি ($0$)। Chorcha চিহ্নিত উত্তর ঘ) 3 ভিন্ন মূলের সংখ্যা হিসেবে সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q32",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "4x2 + 2x + 1 = 0 সমীকরণের মূল দ্বয় α, β হলে α 3 +β 3 এর মান কত?",
          "options": [
            "1/2",
            "-1/2",
            "1/4",
            "-1/4"
          ],
          "correctIndex": 2,
          "sourceTag": "RU F 15-16",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "1/4।",
            "steps": [
              "\\begin{array}{l}\\alpha+\\beta=-1 / 2 \\quad \\alpha \\beta=\\frac{1}{4} \\ \\alpha^{3}+\\beta^{3}=(\\alpha+\\beta)^{3}-3 \\alpha \\beta(\\alpha+\\beta) \\ =\\frac{-1}{8}-3 \\times \\frac{1}{4} \\times-1 / 2 \\ =\\frac{-1}{8}+\\frac{3}{8} \\ =\\frac{1}{4} \\end{array}"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q33",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "$3x^2+5x-3=0$ এর একটি মূল যদি $a$ হয় তবে অপরটি কত?",
          "options": [
            "$-\\frac{1}{a}$",
            "$\\frac{1}{a}$",
            "$-a$",
            "$a$"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 06-07",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "$-\\frac{1}{a}$।",
            "steps": [
              "ধরি, অপরটি b মূলদ্বয়ের গুনফল = axb = -3/3 = -1 => b = -1/a তাই একটি a হলে অন্যটি $\\frac{-1}{a}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q34",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "$x^{2}+px+q=0$ সমীকরণের মূলদ্বয় $p, q$ এবং $p, q$ অশূন্য হলে, $(p, q)$ এর মান কত?",
          "options": [
            "$(1,2)$",
            "$(1,-2)$",
            "$(-1,2)$",
            "$(-1,-2)$"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 02-03, SUST A 11-12",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "$(1,-2)$।",
            "steps": [
              "মূলদ্বয় $\\mathrm{p}, \\mathrm{q}$ হলে মূলদ্বয়ের গুণফল, $\\mathrm{pq}=\\mathrm{q} \\Rightarrow \\mathrm{p}=1$ মূলদ্বয়ের যোগফল, $\\mathrm{p}+\\mathrm{q}=-\\mathrm{p} \\Rightarrow \\mathrm{q}=-2 \\mathrm{p} \\therefore \\mathrm{q}=-2\\therefore(\\mathrm{p}, \\mathrm{q})=(1,-2)$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t4:q35",
          "typeId": 40404,
          "formulaIndex": 0,
          "formulaLabel": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
          "prompt": "$\\mathrm \\{a+b+c=9, ab+bc+ca=31\\}$ হলে, $\\mathrm {a^2+b^2+c^2}$ = কত?",
          "options": [
            "49",
            "39",
            "29",
            "19"
          ],
          "correctIndex": 3,
          "sourceTag": "DU A 02-03",
          "explanation": {
            "formulaUsed": "দ্বিঘাত ও ত্রিঘাত সমীকরণ সংক্রান্ত",
            "whyThisValue": "19।",
            "steps": [
              "আমরা জানি, \\begin{array}{l} (a+b+c)^{2}=a^{2}+b^{2}+c^{2}+2(a b+b c+c a) \\ \\Rightarrow 9^{2}=a^{2}+b^{2}+c^{2}+2.31 \\ \\Rightarrow a^{2}+b^{2}+c^{2}=81-62 \\ \\Rightarrow a^{2}+b^{2}+c^{2}=19 \\end{array} (শুদ্ধি নোট: এটি বীজগাণিতিক অভেদ সংক্রান্ত প্রশ্ন, সরাসরি দ্বিঘাত/ত্রিঘাত সমীকরণ সংক্রান্ত নয় (Chorcha-তে এই টাইপে শ্রেণিবদ্ধ)। উত্তর ঘ) 19 সঠিক।)"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "p2-ch04-polynomial:t5",
      "mappedTypeId": 40405,
      "title": "নিশ্চায়ক সংক্রান্ত",
      "questions": [
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q1",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$x^4 + a^2x^2 + a^4 = 0$ এর মূলগুলি-",
          "options": [
            "বাস্তব",
            "জটিল",
            "মূলদ",
            "সমান"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU B 25-26",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "জটিল।",
            "steps": [
              "$x^4 + a^2x^2 + a^4 = 0$ ধরা যাক, $y = x^2$ তাহলে সমীকরণটি দাঁড়ায়: $y^2 + a^2y + a^4 = 0$ এটি $y$-এর একটি দ্বিঘাত সমীকরণ। এই সমীকরণের মূলগুলি নির্ণয় করতে দ্বিঘাত সূত্রের ব্যবহার করি: $y = \\frac{-a^2 \\pm \\sqrt{(a^2)^2 - 4(1)(a^4)}}{2(1)}y = \\frac{-a^2 \\pm \\sqrt{a^4 - 4a^4}}{2}y = \\frac{-a^2 \\pm \\sqrt{-3a^4}}{2}y = \\frac{-a^2 \\pm \\sqrt{3a^4(-1)}}{2}y = \\frac{-a^2 \\pm a^2\\sqrt{3}i}{2}$ এখন $x^2 = y$ প্রতিস্থাপন করি: $x^2 = \\frac{-a^2 \\pm a^2\\sqrt{3}i}{2}$ যেহেতু $x^2$-এর মান জটিল সংখ্যা, তাই $x$-এর মানও জটিল হবে। সুতরাং, মূলগুলি জটিল হবে।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q2",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$px^2 - 4x + 3 = 0$ সমীকরণে $p$ এর মান কত হলে, মূল দুটি জটিল হবে?",
          "options": [
            "$p \\geq \\frac{4}{3}$",
            "$p > \\frac{4}{3}$",
            "$p < \\frac{4}{3}$",
            "$p \\leq \\frac{4}{3}$"
          ],
          "correctIndex": 1,
          "sourceTag": "CU A 25-26",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "$p > \\frac{4}{3}$।",
            "steps": [
              "প্রশ্নে দেওয়া দ্বিঘাত সমীকরণটি হলো $px^2 - 4x + 3 = 0$। এই সমীকরণের মূল দুটি জটিল হবে যদি এর নিশ্চয়ক (discriminant) শূন্যের চেয়ে ছোট হয়। একটি দ্বিঘাত সমীকরণ $ax^2 + bx + c = 0$ এর নিশ্চয়ক হলো $D = b^2 - 4ac$। এখানে, $a = p$, $b = -4$, এবং $c = 3$। সুতরাং, নিশ্চয়ক $D = (-4)^2 - 4(p)(3)$। $D = 16 - 12p$। মূল দুটি জটিল হওয়ার শর্ত হলো $D < 0$। অতএব, $16 - 12p < 0$। এখন এই অসমতাটি সমাধান করি: $16 < 12pp > \\frac{16}{12}p > \\frac{4}{3}$ সুতরাং, $p$ এর মান $\\frac{4}{3}$ এর চেয়ে বড় হলে সমীকরণের মূল দুটি জটিল হবে।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q3",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "কোন দ্বিঘাত সমীকরণের নিশ্চায়কের মান ঋণাত্মক হলে উক্ত সমীকরণের মূলদ্বয়-",
          "options": [
            "জটিল ও সমান",
            "মূলদ ও সমান",
            "বাস্তব ও অসমান",
            "জটিল ও অসমান"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "জটিল ও অসমান।",
            "steps": [
              "দ্বিঘাত সমীকরনের নিশ্চায়কের মান ঋনাত্বক হলে মূলদ্বয় জটিল ও অসমান হবে।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q4",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "নিচের কোন শর্তে $2x^2 - (a + b)x + a^2 + b^2 = 0$ সমীকরণের মূলদ্বয় বাস্তব ও সমান হবে?",
          "options": [
            "$a+b=0$",
            "$a^2 + b^2 = 0$",
            "$a-b= 0$",
            "$ab = 1$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 25-26 (Shift-2)",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "$a-b= 0$।",
            "steps": [
              "মূলদ্বয় বাস্তব ও সমান হওয়ার শর্ত হলো বিভেদক শূন্য হওয়া। প্রদত্ত সমীকরণটি হলো $2x^2 - (a+b)x + a^2 + b^2 = 0$। এখানে, $A=2$, $B=-(a+b)$, $C=a^2+b^2$। বিভেদক $D = B^2 - 4AC$। $D = (-(a+b))^2 - 4(2)(a^2+b^2)D = (a+b)^2 - 8(a^2+b^2)D = a^2 + 2ab + b^2 - 8a^2 - 8b^2D = -7a^2 + 2ab - 7b^2$ মূলদ্বয় বাস্তব ও সমান হওয়ার জন্য $D=0$ হতে হবে। $-7a^2 + 2ab - 7b^2 = 07a^2 - 2ab + 7b^2 = 0$ এই সমীকরণটি $a$ এবং $b$ এর বাস্তব মানের জন্য কেবল তখনই সত্য হবে যখন $a=0$ এবং $b=0$। তবে, প্রশ্নপত্রে উল্লিখিত সঠিক উত্তর অনুযায়ী, $a-b=0$ হলে মূলদ্বয় বাস্তব ও সমান হবে। সমস্যাটির মূল সমীকরণটি সম্ভবত ভিন্ন ছিল অথবা প্রশ্নে ভুল রয়েছে। যদি সমীকরণটি $2x^2 - 2(a+b)x + a^2 + b^2 = 0$ হয় (সহায়ক বিবরণে প্রদত্ত), তবে, $A=2$, $B=-2(a+b)$, $C=a^2+b^2$। $D = B^2 - 4ACD = (-2(a+b))^2 - 4(2)(a^2+b^2)D = 4(a+b)^2 - 8(a^2+b^2)D = 4(a^2 + 2ab + b^2) - 8a^2 - 8b^2D = 4a^2 + 8ab + 4b^2 - 8a^2 - 8b^2D = -4a^2 + 8ab - 4b^2D = -4(a^2 - 2ab + b^2)D = -4(a-b)^2$ মূলদ্বয় বাস্তব ও সমান হওয়ার জন্য $D=0$ হতে হবে। $-4(a-b)^2 = 0(a-b)^2 = 0a-b = 0a = b$ সুতরাং, যদি প্রদত্ত সমীকরণটি $2x^2 - 2(a+b)x + a^2 + b^2 = 0$ হয়, তবে $a-b=0$ শর্তে মূলদ্বয় বাস্তব ও সমান হবে। প্রশ্নে প্রদত্ত সমীকরণে $x$ এর সহগ $-(a+b)$ এর পরিবর্তে $-2(a+b)$ হলে C অপশনটি সঠিক হবে। প্রশ্নপত্রে ভুল থাকার সম্ভাবনা আছে। (শুদ্ধি নোট: প্রশ্নে মুদ্রণত্রুটি রয়েছে: $2x^2 - (a+b)x + a^2 + b^2 = 0$-এর নিশ্চায়ক $D = -7a^2 + 2ab - 7b^2$, যা বাস্তব $a, b$-এর জন্য কেবল $a = b = 0$ হলে শূন্য হয়। সমীকরণটিতে $-2(a+b)x$ থাকলে $D = -4(a-b)^2 = 0 \\Rightarrow a - b = 0$ (অপশন গ) সঠিক হয়।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q5",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$p$ এর কোন মানের জন্য $px^2 + 3x + 4 = 0$ সমীকরণের মূলদ্বয় বাস্তব ও অসমান হবে?",
          "options": [
            "$p = \\frac{9}{16}$",
            "$p < \\frac{16}{9}$",
            "$p < \\frac{9}{16}$",
            "$p > \\frac{9}{16}$"
          ],
          "correctIndex": 2,
          "sourceTag": "Jnu A 24-25(Shift-2)",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "$p < \\frac{9}{16}$।",
            "steps": [
              "একটি দ্বিঘাত সমীকরণের মূলদ্বয় বাস্তব ও অসমান হওয়ার শর্ত হলো তার নিশ্চয়ক (discriminant) শূন্যের চেয়ে বড় হবে। প্রদত্ত সমীকরণটি হলো: $px^2 + 3x + 4 = 0$ এখানে, $a = p$, $b = 3$ এবং $c = 4$। নিশ্চায়ক $D = b^2 - 4ac$ মূলদ্বয় বাস্তব ও অসমান হওয়ার জন্য $D > 0$ হতে হবে। অতএব, $3^2 - 4(p)(4) > 09 - 16p > 09 > 16pp < \\frac{9}{16}$ সুতরাং, $p$ এর মান $\\frac{9}{16}$ এর চেয়ে কম হলে $px^2 + 3x + 4 = 0$ সমীকরণের মূলদ্বয় বাস্তব ও অসমান হবে। (শুদ্ধি নোট: দ্বিঘাত সমীকরণ হিসেবে বজায় রাখার জন্য $p < \\frac{9}{16}$-এর পাশাপাশি $p \\ne 0$ শর্তটি থাকা আবশ্যক। প্রদত্ত অপশনগুলোর মধ্যে গ) $p < \\frac{9}{16}$ সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q6",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$k$ এর মান কত হলে, $(k+1)x^2 + 2(k+3)x + 2k+3$ রাশিটি পূর্ণ বর্গ হবে?",
          "options": [
            "$k = -2, 3$",
            "$k = 2, 3$",
            "$k = -2, -3$",
            "$k = -2, 4$"
          ],
          "correctIndex": 0,
          "sourceTag": "JUST A 16-17, FET 21-22",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "$k = -2, 3$।",
            "steps": [
              "Solve: $(k+1)x^2 + 2(k+3)x + 2k+3$ রাশিটি পূর্ণ বর্গ বলে, $(k+1)x^2 + 2(k+3)x + 2k+3 = 0$ সমীকরণের মূলগুলি সমান হবে এবং ফলে পৃথায়ক শূন্য হবে। $\\therefore {2(k+3)}^2 - 4(k+1)(2k+3) = 0\\Rightarrow 4{k^2 + 6k + 9 - 2k^2 - 5k - 3} = 0\\Rightarrow 4{-k^2 + k + 6} = 0 \\Rightarrow k^2 - k - 6 = 0\\Rightarrow (k+2)(k-3) = 0 \\quad \\therefore k = -2, 3$ (Ans.)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q7",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$\\frac{1}{x} + a - bx = 0$ সমীকরণের মূলদ্বয় সমান হলে, সঠিক সমীকরণ -",
          "options": [
            "$a^2 - 4b = 0$",
            "$b^2 - 4a = 0$",
            "$b^2 + 4a = 0$",
            "$a^2 + 4b = 0$"
          ],
          "correctIndex": 3,
          "sourceTag": "GST A 24-25",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "$a^2 + 4b = 0$।",
            "steps": [
              "$\\frac{1}{x} + a - bx = 0\\Rightarrow 1 + ax - bx^2 = 0\\Rightarrow bx^2 - ax - 1 = 0$ পৃথায়ক, $D = (-a)^2 - 4b(-1) = a^2 + 4b$ মূলদ্বয় সমান হলে, $D = 0 \\Rightarrow a^2 + 4b = 0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q8",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$x^2 + 4x + 5 = 0$ এর মূলগুলি কি প্রকৃতির?",
          "options": [
            "বাস্তব ও অমূলদ",
            "জটিল ও সমান",
            "বাস্তব ও মূলদ",
            "অবাস্তব ও অসমান"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 23-24",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "অবাস্তব ও অসমান।",
            "steps": [
              "নিশ্চায়ক $= (4)^2 - 4 \\times 5 \\times 1 = -4 < 0\\therefore$ মূলগুলো অবাস্তব ও অসমান।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q9",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$k$ এর কোন মানের জন্য $x^2 + kx + 1 = 0$ সমীকরণটির মূল দুটি জটিল হবে?",
          "options": [
            "$-2 < k \\leq 2$",
            "$-2 \\leq k \\leq 2$",
            "$-2 < k < 2$",
            "$-2 \\leq k < 2$"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 23-24",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "$-2 < k < 2$।",
            "steps": [
              "একটি দ্বিঘাত সমীকরণ $ax^2 + bx + c = 0$ এর মূল দুটি জটিল হবে যদি এর নিশ্চয়ক $D < 0$ হয়। প্রদত্ত সমীকরণটি হলো $x^2 + kx + 1 = 0$। এখানে, $a=1$, $b=k$ এবং $c=1$। নিশ্চয়ক $D = b^2 - 4ac$ মূল দুটি জটিল হওয়ার শর্ত হলো $D < 0k^2 - 4(1)(1) < 0k^2 - 4 < 0k^2 < 4$ উভয় পাশে বর্গমূল করে পাই: $\\sqrt{k^2} < \\sqrt{4}|k| < 2$ এর অর্থ হলো, $-2 < k < 2$। সঠিক উত্তর: (C) $-2 < k < 2$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q10",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "যদি $x^2 - bx + c = 0$ এর মূলদ্বয় ক্রমিক পূর্ণসংখ্যা হয়, তবে $b^2 - 4c$ এর মান কত?",
          "options": [
            "1",
            "2",
            "3",
            "4"
          ],
          "correctIndex": 0,
          "sourceTag": "GST A 23-24",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "1।",
            "steps": [
              "টেকনিক: $ax^2 + bx + c = 0$ সমীকরণের মূলদ্বয়ের পার্থক্য $d$ হলে, $b^2 - 4ac = a^2d^2$ হবে। এখানে, $d = 1\\therefore b^2 - 4 \\cdot 1 \\cdot c = 1^2 \\cdot 1^2 \\implies b^2 - 4c = 1$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q11",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$k$ এর মান কত হলে $(k+1)x^2 + 2(k+3)x + 2k + 3$ রাশিটি একটি পূর্ণবর্গ হবে?",
          "options": [
            "2",
            "-2",
            "$\\pm 2$",
            "0"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 24-25 [Set : 4], JU A 24-25 [SET:4]",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "-2।",
            "steps": [
              "$B^2 - 4AC = 0\\Rightarrow {2(k + 3)}^2 - 4 \\cdot (k + 1)(2k + 3) = 0\\Rightarrow k^2 + 6k + 9 - 2k^2 - 3k - 2k - 3 = 0\\Rightarrow -k^2 + k + 6 = 0 \\Rightarrow k^2 - k - 6 = 0\\Rightarrow (k - 3)(k + 2) = 0 \\Rightarrow k = -2, 3$ (শুদ্ধি নোট: সমাধান থেকে $k = -2, 3$ পাওয়া যায়; অপশনে কেবল -2 থাকায় উত্তর খ) -2 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q12",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "মূলদ সহগ বিশিষ্ট জটিল মূলগুলি কিরূপে আসে?",
          "options": [
            "জটিল",
            "যুগল",
            "সরল",
            "কঠিন"
          ],
          "correctIndex": 1,
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "যুগল।",
            "steps": [
              "মূলদ সহগ বিশিষ্ঠ জটিল মূলগুলি যুগল মূল বলে সংজ্ঞায়িত হয়। একটি যুগল মূল হলে, তারা একটি বাস্তব সংখ্যার বিভিন্ন কমপ্লেক্স মূল হয়ে থাকে। অর্থাৎ, যদি $a + bi$ এবং $a - bi$ হয়, তবে তাদের লব্ধি হবে একটি বাস্তব সংখ্যা। অতএব, সঠিক উত্তর হলো (খ) যুগল।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q13",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$k$ এর মান কত হলে $x^2 - 6x - 1 + k(2x + 1) = 0$ সমীকরণটির মূলদ্বয় সমান হবে?",
          "options": [
            "3 বা 6",
            "2 বা 5",
            "2 বা 6",
            "3 বা 5"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 24-25 [Set : 6]",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "2 বা 5।",
            "steps": [
              "$x^2 - 6x - 1 + 2kx + k = 0\\Rightarrow x^2 + (2k-6)x + k - 1 = 0B^2 - 4AC = 0 \\Rightarrow (2k-6)^2 - 4 \\cdot 1 \\cdot (k-1) = 0\\Rightarrow k^2 - 6k + 9 - k + 1 = 0 \\Rightarrow k^2 - 7k + 10 = 0\\Rightarrow (k-2)(k-5) = 0 \\Rightarrow k = 2$ বা $5$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q14",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$2x - x^2 + k = 0$ একটি দ্বিঘাত সমীকরণ। সমীকরণটির মূলদ্বয় বাস্তব হলে -",
          "options": [
            "$k < 1/8$",
            "$k \\ge -1$",
            "$k < -1/8$",
            "$k > -8$"
          ],
          "correctIndex": 1,
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "$k \\ge -1$।",
            "steps": [
              "প্রদত্ত দ্বিঘাত সমীকরণ: $2x - x^2 + k = 0$ এটিকে আদর্শ দ্বিঘাত আকারে লিখি: $-x^2 + 2x + k = 0x^2 - 2x - k = 0$ এখানে: $a = 1, b = -2, c = -k$ মূলদ্বয় বাস্তব হওয়ার শর্ত: $D \\geq 0b^2 - 4ac \\geq 0(-2)^2 - 4(1)(-k) \\geq 04 + 4k \\geq 04k \\geq -4k \\geq -1$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q15",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$a$ এর কোন ডোমেনের জন্য $x^2 + ax + 3 = 0$ এর মূলদ্বয় বাস্তব ও অসমান হবে?",
          "options": [
            "$(-2\\sqrt{3}, 2\\sqrt{3})$",
            "$(-\\infty, -2\\sqrt{3})$",
            "$(-\\infty, -2\\sqrt{3}) \\cup (2\\sqrt{3}, \\infty)$",
            "$(2\\sqrt{3}, \\infty)$"
          ],
          "correctIndex": 2,
          "sourceTag": "GST A 22-23",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "$(-\\infty, -2\\sqrt{3}) \\cup (2\\sqrt{3}, \\infty)$।",
            "steps": [
              "$x^2 + ax + 3 = 0$ এর মূলদ্বয় বাস্তব ও অসমান হবে যদি $b^2 - 4ac > 0\\Rightarrow a^2 - 4 \\cdot 1 \\cdot 3 > 0\\Rightarrow a^2 - 12 > 0\\Rightarrow (a + 2\\sqrt{3})(a - 2\\sqrt{3}) > 0\\Rightarrow a < -2\\sqrt{3}$বা , $a > 2\\sqrt{3}\\Rightarrow a = (-\\infty, -2\\sqrt{3}) \\cup (2\\sqrt{3}, \\infty)$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q16",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$x^2 - 2x + k = 0$ এর মূল দুটো সমান হলে $k$ এর মান কত?",
          "options": [
            "0",
            "1",
            "-1",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "sourceTag": "অসীম স্যার",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "1।",
            "steps": [
              "$b^2 - 4ac = 0 \\Rightarrow 2^2 - 4k = 0 \\therefore k = 1$ ধরি, মূলদ্বয় $\\alpha, \\beta$ মূলদ্বয় সমান হলে, $\\beta = \\alpha$ মূলদ্বয়ের যোগফল, $\\alpha + \\beta = -(-2/1) = 2\\Rightarrow \\alpha + \\alpha = 2 \\Rightarrow 2\\alpha = 2 \\Rightarrow \\alpha = 1$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q17",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$k$ এর মান কত হলে $(k + 1)x^2 + (k + 1)x + 1 = 0$ সমীকরণের মূলগুলি কাল্পনিক হবে?",
          "options": [
            "$-1 < k < 3$",
            "$-3 < k < 1$",
            "$-1 \\leq k \\leq 3$",
            "$1 < k < 3$"
          ],
          "correctIndex": 0,
          "sourceTag": "GST A 21-22",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "$-1 < k < 3$।",
            "steps": [
              "প্রদত্ত সমীকরণের মূলগুলো কাল্পনিক হলে, নিশ্চায়ক $< 0\\Rightarrow (k + 1)^2 - 4(k + 1)1 < 0\\Rightarrow k^2 - 2k - 3 < 0 \\Rightarrow (k - 3)(k + 1) < 0 \\Rightarrow -1 < k < 3$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q18",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$\\frac{c}{x} + ax - b = 0$ সমীকরণের মূলদ্বয় সমান হলে, নিচের কোনটি সঠিক?",
          "options": [
            "$a^2 + 4bc = 0$",
            "$a^2 - 4bc = 0$",
            "$b^2 + 4ac = 0$",
            "$b^2 - 4ac = 0$"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 21-22 (SET 2)",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "$b^2 - 4ac = 0$।",
            "steps": [
              "প্রদত্ত সমীকরণটি হলো: $\\frac{c}{x} + ax - b = 0$। এই সমীকরণটিকে দ্বিঘাত সমীকরণের আদর্শ রূপে প্রকাশ করার জন্য, সমীকরণের উভয় পক্ষকে $x$ দ্বারা গুণ করি: $x\\left(\\frac{c}{x} + ax - b\\right) = 0 \\cdot xc + ax^2 - bx = 0$ এটি পুনর্বিন্যাস করে লিখলে পাই: $ax^2 - bx + c = 0$ এটি একটি দ্বিঘাত সমীকরণ যার আদর্শ রূপ হলো $Ax^2 + Bx + C = 0$। এই ক্ষেত্রে: $A = a, B = -b, C = c$। একটি দ্বিঘাত সমীকরণের মূলদ্বয় সমান হবে যদি এর নিশ্চয়ক (discriminant) শূন্য হয়। নিশ্চয়কের সূত্রটি হলো $B^2 - 4AC$। প্রশ্নানুযায়ী, মূলদ্বয় সমান, সুতরাং: $B^2 - 4AC = 0$ এখানে $A, B, C$-এর মান বসিয়ে পাই: $(-b)^2 - 4(a)(c) = 0b^2 - 4ac = 0$ অতএব, মূলদ্বয় সমান হওয়ার শর্ত হলো $b^2 - 4ac = 0$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q19",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "বহুপদী $f(p^2)$ কে $p^2 + b$ দ্বারা ভাগ করলে ভাগশেষ কোনটি?",
          "options": [
            "$f(b^2)$",
            "$f(-b^2)$",
            "$-f(b)$",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 21-22 (SET 2)",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "কোনটিই নয়।",
            "steps": [
              "$f(p^2)$ কে $p^2 + b$ দ্বারা ভাগ করলে অর্থাৎ $p^2 = -b$ বসালে, প্রদত্ত ফাংশনটির ভাগশেষ $= f(-b)$ (শুদ্ধি নোট: অফ-টাইপ: এটি ভাগশেষ উপপাদ্য (Remainder Theorem) সংক্রান্ত প্রশ্ন, নিশ্চায়ক সংক্রান্ত নয়। উত্তর ঘ) কোনটিই নয় (সঠিক ভাগশেষ $f(-b)$)।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q20",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$x^2 - kx + 9 = 0$ সমীকরণের মূলদ্বয় জটিল হলে $k$ এর মান কোনটি?",
          "options": [
            "$-1 < k < 1$ (পেজে -1<k<l লেখা আছে)",
            "6",
            "-6",
            "$-6 < k < 6$"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 23-24 SET-L, JU A 23-24 SET L",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "$-6 < k < 6$।",
            "steps": [
              "$B^2 - 4AC < 0 \\implies k^2 - 4 \\cdot 1 \\cdot 9 < 0\\implies k^2 < 36 \\implies |k| < 6 \\implies -6 < k < 6$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q21",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "'a' এর মান কত হলে $2x^2 + ax + 4 = 0$ সমীকরণটির মূলদ্বয় বাস্তব ও সমান হবে?",
          "options": [
            "4",
            "2",
            "$4\\sqrt{2}$",
            "0"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 11-12",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "$4\\sqrt{2}$।",
            "steps": [
              "$ax^2 + bx + c = 0$ সমীকরনে নিশ্চায়ক $b^2 - 4ac$ - $b^2 - 4ac = 0$ হলে, মূলদ্বয় সমান ও বাস্তব - $b^2 - 4ac > 0$ হলে, মূলদ্বয় বাস্তব ও অসমান - $b^2 - 4ac < 0$ হলে, মূলদ্বয় জটিল ও অসমান - $b^2 - 4ac$ পূর্ণবর্গ হলে মূলদ্বয় বাস্তব, মূলদ ও অসমান হবে। $\\therefore a^2 - 4 \\cdot 2 \\cdot 4 = 0 \\Rightarrow a^2 - 32 = 0 \\Rightarrow a = 4\\sqrt{2}$ (শুদ্ধি নোট: $a^2 - 32 = 0 \\Rightarrow a = \\pm 4\\sqrt{2}$; অপশনে কেবল ধনাত্মক মান গ) $4\\sqrt{2}$ দেওয়া আছে।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q22",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$k$ এর মান কত হলে, $(3k+1)x^2 + (11+k)x + 9 = 0$ সমীকরনের মূলদ্বয় জটিল হবে?",
          "options": [
            "$k > 1$",
            "$k < 85$",
            "$k \\geq 85$",
            "$1 < k < 85$"
          ],
          "correctIndex": 3,
          "sourceTag": "BCC 23, BUET 11-12, RU C 16-17",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "$1 < k < 85$।",
            "steps": [
              "$(3k+1)x^2 + (11+k)x + 9 = 0$ সমীকরনের মূলদ্বয় জটিল হলে, $(11+k)^2 - 4 \\cdot (3k+1) \\cdot 9 < 0$ বা, $121 + 22k + k^2 - 108k - 36 < 0$ বা, $k^2 - 86k + 85 < 0$ বা, $k^2 - 85k - k + 85 < 0$ বা, $(k-85)(k-1) < 0\\therefore 1 < k < 85$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q23",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "কি শর্তে $x^3 - px^2 + qx - r = 0$ সমীকরণের দুইটি মূলের সমষ্টি শূন্য হবে?",
          "options": [
            "$pq - r = 0$",
            "$pr = q$",
            "$qr = p$",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "sourceTag": "SB 23, JB 21, RU C 14-15, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "$pq - r = 0$।",
            "steps": [
              "মূলগুলির সমষ্টি: $\\alpha + \\beta + \\gamma = p$ মূলগুলি দুইটি করে গুণফলের সমষ্টি: $\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha = q$ মূলগুলির গুণফল: $\\alpha\\beta\\gamma = r$ শর্ত: যেকোনো দুইটি মূলের সমষ্টি শূন্য, অর্থাৎ: $\\alpha + \\beta = 0$ অথবা $\\beta + \\gamma = 0$ অথবা $\\gamma + \\alpha = 0$ সাধারণতা না হারিয়ে ধরা যাক $\\alpha + \\beta = 0$ তাহলে সমীকরণ (1) থেকে: $0 + \\gamma = p \\implies \\gamma = p$ এখন সমীকরণ (2) থেকে: $\\alpha\\beta + \\beta p + p\\alpha = q$ কিন্তু $\\alpha + \\beta = 0$ বা $\\beta = -\\alpha$ বসিয়ে: $\\alpha(-\\alpha) + (-\\alpha)p + p\\alpha = q \\implies -\\alpha^2 = q \\implies \\alpha^2 = -q$ এবং সমীকরণ (3) থেকে: $\\alpha\\beta\\gamma = r \\implies \\alpha(-\\alpha)p = r \\implies -\\alpha^2 p = r$ আগের ফলাফল $\\alpha^2 = -q$ বসিয়ে: $-(-q)p = r \\implies qp = r \\implies pq = r$ (শুদ্ধি নোট: অফ-টাইপ: এটি ত্রিঘাত সমীকরণের দুটি মূলের যোগফল শূন্য হওয়ার শর্ত (টাইপ ১/২-এর অন্তর্গত, নিশ্চায়ক নয়)। উত্তর ক) $pq - r = 0$ সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q24",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "নিম্নের কোন শর্তের জন্য $px^2 + 3x + 4 = 0$ সমীকরণের মূলগুলি বাস্তব ও অসমান হবে?",
          "options": [
            "$p < 16/9$",
            "$p = 9/16$",
            "$p < \\frac{9}{16}$",
            "$p > 9/16$"
          ],
          "correctIndex": 2,
          "sourceTag": "BB 19, RU H 14-15, RU C 11-12, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "$p < \\frac{9}{16}$।",
            "steps": [
              "দ্বিঘাত সমীকরণ $px^2 + 3x + 4 = 0$ এর মূলগুলি বাস্তব ও অসমান হওয়ার শর্ত হলো: - দ্বিঘাত সমীকরণের শর্ত: $p \\neq 0$ (যেহেতু $p=0$ হলে সমীকরণটি রৈখিক হয়ে যায়) - নিশ্চায়ক (Discriminant) ধনাত্মক: $D = b^2 - 4ac > 0$ এখানে, $a=p, b=3, c=4$ বসিয়ে পাই: $9 - 16p > 0 \\implies 16p < 9 \\implies p < \\frac{9}{16}$ সুতরাং, শর্তদ্বয়: $p < \\frac{9}{16}$ এবং $p \\neq 0$ (শুদ্ধি নোট: দ্বিঘাত সমীকরণ হিসেবে বজায় রাখার জন্য $p < \\frac{9}{16}$-এর পাশাপাশি $p \\ne 0$ শর্তটি থাকা আবশ্যক। উত্তর গ) $p < \\frac{9}{16}$ সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q25",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$5x^2 - 3x - 2 = 0$ সমীকরণের মূলদ্বয়ের প্রকৃতি কিরূপ?",
          "options": [
            "অবাস্তব",
            "বাস্তব ও অমূলদ",
            "বাস্তব",
            "বাস্তব ও মূলদ"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 13-14 SET 3",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "বাস্তব ও মূলদ।",
            "steps": [
              "$b^2 - 4ac$ কে $ax^2 + bx + c = 0$ সমীকরণের নিশ্চায়ক বা নিরুপক বলে। ইহাকে সংক্ষেপে D দ্বারা প্রকাশ করা হয়। i) $D > 0$ হলে মূলদ্বয় বাস্তব, অমূলদ ও অসমান হবে। ii) $D = 0$ হলে মূলদ্বয় বাস্তব, সমান, মূলদ হবে। iii) $D < 0$ হলে মূলদ্বয় জটিল ও অসমান হবে। iv) $D$ ধনাত্মক পূর্ণবর্গ সংখ্যা হলে মূলদ্বয় মূলদ হইবে। $\\therefore$ নিশ্চায়ক $= (-3)^2 - 4(5)(-2) = 9 + 40 = 49 > 0$, যা পূর্ণবর্গ। $\\therefore$ মূলদ্বয় বাস্তব, মূলদ ও অসমান হবে।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q26",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$2x^2 - 2(a+d)x + a^2 + d^2 = 0$ সমীকরণটির মূলদ্বয় বাস্তব হলে কোনটি সত্য?",
          "options": [
            "$a\\sqrt{2} = d$",
            "$a^2 = d$",
            "$a = d$",
            "$d = \\sqrt{2}a$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU H 11-12",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "$a = d$।",
            "steps": [
              "$2x^2 - 2(a+d)x + a^2 + d^2 = 0$ এই ক্ষেত্রে নিশ্চায়ক $= 0\\Rightarrow 4(a^2 + 2ad + d^2) - 4 \\cdot 2 \\cdot (a^2 + d^2) = 0\\Rightarrow 4a^2 + 8ad + 4d^2 - 8a^2 - 8d^2 = 0\\Rightarrow -4a^2 + 8ad - 4d^2 = 0\\Rightarrow a^2 - 2ad + d^2 = 0$ [$-4$ দ্বারা ভাগ করে] $\\Rightarrow (a - d)^2 = 0\\therefore a = d$ (Ans.) (শুদ্ধি নোট: মূলদ্বয় বাস্তব হওয়ার শর্ত $D \\ge 0 \\Rightarrow -4(a-d)^2 \\ge 0 \\Rightarrow (a-d)^2 \\le 0$, যা বাস্তব $a, d$-এর জন্য কেবল $a = d$ হলেই সম্ভব। উত্তর গ) $a = d$ সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q27",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$x^2 - (3m - 1)x + 5m + 1 = 0$ এর মূলদ্বয় সমান হলে $m = ?$",
          "options": [
            "2, 3",
            "3, 5",
            "3, -1/9",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 11-12 SET 1",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "3, -1/9।",
            "steps": [
              "$x^2 - (3m - 1)x + 5m + 1 = 0$ এর মূলদ্বয় সমান হলে, ${-(3m - 1)}^2 - 4 \\cdot 1(5m + 1) = 0\\Rightarrow 9m^2 - 6m + 1 - 20m - 4 = 0\\Rightarrow 9m^2 - 26m - 3 = 0\\Rightarrow 9m^2 - 27m + m - 3 = 0\\Rightarrow 9m(m - 3) + 1(m - 3) = 0\\therefore m = 3, -\\frac{1}{9}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q28",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$m =$ কত হলে সমীকরণ $mx - 8 = 6 - 7(x + 3)$ এর কোন সমাধান নাই?",
          "options": [
            "3",
            "7",
            "-7",
            "0"
          ],
          "correctIndex": 2,
          "sourceTag": "RU H 16-17",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "-7।",
            "steps": [
              "Solve: $mx - 8 = 6 - 7(x + 3)\\Rightarrow mx - 8 = 6 - 7x - 21\\Rightarrow mx + 7x + 7 = 0\\Rightarrow x(m + 7) + 7 = 0$ সমাধান থাকবে না, যদি $m + 7 = 0$ হয় $\\Rightarrow m = -7$ হয়। (শুদ্ধি নোট: অফ-টাইপ: এটি রৈখিক সমীকরণের সমাধানহীনতার শর্ত, দ্বিঘাত নিশ্চায়ক সংক্রান্ত নয়। উত্তর গ) -7 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q29",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$ax^3 + bx^2 + d = 0$ এ জটিল মূল থাকতে পারে-",
          "options": [
            "একটি",
            "তিনটি",
            "দুইটি",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 10-11 SET 5",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "দুইটি।",
            "steps": [
              "বাস্তব সহগবিশিষ্ট সমীকরণে জটিল মূল সবসময় অনুবন্ধী আকারে থাকে। যেহেতু এখানে মোট মূলসংখ্যা ৩ টি ($x$ এর সর্বোচ্চ ঘাত 3)। সুতরাং, সর্বোচ্চ জটিল মূল ২ টি থাকতে পারবে।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q30",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$x^2 - px + 1 = 0$ সমীকরণের মূলদ্বয় জটিল যখন-",
          "options": [
            "$p > -2$",
            "$-2 = p$",
            "$-2 < p < 2$",
            "$p \\neq 2$"
          ],
          "correctIndex": 2,
          "sourceTag": "BB 22, JCC 24, SSNIC 23, KUET 04-05, DU A 02-03, অসীম স্যার",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "$-2 < p < 2$।",
            "steps": [
              "নিশ্চায়ক $= (-p)^2 - 4 \\cdot 1 \\cdot 1 = p^2 - 4$ মূলদ্বয় জটিল যখন $p^2 - 4 < 0$, বা, $p^2 < 4 \\therefore -2 < p < 2$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q31",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "যদি $x^2 + px + 6 = 0$ এর মূল দুটি সমান হয়, তবে $p$ এর মান কত?",
          "options": [
            "$\\sqrt{48}$",
            "0",
            "$\\sqrt{24}$",
            "1"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 02-03",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "$\\sqrt{24}$।",
            "steps": [
              "যেহেতু মূলদ্বয় সমান, $\\therefore b^2 - 4ac = 0$ হবে $\\therefore (p)^2 - 4 \\cdot 1 \\cdot 6 = 0 \\Rightarrow p^2 - 24 = 0 \\Rightarrow p^2 = 24\\therefore p = \\sqrt{24}$ (শুদ্ধি নোট: $p^2 - 24 = 0 \\Rightarrow p = \\pm\\sqrt{24}$; অপশনে কেবল ধনাত্মক মান গ) $\\sqrt{24}$ দেওয়া আছে।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q32",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$x^2 + 2x - p = 0$ একটি দ্বিঘাত সমীকরণ। সমীকরণের একটি মূল অপরটির দ্বিগুণ হলে মূলদ্বয় কত?",
          "options": [
            "$\\frac{-2}{3}, \\frac{4}{3}$",
            "$\\frac{-2}{3}, \\frac{-4}{3}$",
            "$\\frac{-4}{3}, \\frac{2}{3}$",
            "$\\frac{2}{3}, \\frac{4}{3}$"
          ],
          "correctIndex": 1,
          "sourceTag": "BB 21, CB 17, DCC 23, MC 23, GECP 23, DU A 02-03, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "$\\frac{-2}{3}, \\frac{-4}{3}$।",
            "steps": [
              "$x^2 + 2x - p = 0$ let roots are $\\alpha, 2\\alpha\\alpha + 2\\alpha = -2\\Rightarrow 3\\alpha = -2\\Rightarrow \\alpha = -\\frac{2}{3}\\therefore 2\\alpha = 2 \\cdot \\left(-\\frac{2}{3}\\right) = -\\frac{4}{3}$ (শুদ্ধি নোট: অফ-টাইপ: এটি একটি মূল অপরটির দ্বিগুণ সংক্রান্ত প্রশ্ন (টাইপ ২-এর অন্তর্গত, নিশ্চায়ক নয়)। উত্তর খ) $\\frac{-2}{3}, \\frac{-4}{3}$ সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t5:q33",
          "typeId": 40405,
          "formulaIndex": 0,
          "formulaLabel": "নিশ্চায়ক সংক্রান্ত",
          "prompt": "$c$ এর মান কত হলে $3x^2 - 2x + c = 0$ সমীকরণের মূলদ্বয় বাস্তব ও সমান হবে?",
          "options": [
            "2",
            "1/2",
            "1/4",
            "1/3"
          ],
          "correctIndex": 3,
          "sourceTag": "DU A 02-03, SUST A 08-09",
          "explanation": {
            "formulaUsed": "নিশ্চায়ক সংক্রান্ত",
            "whyThisValue": "1/3।",
            "steps": [
              "$3x^2 - 2x + c = 0$ সমীকরণের নিশ্চায়ক, $(-2)^2 - 4 \\cdot 3 \\cdot c = 4 - 12c$ মূলদ্বয় সমান ও বাস্তব বলে, $4 - 12c = 0 \\Rightarrow c = \\frac{4}{12} = \\frac{1}{3}$"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "p2-ch04-polynomial:t6",
      "mappedTypeId": 40406,
      "title": "সাধারণ মূল সংক্রান্ত",
      "questions": [
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t6:q1",
          "typeId": 40406,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ মূল সংক্রান্ত",
          "prompt": "$\\mathrm{x}^{2}+16 \\mathrm{x}+3 \\mathrm{a}=0$ এবং $\\mathrm{x}^{2}+11 \\mathrm{x}+2 \\mathrm{a}=0$ সমীকরণদ্বয়ের একটি সাধারণ মূল থাকলে $a$ এর মান কোনটি?",
          "options": [
            "6",
            "5",
            "2",
            "10"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সাধারণ মূল সংক্রান্ত",
            "whyThisValue": "5।",
            "steps": [
              "ধরি, সাধারণ মূল $\\alpha.\\alpha^2 + 16\\alpha + 3a = 0\\alpha^2 + 11\\alpha + 2a = 0$ ————— (1) $5\\alpha + a = 0\\Rightarrow \\alpha = - a / 5$ (1) $\\Rightarrow (- a / 5)^2 + 11 \\cdot \\frac{-a}{5} + 2a = 0\\Rightarrow \\frac{a^2}{25} - \\frac{11a}{5} + 2a = 0\\Rightarrow a^2 - 55a + 50a = 0\\Rightarrow a^2 - 5a = 0\\Rightarrow a = 0$ or $a = 5.$ (শুদ্ধি নোট: সমাধান থেকে $a = 0, 5$ পাওয়া যায়; অপশনে কেবল 5 থাকায় উত্তর খ) 5 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t6:q2",
          "typeId": 40406,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ মূল সংক্রান্ত",
          "prompt": "একটি দ্বিঘাত সমীকরণের একটি মূল, অপর মূলের 3 গুণ। সমীকরণটি $3 x^{2}-k x+4=0$ হলে k এর মান নির্ণয় কর-",
          "options": [
            "$\\pm 16$",
            "$\\pm 12$",
            "$\\pm 10$",
            "$\\pm 8$"
          ],
          "correctIndex": 3,
          "sourceTag": "FET 23-24",
          "explanation": {
            "formulaUsed": "সাধারণ মূল সংক্রান্ত",
            "whyThisValue": "$\\pm 8$।",
            "steps": [
              "ধরি, একটি মূল $\\alpha$ এবং অপর মূলটি $3 \\alpha\\therefore \\alpha + 3 \\alpha = - \\frac{-k}{3} = \\frac{k}{3}\\Rightarrow 4 \\alpha = \\frac{k}{3}\\therefore k = 12 \\alpha$ —————— ① $\\alpha \\cdot 3 \\alpha = \\frac{4}{3}\\Rightarrow 3 \\alpha^{2} = \\frac{4}{3}\\Rightarrow \\alpha^{2} = \\frac{4}{9}\\therefore \\alpha = \\pm \\frac{2}{3}$ সমী: ① হতে, $k = 12 \\times \\left( \\pm \\frac{2}{3} \\right) = \\pm 8$ (শুদ্ধি নোট: অফ-টাইপ: এটি একটি মূল অপরটির ৩ গুণ সংক্রান্ত প্রশ্ন (টাইপ ২-এর অন্তর্গত, সাধারণ মূল নয়)। উত্তর ঘ) $\\pm 8$ সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t6:q3",
          "typeId": 40406,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ মূল সংক্রান্ত",
          "prompt": "$x^{2}+a_{1} x+b_{1}=0$ এবং $x^{2}+b_{1} x+a_{1}=0$ সমীকরণের একটি সাধারণ মূল থাকলে $a_{1}+b_{1}=$ ?",
          "options": [
            "1",
            "0",
            "-1",
            "কোনো মান নেই"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 23-24",
          "explanation": {
            "formulaUsed": "সাধারণ মূল সংক্রান্ত",
            "whyThisValue": "-1।",
            "steps": [
              "$x^{2}+a_{1} x+b_{1}=0x^{2}+b_{1} x+a_{1}=0\\begin{array}{l} \\text { (i) }-(\\mathrm{ii}) \\Rightarrow \\mathrm{x}^{2}+\\mathrm{a}{1} \\mathrm{x}+\\mathrm{b}{1}-\\mathrm{x}^{2}-\\mathrm{b}{1} \\mathrm{x}-\\mathrm{a}{1}=0 \\\\ \\Rightarrow\\left(\\mathrm{a}{1}-\\mathrm{b}{1}\\right) \\mathrm{x}-1\\left(\\mathrm{a}{1}-\\mathrm{b}{1}\\right)=0 \\\\ \\Rightarrow\\left(\\mathrm{a}{1}-\\mathrm{b}{1}\\right)(\\mathrm{x}-1)=0 \\Rightarrow \\mathrm{x}=1 \\text{ এবং } \\mathrm{a}{1}=\\mathrm{b}{1} \\end{array}x$ এর মান (i) নং এ বসিয়ে পাই $1+a_{1}+b_{1}=0 \\Rightarrow a_{1}+b_{1}=-1$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t6:q4",
          "typeId": 40406,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ মূল সংক্রান্ত",
          "prompt": "$x^2-11x+a=0$ ও $x^2-14x+2a=0$ সমীকরণদ্বয়ের একটি সাধারণ মূল থাকলে, a = ?",
          "options": [
            "0, 24",
            "0, -24",
            "1, -1",
            "-2, 1"
          ],
          "correctIndex": 0,
          "sourceTag": "GST A 23-24",
          "explanation": {
            "formulaUsed": "সাধারণ মূল সংক্রান্ত",
            "whyThisValue": "0, 24।",
            "steps": [
              "টেকনিক: $a_1x^2 + b_1x + c_1 = 0$ এবং $a_2x^2 + b_2x + c_2 = 0$ সমীকরণদ্বয়ের একটি সাধারণ মূল থাকলে, $(a_1b_2 - b_1a_2) (b_1c_2 - c_1b_2) = (a_1c_2 - a_2c_1)^2$ এখানে, $(-14+11) (-22a + 14a) = (2a-a)^2\\Rightarrow (-3) (-8a) = a^2 \\Rightarrow a^2 - 24a = 0 \\Rightarrow a(a - 24) = 0\\therefore a = 0, 24$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t6:q5",
          "typeId": 40406,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ মূল সংক্রান্ত",
          "prompt": "$a x^{2} + 3 x + 4 = 0$ সমীকরণের মূলদ্বয় সমান হলে a এর মান কত?",
          "options": [
            "$\\frac{16}{9}$",
            "$- \\frac{16}{9}$",
            "$- \\frac{9}{16}$",
            "$\\frac{9}{16}$"
          ],
          "correctIndex": 3,
          "sourceTag": "RB 21, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "সাধারণ মূল সংক্রান্ত",
            "whyThisValue": "$\\frac{9}{16}$।",
            "steps": [
              "9/16।দ্বিঘাত সমীকরণের মূলদ্বয় সমান হলে, তার পূর্নবর্গমূল (discriminant) শূন্য হবে। b² - 4ac = 0; 3² - 4× a × 4 = 0; 9 - 16a = 0 16a = 9 a = 9/16 সুতরাং, a এর মান 9/16। (শুদ্ধি নোট: অফ-টাইপ: এটি সমান মূল/নিশ্চায়ক সংক্রান্ত প্রশ্ন (টাইপ ৫-এর অন্তর্গত, সাধারণ মূল নয়)। উত্তর ঘ) $\\frac{9}{16}$ সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t6:q6",
          "typeId": 40406,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ মূল সংক্রান্ত",
          "prompt": "x2-11x+a = 0 এবং x² - 14x + 2a = 0 এর একটি সাধারণ মূল থাকলে, a-এর মান কোনগুলি?",
          "options": [
            "0, 24",
            "0,-24",
            "1,-1",
            "-1,1"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 2024-25 Set 13",
          "explanation": {
            "formulaUsed": "সাধারণ মূল সংক্রান্ত",
            "whyThisValue": "0, 24।",
            "steps": [
              "ধরি, দুটি সমীকরণের সাধারণ মূল $\\alpha$। তাহলে, প্রথম সমীকরণ থেকে পাই: $\\alpha^2 - 11\\alpha + a = 0 \\quad \\cdots(1)$ এবং দ্বিতীয় সমীকরণ থেকে পাই: $\\alpha^2 - 14\\alpha + 2a = 0 \\quad \\cdots(2)$ (1) এবং (2) নং সমীকরণ বিয়োগ করে পাই: $\\begin{array}{l} (\\alpha^2 - 11\\alpha + a) - (\\alpha^2 - 14\\alpha + 2a) = 0 \\\\ \\alpha^2 - 11\\alpha + a - \\alpha^2 + 14\\alpha - 2a = 0 \\\\ 3\\alpha - a = 0 \\\\ a = 3\\alpha \\quad \\cdots(3) \\end{array}$ এখন, (3) নং সমীকরণ থেকে $a$ এর মান (1) নং সমীকরণে বসিয়ে পাই: $\\begin{array}{l} \\alpha^2 - 11\\alpha + 3\\alpha = 0 \\\\ \\alpha^2 - 8\\alpha = 0 \\\\ \\alpha(\\alpha - 8) = 0 \\end{array}$ সুতরাং, $\\alpha = 0$ অথবা $\\alpha - 8 = 0 \\implies \\alpha = 8$। যদি $\\alpha = 0$ হয়, তাহলে (3) নং সমীকরণ থেকে পাই: $a = 3 \\times 0 \\implies a = 0$ যদি $\\alpha = 8$ হয়, তাহলে (3) নং সমীকরণ থেকে পাই: $a = 3 \\times 8 \\implies a = 24$ অতএব, $a$ এর মানগুলি হল 0 এবং 24।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t6:q7",
          "typeId": 40406,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ মূল সংক্রান্ত",
          "prompt": "$a_1x^2-b_1x+c_1=0$ এবং $a_2x^2-b_2x+c_2=0$ সমীকরণের উভয় মূলই সাধারণ হবার শর্ত -",
          "options": [
            "$a_1b_2=a_2b_1$",
            "$\\left(a_1b_2-a_2b_1\\right)=\\left(c_1a_2-c_2a_1\\right)^2$",
            "$a_1+a_2=b_1+b_2=c_1+c_2$",
            "$\\frac{a_1}{a_2}=\\frac{b_1}{b_2}=\\frac{c_1}{c_2}$"
          ],
          "correctIndex": 3,
          "sourceTag": "SB 22, CU A 16-17",
          "explanation": {
            "formulaUsed": "সাধারণ মূল সংক্রান্ত",
            "whyThisValue": "$\\frac{a_1}{a_2}=\\frac{b_1}{b_2}=\\frac{c_1}{c_2}$।",
            "steps": [
              "মনে করি, প্রদত্ত সমীকরণদ্বয়ের সাধারণ মূলদ্বয় $\\alpha$ ও $\\beta$; তাহলে মূল ও সহগের সম্পর্ক অনুসারে, প্রথম সমীকরণ $\\left(\\mathrm{a}{1} \\mathrm{x}^{2}+\\mathrm{b}{1} \\mathrm{x}+\\mathrm{c}{1}=0\\right)$ হতে পাই, $\\left.\\begin{array}{l}\\alpha+\\beta=-\\frac{b{1}}{a_{1}} \\\\ \\text{ এবং } \\alpha \\beta=\\frac{c_{1}}{a_{1}}\\end{array}\\right\\}$ দ্বিতীয় সমীকরণ $\\left(a_{2} x^{2}+b_{2} \\mathrm{x}+\\mathrm{c}{2}=0\\right)$ হতে পাই, $\\left.\\begin{array}{r}\\alpha+\\beta=-\\frac{b{2}}{a_{2}} \\\\ \\text{ এবং } \\alpha \\beta=\\frac{c_{2}}{a_{2}}\\end{array}\\right\\}$ (i) ও (ii) নং হতে পাই, $-\\frac{b_{1}}{a_{1}}=-\\frac{b_{2}}{a_{2}}$ এবং $\\frac{c_{1}}{a_{1}}=\\frac{c_{2}}{a_{2}}$ বা, $\\frac{a_{1}}{a_{2}}=\\frac{b_{1}}{b_{2}}$ এবং $\\frac{a_{1}}{a_{2}}=\\frac{c_{1}}{c_{2}}$ সুতরাং, $\\frac{\\mathrm{a}{1}}{\\mathrm{a}{2}}=\\frac{\\mathrm{b}{1}}{\\mathrm{b}{2}}=\\frac{\\mathrm{c}{1}}{\\mathrm{c}{2}}$ যা নির্ণেয় শর্ত।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t6:q8",
          "typeId": 40406,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ মূল সংক্রান্ত",
          "prompt": "x2 - ax + b = 0 এবং x2 - bx + a = 0 সমীকরণদ্বয়ের কেবল একটি মূল সাধারণ হলে নিচের কোন শর্তটি সঠিক?",
          "options": [
            "a + b = 0",
            "a = b",
            "a + b + 1 = 0",
            "a - b = 1"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 12-13",
          "explanation": {
            "formulaUsed": "সাধারণ মূল সংক্রান্ত",
            "whyThisValue": "a + b + 1 = 0।",
            "steps": [
              "$\\begin{array}{l}x^{2}-a x+b=0 ……………………(i)\\\\ x^{2}-b x+a=0……………………………(ii)\\end{array}$ মনে করি, (i) নং এর দুটি মূল $\\alpha$ এবং $\\beta$, (ii) নং এর দুটি মূল $\\beta$ এবং $\\gamma$। $\\beta$ হচ্ছে সাধারণ মূল। এখন, (i) নং হতে $\\begin{aligned} \\alpha+\\beta & =a …………(iii)\\\\ \\alpha \\beta & =b ……………(vi)\\\\ \\Rightarrow \\beta & =\\frac{b}{\\alpha}\\end{aligned}$ (ii) নং হতে, $\\begin{array}{l}\\beta+\\gamma=b \\cdots \\text { (iv) } \\\\ \\beta \\gamma=a \\cdots(v) \\\\ \\Rightarrow \\beta=\\frac{a}{\\gamma}\\end{array}$ [(iii) ও (iv) হতে $\\alpha-\\gamma=a-b$] $\\therefore \\frac{b}{\\alpha}=\\frac{a}{\\gamma} \\ \\Rightarrow \\frac{b}{a}=\\frac{\\alpha}{\\gamma} \\ \\Rightarrow \\frac{b-a}{a}=\\frac{\\alpha-\\gamma}{\\gamma} \\ \\Rightarrow \\frac{b-a}{a}=\\frac{a-b}{\\gamma} \\ \\Rightarrow \\frac{-(a-b)}{a}=\\frac{a-b}{\\gamma} \\ \\therefore \\gamma=-a$ (v) হতে, $\\begin{aligned} & \\beta \\gamma=a \\\\ \\Rightarrow & \\beta(-a)=a \\\\ \\therefore & \\beta=-1\\end{aligned}$ (vi) হতে, $\\begin{aligned} \\alpha \\beta=b \\\\ \\Rightarrow \\alpha(-1)=b \\\\ \\therefore \\alpha=-b\\end{aligned}$ এখানে, $\\left[\\begin{array}{l}\\alpha=-b \\\\ \\beta=-1 \\\\ \\gamma=-a\\end{array}\\right]$ এখন, (iii) নং এবং (iv) যোগ করলে, $\\begin{array}{l} \\alpha+\\beta+\\beta+\\gamma=a+b \\\\ \\Rightarrow \\alpha+2 \\beta+\\gamma=a+b \\\\ \\Rightarrow-b-2-a-a-b=0 \\\\ \\Rightarrow-2 a-2 b-2=0 \\\\ \\Rightarrow-2(a+b+1)=0 \\\\ \\quad \\therefore a+b+1=0\\end{array}$ (শুদ্ধি নোট: মূল পেজের ব্যাখ্যার শেষদিকে -b-2-a-a-b=0 লাইনটিতে চিহ্নগত মুদ্রণত্রুটি আছে; সঠিক ধাপ: $-b-2-a = a+b \\Rightarrow 2(a+b+1) = 0 \\Rightarrow a+b+1 = 0$। উত্তর গ) সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t6:q9",
          "typeId": 40406,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ মূল সংক্রান্ত",
          "prompt": "$x^{2} + a x + 8 = 0$ সমীকরণটির একটি মূল 4 এবং $x^{2} + a x + b = 0$ সমীকরণটির মূল দুটি পরস্পর সমান হলে, b এর মান কত?",
          "options": [
            "9",
            "-6",
            "-9",
            "none of these"
          ],
          "correctIndex": 0,
          "sourceTag": "JCC 25, CKRUET 20-21, BUET 9-10, CUET 11-12, JU A 16-17 SET 3, SUST A 12-13, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "সাধারণ মূল সংক্রান্ত",
            "whyThisValue": "9।",
            "steps": [
              "ধরি, $\\mathrm{x}^{2}+\\mathrm{ax}+8=0$ সমীঃ এর অপর মূলটি হল $\\mathrm{P} \\therefore 4 \\mathrm{P}=8 \\Rightarrow \\mathrm{P}=2\\therefore \\mathrm{P}+4=2+4=-\\mathrm{a} \\quad \\therefore \\mathrm{a}=-6$ ধরি, $\\mathrm{x}^{2}+\\mathrm{ax}+\\mathrm{b}=0$ সমীকরণের মূলদ্বয় হল q এবং মূলদ্বয় সমান q+q=-a =>2q=6 =>q=3 আবার, q²=b=3²=9 (শুদ্ধি নোট: অফ-টাইপ: এটি মূল প্রতিস্থাপন ও সমান মূল/নিশ্চায়ক সংক্রান্ত প্রশ্ন (টাইপ ৫-এর অন্তর্গত, সাধারণ মূল নয়)। উত্তর ক) 9 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t6:q10",
          "typeId": 40406,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ মূল সংক্রান্ত",
          "prompt": "3x2 - 2x + 4 = 0 এবং 9x2 - 6x + 12 = 0 সমীকরনের মূলগুলো,",
          "options": [
            "সমান ও বিপরীত চিহ্ন বিশিষ্ট",
            "সাধারন বা একই",
            "অসমান ও বিপরীত চিহ্ন বিশিষ্ট",
            "ধনাত্মক ও অসমান"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 13-14 SET 3",
          "explanation": {
            "formulaUsed": "সাধারণ মূল সংক্রান্ত",
            "whyThisValue": "সাধারন বা একই।",
            "steps": [
              "$3 x^{2}-2 x+4=0 \\ldots \\ldots(i)9 \\mathrm{x}^{2}-6 \\mathrm{x}+12=0 \\Rightarrow 3 \\mathrm{x}^{2}-2 \\mathrm{x}+4=0 \\ldots(ii)$ (i) ও (ii) নং একই সমীকরণ।"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "p2-ch04-polynomial:t7",
      "mappedTypeId": 40407,
      "title": "প্রতিসম মূল সংক্রান্ত",
      "questions": [
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t7:q1",
          "typeId": 40407,
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসম মূল সংক্রান্ত",
          "prompt": "$(k+3) x^{2}+(6-2 k) x+(k-1)=0$ সমীকরণের মূলদ্বয় একটি অপরটির সমান কিন্তু বিপরীত চিহ্ন যুক্ত হলে, k?",
          "options": [
            "1",
            "2",
            "3",
            "4"
          ],
          "correctIndex": 2,
          "sourceTag": "KhU A 19-20",
          "explanation": {
            "formulaUsed": "প্রতিসম মূল সংক্রান্ত",
            "whyThisValue": "3।",
            "steps": [
              "প্রশ্নমতে ধরি মূলদ্বয় $\\alpha$ ও - $\\alpha$ তাহলে, $\\alpha-\\alpha=-\\frac{6-2 k}{k+3} \\Rightarrow 0=\\frac{6-2 k}{k+3} \\Rightarrow 6-2 k=0 \\Rightarrow k=3$ (শুদ্ধি নোট: $k = 3$ হলে সমীকরণটি $6x^2 + 2 = 0$ হয়, যার মূলদ্বয় $\\pm \\frac{i}{\\sqrt{3}}$ (সমমানের কিন্তু বিপরীত চিহ্নযুক্ত কাল্পনিক মূল)। উত্তর গ) 3 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t7:q2",
          "typeId": 40407,
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসম মূল সংক্রান্ত",
          "prompt": "x2 + 5x + a = 0 সমীকরণের একটি মূল -2 হলে, অপর মূলটি-",
          "options": [
            "7",
            "-7",
            "-3",
            "3"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 19-20 (Group-1)",
          "explanation": {
            "formulaUsed": "প্রতিসম মূল সংক্রান্ত",
            "whyThisValue": "-3।",
            "steps": [
              "$x^{2}+5 x+a=0$ একটি মূল -2 হলে, মনে করি অপর মূলটি x তাহলে, $\\begin{aligned} x+(-2) & =-5 \\\\ \\Rightarrow x-2 & =-5 \\\\ \\therefore x & =-3\\end{aligned}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t7:q3",
          "typeId": 40407,
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসম মূল সংক্রান্ত",
          "prompt": "x2-5x+c=0 সমীকরণের একটি মূল 4 হলে অন্যটি কত?",
          "options": [
            "-5",
            "-4",
            "4",
            "1"
          ],
          "correctIndex": 3,
          "sourceTag": "VNSC 23, JU A 16-17 SET 7",
          "explanation": {
            "formulaUsed": "প্রতিসম মূল সংক্রান্ত",
            "whyThisValue": "1।",
            "steps": []
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t7:q4",
          "typeId": 40407,
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসম মূল সংক্রান্ত",
          "prompt": "$x^2-5x+c=0$সমীকরণের মূলদ্বয় ক্রমিক পূর্ণসংখ্যা হলে $C$এর মান-",
          "options": [
            "$5$",
            "$6$",
            "$7$",
            "$8$"
          ],
          "correctIndex": 1,
          "sourceTag": "MB 21, DIN.B 21, RCC 24, DU 7 A 19-20, DU A 08-09, RU F 15-16, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "প্রতিসম মূল সংক্রান্ত",
            "whyThisValue": "$6$।",
            "steps": [
              "যেহেতু $x^2-5x+c=0$ সমীকরণের মূলদ্বয় ক্রমিক পূর্ণসংখ্যা, তাই মূলদ্বয় $n$ এবং $n+1$। $n + (n+1) = 5 \\Rightarrow n = 2$। $c = n(n+1) = 2(2+1) = 6$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t7:q5",
          "typeId": 40407,
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসম মূল সংক্রান্ত",
          "prompt": "(x+i)(x-i)=0 এর বীজগুলো $x^2+1=0$ এর বীজের-",
          "options": [
            "সমান",
            "অসমান",
            "তুল্য",
            "অতুল্য"
          ],
          "correctIndex": 0,
          "sourceTag": "RU F 15-16",
          "explanation": {
            "formulaUsed": "প্রতিসম মূল সংক্রান্ত",
            "whyThisValue": "সমান।",
            "steps": [
              "$(x+i)(x-i)=0 \\Rightarrow x^{2}-i^{2}=0 \\Rightarrow x^{2}+1=0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t7:q6",
          "typeId": 40407,
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসম মূল সংক্রান্ত",
          "prompt": "ax2+bx+c=0 এর একটি মূল শূন্য হলে c এর মান-",
          "options": [
            "0",
            "-1",
            "1",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "sourceTag": "CTG.B 22, KUET 05-06, JU A 10-11 SET 1, SUST A 07-08, অসীম স্যার, NSTU A 17-18",
          "explanation": {
            "formulaUsed": "প্রতিসম মূল সংক্রান্ত",
            "whyThisValue": "0।",
            "steps": [
              "$a x^{2}+b x+c=0$ সমীকরণের, (i) দুইটি মূলই অশূন্য হওয়ার শর্ত হচ্ছে $\\mathrm{c} \\neq 0$ (ii) একটি মূল শূন্য হওয়ার শর্ত $c=0, b \\neq 0$ (iii) দুইটি মূল শূন্য হওয়ার শর্ত হচ্ছে $b=c=0$"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 8,
      "typeKey": "p2-ch04-polynomial:t8",
      "mappedTypeId": 40408,
      "title": "মুলগুলো সমান্তর ও গুনোত্তর ক্রমান্বয়ে",
      "questions": [
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t8:q1",
          "typeId": 40408,
          "formulaIndex": 0,
          "formulaLabel": "মুলগুলো সমান্তর ও গুনোত্তর ক্রমান্বয়ে",
          "prompt": "x³+ax²+ bx+c = 0 সমীকরণের মূলগুলো গুণোত্তর প্রগমনে থাকলে একটি মূলের ঘন মান নিচের কোনটি?",
          "options": [
            "-a",
            "a",
            "-c",
            "c"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 25-26 (Shift-1)",
          "explanation": {
            "formulaUsed": "মুলগুলো সমান্তর ও গুনোত্তর ক্রমান্বয়ে",
            "whyThisValue": "-c।",
            "steps": [
              "x³+ax²+ bx+c = 0 সমীকরণের মূলগুলি গুণোত্তর প্রগমনে থাকলে, ধরা যাক মূলগুলি হলো $\\frac{\\alpha}{r}$, $\\alpha$, $\\alpha r$। আমরা জানি, মূলগুলির গুণফল $= -c$। অর্থাৎ, $(\\frac{\\alpha}{r}) \\times \\alpha \\times (\\alpha r) = -c\\alpha^3 = -c$ সুতরাং, একটি মূলের ঘন মান হলো $-c$।"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 9,
      "typeKey": "p2-ch04-polynomial:t9",
      "mappedTypeId": 40409,
      "title": "সর্বোচ্চ ও সর্বনিম্ন মান",
      "questions": [
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t9:q1",
          "typeId": 40409,
          "formulaIndex": 0,
          "formulaLabel": "সর্বোচ্চ ও সর্বনিম্ন মান",
          "prompt": "1+x-x2=0 এর সর্বোচ্চ মান কত?",
          "options": [
            "$- \\frac{5}{2}$",
            "$\\frac{3}{5}$",
            "$\\frac{3}{4}$",
            "$\\frac{5}{4}$"
          ],
          "correctIndex": 3,
          "sourceTag": "MB 21",
          "explanation": {
            "formulaUsed": "সর্বোচ্চ ও সর্বনিম্ন মান",
            "whyThisValue": "$\\frac{5}{4}$।",
            "steps": [
              "$y=-x^2+x+1$, $\\frac{dy}{dx}=-2x+1=0 \\Rightarrow x=\\frac{1}{2}$, $y_{\\max}=-\\frac{1}{4}+\\frac{1}{2}+1=\\frac{5}{4}$। (শুদ্ধি নোট: প্রশ্নে 1+x-x2=0 (সমীকরণ) লেখা হলেও এটি রাশি $f(x) = 1+x-x^2$-এর সর্বোচ্চ মান নির্দেশ করে। উত্তর ঘ) $\\frac{5}{4}$ সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t9:q2",
          "typeId": 40409,
          "formulaIndex": 0,
          "formulaLabel": "সর্বোচ্চ ও সর্বনিম্ন মান",
          "prompt": "5 sin(x+30°) – 2 এর সর্বোচ্চ মান কত?",
          "options": [
            "5",
            "3",
            "-5",
            "7"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 24-25 SET-10",
          "explanation": {
            "formulaUsed": "সর্বোচ্চ ও সর্বনিম্ন মান",
            "whyThisValue": "3।",
            "steps": [
              "$\\sin x$ এর সর্বোচ্চ মান $= 1$, সর্বোচ্চ মান $= 5 \\times 1 - 2 = 3$। (শুদ্ধি নোট: অফ-টাইপ: এটি ত্রিকোণমিতিক রাশির সর্বোচ্চ মান সংক্রান্ত প্রশ্ন, বহুপদী নয় (Chorcha-তে সর্বোচ্চ/সর্বনিম্ন মান টাইপে শ্রেণিবদ্ধ)। উত্তর খ) 3 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t9:q3",
          "typeId": 40409,
          "formulaIndex": 0,
          "formulaLabel": "সর্বোচ্চ ও সর্বনিম্ন মান",
          "prompt": "y=2x2+4x+17 হলে y এর সর্বনিম্ন মান কত?",
          "options": [
            "15",
            "-1",
            "17",
            "23"
          ],
          "correctIndex": 0,
          "sourceTag": "CU-A 19-20 Set-1",
          "explanation": {
            "formulaUsed": "সর্বোচ্চ ও সর্বনিম্ন মান",
            "whyThisValue": "15।",
            "steps": [
              "$y = 2(x + 1)^2 + 15$, সর্বনিম্ন মান 15।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t9:q4",
          "typeId": 40409,
          "formulaIndex": 0,
          "formulaLabel": "সর্বোচ্চ ও সর্বনিম্ন মান",
          "prompt": "x বাস্তব হলে, $x^2 - 4x + 5$ রাশিটির ক্ষুদ্রতম মান কোনটি?",
          "options": [
            "1",
            "- 1",
            "4",
            "5"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 23-24 SET-I",
          "explanation": {
            "formulaUsed": "সর্বোচ্চ ও সর্বনিম্ন মান",
            "whyThisValue": "1।",
            "steps": [
              "ক্ষুদ্রতম মান $= c - \\frac{b^2}{4a} = 5 - \\frac{(-4)^2}{4 \\times 1} = 5 - 4 = 1$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t9:q5",
          "typeId": 40409,
          "formulaIndex": 0,
          "formulaLabel": "সর্বোচ্চ ও সর্বনিম্ন মান",
          "prompt": "x বাস্তব সংখ্যা হলে x² – 3x + 5 রাশিটির ক্ষুদ্রতম মান কোনটি?",
          "options": [
            "11/4",
            "5",
            "5/3",
            "-3"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 23-24 SET-M",
          "explanation": {
            "formulaUsed": "সর্বোচ্চ ও সর্বনিম্ন মান",
            "whyThisValue": "11/4।",
            "steps": [
              "ক্ষুদ্রতম মান $= \\frac{4ac - b^2}{4a} = \\frac{20 - 9}{4} = \\frac{11}{4}$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t9:q6",
          "typeId": 40409,
          "formulaIndex": 0,
          "formulaLabel": "সর্বোচ্চ ও সর্বনিম্ন মান",
          "prompt": "x বাস্তব হলে, 5+ 3x - x² রাশিটির সর্বোচ্চ মান কোনটি?",
          "options": [
            "$\\frac{29}{4}$",
            "5",
            "$\\frac{5}{3}$",
            "-3"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 23-24 SET-P",
          "explanation": {
            "formulaUsed": "সর্বোচ্চ ও সর্বনিম্ন মান",
            "whyThisValue": "$\\frac{29}{4}$।",
            "steps": [
              "সর্বোচ্চমান $= c - \\frac{b^2}{4a} = 5 + \\frac{9}{4} = \\frac{29}{4}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t9:q7",
          "typeId": 40409,
          "formulaIndex": 0,
          "formulaLabel": "সর্বোচ্চ ও সর্বনিম্ন মান",
          "prompt": "x বাস্তব হলে $5 - 4x - x^2$ রাশিটির সর্বোচ্চ মান কোনটি?",
          "options": [
            "9",
            "$- 2$",
            "2",
            "$- 9$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 23-24 SET-Q",
          "explanation": {
            "formulaUsed": "সর্বোচ্চ ও সর্বনিম্ন মান",
            "whyThisValue": "9।",
            "steps": [
              "সর্বোচ্চ মান $= c - \\frac{b^2}{4a} = 5 + \\frac{(-4)^2}{4} = 5 + 4 = 9$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t9:q8",
          "typeId": 40409,
          "formulaIndex": 0,
          "formulaLabel": "সর্বোচ্চ ও সর্বনিম্ন মান",
          "prompt": "$f(x)=5+3x-x^2$ ফাংশনটির সর্বোচ্চ মান কোনটি?",
          "options": [
            "3",
            "$\\frac{11}{4}$",
            "$\\frac{29}{4}$",
            "$\\frac{27}{4}$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 22-23 SET-G",
          "explanation": {
            "formulaUsed": "সর্বোচ্চ ও সর্বনিম্ন মান",
            "whyThisValue": "$\\frac{29}{4}$।",
            "steps": [
              "সর্বোচ্চ মান $= c - \\frac{b^2}{4a} = 5 - \\frac{3^2}{4(-1)} = 5 + \\frac{9}{4} = \\frac{29}{4}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t9:q9",
          "typeId": 40409,
          "formulaIndex": 0,
          "formulaLabel": "সর্বোচ্চ ও সর্বনিম্ন মান",
          "prompt": "$x^2-3x+5$ ফাংশনটির ন্যূনতম মান কোনটি?",
          "options": [
            "3",
            "5",
            "15/4",
            "$\\frac{11}{4}$"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 22-23 SET-P",
          "explanation": {
            "formulaUsed": "সর্বোচ্চ ও সর্বনিম্ন মান",
            "whyThisValue": "$\\frac{11}{4}$।",
            "steps": [
              "$= c - \\frac{b^2}{4a} = 5 - \\frac{(-3)^2}{4} = \\frac{11}{4}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t9:q10",
          "typeId": 40409,
          "formulaIndex": 0,
          "formulaLabel": "সর্বোচ্চ ও সর্বনিম্ন মান",
          "prompt": "x এর মান বাস্তব হলে $- 4x^2 + 4ax + b^2$ এর সর্বোচ্চ মান কোনটি?",
          "options": [
            "$a^2 + b^2$",
            "$2a^2 - b^2$",
            "$a^2 - b^2$",
            "$a^2 + 2b^2$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 17-18 SET 1",
          "explanation": {
            "formulaUsed": "সর্বোচ্চ ও সর্বনিম্ন মান",
            "whyThisValue": "$a^2 + b^2$।",
            "steps": [
              "$x = -\\frac{4a}{2(-4)} = \\frac{a}{2}$ বসিয়ে সর্বোচ্চ মান $= -a^2 + 2a^2 + b^2 = a^2 + b^2$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t9:q11",
          "typeId": 40409,
          "formulaIndex": 0,
          "formulaLabel": "সর্বোচ্চ ও সর্বনিম্ন মান",
          "prompt": "x কোন মানের জন্য -x2 + 2bx + c2 এর সর্বোচ্চ মান পাওয়া যাবে?",
          "options": [
            "c2",
            "b2",
            "b",
            "c"
          ],
          "correctIndex": 2,
          "sourceTag": "RU H 12-13",
          "explanation": {
            "formulaUsed": "সর্বোচ্চ ও সর্বনিম্ন মান",
            "whyThisValue": "b।",
            "steps": [
              "$f'(x) = -2x + 2b = 0 \\therefore x = b$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t9:q12",
          "typeId": 40409,
          "formulaIndex": 0,
          "formulaLabel": "সর্বোচ্চ ও সর্বনিম্ন মান",
          "prompt": "$f{\\left ( x \\right )} = \\left ( x - 2 \\right )^{2} + 3$ ফাংশনটির ক্ষুদ্রতম মানের জন্য x এর মান-",
          "options": [
            "2",
            "3",
            "1",
            "5"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 11-12 SET 4",
          "explanation": {
            "formulaUsed": "সর্বোচ্চ ও সর্বনিম্ন মান",
            "whyThisValue": "2।",
            "steps": [
              "$(x-2)^2 = 0 \\Rightarrow x = 2$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch04-polynomial:t9:q13",
          "typeId": 40409,
          "formulaIndex": 0,
          "formulaLabel": "সর্বোচ্চ ও সর্বনিম্ন মান",
          "prompt": "$x$এর মান বাস্তব হলে$-4x^2+4ax+b^2$ এর সর্বোচ্চ মান-",
          "options": [
            "$a^2+b^2$",
            "$a+b$",
            "$a^2-b^2$",
            "$a-b$"
          ],
          "correctIndex": 0,
          "sourceTag": "JB 21, DU A 02-03, JU A 17-18 SET 1, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "সর্বোচ্চ ও সর্বনিম্ন মান",
            "whyThisValue": "$a^2+b^2$।",
            "steps": [
              "$f'(x) = -8x + 4a = 0 \\therefore x = a/2$, $f(a/2) = a^2 + b^2$।"
            ]
          }
        }
      ]
    }
  ]
};
