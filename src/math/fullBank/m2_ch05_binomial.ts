import type { FullBankChapterData } from '../../physics/fullBank/types';

export const FULL_BANK_M2_CH05_BINOMIAL: FullBankChapterData = {
  "subject": "math",
  "paper": 2,
  "chapterNumber": 5,
  "chapterId": "p2-ch05-binomial",
  "chapterNameBn": "দ্বিপদী বিস্তৃতি",
  "sourceKind": "full-md",
  "totalMcqCount": 103,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "p2-ch05-binomial:t1",
      "mappedTypeId": 40501,
      "title": "ঋনাত্মক বা ভগ্নাংশ ঘাত বিশিষ্ট দ্বিপদীর বিস্তার এবং বিস্তৃতির শর্ত নির্ণয়",
      "questions": [
        {
          "signature": "fullmd:math:p2-ch05-binomial:t1:q1",
          "typeId": 40501,
          "formulaIndex": 0,
          "formulaLabel": "ঋনাত্মক বা ভগ্নাংশ ঘাত বিশিষ্ট দ্বিপদীর বিস্তার এবং বিস্তৃতির শর্ত নির্ণয়",
          "prompt": "$\\sqrt[3]{2 - 5x}$ দ্বিপদী রাশিটির বিস্তৃতি কোন ব্যবধিতে অস্তিত্ব?",
          "options": [
            "$-\\frac{2}{5} < x < \\frac{2}{5}$",
            "$-\\frac{5}{2} < x < \\frac{5}{2}$",
            "-2 < x < 5",
            "2 < x < 5"
          ],
          "correctIndex": 0,
          "sourceTag": "GST A 21-22",
          "explanation": {
            "formulaUsed": "ঋনাত্মক বা ভগ্নাংশ ঘাত বিশিষ্ট দ্বিপদীর বিস্তার এবং বিস্তৃতির শর্ত নির্ণয়",
            "whyThisValue": "$-\\frac{2}{5} < x < \\frac{2}{5}$।",
            "steps": [
              "∛(2-5x) = 2^(1/3) (1 - (5/2)x)^(1/3)। প্রদত্ত দ্বিপদী অভিসৃত হবে যদি |(5/2)x| < 1 ⇒ |x| < 2/5 ⇒ -2/5 < x < 2/5।",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "p2-ch05-binomial:t3",
      "mappedTypeId": 40503,
      "title": "n তম পদের সহগ",
      "questions": [
        {
          "signature": "fullmd:math:p2-ch05-binomial:t3:q1",
          "typeId": 40503,
          "formulaIndex": 0,
          "formulaLabel": "n তম পদের সহগ",
          "prompt": "$(1+x)^{19}$ এর বিস্তৃতিতে (r + 1) তম পদ এবং (2r - 1) তম পদদ্বয়ের সহগের মান সমান হলে, r এর মান কোনটি?",
          "options": [
            "2",
            "5",
            "7",
            "19"
          ],
          "correctIndex": 2,
          "sourceTag": "KhU A 19-20",
          "explanation": {
            "formulaUsed": "n তম পদের সহগ",
            "whyThisValue": "7।",
            "steps": [
              "(1+x)^19 এর বিস্তৃতিতে (r+1) তম পদের সহগ = 19Cr এবং (2r-1) বা {(2r-2)+1} তম পদের সহগ = 19C(2r-2)। প্রশ্নমতে, 19C(2r-2) = 19Cr ⇒ 2r-2+r = 19 ⇒ 3r = 21 ⇒ r = 7। (শুদ্ধি নোট: 19Cr = 19C(2r-2) সমীকরণের দুটি পূর্ণসংখ্যা সমাধান রয়েছে: r = 2 (অপশন ক, যেখানে (r+1) ও (2r-1) উভয়ই ৩য় পদ) এবং r = 7 (অপশন গ, ভিন্ন দুটি পদ: ৮ম ও ১৩তম)। চর্চায় ভিন্ন দুটি পদ ধরে r = 7 মার্ক করা হয়েছে।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t3:q2",
          "typeId": 40503,
          "formulaIndex": 0,
          "formulaLabel": "n তম পদের সহগ",
          "prompt": "$r(1 + x)^{17}$ এর বিস্তৃতিতে (r + 2) তম পদ এবং (2r - 1) তম পদদ্বয়ের সহগের মান সমান হলে, r এর মান কত হবে?",
          "options": [
            "3",
            "4",
            "5",
            "6"
          ],
          "correctIndex": 3,
          "sourceTag": "KhU A 17-18",
          "explanation": {
            "formulaUsed": "n তম পদের সহগ",
            "whyThisValue": "6।",
            "steps": [
              "(r+2) বা (r+1+1) তম পদের সহগ = 17C(r+1) এবং (2r-1) তম পদের সহগ = 17C(2r-2)। প্রশ্নমতে 17C(r+1) = 17C(2r-2) ⇒ r+1+2r-2 = 17 ⇒ 3r = 18 ⇒ r = 6। (শুদ্ধি নোট: প্রশ্নে (1+x)^17-এর আগে অতিরিক্ত r মুদ্রণত্রুটি হিসেবে আছে। এছাড়া 17C(r+1) = 17C(2r-2) সমীকরণের দুটি সমাধান রয়েছে: r = 3 (অপশন ক, একই ৫ম পদ) এবং r = 6 (অপশন ঘ, ভিন্ন দুটি পদ: ৮ম ও ১১তম)। চর্চায় r = 6 মার্ক করা হয়েছে।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t3:q3",
          "typeId": 40503,
          "formulaIndex": 0,
          "formulaLabel": "n তম পদের সহগ",
          "prompt": "$(1+x)^{-3}$ এর বিস্তৃতির 5 তম পদের সহগ কত?",
          "options": [
            "-15",
            "-10",
            "10",
            "15"
          ],
          "correctIndex": 3,
          "sourceTag": "RB 19, BB 19, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "n তম পদের সহগ",
            "whyThisValue": "15।",
            "steps": [
              "(1+x)^n এর বিস্তৃতিতে (r+1) তম পদের সহগ = n(n-1)⋯(n-r+1)/r!। এখানে n = -3, r = 4 হলে = (-3)(-4)(-5)(-6)/4! = 360/24 = 15।",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "p2-ch05-binomial:t4",
      "mappedTypeId": 40504,
      "title": "ধারার সমষ্টি নির্ণয়",
      "questions": [
        {
          "signature": "fullmd:math:p2-ch05-binomial:t4:q1",
          "typeId": 40504,
          "formulaIndex": 0,
          "formulaLabel": "ধারার সমষ্টি নির্ণয়",
          "prompt": "$x>0$ এর জন্য $1+2 \\frac{x}{1+x}+3\\left(\\frac{x}{1+x}\\right)^{2}+4\\left(\\frac{x}{1+x}\\right)^{3}+\\cdots=$ ?",
          "options": [
            "$\\frac{1}{\\sqrt{1+x}}$",
            "$\\frac{1}{1+x}$",
            "$\\frac{1}{(1+x)^{2}}$",
            "$(1+x)^{2}$"
          ],
          "correctIndex": 3,
          "sourceTag": "GST A 20-21",
          "explanation": {
            "formulaUsed": "ধারার সমষ্টি নির্ণয়",
            "whyThisValue": "$(1+x)^{2}$।",
            "steps": [
              "(1-y)^(-2) = 1 + 2y + 3y^2 + 4y^3 + ⋯, যেখানে y = x/(1+x)। ∴ (1-y)^(-2) = (1 - x/(1+x))^(-2) = (1+x)^2।",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "p2-ch05-binomial:t5",
      "mappedTypeId": 40505,
      "title": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
      "questions": [
        {
          "signature": "fullmd:math:p2-ch05-binomial:t5:q1",
          "typeId": 40505,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
          "prompt": "$\\left(\\frac{a}{x}+b x\\right)^{12}$ এর বিস্তৃতিতে মধ্যতম পদের মান-",
          "options": [
            "${ }^{12} c_{6} a^{6} b^{6}$",
            "${ }^{12} \\mathrm{c}_{7} \\mathrm{a}^{6} \\mathrm{~b}^{6}$",
            "${ }^{12} \\mathrm{c}_{6} \\mathrm{a}^{7} \\mathrm{~b}^{5}$",
            "${ }^{12} \\mathrm{c}_{7} \\mathrm{a}^{5} \\mathrm{~b}^{5}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
            "whyThisValue": "${ }^{12} c_{6} a^{6} b^{6}$।",
            "steps": [
              "n=12 হলে মধ্যপদ (12/2+1) = 7 তম পদ। মধ্যপদের মান = 12C6 (a/x)^6 (bx)^6 = 12C6 a^6 b^6।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t5:q2",
          "typeId": 40505,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
          "prompt": "$\\left ( 1 + x \\right )^{44}$ এর বিস্তৃতিতে 21 তম ও22 তম পদ দুইটি সমান হলে, x এর মান কত?",
          "options": [
            "$\\frac{8}{7}$",
            "$\\frac{7}{8}$",
            "$\\frac{6}{7}$",
            "$\\frac{7}{6}$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 15-16",
          "explanation": {
            "formulaUsed": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
            "whyThisValue": "$\\frac{7}{8}$।",
            "steps": [
              "44C21 x^21 = 44C20 x^20 ⇒ x/21 = 1/24 ⇒ x = 21/24 = 7/8।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t5:q3",
          "typeId": 40505,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
          "prompt": "যদি $2401\\left(7^{-2 x}\\right)=1$ হয়, তবে $x$ এর মান কত?",
          "options": [
            "4",
            "3",
            "5",
            "2"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
            "whyThisValue": "2।",
            "steps": [
              "7^(-2x) = 1/2401 = 7^(-4) ⇒ x = 2। (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি সূচকীয় সমীকরণের প্রশ্ন, দ্বিপদী বিস্তৃতির নয়; তবে গণিত ও উত্তর x = 2 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t5:q4",
          "typeId": 40505,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
          "prompt": "$\\left(3 x^{2}-\\frac{1}{2 x}\\right)^{10}$ এর বিস্তৃতিতে কত তম পদটি মধ্যপদ?",
          "options": [
            "6",
            "8",
            "5",
            "7"
          ],
          "correctIndex": 0,
          "sourceTag": "CU A 20-21",
          "explanation": {
            "formulaUsed": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
            "whyThisValue": "6।",
            "steps": [
              "n = 10 (জোড়), তাই মধ্যপদ = 10/2 + 1 = 6 তম পদ।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t5:q5",
          "typeId": 40505,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
          "prompt": "$\\left ( x + \\frac{2}{x} \\right )^{8}$ এর বিস্তৃতিতে মধ্যপদ কোনটি?",
          "options": [
            "1150",
            "1020",
            "1230",
            "1120"
          ],
          "correctIndex": 3,
          "sourceTag": "KUET 16-17",
          "explanation": {
            "formulaUsed": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
            "whyThisValue": "1120।",
            "steps": [
              "মধ্যপদ T_(4+1) = 8C4 x^4 (2/x)^4 = 70 × 16 = 1120।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t5:q6",
          "typeId": 40505,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
          "prompt": "If ${C}{r}$ denotes the binomial coefficient ${ { ; }^{ n }{ C } }{ r }$ then $\\left( -1 \\right) { C }{ 0 }^{ 2 }+2{ C }{ 1 }^{ 2 }+5{ C }{ 2 }^{ 2 }+......(3n-1){ C }_{ n }^{ 2 }=\\quad$",
          "options": [
            "$\\left( 3n-2 \\right) { { }^{ 2n }{ C } }{ n }$",
            "$\\left( \\cfrac { 3n-2 }{ 2 } \\right) { { }^{ 2n }{ C } }{ n }$",
            "$\\left( 5+3n \\right) { { }^{ 2n }{ C } }{ n }$",
            "$\\left( \\cfrac { 3n-5 }{ 2 } \\right) { { }^{ 2n }{ C } }{ n+1 }$"
          ],
          "correctIndex": 1,
          "sourceTag": "BSMRSTU A 16-17",
          "explanation": {
            "formulaUsed": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
            "whyThisValue": "$\\left( \\cfrac { 3n-2 }{ 2 } \\right) { { }^{ 2n }{ C } }{ n }$।",
            "steps": [
              "Σ(r=0 থেকে n) (3r-1) C_r^2 = 3Σ r C_r^2 - Σ C_r^2 = 3·(n/2)·2nCn - 2nCn = ((3n-2)/2)·2nCn। (শুদ্ধি নোট: মূল প্রশ্নে nCr-এর ফরম্যাটিং ত্রুটি আছে। SymPy যাচাইয়ে (n = 1, 2, 3, 4) সমষ্টির সূত্রটি সম্পূর্ণ সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t5:q7",
          "typeId": 40505,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
          "prompt": "$\\left ( x - \\frac{1}{x} \\right )^{16}$ এর বিস্তৃতিতে মধ্য পদটির মান কত?",
          "options": [
            "17820",
            "18702",
            "13780",
            "12870"
          ],
          "correctIndex": 3,
          "sourceTag": "MBSTU A 18-19, HSTU B Unit 19-20, Set B4",
          "explanation": {
            "formulaUsed": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
            "whyThisValue": "12870।",
            "steps": [
              "T_(8+1) = 16C8 x^8 (-1/x)^8 = 16C8 = 12870।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t5:q8",
          "typeId": 40505,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
          "prompt": "$\\log_{\\sqrt{2}}{16} = ?$",
          "options": [
            "3",
            "2√2",
            "2√3",
            "8"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 15-16",
          "explanation": {
            "formulaUsed": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
            "whyThisValue": "8।",
            "steps": [
              "log_(√2) 16 = log_(√2) (√2)^8 = 8। (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি লগারিদমের প্রশ্ন, দ্বিপদী বিস্তৃতির নয়; তবে গণিত ও উত্তর 8 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t5:q9",
          "typeId": 40505,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
          "prompt": "$\\left ( x - \\frac{1}{x} \\right )^{10}$ বিস্তৃতিতে মধ্যপদ কত?",
          "options": [
            "5",
            "352",
            "522",
            "-252"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 11-12",
          "explanation": {
            "formulaUsed": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
            "whyThisValue": "-252।",
            "steps": [
              "মধ্যপদ = 10C5 x^5 (-1/x)^5 = -252।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t5:q10",
          "typeId": 40505,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
          "prompt": "$(1+3x)^{10}$ এর বিস্তৃতিতে ৫ম ও ৬ষ্ঠ পদ সমান হলে x এর মান কত?",
          "options": [
            "2/5",
            "1/3",
            "8/25",
            "5/18"
          ],
          "correctIndex": 3,
          "sourceTag": "CUET 10-11, JU A 16-17 SET 7, অসীম স্যার",
          "explanation": {
            "formulaUsed": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
            "whyThisValue": "5/18।",
            "steps": [
              "10C4 (3x)^4 = 10C5 (3x)^5 ⇒ x = 10C4 / (10C5 · 3) = 5/(6 × 3) = 5/18।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t5:q11",
          "typeId": 40505,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
          "prompt": "$\\sqrt{1 - \\frac{8}{x}}$ এর বিস্তৃতিতে নিচের কোনটি সত্য ?",
          "options": [
            "|x|<8",
            "|x|>8",
            "x<8",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 13-14 SET 3",
          "explanation": {
            "formulaUsed": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
            "whyThisValue": "|x|>8।",
            "steps": [
              "অভিসৃতি শর্ত: |8/x| < 1 ⇒ |x| > 8।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t5:q12",
          "typeId": 40505,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
          "prompt": "$\\left ( x - \\frac{1}{3 x^{2}} \\right )^{6}$ এর বিস্তৃতিতে মধ্যপদ-",
          "options": [
            "একটি",
            "দুইটি",
            "নাই",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 10-11 SET 1",
          "explanation": {
            "formulaUsed": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
            "whyThisValue": "একটি।",
            "steps": [
              "n=6 জোড় হওয়ায় মধ্যপদ ১টি।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t5:q13",
          "typeId": 40505,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
          "prompt": "$y=(ax+b)^{m}$ হলে কখন $y_{a}=0$ হবে?",
          "options": [
            "m=n হলে",
            "m>n হলে",
            "m=0",
            "কোনটি্ই নয়"
          ],
          "correctIndex": 2,
          "sourceTag": "RU F 14-15",
          "explanation": {
            "formulaUsed": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
            "whyThisValue": "m=0।",
            "steps": [
              "y_a = dy/da = mx(ax+b)^(m-1) = 0 ⇒ m=0। (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি অন্তরীকরণের প্রশ্ন, দ্বিপদী বিস্তৃতির নয়; এছাড়া অপশন ঘ-তে 'কোনটি্ই নয়' বানানত্রুটি রয়েছে।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t5:q14",
          "typeId": 40505,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
          "prompt": "$(2x^{2}-5/7x)^{15}$ এর বিস্তৃতিতে মধ্যপদ-",
          "options": [
            "একটি",
            "দুইটি",
            "নাই",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 10-11 SET 5",
          "explanation": {
            "formulaUsed": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
            "whyThisValue": "দুইটি।",
            "steps": [
              "n=15 বিজোড় হওয়ায় মধ্যপদ ২টি।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t5:q15",
          "typeId": 40505,
          "formulaIndex": 0,
          "formulaLabel": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
          "prompt": "$(a+b)^{15}$ এর 7 তম পদের সহগ কত?",
          "options": [
            "5008",
            "7009",
            "5005",
            "6007"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 01-02, অসীম স্যার",
          "explanation": {
            "formulaUsed": "সাধারণ পদ , মধ্যপদ ও সমদূরবর্তী পদ নির্ণয়",
            "whyThisValue": "5005।",
            "steps": [
              "7 তম পদের সহগ = 15C6 = 5005।",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "p2-ch05-binomial:t6",
      "mappedTypeId": 40506,
      "title": "x^n এর সহগ নির্ণয় বিষয়ক",
      "questions": [
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q1",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$(1 – x)^{-3}$ বিস্তৃতিতে $x^3$ এর সহগ কোনটি?",
          "options": [
            "-27",
            "-10",
            "10",
            "27"
          ],
          "correctIndex": 2,
          "sourceTag": "KhU B 25-26",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "10।",
            "steps": [
              "(1-x)^(-3) এর বিস্তৃতিতে x^3 এর সহগ = ((-3)(-4)(-5)/3!)(-1)^3 = (-10)(-1) = 10।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q2",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$(2x^2 - \\frac{1}{4x})^{11}$ এর বিস্তৃতিতে $x^7$ এর সহগ হবে-",
          "options": [
            "-$\\frac{231}{8}$",
            "231",
            "$\\frac{231}{4}$",
            "$\\frac{231}{8}$"
          ],
          "correctIndex": 0,
          "sourceTag": "GST A 25-26",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "-$\\frac{231}{8}$।",
            "steps": [
              "T_(r+1) = 11Cr (-1)^r 2^(11-3r) x^(22-3r)। 22-3r=7 ⇒ r=5। সহগ = 11C5 (-1)^5 2^(-4) = -462/16 = -231/8।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q3",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$(1+x)^3(1-x)^{-1}$ এর বিস্তৃতিতে $x^n$ এর সহগ (যখন $n \\geq 3$) কত?",
          "options": [
            "3",
            "6",
            "8",
            "4"
          ],
          "correctIndex": 2,
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "8।",
            "steps": [
              "(1+3x+3x^2+x^3)(1+x+x^2+⋯) এ n ≥ 3 এর জন্য x^n এর সহগ = 1+3+3+1 = 8।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q4",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$(1 + x)^{20}$ এর বিস্তৃতিতে $x^{r}$ এর সহগ $x^{r-1}$ এর সহগের দ্বিগুণ হলে, $r$ এর মান কত?",
          "options": [
            "7",
            "8",
            "9",
            "10"
          ],
          "correctIndex": 0,
          "sourceTag": "JnU A 25-26",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "7।",
            "steps": [
              "20Cr = 2·20C(r-1) ⇒ (21-r)/r = 2 ⇒ 21-r = 2r ⇒ r = 7।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q5",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$(3x^2 - \\frac{1}{x})^{14}$ এর বিস্তৃতিতে কততম পদে $x^{10}$ পাওয়া যাবে?",
          "options": [
            "5 তম",
            "6 তম",
            "7 তম",
            "8 তম"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 25-26",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "7 তম।",
            "steps": [
              "x^(28-3r) = x^10 ⇒ 3r = 18 ⇒ r = 6। সুতরাং (6+1)=7 তম পদ।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q6",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$(1 + x)^2(1 - x)^{-2}$ এর বিস্তৃতিতে $x^n$ এর সহগ $(n \\ge 1)$ কত?",
          "options": [
            "$n$",
            "$2n$",
            "$3n$",
            "$4n$"
          ],
          "correctIndex": 3,
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "$4n$।",
            "steps": [
              "(1+2x+x^2) Σ(r+1)x^r এ x^n এর সহগ = (n+1) + 2n + (n-1) = 4n।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q7",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$(1+x)^2(1-x)^{-1}$ এর বিস্তৃতিতে $x^n$ এর সহগ $(n \\geq 2)$ কত?",
          "options": [
            "2",
            "3",
            "4",
            "$n+1$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU 25-26 (A Unit-Set Q), JU 25-26 (A Unit-Set J)",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "4।",
            "steps": [
              "(1+2x+x^2)(1+x+x^2+⋯) এ n ≥ 2 এর জন্য x^n এর সহগ = 1+2+1 = 4।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q8",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$|x|<1$ হলে $\\left ( \\frac{1 - x}{1 + x} \\right )^{2}$ এর বিস্তৃতিতে $x^{0}$ এর সহগ কত?",
          "options": [
            "1",
            "40",
            "-4",
            "4"
          ],
          "correctIndex": 0,
          "sourceTag": "JnU A 15-16",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "1।",
            "steps": [
              "(1-x)^2(1+x)^(-2) = 1 - 4x + ⋯, সুতরাং x^0 এর সহগ = 1।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q9",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$\\frac{x}{\\left ( 1 - 4 x \\right ) \\left ( 1 - 5 x \\right )}$ এর বিস্তৃতিতে $x^{4}$ এর সহগ কত?",
          "options": [
            "39",
            "369",
            "396",
            "936"
          ],
          "correctIndex": 1,
          "sourceTag": "BUP FST 19 20",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "369।",
            "steps": [
              "x/((1-4x)(1-5x)) = 1/(1-5x) - 1/(1-4x)। x^4 এর সহগ = 5^4 - 4^4 = 625 - 256 = 369।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q10",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$(b + 2x)^{5}$ এর বিস্তৃতিতে $x^{3}$ এর সহগ 320 হলে, $b$ এর মান–",
          "options": [
            "±1",
            "±2",
            "–3",
            "+3"
          ],
          "correctIndex": 1,
          "sourceTag": "JUST A 15-16",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "±2।",
            "steps": [
              "5C3 b^2 2^3 = 320 ⇒ 80 b^2 = 320 ⇒ b = ±2।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q11",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$(1 + x)^{7}(1 - x)^{8}$ এর বিস্তৃতিতে $x^{7}$ এর সহগ কত?",
          "options": [
            "30",
            "32",
            "35",
            "40"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 20-21",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "35।",
            "steps": [
              "(1+x)^7(1-x)^8 = (1-x^2)^7(1-x)। এখানে x^7 এর সহগ = (-1)·7C3 (-1)^3 = 7C3 = 35।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q12",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$(3+kx)^{9}$ এর বিস্তৃতিতে $x^{3}$ এবং $x^{4}$ এর সহগ দুটি সমান হলে, $k$ এর মান কত?",
          "options": [
            "3",
            "2",
            "7",
            "5"
          ],
          "correctIndex": 1,
          "sourceTag": "CU A 17-18, অসীম স্যার",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "2।",
            "steps": [
              "9C3·3^6 k^3 = 9C4·3^5 k^4 ⇒ k = 2।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q13",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$(1-2x+3x^{2})(1+x)^{11}$ এর বিস্তৃতিতে $x^{11}$ এর সহগ ___।",
          "options": [
            "165",
            "140",
            "160",
            "144"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 16-17",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "144।",
            "steps": [
              "x^11 এর সহগ = 1·11C11 - 2·11C10 + 3·11C9 = 1 - 22 + 165 = 144।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q14",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$(1-\\frac{3}{2}x)^{p}$ এর বিস্তৃতিতে $x$-এর সহগ -24 হলে $p$-এর মান কত?",
          "options": [
            "15",
            "12",
            "3",
            "16"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 20-21 (SET 2)",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "16।",
            "steps": [
              "p·(-3/2) = -24 ⇒ p = 16।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q15",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$(x^{2} - 2 + 1/x^{2})^{6}$ এর বিস্তৃতিতে $x^{6}$ এর সহগ কত?",
          "options": [
            "$^{12}C_{3}$",
            "$-^{12}C_{3}$",
            "$^{6}C_{3}$",
            "$-^{6}C_{3}$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 19-20 (Group-1)",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "$-^{12}C_{3}$।",
            "steps": [
              "(x - 1/x)^12 এর বিস্তৃতিতে r = (12-6)/2 = 3, সহগ = 12C3 (-1)^3 = -12C3।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q16",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$\\left ( 2 x^{2} - \\frac{1}{4 x} \\right )^{11}$ এর বিস্তৃত $x^{7}$ এর সহগ বের কর।",
          "options": [
            "8/231",
            "6/241",
            "241/7",
            "-231/8"
          ],
          "correctIndex": 3,
          "sourceTag": "JUST A 16-17",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "-231/8।",
            "steps": [
              "r = (22-7)/3 = 5, সহগ = 11C5·2^6 (-1/4)^5 = -231/8।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q17",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$a$ এর কোন মানের জন্য $(a +2x)^{10}$ এর বিস্তৃতিতে $x^{5}$ এবং $x^{6}$ এর সহগদ্বয় পরস্পর সমান হবে?",
          "options": [
            "1/3",
            "3/5",
            "5/3",
            "3/2"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 20-21 SET A",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "5/3।",
            "steps": [
              "10C5 a^5 2^5 = 10C6 a^4 2^6 ⇒ a = (10C6·2)/10C5 = (5/6) × 2 = 5/3।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q18",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$|x|<1$ শর্তে $(1+2x)/(1-x)$ এর বিস্তৃতিতে $x^{9}$ এর সহগ –",
          "options": [
            "1",
            "5",
            "2",
            "3"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 20-21 (SET 2)",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "3।",
            "steps": [
              "(1+2x)(1+x+x^2+⋯) এ x^9 এর সহগ = 1 + 2 = 3।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q19",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$a$ এর কোন মানের জন্য $(1 + ax)^{8}$ এর বিস্তৃতিতে $x$ এবং $x^{2}$ এর সহগদ্বয় পরস্পর সমান হবে?",
          "options": [
            "7/2",
            "2/7",
            "1/7",
            "1/2"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 19-20 SET-C",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "2/7।",
            "steps": [
              "8C2 a^2 = 8C1 a ⇒ a = 8/28 = 2/7।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q20",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$(x^{4}-1/x^{3})^{8}$ এর বিস্তৃতিতে $x^{11}$ এর সহগ কত?",
          "options": [
            "64",
            "41",
            "-56",
            "-43"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 19-20 SET P",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "-56।",
            "steps": [
              "r = (32-11)/7 = 3, সহগ = 8C3 (-1)^3 = -56।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q21",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$\\left ( 3 x^{2} - \\frac{1}{3 x} \\right )^{5}$ এর বিস্তৃতিতে $x$ এর সহগ কোনটি?",
          "options": [
            "$\\frac{10}{3}$",
            "5/3",
            "-(10/3)",
            "-(1/3)"
          ],
          "correctIndex": 2,
          "sourceTag": "RUET 13-14, JU A 18-19 SET A, অসীম স্যার",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "-(10/3)।",
            "steps": [
              "10-3r=1 ⇒ r=3, সহগ = 5C3·3^2 (-1/3)^3 = -10/3।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q22",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$(1 + ax)^{8}$ এর বিস্তৃতিতে $x^{3}$ এবং $x^{4}$ এর সহগ পরস্পর সমান হলে $a$ = কত?",
          "options": [
            "$\\frac{5}{4}$",
            "$\\frac{4}{5}$",
            "$\\frac{16}{5}$",
            "$\\frac{5}{16}$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 18-10 SET D",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "$\\frac{4}{5}$।",
            "steps": [
              "8C3 a^3 = 8C4 a^4 ⇒ 56 = 70a ⇒ a = 4/5। (শুদ্ধি নোট: ট্যাগে JU A 18-10 SET D লেখা আছে, যা সম্ভবত JU A 18-19 SET D-এর মুদ্রণত্রুটি। SymPy যাচাইয়ে উত্তর a = 4/5 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q23",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$(1 – x)^{8}$ এর বিস্তৃতিতে $x^{5}$ এর সহগ কোনটি?",
          "options": [
            "– 49",
            "56",
            "64",
            "– 56"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 17-18 SET 1, অসীম স্যার",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "– 56।",
            "steps": [
              "x^5 এর সহগ = 8C5 (-1)^5 = -56।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q24",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$\\left(2x^2+\\frac{k}{x^3}\\right)^{10}$ এর বিস্তৃতিতে $x^5$ এবং $x^{15}$ এর সহগদ্বয় সমান হলে, $k$ এর ধনাত্মক মান-",
          "options": [
            "$\\frac{1}{\\sqrt{2}}$",
            "$\\frac{1}{\\sqrt{3}}$",
            "$\\frac{1}{\\sqrt{5}}$",
            "$\\frac{1}{5}$"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 11-12",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "$\\frac{1}{\\sqrt{3}}$।",
            "steps": [
              "10·2^9 k = 120·2^7 k^3 ⇒ k^2 = 1/3 ⇒ k = 1/√3।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q25",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$(1-x)^{-1}$ এর বিস্তৃতি তে $x$ এর কোন মানের জন্য সত্য?",
          "options": [
            "-1≤x≤2",
            "x এর সকল ধনাত্মক মান",
            "x>1",
            "-1<x<1"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 14-15 SET 3",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "-1<x<1।",
            "steps": [
              "|x| < 1 ⇒ -1 < x < 1। (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি বিস্তৃতির অভিসৃতি শর্ত (টাইপ ১/১০) সংক্রান্ত, x^n-এর সহগ নির্ণয়ের নয়; তবে উত্তর -1 < x < 1 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q26",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$(1-x)^{-3}$ এর বিস্তৃতিতে $x^{6}$ এর সহগ কত?",
          "options": [
            "12",
            "24",
            "28",
            "288"
          ],
          "correctIndex": 2,
          "sourceTag": "RU H 11-12",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "28।",
            "steps": [
              "x^6 এর সহগ = (1/2)(6+1)(6+2) = 28।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q27",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$\\left ( 1 - x \\right )^{4} \\left ( 1 + x \\right )^{3}$ এর বিস্তৃতিতে $x^{3}$ এর সহগ-",
          "options": [
            "6",
            "3",
            "9",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 11-12 SET 4",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "3।",
            "steps": [
              "(1-x)(1-x^2)^3 = (1-x)(1-3x^2+3x^4-x^6), তাই x^3 এর সহগ = (-1)(-3) = 3।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t6:q28",
          "typeId": 40506,
          "formulaIndex": 0,
          "formulaLabel": "x^n এর সহগ নির্ণয় বিষয়ক",
          "prompt": "$\\left(a+\\frac{1}{a}\\right)^{18}$ এর বিস্তৃতিতে $a^{0}$ এর সহগ কত ?",
          "options": [
            "48620",
            "38620",
            "48640",
            "48720"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 02-03, RU F 15-16",
          "explanation": {
            "formulaUsed": "x^n এর সহগ নির্ণয় বিষয়ক",
            "whyThisValue": "48620।",
            "steps": [
              "r = 9, a^0 এর সহগ = 18C9 = 48620।",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "p2-ch05-binomial:t7",
      "mappedTypeId": 40507,
      "title": "x বর্জিত পদ",
      "questions": [
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q1",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "$\\left(x^2 - 2 + \\frac{1}{x^2}\\right)^6$ এর বিস্তৃতিতে $x$ বর্জিত পদটি কত?",
          "options": [
            "924",
            "942",
            "492",
            "429"
          ],
          "correctIndex": 0,
          "sourceTag": "KhU Unit-A 2025-26, KhU A 25-26",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "924।",
            "steps": [
              "(x^2 - 2 + 1/x^2)^6 = (x - 1/x)^12। 12-2p=0 ⇒ p=6। মান = 12C6 (-1)^6 = 924।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q2",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "$\\left(x-\\frac{1}{x}\\right)^8$ এর বিস্তৃতিতে $x$-বর্জিত পদটি কততম পদ?",
          "options": [
            "1",
            "5",
            "3",
            "4"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 25-26",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "5।",
            "steps": [
              "8-2r=0 ⇒ r=4। সুতরাং (4+1) = 5 তম পদ।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q3",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "(2x^2-1/x^2)^4 এর বিস্তৃতিতে x বর্জিত পদ কোনটি?",
          "options": [
            "-32",
            "32",
            "-24",
            "24"
          ],
          "correctIndex": 3,
          "sourceTag": "BUTEX 14-15, কেতাব স্যার, FET 20-21",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "24।",
            "steps": [
              "r=2, মান = 4C2·2^2 (-1)^2 = 6 × 4 = 24।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q4",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "$\\left(\\frac{a}{x}-b x\\right)^{12}$ এর বিস্তৃতিতে ধ্রুবকপদের মান কত?",
          "options": [
            "${ }^{12} \\mathrm{C}_{6} \\mathrm{a}^{6} \\mathrm{~b}^{5}$",
            "${ }^{12} \\mathrm{C}_{6} \\mathrm{a}^{6} \\mathrm{~b}^{6}$",
            "${ }^{11} \\mathrm{C}_{6} \\mathrm{a}^{6} \\mathrm{~b}^{6}$",
            "${ }^{6} \\mathrm{C}_{5} \\mathrm{a}^{6} \\mathrm{~b}^{6}$"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU A 18-19",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "${ }^{12} \\mathrm{C}_{6} \\mathrm{a}^{6} \\mathrm{~b}^{6}$।",
            "steps": [
              "r=6, ধ্রুবকপদ = 12C6 a^6 (-b)^6 = 12C6 a^6 b^6।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q5",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "$\\left(x^{3}-3 x+\\frac{3}{x}-\\frac{1}{x^{3}}\\right)^{2}$ এর বিস্তৃতিতে $x$ বর্জিত পদ কোনটি?",
          "options": [
            "20",
            "-20",
            "6",
            "40"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "-20।",
            "steps": [
              "(x - 1/x)^6 এর x বর্জিত পদ = -6C3 = -20।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q6",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "$\\left(2x^3 + \\frac{1}{6x}\\right)^{12}$ এর বিস্তৃতিতে x বর্জিত পদ কোনটি?",
          "options": [
            "7 তম",
            "8 তম",
            "10 তম",
            "9 তম"
          ],
          "correctIndex": 2,
          "sourceTag": "JnU A 17-18",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "10 তম।",
            "steps": [
              "36-4r=0 ⇒ r=9 ⇒ 10 তম পদ।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q7",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "$\\left(6x³ + \\frac{1}{6x}\\right)^{10}$ এর বিস্তৃতিতে x বর্জিত পদ কোনটি?",
          "options": [
            "9 তম",
            "10 তম",
            "13 তম",
            "কোনো $x$ বর্জিত পদ নেই"
          ],
          "correctIndex": 3,
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "কোনো $x$ বর্জিত পদ নেই।",
            "steps": [
              "30-4r=0 ⇒ r=15/2 (পূর্ণসংখ্যা নয়), তাই কোনো x বর্জিত পদ নেই।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q8",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "$\\left(x^{3}-3 x+\\frac{3}{x}-\\frac{1}{x^{3}}\\right)^{2}$ এর বিস্তৃতিতে x বর্জিত পদটি কত?",
          "options": [
            "-20",
            "-6",
            "6",
            "20"
          ],
          "correctIndex": 0,
          "sourceTag": "GST A 20-21",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "-20।",
            "steps": [
              "(x - 1/x)^6 এ r=3, মান = (-1)^3 6C3 = -20।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q9",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "$(2x + \\frac{1}{8x})^8$ এর বিস্তৃতিতে x বর্জিত পদের মান হলো -",
          "options": [
            "$\\frac{70}{81}$",
            "520",
            "$\\frac{35}{128}$",
            "$\\frac{7}{512}$"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 19-20",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "$\\frac{35}{128}$।",
            "steps": [
              "r=4, মান = 8C4·2^4·8^(-4) = 70·2^(-8) = 35/128।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q10",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "$(x^2 + \\frac{2}{x})^6$ এর বিস্তৃতিতে x- মুক্ত পদ-",
          "options": [
            "204",
            "240",
            "402",
            "420"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 18-19",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "240।",
            "steps": [
              "12-3r=0 ⇒ r=4, মান = 6C4·2^4 = 15 × 16 = 240।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q11",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "(2x + 1/x2)3n এর বিস্তৃতিতে x বর্জিত পদ-",
          "options": [
            "n তম পদ",
            "(n-1) তম পদ",
            "(2n+1) তম পদ",
            "(n+1) তম পদ"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 16-17",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "(n+1) তম পদ।",
            "steps": [
              "3n - 3r = 0 ⇒ r = n, তাই (n+1) তম পদ।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q12",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "$\\left(2x + \\frac{1}{6x}\\right)^{10}$ এর বিস্তৃতিতে x বর্জিত পদটি কত তম?",
          "options": [
            "5",
            "7",
            "3",
            "6"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 20-21 (SET 1)",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "6।",
            "steps": [
              "10-2r=0 ⇒ r=5 ⇒ 6 তম পদ।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q13",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "$\\left(\\frac{1}{x^2}-x\\right)^9$ -এর বিস্তৃতিতে ধ্রুব পদটি বের কর-",
          "options": [
            "4-তম",
            "9-তম",
            "7-তম",
            "5-তম"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 20-21 (SET 1)",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "7-তম।",
            "steps": [
              "3r-18=0 ⇒ r=6 ⇒ 7 তম পদ। (শুদ্ধি নোট: চর্চায় RU C 20-21 (SET 1) ট্যাগে একই উদ্দীপকটি দুবার (প্রশ্ন ১৫ ও ১৬) যুক্ত আছে; প্রশ্ন ১৫-তে পদসংখ্যা (7-তম) এবং প্রশ্ন ১৬-তে ধ্রুবপদের মান (84) জানতে চাওয়া হয়েছে।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q14",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "$\\left(\\frac{1}{x^2}-x\\right)^9$ -এর বিস্তৃতিতে ধ্রুব পদটি বের কর-",
          "options": [
            "$84$",
            "$4$",
            "$94$",
            "$80$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 20-21 (SET 1)",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "$84$।",
            "steps": [
              "r=6, মান = 9C6 (-1)^6 = 84। (শুদ্ধি নোট: এটি প্রশ্ন ১৫-এর অনুরূপ উদ্দীপক (RU C 20-21 (SET 1)); এখানে x-বর্জিত পদের মান 84 জানতে চাওয়া হয়েছে, যা SymPy যাচাইয়ে সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q15",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "$\\left(2x^2-\\frac{1}{2x^3}\\right)^{10}$এর বিস্তৃতিতে$x$বর্জিত পদের মান-",
          "options": [
            "540",
            "640",
            "740",
            "840"
          ],
          "correctIndex": 3,
          "sourceTag": "DU A 16-17",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "840।",
            "steps": [
              "20-5r=0 ⇒ r=4, মান = 10C4·2^6 (-1/2)^4 = 210 × 4 = 840।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q16",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "$\\left(x^2 - 2 + \\frac{1}{x^2}\\right)^6$ এর সম্প্রসারণে $x$-বর্জিত পদটির মান কত?",
          "options": [
            "294",
            "942",
            "702",
            "924"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 20-21 (SET 2)",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "924।",
            "steps": [
              "(x - 1/x)^12 এ r=6, মান = 12C6 (-1)^6 = 924।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q17",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "$\\left(2x^2-\\frac{1}{2x^3}\\right)^{10}$ এর বিস্তৃতিতে $x$ বর্জিত পদের মান–",
          "options": [
            "540",
            "640",
            "740",
            "840"
          ],
          "correctIndex": 3,
          "sourceTag": "BSMRSTU A 18-19",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "840।",
            "steps": [
              "r=4, মান = 10C4 (-1)^4 2^2 = 840।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q18",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "$\\left ( \\frac{2 x^{2}}{3} - \\frac{x}{3} \\right )^{9}$ এর বিস্তৃতিতে x বর্জিত পদ হল-",
          "options": [
            "$\\frac{224}{3^{8}}$",
            "$- \\frac{224}{3^{8}}$",
            "$\\frac{242}{3^{8}}$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 17-18",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "কোনোটিই নয়।",
            "steps": [
              "18-r=0 ⇒ r=18, যা r ≤ 9 এর মধ্যে সম্ভব নয়; কোনো x-বর্জিত পদ নেই।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q19",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "$\\left(x^{p}+\\frac{1}{x^{2 p}}\\right)^{12}$ এর বিস্তৃতিতে p বর্জিত পদটির মান কত?",
          "options": [
            "195",
            "295",
            "395",
            "495"
          ],
          "correctIndex": 3,
          "sourceTag": "RU H 16-17",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "495।",
            "steps": [
              "p(12-3r)=0 ⇒ r=4, মান = 12C4 = 495।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q20",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "(x^2+2/x)^6 এর সম্প্রসারণে X মুক্ত পদটি ---",
          "options": [
            "120",
            "240",
            "448",
            "64"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 18-19, DU A 06-07, DU A 03-04, JU A 16-17 SET 3, অসীম স্যার",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "240।",
            "steps": [
              "12-3r=0 ⇒ r=4, মান = 6C4·2^4 = 240।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t7:q21",
          "typeId": 40507,
          "formulaIndex": 0,
          "formulaLabel": "x বর্জিত পদ",
          "prompt": "$\\left(2 x^{2}-\\frac{1}{x^{2}}\\right)^{6}$ এর বিস্তৃতি থেকে x বর্জিত পদটি কোনটি?",
          "options": [
            "-180",
            "160",
            "-160",
            "420"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 00-01",
          "explanation": {
            "formulaUsed": "x বর্জিত পদ",
            "whyThisValue": "-160।",
            "steps": [
              "r=3, মান = 6C3 (-1)^3 2^3 = -160।",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 8,
      "typeKey": "p2-ch05-binomial:t8",
      "mappedTypeId": 40508,
      "title": "ধারা",
      "questions": [
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q1",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "1+2+3+........+n=55 হলে n এর মান কত?",
          "options": [
            "10",
            "15",
            "20",
            "11"
          ],
          "correctIndex": 0,
          "sourceTag": "CU-A 19-20 Set-1",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "10।",
            "steps": [
              "n(n+1)/2 = 55 ⇒ n^2 + n - 110 = 0 ⇒ n = 10।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q2",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "সংখ্যা সিরিজের প্রশ্নবোধক চিহ্নের স্থানে কোন সংখ্যাটি বসবে? ২১, ২৪, ১৯, ২২,১৭,২০,১৫, ?",
          "options": [
            "১৯",
            "১৭",
            "২১",
            "১৮"
          ],
          "correctIndex": 3,
          "sourceTag": "JU D 21-22 SET R",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "১৮।",
            "steps": [
              "প্রতি ক্ষেত্রে পর্যায়ক্রমে +3 ও -5 হচ্ছে; তাই 15+3 = 18। (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি IQ/সংখ্যার প্যাটার্ন সিরিজ, দ্বিপদী বিস্তৃতির নয়; তবে উত্তর ১৮ সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q3",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "$\\frac{1}{2}\\left(e^x-e^{-x}\\right)$ ধারাটির বিস্তৃতি কি?",
          "options": [
            "$x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-...$",
            "$x+\\frac{x^3}{3!}+\\frac{x^5}{5!}+...$",
            "$1+x+\\frac{x^3}{3!}+\\frac{x^5}{5!}+...$",
            "$-x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-...$"
          ],
          "correctIndex": 1,
          "sourceTag": "BSMRSTU A 18-19",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "$x+\\frac{x^3}{3!}+\\frac{x^5}{5!}+...$।",
            "steps": [
              "sinh x = (1/2)(e^x - e^(-x)) = x + x^3/3! + x^5/5! + ⋯। (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি সূচকীয়/হাইপারবোলিক ধারা (sinh x), দ্বিপদী বিস্তৃতির নয়; তবে উত্তর সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q4",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "১, ৭, ৩১, ১২৭ ধারাটির পঞ্চম সংখ্যা কোনটি?",
          "options": [
            "৩৫৬",
            "৪৩১",
            "২৯৭",
            "৫১১"
          ],
          "correctIndex": 3,
          "sourceTag": "JU D 20-21 SET C",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "৫১১।",
            "steps": [
              "Ans : নাই. (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি IQ/সংখ্যার প্যাটার্ন সিরিজ (পার্থক্য ৬, ২৪, ৯৬, ৩৮৪; তাই ১২৭ + ৩৮৪ = ৫১১); চর্চার মূল ব্যাখ্যায় 'Ans : নাই.' ও ছবির লিংক অপরিবর্তিত রাখা হয়েছে।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q5",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "$\\frac{1}{3.4}+\\frac{1}{4.5}+\\frac{1}{5.6}+...........n$ তম পদ পর্যন্ত=?",
          "options": [
            "$\\frac{n+1}{3\\left(n+2\\right)}$",
            "$\\frac{n}{3\\left(n+3\\right)}$",
            "$\\frac{n}{2\\left(n+3\\right)}$",
            "$\\frac{n+2}{3\\left(n+3\\right)}$"
          ],
          "correctIndex": 1,
          "sourceTag": "CUET 12-13, DU A 14-15, RU C 14-15",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "$\\frac{n}{3\\left(n+3\\right)}$।",
            "steps": [
              "টেলিস্কোপিং ধারা: 1/3 - 1/(n+3) = n/(3(n+3))।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q6",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "1-1+1-1+1-1+ .... n সংখ্যক পদ পর্যন্ত যোগফল হবে:-",
          "options": [
            "$[1-(-1)^{n}]$",
            "0",
            "1",
            "$1/2 [ 1-(-1)^{n}]$"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 17-18",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "$1/2 [ 1-(-1)^{n}]$।",
            "steps": [
              "S_n = (1 - (-1)^n)/2।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q7",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "$1 + \\frac{1}{5} + \\frac{1}{5^{2}} + \\frac{1}{5^{3}} + \\ldots \\ldots$ ধারাটির সমষ্টি কত?",
          "options": [
            "$\\frac{5}{2}$",
            "$\\frac{4}{5}$",
            "$\\frac{5}{3}$",
            "$\\frac{5}{4}$"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 16-17",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "$\\frac{5}{4}$।",
            "steps": [
              "S = 1/(1 - 1/5) = 5/4।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q8",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "১, ১, ২, ৬, ২৪,.......... ধারার পরবর্তী সংখ্যা টি কত?",
          "options": [
            "৪৮",
            "৭২",
            "৯৬",
            "১২০"
          ],
          "correctIndex": 3,
          "sourceTag": "JU D 17-18 SET-1",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "১২০।",
            "steps": [
              "0!=1, 1!=1, 2!=2, 3!=6, 4!=24, 5!=120। (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি ফ্যাক্টোরিয়ালভিত্তিক IQ সিরিজ, দ্বিপদী বিস্তৃতির নয়; তবে উত্তর ১২০ সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q9",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "$-\\frac{1}{2}-\\frac{1}{2.2^2}-\\frac{1}{3.2^3}-\\frac{1}{4.2^4}.............$ ধারাটির সমষ্টি-",
          "options": [
            "$-2\\ln2$",
            "$-\\ln2$",
            "$-2\\ e$",
            "$-e$"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 13-14",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "$-\\ln2$।",
            "steps": [
              "ln(1 - 1/2) = ln(1/2) = -ln 2। (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি লগারিদমিক ধারা (ln(1-x)), দ্বিপদী বিস্তৃতির নয়; তবে উত্তর -ln 2 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q10",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "$2.3+3.5+4.7+5.9+......$ ধারার $19$ তম পদের মান কত?",
          "options": [
            "780",
            "821",
            "1030",
            "1227"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 15-16, SUST A 06-07",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "780।",
            "steps": [
              "n তম পদ = (n+1)(2n+1), সুতরাং 19 তম পদ = 20 × 39 = 780।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q11",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "4, 6, 9, 6, 14, 6,...... ধারার পরবর্তী সংখ্যা কত?",
          "options": [
            "6",
            "12",
            "19",
            "21"
          ],
          "correctIndex": 2,
          "sourceTag": "JU D 17-18 SET 3",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "19।",
            "steps": [
              "বিজোড় অবস্থানের পদগুলো 4, 9, 14 (প্রতিবার +5), তাই পরবর্তী সংখ্যা 19। (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি পর্যায়ক্রমিক IQ সিরিজ, দ্বিপদী বিস্তৃতির নয়; তবে উত্তর 19 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q12",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "১০, ১২, ১৬, ২২, ৩০ ধারার পরবর্তী সংখ্যাটি কত হবে?",
          "options": [
            "৩১",
            "৩৫",
            "৪০",
            "৪৫"
          ],
          "correctIndex": 2,
          "sourceTag": "JU D 16-17 SET 1",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "৪০।",
            "steps": [
              "(শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি IQ/সংখ্যার প্যাটার্ন সিরিজ (পার্থক্য ২, ৪, ৬, ৮, ১০; তাই ৩০ + ১০ = ৪০); মূল ছবির লিংক অপরিবর্তিত রাখা হয়েছে।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q13",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "৩১, ২৫, ১৯, ১৩ ধারাটির পরবর্তী সংখ্যাটি কী হবে?",
          "options": [
            "১৪",
            "৭",
            "১৯",
            "২৩"
          ],
          "correctIndex": 1,
          "sourceTag": "JU D 16-17 SET 3",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "৭।",
            "steps": [
              "13 - 6 = 7। (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি সমান্তর/IQ সিরিজ, দ্বিপদী বিস্তৃতির নয়; তবে উত্তর ৭ সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q14",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "$\\frac{1}{2}+\\frac{1}{3^2}+\\frac{1}{2^3}+\\frac{1}{3^4}+\\frac{1}{2^5}+\\frac{1}{3^6}+.........$ ধারার সমষ্টি হবে-",
          "options": [
            "$\\frac{24}{9}$",
            "$\\frac{19}{24}$",
            "$\\frac{5}{24}$",
            "$\\frac{5}{19}$"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 12-13",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "$\\frac{19}{24}$।",
            "steps": [
              "(1/2)/(1 - 1/4) + (1/9)/(1 - 1/9) = 2/3 + 1/8 = 19/24।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q15",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "0.9 + 0.81 + 0.729 + ...... অসীম ধারাটির সমষ্টি কত?",
          "options": [
            "9.000",
            "9.990",
            "8.990",
            "8.999"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 13-14",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "9.000।",
            "steps": [
              "S = 0.9/(1 - 0.9) = 9।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q16",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "৫,৭,১১,১৯........ ধারাটির পরবর্তী সংখ্যা কত?",
          "options": [
            "30",
            "26",
            "35",
            "42"
          ],
          "correctIndex": 2,
          "sourceTag": "JU D 14-15 SET 1",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "35।",
            "steps": [
              "পার্থক্যগুলো 2, 4, 8, 16; তাই পরবর্তী সংখ্যা = 19 + 16 = 35। (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি IQ/সংখ্যার প্যাটার্ন সিরিজ, দ্বিপদী বিস্তৃতির নয়; তবে উত্তর 35 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q17",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "$1/2 + 1/2^{2} + 1/2^{3} + ..........$ ধারাটির যোগফল কত?",
          "options": [
            "1",
            "3/2",
            "4/5",
            "5/4"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 11-12",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "1।",
            "steps": [
              "S = (1/2)/(1 - 1/2) = 1।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q18",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "5, 20, 6, 24, 7, 28, ....... ধারাটির পরবর্তী সংখ্যা কত?",
          "options": [
            "6",
            "10",
            "8",
            "32"
          ],
          "correctIndex": 2,
          "sourceTag": "JU D 14-15 SET 3",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "8।",
            "steps": [
              "বিজোড় অবস্থানের পদ 5, 6, 7, 8। (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি পর্যায়ক্রমিক IQ সিরিজ, দ্বিপদী বিস্তৃতির নয়; তবে উত্তর 8 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q19",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "জ্যামিতিক ক্রম বিশিষ্ট পদসমূহের যোগফল বের কর, যেখানে $a_{1}= 64$, $a_{n}= -2$ এবং $r = -1/2$",
          "options": [
            "66",
            "54",
            "42",
            "45"
          ],
          "correctIndex": 2,
          "sourceTag": "RU H 12-13",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "42।",
            "steps": [
              "n=6, S_6 = 64 · (1 - (-1/2)^6)/(1 - (-1/2)) = 42।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q20",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "$\\sum_{k=2}^{30}\\left(\\frac{1}{k}-\\frac{1}{k+1}\\right)$ এর মান কত?",
          "options": [
            "1/31",
            "0.907",
            "29/62",
            "1/2"
          ],
          "correctIndex": 2,
          "sourceTag": "RU H 12-13",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "29/62।",
            "steps": [
              "1/2 - 1/31 = 29/62।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q21",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "1.4 + 3.7 + 5.10 + ..... ধারাটির 10 তম পদ পর্যন্ত যোগফল-",
          "options": [
            "2200",
            "2150",
            "2230",
            "2245"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 11-12 SET 1, JU A 11-12 SET 4",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "2245।",
            "steps": [
              "S_n = (1/2)n(4n^2 + 5n - 1) ⇒ S_10 = 2245।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q22",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "3 + 33 + 333 + ...... ধারাটির 8- তম পদ পর্যন্ত যোগফল-",
          "options": [
            "37037034",
            "37037098",
            "37037064",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 11-12 SET 4",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "37037034।",
            "steps": [
              "(10 × 3 / 81)(10^8 - 1) - (3 × 8)/9 = 37037034।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q23",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "$2^3+3^3+4^3+\\cdots+10^3=?$",
          "options": [
            "3024",
            "3020",
            "3025",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 10-11 SET 5",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "3024।",
            "steps": [
              "55^2 - 1 = 3025 - 1 = 3024।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t8:q24",
          "typeId": 40508,
          "formulaIndex": 0,
          "formulaLabel": "ধারা",
          "prompt": "$\\frac{2 + 3}{3 !} + \\frac{4 + 3}{5 !} + \\frac{6 + 3}{7 !} + \\frac{8 + 3}{9 !} + \\ldots \\ldots \\ldots$ ধারাটির যোগফল কোনটি?",
          "options": [
            "$\\frac{1}{2} \\left ( 3 e^{2} - 7 \\right )$",
            "$\\frac{1}{4 e} \\left ( 5 e^{2} - 7 e + 11 \\right )$",
            "$\\frac{1}{2e} \\left ( 3e^{2} - 6 e -1\\right )$",
            "$\\left ( e^{2} - 7 e + 1 \\right )$"
          ],
          "correctIndex": 2,
          "sourceTag": "KUET 14-15",
          "explanation": {
            "formulaUsed": "ধারা",
            "whyThisValue": "$\\frac{1}{2e} \\left ( 3e^{2} - 6 e -1\\right )$।",
            "steps": [
              "S = 3e/2 - 1/(2e) - 3 = (1/(2e))(3e^2 - 6e - 1)। (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি সূচকীয় ধারা (e-এর বিস্তৃতি), দ্বিপদী বিস্তৃতির নয়; SymPy যাচাইয়ে উত্তর (1/(2e))(3e^2 - 6e - 1) সঠিক।)",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 10,
      "typeKey": "p2-ch05-binomial:t10",
      "mappedTypeId": 40510,
      "title": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
      "questions": [
        {
          "signature": "fullmd:math:p2-ch05-binomial:t10:q1",
          "typeId": 40510,
          "formulaIndex": 0,
          "formulaLabel": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
          "prompt": "1+1/3+(1/3)^2+(1/3)^3+....... অসীম পর্যন্ত এর মান?",
          "options": [
            "2/3",
            "3/2",
            "1/3",
            "1/2"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 17-18, অসীম স্যার",
          "explanation": {
            "formulaUsed": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
            "whyThisValue": "3/2।",
            "steps": [
              "S = 1/(1 - 1/3) = 3/2।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t10:q2",
          "typeId": 40510,
          "formulaIndex": 0,
          "formulaLabel": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
          "prompt": "23 × 1005 + 24 × 1005 + 26 × 1005 + 27 × 1005 = কত?",
          "options": [
            "1004",
            "1005",
            "1006",
            "1007"
          ],
          "correctIndex": 2,
          "sourceTag": "JU D 20-21 SET-A",
          "explanation": {
            "formulaUsed": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
            "whyThisValue": "1006।",
            "steps": [
              "100^5 (23+24+26+27) = 100^5 × 100 = 100^6। (শুদ্ধি নোট: প্রশ্নে 1005 লেখা আছে, যা আসলে 100^5 হওয়ার কথা এবং অপশনগুলো যথাক্রমে 100^4, 100^5, 100^6, 100^7। এছাড়া এটি সাধারণ উৎপাদকের প্রশ্ন (অফ-টাইপ); সঠিক মান 100^6।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t10:q3",
          "typeId": 40510,
          "formulaIndex": 0,
          "formulaLabel": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
          "prompt": "$\\frac{1}{2}-\\frac{1}{3}+\\frac{1}{4}-\\frac{1}{9}+\\frac{1}{8}-\\frac{1}{27}.................=?$",
          "options": [
            "0.5",
            "1.0",
            "1.5",
            "2.0"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 11-12, SUST A 10-11, অসীম স্যার",
          "explanation": {
            "formulaUsed": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
            "whyThisValue": "0.5।",
            "steps": [
              "(1/2)/(1 - 1/2) - (1/3)/(1 - 1/3) = 1 - 1/2 = 0.5।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t10:q4",
          "typeId": 40510,
          "formulaIndex": 0,
          "formulaLabel": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
          "prompt": "5√5 এর √5%= ?",
          "options": [
            "0.05",
            "0.25",
            "0.5",
            "2.5"
          ],
          "correctIndex": 1,
          "sourceTag": "RU H 17-18",
          "explanation": {
            "formulaUsed": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
            "whyThisValue": "0.25।",
            "steps": [
              "5√5 × (√5 / 100) = 25/100 = 0.25। (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি শতকরা/পাটিগণিতের প্রশ্ন, অসীম ধারা বা দ্বিপদী বিস্তৃতির নয়; তবে উত্তর 0.25 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t10:q5",
          "typeId": 40510,
          "formulaIndex": 0,
          "formulaLabel": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
          "prompt": "$1.2+2.3+3.4+.......$ধারাটির n তম পদ পর্যন্ত যোগফল-",
          "options": [
            "1/2n(n+2)(2n+3)",
            "1/3n(n+1)(n+2)",
            "1/2n(n+1)(2n+1)",
            "1/2n(n+1)(3n+1)"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 09-10, DU A 04-05",
          "explanation": {
            "formulaUsed": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
            "whyThisValue": "1/3n(n+1)(n+2)।",
            "steps": [
              "S_n = Σ(k=1 থেকে n) k(k+1) = (1/3)n(n+1)(n+2)।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t10:q6",
          "typeId": 40510,
          "formulaIndex": 0,
          "formulaLabel": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
          "prompt": "0.3+0.003+0.00003+......ধারাটির যোগফল-",
          "options": [
            "10/33",
            "1/3",
            "1/33",
            "33/100"
          ],
          "correctIndex": 0,
          "sourceTag": "NSTU C 18-19",
          "explanation": {
            "formulaUsed": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
            "whyThisValue": "10/33।",
            "steps": [
              "S = 0.3/(1 - 0.01) = 0.3/0.99 = 10/33।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t10:q7",
          "typeId": 40510,
          "formulaIndex": 0,
          "formulaLabel": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
          "prompt": "একটি গুণোত্তর প্রগমনের চতুর্থ পদ 9 এবং নবম পদ 2187 হলে, সাধারণ অনুপাত কত ?",
          "options": [
            "7",
            "9",
            "3",
            "27"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 03-04",
          "explanation": {
            "formulaUsed": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
            "whyThisValue": "3।",
            "steps": [
              "(ar^8)/(ar^3) = 2187/9 = 243 = 3^5 ⇒ r = 3। (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি গুণোত্তর প্রগমনের (GP) প্রশ্ন, অসীম ধারা বা দ্বিপদী বিস্তৃতির নয়; তবে উত্তর 3 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t10:q8",
          "typeId": 40510,
          "formulaIndex": 0,
          "formulaLabel": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
          "prompt": "অসীম ধারা $0.6+0.06+0.006.......$এর যোগফল কত?",
          "options": [
            "1/2",
            "2/3",
            "1/3",
            "1/6"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 01-02",
          "explanation": {
            "formulaUsed": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
            "whyThisValue": "2/3।",
            "steps": [
              "S = 0.6/(1 - 0.1) = 2/3।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t10:q9",
          "typeId": 40510,
          "formulaIndex": 0,
          "formulaLabel": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
          "prompt": "$\\frac{1}{2}+\\left(-\\frac{1}{4}\\right)+\\frac{1}{8}+\\left(-\\frac{1}{16}\\right)+\\ldots \\ldots$. ধারার অসীম পর্যন্ত মান কত?",
          "options": [
            "1/4",
            "1/3",
            "1/2",
            "1/8"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 00-01",
          "explanation": {
            "formulaUsed": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
            "whyThisValue": "1/3।",
            "steps": [
              "S_∞ = (1/2)/(1 - (-1/2)) = 1/3।"
            ]
          }
        },
        {
          "signature": "fullmd:math:p2-ch05-binomial:t10:q10",
          "typeId": 40510,
          "formulaIndex": 0,
          "formulaLabel": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
          "prompt": "1 থেকে 9 পর্যন্ত স্বাভাবিক সংখ্যাগুলোর ঘনের সমষ্টি কত?",
          "options": [
            "1600",
            "2025",
            "2500",
            "1225"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 00-01",
          "explanation": {
            "formulaUsed": "অসীম ধারা, অভিসৃতি এবং আংশিক ভগ্নাংশ সংক্রান্ত বিস্তৃতি",
            "whyThisValue": "2025।",
            "steps": [
              "(9 × 10 / 2)^2 = 45^2 = 2025। (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি স্বাভাবিক সংখ্যার ঘনের সমষ্টির প্রশ্ন, অসীম ধারা বা দ্বিপদী বিস্তৃতির নয়; তবে উত্তর 2025 সঠিক।)"
            ]
          }
        }
      ]
    }
  ]
};
