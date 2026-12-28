import type { FullBankChapterData } from "../../physics/fullBank/types";

export const FULL_BANK_M1_CH03_STRAIGHT_LINE: FullBankChapterData = {
  "subject": "math",
  "paper": 1,
  "chapterNumber": 3,
  "chapterId": "ch03-straight-line",
  "chapterNameBn": "সরলরেখা",
  "sourceKind": "full-md",
  "totalMcqCount": 209,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "ch03-straight-line:t1",
      "title": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
      "questions": [
        {
          "typeId": 30301,
          "prompt": "$A$ বিন্দুটি $x - 3y - 2 = 0$ রেখার ওপর অবস্থিত এবং উক্ত বিন্দুটি $(2, 3)$ ও $(6, -5)$ হতে সমদূরবর্তী। $A$ বিন্দুটির স্থানাঙ্ক কোনটি?",
          "options": [
            "(12, 2)",
            "(14, -4)",
            "(4, -14)",
            "(14, 4)"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "(14, 4)।",
            "steps": [
              "$(x-2)^2+(y-3)^2=(x-6)^2+(y+5)^2 \\Rightarrow x-2y-6=0$। এটি এবং $x-3y-2=0$ সমাধান করে পাই $x=14, y=4 \\therefore A(14, 4)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q1",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "FET 23-24"
        },
        {
          "typeId": 30301,
          "prompt": "$y = mx + c$ কার্টেসীয় সমীকরণটির পোলার সমীকরণ হবে-",
          "options": [
            "$r = mc$",
            "$r(\\tan\\theta) = c$",
            "$r(\\sin\\theta - m\\cos\\theta) = c$",
            "$r\\sin 2\\theta = c$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "$r(\\sin\\theta - m\\cos\\theta) = c$।",
            "steps": [
              "$x = r\\cos\\theta$ ও $y = r\\sin\\theta$ বসিয়ে, $r\\sin\\theta = mr\\cos\\theta + c \\Rightarrow r(\\sin\\theta - m\\cos\\theta) = c$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q2",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "GST A 25-26"
        },
        {
          "typeId": 30301,
          "prompt": "$(-1, -1)$ বিন্দুটির পোলার স্থানাঙ্ক কোনটি?",
          "options": [
            "$(\\sqrt{2}, -45^\\circ)$",
            "$(\\sqrt{2}, 45^\\circ)$",
            "$(\\sqrt{2}, 135^\\circ)$",
            "$(\\sqrt{2}, 225^\\circ)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "$(\\sqrt{2}, 225^\\circ)$।",
            "steps": [
              "$r = \\sqrt{(-1)^2+(-1)^2} = \\sqrt{2}$। বিন্দুটি তৃতীয় চতুর্ভাগে হওয়ায় $\\theta = 180^\\circ + 45^\\circ = 225^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q3",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "KhU B Unit 24-25"
        },
        {
          "typeId": 30301,
          "prompt": "$(-\\sqrt{2}, -\\sqrt{2})$ বিন্দুর পোলার স্থানাঙ্ক কোনটি?",
          "options": [
            "$\\left(2, -\\frac{5\\pi}{4}\\right)$",
            "$\\left(2, \\frac{\\pi}{4}\\right)$",
            "$\\left(2, \\frac{3\\pi}{4}\\right)$",
            "$\\left(2, -\\frac{3\\pi}{4}\\right)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "$\\left(2, -\\frac{3\\pi}{4}\\right)$।",
            "steps": [
              "$r = \\sqrt{2+2} = 2$। তৃতীয় চতুর্ভাগে $\\theta = \\frac{5\\pi}{4}$ বা $-\\frac{3\\pi}{4}$। সুতরাং $\\left(2, -\\frac{3\\pi}{4}\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q4",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "JU 25-26 (A Unit-Set O)"
        },
        {
          "typeId": 30301,
          "prompt": "$x$ অক্ষ ও $(-5, -7)$ থেকে $(4, k)$ বিন্দুটির দূরত্ব সমান হলে $k$ এর মান-",
          "options": [
            "20",
            "$\\frac{65}{7}$",
            "$-\\frac{65}{7}$",
            "-130"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "$-\\frac{65}{7}$।",
            "steps": [
              "$|k| = \\sqrt{(4+5)^2 + (k+7)^2} \\Rightarrow k^2 = 81 + k^2 + 14k + 49 \\Rightarrow 14k = -130 \\Rightarrow k = -\\frac{65}{7}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q5",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "CU A 13-14, অসীম স্যার, FET 21-22"
        },
        {
          "typeId": 30301,
          "prompt": "$(1, -\\sqrt{3})$ বিন্দুটির পোলার স্থানাঙ্ক-",
          "options": [
            "$\\left(5, -\\frac{\\pi}{4}\\right)$",
            "$\\left(-2, \\frac{\\pi}{4}\\right)$",
            "$\\left(2, \\frac{4\\pi}{3}\\right)$",
            "$\\left(2, -\\frac{\\pi}{3}\\right)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "$\\left(2, -\\frac{\\pi}{3}\\right)$।",
            "steps": [
              "$r = \\sqrt{1+3} = 2$। চতুর্থ চতুর্ভাগে $\\theta = -\\tan^{-1}(\\sqrt{3}) = -\\frac{\\pi}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q6",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "GST A 24-25"
        },
        {
          "typeId": 30301,
          "prompt": "$(-1, -\\sqrt{3})$ বিন্দুর পোলার স্থানাঙ্ক কত?",
          "options": [
            "$\\left(2, \\frac{\\pi}{3}\\right)$",
            "$\\left(2, \\frac{4\\pi}{3}\\right)$",
            "$\\left(4, \\frac{2\\pi}{3}\\right)$",
            "$\\left(4, \\frac{4\\pi}{3}\\right)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "$\\left(2, \\frac{4\\pi}{3}\\right)$।",
            "steps": [
              "$r = 2$ এবং তৃতীয় চতুর্ভাগে $\\theta = \\pi + \\frac{\\pi}{3} = \\frac{4\\pi}{3}$। (শুদ্ধি নোট: ট্যাগে ডুপ্লিকেট আছে)"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q7",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "JU A 24-25 [Set : 4]"
        },
        {
          "typeId": 30301,
          "prompt": "কার্তেসীয় $(-2, 2)$ বিন্দুটির পোলার স্থানাঙ্ক কত?",
          "options": [
            "$(2\\sqrt{2}, 45^\\circ)$",
            "$(2\\sqrt{2}, 60^\\circ)$",
            "$(2\\sqrt{2}, 135^\\circ)$",
            "$(2\\sqrt{2}, 145^\\circ)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "$(2\\sqrt{2}, 135^\\circ)$।",
            "steps": [
              "$r = \\sqrt{4+4} = 2\\sqrt{2}$ এবং দ্বিতীয় চতুর্ভাগে $\\theta = 180^\\circ - 45^\\circ = 135^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q8",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "BUP FST 21-22"
        },
        {
          "typeId": 30301,
          "prompt": "$x$-অক্ষ এবং $y$-অক্ষ থেকে একটি বিন্দুর দূরত্ব যথাক্রমে $4$ ও $5$ একক হলে বিন্দুটির স্থানাঙ্ক হবে-",
          "options": [
            "(5, 4)",
            "(-5, -4)",
            "(-5, 4)",
            "উপরের সবগুলো"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "উপরের সবগুলো।",
            "steps": [
              "$x$-অক্ষ থেকে দূরত্ব $4 \\Rightarrow y = \\pm 4$ এবং $y$-অক্ষ থেকে দূরত্ব $5 \\Rightarrow x = \\pm 5$। তাই $(\\pm 5, \\pm 4)$ সবগুলোই সঠিক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q9",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 30301,
          "prompt": "কোন বিন্দুর পোলার স্থানাঙ্ক $(c, \\pi)$ হলে বিন্দুটির কার্তেসীয় স্থানাঙ্ক কত?",
          "options": [
            "$(c, -c)$",
            "$(-c, 0)$",
            "$(-c, c)$",
            "$(-1, 0)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "$(-c, 0)$।",
            "steps": [
              "$x = c\\cos\\pi = -c$ এবং $y = c\\sin\\pi = 0 \\therefore (-c, 0)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q10",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "DU A 21-22"
        },
        {
          "typeId": 30301,
          "prompt": "$(2, 270^\\circ)$ বিন্দুটির কার্তেসীয় স্থানাঙ্ক কত?",
          "options": [
            "(-2, 0)",
            "(0, -2)",
            "(2, -2)",
            "(0, 0)"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "(0, -2)।",
            "steps": [
              "$x = 2\\cos 270^\\circ = 0$, $y = 2\\sin 270^\\circ = -2 \\therefore (0, -2)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q11",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "KhU A Unit 2016-17"
        },
        {
          "typeId": 30301,
          "prompt": "$(1, -\\sqrt{3})$ এর পোলার স্থানাঙ্ক কত?",
          "options": [
            "$\\left(5, -\\frac{\\pi}{4}\\right)$",
            "$\\left(-2, \\frac{\\pi}{4}\\right)$",
            "$\\left(2, \\frac{5\\pi}{3}\\right)$",
            "$\\left(2, \\frac{\\pi}{3}\\right)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "$\\left(2, \\frac{5\\pi}{3}\\right)$।",
            "steps": [
              "$r = 2$, চতুর্থ চতুর্ভাগে $\\theta = 2\\pi - \\frac{\\pi}{3} = \\frac{5\\pi}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q12",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "JU A 24-25 SET-7"
        },
        {
          "typeId": 30301,
          "prompt": "$(5, 6)$ বিন্দু হতে $4$ একক দূরত্বে অবস্থিত বিন্দুর কোটি $6$ হলে ভুজ কত?",
          "options": [
            "9 অথবা 1",
            "1 অথবা 2",
            "9 অথবা 2",
            "7 অথবা 1"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "9 অথবা 1।",
            "steps": [
              "$\\sqrt{(5-x)^2 + (6-6)^2} = 4 \\Rightarrow |5-x| = 4 \\Rightarrow x = 5 \\pm 4 = 9$ অথবা $1$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q13",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "PCC 24, RCC 23, CU A 20-21"
        },
        {
          "typeId": 30301,
          "prompt": "$(-\\sqrt{3}, -\\sqrt{3})$ এর পোলার স্থানাঙ্ক কত?",
          "options": [
            "$\\left(6, \\frac{\\pi}{4}\\right)$",
            "$\\left(\\sqrt{3}, \\frac{\\pi}{4}\\right)$",
            "$\\left(2\\sqrt{3}, \\frac{11\\pi}{21}\\right)$",
            "$\\left(\\sqrt{6}, \\frac{5\\pi}{4}\\right)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "$\\left(\\sqrt{6}, \\frac{5\\pi}{4}\\right)$।",
            "steps": [
              "$r = \\sqrt{3+3} = \\sqrt{6}$ এবং তৃতীয় চতুর্ভাগে $\\theta = \\pi + \\frac{\\pi}{4} = \\frac{5\\pi}{4}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q14",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "JU A 22-23 SET-P"
        },
        {
          "typeId": 30301,
          "prompt": "যদি $A(2, 5), B(5, 6)$ এবং $D(6, 7)$ বিন্দুত্রয় $ABCD$ রম্বসের তিনটি শীর্ষবিন্দু হয়, তবে $C$ এর স্থানাঙ্ক কোনটি?",
          "options": [
            "(8, 9)",
            "(9, 8)",
            "(4, 6)",
            "(6, 4)"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "(9, 8)।",
            "steps": [
              "কর্ণদ্বয়ের মধ্যবিন্দু অভিন্ন হওয়ায় $C = B + D - A = (5+6-2, 6+7-5) = (9, 8)$। (শুদ্ধি নোট: $AB = \\sqrt{10}$ কিন্তু $AD = \\sqrt{20}$, অর্থাৎ $ABCD$ রম্বস নয় বরং সামান্তরিক)"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q15",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 30301,
          "prompt": "কোন বিন্দুর পোলার স্থানাঙ্ক $(3, 150^\\circ)$ হলে, ঐ বিন্দুর কার্টেসীয় স্থানাঙ্ক কোনটি?",
          "options": [
            "$\\left(\\frac{3\\sqrt{3}}{2}, \\frac{3}{2}\\right)$",
            "$\\left(\\frac{3\\sqrt{3}}{2}, -\\frac{3}{2}\\right)$",
            "$\\left(-\\frac{3\\sqrt{3}}{2}, \\frac{3}{2}\\right)$",
            "$\\left(-\\frac{3\\sqrt{3}}{2}, -\\frac{3}{2}\\right)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "$\\left(-\\frac{3\\sqrt{3}}{2}, \\frac{3}{2}\\right)$।",
            "steps": [
              "$(3\\cos 150^\\circ, 3\\sin 150^\\circ) = \\left(-\\frac{3\\sqrt{3}}{2}, \\frac{3}{2}\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q16",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "JU A 23-24 SET-N"
        },
        {
          "typeId": 30301,
          "prompt": "$2r \\sin^2\\left(\\frac{\\theta}{2}\\right) = 1$ এর কার্তেসীয় সমীকরণ-",
          "options": [
            "$y^2 = 1 + 2x$",
            "$y^2 = 4(1 - x)$",
            "$y^2 = 4(1 + x)$",
            "$x^2 = 4(1 + y)$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "$y^2 = 1 + 2x$।",
            "steps": [
              "$r(1 - \\cos\\theta) = 1 \\Rightarrow r - x = 1 \\Rightarrow r^2 = (x+1)^2 \\Rightarrow x^2 + y^2 = x^2 + 2x + 1 \\Rightarrow y^2 = 1 + 2x$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q17",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "DU A 18-19"
        },
        {
          "typeId": 30301,
          "prompt": "$P(2, 5), Q(5, 9)$ এবং $S(6, 8)$ বিন্দুত্রয় $PQRS$ রম্বসের শীর্ষবিন্দু হলে, $R$ এর স্থানাঙ্ক -",
          "options": [
            "(12, 9)",
            "$\\left(\\frac{7}{2}, 7\\right)$",
            "$\\left(4, \\frac{13}{2}\\right)$",
            "(9, 12)"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "(9, 12)।",
            "steps": [
              "$R = Q + S - P = (5+6-2, 9+8-5) = (9, 12)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q18",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "DU A 17-18, অসীম স্যার"
        },
        {
          "typeId": 30301,
          "prompt": "$(-\\sqrt{2}, \\sqrt{2})$ বিন্দুর পোলার স্থানাঙ্ক কোনটি?",
          "options": [
            "$\\left(2, \\frac{\\pi}{4}\\right)$",
            "$\\left(2, \\frac{3\\pi}{4}\\right)$",
            "$\\left(2, \\frac{5\\pi}{4}\\right)$",
            "$\\left(2, \\frac{7\\pi}{4}\\right)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "$\\left(2, \\frac{3\\pi}{4}\\right)$।",
            "steps": [
              "$r = 2$, দ্বিতীয় চতুর্ভাগে $\\theta = \\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q19",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "JU A 23-24 SET-Q"
        },
        {
          "typeId": 30301,
          "prompt": "কোনবিন্দুর পোলার স্থানাঙ্ক $(3, 90^\\circ)$ হলে, বিন্দুটির কার্তেসীয় স্থানাঙ্ক কোনটি?",
          "options": [
            "(0, 3)",
            "(3, 0)",
            "(1, 2)",
            "(0, 0)"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "(0, 3)।",
            "steps": [
              "$x = 3\\cos 90^\\circ = 0, y = 3\\sin 90^\\circ = 3 \\therefore (0, 3)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q20",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "JU A 22-23 SET-P"
        },
        {
          "typeId": 30301,
          "prompt": "$x$-অক্ষ এবং $(3, 2)$ বিন্দু হতে $(4, a)$ বিন্দুর দূরত্ব সমান হলে $a$ এর মান হবে-",
          "options": [
            "$\\frac{5}{4}$",
            "$\\frac{4}{5}$",
            "$\\frac{5}{3}$",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "$\\frac{5}{4}$।",
            "steps": [
              "$a^2 = (4-3)^2 + (a-2)^2 = 1 + a^2 - 4a + 4 \\Rightarrow 4a = 5 \\Rightarrow a = \\frac{5}{4}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q21",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "CU A 12-13"
        },
        {
          "typeId": 30301,
          "prompt": "$x$-অক্ষ এবং $(-5, -7)$ বিন্দু থেকে $(4, a)$ বিন্দুটির দূরত্ব সমান হলে, $a$-এর মান কত?",
          "options": [
            "$\\frac{7}{65}$",
            "$\\frac{65}{7}$",
            "$-\\frac{7}{65}$",
            "$-\\frac{65}{7}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "$-\\frac{65}{7}$।",
            "steps": [
              "$a^2 = (4+5)^2 + (a+7)^2 \\Rightarrow 14a = -130 \\Rightarrow a = -\\frac{65}{7}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q22",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "RU C 17-18"
        },
        {
          "typeId": 30301,
          "prompt": "$P$ বিন্দুর কোটি $-2$; $y$-অক্ষ থেকে $P$ এর দূরত্ব, $x$-অক্ষ থেকে দূরত্বের চারগুণ; $P$ বিন্দুটির স্থানাংক কোনটি?",
          "options": [
            "(8, -2)",
            "(4, -2)",
            "(2, -2)",
            "(8, 2)"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "(8, -2)।",
            "steps": [
              "$y = -2$, শর্তমতে $|x| = 4|y| = 4 \\times 2 = 8 \\Rightarrow x = \\pm 8$। অপশন অনুযায়ী $(8, -2)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q23",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "DC 24, JU A 17-18 SET 1, JU A 17-18 SET 5"
        },
        {
          "typeId": 30301,
          "prompt": "$(x, y)$ এবং $(r, \\theta)$ এর সঠিক সম্পর্ক কোনটি?",
          "options": [
            "$x = r\\sin\\theta, y = r\\cos\\theta$",
            "$x = r\\cos\\theta, y = r\\sin\\theta$",
            "$x = r\\cos\\theta, y = \\sin\\theta$",
            "$x = \\cos\\theta, y = r\\sin\\theta$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "$x = r\\cos\\theta, y = r\\sin\\theta$।",
            "steps": [
              "পোলার থেকে কার্তেসীয় রূপান্তরের সূত্র $x = r\\cos\\theta, y = r\\sin\\theta$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q24",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "RU C 11-12"
        },
        {
          "typeId": 30301,
          "prompt": "পোলার স্থানাঙ্ক পদ্ধতিতে মূলবিন্দুর এর স্থানাঙ্ক কত?",
          "options": [
            "(0, 0)",
            "$(0, \\pi)$",
            "$(0, -\\pi)$",
            "$(0, 2\\pi)$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "(0, 0)।",
            "steps": [
              "মূলবিন্দু বা পোলের জন্য $r = 0$; প্রচলিত রূপ $(0, 0)$ (যদিও যেকোনো $\\theta$-এর জন্য $(0, \\theta)$ পোল নির্দেশ করে)। (শুদ্ধি নোট: পোলার স্থানাঙ্কে যেকোনো $\\theta$-এর জন্য $(0, \\theta)$ মূলবিন্দু নির্দেশ করে; তবে প্রচলিতভাবে $(0, 0)$ ব্যবহৃত হয়)"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q25",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "RU H 15-16"
        },
        {
          "typeId": 30301,
          "prompt": "$(x + y, x^2 + y^2) = (2, 4)$ হলে, $x^2 - y^2$ এর মান-",
          "options": [
            "$\\pm 2$",
            "$\\pm 4$",
            "$\\pm 6$",
            "$\\pm 8$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
            "whyThisValue": "$\\pm 4$।",
            "steps": [
              "$x+y=2, x^2+y^2=4 \\Rightarrow 2xy = 4-4 = 0 \\Rightarrow xy = 0$। তাহলে $(x^2-y^2)^2 = (x^2+y^2)^2 - 4x^2y^2 = 16 \\Rightarrow x^2-y^2 = \\pm 4$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t1:q26",
          "formulaIndex": 0,
          "formulaLabel": "কার্তেসীয় ও পোলার স্থানাঙ্ক",
          "sourceTag": "DU A 03-04"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "ch03-straight-line:t2",
      "title": "রেখা বিভাজন ও অনুপাত",
      "questions": [
        {
          "typeId": 30302,
          "prompt": "এমন একটি সরলরেখার সমীকরণ নির্ণয় কর, যার অক্ষদ্বয়ের খন্ডিতাংশ $(10, 3)$ বিন্দুতে $3:5$ অনুপাতে অন্তর্বিভক্ত হয়-",
          "options": [
            "$x + 2y = 16$",
            "$x - 2y = 8$",
            "$x - 2y = 16^\\circ$",
            "$x + 2y = 8$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "রেখা বিভাজন ও অনুপাত",
            "whyThisValue": "$x + 2y = 16$।",
            "steps": [
              "অক্ষদ্বয়ের ছেদবিন্দু $(a, 0)$ ও $(0, b)$ হলে $10 = \\frac{3\\cdot 0 + 5a}{8} \\Rightarrow a = 16$ এবং $3 = \\frac{3b + 5\\cdot 0}{8} \\Rightarrow b = 8$। সুতরাং $\\frac{x}{16} + \\frac{y}{8} = 1 \\Rightarrow x + 2y = 16$। (শুদ্ধি নোট: অপশন গ-তে $16$-এর সাথে ডিগ্রি চিহ্ন মুদ্রণ ত্রুটি)"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t2:q1",
          "formulaIndex": 0,
          "formulaLabel": "রেখা বিভাজন ও অনুপাত"
        },
        {
          "typeId": 30302,
          "prompt": "$ABC$ ত্রিভুজের শীর্ষবিন্দুগুলো $A(2, 0), B(5, 0), C(5, 4)$ হলে, ত্রিভুজটির ভরকেন্দ্র কোনটি?",
          "options": [
            "$\\left(4, \\frac{4}{3}\\right)$",
            "$\\left(\\frac{4}{3}, 4\\right)$",
            "(6, 2)",
            "(2, 6)"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "রেখা বিভাজন ও অনুপাত",
            "whyThisValue": "$\\left(4, \\frac{4}{3}\\right)$।",
            "steps": [
              "ভরকেন্দ্র $= \\left(\\frac{2+5+5}{3}, \\frac{0+0+4}{3}\\right) = \\left(4, \\frac{4}{3}\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t2:q2",
          "formulaIndex": 0,
          "formulaLabel": "রেখা বিভাজন ও অনুপাত",
          "sourceTag": "JU 25-26 (A Unit-Set M)"
        },
        {
          "typeId": 30302,
          "prompt": "$(1, 1)$ বিন্দু সাপেক্ষে $(3, 4)$ বিন্দুর প্রতিবিম্ব কোনটি?",
          "options": [
            "(-2, -3)",
            "(-1, -2)",
            "(-3, -4)",
            "(-2, 3)"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "রেখা বিভাজন ও অনুপাত",
            "whyThisValue": "(-1, -2)।",
            "steps": [
              "$(h, k)$ বিন্দু সাপেক্ষে $(x_1, y_1)$-এর প্রতিবিম্ব $(2h - x_1, 2k - y_1) = (2(1)-3, 2(1)-4) = (-1, -2)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t2:q3",
          "formulaIndex": 0,
          "formulaLabel": "রেখা বিভাজন ও অনুপাত",
          "sourceTag": "JU 25-26 (A Unit-Set M)"
        },
        {
          "typeId": 30302,
          "prompt": "$(8, 5)$ এবং $(-4, -3)$ বিন্দুদ্বয়ের সংযোগ রেখার লম্ব দ্বিখণ্ডকটি $y$-অক্ষকে কোন বিন্দুতে ছেদ করে?",
          "options": [
            "(0, 4)",
            "(0, 3)",
            "(0, 2)",
            "(0, -4)"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "রেখা বিভাজন ও অনুপাত",
            "whyThisValue": "(0, 4)।",
            "steps": [
              "মধ্যবিন্দু $(2, 1)$ এবং সংযোগ রেখার ঢাল $\\frac{5-(-3)}{8-(-4)} = \\frac{2}{3}$, তাই লম্বদ্বিখণ্ডকের ঢাল $-\\frac{3}{2}$। সমীকরণ $y - 1 = -\\frac{3}{2}(x - 2) \\Rightarrow 3x + 2y = 8$। $x = 0$ বসালে $y = 4 \\therefore (0, 4)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t2:q4",
          "formulaIndex": 0,
          "formulaLabel": "রেখা বিভাজন ও অনুপাত",
          "sourceTag": "DU A 25-26"
        },
        {
          "typeId": 30302,
          "prompt": "$(1, 5)$ এবং $(3, 2)$ বিন্দুদ্বয়ের সংযোগ রেখাংশকে $x$ অক্ষরেখা কোন অনুপাতে বিভক্ত করে?",
          "options": [
            "5:2 অনুপাতে অন্তর্বিভক্ত",
            "5:2 অনুপাতে বহির্বিভক্ত",
            "2:5 অনুপাতে অন্তবির্ভক্ত",
            "2:5 অনুপাতে বহির্বিভক্ত"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "রেখা বিভাজন ও অনুপাত",
            "whyThisValue": "5:2 অনুপাতে বহির্বিভক্ত।",
            "steps": [
              "উভয় বিন্দুর কোটি ধনাত্মক হওয়ায় $x$-অক্ষ রেখাংশটিকে বহির্বিভক্ত করে। অনুপাত $= |y_1 : y_2| = 5 : 2$ (বহির্বিভক্ত)।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t2:q5",
          "formulaIndex": 0,
          "formulaLabel": "রেখা বিভাজন ও অনুপাত",
          "sourceTag": "JnU A 17-18"
        },
        {
          "typeId": 30302,
          "prompt": "একটি ত্রিভুজের দুইটি শীর্ষবিন্দু যথাক্রমে $(2, 7)$ ও $(6, 4)$ এবং ভরকেন্দ্র $(6, 4)$ হলে তৃতীয় শীর্ষবিন্দুর স্থানাঙ্ক কত?",
          "options": [
            "(0, 0)",
            "(18, 12)",
            "(10, 4)",
            "(4, 10)"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রেখা বিভাজন ও অনুপাত",
            "whyThisValue": "(10, 4)।",
            "steps": [
              "তৃতীয় শীর্ষ $(\\alpha, \\beta)$ হলে $\\frac{2+6+\\alpha}{3} = 6 \\Rightarrow \\alpha = 10$ এবং প্রশ্নের $(6, 4)$ অনুযায়ী $\\frac{7+4+\\beta}{3} = 4 \\Rightarrow \\beta = 1$। (শুদ্ধি নোট: প্রশ্নে দ্বিতীয় শীর্ষবিন্দু (6, 1)-এর বদলে (6, 4) মুদ্রিত হয়েছে; চর্চার ব্যাখ্যায় (6, 1) ধরে $\\beta = 4$ ও উত্তর (10, 4) পাওয়া গেছে)"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t2:q6",
          "formulaIndex": 0,
          "formulaLabel": "রেখা বিভাজন ও অনুপাত",
          "sourceTag": "JU A 24-25 [Set : 6]"
        },
        {
          "typeId": 30302,
          "prompt": "$(-2, 4)$ ও $(4, 2)$ বিন্দুদ্বয়ের সংযোগ রেখাংশকে অক্ষরেখা কী অনুপাতে বিভক্ত করে?",
          "options": [
            "2:1",
            "1:2",
            "3:4",
            "4:3"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "রেখা বিভাজন ও অনুপাত",
            "whyThisValue": "2:1।",
            "steps": [
              "$x$-অক্ষ দ্বারা বিভক্তির অনুপাত $= |y_1 : y_2| = 4 : 2 = 2 : 1$ (বহির্বিভক্ত), আর $y$-অক্ষ দ্বারা বিভক্তির অনুপাত $= |x_1 : x_2| = 2 : 4 = 1 : 2$ (অন্তর্বিভক্ত)। (শুদ্ধি নোট: প্রশ্নে কোন অক্ষ তা স্পষ্ট নেই; চর্চা $x$-অক্ষ ধরে 2:1 উত্তর করেছে)"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t2:q7",
          "formulaIndex": 0,
          "formulaLabel": "রেখা বিভাজন ও অনুপাত",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 30302,
          "prompt": "$(3, -1)$ এবং $(5, 2)$ বিন্দুদ্বয়ের সংযোগকারী সরলরেখাকে $3 : 4$ অনুপাতে বহিঃস্থভাবে বিভক্তকারী বিন্দুর স্থানাঙ্ক-",
          "options": [
            "$\\left(\\frac{17}{3}, 3\\right)$",
            "$\\left(\\frac{27}{7}, \\frac{2}{7}\\right)$",
            "$\\left(\\frac{27}{4}, \\frac{4}{3}\\right)$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "রেখা বিভাজন ও অনুপাত",
            "whyThisValue": "কোনোটিই নয়।",
            "steps": [
              "বহিঃস্থ বিভক্তকারী বিন্দুর স্থানাঙ্ক $= \\left(\\frac{3\\times 5 - 4\\times 3}{3-4}, \\frac{3\\times 2 - 4(-1)}{3-4}\\right) = (-3, -10)$, যা কোনো অপশনে নেই। (শুদ্ধি নোট: চর্চার ব্যাখ্যার প্রথম লাইনে ভুলবশত (-3, -2) লেখা হয়েছে, যদিও শেষে সঠিক মান (-3, -10) বের করা হয়েছে)"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t2:q8",
          "formulaIndex": 0,
          "formulaLabel": "রেখা বিভাজন ও অনুপাত",
          "sourceTag": "JU A 23-24 SET-N"
        },
        {
          "typeId": 30302,
          "prompt": "$ABC$ ত্রিভূজের $A(8, 2)$ এবং $BC$ বাহুর মধ্যবিন্দু $D(5, 2)$ হলে ত্রিভূজটির ভরকেন্দ্রের স্থানাংক কত?",
          "options": [
            "(2, 6)",
            "(6, 2)",
            "(6, 3)",
            "(3, 6)"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "রেখা বিভাজন ও অনুপাত",
            "whyThisValue": "(6, 2)।",
            "steps": [
              "ভরকেন্দ্র $AD$ মধ্যমাকে $2:1$ অনুপাতে অন্তর্বিভক্ত করে: $\\left(\\frac{2\\times 5 + 1\\times 8}{3}, \\frac{2\\times 2 + 1\\times 2}{3}\\right) = (6, 2)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t2:q9",
          "formulaIndex": 0,
          "formulaLabel": "রেখা বিভাজন ও অনুপাত",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 30302,
          "prompt": "একটি ত্রিভুজের ভরকেন্দ্র $(2, 0)$ এবং এর দুটি শীর্ষ বিন্দুর স্থানাঙ্ক $(1, 2)$ এবং $(3, -1)$ হলে তৃতীয় শীর্ষবিন্দুর স্থানাঙ্ক কোনটি?",
          "options": [
            "(1, -1)",
            "(-1, 1)",
            "(2, -1)",
            "(2, 2)"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রেখা বিভাজন ও অনুপাত",
            "whyThisValue": "(2, -1)।",
            "steps": [
              "$\\frac{1+3+x}{3} = 2 \\Rightarrow x = 2$ এবং $\\frac{2-1+y}{3} = 0 \\Rightarrow y = -1 \\therefore (2, -1)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t2:q10",
          "formulaIndex": 0,
          "formulaLabel": "রেখা বিভাজন ও অনুপাত",
          "sourceTag": "DC 24, JU A 22-23 SET-G"
        },
        {
          "typeId": 30302,
          "prompt": "যে বিন্দু $(1, 4)$ এবং $(9, -12)$ বিন্দুদ্বয়ের সংযোগকারী রেখাংশকে অন্তঃস্থভাবে $3 : 5$ অনুপাতে বিভক্ত করে তার স্থানাঙ্ক-",
          "options": [
            "(9, -12)",
            "(-2, 4)",
            "(-4, 2)",
            "(4, -2)"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "রেখা বিভাজন ও অনুপাত",
            "whyThisValue": "(4, -2)।",
            "steps": [
              "$x = \\frac{3\\times 9 + 5\\times 1}{8} = 4$, $y = \\frac{3(-12) + 5\\times 4}{8} = -2 \\therefore (4, -2)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t2:q11",
          "formulaIndex": 0,
          "formulaLabel": "রেখা বিভাজন ও অনুপাত",
          "sourceTag": "MBSTU A 15-16"
        },
        {
          "typeId": 30302,
          "prompt": "$Y$-অক্ষ থেকে $(7, 2)$ ও $(a, 5)$ বিন্দুদ্বয়ের দূরত্ব সমান হলে $a =$ কত?",
          "options": [
            "$\\frac{29}{7}$",
            "$\\frac{13}{3}$",
            "$\\pm 7$",
            "$\\frac{29}{7}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রেখা বিভাজন ও অনুপাত",
            "whyThisValue": "$\\pm 7$।",
            "steps": [
              "$Y$-অক্ষ থেকে দূরত্ব $= |x|$, তাই $|a| = |7| = 7 \\Rightarrow a = \\pm 7$। (শুদ্ধি নোট: অপশন ক ও ঘ হুবহু একই মুদ্রিত হয়েছে)"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t2:q12",
          "formulaIndex": 0,
          "formulaLabel": "রেখা বিভাজন ও অনুপাত",
          "sourceTag": "JUST A 16-17"
        },
        {
          "typeId": 30302,
          "prompt": "$(1, -1)$ ও $(8, 6)$ বিন্দুদ্বয়ের সংযোজক রেখাকে যে বিন্দু $3:4$ অনুপাতে অন্তর্বিভক্ত করে তা হল-",
          "options": [
            "(4, -2)",
            "(-4, -2)",
            "(-4, 2)",
            "(4, 2)"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "রেখা বিভাজন ও অনুপাত",
            "whyThisValue": "(4, 2)।",
            "steps": [
              "$x = \\frac{3\\times 8 + 4\\times 1}{7} = 4$, $y = \\frac{3\\times 6 + 4(-1)}{7} = 2 \\therefore (4, 2)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t2:q13",
          "formulaIndex": 0,
          "formulaLabel": "রেখা বিভাজন ও অনুপাত",
          "sourceTag": "JU A 15-16 SET 4, RU C 10-11, অসীম স্যার"
        },
        {
          "typeId": 30302,
          "prompt": "$\\triangle ABC$ এর ভরকেন্দ্র মূলবিন্দুতে এবং $A$ ও $B$ এর স্থানাঙ্ক যথাক্রমে $(4, -7)$ ও $(-2, 5)$ হলে $C$ এর স্থানাঙ্ক বের কর।",
          "options": [
            "(-1, 1)",
            "(-2, 2)",
            "(3, 4)",
            "(1, 3)"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "রেখা বিভাজন ও অনুপাত",
            "whyThisValue": "(-2, 2)।",
            "steps": [
              "$\\frac{4 - 2 + x}{3} = 0 \\Rightarrow x = -2$ এবং $\\frac{-7 + 5 + y}{3} = 0 \\Rightarrow y = 2 \\therefore C(-2, 2)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t2:q14",
          "formulaIndex": 0,
          "formulaLabel": "রেখা বিভাজন ও অনুপাত",
          "sourceTag": "RU H 12-13"
        },
        {
          "typeId": 30302,
          "prompt": "$(1, 2)$ ও $(6, -3)$ বিন্দুগামী সরলরেখা $(4, -1)$ বিন্দুতে যে অনুপাতে বিভক্ত হয় তা নির্ণয় কর।",
          "options": [
            "2:1",
            "2:3",
            "3:2",
            "5:3"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রেখা বিভাজন ও অনুপাত",
            "whyThisValue": "3:2।",
            "steps": [
              "$4 = \\frac{6m + n}{m + n} \\Rightarrow 4m + 4n = 6m + n \\Rightarrow 2m = 3n \\Rightarrow m : n = 3 : 2$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t2:q15",
          "formulaIndex": 0,
          "formulaLabel": "রেখা বিভাজন ও অনুপাত",
          "sourceTag": "SB 23, MB 22, MC 23, RU H 12-13"
        },
        {
          "typeId": 30302,
          "prompt": "কোনো ত্রিভুজের মধ্যমাত্রয়ের ছেদ বিন্দু কি অনুপাতে বিভক্ত হয়?",
          "options": [
            "1:3",
            "3:2",
            "2:1",
            "5:2"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রেখা বিভাজন ও অনুপাত",
            "whyThisValue": "2:1।",
            "steps": [
              "ত্রিভুজের মধ্যমাত্রয় তাদের ছেদবিন্দুতে (ভরকেন্দ্রে) $2:1$ অনুপাতে অন্তর্বিভক্ত হয়।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t2:q16",
          "formulaIndex": 0,
          "formulaLabel": "রেখা বিভাজন ও অনুপাত",
          "sourceTag": "RU F 14-15"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "ch03-straight-line:t3",
      "title": "ত্রিভুজের ক্ষেত্রফল",
      "questions": [
        {
          "typeId": 30303,
          "prompt": "$A(1, 3), B(-3, 5)$ ও $C(a, 7)$ বিন্দু তিনটি দ্বারা উৎপন্ন ত্রিভুজের ক্ষেত্রফল $5$ বর্গ একক হলে $C$ বিন্দুগামী মধ্যমার দৈর্ঘ্য কোনটি?",
          "options": [
            "$\\sqrt{110}$",
            "$\\sqrt{127}$",
            "$\\sqrt{130}$",
            "$\\sqrt{147}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "$\\sqrt{130}$।",
            "steps": [
              "$\\frac{1}{2}|-2-12-2a| = 5 \\Rightarrow |2a+14| = 10 \\Rightarrow a = -2, -12$। $AB$-এর মধ্যবিন্দু $M(-1, 4)$। $a = -12$ হলে $CM = \\sqrt{(-12+1)^2 + (7-4)^2} = \\sqrt{130}$ (আর $a = -2$ হলে $\\sqrt{10}$)।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q1",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "KUET 11-12, অসীম স্যার, FET 23-24"
        },
        {
          "typeId": 30303,
          "prompt": "কোনো ত্রিভুজের বাহুগুলো $13, 14, 15$ হলে ত্রিভুজটির ক্ষেত্রফল কত?",
          "options": [
            "82",
            "83",
            "84",
            "85"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "84।",
            "steps": [
              "$s = \\frac{13+14+15}{2} = 21$। ক্ষেত্রফল $= \\sqrt{21 \\times 8 \\times 7 \\times 6} = 84$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q2",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "MBSTU A 18-19"
        },
        {
          "typeId": 30303,
          "prompt": "$x + y + a = 0$ এবং $x - y + a = 0$ রেখা দুইটি $y$-অক্ষের সাথে যে ত্রিভুজ উৎপন্ন করে তার ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "$\\frac{1}{2}a^2$",
            "$\\frac{a}{2}$",
            "$a$",
            "$a^2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "$a^2$।",
            "steps": [
              "শীর্ষবিন্দুগুলো $(-a, 0), (0, -a), (0, a)$। সুতরাং ক্ষেত্রফল $= \\frac{1}{2} \\times 2|a| \\times |a| = a^2$ বর্গ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q3",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "RU C 24-25"
        },
        {
          "typeId": 30303,
          "prompt": "$2x + 3y - 1 = 0, x = 0, y = 0$ আবদ্ধ ত্রিভুজ এর ক্ষেত্রফল নির্ণয় কর।",
          "options": [
            "12 বর্গ একক",
            "$\\frac{1}{3}$ বর্গ একক",
            "$\\frac{1}{12}$ বর্গ একক",
            "3 বর্গ একক"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "$\\frac{1}{12}$ বর্গ একক।",
            "steps": [
              "$\\frac{x}{1/2} + \\frac{y}{1/3} = 1$, তাই ক্ষেত্রফল $= \\frac{1}{2} \\times \\frac{1}{2} \\times \\frac{1}{3} = \\frac{1}{12}$ বর্গ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q4",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "BUP FST 21-22"
        },
        {
          "typeId": 30303,
          "prompt": "ত্রিভূজের তিনটি শীর্ষবিন্দুর স্থানাংক $(3, 5), (-3, 3)$ এবং $(-1, 1)$ হলে ত্রিভুজটির ক্ষেত্রফল কত?",
          "options": [
            "20",
            "8",
            "14",
            "12"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "8।",
            "steps": [
              "ক্ষেত্রফল $= \\frac{1}{2}|3(3-1) + (-3)(1-5) + (-1)(5-3)| = \\frac{1}{2}|6 + 12 - 2| = 8$ বর্গ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q5",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "CU A 13-14, CU A 12-13, CU A 11-12, CU A 10-11, CU D 22-23(Morning), অসীম স্যার"
        },
        {
          "typeId": 30303,
          "prompt": "একটি ত্রিভুজের শীর্ষবিন্দুগুলো $A(x, y), B(1, 3), C(3, 1)$ হয় এবং যদি $x + y = 12$ হয়, তবে ত্রিভুজের ক্ষেত্রফল কত square unit?",
          "options": [
            "8",
            "6",
            "12",
            "9"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "8।",
            "steps": [
              "ক্ষেত্রফল $= \\frac{1}{2}|2x + 2y - 8| = \\frac{1}{2}|2(12) - 8| = \\frac{1}{2} \\times 16 = 8$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q6",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "PUST A 17-18"
        },
        {
          "typeId": 30303,
          "prompt": "$15x + 5y = 60$ সরলরেখাটি অক্ষদ্বয়ের সাথে যে ত্রিভুজ উৎপন্ন করে তার ক্ষেত্রফল কত?",
          "options": [
            "5",
            "6",
            "24",
            "48"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "24।",
            "steps": [
              "$\\frac{x}{4} + \\frac{y}{12} = 1$, তাই ক্ষেত্রফল $= \\frac{1}{2} \\times 4 \\times 12 = 24$ বর্গ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q7",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "অসীম স্যার"
        },
        {
          "typeId": 30303,
          "prompt": "$x + y - 4 = 0$ সরলরেখাটি অক্ষদ্বয়ের সাথে যে ত্রিভুজ তৈরি করে তার ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "4",
            "8",
            "16",
            "32"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "8।",
            "steps": [
              "$\\frac{x}{4} + \\frac{y}{4} = 1$, তাই ক্ষেত্রফল $= \\frac{1}{2} \\times 4 \\times 4 = 8$ বর্গ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q8",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "JB 22"
        },
        {
          "typeId": 30303,
          "prompt": "$P(6, 8), Q(4, 0)$ এবং $R(0, 0)$ শীর্ষবিন্দু বিশিষ্ট ত্রিভুজের ক্ষেত্রফল কোনটি?",
          "options": [
            "32 বর্গ একক",
            "16 বর্গ একক",
            "12 বর্গ একক",
            "24 বর্গ একক"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "16 বর্গ একক।",
            "steps": [
              "$\\Delta PQR = \\frac{1}{2}|4 \\times 8 - 0 \\times 6| = 16$ বর্গ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q9",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "DU A 14-15, JU A 23-24 SET-M, JU A 15-16 SET 4, অসীম স্যার"
        },
        {
          "typeId": 30303,
          "prompt": "$5x + 4y - 20 = 0$ সরল রেখাটি অক্ষদ্বয়ের সাথে যে ত্রিভুজ উৎপন্ন করে, তার ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "10",
            "20",
            "0",
            "9"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "10।",
            "steps": [
              "$\\frac{x}{4} + \\frac{y}{5} = 1$, তাই ক্ষেত্রফল $= \\frac{1}{2} \\times 4 \\times 5 = 10$ বর্গ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q10",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "RU C 15-16, PUST A 16-17"
        },
        {
          "typeId": 30303,
          "prompt": "$(0, 0), (3, 3), (3, -5)$ বিন্দুগুলো দ্বারা গঠিত ত্রিভুজের ক্ষেত্রফল কোনটি?",
          "options": [
            "10",
            "11",
            "12",
            "13"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "12।",
            "steps": [
              "ক্ষেত্রফল $= \\frac{1}{2}|3(-5) - 3(3)| = \\frac{1}{2}|-24| = 12$। (শুদ্ধি নোট: ট্যাগে JU A 18-10 সম্ভবত 18-19-এর টাইপো)"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q11",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "JU A 18-10 SET D"
        },
        {
          "typeId": 30303,
          "prompt": "$x$-অক্ষ, $y$-অক্ষ, $x = P$ ও $y = q$ দ্বারা সীমাবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত?",
          "options": [
            "$\\frac{1}{2}pq$",
            "$p^2q^2$",
            "$pq$",
            "$2pq$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "$pq$।",
            "steps": [
              "রেখা চারটি $p$ দৈর্ঘ্য ও $q$ প্রস্থবিশিষ্ট আয়তক্ষেত্র গঠন করে, যার ক্ষেত্রফল $pq$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q12",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "RU C 13-14"
        },
        {
          "typeId": 30303,
          "prompt": "$\\frac{x}{2} + \\frac{y}{5} = 1$, $x$ অক্ষরেখা ও $y$-অক্ষরেখা দ্বারা আবদ্ধ ক্ষেত্রফল কোনটি?",
          "options": [
            "5",
            "10",
            "$\\frac{1}{10}$",
            "7"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "5।",
            "steps": [
              "ক্ষেত্রফল $= \\frac{1}{2} \\times 2 \\times 5 = 5$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q13",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "JU A 17-18 SET 5"
        },
        {
          "typeId": 30303,
          "prompt": "$ax + y = a$ সরলরেখা $x$ ও $y$ অক্ষকে $A$ ও $B$ বিন্দুতে এমনভাবে ছেদ করে যেনো মূলবিন্দু $O$ হলে $4OA = 3OB$ হয়। $AOB$ ত্রিভুজের ক্ষেত্রফল কত?",
          "options": [
            "$\\frac{3}{4}$",
            "$\\frac{3}{8}$",
            "$\\frac{2}{3}$",
            "$\\frac{8}{3}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "$\\frac{2}{3}$।",
            "steps": [
              "$\\frac{x}{1} + \\frac{y}{a} = 1 \\Rightarrow OA = 1, OB = a$। শর্তমতে $4(1) = 3a \\Rightarrow a = \\frac{4}{3}$। সুতরাং ক্ষেত্রফল $= \\frac{1}{2} \\times 1 \\times \\frac{4}{3} = \\frac{2}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q14",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "RU H 14-15"
        },
        {
          "typeId": 30303,
          "prompt": "$x = 8y, y = 8$ এবং $x$ অক্ষ দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত?",
          "options": [
            "128",
            "256",
            "112",
            "64"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "256।",
            "steps": [
              "$y$-অক্ষের সাথে আবদ্ধ ত্রিভুজের ক্ষেত্রফল $= \\int_0^8 8y,dy = [4y^2]_0^8 = 256$ (ভূমি $= 64$, উচ্চতা $= 8 \\Rightarrow \\frac{1}{2}\\times 64 \\times 8 = 256$)। (শুদ্ধি নোট: প্রশ্নে \"x অক্ষ\" মুদ্রিত হলেও $x=8y, y=8$ ও $y$-অক্ষ দ্বারা আবদ্ধ ত্রিভুজের ক্ষেত্রফল $256$)"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q15",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "JU A 13-14 SET 1"
        },
        {
          "typeId": 30303,
          "prompt": "$(k, 4), (-2, 4)$ এবং মূলবিন্দু দ্বারা গঠিত ত্রিভুজের ক্ষেত্রফল $10$ বর্গ একক হলে $k$ এর মান কত?",
          "options": [
            "-3 অথবা -7",
            "-3",
            "-7 অথবা 3",
            "7"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "-7 অথবা 3।",
            "steps": [
              "$\\frac{1}{2}|4k + 8| = 10 \\Rightarrow 4k + 8 = \\pm 20 \\Rightarrow k = 3, -7$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q16",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "JU A 13-14 SET 3"
        },
        {
          "typeId": 30303,
          "prompt": "$3x + 4y - 6a = 0$ রেখাটি অক্ষদ্বয়ের সাথে যে কোণ তৈরি করে তার ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "$3a^2$",
            "$\\frac{3}{2}a$",
            "$\\frac{3}{2}a^2$",
            "$3a$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "$\\frac{3}{2}a^2$।",
            "steps": [
              "$\\frac{x}{2a} + \\frac{y}{3a/2} = 1$, তাই ক্ষেত্রফল $= \\frac{1}{2} \\times 2a \\times \\frac{3a}{2} = \\frac{3}{2}a^2$। (শুদ্ধি নোট: প্রশ্নে \"ত্রিভুজ\"-এর স্থলে \"কোণ\" মুদ্রণ ত্রুটি)"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q17",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "JU A 13-14 SET 3"
        },
        {
          "typeId": 30303,
          "prompt": "$(-2, -3), (-3, 9)$ এবং $(0, 0)$ বিন্দুত্রয় কোন ত্রিভুজের শীর্ষবিন্দু হলে ত্রিভুজটির ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "$\\frac{27}{2}$",
            "$-\\frac{27}{2}$",
            "$\\frac{9}{2}$",
            "27"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "$\\frac{27}{2}$।",
            "steps": [
              "ক্ষেত্রফল $= \\frac{1}{2}|(-2)(9) - (-3)(-3)| = \\frac{1}{2}|-18 - 9| = \\frac{27}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q18",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "JU A 12-13 SET 1, JU A 12-13 SET 3"
        },
        {
          "typeId": 30303,
          "prompt": "$x + y = 3$ রেখাটি অক্ষদ্বয়ের সাথে যে ক্ষেত্র তৈরি করে তার কত বর্গ একক?",
          "options": [
            "$\\frac{9}{2}$",
            "4",
            "9",
            "$\\frac{9}{4}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "$\\frac{9}{2}$।",
            "steps": [
              "$\\frac{x}{3} + \\frac{y}{3} = 1$, তাই ক্ষেত্রফল $= \\frac{1}{2} \\times 3 \\times 3 = \\frac{9}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q19",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "JU A 12-13 SET 1, JU A 12-13 SET 3"
        },
        {
          "typeId": 30303,
          "prompt": "কোন ত্রিভুজের শীর্ষবিন্দু $(-1, -2), (2, 5)$ এবং $(3, 10)$ হলে তার ক্ষেত্রফল-",
          "options": [
            "10 sq.units",
            "15 sq.units",
            "4 sq.units",
            "18 sq.units"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "4 sq.units।",
            "steps": [
              "ক্ষেত্রফল $= \\frac{1}{2}|-1(5-10) + 2(2-3) + 1(20-15)| = \\frac{1}{2}|5 - 2 + 5| = 4$ বর্গ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q20",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "DU A 03-04, RU F 12-13"
        },
        {
          "typeId": 30303,
          "prompt": "যদি $(-5, 1), (4, 5)$ ও $(7, -4)$ বিন্দু তিনটি একটি ত্রিভুজের শীর্ষবিন্দু হয় তবে, ত্রিভুজের ক্ষেত্রফল কত?",
          "options": [
            "$48\\frac{1}{2}$",
            "$46\\frac{1}{2}$",
            "50",
            "$71\\frac{1}{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "$46\\frac{1}{2}$।",
            "steps": [
              "ক্ষেত্রফল $= \\frac{1}{2}\\left|\\begin{vmatrix} -5 & 1 & 1 \\\\ 4 & 5 & 1 \\\\ 7 & -4 & 1 \\end{vmatrix}\\right| = \\frac{1}{2}|-45 - (-3) + (-51)| = \\frac{93}{2} = 46\\frac{1}{2}$ বর্গ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q21",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "DU A 01-02"
        },
        {
          "typeId": 30303,
          "prompt": "$x = 0, x = 4, y = 2$ এবং $y = 8$ রেখাগুলো দ্বারা আবদ্ধ এলাকার ক্ষেত্রফল কত?",
          "options": [
            "24",
            "32",
            "12",
            "8"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "24।",
            "steps": [
              "দৈর্ঘ্য $= 4 - 0 = 4$ এবং প্রস্থ $= 8 - 2 = 6$, তাই ক্ষেত্রফল $= 4 \\times 6 = 24$ বর্গ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q22",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "JU 25-26 (A Unit-Set J)"
        },
        {
          "typeId": 30303,
          "prompt": "$ABCD$ চতুর্ভুজের শীর্ষবিন্দুগুলো যথাক্রমে $(a, 0), (-b, 0), (0, a), (0, -b)$; $\\Delta ACBD$ এর ক্ষেত্রফল-",
          "options": [
            "$\\frac{(a+b)^2}{2}$",
            "$\\frac{1}{2}|a^2 - b^2|$",
            "$(a+b)$",
            "0"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "$\\frac{(a+b)^2}{2}$।",
            "steps": [
              "শীর্ষগুলো ঘড়ির কাঁটার বিপরীতে $(a, 0), (0, a), (-b, 0), (0, -b)$ সাজিয়ে ক্ষেত্রফল $= \\frac{1}{2}(a+b)(a+b) = \\frac{(a+b)^2}{2}$। (শুদ্ধি নোট: প্রশ্নে চতুর্ভুজ $ACBD$-এর আগে $\\Delta$ চিহ্ন মুদ্রণ ত্রুটি)"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q23",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "JU A 10-11 SET 1"
        },
        {
          "typeId": 30303,
          "prompt": "একটি সামন্তরিকের একটি কর্ণের প্রান্তবিন্দুদ্বয়ের স্থানাংক $(3, -4), (-6, 5)$ এর ৩য় শীর্ষবিন্দু $(-2, -1)$ হলে ৪র্থ শীর্ষবিন্দুর স্থানাংক-",
          "options": [
            "(1, -2)",
            "(0, -2)",
            "(-1, 2)",
            "(-1, 1)"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "(-1, 2)।",
            "steps": [
              "চতুর্থ শীর্ষবিন্দু $= (3 + (-6) - (-2), -4 + 5 - (-1)) = (-1, 2)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q24",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "JU A 10-11 SET 5"
        },
        {
          "typeId": 30303,
          "prompt": "$(-k, 2), (0, -5)$ এবং $(2-k, 3)$ বিন্দুত্রয় সমরেখ হলে $k = ?$",
          "options": [
            "0",
            "5",
            "-12",
            "-14"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "-14।",
            "steps": [
              "সমরেখ শর্তে $-k(-5-3) + 0(3-2) + (2-k)(2+5) = 0 \\Rightarrow 8k + 14 - 7k = 0 \\Rightarrow k = -14$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q25",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "RU C 25-26 (Shift-1)"
        },
        {
          "typeId": 30303,
          "prompt": "$(a, 0), (0, b)$ এবং $(1, 1)$ বিন্দু তিনটি সমরেখ হওয়ার শর্ত কোনটি?",
          "options": [
            "$a + b = 1$",
            "$\\frac{1}{a} + \\frac{1}{b} = 1$",
            "$a - b = 1$",
            "$\\frac{1}{a} - \\frac{1}{b} = 1$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "$\\frac{1}{a} + \\frac{1}{b} = 1$।",
            "steps": [
              "$(a, 0)$ ও $(0, b)$ বিন্দুগামী রেখা $\\frac{x}{a} + \\frac{y}{b} = 1$। এতে $(1, 1)$ বসালে $\\frac{1}{a} + \\frac{1}{b} = 1$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q26",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "BUP FST 24-25"
        },
        {
          "typeId": 30303,
          "prompt": "$(-k, 2), (0, -5)$ এবং $(2-k, 3)$ বিন্দুত্রয় সমরেখ হলে $k$-এর মান হবে-",
          "options": [
            "0",
            "5",
            "-14",
            "-12"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "-14।",
            "steps": [
              "$-k(-8) + (2-k)(7) = 0 \\Rightarrow k + 14 = 0 \\Rightarrow k = -14$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q27",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "RU C 24-25"
        },
        {
          "typeId": 30303,
          "prompt": "$p$ এর কোন মানের জন্য $(p^2, 2), (p, 1)$ এবং $(0, 0)$ বিন্দুত্রয় সমরেখ হবে?",
          "options": [
            "2, 2",
            "0, -1",
            "0, -2",
            "0, 2"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "0, 2।",
            "steps": [
              "$\\begin{vmatrix} p^2 & 2 \\\\ p & 1 \\end{vmatrix} = 0 \\Rightarrow p^2 - 2p = 0 \\Rightarrow p = 0, 2$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q28",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "BUET 6-7, JU A 23-24 SET-P, PUST A 16-17"
        },
        {
          "typeId": 30303,
          "prompt": "$3x + 5y = 2, 2x + 3y = 0, ax + by = 1$ সমবিন্দুগামী হলে, $a$ এবং $b$ এর সম্পর্ক-",
          "options": [
            "4a-6b=1",
            "4a-6b=2",
            "6a-4b=-1",
            "6a-4b=2"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "6a-4b=-1।",
            "steps": [
              "প্রথম দুটি রেখার ছেদবিন্দু $(-6, 4)$। এটি তৃতীয় সমীকরণে বসালে $-6a + 4b = 1 \\Rightarrow 6a - 4b = -1$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q29",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "AHC 23, DU A 14-15, অসীম স্যার, কেতাব স্যার"
        },
        {
          "typeId": 30303,
          "prompt": "$(2, 2-2x), (1, 2)$ এবং $(2, b-2x)$ বিন্দুগুলো সমরেখ হলে, $b$ এর মান-",
          "options": [
            "-1",
            "1",
            "2",
            "-2"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "2।",
            "steps": [
              "প্রথম ও তৃতীয় বিন্দুর ভুজ $2$, অথচ দ্বিতীয় বিন্দুর ভুজ $1 \\neq 2$। তাই তিনটি বিন্দু সমরেখ হতে হলে প্রথম ও তৃতীয় বিন্দু অভিন্ন হতে হবে: $2 - 2x = b - 2x \\Rightarrow b = 2$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q30",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "DU A 06-07"
        },
        {
          "typeId": 30303,
          "prompt": "$(x, y), (2, 3)$ এবং $(5, 1)$ একই সরলরেখায় অবস্থিত হলে --",
          "options": [
            "2x + 3y - 13 = 0",
            "4x + 3y - 17 = 0",
            "3x + 4y + 17 = 0",
            "3x + 4y - 17 = 0"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিভুজের ক্ষেত্রফল",
            "whyThisValue": "2x + 3y - 13 = 0।",
            "steps": [
              "$\\begin{vmatrix} x-2 & y-3 \\\\ 2-5 & 3-1 \\end{vmatrix} = 0 \\Rightarrow 2(x-2) + 3(y-3) = 0 \\Rightarrow 2x + 3y - 13 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t3:q31",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজের ক্ষেত্রফল",
          "sourceTag": "DU A 05-06, JnU A 15-16, অসীম স্যার"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "ch03-straight-line:t4",
      "title": "সরলরেখার সঞ্চারপথ",
      "questions": [
        {
          "typeId": 30304,
          "prompt": "যদি $P$ এর স্থানাঙ্ক $(a\\sin\\theta, b\\cos\\theta)$ হয় তাহলে $P$ এর সঞ্চারপথ হবে একটি……",
          "options": [
            "অধিবৃত্ত",
            "উপবৃত্ত",
            "বৃত্ত",
            "সরলরেখা"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সঞ্চারপথ",
            "whyThisValue": "উপবৃত্ত।",
            "steps": [
              "$\\frac{x}{a} = \\sin\\theta, \\frac{y}{b} = \\cos\\theta \\Rightarrow \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, যা একটি উপবৃত্ত।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t4:q1",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সঞ্চারপথ",
          "sourceTag": "CU A 23-24"
        },
        {
          "typeId": 30304,
          "prompt": "একটি বিন্দু ক এমনভাবে চলমান যে তা অপর দুটি বিন্দু খ ও গ থেকে সর্বদা সমদূরবর্তী থাকে। কোনটি ক বিন্দুর সঞ্চারপথকে সর্বোৎকৃষ্ট পন্থায় বর্ণনা করে?",
          "options": [
            "বিন্দু",
            "বৃত্ত",
            "অধিবৃত্ত",
            "সরলরেখা"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরলরেখার সঞ্চারপথ",
            "whyThisValue": "সরলরেখা।",
            "steps": [
              "দুটি নির্দিষ্ট বিন্দু হতে সর্বদা সমদূরবর্তী বিন্দুর সঞ্চারপথ ওই বিন্দুদ্বয়ের সংযোগ রেখাংশের লম্বদ্বিখণ্ডক, অর্থাৎ একটি সরলরেখা।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t4:q2",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সঞ্চারপথ",
          "sourceTag": "KhU A 17-18"
        },
        {
          "typeId": 30304,
          "prompt": "$(a, 0)$ বিন্দু ও $x + a = 0$ রেখা থেকে সমদূরবর্তী সঞ্চারপথ কোনটি?",
          "options": [
            "$y^2 = -4ax$",
            "$x^2 = -4ay$",
            "$y^2 = 4ax$",
            "$x^2 = 4ay$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সরলরেখার সঞ্চারপথ",
            "whyThisValue": "$y^2 = 4ax$।",
            "steps": [
              "$(x-a)^2 + y^2 = (x+a)^2 \\Rightarrow y^2 = 4ax$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t4:q3",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সঞ্চারপথ",
          "sourceTag": "CU A 21-22"
        },
        {
          "typeId": 30304,
          "prompt": "একটি সেট এমনভাবে গঠন করা হয়েছে যে $x$ অক্ষরেখা হতে এর যেকোনো বিন্দুর দূরত্ব মূল বিন্দু থেকে তার দূরত্বের অর্ধেক। সঞ্চারপথটি কী হবে?",
          "options": [
            "$x^3 + y^3 = 9$",
            "$x^2 + 3y^2 = 0$",
            "$3x^2 - y^2 = 0$",
            "$x^2 - 3y^2 = 0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরলরেখার সঞ্চারপথ",
            "whyThisValue": "$x^2 - 3y^2 = 0$।",
            "steps": [
              "$|y| = \\frac{\\sqrt{x^2+y^2}}{2} \\Rightarrow 4y^2 = x^2 + y^2 \\Rightarrow x^2 - 3y^2 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t4:q4",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সঞ্চারপথ",
          "sourceTag": "BUP FST 19 20"
        },
        {
          "typeId": 30304,
          "prompt": "একটি চলমান বিন্দুর ভুজ ও কোটি সমান হলে বিন্দুটির সঞ্চার পথের সমীকরণ-",
          "options": [
            "$x + y = 0$",
            "$x - y = 0$",
            "$x - y = 1$",
            "$x + y = 1$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সঞ্চারপথ",
            "whyThisValue": "$x - y = 0$।",
            "steps": [
              "ভুজ ও কোটি সমান অর্থ $x = y \\Rightarrow x - y = 0$। (শুদ্ধি নোট: চর্চার ব্যাখ্যায় $y = mx + x$ লিখে অযথা জটিল করা হয়েছে; সরাসরি $x = y \\Rightarrow x - y = 0$)"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t4:q5",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সঞ্চারপথ",
          "sourceTag": "SSNIC 23, GST A 21-22, অসীম স্যার"
        },
        {
          "typeId": 30304,
          "prompt": "$f(x) = 1 + x^3$ বক্ররেখাটির সাথে $x$-অক্ষের ছেদবিন্দুর সংখ্যা-",
          "options": [
            "0",
            "1",
            "3",
            "2"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সঞ্চারপথ",
            "whyThisValue": "1।",
            "steps": [
              "$x$-অক্ষে $y = 0 \\Rightarrow x^3 = -1$, যার একটিমাত্র বাস্তব মূল $x = -1$। তাই ছেদবিন্দুর সংখ্যা $1$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t4:q6",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সঞ্চারপথ",
          "sourceTag": "DU A 18-19"
        },
        {
          "typeId": 30304,
          "prompt": "$(x, y)$ বিন্দুটি $(a, 0)$ বিন্দু ও $x + a = 0$ রেখা হতে সমদূরবর্তী; বিন্দুটির সঞ্চারপথ-",
          "options": [
            "একটি পরাবৃত্ত",
            "একটি উপবৃত্ত",
            "একটি বৃত্ত",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সরলরেখার সঞ্চারপথ",
            "whyThisValue": "একটি পরাবৃত্ত।",
            "steps": [
              "$(a, 0)$ উপকেন্দ্র এবং $x + a = 0$ নিয়ামক রেখা হওয়ায় সঞ্চারপথটি একটি পরাবৃত্ত ($y^2 = 4ax$)।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t4:q7",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সঞ্চারপথ",
          "sourceTag": "JU A 10-11 SET 5, JU A 10-11 SET 1"
        },
        {
          "typeId": 30304,
          "prompt": "$ABC$ ত্রিভুজের $AB, BC$ বাহুদ্বারা দুইটি বলের মান, দিক ও ভাব সূচিত হল। তাদের লব্ধি ত্রিভুজটির পরিকেন্দ্রগামী হলে, ত্রিভুজটি কেমন হবে?",
          "options": [
            "সমবাহু",
            "সমদ্বিবাহু",
            "বিষমবাহু",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সঞ্চারপথ",
            "whyThisValue": "সমদ্বিবাহু।",
            "steps": [
              "লব্ধি পরিকেন্দ্রগামী হলে $AB = BC$ হতে হয়, তাই ত্রিভুজটি সমদ্বিবাহু। (শুদ্ধি নোট: এটি স্থিতিবিদ্যা/ভেক্টর-সংক্রান্ত প্রশ্ন, সরলরেখার সঞ্চারপথ টপিকে অপ্রাসঙ্গিকভাবে যুক্ত হয়েছে)"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t4:q8",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সঞ্চারপথ",
          "sourceTag": "RU F 14-15"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "ch03-straight-line:t5",
      "title": "সরলরেখার সমীকরণ",
      "questions": [
        {
          "typeId": 30305,
          "prompt": "$\\left(-\\frac{1}{2}\\right)$ ঢালবিশিষ্ট সরলরেখার উপর লম্ব এবং $(2, -3)$ বিন্দুগামী সরলরেখার সমীকরণ—",
          "options": [
            "$2x+y+7=0$",
            "$2x-y-7=0$",
            "$2x-y+7=0$",
            "$2x-y-1=0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$2x-y-7=0$।",
            "steps": [
              "লম্ব রেখার ঢাল $m_2 = -\\frac{1}{-1/2} = 2$। $(2, -3)$ বিন্দুগামী সমীকরণ: $y - (-3) = 2(x - 2) \\Rightarrow y + 3 = 2x - 4 \\Rightarrow 2x - y - 7 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q1",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "FET 22-23"
        },
        {
          "typeId": 30305,
          "prompt": "$(0, 2)$ এবং $(-2, 0)$ বিন্দুগামী সরলরেখা $x$ অক্ষের ধনাত্মক দিকের সাথে কত ডিগ্রি কোণ উৎপন্ন করে?",
          "options": [
            "$120^\\circ$",
            "$90^\\circ$",
            "$60^\\circ$",
            "$45^\\circ$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$45^\\circ$।",
            "steps": [
              "ঢাল $m = \\frac{0 - 2}{-2 - 0} = \\frac{-2}{-2} = 1$। $\\tan\\theta = 1 \\Rightarrow \\theta = 45^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q2",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "JnU A 25-26"
        },
        {
          "typeId": 30305,
          "prompt": "মূলবিন্দুগামী এবং $x$-অক্ষের ধনাত্মক দিকের সাথে $60^\\circ$ কোণ উৎপন্নকারী সরলরেখার সমীকরণ",
          "options": [
            "$\\sqrt{3}x - y = 0$",
            "$\\sqrt{3}y - x = 0$",
            "$y + \\sqrt{3}x = 0$",
            "$\\sqrt{3}y + x = 0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$\\sqrt{3}x - y = 0$।",
            "steps": [
              "মূলবিন্দুগামী সরলরেখার সমীকরণ $y = mx = (\\tan 60^\\circ)x = \\sqrt{3}x \\Rightarrow \\sqrt{3}x - y = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q3",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "CU A 25-26"
        },
        {
          "typeId": 30305,
          "prompt": "$2x - 3y + 6 = 0$ রেখাটির ঢাল কত?",
          "options": [
            "$-\\frac{3}{2}$",
            "$-\\frac{2}{3}$",
            "$\\frac{2}{3}$",
            "$\\frac{3}{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$\\frac{2}{3}$।",
            "steps": [
              "$2x - 3y + 6 = 0 \\Rightarrow y = \\frac{2}{3}x + 2$। সুতরাং ঢাল $m = \\frac{2}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q4",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "FET 22-23"
        },
        {
          "typeId": 30305,
          "prompt": "$\\frac{1}{2}$ ঢালবিশিষ্ট একটি সরলরেখা $(3, -2)$ বিন্দুগামী দ্বিতীয় একটি সরলরেখার সাথে লম্ব। নিচের কোন রেখাটি দ্বিতীয় রেখাটির সাথে সমান্তরাল?",
          "options": [
            "$2y-x-3=0$",
            "$y=2x-1$",
            "$2x+y-4=0$",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$2x+y-4=0$।",
            "steps": [
              "প্রথম রেখার ঢাল $m_1 = \\frac{1}{2}$ হলে লম্ব দ্বিতীয় রেখার ঢাল $m_2 = -2$। $(3, -2)$ বিন্দুগামী সমীকরণ: $y + 2 = -2(x - 3) \\Rightarrow 2x + y - 4 = 0$। এর সমান্তরাল রেখার ঢালও $-2$ হতে হবে, যা অপশন (গ)-এ রয়েছে।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q5",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "CU A 24-25"
        },
        {
          "typeId": 30305,
          "prompt": "$4x + 3y = 12$ সরলরেখা দ্বারা অক্ষদ্বয়ের মধ্যবর্তী খন্ডিতাংশের দৈর্ঘ্য -",
          "options": [
            "$2$",
            "$3$",
            "$4$",
            "$5$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$5$।",
            "steps": [
              "$4x + 3y = 12 \\Rightarrow \\frac{x}{3} + \\frac{y}{4} = 1$। অক্ষদ্বয়ের মধ্যবর্তী খন্ডিতাংশের দৈর্ঘ্য $= \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q6",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "GST A 24-25"
        },
        {
          "typeId": 30305,
          "prompt": "$y = mx + c$ সাধারণ সমীকরণে $m < 0$ হলে সরলরেখাটি অক্ষের ধনাত্মক দিকের সাথে কি ধরণের কোণ তৈরি করে?",
          "options": [
            "সূক্ষ্মকোণ",
            "সরলকোণ",
            "সমকোণ",
            "স্থূলকোণ"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "স্থূলকোণ।",
            "steps": [
              "$m = \\tan\\theta < 0$ হলে $90^\\circ < \\theta < 180^\\circ$, অর্থাৎ রেখাটি $x$-অক্ষের ধনাত্মক দিকের সাথে স্থূলকোণ উৎপন্ন করে।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q7",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "CU A 24-25"
        },
        {
          "typeId": 30305,
          "prompt": "$y = mx + c$ সরল রেখাটির ক্ষেত্রে- i. রেখাটি মূলবিন্দু গামী ii. $m$ হলো রেখার ঢাল iii. $c$ হলো $y$ অক্ষের খণ্ডিতাংশের দৈর্ঘ্য। নিচের কোনটি সঠিক?",
          "options": [
            "i ও ii",
            "ii ও iii",
            "i ও iii",
            "i, ii ও iii"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "ii ও iii।",
            "steps": [
              "$y = mx + c$ সমীকরণে $m$ হলো রেখার ঢাল এবং $c$ হলো $y$-অক্ষের ছেদাংশ; $c \\neq 0$ হলে রেখাটি মূলবিন্দুগামী হয় না।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q8",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ"
        },
        {
          "typeId": 30305,
          "prompt": "$\\sqrt{3}y - x + 5 = 0$ সরলরেখাটি $y$-অক্ষের সাথে যে কোণ উৎপন্ন করে তার মান-",
          "options": [
            "$45^\\circ$",
            "$60^\\circ$",
            "$30^\\circ$",
            "$90^\\circ$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$60^\\circ$।",
            "steps": [
              "$y = \\frac{1}{\\sqrt{3}}x - \\frac{5}{\\sqrt{3}} \\Rightarrow m = \\frac{1}{\\sqrt{3}} = \\tan 30^\\circ$। রেখাটি $x$-অক্ষের সাথে $30^\\circ$ কোণ উৎপন্ন করে, তাই $y$-অক্ষের সাথে উৎপন্ন কোণ $= 90^\\circ - 30^\\circ = 60^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q9",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ"
        },
        {
          "typeId": 30305,
          "prompt": "$A(h, k)$ বিন্দুটি $6x - y = 1$ রেখার উপর অবস্থিত এবং $B(k, h)$ বিন্দুটি $2x - 5y = 5$ রেখার উপর অবস্থিত হলে, $AB$ রেখাটির সমীকরণ -",
          "options": [
            "$x+y=6$",
            "$3x-5y-5=0$",
            "$2x-5y+5=0$",
            "$2x-5y-5=0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$x+y=6$।",
            "steps": [
              "$6h - k = 1 \\Rightarrow k = 6h - 1$ এবং $2k - 5h = 5 \\Rightarrow 2(6h-1) - 5h = 5 \\Rightarrow 7h = 7 \\Rightarrow h = 1, k = 5$। সুতরাং $A(1, 5)$ এবং $B(5, 1)$। $AB$ রেখার সমীকরণ: $\\frac{y-5}{5-1} = \\frac{x-1}{1-5} \\Rightarrow y-5 = -(x-1) \\Rightarrow x+y = 6$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q10",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ"
        },
        {
          "typeId": 30305,
          "prompt": "একটি সরলরেখা অক্ষদ্বয়ের সাথে $\\frac{50}{\\sqrt{3}}$ বর্গ একক ক্ষেত্রফল বিশিষ্ট ত্রিভুজ সৃষ্টি করে এবং মূলবিন্দু হতে এর উপর অঙ্কিত লম্ব $X$ অক্ষের সাথে $30^\\circ$ কোণ উৎপন্ন করলে রেখাটির সমীকরণ কী হবে?",
          "options": [
            "$x\\sqrt{3}+y=\\pm 10$",
            "$x+y\\sqrt{3}=\\pm 10$",
            "$x\\sqrt{3}+y\\sqrt{3}=\\pm 10$",
            "$x+y=\\pm 10\\sqrt{3}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$x\\sqrt{3}+y=\\pm 10$।",
            "steps": [
              "লম্ব আকারের সমীকরণ $x\\cos 30^\\circ + y\\sin 30^\\circ = P \\Rightarrow \\frac{\\sqrt{3}}{2}x + \\frac{1}{2}y = P \\Rightarrow \\frac{x}{2P/\\sqrt{3}} + \\frac{y}{2P} = 1$। ত্রিভুজের ক্ষেত্রফল $= \\frac{1}{2} \\cdot \\frac{2P}{\\sqrt{3}} \\cdot 2P = \\frac{50}{\\sqrt{3}} \\Rightarrow 2P^2 = 50 \\Rightarrow P = \\pm 5$। সুতরাং সমীকরণ $\\sqrt{3}x + y = \\pm 10$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q11",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "KhU A 18-19"
        },
        {
          "typeId": 30305,
          "prompt": "একটি সরলরেখা $(1, -2)$ বিন্দুগামী ও অক্ষদ্বয় হতে সমান অংশ ও একই চিহ্নে খণ্ডিত করলে রেখাটির ঢাল হলো-",
          "options": [
            "$45^\\circ$",
            "$60^\\circ$",
            "$30^\\circ$",
            "$135^\\circ$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$135^\\circ$।",
            "steps": [
              "$\\frac{x}{a} + \\frac{y}{a} = 1 \\Rightarrow x + y = a$, যার ঢাল $m = -1 = \\tan 135^\\circ$। (শুদ্ধি নোট: প্রশ্নে ঢাল চাইলেও অপশনগুলোতে ঢালকোণ দেওয়া হয়েছে; $m = -1$ এর জন্য ঢালকোণ $135^\\circ$।)"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q12",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "FET 20-21"
        },
        {
          "typeId": 30305,
          "prompt": "$(3, -1)$ ও $(4, -2)$ বিন্দুদ্বয়ের সংযোগ রেখা $x$ অক্ষের সাথে কত কোণ উৎপন্ন করবে?",
          "options": [
            "$30^\\circ$",
            "$75^\\circ$",
            "$105^\\circ$",
            "$135^\\circ$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$135^\\circ$।",
            "steps": [
              "ঢাল $m = \\frac{-2 - (-1)}{4 - 3} = -1$। $\\tan\\theta = -1 \\Rightarrow \\theta = 135^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q13",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "RUET 14-15, CU A 23-24"
        },
        {
          "typeId": 30305,
          "prompt": "$x = 1, x = 5, Y = 4$ এবং $y = 8$ রেখাগুলো দ্বারা গঠিত চতুর্ভুজের একটি কর্ণের ঢাল হবে-",
          "options": [
            "$0$",
            "$\\frac{1}{2}$",
            "$1$",
            "$-\\frac{1}{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$1$।",
            "steps": [
              "রেখা চারটি দ্বারা গঠিত বর্গক্ষেত্রের শীর্ষবিন্দুগুলো $(1, 4), (5, 4), (5, 8)$ এবং $(1, 8)$। কর্ণদ্বয়ের ঢাল $\\frac{8 - 4}{5 - 1} = 1$ এবং $\\frac{8 - 4}{1 - 5} = -1$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q14",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "RU C 24-25"
        },
        {
          "typeId": 30305,
          "prompt": "$3x + 7y = 21$ এবং $2ax - 3by + 6 = 0$ সমীকরণদ্বয় একই সরলরেখা প্রকাশ করলে $a$ এবং $b$ এর মান কত?",
          "options": [
            "$a = 1, b = 2$",
            "$a = -\\frac{3}{7}, b = \\frac{2}{3}$",
            "$a = 0, b = 1$",
            "$a = \\frac{1}{2}, b = 4$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$a = -\\frac{3}{7}, b = \\frac{2}{3}$।",
            "steps": [
              "একই সরলরেখা হওয়ার শর্ত: $\\frac{2a}{3} = \\frac{-3b}{7} = \\frac{6}{-21} = -\\frac{2}{7}$। এখান থেকে $2a = -\\frac{6}{7} \\Rightarrow a = -\\frac{3}{7}$ এবং $-3b = -2 \\Rightarrow b = \\frac{2}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q15",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "DU A 24-25"
        },
        {
          "typeId": 30305,
          "prompt": "$(x,y), (2,2)$ এবং $(3,3)$ বিন্দু তিনটি একই সরলরেখায় অবস্থিত হলে-",
          "options": [
            "$x-2y+1=0$",
            "$x-y=0$",
            "$2x-y+3=0$",
            "$x-y+1=0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$x-y=0$।",
            "steps": [
              "নির্ণায়কের মাধ্যমে পাই, $2x + 6 + 3y - 2y - 6 - 3x = 0 \\Rightarrow -x + y = 0 \\Rightarrow x - y = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q16",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "JU A 24-25 SET-2"
        },
        {
          "typeId": 30305,
          "prompt": "দুইটি সরলরেখা মধ্যবর্তী সূক্ষ্মকোণ $45^\\circ$ এবং একটি সরলরেখার ঢাল $\\frac{1}{2}$ হলে, অপর সরলরেখা নতি কত?",
          "options": [
            "$\\frac{1}{3}$",
            "$-\\frac{1}{3}$",
            "$\\frac{1}{2}$",
            "$-\\frac{1}{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$-\\frac{1}{3}$।",
            "steps": [
              "$\\tan\\theta = \\pm \\frac{m_1 - m_2}{1 + m_1 m_2} \\Rightarrow \\tan 45^\\circ = \\pm \\frac{\\frac{1}{2} - m_2}{1 + \\frac{1}{2}m_2} \\Rightarrow 1 = \\pm \\frac{1 - 2m_2}{2 + m_2} \\Rightarrow 2 + m_2 = \\pm(1 - 2m_2)$। $(+)$ চিহ্ন নিয়ে $3m_2 = -1 \\Rightarrow m_2 = -\\frac{1}{3}$ এবং $(-)$ চিহ্ন নিয়ে $-m_2 = -3 \\Rightarrow m_2 = 3$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q17",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "GST A 23-24"
        },
        {
          "typeId": 30305,
          "prompt": "$(0, 2)$ এবং $(-2, 0)$ বিন্দুগামী সরলরেখা $x$-অক্ষের ধনাত্মক দিকের সাথে কী কোণ উৎপন্ন করে? (What is the angle between the straight line passing through $(0,2)$ and $(-2,0)$ and $x$-axis in the positive direction?)",
          "options": [
            "$30^\\circ$",
            "$45^\\circ$",
            "$60^\\circ$",
            "$120^\\circ$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$45^\\circ$।",
            "steps": [
              "$m = \\frac{\\Delta y}{\\Delta x} = \\frac{0 - 2}{-2 - 0} = 1 \\Rightarrow \\theta = \\tan^{-1}(1) = 45^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q18",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ"
        },
        {
          "typeId": 30305,
          "prompt": "$y$-অক্ষের সমান্তরাল এবং $2x - 7y + 11 = 0$ ও $x + 3y - 8 = 0$ রেখাদ্বয়ের ছেদবিন্দু দিয়ে অতিক্রমকারী সরলরেখার সমীকরণ নিচের কোনটি? (What is the equation of the straight line that is parallel to $y$-axis and passing through the points of intersection of the lines $2x - 7y + 11 = 0$ and $x + 3y - 8 = 0$?)",
          "options": [
            "$13x-23=0$",
            "$3x-7=0$",
            "$7x-3=0$",
            "$23x-13=0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$13x-23=0$।",
            "steps": [
              "$2x - 7y + 11 = 0$ এবং $x + 3y - 8 = 0$ রেখাদ্বয়ের ছেদবিন্দু $\\left(\\frac{23}{13}, \\frac{27}{13}\\right)$। $y$-অক্ষের সমান্তরাল রেখার সমীকরণ $x = \\frac{23}{13} \\Rightarrow 13x - 23 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q19",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ"
        },
        {
          "typeId": 30305,
          "prompt": "$y=1+\\frac{1}{2+x}$ বক্ররেখা $x$ অক্ষকে $A$ বিন্দুতে এবং $y$ অক্ষকে $B$ বিন্দুতে ছেদ করলে $AB$ সরলরেখার সমীকরণ হবে-",
          "options": [
            "$x-2y+3=0$",
            "$x+2y+3=0$",
            "$2x-y+3=0$",
            "$x-6y-3=0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$x-2y+3=0$।",
            "steps": [
              "$x$-অক্ষে $y = 0 \\Rightarrow 0 = 1 + \\frac{1}{2+x} \\Rightarrow x = -3$, সুতরাং $A(-3, 0)$। $y$-অক্ষে $x = 0 \\Rightarrow y = 1 + \\frac{1}{2} = \\frac{3}{2}$, সুতরাং $B\\left(0, \\frac{3}{2}\\right)$। অতএব $AB$ এর সমীকরণ: $\\frac{x}{-3} + \\frac{y}{3/2} = 1 \\Rightarrow x - 2y + 3 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q20",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ"
        },
        {
          "typeId": 30305,
          "prompt": "$2y = 6x + 3$ রেখাটির ঢাল কত?",
          "options": [
            "$6$",
            "$2$",
            "$3$",
            "$\\frac{1}{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$3$।",
            "steps": [
              "$2y = 6x + 3 \\Rightarrow y = 3x + \\frac{3}{2}$। আদর্শ সমীকরণ $y = mx + c$ এর সাথে তুলনা করে পাই, ঢাল $m = 3$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q21",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "JnU A 16-17"
        },
        {
          "typeId": 30305,
          "prompt": "একটি সরলরেখার অক্ষ দুইটির মধ্যবর্তী খন্ডিত অংশ $(2,3)$ বিন্দুতে সমখন্ডিত হয়। রেখাটির সমীকরণ নির্ণয় কর।",
          "options": [
            "$2x+3y=10$",
            "$3x+2y=12$",
            "$x+y=2$",
            "$x+y=3$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$3x+2y=12$।",
            "steps": [
              "ধরি রেখাটির সমীকরণ $\\frac{x}{a} + \\frac{y}{b} = 1$। অক্ষদ্বয়ের ছেদবিন্দু $(a, 0)$ ও $(0, b)$ এর মধ্যবিন্দু $(2, 3)$ হওয়ায় $\\frac{a}{2} = 2 \\Rightarrow a = 4$ এবং $\\frac{b}{2} = 3 \\Rightarrow b = 6$। সুতরাং সমীকরণ $\\frac{x}{4} + \\frac{y}{6} = 1 \\Rightarrow 3x + 2y = 12$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q22",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "BUP FST 20-21"
        },
        {
          "typeId": 30305,
          "prompt": "$A(-1,3)$ এবং $B(-2,1)$ বিন্দুগামী সরলরেখার উপরিস্থিত $P(a, a)$ বিন্দুর স্থানাঙ্ক কোনটি?",
          "options": [
            "$(5,5)$",
            "$(-5,-5)$",
            "$(4,4)$",
            "$(-4,-4)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$(-5,-5)$।",
            "steps": [
              "$A(-1,3)$, $B(-2,1)$ ও $P(a,a)$ সমরেখ হলে নির্ণায়কের মান শূন্য হবে: $-1(1-a) - 3(-2-a) + 1(-2a-a) = 0 \\Rightarrow -1 + a + 6 + 3a - 3a = 0 \\Rightarrow a + 5 = 0 \\Rightarrow a = -5$। সুতরাং $P$ এর স্থানাঙ্ক $(-5, -5)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q23",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "GST A 22-23"
        },
        {
          "typeId": 30305,
          "prompt": "$3x-py-3=0$ রেখাটি $\\frac{5}{3}$ ঢাল বিশিষ্ট রেখার উপর লম্ব হলে $p$ এর মান কোনটি?",
          "options": [
            "$-5$",
            "$-3$",
            "$5$",
            "$3$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$-5$।",
            "steps": [
              "$3x - py - 3 = 0 \\Rightarrow y = \\frac{3}{p}x - \\frac{3}{p}$, এর ঢাল $= \\frac{3}{p}$। লম্ব হওয়ার শর্তানুসারে $\\frac{5}{3} \\times \\frac{3}{p} = -1 \\Rightarrow \\frac{5}{p} = -1 \\Rightarrow p = -5$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q24",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 30305,
          "prompt": "যদি $(x,y)$, $(2,3)$ এবং $(5,-1)$ একই সরলরেখায় অবস্থিত হয়, তবে নিচের কোনটি সঠিক?",
          "options": [
            "$3x+4y+17=0$",
            "$4x+3y-17=0$",
            "$4x-3y-17=0$",
            "$3x+4y-17=0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$4x+3y-17=0$।",
            "steps": [
              "$\\frac{y+1}{-1-3} = \\frac{x-5}{5-2} \\Rightarrow 3y + 3 = -4x + 20 \\Rightarrow 4x + 3y - 17 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q25",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "JnU A 15-16"
        },
        {
          "typeId": 30305,
          "prompt": "$3x-4y-3=0$ সরলরেখার $3$ একক দূরবর্তী সমান্তরাল সরলরেখার সমীকরণ কোনটি?",
          "options": [
            "$3x-4y-3=0$",
            "$3x-4y-2=0$",
            "$3x-4y+18=0$",
            "$3x-4y+12=0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$3x-4y+12=0$।",
            "steps": [
              "$3x - 4y - 3 \\pm 3\\sqrt{3^2 + (-4)^2} = 0 \\Rightarrow 3x - 4y - 3 \\pm 15 = 0 \\Rightarrow 3x - 4y + 12 = 0$ অথবা $3x - 4y - 18 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q26",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 30305,
          "prompt": "যদি $P(1,2)$ বিন্দুগামী সরলরেখা যেটি $OP$ এর উপর লম্ব, অক্ষদ্বয়কে $A$ ও $B$ বিন্দুতে ছেদ করে, তবে $OA^2+4OB^2=?$",
          "options": [
            "$9$",
            "$50$",
            "$75$",
            "$17$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$50$।",
            "steps": [
              "$OP$ রেখার ঢাল $= \\frac{2}{1} = 2$, তাই লম্ব $AB$ রেখার ঢাল $= -\\frac{1}{2}$। $(1,2)$ বিন্দুগামী সমীকরণ: $y - 2 = -\\frac{1}{2}(x - 1) \\Rightarrow x + 2y = 5$। সুতরাং $OA = 5$ এবং $OB = \\frac{5}{2}$। অতএব $OA^2 + 4OB^2 = 5^2 + 4\\left(\\frac{5}{2}\\right)^2 = 25 + 25 = 50$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q27",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "BUP FST 19-20"
        },
        {
          "typeId": 30305,
          "prompt": "মূলবিন্দু হতে যে সরলরেখার উপর অঙ্কিত লম্বের দৈর্ঘ্য $5$ একক এবং লম্বটি $x$-অক্ষের ধনাত্মক দিকের সাথে $120^\\circ$ কোণ উৎপন্ন করে, তার সমীকরণ কোনটি?",
          "options": [
            "$x + \\sqrt{3}y + 10 = 0$",
            "$x - \\sqrt{3}y + 10 = 0$",
            "$\\sqrt{3}x + y - 10 = 0$",
            "$\\sqrt{3}x + y + 10 = 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$x - \\sqrt{3}y + 10 = 0$।",
            "steps": [
              "লম্ব আকারের সমীকরণ: $x\\cos 120^\\circ + y\\sin 120^\\circ = 5 \\Rightarrow -\\frac{1}{2}x + \\frac{\\sqrt{3}}{2}y = 5 \\Rightarrow x - \\sqrt{3}y + 10 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q28",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 30305,
          "prompt": "$y + x = 0$ সরলরেখাটি $x$-অক্ষের সাথে কত ডিগ্রি কোণ উৎপন্ন করে?",
          "options": [
            "$45^\\circ$",
            "$60^\\circ$",
            "$90^\\circ$",
            "$135^\\circ$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$135^\\circ$।",
            "steps": [
              "$y + x = 0 \\Rightarrow y = -x \\Rightarrow m = -1 \\Rightarrow \\theta = \\tan^{-1}(-1) = 135^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q29",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "JU A 23-24 SET-I"
        },
        {
          "typeId": 30305,
          "prompt": "$x+2y+7=0$ রেখাটি দ্বারা অক্ষদ্বয়ের মধ্যবর্তী খন্ডিত অংশের মধ্যবিন্দুর স্থানাঙ্ক কত?",
          "options": [
            "$\\left(-\\frac{7}{2}, -\\frac{7}{4}\\right)$",
            "$\\left(\\frac{7}{2}, -\\frac{7}{4}\\right)$",
            "$\\left(\\frac{7}{2}, \\frac{7}{4}\\right)$",
            "$(-3,8)$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$\\left(-\\frac{7}{2}, -\\frac{7}{4}\\right)$।",
            "steps": [
              "$x + 2y + 7 = 0 \\Rightarrow \\frac{x}{-7} + \\frac{y}{-7/2} = 1$। অক্ষদ্বয়ের ছেদবিন্দু $(-7, 0)$ ও $\\left(0, -\\frac{7}{2}\\right)$। মধ্যবিন্দু $= \\left(-\\frac{7}{2}, -\\frac{7}{4}\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q30",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 30305,
          "prompt": "$\\frac{x}{a}-\\frac{y}{b}=1$ রেখার উপর লম্ব এবং প্রদত্ত রেখাটি $x$-অক্ষকে যে বিন্দুতে ছেদ করে, সেই বিন্দু দিয়ে গমন করে এরূপ রেখার সমীকরণ কোনটি?",
          "options": [
            "$ax+by+a^2=0$",
            "$ax+by=a^2$",
            "$ax-by=a^2$",
            "$by-ax=a^2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$ax+by=a^2$।",
            "steps": [
              "প্রদত্ত রেখার উপর লম্বরেখার সমীকরণ $\\frac{x}{b} + \\frac{y}{a} = k$। প্রদত্ত রেখাটি $x$-অক্ষকে $(a, 0)$ বিন্দুতে ছেদ করে। $(a, 0)$ বিন্দুগামী হওয়ায় $\\frac{a}{b} + 0 = k \\Rightarrow k = \\frac{a}{b}$। সুতরাং $\\frac{x}{b} + \\frac{y}{a} = \\frac{a}{b} \\Rightarrow ax + by = a^2$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q31",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 30305,
          "prompt": "$3x + 4y - 12 = 0$ সরলরেখা অক্ষদ্বয়ের সাথে যে ত্রিভুজ গঠন করে তার পরিসীমা কত একক?",
          "options": [
            "$12$",
            "$13$",
            "$16$",
            "$24$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$12$।",
            "steps": [
              "$3x + 4y - 12 = 0 \\Rightarrow \\frac{x}{4} + \\frac{y}{3} = 1$। বাহুগুলোর দৈর্ঘ্য $4$, $3$ এবং অতিভুজ $\\sqrt{4^2 + 3^2} = 5$। সুতরাং পরিসীমা $= 4 + 3 + 5 = 12$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q32",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 30305,
          "prompt": "$x + 2y = 10$ রেখা দ্বারা অক্ষদ্বয়ের মধ্যবর্তী খন্ডিতাংশের মধ্যবিন্দু ও মূলবিন্দুর সংযোগ রেখার সমীকরণ কোনটি?",
          "options": [
            "$2x - y = 0$",
            "$x - 2y = 0$",
            "$2x + y = 0$",
            "$x + 2y = 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$x - 2y = 0$।",
            "steps": [
              "$x + 2y = 10 \\Rightarrow \\frac{x}{10} + \\frac{y}{5} = 1$, সুতরাং $a = 10, b = 5$। মধ্যবিন্দু $= \\left(5, \\frac{5}{2}\\right)$। মূলবিন্দু ও $\\left(5, \\frac{5}{2}\\right)$ বিন্দুর সংযোগ রেখার সমীকরণ: $\\frac{x-0}{0-5} = \\frac{y-0}{0-\\frac{5}{2}} \\Rightarrow \\frac{x}{-5} = \\frac{2y}{-5} \\Rightarrow x - 2y = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q33",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 30305,
          "prompt": "$r\\cos(\\theta - \\alpha) = k$ সরলরেখাটির দূরত্ব মূলবিন্দু থেকে কত একক?",
          "options": [
            "$k^2$",
            "$k^3$",
            "$\\sqrt{k}$",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "কোনটিই নয়।",
            "steps": [
              "$r\\cos(\\theta - \\alpha) = k \\Rightarrow x\\cos\\alpha + y\\sin\\alpha - k = 0$। $(0, 0)$ বিন্দু থেকে লম্ব দূরত্ব $= \\frac{|0 + 0 - k|}{\\sqrt{\\cos^2\\alpha + \\sin^2\\alpha}} = |k|$ (অর্থাৎ $k$ একক)।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q34",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 30305,
          "prompt": "$x + y = 3$ এবং $y - x = 1$ সরলরেখাদ্বয়ের ছেদবিন্দুগামী $x$-অক্ষের সমান্তরাল সরলরেখার সমীকরণ কোনটি?",
          "options": [
            "$y=2$",
            "$2y=3$",
            "$x=1$",
            "$x+3=0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$y=2$।",
            "steps": [
              "সমীকরণ দুটি যোগ করে পাই $2y = 4 \\Rightarrow y = 2$। যেহেতু রেখাটি $x$-অক্ষের সমান্তরাল, তাই নির্ণেয় সমীকরণ $y = 2$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q35",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "JU A 23-24 SET-M"
        },
        {
          "typeId": 30305,
          "prompt": "$(4,-1)$ বিন্দুগামী এবং $2x + y = 4$ সরলরেখার উপর লম্ব রেখাটির সমীকরণ হচ্ছে-",
          "options": [
            "$x-2y-6=0$",
            "$x+2y-6=0$",
            "$x+2y+6=0$",
            "$x-2y+6=0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$x-2y-6=0$।",
            "steps": [
              "$2x + y = 4$ এর উপর লম্ব রেখা $x - 2y = k$। $(4, -1)$ বসিয়ে পাই $4 - 2(-1) = 6 \\Rightarrow k = 6$, সুতরাং $x - 2y - 6 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q36",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "CU A 17-18"
        },
        {
          "typeId": 30305,
          "prompt": "একটি সরলরেখা অক্ষদ্বয় হতে সমমানের যোগবোধক অংশ ছেদ করে এবং মূলবিন্দু থেকে তার উপর অংকিত লম্ব দূরত্ব $4$ একক। রেখাটির সমীকরণ কোনটি?",
          "options": [
            "$x - y = 4\\sqrt{2}$",
            "$x + y = 1$",
            "$x + y = 4$",
            "$x + y = 4\\sqrt{2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$x + y = 4\\sqrt{2}$।",
            "steps": [
              "ধরি সমীকরণ $x + y = a$ ($a > 0$)। মূলবিন্দু হতে লম্ব দূরত্ব $\\frac{|a|}{\\sqrt{1^2+1^2}} = 4 \\Rightarrow a = 4\\sqrt{2}$। সুতরাং $x + y = 4\\sqrt{2}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q37",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 30305,
          "prompt": "$y$ অক্ষের সমান্তরাল এবং $2x-7y+11=0$ ও $x+3y=8$ রেখাদ্বয়ের ছেদবিন্দু দিয়ে অতিক্রমকারী সরলরেখার সমীকরণ-",
          "options": [
            "$3x-7=0$",
            "$13x-23=0$",
            "$7x-3=0$",
            "$7x-23=0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$13x-23=0$।",
            "steps": [
              "$2x - 7y + 11 = 0$ এবং $x + 3y - 8 = 0$ সমাধান করে পাই $13x = 23 \\Rightarrow x = \\frac{23}{13}$। সুতরাং $y$-অক্ষের সমান্তরাল রেখার সমীকরণ $13x - 23 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q38",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "JUST A 19-20"
        },
        {
          "typeId": 30305,
          "prompt": "$(5, 2)$ বিন্দুগামী এবং $x + 2y - 3 = 0$ ও $x - y - 2 = 0$ রেখাদ্বয়ের ছেদবিন্দুগামী সরলরেখার সমীকরণ কোনটি?",
          "options": [
            "$8y+9=5x$",
            "$6x=12-6y$",
            "$3x-5y=5$",
            "$y=20-3x$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$8y+9=5x$।",
            "steps": [
              "ছেদবিন্দুগামী সরলরেখা: $(x + 2y - 3) + k(x - y - 2) = 0$। $(5, 2)$ বসিয়ে পাই $(5 + 4 - 3) + k(5 - 2 - 2) = 0 \\Rightarrow k = -6$। মান বসিয়ে পাই $x + 2y - 3 - 6(x - y - 2) = 0 \\Rightarrow 5x - 8y - 9 = 0 \\Rightarrow 8y + 9 = 5x$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q39",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 30305,
          "prompt": "$4x^4 - 5x^3 - 4x^2 + 7x + 9$ কে $x + 1$ দ্বারা ভাগ করলে ভাগশেষ কোনটি?",
          "options": [
            "$7$",
            "$-7$",
            "$11$",
            "$10$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$7$।",
            "steps": [
              "$x = -1$ বসিয়ে ভাগশেষ $= 4(-1)^4 - 5(-1)^3 - 4(-1)^2 + 7(-1) + 9 = 4 + 5 - 4 - 7 + 9 = 7$। (শুদ্ধি নোট: এটি বহুপদী ও ভাগশেষ উপপাদ্য বিষয়ক প্রশ্ন, সরলরেখা অধ্যায়ে অফ-টপিক হিসেবে চর্চায় যুক্ত রয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q40",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "JU A 23-24 SET-L"
        },
        {
          "typeId": 30305,
          "prompt": "$(5,2)$ বিন্দুগামী একটি সরলরেখা অক্ষ দুটি থেকে সমমানের বিপরীত চিহ্ন বিশিষ্ট অংশ ছেদ করলে, সরলরেখাটির সমীকরণ-",
          "options": [
            "$y-x=3$",
            "$y+x=3$",
            "$x+y=-3$",
            "$x-y=3$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$x-y=3$।",
            "steps": [
              "ধরি রেখাটি $\\frac{x}{a} + \\frac{y}{b} = 1$, যেখানে $a = -b \\Rightarrow -x + y = b$। $(5, 2)$ বসিয়ে পাই $b = -5 + 2 = -3 \\Rightarrow a = 3$। সুতরাং সমীকরণ $\\frac{x}{3} + \\frac{y}{-3} = 1 \\Rightarrow x - y = 3$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q41",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "DU A 17-18, MBSTU A 16-17"
        },
        {
          "typeId": 30305,
          "prompt": "অক্ষদ্বয় দ্বারা $4x+3y=12$ সরলরেখার ছেদিত অংশের দৈর্ঘ্য কোনটি?",
          "options": [
            "$2$",
            "$3$",
            "$4$",
            "$5$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$5$।",
            "steps": [
              "$4x + 3y = 12 \\Rightarrow \\frac{x}{3} + \\frac{y}{4} = 1$। ছেদিত অংশের দৈর্ঘ্য $= \\sqrt{3^2 + 4^2} = 5$ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q42",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "JU A 22-23 SET-P"
        },
        {
          "typeId": 30305,
          "prompt": "একটি সরলরেখা অক্ষদ্বয়ের সাথে $\\frac{50}{\\sqrt{3}}$ বর্গ একক ক্ষেত্রফল বিশিষ্ট একটি ত্রিভুজ গঠন করে এবং মূলবিন্দু হতে রেখাটির উপর অঙ্কিত লম্ব $x$ অক্ষের সাথে $30^\\circ$ কোণ উৎপন্ন করে। রেখাটির সমীকরণ কোনটি?",
          "options": [
            "$\\sqrt{3}x+y=10$",
            "$x+\\sqrt{3}y=10$",
            "$10x+y=\\sqrt{3}$",
            "$x+10y=\\sqrt{3}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$\\sqrt{3}x+y=10$।",
            "steps": [
              "ধরি রেখাটি $x\\cos 30^\\circ + y\\sin 30^\\circ = p \\Rightarrow a = \\frac{2p}{\\sqrt{3}}, b = 2p$। ত্রিভুজের ক্ষেত্রফল $\\frac{1}{2}ab = \\frac{50}{\\sqrt{3}} \\Rightarrow \\frac{2p^2}{\\sqrt{3}} = \\frac{50}{\\sqrt{3}} \\Rightarrow p = 5$। সুতরাং $\\frac{\\sqrt{3}}{2}x + \\frac{1}{2}y = 5 \\Rightarrow \\sqrt{3}x + y = 10$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q43",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "RU C 18-19"
        },
        {
          "typeId": 30305,
          "prompt": "$(3,2)$ ও $(-3,2)$ বিন্দুদ্বয়ের সংযোগকারী রেখার সমীকরণ কোনটি?",
          "options": [
            "$y=-3$",
            "$y=3$",
            "$y=2$",
            "$y=-2$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$y=2$।",
            "steps": [
              "উভয় বিন্দুর কোটি $2$ হওয়ায় সংযোগকারী রেখাটি $x$-অক্ষের সমান্তরাল এবং এর সমীকরণ $y = 2$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q44",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "JU A 19-20 SET-C"
        },
        {
          "typeId": 30305,
          "prompt": "$a$ এর মান কত হলে $(2, -1)$, $(a+1, a-3)$ এবং $(a+2, a)$ বিন্দুত্রয় সমরেখ হবে?",
          "options": [
            "$\\frac{1}{2}$",
            "$\\frac{1}{3}$",
            "$2$",
            "$-\\frac{1}{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$\\frac{1}{2}$।",
            "steps": [
              "সমরেখ হওয়ার শর্তে ঢাল সমান হবে: $\\frac{a - (-1)}{(a+2) - 2} = \\frac{a - (a-3)}{(a+2) - (a+1)} \\Rightarrow \\frac{a+1}{a} = \\frac{3}{1} \\Rightarrow 3a = a + 1 \\Rightarrow a = \\frac{1}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q45",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "HC 23, DU A 11-12, কেতাব স্যার"
        },
        {
          "typeId": 30305,
          "prompt": "মূল বিন্দু থেকে কোন সরলরেখার উপর অংকিত লম্বের দৈর্ঘ্য $4$ একক এবং তা $x$-অক্ষের ধনাত্মক দিকের সাথে $45^\\circ$ কোণ উৎপন্ন করে। রেখাটির সমীকরণ কোনটি?",
          "options": [
            "$\\sqrt{2}x + \\sqrt{2}y = 4$",
            "$x + y = 4\\sqrt{2}$",
            "$x + y + 4\\sqrt{2} = 0$",
            "$\\frac{x}{\\sqrt{2}} + \\frac{y}{\\sqrt{2}} = 1$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$x + y = 4\\sqrt{2}$।",
            "steps": [
              "$x\\cos 45^\\circ + y\\sin 45^\\circ = 4 \\Rightarrow \\frac{x}{\\sqrt{2}} + \\frac{y}{\\sqrt{2}} = 4 \\Rightarrow x + y = 4\\sqrt{2}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q46",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "JU A 16-17 SET 7"
        },
        {
          "typeId": 30305,
          "prompt": "$P(2,7)$, $Q(6,-3)$ হলে $PQ$ এর ঢাল কত?",
          "options": [
            "$.4$",
            "$-2.5$",
            "$2.5$",
            "$-.4$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$-2.5$।",
            "steps": [
              "$PQ$ এর ঢাল $= \\frac{-3 - 7}{6 - 2} = \\frac{-10}{4} = -2.5$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q47",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "JU A 15-16 SET 4"
        },
        {
          "typeId": 30305,
          "prompt": "$2x + 3y = 6$ রেখাটি-",
          "options": [
            "মূলবিন্দুগামী নয়",
            "মূলবিন্দুগামী",
            "অনুভূমিক",
            "উলম্ব"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "মূলবিন্দুগামী নয়।",
            "steps": [
              "$2x + 3y = 6 \\Rightarrow \\frac{x}{3} + \\frac{y}{2} = 1$, যা $x$-অক্ষকে $(3,0)$ ও $y$-অক্ষকে $(0,2)$ বিন্দুতে ছেদ করে। সুতরাং মূলবিন্দুগামী নয়।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q48",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "JU A 11-12 SET 1"
        },
        {
          "typeId": 30305,
          "prompt": "$5x - y + 4 = 0$ এবং $4x - 3y + 5 = 0$ সরলরেখাদ্বয়ের ছেদবিন্দু এবং মূলবিন্দু দিয়ে গমনকারী সরলরেখার সমীকরণ-",
          "options": [
            "$2x - 3y = 0$",
            "$3x - 3y = 0$",
            "$2x - 7y = 0$",
            "$9x + 7y = 0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$9x + 7y = 0$।",
            "steps": [
              "$(5x - y + 4) + k(4x - 3y + 5) = 0$ রেখাটি $(0,0)$ বিন্দুগামী হলে $4 + 5k = 0 \\Rightarrow k = -\\frac{4}{5}$। মান বসিয়ে পাই $25x - 5y + 20 - 16x + 12y - 20 = 0 \\Rightarrow 9x + 7y = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q49",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "DU A 05-06"
        },
        {
          "typeId": 30305,
          "prompt": "একটি সরলরেখার অক্ষদ্বয়ের মধ্যবর্তী অংশ $(2, 3)$ বিন্দুতে সমদ্বিখন্ডিত হয়। সরলরেখাটির সমীকরণ-",
          "options": [
            "$2x + 3y - 12 = 0$",
            "$3x + 2y - 12 = 0$",
            "$2x + 3y - 6 = 0$",
            "$3x + 2y - 6 = 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$3x + 2y - 12 = 0$।",
            "steps": [
              "$\\frac{x}{a} + \\frac{y}{b} = 1$ এর ক্ষেত্রে $\\left(\\frac{a}{2}, \\frac{b}{2}\\right) = (2, 3) \\Rightarrow a = 4, b = 6$। সুতরাং $\\frac{x}{4} + \\frac{y}{6} = 1 \\Rightarrow 3x + 2y - 12 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q50",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "DU A 04-05"
        },
        {
          "typeId": 30305,
          "prompt": "সরলরেখা $3x + 4y - 12 = 0$ দ্বারা অক্ষদ্বয়ের মধ্যবর্তী খন্ডিত অংশের দৈর্ঘ্য-",
          "options": [
            "$7$",
            "$5$",
            "$9$",
            "$8$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সরলরেখার সমীকরণ",
            "whyThisValue": "$5$।",
            "steps": [
              "$3x + 4y - 12 = 0 \\Rightarrow \\frac{x}{4} + \\frac{y}{3} = 1$। খণ্ডিত অংশের দৈর্ঘ্য $= \\sqrt{4^2 + 3^2} = 5$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t5:q51",
          "formulaIndex": 0,
          "formulaLabel": "সরলরেখার সমীকরণ",
          "sourceTag": "DU A 03-04"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "ch03-straight-line:t6",
      "title": "লম্ব ও সমান্তরাল বিষয়ক",
      "questions": [
        {
          "typeId": 30306,
          "prompt": "$4x + 5y - 2 = 0$ সরলরেখার উপর লম্ব এবং $(1, 2)$ বিন্দুগামী রেখার সমীকরণ কোনটি?",
          "options": [
            "$5x - 4y = -1$",
            "$5x - 4y = -3$",
            "$5x - 4y = 3$",
            "$4x - 5y = -3$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$5x - 4y = -3$।",
            "steps": [
              "প্রদত্ত রেখার ঢাল $m_1 = -\\frac{4}{5}$, তাই লম্ব রেখার ঢাল $m_2 = \\frac{5}{4}$। $(1, 2)$ বিন্দুগামী সমীকরণ: $y - 2 = \\frac{5}{4}(x - 1) \\Rightarrow 4y - 8 = 5x - 5 \\Rightarrow 5x - 4y = -3$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q1",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "BUP 25-26 (FST)"
        },
        {
          "typeId": 30306,
          "prompt": "$ABC$ ত্রিভুজের শীর্ষবিন্দুগুলো $A(-3, -2)$, $B(-3, 9)$ ও $C(5, -8)$ হলে, $B$ বিন্দু থেকে $CA$ বাহুর উপর অঙ্কিত লম্বের দৈর্ঘ্য কত?",
          "options": [
            "$22$",
            "$\\frac{22}{5}$",
            "$\\frac{44}{5}$",
            "$\\frac{88}{5}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$\\frac{44}{5}$।",
            "steps": [
              "$CA$ বাহুর ঢাল $m = \\frac{-8 - (-2)}{5 - (-3)} = -\\frac{3}{4}$। $CA$ এর সমীকরণ: $y + 8 = -\\frac{3}{4}(x - 5) \\Rightarrow 3x + 4y + 17 = 0$। $B(-3, 9)$ থেকে এর লম্ব দূরত্ব $= \\frac{|3(-3) + 4(9) + 17|}{\\sqrt{3^2 + 4^2}} = \\frac{|-9 + 36 + 17|}{5} = \\frac{44}{5}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q2",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "KhU Unit-A 2025-26, KhU A 25-26"
        },
        {
          "typeId": 30306,
          "prompt": "$x + 3y - 1 = 0$ ও $x + y + 2 = 0$ রেখাদ্বয়ের ছেদবিন্দুগামী এবং $2x - y + 1 = 0$ রেখার উপর লম্ব রেখার সমীকরণ কোনটি?",
          "options": [
            "$2x - 4y + 1 = 0$",
            "$2x + 4y + 3 = 0$",
            "$2x + 4y + 1 = 0$",
            "$2x + 4y - 3 = 0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$2x + 4y + 1 = 0$।",
            "steps": [
              "ছেদবিন্দুগামী রেখা $(x + 3y - 1) + \\lambda(x + y + 2) = 0 \\Rightarrow (1+\\lambda)x + (3+\\lambda)y + (2\\lambda - 1) = 0$। এটি $2x - y + 1 = 0$ এর উপর লম্ব হলে $2(1+\\lambda) - 1(3+\\lambda) = 0 \\Rightarrow \\lambda = 1$। মান বসিয়ে পাই $2x + 4y + 1 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q3",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "RU C 25-26 (Shift-1)"
        },
        {
          "typeId": 30306,
          "prompt": "তিনটি রেখা $x + y = 6$, $x - y = -2$ এবং $px - y + 13 = 0$ সমবিন্দুগামী হলে $p$ এর মান কত?",
          "options": [
            "$2$",
            "$-\\frac{9}{2}$",
            "$0$",
            "$1$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$-\\frac{9}{2}$।",
            "steps": [
              "$x + y = 6$ ও $x - y = -2$ সমাধান করে ছেদবিন্দু $(2, 4)$। $(2, 4)$ বিন্দুটি $px - y + 13 = 0$ কে সিদ্ধ করলে $2p - 4 + 13 = 0 \\Rightarrow p = -\\frac{9}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q4",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JnU A 25-26"
        },
        {
          "typeId": 30306,
          "prompt": "$x + 3y - 1 = 0$ ও $x + y + 2 = 0$ রেখাদ্বয়ের ছেদবিন্দুগামী এবং $2x + 3y + 1 = 0$ রেখার সমান্তরাল রেখার সমীকরণ কোনটি?",
          "options": [
            "$2x + 3y + \\frac{5}{2} = 0$",
            "$2x + 3y + 5 = 0$",
            "$2x + 3y = 0$",
            "$2x + 3y - 5 = 0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$2x + 3y + \\frac{5}{2} = 0$।",
            "steps": [
              "ছেদবিন্দুগামী রেখা $(1+\\lambda)x + (3+\\lambda)y + (2\\lambda - 1) = 0$। সমান্তরাল হওয়ায় $\\frac{1+\\lambda}{2} = \\frac{3+\\lambda}{3} \\Rightarrow 3 + 3\\lambda = 6 + 2\\lambda \\Rightarrow \\lambda = 3$। মান বসিয়ে পাই $4x + 6y + 5 = 0 \\Rightarrow 2x + 3y + \\frac{5}{2} = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q5",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "RU C 25-26 (Shift-1)"
        },
        {
          "typeId": 30306,
          "prompt": "$k$ এর যে মানের জন্য $(k-1)x + (k+1)y = -7$ এবং $7x + 9y = 0$ সরলরেখাদ্বয় সমান্তরাল হবে তা হল-",
          "options": [
            "$7$",
            "$8$",
            "$-7$",
            "$9$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$8$।",
            "steps": [
              "সমান্তরাল হওয়ার শর্ত: $\\frac{k-1}{7} = \\frac{k+1}{9} \\Rightarrow 9k - 9 = 7k + 7 \\Rightarrow 2k = 16 \\Rightarrow k = 8$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q6",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "CU A 25-26"
        },
        {
          "typeId": 30306,
          "prompt": "নিচের কোনটি $(4, -3)$ বিন্দু দিয়ে যায় এবং $2x + 11y - 2 = 0$ রেখার সমান্তরাল?",
          "options": [
            "$2x + y + 25 = 0$",
            "$2x + 5y + 15 = 0$",
            "$2x + 11y + 25 = 0$",
            "$2x + 11y - 25 = 0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$2x + 11y + 25 = 0$।",
            "steps": [
              "$(4, -3)$ বিন্দুগামী সমান্তরাল রেখা: $2(x - 4) + 11(y + 3) = 0 \\Rightarrow 2x + 11y + 25 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q7",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "BUP FST 24-25"
        },
        {
          "typeId": 30306,
          "prompt": "$y = x + 4$ এবং $y = x$ রেখাদ্বয়ের লম্ব দূরত্ব কোনটি?",
          "options": [
            "$4$ একক",
            "$2\\sqrt{2}$ একক",
            "$2$ একক",
            "$4\\sqrt{2}$ একক"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$2\\sqrt{2}$ একক।",
            "steps": [
              "$x - y + 4 = 0$ ও $x - y = 0$ সমান্তরাল রেখাদ্বয়ের মধ্যবর্তী লম্ব দূরত্ব $= \\frac{|4 - 0|}{\\sqrt{1^2 + (-1)^2}} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q8",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU 25-26 (A Unit-Set O)"
        },
        {
          "typeId": 30306,
          "prompt": "মূলবিন্দু হতে $3x + 4y = 5$ রেখার লম্ব দূরত্ব কত?",
          "options": [
            "$5$",
            "$1$",
            "$15$",
            "$20$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$1$।",
            "steps": [
              "মূলবিন্দু $(0, 0)$ হতে $3x + 4y - 5 = 0$ রেখার লম্ব দূরত্ব $= \\frac{|-5|}{\\sqrt{3^2 + 4^2}} = \\frac{5}{5} = 1$ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q9",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JnU A 24-25 (Shift-1)"
        },
        {
          "typeId": 30306,
          "prompt": "$(5, -3)$ বিন্দু থেকে $3x - 4y - 2 = 0$ রেখার উপর অংকিত লম্বের পাদবিন্দুর স্থানাংক কোনটি?",
          "options": [
            "$(2, 1)$",
            "$(1, 2)$",
            "$(-2, 1)$",
            "$(1, -2)$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$(2, 1)$।",
            "steps": [
              "$(5, -3)$ থেকে $3x - 4y - 2 = 0$ এর উপর লম্ব রেখা $4x + 3y = 4(5) + 3(-3) = 11$। এখন $3x - 4y = 2$ এবং $4x + 3y = 11$ সমাধান করে পাই $25x = 50 \\Rightarrow x = 2$ এবং $y = 1$। সুতরাং পাদবিন্দু $(2, 1)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q10",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "RU C 25-26 (Shift-2)"
        },
        {
          "typeId": 30306,
          "prompt": "$3x + 4y - \\frac{7}{2} = 0$ ও $6x + 8y - 17 = 0$ রেখাদ্বয়ের মধ্যবর্তী দুরত্ব কত?",
          "options": [
            "$2$",
            "$1$",
            "$\\frac{27}{5}$",
            "$\\frac{27}{10}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$1$।",
            "steps": [
              "প্রথম সমীকরণকে $2$ দ্বারা গুণ করে পাই $6x + 8y - 7 = 0$। $6x + 8y - 17 = 0$ এর সাথে লম্ব দূরত্ব $= \\frac{|-7 - (-17)|}{\\sqrt{6^2 + 8^2}} = \\frac{10}{10} = 1$ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q11",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "RU C 25-26 (Shift-2)"
        },
        {
          "typeId": 30306,
          "prompt": "$x + 3y - 1 = 0$ ও $2x + y + 5 = 0$ রেখাদ্বয়ের ছেদবিন্দুগামী এবং $x$ অক্ষের সমান্তরাল রেখার সমীকরণ কোনটি?",
          "options": [
            "$5y - 7 = 0$",
            "$5x - 7 = 0$",
            "$5y + 7 = 0$",
            "$5x + 7 = 0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$5y - 7 = 0$।",
            "steps": [
              "প্রথম সমীকরণ থেকে $x = 1 - 3y$ দ্বিতীয় সমীকরণে বসিয়ে পাই $2(1 - 3y) + y + 5 = 0 \\Rightarrow 7 - 5y = 0 \\Rightarrow y = \\frac{7}{5}$। যেহেতু রেখাটি $x$-অক্ষের সমান্তরাল, তাই নির্ণেয় সমীকরণ $y = \\frac{7}{5} \\Rightarrow 5y - 7 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q12",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "RU C 25-26 (Shift-2)"
        },
        {
          "typeId": 30306,
          "prompt": "$k$ এর মান কত হলে $x + 3y + 1 = 0$ এবং $ky = 3x + 5$ রেখাদ্বয় পরস্পর সমান্তরাল হবে?",
          "options": [
            "$-9$",
            "$-1$",
            "$1$",
            "$9$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$-9$।",
            "steps": [
              "প্রথম রেখার ঢাল $m_1 = -\\frac{1}{3}$ এবং দ্বিতীয় রেখার ঢাল $m_2 = \\frac{3}{k}$। সমান্তরাল হওয়ায় $-\\frac{1}{3} = \\frac{3}{k} \\Rightarrow k = -9$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q13",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "DIN.B 22, DB 21, DIN.B 21, SB 21, FGCC 24, CKRUET 21-22, RUET 24-25 (2nd Shift), RUET 13-14, BUTEX 4-5, RU C 22-23 (SHIFT 1), RU C 11-12, CU A 23-24, অসীম স্যার, কেতাব স্যার"
        },
        {
          "typeId": 30306,
          "prompt": "$y + 5x - 9 = 0$ রেখার সাথে লম্ব রেখার ঢাল কোনটি?",
          "options": [
            "$5$",
            "$-5$",
            "$\\frac{1}{5}$",
            "$-\\frac{1}{5}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$\\frac{1}{5}$।",
            "steps": [
              "প্রদত্ত রেখা $y = -5x + 9$, যার ঢাল $m_1 = -5$। লম্ব রেখার ঢাল $m_2 = -\\frac{1}{-5} = \\frac{1}{5}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q14",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU 25-26 (A Unit-Set J)"
        },
        {
          "typeId": 30306,
          "prompt": "মূলবিন্দু হতে $3x + 4y = 10$ রেখাটির লম্ব দূরত্ব-",
          "options": [
            "$2$",
            "$3$",
            "$4$",
            "$5$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$2$।",
            "steps": [
              "মূলবিন্দু থেকে লম্ব দূরত্ব $d = \\frac{|-10|}{\\sqrt{3^2 + 4^2}} = \\frac{10}{5} = 2$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q15",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "DU A 07-08"
        },
        {
          "typeId": 30306,
          "prompt": "$x + y = 5$ এবং $y - x = 1$ সরলরেখাদ্বয়ের ছেদবিন্দুগামী $x$-অক্ষের সমান্তরাল সরলরেখার সমীকরণ।",
          "options": [
            "$y=3$",
            "$y=2$",
            "$x=3$",
            "$x=2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$y=3$।",
            "steps": [
              "সমীকরণ দুটি যোগ করে পাই $2y = 6 \\Rightarrow y = 3$ এবং $x = 2$। ছেদবিন্দু $(2, 3)$ গামী $x$-অক্ষের সমান্তরাল রেখা $y = 3$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q16",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU A 24-25 SET-2"
        },
        {
          "typeId": 30306,
          "prompt": "$(1,2)$ বিন্দুগামী এবং $3x - 4y + 8 = 0$ রেখার সমান্তরাল রেখার সমীকরণ-",
          "options": [
            "$3x - 4y + 5 = 0$",
            "$3x - 4y + 7 = 0$",
            "$3x - 4y - 5 = 0$",
            "$3x - 4y - 7 = 0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$3x - 4y + 5 = 0$।",
            "steps": [
              "$3x - 4y = 3(1) - 4(2) = -5 \\Rightarrow 3x - 4y + 5 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q17",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JnU A 17-18"
        },
        {
          "typeId": 30306,
          "prompt": "$3x+4y=12$ রেখাটি $x$ ও $y$-অক্ষকে যথাক্রমে $A$ ও $B$ বিন্দুতে ছেদ করলে, মূলবিন্দু হতে $AB$ রেখার উপর লম্ব দূরত্ব কত?",
          "options": [
            "$\\frac{12}{5}$",
            "$\\frac{5}{12}$",
            "$\\frac{12}{25}$",
            "$\\frac{7}{5}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$\\frac{12}{5}$।",
            "steps": [
              "$3x + 4y = 12 \\Rightarrow \\frac{x}{4} + \\frac{y}{3} = 1$, সুতরাং $OA = 4, OB = 3$ এবং $AB = \\sqrt{4^2 + 3^2} = 5$। $\\Delta OAB$ এর ক্ষেত্রফল সমান করে $\\frac{1}{2} \\cdot OA \\cdot OB = \\frac{1}{2} \\cdot AB \\cdot OC \\Rightarrow 4 \\times 3 = 5 \\times OC \\Rightarrow OC = \\frac{12}{5}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q18",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "GST A 23-24"
        },
        {
          "typeId": 30306,
          "prompt": "$(1, 1)$ বিন্দুগামী ও $2x - 3y - 5 = 0$ রেখার উপর লম্বরেখার সমীকরণ কোনটি?",
          "options": [
            "$3x + 2y - 5 = 0$",
            "$3x + 2y + 5 = 0$",
            "$3x - 2y - 1 = 0$",
            "$-2x + 3y + 1 = 0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$3x + 2y - 5 = 0$।",
            "steps": [
              "$2x - 3y - 5 = 0$ এর উপর লম্ব রেখা $3x + 2y + k = 0$। $(1, 1)$ বসিয়ে পাই $3 + 2 + k = 0 \\Rightarrow k = -5$, সুতরাং $3x + 2y - 5 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q19",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "DU A 23-24"
        },
        {
          "typeId": 30306,
          "prompt": "$(3,-4)$ বিন্দুগামী $4x-5y+7=0$ সরলরেখাটির সমান্তরাল রেখার সমীকরণ কোনটি?",
          "options": [
            "$3x-5y-32=0$",
            "$5x-4y-32=0$",
            "$4x-5y-32=0$",
            "$4x-y-32=0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$4x-5y-32=0$।",
            "steps": [
              "সমান্তরাল রেখা $4x - 5y + k = 0$। $(3, -4)$ বসিয়ে পাই $12 + 20 + k = 0 \\Rightarrow k = -32$, সুতরাং $4x - 5y - 32 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q20",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "BUP FST 21-22"
        },
        {
          "typeId": 30306,
          "prompt": "$3x + 6y + 3 = 0$ এবং $3x + 6y + 6 = 0$ সমান্তরাল সরলরেখাদ্বয়ের মধ্যবর্তী দূরত্ব কত হবে?",
          "options": [
            "$\\frac{1}{\\sqrt{5}}$",
            "$\\frac{2}{\\sqrt{5}}$",
            "$\\frac{\\sqrt{5}}{2}$",
            "$\\sqrt{5}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$\\frac{1}{\\sqrt{5}}$।",
            "steps": [
              "মধ্যবর্তী দূরত্ব $= \\frac{|6 - 3|}{\\sqrt{3^2 + 6^2}} = \\frac{3}{\\sqrt{45}} = \\frac{3}{3\\sqrt{5}} = \\frac{1}{\\sqrt{5}}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q21",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "KhU A 17-18"
        },
        {
          "typeId": 30306,
          "prompt": "$x+y=1$ ও $y-x=1$ ছেদবিন্দুগামী ও $X$ অক্ষের সমান্তরাল সরলরেখার সমীকরণ কোনটি?",
          "options": [
            "$y=2$",
            "$2y=3x$",
            "$y=1$",
            "$x=1$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$y=1$।",
            "steps": [
              "সমীকরণ দুটি যোগ করে পাই $2y = 2 \\Rightarrow y = 1$ এবং $x = 0$। ছেদবিন্দু $(0, 1)$ গামী $X$-অক্ষের সমান্তরাল রেখা $y = 1$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q22",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "BUP FST 21-22"
        },
        {
          "typeId": 30306,
          "prompt": "$5x + 8y - 12 = 0$ এবং $3x - py + 13 = 0$ সরলরেখা দুইটি পরস্পর লম্ব হলে $p$-এর মান হবে-",
          "options": [
            "$\\frac{8}{15}$",
            "$\\frac{12}{13}$",
            "$\\frac{5}{8}$",
            "$\\frac{15}{8}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$\\frac{15}{8}$।",
            "steps": [
              "লম্ব হওয়ার শর্তানুসারে $5(3) + 8(-p) = 0 \\Rightarrow 15 - 8p = 0 \\Rightarrow p = \\frac{15}{8}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q23",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 30306,
          "prompt": "$x - y + 2 = 0$ রেখার উপর লম্ব এবং $(1, 1)$ বিন্দুগামী সরলরেখার সমীকরণ-",
          "options": [
            "$x - y = 0$",
            "$x + y + 2 = 0$",
            "$x + y - 2 = 0$",
            "$x - y - 2 = 0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$x + y - 2 = 0$।",
            "steps": [
              "প্রদত্ত রেখার ঢাল $m_1 = 1$, তাই লম্ব রেখার ঢাল $m_2 = -1$। $(1, 1)$ বিন্দুগামী সমীকরণ: $y - 1 = -1(x - 1) \\Rightarrow x + y - 2 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q24",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JnU A 16-17"
        },
        {
          "typeId": 30306,
          "prompt": "মূলবিন্দু থেকে $x\\sqrt{3} + y = 12$ সরলরেখাটির লম্বদূরত্ব কত?",
          "options": [
            "$5$",
            "$6$",
            "$-5$",
            "$12$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$6$।",
            "steps": [
              "লম্বদূরত্ব $d = \\frac{|-12|}{\\sqrt{(\\sqrt{3})^2 + 1^2}} = \\frac{12}{\\sqrt{4}} = 6$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q25",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JnU A 16-17"
        },
        {
          "typeId": 30306,
          "prompt": "$3y = 4(x - 3)$ এবং $3y = 4(x-1)$ রেখা দুইটির মধ্যবর্তী লম্ব দূরত্ব কত?",
          "options": [
            "$\\frac{8}{5}$",
            "$\\frac{16}{5}$",
            "$\\frac{8}{25}$",
            "$\\frac{16}{25}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$\\frac{8}{5}$।",
            "steps": [
              "$3y - 4x + 12 = 0$ এবং $3y - 4x + 4 = 0$ সমান্তরাল রেখাদ্বয়ের লম্ব দূরত্ব $= \\frac{|12 - 4|}{\\sqrt{3^2 + (-4)^2}} = \\frac{8}{5}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q26",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU A 24-25 [Set : 6]"
        },
        {
          "typeId": 30306,
          "prompt": "$ax+by+c=0$, $bx+cy+a=0$ এবং $cx+ay+b=0$ রেখাত্রয় সমবিন্দু হওয়ার শর্ত কোনটি?",
          "options": [
            "$b+a=c$",
            "$a+b+c=0$",
            "$a+b+c=-1$",
            "$a=b+c$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$a+b+c=0$।",
            "steps": [
              "সমবিন্দু হওয়ার শর্তে নির্ণায়কের মান শূন্য হলে $-(a^3+b^3+c^3-3abc) = -(a+b+c)(a^2+b^2+c^2-ab-bc-ca) = 0 \\Rightarrow a+b+c = 0$ (যখন $a, b, c$ অসমান)।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q27",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "CU A 21-22"
        },
        {
          "typeId": 30306,
          "prompt": "$4y-3x + 12 = 0$ এবং $4y - 3x + 3 = 0$ রেখাদ্বয়ের মধ্যবর্তী দূরত্ব কত একক?",
          "options": [
            "$\\frac{9}{5}$",
            "$\\frac{12}{5}$",
            "$\\frac{3}{5}$",
            "$\\frac{6}{5}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$\\frac{9}{5}$।",
            "steps": [
              "দুটি সমান্তরাল রেখার মধ্যবর্তী দূরত্ব $= \\frac{|12 - 3|}{\\sqrt{4^2 + (-3)^2}} = \\frac{9}{5}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q28",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "GST A 22-23"
        },
        {
          "typeId": 30306,
          "prompt": "$k$-এর মান কত হলে $2x - y + 7 = 0$ এবং $3x + ky - 5 = 0$ রেখা দুইটি পরস্পর লম্ব হবে?",
          "options": [
            "$4$",
            "$6$",
            "$9$",
            "$10$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$6$।",
            "steps": [
              "লম্ব হওয়ার শর্ত: $2(3) + (-1)k = 0 \\Rightarrow k = 6$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q29",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU A 24-25 SET-7"
        },
        {
          "typeId": 30306,
          "prompt": "$x-3y - 2 = 0$ রেখার ওপর অবস্থিত $P$ বিন্দুটি $(2, 3)$ এবং $(6,-5)$ হতে সমদূরবর্তী হলে $P$ বিন্দুর স্থানাঙ্ক কত?",
          "options": [
            "$(4, 14)$",
            "$(-10, 4)$",
            "$(14, 4)$",
            "$(4, -10)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$(14, 4)$।",
            "steps": [
              "সমদূরবর্তী শর্তে $(x-2)^2 + (y-3)^2 = (x-6)^2 + (y+5)^2 \\Rightarrow 8x - 16y = 48 \\Rightarrow x - 2y = 6$। আবার $x - 3y = 2$। সমীকরণ দুটি সমাধান করে পাই $y = 4$ এবং $x = 14$। সুতরাং $P(14, 4)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q30",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "DU A 21-22"
        },
        {
          "typeId": 30306,
          "prompt": "$4y = 3(x - 4)$ এবং $4y = 3(x + 1)$ রেখা দুইটির মধ্যবর্তী লম্ব দূরত্ব কত?",
          "options": [
            "$3$",
            "$9$",
            "$12$",
            "$6$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$3$।",
            "steps": [
              "$4y - 3x + 12 = 0$ ও $4y - 3x - 3 = 0$ এর মধ্যবর্তী লম্ব দূরত্ব $= \\frac{|12 - (-3)|}{\\sqrt{4^2 + (-3)^2}} = \\frac{15}{5} = 3$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q31",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU A 24-25 SET-10"
        },
        {
          "typeId": 30306,
          "prompt": "$2x-y+7=0$ এবং $3x-ay-5=0$ রেখা দুইটি লম্ব হলে '$a$' এর মান কোনটি?",
          "options": [
            "$-\\frac{3}{2}$",
            "$\\frac{3}{2}$",
            "$-6$",
            "$6$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$-6$।",
            "steps": [
              "লম্ব হওয়ার শর্তানুসারে $2(3) + (-1)(-a) = 0 \\Rightarrow 6 + a = 0 \\Rightarrow a = -6$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q32",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "CU A 20-21"
        },
        {
          "typeId": 30306,
          "prompt": "$k$-এর মান কত হলে, $5x + 4y - 6 = 0$ এবং $2x + ky + 9 = 0$ রেখা দুটি পরস্পর সমান্তরাল হবে?",
          "options": [
            "$1$",
            "$\\frac{5}{8}$",
            "$\\frac{8}{5}$",
            "$\\frac{1}{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$\\frac{8}{5}$।",
            "steps": [
              "সমান্তরাল হওয়ার শর্ত: $\\frac{5}{2} = \\frac{4}{k} \\Rightarrow k = \\frac{8}{5}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q33",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 30306,
          "prompt": "$x+y = 5$ এবং $y - x = 1$ সরলরেখাদ্বয়ের ছেদবিন্দুগামী $y$-অক্ষের সমান্তরাল সরলরেখার সমীকরণ-",
          "options": [
            "$y = 3$",
            "$y = 2$",
            "$x = 3$",
            "$x = 2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$x = 2$।",
            "steps": [
              "সমীকরণ দুটি সমাধান করে ছেদবিন্দু পাই $(2, 3)$। $(2, 3)$ বিন্দুগামী $y$-অক্ষের সমান্তরাল সরলরেখার সমীকরণ $x = 2$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q34",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU A 2024-25 Set 13"
        },
        {
          "typeId": 30306,
          "prompt": "$2x + 6y + 4 = 0$ এবং $3x + 9y - 4 = 0$ সরলরেখাদ্বয়ের মধ্যবর্তী লম্বদূরত্ব কত একক?",
          "options": [
            "$8$",
            "$\\frac{\\sqrt{10}}{3}$",
            "$\\frac{10}{\\sqrt{3}}$",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$\\frac{\\sqrt{10}}{3}$।",
            "steps": [
              "প্রথম সমীকরণকে $3$ ও দ্বিতীয়টিকে $2$ দ্বারা গুণ করে পাই $6x + 18y + 12 = 0$ এবং $6x + 18y - 8 = 0$। মধ্যবর্তী লম্বদূরত্ব $d = \\frac{|12 - (-8)|}{\\sqrt{6^2 + 18^2}} = \\frac{20}{\\sqrt{360}} = \\frac{20}{6\\sqrt{10}} = \\frac{\\sqrt{10}}{3}$ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q35",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 30306,
          "prompt": "$2x - y + 7 = 0$ রেখাটি $3x + ky - 5 = 0$ রেখার উপর লম্ব হলে $k$ এর মান কত হবে?",
          "options": [
            "$3$",
            "$-6$",
            "$5$",
            "$6$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$6$।",
            "steps": [
              "লম্ব হওয়ার শর্তানুসারে $a_1 a_2 + b_1 b_2 = 0 \\Rightarrow 2(3) + (-1)k = 0 \\Rightarrow k = 6$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q36",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "RB 19"
        },
        {
          "typeId": 30306,
          "prompt": "$4x + 3y = c$ এবং $12x - 5y = 2(c + 3)$ রেখাদ্বয় মূলবিন্দু হতে সমদূরবর্তী হলে $c$ এর মান কত?",
          "options": [
            "$10$",
            "$12$",
            "$14$",
            "$8$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$10$।",
            "steps": [
              "মূলবিন্দু হতে সমদূরবর্তী হলে $\\frac{|c|}{\\sqrt{4^2 + 3^2}} = \\frac{|2(c+3)|}{\\sqrt{12^2 + (-5)^2}} \\Rightarrow \\frac{2(c+3)}{13} = \\pm \\frac{c}{5} \\Rightarrow 10c + 30 = \\pm 13c \\Rightarrow c = 10$ অথবা $-\\frac{30}{23}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q37",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU A 23-24 SET-I"
        },
        {
          "typeId": 30306,
          "prompt": "$5x - 7y = 15$ রেখার উপর লম্ব এবং $(2, -3)$ বিন্দুগামী সরলরেখাটির সমীকরণ-",
          "options": [
            "$7x - 5y + 1 = 0$",
            "$7x + 5y = 15$",
            "$5x + 7y + 15 = 0$",
            "$7x + 5y + 1 = 0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$7x + 5y + 1 = 0$।",
            "steps": [
              "লম্ব রেখার সমীকরণ: $7(x - 2) + 5(y + 3) = 0 \\Rightarrow 7x + 5y + 1 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q38",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU A 23-24 SET-I"
        },
        {
          "typeId": 30306,
          "prompt": "$3x - 7y + 2 = 0$ সরলরেখার ওপর লম্ব এবং $(1, 2)$ বিন্দুগামী সরলরেখার সমীকরণ কোনটি?",
          "options": [
            "$3x + 7y - 13 = 0$",
            "$7x + 3y - 13 = 0$",
            "$7x + 3y + 13 = 0$",
            "$7x + 3y - 15 = 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$7x + 3y - 13 = 0$।",
            "steps": [
              "নির্ণেয় লম্ব সরলরেখা: $7x + 3y = 7(1) + 3(2) = 13 \\Rightarrow 7x + 3y - 13 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q39",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "CU-A 19-20 Set-1"
        },
        {
          "typeId": 30306,
          "prompt": "$y = -5x + 9$ রেখার সাথে লম্ব রেখার ঢাল কোনটি?",
          "options": [
            "$5$",
            "$-5$",
            "$\\frac{1}{5}$",
            "$-\\frac{1}{5}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$\\frac{1}{5}$।",
            "steps": [
              "প্রদত্ত রেখার ঢাল $m = -5$, তাই লম্ব রেখার ঢাল $m_1 = -\\frac{1}{-5} = \\frac{1}{5}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q40",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU A 23-24 SET-M, JU A 23-24 SET-N"
        },
        {
          "typeId": 30306,
          "prompt": "$A(2,1)$ ও $B(5,2)$ বিন্দু দুইটির সংযোগ রেখার লম্ব সমদ্বিখন্ডকের সমীকরণ কোনটি?",
          "options": [
            "$3x + 2y = 12$",
            "$3x + y = 12$",
            "$6x + 2y = 12$",
            "$3x - y = 12$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$3x + y = 12$।",
            "steps": [
              "$AB$ রেখার সমীকরণ $x - 3y + 1 = 0$ এবং $AB$ এর মধ্যবিন্দু $\\left(\\frac{7}{2}, \\frac{3}{2}\\right)$। মধ্যবিন্দুগামী লম্ব সমদ্বিখন্ডক: $3x + y = 3\\left(\\frac{7}{2}\\right) + \\frac{3}{2} = 12 \\Rightarrow 3x + y = 12$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q41",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 30306,
          "prompt": "$y = x + 4$ এবং $y = x$ রেখাদ্বয়ের লম্বদূরত্ব-",
          "options": [
            "$4$ একক",
            "$2\\sqrt{2}$ একক",
            "$2$ একক",
            "$4\\sqrt{2}$ একক"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$2\\sqrt{2}$ একক।",
            "steps": [
              "$x - y + 4 = 0$ ও $x - y = 0$ সমান্তরাল রেখাদ্বয়ের লম্ব দূরত্ব $= \\frac{|4 - 0|}{\\sqrt{1^2 + (-1)^2}} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q42",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "DU A 18-19"
        },
        {
          "typeId": 30306,
          "prompt": "$(1,2)$ বিন্দু হতে $x = \\sqrt{3}y + 4$ রেখার উপর একটি লম্ব অঙ্কিত হল। মূলবিন্দু হতে ঐ লম্বের দূরত্ব কত?",
          "options": [
            "$\\frac{-2 - \\sqrt{3}}{2}$",
            "$\\frac{2 + \\sqrt{3}}{2}$",
            "$\\frac{2 \\pm \\sqrt{3}}{2}$",
            "$\\frac{-2 \\pm \\sqrt{3}}{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$\\frac{2 + \\sqrt{3}}{2}$।",
            "steps": [
              "$(1,2)$ বিন্দুগামী ও $x - \\sqrt{3}y - 4 = 0$ এর উপর লম্ব রেখা: $\\sqrt{3}x + y = \\sqrt{3}(1) + 2 \\Rightarrow \\sqrt{3}x + y - (2 + \\sqrt{3}) = 0$। মূলবিন্দু $(0,0)$ হতে দূরত্ব $= \\frac{|-(2 + \\sqrt{3})|}{\\sqrt{3 + 1}} = \\frac{2 + \\sqrt{3}}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q43",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "CUET 14-15, JU A 23-24 SET-P, কেতাব স্যার"
        },
        {
          "typeId": 30306,
          "prompt": "দুটি সরলরেখার সমীকরণ $ax + by = c$ এবং $bx - ay = c$, যেখানে $a, b, c$ এর মান শূন্য নয়। সরলরেখা দুটির লেখচিত্র পরস্পর -",
          "options": [
            "লম্ব",
            "একটি বিন্দুতে ছেদ করে কিন্তু লম্ব নয়",
            "দুটি বিন্দুতে ছেদ করে",
            "সমান্তরাল"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "লম্ব।",
            "steps": [
              "ঢালদ্বয় $m_1 = -\\frac{a}{b}$ ও $m_2 = \\frac{b}{a}$। যেহেতু $m_1 m_2 = -1$, তাই রেখাদ্বয় পরস্পর লম্ব।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q44",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "CU A 16-17"
        },
        {
          "typeId": 30306,
          "prompt": "$c$ এর কোন মানের জন্য $4x + 3y = c$ ও $12x - 5y = 2(c+3)$ রেখাদ্বয় মূল বিন্দু হতে সমদূরবর্তী হবে?",
          "options": [
            "$8$",
            "$10$",
            "$11$",
            "$12$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$10$।",
            "steps": [
              "$\\frac{|c|}{5} = \\frac{|2c + 6|}{13} \\Rightarrow 13c = \\pm(10c + 30) \\Rightarrow c = 10$ অথবা $-\\frac{30}{23}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q45",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 30306,
          "prompt": "$x - y - 2 = 0$ এবং $2x - 2y + 4 = 0$ রেখাদ্বয়ের মধ্যবর্তী দূরত্ব",
          "options": [
            "$3\\sqrt{2}$",
            "$\\frac{3}{\\sqrt{2}}$",
            "$2\\sqrt{2}$",
            "$\\sqrt{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$2\\sqrt{2}$।",
            "steps": [
              "দ্বিতীয় রেখাটিকে $2$ দ্বারা ভাগ করে পাই $x - y + 2 = 0$। মধ্যবর্তী দূরত্ব $= \\frac{|2 - (-2)|}{\\sqrt{1^2 + (-1)^2}} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q46",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU A 23-24 SET-Q"
        },
        {
          "typeId": 30306,
          "prompt": "$4x - 3y + 2 = 0$ এবং $8x - py - 9 = 0$ সরলরেখা দুটি পরস্পর সমান্তরাল হলে $p$-এর মান কোনটি?",
          "options": [
            "$-3$",
            "$3$",
            "$-6$",
            "$6$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$6$।",
            "steps": [
              "সমান্তরাল হওয়ার শর্ত: $4(-p) - 8(-3) = 0 \\Rightarrow -4p + 24 = 0 \\Rightarrow p = 6$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q47",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU A 22-23 SET-G"
        },
        {
          "typeId": 30306,
          "prompt": "$c$ এর মান কত হলে $5cx - cy + 7 = 0$ ও $\\frac{x}{5} + cy - 5 = 0$ রেখা দুইটি পরস্পর লম্ব হবে?",
          "options": [
            "$-1$",
            "$2$",
            "$-2$",
            "$1$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$1$।",
            "steps": [
              "প্রথম রেখার ঢাল $m_1 = 5$ ($c \\neq 0$) এবং দ্বিতীয় রেখার ঢাল $m_2 = -\\frac{1}{5c}$। লম্ব হওয়ায় $5 \\times \\left(-\\frac{1}{5c}\\right) = -1 \\Rightarrow c = 1$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q48",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "RU C 20-21 (SET 2)"
        },
        {
          "typeId": 30306,
          "prompt": "নিম্নের কোন সমীকরণটি $(4, -3)$ বিন্দু দিয়ে যায় এবং $2x + 11y - 2 = 0$ রেখাটির সমান্তরাল হয়?",
          "options": [
            "$2x + y + 25 = 0$",
            "$2x + 11y + 25 = 0$",
            "$2x + 5y + 25 = 0$",
            "$2x + 11y - 25 = 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$2x + 11y + 25 = 0$।",
            "steps": [
              "সমান্তরাল রেখা $2x + 11y + k = 0$। $(4, -3)$ বসিয়ে পাই $8 - 33 + k = 0 \\Rightarrow k = 25$, সুতরাং $2x + 11y + 25 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q49",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "CU A 13-14, CU A 12-13"
        },
        {
          "typeId": 30306,
          "prompt": "$(-8, 3)$ এবং $(2, 1)$ বিন্দুগামী সরলরেখা $(11, -1)$ এবং $(k, 0)$ বিন্দুগামী সরলরেখার সমান্তরাল হলে $k$ এর মান কত?",
          "options": [
            "$6$",
            "$5$",
            "$3$",
            "$8$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$6$।",
            "steps": [
              "সমান্তরাল হওয়ায় ঢাল সমান: $\\frac{1 - 3}{2 - (-8)} = \\frac{0 - (-1)}{k - 11} \\Rightarrow \\frac{-2}{10} = \\frac{1}{k - 11} \\Rightarrow k - 11 = -5 \\Rightarrow k = 6$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q50",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU A 21-22 SET F"
        },
        {
          "typeId": 30306,
          "prompt": "একটি সরলরেখা কর্তৃক $y$-অক্ষের খন্ডিতাংশ $5$ এবং রেখাটি $2x + 3y + 5 = 0$ এর উপর লম্ব। রেখাটির সমীকরণ কোনটি?",
          "options": [
            "$3x - 2y + 10 = 0$",
            "$3x - 2y - 10 = 0$",
            "$3x + 2y + 10 = 0$",
            "$3x + 2y + 20 = 0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$3x - 2y + 10 = 0$।",
            "steps": [
              "$2x + 3y + 5 = 0$ এর লম্ব রেখার ঢাল $m = \\frac{3}{2}$ এবং $y$-ছেদাংশ $c = 5$। সুতরাং $y = \\frac{3}{2}x + 5 \\Rightarrow 3x - 2y + 10 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q51",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU A 21-22 SET M"
        },
        {
          "typeId": 30306,
          "prompt": "$y = -7x + 9$ রেখার সাথে লম্ব রেখার নতি কত?",
          "options": [
            "$\\frac{1}{7}$",
            "$-\\frac{1}{7}$",
            "$-7$",
            "$7$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$\\frac{1}{7}$।",
            "steps": [
              "$y = -7x + 9$ রেখার ঢাল $m_1 = -7$। লম্ব রেখার নতি (ঢাল) $m_2 = -\\frac{1}{-7} = \\frac{1}{7}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q52",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "DB 17, DU A 14-15, কেতাব স্যার"
        },
        {
          "typeId": 30306,
          "prompt": "$(-1, 2)$ বিন্দু হতে $4x - 3y - 5 = 0$ রেখাটির লম্ব দূরত্ব কত?",
          "options": [
            "$5$ একক",
            "$3$ একক",
            "$7$ একক",
            "$4$ একক"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$3$ একক।",
            "steps": [
              "$(-1, 2)$ বিন্দু হতে $4x - 3y - 5 = 0$ রেখার লম্ব দূরত্ব $= \\frac{|4(-1) - 3(2) - 5|}{\\sqrt{4^2 + (-3)^2}} = \\frac{|-15|}{5} = 3$ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q53",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU A 19-20 SET-C"
        },
        {
          "typeId": 30306,
          "prompt": "$(-2, 3)$ বিন্দু হতে $x - y = 5$ রেখার লম্ব দূরত্ব কত?",
          "options": [
            "$2\\sqrt{5}$",
            "$5\\sqrt{2}$",
            "$\\sqrt{2}$",
            "$\\sqrt{5}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$5\\sqrt{2}$।",
            "steps": [
              "$(-2, 3)$ বিন্দু হতে $x - y - 5 = 0$ রেখার লম্ব দূরত্ব $= \\frac{|-2 - 3 - 5|}{\\sqrt{1^2 + (-1)^2}} = \\frac{10}{\\sqrt{2}} = 5\\sqrt{2}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q54",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU A 19-20 SET P"
        },
        {
          "typeId": 30306,
          "prompt": "$x + y = 6$ এবং $x - y = 2$ সরলরেখাদ্বয়ের ছেদবিন্দুগামী এবং $x$-অক্ষের উপর লম্বরেখার সমীকরণ কোনটি?",
          "options": [
            "$x=2$",
            "$x=4$",
            "$y=2$",
            "$y=4$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$x=4$।",
            "steps": [
              "$x + y = 6$ ও $x - y = 2$ যোগ করে পাই $2x = 8 \\Rightarrow x = 4$ এবং $y = 2$, অর্থাৎ ছেদবিন্দু $(4, 2)$। $(4, 2)$ বিন্দুগামী ও $x$-অক্ষের উপর লম্ব রেখার সমীকরণ $x = 4$। (শুদ্ধি নোট: চর্চায় এই প্রশ্নের ব্যাখ্যায় ভুলবশত অন্য একটি সমদূরবর্তী বিন্দু নির্ণয়ের সমাধান যুক্ত রয়েছে; সঠিক সমাধান উপরে দেওয়া হলো।)"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q55",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "CTG.B 23, BB 19, All.B 18, CTG.B 17, BUP FST 21-22, DU A 13-14, কেতাব স্যার"
        },
        {
          "typeId": 30306,
          "prompt": "$\\lambda$ এর মান কত হলে $3x - y + 7 = 0$ এবং $3x + \\lambda y - 5 = 0$ রেখা দুইটি পরস্পর লম্ব হবে?",
          "options": [
            "$6$",
            "$7$",
            "$8$",
            "$9$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$9$।",
            "steps": [
              "লম্ব হওয়ার শর্তানুসারে $3(3) + (-1)\\lambda = 0 \\Rightarrow \\lambda = 9$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q56",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "BUTEX 12-13, RU C 14-15"
        },
        {
          "typeId": 30306,
          "prompt": "$a$ এর মান কত হলে, $3x + 5y + 7 = 0$ ও $x - ay + 11 = 0$ রেখাদ্বয় পরস্পর সমান্তরাল হবে?",
          "options": [
            "$\\frac{3}{5}$",
            "$-\\frac{3}{5}$",
            "$-\\frac{5}{3}$",
            "$\\frac{5}{3}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$-\\frac{5}{3}$।",
            "steps": [
              "সমান্তরাল হওয়ার শর্ত: $\\frac{3}{1} = \\frac{5}{-a} \\Rightarrow -3a = 5 \\Rightarrow a = -\\frac{5}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q57",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU A 17-18 SET 1"
        },
        {
          "typeId": 30306,
          "prompt": "$(1, \\sqrt{3})$ বিন্দু থেকে $x\\sqrt{3} - y - 8 = 0$ রেখার দূরত্ব $P$ এবং প্রদত্ত রেখার উপর অঙ্কিত লম্ব $X$ অক্ষের সাথে $\\theta$ কোণ উৎপন্ন করে। $\\theta$ এর মান কত?",
          "options": [
            "$30^\\circ$",
            "$60^\\circ$",
            "$120^\\circ$",
            "$150^\\circ$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$150^\\circ$।",
            "steps": [
              "প্রদত্ত রেখা $y = \\sqrt{3}x - 8$ এর ঢাল $m = \\sqrt{3}$। লম্ব রেখার ঢাল $m_\\perp = -\\frac{1}{\\sqrt{3}}$। সুতরাং $\\tan\\theta = -\\frac{1}{\\sqrt{3}} \\Rightarrow \\theta = 150^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q58",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "SB 22, RB 21, RCC 20, RU H 17-18, অসীম স্যার"
        },
        {
          "typeId": 30306,
          "prompt": "$x - y = 0$ সঞ্চাররেখার উপর লম্ব এবং মূলবিন্দুগামী রেখার সমীকরণ কী?",
          "options": [
            "$x+y=-1$",
            "$x+y=1$",
            "$x+y=0$",
            "$x-y=\\sqrt{5}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$x+y=0$।",
            "steps": [
              "$x - y = 0$ এর উপর লম্ব রেখা $x + y + k = 0$। মূলবিন্দু $(0,0)$ দিয়ে গেলে $k = 0$, সুতরাং $x + y = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q59",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU A 14-15 SET 1, JnU A 16-17"
        },
        {
          "typeId": 30306,
          "prompt": "$Y$ অক্ষের উপরিস্থিত যে বিন্দুগুলো হতে $3y = 4x - 10$ রেখার উপর অঙ্কিত লম্ব দূরত্ব $4$ একক হয়, তবে তাদের স্থানাঙ্ক কত?",
          "options": [
            "$(0, 10)$ and $(0, -\\frac{10}{3})$",
            "$(0, 10)$ and $(0, \\frac{10}{3})$",
            "$(0, -10)$ and $(0, \\frac{10}{3})$",
            "None of these"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$(0, -10)$ and $(0, \\frac{10}{3})$।",
            "steps": [
              "ধরি বিন্দুটি $(0, b)$ এবং প্রদত্ত রেখা $4x - 3y - 10 = 0$। শর্তমতে $\\frac{|4(0) - 3b - 10|}{\\sqrt{4^2 + (-3)^2}} = 4 \\Rightarrow -3b - 10 = \\pm 20 \\Rightarrow b = -10$ অথবা $\\frac{10}{3}$। সুতরাং বিন্দুদ্বয় $(0, -10)$ এবং $\\left(0, \\frac{10}{3}\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q60",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "CUET 10-11, RU H 13-14"
        },
        {
          "typeId": 30306,
          "prompt": "$y + x + 9 = 0$ রেখার সমতলে $(4,7)$ বিন্দুগামী লম্বরেখার সমীকরণ কোনটি?",
          "options": [
            "$y = x + 3$",
            "$X = 4y$",
            "$Y = 7x$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$y = x + 3$।",
            "steps": [
              "প্রদত্ত রেখার ঢাল $m_1 = -1$, তাই লম্ব রেখার ঢাল $m_2 = 1$। $(4, 7)$ বিন্দুগামী সমীকরণ: $y - 7 = 1(x - 4) \\Rightarrow y = x + 3$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q61",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "RU H 12-13"
        },
        {
          "typeId": 30306,
          "prompt": "$4x + 3y + 19 = 0$ এবং $4x + 3y + 9 = 0$ রেখাদ্বয়ের লম্ব দূরত্ব কত একক?",
          "options": [
            "$28$",
            "$10$",
            "$2$",
            "$4$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$2$।",
            "steps": [
              "লম্ব দূরত্ব $= \\frac{|19 - 9|}{\\sqrt{4^2 + 3^2}} = \\frac{10}{5} = 2$ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q62",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU A 12-13 SET 1"
        },
        {
          "typeId": 30306,
          "prompt": "$3x - 4y - 18 = 0$ এবং $-3x + 4y - 7 = 0$ রেখাদ্বয়ের মধ্যবর্তী লম্ব-দূরত্ব কত?",
          "options": [
            "$\\pm 5$",
            "$\\pm \\frac{11}{5}$",
            "$\\frac{11}{5}$",
            "$5$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$5$।",
            "steps": [
              "দ্বিতীয় রেখাটি $3x - 4y + 7 = 0$। মধ্যবর্তী লম্ব দূরত্ব $= \\frac{|-18 - 7|}{\\sqrt{3^2 + (-4)^2}} = \\frac{25}{5} = 5$ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q63",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "CB 21, JU A 12-13 SET 3"
        },
        {
          "typeId": 30306,
          "prompt": "$(4, -5)$ বিন্দুগামী $x$-অক্ষের সমান্তরাল সরলরেখার সমীকরণ-",
          "options": [
            "$y + 5 = 0$",
            "$x - 4 = 0$",
            "$y - 5 = 0$",
            "$x + 5 = 0$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$y + 5 = 0$।",
            "steps": [
              "$x$-অক্ষের সমান্তরাল এবং $(4, -5)$ বিন্দুগামী রেখার সমীকরণ $y = -5 \\Rightarrow y + 5 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q64",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU A 11-12 SET 1"
        },
        {
          "typeId": 30306,
          "prompt": "$\\alpha$ সূক্ষ্মকোণ হলে, $x\\cos\\alpha + y\\sin\\alpha = 4$ এবং $4x + 3y = 0$ সমান্তরাল রেখাদ্বয়ের দূরত্ব-",
          "options": [
            "$-1$ unit",
            "$\\frac{4}{5}$ units",
            "$4$ units",
            "$9$ units"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$4$ units।",
            "steps": [
              "দ্বিতীয় রেখা $4x + 3y = 0$ মূলবিন্দুগামী এবং প্রথম রেখা $x\\cos\\alpha + y\\sin\\alpha = 4$ এর মূলবিন্দু হতে লম্ব দূরত্ব $4$ একক। যেহেতু রেখাদ্বয় সমান্তরাল, তাই এদের মধ্যবর্তী দূরত্ব $4$ একক।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q65",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "DU A 06-07"
        },
        {
          "typeId": 30306,
          "prompt": "$(4, -2)$ বিন্দু থেকে $5x + 12y = 3$ রেখার লম্ব দূরত্ব কত?",
          "options": [
            "$\\frac{7}{8}$",
            "$\\frac{8}{13}$",
            "$\\frac{7}{13}$",
            "$\\frac{13}{7}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$\\frac{7}{13}$।",
            "steps": [
              "লম্ব দূরত্ব $= \\frac{|5(4) + 12(-2) - 3|}{\\sqrt{5^2 + 12^2}} = \\frac{|20 - 24 - 3|}{13} = \\frac{7}{13}$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q66",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "DU A 06-07, DU A 03-04, CU A 15-16"
        },
        {
          "typeId": 30306,
          "prompt": "$2x - 5y + 3 = 0$, $4x - 10y + 11 = 0$ এর সমাধান-",
          "options": [
            "$(2, 3)$",
            "$(-1, 0)$",
            "$(-1, -\\frac{7}{10})$",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "কোনটিই নয়।",
            "steps": [
              "দ্বিতীয় রেখাটি $2x - 5y + \\frac{11}{2} = 0$, যা প্রথম রেখা $2x - 5y + 3 = 0$ এর সমান্তরাল। সমান্তরাল রেখাদ্বয় পরস্পরকে ছেদ করে না, তাই কোনো সমাধান নেই।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q67",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "JU A 10-11 SET 1"
        },
        {
          "typeId": 30306,
          "prompt": "$(1, -1)$ এবং $(2, 4)$ বিন্দুদ্বয়ের সংযোজক সরলরেখার লম্ব সমদ্বিখন্ডকের সমীকরণ কোনটি?",
          "options": [
            "$x + 3y - 6 = 0$",
            "$x + 5y - 9 = 0$",
            "$x - 3y - 6 = 0$",
            "None"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$x + 5y - 9 = 0$।",
            "steps": [
              "মধ্যবিন্দু $\\left(\\frac{3}{2}, \\frac{3}{2}\\right)$ এবং সংযোগরেখার ঢাল $m = \\frac{4 - (-1)}{2 - 1} = 5$, তাই লম্ব সমদ্বিখণ্ডকের ঢাল $-\\frac{1}{5}$। সমীকরণ: $y - \\frac{3}{2} = -\\frac{1}{5}\\left(x - \\frac{3}{2}\\right) \\Rightarrow x + 5y - 9 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q68",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "BSMRSTU A 15-16"
        },
        {
          "typeId": 30306,
          "prompt": "$3x + 4y = 10$ রেখাটির উপর মূলবিন্দু হতে অংকিত লম্বের দৈর্ঘ্য-",
          "options": [
            "$2$",
            "$\\sqrt{2}$",
            "$5$",
            "$\\sqrt{5}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$2$।",
            "steps": [
              "মূলবিন্দু $(0,0)$ থেকে লম্বের দৈর্ঘ্য $= \\frac{|-10|}{\\sqrt{3^2 + 4^2}} = \\frac{10}{5} = 2$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q69",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "DU A 02-03"
        },
        {
          "typeId": 30306,
          "prompt": "$m$ এর কোন মানের জন্য $(m-1)x + (m+1)y - 7 = 0$, $3x + 5y + 7 = 0$ রেখার সমান্তরাল হবে?",
          "options": [
            "$m=1$",
            "$m=10$",
            "$m=4$",
            "$m=6$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$m=4$।",
            "steps": [
              "সমান্তরাল হওয়ার শর্তানুসারে $\\frac{m-1}{3} = \\frac{m+1}{5} \\Rightarrow 5m - 5 = 3m + 3 \\Rightarrow 2m = 8 \\Rightarrow m = 4$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q70",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "DU A 01-02"
        },
        {
          "typeId": 30306,
          "prompt": "$(-5, 7)$, $(3, -1)$ বিন্দুদ্বয়ের সংযোগকারী রেখাংশের লম্ব সমদ্বিখণ্ডক রেখার সমীকরণ কি?",
          "options": [
            "$y - 3 = x + 1$",
            "$y + 1 = x - 3$",
            "$y + 3 = x - 1$",
            "$y - 1 = x - 3$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল বিষয়ক",
            "whyThisValue": "$y - 3 = x + 1$।",
            "steps": [
              "মধ্যবিন্দু $(-1, 3)$ এবং ঢাল $m = \\frac{-1 - 7}{3 - (-5)} = -1$, তাই লম্ব সমদ্বিখণ্ডকের ঢাল $1$। সমীকরণ: $y - 3 = 1(x + 1) \\Rightarrow y - 3 = x + 1$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t6:q71",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল বিষয়ক",
          "sourceTag": "DU A 00-01"
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "ch03-straight-line:t7",
      "title": "কোণের সমদ্বিখণ্ডক , অন্তর্ভুক্ত কোন নির্ণয়",
      "questions": [
        {
          "typeId": 30307,
          "prompt": "$y = b$ ও $\\sqrt{3}x - y + 1 = 0$ রেখাদ্বয়ের সূক্ষ্মকোণের মান কত?",
          "options": [
            "$60^\\circ$",
            "$30^\\circ$",
            "$90^\\circ$",
            "$45^\\circ$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কোণের সমদ্বিখণ্ডক , অন্তর্ভুক্ত কোন নির্ণয়",
            "whyThisValue": "$60^\\circ$।",
            "steps": [
              "$m_1 = 0, m_2 = \\sqrt{3} \\Rightarrow \\tan\\theta = \\sqrt{3} \\Rightarrow \\theta = 60^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t7:q1",
          "formulaIndex": 0,
          "formulaLabel": "কোণের সমদ্বিখণ্ডক , অন্তর্ভুক্ত কোন নির্ণয়",
          "sourceTag": "CU-A 22-23 (Shift-4)"
        },
        {
          "typeId": 30307,
          "prompt": "$y = 3x + 7$ এবং $3y - x = 8$ সরলরেখাদ্বয়ের মধ্যে অন্তর্ভুক্ত সূক্ষ্মকোণের মান কত?",
          "options": [
            "$\\tan^{-1}\\left(\\frac{4}{3}\\right)$",
            "$\\tan^{-1}\\left(\\frac{1}{2}\\right)$",
            "$\\tan^{-1}(1)$",
            "$\\tan^{-1}\\left(\\frac{3}{4}\\right)$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কোণের সমদ্বিখণ্ডক , অন্তর্ভুক্ত কোন নির্ণয়",
            "whyThisValue": "$\\tan^{-1}\\left(\\frac{4}{3}\\right)$।",
            "steps": [
              "$m_1 = 3, m_2 = \\frac{1}{3} \\Rightarrow \\tan\\theta = \\left|\\frac{3 - \\frac{1}{3}}{1 + 3\\cdot\\frac{1}{3}}\\right| = \\frac{8/3}{2} = \\frac{4}{3} \\Rightarrow \\theta = \\tan^{-1}\\left(\\frac{4}{3}\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t7:q2",
          "formulaIndex": 0,
          "formulaLabel": "কোণের সমদ্বিখণ্ডক , অন্তর্ভুক্ত কোন নির্ণয়",
          "sourceTag": "JnU A 15-16"
        },
        {
          "typeId": 30307,
          "prompt": "$y = b$ এবং $\\sqrt{3}x - y + 1 = 0$ রেখাদ্বয়ের অন্তর্ভুক্ত সূক্ষ্মকোণের মান-",
          "options": [
            "$30^\\circ$",
            "$45^\\circ$",
            "$60^\\circ$",
            "$90^\\circ$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কোণের সমদ্বিখণ্ডক , অন্তর্ভুক্ত কোন নির্ণয়",
            "whyThisValue": "$60^\\circ$।",
            "steps": [
              "$m_1 = 0, m_2 = \\sqrt{3} \\Rightarrow \\theta = \\tan^{-1}(\\sqrt{3}) = 60^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t7:q3",
          "formulaIndex": 0,
          "formulaLabel": "কোণের সমদ্বিখণ্ডক , অন্তর্ভুক্ত কোন নির্ণয়",
          "sourceTag": "DU A 18-19"
        },
        {
          "typeId": 30307,
          "prompt": "$x = a$ এবং $\\sqrt{3}x - y + 1 = 0$ রেখাদ্বয়ের মধ্যবর্তী সূক্ষ্মকোণের মান-",
          "options": [
            "$30^\\circ$",
            "$45^\\circ$",
            "$60^\\circ$",
            "$75^\\circ$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কোণের সমদ্বিখণ্ডক , অন্তর্ভুক্ত কোন নির্ণয়",
            "whyThisValue": "$30^\\circ$।",
            "steps": [
              "$\\sqrt{3}x - y + 1 = 0$ রেখাটি $x$-অক্ষের সাথে $60^\\circ$ কোণ করে, আর $x = a$ রেখাটি $90^\\circ$। তাই মধ্যবর্তী সূক্ষ্মকোণ $90^\\circ - 60^\\circ = 30^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t7:q4",
          "formulaIndex": 0,
          "formulaLabel": "কোণের সমদ্বিখণ্ডক , অন্তর্ভুক্ত কোন নির্ণয়",
          "sourceTag": "DU A 16-17"
        },
        {
          "typeId": 30307,
          "prompt": "$2x + 3y = 1$ এবং $x - 2y + 2 = 0$ রেখাদ্বয়ের অন্তর্ভুক্ত সূক্ষ্মকোণটি -",
          "options": [
            "$\\tan^{-1}\\left(-\\frac{7}{4}\\right)$",
            "$\\tan^{-1}\\left(-\\frac{4}{7}\\right)$",
            "$\\tan^{-1}\\left(\\frac{7}{4}\\right)$",
            "$\\tan^{-1}\\left(-\\frac{3}{4}\\right)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কোণের সমদ্বিখণ্ডক , অন্তর্ভুক্ত কোন নির্ণয়",
            "whyThisValue": "$\\tan^{-1}\\left(\\frac{7}{4}\\right)$।",
            "steps": [
              "$m_1 = -\\frac{2}{3}, m_2 = \\frac{1}{2} \\Rightarrow \\tan\\theta = \\left|\\frac{-\\frac{2}{3} - \\frac{1}{2}}{1 - \\frac{1}{3}}\\right| = \\frac{7/6}{2/3} = \\frac{7}{4} \\Rightarrow \\theta = \\tan^{-1}\\left(\\frac{7}{4}\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t7:q5",
          "formulaIndex": 0,
          "formulaLabel": "কোণের সমদ্বিখণ্ডক , অন্তর্ভুক্ত কোন নির্ণয়",
          "sourceTag": "DIN.B 21, DU A 08-09, JnU A 15-16, অসীম স্যার"
        },
        {
          "typeId": 30307,
          "prompt": "$3x - 4y = 2$ এবং $4x - 3y = -1$ রেখাদ্বয় এর অন্তর্ভুক্ত সূক্ষ্ম কোণের সমদ্বিখণ্ডকের সমীকরণ নির্ণয় কর।",
          "options": [
            "$3x + 5y = 3$",
            "$7x - 7y = 1$",
            "$3x + 11y = 11$",
            "$7x + 11y = 23$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কোণের সমদ্বিখণ্ডক , অন্তর্ভুক্ত কোন নির্ণয়",
            "whyThisValue": "$7x - 7y = 1$।",
            "steps": [
              "$3x-4y-2=0$ ও $4x-3y+1=0$ রেখাদ্বয়ের ক্ষেত্রে $a_1a_2+b_1b_2 = 12+12 = 24 > 0$। তাই $(-)$ চিহ্ন নিয়ে সূক্ষ্মকোণের সমদ্বিখণ্ডক: $3x-4y-2 = -(4x-3y+1) \\Rightarrow 7x - 7y = 1$।"
            ]
          },
          "signature": "fullmd:math:ch03-straight-line:t7:q6",
          "formulaIndex": 0,
          "formulaLabel": "কোণের সমদ্বিখণ্ডক , অন্তর্ভুক্ত কোন নির্ণয়",
          "sourceTag": "KUET 13-14, RU F 13-14, CU A 14-15"
        }
      ]
    }
  ]
};
