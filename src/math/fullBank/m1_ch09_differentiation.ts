import type { FullBankChapterData } from "../../physics/fullBank/types";

export const FULL_BANK_M1_CH09_DIFFERENTIATION: FullBankChapterData = {
  "subject": "math",
  "paper": 1,
  "chapterNumber": 9,
  "chapterId": "ch09-differentiation",
  "chapterNameBn": "অন্তরীকরণ",
  "sourceKind": "full-md",
  "totalMcqCount": 299,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "ch09-differentiation:t1",
      "title": "অন্তরীকরণের ব্যবহারিক প্রয়োগ",
      "questions": [
        {
          "typeId": 30901,
          "prompt": "$y = x + \\frac{1}{x}$ বক্ররেখাটির ঢাল শূন্য হলে এর মান -",
          "options": [
            "$-\\frac{1}{2}$",
            "$\\frac{1}{2}$",
            "$\\pm 3$",
            "$\\pm 2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্তরীকরণের ব্যবহারিক প্রয়োগ",
            "whyThisValue": "$\\pm 2$।",
            "steps": [
              "$\\frac{dy}{dx} = 1 - \\frac{1}{x^2} = 0 \\Rightarrow x^2 = 1 \\Rightarrow x = \\pm 1$। যখন $x = 1$, $y = 1 + 1 = 2$ এবং যখন $x = -1$, $y = -1 - 1 = -2$। অতএব মান $\\pm 2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t1:q1",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণের ব্যবহারিক প্রয়োগ",
          "sourceTag": "GST A 24-25"
        },
        {
          "typeId": 30901,
          "prompt": "$k$-এর কোন মনের জন্য $y = kx(1-x)$ বক্ররেখার মূলবিন্দুতে স্পর্শকটি অক্ষের সাথে $30^\\circ$ কোণ উৎপন্ন করে?",
          "options": [
            "$\\frac{1}{\\sqrt{3}}$",
            "$\\sqrt{3}$",
            "$\\frac{\\sqrt{3}}{2}$",
            "$1$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অন্তরীকরণের ব্যবহারিক প্রয়োগ",
            "whyThisValue": "$\\frac{1}{\\sqrt{3}}$।",
            "steps": [
              "$y = kx - kx^2 \\Rightarrow \\frac{dy}{dx} = k - 2kx$। $(0, 0)$ বিন্দুতে $\\frac{dy}{dx} = \\tan 30^\\circ \\Rightarrow k = \\frac{1}{\\sqrt{3}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t1:q2",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণের ব্যবহারিক প্রয়োগ",
          "sourceTag": "GST A 23-24"
        },
        {
          "typeId": 30901,
          "prompt": "একটি বস্তুর সরণ ও সময়ের সম্পর্ক $x = 5t^2 + 2t + 3$ দ্বারা প্রকাশিত হলে বস্তুটির প্রাথমিক বেগ কত?",
          "options": [
            "$2 \\text{ ms}^{-1}$",
            "$5 \\text{ ms}^{-1}$",
            "$7 \\text{ ms}^{-1}$",
            "$10 \\text{ ms}^{-1}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অন্তরীকরণের ব্যবহারিক প্রয়োগ",
            "whyThisValue": "$2 \\text{ ms}^{-1}$।",
            "steps": [
              "$v = \\frac{dx}{dt} = 10t + 2$। প্রাথমিক বেগ ($t = 0$): $v(0) = 10(0) + 2 = 2 \\text{ ms}^{-1}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t1:q3",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণের ব্যবহারিক প্রয়োগ",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 30901,
          "prompt": "$y = x^2 - 4x + 4$ হলে, কোন বিন্দুতে $\\frac{dy}{dx} = 0$ হবে?",
          "options": [
            "$(0, 2)$",
            "$(2, 0)$",
            "$(-2, 0)$",
            "$(0, -2)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অন্তরীকরণের ব্যবহারিক প্রয়োগ",
            "whyThisValue": "$(2, 0)$।",
            "steps": [
              "$\\frac{dy}{dx} = 2x - 4 = 0 \\Rightarrow x = 2$। অতএব $y = 2^2 - 4(2) + 4 = 0$। বিন্দু $(2, 0)$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t1:q4",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণের ব্যবহারিক প্রয়োগ",
          "sourceTag": "JU A 23-24 SET-P"
        },
        {
          "typeId": 30901,
          "prompt": "$y = x^2 - 4x + 4$ হলে কোন বিন্দুতে $\\frac{dy}{dx} = 2$ হবে?",
          "options": [
            "$(1, 3)$",
            "$(3, 1)$",
            "$(-3, 1)$",
            "$(-1, 3)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অন্তরীকরণের ব্যবহারিক প্রয়োগ",
            "whyThisValue": "$(3, 1)$।",
            "steps": [
              "$\\frac{dy}{dx} = 2x - 4 = 2 \\Rightarrow x = 3$। অতএব $y = 3^2 - 4(3) + 4 = 1$। বিন্দু $(3, 1)$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t1:q5",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণের ব্যবহারিক প্রয়োগ",
          "sourceTag": "JU A 23-24 SET-L"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "ch09-differentiation:t2",
      "title": "মূল নিয়মে অন্তরক সহগ",
      "questions": [
        {
          "typeId": 30902,
          "prompt": "$\\lim_{h \\to 0} \\frac{\\ln(2+h) - \\ln 2}{h}$ এর মান কোনটি?",
          "options": [
            "$\\sqrt{e}$",
            "$\\frac{1}{2}$",
            "$e^2$",
            "$\\frac{1}{3}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মূল নিয়মে অন্তরক সহগ",
            "whyThisValue": "$\\frac{1}{2}$।",
            "steps": [
              "$\\lim_{h \\to 0} \\frac{\\ln\\left(\\frac{2+h}{2}\\right)}{h} = \\lim_{h \\to 0} \\frac{\\ln\\left(1 + \\frac{h}{2}\\right)}{h} = \\frac{1}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t2:q1",
          "formulaIndex": 0,
          "formulaLabel": "মূল নিয়মে অন্তরক সহগ",
          "sourceTag": "CU A 20-21"
        },
        {
          "typeId": 30902,
          "prompt": "$f(x) = |x - 1|$ হলে, $f'(1)$ এর মান-",
          "options": [
            "$1$",
            "$-1$",
            "$0$",
            "অসংজ্ঞায়িত"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মূল নিয়মে অন্তরক সহগ",
            "whyThisValue": "অসংজ্ঞায়িত।",
            "steps": [
              "বাম অন্তরক $f'(1^-) = \\lim_{h \\to 0^-} \\frac{|h|}{h} = -1$ এবং ডান অন্তরক $f'(1^+) = \\lim_{h \\to 0^+} \\frac{|h|}{h} = 1$। যেহেতু $f'(1^-) \\neq f'(1^+)$, তাই $f'(1)$ অসংজ্ঞায়িত।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t2:q2",
          "formulaIndex": 0,
          "formulaLabel": "মূল নিয়মে অন্তরক সহগ",
          "sourceTag": "JU A 11-12 SET 1, JU A 11-12 SET 4"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "ch09-differentiation:t3",
      "title": "n তম অন্তরক সহগ",
      "questions": [
        {
          "typeId": 30903,
          "prompt": "$y = 1 + x + x^2 + \\cdots + x^{10}$ হলে $y_9 = ?$",
          "options": [
            "$10!$",
            "$9!$",
            "$9!(1 + x)$",
            "$9!(1 + 10x)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "n তম অন্তরক সহগ",
            "whyThisValue": "$9!(1 + 10x)$।",
            "steps": [
              "$9$ বার অন্তরীকরণ করলে $x^8$ পর্যন্ত সকল পদ শূন্য হয়ে যায়। $\\frac{d^9}{dx^9}(x^9) = 9!$ এবং $\\frac{d^9}{dx^9}(x^{10}) = 10!,x$। অতএব $y_9 = 9! + 10!,x = 9!(1 + 10x)$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t3:q1",
          "formulaIndex": 0,
          "formulaLabel": "n তম অন্তরক সহগ",
          "sourceTag": "RU C 25-26 (Shift-2)"
        },
        {
          "typeId": 30903,
          "prompt": "$y = \\frac{1}{x}$ হলে, $y_n =$ কত?",
          "options": [
            "$\\frac{n!}{x^{n+1}}$",
            "$\\frac{(-1)^n n!}{x^{n+1}}$",
            "$\\frac{(-1)^{n+1} n!}{x^{n+1}}$",
            "$\\frac{(-1)^{n+1} n!}{x^{n+1}}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "n তম অন্তরক সহগ",
            "whyThisValue": "$\\frac{(-1)^n n!}{x^{n+1}}$।",
            "steps": [
              "$y = x^{-1}$, $y_1 = (-1)x^{-2}$, $y_2 = \\frac{(-1)^2 \\cdot 2!}{x^3}$, $y_3 = \\frac{(-1)^3 \\cdot 3!}{x^4}$। অতএব $y_n = \\frac{(-1)^n n!}{x^{n+1}}$। (শুদ্ধি নোট: অপশন গ ও ঘ অভিন্ন; সঠিক উত্তর খ।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t3:q2",
          "formulaIndex": 0,
          "formulaLabel": "n তম অন্তরক সহগ",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 30903,
          "prompt": "$\\cos 3x$ এর $n$ তম অন্তরক সহগ কোনটি?",
          "options": [
            "$3^n \\sin\\left(\\frac{n\\pi}{2} + 3x\\right)$",
            "$3^n \\cos 3x$",
            "$3^n \\sin 3x$",
            "$3^n \\cos\\left(\\frac{n\\pi}{2} + 3x\\right)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "n তম অন্তরক সহগ",
            "whyThisValue": "$3^n \\cos\\left(\\frac{n\\pi}{2} + 3x\\right)$।",
            "steps": [
              "$y = \\cos 3x \\Rightarrow y_1 = 3\\cos\\left(\\frac{\\pi}{2} + 3x\\right) \\Rightarrow y_2 = 3^2 \\cos\\left(2\\cdot\\frac{\\pi}{2} + 3x\\right) \\therefore y_n = 3^n \\cos\\left(\\frac{n\\pi}{2} + 3x\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t3:q3",
          "formulaIndex": 0,
          "formulaLabel": "n তম অন্তরক সহগ",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 30903,
          "prompt": "$y_1 = \\frac{1}{x}$ হলে, $y_n =$ কত?",
          "options": [
            "$\\frac{(n-1)!}{x^{n-1}}$",
            "$\\frac{(-1)^n n!}{x^n}$",
            "$\\frac{(-1)^{n-1} (n-1)!}{x^n}$",
            "$\\frac{(-1)^n n!}{x^{n+1}}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "n তম অন্তরক সহগ",
            "whyThisValue": "$\\frac{(-1)^{n-1} (n-1)!}{x^n}$।",
            "steps": [
              "$y = \\ln x \\Rightarrow y_1 = \\frac{1}{x}$ হলে, $y_n = \\frac{(-1)^{n-1}(n-1)!}{x^n}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t3:q4",
          "formulaIndex": 0,
          "formulaLabel": "n তম অন্তরক সহগ",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 30903,
          "prompt": "$\\frac{d^n}{dx^n}(x^n)$ এর মান কোনটি?",
          "options": [
            "$n!$",
            "$x$",
            "$1$",
            "$0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "n তম অন্তরক সহগ",
            "whyThisValue": "$n!$।",
            "steps": [
              "$\\frac{d}{dx}(x^n) = nx^{n-1}$, $\\frac{d^2}{dx^2}(x^n) = n(n-1)x^{n-2}$, ..., $\\frac{d^n}{dx^n}(x^n) = n(n-1)(n-2)\\cdots 1 = n!$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t3:q5",
          "formulaIndex": 0,
          "formulaLabel": "n তম অন্তরক সহগ",
          "sourceTag": "DIN.B 17, BAFSC 23, RU C 12-13, অসীম স্যার, কেতাব স্যার"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "ch09-differentiation:t4",
      "title": "লিমিট",
      "questions": [
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{1 - e^{-2x}}{\\ln(1 + x)}, [0 < x < 1]$ এর মান কোনটি?",
          "options": [
            "$-2$",
            "$0$",
            "$1$",
            "$2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$2$।",
            "steps": [
              "এখানে $x \\to 0$ হলে লব ও হর উভয়ই $0$ হয়। ল'হপিটালের সূত্র প্রয়োগ করে, $\\lim_{x \\to 0} \\frac{1-e^{-2x}}{\\ln(1+x)} = \\lim_{x \\to 0} \\frac{2e^{-2x}}{\\frac{1}{1+x}} = \\lim_{x \\to 0} 2e^{-2x}(1+x) = 2e^0(1+0) = 2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q1",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "BUP 25-26 (FST)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to y} \\frac{\\sin x - \\sin y}{x-y} =$ কত?",
          "options": [
            "$\\sin y$",
            "$\\cos y$",
            "$\\sec y$",
            "$\\operatorname{cosec} y$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$\\cos y$।",
            "steps": [
              "অন্তরকের সংজ্ঞা অনুযায়ী $f'(a) = \\lim_{x \\to a} \\frac{f(x) - f(a)}{x-a}$। এখানে $f(x) = \\sin x$ ও $a = y$ হলে প্রদত্ত সীমাটি $f'(y) = \\cos y$। বিকল্পভাবে, $\\lim_{x \\to y} \\frac{2\\cos\\left(\\frac{x+y}{2}\\right)\\sin\\left(\\frac{x-y}{2}\\right)}{x-y} = \\lim_{x \\to y} \\cos\\left(\\frac{x+y}{2}\\right) \\cdot \\lim_{x \\to y} \\frac{\\sin\\left(\\frac{x-y}{2}\\right)}{\\frac{x-y}{2}} = \\cos y \\cdot 1 = \\cos y$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q2",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "KhU Unit-A 2025-26, KhU A 25-26"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{\\ln (1+x)}{x} = ?$",
          "options": [
            "$0$",
            "$0.5$",
            "$-1$",
            "$1$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1$।",
            "steps": [
              "L'Hôpital's Rule প্রয়োগ করে $\\lim_{x \\to 0} \\frac{\\ln(1+x)}{x} = \\lim_{x \\to 0} \\frac{\\frac{1}{1+x}}{1} = 1$। অথবা ধারা বিস্তৃতি $\\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\cdots$ থেকেও মান $1$ পাওয়া যায়।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q3",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "JnU A 25-26, DU A 24-25"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{(1 - \\cos x)}{x^2 \\cos x} = ?$",
          "options": [
            "$1$",
            "$1/2$",
            "$0$",
            "$\\infty$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1/2$।",
            "steps": [
              "$\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2 \\cos x} = \\lim_{x \\to 0} \\frac{2\\sin^2(x/2)}{x^2 \\cos x} = \\frac{1}{2} \\lim_{x \\to 0} \\left(\\frac{\\sin(x/2)}{x/2}\\right)^2 \\frac{1}{\\cos x} = \\frac{1}{2} \\cdot 1^2 \\cdot \\frac{1}{1} = \\frac{1}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q4",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU C 25-26 (Shift-1), RU C 25-26 (Group-1)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{\\cos 2x - \\cos 3x}{x^2}=?$",
          "options": [
            "$\\frac{1}{5}$",
            "$\\frac{5}{2}$",
            "$\\frac{5}{4}$",
            "$0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$\\frac{5}{2}$।",
            "steps": [
              "$\\lim_{x \\to 0} \\frac{\\cos 2x - \\cos 3x}{x^2} = \\lim_{x \\to 0} \\frac{2\\sin\\frac{5x}{2}\\sin\\frac{x}{2}}{x^2} = 2 \\cdot \\frac{5}{2} \\cdot \\frac{1}{2} = \\frac{5}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q5",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "CU A 25-26"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{8^x - 2^x}{x}$ এর মান কত?",
          "options": [
            "$\\ln 4$",
            "$\\ln 16$",
            "$\\ln 2$",
            "$1$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$\\ln 4$।",
            "steps": [
              "$\\lim_{x \\to 0} \\frac{8^x - 2^x}{x} = \\lim_{x \\to 0} \\frac{8^x \\ln 8 - 2^x \\ln 2}{1}$ [L'Hôpital's rule] $= \\ln 8 - \\ln 2 = \\ln\\frac{8}{2} = \\ln 4$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q6",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "DU A 25-26"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{\\tan^{-1} 2x}{x} =$ কত?",
          "options": [
            "$1$",
            "$0$",
            "$2$",
            "$-1$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$2$।",
            "steps": [
              "$\\lim_{x \\to 0} \\frac{\\tan^{-1}2x}{x} = \\lim_{x \\to 0} \\frac{\\tan^{-1}2x}{2x} \\times 2 = 1 \\times 2 = 2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q7",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "BUP FST 24-25"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to \\frac{\\pi}{2}}(1 - \\sin x) \\tan x = ?$",
          "options": [
            "$1$",
            "$0$",
            "$-1$",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$0$।",
            "steps": [
              "ধরি $x = \\frac{\\pi}{2} - h$, $h \\to 0$। তখন $\\lim_{h \\to 0} (1 - \\cos h)\\cot h = \\lim_{h \\to 0} \\frac{2\\sin^2(h/2)\\cos h}{2\\sin(h/2)\\cos(h/2)} = \\lim_{h \\to 0} \\frac{\\sin(h/2)\\cos h}{\\cos(h/2)} = 0$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q8",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU C 25-26 (Shift-2)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{\\ln(1+x)}{x}$ এর মান-",
          "options": [
            "$1$",
            "$-1$",
            "$\\frac{1}{2}$",
            "$-\\frac{1}{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\cdots \\therefore \\lim_{x \\to 0} \\frac{\\ln(1+x)}{x} = 1$। (বিকল্প: L'Hôpital নিয়মে $\\lim_{x \\to 0} \\frac{1/(1+x)}{1} = 1$)।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q9",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "Jnu A 24-25(Shift-1)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{\\tan^{-1}2x}{x} = ?$",
          "options": [
            "$1$",
            "$0$",
            "$2$",
            "$\\frac{1}{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$2$।",
            "steps": [
              "$\\lim_{x \\to 0} \\frac{\\tan^{-1} 2x}{x} = \\left(\\lim_{2x \\to 0} \\frac{\\tan^{-1} 2x}{2x}\\right) \\times 2 = 1 \\times 2 = 2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q10",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "Jnu A 24-25(Shift-2), RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 1} \\frac{x-1}{\\sqrt{x}-1} = ?$",
          "options": [
            "$1$",
            "$0$",
            "$2$",
            "$\\infty$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$2$।",
            "steps": [
              "$\\lim_{x \\to 1} \\frac{x-1}{\\sqrt{x}-1} = \\lim_{x \\to 1} \\frac{(\\sqrt{x}-1)(\\sqrt{x}+1)}{\\sqrt{x}-1} = \\lim_{x \\to 1}(\\sqrt{x}+1) = 1+1 = 2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q11",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "BUP FST 23-24"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{1-\\cos x}{x}$ এর মান কত?",
          "options": [
            "$1$",
            "$x$",
            "$\\infty$",
            "$0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$0$।",
            "steps": [
              "$\\lim_{x \\to 0} \\frac{1-\\cos x}{x} = \\lim_{x \\to 0} \\frac{2\\sin^2(x/2)}{x} = \\lim_{x \\to 0} \\frac{\\sin(x/2)}{x/2} \\cdot \\sin(x/2) = 1 \\cdot 0 = 0$। বিকল্পে L'Hôpital নিয়মে $\\lim_{x \\to 0} \\frac{\\sin x}{1} = 0$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q12",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "Jnu A 24-25 (Shift-3)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} (1+x)^{1/x}$ এর মান কোনটি?",
          "options": [
            "$1$",
            "$0$",
            "$e$",
            "$\\frac{1}{e}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$e$।",
            "steps": [
              "এটি একটি আদর্শ সীমা: $\\lim_{x \\to 0} (1+x)^{1/x} = e$। কারণ $e = \\lim_{n \\to \\infty} \\left(1 + \\frac{1}{n}\\right)^n$ এবং $x = \\frac{1}{n}$ ধরলে $x \\to 0$ হলে $n \\to \\infty$ হয়।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q13",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "JU A 24-25 SET-2"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to \\infty} \\frac{\\sqrt{x^2 - 1}}{x + 1} = ?$",
          "options": [
            "$\\infty$",
            "$-\\infty$",
            "$1$",
            "$-1$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\lim_{x \\to \\infty} \\frac{\\sqrt{x^2 - 1}}{x + 1} = \\lim_{x \\to \\infty} \\frac{x\\sqrt{1 - \\frac{1}{x^2}}}{x\\left(1 + \\frac{1}{x}\\right)} = \\frac{\\sqrt{1}}{1} = 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q14",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "BUP FST 22-23"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{e^x - 2e^{3x} + e^{5x}}{x^2}$ এর মান কত?",
          "options": [
            "$4$",
            "$2$",
            "$0$",
            "$1$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$4$।",
            "steps": [
              "$x=0$ বসালে $\\frac{0}{0}$ আকার। প্রথমবার L'Hôpital's rule প্রয়োগ করে $\\lim_{x \\to 0} \\frac{e^x - 6e^{3x} + 5e^{5x}}{2x}$ ($\\frac{0}{0}$ আকার)। দ্বিতীয়বার প্রয়োগ করে $\\lim_{x \\to 0} \\frac{e^x - 18e^{3x} + 25e^{5x}}{2} = \\frac{1 - 18 + 25}{2} = \\frac{8}{2} = 4$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q15",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "CU A 23-24"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to -4} \\left( \\frac{x+4}{x^2+2x-8} \\right)$ এর মান কত?",
          "options": [
            "$0$",
            "$-\\frac{1}{6}$",
            "$\\frac{1}{2}$",
            "$\\infty$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$-\\frac{1}{6}$।",
            "steps": [
              "$\\lim_{x \\to -4} \\frac{x+4}{(x+4)(x-2)} = \\lim_{x \\to -4} \\frac{1}{x-2} = -\\frac{1}{6}$। বিকল্প: L'Hôpital নিয়মে $\\lim_{x \\to -4} \\frac{1}{2x+2} = -\\frac{1}{6}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q16",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "JnU A 17-18"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{e^{x}}{x}=?$",
          "options": [
            "$1$",
            "$0$",
            "$2$",
            "none"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "none।",
            "steps": [
              "L.H.L $= \\lim_{x \\to 0^-} \\frac{e^x}{x} = -\\infty$ এবং R.H.L $= \\lim_{x \\to 0^+} \\frac{e^x}{x} = +\\infty$। যেহেতু L.H.L $\\neq$ R.H.L, তাই লিমিটের অস্তিত্ব নেই।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q17",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU C 24-25"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to \\infty} 2^{x} \\sin \\frac{y}{2^{x}}=?$",
          "options": [
            "$y$",
            "$2$",
            "$2^y$",
            "$\\infty$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$y$।",
            "steps": [
              "$\\lim_{x \\to \\infty} 2^x \\sin\\left(\\frac{y}{2^x}\\right) = \\lim_{\\frac{y}{2^x} \\to 0} \\frac{\\sin\\left(\\frac{y}{2^x}\\right)}{\\frac{y}{2^x}} \\cdot y = 1 \\cdot y = y$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q18",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "GST A 23-24"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x\\to\\infty} \\frac{x^2 - 7x}{5x^2 - 3x}$ এর মান কোনটি?",
          "options": [
            "$-\\frac{7}{5}$",
            "$\\frac{7}{3}$",
            "$\\frac{1}{2}$",
            "$\\frac{1}{5}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$\\frac{1}{5}$।",
            "steps": [
              "$\\lim_{x \\to \\infty} \\frac{x^2 - 7x}{5x^2 - 3x} = \\lim_{x \\to \\infty} \\frac{1 - \\frac{7}{x}}{5 - \\frac{3}{x}} = \\frac{1}{5}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q19",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "JU A 24-25 [Set : 4], JU A 24-25 [SET:4]"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{e^{x}-e^{-x}-2 x}{x-\\sin x}$ এর মান কোনটি?",
          "options": [
            "$0$",
            "$1$",
            "$2$",
            "$3$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$2$।",
            "steps": [
              "L'Hôpital's rule পরপর তিনবার প্রয়োগ করে: $\\lim_{x \\to 0} \\frac{e^x + e^{-x} - 2}{1 - \\cos x} = \\lim_{x \\to 0} \\frac{e^x - e^{-x}}{\\sin x} = \\lim_{x \\to 0} \\frac{e^x + e^{-x}}{\\cos x} = \\frac{1+1}{1} = 2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q20",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "KhU A 17-18"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = ?$",
          "options": [
            "$\\cos x$",
            "$2$",
            "$\\sin x$",
            "$\\frac{1}{2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$\\frac{1}{2}$।",
            "steps": [
              "$\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\lim_{x \\to 0} \\frac{2\\sin^2(x/2)}{x^2} = \\frac{1}{2} \\lim_{x \\to 0} \\left(\\frac{\\sin(x/2)}{x/2}\\right)^2 = \\frac{1}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q21",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "BUP FST 21-22, RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{xe^{-x}}{x} = ?$",
          "options": [
            "$0$",
            "$1$",
            "$-1$",
            "$2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\lim_{x \\to 0} \\frac{xe^{-x}}{x} = \\lim_{x \\to 0} e^{-x} = e^0 = 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q22",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "BUP FST 21-22"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 1} \\frac{2 x^{3}-(2 k+1) x^{2}+2 x+k}{x-1}=-6$ হলে, $k$ এর মান কত?",
          "options": [
            "$5$",
            "$-3$",
            "$-\\frac{1}{2}$",
            "$3$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$3$।",
            "steps": [
              "$x = 1$ হলে হর শূন্য; সীমামান সসীম হওয়ার জন্য লবও শূন্য হতে হবে: $2 - (2k+1) + 2 + k = 3 - k = 0 \\Rightarrow k = 3$। যাচাই (L'Hôpital): $\\lim_{x \\to 1}{6x^2 - 2(2k+1)x + 2} = 6 - 4k = -6 \\Rightarrow k = 3$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q23",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to \\infty} 2^x \\sin\\left(\\frac{a}{2^x}\\right)$ এর মান কোনটি?",
          "options": [
            "$\\infty$",
            "$0$",
            "$1$",
            "$a$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$a$।",
            "steps": [
              "$\\frac{a}{2^x} = \\theta$ ধরলে $2^x = \\frac{a}{\\theta}$ এবং $\\theta \\to 0$। তাই $\\lim_{\\theta \\to 0} \\frac{a}{\\theta} \\sin\\theta = a \\lim_{\\theta \\to 0} \\frac{\\sin\\theta}{\\theta} = a$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q24",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "CU-A 22-23 (Shift-4)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to \\frac{\\pi}{2}} \\frac{1-\\sin x}{\\cos x}=?$",
          "options": [
            "$\\frac{1}{2}$",
            "$2$",
            "$0$",
            "$1$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$0$।",
            "steps": [
              "এটি $\\frac{0}{0}$ আকার। L'Hôpital's rule প্রয়োগ করে $\\lim_{x \\to \\frac{\\pi}{2}} \\frac{-\\cos x}{-\\sin x} = \\lim_{x \\to \\frac{\\pi}{2}} \\cot x = 0$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q25",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to \\pi} \\frac{\\sin x}{\\pi - x}$ সমান কত?",
          "options": [
            "$\\pi$",
            "$\\infty$",
            "$1$",
            "$0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1$।",
            "steps": [
              "ধরি $h = \\pi - x \\Rightarrow x = \\pi - h$ এবং $h \\to 0$। তাহলে $\\lim_{h \\to 0} \\frac{\\sin(\\pi - h)}{h} = \\lim_{h \\to 0} \\frac{\\sin h}{h} = 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q26",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "JnU A 16-17"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{\\ln(1+x)}{x}$ এর মান কোনটি?",
          "options": [
            "$1$",
            "$0$",
            "$e$",
            "$\\frac{1}{e}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1$।",
            "steps": [
              "L'Hôpital's rule প্রয়োগ করে $\\lim_{x \\to 0} \\frac{1}{1+x} = \\frac{1}{1+0} = 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q27",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "JU A 24-25 [Set : 6]"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to \\infty} x^2 \\left( \\frac{2}{x^4+1} + \\frac{3}{x^3+7} + \\frac{5}{x^2+1} + \\frac{6}{x^2-5} \\right)$ এর মান কত?",
          "options": [
            "$8$",
            "$10$",
            "$11$",
            "$16$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$11$।",
            "steps": [
              "$\\lim_{x \\to \\infty} \\left(\\frac{2}{x^2 + 1/x^2} + \\frac{3}{x + 7/x^2} + \\frac{5}{1 + 1/x^2} + \\frac{6}{1 - 5/x^2}\\right) = 0 + 0 + 5 + 6 = 11$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q28",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "GST A 22-23"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to \\infty} \\frac{4 + 3x - x^2}{7 + 2x + 3x^2}$ এর সঠিক মান কোনটি?",
          "options": [
            "$\\frac{4}{7}$",
            "$\\frac{3}{2}$",
            "$-\\frac{1}{3}$",
            "$\\frac{1}{3}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$-\\frac{1}{3}$।",
            "steps": [
              "$\\lim_{x \\to \\infty} \\frac{\\frac{4}{x^2} + \\frac{3}{x} - 1}{\\frac{7}{x^2} + \\frac{2}{x} + 3} = -\\frac{1}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q29",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "JU A 24-25 SET-7, DIN.B 17"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{e^x - 1}{x}$ এর মান কোনটি?",
          "options": [
            "$1$",
            "$0$",
            "$e$",
            "$\\frac{1}{e}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1$।",
            "steps": [
              "স্ট্যান্ডার্ড লিমিটের সূত্র অনুযায়ী $\\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q30",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "JU A 24-25 SET-10"
        },
        {
          "typeId": 30904,
          "prompt": "$\\frac{x^{n}-a^{n}}{x-a}$ নিঃশেষে বিভাজ্য হলে, ভাগফলের সর্বোচ্চ ঘাত কত?",
          "options": [
            "$1$",
            "$n$",
            "$n - 1$",
            "$n - 2$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$n - 1$।",
            "steps": [
              "বহুপদী বিভাজনের মাধ্যমে $x^n - a^n = (x-a)(x^{n-1} + x^{n-2}a + \\cdots + a^{n-1})$। সুতরাং ভাগফলের সর্বোচ্চ ঘাত $n - 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q31",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{e^{5x} + e^{-5x} - 2}{x^2} =$ কত?",
          "options": [
            "$-2$",
            "$0$",
            "$25$",
            "$50$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$25$।",
            "steps": [
              "$e^{5x} = 1 + 5x + \\frac{25x^2}{2!} + \\cdots$ এবং $e^{-5x} = 1 - 5x + \\frac{25x^2}{2!} - \\cdots$। সুতরাং $\\lim_{x \\to 0} \\frac{25x^2}{x^2} = 25$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q32",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "GST A 21-22"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^{x + 3}$",
          "options": [
            "$1/e$",
            "$e$",
            "$e^2$",
            "$1$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$e$।",
            "steps": [
              "$\\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^{x+3} = \\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x \\cdot \\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^3 = e \\cdot 1^3 = e$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q33",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "BUP FST 18 19, BUP FST 18-19"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{(e^x - 1) \\tan^2 x}{x^3} =$ কত?",
          "options": [
            "$1$",
            "$\\frac{\\sqrt{3}}{\\sqrt{2}}$",
            "$4$",
            "$3$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\lim_{x \\to 0} \\left(\\frac{e^x - 1}{x}\\right) \\times \\left(\\frac{\\tan x}{x}\\right)^2 = 1 \\times 1^2 = 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q34",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x\\to\\infty} \\left(\\frac{x}{1+x}\\right)^x$ এর মান কোনটি?",
          "options": [
            "$1$",
            "$0$",
            "$e$",
            "$\\frac{1}{e}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$\\frac{1}{e}$।",
            "steps": [
              "$\\lim_{x \\to \\infty} \\left(\\frac{x}{1+x}\\right)^x = \\lim_{x \\to \\infty} \\frac{1}{\\left(1+\\frac{1}{x}\\right)^x} = \\frac{1}{e}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q35",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "JU A 2024-25 Set 13"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{h \\to 0} \\frac{e^{2(x + h)} - e^{2x}}{h} = ?$",
          "options": [
            "$e^x$",
            "$e^{2x}$",
            "$1/2, e^{2x}$",
            "$2e^{2x}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$2e^{2x}$।",
            "steps": [
              "$\\lim_{h \\to 0} \\frac{e^{2(x+h)} - e^{2x}}{h} = \\frac{d}{dx}(e^{2x}) = 2e^{2x}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q36",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "CU-A 19-20 Set-1"
        },
        {
          "typeId": 30904,
          "prompt": "$y = \\cot x$ ফাংশনটি কোন বিন্দুতে বিচ্ছিন্ন?",
          "options": [
            "$\\pi$",
            "$\\pi/2$",
            "$2\\pi/3$",
            "$3\\pi/2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$\\pi$।",
            "steps": [
              "$y = \\cot x = \\frac{\\cos x}{\\sin x}$। $x = \\pi$ হলে $\\sin x = 0$ হয়, ফলে $\\cot x$ অসংজ্ঞায়িত হয়। তাই ফাংশনটি $\\pi$ বিন্দুতে বিচ্ছিন্ন।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q37",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "BUP FST 17-18, RU C 14-15, অসীম স্যার"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to \\infty} \\left(1+\\frac{1}{x}\\right)^x$ এর মান কোনটি?",
          "options": [
            "$1$",
            "$\\infty$",
            "$0$",
            "$e$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$e$।",
            "steps": [
              "সূত্রানুসারে $\\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x = e$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q38",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "JU A 23-24 SET-I"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to -\\infty} \\frac{\\sqrt{x^2+2x}}{-x}$ এর মান হলো-",
          "options": [
            "$1$",
            "$\\infty$",
            "$-\\infty$",
            "$-1$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\lim_{x \\to -\\infty} \\frac{|x|\\sqrt{1+\\frac{2}{x}}}{-x}$। যেহেতু $x \\to -\\infty$, তাই $|x| = -x$। ফলে মান $\\lim_{x \\to -\\infty} \\sqrt{1+\\frac{2}{x}} = 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q39",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "DU A 19-20"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{\\sqrt{1+2x} - \\sqrt{1-3x}}{x} =$ কত?",
          "options": [
            "$5$",
            "$-5$",
            "$5/2$",
            "$5/3$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$5/2$।",
            "steps": [
              "L'Hôpital's rule প্রয়োগ করে $\\lim_{x \\to 0} \\left(\\frac{2}{2\\sqrt{1+2x}} - \\frac{-3}{2\\sqrt{1-3x}}\\right) = 1 + \\frac{3}{2} = \\frac{5}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q40",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to \\infty} \\frac{3^x - 3^{-x}}{3^x + 3^{-x}}$ এর মান কত?",
          "options": [
            "$1$",
            "$0$",
            "$2$",
            "$-1$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\lim_{x \\to \\infty} \\frac{3^x(1 - 3^{-2x})}{3^x(1 + 3^{-2x})} = \\frac{1 - 0}{1 + 0} = 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q41",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 3} \\frac{x^2 - 9}{x^2 - 5x + 6}$ এর মান কোনটি?",
          "options": [
            "$6$",
            "$0$",
            "$-6$",
            "$2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$6$।",
            "steps": [
              "L'Hôpital's rule প্রয়োগ করে $\\lim_{x \\to 3} \\frac{2x}{2x - 5} = \\frac{6}{6 - 5} = 6$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q42",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "JU A 23-24 SET-N"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{1-\\cos x}{x}$ এর মান হবে-",
          "options": [
            "$\\frac{1}{2}$",
            "$1$",
            "$-\\frac{1}{2}$",
            "$0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$0$।",
            "steps": [
              "$\\lim_{x \\to 0} \\frac{1 - \\cos x}{x} = \\lim_{x \\to 0} \\frac{\\sin x}{1} = 0$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q43",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "CU A 18-19"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} (1 + 4x)^{\\frac{3x + 2}{x}}$ এর মান কত?",
          "options": [
            "$e^2$",
            "$e^{3/4}$",
            "$e^3$",
            "$e^8$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$e^8$।",
            "steps": [
              "টেকনিক: $\\lim_{x \\to 0} (1+mx)^{\\frac{n}{x}} = e^{nm}$। এখানে $\\lim_{x \\to 0} (1+4x)^{3 + \\frac{2}{x}} = e^{4 \\cdot 2} = e^8$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q44",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 30904,
          "prompt": "$(1, 6)$ বিন্দুতে $y = x^2 + 5$ বক্ররেখাটি কেমন হবে?",
          "options": [
            "ক্রমহ্রাসমান",
            "ক্রমবর্ধমান",
            "কমবেও না বাড়বেও না",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "ক্রমবর্ধমান।",
            "steps": [
              "$y = x^2 + 5 \\implies \\frac{dy}{dx} = 2x$। $(1, 6)$ বিন্দুতে $\\frac{dy}{dx} = 2 \\cdot 1 = 2 > 0$; যা ক্রমবর্ধমান। (শুদ্ধি নোট: অফ-টাইপ প্লেসমেন্ট — এটি ক্রমবর্ধমান/ক্রমহ্রাসমান ফাংশনের প্রশ্ন, লিমিট (টাইপ ৪) নয়।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q45",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0}(1+x)^{\\frac{1}{x}}$ এর মান কোনটি?",
          "options": [
            "$1$",
            "$0$",
            "$e$",
            "$1/e$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$e$।",
            "steps": [
              "এটি একটি আদর্শ সীমা: $\\lim_{x \\to 0} (1+x)^{\\frac{1}{x}} = e$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q46",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "JU A 23-24 SET-M"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to \\infty} {\\ln(2x - 1) - \\ln(x + 5)} =$ কত?",
          "options": [
            "$-\\ln 2$",
            "$\\ln 2$",
            "$2$",
            "$-2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$\\ln 2$।",
            "steps": [
              "$\\lim_{x \\to \\infty} {\\ln(2x - 1) - \\ln(x + 5)} = \\lim_{x \\to \\infty} \\ln\\left(\\frac{2x - 1}{x + 5}\\right) = \\ln\\left(\\frac{2}{1}\\right) = \\ln 2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q47",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{\\sin x}{\\tan^{-1}(3x)} = ?$",
          "options": [
            "$0$",
            "$1/3$",
            "$1$",
            "$3$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1/3$।",
            "steps": [
              "$\\lim_{x \\to 0} \\frac{\\sin x}{x} \\cdot \\frac{3x}{\\tan^{-1}(3x)} \\cdot \\frac{1}{3} = 1 \\cdot 1 \\cdot \\frac{1}{3} = \\frac{1}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q48",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "DU A 18-19"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{\\cos 2x - \\cos 3x}{x^2}$ এর মান কত?",
          "options": [
            "$0$",
            "$\\frac{5}{2}$",
            "$5$",
            "$\\infty$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$\\frac{5}{2}$।",
            "steps": [
              "$\\lim_{x \\to 0} \\frac{2\\sin\\frac{5x}{2}\\sin\\frac{x}{2}}{x^2} = 2 \\cdot \\frac{5}{2} \\cdot \\frac{1}{2} = \\frac{5}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q49",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "CU A 17-18"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{\\sqrt{1-2x}-1}{x} =$ কত?",
          "options": [
            "$1$",
            "$-1$",
            "$\\frac{1}{2}$",
            "$-\\frac{1}{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$-1$।",
            "steps": [
              "$\\lim_{x \\to 0} \\frac{(1-2x) - 1}{x(\\sqrt{1-2x}+1)} = \\lim_{x \\to 0} \\frac{-2}{\\sqrt{1-2x}+1} = \\frac{-2}{2} = -1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q50",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{e^x - 1}{x}$ এর মান কত?",
          "options": [
            "$3$",
            "$-1$",
            "$2$",
            "$1$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1$।",
            "steps": [
              "L'Hôpital's rule প্রয়োগ করে $\\lim_{x \\to 0} \\frac{e^x}{1} = e^0 = 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q51",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to \\infty} \\frac{\\sqrt{x^{2} + 2}}{3 x - 6} = ?$",
          "options": [
            "$1/2$",
            "$0$",
            "$\\infty$",
            "$1/3$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1/3$।",
            "steps": [
              "$\\lim_{x \\to \\infty} \\frac{x\\sqrt{1 + \\frac{2}{x^2}}}{x\\left(3 - \\frac{6}{x}\\right)} = \\frac{1}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q52",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "CU A 16-17"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to \\infty} \\frac{3^x - 3^{-x}}{3^x + 3^{-x}}$ এর মান কোনটি?",
          "options": [
            "$0$",
            "$1$",
            "$3$",
            "$\\infty$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\lim_{x \\to \\infty} \\frac{3^x - 3^{-x}}{3^x + 3^{-x}} = 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q53",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "JU A 23-24 SET-L"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 2} \\frac{x-2}{x^2 - 5x + 6}$ এর মান কোনটি?",
          "options": [
            "$1$",
            "$0$",
            "$-1$",
            "$3$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$-1$।",
            "steps": [
              "L'Hôpital's rule প্রয়োগ করে $\\lim_{x \\to 2} \\frac{1}{2x - 5} = \\frac{1}{4 - 5} = -1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q54",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "JU A 23-24 SET-Q"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{\\cos 7x - \\cos 9x}{\\cos 3x - \\cos 5x} =$ কত?",
          "options": [
            "$1$",
            "$\\frac{1}{2}$",
            "$2$",
            "$0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$2$।",
            "steps": [
              "$\\cos 7x - \\cos 9x = 2\\sin 8x \\sin x$ এবং $\\cos 3x - \\cos 5x = 2\\sin 4x \\sin x$। সুতরাং $\\lim_{x \\to 0} \\frac{\\sin 8x}{\\sin 4x} = \\frac{8}{4} = 2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q55",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU C 20-21 (SET 1)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\text{Lt}_{x \\to -1} \\frac{\\log(2 + 2x + x^2)}{(x + 1)^2} = ?$",
          "options": [
            "$1$",
            "$0$",
            "$5$",
            "$1/2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1$।",
            "steps": [
              "ধরি $y = x + 1 \\Rightarrow y \\to 0$। তখন $2 + 2x + x^2 = 1 + (x+1)^2 = 1 + y^2$। ফলে $\\lim_{y \\to 0} \\frac{\\log(1+y^2)}{y^2} = 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q56",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "CU A 13-14"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{a^x - 1}{x}$ এর মান কত?",
          "options": [
            "$\\ln a$",
            "$\\ln \\frac{a}{2}$",
            "$\\ln \\frac{2}{a}$",
            "$\\ln \\frac{a^2}{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$\\ln a$।",
            "steps": [
              "L'Hôpital's rule প্রয়োগ করে $\\lim_{x \\to 0} \\frac{a^x \\ln a}{1} = \\ln a$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q57",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU C 20-21 (SET 2)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{e^{2x} - 1}{x}$ এর মান কোনটি?",
          "options": [
            "$1$",
            "$0$",
            "$2$",
            "$-2$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$2$।",
            "steps": [
              "স্ট্যান্ডার্ড সূত্র $\\lim_{x \\to 0} \\frac{e^{ax} - 1}{x} = a$ অনুযায়ী এখানে $a = 2$, তাই মান $2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q58",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "JU A 22-23 SET-P"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2}$ এর মান হবে-",
          "options": [
            "$2$",
            "$\\frac{1}{\\sqrt{2}}$",
            "$\\frac{3}{2}$",
            "$\\frac{1}{2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$\\frac{1}{2}$।",
            "steps": [
              "L'Hôpital's rule দুইবার প্রয়োগ করে $\\lim_{x \\to 0} \\frac{\\sin x}{2x} = \\lim_{x \\to 0} \\frac{\\cos x}{2} = \\frac{1}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q59",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU C 19-20 (Group-1)"
        },
        {
          "typeId": 30904,
          "prompt": "$\\text{Lt}_{x \\to 5} \\frac{8 \\tan {(x-5) / 8}}{x-5} = ?$",
          "options": [
            "$\\frac{1}{2}$",
            "$\\frac{2}{3}$",
            "$1$",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1$।",
            "steps": [
              "L'Hôpital's rule প্রয়োগ করে $\\lim_{x \\to 5} \\frac{8 \\sec^2\\left(\\frac{x-5}{8}\\right) \\cdot \\frac{1}{8}}{1} = \\sec^2 0 = 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q60",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "CU A 12-13"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim _{x \\to 0}(1+a x)^{\\frac{b x+c}{x}} =$ কত?",
          "options": [
            "$ac$",
            "$bc$",
            "$e^{ac}$",
            "$0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$e^{ac}$।",
            "steps": [
              "$\\lim_{x \\to 0} (1+ax)^{b + \\frac{c}{x}} = \\lim_{x \\to 0} (1+ax)^b \\cdot \\left((1+ax)^{\\frac{1}{ax}}\\right)^{ac} = 1 \\cdot e^{ac} = e^{ac}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q61",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU C 18-19"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to \\infty} \\frac{x^2+6x}{2x^2+5} = ?$",
          "options": [
            "$0$",
            "$3/2$",
            "$1/2$",
            "$1$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1/2$।",
            "steps": [
              "$\\lim_{x \\to \\infty} \\frac{1 + \\frac{6}{x}}{2 + \\frac{5}{x^2}} = \\frac{1}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q62",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "DU A 14-15"
        },
        {
          "typeId": 30904,
          "prompt": "$\\text{Lt}_{x \\to 0} \\left(\\frac{\\cos x}{x}\\right) = ?$",
          "options": [
            "$1$",
            "$2$",
            "$3$",
            "Not exist"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "Not exist।",
            "steps": [
              "L.H.L $= \\lim_{x \\to 0^-} \\frac{\\cos x}{x} = -\\infty$ এবং R.H.L $= \\lim_{x \\to 0^+} \\frac{\\cos x}{x} = +\\infty$। যেহেতু L.H.L $\\neq$ R.H.L, তাই লিমিটের অস্তিত্ব নেই।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q63",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "CU A 10-11"
        },
        {
          "typeId": 30904,
          "prompt": "$\\text{Lt}_{x \\to 0} \\frac{e^{\\sin x}-1}{\\sin x} =$ কত?",
          "options": [
            "$0$",
            "$e$",
            "$1$",
            "$1/2$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1$।",
            "steps": [
              "L'Hôpital's rule প্রয়োগ করে $\\lim_{x \\to 0} \\frac{\\cos x \\cdot e^{\\sin x}}{\\cos x} = e^0 = 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q64",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU C 16-17"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim_{x \\to y} \\frac{\\sin x - \\sin y}{x - y} = ?$",
          "options": [
            "$\\sec y$",
            "$\\sec^2 y$",
            "$\\cos^2 y$",
            "$\\cos y$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$\\cos y$।",
            "steps": [
              "L'Hôpital's rule প্রয়োগ করে $\\lim_{x \\to y} \\frac{\\cos x}{1} = \\cos y$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q65",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU C 15-16"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim _{x \\to \\infty} \\frac{3^{x+1}-3^{-x}}{4 \\cdot 3^{x}+3^{-x}}$ এর মান কত?",
          "options": [
            "$\\frac{1}{4}$",
            "$\\frac{3}{4}$",
            "$1$",
            "$\\infty$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$\\frac{3}{4}$।",
            "steps": [
              "$\\lim_{x \\to \\infty} \\frac{3^{2x} \\cdot 3 - 1}{4 \\cdot 3^{2x} + 1} = \\lim_{x \\to \\infty} \\frac{3 - \\frac{1}{3^{2x}}}{4 + \\frac{1}{3^{2x}}} = \\frac{3}{4}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q66",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "SB 17, RU H 17-18, কেতাব স্যার"
        },
        {
          "typeId": 30904,
          "prompt": "$\\text{Lt}_{x \\to 0} (1 + 5x)^{\\frac{3x + 2}{x}}$",
          "options": [
            "$1$",
            "$e$",
            "$e^{10}$",
            "$e^{5/2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$e^{10}$।",
            "steps": [
              "$\\lim_{x \\to 0} (1+5x)^{3 + \\frac{2}{x}} = 1^3 \\cdot \\lim_{x \\to 0} \\left\\{(1+5x)^{\\frac{1}{5x}}\\right\\}^{10} = e^{10}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q67",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU H 14-15"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim _{x \\to 0} \\frac{a^{x}-b^{x}}{x} = ?$",
          "options": [
            "$\\log_e a$",
            "$-\\log_e(a/b)$",
            "$-\\log_e b$",
            "$\\log_e(a/b)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$\\log_e(a/b)$।",
            "steps": [
              "L'Hôpital's rule প্রয়োগ করে $\\lim_{x \\to 0} \\frac{a^x \\ln a - b^x \\ln b}{1} = \\ln a - \\ln b = \\log_e(a/b)$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q68",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU H 12-13"
        },
        {
          "typeId": 30904,
          "prompt": "$\\lim _{x \\to 0} \\frac{\\sin x}{x} = ?$",
          "options": [
            "$0$",
            "$1$",
            "$x$",
            "$\\sin x$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লিমিট",
            "whyThisValue": "$1$।",
            "steps": [
              "আদর্শ সীমার সূত্র অনুযায়ী $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t4:q69",
          "formulaIndex": 0,
          "formulaLabel": "লিমিট",
          "sourceTag": "RU F 15-16"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "ch09-differentiation:t5",
      "title": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
      "questions": [
        {
          "typeId": 30905,
          "prompt": "যদি $y = \\cos^2 x \\tan x$ হয়, তবে $x = 1$ বিন্দুতে $\\frac{dy}{dx}$ এর মান হবে-",
          "options": [
            "$1$",
            "$2$",
            "$-1$",
            "$-2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$1$।",
            "steps": [
              "$y = \\cos^2 x \\cdot \\frac{\\sin x}{\\cos x} = \\cos x \\sin x \\Rightarrow \\frac{dy}{dx} = \\cos^2 x - \\sin^2 x = \\cos 2x$। $x = 1$ বিন্দুতে $\\frac{dy}{dx} = \\cos 2$, যা অপশনে নেই; প্রশ্নকর্তা সম্ভবত $x = 0$ বোঝাতে চেয়েছিলেন (যেখানে $\\cos 0 = 1$)। (শুদ্ধি নোট: প্রশ্নে $x = 1$ থাকায় $\\frac{dy}{dx} = \\cos 2$ আসে, যা অপশনে নেই; সম্ভবত $x = 0$ বোঝানো হয়েছিল যাতে $\\cos 0 = 1$ হয়। চর্চার মূল প্রশ্ন ও উত্তর অপরিবর্তিত রাখা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t5:q1",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনমিতিক ফাংশনের অন্তরজ"
        },
        {
          "typeId": 30905,
          "prompt": "$\\frac{d}{dx}(\\sin^{-1}(x^2))$ এর মান কোনটি?",
          "options": [
            "$\\frac{2x^2}{\\sqrt{1-x^2}}$",
            "$\\frac{2x}{\\sqrt{1-x^2}}$",
            "$\\frac{2x}{\\sqrt{1-x^4}}$",
            "$\\frac{1}{\\sqrt{1-x^4}}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$\\frac{2x}{\\sqrt{1-x^4}}$।",
            "steps": [
              "$\\frac{d}{dx}(\\sin^{-1}(x^2)) = \\frac{1}{\\sqrt{1-(x^2)^2}} \\cdot \\frac{d}{dx}(x^2) = \\frac{2x}{\\sqrt{1-x^4}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t5:q2",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
          "sourceTag": "JU A 24-25 SET-2, JU A 18-10 SET D"
        },
        {
          "typeId": 30905,
          "prompt": "$y = \\log(\\sec x)$ হলে $\\frac{dy}{dx} =$ কত?",
          "options": [
            "$\\sin x$",
            "$\\tan x$",
            "$\\cot x$",
            "$\\csc x$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$\\tan x$।",
            "steps": [
              "$\\frac{dy}{dx} = \\frac{1}{\\sec x} \\cdot \\sec x \\tan x = \\tan x$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t5:q3",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
          "sourceTag": "CU A 21-22"
        },
        {
          "typeId": 30905,
          "prompt": "$y = \\sqrt{\\sec x}$ হলে $\\frac{dy}{dx} =$ কোনটি?",
          "options": [
            "$\\frac{y}{4}\\tan x$",
            "$\\frac{y}{2}\\tan x$",
            "$\\frac{y^2}{2}\\tan x$",
            "$\\frac{y}{2}\\tan^2 x$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$\\frac{y}{2}\\tan x$।",
            "steps": [
              "$\\frac{dy}{dx} = \\frac{1}{2\\sqrt{\\sec x}} \\cdot \\sec x \\tan x = \\frac{y}{2}\\tan x$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t5:q4",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 30905,
          "prompt": "$y = \\log \\sin x^2$ হলে, $\\frac{dy}{dx}$ এর মান কোনটি?",
          "options": [
            "$2x \\cot x^2$",
            "$2x \\cot x$",
            "$\\frac{1}{\\sin x^2}$",
            "$\\frac{1}{\\cos x^2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$2x \\cot x^2$।",
            "steps": [
              "$\\frac{dy}{dx} = \\frac{1}{\\sin x^2} \\cdot \\cos x^2 \\cdot 2x = 2x \\cot x^2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t5:q5",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনমিতিক ফাংশনের অন্তরজ"
        },
        {
          "typeId": 30905,
          "prompt": "$y = \\frac{\\sin x + \\cos x}{\\sqrt{1 + \\sin 2x}}$ হলে, $\\frac{dy}{dx} =$ কত?",
          "options": [
            "$0$",
            "$1$",
            "$-1$",
            "$2\\sin 2x$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$0$।",
            "steps": [
              "$y = \\frac{\\sin x + \\cos x}{\\sqrt{(\\sin x + \\cos x)^2}} = 1 \\Rightarrow \\frac{dy}{dx} = 0$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t5:q6",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 30905,
          "prompt": "$\\frac{d}{d\\cos x}(\\sin x) = ?$",
          "options": [
            "$\\cot x$",
            "$-\\cot x$",
            "$\\sec^2 x$",
            "$\\csc^2 x$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$-\\cot x$।",
            "steps": [
              "$\\frac{d(\\sin x)}{d(\\cos x)} = \\frac{\\cos x}{-\\sin x} = -\\cot x$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t5:q7",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
          "sourceTag": "GST A 20-21"
        },
        {
          "typeId": 30905,
          "prompt": "$\\frac{d}{dx}(\\ln \\sin x) = ?$",
          "options": [
            "$\\csc x$",
            "$\\tan x$",
            "$\\sec x$",
            "$\\cot x$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$\\cot x$।",
            "steps": [
              "$\\frac{d}{dx}(\\ln \\sin x) = \\frac{1}{\\sin x} \\cdot \\cos x = \\cot x$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t5:q8",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
          "sourceTag": "CU-A 19-20 Set-1"
        },
        {
          "typeId": 30905,
          "prompt": "$\\sin^{-1} x$ এর সাপেক্ষে $\\tan^{-1} x$ এর অন্তরজ কোনটি?",
          "options": [
            "$\\frac{1+x^2}{\\sqrt{1-x^2}}$",
            "$\\frac{\\sqrt{1-x^2}}{1+x^2}$",
            "$\\frac{1-x^2}{\\sqrt{1+x^2}}$",
            "$\\sqrt{\\frac{1+x^2}{1-x^2}}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$\\frac{\\sqrt{1-x^2}}{1+x^2}$।",
            "steps": [
              "$\\frac{d(\\tan^{-1} x)}{d(\\sin^{-1} x)} = \\frac{\\frac{1}{1+x^2}}{\\frac{1}{\\sqrt{1-x^2}}} = \\frac{\\sqrt{1-x^2}}{1+x^2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t5:q9",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 30905,
          "prompt": "$y = \\ln \\cos x^\\circ$ হলে, $\\frac{dy}{dx} =$ কত?",
          "options": [
            "$\\tan x^\\circ$",
            "$-\\tan x^\\circ$",
            "$\\frac{\\pi}{180} \\tan x^\\circ$",
            "$-\\frac{\\pi}{180} \\tan x^\\circ$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$-\\frac{\\pi}{180} \\tan x^\\circ$।",
            "steps": [
              "$y = \\ln \\cos\\left(\\frac{\\pi x}{180}\\right) \\Rightarrow \\frac{dy}{dx} = \\frac{-\\sin(\\pi x / 180)}{\\cos(\\pi x / 180)} \\cdot \\frac{\\pi}{180} = -\\frac{\\pi}{180}\\tan x^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t5:q10",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
          "sourceTag": "RU C 17-18"
        },
        {
          "typeId": 30905,
          "prompt": "$x^2$ এর সাপেক্ষে $\\sin x$ এর অন্তরক সহগ কত?",
          "options": [
            "$\\frac{\\sin x}{2x}$",
            "$\\frac{\\cos x}{2x}$",
            "$\\cos x$",
            "$\\sin x$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$\\frac{\\cos x}{2x}$।",
            "steps": [
              "$\\frac{d(\\sin x)}{d(x^2)} = \\frac{\\cos x}{2x}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t5:q11",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
          "sourceTag": "RU C 16-17"
        },
        {
          "typeId": 30905,
          "prompt": "$y = \\frac{x \\sin x}{1 + \\cos x}$ হলে, $\\frac{dy}{dx} = ?$",
          "options": [
            "$\\sec^2 \\frac{x}{2} + \\tan \\frac{x}{2}$",
            "$\\frac{x + \\sin x}{1 + \\cos x}$",
            "$\\frac{x - \\sin x}{1 - \\cos x}$",
            "$\\frac{x^2}{2}\\sec^2 \\frac{x}{2} + \\tan \\frac{x}{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$\\frac{x + \\sin x}{1 + \\cos x}$।",
            "steps": [
              "$\\frac{dy}{dx} = \\frac{(1+\\cos x)(\\sin x + x\\cos x) - x\\sin x(-\\sin x)}{(1+\\cos x)^2} = \\frac{(x + \\sin x)(1 + \\cos x)}{(1 + \\cos x)^2} = \\frac{x + \\sin x}{1 + \\cos x}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t5:q12",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
          "sourceTag": "RU H 11-12"
        },
        {
          "typeId": 30905,
          "prompt": "$\\frac{d}{dx}(x^3 \\sin x)$ এর মান কত?",
          "options": [
            "$3x \\sin x$",
            "$x^3 \\cos x + 3x^2 \\sin x$",
            "$3x^2 \\cos x + x^3 \\sin x$",
            "$3x \\cos x$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$x^3 \\cos x + 3x^2 \\sin x$।",
            "steps": [
              "$\\frac{d}{dx}(x^3 \\sin x) = x^3 \\cos x + 3x^2 \\sin x$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t5:q13",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
          "sourceTag": "RU F 15-16"
        },
        {
          "typeId": 30905,
          "prompt": "$x = \\cos t, y = \\cos t + \\sin t$ হলে $\\frac{dy}{dx}$ এর মান কত?",
          "options": [
            "$1 - \\tan t$",
            "$1 + \\cot t$",
            "$1 - \\cot t$",
            "$\\tan t$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$1 - \\cot t$।",
            "steps": [
              "$\\frac{dx}{dt} = -\\sin t$ এবং $\\frac{dy}{dt} = -\\sin t + \\cos t$। অতএব $\\frac{dy}{dx} = \\frac{-\\sin t + \\cos t}{-\\sin t} = 1 - \\cot t$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t5:q14",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
          "sourceTag": "RU F 14-15"
        },
        {
          "typeId": 30905,
          "prompt": "$\\phi(x) = \\log_e \\cos x$ হতে $e^{2\\phi(x)}$ এর মান কোনটি?",
          "options": [
            "$\\frac{1}{3}(5 + \\cos x)$",
            "$\\frac{1}{2}(1 + \\cos 2x)$",
            "$(7 + \\cos 3x)$",
            "$\\frac{1}{3}(1 + \\cos 3x)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$\\frac{1}{2}(1 + \\cos 2x)$।",
            "steps": [
              "$e^{2\\phi(x)} = e^{2\\ln \\cos x} = \\cos^2 x = \\frac{1}{2}(1 + \\cos 2x)$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t5:q15",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
          "sourceTag": "KUET 11-12, RU F 13-14, অসীম স্যার"
        },
        {
          "typeId": 30905,
          "prompt": "$\\frac{d(\\sin x^3)}{dx} = ?$",
          "options": [
            "$3x^2 \\cos x^3$",
            "$3x^2 \\sin x^2 \\cos x$",
            "$3x^2 \\sin x$",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$3x^2 \\cos x^3$।",
            "steps": [
              "$\\frac{d}{dx}(\\sin x^3) = \\cos x^3 \\cdot 3x^2 = 3x^2 \\cos x^3$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t5:q16",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
          "sourceTag": "RU F 11-12"
        },
        {
          "typeId": 30905,
          "prompt": "$y = \\sqrt{\\sec x}, \\frac{dy}{dx} = ?$",
          "options": [
            "$\\frac{y}{4}\\tan x$",
            "$\\frac{y}{2}\\tan x$",
            "$\\frac{y^2}{2}$",
            "$\\frac{y}{2}\\tan^2 x$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$\\frac{y}{2}\\tan x$।",
            "steps": [
              "$\\frac{dy}{dx} = \\frac{1}{2\\sqrt{\\sec x}} \\sec x \\tan x = \\frac{1}{2}\\sqrt{\\sec x}\\tan x = \\frac{y}{2}\\tan x$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t5:q17",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনমিতিক ফাংশনের অন্তরজ",
          "sourceTag": "DU A 00-01"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "ch09-differentiation:t6",
      "title": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
      "questions": [
        {
          "typeId": 30906,
          "prompt": "$\\int \\frac{2x^2}{\\sqrt{1-x^2}} dx = ?$",
          "options": [
            "$\\sin^{-1} x - x\\sqrt{1-x^2} + c$",
            "$-\\sqrt{1-x^2} + c$",
            "$\\tan^{-1} x + c$",
            "$\\sqrt{1-x^2} + c$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$\\sin^{-1} x - x\\sqrt{1-x^2} + c$।",
            "steps": [
              "ধরি $x = \\sin\\theta \\Rightarrow dx = \\cos\\theta, d\\theta$। $\\int \\frac{2\\sin^2\\theta}{\\cos\\theta}\\cos\\theta, d\\theta = \\int (1 - \\cos 2\\theta), d\\theta = \\theta - \\sin\\theta\\cos\\theta + c = \\sin^{-1} x - x\\sqrt{1-x^2} + c$। (শুদ্ধি নোট: এটি মূলত যোগজীকরণ (অধ্যায় ১০)-এর প্রশ্ন; চর্চায় ভুলবশত অন্তরীকরণ অধ্যায়ের টাইপ ৬-এ রাখা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q1",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "Agr. GST 25-26"
        },
        {
          "typeId": 30906,
          "prompt": "$x$ এর সাপেক্ষে $\\sin^2(2\\ln x)$ এর অন্তরজ কোনটি?",
          "options": [
            "$\\frac{2\\sin(4\\ln x)}{x}$",
            "$\\frac{2\\sin(2\\ln x)^2}{x}$",
            "$\\frac{8\\ln x \\sin(8\\ln x)^2}{x}$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$\\frac{2\\sin(4\\ln x)}{x}$।",
            "steps": [
              "$\\frac{dy}{dx} = 2\\sin(2\\ln x)\\cos(2\\ln x)\\cdot\\frac{2}{x} = \\frac{2\\sin(4\\ln x)}{x}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q2",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "JU 25-26 (A Unit-Set M)"
        },
        {
          "typeId": 30906,
          "prompt": "$x$ এর সাপেক্ষে $\\sin^2{(2\\ln x)^2}$ এর অন্তরজ কোনটি?",
          "options": [
            "$\\frac{8\\ln x \\sin(8(\\ln x)^2)}{x}$",
            "$\\frac{2\\ln x \\cdot \\sin(2\\ln x)^2}{x}$",
            "$\\frac{4\\ln x \\sin(2\\ln x)^2}{x}$",
            "$\\frac{8\\ln x \\sin(8\\ln x)^2}{x}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$\\frac{8\\ln x \\sin(8(\\ln x)^2)}{x}$।",
            "steps": [
              "$y = \\sin^2{4(\\ln x)^2} \\Rightarrow \\frac{dy}{dx} = \\sin{8(\\ln x)^2} \\cdot \\frac{8\\ln x}{x} = \\frac{8\\ln x \\sin{8(\\ln x)^2}}{x}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q3",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "JU 25-26 (A Unit-Set O)"
        },
        {
          "typeId": 30906,
          "prompt": "$y = e^{xe^x}$ হলে $\\frac{dy}{dx}$ এর মান কোনটি?",
          "options": [
            "$e^{xe^x}$",
            "$(1+x)e^x$",
            "$(1+x)e^{(x+xe^x)}$",
            "$xe^{xe^x}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$(1+x)e^{(x+xe^x)}$।",
            "steps": [
              "$\\frac{dy}{dx} = e^{xe^x} \\cdot \\frac{d}{dx}(xe^x) = e^{xe^x} \\cdot e^x(1+x) = (1+x)e^{x+xe^x}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q4",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "RU C 25-26 (Shift-2)"
        },
        {
          "typeId": 30906,
          "prompt": "$y = 2x^2 + e^{\\sin x}$ হলে $\\frac{dy}{dt} = ?$",
          "options": [
            "$4x$",
            "$0$",
            "$1$",
            "$4x + \\cos x e^{\\sin x}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$0$।",
            "steps": [
              "$y$ কেবল $x$-এর ফাংশন; $x$ ও $t$-এর মধ্যে কোনো সম্পর্ক দেওয়া নেই, তাই $t$-এর সাপেক্ষে $y$ ধ্রুবক। অতএব $\\frac{dy}{dt} = 0$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q5",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "CU A 24-25"
        },
        {
          "typeId": 30906,
          "prompt": "$x$ এর সাপেক্ষ $\\tan^{-1}(e^x)$ এর অন্তরজ কত?",
          "options": [
            "$\\frac{e^x}{1+e^{2x}}$",
            "$\\frac{e^x}{1-e^{2x}}$",
            "$\\frac{1+e^{2x}}{e^x}$",
            "$\\frac{1-e^{2x}}{e^x}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$\\frac{e^x}{1+e^{2x}}$।",
            "steps": [
              "$\\frac{d}{dx}(\\tan^{-1}(e^x)) = \\frac{1}{1+(e^x)^2}\\cdot e^x = \\frac{e^x}{1+e^{2x}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q6",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "KhU A 19-20"
        },
        {
          "typeId": 30906,
          "prompt": "$e^x$ এর সাপেক্ষে $e^{5x}$ এর অন্তরীকরণ কত?",
          "options": [
            "$e^{5x}$",
            "$5e^{4x}$",
            "$e^x$",
            "$5e^{5x}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$5e^{4x}$।",
            "steps": [
              "ধরি $v = e^x$, তাহলে $u = v^5 \\Rightarrow \\frac{du}{dv} = 5v^4 = 5e^{4x}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q7",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "CU A 24-25"
        },
        {
          "typeId": 30906,
          "prompt": "$x$ এর সাপেক্ষে $\\cos^2(e^x)$ এর অন্তরজ কোনটি?",
          "options": [
            "$-2\\sin\\cos(e^x)$",
            "$2\\sin\\cos(e^x)$",
            "$-e^x\\sin\\cos(e^x)$",
            "$-e^x\\sin(2e^x)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$-e^x\\sin(2e^x)$।",
            "steps": [
              "$\\frac{d}{dx}(\\cos^2(e^x)) = 2\\cos(e^x)(-\\sin(e^x))\\cdot e^x = -e^x \\sin(2e^x)$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q8",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "JU 25-26 (A Unit-Set J)"
        },
        {
          "typeId": 30906,
          "prompt": "$x$ এর সাপেক্ষে $e^{x^2}$ এর অন্তরজ কোনটি?",
          "options": [
            "$2xe^{x^2}$",
            "$2x e^{2x}$",
            "$x^2 e^{x^2}$",
            "$x^{2x}(1 + \\ln 2x)$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$2xe^{x^2}$।",
            "steps": [
              "$\\frac{d}{dx}(e^{x^2}) = e^{x^2}\\cdot 2x = 2xe^{x^2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q9",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "JU 25-26 (A Unit-Set J)"
        },
        {
          "typeId": 30906,
          "prompt": "$f(x) = \\sqrt{1 - \\sqrt{x}}$ হলে, $\\frac{df}{dx} = ?$",
          "options": [
            "$\\frac{1}{4\\sqrt{x}\\sqrt{1-\\sqrt{x}}}$",
            "$-\\frac{1}{2\\sqrt{x}\\sqrt{1-\\sqrt{x}}}$",
            "$\\frac{1}{2\\sqrt{x}\\sqrt{1-\\sqrt{x}}}$",
            "$-\\frac{1}{4\\sqrt{x}\\sqrt{1-\\sqrt{x}}}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$-\\frac{1}{4\\sqrt{x}\\sqrt{1-\\sqrt{x}}}$।",
            "steps": [
              "$\\frac{df}{dx} = \\frac{1}{2\\sqrt{1-\\sqrt{x}}}\\cdot\\left(-\\frac{1}{2\\sqrt{x}}\\right) = -\\frac{1}{4\\sqrt{x}\\sqrt{1-\\sqrt{x}}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q10",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "DU A 24-25"
        },
        {
          "typeId": 30906,
          "prompt": "$y = \\ln(2 - x)$ হলে $\\frac{dy}{dx} = ?$",
          "options": [
            "$\\frac{1}{2-x}$",
            "$\\frac{2}{2-x}$",
            "$\\frac{x}{2-x}$",
            "$\\frac{1}{x-2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$\\frac{1}{x-2}$।",
            "steps": [
              "$\\frac{dy}{dx} = \\frac{1}{2-x}\\cdot(-1) = \\frac{1}{x-2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q11",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "DU A 23-24"
        },
        {
          "typeId": 30906,
          "prompt": "$\\frac{d}{dx}[\\ln(e^x + e^{-x})]$ এর মান কোনটি?",
          "options": [
            "$\\frac{e^x + e^{-x}}{e^x - e^{-x}}$",
            "$\\ln\\left[\\frac{e^x + e^{-x}}{e^x - e^{-x}}\\right]$",
            "$\\ln\\left[\\frac{e^x - e^{-x}}{e^x + e^{-x}}\\right]$",
            "$\\frac{e^x - e^{-x}}{e^x + e^{-x}}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$\\frac{e^x - e^{-x}}{e^x + e^{-x}}$।",
            "steps": [
              "$\\frac{d}{dx}[\\ln(e^x + e^{-x})] = \\frac{e^x - e^{-x}}{e^x + e^{-x}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q12",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "BUP FST 21-22"
        },
        {
          "typeId": 30906,
          "prompt": "$\\frac{d}{dx}\\left(\\frac{1}{x}\\ln x\\right)$ এর মান কত?",
          "options": [
            "$\\frac{1 - \\ln x}{x^2}$",
            "$\\frac{1 + \\ln x}{x^2}$",
            "$\\frac{1 - \\ln x}{x}$",
            "$\\frac{1 + \\ln x}{x}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$\\frac{1 - \\ln x}{x^2}$।",
            "steps": [
              "$\\frac{d}{dx}\\left(\\frac{\\ln x}{x}\\right) = \\frac{x\\cdot\\frac{1}{x} - \\ln x \\cdot 1}{x^2} = \\frac{1 - \\ln x}{x^2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q13",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "BUP FST 21-22"
        },
        {
          "typeId": 30906,
          "prompt": "$y = \\sqrt{e^x + \\sqrt{e^x + \\sqrt{e^x + \\dots + \\infty}}}$ হলে $\\frac{dy}{dx}$ এর মান হবে-",
          "options": [
            "$\\frac{e^x}{2y - 1}$",
            "$\\frac{e^x}{2y + 1}$",
            "$\\frac{e^{-x}}{2y - 1}$",
            "$\\frac{e^{-x}}{2y + 1}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$\\frac{e^x}{2y - 1}$।",
            "steps": [
              "$y^2 = e^x + y \\Rightarrow y^2 - y = e^x \\Rightarrow (2y - 1)\\frac{dy}{dx} = e^x \\Rightarrow \\frac{dy}{dx} = \\frac{e^x}{2y - 1}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q14",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "CU-A 22-23 (Shift-4)"
        },
        {
          "typeId": 30906,
          "prompt": "$a > 1$ হলে $\\frac{d}{dx}(\\ln a^x) = ?$",
          "options": [
            "$\\frac{a^x}{\\ln a}$",
            "$\\ln a$",
            "$a^x$",
            "$x\\ln a$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$\\ln a$।",
            "steps": [
              "$\\frac{d}{dx}(\\ln a^x) = \\frac{d}{dx}(x\\ln a) = \\ln a$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q15",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "GST A 22-23"
        },
        {
          "typeId": 30906,
          "prompt": "$y = \\sqrt{\\sin\\sqrt{x}}$ হলে $\\frac{dy}{dx} = ?$",
          "options": [
            "$\\frac{\\cos\\sqrt{x}}{4\\sqrt{\\sin\\sqrt{x}}}$",
            "$\\frac{\\sin\\sqrt{x}}{4\\sqrt{x}\\cos\\sqrt{x}}$",
            "$\\frac{\\cos\\sqrt{x}}{4\\sqrt{x}\\sqrt{\\sin\\sqrt{x}}}$",
            "কোনোটি নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$\\frac{\\cos\\sqrt{x}}{4\\sqrt{x}\\sqrt{\\sin\\sqrt{x}}}$।",
            "steps": [
              "$\\frac{dy}{dx} = \\frac{1}{2\\sqrt{\\sin\\sqrt{x}}} \\cdot \\cos\\sqrt{x} \\cdot \\frac{1}{2\\sqrt{x}} = \\frac{\\cos\\sqrt{x}}{4\\sqrt{x}\\sqrt{\\sin\\sqrt{x}}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q16",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "JU A 24-25 SET-7"
        },
        {
          "typeId": 30906,
          "prompt": "$\\sqrt{e^{\\sqrt{x}}}$ এর অন্তরক সহগ (derivative) কত?",
          "options": [
            "$-\\frac{\\sqrt{e^{\\sqrt{x}}}}{4\\sqrt{x}}$",
            "$\\frac{\\sqrt{e^{\\sqrt{x}}}}{4\\sqrt{x}}$",
            "$\\frac{\\sqrt{e^{\\sqrt{x}}}}{2\\sqrt{x}}$",
            "$-\\frac{e^{\\sqrt{x}}}{4\\sqrt{x}\\cdot\\sqrt{e^{\\sqrt{x}}}}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$\\frac{\\sqrt{e^{\\sqrt{x}}}}{4\\sqrt{x}}$।",
            "steps": [
              "$\\frac{d}{dx}\\left(\\sqrt{e^{\\sqrt{x}}}\\right) = \\frac{1}{2\\sqrt{e^{\\sqrt{x}}}} \\cdot e^{\\sqrt{x}} \\cdot \\frac{1}{2\\sqrt{x}} = \\frac{\\sqrt{e^{\\sqrt{x}}}}{4\\sqrt{x}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q17",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "JnU A 15-16"
        },
        {
          "typeId": 30906,
          "prompt": "$\\frac{d}{dx}(\\log_{10} x) =$ কোনটি?",
          "options": [
            "$\\frac{1}{x}$",
            "$\\frac{1}{x}\\log_{10} e$",
            "$\\frac{1}{x}\\log_e 10$",
            "$\\log_{10} e$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$\\frac{1}{x}\\log_{10} e$।",
            "steps": [
              "$\\frac{d}{dx}(\\log_{10} x) = \\frac{1}{x}\\log_{10} e$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q18",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 30906,
          "prompt": "$\\frac{d}{dx}(e^{ax-b})$ এর মান কোনটি?",
          "options": [
            "$\\frac{e^{ax}}{a}$",
            "$e^{ax-b}$",
            "$\\frac{e^{ax-b}}{b}$",
            "$ae^{ax-b}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$ae^{ax-b}$।",
            "steps": [
              "$\\frac{d}{dx}(e^{ax-b}) = ae^{ax-b}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q19",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "JU A 24-25 SET-10"
        },
        {
          "typeId": 30906,
          "prompt": "$\\frac{d}{dx}(\\cos^2(\\ln x)) = ?$",
          "options": [
            "$-\\frac{\\sin(2\\ln x)}{2}$",
            "$-\\frac{2\\cos(\\ln x)}{x}$",
            "$-\\frac{\\sin(2\\ln x)}{x}$",
            "$-2x\\cos(\\ln x)\\sin(\\ln x)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$-\\frac{\\sin(2\\ln x)}{x}$।",
            "steps": [
              "$\\frac{dy}{dx} = 2\\cos(\\ln x)(-\\sin(\\ln x))\\cdot\\frac{1}{x} = -\\frac{\\sin(2\\ln x)}{x}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q20",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "DU A 20-21"
        },
        {
          "typeId": 30906,
          "prompt": "$\\frac{d}{dx}\\sqrt{\\frac{1}{e^x}} = ?$",
          "options": [
            "$-\\frac{1}{2}e^{-x}$",
            "$\\frac{1}{2}e^{-x}$",
            "$\\frac{1}{2}e^x$",
            "None"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "None।",
            "steps": [
              "$\\sqrt{\\frac{1}{e^x}} = e^{-x/2} \\Rightarrow \\frac{d}{dx}(e^{-x/2}) = -\\frac{1}{2}e^{-x/2}$, যা কোনো অপশনে নেই; তাই উত্তর None।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q21",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule"
        },
        {
          "typeId": 30906,
          "prompt": "যদি $y = \\log_x a^5$ হলে $\\frac{dy}{dx} =$ কত?",
          "options": [
            "$5x\\ln a$",
            "$\\frac{5\\ln a}{x(\\ln x)^2}$",
            "$\\frac{-\\ln a^5}{x\\ln x}$",
            "$\\frac{-5\\ln a}{x(\\ln x)^2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$\\frac{-5\\ln a}{x(\\ln x)^2}$।",
            "steps": [
              "$y = \\frac{5\\ln a}{\\ln x} \\Rightarrow \\frac{dy}{dx} = 5\\ln a \\cdot \\frac{-1}{(\\ln x)^2}\\cdot\\frac{1}{x} = \\frac{-5\\ln a}{x(\\ln x)^2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q22",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "GST A 21-22"
        },
        {
          "typeId": 30906,
          "prompt": "$\\frac{d}{dx}(\\ln(ax^2))$ - এর মান কোনটি?",
          "options": [
            "$\\frac{1}{ax^2}$",
            "$\\frac{2a}{x}$",
            "$\\frac{a}{x^2}$",
            "$\\frac{2}{x}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$\\frac{2}{x}$।",
            "steps": [
              "$\\frac{d}{dx}(\\ln(ax^2)) = \\frac{1}{ax^2}\\cdot 2ax = \\frac{2}{x}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q23",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "JU A 2024-25 Set 13"
        },
        {
          "typeId": 30906,
          "prompt": "$y = \\frac{1+x}{1-x}$ হলে $\\frac{dy}{dx}$ এর মান-",
          "options": [
            "$-\\frac{2}{(x-1)^2}$",
            "$\\frac{2}{1-x^2}$",
            "$\\frac{2}{(1-x)^2}$",
            "$\\frac{2x}{(1-x)^2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$\\frac{2}{(1-x)^2}$।",
            "steps": [
              "$\\frac{dy}{dx} = \\frac{(1-x)(1) - (1+x)(-1)}{(1-x)^2} = \\frac{2}{(1-x)^2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q24",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "DU A 20-21"
        },
        {
          "typeId": 30906,
          "prompt": "$x$-এর সাপেক্ষে $(2x)^n - b^n$ এর অন্তরজ কোনটি?",
          "options": [
            "$2nx^{n-1}$",
            "$2^n nx^{n-1}$",
            "$2^n x^{n-1}$",
            "$2^n nx^{n-1} - b^n$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$2^n nx^{n-1}$।",
            "steps": [
              "$\\frac{d}{dx}(2^n x^n - b^n) = 2^n nx^{n-1} - 0 = 2^n nx^{n-1}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q25",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "JU A 23-24 SET-M"
        },
        {
          "typeId": 30906,
          "prompt": "$\\int f(x)dx = x + e^{2x}$ হলে $f(x)$ কোনটি?",
          "options": [
            "$1 + 2e^{2x}$",
            "$1 + e^{2x}$",
            "$1 + \\frac{1}{2}e^{2x}$",
            "$x^2 + e^{2x}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$1 + 2e^{2x}$।",
            "steps": [
              "$f(x) = \\frac{d}{dx}(x + e^{2x}) = 1 + 2e^{2x}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q26",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "CU A 17-18"
        },
        {
          "typeId": 30906,
          "prompt": "$y = \\ln x$ হলে $\\frac{dx}{dy}$ কত?",
          "options": [
            "$e^y$",
            "$e^x$",
            "$x$",
            "A and C"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "A and C।",
            "steps": [
              "$y = \\ln x \\Rightarrow x = e^y \\Rightarrow \\frac{dx}{dy} = e^y = x$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q27",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "CU A 17-18"
        },
        {
          "typeId": 30906,
          "prompt": "$\\frac{d}{dx}\\left(\\sqrt[3]{x^2}\\right) = ?$",
          "options": [
            "$\\frac{1}{3}x^{1/3}$",
            "$\\frac{2}{3}x^{-1/3}$",
            "$3x^{1/3}$",
            "$3x^{-1/3}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$\\frac{2}{3}x^{-1/3}$।",
            "steps": [
              "$\\frac{d}{dx}(x^{2/3}) = \\frac{2}{3}x^{-1/3}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q28",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "CU A 15-16"
        },
        {
          "typeId": 30906,
          "prompt": "যদি $y = \\ln(\\ln x)$ হয়, তবে $\\frac{dy}{dx}$ এর মান কোনটি?",
          "options": [
            "$\\frac{1}{x}$",
            "$\\frac{1}{\\ln x}$",
            "$\\frac{\\ln x}{x}$",
            "$\\frac{1}{x\\ln x}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$\\frac{1}{x\\ln x}$।",
            "steps": [
              "$\\frac{dy}{dx} = \\frac{1}{\\ln x}\\cdot\\frac{1}{x} = \\frac{1}{x\\ln x}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q29",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "JU A 22-23 SET-P"
        },
        {
          "typeId": 30906,
          "prompt": "$\\frac{d}{dx}\\left[\\frac{x^2}{x^2-4}\\right] = ?$",
          "options": [
            "$-\\frac{8x}{(x^2-4)^2}$",
            "$\\frac{8x}{(x^2-4)^2}$",
            "$-\\frac{2}{(x^2-4)^2}$",
            "$\\frac{2}{(x^2-4)^2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$-\\frac{8x}{(x^2-4)^2}$।",
            "steps": [
              "$\\frac{2x(x^2-4) - x^2(2x)}{(x^2-4)^2} = \\frac{-8x}{(x^2-4)^2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q30",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "JU A 21-22 SET F"
        },
        {
          "typeId": 30906,
          "prompt": "যদি $\\int f(x)dx = e^x \\log x + c$ হয়, যেখানে $c$ যোজিত করণের ধ্রুবক, তাহলে $f(x)$ কত?",
          "options": [
            "$\\frac{e^x}{x}(1 + \\log x)$",
            "$\\frac{e^x}{x}(x + \\log x)$",
            "$\\frac{e^x}{x}(1 + x\\log x)$",
            "কোনটি নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$\\frac{e^x}{x}(1 + x\\log x)$।",
            "steps": [
              "$f(x) = \\frac{d}{dx}(e^x \\log x + c) = \\frac{e^x}{x} + e^x \\log x = \\frac{e^x}{x}(1 + x\\log x)$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q31",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "RU C 19-20 (Group-1)"
        },
        {
          "typeId": 30906,
          "prompt": "$\\frac{d}{dx}(x^2 e^x)$ এর মান কোনটি?",
          "options": [
            "$xe^x + 2xe^x$",
            "$x^2 + 2xe^2$",
            "$x^2 + xe^x$",
            "$x^2 e^x + 2xe^x$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$x^2 e^x + 2xe^x$।",
            "steps": [
              "$\\frac{d}{dx}(x^2 e^x) = x^2 e^x + 2xe^x$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q32",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "JU A 18-19 SET A"
        },
        {
          "typeId": 30906,
          "prompt": "$\\frac{\\log x}{x}$ এর অন্তরক সহগ কত?",
          "options": [
            "$\\frac{1 - \\log x}{x^2}$",
            "$\\frac{1 - \\log x}{x}$",
            "$1 - \\log x$",
            "$\\frac{1 + \\log x}{x}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
            "whyThisValue": "$\\frac{1 - \\log x}{x^2}$।",
            "steps": [
              "$\\frac{d}{dx}\\left(\\frac{\\log x}{x}\\right) = \\frac{1 - \\log x}{x^2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t6:q33",
          "formulaIndex": 0,
          "formulaLabel": "গুণফল ,ভাগফল ও সংযোজিত ফাংশনের অন্তরজ/Chain Rule",
          "sourceTag": "CU A 18-19"
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "ch09-differentiation:t7",
      "title": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
      "questions": [
        {
          "typeId": 30907,
          "prompt": "$\\frac{d}{dx}\\left[\\tan^{-1}(\\cot x) + \\cot^{-1}(\\tan x)\\right] = ?$",
          "options": [
            "$0$",
            "$1$",
            "$2$",
            "$-2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$-2$।",
            "steps": [
              "$\\tan^{-1}(\\cot x) + \\cot^{-1}(\\tan x) = \\left(\\frac{\\pi}{2} - x\\right) + \\left(\\frac{\\pi}{2} - x\\right) = \\pi - 2x \\Rightarrow \\frac{d}{dx}(\\pi - 2x) = -2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t7:q1",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
          "sourceTag": "CU A 25-26"
        },
        {
          "typeId": 30907,
          "prompt": "$y = \\tan^{-1} \\frac{1+x}{1-x}$ হলে $\\frac{dy}{dx} =$ কত?",
          "options": [
            "$\\frac{1}{1+x}$",
            "$\\frac{1}{1+x^2}$",
            "$\\frac{1}{1-x^2}$",
            "$\\frac{1}{1-x}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$\\frac{1}{1+x^2}$।",
            "steps": [
              "$y = \\tan^{-1}\\left(\\frac{1+x}{1-x}\\right) = \\frac{\\pi}{4} + \\tan^{-1} x \\Rightarrow \\frac{dy}{dx} = \\frac{1}{1+x^2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t7:q2",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
          "sourceTag": "BUP FST 24-25"
        },
        {
          "typeId": 30907,
          "prompt": "$y = 1 + x^2$ এবং $z = \\tan^{-1} x$ হলে $\\frac{dy}{dz} = ?$",
          "options": [
            "$\\frac{2x}{1+x^2}$",
            "$2x(1+x^2)$",
            "$\\frac{1+x^2}{2x}$",
            "$\\frac{1}{2x(1+x^2)}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$2x(1+x^2)$।",
            "steps": [
              "$\\frac{dy}{dx} = 2x$ এবং $\\frac{dz}{dx} = \\frac{1}{1+x^2}$। অতএব $\\frac{dy}{dz} = \\frac{2x}{1/(1+x^2)} = 2x(1+x^2)$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t7:q3",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
          "sourceTag": "RU C 24-25"
        },
        {
          "typeId": 30907,
          "prompt": "$y = \\tan^{-1} \\frac{4x}{1-4x^2}$ হলে, $\\frac{dy}{dx}$ সমান কত?",
          "options": [
            "$\\frac{4}{1+4x^2}$",
            "$\\frac{-4}{1+4x^2}$",
            "$\\frac{4}{1-4x^2}$",
            "$\\frac{1}{4x^2-1}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$\\frac{4}{1+4x^2}$।",
            "steps": [
              "$y = \\tan^{-1}\\frac{2(2x)}{1-(2x)^2} = 2\\tan^{-1}(2x) \\Rightarrow \\frac{dy}{dx} = 2 \\cdot \\frac{1}{1+4x^2} \\cdot 2 = \\frac{4}{1+4x^2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t7:q4",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
          "sourceTag": "JnU A 16-17"
        },
        {
          "typeId": 30907,
          "prompt": "$\\frac{d}{dx}(\\tan^{-1}(x^2))$-এর মান কোনটি?",
          "options": [
            "$\\frac{2x^2}{1+x^4}$",
            "$\\frac{x}{1+x^4}$",
            "$\\frac{2x}{1+x^4}$",
            "$\\frac{-2x}{1+x^4}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$\\frac{2x}{1+x^4}$।",
            "steps": [
              "$\\frac{d}{dx}(\\tan^{-1}(x^2)) = \\frac{1}{1+(x^2)^2} \\cdot 2x = \\frac{2x}{1+x^4}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t7:q5",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
          "sourceTag": "JU A 24-25 [Set : 6]"
        },
        {
          "typeId": 30907,
          "prompt": "$y = \\tan^{-1} \\frac{1+x}{1-x}$ হলে $\\frac{dy}{dx} = ?$",
          "options": [
            "$\\frac{1}{1+x^2}$",
            "$-\\frac{1}{1+x^2}$",
            "$\\frac{1}{1+x}$",
            "$-\\frac{1}{1+x}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$\\frac{1}{1+x^2}$।",
            "steps": [
              "$y = \\tan^{-1} 1 + \\tan^{-1} x = \\frac{\\pi}{4} + \\tan^{-1} x \\Rightarrow \\frac{dy}{dx} = \\frac{1}{1+x^2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t7:q6",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 30907,
          "prompt": "$e^y = \\tan^{-1} x$ হলে $\\frac{dx}{dy} = ?$",
          "options": [
            "$\\sqrt{1+x^2}\\tan^{-1} x$",
            "$(1+x^2)\\tan^{-1} x$",
            "$\\sqrt{1-x^2}\\tan^{-1} x$",
            "$(1-x^2)\\tan^{-1} x$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$(1+x^2)\\tan^{-1} x$।",
            "steps": [
              "$y$-এর সাপেক্ষে অন্তরীকরণ করে: $e^y = \\frac{1}{1+x^2}\\cdot\\frac{dx}{dy} \\Rightarrow \\tan^{-1} x = \\frac{1}{1+x^2}\\cdot\\frac{dx}{dy} \\Rightarrow \\frac{dx}{dy} = (1+x^2)\\tan^{-1} x$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t7:q7",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
          "sourceTag": "GST A 22-23"
        },
        {
          "typeId": 30907,
          "prompt": "$\\frac{d}{dx}\\left(\\tan^{-1} \\frac{4x}{1-4x^2}\\right) =$ কোনটি?",
          "options": [
            "$\\frac{4}{1+4x^2}$",
            "$\\frac{4}{1+2x^2}$",
            "$\\frac{2}{1+4x^2}$",
            "$\\frac{6}{1+4x^2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$\\frac{4}{1+4x^2}$।",
            "steps": [
              "$\\frac{d}{dx}(2\\tan^{-1} 2x) = 2 \\cdot \\frac{1}{1+4x^2} \\cdot 2 = \\frac{4}{1+4x^2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t7:q8",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 30907,
          "prompt": "যদি $y = \\sin^{-1} x + \\sin^{-1}\\sqrt{1-x^2}$ হয়, তবে $\\frac{dy}{dx} =$ কত?",
          "options": [
            "$\\pi$",
            "$1$",
            "$0$",
            "$-1$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$0$।",
            "steps": [
              "$y = \\sin^{-1} x + \\cos^{-1} x = \\frac{\\pi}{2} \\Rightarrow \\frac{dy}{dx} = 0$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t7:q9",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 30907,
          "prompt": "$x$ এর সাপেক্ষে $\\ln \\frac{e^x}{1+e^x}$ এর অন্তরজ কোনটি?",
          "options": [
            "$1 + e^x$",
            "$-\\frac{1}{1+e^x}$",
            "$\\frac{1}{1+e^x}$",
            "$\\frac{1}{1-e^x}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$\\frac{1}{1+e^x}$।",
            "steps": [
              "$y = \\ln e^x - \\ln(1+e^x) = x - \\ln(1+e^x) \\Rightarrow \\frac{dy}{dx} = 1 - \\frac{e^x}{1+e^x} = \\frac{1}{1+e^x}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t7:q10",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
          "sourceTag": "JU A 23-24 SET-N"
        },
        {
          "typeId": 30907,
          "prompt": "$z = \\frac{1-\\cos x}{1+\\cos x}$ হলে, $\\frac{d}{dx}(\\tan^{-1}\\sqrt{z})$ এর মান কত?",
          "options": [
            "$\\frac{1}{4}$",
            "$\\frac{1}{2}$",
            "$\\frac{3}{4}$",
            "$1$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$\\frac{1}{2}$।",
            "steps": [
              "$z = \\frac{2\\sin^2(x/2)}{2\\cos^2(x/2)} = \\tan^2\\frac{x}{2} \\Rightarrow \\frac{d}{dx}\\left(\\tan^{-1}\\left(\\tan\\frac{x}{2}\\right)\\right) = \\frac{d}{dx}\\left(\\frac{x}{2}\\right) = \\frac{1}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t7:q11",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 30907,
          "prompt": "$x = t^3 - t$ ও $y = \\sqrt{3t+1}$ হলে $t = 1$ এর জন্য $\\frac{dy}{dx}$ এর মান ___।",
          "options": [
            "$8$",
            "$\\frac{8}{3}$",
            "$\\frac{3}{4}$",
            "$\\frac{3}{8}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$\\frac{3}{8}$।",
            "steps": [
              "$\\frac{dx}{dt} = 3t^2 - 1$ এবং $\\frac{dy}{dt} = \\frac{3}{2\\sqrt{3t+1}}$। অতএব $t=1$ বিন্দুতে $\\frac{dy}{dx} = \\frac{3}{2\\sqrt{4}} \\cdot \\frac{1}{3-1} = \\frac{3}{4} \\cdot \\frac{1}{2} = \\frac{3}{8}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t7:q12",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
          "sourceTag": "CU A 16-17"
        },
        {
          "typeId": 30907,
          "prompt": "যদি $y = \\sin^{-1}(\\sin x)$ হয়, তবে $\\frac{dy}{dx} =$ কত?",
          "options": [
            "$\\sin x$",
            "$\\cos x$",
            "$1$",
            "$x$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$1$।",
            "steps": [
              "$y = \\sin^{-1}(\\sin x) = x \\Rightarrow \\frac{dy}{dx} = 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t7:q13",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 30907,
          "prompt": "যদি $y = \\tan^{-1} \\frac{p+qx}{q-px}$ হয়, তবে $\\frac{dy}{dx}$ এর মান কত?",
          "options": [
            "$1+7x$",
            "$2+5x$",
            "$\\frac{1}{1+x^2}$",
            "$\\frac{2}{1-x^2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
            "whyThisValue": "$\\frac{1}{1+x^2}$।",
            "steps": [
              "$y = \\tan^{-1}\\left(\\frac{\\frac{p}{q} + x}{1 - \\frac{p}{q}x}\\right) = \\tan^{-1}\\frac{p}{q} + \\tan^{-1} x \\Rightarrow \\frac{dy}{dx} = 0 + \\frac{1}{1+x^2} = \\frac{1}{1+x^2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t7:q14",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন ও পরামিতিক ফাংশনের অন্তরজ",
          "sourceTag": "RU F 13-14, CU A 23-24"
        }
      ]
    },
    {
      "typeNumber": 8,
      "typeKey": "ch09-differentiation:t8",
      "title": "U^V আকারের ফাংশনের অন্তরজ",
      "questions": [
        {
          "typeId": 30908,
          "prompt": "$x$ এর সাপেক্ষে $x^{e^{-x}}$ এর অন্তরজ কোনটি?",
          "options": [
            "$e^x x^{e^{-x}-1}(1+x\\ln x)$",
            "$e^x x^{e^{-x}-1}(1-x\\ln x)$",
            "$e^{-x} x^{e^{-x}-1}(1-x\\ln x)$",
            "$e^{-x} x^{e^{-x}-1}(1+x\\ln x)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "U^V আকারের ফাংশনের অন্তরজ",
            "whyThisValue": "$e^{-x} x^{e^{-x}-1}(1-x\\ln x)$।",
            "steps": [
              "ধরি, $y = x^{e^{-x}} \\Rightarrow \\ln y = e^{-x}\\ln x$। $x$-এর সাপেক্ষে অন্তরীকরণ করে $\\frac{1}{y}\\frac{dy}{dx} = -e^{-x}\\ln x + \\frac{e^{-x}}{x} \\Rightarrow \\frac{dy}{dx} = x^{e^{-x}} \\cdot e^{-x} \\cdot \\frac{1-x\\ln x}{x} = e^{-x} x^{e^{-x}-1}(1 - x\\ln x)$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t8:q1",
          "formulaIndex": 0,
          "formulaLabel": "U^V আকারের ফাংশনের অন্তরজ",
          "sourceTag": "JU 25-26 (A Unit-Set M)"
        },
        {
          "typeId": 30908,
          "prompt": "$x$ এর সাপেক্ষে $x^{2x}$ এর অন্তরজ কোনটি?",
          "options": [
            "$2x^{2x}(1 + \\ln x)$",
            "$2x^{2x}(1 + \\ln 2x)$",
            "$2x^x(1 + \\ln 2x)$",
            "$x^{2x}(1 + \\ln 2x)$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "U^V আকারের ফাংশনের অন্তরজ",
            "whyThisValue": "$2x^{2x}(1 + \\ln x)$।",
            "steps": [
              "$y = x^{2x} \\Rightarrow \\ln y = 2x\\ln x \\Rightarrow \\frac{1}{y}\\frac{dy}{dx} = 2(1 + \\ln x) \\Rightarrow \\frac{dy}{dx} = 2x^{2x}(1 + \\ln x)$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t8:q2",
          "formulaIndex": 0,
          "formulaLabel": "U^V আকারের ফাংশনের অন্তরজ",
          "sourceTag": "JU 25-26 (A Unit-Set O)"
        },
        {
          "typeId": 30908,
          "prompt": "যদি $y = e^{x + e^{x + e^{x + \\dots_\\infty}}}$ হয়, তবে $\\frac{dy}{dx} = ?$",
          "options": [
            "$\\frac{1+y}{y}$",
            "$\\frac{y}{1+y}$",
            "$\\frac{y}{1-y}$",
            "$\\frac{1-y}{y}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "U^V আকারের ফাংশনের অন্তরজ",
            "whyThisValue": "$\\frac{y}{1-y}$।",
            "steps": [
              "$y = e^{x+y} \\Rightarrow \\ln y = x + y \\Rightarrow \\frac{1}{y}\\frac{dy}{dx} = 1 + \\frac{dy}{dx} \\Rightarrow \\frac{dy}{dx}\\left(\\frac{1-y}{y}\\right) = 1 \\Rightarrow \\frac{dy}{dx} = \\frac{y}{1-y}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t8:q3",
          "formulaIndex": 0,
          "formulaLabel": "U^V আকারের ফাংশনের অন্তরজ",
          "sourceTag": "CU A 23-24"
        },
        {
          "typeId": 30908,
          "prompt": "$y = (e^x)^x$ হলে, $\\frac{dy}{dx}$ নির্ণয় কর-",
          "options": [
            "$x(e^x)^2$",
            "$2x(e^x)$",
            "$2x(e^x)^x$",
            "$2x(e^{2x})x$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "U^V আকারের ফাংশনের অন্তরজ",
            "whyThisValue": "$2x(e^x)^x$।",
            "steps": [
              "$y = (e^x)^x = e^{x^2} \\Rightarrow \\frac{dy}{dx} = e^{x^2} \\cdot 2x = 2x(e^x)^x$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t8:q4",
          "formulaIndex": 0,
          "formulaLabel": "U^V আকারের ফাংশনের অন্তরজ",
          "sourceTag": "BUP FST 21-22"
        },
        {
          "typeId": 30908,
          "prompt": "$y = x^x$ হলে, $\\frac{dy}{dx} = ?$",
          "options": [
            "$x^{x-1}$",
            "$x \\cdot x^{x-1}$",
            "$x\\ln x$",
            "$x^x(1 + \\ln x)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "U^V আকারের ফাংশনের অন্তরজ",
            "whyThisValue": "$x^x(1 + \\ln x)$।",
            "steps": [
              "$\\ln y = x\\ln x \\Rightarrow \\frac{1}{y}\\frac{dy}{dx} = 1 + \\ln x \\Rightarrow \\frac{dy}{dx} = x^x(1 + \\ln x)$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t8:q5",
          "formulaIndex": 0,
          "formulaLabel": "U^V আকারের ফাংশনের অন্তরজ",
          "sourceTag": "RU C 20-21 (SET 1)"
        },
        {
          "typeId": 30908,
          "prompt": "$y = x^y$ হলে, $(1 - y\\log x)\\frac{dy}{dx} =$ কত?",
          "options": [
            "$x^{2y} - 1$",
            "$x^{2y-1}$",
            "$x^{y-\\frac{1}{2}}$",
            "$x^{2(y-1)}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "U^V আকারের ফাংশনের অন্তরজ",
            "whyThisValue": "$x^{2y-1}$।",
            "steps": [
              "$\\ln y = y\\ln x \\Rightarrow \\frac{y_1}{y} = \\frac{y}{x} + y_1 \\ln x \\Rightarrow y_1(1 - y\\ln x) = \\frac{y^2}{x} = \\frac{x^{2y}}{x} = x^{2y-1}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t8:q6",
          "formulaIndex": 0,
          "formulaLabel": "U^V আকারের ফাংশনের অন্তরজ",
          "sourceTag": "RU C 18-19"
        }
      ]
    },
    {
      "typeNumber": 9,
      "typeKey": "ch09-differentiation:t9",
      "title": "অব্যক্ত ফাংশন (Implicit Function)",
      "questions": [
        {
          "typeId": 30909,
          "prompt": "$xe^{xy} = y + \\sin^2 x$ হলে $\\left(\\frac{dy}{dx}\\right)_{(0, 0)} = ?$",
          "options": [
            "$1$",
            "$0$",
            "$e$",
            "None"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অব্যক্ত ফাংশন (Implicit Function)",
            "whyThisValue": "$1$।",
            "steps": [
              "$e^{xy} + xe^{xy}\\left(y + x\\frac{dy}{dx}\\right) = \\frac{dy}{dx} + \\sin 2x$। $(0, 0)$ বিন্দুতে $e^0 + 0 = \\frac{dy}{dx} + 0 \\Rightarrow \\frac{dy}{dx} = 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t9:q1",
          "formulaIndex": 0,
          "formulaLabel": "অব্যক্ত ফাংশন (Implicit Function)",
          "sourceTag": "BUP 25-26 (FST)"
        },
        {
          "typeId": 30909,
          "prompt": "$\\frac{d}{dx}(\\log_x e) = ?$",
          "options": [
            "$\\frac{\\log_x e}{x}$",
            "$-\\frac{\\ln x}{x}$",
            "$-\\frac{\\ln x}{x}$",
            "$-\\frac{1}{x(\\ln x)^2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অব্যক্ত ফাংশন (Implicit Function)",
            "whyThisValue": "$-\\frac{1}{x(\\ln x)^2}$।",
            "steps": [
              "$\\log_x e = \\frac{1}{\\ln x} \\Rightarrow \\frac{d}{dx}\\left(\\frac{1}{\\ln x}\\right) = -\\frac{1}{(\\ln x)^2} \\cdot \\frac{1}{x} = -\\frac{1}{x(\\ln x)^2}$। (শুদ্ধি নোট: অপশন খ ও গ অভিন্ন; সঠিক উত্তর ঘ।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t9:q2",
          "formulaIndex": 0,
          "formulaLabel": "অব্যক্ত ফাংশন (Implicit Function)",
          "sourceTag": "KhU B Unit 24-25"
        },
        {
          "typeId": 30909,
          "prompt": "$5y^2 + \\sin y = x^2$ হলে, $\\frac{dy}{dx} = ?$ (If $5y^2 + \\sin y = x^2$, then $\\frac{dy}{dx} = ?$)",
          "options": [
            "$\\frac{x}{5y + \\cos y}$",
            "$\\frac{2x}{5y - \\cos y}$",
            "$\\frac{2y}{5y - \\cos y}$",
            "$\\frac{2x}{10y + \\cos y}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অব্যক্ত ফাংশন (Implicit Function)",
            "whyThisValue": "$\\frac{2x}{10y + \\cos y}$।",
            "steps": [
              "$10y\\frac{dy}{dx} + \\cos y\\frac{dy}{dx} = 2x \\Rightarrow \\frac{dy}{dx} = \\frac{2x}{10y + \\cos y}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t9:q3",
          "formulaIndex": 0,
          "formulaLabel": "অব্যক্ত ফাংশন (Implicit Function)",
          "sourceTag": "DU A 25-26"
        },
        {
          "typeId": 30909,
          "prompt": "যদি $y = e^{\\sin^{-1} x}$ এবং $z = e^{-\\cos^{-1} x}$ হয়, তবে $\\frac{dy}{dz}$ এর মান কত?",
          "options": [
            "$e^{\\pi/2}$",
            "$e^{\\pi x/2}$",
            "$e^{\\sin^{-1} x}$",
            "$e^{\\cos^{-1} x}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অব্যক্ত ফাংশন (Implicit Function)",
            "whyThisValue": "$e^{\\pi/2}$।",
            "steps": [
              "$\\frac{dy}{dx} = \\frac{e^{\\sin^{-1} x}}{\\sqrt{1-x^2}}$ এবং $\\frac{dz}{dx} = \\frac{e^{-\\cos^{-1} x}}{\\sqrt{1-x^2}}$। অতএব $\\frac{dy}{dz} = \\frac{e^{\\sin^{-1} x}}{e^{-\\cos^{-1} x}} = e^{\\sin^{-1} x + \\cos^{-1} x} = e^{\\pi/2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t9:q4",
          "formulaIndex": 0,
          "formulaLabel": "অব্যক্ত ফাংশন (Implicit Function)",
          "sourceTag": "RU C 25-26 (Shift-2)"
        },
        {
          "typeId": 30909,
          "prompt": "যদি $x^p y^q = (x+y)^{p+q}$ হয়, তাহলে $\\frac{dy}{dx}$ এর মান কোনটি?",
          "options": [
            "$\\frac{x}{y}$",
            "$\\frac{y}{x}$",
            "$\\frac{y^2}{x}$",
            "$xy$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অব্যক্ত ফাংশন (Implicit Function)",
            "whyThisValue": "$\\frac{y}{x}$।",
            "steps": [
              "$p\\ln x + q\\ln y = (p+q)\\ln(x+y)$। অন্তরীকরণ করে $\\frac{p}{x} + \\frac{q}{y}\\frac{dy}{dx} = \\frac{p+q}{x+y}\\left(1 + \\frac{dy}{dx}\\right) \\Rightarrow \\frac{dy}{dx}\\cdot\\frac{qx-py}{y(x+y)} = \\frac{qx-py}{x(x+y)} \\Rightarrow \\frac{dy}{dx} = \\frac{y}{x}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t9:q5",
          "formulaIndex": 0,
          "formulaLabel": "অব্যক্ত ফাংশন (Implicit Function)",
          "sourceTag": "BUTEX 15-16"
        },
        {
          "typeId": 30909,
          "prompt": "$x^y = y^x$ হলে, $\\frac{dy}{dx} = ?$",
          "options": [
            "$\\frac{x(\\ln y - x)}{y(\\ln x - y)}$",
            "$\\frac{y(x\\ln y - x)}{x(y\\ln x - y)}$",
            "$\\frac{y(x\\ln y - y)}{x(y\\ln x - x)}$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অব্যক্ত ফাংশন (Implicit Function)",
            "whyThisValue": "$\\frac{y(x\\ln y - y)}{x(y\\ln x - x)}$।",
            "steps": [
              "$y\\ln x = x\\ln y \\Rightarrow \\frac{y}{x} + \\ln x \\frac{dy}{dx} = \\ln y + \\frac{x}{y}\\frac{dy}{dx} \\Rightarrow \\frac{dy}{dx} = \\frac{\\ln y - \\frac{y}{x}}{\\ln x - \\frac{x}{y}} = \\frac{y(x\\ln y - y)}{x(y\\ln x - x)}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t9:q6",
          "formulaIndex": 0,
          "formulaLabel": "অব্যক্ত ফাংশন (Implicit Function)",
          "sourceTag": "BUP FST 23-24"
        },
        {
          "typeId": 30909,
          "prompt": "$\\frac{d}{dx}(\\sqrt{\\cos 2x})$ এর মান কোনটি?",
          "options": [
            "$\\frac{-\\sin 2x}{\\sqrt{\\cos 2x}}$",
            "$\\frac{\\cos 2x}{\\sqrt{\\sin 2x}}$",
            "$\\frac{2\\sin x}{\\sqrt{\\tan x}}$",
            "$\\frac{\\tan 2x}{\\sqrt{\\sin^2 x}}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অব্যক্ত ফাংশন (Implicit Function)",
            "whyThisValue": "$\\frac{-\\sin 2x}{\\sqrt{\\cos 2x}}$।",
            "steps": [
              "$\\frac{d}{dx}(\\sqrt{\\cos 2x}) = \\frac{1}{2\\sqrt{\\cos 2x}} \\cdot (-2\\sin 2x) = -\\frac{\\sin 2x}{\\sqrt{\\cos 2x}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t9:q7",
          "formulaIndex": 0,
          "formulaLabel": "অব্যক্ত ফাংশন (Implicit Function)",
          "sourceTag": "JU A 24-25 [Set : 4], JU A 24-25 [SET:4]"
        },
        {
          "typeId": 30909,
          "prompt": "$xy = 4$ এবং $\\frac{dx}{dy} = 0$ হলে $x$ এর মান কত?",
          "options": [
            "$0$",
            "$1$",
            "$4$",
            "None"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অব্যক্ত ফাংশন (Implicit Function)",
            "whyThisValue": "$0$।",
            "steps": [
              "$y$-এর সাপেক্ষে অবকলন করে $x + y\\frac{dx}{dy} = 0$। $\\frac{dx}{dy} = 0$ বসিয়ে পাই $x = 0$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t9:q8",
          "formulaIndex": 0,
          "formulaLabel": "অব্যক্ত ফাংশন (Implicit Function)",
          "sourceTag": "PUST A 17-18"
        },
        {
          "typeId": 30909,
          "prompt": "$y = Ae^{mx} + Be^{-mx}$ হলে $y_2 - m^2 y =$ কত?",
          "options": [
            "$0$",
            "$1$",
            "$y = mB$",
            "$10$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অব্যক্ত ফাংশন (Implicit Function)",
            "whyThisValue": "$0$।",
            "steps": [
              "$y_1 = m(Ae^{mx} - Be^{-mx}) \\Rightarrow y_2 = m^2(Ae^{mx} + Be^{-mx}) = m^2 y \\Rightarrow y_2 - m^2 y = 0$। (শুদ্ধি নোট: অফ-টাইপ প্লেসমেন্ট — এটি পর্যায়ক্রমিক অন্তরজ (টাইপ ১০)-এর প্রশ্ন, অব্যক্ত ফাংশন (টাইপ ৯) নয়।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t9:q9",
          "formulaIndex": 0,
          "formulaLabel": "অব্যক্ত ফাংশন (Implicit Function)",
          "sourceTag": "CU A 21-22"
        },
        {
          "typeId": 30909,
          "prompt": "$x = \\sin^{-1} \\frac{2t}{1-t^2}, y = \\tan^{-1} \\frac{2t}{1+t^2}$ হলে, $\\frac{dy}{dx} =$ কত?",
          "options": [
            "$1$",
            "$-1$",
            "$2$",
            "None"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অব্যক্ত ফাংশন (Implicit Function)",
            "whyThisValue": "None।",
            "steps": [
              "এখানে $x = \\sin^{-1}\\frac{2t}{1-t^2}$ এবং $y = \\tan^{-1}\\frac{2t}{1+t^2}$ দেওয়ায় স্ট্যান্ডার্ড $2\\tan^{-1} t$ সূত্র প্রযোজ্য হয় না। আলাদাভাবে অন্তরীকরণ করলে $\\frac{dx}{dt} = \\frac{2(1+t^2)}{|1-t^2|\\sqrt{1-6t^2+t^4}}$ এবং $\\frac{dy}{dt} = \\frac{2(1-t^2)}{1+6t^2+t^4}$, ফলে $\\frac{dy}{dx}$ কোনো ধ্রুবক মান ($1, -1, 2$) হয় না; তাই উত্তর None।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t9:q10",
          "formulaIndex": 0,
          "formulaLabel": "অব্যক্ত ফাংশন (Implicit Function)",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 30909,
          "prompt": "$e^{3xy+5} = 10$ হলে $\\frac{dy}{dx} = ?$",
          "options": [
            "$\\frac{x}{y}$",
            "$\\frac{y}{x}$",
            "$-\\frac{y}{x}$",
            "$-\\frac{x}{y}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অব্যক্ত ফাংশন (Implicit Function)",
            "whyThisValue": "$-\\frac{y}{x}$।",
            "steps": [
              "$3xy + 5 = \\ln 10 \\Rightarrow 3\\left(y + x\\frac{dy}{dx}\\right) = 0 \\Rightarrow \\frac{dy}{dx} = -\\frac{y}{x}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t9:q11",
          "formulaIndex": 0,
          "formulaLabel": "অব্যক্ত ফাংশন (Implicit Function)",
          "sourceTag": "RU C 20-21 (SET 1)"
        },
        {
          "typeId": 30909,
          "prompt": "$g(y) = e^{-y} + x\\cos y + \\sin t$ এর $y$ সাপেক্ষে অন্তরক সহগ হচ্ছে –",
          "options": [
            "$-x\\sin y + \\cos t$",
            "$-e^{-y} - x\\sin y$",
            "$-e^{-y} + \\cos y - x\\sin y$",
            "$\\cos y$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অব্যক্ত ফাংশন (Implicit Function)",
            "whyThisValue": "$-e^{-y} - x\\sin y$।",
            "steps": [
              "$y$-এর সাপেক্ষে অন্তরক সহগ $\\frac{d}{dy}(e^{-y} + x\\cos y + \\sin t) = -e^{-y} - x\\sin y$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t9:q12",
          "formulaIndex": 0,
          "formulaLabel": "অব্যক্ত ফাংশন (Implicit Function)",
          "sourceTag": "CU A 13-14"
        },
        {
          "typeId": 30909,
          "prompt": "যদি $x^y = y^x$ হয়, তবে $\\frac{dy}{dx} =$ কত?",
          "options": [
            "$\\frac{y(x\\ln x - x)}{x(y\\ln x - y)}$",
            "$\\frac{y(x\\ln y - y)}{x(y\\ln x - x)}$",
            "$\\frac{x(x\\ln y - y)}{y(y\\ln x - x)}$",
            "$\\frac{x(y\\ln y - x)}{y(x - y\\ln x)}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অব্যক্ত ফাংশন (Implicit Function)",
            "whyThisValue": "$\\frac{y(x\\ln y - y)}{x(y\\ln x - x)}$।",
            "steps": [
              "$y\\ln x = x\\ln y \\Rightarrow \\frac{y}{x} + \\ln x \\frac{dy}{dx} = \\frac{x}{y}\\frac{dy}{dx} + \\ln y \\Rightarrow \\frac{dy}{dx} = \\frac{y(x\\ln y - y)}{x(y\\ln x - x)}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t9:q13",
          "formulaIndex": 0,
          "formulaLabel": "অব্যক্ত ফাংশন (Implicit Function)",
          "sourceTag": "RU C 20-21 (SET 2)"
        },
        {
          "typeId": 30909,
          "prompt": "$xe^{x^2 y} = y + \\cos^2 x$ হলে, $(0, 0)$ বিন্দুতে $\\frac{dy}{dx}$ এর মান কত?",
          "options": [
            "$0$",
            "$1$",
            "$-1$",
            "$2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অব্যক্ত ফাংশন (Implicit Function)",
            "whyThisValue": "$1$।",
            "steps": [
              "$xe^{x^2 y}\\left(x^2\\frac{dy}{dx} + 2xy\\right) + e^{x^2 y} = \\frac{dy}{dx} - 2\\cos x \\sin x$। $(0, 0)$ বিন্দুতে $0 + 1 = \\frac{dy}{dx} - 0 \\Rightarrow \\frac{dy}{dx} = 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t9:q14",
          "formulaIndex": 0,
          "formulaLabel": "অব্যক্ত ফাংশন (Implicit Function)",
          "sourceTag": "RU C 20-21 (SET 2)"
        },
        {
          "typeId": 30909,
          "prompt": "যদি $y = e^{-9x}$ হয়, তবে $\\frac{dy}{dx}$ এর মান কোনটি?",
          "options": [
            "$-\\frac{1}{9}e^{-9x}$",
            "$-9e^{-9x}$",
            "$\\frac{1}{9}e^{-9x}$",
            "$9e^{-9x}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অব্যক্ত ফাংশন (Implicit Function)",
            "whyThisValue": "$-9e^{-9x}$।",
            "steps": [
              "$\\frac{dy}{dx} = e^{-9x}\\frac{d}{dx}(-9x) = -9e^{-9x}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t9:q15",
          "formulaIndex": 0,
          "formulaLabel": "অব্যক্ত ফাংশন (Implicit Function)",
          "sourceTag": "JU A 19-20 SET P"
        },
        {
          "typeId": 30909,
          "prompt": "$y = \\log(x+1)$ হলে, $y_7 =$ কত?",
          "options": [
            "$\\frac{120}{(x+1)^7}$",
            "$\\frac{720}{(x+1)^7}$",
            "$\\frac{120}{(x+1)^n}$",
            "$\\frac{120}{(x+1)^6}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অব্যক্ত ফাংশন (Implicit Function)",
            "whyThisValue": "$\\frac{720}{(x+1)^7}$।",
            "steps": [
              "$y_1 = \\frac{1}{x+1}, y_2 = -\\frac{1}{(x+1)^2}, y_3 = \\frac{2}{(x+1)^3}, y_4 = -\\frac{6}{(x+1)^4}, y_5 = \\frac{24}{(x+1)^5}, y_6 = -\\frac{120}{(x+1)^6}, y_7 = \\frac{720}{(x+1)^7}$। (শুদ্ধি নোট: অফ-টাইপ প্লেসমেন্ট — এটি পর্যায়ক্রমিক/$n$-তম অন্তরজ (টাইপ ১০/৩)-এর প্রশ্ন, অব্যক্ত ফাংশন (টাইপ ৯) নয়।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t9:q16",
          "formulaIndex": 0,
          "formulaLabel": "অব্যক্ত ফাংশন (Implicit Function)",
          "sourceTag": "RU C 14-15"
        },
        {
          "typeId": 30909,
          "prompt": "যদি $y = \\ln\\left(x + \\sqrt{x^2 + a^2}\\right)$ হয় তবে, $\\frac{dy}{dx}$ সমান-",
          "options": [
            "$\\sqrt{x^2 + a^2}$",
            "$\\frac{1}{1 + \\sqrt{x^2 + a^2}}$",
            "$1 + \\sqrt{x^2 + a^2}$",
            "$\\frac{1}{\\sqrt{x^2 + a^2}}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অব্যক্ত ফাংশন (Implicit Function)",
            "whyThisValue": "$\\frac{1}{\\sqrt{x^2 + a^2}}$।",
            "steps": [
              "$\\frac{dy}{dx} = \\frac{1}{x + \\sqrt{x^2+a^2}}\\left(1 + \\frac{x}{\\sqrt{x^2+a^2}}\\right) = \\frac{1}{\\sqrt{x^2+a^2}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t9:q17",
          "formulaIndex": 0,
          "formulaLabel": "অব্যক্ত ফাংশন (Implicit Function)",
          "sourceTag": "DU A 09-10, DU A 07-08"
        },
        {
          "typeId": 30909,
          "prompt": "$y = \\frac{1}{4}e^{4\\ln x}$ হলে $\\frac{dy}{dx} =$ কত?",
          "options": [
            "$\\frac{x^3}{4}$",
            "$x^4$",
            "$x^3$",
            "$\\frac{x^5}{4}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অব্যক্ত ফাংশন (Implicit Function)",
            "whyThisValue": "$x^3$।",
            "steps": [
              "$y = \\frac{1}{4}x^4 \\Rightarrow \\frac{dy}{dx} = x^3$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t9:q18",
          "formulaIndex": 0,
          "formulaLabel": "অব্যক্ত ফাংশন (Implicit Function)",
          "sourceTag": "JU A 13-14 SET 3"
        },
        {
          "typeId": 30909,
          "prompt": "$e^x$ এর সাপেক্ষে $\\tan^{-1}(e^x)$ এর অন্তরক সহগ $=$",
          "options": [
            "$\\frac{e^x}{1-e^x}$",
            "$1 + e^{2x}$",
            "$\\frac{1}{1+e^{-2x}}$",
            "$\\frac{1}{1+e^{2x}}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অব্যক্ত ফাংশন (Implicit Function)",
            "whyThisValue": "$\\frac{1}{1+e^{2x}}$।",
            "steps": [
              "$\\frac{d(\\tan^{-1} e^x)}{d(e^x)} = \\frac{\\frac{e^x}{1+e^{2x}}}{e^x} = \\frac{1}{1+e^{2x}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t9:q19",
          "formulaIndex": 0,
          "formulaLabel": "অব্যক্ত ফাংশন (Implicit Function)",
          "sourceTag": "JU A 10-11 SET 5"
        }
      ]
    },
    {
      "typeNumber": 10,
      "typeKey": "ch09-differentiation:t10",
      "title": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
      "questions": [
        {
          "typeId": 30910,
          "prompt": "$y = \\ln(4 - x)$ হলে $\\frac{d^2 y}{dx^2}$ এর মান কত?",
          "options": [
            "$\\frac{1}{4 - x}$",
            "$\\frac{x}{4 - x}$",
            "$\\frac{-1}{4 - x}$",
            "$-\\frac{1}{(4 - x)^2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$-\\frac{1}{(4 - x)^2}$।",
            "steps": [
              "$\\frac{dy}{dx} = -\\frac{1}{4-x} = -(4-x)^{-1} \\Rightarrow \\frac{d^2 y}{dx^2} = -(4-x)^{-2} = -\\frac{1}{(4-x)^2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q1",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "BUP 25-26 (FST)"
        },
        {
          "typeId": 30910,
          "prompt": "যদি $y = \\frac{1}{x}$ হয়, তবে $y$ এর $20$ তম অন্তরক সহগ কত?",
          "options": [
            "$\\frac{20!}{x^{20}}$",
            "$\\frac{21!}{x^{21}}$",
            "$\\frac{20!}{x^{21}}$",
            "$\\frac{22!}{x^{22}}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$\\frac{20!}{x^{21}}$।",
            "steps": [
              "$y_n = \\frac{(-1)^n n!}{x^{n+1}} \\Rightarrow y_{20} = \\frac{(-1)^{20} 20!}{x^{21}} = \\frac{20!}{x^{21}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q2",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "JnU A 25-26"
        },
        {
          "typeId": 30910,
          "prompt": "$y = \\frac{1}{x}$ হলে $y$ এর $18$ তম অন্তরীকরণ কোনটি?",
          "options": [
            "$\\frac{18!}{x^{19}}$",
            "$\\frac{19!}{x^{20}}$",
            "$\\frac{18!}{x^{18}}$",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$\\frac{18!}{x^{19}}$।",
            "steps": [
              "$y_n = \\frac{(-1)^n n!}{x^{n+1}} \\Rightarrow y_{18} = \\frac{(-1)^{18} 18!}{x^{19}} = \\frac{18!}{x^{19}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q3",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "CU A 25-26"
        },
        {
          "typeId": 30910,
          "prompt": "$y = (x^2 + 1)\\tan^{-1} x - x$ হলে $y_1 =$ ?",
          "options": [
            "$\\tan^{-1} x$",
            "$2x \\tan^1 x$",
            "$1 + \\tan^{-1} x$",
            "$2x \\tan^{-1} x - 1$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$2x \\tan^1 x$।",
            "steps": [
              "$y_1 = (x^2 + 1)\\cdot\\frac{1}{1+x^2} + 2x\\tan^{-1} x - 1 = 1 + 2x\\tan^{-1} x - 1 = 2x\\tan^{-1} x$। (শুদ্ধি নোট: অপশন খ ও চর্চার উত্তরে মুদ্রণজনিত ত্রুটি হিসেবে $2x \\tan^1 x$ রয়েছে; প্রকৃত উত্তর $2x \\tan^{-1} x$।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q4",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "KhU A 24-25"
        },
        {
          "typeId": 30910,
          "prompt": "$y = x^{\\frac{1}{3}} + x^{-\\frac{1}{3}}$ হলে, $3(y^2 - 1)\\frac{dy}{dx}$ সমান-",
          "options": [
            "$1 + \\frac{1}{x^2}$",
            "$\\frac{1}{x^2}$",
            "$1 - \\frac{1}{x^2}$",
            "$-\\frac{1}{x^2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$1 - \\frac{1}{x^2}$।",
            "steps": [
              "$y^3 = x + x^{-1} + 3y \\Rightarrow y^3 - 3y = x + \\frac{1}{x}$। অন্তরীকরণ করে $3(y^2 - 1)\\frac{dy}{dx} = 1 - \\frac{1}{x^2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q5",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "DU A 04-05"
        },
        {
          "typeId": 30910,
          "prompt": "$y = \\frac{1}{6}x^3 \\log x$ হলে, $\\frac{d^4 y}{dx^4}$ এর মান কত?",
          "options": [
            "$1$",
            "$\\frac{6}{x}$",
            "$\\frac{1}{x}$",
            "$\\log x$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$\\frac{1}{x}$।",
            "steps": [
              "$y_1 = \\frac{1}{6}(x^2 + 3x^2\\ln x)$, $y_2 = \\frac{1}{6}(5x + 6x\\ln x)$, $y_3 = \\frac{1}{6}(11 + 6\\ln x)$, $y_4 = \\frac{1}{6}\\cdot\\frac{6}{x} = \\frac{1}{x}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q6",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "KhU A 17-18"
        },
        {
          "typeId": 30910,
          "prompt": "$\\frac{1}{x}$ এর $n$ তম অন্তরক সহগ কত?",
          "options": [
            "$\\frac{n!}{x^{n+1}}$",
            "$\\frac{(-1^n) n!}{x^n}$",
            "$\\frac{(-1)^{n-1} n!}{x^{n+1}}$",
            "$\\frac{(-1)^n n!}{x^{n+1}}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$\\frac{(-1)^n n!}{x^{n+1}}$।",
            "steps": [
              "$y = x^{-1} \\Rightarrow y_n = \\frac{(-1)^n n!}{x^{n+1}}$। (শুদ্ধি নোট: অপশন খ-তে মুদ্রণজনিত ত্রুটি হিসেবে $(-1^n)$ রয়েছে, যা $(-1)^n$ হওয়া উচিত; সঠিক উত্তর ঘ।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q7",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 30910,
          "prompt": "$y = x^n$ এর $n+1$ তম অন্তরক সহগ হবে-",
          "options": [
            "$n!$",
            "$(n-1)!$",
            "$(n+1)!$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "কোনোটিই নয়।",
            "steps": [
              "$y_n = n!$ (ধ্রুবক), তাই $y_{n+1} = \\frac{d}{dx}(n!) = 0$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q8",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "CU-A 22-23 (Shift-4)"
        },
        {
          "typeId": 30910,
          "prompt": "$y = e^{-x}$ হলে, $y_5$ কোনটি?",
          "options": [
            "$-e^{-x}$",
            "$e^{-x}$",
            "$-5e^{-x}$",
            "$5e^{-x}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$-e^{-x}$।",
            "steps": [
              "$y_1 = -e^{-x}, y_2 = e^{-x}, y_3 = -e^{-x}, y_4 = e^{-x}, y_5 = -e^{-x}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q9",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "BMARPC 24"
        },
        {
          "typeId": 30910,
          "prompt": "$y = x^{-2}\\ln x$ হলে, $\\frac{d^2 y}{dx^2}$ এর মান কত?",
          "options": [
            "$x^{-4}\\ln x - 2x^{-2} - 3x^{-4}$",
            "$6x^{-4}\\ln x - 5x^{-4}$",
            "$6x^{-4}\\ln x - 2x^{-2} - 3x^{-4}$",
            "$x^{-4}\\ln x - 2x^{-2} + 3x^{-4}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$6x^{-4}\\ln x - 5x^{-4}$।",
            "steps": [
              "$\\frac{dy}{dx} = -2x^{-3}\\ln x + x^{-3} \\Rightarrow \\frac{d^2 y}{dx^2} = 6x^{-4}\\ln x - 2x^{-4} - 3x^{-4} = 6x^{-4}\\ln x - 5x^{-4}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q10",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)"
        },
        {
          "typeId": 30910,
          "prompt": "কোন ফাংশনটির জন্য $(1 - x^2)\\frac{d^2 y}{dx^2} - x\\frac{dy}{dx} = 2$ সত্য?",
          "options": [
            "$y = \\cos^{-1} x$",
            "$y = (\\cos^{-1} x)^2$",
            "$y = \\sin^{-1} x$",
            "$y = \\tan^{-1} x$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$y = (\\cos^{-1} x)^2$।",
            "steps": [
              "$y = (\\cos^{-1} x)^2 \\Rightarrow y_1 = \\frac{-2\\sqrt{y}}{\\sqrt{1-x^2}} \\Rightarrow (1-x^2)y_1^2 = 4y$। অন্তরীকরণ করে $(1-x^2)2y_1 y_2 - 2xy_1^2 = 4y_1 \\Rightarrow (1-x^2)y_2 - xy_1 = 2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q11",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "DU A 21-22, অসীম স্যার"
        },
        {
          "typeId": 30910,
          "prompt": "$y = \\sin x$ হলে, $\\frac{d^4 y}{dx^4} - y =$ কত?",
          "options": [
            "$0$",
            "$1$",
            "$-1$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$0$।",
            "steps": [
              "$y_1 = \\cos x, y_2 = -\\sin x, y_3 = -\\cos x, y_4 = \\sin x = y \\Rightarrow y_4 - y = 0$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q12",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 30910,
          "prompt": "$y = ax + \\frac{b}{x}$ হলে, নিচের কোনটি সঠিক?",
          "options": [
            "$x\\frac{d^2 y}{dx^2} + 2\\frac{dy}{dx} = -2a$",
            "$x\\frac{d^2 y}{dx^2} + 2\\frac{dy}{dx} = 4a$",
            "$x\\frac{d^2 y}{dx^2} + 2\\frac{dy}{dx} = 2a$",
            "$x\\frac{d^2 y}{dx^2} + 2\\frac{dy}{dx} = 3a$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$x\\frac{d^2 y}{dx^2} + 2\\frac{dy}{dx} = 2a$।",
            "steps": [
              "$\\frac{dy}{dx} = a - \\frac{b}{x^2} \\Rightarrow x^2\\frac{dy}{dx} = ax^2 - b$। অন্তরীকরণ করে $x^2\\frac{d^2 y}{dx^2} + 2x\\frac{dy}{dx} = 2ax \\Rightarrow x\\frac{d^2 y}{dx^2} + 2\\frac{dy}{dx} = 2a$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q13",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 30910,
          "prompt": "$f(x) = x + \\frac{36}{x}, (x > 0)$ হলে $x$ এর কোন মানের জন্য $f'(x) = 0$ হবে?",
          "options": [
            "$6$",
            "$-6$",
            "$\\pm 6$",
            "$12$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$6$।",
            "steps": [
              "$f'(x) = 1 - \\frac{36}{x^2} = 0 \\Rightarrow x^2 = 36 \\Rightarrow x = \\pm 6$। যেহেতু $x > 0$, তাই $x = 6$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q14",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "RU C 14-15"
        },
        {
          "typeId": 30910,
          "prompt": "$y = \\frac{1}{x}$ হলে $y_{98} = ?$",
          "options": [
            "$\\frac{-99!}{x^{99}}$",
            "$\\frac{-98!}{x^{98}}$",
            "$\\frac{99!}{x^{98}}$",
            "$\\frac{98!}{x^{99}}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$\\frac{98!}{x^{99}}$।",
            "steps": [
              "$y_n = (-1)^n \\frac{n!}{x^{n+1}} \\Rightarrow y_{98} = (-1)^{98} \\frac{98!}{x^{99}} = \\frac{98!}{x^{99}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q15",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "MBSTU A 15-16"
        },
        {
          "typeId": 30910,
          "prompt": "$y = x^2 \\log x$; $y_4$ এর জন্য কোনটি সত্য?",
          "options": [
            "$6$",
            "$\\frac{6}{x}$",
            "$\\frac{x}{6}$",
            "$-\\frac{2}{x^2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$-\\frac{2}{x^2}$।",
            "steps": [
              "$y_1 = x + 2x\\ln x$, $y_2 = 3 + 2\\ln x$, $y_3 = \\frac{2}{x}$, $y_4 = -\\frac{2}{x^2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q16",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "RU C 10-11"
        },
        {
          "typeId": 30910,
          "prompt": "$y = (2x - 1)^3$ হলে $y_3 = ?$",
          "options": [
            "$24$",
            "$42$",
            "$48$",
            "$18$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$48$।",
            "steps": [
              "$y_1 = 6(2x-1)^2$, $y_2 = 24(2x-1)$, $y_3 = 48$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q17",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "JU A 14-15 SET 3"
        },
        {
          "typeId": 30910,
          "prompt": "$y = 8(x+5)^7$ হলে $y_8 =$ কত ?",
          "options": [
            "$8!$",
            "$0$",
            "$7!$",
            "$56(x+5)^6$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$0$।",
            "steps": [
              "এখানে সর্বোচ্চ ঘাত $n = 7$, তাই $y_8 = y_{7+1} = 0$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q18",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "JU A 13-14 SET 3"
        },
        {
          "typeId": 30910,
          "prompt": "$\\ln(1+x)$ এর অনন্ত ধারাটি $x$ এর কোন মানের জন্য সত্য?",
          "options": [
            "$x$ এর সকল বাস্তব মান",
            "$-1 > x \\le 1$",
            "$-1$",
            "$-1 \\le x \\le 1$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$-1 > x \\le 1$।",
            "steps": [
              "$\\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\frac{x^4}{4} + \\cdots$। $x = 1$ হলে সংজ্ঞায়িত কিন্তু $x = -1$ হলে অসংজ্ঞায়িত। অতএব প্রকৃত শর্ত $-1 < x \\le 1$ (অপশনে মুদ্রণজনিত ত্রুটি হিসেবে $-1 > x \\le 1$ রয়েছে)। (শুদ্ধি নোট: অপশন খ-তে মুদ্রণজনিত ত্রুটি হিসেবে $-1 > x \\le 1$ রয়েছে; প্রকৃত শর্ত $-1 < x \\le 1$। চর্চার মূল অপশন ও উত্তর অপরিবর্তিত রাখা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q19",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "JU A 13-14 SET 3"
        },
        {
          "typeId": 30910,
          "prompt": "$y = (2x+3)^{10}$ হলে $y_{10} = ?$",
          "options": [
            "$2^{10}(2x+3)$",
            "$2^{10}(10)!$",
            "$20^{10} 9!$",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$2^{10}(10)!$।",
            "steps": [
              "$y_{10} = 10! \\cdot 2^{10} = 2^{10}(10)!$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q20",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "JU A 10-11 SET 1"
        },
        {
          "typeId": 30910,
          "prompt": "$y = (x+a)^{-1}$ হলে, $y_5 = ?$",
          "options": [
            "$-(5)!(x+a)^{-5}$",
            "$-(5)!(x+a)^{-4}$",
            "$-(5)!(x+a)^{-6}$",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
            "whyThisValue": "$-(5)!(x+a)^{-6}$।",
            "steps": [
              "$y_5 = (-1)^5 5! (x+a)^{-6} = -5!(x+a)^{-6}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t10:q21",
          "formulaIndex": 0,
          "formulaLabel": "পর্যায়ক্রমিক অন্তরজ (Successive Differentiation)",
          "sourceTag": "JU A 10-11 SET 5"
        }
      ]
    },
    {
      "typeNumber": 11,
      "typeKey": "ch09-differentiation:t11",
      "title": "স্পর্শক ও অভিলম্ব বিষয়ক",
      "questions": [
        {
          "typeId": 30911,
          "prompt": "$y = 2x + c$ সরলরেখাটি $y^2 = 4x$ পরাবৃত্তের স্পর্শক হলে স্পর্শবিন্দুর স্থানাংক কোনটি?",
          "options": [
            "$\\left(\\frac{1}{4}, 1\\right)$",
            "$\\left(\\frac{1}{4}, -1\\right)$",
            "$(4, 4)$",
            "$(4, -4)$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$\\left(\\frac{1}{4}, 1\\right)$।",
            "steps": [
              "$y^2 = 4x \\Rightarrow a = 1$, $m = 2$। স্পর্শবিন্দু $\\left(\\frac{a}{m^2}, \\frac{2a}{m}\\right) = \\left(\\frac{1}{4}, 1\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q1",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "RU C 25-26 (Shift-1)"
        },
        {
          "typeId": 30911,
          "prompt": "$f(x) = |\\sin x|$ হলে $f(x)$ এর সর্বোচ্চ ও সর্বনিম্ন মান যথাক্রমে",
          "options": [
            "$0, -1$",
            "$1, -1$",
            "$1, 0$",
            "$2, -2$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$1, 0$।",
            "steps": [
              "$|\\sin x|$-এর সর্বনিম্ন মান $0$ এবং সর্বোচ্চ মান $1$। অতএব সর্বোচ্চ ও সর্বনিম্ন মান যথাক্রমে $1, 0$। (শুদ্ধি নোট: অফ-টাইপ প্লেসমেন্ট — এটি লঘুমান-গুরুমান (টাইপ ১২)-এর প্রশ্ন, স্পর্শক ও অভিলম্ব (টাইপ ১১) নয়।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q2",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "GST A 25-26"
        },
        {
          "typeId": 30911,
          "prompt": "$y = \\sqrt{x}$ বক্ররেখার $(9, 3)$ বিন্দুতে স্পর্শকের ঢাল কত?",
          "options": [
            "$1$",
            "$\\frac{1}{3}$",
            "$\\frac{1}{6}$",
            "$\\frac{1}{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$\\frac{1}{6}$।",
            "steps": [
              "$\\frac{dy}{dx} = \\frac{1}{2\\sqrt{x}}$। $(9, 3)$ বিন্দুতে ঢাল $= \\frac{1}{2\\sqrt{9}} = \\frac{1}{6}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q3",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "JB 21, কেতাব স্যার, CU D 17-18"
        },
        {
          "typeId": 30911,
          "prompt": "বক্ররেখা $y = \\ln(1 + x^2)$ এর $x = 1$ বিন্দুতে স্পর্শকের ঢাল কত?",
          "options": [
            "$1$",
            "$\\frac{2}{3}$",
            "$\\frac{1}{2}$",
            "$2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\frac{dy}{dx} = \\frac{2x}{1+x^2}$। $x = 1$ বিন্দুতে ঢাল $= \\frac{2(1)}{1+1^2} = 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q4",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "JnU A 25-26"
        },
        {
          "typeId": 30911,
          "prompt": "$x^3 + y^3 - 2xy = 0$ বক্ররেখার উপর $(1, 1)$ বিন্দুতে অংকিত স্পর্শক এর সমীকরণ কোনটি?",
          "options": [
            "$y = x$",
            "$2x - y = 1$",
            "$3x - y = 2$",
            "$x + y = 2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$x + y = 2$।",
            "steps": [
              "$3x^2 + 3y^2\\frac{dy}{dx} - 2y - 2x\\frac{dy}{dx} = 0 \\Rightarrow \\frac{dy}{dx} = \\frac{2y - 3x^2}{3y^2 - 2x}$। $(1, 1)$ বিন্দুতে ঢাল $m = \\frac{2-3}{3-2} = -1$। স্পর্শকের সমীকরণ $y - 1 = -1(x - 1) \\Rightarrow x + y = 2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q5",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "RU C 25-26 (Shift-1)"
        },
        {
          "typeId": 30911,
          "prompt": "$y = 2x^2 - x + 1$ বক্ররেখার $(1, 2)$ বিন্দুতে স্পর্শকের ঢাল কত?",
          "options": [
            "$2$",
            "$7$",
            "$3$",
            "$0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$3$।",
            "steps": [
              "$\\frac{dy}{dx} = 4x - 1$। $(1, 2)$ বিন্দুতে ঢাল $= 4(1) - 1 = 3$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q6",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "Jnu A 24-25(Shift-1)"
        },
        {
          "typeId": 30911,
          "prompt": "$\\alpha$ এর কোন মানের জন্য $y = ax(1 - x)$ বক্ররেখার মূলবিন্দুতে স্পর্শকটি $x$-অক্ষের সাথে $60^\\circ$ কোণ উৎপন্ন করে?",
          "options": [
            "$1$",
            "$\\frac{1}{\\sqrt{3}}$",
            "$3$",
            "$\\sqrt{3}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$\\sqrt{3}$।",
            "steps": [
              "$\\frac{dy}{dx} = a - 2ax$। $(0, 0)$ বিন্দুতে ঢাল $= a = \\tan 60^\\circ = \\sqrt{3}$। (শুদ্ধি নোট: প্রশ্নে মুদ্রণজনিত ত্রুটি হিসেবে $\\alpha$ লেখা আছে, যার স্থলে $a$ হওয়া উচিত।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q7",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "CU A 24-25"
        },
        {
          "typeId": 30911,
          "prompt": "$y = 2x^2 + 3x + 5$ বক্ররেখার $(0, 1)$ বিন্দুতে অভিলম্বের ঢাল কত?",
          "options": [
            "$-3$",
            "$-\\frac{1}{3}$",
            "$\\frac{1}{3}$",
            "$3$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$-\\frac{1}{3}$।",
            "steps": [
              "$\\frac{dy}{dx} = 4x + 3$। $(0, 1)$ বিন্দুতে স্পর্শকের ঢাল $= 3$, তাই অভিলম্বের ঢাল $= -\\frac{1}{3}$। (শুদ্ধি নোট: $(0, 1)$ বিন্দুটি $y = 2x^2 + 3x + 5$ বক্ররেখার উপর অবস্থিত নয় ($x = 0$ হলে $y = 5 \\neq 1$); তবে ঢাল কেবল $x$-নির্ভর হওয়ায় $x = 0$ বিন্দুতে অভিলম্বের ঢাল $-\\frac{1}{3}$।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q8",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "RU C 24-25"
        },
        {
          "typeId": 30911,
          "prompt": "$p$ এর মান কত হলে $y - px(1 + x) = 0$ বক্ররেখার মূলবিন্দুতে তার স্পর্শক $x$-অক্ষের সাথে $30^\\circ$ কোণ উৎপন্ন করবে।",
          "options": [
            "$\\sqrt{3}$",
            "$\\frac{2}{\\sqrt{3}}$",
            "$\\frac{1}{\\sqrt{3}}$",
            "$\\frac{\\sqrt{3}}{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$\\frac{1}{\\sqrt{3}}$।",
            "steps": [
              "$\\frac{dy}{dx} = p + 2px$। $(0, 0)$ বিন্দুতে $p = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q9",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "RU C 24-25"
        },
        {
          "typeId": 30911,
          "prompt": "$a$ এর মান কত হলে, $y = ax(1 + x)$ বক্ররেখার মূলবিন্দুতে স্পর্শক $x$ অক্ষের সাথে $30^\\circ$ কোণ উৎপন্ন করে?",
          "options": [
            "$\\frac{1}{3}$",
            "$\\frac{1}{\\sqrt{3}}$",
            "$\\frac{2}{\\sqrt{3}}$",
            "$\\sqrt{3}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$\\frac{1}{\\sqrt{3}}$।",
            "steps": [
              "$\\frac{dy}{dx} = a + 2ax$। $(0, 0)$ বিন্দুতে $a = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q10",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "KhU A 17-18"
        },
        {
          "typeId": 30911,
          "prompt": "$k$-এর মান কত হলে $y - k(x - 1)(x + 2) = 0$ বক্ররেখার $x = 1$ বিন্দুতে স্পর্শক $x$-অক্ষের সাথে $60^\\circ$ কোণ উৎপন্ন করবে?",
          "options": [
            "$\\frac{1}{\\sqrt{3}}$",
            "$\\frac{2}{\\sqrt{3}}$",
            "$\\frac{\\sqrt{3}}{2}$",
            "$\\sqrt{3}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$\\frac{1}{\\sqrt{3}}$।",
            "steps": [
              "$y = k(x^2 + x - 2) \\Rightarrow \\frac{dy}{dx} = k(2x + 1)$। $x = 1$ বিন্দুতে $3k = \\tan 60^\\circ = \\sqrt{3} \\Rightarrow k = \\frac{1}{\\sqrt{3}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q11",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 30911,
          "prompt": "$y = x^3 + 2x + 6$ বক্ররেখার $(0, 6)$ বিন্দুতে অভিলম্বের সমীকরণ—",
          "options": [
            "$2x - y + 6 = 0$",
            "$2x + y + 6 = 0$",
            "$x - 2y + 12 = 0$",
            "$x + 2y - 12 = 0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$x + 2y - 12 = 0$।",
            "steps": [
              "$\\frac{dy}{dx} = 3x^2 + 2$; $(0, 6)$ বিন্দুতে ঢাল $= 2$। অভিলম্বের সমীকরণ $(x - 0) + 2(y - 6) = 0 \\Rightarrow x + 2y - 12 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q12",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 30911,
          "prompt": "$y = 2x^2 + 3x + 5$ বক্ররেখার $(0, 1)$ বিন্দুতে অভিলম্বের ঢাল-",
          "options": [
            "$-\\frac{1}{3}$",
            "$\\frac{1}{3}$",
            "$-3$",
            "$3$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$-\\frac{1}{3}$।",
            "steps": [
              "$\\frac{dy}{dx} = 4x + 3$; $(0, 1)$ বিন্দুতে স্পর্শকের ঢাল $= 3$, তাই অভিলম্বের ঢাল $= -\\frac{1}{3}$। (শুদ্ধি নোট: $(0, 1)$ বিন্দুটি $y = 2x^2 + 3x + 5$ বক্ররেখার উপর অবস্থিত নয় ($x = 0$ হলে $y = 5 \\neq 1$); তবে ঢাল কেবল $x$-নির্ভর হওয়ায় $x = 0$ বিন্দুতে অভিলম্বের ঢাল $-\\frac{1}{3}$।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q13",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 30911,
          "prompt": "যদি $y = kx(2x + \\sqrt{3})$ বক্ররেখার মূলবিন্দুতে স্পর্শকটি $x$-অক্ষের সাথে $30^\\circ$ কোণ উৎপন্ন করে তাহলে $k$-এর মান হবে-",
          "options": [
            "$\\frac{1}{3}$",
            "$\\sqrt{3}$",
            "$\\frac{1}{\\sqrt{3}}$",
            "$\\frac{1}{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$\\frac{1}{3}$।",
            "steps": [
              "$\\frac{dy}{dx} = 4kx + \\sqrt{3}k$। মূলবিন্দুতে $\\sqrt{3}k = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}} \\Rightarrow k = \\frac{1}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q14",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "DU A 20-21"
        },
        {
          "typeId": 30911,
          "prompt": "$y = (x-2)(x-3) - x + 7$ বক্ররেখাটির কোন বিন্দুতে ঢাল $4$?",
          "options": [
            "$(2, 3)$",
            "$(2, 7)$",
            "$(3, 7)$",
            "$(5, 8)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$(5, 8)$।",
            "steps": [
              "$y = x^2 - 6x + 13 \\Rightarrow \\frac{dy}{dx} = 2x - 6 = 4 \\Rightarrow x = 5$। তখন $y = (5-2)(5-3) - 5 + 7 = 8$। বিন্দু $(5, 8)$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q15",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "অসীম স্যার, GST A 20-21"
        },
        {
          "typeId": 30911,
          "prompt": "$y = x^2 - 2x + 1$ হলে কোন বিন্দুতে $\\frac{dy}{dx} = 0$ হবে?",
          "options": [
            "$(0, 1)$",
            "$(1, 0)$",
            "$(-1, 0)$",
            "$(0, -1)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$(1, 0)$।",
            "steps": [
              "$\\frac{dy}{dx} = 2x - 2 = 0 \\Rightarrow x = 1$ এবং $y = 1 - 2 + 1 = 0$। বিন্দু $(1, 0)$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q16",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "JU A 23-24 SET-I"
        },
        {
          "typeId": 30911,
          "prompt": "$(0, 1)$ বিন্দুতে $y = e^x$ বক্ররেখার স্পর্শকের সমীকরণ-",
          "options": [
            "$y = x + 1$",
            "$y = 2x + e^x$",
            "$x = e + 1$",
            "$y = -x + 1$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$y = x + 1$।",
            "steps": [
              "$\\frac{dy}{dx} = e^x$; $(0, 1)$ বিন্দুতে ঢাল $m = e^0 = 1$। স্পর্শকের সমীকরণ $y - 1 = 1(x - 0) \\Rightarrow y = x + 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q17",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "CU A 18-19"
        },
        {
          "typeId": 30911,
          "prompt": "$y = kx$ সরলরেখাটি $y = x^2 + 4$ বক্ররেখার স্পর্শক হলে $k$ এর একটি মান-",
          "options": [
            "$1$",
            "$2\\sqrt{2}$",
            "$3$",
            "$4$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$4$।",
            "steps": [
              "$x^2 - kx + 4 = 0$ সমীকরণের নিশ্চায়ক $(-k)^2 - 16 = 0 \\Rightarrow k = \\pm 4$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q18",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "DU A 20-21"
        },
        {
          "typeId": 30911,
          "prompt": "$a$ এর মান কত হলে, $y = ax(1 + x)$ বক্ররেখার মূলবিন্দুতে স্পর্শক $x$-অক্ষের সাথে $30^\\circ$ কোণ উৎপন্ন করবে?",
          "options": [
            "$\\sqrt{3}$",
            "$\\frac{1}{\\sqrt{3}}$",
            "$3\\sqrt{3}$",
            "$2\\sqrt{3}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$\\frac{1}{\\sqrt{3}}$।",
            "steps": [
              "$\\frac{dy}{dx} = a + 2ax$। মূলবিন্দুতে $a = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q19",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 30911,
          "prompt": "$y = x(2x - 1)(x + 3)$ বক্ররেখার $(1, 4)$ বিন্দুতে স্পর্শকের ঢাল কত?",
          "options": [
            "$13$",
            "$3$",
            "$23$",
            "$10$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$13$।",
            "steps": [
              "$y = 2x^3 + 5x^2 - 3x \\Rightarrow \\frac{dy}{dx} = 6x^2 + 10x - 3$। $(1, 4)$ বিন্দুতে স্পর্শকের ঢাল $= 6(1)^2 + 10(1) - 3 = 13$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q20",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 30911,
          "prompt": "$y = 2x^2 + 8x^2 - 9$ বক্ররেখার স্পর্শকের সমীকরণ কোনটি, যখন $x = 2$?",
          "options": [
            "$y = 6x - 11$",
            "$x + 6y = 8$",
            "$6x - y = 8$",
            "$y = 6x + 11$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$y = 6x - 11$।",
            "steps": [
              "$y = 2x^2 + 8x^{-2} - 9 \\Rightarrow \\frac{dy}{dx} = 4x - 16x^{-3}$। $x = 2$ হলে $\\frac{dy}{dx} = 6$ এবং $y = 1$। অতএব $(2, 1)$ বিন্দুতে স্পর্শকের সমীকরণ $y - 1 = 6(x - 2) \\Rightarrow y = 6x - 11$। (শুদ্ধি নোট: প্রশ্নে গুরুতর মুদ্রণজনিত ত্রুটি হিসেবে $y = 2x^2 + 8x^2 - 9$ রয়েছে (যার জন্য $x=2$-এ $y=31$ ও স্পর্শক $y=40x-49$); ব্যাখ্যা ও অপশন অনুসারে প্রকৃত সমীকরণ $y = 2x^2 + 8x^{-2} - 9$।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q21",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 30911,
          "prompt": "$y = x^2 - 6x + 9$ হলে কোন বিন্দুতে $\\frac{dy}{dx} = 2$ হবে?",
          "options": [
            "$(1, 4)$",
            "$(2, 4)$",
            "$(4, 1)$",
            "$(2, 4)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$(4, 1)$।",
            "steps": [
              "$\\frac{dy}{dx} = 2x - 6 = 2 \\Rightarrow x = 4$ এবং $y = 4^2 - 6(4) + 9 = 1$। বিন্দু $(4, 1)$। (শুদ্ধি নোট: অপশন খ ও ঘ অভিন্ন; সঠিক উত্তর গ।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q22",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "JU A 23-24 SET-Q"
        },
        {
          "typeId": 30911,
          "prompt": "$y = 3x + 1$ রেখাটি $y^2 = ax$ পরাবৃত্তকে স্পর্শ করলে, স্পর্শবিন্দুর স্থানাঙ্ক কত?",
          "options": [
            "$\\left(\\frac{1}{3}, 2\\right)$",
            "$\\left(\\frac{1}{3}, 1\\right)$",
            "$\\left(\\frac{2}{3}, 3\\right)$",
            "$(3, 2)$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$\\left(\\frac{1}{3}, 2\\right)$।",
            "steps": [
              "$(3x+1)^2 = ax \\Rightarrow 9x^2 + (6-a)x + 1 = 0$। স্পর্শক হওয়ায় $(6-a)^2 - 36 = 0 \\Rightarrow a = 12$ ($a \\neq 0$)। তখন $(3x-1)^2 = 0 \\Rightarrow x = \\frac{1}{3}, y = 2$। স্পর্শবিন্দু $\\left(\\frac{1}{3}, 2\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q23",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "RU C 20-21 (SET 1)"
        },
        {
          "typeId": 30911,
          "prompt": "$x = y$ সরলরেখাটি $xy^2 = 4(4 - x)$ বক্ররেখাটির যে বিন্দুতে মিলিত হয়, বক্ররেখাটির সেই বিন্দুতে স্পর্শকের সমীকরণ কত?",
          "options": [
            "$y + x - 4 = 0$",
            "$y + x + 4 = 0$",
            "$y - x - 4 = 0$",
            "$x - y - 4 = 0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$y + x - 4 = 0$।",
            "steps": [
              "$x = y$ বসিয়ে $y^3 + 4y - 16 = 0 \\Rightarrow y = 2$, ছেদবিন্দু $(2, 2)$। অন্তরীকরণ করে $y^2 + 2xy\\frac{dy}{dx} = -4 \\Rightarrow \\frac{dy}{dx}\\Big|_{(2,2)} = \\frac{-4 - 4}{8} = -1$। স্পর্শকের সমীকরণ $y - 2 = -1(x - 2) \\Rightarrow y + x - 4 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q24",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "RU C 20-21 (SET 1)"
        },
        {
          "typeId": 30911,
          "prompt": "$y = x^3 - 2x^2 + 3$ বক্ররেখার $(2, 4)$ বিন্দুতে অঙ্কিত স্পর্শক এর সমীকরণ নিচের কোনটি?",
          "options": [
            "$4x - y - 4 = 0$",
            "$x + 4y - 18 = 0$",
            "$4x - y + 4 = 0$",
            "$x + 4y + 18 = 0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$4x - y - 4 = 0$।",
            "steps": [
              "$\\frac{dy}{dx} = 3x^2 - 4x$। $(2, 4)$ বিন্দুতে ঢাল $= 3(4) - 4(2) = 4$। স্পর্শকের সমীকরণ $y - 4 = 4(x - 2) \\Rightarrow 4x - y - 4 = 0$। (শুদ্ধি নোট: $(2, 4)$ বিন্দুটি $y = x^3 - 2x^2 + 3$ বক্ররেখার উপর অবস্থিত নয় ($x = 2$ হলে $y = 3 \\neq 4$); প্রকৃত বিন্দু $(2, 3)$ নিলে স্পর্শক $4x - y - 5 = 0$, আর প্রদত্ত $(2, 4)$ বসালে অপশন ক ($4x - y - 4 = 0$) আসে।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q25",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "JU A 21-22 SET F"
        },
        {
          "typeId": 30911,
          "prompt": "$c$-এর মান কত হলে মূলবিন্দুতে $y = cx(1 + x)$ বক্ররেখার স্পর্শক $x$-অক্ষের সাথে $30^\\circ$ কোণ উৎপন্ন করবে?",
          "options": [
            "$\\sqrt{3}$",
            "$\\frac{1}{\\sqrt{3}}$",
            "$\\frac{2}{\\sqrt{3}}$",
            "$\\frac{\\sqrt{3}}{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$\\frac{1}{\\sqrt{3}}$।",
            "steps": [
              "$\\frac{dy}{dx} = c + 2cx$। $(0, 0)$ বিন্দুতে $c = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q26",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "RU C 19-20 (Group-1)"
        },
        {
          "typeId": 30911,
          "prompt": "$y = \\frac{x^3}{3} + x^2 - 8x + 4$ বক্ররেখার $x = \\frac{5}{2}$ এ অঙ্কিত স্পর্শকের ঢাল কত?",
          "options": [
            "$\\frac{109}{24}$",
            "$-\\frac{109}{24}$",
            "$\\frac{13}{4}$",
            "$4$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$\\frac{13}{4}$।",
            "steps": [
              "$\\frac{dy}{dx} = x^2 + 2x - 8$। $x = \\frac{5}{2}$ হলে ঢাল $= \\frac{25}{4} + 5 - 8 = \\frac{13}{4}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q27",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "JU A 21-22 SET M"
        },
        {
          "typeId": 30911,
          "prompt": "$k$ এর কোন মানের জন্য $y = kx(1 - x)$ বক্ররেখার মূলবিন্দুতে স্পর্শকটি $x$ অক্ষের সাথে $30^\\circ$ কোণ উৎপন্ন করে?",
          "options": [
            "$\\frac{1}{\\sqrt{3}}$",
            "$\\sqrt{3}$",
            "$\\frac{\\sqrt{3}}{2}$",
            "$1$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$\\frac{1}{\\sqrt{3}}$।",
            "steps": [
              "$\\frac{dy}{dx} = k - 2kx$। মূলবিন্দুতে $k = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q28",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "DU A 15-16"
        },
        {
          "typeId": 30911,
          "prompt": "$y = 4x^2 + 3x - 5$ বক্ররেখার $(1, 2)$ বিন্দুতে স্পর্শকের ঢাল কত?",
          "options": [
            "$3$",
            "$2$",
            "$11$",
            "$5$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$11$।",
            "steps": [
              "$\\frac{dy}{dx} = 8x + 3$। $(1, 2)$ বিন্দুতে ঢাল $= 8(1) + 3 = 11$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q29",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "JU A 20-21 SET A"
        },
        {
          "typeId": 30911,
          "prompt": "$y = \\sqrt{x}$ বক্ররেখার উপর কোন বিন্দুতে স্পর্শক $x$-অক্ষের সহিত $45^\\circ$ কোণ সৃষ্টি করে?",
          "options": [
            "$\\left(\\frac{1}{4}, \\frac{1}{2}\\right)$",
            "$\\left(\\frac{1}{2}, \\frac{1}{4}\\right)$",
            "$\\left(-\\frac{1}{2}, \\frac{1}{4}\\right)$",
            "$\\left(-\\frac{1}{2}, -\\frac{1}{4}\\right)$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$\\left(\\frac{1}{4}, \\frac{1}{2}\\right)$।",
            "steps": [
              "$\\frac{dy}{dx} = \\frac{1}{2\\sqrt{x}} = \\tan 45^\\circ = 1 \\Rightarrow \\sqrt{x} = \\frac{1}{2} \\Rightarrow x = \\frac{1}{4}, y = \\frac{1}{2}$। বিন্দু $\\left(\\frac{1}{4}, \\frac{1}{2}\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q30",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "RU C 13-14"
        },
        {
          "typeId": 30911,
          "prompt": "$x^2 + y^2 = 15$ বৃত্তের $(3, 2)$ বিন্দুতে অবিলম্বের সমীকরণ কোনটি?",
          "options": [
            "$3x - 2y = 15$",
            "$3x + 2y = 15$",
            "$3y + 2x = 0$",
            "$3y - 2x = 0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$3y - 2x = 0$।",
            "steps": [
              "$(3, 2)$ বিন্দুতে স্পর্শক $3x + 2y = 15$। এর উপর লম্ব ও $(3, 2)$ বিন্দুগামী অভিলম্বের সমীকরণ $2x - 3y = 0 \\Rightarrow 3y - 2x = 0$। (শুদ্ধি নোট: $(3, 2)$ বিন্দুটি $x^2 + y^2 = 15$ বৃত্তের উপর অবস্থিত নয় ($3^2 + 2^2 = 13 \\neq 15$); এছাড়া প্রশ্নে \"অবিলম্বের\" স্থলে \"অভিলম্বের\" হওয়া উচিত। তবে মূলবিন্দুকেন্দ্রিক বৃত্তের $(3, 2)$ বিন্দুগামী অভিলম্ব $3y - 2x = 0$।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q31",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "JU A 16-17 SET 7"
        },
        {
          "typeId": 30911,
          "prompt": "$y = x(3 - x^2)$ এবং $\\frac{dy}{dx} = 0$ হলে $x$ এর মান কত?",
          "options": [
            "$1$",
            "$-1$",
            "$\\pm 1$",
            "$0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$\\pm 1$।",
            "steps": [
              "$\\frac{dy}{dx} = 3 - 3x^2 = 0 \\Rightarrow x = \\pm 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q32",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "JU A 14-15 SET 1"
        },
        {
          "typeId": 30911,
          "prompt": "$y^2 = x^3 - 2x^2 + 4$ বক্ররেখার $(2, 2)$ বিন্দুতে স্পর্শকের উপর লম্ব রেখার সমীকরণ কোনটি?",
          "options": [
            "$4x - y - 4 = 0$",
            "$x + 4y - 18 = 0$",
            "$4x + y + 5 = 0$",
            "$x + y - 4 = 0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$x + y - 4 = 0$।",
            "steps": [
              "$2y\\frac{dy}{dx} = 3x^2 - 4x \\Rightarrow \\frac{dy}{dx}\\Big|_{(2,2)} = \\frac{12 - 8}{4} = 1$। অভিলম্বের ঢাল $m_2 = -1$। সমীকরণ $y - 2 = -1(x - 2) \\Rightarrow x + y - 4 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q33",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "RB 21, DIN.B 19, BCC 24, RUMC 23, BMARPC 23, BUET 13-14, RUET 10-11, CUET 09-10, DU A 08-09, SUST A 14-15, কেতাব স্যার"
        },
        {
          "typeId": 30911,
          "prompt": "$f(x) = 2x^2 - 3x + 4$ পরাবৃত্তের $x = 0$ এ স্পর্শকের ঢাল-",
          "options": [
            "$4$",
            "$-3$",
            "$2$",
            "$3$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$-3$।",
            "steps": [
              "$f'(x) = 4x - 3$। $x = 0$ হলে $f'(0) = -3$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q34",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "JU A 11-12 SET 1, JU A 11-12 SET 4"
        },
        {
          "typeId": 30911,
          "prompt": "$f(x) = 3x^2 - 3x$ পরাবৃত্তের স্পর্শকের ঢাল শূন্য হলে, স্পর্শ বিন্দুর ভূজ-",
          "options": [
            "$0$",
            "$\\frac{1}{2}$",
            "$1$",
            "$2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$\\frac{1}{2}$।",
            "steps": [
              "$f'(x) = 6x - 3 = 0 \\Rightarrow x = \\frac{1}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q35",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "JU A 11-12 SET 1"
        },
        {
          "typeId": 30911,
          "prompt": "$f(x) = 10 - 2x^2 + 8x$ পরাবৃত্তের স্পর্শকের ঢাল শূন্য হলে, স্পর্শ বিন্দুর ভূজ-",
          "options": [
            "$1$",
            "$2$",
            "$3$",
            "$4$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$2$।",
            "steps": [
              "$f'(x) = -4x + 8 = 0 \\Rightarrow x = 2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q36",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "JU A 11-12 SET 4"
        },
        {
          "typeId": 30911,
          "prompt": "$x^2 + y^2 - 2x - 3 = 0$ বক্ররেখার $(-1, 1)$ বিন্দুতে স্পর্শশকের ঢাল কত?",
          "options": [
            "$-1$",
            "$0$",
            "$1$",
            "$2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$2$।",
            "steps": [
              "$2x + 2y\\frac{dy}{dx} - 2 = 0 \\Rightarrow \\frac{dy}{dx} = \\frac{1 - x}{y}$। $(-1, 1)$ বিন্দুতে ঢাল $= \\frac{1 - (-1)}{1} = 2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q37",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "JU A 20-21 SET C, JU A 10-11 SET 1, SUST A 09-10"
        },
        {
          "typeId": 30911,
          "prompt": "$3x^2 - 7y^2 + 4xy - 8x = 0$ বক্ররেখাটির $(-1, 1)$ বিন্দুতে অঙ্কিত স্পর্শকের ঢাল-",
          "options": [
            "$-\\frac{5}{9}$",
            "$-\\frac{5}{6}$",
            "$-\\frac{9}{5}$",
            "$\\frac{9}{5}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$-\\frac{5}{9}$।",
            "steps": [
              "$6x - 14y\\frac{dy}{dx} + 4x\\frac{dy}{dx} + 4y - 8 = 0 \\Rightarrow \\frac{dy}{dx} = \\frac{-6x - 4y + 8}{-14y + 4x}$। $(-1, 1)$ বিন্দুতে ঢাল $= \\frac{6 - 4 + 8}{-14 - 4} = -\\frac{5}{9}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q38",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "DU A 02-03"
        },
        {
          "typeId": 30911,
          "prompt": "$x^2 + y^2 = 25$ হলে, $(-3, 4)$ বিন্দুতে $\\frac{dy}{dx} = ?$",
          "options": [
            "$\\frac{5}{6}$",
            "$\\frac{1}{2}$",
            "$\\frac{3}{4}$",
            "$5$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$\\frac{3}{4}$।",
            "steps": [
              "$2x + 2y\\frac{dy}{dx} = 0 \\Rightarrow \\frac{dy}{dx} = -\\frac{x}{y}$। $(-3, 4)$ বিন্দুতে $\\frac{dy}{dx} = \\frac{3}{4}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q39",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "DU A 01-02, RU F 12-13"
        },
        {
          "typeId": 30911,
          "prompt": "$y = 2x^3 + 3x^2 - 12x + 7$ একটি বক্ররেখার সমীকরণ। মূল বিন্দুতে বক্ররেখাটির নতির পরিমাণ কত?",
          "options": [
            "$8$",
            "$12$",
            "$6$",
            "$-12$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক ও অভিলম্ব বিষয়ক",
            "whyThisValue": "$-12$।",
            "steps": [
              "$\\frac{dy}{dx} = 6x^2 + 6x - 12$। মূলবিন্দুতে $(x = 0)$ নতি $= -12$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t11:q40",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক ও অভিলম্ব বিষয়ক",
          "sourceTag": "DU A 00-01"
        }
      ]
    },
    {
      "typeNumber": 12,
      "typeKey": "ch09-differentiation:t12",
      "title": "লঘুমান গুরুমান বিষয়ক",
      "questions": [
        {
          "typeId": 30912,
          "prompt": "$\\sin x + \\cos x$ ফাংশনটির গুরুমান কত?",
          "options": [
            "$\\sqrt{2}$",
            "$1$",
            "$2$",
            "$-1$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$\\sqrt{2}$।",
            "steps": [
              "$a\\sin x + b\\cos x$-এর গুরুমান $\\sqrt{a^2 + b^2} = \\sqrt{1^2 + 1^2} = \\sqrt{2}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q1",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "RU C 25-26 (Shift-1)"
        },
        {
          "typeId": 30912,
          "prompt": "$x$-এর কোন মানের জন্য $f(x) = \\frac{1}{3}x^3 - \\frac{5}{2}x^2 + 6x - 1$ এর চরম মান পাওয়া যাবে?",
          "options": [
            "$-2, -3$",
            "$-2, 3$",
            "$2, -3$",
            "$2, 3$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$2, 3$।",
            "steps": [
              "$f'(x) = x^2 - 5x + 6 = 0 \\Rightarrow (x-2)(x-3) = 0 \\Rightarrow x = 2, 3$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q2",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "RB 17, কেতাব স্যার, FET 23-24"
        },
        {
          "typeId": 30912,
          "prompt": "কোন ব্যবধিতে ফাংশন $f(x) = \\frac{x}{x^2+1}$ ক্রমবর্ধমান?",
          "options": [
            "$(-\\infty, 0)$",
            "$(-1, 1)$",
            "$(0, -\\infty)$",
            "$(-1, \\infty)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$(-1, 1)$।",
            "steps": [
              "$f'(x) = \\frac{1 - x^2}{(x^2+1)^2} > 0 \\Rightarrow 1 - x^2 > 0 \\Rightarrow -1 < x < 1$। অতএব $(-1, 1)$ ব্যবধিতে ক্রমবর্ধমান।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q3",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "GST A 25-26"
        },
        {
          "typeId": 30912,
          "prompt": "$x + \\frac{1}{x}$ এর গুরুমান(maximum value) কোনটি?",
          "options": [
            "$-2$",
            "$-1$",
            "$1$",
            "$2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$-2$।",
            "steps": [
              "$f'(x) = 1 - \\frac{1}{x^2} = 0 \\Rightarrow x = \\pm 1$; $f''(x) = \\frac{2}{x^3}$। $x = -1$ বিন্দুতে $f''(-1) = -2 < 0$, তাই গুরুমান $f(-1) = -2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q4",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "JnU A 25-26"
        },
        {
          "typeId": 30912,
          "prompt": "$f(x) = x + \\frac{1}{x}$ হলে $f(x)$ এর বৃহত্তম মান কত?",
          "options": [
            "$-2$",
            "$-1$",
            "$2$",
            "$1$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$-2$।",
            "steps": [
              "$f'(x) = 1 - \\frac{1}{x^2} = 0 \\Rightarrow x = \\pm 1$। $x = -1$ বিন্দুতে $f''(-1) = -2 < 0$, তাই স্থানীয় বৃহত্তম (গুরু) মান $f(-1) = -2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q5",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "RU C 25-26 (Shift-1)"
        },
        {
          "typeId": 30912,
          "prompt": "আয়তের পরিসীমা $200\\text{ m}$ হলে, এর সর্বোচ্চ ক্ষেত্রফল কত হবে?",
          "options": [
            "$2000\\text{ m}^2$",
            "$2100\\text{ m}^2$",
            "$2500\\text{ m}^2$",
            "$2400\\text{ m}^2$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$2500\\text{ m}^2$।",
            "steps": [
              "$2(x+y) = 200 \\Rightarrow y = 100 - x$; $A = x(100-x) = 100x - x^2$। সর্বোচ্চ ক্ষেত্রফলের জন্য $x = 50, y = 50 \\Rightarrow A_{\\max} = 50 \\times 50 = 2500\\text{ m}^2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q6",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "KhU A 24-25"
        },
        {
          "typeId": 30912,
          "prompt": "$x$ এর কোন মানের জন্য $f(x) = \\sin^3 x \\cos x$, $0 < x < \\pi$ এর মান ক্ষুদ্রতম হবে?",
          "options": [
            "$0$",
            "$\\frac{2\\pi}{3}$",
            "$\\frac{\\pi}{3}$",
            "$\\frac{\\pi}{4}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$\\frac{2\\pi}{3}$।",
            "steps": [
              "$f\\left(\\frac{2\\pi}{3}\\right) = \\left(\\frac{\\sqrt{3}}{2}\\right)^3\\left(-\\frac{1}{2}\\right) = -\\frac{3\\sqrt{3}}{16}$, যা প্রদত্ত অপশনগুলোর মধ্যে সর্বনিম্ন।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q7",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "DU A 25-26"
        },
        {
          "typeId": 30912,
          "prompt": "$e^x - x$ এর লঘুমান কোনটি?",
          "options": [
            "$-1$",
            "$1$",
            "$0$",
            "$2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$1$।",
            "steps": [
              "$f'(x) = e^x - 1 = 0 \\Rightarrow x = 0$; $f''(0) = e^0 = 1 > 0$। অতএব লঘুমান $f(0) = e^0 - 0 = 1$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q8",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "RU C 25-26 (Shift-2)"
        },
        {
          "typeId": 30912,
          "prompt": "$x = a$ বিন্দুতে $f(x)$ ফাংশনের গরিষ্ঠ মান থাকলে নিচের কোনটি সঠিক?",
          "options": [
            "$f(x) > 0$",
            "$f'(x) > 0$",
            "$f''(a) > 0$",
            "$f''(a) < 0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$f''(a) < 0$।",
            "steps": [
              "$x = a$ বিন্দুতে $f'(a) = 0$ এবং $f''(a) < 0$ হলে গরিষ্ঠ মান বিদ্যমান থাকে।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q9",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "Jnu A 24-25(Shift-1)"
        },
        {
          "typeId": 30912,
          "prompt": "$x$ এর কোন মানের জন্য $f(x) = x + \\frac{1}{x}$ ফাংশনটির সর্বোচ্চ মান হবে?",
          "options": [
            "$0$",
            "$1$",
            "$-1$",
            "$-2$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$-1$।",
            "steps": [
              "$f'(x) = 1 - \\frac{1}{x^2} = 0 \\Rightarrow x = \\pm 1$। $x = -1$ বিন্দুতে $f''(-1) = -2 < 0$, তাই $x = -1$-এর জন্য ফাংশনটির গরিষ্ঠ (সর্বোচ্চ) মান বিদ্যমান।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q10",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "RU C 17-18"
        },
        {
          "typeId": 30912,
          "prompt": "$f(x) = x + \\frac{1}{x}$ ফাংশনটির গুরুমান লঘুমান অপেক্ষা ক্ষুদ্রতর হলে গুরুমানটি কত?",
          "options": [
            "$-2$",
            "$-1$",
            "$1$",
            "$2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$-2$।",
            "steps": [
              "$x = -1$ বিন্দুতে $f''(-1) = -2 < 0$, তাই গুরুমান $f(-1) = -1 - 1 = -2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q11",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "KhU A 19-20"
        },
        {
          "typeId": 30912,
          "prompt": "$x = a$ বিন্দুতে $f(x)$ ক্রমবর্দ্ধমান হবে যদি",
          "options": [
            "$f'(a) = 0$",
            "$f'(a) > 0$",
            "$f'(a) \\ne 0$",
            "$f'(a) < 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$f'(a) > 0$।",
            "steps": [
              "$x = a$ বিন্দুতে $f'(a) > 0$ হলে ফাংশনটি ক্রমবর্ধমান হয়।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q12",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "CU A 24-25"
        },
        {
          "typeId": 30912,
          "prompt": "$4e^x + 9e^{-x}$ এর লঘিষ্ঠমান কত?",
          "options": [
            "$7$",
            "$12$",
            "$16$",
            "$19$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$12$।",
            "steps": [
              "$f'(x) = 4e^x - 9e^{-x} = 0 \\Rightarrow e^{2x} = \\frac{9}{4} \\Rightarrow e^x = \\frac{3}{2}$। লঘিষ্ঠ মান $= 4\\left(\\frac{3}{2}\\right) + 9\\left(\\frac{2}{3}\\right) = 6 + 6 = 12$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q13",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "KhU A 18-19"
        },
        {
          "typeId": 30912,
          "prompt": "$f(x) = x(2a - x)$ এর সর্বোচ্চ মান-",
          "options": [
            "$a$",
            "$2a$",
            "$2a^2$",
            "$a^2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$a^2$।",
            "steps": [
              "$f'(x) = 2a - 2x = 0 \\Rightarrow x = a$; $f''(x) = -2 < 0$। সর্বোচ্চ মান $f(a) = a(2a - a) = a^2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q14",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "NSTU B 17-18"
        },
        {
          "typeId": 30912,
          "prompt": "$3x - 24 = 0$ এর চরমমান কত?",
          "options": [
            "$2$",
            "$3$",
            "$0$",
            "মান নেই"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "মান নেই।",
            "steps": [
              "রৈখিক ফাংশনের $f'(x) = 3 \\neq 0$, তাই কোনো চরমমান নেই।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q15",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "BUP FST 21-22"
        },
        {
          "typeId": 30912,
          "prompt": "$x$ এর যে মানের জন্য $f(x) = \\sin^3 x \\cos x, (0 < x < \\pi)$ এর মান বৃহত্তম হবে তা হচ্ছে-",
          "options": [
            "$\\frac{\\pi}{6}$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{3}$",
            "$\\frac{\\pi}{12}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$\\frac{\\pi}{3}$।",
            "steps": [
              "$f'(x) = 3\\sin^2 x \\cos^2 x - \\sin^4 x = 0 \\Rightarrow \\tan^2 x = 3 \\Rightarrow x = \\frac{\\pi}{3}$ (যেখানে $f''(x) < 0$)।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q16",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "BCPC 23, BUET 10-11, BUTEX 12-13, GST A 21-22, অসীম স্যার"
        },
        {
          "typeId": 30912,
          "prompt": "$2x^2 - x + 2$ এর ন্যূনতম মান কত?",
          "options": [
            "$2$",
            "$\\frac{15}{8}$",
            "$\\frac{3}{8}$",
            "$\\frac{17}{8}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$\\frac{15}{8}$।",
            "steps": [
              "$y_1 = 4x - 1 = 0 \\Rightarrow x = \\frac{1}{4}$; $y_2 = 4 > 0$। ন্যূনতম মান $= 2\\left(\\frac{1}{16}\\right) - \\frac{1}{4} + 2 = \\frac{15}{8}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q17",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "DB 19, MC 24, NDCM 23"
        },
        {
          "typeId": 30912,
          "prompt": "$x$ এর কোন মানের জন্য $\\sqrt{3}\\sin x + 3\\cos x$ বৃহত্তম হবে?",
          "options": [
            "$\\frac{\\pi}{3}$",
            "$-\\frac{\\pi}{3}$",
            "$\\frac{\\pi}{6}$",
            "$-\\frac{\\pi}{6}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$\\frac{\\pi}{6}$।",
            "steps": [
              "$\\sqrt{3}\\sin x + 3\\cos x = 2\\sqrt{3}\\sin\\left(x + \\frac{\\pi}{3}\\right)$। বৃহত্তম মানের জন্য $x + \\frac{\\pi}{3} = \\frac{\\pi}{2} \\Rightarrow x = \\frac{\\pi}{6}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q18",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 30912,
          "prompt": "$x$ এর কোন মানের জন্য $y = x\\ln x$ এর লঘু মান নির্ণয় করা যাবে?",
          "options": [
            "$e$",
            "$-e$",
            "$\\frac{1}{e}$",
            "$-\\frac{1}{e}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$\\frac{1}{e}$।",
            "steps": [
              "$y_1 = 1 + \\ln x = 0 \\Rightarrow \\ln x = -1 \\Rightarrow x = \\frac{1}{e}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q19",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "GST A 22-23"
        },
        {
          "typeId": 30912,
          "prompt": "$k$ এর কোন মানের জন্য $x = 1$ বিন্দুতে $f(x) = x^2 + \\frac{k}{x}$ এর লঘুমান পাওয়া যাবে?",
          "options": [
            "$0$",
            "$-1$",
            "$2$",
            "$1$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$2$।",
            "steps": [
              "$f'(x) = 2x - \\frac{k}{x^2}$। $f'(1) = 0 \\Rightarrow 2 - k = 0 \\Rightarrow k = 2$। $f''(1) = 2 + 2k = 6 > 0$ (লঘুমান)।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q20",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "DU A 21-22"
        },
        {
          "typeId": 30912,
          "prompt": "$5 - 3x - x^2$ এর সর্বোচ্চ মান কত?",
          "options": [
            "$3$",
            "$5$",
            "$\\frac{47}{4}$",
            "$\\frac{29}{4}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$\\frac{29}{4}$।",
            "steps": [
              "$f(x) = -x^2 - 3x + 5$-এর শীর্ষবিন্দু $x = -\\frac{3}{2}$। সর্বোচ্চ মান $= 5 - 3\\left(-\\frac{3}{2}\\right) - \\left(-\\frac{3}{2}\\right)^2 = 5 + \\frac{9}{2} - \\frac{9}{4} = \\frac{29}{4}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q21",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "MBSTU A 18-19"
        },
        {
          "typeId": 30912,
          "prompt": "যদি $f(x) = x + \\sin x$ হয়, তবে $x$ এর কোন মানের জন্য $f'(x) = 0$ হবে?",
          "options": [
            "$\\frac{\\pi}{5}$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{2}$",
            "$\\pi$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$\\pi$।",
            "steps": [
              "$f'(x) = 1 + \\cos x = 0 \\Rightarrow \\cos x = -1 \\Rightarrow x = \\pi$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q22",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "GST A 21-22"
        },
        {
          "typeId": 30912,
          "prompt": "$f(x) = 3\\sin^2 x + 4\\cos^2 x$; $0 \\le x \\le \\frac{\\pi}{2}$ ফাংশনটির সর্বোচ্চ মান কোনটি?",
          "options": [
            "$3$",
            "$6$",
            "$4$",
            "$8$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$4$।",
            "steps": [
              "$f(x) = 3(1 - \\cos^2 x) + 4\\cos^2 x = 3 + \\cos^2 x$। যেহেতু $0 \\le \\cos^2 x \\le 1$, তাই সর্বোচ্চ মান $= 3 + 1 = 4$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q23",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 30912,
          "prompt": "$f(x) = x + \\frac{1}{x}, x > 0$ ফাংশনের চরম বিন্দু কোনটি?",
          "options": [
            "$(1, -1)$",
            "$\\left(-1, \\frac{-3}{2}\\right)$",
            "$(1, 2)$",
            "$\\left(2, \\frac{5}{2}\\right)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$(1, 2)$।",
            "steps": [
              "$f'(x) = 1 - \\frac{1}{x^2} = 0 \\Rightarrow x = 1$ ($x > 0$)। তখন $f(1) = 2$। চরম বিন্দু $(1, 2)$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q24",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "GST A 20-21"
        },
        {
          "typeId": 30912,
          "prompt": "$f(x) = 3x^3 - 9x^2 - 27x + 15$ এর সর্বোচ্চ মান কত?",
          "options": [
            "$10$",
            "$20$",
            "$0$",
            "$30$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$30$।",
            "steps": [
              "$f'(x) = 9x^2 - 18x - 27 = 0 \\Rightarrow x = 3, -1$; $f''(x) = 18x - 18$। $x = -1$ বিন্দুতে $f''(-1) = -36 < 0$, তাই সর্বোচ্চ মান $f(-1) = -3 - 9 + 27 + 15 = 30$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q25",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 30912,
          "prompt": "$f(x) = x^2 - 6x + 5$ ফাংশনটির সর্বনিম্ন মান কত?",
          "options": [
            "$4$",
            "$-4$",
            "$16$",
            "$-16$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$-4$।",
            "steps": [
              "সর্বনিম্ন মান $= \\frac{4ac - b^2}{4a} = \\frac{4(1)(5) - (-6)^2}{4(1)} = -4$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q26",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 30912,
          "prompt": "$x = 2$ বিন্দুতে $f(x)$ এর গরিষ্ঠমান থাকলে $f'(2)$ এর মান-",
          "options": [
            "$< 0$",
            "$> 2$",
            "$0$",
            "$> 1$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$0$।",
            "steps": [
              "কোনো বিন্দুতে অন্তরকযোগ্য ফাংশনের গরিষ্ঠ মান থাকলে $f'(x) = 0$ হয়, তাই $f'(2) = 0$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q27",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "CU A 16-17"
        },
        {
          "typeId": 30912,
          "prompt": "দেওয়া আছে, $f(x) = 3\\sin^2 x + 4\\cos^2 x$; $0 \\le x \\le \\frac{\\pi}{2}$ $f(x)$ এর সর্বনিম্ন মান কোনটি?",
          "options": [
            "$-2$",
            "$2$",
            "$3$",
            "$4$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$3$।",
            "steps": [
              "$f(x) = 3 + \\cos^2 x$। $\\cos^2 x$-এর সর্বনিম্ন মান $0$ হওয়ায় $f(x)$-এর সর্বনিম্ন মান $= 3$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q28",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 30912,
          "prompt": "$x^4 - 4x^3 + 4x^2 + 5$ এর লঘিষ্ঠ মান-",
          "options": [
            "$5$",
            "$4$",
            "$7$",
            "$8$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$5$।",
            "steps": [
              "$x^2(x^2 - 4x + 4) + 5 = {x(x-2)}^2 + 5 \\ge 5$। অতএব লঘিষ্ঠ মান $= 5$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q29",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "DU A 17-18"
        },
        {
          "typeId": 30912,
          "prompt": "$y = x + \\frac{1}{x}$ ফাংশনের লঘিষ্ঠ মান কত?",
          "options": [
            "$2$",
            "$-2$",
            "$\\frac{1}{2}$",
            "$-\\frac{1}{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$2$।",
            "steps": [
              "$y_1 = 1 - \\frac{1}{x^2} = 0 \\Rightarrow x = \\pm 1$; $y_2 = \\frac{2}{x^3}$। $x = 1$ হলে $y_2 = 2 > 0$, তাই লঘুমান $= 1 + 1 = 2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q30",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 30912,
          "prompt": "$\\sqrt{3}\\sin\\theta + \\cos\\theta$ এর সর্বোচ্চ মান কত?",
          "options": [
            "$\\sqrt{3} + 1$",
            "$2$",
            "$\\sqrt{3}$",
            "$\\sqrt{3} - 1$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$2$।",
            "steps": [
              "সর্বোচ্চ মান $= \\sqrt{(\\sqrt{3})^2 + 1^2} = \\sqrt{4} = 2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q31",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "RU C 19-20 (Group-1)"
        },
        {
          "typeId": 30912,
          "prompt": "$x$ এর কোন মানের জন্য $f(x) = \\int_0^x \\frac{t-3}{t^2+7}, dt$ ন্যূনতম হবে?",
          "options": [
            "$-\\sqrt{7}$",
            "$-3$",
            "$\\sqrt{7}$",
            "$3$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$3$।",
            "steps": [
              "$f'(x) = \\frac{x-3}{x^2+7} = 0 \\Rightarrow x = 3$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q32",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "RU C 18-19"
        },
        {
          "typeId": 30912,
          "prompt": "$x$ এর বাস্তব মানের জন্য $3x - x^2 + 4$ রাশিটির গরিষ্ঠ মান কত?",
          "options": [
            "$\\frac{17}{4}$",
            "$\\frac{21}{4}$",
            "$\\frac{25}{4}$",
            "$\\frac{15}{4}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$\\frac{25}{4}$।",
            "steps": [
              "$3x - x^2 + 4 = \\frac{25}{4} - \\left(x - \\frac{3}{2}\\right)^2$। অতএব গরিষ্ঠ মান $= \\frac{25}{4}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q33",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "JU A 19-20 SET-C"
        },
        {
          "typeId": 30912,
          "prompt": "$4e^x + 9e^{-x}$ এর ক্ষুদ্রতম মান কত?",
          "options": [
            "$12$",
            "$-12$",
            "$10$",
            "$-10$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$12$।",
            "steps": [
              "$\\frac{dy}{dx} = 4e^x - 9e^{-x} = 0 \\Rightarrow e^x = \\frac{3}{2}$। ক্ষুদ্রতম মান $= 4\\left(\\frac{3}{2}\\right) + 9\\left(\\frac{2}{3}\\right) = 6 + 6 = 12$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q34",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "RU C 13-14"
        },
        {
          "typeId": 30912,
          "prompt": "$f(x) = 3x^2 - 2x + 4$ ফাংশনটির চরম বিন্দু কোনটি?",
          "options": [
            "$2$",
            "$\\frac{1}{3}$",
            "$\\frac{2}{3}$",
            "$\\frac{1}{-2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$\\frac{1}{3}$।",
            "steps": [
              "(শুদ্ধি নোট: চর্চায় ব্যাখ্যা অনুপস্থিত ছিল; $f'(x) = 6x - 2 = 0 \\Rightarrow x = \\frac{1}{3}$ এবং $f''(x) = 6 > 0$, তাই $x = \\frac{1}{3}$ বিন্দুতে সর্বনিম্ন চরম মান বিদ্যমান।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q35",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "FCC 25, JU A 17-18 SET 1, অসীম স্যার, NSTU A 17-18"
        },
        {
          "typeId": 30912,
          "prompt": "$x^3 - 3x^2 - 45x + 13 = 0$ গরিষ্ঠমান কত?",
          "options": [
            "$0$",
            "$67$",
            "$94$",
            "$121$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$94$।",
            "steps": [
              "$f'(x) = 3x^2 - 6x - 45 = 0 \\Rightarrow (x-5)(x+3) = 0 \\Rightarrow x = 5, -3$; $f''(-3) = -24 < 0$। গরিষ্ঠ মান $f(-3) = -27 - 27 + 135 + 13 = 94$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q36",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "RU C 11-12, MBSTU A 16-17"
        },
        {
          "typeId": 30912,
          "prompt": "$x = a$ বিন্দুতে $f(x)$ ক্রমবর্ধমান হবে যদি-",
          "options": [
            "$f'(a) = 0$",
            "$f'(a) > 0$",
            "$f'(a) < 0$",
            "$f'(a) \\neq 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$f'(a) > 0$।",
            "steps": [
              "$x = a$ বিন্দুতে $f'(a) > 0$ হলে ফাংশনটি ক্রমবর্ধমান হয়।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q37",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "JB 22, DIN.B 21, BCC 23, RU C 11-12, Jnu A 24-25(Shift-1), COU A 18-19, কেতাব স্যার"
        },
        {
          "typeId": 30912,
          "prompt": "$f(x) = 2x^3 - 21x^2 + 36x$ এর গুরুমান ও লঘুমান যথাক্রমে-",
          "options": [
            "$20$ ও $-128$",
            "$-3$ ও $-128$",
            "$17$ ও $-108$",
            "$-30$ ও $-128$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$17$ ও $-108$।",
            "steps": [
              "$f'(x) = 6x^2 - 42x + 36 = 0 \\Rightarrow (x-6)(x-1) = 0 \\Rightarrow x = 1, 6$। $f''(1) = -30 < 0 \\Rightarrow$ গুরুমান $f(1) = 2 - 21 + 36 = 17$ এবং $f''(6) = 30 > 0 \\Rightarrow$ লঘুমান $f(6) = 432 - 756 + 216 = -108$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q38",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "RU H 15-16"
        },
        {
          "typeId": 30912,
          "prompt": "$x$ এর মান কত হলে $y = x(12 - 2x)^2$ ফাংশনটির গুরুমান থাকবে?",
          "options": [
            "$6$",
            "$2$",
            "$1$",
            "$3$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$2$।",
            "steps": [
              "$y' = (12 - 2x)(12 - 6x) = 0 \\Rightarrow x = 2, 6$। $y''(2) = -16 < 0$, তাই $x = 2$ বিন্দুতে গুরুমান বিদ্যমান।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q39",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "JU A 14-15 SET 1"
        },
        {
          "typeId": 30912,
          "prompt": "$y = x^3 - 3x^2 + 6x + 3$ ফাংশনটির কেমন মান থাকবে ?",
          "options": [
            "লঘুমান",
            "গুরুমান",
            "উভয়ই",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "কোনটিই নয়।",
            "steps": [
              "$y_1 = 3x^2 - 6x + 6 = 3{(x-1)^2 + 1} > 0$, যা কখনো $0$ হয় না। তাই গুরুমান বা লঘুমান নেই।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q40",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "JU A 13-14 SET 3"
        },
        {
          "typeId": 30912,
          "prompt": "$x = p$ বিন্দুতে $f(x)$ ফাংশনটির লঘুমান থাকবে যদি-",
          "options": [
            "$f''(p) < 0$",
            "$f''(p) \\ge 0$",
            "$f''(p) > 0$",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$f''(p) > 0$।",
            "steps": [
              "$x = p$ বিন্দুতে $f'(p) = 0$ এবং $f''(p) > 0$ হলে লঘুমান বিদ্যমান থাকে।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q41",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "JU A 10-11 SET 1"
        },
        {
          "typeId": 30912,
          "prompt": "$f(x) = \\frac{1}{3}x^3 - x^2 + 4x + 3$ এর লঘুমান-",
          "options": [
            "$3$",
            "$0$",
            "নাই",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "নাই।",
            "steps": [
              "$f'(x) = x^2 - 2x + 4 = (x-1)^2 + 3 \\neq 0$, তাই এর গুরুমান বা লঘুমান নেই।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q42",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "JU A 10-11 SET 5"
        },
        {
          "typeId": 30912,
          "prompt": "$x = c$ বিব্দুতে অন্তরকযোগ্য ফাংশন $f(x)$-এর গুরুমান থাকবে যদি-",
          "options": [
            "$f'(c) > 0$",
            "$f''(c) < 0$",
            "$f''(c) = 0$",
            "$f'(c) = 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লঘুমান গুরুমান বিষয়ক",
            "whyThisValue": "$f''(c) < 0$।",
            "steps": [
              "গুরুমানের শর্ত $f'(c) = 0$ এবং $f''(c) < 0$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t12:q43",
          "formulaIndex": 0,
          "formulaLabel": "লঘুমান গুরুমান বিষয়ক",
          "sourceTag": "JU A 10-11 SET 5"
        }
      ]
    },
    {
      "typeNumber": 13,
      "typeKey": "ch09-differentiation:t13",
      "title": "অন্তরীকরণ এর অন্যান্য",
      "questions": [
        {
          "typeId": 30913,
          "prompt": "$x$ এর কোন ধনাত্মক মানের জন্য $y = x + x^{-1}$ রেখাটির ঢাল শূন্য হবে?",
          "options": [
            "$2$",
            "$1$",
            "$\\sqrt{2}$",
            "$\\frac{1}{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$1$।",
            "steps": [
              "রেখাটির ঢাল শূন্য হবে যখন $x = 1$ ($\\frac{dy}{dx} = 1 - x^{-2} = 0 \\Rightarrow x = 1$)।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q1",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "KhU B Unit 24-25"
        },
        {
          "typeId": 30913,
          "prompt": "একটি বর্গের পরিসীমা $20$ হলে এর $4$ গুণ ক্ষেত্রফল বিশিষ্ট একটি বর্গের পরিসীমা কত?",
          "options": [
            "$100$",
            "$40$",
            "$20$",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$40$।",
            "steps": [
              "বাহু $= 5$, ক্ষেত্রফল $= 25$। নতুন ক্ষেত্রফল $= 100 \\Rightarrow$ বাহু $= 10 \\Rightarrow$ পরিসীমা $= 40$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q2",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "CU A 24-25"
        },
        {
          "typeId": 30913,
          "prompt": "একটি ট্রেন $t$ সেকেন্ড $\\left(3t + \\frac{t^2}{8}\\right)$ ফুট দূরত্ব যায়। $5$ মিনিট পর ট্রেনটির বেগ কত হবে?",
          "options": [
            "$78 \\text{ ft/sec}$",
            "$\\frac{14}{4} \\text{ ft/sec}$",
            "$75 \\text{ ft/sec}$",
            "$\\frac{145}{8} \\text{ ft/sec}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$78 \\text{ ft/sec}$।",
            "steps": [
              "$v = \\frac{ds}{dt} = 3 + \\frac{t}{4}$। $t = 300\\text{ s}$ হলে $v = 3 + 75 = 78 \\text{ ft/sec}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q3",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "JUST 18-19, FET 21-22"
        },
        {
          "typeId": 30913,
          "prompt": "একটা গোলাকার বুদবুদের আয়তনের বৃদ্ধির হার তার ব্যাসার্ধের বৃদ্ধির হারের কত গুণ?",
          "options": [
            "$2\\pi r$",
            "$4\\pi r$",
            "$4\\pi r^2$",
            "$4\\pi r^3$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$4\\pi r^2$।",
            "steps": [
              "$V = \\frac{4}{3}\\pi r^3 \\Rightarrow \\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q4",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "RUET 09-10"
        },
        {
          "typeId": 30913,
          "prompt": "$x = 3t^2 - t^3$ সূত্রানুসারে $1$ টি বস্তু $x$ অক্ষ বরাবর গতিশীল। $2\\text{ s}$ পর বস্তুটির ত্বরণ কত?",
          "options": [
            "$-4$ একক",
            "$-6$ একক",
            "$0$ একক",
            "$1$ একক"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$-6$ একক।",
            "steps": [
              "$v = 6t - 3t^2$, $a = 6 - 6t \\Rightarrow a(2) = 6 - 12 = -6$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q5",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "BUP FST 19 20"
        },
        {
          "typeId": 30913,
          "prompt": "$f(x) = \\sqrt{x}$ হলে $\\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$ এর মান কোনটি?",
          "options": [
            "$\\frac{\\sqrt{x}}{2}$",
            "$\\sqrt{x}$",
            "$\\frac{1}{2\\sqrt{x}}$",
            "$\\frac{1}{\\sqrt{x}}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$\\frac{1}{2\\sqrt{x}}$।",
            "steps": [
              "$f'(x) = \\frac{d}{dx}(\\sqrt{x}) = \\frac{1}{2\\sqrt{x}}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q6",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য"
        },
        {
          "typeId": 30913,
          "prompt": "$(1, 1)$ বিন্দুতে $y = e^{\\ln\\left(x - \\frac{1}{x}\\right)}$ বক্ররেখার ঢাল কত?",
          "options": [
            "$-2$",
            "$-1$",
            "$0$",
            "$2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$2$।",
            "steps": [
              "$y = x - \\frac{1}{x} \\Rightarrow \\frac{dy}{dx} = 1 + \\frac{1}{x^2} \\Rightarrow x = 1$ এ $1 + 1 = 2$ (শুদ্ধি নোট: $x = 1$ বিন্দুতে $x - \\frac{1}{x} = 0$, তাই $\\ln(0)$ অসংজ্ঞায়িত এবং $(1, 1)$ বিন্দুটি বক্ররেখাটির উপর অবস্থিত নয়; চর্চার মূল উত্তর ও সমাধান অপরিবর্তিত রাখা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q7",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "BUP FST 18 19"
        },
        {
          "typeId": 30913,
          "prompt": "$\\frac{d^{100}}{dx^{100}} \\left( x^{99} \\right) = ?$",
          "options": [
            "$99!$",
            "$0$",
            "$100!$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$0$।",
            "steps": [
              "Let, $y=x^{99}$। $\\therefore \\frac{d^{99} y}{d x^{99}}=99!$। The $99^{\\text{th}}$ derivative is a constant. So, the $100^{\\text{th}}$ derivative will be zero."
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q8",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "RU C 15-16, RU C 11-12"
        },
        {
          "typeId": 30913,
          "prompt": "একটি পুকুরের বৃত্তাকার ঢেউ এমনভাবে প্রসারিত হয় যে বৃত্তের পরিধি $a$ ফুট/সে. হারে বৃদ্ধি পায়। বৃত্তের ব্যাসার্ধের বৃদ্ধির হার কত?",
          "options": [
            "$\\frac{a}{2\\pi}$",
            "$\\frac{2\\pi}{a}$",
            "$a$",
            "$0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$\\frac{a}{2\\pi}$।",
            "steps": [
              "পরিধির পরিবর্তনের হার $= \\frac{d}{dt}(2\\pi r) = a \\Rightarrow 2\\pi \\frac{dr}{dt} = a \\therefore \\frac{dr}{dt} = \\frac{a}{2\\pi}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q9",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "RU C 15-16"
        },
        {
          "typeId": 30913,
          "prompt": "$f(x) = x(12 - x^2)$, ($x>0$) হলে $x$ এর কোন মানের জন্য $f'(x) = 0$ হবে?",
          "options": [
            "$\\pm 2$",
            "$2$",
            "$-2$",
            "$4$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$2$।",
            "steps": [
              "$f(x) = x(12 - x^2) = 12x - x^3 \\Rightarrow f'(x) = 12 - 3x^2 = 0 \\Rightarrow 3x^2 = 12 \\Rightarrow x = \\pm 2$। যেহেতু $x>0$, তাই $x=2$ গ্রহণযোগ্য।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q10",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "RU C 14-15"
        },
        {
          "typeId": 30913,
          "prompt": "ক্যালকুলাস আবিষ্কারের পেছনে অবদান আছে কার?",
          "options": [
            "পীথাগোরাস",
            "গাউস",
            "জগদীশচন্দ্র বসু",
            "নিউটন"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "নিউটন।",
            "steps": [
              "এইটা তো মনে রাখতে হবে যে নিউটন Calculus আবিষ্কার এর পেছনে অবদান রাখেন।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q11",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "RU C 13-14"
        },
        {
          "typeId": 30913,
          "prompt": "$\\sin \\theta + \\cos \\theta = \\sqrt{2}$ হলে, $0 \\leq \\theta \\leq \\pi/2$ ব্যবধিতে $\\theta$ এর মান কত?",
          "options": [
            "$\\pi/6$",
            "$\\pi/4$",
            "$\\pi/3$",
            "$\\pi/2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$\\pi/4$।",
            "steps": [
              "প্রদত্ত: $\\sin \\theta + \\cos \\theta = \\sqrt{2}$। একে $R \\sin(\\theta + \\alpha)$ আকারে প্রকাশ করা যায়: $\\sin \\theta + \\cos \\theta = \\sqrt{2} \\sin\\left(\\theta + \\frac{\\pi}{4}\\right) = \\sqrt{2} \\Rightarrow \\sin\\left(\\theta + \\frac{\\pi}{4}\\right) = 1$। সাধারণ সমাধান: $\\theta + \\frac{\\pi}{4} = \\frac{\\pi}{2} + 2n\\pi \\Rightarrow \\theta = \\frac{\\pi}{4} + 2n\\pi$। $n = 0$ নিয়ে, $\\theta = \\frac{\\pi}{4}$ এবং তা $0 \\le \\theta \\le \\frac{\\pi}{2}$ ব্যবধিতে পড়ে।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q12",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "CTG.B 22, SB 21, VNSC 25, NDCD 24, MC 24, BCC 23, KUET 17-18, KUET 15-16, KUET 09-10, BUET 5-6, DU A 12-13, CU D 23-24, অসীম স্যার, কেতাব স্যার"
        },
        {
          "typeId": 30913,
          "prompt": "একজন কৃষক একটি আয়তাকার বাগানের তিন দিক বেড়া দিয়ে এবং চতুর্থদিকে একটি দেওয়াল দিয়ে ঘেরাও দিল যদি তাঁর কাছে $100\\text{ m}$ বেড়া থাকে তবে ঘেরাও দেওয়া স্থানের সর্বোচ্চ আয়তন হবে-",
          "options": [
            "$2500\\text{ m}^2$",
            "$1250\\text{ m}^2$",
            "$750\\text{ m}^2$",
            "$2000\\text{ m}^2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$1250\\text{ m}^2$।",
            "steps": [
              "$\\frac{d}{dx}{x(100-2x)} = 0 \\Rightarrow x = 25 \\therefore A = 25 \\times 50 = 1250\\text{ m}^2$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q13",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "DU A 12-13"
        },
        {
          "typeId": 30913,
          "prompt": "$y = x^{2} + 1$ হলে কোন বিন্দুতে $y$ ও $\\frac{dy}{dx}$ এর মান সমান?",
          "options": [
            "$(1,2)$",
            "$(-1,0)$",
            "$(0,1)$",
            "$(2,1)$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$(1,2)$।",
            "steps": [
              "দেয়া আছে, $y = x^2 + 1$। প্রশ্নমতে, $y = \\frac{dy}{dx}$। এখন, $\\frac{dy}{dx} = 2x$। সুতরাং $2x = x^2 + 1 \\Rightarrow x^2 - 2x + 1 = 0 \\Rightarrow (x-1)^2 = 0 \\therefore x = 1 \\therefore y = 1^2 + 1 = 2$। অতএব $(1,2)$ বিন্দুতে $y$ ও $\\frac{dy}{dx}$ সমান হবে।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q14",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "JU A 17-18 SET 5, RU H 16-17, SUST A 06-07"
        },
        {
          "typeId": 30913,
          "prompt": "মূল বিন্দুগামী সরলরেখাকে অন্তরীকরণ করলে কি পাওয়া যায়?",
          "options": [
            "সরলরেখা",
            "বক্ররেখা",
            "মূলবিন্দুগামী বৃত্ত",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "কোনটিই নয়।",
            "steps": [
              "মূল বিন্দুগামী সরলরেখা, $y = mx \\Rightarrow \\frac{dy}{dx} = m$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q15",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "RU H 16-17"
        },
        {
          "typeId": 30913,
          "prompt": "$x = \\frac{e^{2 \\ln{y}}}{y} , \\frac{dy}{dx} = ?$",
          "options": [
            "$1$",
            "$2$",
            "$0$",
            "$x$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$1$।",
            "steps": [
              "$x = \\frac{e^{2 \\ln y}}{y} = \\frac{e^{\\ln y^2}}{y} = \\frac{y^2}{y} = y$। উভয় পক্ষকে $x$ এর সাপেক্ষে অন্তরীকরণ করে, $1 = \\frac{dy}{dx}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q16",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "RU H 14-15"
        },
        {
          "typeId": 30913,
          "prompt": "ধাতুর তৈরি একটি বৃত্তাকৃতি থালার ব্যাসার্ধ তাপ প্রয়োগের ফলে প্রতি সেকেন্ডে $0.5\\text{ cm}$ বাড়ে। যখন থালাটির ব্যাসার্ধ $3.5\\text{ cm}$ তখন তার তলের বৃদ্ধির হার কত?",
          "options": [
            "$22\\text{ cm}^2/\\text{s}$",
            "$44\\text{ cm}^2/\\text{s}$",
            "$11\\text{ cm}^2/\\text{s}$",
            "$6.25\\text{ cm}^2/\\text{s}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$11\\text{ cm}^2/\\text{s}$।",
            "steps": [
              "প্রদত্ত: $\\frac{dr}{dt} = 0.5\\text{ cm/s}$, $r = 3.5\\text{ cm}$। বৃত্তের ক্ষেত্রফল $A = \\pi r^2$। তলের বৃদ্ধির হার $= \\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt} = 2\\pi(3.5)(0.5) = 3.5\\pi \\approx 11\\text{ cm}^2/\\text{s}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q17",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "RU H 13-14"
        },
        {
          "typeId": 30913,
          "prompt": "$y^2 = x^2 (a-x)$ বক্ররেখার যে বিন্দুতে স্পর্শক $y$-অক্ষের সমান্তরাল এবং $x$-অক্ষের উপর অবস্থিত তার স্থানাঙ্ক কত?",
          "options": [
            "$(a,0)$",
            "$(2a,0)$",
            "$(a^2,0)$",
            "এরুপ কোন বিন্দু নাই"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$(a,0)$।",
            "steps": [
              "$y^2 = x^2(a-x)$ যে বিন্দু প্রদত্ত সমীকরণকে সিদ্ধ করে।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q18",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "RU H 13-14, অসীম স্যার"
        },
        {
          "typeId": 30913,
          "prompt": "$x$ এর সাপেক্ষে $\\sqrt{\\sqrt{x}}$ এর অন্তরীকরণ কি?",
          "options": [
            "$\\frac{1}{4} x^{1/2}$",
            "$\\frac{1}{4} x^{-3/4}$",
            "$x^{-1/2}$",
            "$\\frac{1}{2\\sqrt{x}}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$\\frac{1}{4} x^{-3/4}$।",
            "steps": [
              "$\\frac{d}{dx}(\\sqrt{\\sqrt{x}}) = \\frac{d}{dx}(x^{1/4}) = \\frac{1}{4} x^{-3/4}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q19",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "RU H 12-13"
        },
        {
          "typeId": 30913,
          "prompt": "$S = \\left(\\frac{1}{3} t^3 + 3t\\right)$ সূত্রানুসারে একটি বস্তু সরলরেখায় চলছে। $5$ সেকেন্ড পরে এর ত্বরণ নির্ণয় কর।",
          "options": [
            "$7\\text{ ms}^{-2}$",
            "$20\\text{ ms}^{-2}$",
            "$10\\text{ ms}^{-2}$",
            "$14\\text{ ms}^{-2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$10\\text{ ms}^{-2}$।",
            "steps": [
              "$v = \\frac{ds}{dt} = \\frac{1}{3}\\cdot 3t^2 + 3 = t^2 + 3 \\Rightarrow a = 2t \\Rightarrow a(5) = 10$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q20",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "RU H 12-13"
        },
        {
          "typeId": 30913,
          "prompt": "একটি যুদ্ধবিমান $y = x^2 + 2$ রেখাটির পথ অনুসরণ করে উড়ে যাচ্ছে। $(3,2)$ স্থানাঙ্কে একজন সৈনিক এন্টি এয়ারক্রাফ নিয়ে অপেক্ষা করছে। সৈনিক ও বিমানটির মধ্যে ন্যূনতম দূরত্ব কত হবে?",
          "options": [
            "$\\sqrt{5}$ একক",
            "$2\\sqrt{5}$ একক",
            "$3\\sqrt{5}$ একক",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$\\sqrt{5}$ একক।",
            "steps": [
              "বিমানের গতিপথ $y = x^2 + 2$, সৈনিকের অবস্থান $P = (3,2)$। গতিপথের উপর বিন্দু $Q = (t, t^2+2)$ হলে $D^2 = (t-3)^2 + t^4 = f(t)$। $f'(t) = 4t^3 + 2t - 6 = 0 \\Rightarrow 2t^3 + t - 3 = 0 \\Rightarrow t = 1$। অতএব $Q = (1,3)$ এবং ন্যূনতম দূরত্ব $D_{\\min} = \\sqrt{(1-3)^2 + (3-2)^2} = \\sqrt{5}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q21",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "RU H 11-12"
        },
        {
          "typeId": 30913,
          "prompt": "একটি গতিশীল কণার কোন সরলরেখায় $t$ সময়ে অতিক্রান্ত দূরত্ব $s = 63t - 6t^2 - t^3$ দ্বারা প্রকাশিত হয়। $2$ সেকেন্ড শেষে তার বেগ নির্ণয় কর।",
          "options": [
            "$37$ ফু/সে",
            "$27$ ফু/সে",
            "$17$ ফু/সে",
            "$28$ ফু/সে"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$27$ ফু/সে।",
            "steps": [
              "$V = \\frac{ds}{dt} = 63 - 12t - 3t^2 \\Rightarrow \\left(\\frac{ds}{dt}\\right)_{t=2} = 63 - 24 - 12 = 27\\text{ ft/s}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q22",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "RU H 10-11"
        },
        {
          "typeId": 30913,
          "prompt": "$f'(a)=0$ এবং $h>0$ অতিক্ষুদ্র মানের জন্য $f'(a+h)<0$ এবং $f'(a-h)>0$ হলে $f(a)-$",
          "options": [
            "গুরুমান",
            "লঘুমান",
            "অসংজ্ঞায়িত",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "গুরুমান।",
            "steps": [
              "প্রথম শর্ত $f'(a)=0$ নির্দেশ করে যে $x=a$ বিন্দুতে ফাংশনটির একটি স্থির বিন্দু (Critical point) রয়েছে। দ্বিতীয় শর্ত $h>0$ অতিক্ষুদ্র মানের জন্য $x=a$ বিন্দুর বামে $f'(a-h)>0$ (ফাংশন বৃদ্ধিশীল) এবং ডানে $f'(a+h)<0$ (ফাংশন হ্রাসশীল), তাই $f(a)$ একটি গুরুমান।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q23",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "JU A 11-12 SET 1, JU A 11-12 SET 4"
        },
        {
          "typeId": 30913,
          "prompt": "$y=1$ সরলরেখার ঢাল কত ?",
          "options": [
            "$\\frac{1}{\\sqrt{3}}$",
            "$\\frac{\\sqrt{3}}{2}$",
            "$0$",
            "$1$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$0$।",
            "steps": [
              "$y=1$ সরলরেখার ঢাল $= -\\frac{0}{1} = 0$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q24",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "RU F 15-16"
        },
        {
          "typeId": 30913,
          "prompt": "যদি কোন আয়তাকার আঙ্গিনার তিন দিকে বেড়া দিতে $x\\text{ ft}$ বেড়া লাগে, তবে ঐ আঙ্গিনার সর্বোচ্চ আয়তন হবে -",
          "options": [
            "$\\frac{x^2}{9}$",
            "$\\frac{x^2}{8}$",
            "$\\frac{x^2}{4}$",
            "$x^2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অন্তরীকরণ এর অন্যান্য",
            "whyThisValue": "$\\frac{x^2}{8}$।",
            "steps": [
              "$\\text{Area} = y(x-2y)$। সর্বোচ্চ মানের জন্য $\\frac{dA}{dy} = 0 \\Rightarrow x - 4y = 0 \\Rightarrow y = \\frac{x}{4}$। $\\therefore \\text{Area} = \\frac{x}{4}\\left(x - 2\\times\\frac{x}{4}\\right) = \\frac{x^2}{8}$।"
            ]
          },
          "signature": "fullmd:math:ch09-differentiation:t13:q25",
          "formulaIndex": 0,
          "formulaLabel": "অন্তরীকরণ এর অন্যান্য",
          "sourceTag": "RU F 13-14"
        }
      ]
    }
  ]
};
