import type { FullBankChapterData } from "../../physics/fullBank/types";

export const FULL_BANK_M1_CH04_CIRCLE: FullBankChapterData = {
  "subject": "math",
  "paper": 1,
  "chapterNumber": 4,
  "chapterId": "ch04-circle",
  "chapterNameBn": "বৃত্ত",
  "sourceKind": "full-md",
  "totalMcqCount": 128,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "ch04-circle:t1",
      "title": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
      "questions": [
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 - 8x + 6y + 16 = 0$ সমীকরণে বৃত্তের ক্ষেত্রফল কত?",
          "options": [
            "$6\\pi$",
            "$9\\pi$",
            "$3\\pi$",
            "$16\\pi$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$9\\pi$।",
            "steps": [
              "$(x - 4)^2 + (y + 3)^2 = 9 = 3^2$, সুতরাং ব্যাসার্ধ $r = 3$। ক্ষেত্রফল $= \\pi r^2 = \\pi(3)^2 = 9\\pi$ বর্গ একক।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q1",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "KhU B 25-26"
        },
        {
          "typeId": 30401,
          "prompt": "$P(\\alpha, \\beta)$ বিন্দুটি $x^2 + y^2 + 2gx + 2fy + c = 0$ বৃত্তের পরিধির উপর অবস্থিত হলে, $P$ বিন্দুগামী অঙ্কিত ব্যাসের অপর প্রান্ত বিন্দুর ভুজ কত?",
          "options": [
            "$-g + \\alpha$",
            "$-g - \\alpha$",
            "$-2g - \\alpha$",
            "$-2g + \\alpha$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$-2g - \\alpha$।",
            "steps": [
              "বৃত্তের কেন্দ্র $(-g, -f)$ হলো ব্যাসের প্রান্তবিন্দুদ্বয়ের মধ্যবিন্দু। ধরি অপর প্রান্তবিন্দু $(x_2, y_2)$। তাহলে $\\frac{\\alpha + x_2}{2} = -g \\Rightarrow x_2 = -2g - \\alpha$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q2",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "KhU Unit-A 2025-26, KhU A 25-26"
        },
        {
          "typeId": 30401,
          "prompt": "$r = \\sin\\theta$ বৃত্তের কেন্দ্র ও ব্যাসার্ধ কত হবে?",
          "options": [
            "$\\left(\\frac{1}{2}, 0\\right), \\frac{1}{2}$",
            "$(0, 2), \\frac{1}{2}$",
            "$\\left(0, \\frac{1}{2}\\right), 2$",
            "$\\left(0, \\frac{1}{2}\\right), \\frac{1}{2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$\\left(0, \\frac{1}{2}\\right), \\frac{1}{2}$।",
            "steps": [
              "$r = \\sin\\theta \\Rightarrow r^2 = r\\sin\\theta \\Rightarrow x^2 + y^2 - y = 0$। সুতরাং কেন্দ্র $\\left(0, \\frac{1}{2}\\right)$ এবং ব্যাসার্ধ $\\sqrt{0 + \\frac{1}{4} - 0} = \\frac{1}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q3",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "FET 23-24, DU A 23-24"
        },
        {
          "typeId": 30401,
          "prompt": "যদি $(5, 3)$ কেন্দ্র বিশিষ্ট একটি বৃত্ত $y$ অক্ষকে স্পর্শ করে তবে বৃত্তটি দ্বারা $x$ অক্ষের খণ্ডিত অংশের পরিমান কত?",
          "options": [
            "$8$",
            "$6$",
            "$4$",
            "$2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$8$।",
            "steps": [
              "বৃত্তটি $y$-অক্ষকে স্পর্শ করায় ব্যাসার্ধ $r = 5$। কেন্দ্র থেকে $x$-অক্ষের দূরত্ব $d = 3$। সুতরাং $x$-অক্ষের খণ্ডিত অংশ $= 2\\sqrt{r^2 - d^2} = 2\\sqrt{5^2 - 3^2} = 2 \\times 4 = 8$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q4",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "RU C 25-26 (Shift-1)"
        },
        {
          "typeId": 30401,
          "prompt": "$k$ এর মান কত হলে $(2x - ky)^2 + 8xy + 16x - 20y = 0$ সমীকরণটি একটি বৃত্ত নির্দেশ করবে?",
          "options": [
            "$3$",
            "$2$",
            "$4$",
            "$1$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$2$।",
            "steps": [
              "বিস্তার করে পাই $4x^2 + k^2 y^2 + (8 - 4k)xy + 16x - 20y = 0$। বৃত্ত হওয়ার শর্তে $k^2 = 4 \\Rightarrow k = \\pm 2$ এবং $xy$ এর সহগ $8 - 4k = 0 \\Rightarrow k = 2$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q5",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "GST A 25-26"
        },
        {
          "typeId": 30401,
          "prompt": "$r = 2a\\cos\\theta$ বৃত্তের কেন্দ্র হবে-",
          "options": [
            "$(-a, a)$",
            "$(0, 0)$",
            "$(a, 0)$",
            "$(-a, 0)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$(a, 0)$।",
            "steps": [
              "$r^2 = 2ar\\cos\\theta \\Rightarrow x^2 + y^2 = 2ax \\Rightarrow (x - a)^2 + y^2 = a^2$। সুতরাং কেন্দ্র $(a, 0)$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q6",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "GST A 25-26"
        },
        {
          "typeId": 30401,
          "prompt": "$a$ এবং $b$ এর মান কত হলে $ax^2 + 2bxy - 2y^2 + 8x + 12y + 6 = 0$ একটি বৃত্তের সমীকরণ হবে?",
          "options": [
            "$(-2, 1)$",
            "$(2, 0)$",
            "$(0, -2)$",
            "$(-2, 0)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$(-2, 0)$।",
            "steps": [
              "বৃত্তের শর্তানুসারে $x^2$ ও $y^2$ এর সহগ সমান অর্থাৎ $a = -2$, এবং $xy$ এর সহগ শূন্য অর্থাৎ $2b = 0 \\Rightarrow b = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q7",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "JnU A 25-26"
        },
        {
          "typeId": 30401,
          "prompt": "$x = 5 + \\sin\\theta$ এবং $y = 3 + \\cos\\theta$ দ্বারা নির্দেশিত বৃত্তের সমীকরণ কোনটি?",
          "options": [
            "$x^2 + y^2 + 10x + 6y + 33 = 0$",
            "$x^2 + y^2 + 10x - 6y + 33 = 0$",
            "$x^2 + y^2 - 10x + 6y - 33 = 0$",
            "$x^2 + y^2 - 10x - 6y + 33 = 0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$x^2 + y^2 - 10x - 6y + 33 = 0$।",
            "steps": [
              "$(x - 5)^2 + (y - 3)^2 = \\sin^2\\theta + \\cos^2\\theta = 1 \\Rightarrow x^2 + y^2 - 10x - 6y + 33 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q8",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "JU 25-26 (A Unit-Set M)"
        },
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 = \\alpha(x + \\alpha)$ বৃত্তের ব্যাসার্ধ হবে-",
          "options": [
            "$\\frac{\\alpha}{2}$",
            "$\\sqrt{\\alpha}$",
            "$\\left(\\frac{\\sqrt{5}}{2}\\right)\\alpha$",
            "$\\alpha^2$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$\\left(\\frac{\\sqrt{5}}{2}\\right)\\alpha$।",
            "steps": [
              "$x^2 + y^2 - \\alpha x - \\alpha^2 = 0$, এখানে $g = -\\frac{\\alpha}{2}$, $f = 0$, $c = -\\alpha^2$। ব্যাসার্ধ $r = \\sqrt{\\frac{\\alpha^2}{4} + 0 + \\alpha^2} = \\frac{\\sqrt{5}}{2}\\alpha$ (ধনাত্মক $\\alpha$ এর জন্য)।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q9",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "GST A 25-26"
        },
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 - 4x - 6y + c = 0$ বৃত্তটি $x$-অক্ষকে স্পর্শ করলে $c$ এর মান কত?",
          "options": [
            "$2$",
            "$4$",
            "$1$",
            "$-2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$4$।",
            "steps": [
              "এখানে $g = -2$। $x$-অক্ষকে স্পর্শ করার শর্তে $c = g^2 = (-2)^2 = 4$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q10",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "JnU A 25-26, DU A 24-25"
        },
        {
          "typeId": 30401,
          "prompt": "$y = 2x$ রেখাটি $x^2 + y^2 = 10x$ বৃত্তের একটি জ্যা। উক্ত জ্যা-কে ব্যাস ধরে অংকিত বৃত্তের সমীকরণ কোনটি?",
          "options": [
            "$x^2 + y^2 - x - 2y = 0$",
            "$x^2 + y^2 + 2x + 4y = 0$",
            "$x^2 + y^2 - 2x - 4y = 0$",
            "$x^2 + y^2 + x + 2y = 0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$x^2 + y^2 - 2x - 4y = 0$।",
            "steps": [
              "$y = 2x$ বসিয়ে $x^2 + 4x^2 = 10x \\Rightarrow x = 0, 2$, অর্থাৎ জ্যা-এর প্রান্তবিন্দুদ্বয় $(0, 0)$ ও $(2, 4)$। এদের ব্যাস ধরে বৃত্তের সমীকরণ $(x - 0)(x - 2) + (y - 0)(y - 4) = 0 \\Rightarrow x^2 + y^2 - 2x - 4y = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q11",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "RU C 25-26 (Shift-1)"
        },
        {
          "typeId": 30401,
          "prompt": "$r^2 - 2r\\sin\\theta = 3$ বৃত্তের ব্যাসার্ধ -",
          "options": [
            "$2$",
            "$3$",
            "$4$",
            "$6$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$2$।",
            "steps": [
              "$x^2 + y^2 - 2y = 3 \\Rightarrow x^2 + (y - 1)^2 = 4 = 2^2$। সুতরাং ব্যাসার্ধ $r = 2$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q12",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "GST A 24-25"
        },
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 + 10y = 0$ বৃত্তের ব্যাসার্ধ -",
          "options": [
            "$4$",
            "$5$",
            "$6$",
            "$7$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$5$।",
            "steps": [
              "এখানে $g = 0, f = 5, c = 0$। ব্যাসার্ধ $r = \\sqrt{0 + 5^2 - 0} = 5$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q13",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "GST A 24-25"
        },
        {
          "typeId": 30401,
          "prompt": "$k$ এর কোন মানের জন্য $(x - y + 3)^2 + (kx + 2)(y - 1) = 0$ সমীকরণটি একটি বৃত্ত নির্দেশ করবে?",
          "options": [
            "$2$",
            "$02$",
            "$1$",
            "$01$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$2$।",
            "steps": [
              "বিস্তার করে পাই $x^2 + y^2 + (k - 2)xy + (6 - k)x - 4y + 7 = 0$। বৃত্ত হওয়ার শর্তে $xy$ এর সহগ $k - 2 = 0 \\Rightarrow k = 2$। (শুদ্ধি নোট: চর্চায় অপশন ক ও খ উভয়ই $2$ এবং গ ও ঘ উভয়ই $1$ দেওয়া রয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q14",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "Jnu A 24-25 (Shift-3), CUET 11-12"
        },
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 + 2x + 2y - 7 = 0$ বৃত্তের ব্যাসার্ধ কত?",
          "options": [
            "$3$",
            "$\\pm 3$",
            "$9$",
            "$-7$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$3$।",
            "steps": [
              "$r = \\sqrt{g^2 + f^2 - c} = \\sqrt{1^2 + 1^2 - (-7)} = \\sqrt{9} = 3$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q15",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "JnU A 17-18"
        },
        {
          "typeId": 30401,
          "prompt": "কোন বৃত্তের কেন্দ্র $(5, 3)$ এবং তার একটি ব্যাসের একপ্রান্ত $(5, -5)$ হলে অপর প্রান্তের স্থানাঙ্ক কত?",
          "options": [
            "$(-1, 7)$",
            "$(7, -1)$",
            "$(11, 5)$",
            "$(5, 11)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$(5, 11)$।",
            "steps": [
              "ধরি অপর প্রান্ত $(\\alpha, \\beta)$। মধ্যবিন্দু $(5, 3)$ হওয়ায় $\\frac{5 + \\alpha}{2} = 5 \\Rightarrow \\alpha = 5$ এবং $\\frac{-5 + \\beta}{2} = 3 \\Rightarrow \\beta = 11$। সুতরাং অপর প্রান্ত $(5, 11)$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q16",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "RU C 24-25"
        },
        {
          "typeId": 30401,
          "prompt": "মূলবিন্দুগামী একটি বৃত্তের কেন্দ্র $(3, 4)$ বিন্দুতে অবস্থিত। বৃত্তটি দ্বারা $x$-অক্ষের খণ্ডিত অংশের পরিমাণ কত একক?",
          "options": [
            "$2$",
            "$3$",
            "$4$",
            "$6$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$6$।",
            "steps": [
              "মূলবিন্দুগামী হওয়ায় $c = 0$, এবং কেন্দ্র $(3, 4)$ হওয়ায় $g = -3, f = -4$। সুতরাং $x$-অক্ষের খণ্ডিতাংশ $= 2\\sqrt{g^2 - c} = 2\\sqrt{9 - 0} = 6$ একক।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q17",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "RU C 24-25"
        },
        {
          "typeId": 30401,
          "prompt": "$2x^2 + 2y^2 + 6x - 8y + c = 0$ বৃত্তটি $x$-অক্ষকে স্পর্শ করে, $c$-এর মান কত?",
          "options": [
            "$2.5$",
            "$3.5$",
            "$4.5$",
            "$2.25$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$4.5$।",
            "steps": [
              "$2$ দ্বারা ভাগ করে $x^2 + y^2 + 3x - 4y + \\frac{c}{2} = 0$, যেখানে $g = \\frac{3}{2}$ এবং ধ্রুবপদ $= \\frac{c}{2}$। $x$-অক্ষকে স্পর্শ করার শর্তে $\\frac{c}{2} = g^2 = \\frac{9}{4} \\Rightarrow c = \\frac{9}{2} = 4.5$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q18",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "JU A 24-25 [Set : 4]"
        },
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 + 2ax + 2by + c = 0$ একটি বৃত্তের সমীকরণ এবং $a^2 + b^2 - c = 0$ হলে, বৃত্তটিকে কী বৃত্ত বলে?",
          "options": [
            "একক",
            "বিন্দু",
            "অন্তঃস্পর্শী",
            "অবাস্তব"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "বিন্দু।",
            "steps": [
              "ব্যাসার্ধ $r = \\sqrt{a^2 + b^2 - c} = 0$ হওয়ায় এটি একটি বিন্দু বৃত্ত (point circle)।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q19",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "KhU A 17-18"
        },
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 - 3x = 0$ বৃত্তটিকে পোলার সমীকরণে প্রকাশ কর।",
          "options": [
            "$r = 3\\cos\\theta$",
            "$2r = 3\\cos\\theta$",
            "$r = \\cos\\theta$",
            "$r = 3\\cos\\theta - 1$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$r = 3\\cos\\theta$।",
            "steps": [
              "$x^2 + y^2 - 3x = 0 \\Rightarrow r^2 - 3r\\cos\\theta = 0 \\Rightarrow r = 3\\cos\\theta$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q20",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "CB 23, RB 21, NDCD 25, NDCD 24, CPSCM 24, RCC 23, BUTEX 12-13, GST A 21-22, JU A 23-24 SET-P, COU A 18-19, কেতাব স্যার"
        },
        {
          "typeId": 30401,
          "prompt": "$4x^2 + 4y^2 = 1$ দ্বারা আবদ্ধ ক্ষেত্রের কেন্দ্র হতে পরিধির উপর দূরত্ব কত একক?",
          "options": [
            "$1\\sqrt{2}$",
            "$1$",
            "$\\sqrt{2}$",
            "$\\frac{1}{2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$\\frac{1}{2}$।",
            "steps": [
              "$4x^2 + 4y^2 = 1 \\Rightarrow x^2 + y^2 = \\left(\\frac{1}{2}\\right)^2$, সুতরাং ব্যাসার্ধ $= \\frac{1}{2}$ একক।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q21",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "JUST A 17-18"
        },
        {
          "typeId": 30401,
          "prompt": "$(g, f)$ কেন্দ্রবিশিষ্ট বৃত্তটি $y$-অক্ষকে স্পর্শ করলে তার সমীকরণ হবে-",
          "options": [
            "$(x-g)^2 + (y-f)^2 = f^2$",
            "$(x+g)^2 + (y+f)^2 = f^2$",
            "$(x-g)^2 + (y-f)^2 = g^2$",
            "$(x+g)^2 + (y+f)^2 = g^2$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$(x-g)^2 + (y-f)^2 = g^2$।",
            "steps": [
              "কেন্দ্র $(g, f)$ থেকে $y$-অক্ষের ($x = 0$) দূরত্ব $= |g| = r$। সুতরাং বৃত্তের সমীকরণ $(x - g)^2 + (y - f)^2 = g^2$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q22",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 - 6x = 0$ এবং $x^2 + y^2 - 8y = 0$ বৃত্তদ্বয়ের কেন্দ্র দুটির মধ্যবর্তী দূরত্ব কত?",
          "options": [
            "$1$",
            "$5$",
            "$7$",
            "$10$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$5$।",
            "steps": [
              "কেন্দ্রদ্বয় $C_1(3, 0)$ এবং $C_2(0, 4)$। মধ্যবর্তী দূরত্ব $= \\sqrt{(0 - 3)^2 + (4 - 0)^2} = \\sqrt{9 + 16} = 5$ একক।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q23",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "JnU A 16-17"
        },
        {
          "typeId": 30401,
          "prompt": "$ax^2 + by^2 = c$ সমীকরণটি একটি বৃত্ত নির্দেশ করে যদি-",
          "options": [
            "$a \\neq b$",
            "$\\frac{a}{b} = 2$",
            "$\\frac{a}{b} = 1$",
            "both B & C"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$\\frac{a}{b} = 1$।",
            "steps": [
              "বৃত্তের সমীকরণে $x^2$ ও $y^2$ এর সহগ সমান ও অশূন্য হতে হয়, অর্থাৎ $a = b \\Rightarrow \\frac{a}{b} = 1$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q24",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "PUST A 17-18"
        },
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 - by = 0$ বৃত্ত এর সমীকরণ পোলার স্থানাংক-এর মাধ্যমে প্রকাশ করলে সমীকরণটি হবে-",
          "options": [
            "$x = y\\sin\\theta$",
            "$r = b$",
            "$r = b\\sin\\theta$",
            "$r = b\\cos\\theta$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$r = b\\sin\\theta$।",
            "steps": [
              "$x^2 + y^2 - by = 0 \\Rightarrow r^2 - br\\sin\\theta = 0 \\Rightarrow r = b\\sin\\theta$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q25",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "JnU A 15-16"
        },
        {
          "typeId": 30401,
          "prompt": "$r = 8\\cos\\theta + 6\\sin\\theta$ কণিক দ্বারা $x$-অক্ষের খণ্ডিত অংশের দৈর্ঘ্য কত একক?",
          "options": [
            "$8$",
            "$6$",
            "$4$",
            "$3$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$8$।",
            "steps": [
              "$r^2 = 8r\\cos\\theta + 6r\\sin\\theta \\Rightarrow x^2 + y^2 - 8x - 6y = 0$, যেখানে $g = -4, c = 0$। $x$-অক্ষের খণ্ডিত অংশ $= 2\\sqrt{g^2 - c} = 2\\sqrt{16 - 0} = 8$ একক।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q26",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "GST A 22-23"
        },
        {
          "typeId": 30401,
          "prompt": "যে বৃত্তের কেন্দ্র $(4, 3)$ এবং $5x - 12y + 3 = 0$ রেখাকে স্পর্শ করে তার সমীকরণ কোনটি?",
          "options": [
            "$x^2 + y^2 + 8x + 6y + 24 = 0$",
            "$x^2 + y^2 - 8x - 6y - 24 = 0$",
            "$x^2 + y^2 - 8x - 6y + 24 = 0$",
            "$x^2 + y^2 + 8x - 6y + 24 = 0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$x^2 + y^2 - 8x - 6y + 24 = 0$।",
            "steps": [
              "ব্যাসার্ধ $r = \\frac{|5(4) - 12(3) + 3|}{\\sqrt{5^2 + (-12)^2}} = \\frac{|-13|}{13} = 1$। সমীকরণ: $(x - 4)^2 + (y - 3)^2 = 1^2 \\Rightarrow x^2 + y^2 - 8x - 6y + 24 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q27",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 30401,
          "prompt": "পোলার স্থানাংকে $r^2 - 2r\\sin\\theta = 3$ একটি বৃত্তের সমীকরণ। বৃত্তটির ব্যাসার্ধ কত?",
          "options": [
            "$2$ একক",
            "$3$ একক",
            "$4$ একক",
            "$6$ একক"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$2$ একক।",
            "steps": [
              "$x^2 + y^2 - 2y - 3 = 0$, যেখানে $g = 0, f = -1, c = -3$। ব্যাসার্ধ $r = \\sqrt{0 + 1 + 3} = 2$ একক।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q28",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "DU A 20-21"
        },
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 - 4x + 5y + 9 = 0$ বৃত্তের পোলার সমীকরণ কোনটি?",
          "options": [
            "$r^2 + r(5\\sin\\theta + 4\\cos\\theta) + 9 = 0$",
            "$r^2 + r(5\\sin\\theta - 4\\cos\\theta) + 9 = 0$",
            "$r^2 - r(5\\sin\\theta + 4\\cos\\theta) + 9 = 0$",
            "$r^2 - r(5\\sin\\theta - 4\\cos\\theta) + 9 = 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$r^2 + r(5\\sin\\theta - 4\\cos\\theta) + 9 = 0$।",
            "steps": [
              "$x = r\\cos\\theta$, $y = r\\sin\\theta$ এবং $x^2 + y^2 = r^2$ বসিয়ে পাই $r^2 - 4r\\cos\\theta + 5r\\sin\\theta + 9 = 0 \\Rightarrow r^2 + r(5\\sin\\theta - 4\\cos\\theta) + 9 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q29",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 30401,
          "prompt": "$(x-4)^2 + (y-3)^2 = r^2$ বৃত্তটি মূলবিন্দুগামী হলে এর ব্যাস কোনটি?",
          "options": [
            "$5$",
            "$14$",
            "$10$",
            "$25$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$10$।",
            "steps": [
              "$(0, 0)$ বসিয়ে পাই $(-4)^2 + (-3)^2 = r^2 \\Rightarrow r^2 = 25 \\Rightarrow r = 5$। সুতরাং ব্যাস $= 2r = 10$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q30",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "BUP FST 18 19"
        },
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 + 4x + 6y - 12 = 0$ বৃত্তের কেন্দ্র দিয়ে গমনকারী বৃত্তের কেন্দ্র $(4, 5)$ হলে, তার সমীকরণ কোনটি?",
          "options": [
            "$x^2 + y^2 + 8x + 10y + 59 = 0$",
            "$x^2 + y^2 - 8x - 10y + 59 = 0$",
            "$x^2 + y^2 - 8x - 10y - 59 = 0$",
            "$x^2 + y^2 + 8x + 10y - 59 = 0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$x^2 + y^2 - 8x - 10y - 59 = 0$।",
            "steps": [
              "প্রথম বৃত্তের কেন্দ্র $(-2, -3)$। দ্বিতীয় বৃত্তের ব্যাসার্ধ $r = \\sqrt{(4 - (-2))^2 + (5 - (-3))^2} = \\sqrt{36 + 64} = 10$। সমীকরণ: $(x - 4)^2 + (y - 5)^2 = 10^2 \\Rightarrow x^2 + y^2 - 8x - 10y - 59 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q31",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 30401,
          "prompt": "$x$-অক্ষের উপর কেন্দ্রবিশিষ্ট একটি বৃত্ত $(3, 5)$ ও $(6, 4)$ বিন্দু দুইটি দিয়ে অতিক্রম করে। বৃত্তটির সমীকরণ কোনটি?",
          "options": [
            "$x^2 + y^2 - 6x - 16 = 0$",
            "$x^2 + y^2 - 6y - 16 = 0$",
            "$x^2 + y^2 - 6x - 6y + 16 = 0$",
            "$x^2 + y^2 + 6x - 16 = 0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$x^2 + y^2 - 6x - 16 = 0$।",
            "steps": [
              "$x$-অক্ষের উপর কেন্দ্রবিশিষ্ট বৃত্ত $x^2 + y^2 + 2gx + c = 0$। $(3, 5)$ ও $(6, 4)$ বসিয়ে পাই $34 + 6g + c = 0$ এবং $52 + 12g + c = 0$। বিয়োগ করে $6g = -18 \\Rightarrow g = -3$ এবং $c = -16$। সুতরাং $x^2 + y^2 - 6x - 16 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q32",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "JU A 23-24 SET-I"
        },
        {
          "typeId": 30401,
          "prompt": "$\\frac{1}{2}\\sqrt{10}$ ব্যাসার্ধবিশিষ্ট একটি বৃত্ত $(1, 1)$ বিন্দু দিয়ে অতিক্রম করে এবং বৃত্তটির কেন্দ্র $y = 3x - 7$ রেখার ওপর অবস্থিত। বৃত্তটির সমীকরণ কোনটি?",
          "options": [
            "$x^2 + y^2 + 5x + y + 4 = 0$",
            "$x^2 + y^2 - 10x - 2y + 4 = 0$",
            "$x^2 + y^2 - 5x + y + 4 = 0$",
            "$x^2 + y^2 - 5x - y + 4 = 0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$x^2 + y^2 - 5x - y + 4 = 0$।",
            "steps": [
              "অপশন (ঘ) এর কেন্দ্র $\\left(\\frac{5}{2}, \\frac{1}{2}\\right)$ যা $y = 3x - 7$ রেখাকে সিদ্ধ করে, $(1, 1)$ বিন্দুটি বৃত্তকে সিদ্ধ করে ($1 + 1 - 5 - 1 + 4 = 0$), এবং ব্যাসার্ধ $\\sqrt{\\frac{25}{4} + \\frac{1}{4} - 4} = \\sqrt{\\frac{10}{4}} = \\frac{1}{2}\\sqrt{10}$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q33",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "JU A 23-24 SET-I"
        },
        {
          "typeId": 30401,
          "prompt": "$4x^2 + 4y^2 - 8x - 16y + 19 = 0$ বৃত্তের কেন্দ্রের স্থানাঙ্ক কত?",
          "options": [
            "$(2, 1)$",
            "$(2, 4)$",
            "$(1, 2)$",
            "$(4, 2)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$(1, 2)$।",
            "steps": [
              "$4$ দ্বারা ভাগ করে পাই $x^2 + y^2 - 2x - 4y + \\frac{19}{4} = 0$। সুতরাং কেন্দ্র $= (1, 2)$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q34",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "CU-A 19-20 Set-1"
        },
        {
          "typeId": 30401,
          "prompt": "$r^2 - 4\\sqrt{3}r\\cos\\theta - 4r\\sin\\theta + 15 = 0$ বৃত্তটির ব্যাসার্ধ কত?",
          "options": [
            "$4$",
            "$3$",
            "$2$",
            "$1$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$1$।",
            "steps": [
              "কার্তেসীয় রূপ $x^2 + y^2 - 4\\sqrt{3}x - 4y + 15 = 0$, যেখানে $g = -2\\sqrt{3}, f = -2, c = 15$। ব্যাসার্ধ $r = \\sqrt{(2\\sqrt{3})^2 + 2^2 - 15} = \\sqrt{12 + 4 - 15} = 1$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q35",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 30401,
          "prompt": "$(4, 3)$ কেন্দ্র বিশিষ্ট এবং $5x - 12y + 3 = 0$ সরলরেখাকে স্পর্শ করে এমন বৃত্তের সমীকরণ কোনটি?",
          "options": [
            "$x^2 + y^2 + 8x - 6y + 24 = 0$",
            "$x^2 + y^2 - 8x - 6y + 24 = 0$",
            "$x^2 + y^2 + 8x + 6y + 24 = 0$",
            "$x^2 + y^2 - 8x - 6y - 24 = 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$x^2 + y^2 - 8x - 6y + 24 = 0$।",
            "steps": [
              "ব্যাসার্ধ $r = \\frac{|5(4) - 12(3) + 3|}{\\sqrt{5^2 + (-12)^2}} = \\frac{13}{13} = 1$। সমীকরণ: $(x - 4)^2 + (y - 3)^2 = 1 \\Rightarrow x^2 + y^2 - 8x - 6y + 24 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q36",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "DU A 19-20"
        },
        {
          "typeId": 30401,
          "prompt": "একটি বৃত্তের কেন্দ্র $x + y - 2 = 0$ রেখার উপর অবস্থিত এবং বৃত্তটি মূলবিন্দু ও $(2, 1)$ বিন্দু দিয়ে গমন করে। বৃত্তের সমীকরণ কোনটি?",
          "options": [
            "$x^2 + y^2 + x + 3y = 0$",
            "$x^2 + y^2 - x + 3y = 0$",
            "$x^2 + y^2 + x - 3y = 0$",
            "$x^2 + y^2 - x - 3y = 0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$x^2 + y^2 - x - 3y = 0$।",
            "steps": [
              "অপশন (ঘ) মূলবিন্দুগামী, এর কেন্দ্র $\\left(\\frac{1}{2}, \\frac{3}{2}\\right)$ যা $x + y - 2 = 0$ রেখাকে সিদ্ধ করে এবং $(2, 1)$ বসিয়ে $2^2 + 1^2 - 2 - 3(1) = 0$ সিদ্ধ হয়।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q37",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 + 2x + 4y - 1 = 0$ বৃত্ত দ্বারা $y$-অক্ষের খণ্ডিতাংশের দৈর্ঘ্য কত একক?",
          "options": [
            "$2\\sqrt{2}$",
            "$\\sqrt{5}$",
            "$2\\sqrt{5}$",
            "$\\sqrt{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$2\\sqrt{5}$।",
            "steps": [
              "$y$-অক্ষের খণ্ডিতাংশ $= 2\\sqrt{f^2 - c} = 2\\sqrt{2^2 - (-1)} = 2\\sqrt{5}$ একক।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q38",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "JU A 23-24 SET-N, JB 17"
        },
        {
          "typeId": 30401,
          "prompt": "$154$ বর্গএকক ক্ষেত্রফল বিশিষ্ট বৃত্তের ব্যাসদ্বয় $2x - 3y = 5$ এবং $3x - 4y = 7$ হলে বৃত্তের সমীকরণ কোনটি?",
          "options": [
            "$x^2 + y^2 + 2y - 2y = 52$",
            "$x^2 + y^2 - 2x + 2y = 62$",
            "$x^2 + y^2 - 2x + 2y = 47$",
            "$x^2 + y^2 + 2x - 2y = 62$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$x^2 + y^2 - 2x + 2y = 47$।",
            "steps": [
              "ব্যাসদ্বয়ের ছেদবিন্দু তথা কেন্দ্র $(1, -1)$। $\\pi r^2 = 154 \\Rightarrow \\frac{22}{7}r^2 = 154 \\Rightarrow r = 7$। সমীকরণ: $(x - 1)^2 + (y + 1)^2 = 49 \\Rightarrow x^2 + y^2 - 2x + 2y = 47$। (শুদ্ধি নোট: চর্চায় অপশন ক-তে $2x$ এর বদলে $2y$ মুদ্রণত্রুটি রয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q39",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "AHC 23, KUET 08-09, RUET 10-11, JU A 23-24 SET-M, অসীম স্যার"
        },
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 + 2gx + 2fy + c = 0$ বৃত্তটি $x$-অক্ষকে ছেদ করে না, যখন-",
          "options": [
            "$g^2 > c$",
            "$g^2 < c$",
            "$f^2 > c$",
            "none"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$g^2 < c$।",
            "steps": [
              "$x$-অক্ষের খণ্ডিতাংশ $2\\sqrt{g^2 - c}$। $g^2 < c$ হলে বর্গমূল অবাস্তব হয়, অর্থাৎ বৃত্তটি $x$-অক্ষকে ছেদ করে না।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q40",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 30401,
          "prompt": "$3x^2 + 3y^2 - 5x - 6y + 4 = 0$ বৃত্তটির কেন্দ্র-",
          "options": [
            "$\\left(1, \\frac{2}{3}\\right)$",
            "$\\left(\\frac{5}{6}, 1\\right)$",
            "$\\left(\\frac{5}{3}, 1\\right)$",
            "$\\left(\\frac{2}{3}, -1\\right)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$\\left(\\frac{5}{6}, 1\\right)$।",
            "steps": [
              "$3$ দ্বারা ভাগ করে পাই $x^2 + y^2 - \\frac{5}{3}x - 2y + \\frac{4}{3} = 0$। সুতরাং কেন্দ্র $= \\left(\\frac{5}{6}, 1\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q41",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "DU A 20-21"
        },
        {
          "typeId": 30401,
          "prompt": "$y$-অক্ষের ওপর কেন্দ্রবিশিষ্ট একটি বৃত্ত মূলবিন্দু এবং $(p, q)$ বিন্দু দিয়ে অতিক্রম করা বৃত্তটির সমীকরণ কোনটি?",
          "options": [
            "$q(x^2 + y^2) = (p^2 + q^2)y$",
            "$p(x^2 + y^2) = (p^2 + q^2)x$",
            "$p(x^2 + y^2) = q(p^2 + q^2)y$",
            "$q(x^2 + y^2) = q(p^2 + q^2)x$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$q(x^2 + y^2) = (p^2 + q^2)y$।",
            "steps": [
              "ধরি বৃত্তটি $x^2 + y^2 + 2fy = 0$। $(p, q)$ বসিয়ে পাই $2f = -\\frac{p^2 + q^2}{q}$। সুতরাং $q(x^2 + y^2) = (p^2 + q^2)y$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q42",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "JU A 23-24 SET-P"
        },
        {
          "typeId": 30401,
          "prompt": "মূলবিন্দু থেকে $2$ একক দূরে $x$-অক্ষকে দুইটি বিন্দুতে ছেদ করে এবং ব্যাসার্ধ $5$ একক। এরূপ বৃত্তের সমীকরণ কোনটি?",
          "options": [
            "$x^2 + y^2 - \\sqrt{21}y - 4 = 0$",
            "$x^2 + y^2 \\pm \\sqrt{21}y - 4 = 0$",
            "$x^2 + y^2 \\pm 2\\sqrt{21}y + 4 = 0$",
            "$x^2 + y^2 \\pm 2\\sqrt{21}y - 4 = 0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$x^2 + y^2 \\pm 2\\sqrt{21}y - 4 = 0$।",
            "steps": [
              "বৃত্তটি $(2, 0)$ ও $(-2, 0)$ বিন্দুগামী হওয়ায় $g = 0$ এবং $c = -4$। ব্যাসার্ধ $\\sqrt{0 + f^2 + 4} = 5 \\Rightarrow f = \\pm\\sqrt{21}$। সুতরাং সমীকরণ $x^2 + y^2 \\pm 2\\sqrt{21}y - 4 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q43",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "JU A 23-24 SET-P"
        },
        {
          "typeId": 30401,
          "prompt": "$(1, 1)$ বিন্দুগামী বৃত্তের সমীকরণ কোনটি যা $x$-অক্ষকে স্পর্শ করে এবং যার কেন্দ্র $x + y = 3$ রেখার ওপর প্রথম চতুর্ভাগে অবস্থিত।",
          "options": [
            "$x^2 + y^2 - 4x - y + 4 = 0$",
            "$x^2 + y^2 - 4x + 2y + 4 = 0$",
            "$x^2 + y^2 + 4x + y - 4 = 0$",
            "$x^2 + y^2 - 4x - 2y + 4 = 0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$x^2 + y^2 - 4x - 2y + 4 = 0$।",
            "steps": [
              "$x$-অক্ষকে স্পর্শ করায় $c = g^2$ এবং কেন্দ্র $(-g, -f)$ রেখাটির উপর থাকায় $-g - f = 3 \\Rightarrow f = -g - 3$। $(1, 1)$ বসিয়ে পাই $2 + 2g + 2(-g - 3) + g^2 = 0 \\Rightarrow g^2 = 4 \\Rightarrow g = -2$ (প্রথম চতুর্ভাগের জন্য), $f = -1, c = 4$। সুতরাং $x^2 + y^2 - 4x - 2y + 4 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q44",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "JU A 23-24 SET-P"
        },
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 - 4x - 6y = 7$ বৃত্তটির কেন্দ্র এবং ব্যাসার্ধ হচ্ছে-",
          "options": [
            "$(2, 3)$ এবং $4$",
            "$(2, 3)$ এবং $5$",
            "$(2, -3)$ এবং $2\\sqrt{5}$",
            "$(2, 3)$ এবং $2\\sqrt{5}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$(2, 3)$ এবং $2\\sqrt{5}$।",
            "steps": [
              "এখানে $g = -2, f = -3, c = -7$। কেন্দ্র $(2, 3)$ এবং ব্যাসার্ধ $r = \\sqrt{(-2)^2 + (-3)^2 - (-7)} = \\sqrt{20} = 2\\sqrt{5}$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q45",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "CU A 17-18"
        },
        {
          "typeId": 30401,
          "prompt": "$k$ এর কোন মানের জন্য $(x - y + 3)^2 + (kx + 2)(y - 1) = 0$ সমীকরণটি একটি বৃত্ত নির্দেশ করে?",
          "options": [
            "$-2$",
            "$-1$",
            "$1$",
            "$2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$2$।",
            "steps": [
              "বিস্তার করে পাই $x^2 + y^2 + (k - 2)xy + (6 - k)x - 4y + 7 = 0$। বৃত্ত হওয়ার শর্তে $xy$ এর সহগ $k - 2 = 0 \\Rightarrow k = 2$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q46",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "JU A 23-24 SET-L"
        },
        {
          "typeId": 30401,
          "prompt": "মূলবিন্দুগামী একটি বৃত্ত ধনাত্মক $x$ অক্ষ হতে $4$-একক এবং ধনাত্মক $y$ অক্ষ হতে $2$-একক ছেদক কর্তন করলে, এর সমীকরণ হবে-",
          "options": [
            "$x^2 + y^2 - 4x - 2y = 0$",
            "$x^2 + y^2 + 4x + 2y = 0$",
            "$x^2 + y^2 + 2x + 4y = 0$",
            "$x^2 + y^2 - 2x - 4y = 0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$x^2 + y^2 - 4x - 2y = 0$।",
            "steps": [
              "ছেদবিন্দু $A(4, 0)$ ও $B(0, 2)$ বৃত্তটির ব্যাসের প্রান্তবিন্দু। সুতরাং বৃত্তের সমীকরণ $(x - 4)(x - 0) + (y - 0)(y - 2) = 0 \\Rightarrow x^2 + y^2 - 4x - 2y = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q47",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "DU A 17-18"
        },
        {
          "typeId": 30401,
          "prompt": "এমন একটি বৃত্তের সমীকরণ নির্ণয় কর যার কেন্দ্র $(-4, -3)$ এবং ব্যাসার্ধ $5$।",
          "options": [
            "$x^2 + y^2 + 8x + 6y = 0$",
            "$x^2 + y^2 + 10x + 6y = 0$",
            "$x^2 + y^2 + 12x + 5y = 0$",
            "$x^2 + y^2 + 5x + 6y = 0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$x^2 + y^2 + 8x + 6y = 0$।",
            "steps": [
              "$(x + 4)^2 + (y + 3)^2 = 5^2 \\Rightarrow x^2 + y^2 + 8x + 6y = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q48",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "CU A 14-15"
        },
        {
          "typeId": 30401,
          "prompt": "একটি বৃত্ত $x = 0$, $y = 0$, $x = a$ এবং $y = a$ সমীকরণগুলোকে স্পর্শ করে। বৃত্তটির সমীকরণ —",
          "options": [
            "$x^2 + y^2 - ax - ay = 0$",
            "$x^2 + y^2 = a^2$",
            "$4(x^2 + y^2) = a^2$",
            "$4(x^2 + y^2) - 4a(x + y) + a^2 = 0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$4(x^2 + y^2) - 4a(x + y) + a^2 = 0$।",
            "steps": [
              "কেন্দ্র $\\left(\\frac{a}{2}, \\frac{a}{2}\\right)$ ও ব্যাসার্ধ $\\frac{a}{2}$। সমীকরণ: $\\left(x - \\frac{a}{2}\\right)^2 + \\left(y - \\frac{a}{2}\\right)^2 = \\left(\\frac{a}{2}\\right)^2 \\Rightarrow 4(x^2 + y^2) - 4a(x + y) + a^2 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q49",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "RU C 19-20 (Group-1)"
        },
        {
          "typeId": 30401,
          "prompt": "একটি বৃত্ত $x = 0$, $y = 0$, $x = a$ এবং $y = a$ সমীকরণগুলিকে স্পর্শ করে। বৃত্তটির সমীকরণ-",
          "options": [
            "$x^2 + y^2 - ax - ay = 0$",
            "$x^2 + y^2 = a^2$",
            "$4(x^2 + y^2) = a^2$",
            "$4(x^2 + y^2) - 4a(x + y) + a^2 = 0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$4(x^2 + y^2) - 4a(x + y) + a^2 = 0$।",
            "steps": [
              "বৃত্তটির কেন্দ্র $\\left(\\frac{a}{2}, \\frac{a}{2}\\right)$ এবং ব্যাসার্ধ $\\frac{a}{2}$। সুতরাং সমীকরণ $\\left(x - \\frac{a}{2}\\right)^2 + \\left(y - \\frac{a}{2}\\right)^2 = \\frac{a^2}{4} \\Rightarrow 4(x^2 + y^2) - 4a(x + y) + a^2 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q50",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "RU C 19-20 (Group-1)"
        },
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 = 1$ বৃত্তে $x + y - 1 = 0$ সরলরেখা দ্বারা গঠিত জ্যা ও ব্যাস ধরে অঙ্কিত বৃত্তের সমীকরণ হবে-",
          "options": [
            "$x^2 + y^2 + x - y = 0$",
            "$x^2 + y^2 - x - y = 0$",
            "$x^2 + y^2 - x + y = 0$",
            "$x^2 + y^2 + x + y = 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$x^2 + y^2 - x - y = 0$।",
            "steps": [
              "$y = 1 - x$ বসিয়ে $x^2 + (1 - x)^2 = 1 \\Rightarrow 2x(x - 1) = 0 \\Rightarrow x = 0, 1$। ছেদবিন্দুদ্বয় $(0, 1)$ ও $(1, 0)$। এদের ব্যাস ধরে বৃত্তের সমীকরণ: $(x - 0)(x - 1) + (y - 1)(y - 0) = 0 \\Rightarrow x^2 + y^2 - x - y = 0$। (শুদ্ধি নোট: প্রশ্নে \"জ্যা ও ব্যাস ধরে\" মুদ্রণত্রুটি রয়েছে; সঠিক ভাষ্য \"জ্যা-কে ব্যাস ধরে\"।)"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q51",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "RU C 19-20 (Group-1)"
        },
        {
          "typeId": 30401,
          "prompt": "$(-9, 9)$ এবং $(5, 5)$ বিন্দুদ্বয়ের সংযোগ রেখাংশকে ব্যাস ধরে অঙ্কিত বৃত্তের সমীকরণ-",
          "options": [
            "$x^2 + y^2 - 4x + 14y = 0$",
            "$x^2 + y^2 - 4x - 14y = 0$",
            "$x^2 + y^2 + 4x + 14y = 0$",
            "$x^2 + y^2 + 4x - 14y = 0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$x^2 + y^2 + 4x - 14y = 0$।",
            "steps": [
              "ব্যাসের প্রান্তবিন্দু থেকে বৃত্তের সমীকরণ: $(x + 9)(x - 5) + (y - 9)(y - 5) = 0 \\Rightarrow x^2 + 4x - 45 + y^2 - 14y + 45 = 0 \\Rightarrow x^2 + y^2 + 4x - 14y = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q52",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "SB 19, ACC 24, MC 24, DU A 15-16, DU A 05-06, DU A 02-03, DU A 07-08, অসীম স্যার, কেতাব স্যার"
        },
        {
          "typeId": 30401,
          "prompt": "$3x + y = 14$ এবং $2x + 5y = 18$ রেখাদুটির ছেদ বিন্দুগামী বৃত্তের কেন্দ্রবিন্দু $(1, -2)$ হলে বৃত্তটির ব্যাসার্ধ কত?",
          "options": [
            "$5$",
            "$6$",
            "$14$",
            "$18$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$5$।",
            "steps": [
              "রেখাদ্বয় সমাধান করে ছেদবিন্দু পাই $(4, 2)$। কেন্দ্র $(1, -2)$ থেকে $(4, 2)$ এর দূরত্ব তথা ব্যাসার্ধ $r = \\sqrt{(4 - 1)^2 + (2 - (-2))^2} = \\sqrt{9 + 16} = 5$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q53",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "CU A 11-12"
        },
        {
          "typeId": 30401,
          "prompt": "$2x^2 + 2y^2 - 3x + 4y = 0$ বৃত্তের ব্যাসার্ধ কত?",
          "options": [
            "$\\frac{5}{4}$",
            "$\\frac{4}{5}$",
            "$\\frac{3}{4}$",
            "$1$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$\\frac{5}{4}$।",
            "steps": [
              "$2$ দ্বারা ভাগ করে $x^2 + y^2 - \\frac{3}{2}x + 2y = 0$, যেখানে $g = -\\frac{3}{4}, f = 1, c = 0$। ব্যাসার্ধ $r = \\sqrt{\\frac{9}{16} + 1} = \\sqrt{\\frac{25}{16}} = \\frac{5}{4}$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q54",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "JU A 20-21 SET C"
        },
        {
          "typeId": 30401,
          "prompt": "$2x^2 + 2y^2 - 6x - 7 = 0$ বৃত্তের কেন্দ্রের স্থানাংক কোনটি?",
          "options": [
            "$\\left(0, \\frac{3}{2}\\right)$",
            "$\\left(\\frac{3}{2}, 0\\right)$",
            "$\\left(\\frac{1}{3}, 0\\right)$",
            "$\\left(\\frac{1}{2}, 0\\right)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$\\left(\\frac{3}{2}, 0\\right)$।",
            "steps": [
              "$2$ দ্বারা ভাগ করে $x^2 + y^2 - 3x - \\frac{7}{2} = 0$, সুতরাং কেন্দ্র $\\left(\\frac{3}{2}, 0\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q55",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত"
        },
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 + 6x - 4y - 12 = 0$ বৃত্তের কেন্দ্র ও ব্যাসার্ধ কত?",
          "options": [
            "$(-3, 2), 5$",
            "$(-6, 4), 4$",
            "$(3, -2), 5$",
            "$(-3, -2), 5$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$(-3, 2), 5$।",
            "steps": [
              "এখানে $g = 3, f = -2, c = -12$। কেন্দ্র $(-3, 2)$ এবং ব্যাসার্ধ $\\sqrt{3^2 + (-2)^2 - (-12)} = \\sqrt{25} = 5$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q56",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "JU A 18-10 SET D"
        },
        {
          "typeId": 30401,
          "prompt": "$(x - 3)^2 + (y + 5)^2 = 16$ বৃত্তটি $x$ অক্ষকে স্পর্শ করে; বৃত্তটির ব্যাসার্ধ কোনটি?",
          "options": [
            "$4$",
            "$-3$",
            "$5$",
            "$-5$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$4$।",
            "steps": [
              "সমীকরণ থেকে $r^2 = 16 \\Rightarrow r = 4$। (শুদ্ধি নোট: প্রশ্নে বৃত্তটি $x$-অক্ষকে স্পর্শ করে বলা হলেও কেন্দ্র $(3, -5)$ ও ব্যাসার্ধ $4$ হওয়ায় এটি জ্যামিতিকভাবে $x$-অক্ষকে স্পর্শ করে না; তবে প্রদত্ত সমীকরণ থেকে ব্যাসার্ধ সরাসরি $4$।)"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q57",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "JU A 17-18 SET 1"
        },
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 - 6x - 8y - 75 = 0$ বৃত্তের ব্যাসার্ধ কত?",
          "options": [
            "$100$",
            "$\\sqrt{-50}$",
            "$10$",
            "$20$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$10$।",
            "steps": [
              "ব্যাসার্ধ $= \\sqrt{g^2 + f^2 - c} = \\sqrt{3^2 + 4^2 + 75} = \\sqrt{100} = 10$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q58",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "JU A 16-17 SET 3"
        },
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 = 0$ কিসের সমীকরণ?",
          "options": [
            "সরল রেখার",
            "বিন্দু বৃত্তের",
            "উপবৃত্তের",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "বিন্দু বৃত্তের।",
            "steps": [
              "এর কেন্দ্র $(0, 0)$ এবং ব্যাসার্ধ $0$, তাই এটি একটি বিন্দু বৃত্তের সমীকরণ।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q59",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "RU F 15-16"
        },
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 - 5x = 0$ ও $x^2 + y^2 + 3x = 0$ বৃত্তদ্বয়ের কেন্দ্রের দূরত্ব --",
          "options": [
            "$4$ units",
            "$1$ units",
            "$\\sqrt{34}$ units",
            "$2$ units"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$4$ units।",
            "steps": [
              "কেন্দ্রদ্বয় $C_1\\left(\\frac{5}{2}, 0\\right)$ ও $C_2\\left(-\\frac{3}{2}, 0\\right)$। এদের মধ্যবর্তী দূরত্ব $= \\left|\\frac{5}{2} - \\left(-\\frac{3}{2}\\right)\\right| = \\frac{8}{2} = 4$ units।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q60",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "DU A 05-06"
        },
        {
          "typeId": 30401,
          "prompt": "$x^2 + y^2 - 24x + 10y = 0$ বৃত্তের ব্যাসার্ধ-",
          "options": [
            "$7$",
            "$5$",
            "$13$",
            "$12$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
            "whyThisValue": "$13$।",
            "steps": [
              "$(x - 12)^2 + (y + 5)^2 = 144 + 25 = 169 = 13^2$, সুতরাং ব্যাসার্ধ $r = 13$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t1:q61",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সমীকরণ ও পোলার সমীকরণ সংক্রান্ত",
          "sourceTag": "CU A 18-19"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "ch04-circle:t2",
      "title": "বৃত্ত ও সরলরেখা মিশ্রণ",
      "questions": [
        {
          "typeId": 30402,
          "prompt": "বৃত্তের কেন্দ্রের সঞ্চারপথ নির্ণয় কর যেন তাদের জ্যা $5x + 2y = 16$ এর মধ্যবিন্দু $(2, 3)$ হয়।",
          "options": [
            "$2x - 5y = 11$",
            "$2x + 5y - 11 = 0$",
            "$2x + 5y + 11 = 0$",
            "$2x - 5y + 11 = 0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্ত ও সরলরেখা মিশ্রণ",
            "whyThisValue": "$2x - 5y + 11 = 0$।",
            "steps": [
              "কেন্দ্রের সঞ্চারপথ হলো $(2, 3)$ বিন্দুগামী এবং $5x + 2y = 16$ জ্যা-এর উপর লম্ব সরলরেখা। এর ঢাল $\\frac{2}{5}$। সমীকরণ: $y - 3 = \\frac{2}{5}(x - 2) \\Rightarrow 2x - 5y + 11 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t2:q1",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্ত ও সরলরেখা মিশ্রণ",
          "sourceTag": "BUP 25-26 (FST)"
        },
        {
          "typeId": 30402,
          "prompt": "$x^2 + y^2 = 100$ বৃত্ত দ্বারা $x + 7y - 50 = 0$ রেখার ছেদাংশের পরিমান-",
          "options": [
            "$\\sqrt{2}$",
            "$\\sqrt{10}$",
            "$10\\sqrt{2}$",
            "$10\\sqrt{7}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্ত ও সরলরেখা মিশ্রণ",
            "whyThisValue": "$10\\sqrt{2}$।",
            "steps": [
              "বৃত্তের কেন্দ্র $(0, 0)$, ব্যাসার্ধ $R = 10$। কেন্দ্র থেকে রেখার লম্ব দূরত্ব $p = \\frac{|-50|}{\\sqrt{1^2 + 7^2}} = \\frac{50}{5\\sqrt{2}} = 5\\sqrt{2}$। জ্যা-এর দৈর্ঘ্য $= 2\\sqrt{R^2 - p^2} = 2\\sqrt{100 - 50} = 10\\sqrt{2}$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t2:q2",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্ত ও সরলরেখা মিশ্রণ",
          "sourceTag": "KhU A 24-25"
        },
        {
          "typeId": 30402,
          "prompt": "$x^2 + y^2 + 2gx + 2fy + c = 0$ বৃত্তটি $x$-অক্ষকে ছেদ করে না, যখন—",
          "options": [
            "$g^2 > c$",
            "$g^2 < c$",
            "$f^2 > c$",
            "$f^2 < c$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্ত ও সরলরেখা মিশ্রণ",
            "whyThisValue": "$g^2 < c$।",
            "steps": [
              "$y = 0$ বসিয়ে পাই $x^2 + 2gx + c = 0$। বাস্তব মূল না থাকার শর্ত নিশ্চায়ক $D = 4(g^2 - c) < 0 \\Rightarrow g^2 < c$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t2:q3",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্ত ও সরলরেখা মিশ্রণ",
          "sourceTag": "JU 25-26 (A Unit-Set O)"
        },
        {
          "typeId": 30402,
          "prompt": "$x^2 + y^2 - 4x + 6y - 1 = 0$ বৃত্তের কেন্দ্রগামী এবং $x$ অক্ষের উপর লম্বরেখার সমীকরণ কোনটি?",
          "options": [
            "$y = 3$",
            "$x + 2 = 0$",
            "$y + 3 = 0$",
            "$x = 2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্ত ও সরলরেখা মিশ্রণ",
            "whyThisValue": "$x = 2$।",
            "steps": [
              "বৃত্তের কেন্দ্র $(2, -3)$। $(2, -3)$ বিন্দুগামী ও $x$-অক্ষের উপর লম্ব রেখার সমীকরণ $x = 2$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t2:q4",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্ত ও সরলরেখা মিশ্রণ",
          "sourceTag": "RU C 25-26 (Shift-2)"
        },
        {
          "typeId": 30402,
          "prompt": "যদি একটি বৃত্ত ও একটি বর্গের পরিসীমা একই হয়, তবে নিচের কোন তথ্যটি সঠিক?",
          "options": [
            "বর্গের ক্ষেত্রফল বৃহত্তর",
            "বৃত্ত ও বর্গের ক্ষেত্রফল সমান",
            "বৃত্তের ক্ষেত্রফল বর্গের ক্ষেত্রফলের চেয়ে বড়",
            "বৃত্তের ক্ষেত্রফল বৃহত্তর"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্ত ও সরলরেখা মিশ্রণ",
            "whyThisValue": "বৃত্তের ক্ষেত্রফল বর্গের ক্ষেত্রফলের চেয়ে বড়।",
            "steps": [
              "$2\\pi r = 4a \\Rightarrow a = \\frac{\\pi r}{2}$। ক্ষেত্রফলের অনুপাত $\\frac{\\pi r^2}{a^2} = \\frac{4}{\\pi} > 1$, সুতরাং বৃত্তের ক্ষেত্রফল বর্গের ক্ষেত্রফলের চেয়ে বড়। (শুদ্ধি নোট: অপশন গ ও ঘ অর্থগতভাবে সমার্থক।)"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t2:q5",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্ত ও সরলরেখা মিশ্রণ",
          "sourceTag": "CU A 24-25"
        },
        {
          "typeId": 30402,
          "prompt": "$(4, 3)$ কেন্দ্র ও $7$ ব্যাসার্ধ বিশিষ্ট বৃত্তটির পরিধির উপর কোন বিন্দুটি অবস্থিত?",
          "options": [
            "$(3, 3)$",
            "$(4, -4)$",
            "$(3, 4)$",
            "$(3, -4)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্ত ও সরলরেখা মিশ্রণ",
            "whyThisValue": "$(4, -4)$।",
            "steps": [
              "বৃত্তের সমীকরণ $(x - 4)^2 + (y - 3)^2 = 49$। $(4, -4)$ বসিয়ে পাই $0^2 + (-7)^2 = 49$, যা সমীকরণটিকে সিদ্ধ করে।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t2:q6",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্ত ও সরলরেখা মিশ্রণ",
          "sourceTag": "CU A 24-25"
        },
        {
          "typeId": 30402,
          "prompt": "মূলবিন্দু এবং $x^2 + y^2 - 2x - 4y - 4 = 0$ বৃত্ত ও $2x + 3y + 1 = 0$ রেখার ছেদ বিন্দু দিয়ে অতিক্রম করা বৃত্তের সমীকরণ কোনটি?",
          "options": [
            "$x^2 + y^2 + 3x + 4y = 0$",
            "$x^2 + y^2 + 6x + 8y = 0$",
            "$x^2 + y^2 - 3x - 3y = 0$",
            "$x^2 + y^2 - 6x - 6y = 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্ত ও সরলরেখা মিশ্রণ",
            "whyThisValue": "$x^2 + y^2 + 6x + 8y = 0$।",
            "steps": [
              "ছেদবিন্দুগামী বৃত্ত: $(x^2 + y^2 - 2x - 4y - 4) + k(2x + 3y + 1) = 0$। মূলবিন্দুগামী হওয়ায় $-4 + k = 0 \\Rightarrow k = 4$। মান বসিয়ে পাই $x^2 + y^2 + 6x + 8y = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t2:q7",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্ত ও সরলরেখা মিশ্রণ",
          "sourceTag": "JU A 23-24 SET-I"
        },
        {
          "typeId": 30402,
          "prompt": "$x = 3y + 10$ রেখাটি $x^2 + y^2 = 20$ বৃত্তকে $A$ এবং $B$ বিন্দুতে ছেদ করে। $A$ এবং $B$ এর স্থানাংক কত?",
          "options": [
            "$(2, -4)$ এবং $(4, -2)$",
            "$(-2, -4)$ এবং $(4, -2)$",
            "$(-2, -4)$ এবং $(4, 2)$",
            "$(-2, -4)$ এবং $(-4, -2)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্ত ও সরলরেখা মিশ্রণ",
            "whyThisValue": "$(-2, -4)$ এবং $(4, -2)$।",
            "steps": [
              "$(3y + 10)^2 + y^2 = 20 \\Rightarrow 10y^2 + 60y + 80 = 0 \\Rightarrow (y + 2)(y + 4) = 0 \\Rightarrow y = -2, -4$। অনুরূপ $x = 4, -2$। সুতরাং ছেদবিন্দুদ্বয় $(-2, -4)$ ও $(4, -2)$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t2:q8",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্ত ও সরলরেখা মিশ্রণ",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 30402,
          "prompt": "কেন্দ্র $(2, 3)$ ও $6$ একক ব্যাস বিশিষ্ট বৃত্তটি দ্বারা $X$-অক্ষের খন্ডিত অংশের দৈর্ঘ্য হবে-",
          "options": [
            "$0$",
            "$4$",
            "$2\\sqrt{10}$",
            "$4 + 2\\sqrt{10}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্ত ও সরলরেখা মিশ্রণ",
            "whyThisValue": "$0$।",
            "steps": [
              "ব্যাসার্ধ $r = \\frac{6}{2} = 3$, যা কেন্দ্রের কোটির সমান হওয়ায় বৃত্তটি $X$-অক্ষকে স্পর্শ করে। তাই $X$-অক্ষের খণ্ডিত অংশের দৈর্ঘ্য $= 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t2:q9",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্ত ও সরলরেখা মিশ্রণ",
          "sourceTag": "JU A 23-24 SET-Q"
        },
        {
          "typeId": 30402,
          "prompt": "$x^2 + y^2 = 1$ বৃত্তে $x + y - 1 = 0$ সরলরেখা দ্বারা খন্ডিত জ্যাকে ব্যাস ধরে অংকিত বৃত্তের সমীকরণ কোনটি?",
          "options": [
            "$x^2 + y^2 - x\\left(\\frac{1}{\\sqrt{2}} + \\frac{1}{2}\\right) - y\\left(\\frac{1}{\\sqrt{2}} + \\frac{1}{2}\\right) + \\frac{1}{\\sqrt{2}} = 0$",
            "$x^2 + y^2 - x\\left(\\frac{1}{\\sqrt{2}} + \\frac{1}{2}\\right) - y\\left(\\frac{1}{\\sqrt{2}} + \\frac{1}{2}\\right) - \\frac{1}{\\sqrt{2}} = 0$",
            "$x^2 + y^2 - x - y = 0$",
            "$x^2 + y^2 + x + y + 1 = 0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্ত ও সরলরেখা মিশ্রণ",
            "whyThisValue": "$x^2 + y^2 - x - y = 0$।",
            "steps": [
              "ছেদবিন্দুদ্বয় $(0, 1)$ ও $(1, 0)$। এদের ব্যাস ধরে বৃত্তের সমীকরণ: $(x - 0)(x - 1) + (y - 1)(y - 0) = 0 \\Rightarrow x^2 + y^2 - x - y = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t2:q10",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্ত ও সরলরেখা মিশ্রণ",
          "sourceTag": "RU C 20-21 (SET 2)"
        },
        {
          "typeId": 30402,
          "prompt": "একটি বৃত্তকে একটি সরলরেখা সর্বোচ্চ দুইটি ভাগে ভাগ করতে পারে। অনুরূপভাবে একটি বৃত্তকে দুইটি সরলরেখা সর্বোচ্চ চারটি এবং তিনটি সরলরেখা সর্বোচ্চ সাতটি ভাগে ভাগ করতে পারে। তাহলে একটি বৃত্তকে চারটি সরলরেখা সর্বোচ্চ কতটি ভাগে ভাগ করতে পারবে?",
          "options": [
            "$9$",
            "$11$",
            "$14$",
            "$15$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্ত ও সরলরেখা মিশ্রণ",
            "whyThisValue": "$11$।",
            "steps": [
              "$n$ টি সরলরেখা দ্বারা সর্বোচ্চ ভাগের সংখ্যা $N = \\frac{n(n+1)}{2} + 1$। $n = 4$ বসিয়ে পাই $N = \\frac{4 \\times 5}{2} + 1 = 11$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t2:q11",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্ত ও সরলরেখা মিশ্রণ",
          "sourceTag": "RU H 17-18"
        },
        {
          "typeId": 30402,
          "prompt": "$y - 3x = 0$ রেখাটি $x^2 + y^2 = 10$ বৃত্তকে-",
          "options": [
            "ছেদ করে",
            "বৃত্তের কেন্দ্র দিয়ে যায় না",
            "স্পর্শ করে",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্ত ও সরলরেখা মিশ্রণ",
            "whyThisValue": "ছেদ করে।",
            "steps": [
              "$y = 3x$ বসিয়ে পাই $10x^2 = 10 \\Rightarrow x = \\pm 1, y = \\pm 3$। রেখাটি বৃত্তকে $(1, 3)$ ও $(-1, -3)$ দুটি বিন্দুতে ছেদ করে।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t2:q12",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্ত ও সরলরেখা মিশ্রণ",
          "sourceTag": "RU H 15-16"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "ch04-circle:t3",
      "title": "বৃত্তের সাপেক্ষে বিন্দুর অবস্থান",
      "questions": [
        {
          "typeId": 30403,
          "prompt": "$(4, -3)$ বিন্দু হতে $x^2 + y^2 - 8x - 6y + 9 = 0$ বৃত্তের উপরিস্থিত বিন্দুর সর্বনিম্ন দূরত্ব কত?",
          "options": [
            "$1$",
            "$3$",
            "$4$",
            "$2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সাপেক্ষে বিন্দুর অবস্থান",
            "whyThisValue": "$2$।",
            "steps": [
              "বৃত্তের কেন্দ্র $C(4, 3)$ এবং ব্যাসার্ধ $r = \\sqrt{4^2 + 3^2 - 9} = 4$। $A(4, -3)$ থেকে কেন্দ্রের দূরত্ব $d = \\sqrt{(4 - 4)^2 + (3 + 3)^2} = 6$। যেহেতু $d > r$, তাই সর্বনিম্ন দূরত্ব $= d - r = 6 - 4 = 2$ একক।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t3:q1",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সাপেক্ষে বিন্দুর অবস্থান",
          "sourceTag": "DU A 25-26"
        },
        {
          "typeId": 30403,
          "prompt": "নিচের কোন বিন্দুটি $x^2 + y^2 - 2x - 4y + 4 = 0$ বৃত্তের উপর অবস্থিত?",
          "options": [
            "$(0, 0)$",
            "$(1, 2)$",
            "$(1, 1)$",
            "$(-1, 1)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্তের সাপেক্ষে বিন্দুর অবস্থান",
            "whyThisValue": "$(1, 1)$।",
            "steps": [
              "$(1, 1)$ বসিয়ে পাই $1^2 + 1^2 - 2(1) - 4(1) + 4 = 0$, তাই $(1, 1)$ বিন্দুটি বৃত্তের উপর অবস্থিত।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t3:q2",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সাপেক্ষে বিন্দুর অবস্থান",
          "sourceTag": "JU A 24-25 SET-2"
        },
        {
          "typeId": 30403,
          "prompt": "$(3, -4)$ বিন্দুটি $3(x^2 + y^2) = 25x$ বৃত্তের কোথায় অবস্থিত-",
          "options": [
            "কেন্দ্রে",
            "ভিতরে",
            "বাহিরে",
            "উপরে"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সাপেক্ষে বিন্দুর অবস্থান",
            "whyThisValue": "উপরে।",
            "steps": [
              "$(3, -4)$ বসিয়ে পাই $3(3^2 + (-4)^2) - 25(3) = 3(25) - 75 = 0$, তাই বিন্দুটি বৃত্তের উপরে অবস্থিত।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t3:q3",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সাপেক্ষে বিন্দুর অবস্থান",
          "sourceTag": "RCC 23"
        },
        {
          "typeId": 30403,
          "prompt": "$x^2 + y^2 - 6x + 4y - 12 = 0$ হলে নিচের কোন বিন্দুটি বৃত্তের বাহিরে অবস্থিত?",
          "options": [
            "$(-1, 1)$",
            "$(-2, 2)$",
            "$(3, 3)$",
            "$(7, -5)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্তের সাপেক্ষে বিন্দুর অবস্থান",
            "whyThisValue": "$(-2, 2)$।",
            "steps": [
              "$(-2, 2)$ বসিয়ে পাই $(-2)^2 + 2^2 - 6(-2) + 4(2) - 12 = 4 + 4 + 12 + 8 - 12 = 16 > 0$, তাই $(-2, 2)$ বৃত্তের বাইরে অবস্থিত।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t3:q4",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সাপেক্ষে বিন্দুর অবস্থান",
          "sourceTag": "JU A 24-25 [Set : 6]"
        },
        {
          "typeId": 30403,
          "prompt": "$(4, 3)$ কেন্দ্রবিশিষ্ট বৃত্তের ব্যাসের এক প্রান্তের স্থানাঙ্ক $(3, 1)$ হলে অপর প্রান্তের স্থানাঙ্ক কোনটি?",
          "options": [
            "$(4, 0)$",
            "$(5, -5)$",
            "$(4, 7)$",
            "$(5, 5)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সাপেক্ষে বিন্দুর অবস্থান",
            "whyThisValue": "$(5, 5)$।",
            "steps": [
              "ধরি অপর প্রান্ত $(x, y)$। তাহলে $\\frac{3 + x}{2} = 4 \\Rightarrow x = 5$ এবং $\\frac{1 + y}{2} = 3 \\Rightarrow y = 5$। সুতরাং অপর প্রান্ত $(5, 5)$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t3:q5",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সাপেক্ষে বিন্দুর অবস্থান",
          "sourceTag": "GST A 21-22"
        },
        {
          "typeId": 30403,
          "prompt": "কোন শর্তসাপেক্ষে $(-1, 2)$ বিন্দুটি $x^2 + y^2 - 2x + 2y + c = 0$ বৃত্তের ভেতর অবস্থিত?",
          "options": [
            "$c = 11$",
            "$c = 0$",
            "$c = -11$",
            "$c < -11$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সাপেক্ষে বিন্দুর অবস্থান",
            "whyThisValue": "$c < -11$।",
            "steps": [
              "ভেতরে থাকার শর্ত: $(-1)^2 + 2^2 - 2(-1) + 2(2) + c < 0 \\Rightarrow 1 + 4 + 2 + 4 + c < 0 \\Rightarrow c < -11$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t3:q6",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সাপেক্ষে বিন্দুর অবস্থান",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 30403,
          "prompt": "$(3, 5)$ বিন্দুটি $x^2 + y^2 = 9$ বৃত্তের কোথায় অবস্থিত?",
          "options": [
            "ভিতরে",
            "উপরে",
            "কেন্দ্রে",
            "বাহিরে"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তের সাপেক্ষে বিন্দুর অবস্থান",
            "whyThisValue": "বাহিরে।",
            "steps": [
              "$3^2 + 5^2 - 9 = 25 > 0$, তাই বিন্দুটি বৃত্তের বাহিরে অবস্থিত।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t3:q7",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সাপেক্ষে বিন্দুর অবস্থান",
          "sourceTag": "RU H 11-12"
        },
        {
          "typeId": 30403,
          "prompt": "$(0, 9)$ বিন্দুটি, $(1, -4)$ কেন্দ্র ও $6$ ব্যাসার্ধ বিশিষ্ট বৃত্তের-",
          "options": [
            "অন্তঃস্থ",
            "বহিঃস্থ",
            "উপরিস্থ",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্তের সাপেক্ষে বিন্দুর অবস্থান",
            "whyThisValue": "বহিঃস্থ।",
            "steps": [
              "বৃত্তের সমীকরণ $(x - 1)^2 + (y + 4)^2 = 36$। $(0, 9)$ বসিয়ে পাই $(-1)^2 + 13^2 = 170 > 36$, তাই বিন্দুটি বৃত্তের বহিঃস্থ।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t3:q8",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তের সাপেক্ষে বিন্দুর অবস্থান",
          "sourceTag": "JU A 11-12 SET 1, JU A 11-12 SET 4"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "ch04-circle:t4",
      "title": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
      "questions": [
        {
          "typeId": 30404,
          "prompt": "$x^2 + y^2 - 6x - 10y + 21 = 0$ বৃত্তের উপর $(1, 2)$ বিন্দুতে অঙ্কিত স্পর্শকের সমীকরণ কোনটি?",
          "options": [
            "$2x + 3y - 8 = 0$",
            "$2x + 3y + 8 = 0$",
            "$2x + y - 8 = 0$",
            "$x + 3y - 8 = 0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$2x + 3y - 8 = 0$।",
            "steps": [
              "এখানে $g = -3, f = -5, c = 21$। $(1, 2)$ বিন্দুতে স্পর্শক: $x(1) + y(2) - 3(x + 1) - 5(y + 2) + 21 = 0 \\Rightarrow -2x - 3y + 8 = 0 \\Rightarrow 2x + 3y - 8 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q1",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "BUP 25-26 (FST)"
        },
        {
          "typeId": 30404,
          "prompt": "$3x + 4y = k$ রেখাটি $x^2 + y^2 = 10x$ বৃত্তকে স্পর্শ করলে $k$ এর মান হবে-",
          "options": [
            "$40, -10$",
            "$40, 10$",
            "$-40, 11$",
            "$25, -6$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$40, -10$।",
            "steps": [
              "বৃত্তটির কেন্দ্র $(5, 0)$ ও ব্যাসার্ধ $5$। স্পর্শ করার শর্তে $\\frac{|3(5) + 4(0) - k|}{\\sqrt{3^2 + 4^2}} = 5 \\Rightarrow |15 - k| = 25 \\Rightarrow k = 40$ অথবা $-10$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q2",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "GST A 25-26"
        },
        {
          "typeId": 30404,
          "prompt": "যদি $y = mx$ রেখাটি $x^2 + y^2 - 20y + 90 = 0$ বৃত্তকে ছেদ না করার শর্ত কোনটি?",
          "options": [
            "$|m| > 3$",
            "$|m| < 3$",
            "$|m| > \\sqrt{10}$",
            "$|m| = 3$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$|m| < 3$।",
            "steps": [
              "বৃত্তের কেন্দ্র $(0, 10)$ ও ব্যাসার্ধ $\\sqrt{10}$। ছেদ না করার শর্তে লম্ব দূরত্ব $> r$, অর্থাৎ $\\frac{|-10|}{\\sqrt{m^2 + 1}} > \\sqrt{10} \\Rightarrow \\frac{100}{m^2 + 1} > 10 \\Rightarrow m^2 < 9 \\Rightarrow |m| < 3$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q3",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "RU C 25-26 (Shift-1)"
        },
        {
          "typeId": 30404,
          "prompt": "$x^2 + y^2 - 6y + 5 = 0$ বৃত্তে $x = 2$ সরলরেখাটি একটি-",
          "options": [
            "ব্যাসার্ধ",
            "ব্যাস",
            "জ্যা",
            "স্পর্শক"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "স্পর্শক।",
            "steps": [
              "বৃত্তটির কেন্দ্র $(0, 3)$ ও ব্যাসার্ধ $r = \\sqrt{3^2 - 5} = 2$। কেন্দ্র থেকে $x = 2$ রেখার লম্ব দূরত্ব $|2 - 0| = 2 = r$, তাই রেখাটি বৃত্তের একটি স্পর্শক।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q4",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "CU A 25-26"
        },
        {
          "typeId": 30404,
          "prompt": "$x^2 + y^2 - 4x - 8y + c = 0$ বৃত্তটি $x$ অক্ষকে স্পর্শ করলে $c$-এর মান কত?",
          "options": [
            "$-4$",
            "$-2$",
            "$2$",
            "$4$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$4$।",
            "steps": [
              "এখানে $g = -2$। $x$-অক্ষকে স্পর্শ করার শর্তে $c = g^2 = (-2)^2 = 4$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q5",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "BUP FST 24-25"
        },
        {
          "typeId": 30404,
          "prompt": "দুটি বৃত্ত বহিস্থভাবে স্পর্শ করলে স্পর্শকের সংখ্যা-",
          "options": [
            "$1$",
            "$2$",
            "$3$",
            "$4$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$3$।",
            "steps": [
              "দুটি বৃত্ত বহিঃস্থভাবে স্পর্শ করলে মোট $3$টি সাধারণ স্পর্শক আঁকা যায় ($2$টি সরল ও $1$টি তির্যক)।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q6",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "BUP FST 24-25"
        },
        {
          "typeId": 30404,
          "prompt": "$b$ এর কোন মানের জন্য $3x + by - 1 = 0$ রেখাটি $x^2 + y^2 - 8x - 2y + 4 = 0$ বৃত্তকে স্পর্শ করে?",
          "options": [
            "$-2$",
            "$2$",
            "$3$",
            "$4$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$2$।",
            "steps": [
              "কেন্দ্র $(4, 1)$, ব্যাসার্ধ $\\sqrt{13}$। $\\frac{|11 + b|}{\\sqrt{9 + b^2}} = \\sqrt{13} \\Rightarrow 6b^2 - 11b - 2 = 0 \\Rightarrow b = 2$ অথবা $-\\frac{1}{6}$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q7",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "RU C 25-26 (Shift-2)"
        },
        {
          "typeId": 30404,
          "prompt": "$x^2 + y^2 - 4x - 6y + c = 0$ বৃত্তটি $x$-অক্ষকে স্পর্শ করলে $c$ এর মান-",
          "options": [
            "$2$",
            "$4$",
            "$1$",
            "$-2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$4$।",
            "steps": [
              "এখানে $g = -2$। $x$-অক্ষকে স্পর্শ করার শর্ত $c = g^2 = (-2)^2 = 4$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q8",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "Jnu A 24-25(Shift-1)"
        },
        {
          "typeId": 30404,
          "prompt": "$4x - 3y - 8 = 0$ রেখাটি $x^2 + y^2 - 2x - 4y - c = 0$ বৃত্তকে স্পর্শ করলে $c$ এর মান কত?",
          "options": [
            "$4$",
            "$1$",
            "$2$",
            "$-1$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$-1$।",
            "steps": [
              "বৃত্তের কেন্দ্র $(1, 2)$ ও ব্যাসার্ধ $\\sqrt{5 + c}$। কেন্দ্র থেকে রেখার লম্ব দূরত্ব $= \\frac{|4(1) - 3(2) - 8|}{5} = \\frac{10}{5} = 2$। সুতরাং $\\sqrt{5 + c} = 2 \\Rightarrow 5 + c = 4 \\Rightarrow c = -1$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q9",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "RU C 25-26 (Shift-2)"
        },
        {
          "typeId": 30404,
          "prompt": "যদি $x^2 + y^2 - 4x - 6y + c = 0$ বৃত্তটি $x$ অক্ষকে স্পর্শ করে, তবে $c$ এর মান",
          "options": [
            "$3$",
            "$4$",
            "$5$",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$4$।",
            "steps": [
              "$c = g^2 = (-2)^2 = 4$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q10",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "GST A 24-25"
        },
        {
          "typeId": 30404,
          "prompt": "$x^2 + y^2 - 4x + 6y - 36 = 0$ এবং $x^2 + y^2 - 5x + 8y - 43 = 0$ এর সাধারণ জ্যা-",
          "options": [
            "$x - 2y + 14 = 0$",
            "$x - 2y + 7 = 0$",
            "$x + 2y + 7 = 0$",
            "$x - 2y - 7 = 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$x - 2y + 7 = 0$।",
            "steps": [
              "সাধারণ জ্যা $S_1 - S_2 = 0 \\Rightarrow (-4x + 6y - 36) - (-5x + 8y - 43) = 0 \\Rightarrow x - 2y + 7 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q11",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "GST A 24-25"
        },
        {
          "typeId": 30404,
          "prompt": "$x^2 + y^2 - 8x - 4y + c = 0$ বৃত্তটি $x$ অক্ষকে স্পর্শ করলে $c$ এর মান কত?",
          "options": [
            "$16$",
            "$20$",
            "$15$",
            "$10$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$16$।",
            "steps": [
              "এখানে $g = -4$। $x$-অক্ষকে স্পর্শ করার শর্তে $c = g^2 = (-4)^2 = 16$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q12",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU 25-26 (A Unit-Set J)"
        },
        {
          "typeId": 30404,
          "prompt": "একটি রিকশার সামনের চাকার সমীকরণ $x^2 + y^2 - 2x - 1 = 0$ হলে, রিকশাটির চাকার একটি স্পর্শকের সমীকরণ কী হবে?",
          "options": [
            "$x - y - 1 = 0$",
            "$-x - y + 1 = 0$",
            "$x + y + 1 = 0$",
            "$x + y - 1 = 0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$x + y + 1 = 0$।",
            "steps": [
              "বৃত্তের কেন্দ্র $(1, 0)$ ও ব্যাসার্ধ $\\sqrt{2}$। কেন্দ্র $(1, 0)$ হতে অপশন (গ) $x + y + 1 = 0$ এর লম্ব দূরত্ব $= \\frac{|1 + 0 + 1|}{\\sqrt{1^2 + 1^2}} = \\sqrt{2} = r$, তাই এটিই স্পর্শক।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q13",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "KhU A 18-19"
        },
        {
          "typeId": 30404,
          "prompt": "যদি $x^2 + y^2 = 9$ বৃত্তের স্পর্শক $x$-অক্ষের সাথে $45^\\circ$ কোণ উৎপন্ন করে, তাহলে উক্ত স্পর্শকের সমীকরণ কোনটি?",
          "options": [
            "$x + y + 3\\sqrt{2} = 0$",
            "$x - y + 3\\sqrt{2} = 0$",
            "$x + 2 \\pm 2\\sqrt{3} = 0$",
            "$x - y + 2\\sqrt{3} = 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$x - y + 3\\sqrt{2} = 0$।",
            "steps": [
              "ঢাল $m = \\tan 45^\\circ = 1$। স্পর্শক: $y = x \\pm 3\\sqrt{1 + 1^2} \\Rightarrow x - y \\pm 3\\sqrt{2} = 0$। অপশন অনুযায়ী $x - y + 3\\sqrt{2} = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q14",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "GST A 23-24"
        },
        {
          "typeId": 30404,
          "prompt": "$(1, -2)$ কেন্দ্রবিশিষ্ট বৃত্তটি $y$ অক্ষকে স্পর্শ করলে, বৃত্তটির ব্যাসার্ধ কত একক?",
          "options": [
            "$1$",
            "$2$",
            "$\\sqrt{5}$",
            "$5$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$1$।",
            "steps": [
              "$y$-অক্ষকে স্পর্শ করায় ব্যাসার্ধ = $|$কেন্দ্রের ভুজ$|$ $= |1| = 1$ একক।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q15",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU A 24-25 [Set : 4]"
        },
        {
          "typeId": 30404,
          "prompt": "$(4, 5)$ বিন্দু হতে $x^2 + y^2 + 2x + 4y + 1 = 0$ বৃত্তে অংকিত স্পর্শকের সমীকরণ কোনটি?",
          "options": [
            "$7x - 5y + 15 = 0$",
            "$7x + 5y - 15 = 0$",
            "$5x + 7y + 15 = 0$",
            "$5x + 7y - 15 = 0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$5x + 7y + 15 = 0$।",
            "steps": [
              "$T = 0$ সূত্রে $(4, 5)$ বসিয়ে পাই $4x + 5y + (x + 4) + 2(y + 5) + 1 = 0 \\Rightarrow 5x + 7y + 15 = 0$। (শুদ্ধি নোট: $(4, 5)$ বিন্দুটি বৃত্তের বাইরে অবস্থিত হওয়ায় $T = 0$ দ্বারা প্রাপ্ত $5x + 7y + 15 = 0$ রেখাটি প্রকৃতপক্ষে স্পর্শজ্যা (chord of contact), স্পর্শক নয়।)"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q16",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 30404,
          "prompt": "$3x + ky - 1 = 0$ রেখাটি $x^2 + y^2 - 8x - 2y + 4 = 0$ বৃত্তকে স্পর্শ করে, $k$-এর মান কোনটি?",
          "options": [
            "$2, \\frac{1}{6}$",
            "$-2, \\frac{1}{6}$",
            "$2, -\\frac{1}{6}$",
            "$-2, -\\frac{1}{6}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$2, -\\frac{1}{6}$।",
            "steps": [
              "বৃত্তের কেন্দ্র $(4, 1)$ ও ব্যাসার্ধ $\\sqrt{13}$। $\\frac{|12 + k - 1|}{\\sqrt{9 + k^2}} = \\sqrt{13} \\Rightarrow 6k^2 - 11k - 2 = 0 \\Rightarrow k = 2, -\\frac{1}{6}$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q17",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU A 24-25 [SET:6]"
        },
        {
          "typeId": 30404,
          "prompt": "$(2, -3)$ কেন্দ্রবিশিষ্ট বৃত্তটি $4x + 3y + 6 = 0$ রেখাকে স্পর্শ করলে বৃত্তটির সমীকরণ কোনটি?",
          "options": [
            "$x^2 + y^2 - 6x + 4y + 12 = 0$",
            "$x^2 + y^2 - 4x + 6y + 12 = 0$",
            "$x^2 + y^2 - 6x + 4y - 12 = 0$",
            "$x^2 + y^2 - 4x + 6y - 12 = 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$x^2 + y^2 - 4x + 6y + 12 = 0$।",
            "steps": [
              "ব্যাসার্ধ $r = \\frac{|4(2) + 3(-3) + 6|}{\\sqrt{4^2 + 3^2}} = \\frac{5}{5} = 1$। সমীকরণ: $(x - 2)^2 + (y + 3)^2 = 1^2 \\Rightarrow x^2 + y^2 - 4x + 6y + 12 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q18",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 30404,
          "prompt": "$x^2 + y^2 = 144$ বৃত্তের জ্যা এর সমীকরণ যার মধ্য বিন্দু $(4, -6)$ বিন্দুতে অবস্থিত-",
          "options": [
            "$2x - 3y = 26$",
            "$2x + 3y = 5$",
            "$3x - 2y = 26$",
            "$3x + 2y = 5$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$2x - 3y = 26$।",
            "steps": [
              "$T = S_1$ সূত্রানুসারে $4x - 6y - 144 = 4^2 + (-6)^2 - 144 \\Rightarrow 4x - 6y = 52 \\Rightarrow 2x - 3y = 26$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q19",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "IU D 18-19"
        },
        {
          "typeId": 30404,
          "prompt": "$(x - 3)^2 + (y - 2)^2 = 25$ বৃত্তের একটি জ্যা কেন্দ্রে $\\frac{\\pi}{2}$ কোণ তৈরি করে। জ্যাটির দৈর্ঘ্য কত একক?",
          "options": [
            "$5\\sqrt{3}$",
            "$\\frac{5\\sqrt{3}}{2}$",
            "$5\\sqrt{2}$",
            "$7\\sqrt{3}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$5\\sqrt{2}$।",
            "steps": [
              "ব্যাসার্ধ $r = 5$ এবং কেন্দ্রস্থ কোণ $90^\\circ$ হওয়ায় জ্যা-এর দৈর্ঘ্য $= \\sqrt{5^2 + 5^2} = 5\\sqrt{2}$ একক।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q20",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "GST A 22-23"
        },
        {
          "typeId": 30404,
          "prompt": "$x^2 + y^2 - 4x - 6y - 7 = 0$ বৃত্তের $(-2, 1)$ বিন্দুতে স্পর্শকের সমীকরণ-",
          "options": [
            "$x + 2y + 3 = 0$",
            "$2x - 2y + 3 = 0$",
            "$x - 2y + 3 = 0$",
            "$2x + y + 3 = 0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$2x + y + 3 = 0$।",
            "steps": [
              "$(-2, 1)$ বিন্দুতে স্পর্শক: $x(-2) + y(1) - 2(x - 2) - 3(y + 1) - 7 = 0 \\Rightarrow -4x - 2y - 6 = 0 \\Rightarrow 2x + y + 3 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q21",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU A 24-25 SET-7"
        },
        {
          "typeId": 30404,
          "prompt": "$x^2 + y^2 - 8x - 12y + p = 0$ বৃত্তটি $x$-অক্ষকে স্পর্শ করলে $p$ এর মান কোনটি?",
          "options": [
            "$16$",
            "$-18$",
            "$-16$",
            "$18$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$16$।",
            "steps": [
              "$x$-অক্ষকে স্পর্শ করার শর্তে $p = g^2 = (-4)^2 = 16$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q22",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 30404,
          "prompt": "$x^2 + y^2 = p^2$ এবং $x^2 + y^2 - 8y - 9 = 0$ বৃত্ত দুইটি পরস্পরকে অন্তঃস্থভাবে স্পর্শ করলে $p$ এর মান কোনটি?",
          "options": [
            "$10$",
            "$1$",
            "$4$",
            "$6$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$1$।",
            "steps": [
              "প্রথম বৃত্তের কেন্দ্র $C_1(0, 0)$, ব্যাসার্ধ $r_1 = |p|$; দ্বিতীয় বৃত্তের কেন্দ্র $C_2(0, 4)$, ব্যাসার্ধ $r_2 = \\sqrt{16 + 9} = 5$। অন্তঃস্থভাবে স্পর্শ করার শর্তে $C_1 C_2 = |r_1 - r_2| \\Rightarrow 4 = ||p| - 5| \\Rightarrow p = \\pm 9$ অথবা $\\pm 1$। (শুদ্ধি নোট: $r_1 = |p|$ হওয়ায় সাধারণভাবে $p = \\pm 1, \\pm 9$; অপশন অনুযায়ী $p = 1$ সঠিক।)"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q23",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 30404,
          "prompt": "$x^2 + y^2 - 4x + 6y - 36 = 0$ এবং $x^2 + y^2 - 5x + 8y - 43 = 0$ এর সাধারণ জ্যা কোনটি?",
          "options": [
            "$x - 2y + 14 = 0$",
            "$x - 2y + 7 = 0$",
            "$x + 2y + 14 = 0$",
            "$x - 2y - 7 = 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$x - 2y + 7 = 0$।",
            "steps": [
              "$S_1 - S_2 = 0 \\Rightarrow (-4x + 6y - 36) - (-5x + 8y - 43) = 0 \\Rightarrow x - 2y + 7 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q24",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU A 24-25 SET-10"
        },
        {
          "typeId": 30404,
          "prompt": "$k$-এর কোন মানের জন্য $x^2 + y^2 + kx + 2y + 25 = 0$ বৃত্তটি $x$-অক্ষকে স্পর্শ করে?",
          "options": [
            "$5$",
            "$\\pm 5$",
            "$10$",
            "$\\pm 10$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$\\pm 10$।",
            "steps": [
              "$x$-অক্ষকে স্পর্শ করার শর্তে $c = g^2 \\Rightarrow 25 = \\left(\\frac{k}{2}\\right)^2 \\Rightarrow k^2 = 100 \\Rightarrow k = \\pm 10$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q25",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU A 24-25 SET-10"
        },
        {
          "typeId": 30404,
          "prompt": "$3x + 4y = k$ রেখাটি $x^2 + y^2 = 10x$ বৃত্তকে স্পর্শ করলে '$k$' এর মান কোনটি?",
          "options": [
            "$40, -10$",
            "$40, 10$",
            "$-40, 11$",
            "$25, -6$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$40, -10$।",
            "steps": [
              "বৃত্তের কেন্দ্র $(5, 0)$ ও ব্যাসার্ধ $5$। স্পর্শক হওয়ার শর্তে $\\frac{|3(5) + 4(0) - k|}{5} = 5 \\Rightarrow |15 - k| = 25 \\Rightarrow k = 40$ অথবা $-10$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q26",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত"
        },
        {
          "typeId": 30404,
          "prompt": "$c$-এর মান কত হলে, $y = 3x + c$ রেখাটি $x^2 + y^2 = 10$ বৃত্তকে স্পর্শ করবে?",
          "options": [
            "$9$",
            "$10$",
            "$18$",
            "$20$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$10$।",
            "steps": [
              "স্পর্শ করার শর্তে $c^2 = r^2(1 + m^2) = 10(1 + 9) = 100 \\Rightarrow c = \\pm 10$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q27",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU A 2024-25 Set 13"
        },
        {
          "typeId": 30404,
          "prompt": "$x^2 + y^2 - 4x - 6y + c = 0$ বৃত্তটি $x$-অক্ষকে স্পর্শ করে, $c$-এর মান কত?",
          "options": [
            "$7$",
            "$4$",
            "$5$",
            "$9$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$4$।",
            "steps": [
              "$x$-অক্ষকে স্পর্শ করার শর্তে $c = g^2 = (-2)^2 = 4$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q28",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU A 2024-25 Set 13"
        },
        {
          "typeId": 30404,
          "prompt": "$x^2 + y^2 = 9$ বৃত্তের স্পর্শক $x$-অক্ষের সাথে $45^\\circ$ কোণ উৎপন্ন করে, স্পর্শকের সমীকরণ কোনটি?",
          "options": [
            "$x + y \\pm 3\\sqrt{2} = 0$",
            "$x - y \\pm 3\\sqrt{2} = 0$",
            "$x + y \\pm 2\\sqrt{3} = 0$",
            "$x - y \\pm 2\\sqrt{3} = 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$x - y \\pm 3\\sqrt{2} = 0$।",
            "steps": [
              "ঢাল $m = \\tan 45^\\circ = 1$ এবং ব্যাসার্ধ $r = 3$। স্পর্শক: $y = x \\pm 3\\sqrt{1 + 1^2} \\Rightarrow x - y \\pm 3\\sqrt{2} = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q29",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 30404,
          "prompt": "$6x - y + k = 0$ রেখাটি $y^2 = 12x$ পরাবৃত্তের স্পর্শক হলে, $k$-এর মান কত?",
          "options": [
            "$\\frac{1}{2}$",
            "$3$",
            "$6$",
            "$2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$\\frac{1}{2}$।",
            "steps": [
              "$y = 6x + k$ ($m = 6, c = k$) এবং $y^2 = 12x$ ($a = 3$)। স্পর্শক হওয়ার শর্তে $c = \\frac{a}{m} \\Rightarrow k = \\frac{3}{6} = \\frac{1}{2}$। (শুদ্ধি নোট: এটি কণিক/পরাবৃত্ত অধ্যায়ের প্রশ্ন, বৃত্ত অধ্যায়ে অফ-টপিক হিসেবে চর্চায় যুক্ত রয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q30",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU A 23-24 SET-I"
        },
        {
          "typeId": 30404,
          "prompt": "$(2, -3)$ কেন্দ্র বিশিষ্ট একটি বৃত্ত $x$-অক্ষকে স্পর্শ করলে, তার সমীকরণ কোনটি?",
          "options": [
            "$(x - 2)^2 + (y - 3)^2 = 3^2$",
            "$(x - 2)^2 + (y - 3)^2 = 2^2$",
            "$(x + 2)^2 + (y + 3)^2 = 2^2$",
            "$(x - 2)^2 + (y + 3)^2 = 3^2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$(x - 2)^2 + (y + 3)^2 = 3^2$।",
            "steps": [
              "$x$-অক্ষকে স্পর্শ করায় ব্যাসার্ধ $r = |-3| = 3$। সমীকরণ: $(x - 2)^2 + (y + 3)^2 = 3^2$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q31",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 30404,
          "prompt": "$(5, 0)$ এবং $(0, 5)$ বিন্দু দুইটিকে স্পর্শকারী বৃত্তের সমীকরণ-",
          "options": [
            "$x^2 + y^2 + 10x - 10y - 25 = 0$",
            "$x^2 + y^2 - 10x - 30y - 25 = 0$",
            "$x^2 + y^2 - 20x - 10y - 25 = 0$",
            "$x^2 + y^2 - 10x - 10y + 25 = 0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$x^2 + y^2 - 10x - 10y + 25 = 0$।",
            "steps": [
              "অক্ষদ্বয়কে $(5, 0)$ ও $(0, 5)$ বিন্দুতে স্পর্শ করায় কেন্দ্র $(5, 5)$ ও ব্যাসার্ধ $5$। সমীকরণ: $(x - 5)^2 + (y - 5)^2 = 5^2 \\Rightarrow x^2 + y^2 - 10x - 10y + 25 = 0$। (শুদ্ধি নোট: প্রশ্নে \"বিন্দু দুইটিকে স্পর্শকারী\" বলতে প্রকৃতপক্ষে \"অক্ষদ্বয়কে $(5, 0)$ ও $(0, 5)$ বিন্দুতে স্পর্শকারী\" বোঝানো হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q32",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU A 23-24 SET-N"
        },
        {
          "typeId": 30404,
          "prompt": "$2x - y + k = 0$ রেখাটি $y^2 = 8x$ পরাবৃত্তের স্পর্শক হলে $k$-এর মান কত?",
          "options": [
            "$1$",
            "$2$",
            "$3$",
            "$4$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$1$।",
            "steps": [
              "$y = 2x + k$ ($m = 2, c = k$) এবং $y^2 = 8x$ ($a = 2$)। স্পর্শক হওয়ার শর্তে $k = \\frac{a}{m} = \\frac{2}{2} = 1$। (শুদ্ধি নোট: এটি কণিক/পরাবৃত্ত অধ্যায়ের প্রশ্ন, বৃত্ত অধ্যায়ে অফ-টপিক হিসেবে চর্চায় যুক্ত রয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q33",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU A 23-24 SET-M"
        },
        {
          "typeId": 30404,
          "prompt": "$(1, 1)$ বিন্দু হতে $x^2 + y^2 + 2(x + y) = 0$ বৃত্তের উপর অঙ্কিত লম্বের দৈর্ঘ্য কোনটি?",
          "options": [
            "$\\sqrt{3}$",
            "$\\sqrt{5}$",
            "$\\sqrt{6}$",
            "$\\sqrt{7}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$\\sqrt{6}$।",
            "steps": [
              "স্পর্শকের দৈর্ঘ্য $= \\sqrt{1^2 + 1^2 + 2(1 + 1)} = \\sqrt{6}$। (শুদ্ধি নোট: প্রশ্নে \"লম্বের দৈর্ঘ্য\" লেখা হয়েছে, যা প্রকৃতপক্ষে \"স্পর্শকের দৈর্ঘ্য\" হবে।)"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q34",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU A 23-24 SET-M"
        },
        {
          "typeId": 30404,
          "prompt": "$x^2 + y^2 + 2x - 4y + 4 = 0$ বৃত্তের একটি স্পর্শক-",
          "options": [
            "$x = 0$",
            "$x = 2$",
            "$y = 2$",
            "$y = 4$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$x = 0$।",
            "steps": [
              "বৃত্তের কেন্দ্র $(-1, 2)$ এবং ব্যাসার্ধ $r = \\sqrt{1 + 4 - 4} = 1$। যেহেতু $|-1| = 1 = r$, তাই বৃত্তটি $y$-অক্ষ অর্থাৎ $x = 0$ রেখাকে স্পর্শ করে।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q35",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "DU A 18-19"
        },
        {
          "typeId": 30404,
          "prompt": "কোন বৃত্তের দুইটি সমান্তরাল স্পর্শকের সমীকরণ $2x - 4y - 9 = 0$ এবং $6x - 12y + 7 = 0$ হলে বৃত্তের ব্যাসার্ধ কত?",
          "options": [
            "$\\frac{\\sqrt{3}}{5}$",
            "$\\frac{17}{3\\sqrt{5}}$",
            "$\\frac{17}{5\\sqrt{3}}$",
            "$\\frac{17}{6\\sqrt{5}}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$\\frac{17}{6\\sqrt{5}}$।",
            "steps": [
              "প্রথম স্পর্শককে $3$ দিয়ে গুণ করে পাই $6x - 12y - 27 = 0$। সমান্তরাল স্পর্শকদ্বয়ের মধ্যবর্তী দূরত্ব তথা ব্যাস $= \\frac{|7 - (-27)|}{\\sqrt{6^2 + (-12)^2}} = \\frac{34}{6\\sqrt{5}}$। সুতরাং ব্যাসার্ধ $= \\frac{1}{2} \\times \\frac{34}{6\\sqrt{5}} = \\frac{17}{6\\sqrt{5}}$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q36",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU A 23-24 SET-M"
        },
        {
          "typeId": 30404,
          "prompt": "$6x - y - k = 0$ রেখাটি $y^2 = 12x$ পরাবৃত্তের স্পর্শক হলে $k$-এর মান কত?",
          "options": [
            "$-\\frac{1}{2}$",
            "$\\frac{1}{2}$",
            "$6$",
            "$2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$-\\frac{1}{2}$।",
            "steps": [
              "$y = 6x - k$ ($m = 6, c = -k$) এবং $y^2 = 12x$ ($a = 3$)। শর্তমতে $-k = \\frac{3}{6} \\Rightarrow k = -\\frac{1}{2}$। (শুদ্ধি নোট: এটি কণিক/পরাবৃত্ত অধ্যায়ের প্রশ্ন, বৃত্ত অধ্যায়ে অফ-টপিক হিসেবে চর্চায় যুক্ত রয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q37",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU A 23-24 SET-P"
        },
        {
          "typeId": 30404,
          "prompt": "$(1, -1)$ বিন্দু থেকে $x^2 + y^2 - 3x - 4y + 7 = 0$ বৃত্তের ওপর অঙ্কিত স্পর্শকের দৈর্ঘ্য-",
          "options": [
            "$\\sqrt{2}$",
            "$\\sqrt{10}$",
            "$4$",
            "$10$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$\\sqrt{10}$।",
            "steps": [
              "স্পর্শকের দৈর্ঘ্য $= \\sqrt{1^2 + (-1)^2 - 3(1) - 4(-1) + 7} = \\sqrt{1 + 1 - 3 + 4 + 7} = \\sqrt{10}$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q38",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU A 23-24 SET-L"
        },
        {
          "typeId": 30404,
          "prompt": "$x^2 + y^2 = 16$ বৃত্তের অভীষ্ট স্পর্শক $x$-অক্ষের ধনাত্মক দিকের সাথে $30^\\circ$ কোণ উৎপন্ন করে। স্পর্শকের সমীকরণ কোনটি?",
          "options": [
            "$\\sqrt{3}x = y \\pm 8$",
            "$\\sqrt{3}y = x \\pm 8$",
            "$2x = \\sqrt{3}y + 8$",
            "$2y = \\sqrt{3}x + 8$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$\\sqrt{3}y = x \\pm 8$।",
            "steps": [
              "ঢাল $m = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$ এবং ব্যাসার্ধ $r = 4$। স্পর্শক: $y = \\frac{1}{\\sqrt{3}}x \\pm 4\\sqrt{1 + \\frac{1}{3}} \\Rightarrow y = \\frac{x}{\\sqrt{3}} \\pm \\frac{8}{\\sqrt{3}} \\Rightarrow \\sqrt{3}y = x \\pm 8$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q39",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU A 23-24 SET-Q"
        },
        {
          "typeId": 30404,
          "prompt": "$2x + ky - 1 = 0$ রেখাটি $x^2 + y^2 - 4x - 2y + 4 = 0$ বৃত্তকে স্পর্শ করে, $k$ এর মান কত?",
          "options": [
            "$\\frac{6}{5}$",
            "$-\\frac{6}{5}$",
            "$\\frac{5}{6}$",
            "$-\\frac{5}{6}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$-\\frac{5}{6}$।",
            "steps": [
              "বৃত্তের কেন্দ্র $(2, 1)$ ও ব্যাসার্ধ $1$। স্পর্শ করার শর্তে $\\frac{|4 + k - 1|}{\\sqrt{4 + k^2}} = 1 \\Rightarrow (k + 3)^2 = k^2 + 4 \\Rightarrow 6k + 9 = 4 \\Rightarrow k = -\\frac{5}{6}$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q40",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "RU C 20-21 (SET 1)"
        },
        {
          "typeId": 30404,
          "prompt": "$x^2 + y^2 + 8x + 2ky + c = 0$ বৃত্তটি উভয় অক্ষকে স্পর্শ করলে $k$ এবং $c$ এর মান কত?",
          "options": [
            "$k = 8, c = 4$",
            "$k = 8, c = 16$",
            "$k = \\pm 4, c = 16$",
            "$k = \\pm 4, c = 4$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$k = \\pm 4, c = 16$।",
            "steps": [
              "এখানে $g = 4, f = k$। উভয় অক্ষকে স্পর্শ করার শর্তে $g^2 = f^2 = c \\Rightarrow c = 4^2 = 16$ এবং $k^2 = 16 \\Rightarrow k = \\pm 4$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q41",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "RU C 20-21 (SET 1)"
        },
        {
          "typeId": 30404,
          "prompt": "$x^2 + y^2 - 8x - 6y = 0$ এবং $x^2 + y^2 + 32x + 24y = 0$ বৃত্তদ্বয়ের ছেদবিন্দু গামী ও বৃত্তদ্বয়ের কেন্দ্রসমূহের সংযোগকারী রেখার উপর লম্বরেখার সমীকরণ কোনটি?",
          "options": [
            "$4x + 3y = 0$",
            "$4x - 3y = 0$",
            "$3x + 4y = 0$",
            "$3x - 4y = 0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$4x + 3y = 0$।",
            "steps": [
              "সাধারণ জ্যা $S_1 - S_2 = 0 \\Rightarrow -40x - 30y = 0 \\Rightarrow 4x + 3y = 0$, যা কেন্দ্রদ্বয় $(4, 3)$ ও $(-16, -12)$ এর সংযোগ রেখার উপর লম্ব।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q42",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU A 22-23 SET-G"
        },
        {
          "typeId": 30404,
          "prompt": "$3x^2 + 3y^2 + 12x - 18y + k = 0$ বৃত্তটি $x$-অক্ষকে স্পর্শ করলে $k$-এর মান কত?",
          "options": [
            "$10$",
            "$12$",
            "$18$",
            "$3$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$12$।",
            "steps": [
              "$3$ দ্বারা ভাগ করে $x^2 + y^2 + 4x - 6y + \\frac{k}{3} = 0$, যেখানে $g = 2$। $x$-অক্ষকে স্পর্শ করার শর্তে $\\frac{k}{3} = g^2 = 4 \\Rightarrow k = 12$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q43",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "RU C 20-21 (SET 2)"
        },
        {
          "typeId": 30404,
          "prompt": "$(x - 2)^2 + (y - 3)^2 = 16$ এবং $(x - 2)^2 + (y - 10)^2 = 9$ বৃত্তদ্বয়ের স্পর্শবিন্দুর স্থানাঙ্ক কোনটি?",
          "options": [
            "$(2, 3)$",
            "$(16, 9)$",
            "$(2, 10)$",
            "$(2, 7)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$(2, 7)$।",
            "steps": [
              "কেন্দ্রদ্বয় $(2, 3)$ ও $(2, 10)$ এবং ব্যাসার্ধ $4$ ও $3$। বৃত্তদ্বয় বহিঃস্থভাবে স্পর্শ করায় স্পর্শবিন্দু $= (2, 3 + 4) = (2, 7)$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q44",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU A 22-23 SET-P"
        },
        {
          "typeId": 30404,
          "prompt": "$(1, 1)$ বিন্দু হতে $x^2 + y^2 + 2(x + y) = 0$ বৃত্তের উপর অঙ্কিত স্পর্শকের দৈর্ঘ্য কত?",
          "options": [
            "$\\sqrt{3}$",
            "$\\sqrt{5}$",
            "$\\sqrt{6}$",
            "$\\sqrt{7}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$\\sqrt{6}$।",
            "steps": [
              "স্পর্শকের দৈর্ঘ্য $= \\sqrt{1^2 + 1^2 + 2(1 + 1)} = \\sqrt{6}$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q45",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU A 19-20 SET-C"
        },
        {
          "typeId": 30404,
          "prompt": "$(1, 1)$ কেন্দ্রবিশিষ্ট একটি বৃত্ত মূলবিন্দু দিয়ে অতিক্রম করে। মূলবিন্দুতে বৃত্তটির স্পর্শকের সমীকরণ কি হবে?",
          "options": [
            "$x + y = 0$",
            "$x - y = 0$",
            "$x + y = 1$",
            "$x - y = 1$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$x + y = 0$।",
            "steps": [
              "বৃত্তের সমীকরণ $x^2 + y^2 - 2x - 2y = 0$। মূলবিন্দুতে স্পর্শকের সমীকরণ $-2x - 2y = 0 \\Rightarrow x + y = 0$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q46",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "RU H 13-14"
        },
        {
          "typeId": 30404,
          "prompt": "একটি বৃত্তের ব্যাসার্ধ $5$, কেন্দ্রের স্থানাঙ্ক $(5, 3)$ এর যে জ্যা $(3, 2)$ বিন্দুতে সমদ্বিখণ্ডিত হয় তার দৈর্ঘ্য কত?",
          "options": [
            "$2\\sqrt{5}$",
            "$3\\sqrt{5}$",
            "$5\\sqrt{5}$",
            "$4\\sqrt{5}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
            "whyThisValue": "$4\\sqrt{5}$।",
            "steps": [
              "কেন্দ্র $(5, 3)$ থেকে $(3, 2)$ এর দূরত্ব $d = \\sqrt{(5 - 3)^2 + (3 - 2)^2} = \\sqrt{5}$। জ্যা-এর দৈর্ঘ্য $= 2\\sqrt{5^2 - (\\sqrt{5})^2} = 2\\sqrt{20} = 4\\sqrt{5}$।"
            ]
          },
          "signature": "fullmd:math:ch04-circle:t4:q47",
          "formulaIndex": 0,
          "formulaLabel": "স্পর্শক , অভিলম্ব ও সাধারণ জ্যা সংক্রান্ত",
          "sourceTag": "JU A 13-14 SET 1, RU H 16-17"
        }
      ]
    }
  ]
};
