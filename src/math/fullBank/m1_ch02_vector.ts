import type { FullBankChapterData } from "../../physics/fullBank/types";

export const FULL_BANK_M1_CH02_VECTOR: FullBankChapterData = {
  "subject": "math",
  "paper": 1,
  "chapterNumber": 2,
  "chapterId": "ch02-vector",
  "chapterNameBn": "ভেক্টর",
  "sourceKind": "full-md",
  "totalMcqCount": 25,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "ch02-vector:t1",
      "title": "মান ও অন্তর্ভুক্ত কোন নির্ণয় সংক্রান্ত",
      "questions": [
        {
          "typeId": 30201,
          "prompt": "$2\\hat{i} - \\hat{j} + 3\\hat{k}$ এবং $4\\hat{i} - 2\\hat{j} + 6\\hat{k}$ ভেক্টরদ্বয়ের মধ্যবর্তী কোণ কত?",
          "options": [
            "$45^\\circ$",
            "$90^\\circ$",
            "$180^\\circ$",
            "$0^\\circ$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মান ও অন্তর্ভুক্ত কোন নির্ণয় সংক্রান্ত",
            "whyThisValue": "$0^\\circ$।",
            "steps": [
              "$\\vec{B} = 2\\vec{A}$ হওয়ায় ভেক্টরদ্বয় সমমুখী সমান্তরাল, অথবা $\\cos\\theta = \\frac{28}{\\sqrt{14}\\cdot 2\\sqrt{14}} = 1 \\Rightarrow \\theta = 0^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t1:q1",
          "formulaIndex": 0,
          "formulaLabel": "মান ও অন্তর্ভুক্ত কোন নির্ণয় সংক্রান্ত",
          "sourceTag": "JnU A 16-17"
        },
        {
          "typeId": 30201,
          "prompt": "$\\vec{P} = 6\\hat{i}$ এবং $\\vec{Q} = 7\\hat{i}$ হলে, $\\vec{P}$ ও $\\vec{Q}$ এর মধ্যবর্তী কোণ কত?",
          "options": [
            "$180^\\circ$",
            "$120^\\circ$",
            "$90^\\circ$",
            "0"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মান ও অন্তর্ভুক্ত কোন নির্ণয় সংক্রান্ত",
            "whyThisValue": "0।",
            "steps": [
              "উভয়েই ধনাত্মক $x$-অক্ষ বরাবর ক্রিয়াশীল, তাই মধ্যবর্তী কোণ $0^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t1:q2",
          "formulaIndex": 0,
          "formulaLabel": "মান ও অন্তর্ভুক্ত কোন নির্ণয় সংক্রান্ত",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 30201,
          "prompt": "$\\vec{p} = 24\\hat{i} + 7\\hat{j}$ এবং $\\vec{q} = 20\\hat{i} + 15\\hat{j}$ হলে $(\\vec{p} + \\vec{q})$ এবং $(\\vec{p} - \\vec{q})$ এর অন্তর্বর্তী কোণ কত?",
          "options": [
            "$90^\\circ$",
            "$0^\\circ$",
            "$120^\\circ$",
            "$60^\\circ$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মান ও অন্তর্ভুক্ত কোন নির্ণয় সংক্রান্ত",
            "whyThisValue": "$90^\\circ$।",
            "steps": [
              "$(\\vec{p}+\\vec{q})\\cdot(\\vec{p}-\\vec{q}) = |\\vec{p}|^2 - |\\vec{q}|^2 = (576+49) - (400+225) = 625 - 625 = 0$, তাই অন্তর্বর্তী কোণ $90^\\circ$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t1:q3",
          "formulaIndex": 0,
          "formulaLabel": "মান ও অন্তর্ভুক্ত কোন নির্ণয় সংক্রান্ত",
          "sourceTag": "CU A 18-19"
        },
        {
          "typeId": 30201,
          "prompt": "ভেক্টর $\\vec{u} = \\hat{i} + \\hat{j}$ ও $\\vec{v} = \\hat{j} + \\hat{k}$ এর অন্তর্ভুক্ত কোণ-",
          "options": [
            "$\\cos^{-1}\\left(\\frac{1}{\\sqrt{3}}\\right)$",
            "$\\cos^{-1}\\left(\\frac{1}{3}\\right)$",
            "$\\cos^{-1}\\left(\\frac{1}{2}\\right)$",
            "$\\cos^{-1}\\left(\\frac{1}{\\sqrt{2}}\\right)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান ও অন্তর্ভুক্ত কোন নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\cos^{-1}\\left(\\frac{1}{2}\\right)$।",
            "steps": [
              "$\\cos\\theta = \\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}||\\vec{v}|} = \\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2} \\Rightarrow \\theta = \\cos^{-1}\\left(\\frac{1}{2}\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t1:q4",
          "formulaIndex": 0,
          "formulaLabel": "মান ও অন্তর্ভুক্ত কোন নির্ণয় সংক্রান্ত",
          "sourceTag": "DU A 18-19"
        },
        {
          "typeId": 30201,
          "prompt": "$2\\hat{i} - 3\\hat{k}$ এবং $\\hat{i} + \\hat{j} + \\hat{k}$ ভেক্টরদ্বয়ের অন্তর্ভুক্ত কোণ-",
          "options": [
            "$\\cos^{-1}\\left(\\frac{1}{\\sqrt{39}}\\right)$",
            "$\\cos^{-1}\\left(\\frac{1}{\\sqrt{9}}\\right)$",
            "$\\cos^{-1}\\left(\\frac{-1}{\\sqrt{39}}\\right)$",
            "$\\cos^{-1}\\left(\\frac{-1}{\\sqrt{36}}\\right)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মান ও অন্তর্ভুক্ত কোন নির্ণয় সংক্রান্ত",
            "whyThisValue": "$\\cos^{-1}\\left(\\frac{-1}{\\sqrt{39}}\\right)$।",
            "steps": [
              "$\\cos\\theta = \\frac{2-3}{\\sqrt{4+9}\\sqrt{1+1+1}} = \\frac{-1}{\\sqrt{39}} \\Rightarrow \\theta = \\cos^{-1}\\left(\\frac{-1}{\\sqrt{39}}\\right)$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t1:q5",
          "formulaIndex": 0,
          "formulaLabel": "মান ও অন্তর্ভুক্ত কোন নির্ণয় সংক্রান্ত",
          "sourceTag": "RU C 19-20 (Group-1)"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "ch02-vector:t2",
      "title": "সমতলীয় ভেক্টর সংক্রান্ত ও ক্ষেত্রফল এবং আয়তন সংক্রান্ত",
      "questions": [
        {
          "typeId": 30202,
          "prompt": "$\\lambda$ এর মান কত হলে, $2\\hat{i} + \\hat{j} - \\hat{k}$, $3\\hat{i} - 2\\hat{j} + 4\\hat{k}$ এবং $\\hat{i} - 3\\hat{j} + \\lambda\\hat{k}$ ভেক্টর তিনটি একই সমতলে থাকে?",
          "options": [
            "5",
            "7",
            "35",
            "-5"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সমতলীয় ভেক্টর সংক্রান্ত ও ক্ষেত্রফল এবং আয়তন সংক্রান্ত",
            "whyThisValue": "5।",
            "steps": [
              "সমতলীয় হওয়ার শর্ত $\\begin{vmatrix} 2 & 1 & -1 \\\\ 3 & -2 & 4 \\\\ 1 & -3 & \\lambda \\end{vmatrix} = 0 \\Rightarrow 2(-2\\lambda+12) - 1(3\\lambda-4) - 1(-9+2) = 0 \\Rightarrow -7\\lambda + 35 = 0 \\Rightarrow \\lambda = 5$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t2:q1",
          "formulaIndex": 0,
          "formulaLabel": "সমতলীয় ভেক্টর সংক্রান্ত ও ক্ষেত্রফল এবং আয়তন সংক্রান্ত",
          "sourceTag": "KhU Unit-A 2025-26"
        },
        {
          "typeId": 30202,
          "prompt": "$ABCDEF$ একটি সুষম ষড়ভূজ হলে $\\overrightarrow{AB}+\\overrightarrow{AC}+\\overrightarrow{AD}+\\overrightarrow{AE}+\\overrightarrow{AF}=$ ?",
          "options": [
            "$3\\overrightarrow{AD}$",
            "$2\\overrightarrow{AD}$",
            "$\\frac{3}{2}\\overrightarrow{AD}$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সমতলীয় ভেক্টর সংক্রান্ত ও ক্ষেত্রফল এবং আয়তন সংক্রান্ত",
            "whyThisValue": "$3\\overrightarrow{AD}$।",
            "steps": [
              "সুষম ষড়ভুজে $\\overrightarrow{AB}+\\overrightarrow{AF} = \\frac{1}{2}\\overrightarrow{AD}$ এবং $\\overrightarrow{AC}+\\overrightarrow{AE} = \\frac{3}{2}\\overrightarrow{AD}$ (অথবা $\\overrightarrow{AB}+\\overrightarrow{AE}=\\overrightarrow{AD}$ ও $\\overrightarrow{AC}+\\overrightarrow{AF}=\\overrightarrow{AD}$)। সুতরাং মোট যোগফল $= 3\\overrightarrow{AD}$। (শুদ্ধি নোট: এটি ভেক্টরের যোগ সংক্রান্ত প্রশ্ন হওয়ায় Type 4-এর সাথে বেশি সামঞ্জস্যপূর্ণ।)"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t2:q2",
          "formulaIndex": 0,
          "formulaLabel": "সমতলীয় ভেক্টর সংক্রান্ত ও ক্ষেত্রফল এবং আয়তন সংক্রান্ত",
          "sourceTag": "KhU B Unit 24-25"
        },
        {
          "typeId": 30202,
          "prompt": "$2\\hat{i} + \\hat{j} - \\hat{k}$, $3\\hat{i} - 2\\hat{j} + 4\\hat{k}$ এবং $\\hat{i} - 3\\hat{j} + a\\hat{k}$ ভেক্টর তিনটি সমতলীয় (coplanar) হলে $a$ এর মান কত?",
          "options": [
            "-4",
            "3",
            "2",
            "5"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সমতলীয় ভেক্টর সংক্রান্ত ও ক্ষেত্রফল এবং আয়তন সংক্রান্ত",
            "whyThisValue": "5।",
            "steps": [
              "$\\begin{vmatrix} 2 & 1 & -1 \\\\ 3 & -2 & 4 \\\\ 1 & -3 & a \\end{vmatrix} = 0 \\Rightarrow -7a + 35 = 0 \\Rightarrow a = 5$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t2:q3",
          "formulaIndex": 0,
          "formulaLabel": "সমতলীয় ভেক্টর সংক্রান্ত ও ক্ষেত্রফল এবং আয়তন সংক্রান্ত",
          "sourceTag": "JnU A 15-16"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "ch02-vector:t3",
      "title": "লম্ব ও সমান্তরাল ভেক্টর সংক্রান্ত",
      "questions": [
        {
          "typeId": 30203,
          "prompt": "$\\alpha$ এর কোন মানের জন্য $\\alpha\\hat{i} - 2\\hat{j} + \\hat{k}$ এবং $2\\alpha\\hat{i} - \\alpha\\hat{j} - 4\\hat{k}$ পরস্পরের লম্ব হবে?",
          "options": [
            "-2, 1",
            "-4, 1",
            "-2, -1",
            "4, 1"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল ভেক্টর সংক্রান্ত",
            "whyThisValue": "-2, 1।",
            "steps": [
              "ডট গুণফল শূন্য: $2\\alpha^2 + 2\\alpha - 4 = 0 \\Rightarrow \\alpha^2 + \\alpha - 2 = 0 \\Rightarrow (\\alpha+2)(\\alpha-1) = 0 \\Rightarrow \\alpha = -2, 1$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t3:q1",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল ভেক্টর সংক্রান্ত",
          "sourceTag": "JnU A 25-26"
        },
        {
          "typeId": 30203,
          "prompt": "$b\\hat{i} - 2\\hat{j} + \\hat{k}$ ও $2b\\hat{i} - b\\hat{j} - 4\\hat{k}$ ভেক্টরদ্বয় পরস্পর লম্ব হলে $b$ এর মান কত হবে?",
          "options": [
            "3, -5",
            "-2, 1",
            "-1, 2",
            "5, 7"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল ভেক্টর সংক্রান্ত",
            "whyThisValue": "-2, 1।",
            "steps": [
              "$2b^2 + 2b - 4 = 0 \\Rightarrow b^2 + b - 2 = 0 \\Rightarrow b = -2, 1$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t3:q2",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল ভেক্টর সংক্রান্ত",
          "sourceTag": "KhU A 18-19"
        },
        {
          "typeId": 30203,
          "prompt": "$\\vec{A} = 2\\hat{i} - \\lambda\\hat{j} + \\hat{k}$ এবং $\\vec{B} = \\hat{i} + 2\\hat{j} + 3\\hat{k}$ ভেক্টরদ্বয় পরস্পর লম্ব হলে, $\\lambda$ এর মান-",
          "options": [
            "$\\frac{5}{2}$",
            "$\\frac{7}{2}$",
            "$\\frac{9}{2}$",
            "$\\frac{11}{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল ভেক্টর সংক্রান্ত",
            "whyThisValue": "$\\frac{5}{2}$।",
            "steps": [
              "$2 - 2\\lambda + 3 = 0 \\Rightarrow 2\\lambda = 5 \\Rightarrow \\lambda = \\frac{5}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t3:q3",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল ভেক্টর সংক্রান্ত",
          "sourceTag": "CU A 18-19"
        },
        {
          "typeId": 30203,
          "prompt": "$a$-এর মান কত হলে $a\\hat{i} - 2\\hat{j} + \\hat{k}$ এবং $2a\\hat{i} - a\\hat{j} - 4\\hat{k}$ পরস্পর লম্ব হবে?",
          "options": [
            "1, 2",
            "-1, -2",
            "2, -1",
            "-2, 1"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল ভেক্টর সংক্রান্ত",
            "whyThisValue": "-2, 1।",
            "steps": [
              "$2a^2 + 2a - 4 = 0 \\Rightarrow a^2 + a - 2 = 0 \\Rightarrow a = -2, 1$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t3:q4",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল ভেক্টর সংক্রান্ত",
          "sourceTag": "RU C 20-21 (SET 1)"
        },
        {
          "typeId": 30203,
          "prompt": "$xy$ তলের সমান্তরাল এবং $2\\hat{i} - 2\\hat{j} + 6\\hat{k}$ এর সাথে সমকোণে অবস্থিত একক ভেক্টর কোনটি?",
          "options": [
            "$\\pm\\frac{\\hat{i}+\\hat{j}}{\\sqrt{2}}$",
            "$\\pm\\frac{\\sqrt{k}}{\\sqrt{2}}$",
            "$\\pm\\frac{\\hat{i}+\\hat{j}}{\\sqrt{44}}$",
            "$\\pm\\frac{\\hat{i}+\\hat{j}}{2\\sqrt{2}}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লম্ব ও সমান্তরাল ভেক্টর সংক্রান্ত",
            "whyThisValue": "$\\pm\\frac{\\hat{i}+\\hat{j}}{\\sqrt{2}}$।",
            "steps": [
              "$xy$ তলের সমান্তরাল ভেক্টর $\\vec{u} = a\\hat{i} + b\\hat{j}$। লম্ব শর্তে $2a - 2b = 0 \\Rightarrow a = b$। একক ভেক্টর হওয়ায় $\\sqrt{a^2+a^2} = 1 \\Rightarrow a = \\pm\\frac{1}{\\sqrt{2}}$, তাই $\\vec{u} = \\pm\\frac{\\hat{i}+\\hat{j}}{\\sqrt{2}}$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t3:q5",
          "formulaIndex": 0,
          "formulaLabel": "লম্ব ও সমান্তরাল ভেক্টর সংক্রান্ত",
          "sourceTag": "RU C 18-19"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "ch02-vector:t4",
      "title": "ভেক্টরের যোগ ও বিয়োগ",
      "questions": [
        {
          "typeId": 30204,
          "prompt": "$ABC$ ত্রিভুজের $BC, CA$ ও $AB$ বাহুর মধ্যবিন্দুগুলো যথাক্রমে $D, E$ ও $F$ হলে-",
          "options": [
            "$\\overrightarrow{AD} = \\overrightarrow{AB} + \\overrightarrow{BC}$",
            "$\\overrightarrow{AD} = \\overrightarrow{AF} + \\overrightarrow{AE}$",
            "$\\overrightarrow{AD} = \\overrightarrow{AB} + \\overrightarrow{AC}$",
            "$\\overrightarrow{AD} = \\overrightarrow{BE} + \\overrightarrow{CF}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ভেক্টরের যোগ ও বিয়োগ",
            "whyThisValue": "$\\overrightarrow{AD} = \\overrightarrow{AF} + \\overrightarrow{AE}$।",
            "steps": [
              "$\\overrightarrow{AD} = \\overrightarrow{AB} + \\overrightarrow{BD}$ এবং $\\overrightarrow{AD} = \\overrightarrow{AC} + \\overrightarrow{CD}$। যোগ করে পাই, $2\\overrightarrow{AD} = \\overrightarrow{AB} + \\overrightarrow{AC} = 2\\overrightarrow{AF} + 2\\overrightarrow{AE} \\Rightarrow \\overrightarrow{AD} = \\overrightarrow{AF} + \\overrightarrow{AE}$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t4:q1",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টরের যোগ ও বিয়োগ",
          "sourceTag": "DU A 13-14"
        },
        {
          "typeId": 30204,
          "prompt": "$\\vec{a} = \\hat{i} + 2\\hat{j} + \\hat{k}$ এবং $\\vec{B} = 3\\hat{i} + \\hat{j} - 4\\hat{k}$ দুটি ভেক্টর রাশি হলে, $|2\\vec{a} - \\vec{b}| = ?$",
          "options": [
            "$\\sqrt{12}$",
            "$\\sqrt{13}$",
            "$\\sqrt{46}$",
            "$\\sqrt{15}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ভেক্টরের যোগ ও বিয়োগ",
            "whyThisValue": "$\\sqrt{46}$।",
            "steps": [
              "$2\\vec{a} - \\vec{b} = (2\\hat{i} + 4\\hat{j} + 2\\hat{k}) - (3\\hat{i} + \\hat{j} - 4\\hat{k}) = -\\hat{i} + 3\\hat{j} + 6\\hat{k}$। সুতরাং $|2\\vec{a} - \\vec{b}| = \\sqrt{(-1)^2 + 3^2 + 6^2} = \\sqrt{46}$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t4:q2",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টরের যোগ ও বিয়োগ",
          "sourceTag": "JU A 14-15 SET 3"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "ch02-vector:t5",
      "title": "ভেক্টরের ডট-ক্রস গুন",
      "questions": [
        {
          "typeId": 30205,
          "prompt": "যদি $\\vec{A} = 2\\hat{i} + 4\\hat{j} + 5\\hat{k}$ এবং $\\vec{B} = \\hat{i} - \\beta\\hat{j} + 10\\hat{k}$ ভেক্টরদ্বয় পরস্পর লম্ব হয় তবে $\\beta$ এর মান কত?",
          "options": [
            "12",
            "-12",
            "13",
            "-13"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ভেক্টরের ডট-ক্রস গুন",
            "whyThisValue": "13।",
            "steps": [
              "$\\vec{A} \\cdot \\vec{B} = 2 - 4\\beta + 50 = 0 \\Rightarrow 4\\beta = 52 \\Rightarrow \\beta = 13$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t5:q1",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টরের ডট-ক্রস গুন",
          "sourceTag": "BUP FST 24-25"
        },
        {
          "typeId": 30205,
          "prompt": "$a = \\hat{i} + \\hat{j} + \\hat{k}, b = \\hat{i} - \\hat{j} + \\hat{k}$ এবং $c = \\hat{i} + \\hat{j} - \\hat{k}$ হলে $a \\cdot b + b \\cdot c + c \\cdot a = ?$",
          "options": [
            "0",
            "1",
            "2",
            "3"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ভেক্টরের ডট-ক্রস গুন",
            "whyThisValue": "1।",
            "steps": [
              "$a \\cdot b = 1-1+1 = 1$, $b \\cdot c = 1-1-1 = -1$, $c \\cdot a = 1+1-1 = 1$। সুতরাং যোগফল $= 1 - 1 + 1 = 1$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t5:q2",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টরের ডট-ক্রস গুন",
          "sourceTag": "কেতাব স্যার"
        },
        {
          "typeId": 30205,
          "prompt": "দুটি ভেক্টর $\\vec{u}$ এবং $\\vec{v}$ এর মধ্যবর্তী কোণ কত হলে $\\vec{u} \\cdot \\vec{v} = 9$ এবং $|\\vec{u} \\times \\vec{v}| = 3\\sqrt{3}$ হবে?",
          "options": [
            "$\\frac{\\pi}{3}$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{6}$",
            "$\\frac{2\\pi}{3}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ভেক্টরের ডট-ক্রস গুন",
            "whyThisValue": "$\\frac{\\pi}{6}$।",
            "steps": [
              "$\\tan\\theta = \\frac{|\\vec{u} \\times \\vec{v}|}{\\vec{u} \\cdot \\vec{v}} = \\frac{3\\sqrt{3}}{9} = \\frac{1}{\\sqrt{3}} \\Rightarrow \\theta = \\frac{\\pi}{6}$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t5:q3",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টরের ডট-ক্রস গুন",
          "sourceTag": "GST A 20-21"
        },
        {
          "typeId": 30205,
          "prompt": "ভেক্টর $\\vec{A} = 2\\hat{i} + 4\\hat{j} - 5\\hat{k}$ এবং $\\vec{B} = \\hat{i} + 2\\hat{j} + 3\\hat{k}$ দেওয়া আছে। তাহলে $|\\vec{A} \\times \\vec{B}|$ এর মান কোনটি?",
          "options": [
            "5",
            "9",
            "7",
            "None"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ভেক্টরের ডট-ক্রস গুন",
            "whyThisValue": "None।",
            "steps": [
              "$\\vec{A} \\times \\vec{B} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 2 & 4 & -5 \\\\ 1 & 2 & 3 \\end{vmatrix} = 22\\hat{i} - 11\\hat{j}$। সুতরাং $|\\vec{A} \\times \\vec{B}| = \\sqrt{22^2 + (-11)^2} = \\sqrt{605} = 11\\sqrt{5} \\approx 24.6$, যা অপশনগুলোতে নেই; তাই উত্তর None। (শুদ্ধি নোট: ট্যাগে JU A 18-10 সম্ভবত 18-19-এর টাইপো)"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t5:q4",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টরের ডট-ক্রস গুন",
          "sourceTag": "JU A 20-21 SET C, JU A 18-10 SET D"
        },
        {
          "typeId": 30205,
          "prompt": "যদি $\\vec{A} = 2\\hat{i} + 3\\hat{j} - 5\\hat{k}$ এবং $\\vec{B} = m\\hat{i} + 2\\hat{j} + 10\\hat{k}$ তবে $m$-এর মান কত হলে ভেক্টরদ্বয় পরস্পরের উপর লম্ব হবে?",
          "options": [
            "12",
            "20",
            "22",
            "120"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ভেক্টরের ডট-ক্রস গুন",
            "whyThisValue": "22।",
            "steps": [
              "$\\vec{A} \\cdot \\vec{B} = 2m + 6 - 50 = 0 \\Rightarrow 2m = 44 \\Rightarrow m = 22$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t5:q5",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টরের ডট-ক্রস গুন",
          "sourceTag": "DU A 13-14"
        },
        {
          "typeId": 30205,
          "prompt": "দুটি স্কেলার রাশির কোনোটির মান শূন্য না হলে এদের গুণফল কখনও-",
          "options": [
            "শুন্য হয় না",
            "শুন্য হয়",
            "A ও B উভয়েই হয়",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ভেক্টরের ডট-ক্রস গুন",
            "whyThisValue": "শুন্য হয় না।",
            "steps": [
              "দুটি অশূন্য স্কেলারের ($a \\neq 0, b \\neq 0$) গুণফল $ab$ কখনোই শূন্য হয় না।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t5:q6",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টরের ডট-ক্রস গুন",
          "sourceTag": "JU A 17-18 SET 5"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "ch02-vector:t6",
      "title": "অভিক্ষেপ ও উপাংশ",
      "questions": [
        {
          "typeId": 30206,
          "prompt": "যদি $\\vec{x} = 2\\hat{i} + 4\\hat{j} - 6\\hat{k}$, $\\vec{y} = 3\\hat{i} + 5\\hat{j} - 7\\hat{k}$ হয়, তবে $\\vec{y}$ ভেক্টরের উপর $\\vec{x}$ ভেক্টরের স্কেলার অভিক্ষেপ কত?",
          "options": [
            "$\\frac{68}{\\sqrt{83}}$",
            "$-\\frac{68}{\\sqrt{83}}$",
            "$\\frac{68}{83}$",
            "$-\\frac{68}{83}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অভিক্ষেপ ও উপাংশ",
            "whyThisValue": "$\\frac{68}{\\sqrt{83}}$।",
            "steps": [
              "$\\frac{\\vec{x} \\cdot \\vec{y}}{|\\vec{y}|} = \\frac{6 + 20 + 42}{\\sqrt{9 + 25 + 49}} = \\frac{68}{\\sqrt{83}}$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t6:q1",
          "formulaIndex": 0,
          "formulaLabel": "অভিক্ষেপ ও উপাংশ",
          "sourceTag": "CU A 25-26"
        },
        {
          "typeId": 30206,
          "prompt": "$\\vec{A} = \\sqrt{3}\\hat{i} + \\hat{j} + \\hat{k}, \\vec{B} = \\sqrt{3}\\hat{i} + 3\\hat{j} - 2\\hat{k}$ হলে, $\\vec{A}$ ভেক্টরের উপর $\\vec{B}$ ভেক্টরের অভিক্ষেপ হবে কোনটি?",
          "options": [
            "$\\frac{1}{2}$",
            "1",
            "$\\frac{4}{\\sqrt{5}}$",
            "$\\frac{\\sqrt{5}}{4}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অভিক্ষেপ ও উপাংশ",
            "whyThisValue": "$\\frac{4}{\\sqrt{5}}$।",
            "steps": [
              "$\\frac{\\vec{A} \\cdot \\vec{B}}{|\\vec{A}|} = \\frac{3 + 3 - 2}{\\sqrt{3 + 1 + 1}} = \\frac{4}{\\sqrt{5}}$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t6:q2",
          "formulaIndex": 0,
          "formulaLabel": "অভিক্ষেপ ও উপাংশ",
          "sourceTag": "KhU A 19-20"
        },
        {
          "typeId": 30206,
          "prompt": "$\\vec{A} = 2\\hat{i} - 2\\hat{j} + \\hat{k}$ এবং $\\vec{B} = 6\\hat{i} + 7\\hat{j} - 6\\hat{k}$ হলে, $\\vec{B}$ এর উপর $\\vec{A}$ এর লম্ব অভিক্ষেপ কত?",
          "options": [
            "$-\\frac{8}{3}$",
            "$-\\frac{8}{11}$",
            "$\\frac{8}{11}$",
            "$\\frac{8}{3}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অভিক্ষেপ ও উপাংশ",
            "whyThisValue": "$-\\frac{8}{11}$।",
            "steps": [
              "$\\frac{\\vec{A} \\cdot \\vec{B}}{|\\vec{B}|} = \\frac{12 - 14 - 6}{\\sqrt{36 + 49 + 36}} = \\frac{-8}{\\sqrt{121}} = -\\frac{8}{11}$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t6:q3",
          "formulaIndex": 0,
          "formulaLabel": "অভিক্ষেপ ও উপাংশ",
          "sourceTag": "KhU A 17-18"
        },
        {
          "typeId": 30206,
          "prompt": "$10\\text{ N}$ মানের একটি বল $X$-অক্ষ বরাবর ক্রিয়া করলে $Y$-অক্ষ বরাবর এর উপাংশ হবে-",
          "options": [
            "10 N",
            "5 N",
            "8.66 N",
            "0 N"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অভিক্ষেপ ও উপাংশ",
            "whyThisValue": "0 N।",
            "steps": [
              "$X$ ও $Y$ অক্ষ পরস্পর লম্ব ($90^\\circ$), তাই $Y$-অক্ষ বরাবর উপাংশ $= 10 \\cos 90^\\circ = 0\\text{ N}$।"
            ]
          },
          "signature": "fullmd:math:ch02-vector:t6:q4",
          "formulaIndex": 0,
          "formulaLabel": "অভিক্ষেপ ও উপাংশ",
          "sourceTag": "JU A 19-20 SET P"
        }
      ]
    }
  ]
};
