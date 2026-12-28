import type { FullBankChapterData } from "../../physics/fullBank/types";

export const FULL_BANK_M1_CH07_TRIGONOMETRY: FullBankChapterData = {
  "subject": "math",
  "paper": 1,
  "chapterNumber": 7,
  "chapterId": "ch07-trigonometry",
  "chapterNameBn": "সংযুক্ত ও যৌগিক কোণের ত্রিকোণমিতিক অনুপাত",
  "sourceKind": "full-md",
  "totalMcqCount": 126,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "ch07-trigonometry:t1",
      "title": "গুনিতক কোণের ত্রিকোণিমিতিক অনুপাত সংক্রান্ত",
      "questions": [
        {
          "typeId": 30701,
          "prompt": "$0 \\leq \\theta \\leq \\frac{\\pi}{2}$ এবং $\\sin\\theta = \\frac{1}{2}$ হলে $\\cos 2\\theta$ এর মান কত?",
          "options": [
            "$\\frac{\\sqrt{3}}{2}$",
            "$1$",
            "$\\frac{1}{2}$",
            "$\\sqrt{3}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গুনিতক কোণের ত্রিকোণিমিতিক অনুপাত সংক্রান্ত",
            "whyThisValue": "$\\frac{1}{2}$।",
            "steps": [
              "$\\cos 2\\theta = 1 - 2\\sin^2\\theta = 1 - 2\\left(\\frac{1}{2}\\right)^2 = 1 - \\frac{1}{2} = \\frac{1}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t1:q1",
          "formulaIndex": 0,
          "formulaLabel": "গুনিতক কোণের ত্রিকোণিমিতিক অনুপাত সংক্রান্ত",
          "sourceTag": "JU 25-26 (A Unit-Set J)"
        },
        {
          "typeId": 30701,
          "prompt": "$\\tan 20^{\\circ} \\tan 40^{\\circ} \\tan 80^{\\circ}$ এর মান কত?",
          "options": [
            "$\\sqrt{3}$",
            "$-\\sqrt{3}$",
            "$\\sqrt{\\frac{1}{3}}$",
            "$-\\sqrt{\\frac{1}{3}}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গুনিতক কোণের ত্রিকোণিমিতিক অনুপাত সংক্রান্ত",
            "whyThisValue": "$\\sqrt{3}$।",
            "steps": [
              "$\\tan\\theta \\tan(60^\\circ - \\theta) \\tan(60^\\circ + \\theta) = \\tan 3\\theta$। এখানে $\\theta = 20^\\circ$ বসিয়ে পাই, $\\tan(3 \\times 20^\\circ) = \\tan 60^\\circ = \\sqrt{3}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t1:q2",
          "formulaIndex": 0,
          "formulaLabel": "গুনিতক কোণের ত্রিকোণিমিতিক অনুপাত সংক্রান্ত",
          "sourceTag": "KhU A 18-19"
        },
        {
          "typeId": 30701,
          "prompt": "$\\cos 20^{\\circ} = x$ হলে $\\sin 40^{\\circ} =$ ?",
          "options": [
            "$2x - 1$",
            "$2x$",
            "$2x\\sqrt{1 - x^2}$",
            "$2x\\sqrt{x^2 - 1}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গুনিতক কোণের ত্রিকোণিমিতিক অনুপাত সংক্রান্ত",
            "whyThisValue": "$2x\\sqrt{1 - x^2}$।",
            "steps": [
              "$\\sin 40^\\circ = \\sin(2 \\times 20^\\circ) = 2\\sin 20^\\circ \\cos 20^\\circ = 2\\sqrt{1 - \\cos^2 20^\\circ} \\cdot \\cos 20^\\circ = 2x\\sqrt{1 - x^2}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t1:q3",
          "formulaIndex": 0,
          "formulaLabel": "গুনিতক কোণের ত্রিকোণিমিতিক অনুপাত সংক্রান্ত",
          "sourceTag": "RU C 24-25"
        },
        {
          "typeId": 30701,
          "prompt": "$\\sin x = \\frac{2}{\\sqrt{5}}$ হলে $\\sin 2x =$ ?",
          "options": [
            "$\\frac{1}{\\sqrt{5}}$",
            "$\\frac{2}{\\sqrt{5}}$",
            "$\\frac{4}{\\sqrt{5}}$",
            "$\\frac{4}{5}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গুনিতক কোণের ত্রিকোণিমিতিক অনুপাত সংক্রান্ত",
            "whyThisValue": "$\\frac{4}{5}$।",
            "steps": [
              "$\\sin 2x = 2\\sin x \\cos x = 2\\sin x \\sqrt{1 - \\sin^2 x} = 2 \\cdot \\frac{2}{\\sqrt{5}} \\sqrt{1 - \\frac{4}{5}} = \\frac{4}{\\sqrt{5}} \\cdot \\frac{1}{\\sqrt{5}} = \\frac{4}{5}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t1:q4",
          "formulaIndex": 0,
          "formulaLabel": "গুনিতক কোণের ত্রিকোণিমিতিক অনুপাত সংক্রান্ত",
          "sourceTag": "SUST 15-16"
        },
        {
          "typeId": 30701,
          "prompt": "$\\tan\\theta = y/x$ হলে, $x\\cos 2\\theta + y\\sin 2\\theta =$ ?",
          "options": [
            "$y$",
            "$y/x$",
            "$x$",
            "$x/y$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গুনিতক কোণের ত্রিকোণিমিতিক অনুপাত সংক্রান্ত",
            "whyThisValue": "$x$।",
            "steps": [
              "$\\cos 2\\theta = \\frac{1 - \\tan^2\\theta}{1 + \\tan^2\\theta} = \\frac{x^2 - y^2}{x^2 + y^2}$ এবং $\\sin 2\\theta = \\frac{2\\tan\\theta}{1 + \\tan^2\\theta} = \\frac{2xy}{x^2 + y^2}$। মান বসিয়ে পাই, $x\\cos 2\\theta + y\\sin 2\\theta = \\frac{x(x^2 - y^2) + 2xy^2}{x^2 + y^2} = \\frac{x(x^2 + y^2)}{x^2 + y^2} = x$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t1:q5",
          "formulaIndex": 0,
          "formulaLabel": "গুনিতক কোণের ত্রিকোণিমিতিক অনুপাত সংক্রান্ত",
          "sourceTag": "IU D 18-19"
        },
        {
          "typeId": 30701,
          "prompt": "$\\tan\\theta = \\frac{1}{3}$ হলে $\\sin 4\\theta$ এর মান কোনটি?",
          "options": [
            "$\\frac{25}{24}$",
            "$\\frac{3}{5}$",
            "$\\frac{24}{25}$",
            "$\\frac{9}{10}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গুনিতক কোণের ত্রিকোণিমিতিক অনুপাত সংক্রান্ত",
            "whyThisValue": "$\\frac{24}{25}$।",
            "steps": [
              "$\\sin 4\\theta = 2\\sin 2\\theta \\cos 2\\theta = 2 \\times \\frac{2\\tan\\theta}{1 + \\tan^2\\theta} \\times \\frac{1 - \\tan^2\\theta}{1 + \\tan^2\\theta} = 2 \\times \\frac{2/3}{10/9} \\times \\frac{8/9}{10/9} = 2 \\times \\frac{3}{5} \\times \\frac{4}{5} = \\frac{24}{25}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t1:q6",
          "formulaIndex": 0,
          "formulaLabel": "গুনিতক কোণের ত্রিকোণিমিতিক অনুপাত সংক্রান্ত",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 30701,
          "prompt": "যদি $\\cos\\theta = \\frac{1}{2}\\left(x + \\frac{1}{x}\\right)$ হয়, তবে $\\cos 2\\theta =$ কত?",
          "options": [
            "$-\\frac{1}{2}\\left(x + \\frac{1}{x^2}\\right)$",
            "$\\frac{1}{2}\\left(x - \\frac{1}{x^2}\\right)$",
            "$\\frac{1}{2}\\left(\\frac{1}{x^2} - x\\right)$",
            "$\\frac{1}{2}\\left(x^2 + \\frac{1}{x^2}\\right)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গুনিতক কোণের ত্রিকোণিমিতিক অনুপাত সংক্রান্ত",
            "whyThisValue": "$\\frac{1}{2}\\left(x^2 + \\frac{1}{x^2}\\right)$।",
            "steps": [
              "$\\cos 2\\theta = 2\\cos^2\\theta - 1 = 2 \\times \\frac{1}{4}\\left(x + \\frac{1}{x}\\right)^2 - 1 = \\frac{1}{2}\\left(x^2 + 2 + \\frac{1}{x^2}\\right) - 1 = \\frac{1}{2}\\left(x^2 + \\frac{1}{x^2}\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t1:q7",
          "formulaIndex": 0,
          "formulaLabel": "গুনিতক কোণের ত্রিকোণিমিতিক অনুপাত সংক্রান্ত",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 30701,
          "prompt": "$\\cos 198^\\circ + \\sin 432^\\circ + \\tan 168^\\circ + \\tan 12^\\circ$ এর মান কত?",
          "options": [
            "$0$",
            "$1$",
            "$-1$",
            "$\\frac{1}{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গুনিতক কোণের ত্রিকোণিমিতিক অনুপাত সংক্রান্ত",
            "whyThisValue": "$0$।",
            "steps": [
              "$\\cos(180^\\circ + 18^\\circ) + \\sin(450^\\circ - 18^\\circ) + \\tan(180^\\circ - 12^\\circ) + \\tan 12^\\circ = -\\cos 18^\\circ + \\cos 18^\\circ - \\tan 12^\\circ + \\tan 12^\\circ = 0$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t1:q8",
          "formulaIndex": 0,
          "formulaLabel": "গুনিতক কোণের ত্রিকোণিমিতিক অনুপাত সংক্রান্ত",
          "sourceTag": "JU A 23-24 SET-Q"
        },
        {
          "typeId": 30701,
          "prompt": "$\\sin A + \\cos A = \\sin B + \\cos B$ হলে, $A + B =$ ?",
          "options": [
            "$\\pi$",
            "$\\frac{\\pi}{2}$",
            "$2\\pi$",
            "$\\frac{\\pi}{4}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গুনিতক কোণের ত্রিকোণিমিতিক অনুপাত সংক্রান্ত",
            "whyThisValue": "$\\frac{\\pi}{2}$।",
            "steps": [
              "$\\sin A - \\sin B = \\cos B - \\cos A \\Rightarrow 2\\cos\\frac{A+B}{2}\\sin\\frac{A-B}{2} = 2\\sin\\frac{A+B}{2}\\sin\\frac{A-B}{2} \\Rightarrow \\tan\\frac{A+B}{2} = 1 \\Rightarrow \\frac{A+B}{2} = \\frac{\\pi}{4} \\Rightarrow A + B = \\frac{\\pi}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t1:q9",
          "formulaIndex": 0,
          "formulaLabel": "গুনিতক কোণের ত্রিকোণিমিতিক অনুপাত সংক্রান্ত",
          "sourceTag": "HSTU B Unit 19-20, JU A 23-24 SET-Q"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "ch07-trigonometry:t2",
      "title": "ত্রিভূজের অজানা রাশির মান নির্ণয়",
      "questions": [
        {
          "typeId": 30702,
          "prompt": "$ABC$ ত্রিভুজে $b = 2; \\angle B = 45^{\\circ}; \\angle C = 60^{\\circ}$ হলে, $a$ এর মান কোনটি?",
          "options": [
            "$\\sqrt{3} + 1$",
            "$\\sqrt{3} - 1$",
            "$\\frac{\\sqrt{3} + 1}{2}$",
            "$\\frac{\\sqrt{3} - 1}{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিভূজের অজানা রাশির মান নির্ণয়",
            "whyThisValue": "$\\sqrt{3} + 1$।",
            "steps": [
              "$\\angle A = 180^\\circ - 60^\\circ - 45^\\circ = 75^\\circ$। সাইন সূত্রানুযায়ী $\\frac{a}{\\sin 75^\\circ} = \\frac{2}{\\sin 45^\\circ} \\Rightarrow a = 2 \\cdot \\frac{\\frac{\\sqrt{3}+1}{2\\sqrt{2}}}{\\frac{1}{\\sqrt{2}}} = \\sqrt{3} + 1$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t2:q1",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভূজের অজানা রাশির মান নির্ণয়"
        },
        {
          "typeId": 30702,
          "prompt": "$ABC$ ত্রিভুজের জন্য $(a + b + c)(b + c - a) = 3bc$ হলে, $A$ কোণের মান কত?",
          "options": [
            "$30^{\\circ}$",
            "$45^{\\circ}$",
            "$60^{\\circ}$",
            "$75^{\\circ}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিভূজের অজানা রাশির মান নির্ণয়",
            "whyThisValue": "$60^{\\circ}$।",
            "steps": [
              "$(b + c)^2 - a^2 = 3bc \\Rightarrow b^2 + c^2 - a^2 = bc \\Rightarrow \\cos A = \\frac{b^2 + c^2 - a^2}{2bc} = \\frac{1}{2} = \\cos 60^\\circ \\Rightarrow A = 60^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t2:q2",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভূজের অজানা রাশির মান নির্ণয়",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "ch07-trigonometry:t3",
      "title": "ত্রিকোণমিতিক অভেদাবলি",
      "questions": [
        {
          "typeId": 30703,
          "prompt": "$\\frac{1}{a+c} + \\frac{1}{b+c} = \\frac{3}{a+b+c}$ হলে, $C$ কোণ এর মান হবে-",
          "options": [
            "$0^\\circ$",
            "$30^\\circ$",
            "$45^\\circ$",
            "$60^\\circ$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক অভেদাবলি",
            "whyThisValue": "$60^\\circ$।",
            "steps": [
              "$\\frac{a + b + 2c}{(a+c)(b+c)} = \\frac{3}{a+b+c} \\Rightarrow (a + b + 2c)(a + b + c) = 3(ab + ac + bc + c^2) \\Rightarrow a^2 + b^2 - c^2 = ab$। কোসাইন সূত্রানুযায়ী $\\cos C = \\frac{a^2 + b^2 - c^2}{2ab} = \\frac{ab}{2ab} = \\frac{1}{2} \\Rightarrow C = 60^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t3:q1",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক অভেদাবলি",
          "sourceTag": "KhU Unit-A 2025-26, KhU A 25-26"
        },
        {
          "typeId": 30703,
          "prompt": "যদি $\\tan\\theta = \\frac{5}{12}$ এবং $\\cos\\theta$ ধনাত্মক হয়, তবে $\\frac{\\sin\\theta + \\cos(-\\theta)}{\\sec(-\\theta) + \\tan\\theta}$ এর মান হবে-",
          "options": [
            "$\\frac{34}{39}$",
            "$\\frac{34}{40}$",
            "$\\frac{30}{39}$",
            "$\\frac{35}{50}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক অভেদাবলি",
            "whyThisValue": "$\\frac{34}{39}$।",
            "steps": [
              "প্রশ্নমতে $\\theta$ ১ম চতুর্ভাগে অবস্থিত। $\\tan\\theta = \\frac{5}{12} \\Rightarrow \\sin\\theta = \\frac{5}{13}, \\cos\\theta = \\frac{12}{13}, \\sec\\theta = \\frac{13}{12}$। $\\therefore \\frac{\\sin\\theta + \\cos(-\\theta)}{\\sec(-\\theta) + \\tan\\theta} = \\frac{\\frac{5}{13} + \\frac{12}{13}}{\\frac{13}{12} + \\frac{5}{12}} = \\frac{17}{13} \\times \\frac{12}{18} = \\frac{34}{39}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t3:q2",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক অভেদাবলি",
          "sourceTag": "RU C 24-25"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "ch07-trigonometry:t4",
      "title": "ধারা সংক্রান্ত",
      "questions": [
        {
          "typeId": 30704,
          "prompt": "$\\cos^{2} 30^{\\circ} + \\cos^{2} 60^{\\circ} + \\cos^{2} 90^{\\circ} + \\dots + \\cos^{2} 180^{\\circ} =$ ?",
          "options": [
            "$3$",
            "$5$",
            "$6$",
            "$7$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ধারা সংক্রান্ত",
            "whyThisValue": "$3$।",
            "steps": [
              "$\\cos^2 30^\\circ + \\cos^2 60^\\circ + \\cos^2 90^\\circ + \\cos^2 120^\\circ + \\cos^2 150^\\circ + \\cos^2 180^\\circ = \\frac{3}{4} + \\frac{1}{4} + 0 + \\frac{1}{4} + \\frac{3}{4} + 1 = 3$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t4:q1",
          "formulaIndex": 0,
          "formulaLabel": "ধারা সংক্রান্ত",
          "sourceTag": "FET 20-21"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "ch07-trigonometry:t5",
      "title": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
      "questions": [
        {
          "typeId": 30705,
          "prompt": "$f(x) = \\frac{1 - \\tan x}{1 + \\tan x}$ হলে $f\\left(\\frac{\\pi}{4} - x\\right) =$ ?",
          "options": [
            "$\\sin x$",
            "$\\tan x$",
            "$\\sec x$",
            "$\\cos x$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
            "whyThisValue": "$\\tan x$।",
            "steps": [
              "$f\\left(\\frac{\\pi}{4} - x\\right) = \\frac{1 - \\tan(\\frac{\\pi}{4} - x)}{1 + \\tan(\\frac{\\pi}{4} - x)} = \\frac{1 - \\frac{1 - \\tan x}{1 + \\tan x}}{1 + \\frac{1 - \\tan x}{1 + \\tan x}} = \\frac{2\\tan x}{2} = \\tan x$। (শুদ্ধি নোট: প্রশ্নটি ১৭ নং প্রশ্নের হুবহু ডুপ্লিকেট (RU C 25-26 Shift-1)।)"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t5:q1",
          "formulaIndex": 0,
          "formulaLabel": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
          "sourceTag": "RU C 25-26 (Shift-1)"
        },
        {
          "typeId": 30705,
          "prompt": "$(1 + \\tan A)(1 - \\tan B) = 2$ হলে $A - B =$ ?",
          "options": [
            "$\\frac{\\pi}{2}$",
            "$-\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{6}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
            "whyThisValue": "$\\frac{\\pi}{4}$।",
            "steps": [
              "$(1 + \\tan A)(1 - \\tan B) = 2 \\Rightarrow 1 - \\tan B + \\tan A - \\tan A \\tan B = 2 \\Rightarrow \\tan A - \\tan B = 1 + \\tan A \\tan B \\Rightarrow \\tan(A - B) = 1 = \\tan\\frac{\\pi}{4} \\Rightarrow A - B = \\frac{\\pi}{4}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t5:q2",
          "formulaIndex": 0,
          "formulaLabel": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
          "sourceTag": "JnU A 25-26"
        },
        {
          "typeId": 30705,
          "prompt": "$\\cos A = \\frac{5}{13}$ এবং $\\cos B = \\frac{12}{13}$ হলে, $\\sin(A + B) =$ ?",
          "options": [
            "$0$",
            "$\\frac{17}{13}$",
            "$1$",
            "$\\frac{\\sqrt{3}}{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\sin A = \\sqrt{1 - \\frac{25}{169}} = \\frac{12}{13}$ এবং $\\sin B = \\sqrt{1 - \\frac{144}{169}} = \\frac{5}{13}$। $\\therefore \\sin(A + B) = \\sin A \\cos B + \\cos A \\sin B = \\frac{12}{13} \\cdot \\frac{12}{13} + \\frac{5}{13} \\cdot \\frac{5}{13} = \\frac{144 + 25}{169} = 1$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t5:q3",
          "formulaIndex": 0,
          "formulaLabel": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
          "sourceTag": "KhU A 24-25"
        },
        {
          "typeId": 30705,
          "prompt": "$\\sin A - \\sin B = -\\cos A + \\cos B$ হলে, $A + B =$ ?",
          "options": [
            "$0$",
            "$\\frac{\\pi}{6}$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
            "whyThisValue": "$\\frac{\\pi}{2}$।",
            "steps": [
              "$\\sin A + \\cos A = \\sin B + \\cos B \\Rightarrow \\sqrt{2}\\sin\\left(A + \\frac{\\pi}{4}\\right) = \\sqrt{2}\\sin\\left(B + \\frac{\\pi}{4}\\right)$। দ্বিতীয় ক্ষেত্রে $A + \\frac{\\pi}{4} = \\pi - \\left(B + \\frac{\\pi}{4}\\right) + 2n\\pi \\Rightarrow A + B = \\frac{\\pi}{2} + 2n\\pi$। $n = 0$ বসালে $A + B = \\frac{\\pi}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t5:q4",
          "formulaIndex": 0,
          "formulaLabel": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
          "sourceTag": "KhU A 24-25"
        },
        {
          "typeId": 30705,
          "prompt": "যদি $A$ এবং $B$ ধনাত্মক সূক্ষ্মকোণ হয়, এবং $\\tan A = \\frac{1}{2}$ ও $\\tan B = -\\frac{1}{2}$ হয়, তাহলে $A + B =$ ?",
          "options": [
            "$\\frac{\\pi}{6}$",
            "$\\frac{\\pi}{4}$",
            "$0$",
            "$\\frac{\\pi}{3}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
            "whyThisValue": "$0$।",
            "steps": [
              "$\\tan(A + B) = \\frac{\\tan A + \\tan B}{1 - \\tan A \\tan B} = \\frac{\\frac{1}{2} - \\frac{1}{2}}{1 - \\frac{1}{2}\\left(-\\frac{1}{2}\\right)} = 0 = \\tan 0 \\therefore A + B = 0$। (শুদ্ধি নোট: ধনাত্মক সূক্ষ্মকোণের জন্য $\\tan B > 0$ হওয়া আবশ্যক, তাই $\\tan B = -\\frac{1}{2}$ শর্তটি গাণিতিকভাবে পরস্পরবিরোধী।)"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t5:q5",
          "formulaIndex": 0,
          "formulaLabel": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
          "sourceTag": "DU A 25-26"
        },
        {
          "typeId": 30705,
          "prompt": "যদি $a = \\sin\\theta - \\sin\\phi$ এবং $b = \\cos\\theta - \\cos\\phi$ হয় তবে $\\cos(\\theta + \\phi)$ এর মান কোনটি?",
          "options": [
            "$\\frac{b^2 - a^2}{a^2 + b^2}$",
            "$\\frac{a^2 - b^2}{a^2 + b^2}$",
            "$\\frac{a^2 + b^2}{a^2 - b^2}$",
            "$\\frac{a^2 + b^2}{b^2 - a^2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
            "whyThisValue": "$\\frac{a^2 - b^2}{a^2 + b^2}$।",
            "steps": [
              "$a = 2\\cos\\frac{\\theta + \\phi}{2}\\sin\\frac{\\theta - \\phi}{2}$ এবং $b = -2\\sin\\frac{\\theta + \\phi}{2}\\sin\\frac{\\theta - \\phi}{2}$। অনুপাত নিয়ে পাই $\\tan\\frac{\\theta + \\phi}{2} = -\\frac{b}{a}$। অতএব $\\cos(\\theta + \\phi) = \\frac{1 - \\tan^2\\frac{\\theta + \\phi}{2}}{1 + \\tan^2\\frac{\\theta + \\phi}{2}} = \\frac{1 - \\frac{b^2}{a^2}}{1 + \\frac{b^2}{a^2}} = \\frac{a^2 - b^2}{a^2 + b^2}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t5:q6",
          "formulaIndex": 0,
          "formulaLabel": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
          "sourceTag": "RU C 25-26 (Shift-2)"
        },
        {
          "typeId": 30705,
          "prompt": "$\\csc A + \\sec A = \\csc B + \\sec B$ হলে, $\\tan A \\tan B =$ ?",
          "options": [
            "$\\cot^{-1}(A + B)$",
            "$-\\cot^{-1}(A + B)$",
            "$\\cot\\left(\\frac{A + B}{2}\\right)$",
            "$\\frac{\\cot(A + B)}{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
            "whyThisValue": "$\\cot\\left(\\frac{A + B}{2}\\right)$।",
            "steps": [
              "$\\csc A - \\csc B = \\sec B - \\sec A \\Rightarrow \\frac{\\sin B - \\sin A}{\\sin A \\sin B} = \\frac{\\cos A - \\cos B}{\\cos A \\cos B} \\Rightarrow \\tan A \\tan B = \\frac{\\sin B - \\sin A}{\\cos A - \\cos B} = \\frac{2\\cos\\frac{A+B}{2}\\sin\\frac{B-A}{2}}{2\\sin\\frac{A+B}{2}\\sin\\frac{B-A}{2}} = \\cot\\left(\\frac{A + B}{2}\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t5:q7",
          "formulaIndex": 0,
          "formulaLabel": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
          "sourceTag": "অসীম স্যার"
        },
        {
          "typeId": 30705,
          "prompt": "$\\sin x \\sin(x + 30^{\\circ}) + \\cos x \\sin(x + 120^{\\circ})$ এর মান কত?",
          "options": [
            "$\\frac{2}{\\sqrt{3}}$",
            "$\\frac{\\sqrt{3}}{2}$",
            "$-\\frac{\\sqrt{3}}{2}$",
            "$\\frac{1}{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
            "whyThisValue": "$\\frac{\\sqrt{3}}{2}$।",
            "steps": [
              "$\\sin x \\sin(x + 30^\\circ) + \\cos x \\sin(90^\\circ + x + 30^\\circ) = \\cos x \\cos(x + 30^\\circ) + \\sin x \\sin(x + 30^\\circ) = \\cos(x + 30^\\circ - x) = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t5:q8",
          "formulaIndex": 0,
          "formulaLabel": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
          "sourceTag": "KhU A Unit 2016-17, KUET 07-08, COU A 18-19"
        },
        {
          "typeId": 30705,
          "prompt": "$\\left(\\frac{1 + \\tan 30^{\\circ}}{1 - \\tan 30^\\circ}\\right)$ এর মান কোনটি?",
          "options": [
            "$\\cos 15^\\circ$",
            "$\\tan 15^\\circ$",
            "$\\cos 75^\\circ$",
            "$\\tan 75^\\circ$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
            "whyThisValue": "$\\tan 75^\\circ$।",
            "steps": [
              "$\\frac{1 + \\tan 30^\\circ}{1 - \\tan 30^\\circ} = \\frac{\\tan 45^\\circ + \\tan 30^\\circ}{1 - \\tan 45^\\circ \\tan 30^\\circ} = \\tan(45^\\circ + 30^\\circ) = \\tan 75^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t5:q9",
          "formulaIndex": 0,
          "formulaLabel": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
          "sourceTag": "CU A 13-14, JnU A 16-17, অসীম স্যার, কেতাব স্যার"
        },
        {
          "typeId": 30705,
          "prompt": "$\\sin 15^\\circ + \\cos 15^\\circ$ এর মান কোনটি?",
          "options": [
            "$\\frac{\\sqrt{3}}{2}$",
            "$\\sqrt{\\frac{3}{2}}$",
            "$\\sqrt{\\frac{2}{3}}$",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
            "whyThisValue": "$\\sqrt{\\frac{3}{2}}$।",
            "steps": [
              "$\\sin 15^\\circ + \\cos 15^\\circ = \\sin 15^\\circ + \\sin 75^\\circ = 2\\sin 45^\\circ \\cos 30^\\circ = 2 \\times \\frac{1}{\\sqrt{2}} \\times \\frac{\\sqrt{3}}{2} = \\sqrt{\\frac{3}{2}}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t5:q10",
          "formulaIndex": 0,
          "formulaLabel": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 30705,
          "prompt": "যদি $\\cos x + \\cos y = p$ এবং $\\sin x + \\sin y = q$ হয়, তবে $\\tan\\frac{x + y}{2} =$ ?",
          "options": [
            "$\\frac{p}{q}$",
            "$\\frac{q}{p}$",
            "$\\frac{p^2}{q^2}$",
            "$\\frac{q^2}{p^2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
            "whyThisValue": "$\\frac{q}{p}$।",
            "steps": [
              "$2\\cos\\frac{x+y}{2}\\cos\\frac{x-y}{2} = p$ এবং $2\\sin\\frac{x+y}{2}\\cos\\frac{x-y}{2} = q$। দ্বিতীয়টিকে প্রথমটি দিয়ে ভাগ করে পাই $\\tan\\frac{x+y}{2} = \\frac{q}{p}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t5:q11",
          "formulaIndex": 0,
          "formulaLabel": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
          "sourceTag": "GST A 20-21"
        },
        {
          "typeId": 30705,
          "prompt": "$\\sin x + \\sin(120^\\circ + x) =$ ?",
          "options": [
            "$\\cos(x + 60^\\circ)$",
            "$\\sin(x - 60^\\circ)$",
            "$\\sin(x + 60^\\circ)$",
            "$\\cos(x - 60^\\circ)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
            "whyThisValue": "$\\sin(x + 60^\\circ)$।",
            "steps": [
              "$\\sin x + \\sin(120^\\circ + x) = 2\\sin(x + 60^\\circ)\\cos(-60^\\circ) = 2\\sin(x + 60^\\circ) \\times \\frac{1}{2} = \\sin(x + 60^\\circ)$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t5:q12",
          "formulaIndex": 0,
          "formulaLabel": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
          "sourceTag": "BUP FST 17-18"
        },
        {
          "typeId": 30705,
          "prompt": "$g(\\theta) = \\frac{1 - \\tan\\theta}{1 + \\tan\\theta}$ হলে $g\\left(\\frac{\\pi}{4} - \\theta\\right)$ এর মান কোনটি?",
          "options": [
            "$\\sin\\theta$",
            "$\\cos\\theta$",
            "$\\sec\\theta$",
            "$\\tan\\theta$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
            "whyThisValue": "$\\tan\\theta$।",
            "steps": [
              "$g(\\theta) = \\frac{\\tan\\frac{\\pi}{4} - \\tan\\theta}{1 + \\tan\\frac{\\pi}{4}\\tan\\theta} = \\tan\\left(\\frac{\\pi}{4} - \\theta\\right)$। অতএব $g\\left(\\frac{\\pi}{4} - \\theta\\right) = \\tan\\left(\\frac{\\pi}{4} - \\left(\\frac{\\pi}{4} - \\theta\\right)\\right) = \\tan\\theta$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t5:q13",
          "formulaIndex": 0,
          "formulaLabel": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
          "sourceTag": "JU A 23-24 SET-I, FCC 24, অসীম স্যার, কেতাব স্যার"
        },
        {
          "typeId": 30705,
          "prompt": "$\\cos^2(60^\\circ + A) + \\cos^2(60^\\circ - A)$ এর মান-",
          "options": [
            "$1 - \\frac{1}{2}\\cos 2A$",
            "$1 + \\sin 2A$",
            "$1 + 3\\cos 2A$",
            "$1 + \\frac{1}{2}\\cos 2A$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
            "whyThisValue": "$1 - \\frac{1}{2}\\cos 2A$।",
            "steps": [
              "$\\frac{1 + \\cos(120^\\circ + 2A)}{2} + \\frac{1 + \\cos(120^\\circ - 2A)}{2} = 1 + \\cos 120^\\circ \\cos 2A = 1 - \\frac{1}{2}\\cos 2A$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t5:q14",
          "formulaIndex": 0,
          "formulaLabel": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
          "sourceTag": "DU A 18-19"
        },
        {
          "typeId": 30705,
          "prompt": "$\\sin A + \\cos A = \\sin B + \\cos B$ হলে $(A + B)$ এর মান কোনটি?",
          "options": [
            "$\\frac{\\pi}{2}$",
            "$\\pi$",
            "$2\\pi$",
            "$\\frac{\\pi}{4}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
            "whyThisValue": "$\\frac{\\pi}{2}$।",
            "steps": [
              "$\\sin A + \\cos A = \\sin B + \\cos B \\Rightarrow \\tan\\frac{A+B}{2} = 1 \\therefore A + B = \\frac{\\pi}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t5:q15",
          "formulaIndex": 0,
          "formulaLabel": "যৌগিক কোন সম্বলিত ত্রিকোণমিতিক রাশি",
          "sourceTag": "JU A 22-23 SET-P"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "ch07-trigonometry:t6",
      "title": "মান নির্ণয়",
      "questions": [
        {
          "typeId": 30706,
          "prompt": "$\\tan(-1590^{\\circ})$ এর মান কত?",
          "options": [
            "$1$",
            "$\\sqrt{3}$",
            "$\\frac{1}{\\sqrt{3}}$",
            "$\\frac{\\sqrt{3}}{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\frac{1}{\\sqrt{3}}$।",
            "steps": [
              "$\\tan(-1590^\\circ) = -\\tan(4 \\times 360^\\circ + 150^\\circ) = -\\tan 150^\\circ = -\\tan(180^\\circ - 30^\\circ) = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q1",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "KhU B 25-26"
        },
        {
          "typeId": 30706,
          "prompt": "যদি $\\sin(3x + 10) = \\cos(2x - 5)$ হয়, তবে $x$ এর মান হবে-",
          "options": [
            "$7$",
            "$27$",
            "$17$",
            "$9$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$17$।",
            "steps": [
              "$\\sin(3x + 10^\\circ) = \\sin(90^\\circ - (2x - 5^\\circ)) \\Rightarrow 3x + 10 = 95 - 2x \\Rightarrow 5x = 85 \\Rightarrow x = 17$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q2",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "GST A 25-26"
        },
        {
          "typeId": 30706,
          "prompt": "যদি $\\sin x - \\cos x = \\cos y - \\sin y$ হয় তবে $x + y =$ ?",
          "options": [
            "$2\\pi$",
            "$\\pi$",
            "$\\pi/2$",
            "$\\pi/4$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\pi/2$।",
            "steps": [
              "$\\sin x + \\sin y = \\cos x + \\cos y \\Rightarrow 2\\sin\\frac{x+y}{2}\\cos\\frac{x-y}{2} = 2\\cos\\frac{x+y}{2}\\cos\\frac{x-y}{2} \\Rightarrow \\tan\\frac{x+y}{2} = 1 \\Rightarrow \\frac{x+y}{2} = \\frac{\\pi}{4} \\Rightarrow x + y = \\frac{\\pi}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q3",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "RU C 25-26 (Shift-1)"
        },
        {
          "typeId": 30706,
          "prompt": "$\\tan\\theta = \\frac{3}{4}$ হলে $\\frac{\\sin\\theta - \\cos\\theta}{\\sin\\theta + \\cos\\theta}$ এর মান কত?",
          "options": [
            "$7$",
            "$\\frac{1}{7}$",
            "$-\\frac{1}{7}$",
            "$-7$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$-\\frac{1}{7}$।",
            "steps": [
              "$\\frac{\\sin\\theta - \\cos\\theta}{\\sin\\theta + \\cos\\theta} = \\frac{\\tan\\theta - 1}{\\tan\\theta + 1} = \\frac{\\frac{3}{4} - 1}{\\frac{3}{4} + 1} = -\\frac{1}{7}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q4",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JnU A 25-26"
        },
        {
          "typeId": 30706,
          "prompt": "$\\frac{1}{\\sin 10^{\\circ}} - \\frac{\\sqrt{3}}{\\cos 10^{\\circ}}$ এর মান কত?",
          "options": [
            "$2$",
            "$4$",
            "$6$",
            "$8$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$4$।",
            "steps": [
              "$\\frac{\\cos 10^\\circ - \\sqrt{3}\\sin 10^\\circ}{\\sin 10^\\circ \\cos 10^\\circ} = \\frac{2(\\frac{1}{2}\\cos 10^\\circ - \\frac{\\sqrt{3}}{2}\\sin 10^\\circ)}{\\frac{1}{2}\\sin 20^\\circ} = \\frac{2\\cos 70^\\circ}{\\frac{1}{2}\\sin 20^\\circ} = \\frac{2\\sin 20^\\circ}{\\frac{1}{2}\\sin 20^\\circ} = 4$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q5",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "KhU B Unit 24-25"
        },
        {
          "typeId": 30706,
          "prompt": "$\\sin^{2}\\frac{\\pi}{7} + \\sin^{2}\\frac{5\\pi}{14} + \\sin^{2}\\frac{8\\pi}{7} + \\sin^{2}\\frac{9\\pi}{14}$ এর মান কত?",
          "options": [
            "$2$",
            "$-2$",
            "$-1$",
            "$1$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$2$।",
            "steps": [
              "$\\sin^2\\frac{8\\pi}{7} = \\sin^2\\frac{\\pi}{7}$, $\\sin^2\\frac{5\\pi}{14} = \\cos^2\\frac{\\pi}{7}$ এবং $\\sin^2\\frac{9\\pi}{14} = \\cos^2\\frac{\\pi}{7}$। যোগফল $= (\\sin^2\\frac{\\pi}{7} + \\cos^2\\frac{\\pi}{7}) + (\\sin^2\\frac{\\pi}{7} + \\cos^2\\frac{\\pi}{7}) = 1 + 1 = 2$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q6",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "KhU B Unit 24-25"
        },
        {
          "typeId": 30706,
          "prompt": "$\\frac{\\sin A}{1 + \\cos A} + \\frac{\\cos A}{\\sin A}$ এর মান কত?",
          "options": [
            "$\\csc A$",
            "$\\cot A$",
            "$\\tan A$",
            "$\\sec A$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\csc A$।",
            "steps": [
              "$\\frac{\\sin^2 A + \\cos A(1 + \\cos A)}{\\sin A(1 + \\cos A)} = \\frac{1 + \\cos A}{\\sin A(1 + \\cos A)} = \\frac{1}{\\sin A} = \\csc A$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q7",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "CU A 25-26"
        },
        {
          "typeId": 30706,
          "prompt": "যদি $\\sin\\theta + \\csc\\theta = 2$ হয়, তবে $\\sin^{n}\\theta + \\csc^{n}\\theta$ এর মান কত?",
          "options": [
            "$1$",
            "$-1$",
            "$2$",
            "$-2$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$2$।",
            "steps": [
              "$\\sin\\theta + \\frac{1}{\\sin\\theta} = 2 \\Rightarrow (\\sin\\theta - 1)^2 = 0 \\Rightarrow \\sin\\theta = 1$ এবং $\\csc\\theta = 1$। $\\therefore \\sin^n\\theta + \\csc^n\\theta = 1^n + 1^n = 2$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q8",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "KhU B Unit 24-25"
        },
        {
          "typeId": 30706,
          "prompt": "$y = \\sin\\frac{\\pi}{18}$ হলে $8y^{4} + 4y^{3} - 6y^{2} - 2y + \\frac{1}{2}$ এর মান কত?",
          "options": [
            "$0$",
            "$1$",
            "$\\frac{1}{2}$",
            "$2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$0$।",
            "steps": [
              "$y = \\sin 10^\\circ$। $\\sin 30^\\circ = 3y - 4y^3 = \\frac{1}{2} \\Rightarrow 8y^3 - 6y + 1 = 0$। প্রদত্ত রাশি $= y(8y^3 - 6y + 1) + \\frac{1}{2}(8y^3 - 6y + 1) = 0$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q9",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "KhU A 24-25"
        },
        {
          "typeId": 30706,
          "prompt": "$\\frac{\\sin 75^\\circ + \\sin 15^\\circ}{\\sin 75^\\circ - \\sin 15^\\circ} =$ ?",
          "options": [
            "$\\sqrt{3}$",
            "$\\frac{1}{\\sqrt{3}}$",
            "$1$",
            "$\\frac{1}{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\sqrt{3}$।",
            "steps": [
              "$\\frac{2\\sin 45^\\circ \\cos 30^\\circ}{2\\cos 45^\\circ \\sin 30^\\circ} = \\tan 45^\\circ \\cot 30^\\circ = 1 \\times \\sqrt{3} = \\sqrt{3}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q10",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "BUP FST 24-25"
        },
        {
          "typeId": 30706,
          "prompt": "$\\sin(780^\\circ) \\cos(390^\\circ) - \\sin(330^\\circ) \\cos(-300^\\circ)$ এর মান কত?",
          "options": [
            "$\\frac{1}{2}$",
            "$\\frac{1}{\\sqrt{3}}$",
            "$1$",
            "$\\sqrt{3}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\sin 780^\\circ = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$, $\\cos 390^\\circ = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$, $\\sin 330^\\circ = -\\frac{1}{2}$, $\\cos(-300^\\circ) = \\frac{1}{2}$। মান বসিয়ে পাই $\\frac{3}{4} - \\left(-\\frac{1}{4}\\right) = 1$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q11",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JU 25-26 (A Unit-Set O)"
        },
        {
          "typeId": 30706,
          "prompt": "$\\tan\\frac{\\theta}{2} = \\frac{3}{4}$ হলে $\\cos\\theta$ এর মান কত?",
          "options": [
            "$\\frac{24}{25}$",
            "$\\frac{9}{16}$",
            "$\\frac{7}{25}$",
            "$\\frac{25}{7}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\frac{7}{25}$।",
            "steps": [
              "$\\cos\\theta = \\frac{1 - \\tan^2(\\theta/2)}{1 + \\tan^2(\\theta/2)} = \\frac{1 - 9/16}{1 + 9/16} = \\frac{7}{25}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q12",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "FET 22-23"
        },
        {
          "typeId": 30706,
          "prompt": "বাস্তব সংখ্যা $x$ এর জন্য $\\sec x - \\tan x = 2$ হলে, $\\sec x + \\tan x =$ ?",
          "options": [
            "$0.3$",
            "$0.4$",
            "$0.5$",
            "$0.1$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$0.5$।",
            "steps": [
              "$\\sec^2 x - \\tan^2 x = 1 \\Rightarrow (\\sec x - \\tan x)(\\sec x + \\tan x) = 1 \\Rightarrow \\sec x + \\tan x = \\frac{1}{2} = 0.5$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q13",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "CU A 24-25"
        },
        {
          "typeId": 30706,
          "prompt": "$A - B = \\pi / 4$ হলে $(1 + \\tan A)(1 - \\tan B)$ এর মান-",
          "options": [
            "$2$",
            "$-2$",
            "$\\sqrt{2}$",
            "$-\\sqrt{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$2$।",
            "steps": [
              "$A = \\frac{\\pi}{4}, B = 0$ ধরে পাই $(1 + \\tan\\frac{\\pi}{4})(1 - \\tan 0) = (1 + 1)(1 - 0) = 2$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q14",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "GST A 24-25"
        },
        {
          "typeId": 30706,
          "prompt": "$\\tan 17^\\circ + \\tan 28^\\circ + \\tan 17^\\circ \\tan 28^\\circ$ এর মান-",
          "options": [
            "$1$",
            "$-1$",
            "$\\sqrt{3}$",
            "$\\frac{1}{\\sqrt{3}}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\tan(17^\\circ + 28^\\circ) = \\tan 45^\\circ = 1 \\Rightarrow \\frac{\\tan 17^\\circ + \\tan 28^\\circ}{1 - \\tan 17^\\circ \\tan 28^\\circ} = 1 \\Rightarrow \\tan 17^\\circ + \\tan 28^\\circ + \\tan 17^\\circ \\tan 28^\\circ = 1$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q15",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JnU A 17-18"
        },
        {
          "typeId": 30706,
          "prompt": "$\\cos^{3}\\theta = \\frac{(x+y)^{2}}{4xy}$ সমীকরণে $x = y$ হলে $\\theta$-এর মান হবে -",
          "options": [
            "$0^{\\circ}$",
            "$90^{\\circ}$",
            "$30^{\\circ}$",
            "$60^{\\circ}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$0^{\\circ}$।",
            "steps": [
              "$x = y$ হলে $\\cos^3\\theta = \\frac{(2x)^2}{4x^2} = 1 \\Rightarrow \\cos\\theta = 1 \\therefore \\theta = 0^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q16",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "RU C 24-25"
        },
        {
          "typeId": 30706,
          "prompt": "$\\tan 40^\\circ \\tan 50^\\circ \\tan 60^\\circ$ এর মান-",
          "options": [
            "$\\sqrt{3}$",
            "$\\tan 10^\\circ$",
            "$1/\\sqrt{3}$",
            "$-\\sqrt{3}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\sqrt{3}$।",
            "steps": [
              "$\\tan 40^\\circ \\tan 50^\\circ \\tan 60^\\circ = \\tan 40^\\circ \\cot 40^\\circ \\tan 60^\\circ = 1 \\times \\sqrt{3} = \\sqrt{3}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q17",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JnU A 17-18"
        },
        {
          "typeId": 30706,
          "prompt": "$\\tan 75^{\\circ} =$ ?",
          "options": [
            "$\\frac{1 - \\sqrt{3}}{1 + \\sqrt{3}}$",
            "$\\frac{\\sqrt{3} + 1}{\\sqrt{3} - 1}$",
            "$\\frac{\\sqrt{3} - 1}{\\sqrt{3} + 1}$",
            "$\\frac{1 + \\sqrt{3}}{1 - \\sqrt{3}}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\frac{\\sqrt{3} + 1}{\\sqrt{3} - 1}$।",
            "steps": [
              "$\\tan 75^\\circ = \\tan(45^\\circ + 30^\\circ) = \\frac{1 + \\frac{1}{\\sqrt{3}}}{1 - \\frac{1}{\\sqrt{3}}} = \\frac{\\sqrt{3} + 1}{\\sqrt{3} - 1}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q18",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "DU A 23-24"
        },
        {
          "typeId": 30706,
          "prompt": "$\\cos\\theta = \\frac{4}{5}$ হলে, $\\frac{1 - \\tan^{2}\\theta}{1 + \\tan^{2}\\theta}$ এর মান কত?",
          "options": [
            "$\\frac{4}{25}$",
            "$\\frac{7}{25}$",
            "$\\frac{3}{4}$",
            "$\\frac{25}{32}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\frac{7}{25}$।",
            "steps": [
              "$\\cos\\theta = \\frac{4}{5} \\Rightarrow \\tan\\theta = \\pm\\frac{3}{4}$। এখন $\\frac{1 - \\tan^2\\theta}{1 + \\tan^2\\theta} = \\frac{1 - 9/16}{1 + 9/16} = \\frac{7}{25}$ (অথবা $\\cos 2\\theta = 2\\cos^2\\theta - 1 = 2 \\cdot \\frac{16}{25} - 1 = \\frac{7}{25}$)।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q19",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "KhU A 17-18"
        },
        {
          "typeId": 30706,
          "prompt": "$\\csc 10^{\\circ} - 4\\sin 70^{\\circ}$ এর মান কত? (What is the value of $\\csc 10^{\\circ} - 4\\sin 70^{\\circ}$ ?)",
          "options": [
            "$-1$",
            "$\\frac{1}{2}$",
            "$-2$",
            "$2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$2$।",
            "steps": [
              "$\\frac{1 - 4\\sin 70^\\circ \\sin 10^\\circ}{\\sin 10^\\circ} = \\frac{1 - 2(\\cos 60^\\circ - \\cos 80^\\circ)}{\\sin 10^\\circ} = \\frac{1 - 1 + 2\\cos 80^\\circ}{\\sin 10^\\circ} = \\frac{2\\sin 10^\\circ}{\\sin 10^\\circ} = 2$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q20",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়"
        },
        {
          "typeId": 30706,
          "prompt": "যদি $\\sin\\theta + \\csc\\theta = 2$ হয়, তবে $\\sin^{20}\\theta + \\csc^{21}\\theta$ এর মান হবে-",
          "options": [
            "$-1$",
            "$1$",
            "$2$",
            "$-2$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$2$।",
            "steps": [
              "$\\sin\\theta + \\frac{1}{\\sin\\theta} = 2 \\Rightarrow (\\sin\\theta - 1)^2 = 0 \\Rightarrow \\sin\\theta = 1, \\csc\\theta = 1$। $\\therefore \\sin^{20}\\theta + \\csc^{21}\\theta = 1^{20} + 1^{21} = 2$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q21",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 30706,
          "prompt": "$\\cos\\theta = \\frac{4}{5}$ হলে $\\tan\\frac{\\theta}{2}$ এর মান কত?",
          "options": [
            "$\\pm\\frac{1}{5}$",
            "$\\pm\\frac{1}{2}$",
            "$\\pm\\frac{3}{2}$",
            "$\\pm\\frac{1}{3}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\pm\\frac{1}{3}$।",
            "steps": [
              "$\\tan\\frac{\\theta}{2} = \\pm\\sqrt{\\frac{1 - \\cos\\theta}{1 + \\cos\\theta}} = \\pm\\sqrt{\\frac{1 - 4/5}{1 + 4/5}} = \\pm\\sqrt{\\frac{1}{9}} = \\pm\\frac{1}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q22",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 30706,
          "prompt": "$\\tan 75^\\circ - \\tan 30^\\circ - \\tan 75^\\circ \\tan 30^\\circ$ সমান কত?",
          "options": [
            "$-1$",
            "$1$",
            "$\\sqrt{3}$",
            "$0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\tan(75^\\circ - 30^\\circ) = \\tan 45^\\circ = 1 \\Rightarrow \\frac{\\tan 75^\\circ - \\tan 30^\\circ}{1 + \\tan 75^\\circ \\tan 30^\\circ} = 1 \\Rightarrow \\tan 75^\\circ - \\tan 30^\\circ - \\tan 75^\\circ \\tan 30^\\circ = 1$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q23",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JnU A 16-17"
        },
        {
          "typeId": 30706,
          "prompt": "$\\cos\\theta = \\frac{12}{13}$ হলে $\\tan 2\\theta$ সমান কত?",
          "options": [
            "$\\pm\\frac{120}{119}$",
            "$\\pm\\frac{5}{12}$",
            "$\\pm\\frac{144}{169}$",
            "$\\pm\\frac{25}{144}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\pm\\frac{120}{119}$।",
            "steps": [
              "$\\sin\\theta = \\pm\\sqrt{1 - \\frac{144}{169}} = \\pm\\frac{5}{13} \\Rightarrow \\tan\\theta = \\pm\\frac{5}{12}$। $\\therefore \\tan 2\\theta = \\frac{2\\tan\\theta}{1 - \\tan^2\\theta} = \\frac{\\pm 5/6}{1 - 25/144} = \\pm\\frac{120}{119}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q24",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JnU A 16-17"
        },
        {
          "typeId": 30706,
          "prompt": "যদি $\\cos\\theta + \\sec\\theta = 2$ হয়, তবে $\\cos^{10}\\theta + \\sec^{9}\\theta$ এর মান হবে-",
          "options": [
            "$2$",
            "$-2$",
            "$-1$",
            "$1$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$2$।",
            "steps": [
              "$\\cos\\theta + \\frac{1}{\\cos\\theta} = 2 \\Rightarrow (\\cos\\theta - 1)^2 = 0 \\Rightarrow \\cos\\theta = 1, \\sec\\theta = 1$। $\\therefore \\cos^{10}\\theta + \\sec^{9}\\theta = 1^{10} + 1^{9} = 2$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q25",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 30706,
          "prompt": "$\\tan\\theta + \\sec\\theta = x$ হলে, $\\csc\\theta$-এর মান কত?",
          "options": [
            "$\\frac{x^2 + 1}{x^2 - 1}$",
            "$\\frac{x^2 - 1}{x^2 + 1}$",
            "$\\frac{1 - x^2}{1 + x^2}$",
            "$\\frac{1 + x^2}{1 - x^2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\frac{x^2 + 1}{x^2 - 1}$।",
            "steps": [
              "$\\sec\\theta + \\tan\\theta = x$ এবং $\\sec\\theta - \\tan\\theta = \\frac{1}{x}$। যোগ ও বিয়োগ করে পাই $\\sec\\theta = \\frac{x^2 + 1}{2x}$ ও $\\tan\\theta = \\frac{x^2 - 1}{2x}$। অতএব $\\csc\\theta = \\frac{\\sec\\theta}{\\tan\\theta} = \\frac{x^2 + 1}{x^2 - 1}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q26",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়"
        },
        {
          "typeId": 30706,
          "prompt": "$\\sin\\left(\\alpha - \\frac{\\pi}{6}\\right) + \\sin\\left(\\alpha + \\frac{5\\pi}{6}\\right)$ এর মান কত?",
          "options": [
            "$-1$",
            "$0$",
            "$-\\cos\\alpha$",
            "$\\sqrt{3}\\sin\\alpha$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$0$।",
            "steps": [
              "$\\sin\\left(\\alpha + \\frac{5\\pi}{6}\\right) = \\sin\\left(\\pi + \\left(\\alpha - \\frac{\\pi}{6}\\right)\\right) = -\\sin\\left(\\alpha - \\frac{\\pi}{6}\\right)$। সুতরাং যোগফল $= 0$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q27",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "GST A 22-23"
        },
        {
          "typeId": 30706,
          "prompt": "$\\cot A = \\frac{12}{5}$ হলে $\\sin A + \\cos A$ এর মান কত?",
          "options": [
            "$\\frac{13}{17}$",
            "$-\\frac{7}{13}$",
            "$\\frac{17}{13}$",
            "$-\\frac{13}{17}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\frac{17}{13}$।",
            "steps": [
              "$\\cot A = \\frac{12}{5} \\Rightarrow \\sin A = \\frac{5}{13}, \\cos A = \\frac{12}{13}$ (১ম চতুর্ভাগে)। $\\therefore \\sin A + \\cos A = \\frac{17}{13}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q28",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JnU A 15-16"
        },
        {
          "typeId": 30706,
          "prompt": "$\\cos\\theta + \\sin\\theta = \\sqrt{2}$ হলে $\\theta$ এর মান কত?",
          "options": [
            "$\\frac{-\\pi}{3}$",
            "$\\frac{\\pi}{3}$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{-\\pi}{4}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\frac{\\pi}{4}$।",
            "steps": [
              "$\\frac{1}{\\sqrt{2}}\\cos\\theta + \\frac{1}{\\sqrt{2}}\\sin\\theta = 1 \\Rightarrow \\sin\\left(\\frac{\\pi}{4} + \\theta\\right) = 1 = \\sin\\frac{\\pi}{2} \\Rightarrow \\theta = \\frac{\\pi}{4}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q29",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "BUP FST 19 20"
        },
        {
          "typeId": 30706,
          "prompt": "$\\cos 20^\\circ \\cos 40^\\circ \\cos 60^\\circ \\cos 80^\\circ =$ কত?",
          "options": [
            "$\\frac{1}{5}$",
            "$\\frac{1}{3}$",
            "$\\frac{1}{12}$",
            "$\\frac{1}{16}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\frac{1}{16}$।",
            "steps": [
              "$\\cos 60^\\circ \\cdot (\\cos 20^\\circ \\cos 40^\\circ \\cos 80^\\circ) = \\frac{1}{2} \\cdot \\frac{1}{4}\\cos 60^\\circ = \\frac{1}{8} \\times \\frac{1}{2} = \\frac{1}{16}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q30",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "CU A 20-21"
        },
        {
          "typeId": 30706,
          "prompt": "যদি $\\cos\\theta + \\sec\\theta = 2$ হয়, তবে $\\cos^{3}\\theta + \\sec^{3}\\theta$ এর মান কত?",
          "options": [
            "$1$",
            "$2$",
            "$3$",
            "$8$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$2$।",
            "steps": [
              "$\\cos^3\\theta + \\sec^3\\theta = (\\cos\\theta + \\sec\\theta)^3 - 3\\cos\\theta \\sec\\theta (\\cos\\theta + \\sec\\theta) = 2^3 - 3 \\times 1 \\times 2 = 2$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q31",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "GST A 20-21"
        },
        {
          "typeId": 30706,
          "prompt": "$\\csc x = 2$ এবং $\\cot x = -\\sqrt{3}$ হলে কোনটি সত্য?",
          "options": [
            "$\\sin x = -\\frac{1}{2}$",
            "$\\sec x = -\\frac{\\sqrt{3}}{2}$",
            "$\\tan x = -\\frac{\\sqrt{3}}{3}$",
            "$\\csc x = -\\frac{\\sqrt{3}}{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\tan x = -\\frac{\\sqrt{3}}{3}$।",
            "steps": [
              "$\\cot x = -\\sqrt{3} \\Rightarrow \\tan x = -\\frac{1}{\\sqrt{3}} = -\\frac{\\sqrt{3}}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q32",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JU A 23-24 SET-I"
        },
        {
          "typeId": 30706,
          "prompt": "$\\cos 15^\\circ$ এর মান কোনটি?",
          "options": [
            "$\\frac{\\sqrt{3} - 1}{2\\sqrt{2}}$",
            "$\\frac{\\sqrt{3} + 1}{\\sqrt{2}}$",
            "$\\frac{\\sqrt{3}}{2\\sqrt{2}}$",
            "$\\frac{\\sqrt{3} + 1}{2\\sqrt{2}}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\frac{\\sqrt{3} + 1}{2\\sqrt{2}}$।",
            "steps": [
              "$\\cos 15^\\circ = \\cos(45^\\circ - 30^\\circ) = \\cos 45^\\circ \\cos 30^\\circ + \\sin 45^\\circ \\sin 30^\\circ = \\frac{\\sqrt{3} + 1}{2\\sqrt{2}}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q33",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "CU-A 19-20 Set-1"
        },
        {
          "typeId": 30706,
          "prompt": "$\\cot\\alpha + \\cot\\beta = a, \\tan\\alpha + \\tan\\beta = b$ এবং $\\alpha + \\beta = \\theta$ বলে, $\\cot\\theta$ এর মান কোনটি?",
          "options": [
            "$\\frac{1}{b} - \\frac{1}{a}$",
            "$\\frac{1}{a} - \\frac{1}{b}$",
            "$\\frac{1}{a} + \\frac{1}{b}$",
            "$-\\frac{1}{a} - \\frac{1}{b}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\frac{1}{b} - \\frac{1}{a}$।",
            "steps": [
              "$a = \\frac{1}{\\tan\\alpha} + \\frac{1}{\\tan\\beta} = \\frac{\\tan\\alpha + \\tan\\beta}{\\tan\\alpha \\tan\\beta} = \\frac{b}{\\tan\\alpha \\tan\\beta} \\Rightarrow \\tan\\alpha \\tan\\beta = \\frac{b}{a}$। অতএব $\\cot\\theta = \\cot(\\alpha + \\beta) = \\frac{1 - \\tan\\alpha \\tan\\beta}{\\tan\\alpha + \\tan\\beta} = \\frac{1 - b/a}{b} = \\frac{1}{b} - \\frac{1}{a}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q34",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 30706,
          "prompt": "$\\sqrt{\\frac{1 - \\sin A}{1 + \\sin A}} =$ ?",
          "options": [
            "$\\cos A$",
            "$\\sec A + \\tan A$",
            "$\\tan A - \\sec A$",
            "$\\sec A - \\tan A$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\sec A - \\tan A$।",
            "steps": [
              "$\\sqrt{\\frac{(1 - \\sin A)^2}{1 - \\sin^2 A}} = \\frac{1 - \\sin A}{\\cos A} = \\sec A - \\tan A$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q35",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "CU A 18-19"
        },
        {
          "typeId": 30706,
          "prompt": "$\\sin\\left(\\frac{\\pi}{2^4}\\right)$ এর মান কোনটি?",
          "options": [
            "$\\frac{1}{2}\\sqrt{2 - \\sqrt{2}}$",
            "$\\frac{1}{2}\\sqrt{2 + \\sqrt{2}}$",
            "$\\frac{1}{2}\\sqrt{2 - \\sqrt{2 + \\sqrt{2}}}$",
            "$\\frac{1}{2}\\sqrt{2 + \\sqrt{2 + \\sqrt{2}}}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\frac{1}{2}\\sqrt{2 - \\sqrt{2 + \\sqrt{2}}}$।",
            "steps": [
              "$\\cos\\frac{\\pi}{8} = \\frac{1}{2}\\sqrt{2 + \\sqrt{2}}$। অতএব $\\sin\\frac{\\pi}{16} = \\sqrt{\\frac{1 - \\cos(\\pi/8)}{2}} = \\frac{1}{2}\\sqrt{2 - \\sqrt{2 + \\sqrt{2}}}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q36",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JU A 23-24 SET-M"
        },
        {
          "typeId": 30706,
          "prompt": "$8\\sin^{4}\\frac{\\theta}{2} - 8\\sin^{2}\\frac{\\theta}{2} + 1$ এর মান কত?",
          "options": [
            "$2\\sin^{2}\\theta$",
            "$2\\cos^{2}\\theta$",
            "$\\sin 2\\theta$",
            "$\\cos 2\\theta$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\cos 2\\theta$।",
            "steps": [
              "$2\\left(2\\sin^2\\frac{\\theta}{2}\\right)^2 - 4\\left(2\\sin^2\\frac{\\theta}{2}\\right) + 1 = 2(1 - \\cos\\theta)^2 - 4(1 - \\cos\\theta) + 1 = 2\\cos^2\\theta - 1 = \\cos 2\\theta$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q37",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "ACC 23, JU A 23-24 SET-P"
        },
        {
          "typeId": 30706,
          "prompt": "$\\frac{\\sin A}{1 + \\cos A} + \\frac{1 - \\cos A}{\\sin A}$ এর মান হচ্ছে-",
          "options": [
            "$2\\csc A$",
            "$2\\tan\\frac{A}{2}$",
            "$2\\cot A$",
            "$2\\sec A$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$2\\tan\\frac{A}{2}$।",
            "steps": [
              "$\\frac{2\\sin\\frac{A}{2}\\cos\\frac{A}{2}}{2\\cos^2\\frac{A}{2}} + \\frac{2\\sin^2\\frac{A}{2}}{2\\sin\\frac{A}{2}\\cos\\frac{A}{2}} = \\tan\\frac{A}{2} + \\tan\\frac{A}{2} = 2\\tan\\frac{A}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q38",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "CU A 17-18"
        },
        {
          "typeId": 30706,
          "prompt": "$\\cos\\theta = \\frac{12}{13}$ হলে $\\tan\\theta$ এর মান কত?",
          "options": [
            "$\\pm\\frac{13}{12}$",
            "$\\pm\\frac{5}{12}$",
            "$\\frac{13}{12}$",
            "$\\frac{25}{144}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\pm\\frac{5}{12}$।",
            "steps": [
              "$\\sin\\theta = \\pm\\sqrt{1 - \\frac{144}{169}} = \\pm\\frac{5}{13} \\therefore \\tan\\theta = \\pm\\frac{5}{12}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q39",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JU A 23-24 SET-L"
        },
        {
          "typeId": 30706,
          "prompt": "$3\\sec^4\\theta + 8 = 10\\sec^2\\theta$ হলে $\\tan\\theta$ এর মান কত?",
          "options": [
            "$\\pm\\frac{1}{\\sqrt{3}}$",
            "$\\pm 1$",
            "$\\pm\\frac{1}{\\sqrt{2}}$",
            "$\\pm\\frac{1}{\\sqrt{3}}, \\pm 1$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\pm\\frac{1}{\\sqrt{3}}, \\pm 1$।",
            "steps": [
              "$3(1 + \\tan^2\\theta)^2 + 8 - 10(1 + \\tan^2\\theta) = 0 \\Rightarrow 3\\tan^4\\theta - 4\\tan^2\\theta + 1 = 0 \\Rightarrow (\\tan^2\\theta - 1)(3\\tan^2\\theta - 1) = 0 \\Rightarrow \\tan\\theta = \\pm 1, \\pm\\frac{1}{\\sqrt{3}}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q40",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JU A 23-24 SET-L"
        },
        {
          "typeId": 30706,
          "prompt": "$\\cos(-4380^\\circ) =$ ?",
          "options": [
            "$0$",
            "$\\sqrt{3}/2$",
            "$1/2$",
            "$1/\\sqrt{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$1/2$।",
            "steps": [
              "$\\cos(-4380^\\circ) = \\cos 4380^\\circ = \\cos(12 \\times 360^\\circ + 60^\\circ) = \\cos 60^\\circ = \\frac{1}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q41",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "CU A 16-17"
        },
        {
          "typeId": 30706,
          "prompt": "$\\cos 40^{\\circ} + \\cos 80^{\\circ} + \\cos 160^{\\circ}$-এর মান কত?",
          "options": [
            "$-1$",
            "$1$",
            "$\\frac{1}{2}$",
            "$0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$0$।",
            "steps": [
              "$\\cos 40^\\circ + \\cos 80^\\circ + \\cos 160^\\circ = 2\\cos 60^\\circ \\cos 20^\\circ + \\cos(180^\\circ - 20^\\circ) = \\cos 20^\\circ - \\cos 20^\\circ = 0$। (শুদ্ধি নোট: চর্চায় এই প্রশ্নের ব্যাখ্যা দেওয়া ছিল না।)"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q42",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "RU C 20-21 (SET 1)"
        },
        {
          "typeId": 30706,
          "prompt": "$\\sin 5^\\circ = p$ হলে $\\sin 10^\\circ$ এর মান কোনটি?",
          "options": [
            "$2p$",
            "$p^2 - 1$",
            "$2p\\sqrt{p^2 - 1}$",
            "None"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "None।",
            "steps": [
              "$\\sin 10^\\circ = 2\\sin 5^\\circ \\cos 5^\\circ = 2p\\sqrt{1 - p^2}$। অপশন গ-তে $2p\\sqrt{p^2 - 1}$ আছে যা সঠিক নয়, তাই সঠিক উত্তর None।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q43",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "RU C 20-21 (SET 1)"
        },
        {
          "typeId": 30706,
          "prompt": "যদি $\\cot\\theta = 2$ হয়, তবে $10\\sin 2\\theta - 6\\tan 2\\theta$ এর মান হবে-",
          "options": [
            "$1$",
            "$3$",
            "$2$",
            "$0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$0$।",
            "steps": [
              "$\\tan\\theta = \\frac{1}{2}$। $10 \\cdot \\frac{2\\tan\\theta}{1 + \\tan^2\\theta} - 6 \\cdot \\frac{2\\tan\\theta}{1 - \\tan^2\\theta} = 10 \\cdot \\frac{1}{5/4} - 6 \\cdot \\frac{1}{3/4} = 8 - 8 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q44",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "BUET 11-12, JU A 22-23 SET-G"
        },
        {
          "typeId": 30706,
          "prompt": "$\\tan\\theta = \\frac{1}{2}$ হলে $\\sin 2\\theta$ এর মান কোনটি ?",
          "options": [
            "$\\frac{3}{4}$",
            "$\\frac{4}{3}$",
            "$\\frac{5}{4}$",
            "$\\frac{4}{5}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\frac{4}{5}$।",
            "steps": [
              "$\\sin 2\\theta = \\frac{2\\tan\\theta}{1 + \\tan^2\\theta} = \\frac{2 \\times \\frac{1}{2}}{1 + \\frac{1}{4}} = \\frac{1}{5/4} = \\frac{4}{5}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q45",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "RU C 20-21 (SET 2), MB 22"
        },
        {
          "typeId": 30706,
          "prompt": "$\\sin(A - 30^\\circ) + \\sin(150^\\circ + A)$ এর মান-",
          "options": [
            "$-\\frac{1}{2}\\cos A$",
            "$0$",
            "$\\cos A$",
            "$\\sin A$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$0$।",
            "steps": [
              "$\\sin(150^\\circ + A) = \\sin(180^\\circ - (30^\\circ - A)) = \\sin(30^\\circ - A) = -\\sin(A - 30^\\circ)$। সুতরাং যোগফল $= 0$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q46",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "DIN.B 23, SB 23, ISCM 24, DU A 16-17, অসীম স্যার"
        },
        {
          "typeId": 30706,
          "prompt": "What is $\\cot\\left(\\frac{A}{2}\\right) - \\tan\\left(\\frac{A}{2}\\right)$ equal to ?",
          "options": [
            "$\\tan A$",
            "$\\cot A$",
            "$2\\tan A$",
            "$2\\cot A$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$2\\cot A$।",
            "steps": [
              "$\\frac{\\cos(A/2)}{\\sin(A/2)} - \\frac{\\sin(A/2)}{\\cos(A/2)} = \\frac{\\cos^2(A/2) - \\sin^2(A/2)}{\\sin(A/2)\\cos(A/2)} = \\frac{2\\cos A}{\\sin A} = 2\\cot A$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q47",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "হানি নাটস"
        },
        {
          "typeId": 30706,
          "prompt": "$9\\theta = \\pi$ হলে, $\\cos\\theta \\cos 2\\theta \\cos 4\\theta$ এর মান কত ?",
          "options": [
            "$\\frac{1}{9}$",
            "$\\frac{1}{8}$",
            "$8$",
            "$9$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\frac{1}{8}$।",
            "steps": [
              "$\\frac{2\\sin\\theta \\cos\\theta \\cos 2\\theta \\cos 4\\theta}{2\\sin\\theta} = \\frac{\\sin 8\\theta}{8\\sin\\theta} = \\frac{\\sin(\\pi - \\theta)}{8\\sin\\theta} = \\frac{1}{8}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q48",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "AHC 23, DU A 16-17, কেতাব স্যার"
        },
        {
          "typeId": 30706,
          "prompt": "যদি $x^2 - x + 5 = 0$ সমীকরণের মূলদ্বয় $\\tan A$ এবং $\\tan B$ হয় তবে $\\sin^2(A + B)$ এর মান কোনটি?",
          "options": [
            "$\\frac{1}{17}$",
            "$-\\frac{1}{17}$",
            "$\\frac{1}{18}$",
            "$-\\frac{1}{18}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\frac{1}{17}$।",
            "steps": [
              "$\\tan A + \\tan B = 1$ এবং $\\tan A \\tan B = 5$। $\\tan(A + B) = \\frac{1}{1 - 5} = -\\frac{1}{4} \\Rightarrow \\cot(A + B) = -4$। $\\csc^2(A + B) = 1 + 16 = 17 \\Rightarrow \\sin^2(A + B) = \\frac{1}{17}$। (শুদ্ধি নোট: সমীকরণ $x^2 - x + 5 = 0$-এর নিশ্চায়ক $D = (-1)^2 - 4(1)(5) = -19 < 0$, তাই বাস্তব কোণের জন্য $\\tan A, \\tan B$ বিদ্যমান নয়; তবে ভিয়েটার সূত্র প্রয়োগে বীজগাণিতিক মান $\\frac{1}{17}$ পাওয়া যায়।)"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q49",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JU A 22-23 SET-P"
        },
        {
          "typeId": 30706,
          "prompt": "$\\tan\\theta + \\sec\\theta = x$ হলে, $\\sin\\theta$ এর মান কত?",
          "options": [
            "$\\frac{x^2 + 1}{x^2 - 1}$",
            "$\\frac{x^2 - 1}{x^2 + 1}$",
            "$\\frac{x - 1}{x^2 + 1}$",
            "$\\frac{1 - x^2}{1 + x^2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\frac{x^2 - 1}{x^2 + 1}$।",
            "steps": [
              "$\\frac{1 + \\sin\\theta}{\\cos\\theta} = x \\Rightarrow \\frac{(1 + \\sin\\theta)^2}{1 - \\sin^2\\theta} = x^2 \\Rightarrow \\frac{1 + \\sin\\theta}{1 - \\sin\\theta} = x^2 \\Rightarrow \\sin\\theta = \\frac{x^2 - 1}{x^2 + 1}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q50",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "RU C 20-21 (SET 2)"
        },
        {
          "typeId": 30706,
          "prompt": "$f(x) = \\cos x$ হলে $f\\left(\\cot^{-1}\\left(\\frac{3}{4}\\right)\\right)$ এর মান কত?",
          "options": [
            "$\\frac{4}{3}$",
            "$\\frac{3}{5}$",
            "$\\frac{4}{5}$",
            "$\\frac{3}{4}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\frac{3}{5}$।",
            "steps": [
              "$\\cos\\left(\\cot^{-1}\\frac{3}{4}\\right) = \\cos\\left(\\cos^{-1}\\frac{3}{5}\\right) = \\frac{3}{5}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q51",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JU A 21-22 SET F"
        },
        {
          "typeId": 30706,
          "prompt": "$\\sin 20^\\circ + \\cos 20^\\circ$ এর মান কত?",
          "options": [
            "$\\sqrt{2}\\cos 25^\\circ$",
            "$\\sqrt{2}\\sin 25^\\circ$",
            "$\\frac{1}{\\sqrt{2}}\\sin 25^\\circ$",
            "$\\frac{1}{\\sqrt{2}}\\cos 25^\\circ$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\sqrt{2}\\cos 25^\\circ$।",
            "steps": [
              "$\\cos 70^\\circ + \\cos 20^\\circ = 2\\cos 45^\\circ \\cos 25^\\circ = \\sqrt{2}\\cos 25^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q52",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "CB 22, RUMC 24, DU A 14-15"
        },
        {
          "typeId": 30706,
          "prompt": "$\\tan\\left(\\frac{3\\pi}{2} - \\frac{\\pi}{6}\\right)$ এর মান কত?",
          "options": [
            "$\\sqrt{2}$",
            "$\\sqrt{3}$",
            "$2$",
            "$\\frac{2}{3}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\sqrt{3}$।",
            "steps": [
              "$\\tan\\left(\\frac{3\\pi}{2} - \\frac{\\pi}{6}\\right) = \\cot\\frac{\\pi}{6} = \\sqrt{3}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q53",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JU A 19-20 SET-C"
        },
        {
          "typeId": 30706,
          "prompt": "যদি $x = p\\sin(\\theta + 45^{\\circ})$ এবং $y = p\\sin(\\theta - 45^{\\circ})$ হয় তবে $x^{2} + y^{2} =$ ?",
          "options": [
            "$1$",
            "$p$",
            "$p^{2}$",
            "$2p^{2}\\sin^{2}(\\theta + 45^{\\circ})$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$p^{2}$।",
            "steps": [
              "$\\sin(\\theta - 45^\\circ) = -\\cos(\\theta + 45^\\circ)$। সুতরাং $x^2 + y^2 = p^2\\sin^2(\\theta + 45^\\circ) + p^2\\cos^2(\\theta + 45^\\circ) = p^2$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q54",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "RU C 15-16"
        },
        {
          "typeId": 30706,
          "prompt": "$P + Q = \\frac{\\pi}{4}$ হলে $(1 + \\tan P)(1 + \\tan Q) =$ ?",
          "options": [
            "$1$",
            "$3$",
            "$2$",
            "$-2$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$2$।",
            "steps": [
              "$\\tan(P + Q) = 1 \\Rightarrow \\tan P + \\tan Q + \\tan P \\tan Q = 1 \\Rightarrow (1 + \\tan P)(1 + \\tan Q) = 2$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q55",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JU A 17-18 SET 1"
        },
        {
          "typeId": 30706,
          "prompt": "$\\sin 65^\\circ + \\cos 65^\\circ =$ ?",
          "options": [
            "$\\frac{\\sqrt{3}}{2}\\cos 40^\\circ$",
            "$\\frac{1}{2}\\sin 20^\\circ$",
            "$\\frac{\\sqrt{3}}{2}\\sin 40^\\circ$",
            "$\\sqrt{2}\\cos 20^{\\circ}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\sqrt{2}\\cos 20^{\\circ}$।",
            "steps": [
              "$\\sin 65^\\circ + \\sin 25^\\circ = 2\\sin\\frac{65^\\circ + 25^\\circ}{2}\\cos\\frac{65^\\circ - 25^\\circ}{2} = 2\\sin 45^\\circ \\cos 20^\\circ = \\sqrt{2}\\cos 20^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q56",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "DB 22, RU C 12-13"
        },
        {
          "typeId": 30706,
          "prompt": "$\\sin 150^\\circ =$ ?",
          "options": [
            "$1/\\sqrt{2}$",
            "$-(1/2)$",
            "$1/2$",
            "$-(1/\\sqrt{2})$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$1/2$।",
            "steps": [
              "$\\sin 150^\\circ = \\sin(180^\\circ - 30^\\circ) = \\sin 30^\\circ = \\frac{1}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q57",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JU A 16-17 SET 3"
        },
        {
          "typeId": 30706,
          "prompt": "$\\cos A = \\frac{12}{13}$ হলে $\\tan A$ এর মান কত?",
          "options": [
            "$\\pm 12/13$",
            "$\\pm 5/12$",
            "$\\pm 15/12$",
            "$\\pm 13/12$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\pm 5/12$।",
            "steps": [
              "$\\sin A = \\pm\\sqrt{1 - \\frac{144}{169}} = \\pm\\frac{5}{13} \\therefore \\tan A = \\pm\\frac{5}{12}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q58",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "RU C 10-11"
        },
        {
          "typeId": 30706,
          "prompt": "যদি $\\sin A = \\frac{4}{5}, \\cos B = \\frac{12}{13}$ এবং $A$ ও $B$ উভয় কোণই একই চতুর্ভাগে অবস্থিত হয় তবে $\\sin 2A$ এর মান কত?",
          "options": [
            "$-\\frac{24}{25}$",
            "$\\frac{24}{25}$",
            "$-\\frac{8}{5}$",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\frac{24}{25}$।",
            "steps": [
              "$\\sin A > 0$ ও $\\cos B > 0$ একই চতুর্ভাগে (১ম চতুর্ভাগ) হওয়ায় $\\cos A = \\frac{3}{5}$। $\\therefore \\sin 2A = 2\\sin A \\cos A = 2 \\cdot \\frac{4}{5} \\cdot \\frac{3}{5} = \\frac{24}{25}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q59",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JU A 15-16 SET 1"
        },
        {
          "typeId": 30706,
          "prompt": "$\\sin^{2}\\left(\\frac{\\pi}{7}\\right) + \\sin^{2}\\left(\\frac{5\\pi}{14}\\right) + \\sin^{2}\\left(\\frac{8\\pi}{14}\\right) + \\sin^{2}\\left(\\frac{9\\pi}{14}\\right)$ এর মান কত?",
          "options": [
            "$\\frac{7}{4}$",
            "$\\frac{\\pi}{2}$",
            "$\\frac{\\pi}{3}$",
            "$\\frac{3\\pi}{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\frac{7}{4}$।",
            "steps": [
              "$\\sin^2\\frac{5\\pi}{14} = \\cos^2\\frac{\\pi}{7}$ এবং $\\sin^2\\frac{9\\pi}{14} = \\cos^2\\frac{\\pi}{7}$। (শুদ্ধি নোট: প্রশ্নে $\\frac{8\\pi}{14}$ সম্ভবত $\\frac{8\\pi}{7}$ এর টাইপো; $\\frac{8\\pi}{7}$ হলে যোগফল $= 2$ হয়। প্রদত্ত $\\frac{8\\pi}{14} = \\frac{4\\pi}{7}$ ধরলে গাণিতিক মান $\\approx 2.7622$, অর্থাৎ কোনো অপশনের সাথে মেলে না; চর্চায় উত্তর ক $\\frac{7}{4}$ চিহ্নিত রয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q60",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "RU H 16-17, অসীম স্যার"
        },
        {
          "typeId": 30706,
          "prompt": "If $\\cos 4\\theta = 7/18$, then $\\cos 2\\theta =$ ?",
          "options": [
            "$-2$",
            "$1$",
            "$-5/6$",
            "$4$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$-5/6$।",
            "steps": [
              "$2\\cos^2 2\\theta - 1 = \\frac{7}{18} \\Rightarrow 2\\cos^2 2\\theta = \\frac{25}{18} \\Rightarrow \\cos^2 2\\theta = \\frac{25}{36} \\Rightarrow \\cos 2\\theta = \\pm\\frac{5}{6}$। অপশন অনুযায়ী $-\\frac{5}{6}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q61",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JU A 15-16 SET 4"
        },
        {
          "typeId": 30706,
          "prompt": "$\\tan 20^\\circ + \\tan 25^\\circ + \\tan 20^\\circ \\tan 25^\\circ =$ ?",
          "options": [
            "$0$",
            "$1$",
            "$1/2$",
            "$-1$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\tan(25^\\circ + 20^\\circ) = \\tan 45^\\circ = 1 \\Rightarrow \\tan 25^\\circ + \\tan 20^\\circ + \\tan 20^\\circ \\tan 25^\\circ = 1$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q62",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "RU H 15-16"
        },
        {
          "typeId": 30706,
          "prompt": "$\\frac{\\cos 27^{\\circ} - \\cos 63^{\\circ}}{\\cos 27^{\\circ} + \\cos 63^{\\circ}} =$ ?",
          "options": [
            "$\\sin 18^{\\circ}$",
            "$\\cot 18^{\\circ}$",
            "$\\cos 18^{\\circ}$",
            "$\\tan 18^{\\circ}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\tan 18^{\\circ}$।",
            "steps": [
              "$\\frac{\\cos 27^\\circ - \\sin 27^\\circ}{\\cos 27^\\circ + \\sin 27^\\circ} = \\frac{1 - \\tan 27^\\circ}{1 + \\tan 27^\\circ} = \\tan(45^\\circ - 27^\\circ) = \\tan 18^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q63",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JCC 24, MGCC 23, RUET 10-11, RU H 14-15, কেতাব স্যার"
        },
        {
          "typeId": 30706,
          "prompt": "$\\cos 198^\\circ + \\sin 432^\\circ + \\tan 12^\\circ + \\tan 168^\\circ$ এর মান-",
          "options": [
            "$0$",
            "$-1$",
            "$1$",
            "$\\frac{1}{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$0$।",
            "steps": [
              "$\\cos 198^\\circ + \\sin(7 \\times 90^\\circ - 198^\\circ) + \\tan(180^\\circ - 12^\\circ) + \\tan 12^\\circ = \\cos 198^\\circ - \\cos 198^\\circ - \\tan 12^\\circ + \\tan 12^\\circ = 0$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q64",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "BUTEX 13-14, DU A 09-10"
        },
        {
          "typeId": 30706,
          "prompt": "ফাংশনের সর্বোচ্চ মান কত? $F(x) = 1 + \\sqrt{\\sin^{2} x + 1}$",
          "options": [
            "$1 + \\sqrt{1.5}$",
            "$2$",
            "$1 + \\sqrt{2}$",
            "$3\\sqrt{3}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$1 + \\sqrt{2}$।",
            "steps": [
              "$\\sin^2 x$ এর সর্বোচ্চ মান $1$। সুতরাং $F(x)_{\\max} = 1 + \\sqrt{1 + 1} = 1 + \\sqrt{2}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q65",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "RU H 14-15, অসীম স্যার, কেতাব স্যার"
        },
        {
          "typeId": 30706,
          "prompt": "$\\theta = \\pi/20$ হলে $\\cot\\theta \\cdot \\cot 3\\theta \\dots \\cot 19\\theta =$ ?",
          "options": [
            "$1$",
            "$-1$",
            "$2$",
            "$3$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$-1$।",
            "steps": [
              "$\\theta = \\frac{\\pi}{20}$ হলে $\\cot\\theta\\cot 9\\theta = 1$, $\\cot 3\\theta\\cot 7\\theta = 1$, $\\cot 5\\theta = 1$; অপরপক্ষে $\\cot(10\\theta + m\\theta) = -\\tan m\\theta$ হওয়ায় $11\\theta, 13\\theta, 15\\theta, 17\\theta, 19\\theta$ এই ৫টি পদ থেকে $(-1)^5 \\tan\\theta\\tan 3\\theta\\tan 5\\theta\\tan 7\\theta\\tan 9\\theta = -1$ পাওয়া যায়। ফলে সম্পূর্ণ গুণফল $= 1 \\times (-1) = -1$। (শুদ্ধি নোট: পাইথনে যাচাইকৃত মান $\\prod_{k=0}^{9}\\cot\\left(\\frac{(2k+1)\\pi}{20}\\right) = -1$।)"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q66",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "RU H 12-13"
        },
        {
          "typeId": 30706,
          "prompt": "$\\sin^{2} 10^{\\circ} + \\sin^{2} 20^{\\circ} + \\dots + \\sin^{2} 80^{\\circ} + \\sin^{2} 90^{\\circ}$ এর মান -",
          "options": [
            "$5$",
            "$6$",
            "$4$",
            "$3$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$5$।",
            "steps": [
              "$(\\sin^2 10^\\circ + \\sin^2 80^\\circ) + (\\sin^2 20^\\circ + \\sin^2 70^\\circ) + (\\sin^2 30^\\circ + \\sin^2 60^\\circ) + (\\sin^2 40^\\circ + \\sin^2 50^\\circ) + \\sin^2 90^\\circ = 1 + 1 + 1 + 1 + 1 = 5$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q67",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "DU A 08-09, DU A 04-05, অসীম স্যার"
        },
        {
          "typeId": 30706,
          "prompt": "$\\cos\\theta = 4/5$, $\\frac{1 - \\tan^2\\theta}{1 + \\tan^2\\theta}$ এর মান কত?",
          "options": [
            "$5/14$",
            "$7/25$",
            "$-5/14$",
            "$5/15$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$7/25$।",
            "steps": [
              "$\\frac{1 - \\tan^2\\theta}{1 + \\tan^2\\theta} = \\cos 2\\theta = 2\\cos^2\\theta - 1 = 2 \\times \\frac{16}{25} - 1 = \\frac{7}{25}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q68",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "MBSTU A 19-20"
        },
        {
          "typeId": 30706,
          "prompt": "$\\log_2 2 + \\log_2 4 + \\log_2 8 =$ ?",
          "options": [
            "$2$",
            "$4$",
            "$6$",
            "$8$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$6$।",
            "steps": [
              "$\\log_2(2 \\times 4 \\times 8) = \\log_2(2^6) = 6$। (শুদ্ধি নোট: প্রশ্নটি লগারিদম অধ্যায়ের অন্তর্ভুক্ত; চর্চায় এটি ত্রিকোণমিতি অধ্যায়ে ভুলভাবে শ্রেণিবদ্ধ হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q69",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "RU H 16-17"
        },
        {
          "typeId": 30706,
          "prompt": "$\\cos^2 30^\\circ + \\cos^2 60^\\circ + \\dots + \\cos^2 180^\\circ$ এর মান-",
          "options": [
            "$0$",
            "$2$",
            "$3$",
            "$4$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$3$।",
            "steps": [
              "$\\frac{3}{4} + \\frac{1}{4} + 0 + \\frac{1}{4} + \\frac{3}{4} + 1 = 3$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q70",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "DU A 06-07"
        },
        {
          "typeId": 30706,
          "prompt": "যদি $\\cos A = \\frac{4}{5}$ হয়, তবে $\\frac{1 + \\tan^2 A}{1 - \\tan^2 A}$ এর মান-",
          "options": [
            "$\\frac{-25}{7}$",
            "$\\frac{7}{5}$",
            "$\\frac{25}{7}$",
            "$\\frac{-7}{5}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\frac{25}{7}$।",
            "steps": [
              "$\\tan^2 A = \\sec^2 A - 1 = \\frac{25}{16} - 1 = \\frac{9}{16}$। $\\therefore \\frac{1 + 9/16}{1 - 9/16} = \\frac{25}{7}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q71",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "JUST 18-19"
        },
        {
          "typeId": 30706,
          "prompt": "$n$ পূর্ণ সংখ্যা হলে, $\\sin{n\\pi + (-1)^n \\frac{\\pi}{6}}$ এর মান কত?",
          "options": [
            "$1/2$",
            "$\\sqrt{3}/2$",
            "$1/\\sqrt{2}$",
            "$1$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$1/2$।",
            "steps": [
              "$n$ জোড় হলে $\\sin(2k\\pi + \\frac{\\pi}{6}) = \\frac{1}{2}$ এবং $n$ বিজোড় হলে $\\sin((2k+1)\\pi - \\frac{\\pi}{6}) = \\frac{1}{2}$। তাই সকল পূর্ণসংখ্যা $n$ এর জন্য মান $\\frac{1}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q72",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "CB 22, SB 19, CCC 24, NDCD 24, DCC 24, DC 23, ISCM 23, BMARPC 23, ACC 23, MC 23, JU A 10-11 SET 5, SUST A 15-16"
        },
        {
          "typeId": 30706,
          "prompt": "$\\cos 420^\\circ \\cdot \\cos 390^\\circ + \\sin(-300^\\circ) \\cdot \\sin(-330^\\circ)$ এর মান কত?",
          "options": [
            "$1$",
            "$0$",
            "$1$",
            "$\\sqrt{3}/2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\sqrt{3}/2$।",
            "steps": [
              "$\\cos 60^\\circ \\cos 30^\\circ + \\sin 60^\\circ \\sin 30^\\circ = \\cos(60^\\circ - 30^\\circ) = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$। (শুদ্ধি নোট: অপশন ক ও গ উভয়ই $1$ (চর্চার ডুপ্লিকেট অপশন)।)"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q73",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "DU A 05-06, DU A 01-02"
        },
        {
          "typeId": 30706,
          "prompt": "$\\sec\\theta + \\tan\\theta = 5$ হলে $\\sec\\theta - \\tan\\theta =$ ?",
          "options": [
            "$0$",
            "$1/5$",
            "$5$",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$1/5$।",
            "steps": [
              "$(\\sec\\theta + \\tan\\theta)(\\sec\\theta - \\tan\\theta) = 1 \\Rightarrow \\sec\\theta - \\tan\\theta = \\frac{1}{5}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q74",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "RU F 11-12"
        },
        {
          "typeId": 30706,
          "prompt": "$\\cos 675^\\circ + \\sin(-11385^\\circ)$ সমান-",
          "options": [
            "$\\frac{1}{2}$",
            "$\\frac{1}{\\sqrt{2}}$",
            "$-\\sqrt{2}$",
            "$\\sqrt{2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মান নির্ণয়",
            "whyThisValue": "$\\sqrt{2}$।",
            "steps": [
              "$\\cos 675^\\circ = \\cos(720^\\circ - 45^\\circ) = \\cos 45^\\circ = \\frac{1}{\\sqrt{2}}$। $\\sin(-11385^\\circ) = -\\sin(31 \\times 360^\\circ + 225^\\circ) = -\\sin 225^\\circ = \\frac{1}{\\sqrt{2}}$। যোগফল $= \\frac{1}{\\sqrt{2}} + \\frac{1}{\\sqrt{2}} = \\sqrt{2}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t6:q75",
          "formulaIndex": 0,
          "formulaLabel": "মান নির্ণয়",
          "sourceTag": "DU A 03-04"
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "ch07-trigonometry:t7",
      "title": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
      "questions": [
        {
          "typeId": 30707,
          "prompt": "$A + B + C = \\frac{\\pi}{2}$ এবং $\\sin B \\sin C = -\\sin A$ হলে $\\cot A + \\cot B + \\cot C =$ কত?",
          "options": [
            "$-1$",
            "$0$",
            "$1$",
            "$2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "$0$।",
            "steps": [
              "$B + C = \\frac{\\pi}{2} - A$। $\\cot B + \\cot C = \\frac{\\sin(B + C)}{\\sin B \\sin C} = \\frac{\\cos A}{-\\sin A} = -\\cot A$। $\\therefore \\cot A + \\cot B + \\cot C = \\cot A - \\cot A = 0$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q1",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "KhU Unit-A 2025-26, KhU A 25-26"
        },
        {
          "typeId": 30707,
          "prompt": "কোন ত্রিভুজের তিন বাহুর দৈর্ঘ্য যথাক্রমে $3, 5, 7\\text{ cm}$ হলে, বৃহত্তম কোণ কোনটি?",
          "options": [
            "$30^{\\circ}$",
            "$60^{\\circ}$",
            "$90^{\\circ}$",
            "$120^{\\circ}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "$120^{\\circ}$।",
            "steps": [
              "ধরি $a = 3, b = 5, c = 7$। বৃহত্তম বাহুর বিপরীত কোণ $C$ হলে $\\cos C = \\frac{3^2 + 5^2 - 7^2}{2 \\times 3 \\times 5} = -\\frac{15}{30} = -\\frac{1}{2} \\therefore C = 120^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q2",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "FET 22-23"
        },
        {
          "typeId": 30707,
          "prompt": "$\\triangle ABC$ এ $\\cos A + \\cos B = \\sin C$ হলে, ত্রিভুজটির নাম কী?",
          "options": [
            "সুক্ষ্মকোণী",
            "স্থূলকোণী",
            "সমকোণী",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "সমকোণী।",
            "steps": [
              "$2\\cos\\frac{A+B}{2}\\cos\\frac{B-A}{2} = 2\\sin\\frac{C}{2}\\cos\\frac{C}{2} \\Rightarrow \\sin\\frac{C}{2}\\cos\\frac{B-A}{2} = \\sin\\frac{C}{2}\\cos\\frac{C}{2} \\Rightarrow \\cos\\frac{B-A}{2} = \\cos\\frac{C}{2} \\Rightarrow |B - A| = C$। $B - A = C$ নিলে $B = A + C \\Rightarrow 2B = \\pi \\Rightarrow B = \\frac{\\pi}{2}$ (অথবা $A = \\frac{\\pi}{2}$)। $\\therefore$ ত্রিভুজটি সমকোণী।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q3",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "KhU A 19-20"
        },
        {
          "typeId": 30707,
          "prompt": "একটি ত্রিভূজের $a, b, c$ তিনটি বাহুর দৈর্ঘ্য যথাক্রমে $3, 5, 7$ হলে, $\\angle c =$ ?",
          "options": [
            "$120^{\\circ}$",
            "$\\cos^{-1}\\left(\\frac{11}{14}\\right)$",
            "$\\cos^{-1}\\left(\\frac{13}{14}\\right)$",
            "$\\sin^{-1}\\left(\\frac{11}{14}\\right)$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "$120^{\\circ}$।",
            "steps": [
              "$\\angle C = \\cos^{-1}\\frac{3^2 + 5^2 - 7^2}{2 \\cdot 3 \\cdot 5} = \\cos^{-1}\\left(-\\frac{1}{2}\\right) = 120^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q4",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "DU A 24-25"
        },
        {
          "typeId": 30707,
          "prompt": "কোন ত্রিভুজের বাহুগুলোর দৈর্ঘ্য $5, 6, 7$ একক হলে, ত্রিভুজটির ক্ষেত্রফল কোনটি?",
          "options": [
            "$6\\sqrt{6}$",
            "$12\\sqrt{6}$",
            "$3\\sqrt{6}$",
            "$5\\sqrt{6}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "$6\\sqrt{6}$।",
            "steps": [
              "অর্ধপরিসীমা $s = \\frac{5 + 6 + 7}{2} = 9$। ক্ষেত্রফল $= \\sqrt{9(9-5)(9-6)(9-7)} = \\sqrt{9 \\times 4 \\times 3 \\times 2} = 6\\sqrt{6}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q5",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "JU A 24-25 [Set : 4]"
        },
        {
          "typeId": 30707,
          "prompt": "কোনো ত্রিভুজের বাহুগুলোর দৈর্ঘ্য $5, 12, 13$ একক হলে, ত্রিভুজটি-",
          "options": [
            "স্থুলকোণী",
            "সমকোণী",
            "সূক্ষ্মকোণী",
            "সবকয়টি"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "সমকোণী।",
            "steps": [
              "$5^2 + 12^2 = 25 + 144 = 169 = 13^2$, তাই বৃহত্তম বাহুর বিপরীত কোণ $90^\\circ$। অতএব ত্রিভুজটি সমকোণী।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q6",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "JU A 24-25 SET-7"
        },
        {
          "typeId": 30707,
          "prompt": "একক ব্যাসার্ধের বৃত্তে অন্তর্লিখিত একটি সমবাহু ত্রিভুজের বাহুর দৈর্ঘ্য-",
          "options": [
            "$\\frac{3}{2}$ units",
            "$\\frac{\\sqrt{3}}{2}$ units",
            "$\\sqrt{3}$ units",
            "$1$ units"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "$\\sqrt{3}$ units।",
            "steps": [
              "$a = 2R\\sin 60^\\circ = 2 \\times 1 \\times \\frac{\\sqrt{3}}{2} = \\sqrt{3}$ units।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q7",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "JU A 23-24 SET-N"
        },
        {
          "typeId": 30707,
          "prompt": "$ABC$ ত্রিভুজে $a : b : c = 3 : 7 : 5$ হলে $B$ কোণের মান কত?",
          "options": [
            "$30^\\circ$",
            "$60^\\circ$",
            "$90^\\circ$",
            "$120^\\circ$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "$120^\\circ$।",
            "steps": [
              "$\\cos B = \\frac{3^2 + 5^2 - 7^2}{2 \\times 3 \\times 5} = -\\frac{1}{2} = \\cos 120^\\circ \\Rightarrow B = 120^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q8",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "JU A 23-24 SET-N"
        },
        {
          "typeId": 30707,
          "prompt": "$ABC$ একটি সমকোণী ত্রিভুজ হলে $\\cos^2 A + \\cos^2 B + \\cos^2 C$ এর মান কোনটি?",
          "options": [
            "$\\frac{1}{2}$",
            "$1$",
            "$0$",
            "$-1$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "$1$।",
            "steps": [
              "ধরি $\\angle B = 90^\\circ$, তাহলে $\\angle C = 90^\\circ - A$। $\\cos^2 A + \\cos^2 90^\\circ + \\cos^2(90^\\circ - A) = \\cos^2 A + 0 + \\sin^2 A = 1$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q9",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "JU A 23-24 SET-N"
        },
        {
          "typeId": 30707,
          "prompt": "একটি ত্রিভুজের বাহুত্রয় $5, 12$ এবং $13$ সে.মি. হলে ত্রিভুজটি হবে-",
          "options": [
            "স্থূলকোণী",
            "সূক্ষ্মকোণী",
            "সমকোণী",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "সমকোণী।",
            "steps": [
              "$5^2 + 12^2 = 169 = 13^2$, তাই বৃহত্তম বাহুর বিপরীত কোণ $90^\\circ$। $\\therefore$ ত্রিভুজটি সমকোণী।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q10",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "JU A 23-24 SET-M"
        },
        {
          "typeId": 30707,
          "prompt": "$A + B + C = \\frac{\\pi}{2}$ এবং $\\sin B \\cdot \\sin C = -\\sin A$ হলে, $\\cot A + \\cot B + \\cot C$ এর মান কোনটি?",
          "options": [
            "$-1$",
            "$0$",
            "$1$",
            "$2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "$0$।",
            "steps": [
              "$\\cot A + \\cot B + \\cot C = \\cot A + \\frac{\\sin(B + C)}{\\sin B \\sin C} = \\cot A + \\frac{\\cos A}{-\\sin A} = \\cot A - \\cot A = 0$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q11",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "JU A 23-24 SET-P"
        },
        {
          "typeId": 30707,
          "prompt": "একক ব্যাসার্ধের বৃত্তে অর্ন্তলিখিত একটি সমবাহু ত্রিভুজের বাহুর দৈর্ঘ্য-",
          "options": [
            "$\\frac{3}{2}$ units",
            "$\\frac{\\sqrt{3}}{2}$ units",
            "$\\sqrt{3}$ units",
            "$1$ units"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "$\\sqrt{3}$ units।",
            "steps": [
              "$\\frac{a}{\\sin A} = 2R \\Rightarrow a = 2 \\times 1 \\times \\sin 60^\\circ = \\sqrt{3}$ units।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q12",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "BCPC 23, DU A 13-14, অসীম স্যার"
        },
        {
          "typeId": 30707,
          "prompt": "$1, 1, \\sqrt{2}$ মানের তিনটি বল $A, B, C$ একটি বস্তুকে সাম্যাবস্থায় রাখে। $B$ ও $C$ এর অন্তর্ভুক্ত কোণ কত?",
          "options": [
            "$90^\\circ$",
            "$60^\\circ$",
            "$45^\\circ$",
            "$0^\\circ$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "$45^\\circ$।",
            "steps": [
              "সাম্যাবস্থার জন্য $B$ ও $C$ এর লব্ধি $A$ এর সমান ও বিপরীত: $1^2 = 1^2 + (\\sqrt{2})^2 + 2 \\cdot 1 \\cdot \\sqrt{2} \\cos\\alpha \\Rightarrow \\cos\\alpha = -\\frac{1}{\\sqrt{2}} \\Rightarrow \\alpha = 135^\\circ$। (শুদ্ধি নোট: প্রশ্নটি স্থিতিবিদ্যা অধ্যায়ের অন্তর্ভুক্ত। সঠিক অন্তর্ভুক্ত কোণ $135^\\circ$, কিন্তু চর্চায় উত্তর গ $45^\\circ$ চিহ্নিত রয়েছে যা সম্পূরক কোণের ত্রুটি।)"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q13",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "RU C 14-15"
        },
        {
          "typeId": 30707,
          "prompt": "$\\triangle ABC$ এ $\\cos A = \\sin B - \\cos C$ হলে ত্রিভুজটি হবে-",
          "options": [
            "স্থূলকোণী",
            "সমকোণী",
            "সূক্ষ্মকোণী",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "সমকোণী।",
            "steps": [
              "$\\cos A + \\cos C = \\sin B \\Rightarrow 2\\cos\\frac{A+C}{2}\\cos\\frac{A-C}{2} = 2\\sin\\frac{B}{2}\\cos\\frac{B}{2} \\Rightarrow \\cos\\frac{A-C}{2} = \\cos\\frac{B}{2} \\Rightarrow A - C = \\pm B$। ফলে $A = \\frac{\\pi}{2}$ অথবা $C = \\frac{\\pi}{2}$, অর্থাৎ ত্রিভুজটি সমকোণী।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q14",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "KUET 05-06, RUET 08-09, RU F 13-14, RU C 14-15, অসীম স্যার, PUST A 14-15"
        },
        {
          "typeId": 30707,
          "prompt": "$\\cos\\alpha + \\sin\\alpha = \\sqrt{2}\\cos\\alpha$ হলে, $\\cos\\alpha - \\sin\\alpha =$ ?",
          "options": [
            "$\\sqrt{3}\\sin\\alpha$",
            "$\\sqrt{3}\\cos\\alpha$",
            "$\\sqrt{5}\\cos\\alpha$",
            "$\\sqrt{2}\\sin\\alpha$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "$\\sqrt{2}\\sin\\alpha$।",
            "steps": [
              "$(\\cos\\alpha + \\sin\\alpha)^2 + (\\cos\\alpha - \\sin\\alpha)^2 = 2(\\cos^2\\alpha + \\sin^2\\alpha) = 2$। তাই $(\\cos\\alpha - \\sin\\alpha)^2 = 2 - 2\\cos^2\\alpha = 2\\sin^2\\alpha \\Rightarrow \\cos\\alpha - \\sin\\alpha = \\sqrt{2}\\sin\\alpha$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q15",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "RU C 13-14"
        },
        {
          "typeId": 30707,
          "prompt": "$ABC$ ত্রিভুজের জন্য $(b^2 - c^2)\\cos A + (c^2 - a^2)\\cos B + (a^2 - b^2)\\cos C$ এর মান কত?",
          "options": [
            "$1/2$",
            "$3/2$",
            "নাই",
            "অনির্দিষ্ট"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "নাই।",
            "steps": [
              "$(b^2 - c^2)\\cos A + (c^2 - a^2)\\cos B + (a^2 - b^2)\\cos C = (b^2 - c^2)\\frac{b^2 + c^2 - a^2}{2bc} + \\dots$। সাধারণ ত্রিভুজে এর মান $0$ নয় এবং স্থির কোনো সংখ্যাও নয় (যেমন $a=3, b=4, c=5$ হলে মান $= 2.4 \\neq 0$)। (শুদ্ধি নোট: প্রশ্নটির রাশিটি একটি ত্রুটিপূর্ণ/অসম্পূর্ণ অভেদ; $a=3, b=4, c=5$ হলে মান $2.4$ হয়, ধ্রুবক নয়।)"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q16",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "RU C 10-11"
        },
        {
          "typeId": 30707,
          "prompt": "$\\theta = 30^\\circ$ হলে $\\sin^2\\theta - \\cos^2\\theta$ এর মান কত হবে?",
          "options": [
            "$\\frac{1}{2}$",
            "$-\\frac{1}{2}$",
            "$\\frac{\\sqrt{3}}{2}$",
            "$-\\frac{\\sqrt{3}}{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "$-\\frac{1}{2}$।",
            "steps": [
              "$\\sin^2\\theta - \\cos^2\\theta = -\\cos 2\\theta = -\\cos 60^\\circ = -\\frac{1}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q17",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "NGDC 24, JU A 15-16 SET 1, কেতাব স্যার"
        },
        {
          "typeId": 30707,
          "prompt": "কোন স্থুলকোণী ত্রিভুজের বাহুর দৈর্ঘ্য $3, 5, 7$ হলে স্থুলকোণের মান কত?",
          "options": [
            "$130^\\circ$",
            "$150^\\circ$",
            "$120^\\circ$",
            "$145^\\circ$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "$120^\\circ$।",
            "steps": [
              "$a = 3, b = 5, c = 7$। $\\cos C = \\frac{3^2 + 5^2 - 7^2}{2 \\times 3 \\times 5} = -\\frac{1}{2} \\Rightarrow C = 120^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q18",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "JU A 13-14 SET 3"
        },
        {
          "typeId": 30707,
          "prompt": "যদি $\\cos\\theta = \\frac{1}{2}\\left(x + \\frac{1}{x}\\right)$ হয়, তবে $\\cos 2\\theta$ কত?",
          "options": [
            "$-\\frac{1}{2}\\left(x + \\frac{1}{x^2}\\right)$",
            "$\\frac{1}{2}x^2 + \\frac{1}{2}x - \\frac{7}{8}$",
            "$\\frac{1}{2}\\left(\\frac{1}{x^2} - x\\right)$",
            "$\\frac{1}{2}\\left(x^2 + \\frac{1}{x^2}\\right)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "$\\frac{1}{2}\\left(x^2 + \\frac{1}{x^2}\\right)$।",
            "steps": [
              "$\\cos 2\\theta = 2\\cos^2\\theta - 1 = 2 \\cdot \\frac{1}{4}\\left(x + \\frac{1}{x}\\right)^2 - 1 = \\frac{1}{2}\\left(x^2 + 2 + \\frac{1}{x^2}\\right) - 1 = \\frac{1}{2}\\left(x^2 + \\frac{1}{x^2}\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q19",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "RU C 22-23 (SHIFT 1), RU H 12-13, CU A 14-15, অসীম স্যার, কেতাব স্যার"
        },
        {
          "typeId": 30707,
          "prompt": "$\\tan 54^\\circ - \\tan 36^\\circ$ এর মান-",
          "options": [
            "$2\\tan 18^\\circ$",
            "$2\\cot 27^\\circ$",
            "$-2\\tan 81^\\circ$",
            "$-2\\tan 72^\\circ$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "$2\\tan 18^\\circ$।",
            "steps": [
              "$\\tan(54^\\circ - 36^\\circ) = \\tan 18^\\circ = \\frac{\\tan 54^\\circ - \\tan 36^\\circ}{1 + \\tan 54^\\circ \\tan 36^\\circ}$। যেহেতু $\\tan 54^\\circ \\tan 36^\\circ = 1$, তাই $\\tan 54^\\circ - \\tan 36^\\circ = \\tan 18^\\circ (1 + 1) = 2\\tan 18^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q20",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "DU A 03-04"
        },
        {
          "typeId": 30707,
          "prompt": "নিচের কোন রাশিমালাটি $\\sin 3A$ কে $\\sin A$ বা $\\cos A$ এর বহুপদীরূপে প্রকাশ করে ?",
          "options": [
            "$3\\cos A - 4\\cos^3 A$",
            "$3\\sin A - 4\\sin^3 A$",
            "$4\\cos A - 3\\cos^3 A$",
            "$4\\sin^3 A - 3\\sin A$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
            "whyThisValue": "$3\\sin A - 4\\sin^3 A$।",
            "steps": [
              "$\\sin 3A = \\sin(2A + A) = 2\\sin A(1 - \\sin^2 A) + (1 - 2\\sin^2 A)\\sin A = 3\\sin A - 4\\sin^3 A$।"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t7:q21",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক সূত্রাবলি ও ত্রিভুজের সূত্রাবলী",
          "sourceTag": "DRMC 24, DU A 03-04, DU A 00-01, DU A 02-03, DU A 01-02"
        }
      ]
    },
    {
      "typeNumber": 8,
      "typeKey": "ch07-trigonometry:t8",
      "title": "ত্রিকোণমিতির অন্যান্য",
      "questions": [
        {
          "typeId": 30708,
          "prompt": "যদি $n$ এর মান জোড় হয় তবে $\\cos\\theta + \\cos(\\pi+\\theta) + \\cos(2\\pi+\\theta) + \\dots + 2n$ terms $=$ ?",
          "options": [
            "$\\cos\\theta$",
            "$0$",
            "$n\\cos\\theta$",
            "$\\cos n\\theta$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতির অন্যান্য",
            "whyThisValue": "$0$।",
            "steps": [
              "$\\cos\\theta - \\cos\\theta + \\cos\\theta - \\cos\\theta + \\dots$ ($2n$ সংখ্যক অর্থাৎ জোড় সংখ্যক পদ) $= 0$। (শুদ্ধি নোট: যেকোনো ধনাত্মক পূর্ণসংখ্যা $n$-এর জন্যই $2n$ জোড় হওয়ায় সমষ্টি $0$ হয়; তাই “$n$ এর মান জোড়” শর্তটি অতিরিক্ত।)"
            ]
          },
          "signature": "fullmd:math:ch07-trigonometry:t8:q1",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতির অন্যান্য",
          "sourceTag": "RU H 11-12"
        }
      ]
    }
  ]
};
