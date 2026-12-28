import type { FullBankChapterData } from '../../physics/fullBank/types';

export const FULL_BANK_M2_CH07_INVERSE_TRIG: FullBankChapterData = {
  "subject": "math",
  "paper": 2,
  "chapterNumber": 7,
  "chapterId": "ch07-inverse-trig",
  "chapterNameBn": "বিপরীত ত্রিকোণমিতিক ফাংশন ও ত্রিকোণমিতিক সমীকরণ",
  "sourceKind": "full-md",
  "totalMcqCount": 113,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "ch07-inverse-trig:t1",
      "mappedTypeId": 40701,
      "title": "ডোমেন রেঞ্জ ও গ্রাফ সংক্রান্ত",
      "questions": [
        {
          "signature": "fullmd:math:ch07-inverse-trig:t1:q1",
          "typeId": 40701,
          "formulaIndex": 0,
          "formulaLabel": "ডোমেন রেঞ্জ ও গ্রাফ সংক্রান্ত",
          "prompt": "sin 2θ - cos 2θ এর সর্বনিম্ন মান কত?",
          "options": [
            "$-1$",
            "$-2$",
            "$-\\sqrt{2}$",
            "$-\\sqrt{3}$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 2024-25 Set 13",
          "explanation": {
            "formulaUsed": "ডোমেন রেঞ্জ ও গ্রাফ সংক্রান্ত",
            "whyThisValue": "$-\\sqrt{2}$।",
            "steps": [
              "আমরা জানি, a sinθ + b cosθ এর সর্বনিম্ন মান হলো -√(a^2+b^2)। এখানে a=1 এবং b=-1। সুতরাং, sin 2θ - cos 2θ এর সর্বনিম্ন মান হবে: -√(1^2+(-1)^2) = -√(1+1) = -√2। এই কারণে সঠিক উত্তরটি হলো (C) -√2।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t1:q2",
          "typeId": 40701,
          "formulaIndex": 0,
          "formulaLabel": "ডোমেন রেঞ্জ ও গ্রাফ সংক্রান্ত",
          "prompt": "sin^(-1)x এর ডোমেন কোনটি?",
          "options": [
            "$(-1, 1)$",
            "$\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$",
            "$\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$",
            "$[-1, 1]$"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 23-24 SET-M",
          "explanation": {
            "formulaUsed": "ডোমেন রেঞ্জ ও গ্রাফ সংক্রান্ত",
            "whyThisValue": "$[-1, 1]$।",
            "steps": [
              "sin^(-1)x ফাংশনের ডোমেন হলো [-1, 1]। একটি বিপরীত ত্রিকোণমিতিক ফাংশন y = sin^(-1)x সংজ্ঞায়িত হয় যখন x এর মান -1 এবং 1 এর মধ্যে থাকে, অর্থাৎ -1 ≤ x ≤ 1। তাই sin^(-1)x এর ডোমেন হলো [-1, 1]।",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "ch07-inverse-trig:t2",
      "mappedTypeId": 40702,
      "title": "মান নির্ণয় সংক্রান্ত",
      "questions": [
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q1",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "3 sin^(-1)x = 2 sin^(-1)y সমীকরণে x = √3/2 হলে y এর মান কত?",
          "options": [
            "$0$",
            "$\\frac{\\sqrt{3}}{2}$",
            "$\\frac{1}{2}$",
            "$1$"
          ],
          "correctIndex": 3,
          "sourceTag": "KhU B 25-26",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$1$।",
            "steps": [
              "প্রদত্ত সমীকরণটি হলো 3 sin^(-1)x = 2 sin^(-1)y। এখানে x = √3/2। x এর মান সমীকরণে বসিয়ে: 3 sin^(-1)(√3/2) = 2 sin^(-1)y। আমরা জানি sin^(-1)(√3/2) = π/3। সুতরাং 3(π/3) = 2 sin^(-1)y ⇒ π = 2 sin^(-1)y ⇒ sin^(-1)y = π/2 ⇒ y = sin(π/2) = 1।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q2",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "যদি sin^(-1)x + sin^(-1)y = 2π/3 এবং cos^(-1)x - cos^(-1)y = π/3 হয়, তবে x^2 + y^2 এর মান হবে-",
          "options": [
            "$1$",
            "$0$",
            "$2$",
            "$\\frac{5}{4}$"
          ],
          "correctIndex": 3,
          "sourceTag": "GST A 25-26",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{5}{4}$।",
            "steps": [
              "দেওয়া আছে sin^(-1)x + sin^(-1)y = 2π/3 ...(1) এবং cos^(-1)x - cos^(-1)y = π/3 ...(2)। আমরা জানি sin^(-1)x + cos^(-1)x = π/2। (2) থেকে পাই (π/2 - sin^(-1)x) - (π/2 - sin^(-1)y) = π/3 ⇒ sin^(-1)y - sin^(-1)x = π/3 ...(3)। (1) ও (3) যোগ করে 2 sin^(-1)y = π ⇒ sin^(-1)y = π/2 ⇒ y = 1। (1) থেকে sin^(-1)x = 2π/3 - π/2 = π/6 ⇒ x = 1/2। অতএব x^2 + y^2 = (1/2)^2 + 1^2 = 1/4 + 1 = 5/4।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q3",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "sin(π/2 - cos^(-1)x) = কত?",
          "options": [
            "$\\sin x$",
            "$x$",
            "$1 - x$",
            "$1 + x$"
          ],
          "correctIndex": 1,
          "sourceTag": "DIN.B 22, JU 25-26 (A Unit-Set M)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$x$।",
            "steps": [
              "সঠিক উত্তর: (B) x। প্রদত্ত রাশিটি হলো sin(π/2 - cos^(-1)x)। আমরা জানি sin(π/2 - θ) = cos θ। এখানে θ = cos^(-1)x। সুতরাং sin(π/2 - cos^(-1)x) = cos(cos^(-1)x) = x।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q4",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "sin(3 sin^(-1)x) এর মান কত?",
          "options": [
            "3x-x3",
            "3x - 4x3",
            "4x3 -3x",
            "3x -4x2"
          ],
          "correctIndex": 1,
          "sourceTag": "JnU A 25-26",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "3x - 4x3।",
            "steps": [
              "ধরি sin^(-1)x = θ ⇒ x = sin θ। প্রদত্ত রাশিটি দাঁড়ায় sin(3θ) = 3 sin θ - 4 sin^3 θ = 3x - 4x^3। (শুদ্ধি নোট: মূল প্রশ্নে সুপ্ত সুপারস্ক্রিপ্ট সমতুল্য: sin(3 sin^(-1)x) = 3x - 4x^3, বৈধ সীমা x ∈ [-1, 1] এবং মুখ্য শাখার জন্য |x| ≤ 1/2।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q5",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "cos^2(sin^(-1)(3/5)) = ?",
          "options": [
            "16/25",
            "4/5",
            "9/25",
            "4/25"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 25-26 (Shift-1), RU C 25-26 (Group-1)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "16/25।",
            "steps": [
              "ধরি sin^(-1)(3/5) = θ ⇒ sin θ = 3/5। সমকোণী ত্রিভুজে লম্ব = 3, অতিভুজ = 5 হলে ভূমি = √(5^2 - 3^2) = 4। সুতরাং cos θ = 4/5 ⇒ cos^2 θ = 16/25।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q6",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "θ = sin^(-1)(3/5) হলে, (1 - tan^2 θ)/(1 + tan^2 θ) = ?",
          "options": [
            "$\\frac{7}{25}$",
            "$\\frac{7}{16}$",
            "$\\frac{41}{25}$",
            "$\\frac{41}{16}$"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 25-26",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{7}{25}$।",
            "steps": [
              "এখানে θ = sin^(-1)(3/5) ⇒ sin θ = 3/5 ∴ tan θ = 3/4 ∴ (1 - tan^2 θ)/(1 + tan^2 θ) = (1 - 9/16)/(1 + 9/16) = (7/16)/(25/16) = 7/25।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q7",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "cot(tan^(-1)(a/b)) + tan(cot^(-1)(a/b)) এর মান কত?",
          "options": [
            "$\\frac{b}{a}$",
            "$\\frac{a}{b}$",
            "$\\frac{2b}{a}$",
            "$\\frac{2a}{b}$"
          ],
          "correctIndex": 2,
          "sourceTag": "BUP FST 24-25",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{2b}{a}$।",
            "steps": [
              "cot(tan^(-1)(a/b)) + tan(cot^(-1)(a/b)) = cot(cot^(-1)(b/a)) + tan(tan^(-1)(b/a)) = b/a + b/a = 2b/a।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q8",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "tan^(-1)1 + tan^(-1)2 + tan^(-1)3 এর মান কত?",
          "options": [
            "0",
            "$\\pi$",
            "2 $\\pi$",
            "$\\pi$ /2"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 25-26 (Shift-2)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\pi$।",
            "steps": [
              "সঠিক উত্তর: (খ) π। যেহেতু 2 × 3 = 6 > 1, তাই tan^(-1)2 + tan^(-1)3 = π + tan^(-1)((2+3)/(1-6)) = π + tan^(-1)(-1) = π - tan^(-1)1। অতএব tan^(-1)1 + (π - tan^(-1)1) = π। (শুদ্ধি নোট: যেহেতু 2·3 = 6 > 1, তাই tan^(-1)2 + tan^(-1)3 = π + tan^(-1)(-1) = 3π/4, এবং যোগফল = π/4 + 3π/4 = π।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q9",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "sin^(-1)x + sin^(-1)y = π/2 হলে নিচের কোনটি সঠিক?",
          "options": [
            "$x^2 + y^2 = 1$",
            "$x^2 - y^2 = 1$",
            "$x + y = 1$",
            "$x - y = 1$"
          ],
          "correctIndex": 0,
          "sourceTag": "Jnu A 24-25(Shift-2)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$x^2 + y^2 = 1$।",
            "steps": [
              "sin^(-1)x = π/2 - sin^(-1)y ⇒ x = sin(π/2 - sin^(-1)y) = cos(sin^(-1)y) = √(1 - y^2)। উভয় পাশে বর্গ করে পাই x^2 = 1 - y^2 ⇒ x^2 + y^2 = 1।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q10",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "cos(π/2 + cos^(-1)x) এর মান -",
          "options": [
            "$-x$",
            "$-\\sqrt{\\left(1-x^{2}\\right)}$",
            "x",
            "$\\sqrt{\\left(1-x^{2}\\right)}$"
          ],
          "correctIndex": 1,
          "sourceTag": "GST A 24-25",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$-\\sqrt{\\left(1-x^{2}\\right)}$।",
            "steps": [
              "cos(π/2 + cos^(-1)x) = -sin(cos^(-1)x) = -sin(sin^(-1)√(1 - x^2)) = -√(1 - x^2)।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q11",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "tan(sin^(-1)√(1 - x^2)) = sin(cos^(-1)(1/√5)) হলে x এর মান -",
          "options": [
            "$\\pm \\sqrt{5} / 3$",
            "$\\sqrt{5} / 3$",
            "$-\\sqrt{5} / 3$",
            "$5 / 3$"
          ],
          "correctIndex": 0,
          "sourceTag": "GST A 24-25",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\pm \\sqrt{5} / 3$।",
            "steps": [
              "tan(sin^(-1)√(1-x^2)) = sin(sin^(-1)(2/√5)) = 2/√5 ⇒ sin^(-1)√(1-x^2) = tan^(-1)(2/√5) = sin^(-1)(2/3) ⇒ √(1-x^2) = 2/3 ⇒ 1 - x^2 = 4/9 ∴ x = ±√5/3। (শুদ্ধি নোট: মূল সমীকরণ যাচাই করলে x = ±√5/3 উভয়েরই ক্ষেত্রে √(1-x^2)/|x| = 2/√5 সত্য হয়।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q12",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "cot θ = 1/2 হলে cot(tan^(-1)(sec(sin^(-1)(cot θ)))) এর মান কোনটি?",
          "options": [
            "$\\frac{1}{2}$",
            "$\\frac{2}{\\sqrt{3}}$",
            "$\\frac{\\sqrt{3}}{2}$",
            "2"
          ],
          "correctIndex": 2,
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{\\sqrt{3}}{2}$।",
            "steps": [
              "cot θ = 1/2 ⇒ sin^(-1)(cot θ) = sin^(-1)(1/2) = π/6; sec(π/6) = 2/√3; cot(tan^(-1)(2/√3)) = √3/2।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q13",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "sin^(-1)(cos(tan^(-1)(cot x))) = ?",
          "options": [
            "$\\frac{x^2}{\\sqrt{1-x^2}}$",
            "$x$",
            "$\\frac{1}{1+x^2}$",
            "$\\frac{\\sqrt{x^2-1}}{x}$"
          ],
          "correctIndex": 1,
          "sourceTag": "BUP FST 23-24",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$x$।",
            "steps": [
              "sin^(-1)(cos(tan^(-1)(tan(π/2 - x)))) = sin^(-1)(cos(π/2 - x)) = sin^(-1)(sin x) = x।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q14",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "tan(sin^(-1)(1/2)) এর মান কত?",
          "options": [
            "$\\sqrt{3}$",
            "$\\frac{1}{\\sqrt{3}}$",
            "$-\\sqrt{3}$",
            "1"
          ],
          "correctIndex": 1,
          "sourceTag": "Jnu A 24-25 (Shift-3)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{1}{\\sqrt{3}}$।",
            "steps": [
              "ধরি θ = sin^(-1)(1/2) ⇒ sin θ = 1/2। লম্ব = 1, অতিভুজ = 2 হলে ভূমি = √(2^2 - 1^2) = √3। সুতরাং tan θ = 1/√3।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q15",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "যদি sec θ = -2 এবং π/2 < θ < π হয়, তবে θ এর মান কত?",
          "options": [
            "$-\\frac{2\\pi}{3}$",
            "$\\frac{2\\pi}{3}$",
            "$-\\pi$",
            "$\\pi$"
          ],
          "correctIndex": 1,
          "sourceTag": "RB 22, JU 25-26 (A Unit-Set Q)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{2\\pi}{3}$।",
            "steps": [
              "sec θ = -2 হলে cos θ = -1/2। দ্বিতীয় চতুর্ভাগে (π/2 < θ < π) cos θ = -1/2 হয় যখন θ = π - π/3 = 2π/3। সঠিক উত্তর: (B) 2π/3।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q16",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "sec^(-1)x = cosec^(-1)y হলে, নিচের কোনটি সত্য?",
          "options": [
            "$x^2 + y^2 = 1$",
            "$\\frac{1}{x^2} + \\frac{1}{y^2} = 1$",
            "$\\frac{1}{x} + \\frac{1}{y} = \\frac{\\pi}{2}$",
            "$x + y = \\frac{\\pi}{2}$"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 24-25",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{1}{x^2} + \\frac{1}{y^2} = 1$।",
            "steps": [
              "ধরি sec^(-1)x = cosec^(-1)y = θ ⇒ cos θ = 1/x এবং sin θ = 1/y। যেহেতু sin^2 θ + cos^2 θ = 1, তাই 1/x^2 + 1/y^2 = 1।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q17",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "tan^(-1)(1/2) + tan^(-1)(1/3) এর মান কত?",
          "options": [
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{2}$",
            "$\\frac{\\pi}{3}$",
            "$\\frac{2\\pi}{3}$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 24-25 SET-2",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{\\pi}{4}$।",
            "steps": [
              "tan^(-1)(1/2) + tan^(-1)(1/3) = tan^(-1)((1/2 + 1/3)/(1 - 1/6)) = tan^(-1)((5/6)/(5/6)) = tan^(-1)1 = π/4।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q18",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "sin(tan^(-1)(1/2) + cot^(-1)3) এর মান কোনটি?",
          "options": [
            "$\\frac{1}{\\sqrt{3}}$",
            "$\\frac{2}{\\sqrt{3}}$",
            "$\\frac{2}{\\sqrt{2}}$",
            "$\\frac{1}{\\sqrt{2}}$"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 23-24, JU A 23-24 SET-Q, JU A 22-23 SET-P",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{1}{\\sqrt{2}}$।",
            "steps": [
              "cot^(-1)3 = tan^(-1)(1/3)। সুতরাং tan^(-1)(1/2) + tan^(-1)(1/3) = tan^(-1)((5/6)/(5/6)) = tan^(-1)1 = π/4। অতএব sin(π/4) = 1/√2।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q19",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "θ = cos^(-1)(4/5) হলে (1 - tan^2 θ)/(1 + tan^2 θ) = ?",
          "options": [
            "$\\frac{16}{25}$",
            "$\\frac{9}{25}$",
            "$\\frac{8}{25}$",
            "$\\frac{7}{25}$"
          ],
          "correctIndex": 3,
          "sourceTag": "GST A 23-24",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{7}{25}$।",
            "steps": [
              "θ = cos^(-1)(4/5) ⇒ cos θ = 4/5 ⇒ tan θ = 3/4 ∴ (1 - tan^2 θ)/(1 + tan^2 θ) = (1 - 9/16)/(1 + 9/16) = 7/25।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q20",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "2 tan^(-1)(1/3) + tan^(-1)(1/7) = ?",
          "options": [
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{2}$",
            "1",
            "0"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 23-24",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{\\pi}{4}$।",
            "steps": [
              "2 tan^(-1)(1/3) + tan^(-1)(1/7) = tan^(-1)((2/3)/(8/9)) + tan^(-1)(1/7) = tan^(-1)(3/4) + tan^(-1)(1/7) = tan^(-1)((3/4 + 1/7)/(1 - 3/28)) = tan^(-1)(25/25) = tan^(-1)1 = π/4।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q21",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "tan^(-1)6 + tan^(-1)(7/5) এর মান কত?",
          "options": [
            "$\\frac{\\pi}{2}$",
            "$\\frac{3\\pi}{2}$",
            "$\\frac{3\\pi}{4}$",
            "$\\frac{\\pi}{3}$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 24-25 [Set : 4], JU A 24-25 [SET:4]",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{3\\pi}{4}$।",
            "steps": [
              "tan^(-1)6 + tan^(-1)(7/5) = π + tan^(-1)((6 + 7/5)/(1 - 42/5)) = π + tan^(-1)(-1) = 3π/4।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q22",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "cos(tan^(-1)(cot(sin^(-1)x))) = ?",
          "options": [
            "x",
            "2x",
            "$\\frac{x}{2}$",
            "3x"
          ],
          "correctIndex": 0,
          "sourceTag": "BUP FST 21-22",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "x।",
            "steps": [
              "cos(tan^(-1)(cot(sin^(-1)x))) = cos(tan^(-1)(tan(π/2 - sin^(-1)x))) = cos(π/2 - sin^(-1)x) = sin(sin^(-1)x) = x।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q23",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "sin[π/3 - sin^(-1)(-1/2)] = ?",
          "options": [
            "1",
            "$\\frac{1}{2}$",
            "$\\frac{1}{3}$",
            "-1"
          ],
          "correctIndex": 0,
          "sourceTag": "GST A 23-24",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "1।",
            "steps": [
              "sin[π/3 - sin^(-1)(-1/2)] = sin[π/3 + π/6] = sin(π/2) = 1।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q24",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "sin^(-1)(4/5) + cos^(-1)(2/√5) এর মান নির্ণয় কর।",
          "options": [
            "$\\tan^{-1}\\frac{4}{3}$",
            "$\\tan^{-1}\\frac{1}{2}$",
            "$\\tan^{-1}\\frac{11}{2}$",
            "$\\tan^{-1}\\frac{2}{11}$"
          ],
          "correctIndex": 2,
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\tan^{-1}\\frac{11}{2}$।",
            "steps": [
              "sin^(-1)(4/5) + cos^(-1)(2/√5) = tan^(-1)(4/3) + tan^(-1)(1/2) = tan^(-1)((4/3 + 1/2)/(1 - 4/3 · 1/2)) = tan^(-1)(11/2)।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q25",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "tan^(-1)(2/3) + cos^(-1)(2/√13) = ?",
          "options": [
            "$\\frac{\\pi}{3}$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{2}$",
            "$\\pi$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{\\pi}{2}$।",
            "steps": [
              "ধরি A = tan^(-1)(2/3) ⇒ tan A = 2/3 এবং B = cos^(-1)(2/√13) ⇒ cos B = 2/√13 ⇒ sin B = 3/√13 ⇒ tan B = 3/2। সুতরাং tan A = cot B ⇒ A + B = π/2।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q26",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "sin^(-1)x + cos^(-1)x এর মান কত?",
          "options": [
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{3}$",
            "$\\frac{2\\pi}{5}$",
            "$\\frac{\\pi}{2}$"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 24-25 [Set : 6]",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{\\pi}{2}$।",
            "steps": [
              "আমরা জানি sin^(-1)x + cos^(-1)x = π/2।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q27",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "tan θ + cot θ = 2 cosec θ, 0 ≤ θ < π/2 হলে, θ-এর মান কত?",
          "options": [
            "$\\frac{\\pi}{4}$",
            "$\\frac{5\\pi}{3}$",
            "$\\frac{\\pi}{6}$",
            "$\\frac{\\pi}{3}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{\\pi}{3}$।",
            "steps": [
              "sin θ/cos θ + cos θ/sin θ = 2/sin θ ⇒ 1/(sin θ cos θ) = 2/sin θ ⇒ cos θ = 1/2। যেহেতু 0 ≤ θ < π/2, অতএব θ = π/3।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q28",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "যদি tan(sin^(-1)√(1-x^2)) = sin(cos^(-1)(1/√5)) হয় তাহলে x = ?",
          "options": [
            "$\\pm\\frac{\\sqrt{5}}{3}$",
            "$\\frac{\\sqrt{5}}{3}$",
            "$-\\frac{\\sqrt{5}}{3}$",
            "$5/3$"
          ],
          "correctIndex": 0,
          "sourceTag": "GST A 22-23",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\pm\\frac{\\sqrt{5}}{3}$।",
            "steps": [
              "tan(tan^(-1)(√(1-x^2)/x)) = sin(sin^(-1)(2/√5)) ⇒ √(1-x^2)/x = 2/√5 ⇒ (1-x^2)/x^2 = 4/5 ⇒ 9x^2 = 5 ⇒ x = ±√5/3। (শুদ্ধি নোট: tan(sin^(-1)√(1-x^2)) = √(1-x^2)/|x| হবে; বর্গ করলে x = ±√5/3 উভয়ই সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q29",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "sin^(-1)(-cos x) + sin^(-1)(cos 3x) = কোনটি?",
          "options": [
            "$-4 x$",
            "$-2 x$",
            "$\\pi-2 x$",
            "$\\pi-4 x$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$-2 x$।",
            "steps": [
              "sin^(-1)(-cos x) + sin^(-1)(cos 3x) = sin^(-1)(-sin 3x cos x + cos 3x sin x) = sin^(-1)(sin(-2x)) = -2x। (শুদ্ধি নোট: এই সরলীকরণ কেবল 0 ≤ x ≤ π/3 ব্যবধিতে বৈধ; যেমন x = 2 রেডিয়ানে মান ≈ 1.7168 ≠ -4।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q30",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "sin^(-1)(4/5) + cos^(-1)(2/√5) এর মান কোনটি?",
          "options": [
            "$\\tan ^{-1} \\frac{2}{11}$",
            "$\\tan ^{-1} \\frac{32}{11}$",
            "$\\tan ^{-1} \\frac{11}{2}$",
            "$-\\tan ^{-1} \\frac{2}{11}$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\tan ^{-1} \\frac{11}{2}$।",
            "steps": [
              "sin^(-1)(4/5) + cos^(-1)(2/√5) = tan^(-1)(4/3) + tan^(-1)(1/2) = tan^(-1)((4/3+1/2)/(1-4/3·1/2)) = tan^(-1)(11/2)।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q31",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "tan^(-1)x + cot^(-1)x এর মান কত?",
          "options": [
            "$\\frac{\\pi}{4}$",
            "$\\pi$",
            "$\\frac{\\pi}{3}$",
            "$\\frac{\\pi}{2}$"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 24-25 SET-7",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{\\pi}{2}$।",
            "steps": [
              "আমরা জানি tan^(-1)x + cot^(-1)x = π/2। এটি একটি ত্রিকোণমিতিক অভেদ।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q32",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "cosec^2(tan^(-1)(1/2)) - 3 sec^2(cot^(-1)√3) = ?",
          "options": [
            "15",
            "$\\frac{2}{9}$",
            "1",
            "25"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 21-22",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "1।",
            "steps": [
              "(শুদ্ধি নোট: SymPy যাচাইয়ে cosec^2(tan^(-1)(1/2)) - 3 sec^2(cot^(-1)√3) = (1+4) - 3(1+1/3) = 5 - 4 = 1, সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q33",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "cos(sin^(-1)(1/4) + cos^(-1)(1/4)) এর মান কত?",
          "options": [
            "0",
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{2}$",
            "1"
          ],
          "correctIndex": 0,
          "sourceTag": "RCC 26, JU A 24-25 SET-10, CCC 25",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "0।",
            "steps": [
              "cos(sin^(-1)(1/4) + cos^(-1)(1/4)) = cos(π/2) = 0।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q34",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "cos θ = 0 হলে, θ এর সাধারণ মান কত?",
          "options": [
            "$(2n + 1)\\frac{\\pi}{2}$",
            "$2n\\pi$",
            "$\\frac{1}{2}n\\pi$",
            "0"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 24-25 SET-10",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$(2n + 1)\\frac{\\pi}{2}$।",
            "steps": [
              "cos θ = 0 হলে θ এর সাধারণ মান হলো (2n + 1)π/2, যেখানে n ∈ ℤ (পূর্ণসংখ্যা)।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q35",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "cos^3(cot^(-1)(cot(cos^(-1)(√3/2)))) = কত?",
          "options": [
            "$\\frac{1}{8}$",
            "$\\frac{3\\sqrt{3}}{8}$",
            "$\\frac{\\sqrt{3}}{8}$",
            "$3\\sqrt{\\frac{3}{8}}$"
          ],
          "correctIndex": 1,
          "sourceTag": "GST A 21-22",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{3\\sqrt{3}}{8}$।",
            "steps": [
              "cos^3(cot^(-1)(cot(cos^(-1)(√3/2)))) = cos^3(cot^(-1)√3) = cos^3(π/6) = (√3/2)^3 = 3√3/8।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q36",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "sin^(-1)(1/3) = θ হলে tan θ = ?",
          "options": [
            "1/(2√2)",
            "1",
            "1/(√2)",
            "0"
          ],
          "correctIndex": 0,
          "sourceTag": "BUP FST 18 19",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "1/(2√2)।",
            "steps": [
              "(শুদ্ধি নোট: মূল প্রশ্নে 'SIn-1' এর স্থলে sin^(-1) বোঝানো হয়েছে; উত্তর 1/(2√2) সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q37",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "tan^(-1)(sin(cos^(-1)√(2/3))) = কত?",
          "options": [
            "$30^\\circ$",
            "$45^\\circ$",
            "$60^\\circ$",
            "$0^\\circ$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$30^\\circ$।",
            "steps": [
              "ধরি x = cos^(-1)√(2/3) ⇒ cos x = √(2/3) ⇒ sin x = √(1 - 2/3) = 1/√3। সুতরাং tan^(-1)(1/√3) = 30°।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q38",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "sin^(-1)(4/5) + sin^(-1)(5/13) এর মান কত?",
          "options": [
            "$\\tan^{-1}\\frac{16}{63}$",
            "$\\tan^{-1}\\frac{63}{16}$",
            "$\\cot^{-1}\\frac{63}{16}$",
            "$\\cot^{-1}\\frac{16}{63}$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 2024-25 Set 13",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\tan^{-1}\\frac{63}{16}$।",
            "steps": [
              "ধরি α = sin^(-1)(4/5), β = sin^(-1)(5/13)। sin(α+β) = (4/5)(12/13) + (3/5)(5/13) = 63/65 ⇒ α+β = sin^(-1)(63/65) = tan^(-1)(63/16)। সঠিক উত্তর: (B) tan^(-1)(63/16)।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q39",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "tan^(-1)(6/7) + tan^(-1)(1/13) এর মান কত?",
          "options": [
            "$\\frac{\\pi}{3}$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{6}$",
            "$\\frac{\\pi}{2}$"
          ],
          "correctIndex": 1,
          "sourceTag": "CU-A 19-20 Set-1",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{\\pi}{4}$।",
            "steps": [
              "tan^(-1)((6/7 + 1/13)/(1 - 6/91)) = tan^(-1)(85/85) = tan^(-1)1 = π/4।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q40",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "cot(sin^(-1)(1/2)) = ?",
          "options": [
            "$\\frac{1}{\\sqrt{3}}$",
            "$\\frac{\\sqrt{3}}{2}$",
            "$\\sqrt{3}$",
            "$\\frac{2}{\\sqrt{3}}$"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 19-20",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\sqrt{3}$।",
            "steps": [
              "cot(sin^(-1)(1/2)) = cot(30°) = √3।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q41",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "sec^2(tan^(-1)2) + cosec^2(cot^(-1)3) এর মান কত?",
          "options": [
            "10",
            "15",
            "20",
            "25"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "15।",
            "steps": [
              "1 + tan^2(tan^(-1)2) + 1 + cot^2(cot^(-1)3) = 1 + 4 + 1 + 9 = 15।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q42",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "tan^(-1)(1/2) + cot^(-1)3 এর মান কোনটি?",
          "options": [
            "$\\frac{\\pi}{2}$",
            "$\\pi$",
            "$2\\pi$",
            "$\\frac{\\pi}{4}$"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 23-24 SET-N",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{\\pi}{4}$।",
            "steps": [
              "tan^(-1)(1/2) + tan^(-1)(1/3) = tan^(-1)((1/2 + 1/3)/(1 - 1/6)) = tan^(-1)1 = π/4।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q43",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "tan^(-1)(2/3) + cos^(-1)(2/√13) = ?",
          "options": [
            "$\\tan^{-1}(5/9)$",
            "$\\tan^{-1}(3/7)$",
            "$\\pi/2$",
            "$\\pi/4$"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 18-19",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\pi/2$।",
            "steps": [
              "cos^(-1)(2/√13) = tan^(-1)(3/2) = cot^(-1)(2/3)। ∴ tan^(-1)(2/3) + cot^(-1)(2/3) = π/2।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q44",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "sec^2(tan^(-1)2) + csc^2(cot^(-1)3) এর মান কত?",
          "options": [
            "15",
            "25",
            "35",
            "45"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 21-22 (SET 1)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "15।",
            "steps": [
              "1 + 2^2 + 1 + 3^2 = 1 + 4 + 1 + 9 = 15।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q45",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "sin(sin^(-1)x + 2 cos^(-1)x) এর মান কত?",
          "options": [
            "x",
            "2x",
            "3x",
            "4x"
          ],
          "correctIndex": 0,
          "sourceTag": "CU A 17-18",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "x।",
            "steps": [
              "sin(sin^(-1)x + cos^(-1)x + cos^(-1)x) = sin(π/2 + cos^(-1)x) = cos(cos^(-1)x) = x।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q46",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "sin^(-1)x + sin^(-1)y = π/2 হলে, x√(1-y^2) + y√(1-x^2) এর মান কত?",
          "options": [
            "0",
            "1",
            "-1",
            "$\\sqrt{2}$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 21-22 (SET 2)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "1।",
            "steps": [
              "sin^(-1)(x√(1-y^2) + y√(1-x^2)) = π/2 ⇒ x√(1-y^2) + y√(1-x^2) = sin(π/2) = 1।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q47",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "2 tan^(-1)(1/3) + tan^(-1)(1/7) এর মান কোনটি?",
          "options": [
            "$\\frac{\\pi}{2}$",
            "$\\pi$",
            "2$\\pi$",
            "$\\frac{\\pi}{4}$"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 23-24 SET-L",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{\\pi}{4}$।",
            "steps": [
              "tan^(-1)(3/4) + tan^(-1)(1/7) = tan^(-1)(25/25) = tan^(-1)1 = π/4।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q48",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "cos^(-1)x + cos^(-1)y = π/2 হলে, x^2 + y^2 এর মান কত?",
          "options": [
            "1",
            "0",
            "2",
            "3"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 20-21 (SET 1)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "1।",
            "steps": [
              "cos^(-1)y = π/2 - cos^(-1)x = sin^(-1)x = cos^(-1)√(1-x^2) ⇒ y = √(1-x^2) ⇒ x^2 + y^2 = 1।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q49",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "sin^(-1)(2/√5) + tan^(-1)x = π/2 হলে x এর মান-",
          "options": [
            "$\\frac{1}{\\sqrt{5}}$",
            "$\\frac{1}{2}$",
            "2",
            "$\\sqrt{5}$"
          ],
          "correctIndex": 1,
          "sourceTag": "MCC 23, RUMC 23, JU A 22-23 SET-G, CU D 22-23(Afternoon)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\frac{1}{2}$।",
            "steps": [
              "sin^(-1)(2/√5) = tan^(-1)2। tan^(-1)2 + tan^(-1)x = π/2 ⇒ 1 - 2x = 0 ⇒ x = 1/2।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t2:q50",
          "typeId": 40702,
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয় সংক্রান্ত",
          "prompt": "sec^2(tan^(-1)5) + tan^2(sec^(-1)2) এর মান কত?",
          "options": [
            "29",
            "14",
            "32",
            "20"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 20-21 (SET 2)",
          "explanation": {
            "formulaUsed": "মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "29।",
            "steps": [
              "1 + 5^2 + 2^2 - 1 = 29।",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "ch07-inverse-trig:t3",
      "mappedTypeId": 40703,
      "title": "বিপরীত ত্রিকোণমিতিক ফাংশন ও পর্যায়",
      "questions": [
        {
          "signature": "fullmd:math:ch07-inverse-trig:t3:q1",
          "typeId": 40703,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশন ও পর্যায়",
          "prompt": "sin^(-1)x এর মুখ্য মানের সীমা নিচের কোনটি?",
          "options": [
            "$\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$",
            "$\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$",
            "$\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$",
            "$\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$"
          ],
          "correctIndex": 1,
          "sourceTag": "RUMC 26, JU 25-26 (A Unit-Set O)",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশন ও পর্যায়",
            "whyThisValue": "$\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$।",
            "steps": [
              "sin^(-1)x এর মুখ্য মানের সীমা হলো [-π/2 ≤ sin^(-1)x ≤ π/2]। একে ব্যবধি আকারে লিখলে হয়: [-π/2, π/2]।।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t3:q2",
          "typeId": 40703,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশন ও পর্যায়",
          "prompt": "sec x ফাংশনটির মৌলিক পর্যায় কত?",
          "options": [
            "$\\frac{\\pi}{2}$",
            "$\\pi$",
            "$2\\pi$",
            "$\\frac{3\\pi}{2}$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 24-25 SET-2",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশন ও পর্যায়",
            "whyThisValue": "$2\\pi$।",
            "steps": [
              "sin x, cos x, cosec x, sec x এর মৌলিক পর্যায় 2π।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t3:q3",
          "typeId": 40703,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশন ও পর্যায়",
          "prompt": "sin^4 x + cos^4 x এর পর্যায় কত?",
          "options": [
            "$\\frac{\\pi}{2}$",
            "$\\frac{\\pi}{3}$",
            "$\\pi$",
            "$\\frac{2\\pi}{3}$"
          ],
          "correctIndex": 0,
          "sourceTag": "GST A 23-24",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশন ও পর্যায়",
            "whyThisValue": "$\\frac{\\pi}{2}$।",
            "steps": [
              "sin^4 x + cos^4 x = (sin^2 x + cos^2 x)^2 - 2 sin^2 x cos^2 x = 1 - (1/2) sin^2 2x। ∴ পর্যায়কাল = π/2।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t3:q4",
          "typeId": 40703,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশন ও পর্যায়",
          "prompt": "4 tan 4θ ফাংশনের মৌলিক পর্যায় কত?",
          "options": [
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{2}$",
            "$\\frac{3\\pi}{2}$",
            "$\\pi$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 24-25 [Set : 6]",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশন ও পর্যায়",
            "whyThisValue": "$\\frac{\\pi}{4}$।",
            "steps": [
              "মৌলিক পর্যায় = π/4।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t3:q5",
          "typeId": 40703,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশন ও পর্যায়",
          "prompt": "sin θ = 1 হলে, θ-এর সাধারণ মান কত?",
          "options": [
            "$(2n + 1)\\frac{\\pi}{2}$",
            "$n\\pi$",
            "$\\frac{1}{4} n\\pi$",
            "$(4n + 1)\\frac{\\pi}{2}$"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 24-25 SET-7",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশন ও পর্যায়",
            "whyThisValue": "$(4n + 1)\\frac{\\pi}{2}$।",
            "steps": [
              "sin θ = 1 হলে θ = 2nπ + π/2 = (4n + 1)π/2, যেখানে n একটি পূর্ণসংখ্যা।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t3:q6",
          "typeId": 40703,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশন ও পর্যায়",
          "prompt": "sin(2 tan^(-1)x) এর মান কত?",
          "options": [
            "$\\frac{2x}{1+x^2}$",
            "$\\frac{1-x^2}{1+x^2}$",
            "$\\frac{2x}{1-x^2}$",
            "$2x$"
          ],
          "correctIndex": 0,
          "sourceTag": "কেতাব স্যার",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশন ও পর্যায়",
            "whyThisValue": "$\\frac{2x}{1+x^2}$।",
            "steps": [
              "sin(2 tan^(-1)x) = sin(sin^(-1)(2x/(1+x^2))) = 2x/(1+x^2)।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t3:q7",
          "typeId": 40703,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশন ও পর্যায়",
          "prompt": "cos^(-1)x এর রেঞ্জ কোনটি?",
          "options": [
            "$(-1, 1)$",
            "$\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$",
            "$\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$",
            "$[0, \\pi]$"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 23-24 SET-I",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশন ও পর্যায়",
            "whyThisValue": "$[0, \\pi]$।",
            "steps": [
              "cos^(-1)x এর ডোমেন = [-1, 1] এবং রেঞ্জ = [0, π]।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t3:q8",
          "typeId": 40703,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশন ও পর্যায়",
          "prompt": "y = tan 2x ফাংশনের পিরিয়ড-",
          "options": [
            "$\\pi$",
            "$\\pi/8$",
            "$3\\pi/2$",
            "$\\pi/2$"
          ],
          "correctIndex": 3,
          "sourceTag": "PCC 23, CU A 16-17, অসীম স্যার, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশন ও পর্যায়",
            "whyThisValue": "$\\pi/2$।",
            "steps": [
              "y = tan(kx) এর পিরিয়ড π/|k|। এখানে k = 2, তাই পিরিয়ড = π/2।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t3:q9",
          "typeId": 40703,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশন ও পর্যায়",
          "prompt": "n এর যেকোনো মানের জন্য tan{nπ/2 + (-1)^n · π/4} এর মান কত হবে?",
          "options": [
            "$-1$",
            "$1$",
            "$0$",
            "$2$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 13-14 SET 3",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশন ও পর্যায়",
            "whyThisValue": "$1$।",
            "steps": [
              "n = 0 হলে tan(π/4) = 1; n = 1 হলে tan(π/2 - π/4) = 1; n = 2 হলে tan(π + π/4) = 1। তাই tan{nπ/2 + (-1)^n · π/4} = 1। (শুদ্ধি নোট: এখানে n একটি পূর্ণসংখ্যা (n ∈ ℤ) ধরে নিলে প্রতিটি ক্ষেত্রে মান 1 হয়।)",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "ch07-inverse-trig:t4",
      "mappedTypeId": 40704,
      "title": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
      "questions": [
        {
          "signature": "fullmd:math:ch07-inverse-trig:t4:q1",
          "typeId": 40704,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
          "prompt": "△ABC-এ A = tan^(-1)2, B = tan^(-1)3 হলে C = ?",
          "options": [
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{2}$",
            "$\\frac{3 \\pi}{2}$",
            "$\\pi$"
          ],
          "correctIndex": 0,
          "sourceTag": "KhU A 24-25",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
            "whyThisValue": "$\\frac{\\pi}{4}$।",
            "steps": [
              "tan(A+B) = (2+3)/(1-6) = -1। যেহেতু A, B ∈ (0, π/2), তাই A+B ∈ (0, π) ⇒ A+B = 3π/4। অতএব C = π - 3π/4 = π/4।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t4:q2",
          "typeId": 40704,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
          "prompt": "2 sin^(-1)x = sin^(-1)y সমীকরণে x = √3/2 হলে, y এর মান কত?",
          "options": [
            "$\\frac{1}{2}$",
            "$\\frac{1}{\\sqrt{2}}$",
            "$\\frac{\\sqrt{3}}{2}$",
            "$1$"
          ],
          "correctIndex": 2,
          "sourceTag": "KhU A 19-20, ISCM 24, DIN.B 22",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
            "whyThisValue": "$\\frac{\\sqrt{3}}{2}$।",
            "steps": [
              "2 sin^(-1)(√3/2) = sin^(-1)y ⇒ 2(π/3) = sin^(-1)y ⇒ y = sin(2π/3) = sin 120° = √3/2। (শুদ্ধি নোট: মুখ্য শাখায় sin^(-1)y ∈ [-π/2, π/2], কিন্তু এখানে 2 sin^(-1)(√3/2) = 2π/3 > π/2; বহুমানী বিপরীত ফাংশন হিসেবে sin(2π/3) = √3/2 নেওয়া হয়েছে।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t4:q3",
          "typeId": 40704,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
          "prompt": "tan^(-1)2 + cot^(-1)(1/3) = ?",
          "options": [
            "$\\frac{3 \\pi}{4}$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{2 \\pi}{3}$",
            "$\\frac{5 \\pi}{6}$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 24-25",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
            "whyThisValue": "$\\frac{3 \\pi}{4}$।",
            "steps": [
              "tan^(-1)2 + tan^(-1)3 = π + tan^(-1)((2+3)/(1-6)) = π + tan^(-1)(-1) = π - π/4 = 3π/4। (শুদ্ধি নোট: যেহেতু 2·3 = 6 > 1, তাই সঠিক সূত্র tan^(-1)2 + tan^(-1)3 = π + tan^(-1)(-1) = 3π/4, মুখ্য মান -π/4 নয়।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t4:q4",
          "typeId": 40704,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
          "prompt": "sin^(-1)p + sin^(-1)q = π/2 হলে p√(1-q^2) + q√(1-p^2) এর মান কত?",
          "options": [
            "$-1$",
            "$0$",
            "$1$",
            "$2$"
          ],
          "correctIndex": 2,
          "sourceTag": "GST A 23-24, অসীম স্যার",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
            "whyThisValue": "$1$।",
            "steps": [
              "sin^(-1)p = π/2 - sin^(-1)q ⇒ p = √(1-q^2) এবং q = √(1-p^2)। নির্ণেয় রাশি = p·p + q·q = p^2 + q^2 = 1।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t4:q5",
          "typeId": 40704,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
          "prompt": "sin^(-1)x + sin^(-1)y = π/2 হলে, x^2 + y^2 = ?",
          "options": [
            "$0$",
            "$1$",
            "$2$",
            "$3$"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU A 17-18",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
            "whyThisValue": "$1$।",
            "steps": [
              "sin^(-1)x = π/2 - sin^(-1)y ⇒ x = cos(sin^(-1)y) ⇒ x^2 = 1 - y^2 ⇒ x^2 + y^2 = 1।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t4:q6",
          "typeId": 40704,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
          "prompt": "tan(tan^(-1)(1/3) + tan^(-1)(1/2)) এর মান নিচের কোনটি?",
          "options": [
            "$1$",
            "$2$",
            "$3$",
            "$5$"
          ],
          "correctIndex": 0,
          "sourceTag": "BCC 24, RUMC 23",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
            "whyThisValue": "$1$।",
            "steps": [
              "tan(tan^(-1)((1/3+1/2)/(1-1/6))) = tan(tan^(-1)1) = 1।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t4:q7",
          "typeId": 40704,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
          "prompt": "sin^(-1)(4/5) + cos^(-1)(2/√5) সমান-",
          "options": [
            "$\\tan^{-1}\\frac{2}{11}$",
            "$\\tan^{-1}\\frac{11}{2}$",
            "A & B Both",
            "None Of Above"
          ],
          "correctIndex": 1,
          "sourceTag": "BUP FST 18 19, DU A 14-15",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
            "whyThisValue": "$\\tan^{-1}\\frac{11}{2}$।",
            "steps": [
              "tan^(-1)(4/3) + tan^(-1)(1/2) = tan^(-1)((4/3+1/2)/(1-4/3·1/2)) = tan^(-1)(11/2)।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t4:q8",
          "typeId": 40704,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
          "prompt": "sin^(-1)(x/√(x^2+a^2)) + cos^(-1)(a/√(x^2+a^2)) = ?",
          "options": [
            "$\\operatorname{cosec}^{- 1} \\left ( \\frac{x}{\\sqrt{x^{2} + a^{2}}} \\right )$",
            "$2 \\cot^{- 1}{\\left ( \\frac{a}{a + 1} \\right )}$",
            "$2 \\tan^{- 1}{\\left ( \\frac{x}{a} \\right )}$",
            "$\\sec^{- 1}{\\left ( \\frac{x}{a} \\right )}$"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 16-17",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
            "whyThisValue": "$2 \\tan^{- 1}{\\left ( \\frac{x}{a} \\right )}$।",
            "steps": [
              "Solve: tan^(-1)(x/a) + tan^(-1)(x/a) = 2 tan^(-1)(x/a)। (শুদ্ধি নোট: উত্তর 2 tan^(-1)(x/a) কেবল a > 0 এবং x ≥ 0-এর জন্য বৈধ।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t4:q9",
          "typeId": 40704,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
          "prompt": "If sin A = 12/13 then cot A = ?",
          "options": [
            "$\\pm \\frac{5}{9}$",
            "$\\pm \\frac{5}{12}$",
            "$\\pm \\frac{5}{13}$",
            "$\\pm \\frac{11}{12}$"
          ],
          "correctIndex": 1,
          "sourceTag": "CU A 10-11",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
            "whyThisValue": "$\\pm \\frac{5}{12}$।",
            "steps": [
              "cos A = √(1 - 144/169) = ±5/13 ∴ cot A = cos A / sin A = ±5/12। (শুদ্ধি নোট: এটি সাধারণ ত্রিকোণমিতির প্রশ্ন (বিপরীত ত্রিকোণমিতি নয়); তবে cot A = ±5/12 গাণিতিকভাবে সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t4:q10",
          "typeId": 40704,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
          "prompt": "tan^(-1)(1/7) + tan^(-1)(1/8) + tan^(-1)(1/18) = ?",
          "options": [
            "$\\cot^{-1}\\frac{1}{3}$",
            "$\\tan^{-1}\\frac{1}{3}$",
            "$\\cos^{-1}3$",
            "$\\sin^{-1}3$"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 10-11, অসীম স্যার",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
            "whyThisValue": "$\\tan^{-1}\\frac{1}{3}$।",
            "steps": [
              "tan^(-1)((1/7+1/8)/(1-1/56)) + tan^(-1)(1/18) = tan^(-1)(3/11) + tan^(-1)(1/18) = tan^(-1)((3/11+1/18)/(1-3/198)) = tan^(-1)(1/3)।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t4:q11",
          "typeId": 40704,
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
          "prompt": "cot^(-1)3 + cosec^(-1)√5 = ?",
          "options": [
            "$\\pi/4$",
            "$\\pi/2$",
            "$\\pi$",
            "$2\\pi$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 14-15 SET 3, JU A 15-16 SET 4",
          "explanation": {
            "formulaUsed": "বিপরীত ত্রিকোণমিতিক ফাংশনের যোগ বিয়োগ",
            "whyThisValue": "$\\pi/4$।",
            "steps": [
              "tan^(-1)(1/3) + tan^(-1)(1/2) = tan^(-1)((1/3+1/2)/(1-1/6)) = tan^(-1)1 = π/4।",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "ch07-inverse-trig:t5",
      "mappedTypeId": 40705,
      "title": "সমীকরণ সমাধান",
      "questions": [
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q1",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "√2 sec x + tan x = 1 হলে x = ?",
          "options": [
            "$2n\\pi + \\frac{\\pi}{4}$",
            "$2n\\pi - \\frac{\\pi}{2}$",
            "$2n\\pi + \\frac{\\pi}{3}$",
            "$2n\\pi - \\frac{\\pi}{4}$"
          ],
          "correctIndex": 3,
          "sourceTag": "BUP 25-26 (FST)",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$2n\\pi - \\frac{\\pi}{4}$।",
            "steps": [
              "cos x ≠ 0 ধরে উভয় পাশে cos x গুণ করে পাই √2 + sin x = cos x ⇒ cos x - sin x = √2 ⇒ (1/√2)cos x - (1/√2)sin x = 1 ⇒ cos(x + π/4) = 1 ⇒ x + π/4 = 2nπ ∴ x = 2nπ - π/4, n ∈ ℤ। সঠিক উত্তর: (D) 2nπ - π/4।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q2",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "2(cos^2 θ - sin^2 θ) = 1 সমীকরণটির সমাধান নিচের কোনটি?",
          "options": [
            "$\\pi/2$",
            "$5\\pi/6$",
            "$4\\pi/3$",
            "$\\pi/3$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 25-26 (Shift-1)",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$5\\pi/6$।",
            "steps": [
              "2 cos 2θ = 1 ⇒ cos 2θ = 1/2 ⇒ 2θ = 2nπ ± π/3 ⇒ θ = nπ ± π/6। n = 1 নিলে θ = π - π/6 = 5π/6। সঠিক উত্তর: (খ) 5π/6।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q3",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "tan θ + 1 = 0 হলে θ = কত?",
          "options": [
            "$\\frac{(4n-1)\\pi}{4}; n \\in \\mathbb{Z}$",
            "$\\frac{(4n+1)\\pi}{4}; n \\in \\mathbb{Z}$",
            "$\\frac{(8n-1)\\pi}{4}; n \\in \\mathbb{Z}$",
            "$\\frac{(8n+1)\\pi}{4}; n \\in \\mathbb{Z}$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$\\frac{(4n-1)\\pi}{4}; n \\in \\mathbb{Z}$।",
            "steps": [
              "tan θ = -1 = tan(3π/4) ⇒ θ = nπ + 3π/4 = (4n+3)π/4। n-এর পরিবর্তে n-1 বসালে (4n-1)π/4, n ∈ ℤ (একই সমাধান সেট)। সঠিক উত্তর: (A) (4n-1)π/4; n ∈ ℤ।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q4",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "যদি 2 cos θ - 1 = 0 হয় তবে θ এর মান কত?",
          "options": [
            "$2n\\pi \\pm \\frac{\\pi}{6}$ ; $n \\in Z$",
            "$n\\pi \\pm \\frac{\\pi}{6}$ ; $n \\in Z$",
            "$n\\pi \\pm \\frac{\\pi}{3}$ ; $n \\in Z$",
            "$2n\\pi \\pm \\frac{\\pi}{3}$ ; $n \\in Z$"
          ],
          "correctIndex": 3,
          "sourceTag": "JnU A 25-26",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$2n\\pi \\pm \\frac{\\pi}{3}$ ; $n \\in Z$।",
            "steps": [
              "cos θ = 1/2 = cos(π/3) ⇒ θ = 2nπ ± π/3, যেখানে n ∈ ℤ।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q5",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "tan 2x tan x = 1 হলে x এর কোন মানটি সঠিক নয়?",
          "options": [
            "$\\frac{7 \\pi}{6}$",
            "$\\frac{8 \\pi}{6}$",
            "$\\frac{19 \\pi}{6}$",
            "$\\frac{13 \\pi}{6}$"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU A 24-25",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$\\frac{8 \\pi}{6}$।",
            "steps": [
              "(2 tan^2 x)/(1 - tan^2 x) = 1 ⇒ 3 tan^2 x = 1 ⇒ tan x = ±1/√3 ⇒ x = nπ ± π/6। প্রদত্ত বিকল্পে 8π/6 = 4π/3 সমাধান নয়। (শুদ্ধি নোট: x = 8π/6 = 4π/3 বসালে tan(8π/3) tan(4π/3) = (-√3)(√3) = -3 ≠ 1, তাই এটি সমাধান নয়।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q6",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "cot x - tan x = 2 সমীকরণের সাধারণ সমাধান-",
          "options": [
            "$(4n+1)\\frac{\\pi}{8}$",
            "$(4n+1)\\frac{\\pi}{2}$",
            "$n\\frac{\\pi}{8}$",
            "$n\\frac{\\pi}{4}$"
          ],
          "correctIndex": 0,
          "sourceTag": "BUP FST 24-25",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$(4n+1)\\frac{\\pi}{8}$।",
            "steps": [
              "cos 2x / (sin x cos x) = 2 ⇒ cos 2x = sin 2x ⇒ tan 2x = 1 = tan(π/4) ⇒ 2x = nπ + π/4 ⇒ x = (4n+1)π/8।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q7",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "sin θ = sin α হলে θ এর মান কোনটি?",
          "options": [
            "$n\\pi + (-1)^n\\alpha; n \\in \\mathbb{Z}$",
            "$n\\pi - (-1)^n\\alpha; n \\in \\mathbb{Z}$",
            "$n\\pi \\pm (-1)^n\\alpha; n \\in \\mathbb{Z}$",
            "$n\\pi \\pm \\alpha; n \\in \\mathbb{Z}$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$n\\pi + (-1)^n\\alpha; n \\in \\mathbb{Z}$।",
            "steps": [
              "সাইন সমীকরণের সাধারণ সমাধান θ = nπ + (-1)^n α, n ∈ ℤ। সঠিক উত্তর: (A)।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q8",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "sin 2θ + 3 sin θ = 0 সমীকরণটির সাধারণ সমাধান কোনটি হবে?",
          "options": [
            "$n\\pi$",
            "$(2n + 1)\\pi$",
            "$(4n + 1)\\pi/2$",
            "$(2n + 1)\\pi/2$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 25-26 (Shift-2)",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$n\\pi$।",
            "steps": [
              "sin θ(2 cos θ + 3) = 0। যেহেতু cos θ = -3/2 অসম্ভব, তাই sin θ = 0 ⇒ θ = nπ।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q9",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "θ = (2n + 1)π/2, n ∈ ℤ হবে যখন .......।",
          "options": [
            "$\\cos\\theta = 0$",
            "$\\sin\\theta = 0$",
            "$\\cos\\theta = 1$",
            "$\\sin\\theta = 1$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$\\cos\\theta = 0$।",
            "steps": [
              "সঠিক উত্তর: (A) cos θ = 0। যখন cos θ = 0, তখন θ = (2n+1)π/2, n ∈ ℤ।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q10",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "cosec θ + cot θ = √3 (0 < θ < π) হলে θ এর মান হবে-",
          "options": [
            "$\\frac{\\pi}{2}$",
            "$\\frac{\\pi}{3}$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{6}$"
          ],
          "correctIndex": 1,
          "sourceTag": "Jnu A 24-25 (Shift-3), DU A 20-21",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$\\frac{\\pi}{3}$।",
            "steps": [
              "cosec θ + cot θ = √3 এবং cosec θ - cot θ = 1/√3। যোগ করে 2 cosec θ = 4/√3 ⇒ cosec θ = 2/√3 ⇒ θ = π/3। সঠিক উত্তর: (B) π/3।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q11",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "যদি tan^2 θ + sec θ = -1; 0 < θ < 2π হয় তবে θ এর মান হবে -",
          "options": [
            "$\\pi$",
            "$\\frac{\\pi}{2}$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{3 \\pi}{2}$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 24-25",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$\\pi$।",
            "steps": [
              "sec^2 θ + sec θ = 0 ⇒ sec θ(sec θ + 1) = 0। sec θ ≠ 0 হওয়ায় sec θ = -1 ⇒ cos θ = -1 ∴ θ = π।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q12",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "tan θ + tan 2θ + √3 tan θ tan 2θ = √3 হলে, θ এর মান কত? (যখন n এর মান শূন্য বা পূর্ণসংখ্যা)",
          "options": [
            "$\\frac{\\mathrm{n}}{3}+\\frac{\\pi}{7}$",
            "$\\frac{\\mathrm{n} \\pi}{3}+\\frac{\\pi}{7}$",
            "$\\frac{\\mathrm{n}}{3}+\\frac{\\pi}{9}$",
            "$\\frac{\\mathrm{n} \\pi}{3}+\\frac{\\pi}{9}$"
          ],
          "correctIndex": 3,
          "sourceTag": "KhU A 18-19",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$\\frac{\\mathrm{n} \\pi}{3}+\\frac{\\pi}{9}$।",
            "steps": [
              "(tan θ + tan 2θ)/(1 - tan θ tan 2θ) = √3 ⇒ tan 3θ = √3 = tan(π/3) ⇒ 3θ = nπ + π/3 ⇒ θ = nπ/3 + π/9।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q13",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "cos θ = 1 হলে, θ এর সাধারণ মান কত?",
          "options": [
            "$(2n+1)\\pi$",
            "$2n\\pi$",
            "$\\frac{1}{2}n\\pi$",
            "0"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 24-25 SET-2",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$2n\\pi$।",
            "steps": [
              "cos θ = cos 0 ⇒ θ = 2nπ, যেখানে n একটি পূর্ণসংখ্যা।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q14",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "n একটি পূর্ণ সংখ্যা হলে cos θ = 0 সমীকরণের সাধারণ সমাধান –",
          "options": [
            "$\\theta = n\\pi$",
            "$\\theta = (2n + 1)\\frac{\\pi}{2}$",
            "$\\theta = n\\pi + (-1)^n\\alpha$",
            "$\\theta = 2n\\pi$"
          ],
          "correctIndex": 1,
          "sourceTag": "JnU A 17-18",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$\\theta = (2n + 1)\\frac{\\pi}{2}$।",
            "steps": [
              "cos θ = 0 ⇒ θ = (2n + 1)π/2।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q15",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "sin θ = 0 হলে, θ-এর সাধারণ মান কত?",
          "options": [
            "0",
            "n $\\pi$",
            "(2n+1) $\\pi$",
            "$\\pi$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 24-25 [Set : 4], JU A 24-25 [SET:4]",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "n $\\pi$।",
            "steps": [
              "sin θ = 0 হলে θ-এর সাধারণ মান হলো nπ, যেখানে n একটি পূর্ণসংখ্যা।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q16",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "x = 1 + √2 i হলে 2x^3 + 4x^2 + x + 1 এর মান কত?",
          "options": [
            "$-12 + 11\\sqrt{2}i$",
            "$-11 - 4\\sqrt{2}i$",
            "$-12 + 4\\sqrt{2}i$",
            "$-11 + 4i$"
          ],
          "correctIndex": 0,
          "sourceTag": "MB 22, FCC 24, CUET 12-13, অসীম স্যার, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$-12 + 11\\sqrt{2}i$।",
            "steps": [
              "x^2 = -1 + 2√2 i, x^3 = -5 + √2 i। সুতরাং 2x^3 + 4x^2 + x + 1 = (-10 + 2√2 i) + (-4 + 8√2 i) + (1 + √2 i) + 1 = -12 + 11√2 i। (শুদ্ধি নোট: এটি অধ্যায়-বহির্ভূত জটিল সংখ্যার প্রশ্ন (ত্রিকোণমিতিক সমীকরণ নয়); তবে গাণিতিকভাবে -12 + 11√2 i সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q17",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "যদি 0 ≤ θ ≤ 2π এবং sin θ - 2 = cos 2θ হয়, তবে θ এর মান হবে -",
          "options": [
            "$\\frac{3 \\pi}{2}$",
            "$\\frac{\\pi}{2}$",
            "$\\frac{3 \\pi}{4}$",
            "$\\frac{2 \\pi}{3}$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$\\frac{\\pi}{2}$।",
            "steps": [
              "sin θ - 2 = 1 - 2 sin^2 θ ⇒ 2 sin^2 θ + sin θ - 3 = 0 ⇒ (2 sin θ + 3)(sin θ - 1) = 0 ⇒ sin θ = 1 ⇒ θ = π/2।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q18",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "cos θ = -1 হলে, θ-এর সাধারণ মান কত?",
          "options": [
            "$(2n + 1)\\pi$",
            "$2n\\pi$",
            "$\\frac{1}{2}\\text{n}\\pi$",
            "0"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 24-25 [Set : 6]",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$(2n + 1)\\pi$।",
            "steps": [
              "cos θ = cos π ⇒ θ = 2nπ ± π = (2n + 1)π, n ∈ ℤ।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q19",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "sin θ - cos θ = 0 হলে θ এর ক্ষুদ্রতম ধনাত্মক মান কোনটি?",
          "options": [
            "π/3",
            "π/2",
            "π/4",
            "π/6"
          ],
          "correctIndex": 2,
          "sourceTag": "JnU A 15-16",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "π/4।",
            "steps": [
              "tan θ = 1 = tan(π/4) ∴ ক্ষুদ্রতম ধনাত্মক মান θ = π/4।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q20",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "2 cos^2 x + 3 cos x = 2, 0 < θ < 2π এর সমাধান সেট-",
          "options": [
            "$\\left\\{ \\frac{\\pi}{3}, \\frac{5\\pi}{3} \\right\\}$",
            "$\\left\\{ \\frac{\\pi}{3}, \\pi \\right\\}$",
            "$\\left\\{ \\frac{\\pi}{3}, \\frac{2\\pi}{3} \\right\\}$",
            "$\\left\\{ \\frac{\\pi}{2}, \\frac{5\\pi}{3} \\right\\}$"
          ],
          "correctIndex": 0,
          "sourceTag": "GST A 22-23",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$\\left\\{ \\frac{\\pi}{3}, \\frac{5\\pi}{3} \\right\\}$।",
            "steps": [
              "(cos x + 2)(2 cos x - 1) = 0 ⇒ cos x = 1/2 ⇒ x = {π/3, 5π/3}।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q21",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "tan^(-1)(2x/(1-x^2)) = sin^(-1)(2a/(1+a^2)) + cos^(-1)((1-b^2)/(1+b^2)) সমীকরণে x = ?",
          "options": [
            "$\\frac{a-b}{1+a b}$",
            "$\\frac{a+b}{1-a b}$",
            "$\\frac{2 a b}{1+a b}$",
            "$\\frac{2 a b}{1-\\mathrm{ab}}$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$\\frac{a+b}{1-a b}$।",
            "steps": [
              "2 tan^(-1)x = 2 tan^(-1)a + 2 tan^(-1)b ⇒ tan^(-1)x = tan^(-1)((a+b)/(1-ab)) ∴ x = (a+b)/(1-ab)। (শুদ্ধি নোট: উত্তর x = (a+b)/(1-ab) মূলত |x| < 1, a, b ≥ 0 ও ab < 1 শর্তে বৈধ।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q22",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "5 tan^2 θ - sec^2 θ = 11 (π < θ < 2π) সমীকরণে θ = ?",
          "options": [
            "$\\frac{7 \\pi}{3}$",
            "$\\frac{2 \\pi}{3}$",
            "$\\frac{4 \\pi}{3}$",
            "$\\frac{\\pi}{3}$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$\\frac{4 \\pi}{3}$।",
            "steps": [
              "4 tan^2 θ = 12 ⇒ tan^2 θ = 3 ⇒ tan θ = √3 (তৃতীয় চতুর্ভাগে) ⇒ θ = π + π/3 = 4π/3।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q23",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "2(sec x + cos x) = 5 সমীকরণের সাধারণ সমাধান কোনটি?",
          "options": [
            "$2n\\pi \\pm \\frac{\\pi}{3}$",
            "$2n\\pi + \\frac{\\pi}{3}$",
            "$n\\pi + \\frac{\\pi}{3}$",
            "$2n\\pi \\pm \\frac{\\pi}{6}$"
          ],
          "correctIndex": 0,
          "sourceTag": "JnU A 15-16",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$2n\\pi \\pm \\frac{\\pi}{3}$।",
            "steps": [
              "2 cos^2 x - 5 cos x + 2 = 0 ⇒ (2 cos x - 1)(cos x - 2) = 0 ⇒ cos x = 1/2 = cos(π/3) ∴ x = 2nπ ± π/3।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q24",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "[-π, π] ব্যবধিতে cos θ + 1 = 0 এর সমাধান সেট কোনটি?",
          "options": [
            "{-π,π}",
            "{π,2π}",
            "$\\left \\lbrace - π , \\frac{3 π}{2} \\right \\rbrace$",
            "$\\left \\lbrace π , \\frac{3 π}{2} \\right \\rbrace$"
          ],
          "correctIndex": 0,
          "sourceTag": "GST A 21-22, অসীম স্যার",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "{-π,π}।",
            "steps": [
              "cos θ = -1 ⇒ θ = (2n+1)π। [-π, π] ব্যবধিতে θ = {-π, π}।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q25",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "sin θ cos θ = 1/4 হলে θ এর মান কত?",
          "options": [
            "$\\frac{\\pi}{3}$",
            "$\\frac{\\pi}{6}$",
            "$\\frac{\\pi}{12}$",
            "$\\frac{\\pi}{16}$"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 20-21",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$\\frac{\\pi}{12}$।",
            "steps": [
              "2 sin θ cos θ = 1/2 ⇒ sin 2θ = 1/2 ⇒ 2θ = π/6 ∴ θ = π/12। (শুদ্ধি নোট: সাধারণ সমাধান θ = nπ/2 + (-1)^n π/12; প্রদত্ত বিকল্পগুলোর মধ্যে ক্ষুদ্রতম ধনাত্মক মান π/12 সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q26",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "0 ≤ x ≤ π/2 হলে, √3 cos x + sin x = 1 এর সমাধান কোনটি?",
          "options": [
            "$x = 0$",
            "$x = \\frac{\\pi}{6}$",
            "$x = \\frac{-3\\pi}{2}$",
            "$x = \\frac{\\pi}{2}$"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$x = \\frac{\\pi}{2}$।",
            "steps": [
              "(√3/2)cos x + (1/2)sin x = 1/2 ⇒ cos(x - π/6) = cos(π/3) ⇒ x = π/6 + π/3 = π/2।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q27",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "tan θ = 0 হলে, θ এর সাধারণ মান কত?",
          "options": [
            "$(2n + 1)\\pi$",
            "$n\\pi$",
            "$\\frac{1}{2}n\\pi$",
            "0"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 2024-25 Set 13",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$n\\pi$।",
            "steps": [
              "tan θ = 0 ⇒ sin θ = 0 ⇒ θ = nπ, যেখানে n একটি পূর্ণসংখ্যা।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q28",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "যদি sec^(-1)3 = tan^(-1)x হয়, তবে x এর মান কত?",
          "options": [
            "3",
            "$\\sqrt{3}$",
            "$\\sqrt{2}$",
            "$2 \\sqrt{2}$"
          ],
          "correctIndex": 3,
          "sourceTag": "GST A 20-21",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$2 \\sqrt{2}$।",
            "steps": [
              "tan^(-1)x = sec^(-1)√(1+x^2) = sec^(-1)3 ⇒ 1 + x^2 = 9 ⇒ x^2 = 8 ⇒ x = 2√2।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q29",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "cot θ - tan θ = 6/5 হলে, নিচের কোনটি সঠিক?",
          "options": [
            "$\\theta=\\frac{1}{2} \\cos ^{-1}\\left(\\frac{5}{\\sqrt{34}}\\right)$",
            "$\\theta=\\frac{1}{2} \\cos ^{-1}\\left(\\frac{3}{\\sqrt{34}}\\right)$",
            "$\\theta=\\frac{1}{2} \\cos ^{-1}\\left(\\frac{10}{\\sqrt{34}}\\right)$",
            "$\\theta=\\frac{1}{5} \\cos ^{-1}\\left(\\frac{3}{\\sqrt{34}}\\right)$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$\\theta=\\frac{1}{2} \\cos ^{-1}\\left(\\frac{3}{\\sqrt{34}}\\right)$।",
            "steps": [
              "2 cot 2θ = 6/5 ⇒ tan 2θ = 5/3 ⇒ cos 2θ = 3/√34 ⇒ θ = (1/2) cos^(-1)(3/√34)। (শুদ্ধি নোট: প্রদত্ত বিকল্পটি cos 2θ > 0-এর জন্য; সাধারণভাবে tan 2θ = 5/3 হলে cos 2θ = ±3/√34 হতে পারে।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q30",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "tan 20 tan θ = 1 হলে, 0° ≤ θ ≤ 90°, θ এর মান কত?",
          "options": [
            "0°",
            "70°",
            "45°",
            "60°"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "70°।",
            "steps": [
              "tan θ = cot 20° = tan(90° - 20°) = tan 70° ⇒ θ = 70°। (শুদ্ধি নোট: প্রশ্নে tan 20-এ ডিগ্রি চিহ্ন বাদ পড়েছে; এটি মূলত tan 20°, তখন উত্তর 70° সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q31",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "cot θ cot 3θ = 1 সমীকরণের সাধারণ সমাধান-",
          "options": [
            "$(2n + 1)\\frac{\\pi}{4}$",
            "$(2n + 1)\\frac{\\pi}{8}$",
            "$\\frac{n\\pi}{4}$",
            "$(2n - 1)\\frac{\\pi}{2}$"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 18-19",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$(2n + 1)\\frac{\\pi}{8}$।",
            "steps": [
              "cos θ cos 3θ - sin θ sin 3θ = 0 ⇒ cos 4θ = 0 ⇒ 4θ = (2n+1)π/2 ⇒ θ = (2n+1)π/8।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q32",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "sec^2 θ + tan^2 θ = 5/3; 0 < θ < π এর সমাধান কোনটি?",
          "options": [
            "$\\frac{\\pi}{3}, \\frac{5\\pi}{6}$",
            "$-\\frac{\\pi}{6}, \\frac{5\\pi}{6}$",
            "$\\frac{\\pi}{6}, -\\frac{5\\pi}{6}$",
            "$\\frac{\\pi}{6}, \\frac{5\\pi}{6}$"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 21-22 (SET 1)",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$\\frac{\\pi}{6}, \\frac{5\\pi}{6}$।",
            "steps": [
              "1 + 2 tan^2 θ = 5/3 ⇒ tan^2 θ = 1/3 ⇒ tan θ = ±1/√3 ⇒ θ = π/6, 5π/6।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q33",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "2 sin^2 x + 3 cos x - 3 = 0; 0 < x < π হলে, x এর মান কত?",
          "options": [
            "$\\frac{5\\pi}{6}$",
            "$\\frac{2\\pi}{3}$",
            "$\\frac{\\pi}{2}$",
            "$\\frac{\\pi}{3}$"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 21-22 (SET 2)",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$\\frac{\\pi}{3}$।",
            "steps": [
              "2 cos^2 x - 3 cos x + 1 = 0 ⇒ (cos x - 1)(2 cos x - 1) = 0। 0 < x < π ব্যবধিতে cos x = 1/2 ⇒ x = π/3।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q34",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "0 ≤ x ≤ 90° হলে, sin 3x = cos x সমীকরণের সমাধান হবে-",
          "options": [
            "$0°,\\ 45°$",
            "$0°,\\ 22.5°$",
            "$45°,\\ 45°$",
            "$22.5°,\\ 45°$"
          ],
          "correctIndex": 3,
          "sourceTag": "DU A 17-18",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$22.5°,\\ 45°$।",
            "steps": [
              "sin 3x = sin(90° - x) ⇒ 3x = 90° - x ⇒ x = 22.5° এবং 3x = 180° - (90° - x) = 90° + x ⇒ x = 45°। ∴ x = 22.5°, 45°।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q35",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "tan x + tan 3x = 0 এর সমাধান কী হবে?",
          "options": [
            "$\\frac{n\\pi}{4}$",
            "$n\\pi + \\frac{\\pi}{4}$",
            "$n\\pi - \\frac{\\pi}{4}$",
            "$\\frac{n\\pi}{2}$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 20-21 (SET 1)",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$\\frac{n\\pi}{4}$।",
            "steps": [
              "sin 4x / (cos x cos 3x) = 0 ⇒ sin 4x = 0 ⇒ 4x = nπ ⇒ x = nπ/4, n ∈ ℤ। (শুদ্ধি নোট: x = nπ/4-এ n = 4k+2 হলে x = (2k+1)π/2, যেখানে tan x ও tan 3x অসংজ্ঞায়িত; তাই মূল সমীকরণের জন্য n ≠ 4k+2 শর্ত প্রযোজ্য।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q36",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "cos θ = 0 হলে θ এর সাধারণ মান হবে-",
          "options": [
            "$2n\\pi$",
            "$n\\pi$",
            "$n\\pi + \\frac{\\pi}{2}$",
            "$2n\\pi \\pm \\frac{\\pi}{4}$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 19-20 (Group-1)",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$n\\pi + \\frac{\\pi}{2}$।",
            "steps": [
              "cos θ = 0 হলে θ = (2n + 1)π/2 = nπ + π/2। (শুদ্ধি নোট: একই প্রশ্ন ও ট্যাগ (RU C 19-20 (Group-1)) প্রশ্ন #44-এ পুনরাবৃত্ত হয়েছে; চর্চার মূল তালিকায় দুটি আলাদা এন্ট্রি হিসেবে থাকায় উভয়ই অক্ষত রাখা হয়েছে।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q37",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "sin^(-1)a = tan^(-1)(3/4), a = ?",
          "options": [
            "3/5",
            "5/3",
            "3/4",
            "4/3"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 21-22 SET M",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "3/5।",
            "steps": [
              "tan^(-1)(3/4) = sin^(-1)(3/√(4^2+3^2)) = sin^(-1)(3/5) ∴ a = 3/5।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q38",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "sin x = cos x হলে এর মান হবে কোনটি?",
          "options": [
            "$\\frac{\\pi}{2}$",
            "$\\frac{3\\pi}{2}$",
            "$\\frac{5\\pi}{4}$",
            "$\\pi$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 19-20 SET-C",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$\\frac{5\\pi}{4}$।",
            "steps": [
              "tan x = 1 = tan(π/4) ⇒ x = nπ + π/4 ⇒ x = π/4, 5π/4, 9π/4, ...। (শুদ্ধি নোট: প্রশ্নে 'COSX' এর স্থলে cos x হবে এবং 'এর মান' বলতে x-এর একটি সমাধান চাওয়া হয়েছে; 5π/4 একটি বৈধ সমাধান (n=1)।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q39",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "sin θ + cos θ = √2 হলে, 0 ≤ θ ≤ π/2 ব্যবধিতে θ এর মান কত?",
          "options": [
            "$\\frac{\\pi}{2}$",
            "$\\frac{\\pi}{6}$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{3}$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 18-10 SET D",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$\\frac{\\pi}{4}$।",
            "steps": [
              "বর্গ করে 1 + sin 2θ = 2 ⇒ sin 2θ = 1 = sin(π/2) ⇒ 2θ = π/2 ⇒ θ = π/4। (শুদ্ধি নোট: ট্যাগে JU A 18-10 একটি মুদ্রণত্রুটি (সম্ভবত JU A 18-19); চর্চার মূল ট্যাগ অক্ষত রাখা হয়েছে।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q40",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "cot^2 θ - (√3 + 1) cot θ + √3 = 0, 0 < θ < π/2, θ = কত?",
          "options": [
            "$\\frac{\\pi}{6}, \\frac{\\pi}{3}$",
            "$\\frac{\\pi}{4}, \\frac{\\pi}{3}$",
            "$\\frac{\\pi}{3}, \\frac{\\pi}{5}$",
            "$\\frac{\\pi}{6}, \\frac{\\pi}{4}$"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 18-10 SET D",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$\\frac{\\pi}{6}, \\frac{\\pi}{4}$।",
            "steps": [
              "(cot θ - √3)(cot θ - 1) = 0 ⇒ cot θ = √3 বা 1 ⇒ θ = π/6, π/4। (শুদ্ধি নোট: ট্যাগে JU A 18-10 একটি মুদ্রণত্রুটি (সম্ভবত JU A 18-19); চর্চার মূল ট্যাগ অক্ষত রাখা হয়েছে।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch07-inverse-trig:t5:q41",
          "typeId": 40705,
          "formulaIndex": 0,
          "formulaLabel": "সমীকরণ সমাধান",
          "prompt": "যদি cos 4θ = 7/18 এবং 270° ≤ 4θ ≤ 360° হয় তবে cos 2θ এর মান কত?",
          "options": [
            "$- \\frac{5}{6}$",
            "$\\frac{5}{6}$",
            "$± \\frac{5}{6}$",
            "$\\frac{\\sqrt{11}}{6}$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 15-16 SET 4",
          "explanation": {
            "formulaUsed": "সমীকরণ সমাধান",
            "whyThisValue": "$- \\frac{5}{6}$।",
            "steps": [
              "2 cos^2 2θ - 1 = 7/18 ⇒ cos^2 2θ = 25/36 ⇒ cos 2θ = ±5/6। যেহেতু 135° ≤ 2θ ≤ 180°, তাই cos 2θ = -5/6।",
              "________________"
            ]
          }
        }
      ]
    }
  ]
};
