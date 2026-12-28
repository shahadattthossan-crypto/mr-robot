import type { FullBankChapterData } from "../../physics/fullBank/types";

export const FULL_BANK_M1_CH08_FUNCTIONS: FullBankChapterData = {
  "subject": "math",
  "paper": 1,
  "chapterNumber": 8,
  "chapterId": "ch08-functions",
  "chapterNameBn": "ফাংশন ও ফাংশনের লেখচিত্র",
  "sourceKind": "full-md",
  "totalMcqCount": 97,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "ch08-functions:t1",
      "title": "এক এক ফাংশন ও ফাংশন নির্ণয় সংক্রান্ত",
      "questions": [
        {
          "typeId": 30801,
          "prompt": "একটি ফাংশন $f: \\mathbb{R} \\to \\mathbb{R}$ কে $f(x) = x^4 + 1$ দ্বারা সংজ্ঞায়িত করা হলে, ফাংশন কী হবে?",
          "options": [
            "এক-এক",
            "এক-এক ও সার্বিক",
            "এক-এক নয়",
            "ধ্রুব"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "এক এক ফাংশন ও ফাংশন নির্ণয় সংক্রান্ত",
            "whyThisValue": "এক-এক নয়।",
            "steps": [
              "$f(-1) = (-1)^4 + 1 = 2$ এবং $f(1) = 1^4 + 1 = 2$, অর্থাৎ $-1 \\neq 1$ হলেও $f(-1) = f(1)$। সুতরাং ফাংশনটি এক-এক নয়।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t1:q1",
          "formulaIndex": 0,
          "formulaLabel": "এক এক ফাংশন ও ফাংশন নির্ণয় সংক্রান্ত",
          "sourceTag": "KhU A 18-19"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "ch08-functions:t2",
      "title": "অন্বয় এবং ডোমেন ও রেঞ্জ",
      "questions": [
        {
          "typeId": 30802,
          "prompt": "$f(x) = \\sqrt{196 - 4x^2}$ ফাংশন এর রেঞ্জ হবে-",
          "options": [
            "$[0, 7]$",
            "$[0, \\infty)$",
            "$(0, 14)$",
            "$[0, 14]$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$[0, 14]$।",
            "steps": [
              "ডোমেনের জন্য $196 - 4x^2 \\ge 0 \\Rightarrow x^2 \\le 49 \\Rightarrow -7 \\le x \\le 7$। $x=0$ হলে সর্বোচ্চ মান $f(0) = \\sqrt{196} = 14$ এবং $x = \\pm 7$ হলে সর্বনিম্ন মান $f(\\pm 7) = 0$। সুতরাং রেঞ্জ $[0, 14]$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q1",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "GST A 25-26"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = \\frac{|x|}{x}$ ফাংশনের রেঞ্জ কোনটি?",
          "options": [
            "$\\{-1, 1\\}$",
            "$\\{0, 1\\}$",
            "$[-1, 1]$",
            "$(-\\infty, \\infty) \\setminus {0}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$\\{-1, 1\\}$।",
            "steps": [
              "$x > 0$ হলে $f(x) = \\frac{x}{x} = 1$ এবং $x < 0$ হলে $f(x) = \\frac{-x}{x} = -1$। $x = 0$ এর জন্য অসংজ্ঞায়িত। সুতরাং রেঞ্জ $\\{-1, 1\\}$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q2",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "JU 25-26 (A Unit-Set M)"
        },
        {
          "typeId": 30802,
          "prompt": "$g(x) = \\sqrt{1 - x^2}$ ফাংশনটির ডোমেইন কত?",
          "options": [
            "$(-\\infty, 1]$",
            "$[-1, \\infty)$",
            "$[0, 1]$",
            "$[-1, 1]$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$[-1, 1]$।",
            "steps": [
              "বর্গমূলের ভিতরের রাশি অঋণাত্মক হতে হবে: $1 - x^2 \\ge 0 \\Rightarrow x^2 \\le 1 \\Rightarrow -1 \\le x \\le 1$। সুতরাং ডোমেইন $[-1, 1]$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q3",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "JnU A 25-26"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = |3x - 7|$ এর ডোমেন এবং রেঞ্জ কত?",
          "options": [
            "$\\mathbb{R}$; $\\mathbb{R}$",
            "$(0, \\infty)$; $\\left[\\frac{7}{3}, \\infty\\right)$",
            "$[0, \\infty)$; $\\left[\\frac{3}{7}, \\infty\\right)$",
            "$\\mathbb{R}$; $[0, \\infty)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$\\mathbb{R}$; $[0, \\infty)$।",
            "steps": [
              "যেকোনো বাস্তব সংখ্যা $x$ এর জন্য $f(x)$ সংজ্ঞায়িত, তাই ডোমেন $= \\mathbb{R}$। পরমমান কখনোই ঋণাত্মক হয় না, $|3x-7| \\ge 0$, তাই রেঞ্জ $= [0, \\infty)$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q4",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "CU A 25-26"
        },
        {
          "typeId": 30802,
          "prompt": "যদি $f(x) = x^2 - 1$ এবং $g(x) = \\sqrt{x}$ হয়, তাহলে $(g \\circ f)(x)$ এর ডোমেন কোনটি?",
          "options": [
            "$\\mathbb{R}$",
            "$x \\ge 0$",
            "$-1 < x < 1$",
            "$x \\le -1$ or $x \\ge 1$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$x \\le -1$ or $x \\ge 1$।",
            "steps": [
              "$(g \\circ f)(x) = g(f(x)) = \\sqrt{x^2 - 1}$। সংজ্ঞায়িত হবে যখন $x^2 - 1 \\ge 0 \\Rightarrow (x+1)(x-1) \\ge 0$। অতএব, $x \\le -1$ অথবা $x \\ge 1$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q5",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "DU A 25-26"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = \\sqrt{4 - x^2}$ ফাংশনটির ডোমেন কত?",
          "options": [
            "$[-2, 2)$",
            "$(-2, 2]$",
            "$(-2, 2)$",
            "$[-2, 2]$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$[-2, 2]$।",
            "steps": [
              "$4 - x^2 \\ge 0 \\Rightarrow x^2 \\le 4 \\Rightarrow -2 \\le x \\le 2$। সুতরাং ডোমেন $[-2, 2]$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q6",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "JU 25-26 (A Unit-Set O)"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = \\sqrt{\\frac{1-x}{x}}$ ফাংশনটির ডোমেইন -",
          "options": [
            "$(0, 1)$",
            "$[0, 1)$",
            "$(0, 1]$",
            "$[0, 1]$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$(0, 1]$।",
            "steps": [
              "$f(x) = \\sqrt{\\frac{1-x}{x}}$, $x$ হরে থাকায় $x \\neq 0$। আবার $\\frac{1-x}{x} \\ge 0$ হতে ডোমেন $(0, 1]$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q7",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "GST A 24-25"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = \\sqrt{x^2 - 16}$ ফাংশনটির রেঞ্জ কত?",
          "options": [
            "$(0, \\infty)$",
            "$[0, \\infty)$",
            "$(-\\infty, \\infty)$",
            "$(-\\infty, 0)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$[0, \\infty)$।",
            "steps": [
              "ডোমেনের জন্য $x^2 - 16 \\ge 0 \\Rightarrow |x| \\ge 4$। $x = \\pm 4$ হলে সর্বনিম্ন মান $0$ এবং $|x| \\to \\infty$ হলে $f(x) \\to \\infty$। অতএব রেঞ্জ $[0, \\infty)$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q8",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "JU 25-26 (A Unit-Set J)"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = \\frac{\\sqrt{1-x}}{x}$ এর ডোমেন কোনটি?",
          "options": [
            "$(0, 1)$",
            "$[-1, 1]$",
            "$(0, 1]$",
            "$[0, 1]$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$(0, 1]$।",
            "steps": [
              "প্রদত্ত ফাংশন $f(x) = \\frac{\\sqrt{1-x}}{x}$-এর ক্ষেত্রে $1-x \\ge 0 \\Rightarrow x \\le 1$ এবং $x \\neq 0$, অর্থাৎ প্রকৃত ডোমেন $(-\\infty, 0) \\cup (0, 1]$। কিন্তু অপশনগুলোতে সেটি না থাকায় এবং প্রশ্নটি সম্ভবত $f(x) = \\sqrt{\\frac{1-x}{x}}$ হিসেবে বিবেচিত হওয়ায় উত্তর $(0, 1]$ ধরা হয়েছে। (শুদ্ধি নোট: প্রদত্ত রূপ $\\frac{\\sqrt{1-x}}{x}$-এর প্রকৃত ডোমেন $(-\\infty, 0) \\cup (0, 1]$; মূল প্রশ্নে সম্ভবত $\\sqrt{\\frac{1-x}{x}}$ মুদ্রিত ছিল, যার ডোমেন $(0, 1]$।)"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q9",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "JU 25-26 (A Unit-Set Q)"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = \\frac{x}{|x|}$ ফাংশনটির রেঞ্জ হলোঃ",
          "options": [
            "$\\{-1, 1\\}$",
            "$\\{-1, -1\\}$",
            "$\\{1, -1\\}$",
            "$\\{1, 1\\}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$\\{-1, 1\\}$।",
            "steps": [
              "$f(x) = \\frac{x}{|x|} = \\pm 1 \\therefore R_f = \\{-1, 1\\}$। (শুদ্ধি নোট: সেট হিসেবে অপশন ক $\\{-1, 1\\}$ ও গ $\\{1, -1\\}$ একই; চর্চার চিহ্নিত উত্তর ক)।)"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q10",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = \\frac{1}{\\sqrt{4-x^2}}$ ফাংশনটির ডোমেন কত?",
          "options": [
            "$-2 \\le x \\le 2$",
            "$-2 < x < 2$",
            "$0 \\le x \\le 2$",
            "$-2 \\le x \\le 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$-2 < x < 2$।",
            "steps": [
              "ফাংশনটি সংজ্ঞায়িত হওয়ার জন্য $4 - x^2 > 0 \\Rightarrow x^2 < 4 \\Rightarrow |x| < 2 \\Rightarrow -2 < x < 2$। সুতরাং ডোমেন $(-2, 2)$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q11",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "DU A 24-25"
        },
        {
          "typeId": 30802,
          "prompt": "$y = \\frac{x+5}{2x-5}$ এর ডোমেন কত?",
          "options": [
            "$\\mathbb{R} - \\left\\{-\\frac{5}{2}\\right\\}$",
            "$\\mathbb{R}$",
            "$\\mathbb{R} - \\left\\{\\frac{5}{2}\\right\\}$",
            "$\\mathbb{R} - \\{5\\}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$\\mathbb{R} - \\left\\{\\frac{5}{2}\\right\\}$।",
            "steps": [
              "$y = \\frac{x+5}{2x-5}$ সংজ্ঞায়িত হবে যখন $2x-5 \\neq 0 \\Rightarrow x \\neq \\frac{5}{2}$। অতএব ডোমেন $\\mathbb{R} - \\left\\{\\frac{5}{2}\\right\\}$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q12",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "KhU A 17-18"
        },
        {
          "typeId": 30802,
          "prompt": "যদি $f(x) = \\frac{2x+1}{x-3}$ হয়, তবে $f^{-1}(x)$ এর কোডোমেন কোনটি? (If $f(x) = \\frac{2x+1}{x-3}$, then which one of the following is the codomain of $f^{-1}(x)$ ?)",
          "options": [
            "$\\mathbb{R}$",
            "$(3, \\infty)$",
            "$(-\\infty, 3)$",
            "$\\mathbb{R} - \\{3\\}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$\\mathbb{R} - \\{3\\}$।",
            "steps": [
              "$f(x) = \\frac{2x+1}{x-3}$ এর ডোমেনই হবে $f^{-1}(x)$ এর রেঞ্জ/কোডোমেন। $x - 3 \\neq 0 \\Rightarrow x \\neq 3$, তাই $D_f = \\mathbb{R} - \\{3\\}$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q13",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = \\log(x - \\sqrt{x^2-4})$ এর ডোমেন কোনটি?",
          "options": [
            "$[-2, 2]$",
            "$(-\\infty, -2]$",
            "$[4, \\infty)$",
            "$[2, \\infty)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$[2, \\infty)$।",
            "steps": [
              "এখানে $x^2 - 4 \\ge 0 \\Rightarrow x \\le -2$ বা $x \\ge 2$ এবং $x - \\sqrt{x^2-4} > 0 \\Rightarrow x > \\sqrt{x^2-4} \\Rightarrow x \\ge 2$। অতএব ডোমেন $[2, \\infty)$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q14",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "GST A 22-23"
        },
        {
          "typeId": 30802,
          "prompt": "যদি $f(x) = |x|$ হয় তবে $f(x)$ এর রেঞ্জ কত?",
          "options": [
            "$[0, \\infty)$",
            "$(-\\infty, \\infty)$",
            "$(0, \\infty)$",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$[0, \\infty)$।",
            "steps": [
              "যেকোনো বাস্তব $x$-এর জন্য $|x| \\ge 0$ এবং $x=0$ হলে $f(0) = 0$। তাই রেঞ্জ $[0, \\infty)$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q15",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "JnU A 15-16"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = \\sqrt{x - 2}$ এবং $g(x) = x^2 + 1$ হয় তাহলে $(f \\circ g)$ এর ডোমেইন হবে-",
          "options": [
            "$(-\\infty, -1) \\cup (1, -\\infty)$",
            "$[-1, 1]$",
            "$(-\\infty, \\infty)$",
            "$(-\\infty, -1] \\cup [1, \\infty)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$(-\\infty, -1] \\cup [1, \\infty)$।",
            "steps": [
              "$f \\circ g = f(g(x)) = \\sqrt{x^2 + 1 - 2} = \\sqrt{x^2 - 1} = \\sqrt{(x+1)(x-1)}$। সংজ্ঞায়িত হবে যদি $x^2 - 1 \\ge 0 \\Rightarrow x \\le -1$ অথবা $x \\ge 1$। অতএব ডোমেন $(-\\infty, -1] \\cup [1, \\infty)$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q16",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "BUP FST 19 20, BUET 10-11, SUST A 13-14, কেতাব স্যার"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = \\sqrt{4 - x^2}$ ফাংশনের ডোমেন ও রেঞ্জ যথাক্রমে-",
          "options": [
            "$[-2, 2], [0, 2]$",
            "$[-2, 2], (0, 2)$",
            "$(-2, 2), [0, 2]$",
            "$(-2, 2), (0, 2)$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$[-2, 2], [0, 2]$।",
            "steps": [
              "(শুদ্ধি নোট: চর্চায় ব্যাখ্যা ছিল না। $4 - x^2 \\ge 0 \\Rightarrow x^2 \\le 4 \\Rightarrow -2 \\le x \\le 2$, তাই ডোমেন $[-2, 2]$; $x = \\pm 2$ হলে $f(x) = 0$ এবং $x = 0$ হলে সর্বোচ্চ $f(0) = 2$, তাই রেঞ্জ $[0, 2]$।)"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q17",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = \\frac{1}{\\sqrt{2 + |x|}}$ এর ডোমেন কোনটি?",
          "options": [
            "$(-\\infty, -2) \\cup (-2, \\infty)$",
            "$(-\\infty, -2] \\cup [-2, \\infty)$",
            "$(-\\infty, -2) \\cup [-2, \\infty)$",
            "$(-\\infty, \\infty)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$(-\\infty, \\infty)$।",
            "steps": [
              "যেকোনো বাস্তব সংখ্যা $x$-এর জন্য $|x| \\ge 0$, তাই $2 + |x| \\ge 2 > 0$। সুতরাং $x$-এর যেকোনো বাস্তব মানের জন্যই ফাংশনটি সংজ্ঞায়িত। ডোমেন $(-\\infty, \\infty)$ বা $\\mathbb{R}$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q18",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "GST A 21-22"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = \\sqrt{3 - \\sqrt{x - 2}}$ ফাংশনটির ডোমেন কত?",
          "options": [
            "$x \\le 3$",
            "$x \\ge 2$",
            "$2 \\le x \\le 11$",
            "$2 \\le x \\le 3$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$2 \\le x \\le 11$।",
            "steps": [
              "(শুদ্ধি নোট: চর্চায় ব্যাখ্যা ছিল না। $x - 2 \\ge 0 \\Rightarrow x \\ge 2$ এবং $3 - \\sqrt{x - 2} \\ge 0 \\Rightarrow \\sqrt{x - 2} \\le 3 \\Rightarrow x - 2 \\le 9 \\Rightarrow x \\le 11$। অতএব ডোমেন $2 \\le x \\le 11$।)"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q19",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "DU A 20-21"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = \\ln(\\sin x)$ ফাংশনটি কোন ব্যবধিতে সংজ্ঞায়িত?",
          "options": [
            "$\\left(-\\frac{\\pi}{2}, 0\\right)$",
            "$(0, \\pi)$",
            "$\\left(\\frac{\\pi}{2}, 2\\pi\\right)$",
            "$\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$(0, \\pi)$।",
            "steps": [
              "$f(x)$ সংজ্ঞায়িত হবে যখন $\\sin x > 0$, তাই $(0, \\pi)$ ব্যবধিতে সংজ্ঞায়িত হবে।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q20",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "GST A 20-21"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = \\sqrt{2 - \\sqrt{2 - x}}$ এর ডোমেইন হলো -",
          "options": [
            "$(-\\infty, 2)$",
            "$(-\\infty, \\infty)$",
            "$(-2, \\infty)$",
            "$[-2, 2]$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$[-2, 2]$।",
            "steps": [
              "$2 - x \\ge 0 \\Rightarrow x \\le 2$। আবার $2 - \\sqrt{2 - x} \\ge 0 \\Rightarrow \\sqrt{2 - x} \\le 2 \\Rightarrow 2 - x \\le 4 \\Rightarrow x \\ge -2$। অতএব $-2 \\le x \\le 2$, অর্থাৎ ডোমেইন $[-2, 2]$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q21",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "DU A 19-20"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = \\frac{-1}{|1-x|}$ ফাংশনের রেঞ্জ-",
          "options": [
            "$\\mathbb{R} - \\{1\\}$",
            "$\\mathbb{R} - \\{0\\}$",
            "$\\mathbb{R} - \\{0, 1\\}$",
            "$(-\\infty, 0)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$(-\\infty, 0)$।",
            "steps": [
              "(শুদ্ধি নোট: চর্চায় ব্যাখ্যা ছিল না। $x \\neq 1$ হলে $|1 - x| > 0$, ফলে $f(x) = \\frac{-1}{|1-x|} < 0$; $x \\to 1$ হলে $f(x) \\to -\\infty$ এবং $|x| \\to \\infty$ হলে $f(x) \\to 0^-$। অতএব রেঞ্জ $(-\\infty, 0)$।)"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q22",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "DU A 18-19"
        },
        {
          "typeId": 30802,
          "prompt": "ফাংশন $f(x) = \\sqrt{x(2-x)}$ এর ডোমেইন হচ্ছে-",
          "options": [
            "$(2, +\\infty)$",
            "$[0, 2]$",
            "$[0, 2)$",
            "$[2, 0]$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$[0, 2]$।",
            "steps": [
              "(শুদ্ধি নোট: চর্চায় ব্যাখ্যা ছিল না। বাস্তব মানের জন্য $x(2-x) \\ge 0 \\Rightarrow 0 \\le x \\le 2$। অতএব ডোমেন $[0, 2]$।)"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q23",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "CU A 17-18"
        },
        {
          "typeId": 30802,
          "prompt": "$p(x) = \\tan^{-1} x$ একটি বিপরীত বৃত্তীয় ফাংশন। $p(x)$ এর রেঞ্জ কত?",
          "options": [
            "$\\left(0, \\frac{\\pi}{2}\\right)$",
            "$\\left(-\\frac{\\pi}{2}, 0\\right)$",
            "$\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$",
            "$\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$।",
            "steps": [
              "$\\tan^{-1} x$-এর মুখ্য মান $-\\frac{\\pi}{2}$ ও $\\frac{\\pi}{2}$-এর মধ্যে থাকে, কিন্তু কখনো $\\pm\\frac{\\pi}{2}$ হয় না। অতএব রেঞ্জ $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q24",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "CU-A 22-23 (Shift-4)"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = \\frac{5x^2+2}{x-1}$ ফাংশনটির ডোমেন কত ?",
          "options": [
            "$2$",
            "$12$",
            "$15$",
            "$x=1$ ছাড়া সমস্ত বাস্তব সংখ্যা"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$x=1$ ছাড়া সমস্ত বাস্তব সংখ্যা।",
            "steps": [
              "ভাগফল আকারের ফাংশনের ডোমেইন $= \\mathbb{R} - \\{x :$ হর শূন্য হয়$\\}$। এখানে $x - 1 = 0 \\Rightarrow x = 1$। অতএব ডোমেইন $= \\mathbb{R} - \\{1\\}$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q25",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "CU A 14-15, CU A 12-13"
        },
        {
          "typeId": 30802,
          "prompt": "$A$ সেটটি সার্বিক সেট $U$ এর উপসেট, $A'$, $A$ এর পূরক সেট এবং ফাঁকা সেট হলে $U \\cap A$ এর মান কত?",
          "options": [
            "$\\phi$",
            "$U$",
            "$A'$",
            "$A$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$A$।",
            "steps": [
              "$A' = U - A$ এবং $U \\cap A = A$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q26",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "CU A 13-14"
        },
        {
          "typeId": 30802,
          "prompt": "$y = |x|$ ফাংশনের রেঞ্জ কত?",
          "options": [
            "$[0, \\infty)$",
            "$(0, \\infty)$",
            "$(-\\infty, \\infty)$",
            "$[1, \\infty)$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$[0, \\infty)$।",
            "steps": [
              "(শুদ্ধি নোট: চর্চায় ব্যাখ্যা ছিল না। সকল বাস্তব $x$-এর জন্য $|x| \\ge 0$ এবং $x = 0$ হলে $y = 0$, তাই রেঞ্জ $[0, \\infty)$।)"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q27",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "JU A 20-21 SET A"
        },
        {
          "typeId": 30802,
          "prompt": "$y = |x - 3|$ ফাংশনের রেঞ্জ কত?",
          "options": [
            "$[3, \\infty)$",
            "$[0, 3]$",
            "$(-\\infty, 3)$",
            "$[0, \\infty)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$[0, \\infty)$।",
            "steps": [
              "(শুদ্ধি নোট: চর্চায় ব্যাখ্যা ছিল না। সকল বাস্তব $x$-এর জন্য $|x - 3| \\ge 0$ এবং $x = 3$ হলে $y = 0$, তাই রেঞ্জ $[0, \\infty)$।)"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q28",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "JU A 20-21 SET C"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = x^2 + 1$ ফাংশনটির Range (রেঞ্জ) কত।",
          "options": [
            "$(0, 1)$",
            "$(-\\infty, 0)$",
            "$[0, \\infty]$",
            "$[1, \\infty)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$[1, \\infty)$।",
            "steps": [
              "$x = 0$ হলে $f(x) = 1$, এবং $x$-এর যেকোনো বাস্তব মানের জন্য $x^2 \\ge 0 \\Rightarrow x^2 + 1 \\ge 1$। অতএব রেঞ্জ $[1, \\infty)$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q29",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "JU A 19-20 SET-C"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = \\sqrt{4-x}$ এর ডোমেন কত?",
          "options": [
            "$\\mathbb{R}$",
            "$x \\ge -4$",
            "$x \\le 4$",
            "$\\mathbb{R} - \\{4\\}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$x \\le 4$।",
            "steps": [
              "(শুদ্ধি নোট: চর্চায় ব্যাখ্যা ছিল না। $4 - x \\ge 0 \\Rightarrow x \\le 4$, তাই ডোমেন $x \\le 4$। উল্লেখ্য, ট্যাগে 18-10 সম্ভবত 18-19-এর মুদ্রণজনিত ত্রুটি।)"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q30",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "JU A 18-10 SET D"
        },
        {
          "typeId": 30802,
          "prompt": "$f(\\theta) = \\sec\\theta$ এর ডোমেন কোনটি?",
          "options": [
            "$\\mathbb{R}$",
            "$\\mathbb{R} - \\left\\{\\frac{n\\pi}{2} : n \\in \\mathbb{Z}\\right\\}$",
            "$\\mathbb{R} - {n\\pi : n \\in \\mathbb{Z}}$",
            "$\\mathbb{R} - \\left\\{(2n+1)\\frac{\\pi}{2} : n \\in \\mathbb{Z}\\right\\}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$\\mathbb{R} - \\left\\{(2n+1)\\frac{\\pi}{2} : n \\in \\mathbb{Z}\\right\\}$।",
            "steps": [
              "$f(\\theta) = \\sec\\theta = \\frac{1}{\\cos\\theta}$ সংজ্ঞায়িত হবে যখন $\\cos\\theta \\neq 0 \\Rightarrow \\theta \\neq (2n+1)\\frac{\\pi}{2}$। অতএব ডোমেন $\\mathbb{R} - \\left\\{(2n+1)\\frac{\\pi}{2} : n \\in \\mathbb{Z}\\right\\}$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q31",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "JU A 17-18 SET 1, অসীম স্যার"
        },
        {
          "typeId": 30802,
          "prompt": "$f(x) = \\frac{1}{\\sqrt{7x-3}}$ এর ডোমেন কোনটি?",
          "options": [
            "$\\left(-\\infty, \\frac{7}{3}\\right)$",
            "$\\left(0, \\frac{7}{3}\\right)$",
            "$\\left(0, \\frac{3}{7}\\right)$",
            "$\\left(\\frac{3}{7}, \\infty\\right)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$\\left(\\frac{3}{7}, \\infty\\right)$।",
            "steps": [
              "(শুদ্ধি নোট: চর্চায় ব্যাখ্যা ছিল না। হর ও বর্গমূলের জন্য $7x - 3 > 0 \\Rightarrow x > \\frac{3}{7}$, তাই ডোমেন $\\left(\\frac{3}{7}, \\infty\\right)$।)"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q32",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "JU A 17-18 SET 1"
        },
        {
          "typeId": 30802,
          "prompt": "নিম্নের কোনটি সঠিক নয়?",
          "options": [
            "$\\sin$ ও $\\cos$-এর রেঞ্জ $[-1, 1]$",
            "$\\sec$ ও $\\csc$-এর রেঞ্জ $\\mathbb{R} - (-1, 1)$",
            "$\\tan\\theta$ ও $\\cot\\theta$-এর ডোমেন $\\mathbb{R} - \\left\\{\\frac{(2n+1)}{2} : n \\in \\mathbb{Z}\\right\\}$",
            "$\\csc\\theta$-এর ডোমেন $\\mathbb{R} - {n\\pi : n \\in \\mathbb{Z}}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$\\tan\\theta$ ও $\\cot\\theta$-এর ডোমেন $\\mathbb{R} - \\left\\{\\frac{(2n+1)}{2} : n \\in \\mathbb{Z}\\right\\}$।",
            "steps": [
              "$\\tan x$-এর ডোমেন $\\mathbb{R} \\setminus \\left\\{\\frac{(2n+1)\\pi}{2} : n \\in \\mathbb{Z}\\right\\}$ এবং $\\cot x$-এর ডোমেন $\\mathbb{R} \\setminus {n\\pi : n \\in \\mathbb{Z}}$। অপশন গ-তে $\\pi$ উল্লেখ নেই এবং দুটি ফাংশনের ডোমেন এক বলা হয়েছে, যা ভুল।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q33",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "RU H 15-16"
        },
        {
          "typeId": 30802,
          "prompt": "$n(A) = 17$, $n(B) = 28$ এবং $n(A \\cap B) = 14$ হলে, $n(A \\cup B) =$ ?",
          "options": [
            "$45$",
            "$31$",
            "$13$",
            "$23$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$31$।",
            "steps": [
              "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B) = 17 + 28 - 14 = 31$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q34",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "JU A 14-15 SET 3"
        },
        {
          "typeId": 30802,
          "prompt": "$y = \\frac{1}{(x - 3)^2}$ ফাংশনটির রেঞ্জ কত ?",
          "options": [
            "$(\\infty, 1]$",
            "$(-\\infty, \\infty)$",
            "$[0, \\infty)$",
            "$(0, \\infty)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$(0, \\infty)$।",
            "steps": [
              "$y = \\frac{1}{(x-3)^2} \\Rightarrow (x-3)^2 = \\frac{1}{y} \\Rightarrow x = 3 \\pm \\frac{1}{\\sqrt{y}}$। এখানে $y > 0$, অতএব রেঞ্জ $(0, \\infty)$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q35",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "JU A 13-14 SET 3"
        },
        {
          "typeId": 30802,
          "prompt": "যদি $A = \\{1, 2, 3\\}$, $B = \\{4, 5, 6\\}$ এবং $R = \\{(1, 4), (2, 5), (3, 4)\\}$ হয়, তবে কোনটি সত্য উক্তি ?",
          "options": [
            "$R$ একটি ফাংশন যার ডোমেন $A$",
            "$R$ একটি ফাংশন যার রেঞ্জ $B$",
            "$R$ একটি এক-এক ফাংশন",
            "$R$ একটি সার্বিক ফাংশন"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অন্বয় এবং ডোমেন ও রেঞ্জ",
            "whyThisValue": "$R$ একটি ফাংশন যার ডোমেন $A$।",
            "steps": [
              "$A = \\{1, 2, 3\\}, B = \\{4, 5, 6\\}$ এবং $R = \\{(1, 4), (2, 5), (3, 4)\\}$। ক্রমজোড়গুলোর প্রথম উপাদানসমূহের সেট $\\{1, 2, 3\\} = A$, যা $R$-এর ডোমেন এবং প্রতিটি উপাদানের অনন্য প্রতিবিম্ব থাকায় $R$ একটি ফাংশন।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t2:q36",
          "formulaIndex": 0,
          "formulaLabel": "অন্বয় এবং ডোমেন ও রেঞ্জ",
          "sourceTag": "DU A 04-05"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "ch08-functions:t3",
      "title": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
      "questions": [
        {
          "typeId": 30803,
          "prompt": "যদি $S = \\{x : 5x^2 - 16x + 3 < 0\\}$ হয়, তবে $\\sup S$ এবং $\\inf S$-এর মান যথাক্রমে….",
          "options": [
            "$1, \\frac{1}{2}$",
            "$3, \\frac{1}{5}$",
            "$1, \\frac{1}{3}$",
            "$1, -\\frac{1}{3}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
            "whyThisValue": "$3, \\frac{1}{5}$।",
            "steps": [
              "$5x^2 - 16x + 3 < 0 \\Rightarrow (x - 3)(5x - 1) < 0 \\Rightarrow \\frac{1}{5} < x < 3$। $\\therefore \\sup S = 3$ এবং $\\inf S = \\frac{1}{5}$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t3:q1",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
          "sourceTag": "CU A 23-24"
        },
        {
          "typeId": 30803,
          "prompt": "$f(x) = \\log\\sqrt{x^2 - 49}$ ফাংশন এবং ডোমেন কোনটি? যেখানে $x$ একটি ধনাত্বক সংখ্যা?",
          "options": [
            "$(7, \\infty)$",
            "$(1, \\infty)$",
            "$(-1, \\infty)$",
            "$(\\infty, 7)$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
            "whyThisValue": "$(7, \\infty)$।",
            "steps": [
              "ফাংশনটি সংজ্ঞায়িত হবে যদি $x^2 - 49 > 0 \\Rightarrow x < -7$ অথবা $x > 7$। যেহেতু $x$ ধনাত্মক, তাই ডোমেন $(7, \\infty)$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t3:q2",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
          "sourceTag": "CU A 21-22"
        },
        {
          "typeId": 30803,
          "prompt": "কোন ব্যবধিতে $f(x) = \\frac{x}{x^2 + 1}$ ক্রমবর্ধমান?",
          "options": [
            "$(0, -\\infty)$",
            "$(-1, \\infty)$",
            "$(-1, 1)$",
            "$(-\\infty, 0)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
            "whyThisValue": "$(-1, 1)$।",
            "steps": [
              "ক্রমবর্ধমান হওয়ার শর্ত $f'(x) > 0 \\Rightarrow \\frac{(x^2 + 1) - 2x^2}{(x^2 + 1)^2} > 0 \\Rightarrow 1 - x^2 > 0 \\Rightarrow -1 < x < 1$, অর্থাৎ ব্যবধি $(-1, 1)$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t3:q3",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
          "sourceTag": "CU-A 22-23 (Shift-4)"
        },
        {
          "typeId": 30803,
          "prompt": "যদি $[a, b]$ ব্যবধিতে $f(x)$ একটি অবিচ্ছিন্ন ফাংশন হয়, যেখানে $f(a)f(b) > 0$, তবে উক্ত ব্যবধিতে $f(x) = 0$ সমীকরণের বাস্তব মূল থাকবে-",
          "options": [
            "জোড় সংখ্যক",
            "মাত্র ২টি",
            "মাত্র ১টি",
            "বিজোড় সংখ্যক"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
            "whyThisValue": "জোড় সংখ্যক।",
            "steps": [
              "$f(a)f(b) > 0$ হলে $f(a)$ ও $f(b)$ একই চিহ্নযুক্ত হয়; ফলে অবিচ্ছিন্ন লেখচিত্রটি $x$-অক্ষকে জোড় সংখ্যক বার ($0, 2, 4, \\dots$) অতিক্রম করে। (শুদ্ধি নোট: এখানে মূলগুলো সরল/অস্পর্শক (simple roots) ধরলে $x$-অক্ষকে জোড় সংখ্যক বার ($0, 2, 4, \\dots$) অতিক্রম করে; তবে স্পর্শকারী মূল (repeated roots) থাকলে বহুত্বসহ (counting multiplicity) জোড় সংখ্যক মূল থাকে।)"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t3:q4",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
          "sourceTag": "GST A 21-22"
        },
        {
          "typeId": 30803,
          "prompt": "$\\cos\\left(\\frac{x}{3} + \\frac{\\pi}{4}\\right)$ এর পর্যায় কোনটি?",
          "options": [
            "$6\\pi$",
            "$3\\pi$",
            "$\\frac{\\pi}{3}$",
            "$\\frac{\\pi}{6}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
            "whyThisValue": "$6\\pi$।",
            "steps": [
              "পর্যায়কাল $T = \\frac{2\\pi}{1/3} = 6\\pi$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t3:q5",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
          "sourceTag": "DB 19, RB 19, CTG.B 19, DB 17, PCC 23, RCC 20, অসীম স্যার"
        },
        {
          "typeId": 30803,
          "prompt": "$f : \\mathbb{R} \\to \\mathbb{R}$ যা $f(x) = \\sqrt{x}$ দ্বারা সংজ্ঞায়িত, ফাংশনটি-",
          "options": [
            "অনটু",
            "ওয়ান-ওয়ান এবং অনটু",
            "ওয়ান-ওয়ান",
            "ধ্রুবক"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
            "whyThisValue": "ওয়ান-ওয়ান।",
            "steps": [
              "$f(x_1) = f(x_2) \\Rightarrow \\sqrt{x_1} = \\sqrt{x_2} \\Rightarrow x_1 = x_2$, তাই $f(x)$ ওয়ান-ওয়ান (তবে রেঞ্জ $[0, \\infty) \\neq \\mathbb{R}$ হওয়ায় অনটু নয়)। (শুদ্ধি নোট: ঋণাত্মক বাস্তব মানের জন্য $\\sqrt{x}$ অসংজ্ঞায়িত; প্রকৃত ডোমেন $[0, \\infty)$ ধরলে ফাংশনটি ওয়ান-ওয়ান কিন্তু অনটু নয়।)"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t3:q6",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
          "sourceTag": "CU A 14-15"
        },
        {
          "typeId": 30803,
          "prompt": "$\\sec\\theta$ ফাংশনটির বিস্তার কত?",
          "options": [
            "$[-1, 1]$",
            "$\\mathbb{R}$",
            "$(-\\infty, -1] \\cup [1, \\infty)$",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
            "whyThisValue": "$(-\\infty, -1] \\cup [1, \\infty)$।",
            "steps": [
              "$-1 \\le \\cos\\theta \\le 1$ ($\\cos\\theta \\neq 0$) হওয়ায় $\\sec\\theta \\le -1$ অথবা $\\sec\\theta \\ge 1$। তাই বিস্তার $(-\\infty, -1] \\cup [1, \\infty)$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t3:q7",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
          "sourceTag": "RU C 16-17"
        },
        {
          "typeId": 30803,
          "prompt": "যদি $\\mathbb{R}$ বাস্তব সংখ্যার সেট হয় এবং $f : \\mathbb{R} \\to \\mathbb{R}$ কে $f(x) = 2x + \\sin x$ দ্বারা সংজ্ঞায়িত হলে কোনটি সত্য?",
          "options": [
            "$f$ এক-এক এবং সর্বগ্রাহী",
            "$f$ এক-এক কিন্তু সর্বগ্রাহী নয়",
            "$f$ সর্বগ্রাহী কিন্তু এক-এক নয়",
            "$f$ এক-এক এবং সর্বগ্রাহী নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
            "whyThisValue": "$f$ এক-এক এবং সর্বগ্রাহী।",
            "steps": [
              "$f'(x) = 2 + \\cos x \\ge 1 > 0$ সকল $x \\in \\mathbb{R}$ এর জন্য, ফলে $f$ কঠোরভাবে ক্রমবর্ধমান (এক-এক) এবং $\\lim_{x \\to \\pm\\infty} f(x) = \\pm\\infty$ হওয়ায় রেঞ্জ $= \\mathbb{R}$ (সর্বগ্রাহী)।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t3:q8",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
          "sourceTag": "RU H 13-14"
        },
        {
          "typeId": 30803,
          "prompt": "$X = \\{(x, y) : x = y^2 + 3\\}$ হলে $X$ একটি-",
          "options": [
            "ফাংশন",
            "এক-এক ফাংশন",
            "অন্বয়",
            "অভেদক ফাংশন"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
            "whyThisValue": "অন্বয়।",
            "steps": [
              "$y^2 = x - 3 \\Rightarrow y = \\pm\\sqrt{x - 3}$। $x > 3$ এর প্রতিটি মানের জন্য $y$ এর দুটি ভিন্ন মান পাওয়া যায়, তাই $X$ ফাংশন নয় বরং একটি অন্বয়।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t3:q9",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
          "sourceTag": "JU A 13-14 SET 3"
        },
        {
          "typeId": 30803,
          "prompt": "$A = \\{1, 3, 5, 7\\}$ হলে $n(A \\times A)$ এর মান কত?",
          "options": [
            "$16$",
            "$14$",
            "$18$",
            "$20$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
            "whyThisValue": "$16$।",
            "steps": [
              "$n(A) = 4 \\therefore n(A \\times A) = 4 \\times 4 = 16$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t3:q10",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
          "sourceTag": "JU A 11-12 SET 1"
        },
        {
          "typeId": 30803,
          "prompt": "সেটি $B = \\{x : x < 0\\}$ এর উর্ধ্বসীমা -",
          "options": [
            "$-1$",
            "$0$",
            "$\\infty$",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
            "whyThisValue": "$0$।",
            "steps": [
              "$B = (-\\infty, 0)$, যার লঘিষ্ঠ উর্ধ্বসীমা ($\\sup B$) $= 0$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t3:q11",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
          "sourceTag": "JU A 10-11 SET 5, JU A 10-11 SET 1"
        },
        {
          "typeId": 30803,
          "prompt": "$A = \\{x : x + 8 = 8\\}, B = \\{x : x^2 = 9, 2x = 4\\}$ হলে, $A - B =$ ?",
          "options": [
            "$\\{\\phi\\}$",
            "$\\{0\\}$",
            "$\\{-3, 3, 2\\}$",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
            "whyThisValue": "$\\{0\\}$।",
            "steps": [
              "$A = \\{0\\}$ এবং $B = \\phi$ (কারণ $x = \\pm 3$ ও $x = 2$ একসাথে সত্য নয়)। $\\therefore A - B = \\{0\\} - \\phi = {0}$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t3:q12",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
          "sourceTag": "BUET 9-10, JU A 10-11 SET 5, JU A 10-11 SET 1"
        },
        {
          "typeId": 30803,
          "prompt": "$U = \\{1, 2, 3, 4, 5, 6, 7, 8\\}, A = \\{2, 4, 6, 8\\}, C = \\{3, 4, 5, 6\\}$ হলে $A' \\cap C' =$ ?",
          "options": [
            "$\\{5, 7\\}$",
            "$\\{7, 8\\}$",
            "$\\{1, 2, 3\\}$",
            "কোনটিয় নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
            "whyThisValue": "কোনটিয় নয়।",
            "steps": [
              "$A' = U - A = \\{1, 3, 5, 7\\}$ এবং $C' = U - C = \\{1, 2, 7, 8\\}$। সুতরাং $A' \\cap C' = \\{1, 7\\}$, যা অপশনে নেই। (শুদ্ধি নোট: অপশন ঘ-তে ‘কোনটিই’-এর স্থলে ‘কোনটিয়’ মুদ্রণজনিত ত্রুটি রয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t3:q13",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশন ও স্কেচ এবং ত্রিকোণমিতিক ফাংশনের পর্যায়",
          "sourceTag": "JU A 10-11 SET 1"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "ch08-functions:t4",
      "title": "ফাংশনের মান নির্ণয়",
      "questions": [
        {
          "typeId": 30804,
          "prompt": "$f(x) = 2^x$ হলে, $\\frac{f(x+3)}{f(x-1)}$ কোনটি?",
          "options": [
            "$f(0)$",
            "$f(2)$",
            "$f(4)$",
            "$f(16)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$f(4)$।",
            "steps": [
              "প্রদত্ত আছে, $f(x) = 2^x$। আমরা জানি, $f(x+3) = 2^{x+3}$ এবং $f(x-1) = 2^{x-1}$। সুতরাং, $\\frac{f(x+3)}{f(x-1)} = \\frac{2^{x+3}}{2^{x-1}} = 2^{(x+3)-(x-1)} = 2^4 = f(4)$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q1",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "KhU B 25-26"
        },
        {
          "typeId": 30804,
          "prompt": "$f(x) = \\frac{2x+1}{2x-1}$ হলে $\\frac{f(x)+1}{f(x)-1}$ এর মান কত?",
          "options": [
            "$x$",
            "$2x$",
            "$1$",
            "$2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$2x$।",
            "steps": [
              "$f(x)+1 = \\frac{2x+1}{2x-1} + 1 = \\frac{4x}{2x-1}$ এবং $f(x)-1 = \\frac{2x+1}{2x-1} - 1 = \\frac{2}{2x-1}$। অতএব, $\\frac{f(x)+1}{f(x)-1} = \\frac{4x}{2} = 2x$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q2",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "BUP FST 24-25"
        },
        {
          "typeId": 30804,
          "prompt": "যদি $f(x) = 4^x$ হয়, তবে $f(x+1) - f(x)$ এর মান কত হবে?",
          "options": [
            "$2f(x)$",
            "$4f(x)$",
            "$3f(x)$",
            "$4$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$3f(x)$।",
            "steps": [
              "(শুদ্ধি নোট: চর্চায় ব্যাখ্যা ছিল না। $f(x+1) - f(x) = 4^{x+1} - 4^x = 4 \\cdot 4^x - 4^x = 3 \\cdot 4^x = 3f(x)$।)"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q3",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "CU A 24-25"
        },
        {
          "typeId": 30804,
          "prompt": "$f(x^3-3) = x-2$ হলে $f^{-1}(0) =$ ?",
          "options": [
            "$10$",
            "$5$",
            "$25$",
            "$3$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$5$।",
            "steps": [
              "ধরি, $t = x^3 - 3 \\Rightarrow x = \\sqrt[3]{t+3}$, তাই $f(t) = \\sqrt[3]{t+3} - 2 \\Rightarrow f(x) = \\sqrt[3]{x+3} - 2$। আবার $y = \\sqrt[3]{x+3} - 2 \\Rightarrow x = (y+2)^3 - 3 \\Rightarrow f^{-1}(y) = (y+2)^3 - 3 \\Rightarrow f^{-1}(0) = 2^3 - 3 = 8 - 3 = 5$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q4",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "JUST A 15-16"
        },
        {
          "typeId": 30804,
          "prompt": "$F(x) = \\frac{x}{1+x}$ হলে $F(1/p)F(1/q)$ এর মান কত?",
          "options": [
            "$\\frac{1}{p+1} \\cdot \\frac{1}{q+1}$",
            "$p/q$",
            "$x$",
            "$p/q + 1$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$\\frac{1}{p+1} \\cdot \\frac{1}{q+1}$।",
            "steps": [
              "$F(1/p) = \\frac{1/p}{1 + 1/p} = \\frac{1}{p+1}$। একইভাবে $F(1/q) = \\frac{1}{q+1}$। অতএব, $F(1/p)\\cdot F(1/q) = \\frac{1}{p+1}\\cdot\\frac{1}{q+1}$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q5",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "BUP FST 18 19"
        },
        {
          "typeId": 30804,
          "prompt": "যদি $f(x) = \\frac{3x^2+4}{x-5}$ হয় তবে $f\\left(\\frac{1}{3}\\right) =$ ?",
          "options": [
            "$\\frac{12}{14}$",
            "$\\frac{14}{13}$",
            "$-\\frac{14}{13}$",
            "$-\\frac{13}{14}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$-\\frac{13}{14}$।",
            "steps": [
              "$f\\left(\\frac{1}{3}\\right) = \\frac{3\\cdot\\left(\\frac{1}{3}\\right)^2 + 4}{\\frac{1}{3} - 5} = -\\frac{13}{14}$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q6",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "BUP FST 17-18"
        },
        {
          "typeId": 30804,
          "prompt": "$\\mathbb{R}$ এর একটি উপসেট $S = \\left\\{\\frac{1}{n} : n \\in \\mathbb{N}\\right\\}$ এর বৃহত্তম নিম্নসীমা কত?",
          "options": [
            "$-1$",
            "$0$",
            "$1$",
            "$\\infty$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$0$।",
            "steps": [
              "$S = \\left\\{\\frac{1}{1}, \\frac{1}{2}, \\frac{1}{3}, \\frac{1}{4}, \\dots, \\frac{1}{\\infty}\\right\\}$; বৃহত্তম নিম্নসীমা $= 0$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q7",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "GST A 20-21"
        },
        {
          "typeId": 30804,
          "prompt": "$f(x) = x + \\frac{1}{x}$ হলে, $f(x) - f\\left(\\frac{1}{x}\\right)$ এর মান কত?",
          "options": [
            "$1$",
            "$\\frac{1}{x^2}$",
            "$\\frac{1}{x}$",
            "$0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$0$।",
            "steps": [
              "$f(x) - f\\left(\\frac{1}{x}\\right) = x + \\frac{1}{x} - \\left(\\frac{1}{x} + \\frac{1}{1/x}\\right) = 0$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q8",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 30804,
          "prompt": "$A$ ও $B$ দুটি সেট। $A'$, $A$ এর পূরক সেট। তাহলে $B - A' =$ ?",
          "options": [
            "$A \\cup B'$",
            "$A \\cap B$",
            "$B$",
            "$A' - B$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$A \\cap B$।",
            "steps": [
              "$x \\in (B - A') \\Leftrightarrow x \\in B$ এবং $x \\notin A' \\Leftrightarrow x \\in B$ এবং $x \\in A \\Leftrightarrow x \\in (B \\cap A)$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q9",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "BUET 11-12, KUET 06-07, CU A 15-16, CU A 14-15"
        },
        {
          "typeId": 30804,
          "prompt": "$D$ এমন একটি সেট যাতে কোন উপাদান নেই, তাহলে $D =$ ?",
          "options": [
            "$0$",
            "$\\{0\\}$",
            "$\\{\\phi\\}$",
            "$\\phi$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$\\phi$।",
            "steps": [
              "$\\phi$ ফাঁকা সেট।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q10",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "CU A 14-15, CU A 10-11"
        },
        {
          "typeId": 30804,
          "prompt": "$A = \\{1, 2, 3, 5, 9\\}$ এবং $B = \\{1, 2, 9, 10\\}$ হলে, $(A \\setminus B) \\cup (B \\setminus A)$ এর সমান হবে -",
          "options": [
            "$\\{3, 5\\}$",
            "$\\{1, 2, 9\\}$",
            "$\\{3, 5, 10\\}$",
            "$\\{1, 2, 3, 5, 9, 10\\}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$\\{3, 5, 10\\}$।",
            "steps": [
              "$A \\setminus B = \\{3, 5\\}$ এবং $B \\setminus A = \\{10\\}$। অতএব, $(A \\setminus B) \\cup (B \\setminus A) = \\{3, 5, 10\\}$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q11",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "DU A 16-17"
        },
        {
          "typeId": 30804,
          "prompt": "$f(x) = \\sqrt{x-2}$ হলে, $f^{-1}(3)$ এর মান কত?",
          "options": [
            "$9$",
            "$10$",
            "$11$",
            "$12$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$11$।",
            "steps": [
              "এখানে, $\\sqrt{x-2} = 3 \\Rightarrow x - 2 = 9 \\Rightarrow x = 11$। অতএব, $f^{-1}(3) = 11$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q12",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "RU C 20-21 (SET 2)"
        },
        {
          "typeId": 30804,
          "prompt": "$f(x) = x + 3$, $g(x) = x^2 + 3x + 4$ হলে, $f(g(2))$ এর মান-",
          "options": [
            "$17$",
            "$27$",
            "$7$",
            "$-10$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$17$।",
            "steps": [
              "প্রথমে $g(2) = 2^2 + 3(2) + 4 = 4 + 6 + 4 = 14$। এখন $f(g(2)) = f(14) = 14 + 3 = 17$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q13",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "RU C 19-20 (Group-1)"
        },
        {
          "typeId": 30804,
          "prompt": "$f: \\mathbb{R} \\to \\mathbb{R}$, $g: \\mathbb{R} \\to \\mathbb{R}$; $f(x) = x^2$, $g(x) = x^3 + 1$ হলে, $(f \\circ g)(4)$ এবং $(g \\circ f)(-3)$ এর মান কত?",
          "options": [
            "$4225, 720$",
            "$4020, 725$",
            "$4120, 730$",
            "$4225, 730$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$4225, 730$।",
            "steps": [
              "$(f \\circ g)(4) = (4^3 + 1)^2 = 4225$; $(g \\circ f)(-3) = (-3)^6 + 1 = 730$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q14",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "RU C 18-19"
        },
        {
          "typeId": 30804,
          "prompt": "যদি $f(x) = (x-2)(1-x)$ হয়, তবে $f(f(3))$ এর মান-",
          "options": [
            "$9$",
            "$-12$",
            "$12$",
            "$8$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$-12$।",
            "steps": [
              "$f(3) = (3-2)(1-3) = 1(-2) = -2$। $f(f(3)) = (-2-2){1-(-2)} = -4(1+2) = -12$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q15",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "DU A 13-14"
        },
        {
          "typeId": 30804,
          "prompt": "$f: \\mathbb{R} \\to \\mathbb{R}$ কে $f(x) = \\begin{cases} x^2 - 3x & \\text{when } x \\ge 2 \\\\ x + 2 & \\text{when } x < 2 \\end{cases}$ দ্বারা সংজ্ঞায়িত করা হল। $f(0)$ এর মান কত?",
          "options": [
            "$0$",
            "$5$",
            "$2$",
            "$3$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$2$।",
            "steps": [
              "যেহেতু $x$ এর মান $2$ এর চেয়ে কম, সুতরাং আমরা দ্বিতীয় সমীকরণটি ব্যবহার করবো। এখানে, $x$ এর মান $0$ নিলে, $f(0) = 0 + 2 = 2$ হবে।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q16",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "RU C 10-11"
        },
        {
          "typeId": 30804,
          "prompt": "সমাধান কর: $\\ln(x^4) = -1$",
          "options": [
            "$x = e^{-\\frac{1}{4}}$",
            "$x = 4e$",
            "$x = 4\\ln 4$",
            "$x = e^{\\frac{1}{4}}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$x = e^{-\\frac{1}{4}}$।",
            "steps": [
              "$\\ln x^4 = -1 \\Rightarrow e^{\\ln x^4} = e^{-1} \\Rightarrow x^4 = e^{-1} \\Rightarrow x = e^{-1/4}$। (শুদ্ধি নোট: যেহেতু $x^4 = e^{-1}$, তাই বীজগাণিতিকভাবে $x = \\pm e^{-1/4}$ দুটিই বাস্তব সমাধান; প্রদত্ত অপশনে কেবল ধনাত্মক মান $e^{-1/4}$ রয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q17",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "RU H 17-18"
        },
        {
          "typeId": 30804,
          "prompt": "$f(x) = \\frac{1-x}{1+x}$ হলে $f(\\cos 2\\theta)$ এর সমান কোনটি ?",
          "options": [
            "$\\tan^2 \\theta$",
            "$\\cot^2 \\theta$",
            "$\\cos^2 \\theta$",
            "$\\sin^2 \\theta$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$\\tan^2 \\theta$।",
            "steps": [
              "$f(\\cos 2\\theta) = \\frac{1 - \\cos 2\\theta}{1 + \\cos 2\\theta} = \\frac{2\\sin^2 \\theta}{2\\cos^2 \\theta} = \\tan^2 \\theta$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q18",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "RU H 13-14"
        },
        {
          "typeId": 30804,
          "prompt": "$f: \\mathbb{R} \\to \\mathbb{R}$ এবং $g: \\mathbb{R} \\to \\mathbb{R}$ কে যথাক্রমে $f(x) = 2x - 5$ এবং $g(x) = x^2 + 6$ দ্বারা সংজ্ঞায়িত করা হলে $f(g(t-1))$ এর মান কত?",
          "options": [
            "$2t^2 - 4t + 9$",
            "$4t^2 - 2t + 9$",
            "$9t^2 - 2t + 4$",
            "$2t^2 + 4t + 9$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$2t^2 - 4t + 9$।",
            "steps": [
              "$g(t-1) = (t-1)^2 + 6 = t^2 - 2t + 7$। $f(g(t-1)) = 2(t^2 - 2t + 7) - 5 = 2t^2 - 4t + 14 - 5 = 2t^2 - 4t + 9$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q19",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "RU H 10-11"
        },
        {
          "typeId": 30804,
          "prompt": "$f(x) = (x - 2)^2 + 2$ হলে $f(1) =$ ?",
          "options": [
            "$2$",
            "$3$",
            "$1$",
            "$5$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$3$।",
            "steps": [
              "$f(1) = (1 - 2)^2 + 2 = 3$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q20",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "JU A 11-12 SET 1"
        },
        {
          "typeId": 30804,
          "prompt": "$A = \\{1, 3, 5, 7\\}$ এবং $B = \\{2, 4, 7\\}$ হলে $n(A \\times B)$ এর মান-",
          "options": [
            "$10$",
            "$12$",
            "$14$",
            "$8$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$12$।",
            "steps": [
              "$n(A \\times B) = 4 \\times 3 = 12$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q21",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "JU A 11-12 SET 4"
        },
        {
          "typeId": 30804,
          "prompt": "$f(x) = (x-3)(5-x)$, যখন $3 \\le x \\le 5$, হলে $f(1-t) =$ ?",
          "options": [
            "$(4-t)(2+t)$",
            "$(-2-t)(4+t)$",
            "$-2t(t-2)$",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$(-2-t)(4+t)$।",
            "steps": [
              "$f(1-t) = (1-t-3)(5-1+t) = (-t-2)(t+4)$। (শুদ্ধি নোট: শর্ত $3 \\le 1-t \\le 5$ হতে এটি $-4 \\le t \\le -2$ ব্যবধিতে সংজ্ঞায়িত।)"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q22",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "JU A 10-11 SET 1"
        },
        {
          "typeId": 30804,
          "prompt": "যদি $f(x) = \\frac{x}{1+x}$ হলে, $f\\left(\\frac{2}{3}\\right) \\div f\\left(\\frac{3}{2}\\right)$ সমান-",
          "options": [
            "$\\frac{2}{3}$",
            "$3$",
            "$2$",
            "$\\frac{3}{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ফাংশনের মান নির্ণয়",
            "whyThisValue": "$\\frac{2}{3}$।",
            "steps": [
              "$f\\left(\\frac{2}{3}\\right) = \\frac{2/3}{1 + 2/3} = \\frac{2}{5}$ এবং $f\\left(\\frac{3}{2}\\right) = \\frac{3/2}{1 + 3/2} = \\frac{3}{5}$। অতএব, $f\\left(\\frac{2}{3}\\right) \\div f\\left(\\frac{3}{2}\\right) = \\frac{2}{5} \\times \\frac{5}{3} = \\frac{2}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t4:q23",
          "formulaIndex": 0,
          "formulaLabel": "ফাংশনের মান নির্ণয়",
          "sourceTag": "DU A 04-05"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "ch08-functions:t5",
      "title": "সংযোজিত ফংশন",
      "questions": [
        {
          "typeId": 30805,
          "prompt": "$g(x) = \\frac{3x - 1}{2x + 9}$ হলে, $g(g(x)) =$ ?",
          "options": [
            "$\\frac{7x - 12}{24x + 79}$",
            "$\\frac{9x - 4}{6x + 7}$",
            "$\\frac{x - 10}{21x + 80}$",
            "$\\frac{7x + 6}{24x + 79}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সংযোজিত ফংশন",
            "whyThisValue": "$\\frac{7x - 12}{24x + 79}$।",
            "steps": [
              "$g(g(x)) = \\frac{3(3x - 1) - (2x + 9)}{2(3x - 1) + 9(2x + 9)} = \\frac{7x - 12}{24x + 79}$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t5:q1",
          "formulaIndex": 0,
          "formulaLabel": "সংযোজিত ফংশন",
          "sourceTag": "CU A 23-24"
        },
        {
          "typeId": 30805,
          "prompt": "$f(x) = x^2 + 3x + 1$ এবং $g(x) = 2x - 3$ হলে, $(g \\circ f)(x)$ সমান-",
          "options": [
            "$2x^2 + 4x - 1$",
            "$2x^2 + 6x - 2$",
            "$2x^2 + 6x - 1$",
            "$2x^2 - 4x + 6$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সংযোজিত ফংশন",
            "whyThisValue": "$2x^2 + 6x - 1$।",
            "steps": [
              "$(g \\circ f)(x) = 2(x^2 + 3x + 1) - 3 = 2x^2 + 6x - 1$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t5:q2",
          "formulaIndex": 0,
          "formulaLabel": "সংযোজিত ফংশন",
          "sourceTag": "JnU A 17-18"
        },
        {
          "typeId": 30805,
          "prompt": "$f(x) = x^2 + 3|x|$ এবং $g(x) = 1 - x^2$ হলে, $f(g(-\\sqrt{2}))$ এর মান কত?",
          "options": [
            "$-4$",
            "$0$",
            "$1$",
            "$4$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সংযোজিত ফংশন",
            "whyThisValue": "$4$।",
            "steps": [
              "$g(-\\sqrt{2}) = 1 - 2 = -1$। অতএব $f(-1) = (-1)^2 + 3|-1| = 1 + 3 = 4$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t5:q3",
          "formulaIndex": 0,
          "formulaLabel": "সংযোজিত ফংশন",
          "sourceTag": "KhU A 17-18"
        },
        {
          "typeId": 30805,
          "prompt": "$f(x) = 2x - 1$ এবং $g(x) = x^2 - 1$ হলে $g(g(f(3)))$ এর মান-",
          "options": [
            "$24$",
            "$2$",
            "$-24$",
            "None"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সংযোজিত ফংশন",
            "whyThisValue": "None।",
            "steps": [
              "$f(3) = 5$, $g(5) = 24$, $g(24) = 24^2 - 1 = 575$ (অপশনে নেই, তাই None)।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t5:q4",
          "formulaIndex": 0,
          "formulaLabel": "সংযোজিত ফংশন",
          "sourceTag": "CU A 21-22"
        },
        {
          "typeId": 30805,
          "prompt": "$f(x) = 2x - 1$ ও $g(x) = x^2 - 1$ হলে, $f(g(2))$ এর মান কত?",
          "options": [
            "$6$",
            "$4$",
            "$5$",
            "$7$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সংযোজিত ফংশন",
            "whyThisValue": "$5$।",
            "steps": [
              "$g(2) = 2^2 - 1 = 3$। অতএব $f(3) = 2 \\times 3 - 1 = 5$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t5:q5",
          "formulaIndex": 0,
          "formulaLabel": "সংযোজিত ফংশন",
          "sourceTag": "CU-A 19-20 Set-1"
        },
        {
          "typeId": 30805,
          "prompt": "ফাংশন $f(x) = x^2 + 2$ এবং $g(x) = (x - 1)^2$ হলে $(g \\circ f)(x)$ হচ্ছে-",
          "options": [
            "$x^4 + 2x^2 + 1$",
            "$x^4 - 2x^2 + 1$",
            "$x^4 - x^2 + 1$",
            "$x^4 - 2x - 3$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সংযোজিত ফংশন",
            "whyThisValue": "$x^4 + 2x^2 + 1$।",
            "steps": [
              "$g(f(x)) = ((x^2 + 2) - 1)^2 = (x^2 + 1)^2 = x^4 + 2x^2 + 1$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t5:q6",
          "formulaIndex": 0,
          "formulaLabel": "সংযোজিত ফংশন",
          "sourceTag": "CU A 17-18"
        },
        {
          "typeId": 30805,
          "prompt": "$f(x) = 3x - 2, g(x) = 2x + 5$ হলে, $(g \\circ f)(-2) =$ ?",
          "options": [
            "$-11$",
            "$1$",
            "$13$",
            "$25$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সংযোজিত ফংশন",
            "whyThisValue": "$-11$।",
            "steps": [
              "$f(-2) = 3(-2) - 2 = -8$। অতএব $g(-8) = 2(-8) + 5 = -11$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t5:q7",
          "formulaIndex": 0,
          "formulaLabel": "সংযোজিত ফংশন",
          "sourceTag": "RU C 20-21 (SET 1)"
        },
        {
          "typeId": 30805,
          "prompt": "যদি $f(x) = \\cos x$ এবং $g(x) = x^2$ হয়, তবে $(f \\circ g)\\left(\\frac{\\sqrt{\\pi}}{2}\\right)$ এর মান-",
          "options": [
            "$\\cos x^2$",
            "$1/\\sqrt{2}$",
            "$1$",
            "$\\sqrt{3}/2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সংযোজিত ফংশন",
            "whyThisValue": "$1/\\sqrt{2}$।",
            "steps": [
              "$(f \\circ g)\\left(\\frac{\\sqrt{\\pi}}{2}\\right) = \\cos\\left(\\frac{\\pi}{4}\\right) = \\frac{1}{\\sqrt{2}}$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t5:q8",
          "formulaIndex": 0,
          "formulaLabel": "সংযোজিত ফংশন"
        },
        {
          "typeId": 30805,
          "prompt": "যদি $f(x) = x + 4$ এবং $g(x) = 2x$ হয় তবে $(f \\circ g^{-1})(4)$ এর মান কত?",
          "options": [
            "$4$",
            "$5$",
            "$6$",
            "$7$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সংযোজিত ফংশন",
            "whyThisValue": "$6$।",
            "steps": [
              "$g^{-1}(4) = \\frac{4}{2} = 2$। অতএব $f(2) = 2 + 4 = 6$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t5:q9",
          "formulaIndex": 0,
          "formulaLabel": "সংযোজিত ফংশন",
          "sourceTag": "RU C 20-21 (SET 2)"
        },
        {
          "typeId": 30805,
          "prompt": "$f : \\mathbb{R} \\to \\mathbb{R}$ কে $f(x) = 6x - 3$ দ্বারা সংজ্ঞায়িত করা হলে $f(f(x))$ এর মান কত ?",
          "options": [
            "$36x - 3$",
            "$36x - 21$",
            "$36x$",
            "$36x - 18$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সংযোজিত ফংশন",
            "whyThisValue": "$36x - 21$।",
            "steps": [
              "$f(f(x)) = 6(6x - 3) - 3 = 36x - 21$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t5:q10",
          "formulaIndex": 0,
          "formulaLabel": "সংযোজিত ফংশন",
          "sourceTag": "JU A 13-14 SET 1"
        },
        {
          "typeId": 30805,
          "prompt": "$f : \\mathbb{R} \\to \\mathbb{R}$ কে $f(x) = 4x + 3$ দ্বারা সংজ্ঞায়িত করা হলে $f(f(x))$ এর মান কত?",
          "options": [
            "$15x + 16$",
            "$16x + 15$",
            "$4x + 3$",
            "$12x + 4$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সংযোজিত ফংশন",
            "whyThisValue": "$16x + 15$।",
            "steps": [
              "$f(f(x)) = 4(4x + 3) + 3 = 16x + 15$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t5:q11",
          "formulaIndex": 0,
          "formulaLabel": "সংযোজিত ফংশন",
          "sourceTag": "NSTU C 18-19"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "ch08-functions:t6",
      "title": "বিপরীত ফাংশন",
      "questions": [
        {
          "typeId": 30806,
          "prompt": "যদি $f(x) = \\frac{x-3}{2x+1}$ এবং $x \\neq -\\frac{1}{2}$ হয়, তাহলে $f^{-1}(2)$ এর মান -",
          "options": [
            "$\\frac{1}{3}$",
            "$-\\frac{1}{5}$",
            "$\\frac{1}{5}$",
            "$-\\frac{5}{3}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন",
            "whyThisValue": "$-\\frac{5}{3}$।",
            "steps": [
              "$y = \\frac{x-3}{2x+1} \\Rightarrow f^{-1}(y) = \\frac{3+y}{1-2y} \\Rightarrow f^{-1}(2) = \\frac{5}{-3} = -\\frac{5}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t6:q1",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন",
          "sourceTag": "GST A 25-26"
        },
        {
          "typeId": 30806,
          "prompt": "$f(x) = \\frac{3x-5}{x-2}$ হলে $f^{-1}(2)$ এর মান কত?",
          "options": [
            "$1$",
            "$2$",
            "$4$",
            "$\\frac{1}{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\frac{3x-5}{x-2} = 2 \\Rightarrow 3x - 5 = 2x - 4 \\Rightarrow x = 1$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t6:q2",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন",
          "sourceTag": "JnU A 25-26"
        },
        {
          "typeId": 30806,
          "prompt": "$f(x) = x^2 - 7$ হলে, $f^{-1}(2)$ এর মান কোনটি?",
          "options": [
            "$-3$",
            "$3$",
            "$\\{3, -3\\}$",
            "$\\{-9, 9\\}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন",
            "whyThisValue": "$\\{3, -3\\}$।",
            "steps": [
              "$x^2 - 7 = 2 \\Rightarrow x^2 = 9 \\Rightarrow x = \\pm 3 \\therefore f^{-1}(2) = \\{3, -3\\}$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t6:q3",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন",
          "sourceTag": "KhU A 19-20"
        },
        {
          "typeId": 30806,
          "prompt": "$f(x) = \\sqrt{x-3}$ হলে $f^{-1}(-2)$ এর মান -",
          "options": [
            "$3$",
            "$5$",
            "$7$",
            "$-7$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন",
            "whyThisValue": "$7$।",
            "steps": [
              "$y = \\sqrt{x-3} \\Rightarrow x = y^2 + 3 \\Rightarrow f^{-1}(-2) = (-2)^2 + 3 = 7$। (শুদ্ধি নোট: গাণিতিকভাবে $f(x) = \\sqrt{x-3} \\ge 0$ হওয়ায় $f$-এর রেঞ্জ (এবং $f^{-1}$-এর ডোমেন) হলো $[0, \\infty)$। যেহেতু $-2 \\notin [0, \\infty)$, তাই প্রকৃতপক্ষে $f^{-1}(-2)$ অসংজ্ঞায়িত (বা প্রাক-প্রতিবিম্ব $\\phi$); চর্চায় $y = \\sqrt{x-3}$ বর্গ করে অবান্তর মূল হিসেবে $x = (-2)^2 + 3 = 7$ চিহ্নিত করা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t6:q4",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন",
          "sourceTag": "GST A 24-25"
        },
        {
          "typeId": 30806,
          "prompt": "$x \\in \\mathbb{R}$ এর জন্য $f(x) = 2x - 1$ এবং $g(x) = 3x + 2$ হলে $(f \\circ g^{-1})(2)$ এর মান কত?",
          "options": [
            "$1$",
            "$-1$",
            "$2$",
            "$-2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন",
            "whyThisValue": "$-1$।",
            "steps": [
              "$g^{-1}(x) = \\frac{x-2}{3} \\Rightarrow g^{-1}(2) = 0 \\Rightarrow f(0) = 2(0) - 1 = -1$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t6:q5",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন",
          "sourceTag": "RU C 20-21 (SET 1)"
        },
        {
          "typeId": 30806,
          "prompt": "$f(x) = \\frac{3+x}{2}$ হলে $f^{-1}(x)$ নিচের কোনটি?",
          "options": [
            "$3x + 2$",
            "$3x - 2$",
            "$2x + 3$",
            "$2x - 3$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন",
            "whyThisValue": "$2x - 3$।",
            "steps": [
              "$y = \\frac{3+x}{2} \\Rightarrow x = 2y - 3 \\therefore f^{-1}(x) = 2x - 3$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t6:q6",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন",
          "sourceTag": "RU C 19-20 (Group-1)"
        },
        {
          "typeId": 30806,
          "prompt": "$f: \\mathbb{R} \\to \\mathbb{R}$ কে $f(x) = e^{x-3}$ দ্বারা সংজ্ঞায়িত করা হলে, $f^{-1}(e)$ এর মান-",
          "options": [
            "$4$",
            "$3$",
            "$2$",
            "$0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন",
            "whyThisValue": "$4$।",
            "steps": [
              "$f^{-1}(x) = \\ln x + 3 \\therefore f^{-1}(e) = \\ln e + 3 = 1 + 3 = 4$। (শুদ্ধি নোট: সার্বিক হওয়ার জন্য কোডোমেন $(0, \\infty)$ হওয়া উচিত; তবে $e \\in (0, \\infty)$ হওয়ায় $f^{-1}(e) = 4$ সুসংজ্ঞায়িত।)"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t6:q7",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন",
          "sourceTag": "DU A 15-16, অসীম স্যার, কেতাব স্যার"
        },
        {
          "typeId": 30806,
          "prompt": "$f(x) = \\log x$ হলে নিচের কোনটি সত্য?",
          "options": [
            "$f^{-1}(x) = e^x$",
            "$f^{-1}(x) = 10^x$",
            "$f^{-1}(x) = a^x$",
            "$f^{-1}(x) = \\ln x$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন",
            "whyThisValue": "$f^{-1}(x) = e^x$।",
            "steps": [
              "ক্যালকুলাসে ভিত্তি উল্লেখ না থাকলে $\\log x = \\ln x$ ধরা হয়, তাই $f^{-1}(x) = e^x$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t6:q8",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন",
          "sourceTag": "JU A 20-21 SET A, JU A 20-21 SET C"
        },
        {
          "typeId": 30806,
          "prompt": "$f(x) = \\frac{x+5}{3}$ এবং $f^{-1}(x) = cx + d$ হলে, $c$ ও $d$ এর মান কত?",
          "options": [
            "$3, -5$",
            "$3, 5$",
            "$-3, -5$",
            "$-3, 5$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন",
            "whyThisValue": "$3, -5$।",
            "steps": [
              "$f^{-1}(x) = 3x - 5 \\therefore c = 3, d = -5$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t6:q9",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন",
          "sourceTag": "RU C 18-19"
        },
        {
          "typeId": 30806,
          "prompt": "$f(x) = x^3 + 5$ এর বিপরীত ফাংশন কোনটি?",
          "options": [
            "$\\sqrt[3]{5+x}$",
            "$\\sqrt{x-5}$",
            "$\\sqrt{x+5}$",
            "$\\sqrt[3]{x-5}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন",
            "whyThisValue": "$\\sqrt[3]{x-5}$।",
            "steps": [
              "$y = x^3 + 5 \\Rightarrow x = \\sqrt[3]{y-5} \\therefore f^{-1}(x) = \\sqrt[3]{x-5}$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t6:q10",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন",
          "sourceTag": "JU A 19-20 SET P"
        },
        {
          "typeId": 30806,
          "prompt": "যদি $f(x) = \\frac{x+5}{2x+a}$ এবং $f(x) = f^{-1}(x)$ হয়, তবে $a =$ ?",
          "options": [
            "$1$",
            "$-1$",
            "$2$",
            "$-2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন",
            "whyThisValue": "$-1$।",
            "steps": [
              "$f^{-1}(x) = \\frac{5 - ax}{2x - 1}$। $f(x) = f^{-1}(x)$ হতে তুলনা করে পাই $a = -1$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t6:q11",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন",
          "sourceTag": "RU C 15-16"
        },
        {
          "typeId": 30806,
          "prompt": "$f(x) = x^2 - 3$ হলে $f^{-1}(13) =$ ?",
          "options": [
            "$\\{-4, 4\\}$",
            "$\\{4, 0\\}$",
            "$\\{-4\\}$",
            "$\\{-4, 0\\}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন",
            "whyThisValue": "$\\{-4, 4\\}$।",
            "steps": [
              "$x^2 - 3 = 13 \\Rightarrow x^2 = 16 \\Rightarrow x = \\pm 4 \\therefore f^{-1}(13) = \\{-4, 4\\}$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t6:q12",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন",
          "sourceTag": "JU A 17-18 SET 1"
        },
        {
          "typeId": 30806,
          "prompt": "$f(x) = 5x - 3, (x \\in \\mathbb{R})$ হলে $f^{-1}(3)$ এর মান কত ?",
          "options": [
            "$-\\frac{6}{5}$",
            "$\\frac{6}{5}$",
            "$12$",
            "$-12$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিপরীত ফাংশন",
            "whyThisValue": "$\\frac{6}{5}$।",
            "steps": [
              "$5x - 3 = 3 \\Rightarrow 5x = 6 \\Rightarrow x = \\frac{6}{5}$।"
            ]
          },
          "signature": "fullmd:math:ch08-functions:t6:q13",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ফাংশন",
          "sourceTag": "JU A 15-16 SET 1, অসীম স্যার"
        }
      ]
    }
  ]
};
