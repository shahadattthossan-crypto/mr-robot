import type { FullBankChapterData } from "../../physics/fullBank/types";

export const FULL_BANK_M1_CH10_INTEGRATION: FullBankChapterData = {
  "subject": "math",
  "paper": 1,
  "chapterNumber": 10,
  "chapterId": "ch10-integration",
  "chapterNameBn": "যোগজীকরণ",
  "sourceKind": "full-md",
  "totalMcqCount": 176,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "ch10-integration:t1",
      "title": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
      "questions": [
        {
          "typeId": 31001,
          "prompt": "যদি $f\\left(\\frac{x}{x+1}\\right) = x+1$ হয়, তবে $\\int f(x+3) \\mathrm{d}x$ এর মান হবে-",
          "options": [
            "$-\\ln|x+2|+C, x \\neq -2$",
            "$-\\ln|x+3|+C, x \\neq -3$",
            "$\\ln|x+2|+C, x \\neq -2$",
            "$\\ln|x+3|+C, x \\neq -3$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$-\\ln|x+2|+C, x \\neq -2$।",
            "steps": [
              "ধরি $y = \\frac{x}{x+1} \\implies x = \\frac{y}{1-y} \\implies x+1 = \\frac{1}{1-y}$। সুতরাং $f(x) = \\frac{1}{1-x}$। ফলে $f(x+3) = \\frac{1}{1-(x+3)} = -\\frac{1}{x+2}$। অতএব $\\int f(x+3),dx = -\\int \\frac{1}{x+2},dx = -\\ln|x+2|+C$ ($x \\neq -2$)।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q1",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "KhU Unit-A 2025-26, KhU A 25-26"
        },
        {
          "typeId": 31001,
          "prompt": "$\\int_0^4 f(x) dx = 6$ হলে $\\int_{-1}^3 f(x+1) dx$ এর মান হবে-",
          "options": [
            "$5$",
            "$7$",
            "$0$",
            "$6$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$6$।",
            "steps": [
              "ধরি $u = x+1 \\implies du = dx$। $x = -1 \\implies u = 0$ এবং $x = 3 \\implies u = 4$। সুতরাং $\\int_{-1}^3 f(x+1),dx = \\int_0^4 f(u),du = \\int_0^4 f(x),dx = 6$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q2",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "GST A 25-26"
        },
        {
          "typeId": 31001,
          "prompt": "$\\int_{0}^{1} f(x) d x = 2$ এবং $\\int_{0}^{5} f(x) d x = 1$ হলে, $\\int_{1}^{5} f(x) d x = ?$",
          "options": [
            "$3$",
            "$1$",
            "$-1$",
            "$0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$-1$।",
            "steps": [
              "দেওয়া আছে $\\int_0^1 f(x),dx = 2$ এবং $\\int_0^5 f(x),dx = 1$। $\\therefore \\int_1^5 f(x),dx = \\int_0^5 f(x),dx - \\int_0^1 f(x),dx = 1 - 2 = -1$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q3",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "DU A 25-26"
        },
        {
          "typeId": 31001,
          "prompt": "যদি $\\int_0^1 f(x)dx = 10$ হয় তবে $\\int_0^1 xf(x^2)dx$ এর মান কত হবে?",
          "options": [
            "$-5$",
            "$5$",
            "$10$",
            "$20$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$5$।",
            "steps": [
              "ধরি $x^2 = u \\Rightarrow x,dx = \\frac{1}{2}du$। সীমা $0$ থেকে $1$ অপরিবর্তিত থাকে। $\\therefore \\int_0^1 x f(x^2),dx = \\frac{1}{2}\\int_0^1 f(u),du = \\frac{1}{2} \\times 10 = 5$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q4",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "RU C 25-26 (Shift-2)"
        },
        {
          "typeId": 31001,
          "prompt": "$\\int 2^x dx = f(x) + c$ হলে $f(x)$ এর মান কত?",
          "options": [
            "$2^x$",
            "$2^x \\log 2$",
            "$\\frac{2^x}{\\log 2}$",
            "$\\frac{2^{x+1}}{x+1}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$\\frac{2^x}{\\log 2}$।",
            "steps": [
              "$\\int a^x,dx = \\frac{a^x}{\\log a} + c$ সূত্রানুসারে $\\int 2^x,dx = \\frac{2^x}{\\log 2} + c \\therefore f(x) = \\frac{2^x}{\\log 2}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q5",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "Jnu A 24-25(Shift-2)"
        },
        {
          "typeId": 31001,
          "prompt": "যদি $\\int \\sigma(x),dx = \\ln(\\ln x) + C$ হয়, যেখানে $C$ একটি ধ্রুবক, তবে $\\sigma(x) = ?$",
          "options": [
            "$x \\ln(\\ln x) + x$",
            "$\\frac{x}{\\ln x}$",
            "$\\frac{1}{x \\ln x}$",
            "$x \\ln(\\ln x)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$\\frac{1}{x \\ln x}$।",
            "steps": [
              "$\\sigma(x) = \\frac{d}{dx}{\\ln(\\ln x)} = \\frac{1}{\\ln x} \\times \\frac{1}{x} = \\frac{1}{x \\ln x}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q6",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "FET 20-21"
        },
        {
          "typeId": 31001,
          "prompt": "$\\int \\frac{1}{3\\sqrt{x}} dx = ?$",
          "options": [
            "$-\\frac{2}{3}\\sqrt{x} + C$",
            "$\\frac{3}{2}\\sqrt{x} + C$",
            "$\\frac{2}{3}\\sqrt{x} + C$",
            "$\\frac{2}{\\sqrt{3}}\\sqrt{x} + C$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$\\frac{2}{3}\\sqrt{x} + C$।",
            "steps": [
              "$\\frac{1}{3}\\int \\frac{dx}{\\sqrt{x}} = \\frac{1}{3} \\times 2\\sqrt{x} + C = \\frac{2}{3}\\sqrt{x} + C$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q7",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "JU A 24-25 SET-2, JU A 24-25 SET 2"
        },
        {
          "typeId": 31001,
          "prompt": "$\\int e^x \\left(\\frac{1}{x} - \\frac{1}{x^2}\\right) dx$ এর মান কোনটি?",
          "options": [
            "$\\frac{e^x}{x^2} + c$",
            "$-\\frac{e^x}{x^2} + c$",
            "$\\frac{e^x}{x} + c$",
            "$\\frac{e^x}{-x} + c$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$\\frac{e^x}{x} + c$।",
            "steps": [
              "$\\int e^x {f(x) + f'(x)},dx = e^x f(x) + c$ সূত্রানুসারে $\\int e^x\\left(\\frac{1}{x} - \\frac{1}{x^2}\\right)dx = \\frac{e^x}{x} + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q8",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "JU A 24-25 [Set : 4], JU A 24-25 [SET:4]"
        },
        {
          "typeId": 31001,
          "prompt": "$\\int e^{-10x} dx = ?$",
          "options": [
            "$e^{-10x} + c$",
            "$-10e^{-10x} + c$",
            "$-\\frac{e^{-10x}}{10} + c$",
            "$-e^{-10x} + c$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$-\\frac{e^{-10x}}{10} + c$।",
            "steps": [
              "$\\int e^{-10x},dx = -\\frac{e^{-10x}}{10} + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q9",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "JU A 24-25 [Set : 4], JU A 24-25 [SET:4]"
        },
        {
          "typeId": 31001,
          "prompt": "$\\int e^x(\\tan x + \\sec^2 x)dx$ এর মান কোনটি?",
          "options": [
            "$e^x \\tan x + c$",
            "$e^x \\sec^2 x + c$",
            "$-e^x \\tan x + c$",
            "$-e^x \\sec^2 x + c$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$e^x \\tan x + c$।",
            "steps": [
              "$\\int e^x \\left(\\tan x + \\frac{d}{dx}(\\tan x)\\right)dx = e^x \\tan x + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q10",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "JU A 24-25 [Set : 6]"
        },
        {
          "typeId": 31001,
          "prompt": "$\\int e^x(\\cos x + \\sin x) dx$ এর মান কোনটি?",
          "options": [
            "$e^x \\sin x + c$",
            "$-e^x \\sin x + c$",
            "$e^x \\cos x + c$",
            "$-e^x \\cos x + c$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$e^x \\sin x + c$।",
            "steps": [
              "$\\int e^x(\\sin x + \\cos x),dx = e^x \\sin x + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q11",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 31001,
          "prompt": "$\\int 3^{bx} dx = ?$",
          "options": [
            "$\\frac{3^{bx}}{\\ln 3}$",
            "$\\frac{3^{bx}}{3 \\ln b}$",
            "$\\frac{3^{bx}}{b \\ln 3}$",
            "$\\frac{3^{bx}}{\\ln b}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$\\frac{3^{bx}}{b \\ln 3}$।",
            "steps": [
              "ধরি $u = bx \\Rightarrow du = b,dx$। তাহলে $\\frac{1}{b}\\int 3^u,du = \\frac{3^{bx}}{b \\ln 3}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q12",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "BUP FST 17-18, JU A 17-18 SET 1"
        },
        {
          "typeId": 31001,
          "prompt": "যদি $\\int \\varphi(x),dx = \\ln(\\ln x) + c$ হয়, যেখানে $c$ একটি ধ্রুবক, তবে $\\varphi(x) = ?$",
          "options": [
            "$x \\ln(\\ln x) + x$",
            "$\\frac{x}{\\ln x}$",
            "$\\frac{1}{x\\ln x}$",
            "$x \\ln x$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$\\frac{1}{x\\ln x}$।",
            "steps": [
              "$\\varphi(x) = \\frac{d}{dx}[\\ln(\\ln x) + c] = \\frac{1}{\\ln x} \\cdot \\frac{1}{x} = \\frac{1}{x\\ln x}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q13",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "GST A 20-21"
        },
        {
          "typeId": 31001,
          "prompt": "$\\int \\frac{dx}{e^{2x} + e^{-2x}} =$ কত?",
          "options": [
            "$\\tan^{-1}(e^{2x}) + c$",
            "$\\frac{1}{2}\\tan^{-1}(e^{2x}) + c$",
            "$\\frac{1}{2}\\tan^{-1}(e^{-2x}) + c$",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$\\frac{1}{2}\\tan^{-1}(e^{2x}) + c$।",
            "steps": [
              "$\\int \\frac{e^{2x}}{(e^{2x})^2 + 1},dx$। $z = e^{2x} \\Rightarrow dz = 2e^{2x},dx$। সুতরাং $\\frac{1}{2}\\int \\frac{dz}{z^2 + 1} = \\frac{1}{2}\\tan^{-1}(e^{2x}) + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q14",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 31001,
          "prompt": "$\\int \\sqrt{e^x},dx = ?$",
          "options": [
            "$\\frac{2}{3}(e^x)^{\\frac{s}{2}} + c$",
            "$\\frac{1}{2}\\sqrt{e^x} + c$",
            "$2e^{\\frac{x}{2}} + c$",
            "$e^{\\frac{x}{2}} + c$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$2e^{\\frac{x}{2}} + c$।",
            "steps": [
              "$\\int e^{x/2},dx = \\frac{e^{x/2}}{1/2} + c = 2e^{x/2} + c$। (শুদ্ধি নোট: অপশন ক-তে $\\frac{s}{2}$ একটি মুদ্রণত্রুটি, এর সঠিক রূপ $\\frac{3}{2}$ (প্রশ্ন ৩৯ দ্রষ্টব্য); মূল চিহ্নিত উত্তর গ সঠিক।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q15",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "DU A 18-19, CU-A 22-23 (Shift-4)"
        },
        {
          "typeId": 31001,
          "prompt": "যদি $\\int \\frac{1}{\\sqrt{4 - 9x^2}} dx = \\frac{1}{3} \\sin^{-1} ax + c$ হয়, তাহলে $a$ এর মান কত?",
          "options": [
            "$2$",
            "$4$",
            "$\\frac{3}{2}$",
            "$\\frac{2}{3}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$\\frac{3}{2}$।",
            "steps": [
              "$\\int \\frac{dx}{\\sqrt{2^2 - (3x)^2}} = \\frac{1}{3}\\sin^{-1}\\left(\\frac{3x}{2}\\right) + c \\therefore a = \\frac{3}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q16",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "NDCD 26, RU C 20-21 (SET 1)"
        },
        {
          "typeId": 31001,
          "prompt": "$\\int \\frac{4x,dx}{(2x^2 + 3)\\log(2x^2 + 3)} = ?$",
          "options": [
            "$(2x^2 + 3)e^{(2x^2+3)} + k$",
            "$\\log{\\log(2x^2 + 3)} + k$",
            "$2\\log{\\log(2x^2 + 3)} + k$",
            "$\\log(2x^2 + 3)\\log(4x) + k$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$\\log{\\log(2x^2 + 3)} + k$।",
            "steps": [
              "ধরি $u = \\log(2x^2 + 3) \\Rightarrow du = \\frac{4x}{2x^2 + 3},dx$। সুতরাং $\\int \\frac{du}{u} = \\log{\\log(2x^2 + 3)} + k$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q17",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "CU A 14-15"
        },
        {
          "typeId": 31001,
          "prompt": "$\\int_{0}^{3} \\frac{dx}{\\sqrt{3x - x^2}} = ?$",
          "options": [
            "$\\frac{3\\pi}{2}$",
            "$\\pi$",
            "$2\\pi$",
            "$\\frac{\\pi}{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$\\pi$।",
            "steps": [
              "$\\int_0^3 \\frac{dx}{\\sqrt{\\left(\\frac{3}{2}\\right)^2 - \\left(x - \\frac{3}{2}\\right)^2}} = \\left[\\sin^{-1}\\left(\\frac{2x}{3} - 1\\right)\\right]_0^3 = \\sin^{-1}(1) - \\sin^{-1}(-1) = \\frac{\\pi}{2} - \\left(-\\frac{\\pi}{2}\\right) = \\pi$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q18",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "RU C 18-19"
        },
        {
          "typeId": 31001,
          "prompt": "$y = \\frac{x^4}{4} + 3$ হলে $\\int\\left(\\frac{dy}{dx}\\right)dx = ?$",
          "options": [
            "$\\frac{x^4}{4} + c$",
            "$x^4 + c$",
            "$\\frac{x^5}{5} + c$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$\\frac{x^4}{4} + c$।",
            "steps": [
              "$\\frac{dy}{dx} = x^3 \\implies \\int x^3,dx = \\frac{x^4}{4} + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q19",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "JU A 12-13 SET 1, JU A 12-13 SET 3"
        },
        {
          "typeId": 31001,
          "prompt": "$\\int a^x,dx$ এর মান হবে-",
          "options": [
            "$\\frac{e^x}{\\log a}$",
            "$\\log a + c$",
            "$\\frac{a^x}{\\log a}$",
            "$\\frac{a^x}{\\log a} + c$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
            "whyThisValue": "$\\frac{a^x}{\\log a} + c$।",
            "steps": [
              "মৌলিক সূত্র অনুযায়ী $\\int a^x,dx = \\frac{a^x}{\\ln a} + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t1:q20",
          "formulaIndex": 0,
          "formulaLabel": "বিভিন্ন সূত্রের ব্যবহারে যোগজীকরণ",
          "sourceTag": "CU A 18-19"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "ch10-integration:t2",
      "title": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
      "questions": [
        {
          "typeId": 31002,
          "prompt": "$\\int \\frac{xe^x}{(x+1)^2} dx = f(x)+c$ হলে, $f(x)$ কত?",
          "options": [
            "$xe^x$",
            "$e^x \\ln|x+1|$",
            "$\\frac{xe^x}{x+1}$",
            "$\\frac{e^x}{x+1}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$\\frac{e^x}{x+1}$।",
            "steps": [
              "$I = \\int \\frac{(x+1-1)e^x}{(x+1)^2} dx = \\int e^x\\left(\\frac{1}{x+1} - \\frac{1}{(x+1)^2}\\right)dx = \\frac{e^x}{x+1} + c$। সুতরাং $f(x) = \\frac{e^x}{x+1}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q1",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "KhU Unit-A 2025-26, KhU A 25-26"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int \\frac{(\\log_{10} x)^2}{x} dx = ?$",
          "options": [
            "$\\frac{\\ln 10}{4}(\\log_{10} x)^3$",
            "$\\frac{\\ln x}{3}(\\log_{10} x)^3$",
            "$\\frac{\\ln 10}{3}(\\log_{10} x)^3$",
            "$-\\frac{\\ln 10}{3}(\\log_{10} x)^3$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$\\frac{\\ln 10}{3}(\\log_{10} x)^3$।",
            "steps": [
              "ধরি $\\log_{10} x = z \\Rightarrow \\frac{1}{x\\ln 10} dx = dz$। তখন $I = \\ln 10 \\int z^2 dz = \\frac{\\ln 10}{3}(\\log_{10} x)^3 + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q2",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int \\frac{1}{x \\ln x} dx = ?$",
          "options": [
            "$\\ln(\\ln x) + c$",
            "$\\frac{1}{\\ln x} + c$",
            "$\\ln x + c$",
            "$x\\ln x + c$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$\\ln(\\ln x) + c$।",
            "steps": [
              "ধরি $u = \\ln x \\Rightarrow du = \\frac{1}{x} dx$। তখন $\\int \\frac{du}{u} = \\ln|u| + C = \\ln(\\ln x) + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q3",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "JnU A 25-26"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int \\frac{xe^x}{(x+1)^2} dx$ এর মান কত?",
          "options": [
            "$\\frac{e^x}{x-1} + C$",
            "$\\frac{e^x}{1-x} + C$",
            "$\\frac{e^x}{x} + C$",
            "$\\frac{e^x}{x+1} + C$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$\\frac{e^x}{x+1} + C$।",
            "steps": [
              "$u = xe^x$ ও $dv = \\frac{dx}{(x+1)^2}$ ধরে অংশায়ন করলে $I = -\\frac{xe^x}{x+1} + \\int e^x dx = -\\frac{xe^x}{x+1} + e^x + C = \\frac{e^x}{x+1} + C$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q4",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "KhU B Unit 24-25"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int \\frac{dx}{e^x + e^{-x}} = ?$",
          "options": [
            "$\\tan^{-1} e^x + c$",
            "$\\ln(e^x + e^{-x}) + c$",
            "$\\sin^{-1} e^x + c$",
            "$\\ln x e^x + c$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$\\tan^{-1} e^x + c$।",
            "steps": [
              "$\\int \\frac{e^x dx}{e^{2x} + 1}$। ধরি $u = e^x \\Rightarrow du = e^x dx$। তখন $\\int \\frac{du}{u^2 + 1} = \\tan^{-1} e^x + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q5",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "RU C 25-26 (Shift-1), RU C 25-26 (Group-1), RU C 24-25, KhU A Unit 2016-17"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int \\frac{dx}{x^2 + 6x + 25}$ এর মান কত?",
          "options": [
            "$\\tan^{-1}\\left(\\frac{x+3}{4}\\right) + c$",
            "$\\frac{1}{4}\\tan^{-1}\\left(\\frac{x+3}{4}\\right) + c$",
            "$\\frac{1}{4}\\tan^{-1}\\left(\\frac{4}{x+3}\\right) + c$",
            "$\\ln\\left(\\frac{x+3}{4}\\right) + c$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$\\frac{1}{4}\\tan^{-1}\\left(\\frac{x+3}{4}\\right) + c$।",
            "steps": [
              "$\\int \\frac{dx}{(x+3)^2 + 4^2} = \\frac{1}{4}\\tan^{-1}\\left(\\frac{x+3}{4}\\right) + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q6",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "DU A 25-26"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int \\frac{dx}{\\sqrt{a^2 e^{-2x} - 1}} = ?$",
          "options": [
            "$\\frac{1}{a}\\sin^{-1}(e^x/a) + c$",
            "$\\frac{1}{a}\\sin^{-1} e^x + c$",
            "$\\sin^{-1}(e^{-x}/a) + c$",
            "$\\sin^{-1}(e^x/a) + c$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$\\sin^{-1}(e^x/a) + c$।",
            "steps": [
              "$\\int \\frac{e^x dx}{\\sqrt{a^2 - e^{2x}}}$। ধরি $u = e^x \\Rightarrow du = e^x dx$। তখন $\\int \\frac{du}{\\sqrt{a^2 - u^2}} = \\sin^{-1}\\left(\\frac{e^x}{a}\\right) + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q7",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "RU C 25-26 (Shift-2), RU C 25-26 (Group-2)"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int \\frac{dx}{e^x + e^{-x}}$ এর মান কোনটি?",
          "options": [
            "$\\tan^{-1}(e^{2x}) + c$",
            "$\\tan^{-1}(e^{-x}) + c$",
            "$\\tan^{-1}(e^x) + c$",
            "$\\log(e^x) + c$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$\\tan^{-1}(e^x) + c$।",
            "steps": [
              "$\\int \\frac{e^x dx}{(e^x)^2 + 1} = \\int \\frac{d(e^x)}{1 + (e^x)^2} = \\tan^{-1}(e^x) + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q8",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "KhU A 19-20"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int e^x \\cos x (1 + \\tan x)dx = ?$",
          "options": [
            "$e^x \\sin x + c$",
            "$e^x \\cos x + c$",
            "$e^x \\tan x + c$",
            "$e^x \\sec x + c$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$e^x \\sin x + c$।",
            "steps": [
              "$\\int e^x(\\cos x + \\sin x)dx = e^x \\sin x + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q9",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "Jnu A 24-25 (Shift-3)"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int \\frac{dz}{9 + z^2} = ?$",
          "options": [
            "$\\frac{1}{3}\\tan^{-1}\\left(\\frac{z}{3}\\right) + c$",
            "$\\frac{1}{3}\\tan^{-1}\\left(\\frac{z}{3}\\right)$",
            "$-\\tan^{-1}\\left(\\frac{z}{3}\\right) + c$",
            "$\\frac{1}{3}\\tan^{-1}\\left(\\frac{z}{9}\\right) + c$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$\\frac{1}{3}\\tan^{-1}\\left(\\frac{z}{3}\\right) + c$।",
            "steps": [
              "$\\int \\frac{dz}{3^2 + z^2} = \\frac{1}{3}\\tan^{-1}\\left(\\frac{z}{3}\\right) + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q10",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "BUP FST 21-22"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int e^{2x} dx$ এর মান কত?",
          "options": [
            "$\\frac{1}{2}e^{2x} + c$",
            "$e^{2x} + c$",
            "$\\frac{1}{2}e^x + c$",
            "$2e^{2x} + c$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$\\frac{1}{2}e^{2x} + c$।",
            "steps": [
              "$\\int e^{ax} dx = \\frac{1}{a}e^{ax} + c$ সূত্রানুসারে $\\int e^{2x} dx = \\frac{1}{2}e^{2x} + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q11",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "JnU A 16-17"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int \\frac{dx}{x \\ln x} = ?$",
          "options": [
            "$\\ln\\left(\\frac{1}{x}\\right) + c$",
            "$\\ln\\left(\\ln\\frac{1}{x}\\right) + c$",
            "$\\ln(\\ln x) + c$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$\\ln(\\ln x) + c$।",
            "steps": [
              "$u = \\ln x \\Rightarrow du = \\frac{1}{x} dx$। সুতরাং $\\int \\frac{du}{u} = \\ln|\\ln x| + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q12",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int \\frac{dx}{\\cos^2 x \\sqrt{1 + \\tan x}}$-এর মান কোনটি?",
          "options": [
            "$2\\sqrt{1 + \\tan x} + c$",
            "$\\sqrt{1 + \\tan x} + c$",
            "$\\frac{1}{2}\\sqrt{1 + \\tan x} + c$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$2\\sqrt{1 + \\tan x} + c$।",
            "steps": [
              "$\\int \\frac{\\sec^2 x,dx}{\\sqrt{1+\\tan x}} = \\int \\frac{d(1+\\tan x)}{\\sqrt{1+\\tan x}} = 2\\sqrt{1+\\tan x} + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q13",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "JU A 24-25 [Set : 6]"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int \\frac{dx}{e^x + e^{-x}}$ এর মান কত?",
          "options": [
            "$\\tan^{-1}(e^{-x})$",
            "$\\tan(e^{-x})$",
            "$\\tan^{-1}(e^x)$",
            "$\\tan(e^x)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$\\tan^{-1}(e^x)$।",
            "steps": [
              "লব ও হরকে $e^x$ দিয়ে গুণ করে $\\int \\frac{e^x dx}{e^{2x}+1} = \\tan^{-1}(e^x) + C$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q14",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int_0^1 \\frac{dx}{\\sqrt{2x - x^2}} = ?$",
          "options": [
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{2}$",
            "$\\pi$",
            "$2\\pi$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$\\frac{\\pi}{2}$।",
            "steps": [
              "$\\int_0^1 \\frac{dx}{\\sqrt{1 - (x-1)^2}} = [\\sin^{-1}(x-1)]_0^1 = 0 - \\left(-\\frac{\\pi}{2}\\right) = \\frac{\\pi}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q15",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "DU tech 22-23"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int \\frac{e^{\\cos^{-1} x}}{\\sqrt{1 - x^2}} dx$ এর মান কোনটি?",
          "options": [
            "$e^{\\cos^{-1} x} + c$",
            "$-e^{\\cos^{-1} x} + c$",
            "$-\\frac{1}{2}e^{\\cos^{-1} x} + c$",
            "$\\frac{1}{2}e^{\\cos^{-1} x} + c$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$-e^{\\cos^{-1} x} + c$।",
            "steps": [
              "$z = \\cos^{-1} x \\Rightarrow dz = -\\frac{dx}{\\sqrt{1-x^2}}$। সুতরাং $\\int -e^z dz = -e^{\\cos^{-1} x} + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q16",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int xe^{-x}dx = ?$",
          "options": [
            "$-xe^{-x} - e^x + k$",
            "$xe^x + e^x + k$",
            "$xe^x + k$",
            "$-xe^{-x} - e^{-x} + k$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$-xe^{-x} - e^{-x} + k$।",
            "steps": [
              "অংশায়ন করে $\\int xe^{-x}dx = -xe^{-x} + \\int e^{-x}dx = -xe^{-x} - e^{-x} + k$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q17",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "CU-A 19-20 Set-1"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int \\frac{dx}{(e^x + e^{-x})^2} = ?$",
          "options": [
            "$\\frac{1}{2(e^{2x}+1)} + c$",
            "$\\frac{-1}{2(e^{2x}+1)} + c$",
            "$\\frac{1}{2e^{2x}} + c$",
            "$\\frac{-1}{2e^{2x}} + c$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$\\frac{-1}{2(e^{2x}+1)} + c$।",
            "steps": [
              "$\\frac{1}{2}\\int \\frac{2e^{2x}dx}{(e^{2x}+1)^2}$। ধরি $z = e^{2x}+1 \\Rightarrow dz = 2e^{2x}dx$। তখন $\\frac{1}{2}\\int \\frac{dz}{z^2} = -\\frac{1}{2(e^{2x}+1)} + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q18",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "DU A 19-20"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int e^{x + e^x} dx =$ কত?",
          "options": [
            "$e^x + c$",
            "$e^{x + e^x} + c$",
            "$e^{e^x} + c$",
            "$e^{x^x} + c$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$e^{e^x} + c$।",
            "steps": [
              "$e^x = z \\implies e^x dx = dz$। সুতরাং $\\int e^z dz = e^{e^x} + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q19",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int \\frac{e^{\\sqrt{x}}}{\\sqrt{x}} dx =$ কত?",
          "options": [
            "$2e^{\\sqrt{x}} + c$",
            "$\\frac{1}{2}e^{\\sqrt{x}} + c$",
            "$e^{\\sqrt{x}} + c$",
            "$e^{\\frac{\\sqrt{x}}{2}} + c$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$2e^{\\sqrt{x}} + c$।",
            "steps": [
              "ধরি $\\sqrt{x} = z \\Rightarrow \\frac{1}{\\sqrt{x}}dx = 2dz$। তখন $\\int 2e^z dz = 2e^{\\sqrt{x}} + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q20",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int \\frac{dx}{x(1 + \\ln x)^2} =$ কত?",
          "options": [
            "$\\ln(1 + \\ln x) + c$",
            "$-\\frac{1}{1 + \\ln x} + c$",
            "$-\\frac{1}{\\ln|x|} + c$",
            "$x + \\ln x + c$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$-\\frac{1}{1 + \\ln x} + c$।",
            "steps": [
              "ধরি $z = 1 + \\ln x \\Rightarrow \\frac{dx}{x} = dz$। তখন $\\int \\frac{dz}{z^2} = -\\frac{1}{z} + c = -\\frac{1}{1 + \\ln x} + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q21",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int \\frac{x}{\\sqrt{1+x^2}}dx = f(x)$ হলে, $f(x) =$ কত?",
          "options": [
            "$\\ln\\sqrt{1+x^2} + c$",
            "$\\sqrt{1+x^2} + c$",
            "$\\tan^{-1} x + c$",
            "$\\sin^{-1} x + c$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$\\sqrt{1+x^2} + c$।",
            "steps": [
              "ধরি $1+x^2 = z \\Rightarrow x,dx = \\frac{1}{2}dz$। তখন $\\frac{1}{2}\\int \\frac{dz}{\\sqrt{z}} = \\sqrt{1+x^2} + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q22",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int e^{x + e^x} dx = ?$",
          "options": [
            "$e^{e^x} + c$",
            "$e^{x + e^x} + c$",
            "$e^x + c$",
            "$e^{x^2} + c$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$e^{e^x} + c$।",
            "steps": [
              "$u = e^x \\Rightarrow du = e^x dx$। সুতরাং $\\int e^u du = e^{e^x} + c$। (শুদ্ধি নোট: প্রশ্নটি প্রতিস্থাপন পদ্ধতিতে সমাধানযোগ্য (প্রশ্ন ৪৯ ও ৫৩-এর অনুরূপ); চর্চায় টাইপ ৪-এ (UV আকার) অন্তর্ভুক্ত হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q23",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "RU C 20-21 (SET 2), CU A 25-26"
        },
        {
          "typeId": 31002,
          "prompt": "$\\int_0^1 \\frac{\\sin^{-1} x}{\\sqrt{1 - x^2}} dx = ?$",
          "options": [
            "$\\frac{\\pi}{2}$",
            "$\\frac{\\pi^2}{8}$",
            "$\\frac{\\pi^2}{4}$",
            "$\\frac{\\pi^2}{16}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
            "whyThisValue": "$\\frac{\\pi^2}{8}$।",
            "steps": [
              "ধরি $\\sin^{-1} x = z \\Rightarrow \\frac{dx}{\\sqrt{1-x^2}} = dz$। সীমা $0$ থেকে $\\frac{\\pi}{2}$। সুতরাং $\\int_0^{\\pi/2} z,dz = \\left[\\frac{z^2}{2}\\right]_0^{\\pi/2} = \\frac{\\pi^2}{8}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t2:q24",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিস্থাপন পদ্ধতি (Method of Substitution)",
          "sourceTag": "JU A 21-22 SET M"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "ch10-integration:t3",
      "title": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
      "questions": [
        {
          "typeId": 31003,
          "prompt": "$\\int \\frac{e^{a\\sin^{-1} x}}{\\sqrt{1 - x^2}} dx = ?$",
          "options": [
            "$\\frac{1}{a} \\sin^{-1} x + k$",
            "$\\frac{1}{a} e^{a\\sin^{-1} x}$",
            "$e^{a\\sin^{-1} x} + k$",
            "$\\frac{1}{a} e^{a\\sin^{-1} x} + k$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
            "whyThisValue": "$\\frac{1}{a} e^{a\\sin^{-1} x} + k$।",
            "steps": [
              "ধরি $t = a\\sin^{-1}x \\Rightarrow dt = \\frac{a}{\\sqrt{1-x^2}},dx$। তাহলে $\\frac{1}{a}\\int e^t,dt = \\frac{1}{a}e^{a\\sin^{-1}x} + k$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t3:q1",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
          "sourceTag": "BUP 25-26 (FST)"
        },
        {
          "typeId": 31003,
          "prompt": "$\\int \\frac{d\\theta}{1 + 3\\cos^2\\theta}$ এর মান কোনটি ?",
          "options": [
            "$\\frac{1}{2} \\tan^{-1}\\left(\\frac{\\tan\\theta}{2}\\right) + c$",
            "$\\tan^{-1}\\left(\\frac{\\tan\\theta}{2}\\right) + c$",
            "$\\frac{1}{2} \\cos^{-1}\\left(\\frac{\\tan\\theta}{2}\\right) + c$",
            "$\\cos^{-1}\\left(\\frac{\\tan\\theta}{2}\\right) + c$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
            "whyThisValue": "$\\frac{1}{2} \\tan^{-1}\\left(\\frac{\\tan\\theta}{2}\\right) + c$।",
            "steps": [
              "$\\int \\frac{\\sec^2\\theta,d\\theta}{\\sec^2\\theta + 3} = \\int \\frac{d(\\tan\\theta)}{2^2 + (\\tan\\theta)^2} = \\frac{1}{2}\\tan^{-1}\\left(\\frac{\\tan\\theta}{2}\\right) + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t3:q2",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
          "sourceTag": "KhU A 18-19"
        },
        {
          "typeId": 31003,
          "prompt": "$\\int \\frac{dx}{\\cos^2 x\\sqrt{1+\\tan x}}$ এর মান কত?",
          "options": [
            "$2\\sqrt{1 + \\tan x} + C$",
            "$\\sqrt{1 + \\tan x} + C$",
            "$2\\sqrt{1 + \\tan^2 x} + C$",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
            "whyThisValue": "$2\\sqrt{1 + \\tan x} + C$।",
            "steps": [
              "ধরি $1 + \\tan x = z \\Rightarrow \\sec^2 x,dx = dz$। তখন $\\int \\frac{dz}{\\sqrt{z}} = 2\\sqrt{z} + C = 2\\sqrt{1 + \\tan x} + C$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t3:q3",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
          "sourceTag": "CU A 23-24"
        },
        {
          "typeId": 31003,
          "prompt": "$\\int \\frac{e^x(1+x)}{\\cos^2(xe^x)} dx$ এর মান কোনটি?",
          "options": [
            "$\\sin(xe^x) + C$",
            "$\\cos(xe^x) + C$",
            "$\\tan(xe^x) + C$",
            "$\\cos^2(xe^x) + C$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
            "whyThisValue": "$\\tan(xe^x) + C$।",
            "steps": [
              "ধরি $z = xe^x \\Rightarrow dz = e^x(1+x),dx$। তখন $\\int \\sec^2 z,dz = \\tan z + C = \\tan(xe^x) + C$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t3:q4",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
          "sourceTag": "CU-A 22-23 (Shift-4)"
        },
        {
          "typeId": 31003,
          "prompt": "$\\int \\cos \\frac{x}{2},dx = ?$",
          "options": [
            "$2\\cos \\frac{x}{2}$",
            "$2\\sin \\frac{x}{2}$",
            "$2\\sec \\frac{x}{2}$",
            "$2\\operatorname{cosec} \\frac{x}{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
            "whyThisValue": "$2\\sin \\frac{x}{2}$।",
            "steps": [
              "$\\int \\cos\\frac{x}{2},dx = \\frac{\\sin(x/2)}{1/2} + C = 2\\sin\\frac{x}{2} + C$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t3:q5",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ"
        },
        {
          "typeId": 31003,
          "prompt": "$\\int \\frac{dx}{1+3\\cos^2 x}$ এর মান কত?",
          "options": [
            "$\\frac{1}{2}\\tan^{-1}\\left(\\frac{\\tan x}{2}\\right) + c$",
            "$\\tan^{-1}(e^x) + c$",
            "$2\\tan^{-1}\\left(\\frac{\\tan x}{2}\\right) + c$",
            "$\\frac{1}{3}\\tan^{-1}\\left(\\frac{\\tan x}{2}\\right) + c$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
            "whyThisValue": "$\\frac{1}{2}\\tan^{-1}\\left(\\frac{\\tan x}{2}\\right) + c$।",
            "steps": [
              "$\\int \\frac{\\sec^2 x,dx}{4 + \\tan^2 x} = \\frac{1}{2}\\tan^{-1}\\left(\\frac{\\tan x}{2}\\right) + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t3:q6",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 31003,
          "prompt": "$\\int \\frac{\\sec^2(\\cot^{-1}x)}{1+x^2} dx =$ কত?",
          "options": [
            "$-x + c$",
            "$x + c$",
            "$-\\frac{1}{x} + c$",
            "$\\frac{1}{x} + c$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
            "whyThisValue": "$-\\frac{1}{x} + c$।",
            "steps": [
              "ধরি $z = \\cot^{-1}x \\Rightarrow dz = -\\frac{dx}{1+x^2}$। তখন $\\int -\\sec^2 z,dz = -\\tan(\\cot^{-1}x) + c = -\\frac{1}{x} + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t3:q7",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 31003,
          "prompt": "$\\int \\frac{\\tan(\\sin^{-1} x)}{\\sqrt{1-x^2}} dx = ?$",
          "options": [
            "$\\sec^2(\\sin^{-1} x) + c$",
            "$\\sec(\\sin^{-1} x) + c$",
            "$\\ln|\\sec(\\sin^{-1} x)| + c$",
            "$\\ln|\\tan(\\sin^{-1} x)| + c$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
            "whyThisValue": "$\\ln|\\sec(\\sin^{-1} x)| + c$।",
            "steps": [
              "ধরি $z = \\sin^{-1}x \\Rightarrow dz = \\frac{dx}{\\sqrt{1-x^2}}$। তখন $\\int \\tan z,dz = \\ln|\\sec z| + c = \\ln|\\sec(\\sin^{-1} x)| + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t3:q8",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
          "sourceTag": "DU A 18-19"
        },
        {
          "typeId": 31003,
          "prompt": "$\\int \\sin^2 4x,dx = ?$",
          "options": [
            "$8x - \\sin 8x$",
            "$\\frac{1}{16}(8x + \\sin 8x)$",
            "$\\frac{1}{8}(8x - \\sin 8x)$",
            "$\\frac{1}{16}(8x - \\sin 8x)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
            "whyThisValue": "$\\frac{1}{16}(8x - \\sin 8x)$।",
            "steps": [
              "$\\int \\sin^2 4x,dx = \\frac{1}{2}\\int(1 - \\cos 8x),dx = \\frac{1}{2}\\left(x - \\frac{\\sin 8x}{8}\\right) + c = \\frac{1}{16}(8x - \\sin 8x) + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t3:q9",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
          "sourceTag": "CU A 14-15"
        },
        {
          "typeId": 31003,
          "prompt": "নিম্নের কোনটি $\\sin x \\cos x$ এর অনির্দিষ্ট যোগজ নয়?",
          "options": [
            "$\\frac{1}{4}\\cos 2x$",
            "$-\\frac{1}{4}\\cos 2x$",
            "$\\frac{1}{2}\\sin^2 x$",
            "$-\\frac{1}{2}\\cos^2 x$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
            "whyThisValue": "$\\frac{1}{4}\\cos 2x$।",
            "steps": [
              "$\\int \\sin x \\cos x,dx = \\frac{1}{2}\\int \\sin 2x,dx = -\\frac{1}{4}\\cos 2x + c = \\frac{1}{2}\\sin^2 x + c_1 = -\\frac{1}{2}\\cos^2 x + c_2$। তাই $\\frac{1}{4}\\cos 2x$ এর অনির্দিষ্ট যোগজ নয়।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t3:q10",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোনোমিতিক ফাংশনের যোগজীকরণ",
          "sourceTag": "DU A 08-09"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "ch10-integration:t4",
      "title": "UV আকারের (Integration by parts)",
      "questions": [
        {
          "typeId": 31004,
          "prompt": "$\\int x\\cos^{-1}x,dx =$ কত?",
          "options": [
            "$\\frac{x^2}{2}\\cos^{-1}x - \\frac{x\\sqrt{1-x^2}}{4} + \\frac{1}{4}\\sin^{-1}x + C$",
            "$\\frac{2x^2-1}{4}\\cos^{-1}x + \\frac{x\\sqrt{1-x^2}}{4} + C$",
            "$\\frac{2x^2}{4}\\sin^{-1}x - \\frac{x\\sqrt{1-x^2}}{4} + C$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "UV আকারের (Integration by parts)",
            "whyThisValue": "কোনোটিই নয়।",
            "steps": [
              "$u = \\cos^{-1}x$ ও $dv = x,dx$ ধরে অংশায়ন করলে $\\int x\\cos^{-1}x,dx = \\frac{x^2}{2}\\cos^{-1}x + \\frac{1}{2}\\int \\frac{x^2}{\\sqrt{1-x^2}}dx = \\frac{x^2}{2}\\cos^{-1}x + \\frac{1}{4}\\sin^{-1}x - \\frac{x\\sqrt{1-x^2}}{4} + C$। (শুদ্ধি নোট: সমাধান অনুযায়ী সঠিক উত্তর অপশন ক; চর্চার মূল চিহ্নিত উত্তর ঘ অপরিবর্তিত রাখা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t4:q1",
          "formulaIndex": 0,
          "formulaLabel": "UV আকারের (Integration by parts)",
          "sourceTag": "JU 25-26 (A Unit-Set M)"
        },
        {
          "typeId": 31004,
          "prompt": "$\\int x^2 \\tan^{-1} x,dx =$ কত?",
          "options": [
            "$\\frac{x^3}{3}\\tan^{-1} x - \\frac{x^2}{6} + \\frac{1}{6}\\ln(1 + x^2) + C$",
            "$\\frac{x^3 + 1}{3}\\tan^{-1} x - \\frac{x^2}{6} + C$",
            "$\\frac{x^3}{3}\\tan^{-1} x - \\frac{x^2}{6} + \\frac{1}{2}\\ln(1 + x^2) + C$",
            "$\\frac{x^3}{3}\\tan^{-1} x + \\frac{1}{2}\\ln(1 + x^2) + C$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "UV আকারের (Integration by parts)",
            "whyThisValue": "$\\frac{x^3}{3}\\tan^{-1} x - \\frac{x^2}{6} + \\frac{1}{6}\\ln(1 + x^2) + C$।",
            "steps": [
              "$u = \\tan^{-1} x$ ও $dv = x^2 dx$ ধরে $I = \\frac{x^3}{3}\\tan^{-1} x - \\frac{1}{3}\\int \\left(x - \\frac{x}{1+x^2}\\right)dx = \\frac{x^3}{3}\\tan^{-1} x - \\frac{x^2}{6} + \\frac{1}{6}\\ln(1+x^2) + C$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t4:q2",
          "formulaIndex": 0,
          "formulaLabel": "UV আকারের (Integration by parts)",
          "sourceTag": "JU 25-26 (A Unit-Set O)"
        },
        {
          "typeId": 31004,
          "prompt": "$\\int 2x \\tan^{-1}x,dx =$ কত?",
          "options": [
            "$(1 + x^2)\\tan^{-1}x - x + C$",
            "$(1 + x^2)\\tan^{-1}x + C$",
            "$x^2\\tan^{-1}x - \\frac{x^2}{2} + C$",
            "$(1 + x^2)\\cot^{-1}x - x + C$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "UV আকারের (Integration by parts)",
            "whyThisValue": "$(1 + x^2)\\tan^{-1}x - x + C$।",
            "steps": [
              "$u = \\tan^{-1}x$ ও $dv = 2x,dx$ ধরে $I = x^2\\tan^{-1}x - \\int \\frac{x^2}{1+x^2}dx = x^2\\tan^{-1}x - x + \\tan^{-1}x + C = (1+x^2)\\tan^{-1}x - x + C$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t4:q3",
          "formulaIndex": 0,
          "formulaLabel": "UV আকারের (Integration by parts)",
          "sourceTag": "JU 25-26 (A Unit-Set J)"
        },
        {
          "typeId": 31004,
          "prompt": "$\\int x \\sec^{-1}x,dx =$ কত?",
          "options": [
            "$\\frac{x^2}{2}\\sec^{-1}x - \\frac{1}{2}\\sqrt{x^2-1} + c$",
            "$\\frac{x^2}{2}\\operatorname{cosec}^{-1}x + \\frac{1}{2}\\sqrt{1+x^2} + c$",
            "$\\frac{x^2}{2}\\sec^{-1}x + \\frac{1}{2}\\sqrt{x^2-1} + c$",
            "$\\frac{x^2}{2}\\operatorname{cosec}^{-1}x - \\frac{1}{2}\\sqrt{1+x^2} + c$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "UV আকারের (Integration by parts)",
            "whyThisValue": "$\\frac{x^2}{2}\\sec^{-1}x - \\frac{1}{2}\\sqrt{x^2-1} + c$।",
            "steps": [
              "$u = \\sec^{-1}x$ ও $dv = x,dx$ ধরে $I = \\frac{x^2}{2}\\sec^{-1}x - \\frac{1}{2}\\int \\frac{x}{\\sqrt{x^2-1}}dx = \\frac{x^2}{2}\\sec^{-1}x - \\frac{1}{2}\\sqrt{x^2-1} + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t4:q4",
          "formulaIndex": 0,
          "formulaLabel": "UV আকারের (Integration by parts)",
          "sourceTag": "JU 25-26 (A Unit-Set Q)"
        },
        {
          "typeId": 31004,
          "prompt": "$\\int e^x [f(x) + f'(x)] dx$ এর মান কত?",
          "options": [
            "$e^x f'(x)$",
            "$e^x f(x)$",
            "$xe^y f(x)$",
            "$f'(x)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "UV আকারের (Integration by parts)",
            "whyThisValue": "$e^x f(x)$।",
            "steps": [
              "সূত্রানুসারে $\\int e^x[f(x) + f'(x)]dx = e^x f(x)$। (শুদ্ধি নোট: অপশন গ-তে $xe^y f(x)$ মুদ্রণত্রুটি (সম্ভবত $xe^x f(x)$); মূল চিহ্নিত উত্তর খ সঠিক।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t4:q5",
          "formulaIndex": 0,
          "formulaLabel": "UV আকারের (Integration by parts)",
          "sourceTag": "KhU A 18-19"
        },
        {
          "typeId": 31004,
          "prompt": "$\\int e^x \\left(\\frac{1}{1-x} + \\frac{1}{(1-x)^2}\\right) dx$ এর মান কোনটি?",
          "options": [
            "$\\frac{e^x}{1-x} + C$",
            "$\\frac{e^x}{(1-x)^2} + C$",
            "$e^x(1-x) + C$",
            "$e^x(1-x)^2 + C$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "UV আকারের (Integration by parts)",
            "whyThisValue": "$\\frac{e^x}{1-x} + C$।",
            "steps": [
              "$\\frac{d}{dx}\\left(\\frac{1}{1-x}\\right) = \\frac{1}{(1-x)^2}$, তাই $\\int e^x\\left(\\frac{1}{1-x} + \\frac{1}{(1-x)^2}\\right)dx = \\frac{e^x}{1-x} + C$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t4:q6",
          "formulaIndex": 0,
          "formulaLabel": "UV আকারের (Integration by parts)",
          "sourceTag": "JU A 24-25 SET-2"
        },
        {
          "typeId": 31004,
          "prompt": "$\\int e^x\\left(\\ln x + \\frac{1}{x}\\right) dx$ এর মান কোনটি?",
          "options": [
            "$\\frac{e^x}{x} + C$",
            "$\\frac{e^x}{x^2} + C$",
            "$e^x \\ln x + C$",
            "$\\frac{\\ln x}{x} + C$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "UV আকারের (Integration by parts)",
            "whyThisValue": "$e^x \\ln x + C$।",
            "steps": [
              "$\\int e^x\\left(\\ln x + \\frac{d}{dx}(\\ln x)\\right)dx = e^x \\ln x + C$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t4:q7",
          "formulaIndex": 0,
          "formulaLabel": "UV আকারের (Integration by parts)",
          "sourceTag": "JU A 24-25 SET-7"
        },
        {
          "typeId": 31004,
          "prompt": "$\\int \\log x,dx$ সমান কত?",
          "options": [
            "$x\\log x - x$",
            "$x$",
            "$\\frac{1}{x}$",
            "$x\\log x + x$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "UV আকারের (Integration by parts)",
            "whyThisValue": "$x\\log x - x$।",
            "steps": [
              "অংশায়ন করে $\\int \\log x,dx = x\\log x - \\int x \\cdot \\frac{1}{x} dx = x\\log x - x + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t4:q8",
          "formulaIndex": 0,
          "formulaLabel": "UV আকারের (Integration by parts)",
          "sourceTag": "JnU A 15-16"
        },
        {
          "typeId": 31004,
          "prompt": "$\\int e^x(\\sin x + \\cos x)dx$ এর মান কোনটি?",
          "options": [
            "$e^x \\cos x + c$",
            "$e^x \\sin x + c$",
            "$-e^x \\sin x + c$",
            "$\\sin x + c$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "UV আকারের (Integration by parts)",
            "whyThisValue": "$e^x \\sin x + c$।",
            "steps": [
              "$\\int e^x(\\sin x + \\cos x)dx = e^x \\sin x + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t4:q9",
          "formulaIndex": 0,
          "formulaLabel": "UV আকারের (Integration by parts)",
          "sourceTag": "JU A 24-25 SET-10"
        },
        {
          "typeId": 31004,
          "prompt": "$\\int (\\ln x)^2 dx =$ কত?",
          "options": [
            "$x(\\ln x)^2 + 2x\\ln x + 2x + c$",
            "$x(\\ln x)^2 + 2x\\ln x - 2x + c$",
            "$x(\\ln x)^2 - 2x\\ln x - 2x + c$",
            "$x(\\ln x)^2 - 2x\\ln x + 2x + c$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "UV আকারের (Integration by parts)",
            "whyThisValue": "$x(\\ln x)^2 - 2x\\ln x + 2x + c$।",
            "steps": [
              "অংশায়ন করে $\\int (\\ln x)^2 dx = x(\\ln x)^2 - 2\\int \\ln x,dx = x(\\ln x)^2 - 2(x\\ln x - x) + c = x(\\ln x)^2 - 2x\\ln x + 2x + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t4:q10",
          "formulaIndex": 0,
          "formulaLabel": "UV আকারের (Integration by parts)",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 31004,
          "prompt": "$\\int \\frac{d\\theta}{\\tan\\theta \\log(\\sin\\theta)} = ?$",
          "options": [
            "$\\log(\\log\\sin\\theta) + C$",
            "$\\cot\\theta + C$",
            "$\\log\\sin\\theta + C$",
            "$\\operatorname{cosec}\\theta + C$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "UV আকারের (Integration by parts)",
            "whyThisValue": "$\\log(\\log\\sin\\theta) + C$।",
            "steps": [
              "ধরি $z = \\log(\\sin\\theta) \\Rightarrow dz = \\cot\\theta,d\\theta = \\frac{d\\theta}{\\tan\\theta}$। সুতরাং $\\int \\frac{dz}{z} = \\log(\\log\\sin\\theta) + C$। (শুদ্ধি নোট: প্রশ্নটি প্রতিস্থাপন পদ্ধতিতে ($z = \\log\\sin\\theta$) সমাধানযোগ্য; চর্চায় টাইপ ৪-এ (UV আকার) অন্তর্ভুক্ত হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t4:q11",
          "formulaIndex": 0,
          "formulaLabel": "UV আকারের (Integration by parts)",
          "sourceTag": "CU A 16-17"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "ch10-integration:t5",
      "title": "intigration of Rational Algebraic Fractions (মূলদ ভগ্নাংশ)",
      "questions": [
        {
          "typeId": 31005,
          "prompt": "$\\int \\frac{x e^{x}}{(1+x)^{2}} dx$ যোগজ এর মান কত?",
          "options": [
            "$\\frac{e^x}{e^x + 1}$",
            "$\\frac{e^x}{1+x}$",
            "$\\frac{x}{e^x + 1}$",
            "$\\frac{e^x}{2x + 1}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "intigration of Rational Algebraic Fractions (মূলদ ভগ্নাংশ)",
            "whyThisValue": "$\\frac{e^x}{1+x}$।",
            "steps": [
              "$u = xe^x$ এবং $dv = \\frac{dx}{(1+x)^2}$ ধরে অংশায়ন করে পাই, $I = -\\frac{xe^x}{1+x} + \\int e^x dx = -\\frac{xe^x}{1+x} + e^x + C = \\frac{e^x}{1+x} + C$। (শুদ্ধি নোট: প্রশ্নটি মূলদ ভগ্নাংশ নয়, বরং সূচকীয় অংশায়ন বা $e^x[f(x)+f'(x)]$ আকারের (প্রশ্ন ২৫ ও ২৮ দ্রষ্টব্য); চর্চায় টাইপ ৫-এ অন্তর্ভুক্ত হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t5:q1",
          "formulaIndex": 0,
          "formulaLabel": "intigration of Rational Algebraic Fractions (মূলদ ভগ্নাংশ)",
          "sourceTag": "RU H 11-12"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "ch10-integration:t6",
      "title": "নির্দিষ্ট যোগজ",
      "questions": [
        {
          "typeId": 31006,
          "prompt": "$\\int_0^{\\frac{\\pi}{4}} \\frac{\\sin 2\\theta,d\\theta}{\\sin^4 \\theta + \\cos^4 \\theta} = ?$",
          "options": [
            "$0$",
            "$\\frac{\\pi}{2}$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{3}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{\\pi}{4}$।",
            "steps": [
              "লব ও হরকে $\\cos^4\\theta$ দিয়ে ভাগ করে পাই $\\int_0^{\\pi/4} \\frac{2\\tan\\theta\\sec^2\\theta}{1+\\tan^4\\theta}d\\theta$। $u = \\tan^2\\theta \\Rightarrow du = 2\\tan\\theta\\sec^2\\theta,d\\theta$। সীমা $0$ থেকে $1$। $\\int_0^1 \\frac{du}{1+u^2} = [\\tan^{-1} u]_0^1 = \\frac{\\pi}{4}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q1",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "BUP 25-26 (FST)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{-1}^{1} |x| dx = ?$",
          "options": [
            "$-1$",
            "$1/2$",
            "$0$",
            "$1$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\int_{-1}^0 (-x)dx + \\int_0^1 x,dx = \\frac{1}{2} + \\frac{1}{2} = 1$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q2",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU C 25-26 (Shift-1), RU C 25-26 (Group-1)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_0^3 \\sqrt{1+4x^2},dx$ এর মান কত হবে?",
          "options": [
            "$0.5 \\times [3\\sqrt{37} + 0.5\\ln(6+\\sqrt{37})]$",
            "$0.5 \\times \\ln(6)$",
            "$0.5 \\times \\ln[(6+\\sqrt{37})]$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$0.5 \\times [3\\sqrt{37} + 0.5\\ln(6+\\sqrt{37})]$।",
            "steps": [
              "$u = 2x \\Rightarrow dx = \\frac{du}{2}$, সীমা $0$ থেকে $6$। $\\frac{1}{2}\\int_0^6 \\sqrt{1+u^2},du = \\frac{1}{2}\\left[\\frac{u}{2}\\sqrt{1+u^2} + \\frac{1}{2}\\ln(u+\\sqrt{1+u^2})\\right]_0^6 = 0.5 \\times [3\\sqrt{37} + 0.5\\ln(6+\\sqrt{37})]$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q3",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "JU 25-26 (A Unit-Set M)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_0^1 |x - 1| dx = ?$",
          "options": [
            "$1$",
            "$-1/2$",
            "$-1$",
            "$1/2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$1/2$।",
            "steps": [
              "$0 \\le x \\le 1$ এর জন্য $|x-1| = 1-x$। সুতরাং $\\int_0^1 (1-x)dx = \\left[x - \\frac{x^2}{2}\\right]_0^1 = \\frac{1}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q4",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU C 25-26 (Shift-1), RU C 25-26 (Group-1)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_0^{\\pi/2} \\sqrt{1 + \\sin x},dx$ এর মান কত?",
          "options": [
            "$\\frac{\\pi}{2}$",
            "$2$",
            "$\\sqrt{2}$",
            "$\\frac{1}{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$2$।",
            "steps": [
              "$1 + \\sin x = 2\\cos^2\\left(\\frac{\\pi}{4} - \\frac{x}{2}\\right)$। সুতরাং $\\sqrt{2}\\int_0^{\\pi/2} \\cos\\left(\\frac{\\pi}{4} - \\frac{x}{2}\\right)dx = -2\\sqrt{2}\\left[\\sin\\left(\\frac{\\pi}{4} - \\frac{x}{2}\\right)\\right]_0^{\\pi/2} = -2\\sqrt{2}\\left(0 - \\frac{1}{\\sqrt{2}}\\right) = 2$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q5",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "JnU A 25-26"
        },
        {
          "typeId": 31006,
          "prompt": "যদি $pv = 5$ হয়, তবে $\\int_1^2 p,dv$ এর মান কত?",
          "options": [
            "$5(\\ln 2 - 1)$",
            "$5\\ln(2-1)$",
            "$5\\ln 2$",
            "$-5\\ln 2$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$5\\ln 2$।",
            "steps": [
              "$p = \\frac{5}{v} \\implies \\int_1^2 \\frac{5}{v}dv = 5[\\ln v]_1^2 = 5\\ln 2$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q6",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "KhU A 24-25"
        },
        {
          "typeId": 31006,
          "prompt": "$f(x)$ অযুগ্ম ফাংশন হলে, $\\int_{-a}^a f(x) dx = ?$",
          "options": [
            "$\\int_0^a [f(x) + f(-x)]dx$",
            "$\\int_0^a [f(x) - f(-x)]dx$",
            "$2\\int_0^a f(x) dx$",
            "$0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$0$।",
            "steps": [
              "$f(x)$ অযুগ্ম ফাংশন হলে $\\int_{-a}^a f(x)dx = 0$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q7",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "BUP FST 24-25"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_1^{e^2} \\frac{dx}{x(1+\\ln x^2)} = ?$",
          "options": [
            "$\\ln 2$",
            "$\\frac{1}{2}\\ln 3$",
            "$0$",
            "$\\ln\\sqrt{5}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\ln\\sqrt{5}$।",
            "steps": [
              "$1 + \\ln x^2 = 1 + 2\\ln x = u \\Rightarrow \\frac{dx}{x} = \\frac{du}{2}$। সীমা $1$ থেকে $5$। $\\frac{1}{2}\\int_1^5 \\frac{du}{u} = \\frac{1}{2}\\ln 5 = \\ln\\sqrt{5}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q8",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU C 25-26 (Shift-2), RU C 25-26 (Group-2)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_0^4 \\sqrt{4 + 2x^2},dx$ এর মান কত হবে?",
          "options": [
            "$12 + \\sqrt{2}\\ln[2\\sqrt{2} + 3]$",
            "$12 - \\sqrt{2}\\ln[2\\sqrt{2} + 3]$",
            "$12 + \\sqrt{2}\\ln[4\\sqrt{2} + 6]$",
            "$\\ln[2\\sqrt{2} + 3]$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$12 + \\sqrt{2}\\ln[2\\sqrt{2} + 3]$।",
            "steps": [
              "$u = \\sqrt{2}x \\Rightarrow dx = \\frac{du}{\\sqrt{2}}$, সীমা $0$ থেকে $4\\sqrt{2}$। $\\frac{1}{\\sqrt{2}}\\left[\\frac{u}{2}\\sqrt{4+u^2} + 2\\ln(u+\\sqrt{4+u^2})\\right]_0^{4\\sqrt{2}} = \\frac{1}{\\sqrt{2}}\\left[12\\sqrt{2} + 2\\ln\\left(\\frac{4\\sqrt{2}+6}{2}\\right)\\right] = 12 + \\sqrt{2}\\ln(2\\sqrt{2}+3)$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q9",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "JU 25-26 (A Unit-Set O)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_0^3 \\sqrt{9 - x^2},dx$ এর মান কোনটি?",
          "options": [
            "$\\frac{7}{3}$",
            "$\\frac{11}{4}$",
            "$\\ln 2$",
            "$\\frac{9\\pi}{4}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{9\\pi}{4}$।",
            "steps": [
              "এটি $r=3$ ব্যাসার্ধের বৃত্তের এক-চতুর্থাংশের ক্ষেত্রফল, অর্থাৎ $\\frac{1}{4}\\pi(3)^2 = \\frac{9\\pi}{4}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q10",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "Jnu A 24-25(Shift-1)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_0^{10} |x-5|dx$ এর মান কত?",
          "options": [
            "$5$",
            "$\\frac{25}{2}$",
            "$25$",
            "$50$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$25$।",
            "steps": [
              "$\\int_0^{10} |x-5|dx = \\int_0^5 (5-x)dx + \\int_5^{10} (x-5)dx = \\frac{25}{2} + \\frac{25}{2} = 25$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q11",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "Jnu A 24-25(Shift-2), JnU A 25-26"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_1^4 f(x)dx = 5$ হলে, $\\int_0^1 f(3x + 1)dx$ এর মান-",
          "options": [
            "$\\frac{5}{4}$",
            "$\\frac{4}{3}$",
            "$\\frac{5}{3}$",
            "$5$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{5}{3}$।",
            "steps": [
              "$3x+1 = z \\Rightarrow dx = \\frac{dz}{3}$। সীমা $1$ থেকে $4$। সুতরাং $\\frac{1}{3}\\int_1^4 f(z)dz = \\frac{5}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q12",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "JUST A 17-18"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_1^{e^2} \\frac{dx}{x(1+\\ln x)^2}$ এর মান-",
          "options": [
            "$1/2$",
            "$1/3$",
            "$3/2$",
            "$2/3$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$2/3$।",
            "steps": [
              "$z = 1 + \\ln x \\Rightarrow dz = \\frac{dx}{x}$, সীমা $1$ থেকে $3$। $\\int_1^3 \\frac{dz}{z^2} = \\left[-\\frac{1}{z}\\right]_1^3 = -\\frac{1}{3} + 1 = \\frac{2}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q13",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "GST A 24-25"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_2^3 \\frac{x^2}{4}dx = ?$",
          "options": [
            "$17/12$",
            "$5/4$",
            "$19/12$",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$19/12$।",
            "steps": [
              "$\\frac{1}{4}\\left[\\frac{x^3}{3}\\right]_2^3 = \\frac{1}{12}(27 - 8) = \\frac{19}{12}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q14",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "CU A 24-25"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_0^5 \\sqrt{36 - x^2},dx$ এর মান কত হবে?",
          "options": [
            "$\\frac{5\\sqrt{11}}{2} + 18\\sin^{-1}\\left(\\frac{5}{6}\\right)$",
            "$\\frac{5\\sqrt{8}}{2} + 8\\sin^{-1}\\left(\\frac{5}{6}\\right)$",
            "$0.5 + 18\\sin^{-1}\\left(\\frac{14}{17}\\right)$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{5\\sqrt{11}}{2} + 18\\sin^{-1}\\left(\\frac{5}{6}\\right)$।",
            "steps": [
              "$\\left[\\frac{x}{2}\\sqrt{36-x^2} + 18\\sin^{-1}\\left(\\frac{x}{6}\\right)\\right]_0^5 = \\frac{5\\sqrt{11}}{2} + 18\\sin^{-1}\\left(\\frac{5}{6}\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q15",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "JU 25-26 (A Unit-Set J)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_0^2 \\sqrt{36+x^2},dx$ এর মান কত হবে?",
          "options": [
            "$\\frac{5}{2} + \\frac{9}{8}\\ln(3)$",
            "$2\\sqrt{10} + 18\\ln\\left(\\frac{1+\\sqrt{10}}{3}\\right)$",
            "$\\sqrt{2}\\ln[4\\sqrt{2}+6]$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$2\\sqrt{10} + 18\\ln\\left(\\frac{1+\\sqrt{10}}{3}\\right)$।",
            "steps": [
              "$\\left[\\frac{x}{2}\\sqrt{36+x^2} + 18\\ln(x+\\sqrt{36+x^2})\\right]_0^2 = \\left(2\\sqrt{10} + 18\\ln(2+2\\sqrt{10})\\right) - 18\\ln 6 = 2\\sqrt{10} + 18\\ln\\left(\\frac{1+\\sqrt{10}}{3}\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q16",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "JU 25-26 (A Unit-Set Q)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_1^e \\frac{dx}{x(1+\\ln x)} = ?$",
          "options": [
            "$e$",
            "$e+1$",
            "$\\ln e + 1$",
            "$\\ln 2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\ln 2$।",
            "steps": [
              "$1 + \\ln x = z \\Rightarrow \\frac{dx}{x} = dz$, সীমা $1$ থেকে $2$। $\\int_1^2 \\frac{dz}{z} = \\ln 2$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q17",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU C 24-25"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_0^{\\ln 2} \\frac{e^x}{1+e^x} dx = ?$",
          "options": [
            "$\\ln\\frac{3}{2}$",
            "$\\ln -\\frac{3}{2}$",
            "$\\ln\\frac{2}{3}$",
            "$\\ln\\frac{-2}{3}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\ln\\frac{3}{2}$।",
            "steps": [
              "$[\\ln(1+e^x)]_0^{\\ln 2} = \\ln 3 - \\ln 2 = \\ln\\frac{3}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q18",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "BUP FST 22-23"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_0^1 \\frac{1-x}{1+x} dx = ?$",
          "options": [
            "$3\\ln 3 + \\frac{1}{2}$",
            "$2\\ln 2 - 1$",
            "$4\\ln 3 + 1$",
            "$\\frac{1}{2}\\ln 3$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$2\\ln 2 - 1$।",
            "steps": [
              "$\\int_0^1 \\left(\\frac{2}{1+x} - 1\\right)dx = [2\\ln(1+x) - x]_0^1 = 2\\ln 2 - 1$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q19",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU C 24-25"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_1^2 \\log_e x,dx = ?$",
          "options": [
            "$\\log_e 2$",
            "$\\log_e 2 -$",
            "$2\\log_e 2$",
            "$2\\log_e 2 - 1$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$2\\log_e 2 - 1$।",
            "steps": [
              "$[x\\ln x - x]_1^2 = (2\\ln 2 - 2) - (0 - 1) = 2\\ln 2 - 1$। (শুদ্ধি নোট: অপশন খ অসম্পূর্ণভাবে মুদ্রিত ($\\log_e 2 -$); মূল চিহ্নিত উত্তর ঘ সঠিক।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q20",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "GST A 23-24"
        },
        {
          "typeId": 31006,
          "prompt": "$x$-এর কোন মানের জন্য $F(x) = \\int_0^x \\frac{t-4}{9-t^2} dt$ ফাংশনটির মান বৃহত্তম হবে?",
          "options": [
            "$-4$",
            "$3$",
            "$4$",
            "$9$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$4$।",
            "steps": [
              "$F'(x) = \\frac{x-4}{9-x^2} = 0 \\Rightarrow x = 4$। (শুদ্ধি নোট: $3 < x < 4$ হলে $F'(x) > 0$ এবং $x > 4$ হলে $F'(x) < 0$, তাই $x = 4$ বিন্দুতে স্থানীয় গুরুমান রয়েছে; তবে $[0, 4]$ ব্যবধিতে $t = 3$ বিন্দুতে সমাকল্যটি অসংজ্ঞায়িত।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q21",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "BUET 13-14, GST A 23-24"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_0^1 \\frac{x}{1+x^4} dx$ এর মান কত ?",
          "options": [
            "$\\frac{\\pi}{8}$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{3}$",
            "$\\frac{2\\pi}{3}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{\\pi}{8}$।",
            "steps": [
              "$\\frac{1}{2}[\\tan^{-1}(x^2)]_0^1 = \\frac{1}{2} \\cdot \\frac{\\pi}{4} = \\frac{\\pi}{8}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q22",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "KhU A 17-18"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_0^{2b} \\frac{dx}{\\sqrt{2bx - x^2}} = ?$",
          "options": [
            "$\\pi$",
            "$\\frac{\\pi}{2}$",
            "$2\\pi$",
            "$\\frac{\\pi}{3}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\pi$।",
            "steps": [
              "$\\int_0^{2b} \\frac{dx}{\\sqrt{b^2 - (x-b)^2}} = \\left[\\sin^{-1}\\left(\\frac{x-b}{b}\\right)\\right]_0^{2b} = \\frac{\\pi}{2} - \\left(-\\frac{\\pi}{2}\\right) = \\pi$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q23",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{-1}^0 |x| dx = ?$",
          "options": [
            "$2$",
            "$1$",
            "$\\frac{1}{2}$",
            "$0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{1}{2}$।",
            "steps": [
              "$\\int_{-1}^0 (-x)dx = \\left[-\\frac{x^2}{2}\\right]_{-1}^0 = \\frac{1}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q24",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 31006,
          "prompt": "$2\\int_0^1 \\operatorname{cosec}\\left(\\sin^{-1}\\frac{1}{x}\\right)dx = ?$",
          "options": [
            "$2.5$",
            "$2.0$",
            "$1.5$",
            "$1.0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$1.0$।",
            "steps": [
              "$2\\int_0^1 \\operatorname{cosec}(\\operatorname{cosec}^{-1} x)dx = 2\\int_0^1 x,dx = 2 \\cdot \\frac{1}{2} = 1$। (শুদ্ধি নোট: ডোমেইন সতর্কতা: বাস্তব সংখ্যার ক্ষেত্রে $0 < x < 1$ ব্যবধিতে $\\frac{1}{x} > 1$ হওয়ায় $\\sin^{-1}(1/x)$ (এবং $\\operatorname{cosec}^{-1}x$) অসংজ্ঞায়িত; তবে ভর্তি পরীক্ষার প্রচলিত শর্টকাট $\\operatorname{cosec}(\\operatorname{cosec}^{-1}x)=x$ ব্যবহারে উত্তর $1.0$ (ঘ) পাওয়া যায়।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q25",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "GST A 22-23"
        },
        {
          "typeId": 31006,
          "prompt": "$3\\int_0^{\\pi/2} \\sin 3x,e^{\\cos 3x}dx = ?$",
          "options": [
            "$3e$",
            "$1 - e$",
            "$e - 1$",
            "$3e - 1$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$e - 1$।",
            "steps": [
              "$z = \\cos 3x \\Rightarrow dz = -3\\sin 3x,dx$, সীমা $1$ থেকে $0$। $\\int_1^0 e^z(-dz) = [e^z]_0^1 = e - 1$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q26",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "GST A 22-23"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_0^2 \\frac{x}{\\sqrt{9 - 2x^2}} dx$ এর মান কোনটি?",
          "options": [
            "$\\frac{1}{2}$",
            "$\\ln 2$",
            "$\\frac{1}{\\sqrt{2}}$",
            "$1$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\left[-\\frac{1}{2}\\sqrt{9 - 2x^2}\\right]_0^2 = -\\frac{1}{2}(1) + \\frac{1}{2}(3) = 1$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q27",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_0^1 \\frac{x}{x^4 + 1} dx$ এর মান কোনটি?",
          "options": [
            "$\\frac{\\pi}{2}$",
            "$\\frac{\\pi}{8}$",
            "$\\frac{\\pi}{6}$",
            "$\\frac{\\pi}{4}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{\\pi}{8}$।",
            "steps": [
              "$\\frac{1}{2}[\\tan^{-1} x^2]_0^1 = \\frac{\\pi}{8}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q28",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_0^1 \\frac{\\tan^{-1} x}{1 + x^2} dx$ এর মান কোনটি?",
          "options": [
            "$\\frac{\\pi^2}{16}$",
            "$\\frac{\\pi^2}{32}$",
            "$\\frac{\\pi}{32}$",
            "$\\frac{\\pi}{16}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{\\pi^2}{32}$।",
            "steps": [
              "ধরি $z = \\tan^{-1} x \\Rightarrow dz = \\frac{dx}{1 + x^2}$, সীমা $0$ থেকে $\\frac{\\pi}{4}$। সুতরাং $\\int_0^{\\pi/4} z,dz = \\left[\\frac{z^2}{2}\\right]_0^{\\pi/4} = \\frac{\\pi^2}{32}$। (শুদ্ধি নোট: মূল পৃষ্ঠায় ব্যাখ্যা না থাকায় সমাধান সংযুক্ত করা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q29",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "JU A 24-25 SET-7, JU A 23-24 SET-M"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{0}^{\\frac{\\pi}{2}} \\sin^2 x ,dx$ সমান কত?",
          "options": [
            "$\\frac{\\pi}{2}$",
            "$0$",
            "$\\frac{\\pi}{4}$",
            "$1$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{\\pi}{4}$।",
            "steps": [
              "$2I = \\int_0^{\\pi/2} (\\sin^2 x + \\cos^2 x)dx = \\frac{\\pi}{2} \\Rightarrow I = \\frac{\\pi}{4}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q30",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "JnU A 15-16"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{0}^{2} f(x),dx = 2$ হলে, $\\int_{-\\frac{1}{2}}^{\\frac{1}{2}} f(1 - 2x),dx =$ কত?",
          "options": [
            "$\\frac{1}{4}$",
            "$\\frac{1}{2}$",
            "$1$",
            "$4$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$1$।",
            "steps": [
              "$u = 1 - 2x \\Rightarrow dx = -\\frac{1}{2}du$, সীমা $2$ থেকে $0$। $\\frac{1}{2}\\int_0^2 f(u)du = \\frac{1}{2} \\times 2 = 1$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q31",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "GST A 21-22"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{-2}^{-1} (x + |x|),dx = ?$",
          "options": [
            "$3$",
            "$0$",
            "$1$",
            "$6$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$0$।",
            "steps": [
              "$-2 \\le x \\le -1$ ব্যবধিতে $|x| = -x$, তাই $\\int_{-2}^{-1}(x - x),dx = \\int_{-2}^{-1} 0,dx = 0$। (শুদ্ধি নোট: মূল পৃষ্ঠায় ব্যাখ্যা না থাকায় সমাধান সংযুক্ত করা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q32",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "DU A 21-22"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{2}^{5} \\frac{dx}{x^{2} - 4x + 13} = ?$",
          "options": [
            "$\\frac{\\pi}{2}$",
            "$\\frac{3\\pi}{4}$",
            "$\\frac{3\\pi}{4}$",
            "$\\frac{\\pi}{12}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{\\pi}{12}$।",
            "steps": [
              "$\\int_2^5 \\frac{dx}{(x-2)^2 + 3^2} = \\left[\\frac{1}{3}\\tan^{-1}\\left(\\frac{x-2}{3}\\right)\\right]_2^5 = \\frac{1}{3} \\cdot \\frac{\\pi}{4} = \\frac{\\pi}{12}$। (শুদ্ধি নোট: অপশন খ ও গ উভয়ই অভিন্ন ($\\frac{3\\pi}{4}$); তবে মূল চিহ্নিত উত্তর ঘ ($\\frac{\\pi}{12}$) সঠিক।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q33",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "BUP FST 19 20, SUST A 09-10"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{0}^{1} \\frac{1-x}{1+x},dx = ?$",
          "options": [
            "$-\\ln\\left(\\frac{4}{e}\\right)$",
            "$\\ln\\left(\\frac{4}{e}\\right)$",
            "$-\\ln(4e)$",
            "$\\ln(4e)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\ln\\left(\\frac{4}{e}\\right)$।",
            "steps": [
              "$\\int_0^1 \\left(\\frac{2}{1+x} - 1\\right)dx = 2\\ln 2 - 1 = \\ln 4 - \\ln e = \\ln\\left(\\frac{4}{e}\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q34",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "GST A 21-22"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{0}^{2}|x-1|,dx = ?$",
          "options": [
            "$0$",
            "$1$",
            "$2$",
            "$\\frac{1}{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\int_0^2 |x - 1|,dx = \\int_0^1 (1 - x),dx + \\int_1^2 (x - 1),dx = \\left[x - \\frac{x^2}{2}\\right]_0^1 + \\left[\\frac{x^2}{2} - x\\right]_1^2 = \\frac{1}{2} + \\frac{1}{2} = 1$। (শুদ্ধি নোট: মূল পৃষ্ঠায় ব্যাখ্যা না থাকায় সমাধান সংযুক্ত করা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q35",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "DU A 20-21"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{1}^{15} \\frac{x+2}{(x+1)(x+3)},dx =$ কত?",
          "options": [
            "$2$",
            "$6$",
            "$4$",
            "$\\ln 6$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\ln 6$।",
            "steps": [
              "$\\frac{1}{2}\\int_1^{15} \\frac{2x+4}{x^2+4x+3}dx = \\frac{1}{2}[\\ln|x^2+4x+3|]_1^{15} = \\frac{1}{2}\\ln\\frac{288}{8} = \\frac{1}{2}\\ln 36 = \\ln 6$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q36",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{0}^{a}(2x+3),dx = -2$ হলে $a$ এর মান কত?",
          "options": [
            "$-2,-1$",
            "$-2,1$",
            "$2,-1$",
            "$2,1$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$-2,-1$।",
            "steps": [
              "$[x^2 + 3x]_0^a = a^2 + 3a = -2 \\Rightarrow a^2 + 3a + 2 = 0 \\therefore a = -1, -2$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q37",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "CU-A 19-20 Set-1"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{0}^{\\frac{\\pi}{2}} \\cos^5 x \\sin x , dx$ এর মান কত?",
          "options": [
            "$\\frac{1}{2}$",
            "$\\frac{1}{3}$",
            "$-\\frac{1}{6}$",
            "$\\frac{1}{6}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{1}{6}$।",
            "steps": [
              "$\\left[-\\frac{\\cos^6 x}{6}\\right]_0^{\\pi/2} = 0 + \\frac{1}{6} = \\frac{1}{6}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q38",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "CU-A 19-20 Set-1"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{0}^{\\ln 2} \\frac{e^x}{1+e^x},dx$ এর মান কোনটি?",
          "options": [
            "$\\ln\\frac{3}{2}$",
            "$\\ln\\frac{2}{3}$",
            "$\\frac{3}{2}$",
            "$\\frac{2}{3}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\ln\\frac{3}{2}$।",
            "steps": [
              "$[\\ln(1+e^x)]_0^{\\ln 2} = \\ln 3 - \\ln 2 = \\ln\\frac{3}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q39",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "JU A 23-24 SET-I"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_0^{\\frac{\\pi}{4}} \\frac{1}{1 + \\sin x} , dx$ এর মান কোনটি?",
          "options": [
            "$2 + \\sqrt{2}$",
            "$2 - \\sqrt{2}$",
            "$2\\sqrt{2}$",
            "$\\sqrt{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$2 - \\sqrt{2}$।",
            "steps": [
              "$\\int_0^{\\pi/4} (\\sec^2 x - \\sec x \\tan x)dx = [\\tan x - \\sec x]_0^{\\pi/4} = (1 - \\sqrt{2}) - (0 - 1) = 2 - \\sqrt{2}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q40",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "JU A 23-24 SET-I"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{0}^{\\frac{\\pi}{4}} \\frac{\\cos 2x}{\\cos^2 x},dx =$ কত",
          "options": [
            "$\\frac{\\pi}{2} - 1$",
            "$\\frac{\\pi}{2} + 1$",
            "$\\frac{\\pi}{4} - 1$",
            "$\\frac{\\pi}{4} + 1$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{\\pi}{2} - 1$।",
            "steps": [
              "$\\int_0^{\\pi/4} (2 - \\sec^2 x)dx = [2x - \\tan x]_0^{\\pi/4} = \\frac{\\pi}{2} - 1$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q41",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{0}^{\\frac{\\pi}{2}} \\frac{dx}{1+\\tan x}$ এর মান নির্ণয় করঃ",
          "options": [
            "$\\sec x$",
            "$\\frac{\\pi}{4}$",
            "$900$",
            "$\\frac{\\pi}{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{\\pi}{4}$।",
            "steps": [
              "$\\int_0^{\\pi/2} \\frac{\\cos x}{\\sin x + \\cos x}dx = \\left[\\frac{x}{2}\\right]_0^{\\pi/2} + \\frac{1}{2}[\\ln|\\sin x + \\cos x|]_0^{\\pi/2} = \\frac{\\pi}{4}$। (শুদ্ধি নোট: অপশন গ-তে $900$ একটি মুদ্রণত্রুটি (সম্ভবত $90^\\circ$); মূল চিহ্নিত উত্তর খ ($\\frac{\\pi}{4}$) সঠিক।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q42",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "CU A 18-19"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{0}^{\\frac{\\pi}{2}} \\frac{dx}{1+\\cos x}$ এর মান কত?",
          "options": [
            "$\\sqrt{3}+1$",
            "$\\frac{3\\pi}{4}$",
            "$1$",
            "$\\frac{\\pi}{4}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\int_0^{\\pi/2} \\frac{dx}{1 + \\cos x} = \\int_0^{\\pi/2} \\frac{dx}{2\\cos^2(x/2)} = \\frac{1}{2}\\int_0^{\\pi/2} \\sec^2(x/2),dx = \\left[\\tan\\frac{x}{2}\\right]_0^{\\pi/2} = \\tan\\frac{\\pi}{4} - \\tan 0 = 1$। (শুদ্ধি নোট: মূল পৃষ্ঠায় ব্যাখ্যা না থাকায় সমাধান সংযুক্ত করা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q43",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "CU A 18-19"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{1}^{\\frac{1}{\\sqrt{2}}} \\frac{dx}{\\sqrt{1-x^2}}$ এর মান কোনটি?",
          "options": [
            "$\\pi/4$",
            "$-\\pi/4$",
            "$\\pi/2$",
            "$4/\\pi$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$-\\pi/4$।",
            "steps": [
              "$[\\sin^{-1} x]_1^{1/\\sqrt{2}} = \\frac{\\pi}{4} - \\frac{\\pi}{2} = -\\frac{\\pi}{4}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q44",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "JU A 23-24 SET-M"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{\\sqrt{e}}^{1} x \\ln \\frac{1}{x^2},dx$ এর মান কত?",
          "options": [
            "$e+1$",
            "$\\frac{1}{e}$",
            "$\\frac{1}{2}$",
            "$e+\\frac{1}{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{1}{2}$।",
            "steps": [
              "$\\int_{\\sqrt{e}}^1 (-2x\\ln x)dx = [-x^2\\ln x]{\\sqrt{e}}^1 + \\int{\\sqrt{e}}^1 x,dx = \\frac{e}{2} + \\left(\\frac{1}{2} - \\frac{e}{2}\\right) = \\frac{1}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q45",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{0}^{\\frac{\\pi}{4}} \\frac{1}{1-\\sin x},dx$ এর মান কোনটি?",
          "options": [
            "$2+\\sqrt{2}$",
            "$2-\\sqrt{2}$",
            "$2\\sqrt{2}$",
            "$\\sqrt{2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\sqrt{2}$।",
            "steps": [
              "$\\int_0^{\\pi/4} (\\sec^2 x + \\sec x\\tan x)dx = [\\tan x + \\sec x]_0^{\\pi/4} = (1 + \\sqrt{2}) - (0 + 1) = \\sqrt{2}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q46",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "JU A 23-24 SET-P"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{0}^{\\pi}(\\sin x + 2\\cos x),dx$ এর মান কত হবে?",
          "options": [
            "$1$",
            "$-2$",
            "$2$",
            "$-1$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$2$।",
            "steps": [
              "$[-\\cos x + 2\\sin x]_0^\\pi = (1 + 0) - (-1 + 0) = 2$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q47",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{0}^{\\pi/4} \\frac{dx}{1+\\sin x}$ এর মান কত?",
          "options": [
            "$2+\\sqrt{2}$",
            "$2-\\sqrt{2}$",
            "$\\sqrt{2}-2$",
            "$\\sqrt{2}+1$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$2-\\sqrt{2}$।",
            "steps": [
              "$[\\tan x - \\sec x]_0^{\\pi/4} = (1 - \\sqrt{2}) - (0 - 1) = 2 - \\sqrt{2}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q48",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{1}^{4} \\frac{\\ln x}{\\sqrt{x}},dx$ এর মান কত?",
          "options": [
            "$4\\ln 2 - 4$",
            "$1\\ln 2 - 8$",
            "$8\\ln 2 - 4$",
            "$8\\ln 2 + 4$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$8\\ln 2 - 4$।",
            "steps": [
              "$\\sqrt{x} = z$ ধরে পাই $\\int_1^2 4\\ln z,dz = 4[z\\ln z - z]_1^2 = 4(2\\ln 2 - 2 + 1) = 8\\ln 2 - 4$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q49",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "JUST A 16-17"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{0}^{2} \\frac{dx}{\\sqrt{4x+1}}$ এর মান নির্ণয় কর।",
          "options": [
            "$\\frac{3}{2}$",
            "$6$",
            "$\\frac{2}{3}$",
            "none"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "none।",
            "steps": [
              "$z = 4x+1$, সীমা $1$ থেকে $9$। $\\frac{1}{4}[2\\sqrt{z}]_1^9 = \\frac{1}{2}(3 - 1) = 1$, যা কোনো অপশনে নেই।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q50",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU C 20-21 (SET 1)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_0^1 xe^{x^2},dx$ এর মান কত?",
          "options": [
            "$\\frac{1}{2}(1 - e)$",
            "$\\frac{1}{2}(e - 1)$",
            "$\\frac{e}{2}$",
            "$\\frac{1}{2}(e + 1)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{1}{2}(e - 1)$।",
            "steps": [
              "ধরি $z = x^2 \\Rightarrow x,dx = \\frac{1}{2}dz$, সীমা $0$ থেকে $1$। সুতরাং $\\frac{1}{2}\\int_0^1 e^z,dz = \\frac{1}{2}[e^z]_0^1 = \\frac{1}{2}(e - 1)$। (শুদ্ধি নোট: মূল পৃষ্ঠায় ব্যাখ্যা না থাকায় সমাধান সংযুক্ত করা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q51",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU C 20-21 (SET 1)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\alpha$ এর কোন মানের জন্যে $l(\\alpha) = \\int_{0}^{1} (x^{2} - \\alpha)^{2},dx$ এর মান সর্বনিম্ন হবে?",
          "options": [
            "$3/20$",
            "$4/45$",
            "$1/3$",
            "$1$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$1/3$।",
            "steps": [
              "$l(\\alpha) = \\frac{1}{5} - \\frac{2\\alpha}{3} + \\alpha^2$। সর্বনিম্ন মানের জন্য $l'(\\alpha) = -\\frac{2}{3} + 2\\alpha = 0 \\therefore \\alpha = \\frac{1}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q52",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU C 20-21 (SET 2)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{0}^{1} \\frac{dx}{\\sqrt{2x-x^{2}}}$ এর মান কোনটি?",
          "options": [
            "$\\pi$",
            "$1$",
            "$\\frac{\\pi}{2}$",
            "$2$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{\\pi}{2}$।",
            "steps": [
              "$[\\sin^{-1}(x-1)]_0^1 = 0 - \\left(-\\frac{\\pi}{2}\\right) = \\frac{\\pi}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q53",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "JU A 22-23 SET-G, CU D 22-23(Afternoon), CU D 21-22(Evening)"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{0}^{\\frac{\\pi}{3}} \\frac{dx}{1-\\sin x}$ এর মান কোনটি?",
          "options": [
            "$1-\\sqrt{3}$",
            "$1+\\sqrt{3}$",
            "$2\\sqrt{3}$",
            "$2+\\sqrt{3}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$1+\\sqrt{3}$।",
            "steps": [
              "$[\\tan x + \\sec x]_0^{\\pi/3} = (\\sqrt{3} + 2) - (0 + 1) = 1 + \\sqrt{3}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q54",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "JU A 22-23 SET-P"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{0}^{1} \\frac{dx}{\\sqrt{4-3x^{2}}}$ এর মান কোনটি?",
          "options": [
            "$\\frac{\\pi}{3\\sqrt{3}}$",
            "$\\frac{\\pi}{\\sqrt{3}}$",
            "$\\frac{\\pi}{2\\sqrt{3}}$",
            "$\\frac{\\pi}{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{\\pi}{3\\sqrt{3}}$।",
            "steps": [
              "$\\frac{1}{\\sqrt{3}}\\left[\\sin^{-1}\\frac{\\sqrt{3}x}{2}\\right]_0^1 = \\frac{1}{\\sqrt{3}} \\cdot \\frac{\\pi}{3} = \\frac{\\pi}{3\\sqrt{3}}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q55",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "JU A 22-23 SET-P"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_0^x f(p)f'(p),dp = ?$",
          "options": [
            "$\\frac{1}{2}f^2(x)$",
            "$\\frac{1}{2}x^2$",
            "$\\frac{1}{2}\\left[{f(x)}^2 - {f(0)}^2\\right]$",
            "$f(x) - f(0)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{1}{2}\\left[{f(x)}^2 - {f(0)}^2\\right]$।",
            "steps": [
              "$\\left[\\frac{{f(p)}^2}{2}\\right]_0^x = \\frac{1}{2}\\left[{f(x)}^2 - {f(0)}^2\\right]$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q56",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "DU A 15-16, অসীম স্যার"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{1}^{2} \\frac{x^{2} - 2}{x^{2}} dx = ?$",
          "options": [
            "$0$",
            "$4$",
            "$2$",
            "None"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$0$।",
            "steps": [
              "$\\left[x + \\frac{2}{x}\\right]_1^2 = (2 + 1) - (1 + 2) = 0$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q57",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "CU A 11-12"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{0}^{1} x^{4}(1-x)^{5},dx =$ কত?",
          "options": [
            "$\\frac{1}{1260}$",
            "$\\frac{1}{280}$",
            "$\\frac{1}{315}$",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{1}{1260}$।",
            "steps": [
              "বিটা ফাংশন বা বিস্তৃতি ব্যবহার করে $\\frac{4! 5!}{10!} = \\frac{1}{1260}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q58",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU C 18-19"
        },
        {
          "typeId": 31006,
          "prompt": "যদি $f(x) = -f(-x)$ হয়, তবে $\\int_{-a}^{a} f(x),dx =$ কত?",
          "options": [
            "$1$",
            "$a$",
            "$2a$",
            "$0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$0$।",
            "steps": [
              "$f(x)$ অযুগ্ম ফাংশন হওয়ায় $\\int_{-a}^a f(x)dx = 0$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q59",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU C 17-18"
        },
        {
          "typeId": 31006,
          "prompt": "ধনাত্মক $x$ এর জন্য $F(x) = \\int_{1}^{x} \\ln t,dt$ হলে $F'(x) = ?$",
          "options": [
            "$-\\frac{1}{x^{2}}$",
            "$\\ln x$",
            "$x \\ln x$",
            "$x \\ln x - x$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\ln x$।",
            "steps": [
              "ক্যালকুলাসের মৌলিক উপপাদ্য অনুযায়ী $F'(x) = \\ln x$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q60",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "DU A 13-14, অসীম স্যার, কেতাব স্যার"
        },
        {
          "typeId": 31006,
          "prompt": "$X = \\int_{0}^{4} \\sqrt{2x + 1},dx$ হলে, $X$-এর মান কত?",
          "options": [
            "$\\frac{26}{5}$",
            "$\\frac{26}{3}$",
            "$\\frac{3}{26}$",
            "$26$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\frac{26}{3}$।",
            "steps": [
              "$\\left[\\frac{(2x+1)^{3/2}}{3}\\right]_0^4 = \\frac{1}{3}(27 - 1) = \\frac{26}{3}$। (শুদ্ধি নোট: ট্যাগে `18-10` একটি মুদ্রণত্রুটি (সম্ভবত `18-19`); মূল চিহ্নিত উত্তর খ ($\\frac{26}{3}$) সঠিক।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q61",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "JU A 18-10 SET D"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{1}^{3} \\frac{1}{x} \\cos(\\ln x),dx$",
          "options": [
            "$-\\cos(\\ln 3)$",
            "$-\\sin(\\ln 3)$",
            "$\\cos(\\ln 3)$",
            "$\\sin(\\ln 3)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\sin(\\ln 3)$।",
            "steps": [
              "$[\\sin(\\ln x)]_1^3 = \\sin(\\ln 3) - \\sin 0 = \\sin(\\ln 3)$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q62",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "JU A 16-17 SET 7"
        },
        {
          "typeId": 31006,
          "prompt": "যদি $\\int_{1}^{5}\\frac{dx}{2x - 1} = \\ln P$ হয় তবে $P$ এর মান কত ?",
          "options": [
            "$3$",
            "$9$",
            "$10$",
            "$81$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$3$।",
            "steps": [
              "$\\left[\\frac{\\ln(2x-1)}{2}\\right]_1^5 = \\frac{1}{2}\\ln 9 = \\ln 3 \\therefore P = 3$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q63",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "DIN.B 21, JU A 15-16 SET 1, কেতাব স্যার"
        },
        {
          "typeId": 31006,
          "prompt": "$\\int_{0}^{\\frac{\\pi}{2}} \\frac{\\cos t,dt}{\\sqrt{9-\\sin^{2} t}} = ?$",
          "options": [
            "$\\sin^{-1}(2/5)$",
            "$\\sin^{-1}(1/3)$",
            "$\\sin^{-1}(2/7)$",
            "$1/5$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\sin^{-1}(1/3)$।",
            "steps": [
              "$\\left[\\sin^{-1}\\left(\\frac{\\sin t}{3}\\right)\\right]_0^{\\pi/2} = \\sin^{-1}(1/3)$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q64",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU H 10-11"
        },
        {
          "typeId": 31006,
          "prompt": "If $a > 0$ then $\\int_{2a}^{a^{2}} \\frac{1}{x},dx = ?$",
          "options": [
            "$\\log_{e} \\frac{a}{2}$",
            "$\\log_{e}(a^{2}-2a)$",
            "$\\log_{e} 2$",
            "$2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্দিষ্ট যোগজ",
            "whyThisValue": "$\\log_{e} \\frac{a}{2}$।",
            "steps": [
              "$[\\ln x]_{2a}^{a^2} = \\ln a^2 - \\ln 2a = \\ln\\frac{a}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t6:q65",
          "formulaIndex": 0,
          "formulaLabel": "নির্দিষ্ট যোগজ",
          "sourceTag": "RU F 15-16"
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "ch10-integration:t7",
      "title": "পরমমান সংক্রান্ত",
      "questions": [
        {
          "typeId": 31007,
          "prompt": "$\\int_{-3}^{-2}(x+|x|) dx$ এর মান-",
          "options": [
            "$3$",
            "$-3$",
            "$1$",
            "$0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "পরমমান সংক্রান্ত",
            "whyThisValue": "$0$।",
            "steps": [
              "$-3 \\le x \\le -2$ ব্যবধিতে $|x| = -x$, তাই $\\int_{-3}^{-2} (x - x)dx = 0$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t7:q1",
          "formulaIndex": 0,
          "formulaLabel": "পরমমান সংক্রান্ত",
          "sourceTag": "GST A 24-25"
        },
        {
          "typeId": 31007,
          "prompt": "$\\int_{-1}^{1} |x| dx$",
          "options": [
            "$2$",
            "$-1$",
            "$1$",
            "$0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পরমমান সংক্রান্ত",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\int_{-1}^1 |x|dx = \\int_{-1}^0 (-x)dx + \\int_0^1 x,dx = \\frac{1}{2} + \\frac{1}{2} = 1$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t7:q2",
          "formulaIndex": 0,
          "formulaLabel": "পরমমান সংক্রান্ত",
          "sourceTag": "JUST A 16-17"
        },
        {
          "typeId": 31007,
          "prompt": "$\\int_0^{10}|x-5|dx = ?$",
          "options": [
            "$\\frac{25}{2}$",
            "$25$",
            "$50$",
            "$5$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পরমমান সংক্রান্ত",
            "whyThisValue": "$25$।",
            "steps": [
              "ধরি $z = x - 5$। তখন $\\int_{-5}^5 |z|dz = \\int_{-5}^0 (-z)dz + \\int_0^5 z,dz = \\frac{25}{2} + \\frac{25}{2} = 25$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t7:q3",
          "formulaIndex": 0,
          "formulaLabel": "পরমমান সংক্রান্ত",
          "sourceTag": "DRMC 24, DU A 15-16, অসীম স্যার"
        }
      ]
    },
    {
      "typeNumber": 8,
      "typeKey": "ch10-integration:t8",
      "title": "ক্ষেত্রফল নির্ণয়",
      "questions": [
        {
          "typeId": 31008,
          "prompt": "$[0, 2\\pi]$ ব্যবধিতে $\\sin x$ ও $\\sin(-x)$ দ্বারা আবদ্ধ ক্ষেত্রফল কোনটি?",
          "options": [
            "$32$",
            "$16$",
            "$8$",
            "$0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$8$।",
            "steps": [
              "$\\sin(-x) = -\\sin x$। ক্ষেত্রফল $= \\int_0^{2\\pi} 2|\\sin x|dx = \\int_0^\\pi 2\\sin x,dx + \\int_\\pi^{2\\pi} (-2\\sin x)dx = 4 + 4 = 8$ বর্গ একক।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q1",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়"
        },
        {
          "typeId": 31008,
          "prompt": "$x = y^{2}$ এবং $y = x - 2$ দ্বারা আবদ্ধ ক্ষেত্রফল কোনটি?",
          "options": [
            "$\\frac{11}{2}$",
            "$\\frac{9}{2}$",
            "$\\frac{5}{2}$",
            "$3$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$\\frac{9}{2}$।",
            "steps": [
              "$y^2 - y - 2 = 0 \\Rightarrow y = 2, -1$। ক্ষেত্রফল $= \\int_{-1}^2 (y + 2 - y^2)dy = \\left[\\frac{y^2}{2} + 2y - \\frac{y^3}{3}\\right]_{-1}^2 = \\frac{3}{2} + 6 - 3 = \\frac{9}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q2",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "FET 23-24"
        },
        {
          "typeId": 31008,
          "prompt": "সরলরেখা $y = 2x$ এবং পরাবৃত্ত $x^2 = 4y$ দ্বারা আবদ্ধ সাধারণ অংশের ক্ষেত্রফল হবে-",
          "options": [
            "$\\frac{32}{3}$",
            "$\\frac{64}{3}$",
            "$\\frac{128}{3}$",
            "$64$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$\\frac{64}{3}$।",
            "steps": [
              "ছেদবিন্দু: $x^2 = 4(2x) = 8x \\Rightarrow x = 0, 8$। ক্ষেত্রফল $= \\int_0^8 \\left(2x - \\frac{x^2}{4}\\right)dx = \\left[x^2 - \\frac{x^3}{12}\\right]_0^8 = 64 - \\frac{512}{12} = 64 - \\frac{128}{3} = \\frac{64}{3}$ বর্গ একক। (শুদ্ধি নোট: মূল পৃষ্ঠায় ব্যাখ্যা না থাকায় সমাধান সংযুক্ত করা হয়েছে; চর্চার চিহ্নিত উত্তর খ) $\\frac{64}{3}$ সঠিক।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q3",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "GST A 25-26"
        },
        {
          "typeId": 31008,
          "prompt": "$y = x^2$ এবং $y = 4$ দ্বারা সীমাবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত?",
          "options": [
            "$\\frac{16}{3}$",
            "$\\frac{8}{3}$",
            "$\\frac{32}{3}$",
            "$\\frac{4}{3}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$\\frac{32}{3}$।",
            "steps": [
              "ছেদবিন্দু $x = \\pm 2$। ক্ষেত্রফল $= \\int_{-2}^2 (4 - x^2)dx = 2\\left[4x - \\frac{x^3}{3}\\right]_0^2 = 2\\left(8 - \\frac{8}{3}\\right) = \\frac{32}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q4",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "JnU A 25-26"
        },
        {
          "typeId": 31008,
          "prompt": "$y^2 = 4x$ এবং $y = x$ দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত?",
          "options": [
            "$\\frac{4}{3}$ বর্গ একক",
            "$\\frac{8}{3}$ বর্গ একক",
            "$\\frac{5}{6}$ বর্গ একক",
            "$\\frac{4}{9}$ বর্গ একক"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$\\frac{8}{3}$ বর্গ একক।",
            "steps": [
              "ছেদবিন্দু $(0,0)$ ও $(4,4)$। ক্ষেত্রফল $= \\int_0^4 (2\\sqrt{x} - x)dx = \\left[\\frac{4}{3}x^{3/2} - \\frac{x^2}{2}\\right]_0^4 = \\frac{32}{3} - 8 = \\frac{8}{3}$ বর্গ একক।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q5",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "KhU A 24-25"
        },
        {
          "typeId": 31008,
          "prompt": "$y = 4x^2$ বক্ররেখা এবং $x = 1$ ও $x = 2$ সরলরেখা দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কোনটি ?",
          "options": [
            "$\\frac{24}{5}$ বর্গএকক",
            "$\\frac{32}{3}$ বর্গএকক",
            "$32$ বর্গএকক",
            "$\\frac{28}{3}$ বর্গএকক"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$\\frac{28}{3}$ বর্গএকক।",
            "steps": [
              "ক্ষেত্রফল $A = \\int_1^2 4x^2,dx = 4\\left[\\frac{x^3}{3}\\right]_1^2 = \\frac{4}{3}(8 - 1) = \\frac{28}{3}$ বর্গএকক।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q6",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "MBSTU A 19-20, FET 21-22"
        },
        {
          "typeId": 31008,
          "prompt": "$y = 2x - x^2$ এবং $x$-অক্ষ দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত?",
          "options": [
            "$\\frac{4}{3}$ square units",
            "$\\frac{2}{3}$ square units",
            "$\\frac{8}{3}$ square units",
            "$1$ square unit"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$\\frac{4}{3}$ square units।",
            "steps": [
              "$y = 0 \\implies 2x - x^2 = 0 \\implies x = 0, 2$। ক্ষেত্রফল $= \\int_0^2 (2x - x^2),dx = \\left[x^2 - \\frac{x^3}{3}\\right]_0^2 = 4 - \\frac{8}{3} = \\frac{4}{3}$ বর্গ একক। (শুদ্ধি নোট: মূল পৃষ্ঠায় ব্যাখ্যা না থাকায় সমাধান সংযুক্ত করা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q7",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "DU A 24-25"
        },
        {
          "typeId": 31008,
          "prompt": "$y = -|x|$, $x$ অক্ষ রেখা ও $y = -4$ রেখার দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত?",
          "options": [
            "$8$ sq. unit",
            "$0$ sq. unit",
            "$16$ sq. unit",
            "$32$ sq. unit"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$16$ sq. unit।",
            "steps": [
              "$\\Delta = \\frac{1}{2} \\times 4 \\times 8 = 16$ sq. unit।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q8",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "JnU A 17-18"
        },
        {
          "typeId": 31008,
          "prompt": "$y^2 = 4x$ বক্ররেখা এবং $y = x$ সরলরেখা দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "$\\frac{1}{2}$",
            "$\\frac{5}{3}$",
            "$\\frac{8}{3}$",
            "$\\frac{7}{3}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$\\frac{8}{3}$।",
            "steps": [
              "ক্ষেত্রফল $= \\int_0^4 (2\\sqrt{x} - x)dx = \\frac{8}{3}$ বর্গ একক। শর্টকাট: $\\frac{8a^2}{3m^3} = \\frac{8 \\times 1^2}{3 \\times 1^3} = \\frac{8}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q9",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "RU C 24-25"
        },
        {
          "typeId": 31008,
          "prompt": "$xy - 4 = 0$ অধিবৃত্ত, $x$-অক্ষ, $x = 1$ এবং $x - e$ রেখা দুইটি দ্বারা সীমাবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "$2$",
            "$3$",
            "$4$",
            "$5$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$4$।",
            "steps": [
              "$y = \\frac{4}{x}$। ক্ষেত্রফল $= \\int_1^e \\frac{4}{x}dx = [4\\ln x]_1^e = 4(1 - 0) = 4$ বর্গ একক। (শুদ্ধি নোট: প্রশ্নে \"$x - e$\" একটি মুদ্রণত্রুটি, এর সঠিক রূপ \"$x = e$\"।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q10",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "GST A 23-24"
        },
        {
          "typeId": 31008,
          "prompt": "$x^2 + y^2 = 4$ বৃত্ত দ্বারা সঠিক ক্ষেত্রের ক্ষেত্রফল কত?",
          "options": [
            "$\\pi$",
            "$2\\pi$",
            "$4\\pi$",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$4\\pi$।",
            "steps": [
              "ব্যাসার্ধ $r = 2$, সুতরাং বৃত্তের ক্ষেত্রফল $= \\pi r^2 = 4\\pi$ বর্গ একক। (শুদ্ধি নোট: প্রশ্নে \"সঠিক ক্ষেত্রের\" একটি মুদ্রণত্রুটি, এর অর্থ \"আবদ্ধ/সীমাবদ্ধ ক্ষেত্রের\"; মূল চিহ্নিত উত্তর গ ($4\\pi$) সঠিক।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q11",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "CU-A 22-23 (Shift-4)"
        },
        {
          "typeId": 31008,
          "prompt": "$y = 4x^{2}$ বক্ররেখা, $x = 1, x = 2$ এবং $y = 0$ সরলরেখা দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "$\\frac{24}{5}$",
            "$\\frac{32}{3}$",
            "$32$",
            "$\\frac{28}{3}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$\\frac{28}{3}$।",
            "steps": [
              "ক্ষেত্রফল $= \\int_1^2 4x^2,dx = 4\\left[\\frac{x^3}{3}\\right]_1^2 = \\frac{4}{3}(8 - 1) = \\frac{28}{3}$ বর্গ একক। (শুদ্ধি নোট: মূল পৃষ্ঠায় ব্যাখ্যা না থাকায় সমাধান সংযুক্ত করা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q12",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 31008,
          "prompt": "$x = 0, x = 4, y = 1$ ও $y = 5$ রেখাগুলো দ্বারা আবদ্ধ এলাকার ক্ষেত্রফল কত বর্গ একক হবে?",
          "options": [
            "$20$",
            "$24$",
            "$15$",
            "$16$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$16$।",
            "steps": [
              "রেখাগুলো দ্বারা গঠিত আয়তক্ষেত্রের দৈর্ঘ্য $= 4 - 0 = 4$ এবং প্রস্থ $= 5 - 1 = 4$। ক্ষেত্রফল $= 4 \\times 4 = 16$ বর্গ একক। (শুদ্ধি নোট: মূল পৃষ্ঠায় ব্যাখ্যা না থাকায় সমাধান সংযুক্ত করা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q13",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "JnU A 16-17"
        },
        {
          "typeId": 31008,
          "prompt": "$y = x^{2}$, $x$-অক্ষ, $x = 0$ এবং $x = 3$ দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "$3$",
            "$6$",
            "$8$",
            "$9$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$9$।",
            "steps": [
              "ক্ষেত্রফল $= \\int_0^3 x^2,dx = \\left[\\frac{x^3}{3}\\right]_0^3 = \\frac{27}{3} = 9$ বর্গ একক। (শুদ্ধি নোট: মূল পৃষ্ঠায় ব্যাখ্যা না থাকায় সমাধান সংযুক্ত করা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q14",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 31008,
          "prompt": "$y^2 = 4x$ এবং $y - 2x = 0$ দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "$3$",
            "$\\frac{1}{3}$",
            "$6$",
            "$\\frac{1}{6}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$\\frac{1}{3}$।",
            "steps": [
              "$a = 1, m = 2$। ক্ষেত্রফল $= \\frac{8a^2}{3m^3} = \\frac{8 \\times 1^2}{3 \\times 2^3} = \\frac{1}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q15",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 31008,
          "prompt": "প্রথম চতুর্থাংশে $x^2 + y^2 = 1$ এবং $4x^2 + y^2 = 4$ দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "$2\\pi$",
            "$\\pi$",
            "$\\frac{\\pi}{2}$",
            "$\\frac{\\pi}{4}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$\\frac{\\pi}{4}$।",
            "steps": [
              "প্রথম চতুর্ভাগের ক্ষেত্রফল $= \\int_0^1 \\left(2\\sqrt{1-x^2} - \\sqrt{1-x^2}\\right)dx = \\int_0^1 \\sqrt{1-x^2}dx = \\frac{\\pi}{4}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q16",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "GST A 21-22"
        },
        {
          "typeId": 31008,
          "prompt": "$y = 3x$, $x$-অক্ষ এবং $x = 2$ রেখা দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত?",
          "options": [
            "$12$",
            "$10$",
            "$6$",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$6$।",
            "steps": [
              "ক্ষেত্রফল $= \\int_0^2 3x,dx = \\left[\\frac{3x^2}{2}\\right]_0^2 = 6$ বর্গ একক। (শুদ্ধি নোট: মূল পৃষ্ঠায় ব্যাখ্যা না থাকায় সমাধান সংযুক্ত করা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q17",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "JU A 2024-25 Set 13"
        },
        {
          "typeId": 31008,
          "prompt": "$y = 3x$, $x$-অক্ষ এবং $x = 2$ দ্বারা সীমাবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "$6$",
            "$5$",
            "$4$",
            "$3$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$6$।",
            "steps": [
              "ক্ষেত্রফল $= \\int_0^2 3x,dx = \\left[\\frac{3x^2}{2}\\right]_0^2 = 6$ বর্গ একক। (শুদ্ধি নোট: মূল পৃষ্ঠায় ব্যাখ্যা না থাকায় সমাধান সংযুক্ত করা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q18",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 31008,
          "prompt": "$\\sqrt{3}$ একক দৈর্ঘ্যের একটি জ্যা বৃত্তের কেন্দ্রে $\\frac{\\pi}{3}$ কোণ উৎপন্ন করলে বৃত্তের ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "$\\pi$",
            "$3\\pi$",
            "$\\frac{\\pi}{\\sqrt{3}}$",
            "$\\sqrt{3}\\pi$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$3\\pi$।",
            "steps": [
              "কোসাইন সূত্রানুসারে $\\cos\\frac{\\pi}{3} = \\frac{2a^2 - (\\sqrt{3})^2}{2a^2} \\Rightarrow a^2 = 3 \\Rightarrow$ ক্ষেত্রফল $= \\pi a^2 = 3\\pi$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q19",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "GST A 20-21"
        },
        {
          "typeId": 31008,
          "prompt": "$[0,2]$ ব্যবধিতে $y = x - 1$ এবং $y = 0$ রেখা দ্বারা আবদ্ধ অঞ্চলের মোট ক্ষেত্রফল কত?",
          "options": [
            "$\\int_{0}^{2}(x-1) dx$",
            "$\\int_{0}^{2}|x-1| dx$",
            "$2\\int_{0}^{2}(1-x) dx$",
            "$2\\int_{0}^{2}(x-1) dx$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$\\int_{0}^{2}|x-1| dx$।",
            "steps": [
              "$[0,1]$ ব্যবধিতে $y < 0$ এবং $[1,2]$ ব্যবধিতে $y > 0$। তাই মোট ক্ষেত্রফল $= \\int_0^2 |x-1|dx = 1$ বর্গ একক।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q20",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "DU A 19-20"
        },
        {
          "typeId": 31008,
          "prompt": "$y^2 = 4x$ পরাবৃত্ত এবং $x = 2y$ সরলরেখা দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "$56/3$",
            "$32/3$",
            "$-64/3$",
            "$64/3$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$64/3$।",
            "steps": [
              "$a = 1, m = \\frac{1}{2}$। ক্ষেত্রফল $= \\frac{8a^2}{3m^3} = \\frac{8 \\times 1^2}{3(1/2)^3} = \\frac{64}{3}$ বর্গ একক।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q21",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 31008,
          "prompt": "$y^2 = 4x$ পরাবৃত্ত এবং $y = 2x$ সরলরেখা দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কোনটি?",
          "options": [
            "$\\frac{2}{3}$ বর্গ একক",
            "$2$ বর্গ একক",
            "$\\frac{1}{3}$ বর্গ একক",
            "$\\frac{3}{2}$ বর্গ একক"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$\\frac{1}{3}$ বর্গ একক।",
            "steps": [
              "ক্ষেত্রফল $= \\frac{8a^2}{3m^3} = \\frac{8 \\times 1^2}{3 \\times 2^3} = \\frac{1}{3}$ বর্গ একক।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q22",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "JU A 23-24 SET-N, JU A 23-24 SET-L"
        },
        {
          "typeId": 31008,
          "prompt": "$\\frac{x^2}{25} + \\frac{y^2}{4} = 1$ সমীকরণ দ্বারা বিবৃত উপবৃত্তের ক্ষেত্রফল কত?",
          "options": [
            "$10\\pi$",
            "$\\pi$",
            "$100\\pi$",
            "$20\\pi$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$10\\pi$।",
            "steps": [
              "$a = 5, b = 2 \\therefore$ ক্ষেত্রফল $= \\pi ab = 10\\pi$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q23",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "CU-A 22-23 (Shift-4)"
        },
        {
          "typeId": 31008,
          "prompt": "$y = 2$ এবং $y = |x|$ রেখাগুলো দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল-",
          "options": [
            "$2$ sq. units",
            "$4$ sq. units",
            "$6$ sq. units",
            "$8$ sq. units"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$4$ sq. units।",
            "steps": [
              "ছেদবিন্দু $(-2, 2)$ ও $(2, 2)$ এবং শীর্ষ $(0, 0)$। ত্রিভুজটির ক্ষেত্রফল $= \\frac{1}{2} \\times 4 \\times 2 = 4$ sq. units। (শুদ্ধি নোট: মূল পৃষ্ঠায় ব্যাখ্যা না থাকায় সমাধান সংযুক্ত করা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q24",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "DU A 18-19"
        },
        {
          "typeId": 31008,
          "prompt": "$y = 0, y = x$ এবং $x + y = 4$ বৃত্ত দ্বারা প্রথম চতুর্ভাগে আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "$16\\pi$",
            "$8\\pi$",
            "$4\\pi$",
            "None"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "None।",
            "steps": [
              "বৃত্ত $x^2 + y^2 = 4$ এর ব্যাসার্ধ $r = 2$, তাই প্রথম চতুর্ভাগে ক্ষেত্রফল $= \\frac{1}{4}\\pi(2)^2 = \\pi$। $y = x$ রেখা এটিকে সমদ্বিখণ্ডিত করায় নির্ণেয় ক্ষেত্রফল $= \\frac{\\pi}{2}$ বর্গ একক, যা প্রদত্ত অপশনে নেই। (শুদ্ধি নোট: প্রশ্নে \"$x + y = 4$ বৃত্ত\" একটি মুদ্রণত্রুটি, এর সঠিক রূপ \"$x^2 + y^2 = 4$ বৃত্ত\" এবং মূল পৃষ্ঠায় ব্যাখ্যা না থাকায় সমাধান সংযুক্ত করা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q25",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 31008,
          "prompt": "একটি ত্রিভুজের শীর্ষবিন্দুসমূহের স্থানাঙ্ক যথাক্রমে মূলবিন্দু, $\\left(\\sqrt{2}, \\frac{\\pi}{4}\\right)$ ও $\\left(2, \\frac{\\pi}{3}\\right)$ হলে ত্রিভুজটির ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "$\\frac{1}{2}(\\sqrt{3}-1)$",
            "$1-\\sqrt{3}$",
            "$\\frac{1}{2}(\\sqrt{3}+1)$",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$\\frac{1}{2}(\\sqrt{3}-1)$।",
            "steps": [
              "$O=(0,0)$, $A=(1,1)$, $B=(1,\\sqrt{3})$। $\\Delta OAB = \\frac{1}{2}|1\\cdot\\sqrt{3} - 1\\cdot 1| = \\frac{1}{2}(\\sqrt{3}-1)$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q26",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "JU A 23-24 SET-L"
        },
        {
          "typeId": 31008,
          "prompt": "$9x^2 + 4y^2 = 36$ উপবৃত্ত দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কোনটি?",
          "options": [
            "$5\\pi$",
            "$3\\pi$",
            "$4\\pi$",
            "$6\\pi$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$6\\pi$।",
            "steps": [
              "$\\frac{x^2}{2^2} + \\frac{y^2}{3^2} = 1 \\therefore$ ক্ষেত্রফল $= \\pi ab = 6\\pi$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q27",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "JU A 23-24 SET-L"
        },
        {
          "typeId": 31008,
          "prompt": "$\\frac{x^2}{4} + \\frac{y^2}{9} = 1$ উপবৃত্ত দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কোনটি?",
          "options": [
            "$2\\pi$",
            "$3\\pi$",
            "$6\\pi$",
            "$8\\pi$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$6\\pi$।",
            "steps": [
              "ক্ষেত্রফল $= \\pi ab = \\pi \\times 2 \\times 3 = 6\\pi$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q28",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "JU A 23-24 SET-Q"
        },
        {
          "typeId": 31008,
          "prompt": "$y^2 = 4x$ পরাবৃত্ত এবং $y = x$ সরলরেখা দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কোনটি?",
          "options": [
            "$\\frac{4}{3}$ বর্গ একক",
            "$\\frac{8}{3}$ বর্গ একক",
            "$\\frac{3}{8}$ বর্গ একক",
            "$\\frac{3}{4}$ বর্গ একক"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$\\frac{8}{3}$ বর্গ একক।",
            "steps": [
              "ক্ষেত্রফল $= \\frac{8a^2}{3m^3} = \\frac{8 \\times 1^2}{3 \\times 1^3} = \\frac{8}{3}$ বর্গ একক।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q29",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "JU A 23-24 SET-Q"
        },
        {
          "typeId": 31008,
          "prompt": "$y = x, y = 0$ রেখাদ্বয় এবং $x^2 + y^2 = 16$ বৃত্ত দ্বারা প্রথম চতুর্ভাগে আবদ্ধ ক্ষেত্রের ক্ষেত্রফল-",
          "options": [
            "$2\\pi$ sq.units",
            "$3\\pi$ sq.units",
            "$4\\pi$ sq.units",
            "$5\\pi$ sq.units"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$2\\pi$ sq.units।",
            "steps": [
              "প্রথম চতুর্ভাগে বৃত্তের ক্ষেত্রফল $= 4\\pi$, যা $y = x$ রেখা সমদ্বিখণ্ডিত করে; তাই ক্ষেত্রফল $= 2\\pi$ sq. units।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q30",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "DU A 16-17"
        },
        {
          "typeId": 31008,
          "prompt": "$4x^2 + 25y^2 = 100$ উপবৃত্ত দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "$4\\pi$",
            "$10\\pi$",
            "$25\\pi$",
            "$100\\pi$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$10\\pi$।",
            "steps": [
              "$\\frac{x^2}{5^2} + \\frac{y^2}{2^2} = 1 \\therefore$ ক্ষেত্রফল $= \\pi \\times 5 \\times 2 = 10\\pi$ বর্গএকক।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q31",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "MC 25, JU A 21-22 SET F"
        },
        {
          "typeId": 31008,
          "prompt": "$y = 3x$, $x$-অক্ষ এবং $x = 2$ রেখা দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল-",
          "options": [
            "$12$",
            "$10$",
            "$6$",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$6$।",
            "steps": [
              "ক্ষেত্রফল $= \\int_0^2 3x,dx = \\left[\\frac{3x^2}{2}\\right]_0^2 = 6$ বর্গ একক।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q32",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "RU C 19-20 (Group-1)"
        },
        {
          "typeId": 31008,
          "prompt": "$y = x^2$, $x$-অক্ষ, $x = 1$ এবং $x = 3$ দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত?",
          "options": [
            "$\\frac{26}{3}$",
            "$\\frac{25}{3}$",
            "$8$",
            "$9$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$\\frac{26}{3}$।",
            "steps": [
              "ক্ষেত্রফল $= \\int_1^3 x^2,dx = \\left[\\frac{x^3}{3}\\right]_1^3 = \\frac{27 - 1}{3} = \\frac{26}{3}$ বর্গ একক। (শুদ্ধি নোট: মূল পৃষ্ঠায় ব্যাখ্যা না থাকায় সমাধান সংযুক্ত করা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q33",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "JU A 20-21 SET A, JU A 20-21 SET C"
        },
        {
          "typeId": 31008,
          "prompt": "$y = x^3$, $x$ অক্ষ এবং $x = 1, x = 3$ সরলরেখা দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত ?",
          "options": [
            "$29$",
            "$21$",
            "$26$",
            "$20$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$20$।",
            "steps": [
              "ক্ষেত্রফল $= \\int_1^3 x^3 dx = \\left[\\frac{x^4}{4}\\right]_1^3 = \\frac{81 - 1}{4} = 20$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q34",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "JU A 14-15 SET 1"
        },
        {
          "typeId": 31008,
          "prompt": "$y = 5x$, $x$-অক্ষ এবং $x = 4$ সরলরেখা দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "$10$",
            "$20$",
            "$40$",
            "$80$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$40$।",
            "steps": [
              "ত্রিভুজের ভূমি $= 4$, উচ্চতা $= 20$। ক্ষেত্রফল $= \\frac{1}{2} \\times 4 \\times 20 = 40$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q35",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "SB 23, RB 21, JB 19, FGCC 24, BCC 23, JU A 13-14 SET 3, JnU A 16-17"
        },
        {
          "typeId": 31008,
          "prompt": "$y = x^2$ এবং $y = 2x$ দ্বারা আবদ্ধ এলাকার ক্ষেত্রফল–",
          "options": [
            "$\\frac{4}{3}\\text{ unit}^2$",
            "$\\frac{3}{4}\\text{ unit}^2$",
            "$4\\text{ unit}^2$",
            "$3\\text{ unit}^2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$\\frac{4}{3}\\text{ unit}^2$।",
            "steps": [
              "ছেদবিন্দু $x = 0, 2$। ক্ষেত্রফল $= \\int_0^2 (2x - x^2)dx = \\left[x^2 - \\frac{x^3}{3}\\right]_0^2 = 4 - \\frac{8}{3} = \\frac{4}{3}\\text{ unit}^2$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q36",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "DU A 24-25, DU A 06-07, DU A 04-05"
        },
        {
          "typeId": 31008,
          "prompt": "পরাবৃত্ত $y^2 = 2x$ এবং এর অভিলম্ব দ্বারা বেষ্টিত ক্ষেত্রের ক্ষেত্রফল–",
          "options": [
            "$1/3$ sq. units",
            "$8/3$ sq. units",
            "$2/3$ sq. units",
            "$4/3$ sq. units"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$2/3$ sq. units।",
            "steps": [
              "$y^2 = 2x$ পরাবৃত্তের $a = \\frac{1}{2}$, উপকেন্দ্রিক লম্ব $x = \\frac{1}{2}$। মোট ক্ষেত্রফল $= 2\\int_0^{1/2} \\sqrt{2x},dx = 2\\sqrt{2}\\left[\\frac{2}{3}x^{3/2}\\right]_0^{1/2} = \\frac{4\\sqrt{2}}{3} \\cdot \\frac{1}{2\\sqrt{2}} = \\frac{2}{3}$ sq. units (শর্টকাট: $\\frac{8a^2}{3} = \\frac{2}{3}$)। (শুদ্ধি নোট: প্রশ্নে \"অভিলম্ব\" একটি মুদ্রণত্রুটি, এর সঠিক রূপ \"উপকেন্দ্রিক লম্ব\"; এছাড়া মূল ব্যাখ্যায় সমাকলন সীমা $\\int_0^1 \\sqrt{2x},dx$ ভুলভাবে লেখা ছিল, সঠিক সমাকলন $2\\int_0^{1/2}\\sqrt{2x},dx$ এবং চর্চার চিহ্নিত উত্তর গ) $\\frac{2}{3}$ সঠিক।)"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t8:q37",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "sourceTag": "RU F 12-13"
        }
      ]
    },
    {
      "typeNumber": 9,
      "typeKey": "ch10-integration:t9",
      "title": "যোগজীকরণ এর অন্যান্য",
      "questions": [
        {
          "typeId": 31009,
          "prompt": "$\\int_{0}^{5} f(x)dx = 8$ হলে, $\\int_{-1}^{4} f(x + 1)dx$ এর মান কত?",
          "options": [
            "$0$",
            "$6$",
            "$8$",
            "$9$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "যোগজীকরণ এর অন্যান্য",
            "whyThisValue": "$8$।",
            "steps": [
              "$u = x + 1 \\Rightarrow du = dx$। সীমা $0$ থেকে $5$। সুতরাং $\\int_0^5 f(u)du = 8$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t9:q1",
          "formulaIndex": 0,
          "formulaLabel": "যোগজীকরণ এর অন্যান্য",
          "sourceTag": "DU A 24-25"
        },
        {
          "typeId": 31009,
          "prompt": "$\\int \\frac{e^x - e^{-x}}{e^x + e^{-x}} dx$ এর মান কোনটি?",
          "options": [
            "$\\ln|e^x + e^{-x}| + c$",
            "$\\ln|e^x - e^{-x}| + c$",
            "$\\ln|e^{-x} - e^x| + c$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "যোগজীকরণ এর অন্যান্য",
            "whyThisValue": "$\\ln|e^x + e^{-x}| + c$।",
            "steps": [
              "$\\int \\frac{\\frac{d}{dx}(e^x + e^{-x})}{e^x + e^{-x}} dx = \\ln|e^x + e^{-x}| + c$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t9:q2",
          "formulaIndex": 0,
          "formulaLabel": "যোগজীকরণ এর অন্যান্য",
          "sourceTag": "JU A 24-25 SET-10"
        },
        {
          "typeId": 31009,
          "prompt": "$\\int \\frac{xe^{-x}}{x+1} dx$ এর মান কোনটি?",
          "options": [
            "$-\\frac{e^{-x}}{x+1} + c$",
            "$\\frac{e^{-x}}{x+1} + c$",
            "$-\\frac{e^{-x}}{(x-1)^2} + c$",
            "none"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "যোগজীকরণ এর অন্যান্য",
            "whyThisValue": "none।",
            "steps": [
              "প্রদত্ত কোনো অপশনের অন্তরজ $\\frac{xe^{-x}}{x+1}$ এর সমান নয় এবং এই যোগজটি প্রাথমিক ফাংশনে প্রকাশযোগ্য নয়। সুতরাং সঠিক উত্তর none।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t9:q3",
          "formulaIndex": 0,
          "formulaLabel": "যোগজীকরণ এর অন্যান্য",
          "sourceTag": "JU A 2024-25 Set 13"
        },
        {
          "typeId": 31009,
          "prompt": "$x$ এর সাপেক্ষে নিচের কোন যোগজের উত্তর $x - \\ln x^2 + c$?",
          "options": [
            "$\\frac{1}{(1-x)^2}$",
            "$\\frac{1-2x}{x^2}$",
            "$\\frac{x-2}{x}$",
            "$1 - \\frac{2}{x^2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "যোগজীকরণ এর অন্যান্য",
            "whyThisValue": "$\\frac{x-2}{x}$।",
            "steps": [
              "$\\frac{d}{dx}(x - 2\\ln x + c) = 1 - \\frac{2}{x} = \\frac{x-2}{x}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t9:q4",
          "formulaIndex": 0,
          "formulaLabel": "যোগজীকরণ এর অন্যান্য",
          "sourceTag": "JU A 18-19 SET A"
        },
        {
          "typeId": 31009,
          "prompt": "$\\int f(x) dx = \\log\\left(\\frac{x - 3}{x - 2}\\right) + c$ হলে $f(x) =$ কত?",
          "options": [
            "$\\log\\frac{x - 2}{x - 3}$",
            "$\\log\\frac{x - 3}{x - 2}$",
            "$\\frac{x - 2}{x - 3}$",
            "$\\frac{1}{(x - 2)(x - 3)}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "যোগজীকরণ এর অন্যান্য",
            "whyThisValue": "$\\frac{1}{(x - 2)(x - 3)}$।",
            "steps": [
              "$f(x) = \\frac{d}{dx}\\left[\\log(x-3) - \\log(x-2)\\right] = \\frac{1}{x-3} - \\frac{1}{x-2} = \\frac{1}{(x-3)(x-2)}$।"
            ]
          },
          "signature": "fullmd:math:ch10-integration:t9:q5",
          "formulaIndex": 0,
          "formulaLabel": "যোগজীকরণ এর অন্যান্য",
          "sourceTag": "RU C 14-15"
        }
      ]
    }
  ]
};
