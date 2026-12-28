import type { FullBankChapterData } from "../../physics/fullBank/types";

export const FULL_BANK_M1_CH01_MATRIX: FullBankChapterData = {
  "subject": "math",
  "paper": 1,
  "chapterNumber": 1,
  "chapterId": "ch01-matrix",
  "chapterNameBn": "ম্যাট্রিক্স ও নির্ণায়ক",
  "sourceKind": "full-md",
  "totalMcqCount": 147,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "ch01-matrix:t1",
      "title": "নির্ণায়ক বিশিষ্ট সমীকরণ সমাধান",
      "questions": [
        {
          "typeId": 30101,
          "prompt": "$\\begin{vmatrix} \\log a & \\log b & \\log c \\\\ \\log 2a & \\log 2b & \\log 2c \\\\ \\log 3a & \\log 3b & \\log 3c \\end{vmatrix}$ এর মান কত?",
          "options": [
            "$0$",
            "$1$",
            "$-1$",
            "$\\log abc$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক বিশিষ্ট সমীকরণ সমাধান",
            "whyThisValue": "$0$।",
            "steps": [
              "$\\begin{vmatrix} \\log a & \\log b & \\log c \\\\ \\log 2a & \\log 2b & \\log 2c \\\\ \\log 3a & \\log 3b & \\log 3c \\end{vmatrix} = \\begin{vmatrix} \\log a - \\log b & \\log b - \\log c & \\log c \\\\ \\log 2a - \\log 2b & \\log 2b - \\log 2c & \\log 2c \\\\ \\log 3a - \\log 3b & \\log 3b - \\log 3c & \\log 3c \\end{vmatrix}$ $[C_1' = C_1 - C_2\\; C_2' = C_2 - C_3] = \\log \\frac{a}{b} \\log \\frac{b}{c} \\begin{vmatrix} 1 & 1 & \\log c \\\\ 1 & 1 & \\log 2c \\\\ 1 & 1 & \\log 3c \\end{vmatrix} = 0$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t1:q1",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক বিশিষ্ট সমীকরণ সমাধান",
          "sourceTag": "BUP FST 24-25"
        },
        {
          "typeId": 30101,
          "prompt": "$\\begin{vmatrix} a-3 & -1 \\\\ -8 & a+4 \\end{vmatrix} = 0$ হলে $a$ এর মান কত?",
          "options": [
            "4 অথবা -5",
            "5 অথবা -4",
            "3",
            "10"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক বিশিষ্ট সমীকরণ সমাধান",
            "whyThisValue": "4 অথবা -5।",
            "steps": [
              "$(a-3)(a+4) - (-1)(-8) = 0 \\Rightarrow a^2 + a - 12 - 8 = 0 \\Rightarrow a^2 + a - 20 = 0 \\Rightarrow (a-4)(a+5) = 0 \\Rightarrow a = 4$ অথবা $-5$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t1:q2",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক বিশিষ্ট সমীকরণ সমাধান",
          "sourceTag": "JU 25-26 (A Unit-Set J)"
        },
        {
          "typeId": 30101,
          "prompt": "$i^{2}=-1$ হলে $\\begin{vmatrix} i & i^{3} & i+i^{3} \\\\ i^{3} & i^{5} & i^{3}+i^{5} \\\\ i^{5} & i^{7} & i^{5}+i^{7} \\end{vmatrix} = ?$",
          "options": [
            "-1",
            "0",
            "1",
            "i"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্ণায়ক বিশিষ্ট সমীকরণ সমাধান",
            "whyThisValue": "0।",
            "steps": [
              "$i^{2}=-1\\; i^{3}=-i\\; i^{4}=1\\; i^{5}=i\\; i^{7}=-i$। $\\begin{vmatrix} i & i^{3} & i+i^{3} \\\\ i^{3} & i^{5} & i^{3}+i^{5} \\\\ i^{5} & i^{7} & i^{5}+i^{7} \\end{vmatrix} = \\begin{vmatrix} i & -i & 0 \\\\ -i & i & 0 \\\\ i & -i & 0 \\end{vmatrix} = 0$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t1:q3",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক বিশিষ্ট সমীকরণ সমাধান",
          "sourceTag": "GST A 20-21"
        },
        {
          "typeId": 30101,
          "prompt": "$\\begin{vmatrix} a + x & a - x & a - x\\\\ a - x & a + x & a - x\\\\ a - x & a - x & a + x\\end{vmatrix} = 0$ then $x =$?",
          "options": [
            "$0$",
            "$a$",
            "$2a$",
            "$7a$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক বিশিষ্ট সমীকরণ সমাধান",
            "whyThisValue": "$0$।",
            "steps": [
              "$C_1 \\to C_1 + C_2 + C_3$ করে প্রথম কলাম থেকে $(3a-x)$ কমন নিয়ে $R_2 \\to R_2 - R_1$ ও $R_3 \\to R_3 - R_1$ প্রয়োগ করলে পাই $(3a-x)\\begin{vmatrix} 1 & a-x & a-x \\\\ 0 & 2x & 0 \\\\ 0 & 0 & 2x \\end{vmatrix} = 0 \\Rightarrow (3a-x)(4x^2) = 0 \\Rightarrow x = 0$ অথবা $x = 3a$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t1:q4",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক বিশিষ্ট সমীকরণ সমাধান",
          "sourceTag": "হানি নাটস, অসীম স্যার"
        },
        {
          "typeId": 30101,
          "prompt": "নির্ণায়ক $\\begin{vmatrix}x+y & x & y \\\\ x & x+z & z \\\\ y & z & y+z\\end{vmatrix}$ এর মান-",
          "options": [
            "$4xyz$",
            "$3xyz$",
            "$2xyz$",
            "$xyz$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক বিশিষ্ট সমীকরণ সমাধান",
            "whyThisValue": "$4xyz$।",
            "steps": [
              "$(x, y, z) = (1,1,1)$ হলে $\\begin{vmatrix}2 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 1 & 2\\end{vmatrix} = 4 = 4 \\cdot 1 \\cdot 1 \\cdot 1 = 4xyz$। যেহেতু এটি একটি অভেদ, সেহেতু $x, y, z$-এর সকল মানের জন্য ইহা সত্য হবে।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t1:q5",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক বিশিষ্ট সমীকরণ সমাধান",
          "sourceTag": "DU A 08-09"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "ch01-matrix:t2",
      "title": "ম্যাট্রিক্সের ভুক্তি, অনুরাশি ও সহগুণক সংক্রান্ত",
      "questions": [
        {
          "typeId": 30102,
          "prompt": "$2 \\times 2$ বর্গ ম্যাট্রিক্সের $a_{ij}=\\begin{cases} i+j ; & i \\neq j \\\\ 2i-j ; & i=j \\end{cases}$ হলে নিচের কোনটি সত্য?",
          "options": [
            "$\\begin{pmatrix} 1 & 3 \\\\ 3 & 2 \\end{pmatrix}$",
            "$\\begin{pmatrix} 1 & 2 \\\\ 2 & 3 \\end{pmatrix}$",
            "$\\begin{pmatrix} 1 & 2 \\\\ 3 & 3 \\end{pmatrix}$",
            "$\\begin{pmatrix} 2 & 3 \\\\ 3 & 1 \\end{pmatrix}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের ভুক্তি, অনুরাশি ও সহগুণক সংক্রান্ত",
            "whyThisValue": "$\\begin{pmatrix} 1 & 3 \\\\ 3 & 2 \\end{pmatrix}$।",
            "steps": [
              "$a_{11} = 2(1)-1 = 1$, $a_{12} = 1+2 = 3$, $a_{21} = 2+1 = 3$, $a_{22} = 2(2)-2 = 2$। সুতরাং $A = \\begin{bmatrix} 1 & 3 \\\\ 3 & 2 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t2:q1",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের ভুক্তি, অনুরাশি ও সহগুণক সংক্রান্ত",
          "sourceTag": "RU C 24-25"
        },
        {
          "typeId": 30102,
          "prompt": "$\\begin{vmatrix}1 & -1 & 6 \\\\ 5 & x & 1 \\\\ 2 & 2 & 1\\end{vmatrix}$ নির্ণায়কটির (1,3)-তম অনুরাশি 2 হলে $x$ এর মান হবে-",
          "options": [
            "0",
            "2",
            "4",
            "-4"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের ভুক্তি, অনুরাশি ও সহগুণক সংক্রান্ত",
            "whyThisValue": "4।",
            "steps": [
              "প্রশ্নমতে, $\\begin{vmatrix} 5 & x \\\\ 2 & 2 \\end{vmatrix} = 2 \\Rightarrow 10 - 2x = 2 \\Rightarrow 2x = 8 \\therefore x = 4$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t2:q2",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের ভুক্তি, অনুরাশি ও সহগুণক সংক্রান্ত",
          "sourceTag": "RU C 24-25"
        },
        {
          "typeId": 30102,
          "prompt": "$\\begin{vmatrix}1 & -1 & 3 \\\\ 2 & 1 & x \\\\ 1 & 2 & 3\\end{vmatrix}$ নির্ণায়কটির (3,2)-তম সহগুণক 10 হলে $x$ এর মান হবে-",
          "options": [
            "4",
            "-4",
            "6",
            "-6"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের ভুক্তি, অনুরাশি ও সহগুণক সংক্রান্ত",
            "whyThisValue": "-4।",
            "steps": [
              "$(3,2)$-তম ভুক্তির অনুরাশি $M_{32} = \\begin{vmatrix}1 & 3 \\\\ 2 & x\\end{vmatrix} = x - 6$। সহগুণক $C_{32} = (-1)^{3+2}(x-6) = -x + 6$। প্রশ্নানুসারে $-x + 6 = 10 \\Rightarrow x = -4$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t2:q3",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের ভুক্তি, অনুরাশি ও সহগুণক সংক্রান্ত",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 30102,
          "prompt": "$2 \\times 2$ বর্গ ম্যাট্রিক্সের $c_{ij}=\\begin{cases} i+2j ; & i \\neq j \\\\ 2i+j ; & i=j \\end{cases}$ হলে নিচের কোনটি সত্য?",
          "options": [
            "$\\begin{pmatrix} 3 & 5 \\\\ 4 & 3 \\end{pmatrix}$",
            "$\\begin{pmatrix} 3 & 5 \\\\ 4 & 6 \\end{pmatrix}$",
            "$\\begin{pmatrix} 4 & 5 \\\\ 3 & 6 \\end{pmatrix}$",
            "$\\begin{pmatrix} 6 & 4 \\\\ 5 & 3 \\end{pmatrix}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের ভুক্তি, অনুরাশি ও সহগুণক সংক্রান্ত",
            "whyThisValue": "$\\begin{pmatrix} 3 & 5 \\\\ 4 & 6 \\end{pmatrix}$।",
            "steps": [
              "$c_{11} = 2(1)+1 = 3$, $c_{12} = 1+2(2) = 5$, $c_{21} = 2+2(1) = 4$, $c_{22} = 2(2)+2 = 6$। সুতরাং $C = \\begin{bmatrix} 3 & 5 \\\\ 4 & 6 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t2:q4",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের ভুক্তি, অনুরাশি ও সহগুণক সংক্রান্ত",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 30102,
          "prompt": "$A=\\begin{bmatrix} 5 & 4 \\\\ 2 & 3 \\end{bmatrix}$ হলে $\\operatorname{Adj} A$ হবে-",
          "options": [
            "$\\begin{bmatrix} 3 & 2 \\\\ -4 & 5 \\end{bmatrix}$",
            "$\\begin{bmatrix} 3 & -4 \\\\ -2 & 5 \\end{bmatrix}$",
            "$\\begin{bmatrix} 4 & -5 \\\\ 3 & 2 \\end{bmatrix}$",
            "$\\begin{bmatrix} 3 & 4 \\\\ 2 & 5 \\end{bmatrix}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের ভুক্তি, অনুরাশি ও সহগুণক সংক্রান্ত",
            "whyThisValue": "$\\begin{bmatrix} 3 & -4 \\\\ -2 & 5 \\end{bmatrix}$।",
            "steps": [
              "$A$-এর সহগুণক ম্যাট্রিক্স $= \\begin{bmatrix} 3 & -2 \\\\ -4 & 5 \\end{bmatrix}$। $\\operatorname{Adj} A = \\begin{bmatrix} 3 & -2 \\\\ -4 & 5 \\end{bmatrix}^T = \\begin{bmatrix} 3 & -4 \\\\ -2 & 5 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t2:q5",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের ভুক্তি, অনুরাশি ও সহগুণক সংক্রান্ত",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 30102,
          "prompt": "$\\begin{vmatrix} a_{1} & b_{1} & c_{1} \\\\ a_{2} & b_{2} & c_{2} \\\\ a_{3} & b_{3} & c_{3} \\end{vmatrix}$ নির্ণায়কটির ২য় সারির উপাদানগুলোর সহগুণক যথাক্রমে $A_2, B_2$ এবং $C_2$ হলে $a_3 A_2 + b_3 B_2 + c_3 C_2 =$ ?",
          "options": [
            "-1",
            "1",
            "0",
            "2"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের ভুক্তি, অনুরাশি ও সহগুণক সংক্রান্ত",
            "whyThisValue": "0।",
            "steps": [
              "নির্ণায়কের বৈশিষ্ট্য মতে, $a_3 A_2 + b_3 B_2 + c_3 C_2 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t2:q6",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের ভুক্তি, অনুরাশি ও সহগুণক সংক্রান্ত",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 30102,
          "prompt": "$\\begin{vmatrix} 1 & -2 & 3 \\\\ 0 & 1 & -2 \\\\ -1 & 0 & 2 \\end{vmatrix}$ এর $(1, 2)$ তম ভুক্তির সহগুণক কোনটি?",
          "options": [
            "-2",
            "-2",
            "2",
            "4"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের ভুক্তি, অনুরাশি ও সহগুণক সংক্রান্ত",
            "whyThisValue": "2।",
            "steps": [
              "$(1, 2)$ তম ভুক্তির সহগুণক $= (-1)^{1+2} \\begin{vmatrix} 0 & -2 \\\\ -1 & 2 \\end{vmatrix} = -(0-2) = 2$। (শুদ্ধি নোট: অপশন ক ও খ হুবহু একই (-2) মুদ্রিত হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t2:q7",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের ভুক্তি, অনুরাশি ও সহগুণক সংক্রান্ত",
          "sourceTag": "JU A 23-24 SET-L"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "ch01-matrix:t3",
      "title": "নির্ণায়ক সম্বলিত অভেদ ও মান নির্ণয়",
      "questions": [
        {
          "typeId": 30103,
          "prompt": "$\\begin{vmatrix} \\ln x & \\ln y & \\ln z \\\\ \\ln 2x & \\ln 2y & \\ln 2z \\\\ \\ln 3x & \\ln 3y & \\ln 3z \\end{vmatrix}$ এর মান নিম্নের কোনটি?",
          "options": [
            "$0$",
            "$\\ln 6$",
            "$\\ln xyz$",
            "$xyz$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক সম্বলিত অভেদ ও মান নির্ণয়",
            "whyThisValue": "$0$।",
            "steps": [
              "$\\ln(ab) = \\ln a + \\ln b$ ব্যবহার করে $R_2 \\to R_2 - R_1$ এবং $R_3 \\to R_3 - R_1$ প্রয়োগ করলে পাই $D = (\\ln 2)(\\ln 3)\\begin{vmatrix} \\ln x & \\ln y & \\ln z \\\\ 1 & 1 & 1 \\\\ 1 & 1 & 1 \\end{vmatrix} = 0$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t3:q1",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক সম্বলিত অভেদ ও মান নির্ণয়",
          "sourceTag": "JU 25-26 (A Unit-Set O)"
        },
        {
          "typeId": 30103,
          "prompt": "$\\begin{vmatrix} 1 & \\omega & \\omega^{2} \\\\ \\omega & \\omega^{2} & 1 \\\\ \\omega^{2} & 1 & \\omega \\end{vmatrix}$ এর মান কোনটি?",
          "options": [
            "1",
            "$\\omega$",
            "$\\omega^{2}$",
            "0"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্ণায়ক সম্বলিত অভেদ ও মান নির্ণয়",
            "whyThisValue": "0।",
            "steps": [
              "$C_1' = C_1 + C_2 + C_3$ প্রয়োগ করলে প্রথম কলামের প্রতিটি ভুক্তি $1+\\omega+\\omega^2 = 0$ হয়। একটি কলামের সব ভুক্তি শূন্য হওয়ায় নির্ণায়কটির মান $0$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t3:q2",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক সম্বলিত অভেদ ও মান নির্ণয়",
          "sourceTag": "IU D 18-19"
        },
        {
          "typeId": 30103,
          "prompt": "$\\begin{vmatrix} -8 & 3 & 3 \\\\ 3 & -8 & 5 \\\\ 5 & 5 & -8 \\end{vmatrix}=?$",
          "options": [
            "1",
            "-1",
            "0",
            "2"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্ণায়ক সম্বলিত অভেদ ও মান নির্ণয়",
            "whyThisValue": "0।",
            "steps": [
              "$\\begin{vmatrix} -8 & 3 & 3 \\\\ 3 & -8 & 5 \\\\ 5 & 5 & -8 \\end{vmatrix} = -8(64-25)-3(-24-25)+3(15+40) = -312 + 147 + 165 = 0$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t3:q3",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক সম্বলিত অভেদ ও মান নির্ণয়",
          "sourceTag": "DU A 02-03"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "ch01-matrix:t4",
      "title": "ব্যতিক্রমী, অব্যতিক্রমী ও বিপরীত ম্যাট্রিক্স",
      "questions": [
        {
          "typeId": 30104,
          "prompt": "কোনটি ব্যতিক্রমী ম্যাট্রিক্স?",
          "options": [
            "$\\begin{pmatrix} 1 & -3 \\\\ -3 & 9 \\end{pmatrix}$",
            "$\\begin{pmatrix} 1 & -3 \\\\ 3 & 9 \\end{pmatrix}$",
            "$\\begin{pmatrix} 1 & 4 \\\\ 4 & 9 \\end{pmatrix}$",
            "$\\begin{pmatrix} -1 & -2 \\\\ 2 & 4 \\end{pmatrix}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ব্যতিক্রমী, অব্যতিক্রমী ও বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\begin{pmatrix} 1 & -3 \\\\ -3 & 9 \\end{pmatrix}$।",
            "steps": [
              "একটি $2\\times 2$ ম্যাট্রিক্স ব্যতিক্রমী হয় যদি $|A| = ad - bc = 0$ হয়। এখানে ক-এর নির্ণায়ক $(1)(9)-(-3)(-3)=0$, খ-এর $9+9=18\\neq 0$, গ-এর $9-16=-7\\neq 0$, এবং ঘ-এর $(-1)(4)-(-2)(2)=-4+4=0$। অতএব ক এবং ঘ উভয়টির নির্ণায়ক শূন্য। (শুদ্ধি নোট: অপশন ক ও ঘ উভয়টিরই নির্ণায়ক $0$; অর্থাৎ দুটিই ব্যতিক্রমী ম্যাট্রিক্স।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t4:q1",
          "formulaIndex": 0,
          "formulaLabel": "ব্যতিক্রমী, অব্যতিক্রমী ও বিপরীত ম্যাট্রিক্স",
          "sourceTag": "JU 25-26 (A Unit-Set O)"
        },
        {
          "typeId": 30104,
          "prompt": "$p$ এর কোন কোন মানের জন্য $\\begin{bmatrix} p + 4 & 8 \\\\ 2 & p - 2 \\end{bmatrix}$ ম্যাট্রিক্সটি ব্যতিক্রমী (singular) হবে?",
          "options": [
            "-6,4",
            "-4,6",
            "4,2",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ব্যতিক্রমী, অব্যতিক্রমী ও বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "-6,4।",
            "steps": [
              "ব্যতিক্রমী হওয়ার শর্তানুসারে $|A| = 0 \\Rightarrow (p+4)(p-2) - 16 = 0 \\Rightarrow p^2 + 2p - 24 = 0 \\Rightarrow (p+6)(p-4) = 0 \\Rightarrow p = -6, 4$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t4:q2",
          "formulaIndex": 0,
          "formulaLabel": "ব্যতিক্রমী, অব্যতিক্রমী ও বিপরীত ম্যাট্রিক্স",
          "sourceTag": "CU A 24-25"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "ch01-matrix:t5",
      "title": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
      "questions": [
        {
          "typeId": 30105,
          "prompt": "$|(\\sqrt{3}I+A)^2|=?$ যখন $|A|=3\\sqrt{3}$ এবং $A$ একটি স্কেলার ম্যাট্রিক্স।",
          "options": [
            "$12\\sqrt{3}$",
            "$1728$",
            "$144$",
            "$12$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
            "whyThisValue": "$1728$।",
            "steps": [
              "$3\\times 3$ স্কেলার ম্যাট্রিক্স $A=kI \\Rightarrow |A|=k^3=3\\sqrt{3} \\Rightarrow k=\\sqrt{3} \\Rightarrow \\sqrt{3}I+A=2\\sqrt{3}I \\Rightarrow |2\\sqrt{3}I|=(2\\sqrt{3})^3=24\\sqrt{3} \\Rightarrow |(\\sqrt{3}I+A)^2|=(24\\sqrt{3})^2=1728$। (শুদ্ধি নোট: প্রশ্নে ম্যাট্রিক্স $A$-এর ক্রম উল্লেখ নেই; এখানে $3 \\times 3$ ক্রম ধরে সমাধান করা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t5:q1",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ"
        },
        {
          "typeId": 30105,
          "prompt": "$(x, y)$ এর কোন মানের জন্য $\\begin{bmatrix} x-2 & 3 \\\\ -3 & y+1 \\end{bmatrix}$ ম্যাট্রিক্সটি বিপ্রতিসম হবে?",
          "options": [
            "(0, 0)",
            "(2, 0)",
            "(0, -1)",
            "(2, -1)"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
            "whyThisValue": "(2, -1)।",
            "steps": [
              "বিপ্রতিসম ম্যাট্রিক্সের শর্ত $A=-A^T \\Rightarrow x-2=-(x-2) \\Rightarrow x=2$ এবং $y+1=-(y+1) \\Rightarrow y=-1$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t5:q2",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
          "sourceTag": "RU C 25-26 (Shift-1)"
        },
        {
          "typeId": 30105,
          "prompt": "নিচের কোনটি বিপ্রতিসম ম্যাট্রিক্স?",
          "options": [
            "$\\begin{pmatrix} 0 & a \\\\ -a & 0 \\end{pmatrix}$",
            "$\\begin{pmatrix} a & 0 \\\\ 0 & a \\end{pmatrix}$",
            "$\\begin{pmatrix} a & 0 \\\\ -a & 0 \\end{pmatrix}$",
            "$\\begin{pmatrix} 0 & -a \\\\ 0 & 0 \\end{pmatrix}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
            "whyThisValue": "$\\begin{pmatrix} 0 & a \\\\ -a & 0 \\end{pmatrix}$।",
            "steps": [
              "$A^T=-A$ শর্ত শুধু (ক)-তে সিদ্ধ হয়।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t5:q3",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
          "sourceTag": "JU 25-26 (A Unit-Set J)"
        },
        {
          "typeId": 30105,
          "prompt": "$\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$ টি— i. কর্ণ ম্যাট্রিক্স ii. স্কেলার ম্যাট্রিক্স iii. অভেদক ম্যাট্রিক্স নিচের কোনটি সত্য?",
          "options": [
            "i, ii",
            "i, iii",
            "ii, iii",
            "i, ii, iii"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
            "whyThisValue": "i, ii, iii।",
            "steps": [
              "ম্যাট্রিক্সটি কর্ণ, স্কেলার ও অভেদক—তিনটিই।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t5:q4",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
          "sourceTag": "KhU A 18-19"
        },
        {
          "typeId": 30105,
          "prompt": "নিচের কোনটি বর্গ প্রতিসম ম্যাট্রিক্স?",
          "options": [
            "$\\begin{vmatrix} 5 & 0 \\\\ 1 & -1 \\end{vmatrix}$",
            "$\\begin{vmatrix} 0 & -5 \\\\ 5 & 0 \\end{vmatrix}$",
            "$\\begin{vmatrix} 0 & -5 \\\\ -5 & 0 \\end{vmatrix}$",
            "$\\begin{vmatrix} 0 & 7 \\\\ 0 & 5 \\end{vmatrix}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
            "whyThisValue": "$\\begin{vmatrix} 0 & -5 \\\\ -5 & 0 \\end{vmatrix}$।",
            "steps": [
              "$A=A^T$ শর্ত (গ)-তে সিদ্ধ হয়। (শুদ্ধি নোট: অপশনগুলোতে ম্যাট্রিক্স বন্ধনীর পরিবর্তে নির্ণায়ক চিহ্ন ব্যবহৃত হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t5:q5",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
          "sourceTag": "BUP FST 21-22"
        },
        {
          "typeId": 30105,
          "prompt": "নির্ণায়ক একটি ফাংশন যার ডোমেনের প্রত্যেক উপাদান একটি-",
          "options": [
            "বর্গ ম্যাট্রিক্স",
            "আয়ত ম্যাট্রিক্স",
            "কর্ণ ম্যাট্রিক্স",
            "একক ম্যাট্রিক্স"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
            "whyThisValue": "বর্গ ম্যাট্রিক্স।",
            "steps": [
              "নির্ণায়কের ডোমেনের প্রত্যেক উপাদান অবশ্যই বর্গ ম্যাট্রিক্স।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t5:q6",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
          "sourceTag": "IU D 18-19"
        },
        {
          "typeId": 30105,
          "prompt": "$\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}$ একটি singular ম্যাট্রিক্স হলে নিচের কোন উক্তিটি শুদ্ধ?",
          "options": [
            "$ad=-bc$",
            "$b=c$",
            "$ad-bc=0$",
            "$a=b$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
            "whyThisValue": "$ad-bc=0$।",
            "steps": [
              "ব্যতিক্রমী (singular) ম্যাট্রিক্সের নির্ণায়ক শূন্য, অর্থাৎ $ad-bc=0$। (শুদ্ধি নোট: প্রশ্নে ম্যাট্রিক্স বন্ধনীর পরিবর্তে নির্ণায়ক চিহ্ন ব্যবহৃত হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t5:q7",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
          "sourceTag": "CU A 21-22"
        },
        {
          "typeId": 30105,
          "prompt": "$x, y, z$ এর কোন মানের জন্য $\\begin{bmatrix} x-y & 3 \\\\ -3 & x+2z \\end{bmatrix}$ একটি বিপ্রতিসম ম্যাট্রিক্স হবে?",
          "options": [
            "2, 4, 5",
            "3, 3, 2",
            "4, 4, -2",
            "1, 1, 1"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
            "whyThisValue": "4, 4, -2।",
            "steps": [
              "$A^T=-A \\Rightarrow x-y=0 \\Rightarrow x=y$ এবং $x+2z=0 \\Rightarrow x=-2z$; $(4,4,-2)$ দ্বারা উভয় শর্ত সিদ্ধ হয়।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t5:q8",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 30105,
          "prompt": "$A, B, C$ ম্যাট্রিক্সগুলোর আকার যথাক্রমে $4\\times 5$, $5\\times 4$ এবং $4\\times 2$ হলে $(A^T+B)C$ ম্যাট্রিক্সের আকার কত?",
          "options": [
            "$5\\times 4$",
            "$4\\times 2$",
            "$5\\times 2$",
            "$2\\times 5$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
            "whyThisValue": "$5\\times 2$।",
            "steps": [
              "$A^T$ হলো $5\\times 4$, $(A^T+B)$ হলো $5\\times 4$, $C$ হলো $4\\times 2 \\Rightarrow (A^T+B)C$ এর আকার $5\\times 2$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t5:q9",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
          "sourceTag": "JU A 23-24 SET-Q"
        },
        {
          "typeId": 30105,
          "prompt": "নিচের কোনটি সমঘাতি ম্যাট্রিক্স?",
          "options": [
            "$\\begin{bmatrix} -2 & 1 \\\\ -2 & -1 \\end{bmatrix}$",
            "$\\begin{bmatrix} 2 & 1 \\\\ -2 & -1 \\end{bmatrix}$",
            "$\\begin{bmatrix} 2 & 1 \\\\ -2 & 1 \\end{bmatrix}$",
            "$\\begin{bmatrix} -2 & -1 \\\\ -2 & -1 \\end{bmatrix}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
            "whyThisValue": "$\\begin{bmatrix} 2 & 1 \\\\ -2 & -1 \\end{bmatrix}$।",
            "steps": [
              "$A^2 = \\begin{bmatrix} 4-2 & 2-1 \\\\ -4+2 & -2+1 \\end{bmatrix} = \\begin{bmatrix} 2 & 1 \\\\ -2 & -1 \\end{bmatrix} = A$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t5:q10",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
          "sourceTag": "RU C 20-21 (SET 1), butex colleges 16-17"
        },
        {
          "typeId": 30105,
          "prompt": "$A$ একটি বর্গ ম্যাট্রিক্স হলে $AI = ?$",
          "options": [
            "I",
            "A",
            "A-1",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
            "whyThisValue": "A।",
            "steps": [
              "$AI = A$, যেখানে $I$ অভেদক ম্যাট্রিক্স। (শুদ্ধি নোট: $I$ কোনো সংখ্যা নয় বরং অভেদক ম্যাট্রিক্স, যার নির্ণায়ক $\\det(I)=1$ এবং $AI=A$।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t5:q11",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্স ও ম্যাট্রিক্সের প্রকারভেদ",
          "sourceTag": "RU H 14-15"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "ch01-matrix:t6",
      "title": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
      "questions": [
        {
          "typeId": 30106,
          "prompt": "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$, $B = \\begin{bmatrix} 1 & 4 & 7 \\\\ 2 & 5 & 6 \\end{bmatrix}$, $C = \\begin{bmatrix} 1 \\\\ 2 \\\\ 3 \\end{bmatrix}$ হলে $(AB)C$ ম্যাট্রিক্সের মাত্রা হবে-",
          "options": [
            "$2 \\times 1$",
            "$2 \\times 3$",
            "$3 \\times 1$",
            "$3 \\times 2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$2 \\times 1$।",
            "steps": [
              "$A$ ম্যাট্রিক্সের মাত্রা $2 \\times 2$, $B$ এর মাত্রা $2 \\times 3$, $C$ এর মাত্রা $3 \\times 1$। তাহলে $(AB)$ এর মাত্রা $2 \\times 3$ এবং $(AB)C$ এর মাত্রা $2 \\times 1$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q1",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "CU A 25-26"
        },
        {
          "typeId": 30106,
          "prompt": "$A = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 3 \\end{bmatrix}$ ম্যাট্রিক্সের ক্ষেত্রে $kA$ ম্যাট্রিক্সের নির্ণায়ক কোনটি, যেখানে $k$ একটি স্কেলার?",
          "options": [
            "$6k$",
            "$3k^3$",
            "$6k^3$",
            "$5k^3$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$6k^3$।",
            "steps": [
              "$kA = \\begin{bmatrix} k & 0 & 0 \\\\ 0 & 2k & 0 \\\\ 0 & 0 & 3k \\end{bmatrix} \\therefore |kA| = \\begin{vmatrix} k & 0 & 0 \\\\ 0 & 2k & 0 \\\\ 0 & 0 & 3k \\end{vmatrix} = k \\times 2k \\times 3k = 6k^3$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q2",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "DU A 25-26"
        },
        {
          "typeId": 30106,
          "prompt": "যদি $\\begin{pmatrix} 1 & 9 \\\\ 0 & 4 \\end{pmatrix}=\\begin{pmatrix} x & y^{2} \\\\ 0 & z^{2} \\end{pmatrix}$ এবং $y, z < 0$ হয়, তাহলে $x-y+z=$ ?",
          "options": [
            "-3",
            "2",
            "0",
            "3"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "2।",
            "steps": [
              "ম্যাট্রিক্স সমতা থেকে $x = 1$, $y^2 = 9 \\Rightarrow y = \\pm 3$, $z^2 = 4 \\Rightarrow z = \\pm 2$। শর্ত $y, z < 0$ হওয়ায় $y = -3, z = -2$। সুতরাং $x - y + z = 1 - (-3) + (-2) = 2$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q3",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "KhU A 24-25"
        },
        {
          "typeId": 30106,
          "prompt": "$A=\\begin{bmatrix} 2 & 0 \\\\ 1 & 2 \\end{bmatrix}$ এবং $f(x) = x^2 + 2x - 11I$ হলে $f(A) = ?$",
          "options": [
            "$\\begin{bmatrix} 3 & 0 \\\\ 6 & -3 \\end{bmatrix}$",
            "$\\begin{bmatrix} -3 & 0 \\\\ 6 & 7 \\end{bmatrix}$",
            "$\\begin{bmatrix} -3 & 0 \\\\ 6 & -3 \\end{bmatrix}$",
            "$\\begin{bmatrix} 3 & 0 \\\\ -6 & -3 \\end{bmatrix}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$\\begin{bmatrix} -3 & 0 \\\\ 6 & -3 \\end{bmatrix}$।",
            "steps": [
              "$A^2 = \\begin{bmatrix} 4 & 0 \\\\ 4 & 4 \\end{bmatrix}$, $2A = \\begin{bmatrix} 4 & 0 \\\\ 2 & 4 \\end{bmatrix}$, $11I = \\begin{bmatrix} 11 & 0 \\\\ 0 & 11 \\end{bmatrix}$। সুতরাং $f(A) = A^2 + 2A - 11I = \\begin{bmatrix} 8 & 0 \\\\ 6 & 8 \\end{bmatrix} - \\begin{bmatrix} 11 & 0 \\\\ 0 & 11 \\end{bmatrix} = \\begin{bmatrix} -3 & 0 \\\\ 6 & -3 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q4",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "RU C 25-26 (Shift-2)"
        },
        {
          "typeId": 30106,
          "prompt": "$A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 3 \\end{bmatrix}, B = \\begin{bmatrix} 4 \\\\ 7 \\end{bmatrix}, X = \\begin{bmatrix} x \\\\ y \\end{bmatrix}$ এবং $AX = B$ হলে $(x,y) = ?$",
          "options": [
            "(2, 1)",
            "(1, 2)",
            "(-2, 1)",
            "(2, -1)"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "(1, 2)।",
            "steps": [
              "$\\begin{bmatrix} 2x + y \\\\ x + 3y \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 7 \\end{bmatrix} \\Rightarrow 2x+y=4$ এবং $x+3y=7$। সমাধান করে $x=1, y=2 \\Rightarrow (x,y)=(1,2)$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q5",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "RU C 25-26 (Shift-2)"
        },
        {
          "typeId": 30106,
          "prompt": "$A=\\begin{pmatrix} 1 & 2 \\\\ 4 & -3 \\end{pmatrix}$ এবং $A^{2}+2A-11X=0$ হলে, $X$ এর মান কত?",
          "options": [
            "$\\begin{pmatrix} 11 & 0 \\\\ 0 & 11 \\end{pmatrix}$",
            "$\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$",
            "$\\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix}$",
            "$\\begin{pmatrix} 13 & 0 \\\\ 0 & 13 \\end{pmatrix}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$।",
            "steps": [
              "$A^2 = \\begin{pmatrix} 9 & -4 \\\\ -8 & 17 \\end{pmatrix}$, $2A = \\begin{pmatrix} 2 & 4 \\\\ 8 & -6 \\end{pmatrix}$। তাহলে $11X = A^2 + 2A = \\begin{pmatrix} 11 & 0 \\\\ 0 & 11 \\end{pmatrix} \\Rightarrow X = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = I$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q6",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "KhU A 19-20"
        },
        {
          "typeId": 30106,
          "prompt": "$A=\\begin{pmatrix} 2 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$ হলে, $A^{3}-7 I_{3}=$ ?",
          "options": [
            "$I_{3}$",
            "$2 I_{3}$",
            "$A$",
            "$2 A$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$I_{3}$।",
            "steps": [
              "$A = 2I_3 \\Rightarrow A^3 = 8I_3 \\Rightarrow A^3 - 7I_3 = 8I_3 - 7I_3 = I_3$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q7",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "CU A 23-24"
        },
        {
          "typeId": 30106,
          "prompt": "যদি $A=\\begin{bmatrix} 1 & 2 \\\\ 3 & -4 \\end{bmatrix}$ হয়, তবে $A^{2}+3A-10I$ হবে একটি .....",
          "options": [
            "অভেদক ম্যাট্রিক্স",
            "প্রতিসম ম্যাট্রিক্স",
            "শূন্য ম্যাট্রিক্স",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "শূন্য ম্যাট্রিক্স।",
            "steps": [
              "$A^2 = \\begin{bmatrix} 7 & -6 \\\\ -9 & 22 \\end{bmatrix}$, $3A = \\begin{bmatrix} 3 & 6 \\\\ 9 & -12 \\end{bmatrix}$, $10I = \\begin{bmatrix} 10 & 0 \\\\ 0 & 10 \\end{bmatrix}$। সুতরাং $A^2+3A-10I = \\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix}$, যা শূন্য ম্যাট্রিক্স।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q8",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "CU A 23-24"
        },
        {
          "typeId": 30106,
          "prompt": "$A, B$ এবং $C$ ম্যাট্রিক্সগুলোর মাত্রা যথাক্রমে $5 \\times 4$, $4 \\times 5$ এবং $4 \\times 3$ হলে $(A+B^T)C$ ম্যাট্রিক্সের মাত্রা হবে-",
          "options": [
            "$5 \\times 4$",
            "$4 \\times 5$",
            "$5 \\times 3$",
            "$4 \\times 4$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$5 \\times 3$।",
            "steps": [
              "$B^T$ এর মাত্রা $5 \\times 4$, তাই $A + B^T$ এর মাত্রা $5 \\times 4$। এর সাথে $4 \\times 3$ মাত্রার $C$ গুণ করলে $(A+B^T)C$ এর মাত্রা হয় $5 \\times 3$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q9",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "RU C 24-25"
        },
        {
          "typeId": 30106,
          "prompt": "যদি $A$ একটি $3 \\times 3$ ক্রমের ম্যাট্রিক্স এবং $I$ একই ক্রমের অভেদ ম্যাট্রিক্স হয় তবে $AI^3$ এর মান কত?",
          "options": [
            "$3A$",
            "$A$",
            "$3AI$",
            "$-A$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$A$।",
            "steps": [
              "$AI = IA = A$ এবং $I^n = I$। সুতরাং $AI^3 = AI = A$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q10",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "PUST A 17-18"
        },
        {
          "typeId": 30106,
          "prompt": "$A, B$ এবং $C$ ম্যাট্রিক্সগুলোর মাত্রা যথাক্রমে $5 \\times 4, 4 \\times 5$ এবং $5 \\times 3$ হলে $(AB)^{T}C$ ম্যাট্রিক্সগুলোর মাত্রা হবে-",
          "options": [
            "$5 \\times 3$",
            "$4 \\times 5$",
            "$5 \\times 5$",
            "$4 \\times 4$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$5 \\times 3$।",
            "steps": [
              "$AB$ এর মাত্রা $5 \\times 5$, তাই $(AB)^T$ এর মাত্রাও $5 \\times 5$। এর সাথে $5 \\times 3$ মাত্রার $C$ গুণ করলে $(AB)^T C$ এর মাত্রা হয় $5 \\times 3$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q11",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "RU C 24-25 (GROUP 2)"
        },
        {
          "typeId": 30106,
          "prompt": "$P = \\begin{bmatrix} 1 \\\\ -1 \\\\ 1 \\end{bmatrix}$ এবং $Q = \\begin{bmatrix} 1 & 1 & 1 \\end{bmatrix}$ হলে, $PQ = ?$",
          "options": [
            "$\\begin{bmatrix} 1 \\\\ -1 \\\\ 1 \\end{bmatrix}$",
            "$\\begin{bmatrix} 1 & -1 & 1 \\\\ 1 & -1 & 1 \\\\ 1 & -1 & 1 \\end{bmatrix}$",
            "$\\begin{bmatrix} 1 & 1 & 1 \\\\ -1 & -1 & -1 \\\\ 1 & 1 & 1 \\end{bmatrix}$",
            "$\\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 1 & -1 \\\\ 1 & 1 & 1 \\end{bmatrix}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$\\begin{bmatrix} 1 & 1 & 1 \\\\ -1 & -1 & -1 \\\\ 1 & 1 & 1 \\end{bmatrix}$।",
            "steps": [
              "$PQ = \\begin{bmatrix} 1 \\\\ -1 \\\\ 1 \\end{bmatrix}\\begin{bmatrix} 1 & 1 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 & 1 & 1 \\\\ -1 & -1 & -1 \\\\ 1 & 1 & 1 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q12",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "CU-A 22-23 (Shift-4)"
        },
        {
          "typeId": 30106,
          "prompt": "$A$ এবং $(A^T + B)C$ ম্যাট্রিক্স দুইটির ক্রম যথাক্রমে $4 \\times 5$ এবং $5 \\times 2$ হলে $C$ ম্যাট্রিক্স এর ক্রম কী হবে?",
          "options": [
            "$4 \\times 2$",
            "$4 \\times 3$",
            "$4 \\times 4$",
            "$4 \\times 5$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$4 \\times 2$।",
            "steps": [
              "$A^T$ এর ক্রম $5 \\times 4$, তাই $(A^T+B)$ এর ক্রম $5 \\times 4$। যেহেতু $(A^T+B)C$ এর ক্রম $5 \\times 2$, তাই $C$ এর ক্রম $4 \\times 2$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q13",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "GST A 22-23"
        },
        {
          "typeId": 30106,
          "prompt": "$A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 5 \\end{pmatrix}$ হলে $\\det(AA^{-1})$ -এর মান কত?",
          "options": [
            "1",
            "-1",
            "0",
            "$-\\frac{1}{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "1।",
            "steps": [
              "$AA^{-1} = I$ এবং $\\det(I) = 1$, তাই $\\det(AA^{-1}) = 1$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q14",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "DU A 21-22"
        },
        {
          "typeId": 30106,
          "prompt": "$3 \\times 2$ এবং $2 \\times 3$ ক্রম বিশিষ্ট দুটি মেট্রিক্স যথাক্রমে $A$ ও $B$ এর ভুক্তি $1$ হলে $\\operatorname{tr}(BA)$ এর সর্বোচ্চ মান হবে-",
          "options": [
            "0",
            "1",
            "6",
            "9"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "6।",
            "steps": [
              "$A = \\begin{bmatrix} 1 & 1 \\\\ 1 & 1 \\\\ 1 & 1 \\end{bmatrix}$ এবং $B = \\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 1 & 1 \\end{bmatrix}$ হলে $BA = \\begin{bmatrix} 3 & 3 \\\\ 3 & 3 \\end{bmatrix}$। সুতরাং $\\operatorname{tr}(BA) = 3 + 3 = 6$। (শুদ্ধি নোট: সকল ভুক্তি $1$ হলে $\\operatorname{tr}(BA)$ এর মান এককভাবে $6$ হয়; প্রশ্নে সম্ভবত ভুক্তির সর্বোচ্চ মান $1$ বোঝানো হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q15",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "GST A 21-22"
        },
        {
          "typeId": 30106,
          "prompt": "যদি $A, B, C$ ম্যাট্রিক্স তিনটির আকার যথাক্রমে $4 \\times 5$, $5 \\times 4$ এবং $4 \\times 2$ হয়, তবে $(A^T + B)C$ ম্যাট্রিক্সটির আকার কী?",
          "options": [
            "$4 \\times 2$",
            "$5 \\times 4$",
            "$2 \\times 5$",
            "$5 \\times 2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$5 \\times 2$।",
            "steps": [
              "$A^T$ এর আকার $5 \\times 4$, তাই $(A^T + B)$ এর আকার $5 \\times 4$। এর সাথে $4 \\times 2$ আকারের $C$ গুণ করলে $(A^T + B)C$ ম্যাট্রিক্সটির আকার হবে $5 \\times 2$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q16",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "DU A 20-21"
        },
        {
          "typeId": 30106,
          "prompt": "$A = \\begin{pmatrix} 1 & i \\\\ -i & 1 \\end{pmatrix}$ ও $B = \\begin{pmatrix} i & -1 \\\\ -1 & -i \\end{pmatrix}$ হলে $AB = ?$",
          "options": [
            "$\\begin{pmatrix} 0 & i \\\\ 0 & 1 \\end{pmatrix}$",
            "$\\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}$",
            "$\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$",
            "$\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$\\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}$।",
            "steps": [
              "$AB = \\begin{pmatrix} 1 & i \\\\ -i & 1 \\end{pmatrix} \\begin{pmatrix} i & -1 \\\\ -1 & -i \\end{pmatrix} = \\begin{pmatrix} i - i & -1 - i^2 \\\\ -i^2 - 1 & i - i \\end{pmatrix} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q17",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "CU-A 19-20 Set-1"
        },
        {
          "typeId": 30106,
          "prompt": "$A = \\begin{bmatrix} 1 & i \\\\ -i & 1 \\end{bmatrix}, B = \\begin{bmatrix} i & -1 \\\\ -1 & -i \\end{bmatrix}$ এবং $i = \\sqrt{-1}$ হলে, $AB =$ কত?",
          "options": [
            "$\\begin{bmatrix} & 0 \\\\ 0 & 0 \\end{bmatrix}$",
            "$\\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix}$",
            "$\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$",
            "$\\begin{bmatrix} i & 0 \\\\ 0 & i \\end{bmatrix}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$\\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix}$।",
            "steps": [
              "$AB = \\begin{bmatrix} 1 & i \\\\ -i & 1 \\end{bmatrix} \\begin{bmatrix} i & -1 \\\\ -1 & -i \\end{bmatrix} = \\begin{bmatrix} i-i & -1-i^{2} \\\\ -i^{2}-1 & i-i \\end{bmatrix} = \\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix}$। (শুদ্ধি নোট: অপশন ক-তে প্রথম ভুক্তি মুদ্রিত হয়নি।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q18",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 30106,
          "prompt": "ম্যাট্রিক্স $A = \\begin{bmatrix} 2 & -2 & -4 \\\\ -1 & 3 & 4 \\\\ 1 & -2 & -3 \\end{bmatrix}$ হলে $A^2$ এর মান হবে-",
          "options": [
            "$-A$",
            "$0$",
            "$2A$",
            "$A$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$A$।",
            "steps": [
              "$A^{2} = \\begin{bmatrix} 4+2-4 & -4-6+8 & -8-8+12 \\\\ -2-3+4 & 2+9-8 & 4+12-12 \\\\ 2+2-3 & -2-6+6 & -4-8+9 \\end{bmatrix} = \\begin{bmatrix} 2 & -2 & -4 \\\\ -1 & 3 & 4 \\\\ 1 & -2 & -3 \\end{bmatrix} = A$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q19",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "CU A 18-19"
        },
        {
          "typeId": 30106,
          "prompt": "$BA$ এর মান নির্ণয় কর, যদি $A = \\begin{pmatrix} 1 & i \\\\ -i & 1 \\end{pmatrix}$ এবং $B = \\begin{pmatrix} i & -1 \\\\ -1 & -i \\end{pmatrix}$ ও $i = \\sqrt{-1}$ হয়।",
          "options": [
            "$\\begin{pmatrix} -1 & i \\\\ -i & -1 \\end{pmatrix}$",
            "$\\begin{pmatrix} 1 & 1 \\\\ 7 & 3 \\end{pmatrix}$",
            "$\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$",
            "$\\begin{pmatrix} 2i & -2 \\\\ -2 & -2i \\end{pmatrix}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$\\begin{pmatrix} 2i & -2 \\\\ -2 & -2i \\end{pmatrix}$।",
            "steps": [
              "$BA = \\begin{pmatrix} i & -1 \\\\ -1 & -i \\end{pmatrix} \\begin{pmatrix} 1 & i \\\\ -i & 1 \\end{pmatrix} = \\begin{pmatrix} i+i & i^2-1 \\\\ -1+i^2 & -i-i \\end{pmatrix} = \\begin{pmatrix} 2i & -2 \\\\ -2 & -2i \\end{pmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q20",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "CU A 18-19"
        },
        {
          "typeId": 30106,
          "prompt": "$A = \\begin{bmatrix} \\cos \\theta & -\\sin \\theta \\\\ \\sin \\theta & \\cos \\theta \\end{bmatrix}$ এবং $A^2 = \\frac{1}{2}\\begin{bmatrix} 1 & -\\sqrt{3} \\\\ \\sqrt{3} & 1 \\end{bmatrix}$ হলে, $\\theta$ এর মান কোনটি?",
          "options": [
            "$n\\pi \\pm \\frac{\\pi}{6}$",
            "$n\\pi \\pm \\frac{\\pi}{4}$",
            "$n\\pi \\pm \\frac{\\pi}{3}$",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$n\\pi \\pm \\frac{\\pi}{6}$।",
            "steps": [
              "$A^2 = \\begin{bmatrix} \\cos 2\\theta & -\\sin 2\\theta \\\\ \\sin 2\\theta & \\cos 2\\theta \\end{bmatrix} = \\frac{1}{2}\\begin{bmatrix} 1 & -\\sqrt{3} \\\\ \\sqrt{3} & 1 \\end{bmatrix}$। $\\cos 2\\theta = \\frac{1}{2} \\Rightarrow 2\\theta = 2n\\pi \\pm \\frac{\\pi}{3} \\Rightarrow \\theta = n\\pi \\pm \\frac{\\pi}{6}$। (শুদ্ধি নোট: $\\sin 2\\theta = \\frac{\\sqrt{3}}{2} > 0$ শর্তটিও সিদ্ধ হতে হবে বলে প্রকৃত সমাধান $\\theta = n\\pi + \\frac{\\pi}{6}$; মূল উৎসে শুধু $\\cos 2\\theta = \\frac{1}{2}$ বিবেচনা করে অপশন ক মার্ক করা হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q21",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 30106,
          "prompt": "$A$ ও $B$ দুইটি $3 \\times 3$ ক্রমের ম্যাট্রিক্স হলে $|KA| = ?$",
          "options": [
            "$|A|$",
            "$K|A|$",
            "$K^{2}|A|$",
            "$K^{3}|A|$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$K^{3}|A|$।",
            "steps": [
              "$n \\times n$ ক্রমের ম্যাট্রিক্সের জন্য $|KA| = K^n |A|$। এখানে $n = 3$ হওয়ায় $|KA| = K^3 |A|$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q22",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "JU A 23-24 SET-L"
        },
        {
          "typeId": 30106,
          "prompt": "$A = (a_{ij}){m \\times n}$ এবং $B = (b{ij})_{n \\times n}$ হলে, $AB$ এর কলাম সংখ্যা কত?",
          "options": [
            "$m$",
            "$n$",
            "$m + n$",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$n$।",
            "steps": [
              "$AB$ এর ক্রম $m \\times n$, তাই কলাম সংখ্যা $n$ এবং সারি সংখ্যা $m$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q23",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 30106,
          "prompt": "যদি $A=\\begin{bmatrix} 1 & 0 \\\\ 0 & 5 \\end{bmatrix}$ এবং $B=\\begin{bmatrix} 5 & 0 \\\\ 2 & 1 \\end{bmatrix}$ হলে $AB$ এর মান কোনটি?",
          "options": [
            "$\\begin{bmatrix} 5 & 0 \\\\ 2 & 5 \\end{bmatrix}$",
            "$\\begin{bmatrix} 5 & 0 \\\\ 10 & 5 \\end{bmatrix}$",
            "$\\begin{bmatrix} 6 & 0 \\\\ 2 & 6 \\end{bmatrix}$",
            "$\\begin{bmatrix} 8 & 1 \\\\ 12 & 5 \\end{bmatrix}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$\\begin{bmatrix} 5 & 0 \\\\ 10 & 5 \\end{bmatrix}$।",
            "steps": [
              "$AB = \\begin{bmatrix} 1 & 0 \\\\ 0 & 5 \\end{bmatrix} \\begin{bmatrix} 5 & 0 \\\\ 2 & 1 \\end{bmatrix} = \\begin{bmatrix} 5 & 0 \\\\ 10 & 5 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q24",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "JU A 22-23 SET-G"
        },
        {
          "typeId": 30106,
          "prompt": "$S = \\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}, \\alpha = \\begin{pmatrix} i & 0 \\\\ 0 & i \\end{pmatrix}$ হলে $S\\alpha^2$ হবে-",
          "options": [
            "$-S$",
            "$\\alpha^{3} S$",
            "$S^{2} \\alpha$",
            "$S$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$-S$।",
            "steps": [
              "$S = -I$, $\\alpha = iI \\Rightarrow S\\alpha^2 = (-I)(i^2 I) = -(-1)I = I = -S$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q25",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "CU A 13-14"
        },
        {
          "typeId": 30106,
          "prompt": "$D = \\begin{vmatrix} 15 & 16 & 17 \\\\ 18 & 19 & 20 \\\\ 21 & 22 & 23 \\end{vmatrix}$ এর মান নির্ণয় কর।",
          "options": [
            "342",
            "127",
            "185",
            "0"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "0।",
            "steps": [
              "$R_2' = R_2 - R_1 = (3, 3, 3)$ এবং $R_3' = R_3 - R_2 = (3, 3, 3)$। দুটি সারি অভিন্ন হওয়ায় নির্ণায়কটির মান $0$। (শুদ্ধি নোট: নির্ণায়ক সংক্রান্ত প্রশ্ন হওয়ায় এটি টাইপ ৭-এর সাথে বেশি সামঞ্জস্যপূর্ণ।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q26",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "CU A 13-14"
        },
        {
          "typeId": 30106,
          "prompt": "$X \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} = \\begin{bmatrix} 5 & 6 \\end{bmatrix}, X = ?$",
          "options": [
            "$\\begin{bmatrix} 2 & -1 \\end{bmatrix}$",
            "$\\begin{bmatrix} -1 & 2 \\end{bmatrix}$",
            "$\\begin{bmatrix} -1 \\\\ 2 \\end{bmatrix}$",
            "অসম্ভব"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$\\begin{bmatrix} -1 & 2 \\end{bmatrix}$।",
            "steps": [
              "ধরি $X = \\begin{bmatrix} a & b \\end{bmatrix}$। তাহলে $a + 3b = 5$ এবং $2a + 4b = 6$। সমাধান করে $a = -1, b = 2 \\Rightarrow X = \\begin{bmatrix} -1 & 2 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q27",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "JU A 21-22 SET M"
        },
        {
          "typeId": 30106,
          "prompt": "$A=\\begin{bmatrix} a+3 & 6 \\\\ 4 & a-2 \\end{bmatrix}$ একটি ব্যতিক্রমী ম্যাট্রিক্স এবং $f(x)=(x+1)^{2}$ ও $a>0$ হলে, $f(a)$ এর মান কত?",
          "options": [
            "25",
            "36",
            "16",
            "9"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "36।",
            "steps": [
              "$(a+3)(a-2) = 24 \\Rightarrow a^2 + a - 30 = 0 \\Rightarrow a = 5, -6$। যেহেতু $a > 0$, তাই $a = 5$ এবং $f(5) = (5+1)^2 = 36$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q28",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "RU C 18-19"
        },
        {
          "typeId": 30106,
          "prompt": "$x = \\begin{bmatrix} 1 & 2 \\\\ 4 & -3 \\end{bmatrix}, y = \\begin{bmatrix} 3 & 4 \\\\ 6 & 7 \\end{bmatrix}$ হলে $x-y=$ কত?",
          "options": [
            "$\\begin{bmatrix} 2 & 2 \\\\ 2 & 10 \\end{bmatrix}$",
            "$\\begin{bmatrix} -2 & 2 \\\\ 2 & -10 \\end{bmatrix}$",
            "$\\begin{bmatrix} -2 & -2 \\\\ -2 & -10 \\end{bmatrix}$",
            "$\\begin{bmatrix} 2 & -2 \\\\ -2 & 10 \\end{bmatrix}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "$\\begin{bmatrix} -2 & -2 \\\\ -2 & -10 \\end{bmatrix}$।",
            "steps": [
              "$x - y = \\begin{bmatrix} 1-3 & 2-4 \\\\ 4-6 & -3-7 \\end{bmatrix} = \\begin{bmatrix} -2 & -2 \\\\ -2 & -10 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q29",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "CU A 11-12"
        },
        {
          "typeId": 30106,
          "prompt": "$\\begin{bmatrix} 3 & x \\\\ 3x + y & 7 \\end{bmatrix} = \\begin{bmatrix} 7 & 3 \\\\ 9 & 7 \\end{bmatrix}$ হলে, $y = ?$",
          "options": [
            "0",
            "7",
            "9",
            "18"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "0।",
            "steps": [
              "অনুরূপ ভুক্তি সমান ধরে $x = 3$ এবং $3x + y = 9 \\Rightarrow 3(3) + y = 9 \\Rightarrow y = 0$। (শুদ্ধি নোট: প্রশ্নে $(1,1)$ ভুক্তি $3 = 7$ অসমঞ্জস; এটি মূল প্রশ্নের মুদ্রণ ত্রুটি।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q30",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "JU A 15-16 SET 4"
        },
        {
          "typeId": 30106,
          "prompt": "$M = \\begin{pmatrix} 0 & 1 \\\\ 1 & 2 \\end{pmatrix}$ এবং $N = \\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$ হলে, $NM =$ কত?",
          "options": [
            "$\\begin{pmatrix} 3 \\\\ 8 \\end{pmatrix}$",
            "$\\begin{pmatrix} 2 \\\\ 6 \\end{pmatrix}$",
            "অসম্ভব",
            "$\\begin{pmatrix} 2 \\\\ 8 \\end{pmatrix}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "অসম্ভব।",
            "steps": [
              "$N$ এর ক্রম $2 \\times 1$ এবং $M$ এর ক্রম $2 \\times 2$। $N$ এর কলাম সংখ্যা ($1$) $\\neq M$ এর সারি সংখ্যা ($2$), তাই $NM$ গুণন অসম্ভব।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q31",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "JU A 13-14 SET 3"
        },
        {
          "typeId": 30106,
          "prompt": "যদি ম্যাট্রিক্স $A = \\begin{bmatrix} -1 & -1 & -1 \\end{bmatrix}$ হয় এবং $I$ একটি $3 \\times 3$ ইউনিট ম্যাট্রিক্স হয় তাহলে $AI$ ম্যাট্রিক্স হলো-",
          "options": [
            "[0]",
            "0",
            "[0,0,0]",
            "[-1-1-1]"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
            "whyThisValue": "[-1-1-1]।",
            "steps": [
              "$AI = \\begin{bmatrix} -1 & -1 & -1 \\end{bmatrix} \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix} = \\begin{bmatrix} -1 & -1 & -1 \\end{bmatrix}$। (শুদ্ধি নোট: অপশন ঘ-তে ভুক্তিগুলোর মাঝে ফাঁকা স্থান বা কমা বাদ পড়েছে; সঠিক রূপ $\\begin{bmatrix} -1 & -1 & -1 \\end{bmatrix}$।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t6:q32",
          "formulaIndex": 0,
          "formulaLabel": "ম্যাট্রিক্সের যোগ, বিয়োগ ও গুণ",
          "sourceTag": "JU A 11-12 SET 1"
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "ch01-matrix:t7",
      "title": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
      "questions": [
        {
          "typeId": 30107,
          "prompt": "$x$ এর কোন মানের জন্য নিম্নলিখিত নির্ণায়কের মান শূন্য হবে? $\\begin{vmatrix} x^2 & x & 2 \\\\ 2 & 1 & 1 \\\\ 0 & 0 & -5 \\end{vmatrix}$",
          "options": [
            "-2, 0",
            "0, 2",
            "-3, 0",
            "1, 2"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "0, 2।",
            "steps": [
              "তৃতীয় সারি বরাবর বিস্তার করে, $-5(x^2 - 2x) = 0 \\Rightarrow x(x-2) = 0 \\Rightarrow x = 0, 2$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q1",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "BUP 25-26 (FST)"
        },
        {
          "typeId": 30107,
          "prompt": "$A$ যদি একটি $3 \\times 3$ ক্রমের বিপরীতযোগ্য ম্যাট্রিক্স হয় এবং $\\det(A^{-1}) = (\\det A)^{k+2}$ হয়, তবে $k$ এর মান কত?",
          "options": [
            "1",
            "-3",
            "-1",
            "0"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "-3।",
            "steps": [
              "$\\det(A^{-1}) = (\\det A)^{-1} = (\\det A)^{k+2} \\Rightarrow k + 2 = -1 \\Rightarrow k = -3$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q2",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "BUP 25-26 (FST)"
        },
        {
          "typeId": 30107,
          "prompt": "যদি $A$ একটি $3 \\times 3$ অর্ডারের ম্যাট্রিক্স হয় এবং $|A| = 5$ হয় তবে $|2A'|$ এর মান কত?",
          "options": [
            "10",
            "20",
            "30",
            "40"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "40।",
            "steps": [
              "$|2A'| = 2^3 |A'| = 8 |A| = 8 \\times 5 = 40$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q3",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "RU C 25-26 (Shift-1)"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} 1 & 3 & 2 \\\\ 2 & 0 & 3 \\\\ 1 & -1 & P \\end{vmatrix}$ ম্যাট্রিক্সটি ব্যতিক্রমী হলে $P$ এর মান কত?",
          "options": [
            "$\\frac{4}{3}$",
            "$\\frac{3}{4}$",
            "$\\frac{5}{3}$",
            "$\\frac{3}{5}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$\\frac{4}{3}$।",
            "steps": [
              "$1(0+3) - 3(2P-3) + 2(-2-0) = 0 \\Rightarrow 3 - 6P + 9 - 4 = 0 \\Rightarrow 6P = 8 \\Rightarrow P = \\frac{4}{3}$। (শুদ্ধি নোট: প্রশ্নে ম্যাট্রিক্স বন্ধনীর পরিবর্তে নির্ণায়ক চিহ্ন ব্যবহৃত হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q4",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "NSTU A 19-20, FET 23-24"
        },
        {
          "typeId": 30107,
          "prompt": "$A = \\begin{bmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{bmatrix}$ এবং $|A^2| = 1$ হলে $\\theta$ এর মান কত?",
          "options": [
            "$0^\\circ, 45^\\circ$",
            "$30^\\circ, 0^\\circ$",
            "$0^\\circ, 60^\\circ$",
            "$\\theta \\in \\mathbb{R}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$\\theta \\in \\mathbb{R}$।",
            "steps": [
              "$|A| = \\cos^2\\theta + \\sin^2\\theta = 1$, তাই $|A^2| = |A|^2 = 1$ যা $\\theta$-এর যেকোনো বাস্তব মানের ($\\theta \\in \\mathbb{R}$) জন্য সত্য।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q5",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JnU A 25-26"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{bmatrix} \\alpha+3 & 6 \\\\ 5 & \\alpha-4 \\end{bmatrix}$ ম্যাট্রিক্সটি ব্যতিক্রমী হবে যদি $\\alpha$ এর মান-",
          "options": [
            "4, 5",
            "7, 6",
            "7, -6",
            "6, 5"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "7, -6।",
            "steps": [
              "$(\\alpha+3)(\\alpha-4) - 30 = 0 \\Rightarrow \\alpha^2 - \\alpha - 42 = 0 \\Rightarrow (\\alpha-7)(\\alpha+6) = 0 \\Rightarrow \\alpha = 7, -6$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q6",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "KhU A 24-25"
        },
        {
          "typeId": 30107,
          "prompt": "নির্ণায়ক $\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 4 & k \\end{vmatrix}$ এর মান $2$ হলে $k$ এর মান কত?",
          "options": [
            "9",
            "8",
            "7",
            "6"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "9।",
            "steps": [
              "$1(2k-12) - 1(k-3) + 1(4-2) = 2 \\Rightarrow k - 7 = 2 \\Rightarrow k = 9$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q7",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "FET 21-22"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} bc & ca & ab \\\\ \\frac{1}{a} & \\frac{1}{b} & \\frac{1}{c} \\\\ a & b & c \\end{vmatrix} = ?$",
          "options": [
            "1",
            "0",
            "$\\frac{1}{2}$",
            "abc"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "0।",
            "steps": [
              "দ্বিতীয় সারিকে $abc$ দিয়ে গুণ করলে (এবং বাইরে $\\frac{1}{abc}$ রাখলে) প্রথম ও দ্বিতীয় সারি অভিন্ন ($bc, ca, ab$) হয়ে যায়। তাই নির্ণায়কের মান $0$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q8",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "DU A 24-25"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} x+4 & 4 \\\\ -4 & x-4 \\end{vmatrix}$ ম্যাট্রিক্সটি অব্যতিক্রমী হওয়ার শর্ত কোনটি?",
          "options": [
            "$x \\neq -4$",
            "$x \\neq 0$",
            "$x \\neq 4$",
            "$x \\neq 4\\sqrt{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$x \\neq 0$।",
            "steps": [
              "$(x+4)(x-4) - (4)(-4) \\neq 0 \\Rightarrow x^2 - 16 + 16 \\neq 0 \\Rightarrow x^2 \\neq 0 \\Rightarrow x \\neq 0$। (শুদ্ধি নোট: প্রশ্নে ম্যাট্রিক্স বন্ধনীর পরিবর্তে নির্ণায়ক চিহ্ন ব্যবহৃত হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q9",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JU A 24-25 SET-2"
        },
        {
          "typeId": 30107,
          "prompt": "এককের কাল্পনিক মূল $\\omega$ হলে, $\\begin{vmatrix} x+1 & \\omega & \\omega^2 \\\\ \\omega & x+\\omega^2 & 1 \\\\ \\omega^2 & 1 & x+\\omega \\end{vmatrix} = 0$ এর সমাধান কোনটি?",
          "options": [
            "$x = \\omega$",
            "$x = 1$",
            "$x = 0$",
            "$x = \\omega^2$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$x = 0$।",
            "steps": [
              "$C_1' = C_1 + C_2 + C_3$ প্রয়োগ করলে এবং $1 + \\omega + \\omega^2 = 0$ বসালে প্রথম কলামের প্রতিটি ভুক্তি $x$ হয়। সুতরাং $x$ কমন নিলে $x = 0$ একটি সমাধান।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q10",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "CU A 23-24"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 4 & k \\end{vmatrix}$ নির্ণায়কটির মান $2$; $k$ এর মান কত?",
          "options": [
            "9",
            "8",
            "7",
            "6"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "9।",
            "steps": [
              "$1(2k-12) - 1(k-3) + 1(4-2) = 2 \\Rightarrow k - 7 = 2 \\Rightarrow k = 9$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q11",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JU A 24-25 SET-2"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{bmatrix} p-2 & 6 \\\\ 2 & p-3 \\end{bmatrix}$ ম্যাট্রিক্সটি ব্যতিক্রমী হবে $p$-এর কোন মানের জন্য?",
          "options": [
            "1, 6",
            "1, -6",
            "6, -1",
            "-1, -6"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "6, -1।",
            "steps": [
              "$(p-2)(p-3) - 12 = 0 \\Rightarrow p^2 - 5p - 6 = 0 \\Rightarrow (p-6)(p+1) = 0 \\Rightarrow p = 6, -1$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q12",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JU A 24-25 [Set : 4]"
        },
        {
          "typeId": 30107,
          "prompt": "নিচের কোনটি ব্যতিক্রমী ম্যাট্রিক্স?",
          "options": [
            "$\\begin{vmatrix} 2 & 3 \\\\ 12 & 8 \\end{vmatrix}$",
            "$\\begin{vmatrix} 3 & 2 \\\\ 12 & 8 \\end{vmatrix}$",
            "$\\begin{vmatrix} 3 & 5 \\\\ 6 & 8 \\end{vmatrix}$",
            "$\\begin{vmatrix} 3 & 2 \\\\ 6 & 8 \\end{vmatrix}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$\\begin{vmatrix} 3 & 2 \\\\ 12 & 8 \\end{vmatrix}$।",
            "steps": [
              "$\\begin{vmatrix} 3 & 2 \\\\ 12 & 8 \\end{vmatrix} = 24 - 24 = 0$, তাই (খ) ব্যতিক্রমী। (শুদ্ধি নোট: অপশনগুলোতে ম্যাট্রিক্স বন্ধনীর পরিবর্তে নির্ণায়ক চিহ্ন ব্যবহৃত হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q13",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "BUP FST 21-22"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{bmatrix} m & -1 \\\\ m-2 & m-2 \\end{bmatrix}$ ম্যাট্রিক্সটি ব্যতিক্রমী হলে, $m$-এর মান কোনটি?",
          "options": [
            "1, -2",
            "-1, -2",
            "-1, 2",
            "1, 2"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "-1, 2।",
            "steps": [
              "$m(m-2) + (m-2) = 0 \\Rightarrow (m-2)(m+1) = 0 \\Rightarrow m = -1, 2$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q14",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JU A 24-25 [Set : 6]"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} 1 & x & y \\\\ 0 & \\cos x & \\sin y \\\\ 0 & \\sin x & \\cos y \\end{vmatrix}$ নির্ণায়কটির মান কত?",
          "options": [
            "$\\sin(x + y)$",
            "$\\sin(x - y)$",
            "$\\cos(x + y)$",
            "$\\cos(x - y)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$\\cos(x + y)$।",
            "steps": [
              "প্রথম কলামের সাপেক্ষে বিস্তার করে, $1(\\cos x \\cos y - \\sin x \\sin y) = \\cos(x + y)$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q15",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JU A 24-25 [Set : 6]"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} 1 & a & b+c \\\\ 1 & b & c+a \\\\ 1 & c & a+b \\end{vmatrix}$ এর মান কত?",
          "options": [
            "$a+b+c$",
            "$(a+b+c)^2$",
            "0",
            "$1+a+b+c$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "0।",
            "steps": [
              "$C_3' = C_2 + C_3$ প্রয়োগ করে $(a+b+c)$ কমন নিলে প্রথম ও তৃতীয় কলাম অভিন্ন $(1,1,1)$ হয়, তাই নির্ণায়কের মান $0$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q16",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JU A 24-25 SET-7"
        },
        {
          "typeId": 30107,
          "prompt": "$k$ এর কোন মানের জন্য $\\begin{bmatrix} k-1 & -2 \\\\ -2 & k-2 \\end{bmatrix}$ বিপরীতকরণযোগ্য নয়?",
          "options": [
            "2",
            "$\\frac{3 \\pm \\sqrt{17}}{2}$",
            "1",
            "$\\frac{3 \\pm \\sqrt{15}}{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$\\frac{3 \\pm \\sqrt{17}}{2}$।",
            "steps": [
              "বিপরীতযোগ্য নয় অর্থ ব্যতিক্রমী: $(k-1)(k-2) - 4 = 0 \\Rightarrow k^2 - 3k - 2 = 0 \\Rightarrow k = \\frac{3 \\pm \\sqrt{17}}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q17",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JU A 21-22 SET F"
        },
        {
          "typeId": 30107,
          "prompt": "$\\Delta = \\begin{vmatrix} a & a & x \\\\ m & m & m \\\\ b & x & b \\end{vmatrix}$ হয়, তবে $\\Delta = 0$ সমীকরণের মূল হচ্ছে-",
          "options": [
            "$x = a, x = m$",
            "$x = b, x = m$",
            "$x = a, x = b$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$x = a, x = b$।",
            "steps": [
              "$C_1' = C_1 - C_2$ ও $C_2' = C_2 - C_3$ প্রয়োগ করলে $m(a-x)(b-x) = 0 \\Rightarrow x = a, x = b$ ($m \\neq 0$ ধরে)।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q18",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JU A 24-25 SET-10"
        },
        {
          "typeId": 30107,
          "prompt": "নিচের কোনটি ব্যতিক্রমী (singular) ম্যাট্রিক্স?",
          "options": [
            "$\\begin{pmatrix} 1 & -2 \\\\ 3 & 4 \\end{pmatrix}$",
            "$\\begin{pmatrix} 2 & -3 \\\\ 1 & 2 \\end{pmatrix}$",
            "$\\begin{pmatrix} -2 & 3 \\\\ 2 & 1 \\end{pmatrix}$",
            "$\\begin{pmatrix} 2 & 3 \\\\ 4 & 6 \\end{pmatrix}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$\\begin{pmatrix} 2 & 3 \\\\ 4 & 6 \\end{pmatrix}$।",
            "steps": [
              "$\\begin{vmatrix} 2 & 3 \\\\ 4 & 6 \\end{vmatrix} = 12 - 12 = 0$, তাই (ঘ) ব্যতিক্রমী ম্যাট্রিক্স।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q19",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{bmatrix} m-2 & 6 \\\\ 2 & m-3 \\end{bmatrix}$ ম্যাট্রিক্সটির বিপরীত ম্যাট্রিক্স বিদ্যমান না থাকলে $m =$ কত?",
          "options": [
            "1, 6",
            "1, -6",
            "6, -1",
            "-1, -9"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "6, -1।",
            "steps": [
              "$(m-2)(m-3) - 12 = 0 \\Rightarrow m^2 - 5m - 6 = 0 \\Rightarrow m = 6, -1$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q20",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 30107,
          "prompt": "$k$ এর কোন মানের জন্য $\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & k & k^2 \\\\ 1 & k^2 & k^4 \\end{vmatrix}$ নির্ণায়কটির মান শূন্য হবে না?",
          "options": [
            "$k = 1$",
            "$k = -1$",
            "$k = 3$",
            "$k = 0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$k = 3$।",
            "steps": [
              "ভ্যান্ডারমন্ড নির্ণায়কটির মান $(k-1)(k^2-1)(k^2-k) = k(k-1)^3(k+1)$। এটি $k = 0, 1, -1$ এর জন্য শূন্য হয়; একমাত্র $k = 3$ এর জন্য শূন্য হবে না।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q21",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JU A 2024-25 Set 13"
        },
        {
          "typeId": 30107,
          "prompt": "$A = \\begin{bmatrix} 1 & -4 \\\\ 1 & 2 \\end{bmatrix}$ ও $B = \\begin{bmatrix} x & 0 & 0 \\\\ 3 & 4 & 1 \\\\ 2 & -2 & 1 \\end{bmatrix}$ হলে, $x$-এর কোন মানের জন্য $|A| = |B|$ হবে?",
          "options": [
            "1",
            "-1",
            "0",
            "2"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "1।",
            "steps": [
              "$|A| = 2 + 4 = 6$ এবং $|B| = x(4 + 2) = 6x$। শর্তমতে $6x = 6 \\Rightarrow x = 1$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q22",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 30107,
          "prompt": "$P^{2} = \\begin{vmatrix} 1 & \\cos\\theta \\\\ \\cos\\theta & 1 \\end{vmatrix}$ হলে, $P = ?$",
          "options": [
            "$\\cos 2\\theta$",
            "$\\sin 2\\theta$",
            "$\\pm \\sin\\theta$",
            "$\\pm \\cos\\theta$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$\\pm \\sin\\theta$।",
            "steps": [
              "$P^2 = 1 - \\cos^2\\theta = \\sin^2\\theta \\Rightarrow P = \\pm \\sin\\theta$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q23",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "CU-A 19-20 Set-1"
        },
        {
          "typeId": 30107,
          "prompt": "$A$ একটি $3 \\times 3$ ম্যাট্রিক্স এবং $|A| = -7$ হলে $|(2A)^{-1}|$ এর মান কত?",
          "options": [
            "$-\\frac{1}{14}$",
            "$-\\frac{1}{56}$",
            "$-\\frac{8}{7}$",
            "$-\\frac{2}{7}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$-\\frac{1}{56}$।",
            "steps": [
              "$|(2A)^{-1}| = \\frac{1}{|2A|} = \\frac{1}{2^3 |A|} = \\frac{1}{8(-7)} = -\\frac{1}{56}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q24",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JU A 23-24 SET-I"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} \\alpha & \\alpha & x \\\\ \\beta & \\beta & \\beta \\\\ \\theta & x & \\theta \\end{vmatrix} = 0$ হলে, $x$ এর মান কোনটি?",
          "options": [
            "$\\alpha, \\beta, \\theta$",
            "$\\alpha, \\theta$",
            "$\\beta, \\theta$",
            "$\\alpha, \\beta$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$\\alpha, \\theta$।",
            "steps": [
              "$C_1' = C_1 - C_2$ ও $C_2' = C_2 - C_3$ প্রয়োগ করে বিস্তার করলে $\\beta(\\alpha - x)(\\theta - x) = 0 \\Rightarrow x = \\alpha, \\theta$। (শুদ্ধি নোট: $x = \\alpha, \\theta$ পাওয়ার জন্য $\\beta \\neq 0$ শর্তটি প্রযোজ্য; $\\beta = 0$ হলে $x$-এর যেকোনো মানের জন্যই নির্ণায়কটি শূন্য হয়।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q25",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JU A 23-24 SET-I"
        },
        {
          "typeId": 30107,
          "prompt": "$A = \\begin{pmatrix} 3 & -4 \\\\ 2 & -3 \\end{pmatrix}$ হলে $\\det(2A^{-1})$ এর মান হলো -",
          "options": [
            "$\\frac{1}{4}$",
            "-4",
            "4",
            "$-\\frac{1}{4}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "-4।",
            "steps": [
              "$|A| = -9 + 8 = -1$। যেহেতু $A$ হলো $2 \\times 2$ ম্যাট্রিক্স, তাই $\\det(2A^{-1}) = 2^2 \\cdot \\frac{1}{|A|} = \\frac{4}{-1} = -4$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q26",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "DU A 19-20"
        },
        {
          "typeId": 30107,
          "prompt": "$x$ এর কোন মানের জন্য $\\begin{vmatrix} 1 & 2 & 3 \\\\ 1 & 2 & x \\\\ 3 & 4 & 0 \\end{vmatrix} = 0$ হবে?",
          "options": [
            "$-\\frac{3}{5}$",
            "$\\frac{3}{5}$",
            "-3",
            "3"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "3।",
            "steps": [
              "$1(-4x) - 2(-3x) + 3(4-6) = 0 \\Rightarrow 2x - 6 = 0 \\Rightarrow x = 3$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q27",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JU A 23-24 SET-N"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{bmatrix} m-2 & 6 \\\\ 2 & m-3 \\end{bmatrix}$ ম্যাট্রিক্সটি ব্যতিক্রমী হবে যদি $m$ এর মান -",
          "options": [
            "6, -1",
            "-4, 6",
            "-6, 4",
            "1, -6"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "6, -1।",
            "steps": [
              "$(m-2)(m-3) - 12 = 0 \\Rightarrow m^2 - 5m - 6 = 0 \\Rightarrow (m-6)(m+1) = 0 \\Rightarrow m = 6, -1$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q28",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "কেতাব স্যার, JU A 23-24 SET-N"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} 13 & 16 & 19 \\\\ 14 & 17 & 20 \\\\ 15 & 18 & 21 \\end{vmatrix}$ এর মান কত?",
          "options": [
            "-1",
            "0",
            "1",
            "2"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "0।",
            "steps": [
              "$C_1' = C_1 - C_2$ ও $C_2' = C_2 - C_3$ প্রয়োগ করলে প্রথম দুটি কলামই $(-3, -3, -3)$ হয়, তাই নির্ণায়কের মান $0$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q29",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JU A 23-24 SET-M"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} 0 & 3 & 2x+7 \\\\ 2 & 7x & 9+5x \\\\ 0 & 0 & 2x+5 \\end{vmatrix} = 0$ হলে, $x$ এর মান কত?",
          "options": [
            "0",
            "$\\frac{7}{2}$",
            "$\\frac{5}{2}$",
            "$-\\frac{5}{2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$-\\frac{5}{2}$।",
            "steps": [
              "প্রথম কলামের সাপেক্ষে বিস্তার করলে $-2 \\cdot 3(2x+5) = 0 \\Rightarrow 2x+5 = 0 \\Rightarrow x = -\\frac{5}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q30",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{bmatrix} x+4 & 5 \\\\ 4 & 3 \\end{bmatrix}$ একটি ব্যাতিক্রমী ম্যাট্রিক্স হলে, $x$ এর মান কত?",
          "options": [
            "0",
            "12",
            "14",
            "$\\frac{8}{3}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$\\frac{8}{3}$।",
            "steps": [
              "$3(x+4) - 20 = 0 \\Rightarrow 3x = 8 \\Rightarrow x = \\frac{8}{3}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q31",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "RU C 21-22 (SET 1)"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} \\ln x & \\ln y & \\ln z \\\\ \\ln 2x & \\ln 2y & \\ln 2z \\\\ \\ln 3x & \\ln 3y & \\ln 3z \\end{vmatrix} = ?$",
          "options": [
            "0",
            "$\\ln(x+y+z)$",
            "$\\ln(2x+2y+2z)$",
            "$x+y+z$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "0।",
            "steps": [
              "$R_2' = R_2 - R_1 = (\\ln 2, \\ln 2, \\ln 2)$ এবং $R_3' = R_3 - R_1 = (\\ln 3, \\ln 3, \\ln 3)$। দুটি সারি সমানুপাতিক হওয়ায় নির্ণায়কটির মান $0$। (শুদ্ধি নোট: মূল উৎসের ব্যাখ্যায় $\\ln(2x)$-এর বদলে $(\\ln 2) \\cdot x$ ধরে বিস্তার করা হয়েছিল; সঠিক যুক্তি হলো $\\ln(2x) - \\ln x = \\ln 2$, উভয় ক্ষেত্রেই মান $0$।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q32",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "MBSTU A 15-16"
        },
        {
          "typeId": 30107,
          "prompt": "$A = \\begin{bmatrix} 3 & -1 & 9 \\\\ 0 & 2 & 6 \\\\ 0 & 0 & 5 \\end{bmatrix}$ হলে $|7A|$ এর মান-",
          "options": [
            "30",
            "10290",
            "1470",
            "215"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "10290।",
            "steps": [
              "এটি ঊর্ধ্ব-ত্রিভুজাকার ম্যাট্রিক্স হওয়ায় $|A| = 3 \\times 2 \\times 5 = 30$। সুতরাং $|7A| = 7^3 |A| = 343 \\times 30 = 10290$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q33",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "CU A 16-17"
        },
        {
          "typeId": 30107,
          "prompt": "$k$ এর কোন মানের জন্য $\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & k & k^2 \\\\ 1 & k^2 & k^4 \\end{vmatrix}$ নির্ণায়কটির মান শূন্য হবে না?",
          "options": [
            "$k=1$",
            "$k=-1$",
            "$k=3$",
            "$k=0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$k=3$।",
            "steps": [
              "নির্ণায়কটির মান $k(k-1)^2(k^2-1) = 0$ হয় যখন $k = 0, \\pm 1$। তাই $k = 3$ হলে শূন্য হবে না।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q34",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "MC 24, DU A 17-18, অসীম স্যার"
        },
        {
          "typeId": 30107,
          "prompt": "$A = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$ এবং $|A^2| = 1$ হলে $\\theta$ এর মান কোনটি?",
          "options": [
            "$\\theta = 0^\\circ$",
            "$\\theta = 45^\\circ$",
            "$\\theta = 0^\\circ, 45^\\circ$",
            "সব গুলো"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "সব গুলো।",
            "steps": [
              "$|A| = \\cos^2\\theta + \\sin^2\\theta = 1$, তাই $|A^2| = 1$ যা $\\theta$-এর যেকোনো মানের জন্য সত্য; সুতরাং সবগুলো অপশনই সঠিক।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q35",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JU A 23-24 SET-Q"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} 0 & 3 & 2x+7 \\\\ 2 & 7x & 9+5x \\\\ 0 & 0 & 2x+5 \\end{vmatrix} = 0$ হলে $x$ এর মান কোনটি?",
          "options": [
            "$-\\frac{9}{5}$",
            "$-\\frac{7}{2}$",
            "$-\\frac{5}{2}$",
            "0"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$-\\frac{5}{2}$।",
            "steps": [
              "তৃতীয় সারির সাপেক্ষে বিস্তার করে, $(2x + 5)(0 - 6) = 0 \\Rightarrow 2x + 5 = 0 \\Rightarrow x = -\\frac{5}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q36",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JU A 23-24 SET-Q"
        },
        {
          "typeId": 30107,
          "prompt": "যদি, $\\begin{vmatrix} a & 0 & 1 \\\\ 3 & 2 & 5 \\\\ 4 & 0 & 3 \\end{vmatrix} = 4$ হয়, তবে '$a$' এর মান কত?",
          "options": [
            "2",
            "3",
            "7",
            "5"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "2।",
            "steps": [
              "দ্বিতীয় কলামের সাপেক্ষে বিস্তার করে, $2(3a - 4) = 4 \\Rightarrow 6a - 8 = 4 \\Rightarrow 6a = 12 \\Rightarrow a = 2$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q37",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "CU A 15-16"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 9 \\end{bmatrix} = ?$",
          "options": [
            "1",
            "0",
            "2",
            "3"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "0।",
            "steps": [
              "সারি ও কলামের উপাদানগুলো সমান্তর প্রগমনে থাকায় নির্ণায়কটির মান $0$। (শুদ্ধি নোট: প্রশ্নে নির্ণায়ক চিহ্নের পরিবর্তে ম্যাট্রিক্স বন্ধনী [...] ব্যবহৃত হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q38",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "CU A 14-15"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{bmatrix} a-4 & 8 \\\\ 2 & a+2 \\end{bmatrix}$ ম্যাট্রিক্সটি ব্যতিক্রম হলে, $a$ এর মান কত?",
          "options": [
            "4, -6",
            "-4, 6",
            "-6, 8",
            "4, -8"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "-4, 6।",
            "steps": [
              "$(a-4)(a+2) - 16 = 0 \\Rightarrow a^2 - 2a - 24 = 0 \\Rightarrow (a-6)(a+4) = 0 \\Rightarrow a = -4, 6$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q39",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "RU C 20-21 (SET 2)"
        },
        {
          "typeId": 30107,
          "prompt": "নির্ণায়ক $\\begin{vmatrix} 1 & 7 & 8 \\\\ 2 & 9 & 11 \\\\ 3 & 4 & 7 \\end{vmatrix}$ এর মান কত?",
          "options": [
            "296",
            "90",
            "128",
            "0"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "0।",
            "steps": [
              "$C_3' = C_3 - C_2 = (1, 2, 3) = C_1$। দুটি কলাম অভিন্ন হওয়ায় নির্ণায়কটির মান $0$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q40",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "CU A 12-13"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} 1 & -\\omega & \\omega^{2} \\\\ -\\omega & \\omega^{2} & 1 \\\\ \\omega^{2} & 1 & -\\omega \\end{vmatrix} =$ কত?",
          "options": [
            "-4",
            "4",
            "8",
            "$\\omega$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "-4।",
            "steps": [
              "$1(-\\omega^3 - 1) + \\omega(\\omega^2 - \\omega^2) + \\omega^2(-\\omega - \\omega^4) = (-1 - 1) + 0 - 2\\omega^3 = -2 - 2 = -4$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q41",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "RU C 18-19"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} \\alpha & \\alpha & x \\\\ \\beta & \\beta & \\beta \\\\ \\theta & x & \\theta \\end{vmatrix} = 0, x = ?$",
          "options": [
            "$\\alpha, \\beta, \\theta$",
            "$\\alpha, \\theta$",
            "$\\beta, \\theta$",
            "$\\alpha, \\beta$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$\\alpha, \\theta$।",
            "steps": [
              "দ্বিতীয় সারি থেকে $\\beta$ কমন নিয়ে $C_1' = C_1 - C_2, C_2' = C_2 - C_3$ প্রয়োগ করলে $\\beta(\\alpha - x)(\\theta - x) = 0 \\Rightarrow x = \\alpha, \\theta$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q42",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "DU A 14-15, অসীম স্যার"
        },
        {
          "typeId": 30107,
          "prompt": "যদি $A = \\begin{bmatrix} 5 & 0 & 0 \\\\ 0 & 5 & 0 \\\\ 0 & 0 & 5 \\end{bmatrix}$ হলে, $\\det(A)$ এর মান কোনটি?",
          "options": [
            "5",
            "$5^2$",
            "$5^3$",
            "0"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$5^3$।",
            "steps": [
              "কর্ণ ম্যাট্রিক্সের নির্ণায়ক মুখ্য কর্ণের ভুক্তিগুলোর গুণফল: $\\det(A) = 5 \\times 5 \\times 5 = 5^3$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q43",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JU A 19-20 SET P"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} 2 & 3 & x \\\\ 1 & 4 & x \\\\ 1 & 3 & 1+x \\end{vmatrix} = 0$ হলে, $x$ এর মান কত হবে?",
          "options": [
            "-5",
            "-2",
            "2",
            "4"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "-5।",
            "steps": [
              "প্রথম সারির সাপেক্ষে বিস্তার করে, $2(4+x) - 3(1) + x(-1) = 0 \\Rightarrow 8 + 2x - 3 - x = 0 \\Rightarrow x + 5 = 0 \\Rightarrow x = -5$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q44",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "RU C 21-22 (SET 1), অসীম স্যার, কেতাব স্যার, MBSTU A 16-17"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{bmatrix} 13 & 16 & 19 \\\\ 14 & 17 & 20 \\\\ 15 & 18 & 21 \\end{bmatrix}$ এর মান কত?",
          "options": [
            "1",
            "2",
            "-1",
            "0"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "0।",
            "steps": [
              "সারি ও কলামের উপাদানগুলো সমান্তর শ্রেণীভুক্ত ($C_2 - C_1 = C_3 - C_2 = (3,3,3)$) হওয়ায় নির্ণায়কটির মান $0$। (শুদ্ধি নোট: প্রশ্নে নির্ণায়ক চিহ্নের পরিবর্তে ম্যাট্রিক্স বন্ধনী [...] ব্যবহৃত হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q45",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "KUET 05-06, JU A 13-14 SET 1"
        },
        {
          "typeId": 30107,
          "prompt": "কোন নির্ণায়কের একটি সারি বা কলামের উপাদানগুলোকে $C$ দ্বারা গুণ করে নির্ণায়কটির অপর একটি সারি থেকে বিয়োগ করা হলে নির্ণায়কটির মান হবে-",
          "options": [
            "$C$ গুণ বেশী",
            "$C$ পরিমাণ বেশি",
            "শূন্য",
            "অপরিবর্তিত থাকবে"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "অপরিবর্তিত থাকবে।",
            "steps": [
              "নির্ণায়কের কোনো সারির (বা কলামের) স্কেলার গুণিতক অপর কোনো সারি (বা কলাম) থেকে বিয়োগ বা যোগ করলে নির্ণায়কের মান অপরিবর্তিত থাকে।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q46",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "RU H 13-14"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} 3 & 4 & 5 \\\\ 0 & 0 & 2 \\\\ 6 & 7 & 8 \\end{vmatrix} = ?$",
          "options": [
            "-6",
            "-3",
            "6",
            "3"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "6।",
            "steps": [
              "দ্বিতীয় সারির সাপেক্ষে বিস্তার করে, $-2(3 \\times 7 - 4 \\times 6) = -2(21 - 24) = 6$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q47",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JU A 10-11 SET 5, JU A 12-13 SET 1, JU A 10-11 SET 1"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{bmatrix} 3 & 4 & 5 \\\\ 0 & 0 & 2 \\\\ 6 & 7 & 8 \\end{bmatrix}$ এর মান কত?",
          "options": [
            "6",
            "-6",
            "3",
            "-3"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "6।",
            "steps": [
              "দ্বিতীয় সারির সাপেক্ষে বিস্তার করে, $-2(21 - 24) = 6$। (শুদ্ধি নোট: প্রশ্নে নির্ণায়ক চিহ্নের পরিবর্তে ম্যাট্রিক্স বন্ধনী [...] ব্যবহৃত হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q48",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JU A 12-13 SET 3"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} 1 & 2 & 3 \\\\ 4 & 8 & 12 \\\\ 3 & 1 & 9 \\end{vmatrix}$ নির্ণায়কের মান-",
          "options": [
            "0",
            "1",
            "2",
            "3"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "0।",
            "steps": [
              "দ্বিতীয় সারি থেকে $4$ কমন নিলে প্রথম ও দ্বিতীয় সারি অভিন্ন $(1, 2, 3)$ হয়, তাই নির্ণায়কের মান $0$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q49",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "JU A 11-12 SET 1, JU A 11-12 SET 4"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{bmatrix} a-2 & 1 \\\\ -5 & a+4 \\end{bmatrix} = 0$ হলে $a$ এর মান কত?",
          "options": [
            "-2 or 1",
            "-3 or 1",
            "0 or 2",
            "None"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "-3 or 1।",
            "steps": [
              "$(a-2)(a+4) + 5 = 0 \\Rightarrow a^2 + 2a - 3 = 0 \\Rightarrow (a+3)(a-1) = 0 \\Rightarrow a = -3, 1$। (শুদ্ধি নোট: প্রশ্নে নির্ণায়ক চিহ্নের পরিবর্তে ম্যাট্রিক্স বন্ধনী [...] ব্যবহৃত হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q50",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "RU F 14-15"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{bmatrix} \\alpha+2 & 2 \\\\ 8 & \\alpha-4 \\end{bmatrix}$ ম্যাট্রিক্সটি ব্যতিক্রমী হবে যদি $\\alpha =$ ?",
          "options": [
            "-4, 6",
            "-6, 4",
            "4, 6",
            "-6, -4"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "-4, 6।",
            "steps": [
              "$(\\alpha+2)(\\alpha-4) - 16 = 0 \\Rightarrow \\alpha^2 - 2\\alpha - 24 = 0 \\Rightarrow (\\alpha-6)(\\alpha+4) = 0 \\Rightarrow \\alpha = -4, 6$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q51",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "DC 24, DU A 05-06"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} 26 & 6 & 11 \\\\ 36 & 5 & 26 \\\\ 63 & 13 & 37 \\end{vmatrix}$ এর নির্ণায়কের মান কত?",
          "options": [
            "-459",
            "1",
            "-3186",
            "5686"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "-459।",
            "steps": [
              "$26(185 - 338) - 6(1332 - 1638) + 11(468 - 315) = -3978 + 1836 + 1683 = -459$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q52",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "RU F 11-12"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} a & a & x \\\\ b & b & b \\\\ c & x & c \\end{vmatrix} = 0$ হলে $x$ এর মান___",
          "options": [
            "$a, b, c$",
            "$a, c$",
            "$b, c$",
            "$a, b$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "$a, c$।",
            "steps": [
              "$a(bc - bx) - a(bc - bc) + x(bx - bc) = 0 \\Rightarrow b(c - x)(a - x) = 0 \\Rightarrow x = a, c$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q53",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "NDCD 20, CKRUET 21-22, DU A 03-04, অসীম স্যার"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} \\beta-2 & 1 \\\\ -5 & \\beta+4 \\end{vmatrix}$ নির্ণায়কটির মান $0$ হলে $\\beta$ এর মান কত?",
          "options": [
            "1 or -3",
            "6 or 2",
            "5 or -3",
            "5 or 0"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "1 or -3।",
            "steps": [
              "$(\\beta-2)(\\beta+4) + 5 = 0 \\Rightarrow \\beta^2 + 2\\beta - 3 = 0 \\Rightarrow (\\beta+3)(\\beta-1) = 0 \\Rightarrow \\beta = 1, -3$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q54",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "DU A 01-02"
        },
        {
          "typeId": 30107,
          "prompt": "$\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 4 & k \\end{vmatrix}$ নির্ণায়কটির মান $2$ হলে, $k$ এর মান কত?",
          "options": [
            "9",
            "8",
            "7",
            "6"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
            "whyThisValue": "9।",
            "steps": [
              "$1(2k-12) - 1(k-3) + 1(4-2) = 2 \\Rightarrow k - 7 = 2 \\Rightarrow k = 9$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t7:q55",
          "formulaIndex": 0,
          "formulaLabel": "নির্ণায়ক, ব্যতিক্রমী ও অব্যতিক্রমী ম্যাট্রিক্স",
          "sourceTag": "DU A 00-01, RU F 12-13"
        }
      ]
    },
    {
      "typeNumber": 8,
      "typeKey": "ch01-matrix:t8",
      "title": "বিপরীত ম্যাট্রিক্স",
      "questions": [
        {
          "typeId": 30108,
          "prompt": "যদি $A = \\begin{bmatrix} 2x & 0 \\\\ x & x \\end{bmatrix}$ এবং $A^{-1} = \\frac{1}{3} \\begin{bmatrix} 1 & 0 \\\\ -1 & 2 \\end{bmatrix}$ তবে $x$ এর মান কত?",
          "options": [
            "$\\frac{1}{2}$",
            "1",
            "$\\frac{3}{2}$",
            "0"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\frac{3}{2}$।",
            "steps": [
              "$A^{-1} = \\frac{1}{2x^2}\\begin{bmatrix} x & 0 \\\\ -x & 2x \\end{bmatrix} = \\frac{1}{2x}\\begin{bmatrix} 1 & 0 \\\\ -1 & 2 \\end{bmatrix} = \\frac{1}{3}\\begin{bmatrix} 1 & 0 \\\\ -1 & 2 \\end{bmatrix} \\Rightarrow 2x = 3 \\Rightarrow x = \\frac{3}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q1",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "JnU A 25-26"
        },
        {
          "typeId": 30108,
          "prompt": "$A=\\begin{bmatrix} 2 & 1 \\\\ 3 & 1 \\end{bmatrix}$ হলে $\\operatorname{adj}(A)=?$",
          "options": [
            "$\\begin{bmatrix} 1 & -1 \\\\ -3 & 2 \\end{bmatrix}$",
            "$\\begin{bmatrix} -1 & 1 \\\\ 3 & -2 \\end{bmatrix}$",
            "$\\begin{bmatrix} 1 & 1 \\\\ 3 & 2 \\end{bmatrix}$",
            "$\\begin{bmatrix} 1 & -3 \\\\ -1 & 2 \\end{bmatrix}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\begin{bmatrix} 1 & -1 \\\\ -3 & 2 \\end{bmatrix}$।",
            "steps": [
              "$\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$ এর অ্যাডজয়েন্ট $\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}$, তাই $\\operatorname{adj}(A) = \\begin{bmatrix} 1 & -1 \\\\ -3 & 2 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q2",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "RU C 25-26 (Shift-1)"
        },
        {
          "typeId": 30108,
          "prompt": "$A = \\begin{bmatrix} 8 & -5 \\\\ -6 & 4 \\end{bmatrix}$ হলে $A^{-1} = ?$",
          "options": [
            "$-\\frac{1}{2} \\begin{bmatrix} 4 & 5 \\\\ 6 & 8 \\end{bmatrix}$",
            "$\\frac{1}{2} \\begin{bmatrix} 8 & 5 \\\\ 6 & 4 \\end{bmatrix}$",
            "$\\frac{1}{2} \\begin{bmatrix} 4 & 5 \\\\ 6 & 8 \\end{bmatrix}$",
            "$\\frac{1}{2} \\begin{bmatrix} 4 & -6 \\\\ -5 & 8 \\end{bmatrix}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\frac{1}{2} \\begin{bmatrix} 4 & 5 \\\\ 6 & 8 \\end{bmatrix}$।",
            "steps": [
              "$|A| = 32 - 30 = 2$, তাই $A^{-1} = \\frac{1}{2}\\begin{bmatrix} 4 & 5 \\\\ 6 & 8 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q3",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "BUP FST 24-25"
        },
        {
          "typeId": 30108,
          "prompt": "$A=\\begin{bmatrix} 2 & 4 \\\\ 2 & 3 \\end{bmatrix}$ এর বিপরীত ম্যাট্রিক্স কোনটি?",
          "options": [
            "$\\begin{bmatrix} -1.5 & 2 \\\\ 1 & -1 \\end{bmatrix}$",
            "$\\begin{bmatrix} 3 & -4 \\\\ -2 & 2 \\end{bmatrix}$",
            "$\\begin{bmatrix} 1.5 & -2 \\\\ -1 & 1 \\end{bmatrix}$",
            "$\\begin{bmatrix} 1.5 & -2 \\\\ -1 & 1 \\end{bmatrix}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\begin{bmatrix} -1.5 & 2 \\\\ 1 & -1 \\end{bmatrix}$।",
            "steps": [
              "$|A| = 6 - 8 = -2$, তাই $A^{-1} = \\frac{1}{-2}\\begin{bmatrix} 3 & -4 \\\\ -2 & 2 \\end{bmatrix} = \\begin{bmatrix} -1.5 & 2 \\\\ 1 & -1 \\end{bmatrix}$। (শুদ্ধি নোট: অপশন গ এবং ঘ হুবহু একই মুদ্রিত হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q4",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "RU C 25-26 (Shift-2)"
        },
        {
          "typeId": 30108,
          "prompt": "যদি $A = \\begin{bmatrix} 9 & 4 \\\\ 6 & 3 \\end{bmatrix}$ হয় তবে $A \\cdot (\\operatorname{Adj} A) = ?$ যেখানে $\\operatorname{Adj} A$ হলো $A$ সহগুণক ম্যাট্রিক্স এর Transpose Matrix।",
          "options": [
            "$\\begin{bmatrix} 3 & -4 \\\\ -6 & 9 \\end{bmatrix}$",
            "$\\begin{bmatrix} 3 & 0 \\\\ 0 & 3 \\end{bmatrix}$",
            "$\\frac{1}{3}\\begin{bmatrix} 3 & -4 \\\\ -6 & 9 \\end{bmatrix}$",
            "$\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\begin{bmatrix} 3 & 0 \\\\ 0 & 3 \\end{bmatrix}$।",
            "steps": [
              "$A \\cdot \\operatorname{Adj}(A) = |A|I = (27 - 24)\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 3 & 0 \\\\ 0 & 3 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q5",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "JnU A 17-18"
        },
        {
          "typeId": 30108,
          "prompt": "$\\begin{bmatrix} 2 & 3 & x \\\\ 0 & 3 & x \\\\ 1 & 3 & 1-x \\end{bmatrix}$ নির্ণায়কের $(2, 1)$ তম ভুক্তির সহগুণক $9$ হলে $x$-এর মান কত?",
          "options": [
            "0.5",
            "1.5",
            "2",
            "0"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "2।",
            "steps": [
              "$(2,1)$ তম ভুক্তির সহগুণক $= -\\begin{vmatrix} 3 & x \\\\ 3 & 1-x \\end{vmatrix} = -(3 - 3x - 3x) = 6x - 3$। প্রশ্নমতে $6x - 3 = 9 \\Rightarrow 6x = 12 \\Rightarrow x = 2$। (শুদ্ধি নোট: প্রশ্নে নির্ণায়ক চিহ্নের পরিবর্তে ম্যাট্রিক্স বন্ধনী [...] ব্যবহৃত হয়েছে এবং প্রশ্নটি টাইপ ২-এর সাথে বেশি সামঞ্জস্যপূর্ণ।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q6",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "GST A 23-24"
        },
        {
          "typeId": 30108,
          "prompt": "$\\begin{vmatrix} 1 & -1 & 5 \\\\ 0 & 1 & x \\\\ -2 & -3 & 4 \\end{vmatrix}$ নির্ণায়কটির $(1,2)$-তম অনুরাশি $-6$ হলে, $x$-এর মান কত?",
          "options": [
            "-2",
            "-3",
            "3",
            "6"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "-3।",
            "steps": [
              "$(1,2)$-তম অনুরাশি $= \\begin{vmatrix} 0 & x \\\\ -2 & 4 \\end{vmatrix} = 0 + 2x = 2x$। প্রশ্নমতে $2x = -6 \\Rightarrow x = -3$। (শুদ্ধি নোট: অনুরাশি সংক্রান্ত প্রশ্ন হওয়ায় এটি টাইপ ২-এর সাথে বেশি সামঞ্জস্যপূর্ণ।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q7",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "JU A 24-25 [Set : 4]"
        },
        {
          "typeId": 30108,
          "prompt": "$M = \\begin{bmatrix} 1 & -2 \\\\ -3 & 5 \\end{bmatrix}$ হলে $M^{-1}$ সমান কত?",
          "options": [
            "$\\begin{bmatrix} 5 & 2 \\\\ 3 & 1 \\end{bmatrix}$",
            "$\\begin{bmatrix} -5 & -2 \\\\ -3 & -1 \\end{bmatrix}$",
            "$\\begin{bmatrix} -5 & 2 \\\\ 3 & -1 \\end{bmatrix}$",
            "$\\begin{bmatrix} -1 & 3 \\\\ 2 & -5 \\end{bmatrix}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\begin{bmatrix} -5 & -2 \\\\ -3 & -1 \\end{bmatrix}$।",
            "steps": [
              "$|M| = 5 - 6 = -1$, তাই $M^{-1} = \\frac{1}{-1}\\begin{bmatrix} 5 & 2 \\\\ 3 & 1 \\end{bmatrix} = \\begin{bmatrix} -5 & -2 \\\\ -3 & -1 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q8",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "JnU A 16-17"
        },
        {
          "typeId": 30108,
          "prompt": "$\\begin{bmatrix} \\cos\\theta & +\\sin\\theta \\\\ -\\sin\\theta & \\cos\\theta \\end{bmatrix}$ এর বিপরীত ম্যাট্রিক্স-",
          "options": [
            "$\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$",
            "$\\begin{pmatrix} \\sin\\theta & \\cos\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$",
            "$\\begin{pmatrix} \\sin\\theta & \\cos\\theta \\\\ -\\sin\\theta & \\cos\\theta \\end{pmatrix}$",
            "$\\begin{pmatrix} \\sin\\theta & \\cos\\theta \\\\ -\\sin\\theta & \\sin\\theta \\end{pmatrix}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$।",
            "steps": [
              "$|A| = \\cos^2\\theta + \\sin^2\\theta = 1$, তাই $A^{-1} = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q9",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "BUP FST 20-21"
        },
        {
          "typeId": 30108,
          "prompt": "$\\begin{bmatrix} 3 & 5 \\\\ 1 & 2 \\end{bmatrix}$ এর বিপরীত ম্যাট্রিক্স নিচের কোনটি?",
          "options": [
            "$\\begin{bmatrix} 2 & -5 \\\\ -1 & 3 \\end{bmatrix}$",
            "$\\begin{bmatrix} 2 & 5 \\\\ 1 & 3 \\end{bmatrix}$",
            "$\\begin{bmatrix} 3 & 1 \\\\ 5 & 2 \\end{bmatrix}$",
            "$\\begin{bmatrix} 3 & -1 \\\\ -5 & 2 \\end{bmatrix}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\begin{bmatrix} 2 & -5 \\\\ -1 & 3 \\end{bmatrix}$।",
            "steps": [
              "$|A| = 6 - 5 = 1$, তাই $A^{-1} = \\begin{bmatrix} 2 & -5 \\\\ -1 & 3 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q10",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "JU A 24-25 SET-7"
        },
        {
          "typeId": 30108,
          "prompt": "$A = \\begin{bmatrix} a & b \\\\ c & -d \\end{bmatrix}$ এর অ্যাডজয়েন্ট ম্যাট্রিক্স কোনটি?",
          "options": [
            "$\\begin{bmatrix} d & -c \\\\ -b & -a \\end{bmatrix}$",
            "$\\begin{bmatrix} d & c \\\\ b & a \\end{bmatrix}$",
            "$\\begin{bmatrix} -d & -b \\\\ -c & a \\end{bmatrix}$",
            "$\\begin{bmatrix} -d & b \\\\ c & a \\end{bmatrix}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\begin{bmatrix} -d & -b \\\\ -c & a \\end{bmatrix}$।",
            "steps": [
              "$2 \\times 2$ ম্যাট্রিক্সের প্রধান কর্ণের ভুক্তি অদলবদল ও গৌণ কর্ণের চিহ্ন পরিবর্তন করে $\\operatorname{Adj}(A) = \\begin{bmatrix} -d & -b \\\\ -c & a \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q11",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "JU A 24-25 SET-10"
        },
        {
          "typeId": 30108,
          "prompt": "$A = \\begin{bmatrix} 2 & -1 \\\\ 5 & -3 \\end{bmatrix}$ হলে, $A^{-1} = ?$",
          "options": [
            "$\\begin{bmatrix} 2 & -1 \\\\ 5 & -3 \\end{bmatrix}$",
            "$\\begin{bmatrix} -3 & -1 \\\\ -5 & -2 \\end{bmatrix}$",
            "$\\begin{bmatrix} 3 & -1 \\\\ 5 & -2 \\end{bmatrix}$",
            "$\\begin{bmatrix} 3 & 1 \\\\ -5 & 2 \\end{bmatrix}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\begin{bmatrix} 3 & -1 \\\\ 5 & -2 \\end{bmatrix}$।",
            "steps": [
              "$|A| = -6 + 5 = -1$, তাই $A^{-1} = \\frac{1}{-1}\\begin{bmatrix} -3 & 1 \\\\ -5 & 2 \\end{bmatrix} = \\begin{bmatrix} 3 & -1 \\\\ 5 & -2 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q12",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "JU A 2024-25 Set 13"
        },
        {
          "typeId": 30108,
          "prompt": "$A = \\begin{bmatrix} 2 & 3 \\\\ 1 & 3 \\end{bmatrix}$ এর বিপরীত ম্যাট্রিক্স কোনটি?",
          "options": [
            "$\\frac{1}{3}\\begin{bmatrix} 3 & -3 \\\\ -1 & 2 \\end{bmatrix}$",
            "$\\frac{1}{3}\\begin{bmatrix} 3 & -1 \\\\ -3 & 2 \\end{bmatrix}$",
            "$\\frac{1}{3}\\begin{bmatrix} -3 & 3 \\\\ 1 & -2 \\end{bmatrix}$",
            "$\\frac{1}{3}\\begin{bmatrix} 3 & -1 \\\\ 3 & -2 \\end{bmatrix}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\frac{1}{3}\\begin{bmatrix} 3 & -3 \\\\ -1 & 2 \\end{bmatrix}$।",
            "steps": [
              "$|A| = 6 - 3 = 3$, তাই $A^{-1} = \\frac{1}{3}\\begin{bmatrix} 3 & -3 \\\\ -1 & 2 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q13",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "RU C 22-23 (SHIFT 1)"
        },
        {
          "typeId": 30108,
          "prompt": "$A = \\begin{bmatrix} 2 & 3 \\\\ 5 & 7 \\end{bmatrix}$ ও $B = \\begin{bmatrix} -2 & 1 \\\\ 3 & 5 \\end{bmatrix}$ হলে, $(BA)^{-1} =$ কত?",
          "options": [
            "$\\begin{bmatrix} 44 & -1 \\\\ -31 & 1 \\end{bmatrix}$",
            "$\\frac{1}{13}\\begin{bmatrix} 44 & -1 \\\\ -31 & 1 \\end{bmatrix}$",
            "$\\frac{1}{13}\\begin{bmatrix} -44 & 1 \\\\ 31 & -1 \\end{bmatrix}$",
            "$\\frac{1}{13}\\begin{bmatrix} -31 & 1 \\\\ 44 & -1 \\end{bmatrix}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\frac{1}{13}\\begin{bmatrix} 44 & -1 \\\\ -31 & 1 \\end{bmatrix}$।",
            "steps": [
              "$BA = \\begin{bmatrix} -4+5 & -6+7 \\\\ 6+25 & 9+35 \\end{bmatrix} = \\begin{bmatrix} 1 & 1 \\\\ 31 & 44 \\end{bmatrix}$। তাহলে $|BA| = 44 - 31 = 13$ এবং $(BA)^{-1} = \\frac{1}{13}\\begin{bmatrix} 44 & -1 \\\\ -31 & 1 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q14",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 30108,
          "prompt": "$i$ একটি কাল্পনিক সংখ্যা হলে, $\\begin{bmatrix} i & i \\\\ 2i & i \\end{bmatrix}$ এর বিপরীত ম্যাট্রিক্স কোনটি?",
          "options": [
            "$\\begin{bmatrix} i & -i \\\\ 2i & -i \\end{bmatrix}$",
            "$\\begin{bmatrix} -i & 2i \\\\ i & -i \\end{bmatrix}$",
            "$\\begin{bmatrix} i & 2i \\\\ i & i \\end{bmatrix}$",
            "$\\begin{bmatrix} i & -i \\\\ -2i & i \\end{bmatrix}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\begin{bmatrix} i & -i \\\\ -2i & i \\end{bmatrix}$।",
            "steps": [
              "$|A| = i^2 - 2i^2 = -i^2 = 1$, তাই $A^{-1} = \\frac{1}{1}\\begin{bmatrix} i & -i \\\\ -2i & i \\end{bmatrix} = \\begin{bmatrix} i & -i \\\\ -2i & i \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q15",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "JU A 23-24 SET-P"
        },
        {
          "typeId": 30108,
          "prompt": "যদি $A = \\begin{bmatrix} 2 & -3 \\\\ 4 & -1 \\end{bmatrix}$ হয়, তবে $A^{-1}$ কোনটি?",
          "options": [
            "$\\begin{bmatrix} -1 & -3 \\\\ -4 & 2 \\end{bmatrix}$",
            "$\\begin{bmatrix} 3 & -1 \\\\ 2 & -4 \\end{bmatrix}$",
            "$\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$",
            "$\\frac{1}{10}\\begin{bmatrix} -1 & 3 \\\\ -4 & 2 \\end{bmatrix}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\frac{1}{10}\\begin{bmatrix} -1 & 3 \\\\ -4 & 2 \\end{bmatrix}$।",
            "steps": [
              "$|A| = -2 - (-12) = 10$, তাই $A^{-1} = \\frac{1}{10}\\begin{bmatrix} -1 & 3 \\\\ -4 & 2 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q16",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "CU A 17-18"
        },
        {
          "typeId": 30108,
          "prompt": "$A = \\begin{bmatrix} 8 & -5 \\\\ -6 & 4 \\end{bmatrix}$ হলে $A^{-1} =$ কত?",
          "options": [
            "$-\\frac{1}{2}\\begin{bmatrix} 4 & 5 \\\\ 6 & 8 \\end{bmatrix}$",
            "$\\frac{1}{2}\\begin{bmatrix} 8 & 5 \\\\ 6 & 4 \\end{bmatrix}$",
            "$\\frac{1}{2}\\begin{bmatrix} 4 & 5 \\\\ 6 & 8 \\end{bmatrix}$",
            "$\\frac{1}{2}\\begin{bmatrix} 4 & -6 \\\\ -5 & 8 \\end{bmatrix}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\frac{1}{2}\\begin{bmatrix} 4 & 5 \\\\ 6 & 8 \\end{bmatrix}$।",
            "steps": [
              "$|A| = 32 - 30 = 2$, তাই $A^{-1} = \\frac{1}{2}\\begin{bmatrix} 4 & 5 \\\\ 6 & 8 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q17",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "JU A 23-24 SET-L"
        },
        {
          "typeId": 30108,
          "prompt": "$j^2 = -1$ হলে, $\\begin{bmatrix} j & j \\\\ 2j & j \\end{bmatrix}$ এর বিপরীত ম্যাট্রিক্স কোনটি?",
          "options": [
            "$\\begin{bmatrix} j & -j \\\\ 2j & -j \\end{bmatrix}$",
            "$\\begin{bmatrix} -j & 2j \\\\ j & -j \\end{bmatrix}$",
            "$\\begin{bmatrix} j & 2j \\\\ j & j \\end{bmatrix}$",
            "$\\begin{bmatrix} j & -j \\\\ -2j & j \\end{bmatrix}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\begin{bmatrix} j & -j \\\\ -2j & j \\end{bmatrix}$।",
            "steps": [
              "$|A| = j^2 - 2j^2 = -j^2 = 1$, তাই $A^{-1} = \\begin{bmatrix} j & -j \\\\ -2j & j \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q18",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "RU C 21-22 (SET 2)"
        },
        {
          "typeId": 30108,
          "prompt": "যদি $A = \\begin{bmatrix} 2x & 0 \\\\ x & x \\end{bmatrix}, A^{-1} = \\begin{bmatrix} 1 & 0 \\\\ -1 & 2 \\end{bmatrix}$ হয় তাহলে $x$ এর মান কত?",
          "options": [
            "2",
            "$-\\frac{1}{2}$",
            "1",
            "$\\frac{1}{2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\frac{1}{2}$।",
            "steps": [
              "$A \\cdot A^{-1} = \\begin{bmatrix} 2x & 0 \\\\ 0 & 2x \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} \\Rightarrow 2x = 1 \\Rightarrow x = \\frac{1}{2}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q19",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "RU C 20-21 (SET 1)"
        },
        {
          "typeId": 30108,
          "prompt": "যদি $A=\\begin{bmatrix} 1 & 4 \\\\ 2 & -6 \\end{bmatrix}$ হয়, তবে $A^{-1}$ এর মান কোনটি?",
          "options": [
            "$\\frac{1}{14}\\begin{bmatrix} 6 & 4 \\\\ -2 & 1 \\end{bmatrix}$",
            "$\\frac{1}{14}\\begin{bmatrix} -6 & -4 \\\\ 2 & 1 \\end{bmatrix}$",
            "$\\frac{1}{14}\\begin{bmatrix} 6 & 4 \\\\ 2 & -1 \\end{bmatrix}$",
            "$\\frac{1}{14}\\begin{bmatrix} 6 & 4 \\\\ -2 & -1 \\end{bmatrix}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\frac{1}{14}\\begin{bmatrix} 6 & 4 \\\\ 2 & -1 \\end{bmatrix}$।",
            "steps": [
              "$|A| = -6 - 8 = -14$, তাই $A^{-1} = \\frac{1}{-14}\\begin{bmatrix} -6 & -4 \\\\ -2 & 1 \\end{bmatrix} = \\frac{1}{14}\\begin{bmatrix} 6 & 4 \\\\ 2 & -1 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q20",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "JU A 22-23 SET-P"
        },
        {
          "typeId": 30108,
          "prompt": "$\\begin{vmatrix} 2 & -1 & 5 \\\\ 4 & 3 & -2 \\\\ 1 & 0 & 6 \\end{vmatrix}$ নির্ণায়কটির \"0\" এর সহগুণক কোনটি?",
          "options": [
            "18",
            "-24",
            "16",
            "24"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "24।",
            "steps": [
              "'0' এর অবস্থান $(3, 2)$, তাই সহগুণক $= (-1)^{3+2}\\begin{vmatrix} 2 & 5 \\\\ 4 & -2 \\end{vmatrix} = -(-4 - 20) = 24$। (শুদ্ধি নোট: সহগুণক সংক্রান্ত প্রশ্ন হওয়ায় এটি টাইপ ২-এর সাথে বেশি সামঞ্জস্যপূর্ণ।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q21",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "JU A 22-23 SET-P"
        },
        {
          "typeId": 30108,
          "prompt": "$A = \\begin{bmatrix} 2 & 1 \\\\ 4 & 3 \\end{bmatrix}$ হলে $A^{-1} = ?$",
          "options": [
            "$\\frac{1}{2}\\begin{bmatrix} 3 & 1 \\\\ -4 & 2 \\end{bmatrix}$",
            "$\\frac{1}{2}\\begin{bmatrix} 2 & -1 \\\\ -4 & 3 \\end{bmatrix}$",
            "$\\frac{1}{2}\\begin{bmatrix} 3 & -1 \\\\ -4 & 2 \\end{bmatrix}$",
            "$\\begin{bmatrix} 3 & -1 \\\\ -4 & 2 \\end{bmatrix}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\frac{1}{2}\\begin{bmatrix} 3 & -1 \\\\ -4 & 2 \\end{bmatrix}$।",
            "steps": [
              "$|A| = 6 - 4 = 2$, তাই $A^{-1} = \\frac{1}{2}\\begin{bmatrix} 3 & -1 \\\\ -4 & 2 \\end{bmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q22",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "RU C 20-21 (SET 2)"
        },
        {
          "typeId": 30108,
          "prompt": "$\\begin{pmatrix} \\cos\\theta & \\sin\\theta \\\\ -\\sin\\theta & \\cos\\theta \\end{pmatrix}$ এর বিপরীত ম্যাট্রিক্স-",
          "options": [
            "$\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ -\\sin\\theta & \\cos\\theta \\end{pmatrix}$",
            "$\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & -\\cos\\theta \\end{pmatrix}$",
            "$\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$",
            "$\\begin{pmatrix} \\cos\\theta & \\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "$\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$।",
            "steps": [
              "$|R| = \\cos^2\\theta + \\sin^2\\theta = 1$, তাই $R^{-1} = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q23",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "DU A 13-14"
        },
        {
          "typeId": 30108,
          "prompt": "যদি $A = \\begin{bmatrix} -1 & -3 \\\\ 4 & 2 \\end{bmatrix}$ হয় তাহলে $|\\operatorname{adj}(A)|$ কত হবে?",
          "options": [
            "10",
            "1000",
            "100",
            "110"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "10।",
            "steps": [
              "$\\operatorname{adj}(A) = \\begin{bmatrix} 2 & 3 \\\\ -4 & -1 \\end{bmatrix} \\Rightarrow |\\operatorname{adj}(A)| = -2 + 12 = 10$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q24",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "AHC 23, JU A 18-19 SET A"
        },
        {
          "typeId": 30108,
          "prompt": "$\\begin{bmatrix} 3 & 4 \\\\ 2 & 1 \\end{bmatrix}$ এর ইনভার্স কোনটি?",
          "options": [
            "$\\begin{bmatrix} 2 & 1 \\\\ 3 & 4 \\end{bmatrix}$",
            "$\\begin{bmatrix} 3 & 2 \\\\ 4 & 1 \\end{bmatrix}$",
            "$\\begin{bmatrix} 3 & -2 \\\\ -4 & 1 \\end{bmatrix}$",
            "None"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিপরীত ম্যাট্রিক্স",
            "whyThisValue": "None।",
            "steps": [
              "$|A| = 3 - 8 = -5$, তাই $A^{-1} = -\\frac{1}{5}\\begin{bmatrix} 1 & -4 \\\\ -2 & 3 \\end{bmatrix}$, যা ক, খ, গ কোনো অপশনেই নেই; তাই উত্তর None।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t8:q25",
          "formulaIndex": 0,
          "formulaLabel": "বিপরীত ম্যাট্রিক্স",
          "sourceTag": "RU H 12-13"
        }
      ]
    },
    {
      "typeNumber": 9,
      "typeKey": "ch01-matrix:t9",
      "title": "ক্রেমারের নিয়ম",
      "questions": [
        {
          "typeId": 30109,
          "prompt": "$A=\\begin{pmatrix} 2 & 3 \\\\ 4 & 0 \\end{pmatrix}, B=\\begin{pmatrix} 8 \\\\ 4 \\end{pmatrix}, X=\\begin{pmatrix} x \\\\ y \\end{pmatrix}, AX=B$ হলে $(x,y)=$ কত?",
          "options": [
            "(2, 0)",
            "(0, 2)",
            "(2, 2)",
            "(1, 2)"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্রেমারের নিয়ম",
            "whyThisValue": "(1, 2)।",
            "steps": [
              "$4x=4 \\Rightarrow x=1$, $2(1)+3y=8 \\Rightarrow y=2$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t9:q1",
          "formulaIndex": 0,
          "formulaLabel": "ক্রেমারের নিয়ম",
          "sourceTag": "JU 25-26 (A Unit-Set M)"
        },
        {
          "typeId": 30109,
          "prompt": "$k$ এর কোন মানের জন্য $x-y=3, 2x-2y=k$ সমীকরণ জোটের অসংখ্য সমাধান বিদ্যমান?",
          "options": [
            "$-\\infty < k < \\infty$",
            "$k \\neq 6$",
            "$k = \\frac{3}{2}$",
            "$k = 6$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্রেমারের নিয়ম",
            "whyThisValue": "$k = 6$।",
            "steps": [
              "$\\frac{1}{2} = \\frac{-1}{-2} = \\frac{3}{k} \\Rightarrow k = 6$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t9:q2",
          "formulaIndex": 0,
          "formulaLabel": "ক্রেমারের নিয়ম",
          "sourceTag": "JU 25-26 (A Unit-Set M)"
        },
        {
          "typeId": 30109,
          "prompt": "$x+2y-z=5, 3x-y+3z=7, 2x+3y+z=11$ হলে $x,y,z$ এর মান কত?",
          "options": [
            "-4, 8, 2",
            "14, 12, 4",
            "2, 2, 1",
            "0, -4, 4"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্রেমারের নিয়ম",
            "whyThisValue": "2, 2, 1।",
            "steps": [
              "$D=-15, D_x=-30, D_y=-30, D_z=-15 \\Rightarrow (x,y,z)=(2,2,1)$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t9:q3",
          "formulaIndex": 0,
          "formulaLabel": "ক্রেমারের নিয়ম",
          "sourceTag": "MB 21, JCC 24, DU A 02-03, JU A 14-15 SET 3, RU C 14-15, CU A 20-21, COU A 18-19, অসীম স্যার, কেতাব স্যার"
        },
        {
          "typeId": 30109,
          "prompt": "যদি $A\\begin{bmatrix} 4 & 2 \\\\ 3 & 5 \\end{bmatrix}; B=\\begin{bmatrix} 6 \\\\ 1 \\end{bmatrix}; X=\\begin{bmatrix} x \\\\ y \\end{bmatrix}$ এবং $AX=B$ হয়, তাহলে ক্রেমারের সূত্র মতে $x$ ও $y$ এর মান কত?",
          "options": [
            "2, -1",
            "3, -1",
            "-1, 3",
            "-1, 1"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্রেমারের নিয়ম",
            "whyThisValue": "2, -1।",
            "steps": [
              "$\\Delta=14, \\Delta_x=28, \\Delta_y=-14 \\Rightarrow x=2, y=-1$। (শুদ্ধি নোট: মূল প্রশ্নে $A$-এর পর $=$ চিহ্ন বাদ পড়েছে।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t9:q4",
          "formulaIndex": 0,
          "formulaLabel": "ক্রেমারের নিয়ম",
          "sourceTag": "RB 17, GST A 23-24, কেতাব স্যার"
        },
        {
          "typeId": 30109,
          "prompt": "$2x+y+1=0$ ও $x-y+2=0$ হলে ক্রেমারের সাহায্যে $\\Delta x$ এর মান কোনটি?",
          "options": [
            "-1",
            "1",
            "3",
            "9"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্রেমারের নিয়ম",
            "whyThisValue": "3।",
            "steps": [
              "$2x+y=-1, x-y=-2$; $\\Delta_x = \\begin{vmatrix} -1 & 1 \\\\ -2 & -1 \\end{vmatrix} = 1 + 2 = 3$। (শুদ্ধি নোট: মূল উৎসের ব্যাখ্যায় $\\Delta_x$-এর নির্ণায়কটি ট্রান্সপোজ আকারে লেখা হয়েছিল; তবে মান একই ($3$)।)"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t9:q5",
          "formulaIndex": 0,
          "formulaLabel": "ক্রেমারের নিয়ম",
          "sourceTag": "BUP FST 21-22"
        },
        {
          "typeId": 30109,
          "prompt": "$A=\\begin{bmatrix} 3 & 1 \\\\ 2 & 0 \\end{bmatrix}, B=\\begin{bmatrix} 6 \\\\ 4 \\end{bmatrix}, X=\\begin{bmatrix} x \\\\ y \\end{bmatrix}$ এবং $AX=B$ হলে $(x,y)=$ কত?",
          "options": [
            "(2, 0)",
            "(2, 2)",
            "(2, 4)",
            "(4, -3)"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্রেমারের নিয়ম",
            "whyThisValue": "(2, 0)।",
            "steps": [
              "$2x=4 \\Rightarrow x=2$, $3(2)+y=6 \\Rightarrow y=0$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t9:q6",
          "formulaIndex": 0,
          "formulaLabel": "ক্রেমারের নিয়ম",
          "sourceTag": "BMARPC 24, RB 17, JU A 23-24 SET-N"
        },
        {
          "typeId": 30109,
          "prompt": "$k$ এর কোন মানের জন্য $x-y=3$ এবং $2x-2y=k$ সমীকরণদ্বয়ের অসংখ্য সমাধান বিদ্যমান?",
          "options": [
            "$-\\infty < K < \\infty$",
            "$k \\neq 6$",
            "$k=\\frac{3}{2}$",
            "$k=6$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্রেমারের নিয়ম",
            "whyThisValue": "$k=6$।",
            "steps": [
              "$\\frac{1}{2} = \\frac{-1}{-2} = \\frac{3}{k} \\Rightarrow k=6$।"
            ]
          },
          "signature": "fullmd:math:ch01-matrix:t9:q7",
          "formulaIndex": 0,
          "formulaLabel": "ক্রেমারের নিয়ম",
          "sourceTag": "JU A 23-24 SET-M"
        }
      ]
    }
  ]
};
