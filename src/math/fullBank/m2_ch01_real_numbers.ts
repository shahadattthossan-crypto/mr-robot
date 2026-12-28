import type { FullBankChapterData } from '../../physics/fullBank/types';

export const FULL_BANK_M2_CH01_REAL_NUMBERS: FullBankChapterData = {
  "subject": "math",
  "paper": 2,
  "chapterNumber": 1,
  "chapterId": "math-p2-ch01-real-numbers",
  "chapterNameBn": "বাস্তব সংখ্যা ও অসমতা",
  "sourceKind": "full-md",
  "totalMcqCount": 55,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "math-p2-ch01-real-numbers:t1",
      "mappedTypeId": 40101,
      "title": "ঊর্ধ্বসীমা ও নিম্নসীমা সংক্রান্ত",
      "questions": [
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t1:q1",
          "typeId": 40101,
          "formulaIndex": 0,
          "formulaLabel": "ঊর্ধ্বসীমা ও নিম্নসীমা সংক্রান্ত",
          "prompt": "বাস্তব সংখ্যার উপসেট {x: 5x² - 16x +3≤0 } এর লঘিষ্ঠ ঊর্ধ্বসীমা কোনটি?",
          "options": [
            "-5",
            "-3",
            "3",
            "8"
          ],
          "correctIndex": 2,
          "sourceTag": "BUTEX 12-13",
          "explanation": {
            "formulaUsed": "ঊর্ধ্বসীমা ও নিম্নসীমা সংক্রান্ত",
            "whyThisValue": "3।",
            "steps": [
              "প্রদত্ত অসমতা: $5 x^{2}-16 x+3 \\leq 0$ দ্বিঘাত সমীকরণের মূল নির্ণয় $5 x^{2}-16 x+3=0 \\Rightarrow x=\\frac{16 \\pm \\sqrt{(-16)^{2}-4 \\cdot 5 \\cdot 3}}{2 \\cdot 5}=\\frac{16 \\pm \\sqrt{256-60}}{10}=\\frac{16 \\pm \\sqrt{196}}{10}=\\frac{16 \\pm 14}{10} \\Rightarrow x=\\frac{30}{10}=3$ এবং $x=\\frac{2}{10}=\\frac{1}{5}$ অসমতার সমাধান সেট নির্ণয় যেহেতু $5>0$, পরাবৃত্ত নিম্নমুখী। সুতরাং অসমতা সিদ্ধ হবে দুই মূলের মধ্যে: $\\frac{1}{5} \\leq x \\leq 3$ লঘিষ্ঠ ঊর্ধ্বসীমা নির্ণয় সমাধান সেটের সর্বোচ্চ মান 3, যা-ই এর লঘিষ্ঠ ঊর্ধ্বসীমা। (শুদ্ধি নোট: ব্যাখ্যায় \"পরাবৃত্ত নিম্নমুখী\" লেখা হয়েছে; কিন্তু $x^2$-এর সহগ $5 > 0$ হওয়ায় $y = 5x^2 - 16x + 3$ পরাবৃত্তটি ঊর্ধ্বমুখী (upward opening), আর ঊর্ধ্বমুখী পরাবৃত্ত বলেই $5x^2 - 16x + 3 \\le 0$ অসমতাটি দুই মূল $\\frac{1}{5}$ ও $3$-এর মধ্যবর্তী ব্যবধিতে সিদ্ধ হয়। উত্তর গ) 3 সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t1:q2",
          "typeId": 40101,
          "formulaIndex": 0,
          "formulaLabel": "ঊর্ধ্বসীমা ও নিম্নসীমা সংক্রান্ত",
          "prompt": "ধনাত্মক বাস্তব সংখ্যা a<b এর জন্য নিচের কোনটি সত্য?",
          "options": [
            "$\\frac{1}{a} < \\frac{1}{b}$",
            "$\\frac{1}{a} > \\frac{1}{b}$",
            "$\\frac{1}{a} = \\frac{1}{b}$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "sourceTag": "PUST A 17-18",
          "explanation": {
            "formulaUsed": "ঊর্ধ্বসীমা ও নিম্নসীমা সংক্রান্ত",
            "whyThisValue": "$\\frac{1}{a} > \\frac{1}{b}$।",
            "steps": [
              "সঠিক উত্তর: (B) $\\frac{1}{a} > \\frac{1}{b}$ প্রদত্ত শর্তানুসারে, $a$ এবং $b$ দুটি ধনাত্মক বাস্তব সংখ্যা এবং $a < b$। উভয় পক্ষকে $a$ দ্বারা ভাগ করলে পাই, $1 < \\frac{b}{a}$। পুনরায়, উভয় পক্ষকে $b$ দ্বারা ভাগ করলে পাই, $\\frac{1}{b} < \\frac{1}{a}$। অর্থাৎ, $\\frac{1}{a} > \\frac{1}{b}$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t1:q3",
          "typeId": 40101,
          "formulaIndex": 0,
          "formulaLabel": "ঊর্ধ্বসীমা ও নিম্নসীমা সংক্রান্ত",
          "prompt": "$S=\\{x \\in R: x \\leq 1\\}$ হলে $S$ এর লঘিষ্ঠ উর্ধ্বসীমা কোনটি?",
          "options": [
            "1",
            "0",
            "-1",
            "1/2"
          ],
          "correctIndex": 0,
          "sourceTag": "BUP FST 17-18, অসীম স্যার",
          "explanation": {
            "formulaUsed": "ঊর্ধ্বসীমা ও নিম্নসীমা সংক্রান্ত",
            "whyThisValue": "1।",
            "steps": [
              "$S=\\{1,0,-1,-2, \\cdots\\}$; যেহেতু, x এর 1 থেকে ছোট বা 1 এর সমান। সর্বোচ্চ মান 1. (শুদ্ধি নোট: ব্যাখ্যায় কেবল পূর্ণসংখ্যা $S = \\{1, 0, -1, -2, \\cdots\\}$ দেখানো হয়েছে; প্রশ্নে $x \\in \\mathbb{R}$ হওয়ায় সঠিক সেট হবে $(-\\infty, 1]$। তবে লঘিষ্ঠ ঊর্ধ্বসীমা ক) 1 সঠিক।)"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "math-p2-ch01-real-numbers:t2",
      "mappedTypeId": 40102,
      "title": "বাস্তব সংখ্যার স্বীকার্য",
      "questions": [
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t2:q1",
          "typeId": 40102,
          "formulaIndex": 0,
          "formulaLabel": "বাস্তব সংখ্যার স্বীকার্য",
          "prompt": "$M=\\left\\{x: x^{2}-5 x+6=0\\right\\}$ এবং $N=\\left\\{x: x^{2}-11 x+24=0\\right\\}$ হলে $M \\cap N$ এবং M-N এর মান যথাক্রমে-",
          "options": [
            "{3} এবং {3}",
            "{1} এবং {2}",
            "{2} এবং {1}",
            "{3} এবং {2}"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 21-22, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "বাস্তব সংখ্যার স্বীকার্য",
            "whyThisValue": "{3} এবং {2}।",
            "steps": [
              "$\\begin{array}{l} M=\\left\\{x: x^{2}-5 x+6=0\\right\\} \\\\ \\quad \\quad=\\{x:(x-2)(x-3)=0\\}=\\{2,3\\} \\\\ N=\\left\\{x: x^{2}-11 x+24=0\\right\\}=\\{x:(x-3)(x-8)=0\\}=\\{3,8\\} \\\\ \\therefore M \\cap N=\\{2,3\\} \\cap{3,8}={3} \\\\ M-N=\\{2,3\\}-\\{3,8\\}={2}\\end{array}$ Answer :ঘ"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t2:q2",
          "typeId": 40102,
          "formulaIndex": 0,
          "formulaLabel": "বাস্তব সংখ্যার স্বীকার্য",
          "prompt": "P = {(x,y): 0 < x < 2,0 ≤ y ≤ 2} এবং Q = {(x, y): 1 < x < 3,1 ≤ y ≤ 3} হলে PnQ =?",
          "options": [
            "{(x,y):0≤x,y≤3}",
            "{(x, y): 1 < x < 3,1 ≤ y ≤ 3}",
            "{(x,y): 1 < x < 2,1 ≤ y ≤ 2}",
            "{(x, y): 1 < x, y ≤ 2}"
          ],
          "correctIndex": 2,
          "sourceTag": "GST A 21-22",
          "explanation": {
            "formulaUsed": "বাস্তব সংখ্যার স্বীকার্য",
            "whyThisValue": "{(x,y): 1 < x < 2,1 ≤ y ≤ 2}।",
            "steps": [
              "P ∩ Q তে, x এর সীমা: $0 < x < 2 \\cap 1 < x < 3 \\Rightarrow 1 < x < 2$ y এর সীমা: $0 \\leq y \\leq 2 \\cap 1 \\leq y \\leq 3 \\Rightarrow 1 \\leq y \\leq 2$ $\\therefore P \\cap Q = \\{(x, y): 1 < x < 2, 1 \\leq y \\leq 2\\}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t2:q3",
          "typeId": 40102,
          "formulaIndex": 0,
          "formulaLabel": "বাস্তব সংখ্যার স্বীকার্য",
          "prompt": "A ও B দুটি অশূন্য সেট হলে (A-B) ∩ B এর মান হবে-",
          "options": [
            "(A-B)",
            "B",
            "Φ",
            "{Φ}"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 18-19",
          "explanation": {
            "formulaUsed": "বাস্তব সংখ্যার স্বীকার্য",
            "whyThisValue": "Φ।",
            "steps": [
              "(A - B) সেটটিতে B সেটের কোন উপাদান নেই। তাই তারা পরস্পর নিশ্ছেদ। সুতরাং, $(\\mathrm{A}-\\mathrm{B}) \\cap \\mathrm{B}=\\phi$"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t2:q4",
          "typeId": 40102,
          "formulaIndex": 0,
          "formulaLabel": "বাস্তব সংখ্যার স্বীকার্য",
          "prompt": "x একটি পূর্ণ সংখ্যা হলে এবং $A = {x \\in \\mathbb{Z} \\mid 0 < x < 10}$, $B = {x \\in \\mathbb{Z} \\mid 3x + 1 < 20}$ এবং $C = {x \\in \\mathbb{Z} \\mid x^2 > 31}$ হলে , A∩B∩C হচ্ছে-",
          "options": [
            "{7}",
            "Φ",
            "{6}",
            "0"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 17-18, অসীম স্যার",
          "explanation": {
            "formulaUsed": "বাস্তব সংখ্যার স্বীকার্য",
            "whyThisValue": "{6}।",
            "steps": [
              "1. $A = {x \\in \\mathbb{Z} \\mid 0 < x < 10} = \\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}$. 2. $B = {x \\in \\mathbb{Z} \\mid 3x + 1 < 20} \\Rightarrow 3x < 19 \\Rightarrow x < \\frac{19}{3} \\approx 6.33 \\Rightarrow$ পূর্ণসংখ্যায় $x \\leq 6$. 3. $C = {x \\in \\mathbb{Z} \\mid x^2 > 31} \\Rightarrow |x| > \\sqrt{31} \\approx 5.57 \\Rightarrow x \\leq -6$ বা $x \\geq 6$. 4. প্রথমে $A \\cap B = \\{1, 2, 3, 4, 5, 6\\}$. এখন এটাকে $C$-এর সাথে ছেদ: উপরের সেট $x^2 > 31$ কেবল $x = 6$ পূরণ করে (কারণ $6^2 = 36 > 31$, কিন্তু $5^2 = 25$ নয়)। সুতরাং $A \\cap B \\cap C = {6}$."
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t2:q5",
          "typeId": 40102,
          "formulaIndex": 0,
          "formulaLabel": "বাস্তব সংখ্যার স্বীকার্য",
          "prompt": "$\\frac{3x-1}{(x+1)(x^2+1)}=\\frac{A}{x+1}+\\frac{Bx+1}{x^2+1}$ অভেদে $(A,B)$ এর মান হবে-",
          "options": [
            "$(-2,-2)$",
            "$(-2,2)$",
            "$(2,-2)$",
            "$(2,2)$"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 16-17, অসীম স্যার",
          "explanation": {
            "formulaUsed": "বাস্তব সংখ্যার স্বীকার্য",
            "whyThisValue": "$(-2,2)$।",
            "steps": [
              "$\\frac{3x-1}{(x+1)(x^2+1)}=\\frac{A}{x+1}+\\frac{Bx+1}{x^2+1}$\\Rightarrow 3x-1=A(x^2+1)+(Bx+1)(x+1)$x=-1$ ধরে পাই, $-3-1=2A\\ \\Rightarrow A=-2$ $x^2$ এর সহক সমীকৃত করে পাই, $0=A+B \\Rightarrow B=-A=2$ $\\therefore(A,B)=(-2,2)$ (শুদ্ধি নোট: এই প্রশ্নটি \"বাস্তব সংখ্যার স্বীকার্য\" টাইপের নয়; এটি মূলত আংশিক ভগ্নাংশ (Partial Fraction) সংক্রান্ত অফ-চ্যাপ্টার প্রশ্ন। তবে প্রদত্ত উত্তর খ) $(-2, 2)$ গাণিতিকভাবে সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t2:q6",
          "typeId": 40102,
          "formulaIndex": 0,
          "formulaLabel": "বাস্তব সংখ্যার স্বীকার্য",
          "prompt": "$X$ এবং $Y$ দুটি সান্ত সেট হলে $(X \\cup Y)^{\\prime}=$ কত ?",
          "options": [
            "$(\\mathrm{X} \\cap Y)^{\\prime}$",
            "$\\left(\\mathrm{X} \\cap Y^{\\prime}\\right)^{\\prime}$",
            "$\\mathrm{X}^{\\prime} \\cup Y^{\\prime}$",
            "$X^{\\prime} \\cap Y^{\\prime}$"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 12-13",
          "explanation": {
            "formulaUsed": "বাস্তব সংখ্যার স্বীকার্য",
            "whyThisValue": "$X^{\\prime} \\cap Y^{\\prime}$।",
            "steps": [
              "সুত্রঃ $\\begin{array}{l}(A-B) \\cap B=\\varphi \\\\ (A \\cup B)^{\\prime}=A^{\\prime} \\cap B^{\\prime} \\\\ (A \\cap B)^{\\prime}=A^{\\prime} \\cup B^{\\prime}\\end{array}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t2:q7",
          "typeId": 40102,
          "formulaIndex": 0,
          "formulaLabel": "বাস্তব সংখ্যার স্বীকার্য",
          "prompt": "যদি $ab=\\frac{ab}{a+b}$ দ্বারা $a$ এবং $b$ বাস্তব সংখ্যার মধ্যে সম্পর্ক * দ্বারা সংজ্ঞায়িত করা হয়, তবে $102=?$",
          "options": [
            "$\\frac{5}{3}$",
            "$\\frac{5}{2}$",
            "$5$",
            "$2$"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 14-15",
          "explanation": {
            "formulaUsed": "বাস্তব সংখ্যার স্বীকার্য",
            "whyThisValue": "$\\frac{5}{3}$।",
            "steps": [
              "$ab=\\frac{ab}{a+b}$ $\\therefore 102=\\frac{10\\times2}{10+2}=\\frac{20}{12}=\\frac{5}{3}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t2:q8",
          "typeId": 40102,
          "formulaIndex": 0,
          "formulaLabel": "বাস্তব সংখ্যার স্বীকার্য",
          "prompt": "X',X এর পূরক সেট হলে $X \\cap X^{\\prime}$ এর মান কত?",
          "options": [
            "$\\cup$",
            "$\\phi$",
            "X",
            "X'"
          ],
          "correctIndex": 1,
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "explanation": {
            "formulaUsed": "বাস্তব সংখ্যার স্বীকার্য",
            "whyThisValue": "$\\phi$।",
            "steps": [
              "পূরক বিধি: i) $x \\cap x^{\\prime}=\\phi$ iii) $\\left(\\mathrm{A}^{\\prime}\\right)^{\\prime}=\\mathrm{A}$ ii) $\\mathrm{x} \\cup \\mathrm{x}^{\\prime}=\\mathrm{U}$ iv) $\\mathrm{U}^{\\prime}=\\phi, \\phi^{\\prime}=\\mathrm{U}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t2:q9",
          "typeId": 40102,
          "formulaIndex": 0,
          "formulaLabel": "বাস্তব সংখ্যার স্বীকার্য",
          "prompt": "x এর যে সকল মান x^3> 1 শর্তটি সিদ্ধ করে তা হচ্ছে-",
          "options": [
            "(−∞,∞)",
            "(−∞,0)",
            "(0,∞)",
            "[1,∞)"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 10-11",
          "explanation": {
            "formulaUsed": "বাস্তব সংখ্যার স্বীকার্য",
            "whyThisValue": "[1,∞)।",
            "steps": [
              "{}$\\rightarrow$ বন্ধনীর মধ্যবর্তী নির্দিষ মান []$\\rightarrow$ প্রান্তীয় মান সহ মধ্যবর্তী সকল মান () $\\rightarrow$ প্রাত্তীয় মান বাদে সকল মান (শুদ্ধি নোট: প্রদত্ত অসমতাটি কঠোর অসমতা $x^3 > 1$, অর্থাৎ $x = 1$ এতে অন্তর্ভুক্ত নয় ($1^3 = 1 \\not> 1$)। SymPy যাচাই অনুযায়ী সঠিক সমাধান সেট $(1, \\infty)$ (খোলা ব্যবধি), $[1, \\infty)$ নয়। প্রদত্ত অপশনগুলোর মধ্যে Chorcha ঘ) $[1, \\infty)$ চিহ্নিত করেছে (মুদ্রণত্রুটি হিসেবে বিবেচ্য)।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t2:q10",
          "typeId": 40102,
          "formulaIndex": 0,
          "formulaLabel": "বাস্তব সংখ্যার স্বীকার্য",
          "prompt": "500 জন লোকের একটি দলের 375 জন ইংরেজি ও 200 জন বাংলায় কথা বলতে পারে। কতজন লোক উভয় ভাষায় কথা বলতে পারে?",
          "options": [
            "375",
            "500",
            "200",
            "75"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 10-11",
          "explanation": {
            "formulaUsed": "বাস্তব সংখ্যার স্বীকার্য",
            "whyThisValue": "75।",
            "steps": [
              "ধরা যাক, মোট লোকসংখ্যা (N) = ৫০০ জন। ইংরেজি বলতে পারে এমন লোকের সংখ্যা (E) = ৩৭৫ জন। বাংলা বলতে পারে এমন লোকের সংখ্যা (B) = ২০০ জন। আমরা জানি, $N = E + B - (E \\cap B)$, যেখানে $E \\cap B$ হলো উভয় ভাষায় কথা বলতে পারে এমন লোকের সংখ্যা। তাহলে, $500 = 375 + 200 - (E \\cap B)$500 = 575 - (E \\cap B)$E \\cap B = 575 - 500$ $E \\cap B = 75$ সুতরাং, ৭৫ জন লোক উভয় ভাষায় কথা বলতে পারে।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t2:q11",
          "typeId": 40102,
          "formulaIndex": 0,
          "formulaLabel": "বাস্তব সংখ্যার স্বীকার্য",
          "prompt": "একটি ঝুড়িতে আপেল এবং কমলা মিলিয়ে ৩৭টি ফল আছে। প্রতিটি আপেল ১৯ টাকা এবং কমলা ১১ টাকা দরে কেনা হয়েছে। সবগুলো ফল কিনতে যদি ৫৫৯ টাকা খরচ হয় তবে আপেল ও কমলার দামের পার্থক্য কত?",
          "options": [
            "১৬৩",
            "১৯৮",
            "৩৬১",
            "পার্থক্য নেই"
          ],
          "correctIndex": 0,
          "sourceTag": "JU D 12-13 SET 3",
          "explanation": {
            "formulaUsed": "বাস্তব সংখ্যার স্বীকার্য",
            "whyThisValue": "১৬৩।",
            "steps": [
              "আপেলের মূল্য হলো ১৯ টাকা এবং কমলার মূল্য হলো ১১ টাকা। আপেলের সংখ্যা হলো $x$ এবং কমলার সংখ্যা হলো $37 - x$। এখন আমরা দেওয়া খরচ এবং মূল্যের তথ্য ব্যবহার করে একটি সমীকরণ তৈরি করতে পারি: $19x + 11(37 - x) = 559$ এটি সমাধান করে আমরা আপেলের সংখ্যা পেতে পারি: $19x + 407 - 11x = 559$8x = 559 - 407$8x = 152$x = \\frac{152}{8}$x = 19$ অতএব, আপেলের সংখ্যা হলো ১৯ টা এবং কমলার সংখ্যা হলো $37 - 19 = 18$ টা। তাহলে, আপেল এবং কমলার মূল্যের পার্থক্য হবে: আপেলের মূল্য $-$ কমলার মূল্য $= 19 \\times 19 - 18 \\times 11 = 163$ অতএব, আপেল ও কমলার দামের পার্থক্য হলো 163 টাকা।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t2:q12",
          "typeId": 40102,
          "formulaIndex": 0,
          "formulaLabel": "বাস্তব সংখ্যার স্বীকার্য",
          "prompt": "x একটি বাস্তব সংখ্যা এবং x^2>64 হলে, নিচের কোনটি সত্য ?",
          "options": [
            "-8<x<8",
            "$- 8 \\le x \\le 8$",
            "x>8",
            "x>8 অথবা x<-8"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 13-14 SET 3",
          "explanation": {
            "formulaUsed": "বাস্তব সংখ্যার স্বীকার্য",
            "whyThisValue": "x>8 অথবা x<-8।",
            "steps": [
              "যখন একটি বাস্তব সংখ্যা x-এর বর্গ 64-এর চেয়ে বড় হয়, অর্থাৎ $x^2 > 64$, তখন x-এর মান দুটি শর্ত পূরণ করতে পারে: ১. x 8-এর চেয়ে বড় হবে (x > 8), অথবা ২. x -8-এর চেয়ে ছোট হবে (x < -8)। এটি এভাবে বোঝা যায়: $x^2 - 64 > 0$ $(x - 8)(x + 8) > 0$ এই অসমতাটি তখনই সত্য হবে যখন (x - 8) এবং (x + 8) উভয়ই ধনাত্মক হয় অথবা উভয়ই ঋণাত্মক হয়। যদি উভয়ই ধনাত্মক হয়: $(x - 8) > 0 \\implies x > 8$ $(x + 8) > 0 \\implies x > -8$ এই দুটি শর্ত একসাথে পূরণের জন্য, $x > 8$ হতে হবে। যদি উভয়ই ঋণাত্মক হয়: $(x - 8) < 0 \\implies x < 8$ $(x + 8) < 0 \\implies x < -8$ এই দুটি শর্ত একসাথে পূরণের জন্য, $x < -8$ হতে হবে। সুতরাং, $x^2 > 64$ হলে $x > 8$ অথবা $x < -8$ হবে।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t2:q13",
          "typeId": 40102,
          "formulaIndex": 0,
          "formulaLabel": "বাস্তব সংখ্যার স্বীকার্য",
          "prompt": "$\\log_{e} e$ কি ধরনের সংখ্যা?",
          "options": [
            "পূর্ণ",
            "অসংজ্ঞায়িত",
            "ভগ্নাংশ",
            "কোনটি নয়"
          ],
          "correctIndex": 0,
          "sourceTag": "RU F 11-12",
          "explanation": {
            "formulaUsed": "বাস্তব সংখ্যার স্বীকার্য",
            "whyThisValue": "পূর্ণ।",
            "steps": [
              "আমরা জানি, e হলো প্রাকৃতিক লগারিদমের ভিত্তি, যা একটি অপরিমেয় সংখ্যা। $\\log_{e} e$ এর মান হলো 1 কারণ লগারিদমের সংজ্ঞা অনুযায়ী: $\\log_{e} e = 1$ এটি একটি পূর্ণ সংখ্যা।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t2:q14",
          "typeId": 40102,
          "formulaIndex": 0,
          "formulaLabel": "বাস্তব সংখ্যার স্বীকার্য",
          "prompt": "কোনটি অমূলদ সংখ্যা নয় ?",
          "options": [
            "0.101001000100001...",
            "0.101101101101...",
            "$\\sqrt11$",
            "$\\pi$"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 04-05",
          "explanation": {
            "formulaUsed": "বাস্তব সংখ্যার স্বীকার্য",
            "whyThisValue": "0.101101101101...।",
            "steps": [
              "মূলদ সংখ্যা চেনার উপায়: i. যে কোন পূর্ণ সংখ্যা মূলদ সংখ্যা। ii. কোন সংখ্যার দশমিক বিন্দুর পর নির্দিষ্ট সংখ্যক অংক থাকলে তা মূলদ । iii. কোন সংখ্যার দশমিক বিন্দুর পরের অংশকে আবৃত দশমিকে প্রকাশ করা গেলে তা মূলদ । এছাড়া বাকি সকল সংখ্যা অমূলদ ।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t2:q15",
          "typeId": 40102,
          "formulaIndex": 0,
          "formulaLabel": "বাস্তব সংখ্যার স্বীকার্য",
          "prompt": "16^{3/4} এর মান কত?",
          "options": [
            "8",
            "4",
            "2",
            "1"
          ],
          "correctIndex": 0,
          "sourceTag": "RU F 11-12",
          "explanation": {
            "formulaUsed": "বাস্তব সংখ্যার স্বীকার্য",
            "whyThisValue": "8।",
            "steps": [
              "$16^{3 / 4}=2^{4 \\times \\frac{3}{4}}=2^{3}=8$"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "math-p2-ch01-real-numbers:t3",
      "mappedTypeId": 40103,
      "title": "পরমমান বিষয়ক",
      "questions": [
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t3:q1",
          "typeId": 40103,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান বিষয়ক",
          "prompt": "$|5 - 2x| \\le 4$ অসমতাটির সমাধান হবে-",
          "options": [
            "$-1 \\le x \\le 9$",
            "$-\\frac{1}{2} \\le x \\le \\frac{9}{2}$",
            "$\\frac{9}{2} \\ge x \\ge \\frac{1}{2}$",
            "$-\\frac{1}{2} < x < \\frac{9}{2}$"
          ],
          "correctIndex": 2,
          "sourceTag": "GST A 25-26",
          "explanation": {
            "formulaUsed": "পরমমান বিষয়ক",
            "whyThisValue": "$\\frac{9}{2} \\ge x \\ge \\frac{1}{2}$।",
            "steps": [
              "প্রদত্ত অসমতাটি হলো: $|5 - 2x| \\le 4$ আমরা জানি যে, যদি $|u| \\le a$ হয়, যেখানে $a > 0$, তাহলে $-a \\le u \\le a$ হয়। এই ক্ষেত্রে, $u = 5 - 2x$ এবং $a = 4$। সুতরাং, আমরা পাই: $-4 \\le 5 - 2x \\le 4$ এখন আমরা এই অসমতাটিকে দুটি অংশে বিভক্ত করে সমাধান করব। প্রথম অংশ: $-4 \\le 5 - 2x$ উভয় পক্ষ থেকে 5 বিয়োগ করে পাই: $-4 - 5 \\le -2x \\ -9 \\le -2x$ উভয় পক্ষকে $-2$ দ্বারা ভাগ করলে অসমতার দিক পরিবর্তিত হবে: $\\frac{-9}{-2} \\ge \\frac{-2x}{-2} \\ \\frac{9}{2} \\ge x$ দ্বিতীয় অংশ: $5 - 2x \\le 4$ উভয় পক্ষ থেকে 5 বিয়োগ করে পাই: $-2x \\le 4 - 5 \\ -2x \\le -1$ উভয় পক্ষকে $-2$ দ্বারা ভাগ করলে অসমতার দিক পরিবর্তিত হবে: $\\frac{-2x}{-2} \\ge \\frac{-1}{-2} \\ x \\ge \\frac{1}{2}$ সুতরাং, দুটি অসমতাকে একত্রিত করে আমরা পাই: $\\frac{1}{2} \\le x \\le \\frac{9}{2}$ এটিকে অন্যভাবেও লেখা যায়: $\\frac{9}{2} \\ge x \\ge \\frac{1}{2}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t3:q2",
          "typeId": 40103,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান বিষয়ক",
          "prompt": "নিচের কোনটি $|2 x+5|<1$ অসমতাটির সমাধান সেট?",
          "options": [
            "$-3 \\leq x<-2$",
            "- 3 < x < - 2",
            "$-3 < x\\leq-2$",
            "$-3 \\leq x\\leq-2$"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU B Unit 24-25",
          "explanation": {
            "formulaUsed": "পরমমান বিষয়ক",
            "whyThisValue": "- 3 < x < - 2।",
            "steps": [
              "দেওয়া আছে অসমতাটি হলো: |2x + 5| < 1 আমরা জানি, |f(x)| < a হলে, -a < f(x) < a হয়। সুতরাং, অসমতাটিকে লেখা যায়: -1 < 2x + 5 < 1 এখন, এই অসমতাটিকে দুটি অংশে ভাগ করে সমাধান করা যাক: প্রথম অংশ: -1 < 2x + 5 -1 - 5 < 2x -6 < 2x -3 < x দ্বিতীয় অংশ: 2x + 5 < 1 2x < 1 - 5 2x < -4 x < -2 এখন, উভয় অংশের সমাধান একত্রিত করলে পাই: -3 < x < -2 সুতরাং, অসমতাটির সমাধান সেট হলো -3 < x < -2।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t3:q3",
          "typeId": 40103,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান বিষয়ক",
          "prompt": "1< |x + 1|< 3 অসমতার সমাধান সেট কোনটি?",
          "options": [
            "[-4,-2) U (0,2]",
            "(-4, -2) U (0,2]",
            "(-4,-2) U (0,2)",
            "(-4,-2] U [0,2)"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 25-26 (Shift-2)",
          "explanation": {
            "formulaUsed": "পরমমান বিষয়ক",
            "whyThisValue": "(-4,-2) U (0,2)।",
            "steps": [
              "সমাধানটি দুটি ভাগে ভাগ করা যেতে পারে: $1 < |x + 1|$ এবং $|x + 1| < 3$। প্রথম অংশ: $1 < |x + 1|$ এর অর্থ হলো $x + 1 < -1$ অথবা $x + 1 > 1$। যদি $x + 1 < -1$ হয়, তবে $x < -2$। যদি $x + 1 > 1$ হয়, তবে $x > 0$। সুতরাং, প্রথম অংশের সমাধান সেট হলো $(-\\infty, -2) \\cup (0, \\infty)$। দ্বিতীয় অংশ: $|x + 1| < 3$ এর অর্থ হলো $-3 < x + 1 < 3$। সব দিক থেকে 1 বিয়োগ করে পাই: $-3 - 1 < x < 3 - 1$ অর্থাৎ, $-4 < x < 2$। সুতরাং, দ্বিতীয় অংশের সমাধান সেট হলো $(-4, 2)$। এখন, এই দুটি সমাধান সেটের ছেদ নিতে হবে: $((-\\infty, -2) \\cup (0, \\infty)) \\cap (-4, 2)$। এই ছেদকে দুটি অংশে ভাগ করা যেতে পারে: 1. $(-\\infty, -2) \\cap (-4, 2)$: এই অংশটি হলো $(-4, -2)$। 2. $(0, \\infty) \\cap (-4, 2)$: এই অংশটি হলো $(0, 2)$। এই দুটি অংশের সংযোগ হলো চূড়ান্ত সমাধান সেট: $(-4, -2) \\cup (0, 2)$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t3:q4",
          "typeId": 40103,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান বিষয়ক",
          "prompt": "f(x) = |2x - 6| ফাংশনটিতে নিম্নোক্ত কোন শর্ত f(x) > 2x হবে?",
          "options": [
            "x < 3",
            "x > 3",
            "x < 1.5",
            "x > 1.5"
          ],
          "correctIndex": 2,
          "sourceTag": "KhU A 18-19",
          "explanation": {
            "formulaUsed": "পরমমান বিষয়ক",
            "whyThisValue": "x < 1.5।",
            "steps": [
              "$\\begin{array}{l} f(x)>2 x \\Rightarrow|2 x-6|>2 x \\\\ \\Rightarrow-(2 x-6)>2 x \\\\ \\Rightarrow 4 x<6 \\Rightarrow x<1.5 \\end{array}$ আবার, $2 x-6>2 x$ $\\Rightarrow-6>0$ যা অসম্ভব।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t3:q5",
          "typeId": 40103,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান বিষয়ক",
          "prompt": "$y=|x|(x<0)$ হলে $\\frac{d y}{d x}=$ ?",
          "options": [
            "1",
            "-1",
            "0",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 24-25",
          "explanation": {
            "formulaUsed": "পরমমান বিষয়ক",
            "whyThisValue": "-1।",
            "steps": [
              "প্রদত্ত: $y = |x|, \\quad x < 0$ যেহেতু $x < 0$, তাই $|x| = -x$। সুতরাং: $y = -x, \\quad x < 0$ অন্তরকলজ: $\\frac{dy}{dx} = -1$ (শুদ্ধি নোট: এই প্রশ্নটি \"পরমমান বিষয়ক\" অধ্যায়ের পরিবর্তে অন্তরীকরণ (Differentiation) অধ্যায়ের অফ-চ্যাপ্টার প্রশ্ন। তবে প্রদত্ত উত্তর খ) $-1$ গাণিতিকভাবে সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t3:q6",
          "typeId": 40103,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান বিষয়ক",
          "prompt": "|x - 3| < 1 এর সমাধান সেট কোনটি?",
          "options": [
            "[2, 4]",
            "(2, 4)",
            "(-4, -2)",
            "$(-\\infty, 2) \\cup (4, \\infty)$"
          ],
          "correctIndex": 1,
          "sourceTag": "SUST 14-15",
          "explanation": {
            "formulaUsed": "পরমমান বিষয়ক",
            "whyThisValue": "(2, 4)।",
            "steps": [
              "|x - 3| < 1 = - 1 < x - 3 < 1 = - 1 + 3 < x <1+3 = 2 < x < 4 = (2,4)"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t3:q7",
          "typeId": 40103,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান বিষয়ক",
          "prompt": "$|| -16+3|+|-1-4|-3-|-1-7||$ এর মান কত?",
          "options": [
            "- 7",
            "11",
            "7",
            "- 11"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 20-21",
          "explanation": {
            "formulaUsed": "পরমমান বিষয়ক",
            "whyThisValue": "7।",
            "steps": [
              "$|| -16+3|+|-1-4|-3-|-1-7||=||-13|+|-5|-3-|-8||$ $=|13+5-3-8|=|7|=7$"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t3:q8",
          "typeId": 40103,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান বিষয়ক",
          "prompt": "বাস্তব সংখ্যায় $|x-1| \\geq 1$ অসমতার সমাধান সেট কোনটি?",
          "options": [
            "$[-1,1]$",
            "$(-\\infty,-1] \\cup[1, \\infty)$",
            "$(-\\infty, 0] \\cup[2, \\infty)$",
            "$[0,2]$"
          ],
          "correctIndex": 2,
          "sourceTag": "GST A 20-21",
          "explanation": {
            "formulaUsed": "পরমমান বিষয়ক",
            "whyThisValue": "$(-\\infty, 0] \\cup[2, \\infty)$।",
            "steps": [
              "$|x-1| \\geq 1 \\Rightarrow \\frac{1}{|x-1|} \\leq 1 \\Rightarrow-1 \\leq \\frac{1}{x-1} \\leq 1$\\begin{array}{ll} -1 \\leq \\frac{1}{x-1}, & \\frac{1}{x-1} \\leq 1 \\\\ \\Rightarrow x-1 \\leq-1, & x-1 \\geq 1 \\\\ \\Rightarrow x \\leq 0, & x \\geq 2 \\end{array}$\\therefore$ সমাধান সেট $=(-\\infty, 0] \\cup[2, \\infty)$ (শুদ্ধি নোট: উত্তর গ) $(-\\infty, 0] \\cup [2, \\infty)$ সঠিক। তবে ব্যাখ্যায় ব্যস্তকরণ ধাপে $x \\neq 1$ শর্তটি উল্লেখ থাকা প্রয়োজন (যদিও $x = 1$ মূল অসমতাটি সিদ্ধ করে না)।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t3:q9",
          "typeId": 40103,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান বিষয়ক",
          "prompt": "|2x - 7| = 5 হলে x এর মান কত?",
          "options": [
            "-1,-6",
            "1,6",
            "2, 4",
            "-2,-4"
          ],
          "correctIndex": 1,
          "sourceTag": "CU-A 19-20 Set-1",
          "explanation": {
            "formulaUsed": "পরমমান বিষয়ক",
            "whyThisValue": "1,6।",
            "steps": [
              "প্রদত্ত মানসমূহ: $|2x - 7| = 5$ $x = ?$ সূত্র: পরমমান বা মডুলাস এর সংজ্ঞা অনুযায়ী, যদি $|a| = b$ হয়, তবে $a = b$ অথবা $a = -b$। সমাধান: প্রদত্ত সমীকরণটি হলো: $|2x - 7| = 5$ এখান থেকে আমরা দুটি পৃথক সমীকরণ পাই: ১ম ক্ষেত্র: $2x - 7 = 5$2x = 5 + 7$2x = 12$x = \\frac{12}{2}$x = 6$ ২য় ক্ষেত্র: $2x - 7 = -5$2x = -5 + 7$2x = 2$x = \\frac{2}{2}$x = 1$ সুতরাং, $x$ এর মানসমূহ হলো $1$ এবং $6$। সঠিক উত্তর: (B) 1,6"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t3:q10",
          "typeId": 40103,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান বিষয়ক",
          "prompt": "|x-5|=5 হলে x এর মান কত?",
          "options": [
            "10",
            "0",
            "10,-10",
            "10,0"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 18-19",
          "explanation": {
            "formulaUsed": "পরমমান বিষয়ক",
            "whyThisValue": "10,0।",
            "steps": [
              "$|x-5|=5 \\Rightarrow x-5= \\pm 5 \\Rightarrow x= \\pm 5+5$ $\\therefore \\mathrm{x}=10,0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t3:q11",
          "typeId": 40103,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান বিষয়ক",
          "prompt": "$\\left|3 - \\frac{1}{x}\\right| < \\frac{1}{2}$ অসমতাটির সমাধান সেট-",
          "options": [
            "$\\frac{2}{7} < x < \\frac{2}{5}$",
            "$-\\frac{4}{7} < x < -\\frac{2}{5}$",
            "$\\frac{1}{8} < x < \\frac{1}{7}$",
            "$\\frac{1}{5} > x > \\frac{1}{7}$"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 18-19, JnU A 25-26",
          "explanation": {
            "formulaUsed": "পরমমান বিষয়ক",
            "whyThisValue": "$\\frac{2}{7} < x < \\frac{2}{5}$।",
            "steps": [
              "প্রদত্ত অসমতা: $\\left|3-\\frac{1}{x}\\right|<\\frac{1}{2},\\qquad x\\neq 0$ পরমমানের সূত্র অনুযায়ী, $-\\frac{1}{2}<3-\\frac{1}{x}<\\frac{1}{2}$ তিনটি অংশ থেকে $3$ বিয়োগ করলে, $-\\frac{7}{2}< -\\frac{1}{x}< -\\frac{5}{2}$ $-1$ দ্বারা গুণ করলে অসমতার চিহ্ন উল্টে যায়: $\\frac{7}{2}>\\frac{1}{x}>\\frac{5}{2}$ অর্থাৎ, $\\frac{5}{2}<\\frac{1}{x}<\\frac{7}{2}$ এখানে $\\frac{1}{x}$ ধনাত্মক, তাই $x>0$। ধনাত্মক রাশি হিসেবে উভয় প্রান্তের ব্যস্তক নিলে অসমতার ক্রম উল্টে যায়: $\\frac{2}{7} < x < \\frac{2}{5}$ অতএব সঠিক উত্তর: (A) $\\frac{2}{7} < x < \\frac{2}{5}$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t3:q12",
          "typeId": 40103,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান বিষয়ক",
          "prompt": "|x+1| ≤ |x–1| এর সমাধান-",
          "options": [
            "x ≥ 0",
            "x ≤ 1",
            "x ≤ 0",
            "-1 ≤ x ≤ 1"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 20-21 (SET 1)",
          "explanation": {
            "formulaUsed": "পরমমান বিষয়ক",
            "whyThisValue": "x ≤ 0।",
            "steps": [
              "$|x + 1| \\leq |x - 1| \\Rightarrow x + 1 \\leq \\pm (x - 1)$ (+) নিয়ে, $x + 1 \\leq x - 1 \\Rightarrow 1 \\leq -1$, যা অসম্ভব এবং (-) নিয়ে, $x + 1 \\leq -x + 1 \\Rightarrow 2x \\leq 0 \\Rightarrow x \\leq 0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t3:q13",
          "typeId": 40103,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান বিষয়ক",
          "prompt": "|x-8|<4 কে অসমতা আকারে প্রকাশ করলে হয় ----",
          "options": [
            "x < 4",
            "x > 12",
            "4<x<12",
            "x>4"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 14-15, JnU A 16-17",
          "explanation": {
            "formulaUsed": "পরমমান বিষয়ক",
            "whyThisValue": "4<x<12।",
            "steps": [
              "$|x-8| < 4$ এই অসমতাটিকে আমরা ভগ্নাংশ আকারে সমাধান করে দেখতে পারি। ধরি, $x - 8 = a$, তাহলে $|a| < 4$ হবে। এটি থেকে পাই: $-4 < a < 4$ পুনরায় $a$ এর মান স্থাপন করে পাই: $-4 < x - 8 < 4$ এখন, উভয় পার্শ্বে ৮ যোগ করে পাই: $-4 + 8 < x < 4 + 8$ $4 < x < 12$ অতএব, প্রদত্ত অসমতাটি অসমতার আকারে হবে $4 < x < 12$ ।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t3:q14",
          "typeId": 40103,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান বিষয়ক",
          "prompt": "|3x- 1 | < 2 এর সমাধান কোনটি?",
          "options": [
            "$\\left(-\\infty, \\frac{1}{3}\\right)$",
            "$\\left(-\\frac{1}{3}, 0\\right)$",
            "$\\left(-\\frac{1}{3}, 1\\right)$",
            "$\\left(-\\frac{1}{3}, \\infty\\right)$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 17-18 SET 1",
          "explanation": {
            "formulaUsed": "পরমমান বিষয়ক",
            "whyThisValue": "$\\left(-\\frac{1}{3}, 1\\right)$।",
            "steps": [
              "প্রদত্ত অসমতাটি হলো $|3x - 1| < 2$। আমরা জানি, যদি $|u| < a$ হয়, তাহলে $-a < u < a$ হয়। এখানে, $u = 3x - 1$ এবং $a = 2$। সুতরাং, অসমতাটিকে এভাবে লেখা যায়: $-2 < 3x - 1 < 2$ এখন, অসমতার প্রতিটি অংশে $1$ যোগ করি: $-2 + 1 < 3x - 1 + 1 < 2 + 1$ $-1 < 3x < 3$ এখন, অসমতার প্রতিটি অংশকে $3$ দ্বারা ভাগ করি: $-\\frac{1}{3} < \\frac{3x}{3} < \\frac{3}{3}$ $-\\frac{1}{3} < x < 1$ সুতরাং, অসমতাটির সমাধান হলো $-\\frac{1}{3} < x < 1$। এটি ব্যবধি আকারে লেখা যায় $\\left(-\\frac{1}{3}, 1\\right)$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t3:q15",
          "typeId": 40103,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান বিষয়ক",
          "prompt": "$\\left|2x - \\frac{1}{3}\\right| < 2$ হলে এর সমাধান কোনটি?",
          "options": [
            "$\\left(-\\frac{5}{6}, \\frac{7}{6}\\right)$",
            "$\\left(-\\infty, \\frac{5}{6}\\right) \\cup \\left(\\frac{7}{6}, \\infty\\right)$",
            "$\\left(-\\infty, \\frac{5}{6}\\right)$",
            "$\\left(\\frac{7}{6}, \\infty\\right)$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "পরমমান বিষয়ক",
            "whyThisValue": "$\\left(-\\frac{5}{6}, \\frac{7}{6}\\right)$।",
            "steps": [
              "প্রদত্ত অসমতাটি হলো $\\left|2x - \\frac{1}{3}\\right| < 2$। আমরা জানি যে, $|y| < a$ হলে $-a < y < a$ হয়। সুতরাং, আমাদের অসমতাটিকে আমরা লিখতে পারি: $-2 < 2x - \\frac{1}{3} < 2$ এখন, আমরা এই অসমতার প্রতিটি অংশে $\\frac{1}{3}$ যোগ করব: $-2 + \\frac{1}{3} < 2x - \\frac{1}{3} + \\frac{1}{3} < 2 + \\frac{1}{3}$\\frac{-6 + 1}{3} < 2x < \\frac{6 + 1}{3}$-\\frac{5}{3} < 2x < \\frac{7}{3}$ এবার, আমরা অসমতার প্রতিটি অংশকে $2$ দ্বারা ভাগ করব: $\\frac{-5}{3 \\times 2} < \\frac{2x}{2} < \\frac{7}{3 \\times 2}$ $-\\frac{5}{6} < x < \\frac{7}{6}$ সুতরাং, $x$ এর সমাধানের সেট হলো $\\left(-\\frac{5}{6}, \\frac{7}{6}\\right)$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t3:q16",
          "typeId": 40103,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান বিষয়ক",
          "prompt": "a ও b ধনাত্মক বাস্তবসংখ্যা হলে, নিচের কোনটি সঠিক?",
          "options": [
            "|a- b| > |a|+|b|",
            "|a+ b| < |a|+|b|",
            "|a+ b| = |a|+|b|",
            "|a- b| = |a|+|b|"
          ],
          "correctIndex": 2,
          "sourceTag": "RU H 15-16, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "পরমমান বিষয়ক",
            "whyThisValue": "|a+ b| = |a|+|b|।",
            "steps": [
              "প্রদত্ত মানসমূহ: $a$ এবং $b$ ধনাত্মক বাস্তবসংখ্যা। সূত্র: আমরা জানি, যদি $a$ এবং $b$ উভয়ই ধনাত্মক হয়, তবে $a+b$ এর মানও ধনাত্মক হবে। সমাধান: যদি $a > 0$ এবং $b > 0$ হয়, তাহলে $|a| = a$ $|b| = b$ এবং $|a+b| = a+b$ অতএব, $|a+b| = a+b = |a|+|b|$ সুতরাং, $a$ ও $b$ ধনাত্মক বাস্তবসংখ্যা হলে, $|a+b| = |a|+|b|$ সম্পর্কটি সঠিক।"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "math-p2-ch01-real-numbers:t4",
      "mappedTypeId": 40104,
      "title": "অসমতা সংক্রান্ত",
      "questions": [
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q1",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "$\\frac{1}{|3x-5|} > 2$, যেখানে $x \\neq \\frac{5}{3}$; অসমতাটির সমাধান কত?",
          "options": [
            "$3/2 < x < 11/6$",
            "$3/2 \\leq x \\leq 11/6$",
            "$3/2 > x > 11/6$",
            "$3/2 \\geq x \\geq 11/6$"
          ],
          "correctIndex": 0,
          "sourceTag": "KhU Unit-A 2025-26, KhU A 25-26",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "$3/2 < x < 11/6$।",
            "steps": [
              "প্রদত্ত অসমতাটি হলো, $\\frac{1}{|3x-5|} > 2$ যেখানে $x \\neq \\frac{5}{3}$ সুতরাং, $1 > 2|3x-5|$\\frac{1}{2} > |3x-5|$|3x-5| < \\frac{1}{2}$ আমরা জানি, $|f(x)| < a \\implies -a < f(x) < a$ যখন $a > 0$। অতএব, $-\\frac{1}{2} < 3x-5 < \\frac{1}{2}$ এখন, এটিকে দুটি অসমতায় ভাগ করা যায়: প্রথমত, $3x-5 > -\\frac{1}{2} \\Rightarrow 3x > \\frac{9}{2} \\Rightarrow x > \\frac{3}{2}$ দ্বিতীয়ত, $3x-5 < \\frac{1}{2} \\Rightarrow 3x < \\frac{11}{2} \\Rightarrow x < \\frac{11}{6}$ সুতরাং, অসমতাটির সমাধান হলো $\\frac{3}{2} < x < \\frac{11}{6}$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q2",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "$0 < |x-1| \\le 2$ অসমতার সমাধান সেট কোনটি?",
          "options": [
            "$(-1,3]$",
            "$[-1,3]$",
            "$(-1,1) \\cup (1,3)$",
            "$[-1,1) \\cup (1,3]$"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 25-26 (Shift-1)",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "$[-1,1) \\cup (1,3]$।",
            "steps": [
              "দেওয়া আছে অসমতাটি হলো $0 < |x-1| \\le 2$। এই অসমতাটিকে আমরা দুটি অংশে ভাগ করতে পারি: $|x-1| \\le 2$ এবং $0 < |x-1|$। প্রথমে $|x-1| \\le 2$ অংশটি সমাধান করি: $-2 \\le x-1 \\le 2 \\Rightarrow -1 \\le x \\le 3$, অর্থাৎ $[-1, 3]$। এবার $0 < |x-1|$ অংশটি সমাধান করি: $|x-1| > 0 \\Rightarrow x - 1 \\neq 0 \\Rightarrow x \\neq 1$। অতএব, সমাধান সেট হলো $[-1, 1) \\cup (1, 3]$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q3",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "|x +2|> 1 অসমতার সমাধান সেট কোনটি?",
          "options": [
            "$(-\\infty, -3) \\cup (-1,\\infty)$",
            "$(-\\infty, -3] \\cup [-1,\\infty)$",
            "$(-\\infty, -3] \\cup (-1,\\infty)$",
            "$(-\\infty, -3) \\cup [-1,\\infty)$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 25-26 (Shift-1)",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "$(-\\infty, -3) \\cup (-1,\\infty)$।",
            "steps": [
              "আমরা $|x + 2| > 1$ অসমতাটি সমাধান করব। পরম মানের সংজ্ঞা অনুযায়ী, $|a| > b$ এর অর্থ হলো $a > b$ অথবা $a < -b$। সুতরাং, $x + 2 > 1 \\Rightarrow x > -1$ অথবা $x + 2 < -1 \\Rightarrow x < -3$। সুতরাং, সমাধান সেট হলো $(-\\infty, -3) \\cup (-1, \\infty)$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q4",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "$\\frac{1}{|3 x-1|}>1$ এর সমাধান হল-",
          "options": [
            "$\\left(-\\infty, \\frac{1}{3}\\right) \\cup(1, \\infty)$",
            "$x>\\frac{1}{3}$",
            "\\(0 (মূল পেজে যেভাবে প্রদর্শিত ছিল)",
            "$\\left(0, \\frac{1}{3}\\right) \\cup\\left(\\frac{1}{3}, \\frac{2}{3}\\right)$"
          ],
          "correctIndex": 3,
          "sourceTag": "DU A 19-20",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "$\\left(0, \\frac{1}{3}\\right) \\cup\\left(\\frac{1}{3}, \\frac{2}{3}\\right)$।",
            "steps": [
              "প্রদত্ত অসমতা: $\\frac{1}{|3x - 1|} > 1$। যেহেতু $|3x - 1| > 0$ (যেখানে $x \\neq \\frac{1}{3}$), তাই $|3x - 1| < 1 \\Rightarrow -1 < 3x - 1 < 1 \\Rightarrow 0 < 3x < 2 \\Rightarrow 0 < x < \\frac{2}{3}$। $x = \\frac{1}{3}$ হলে হর শূন্য হয়ে যায়, তাই $x \\in \\left(0, \\frac{1}{3}\\right) \\cup \\left(\\frac{1}{3}, \\frac{2}{3}\\right)$। (শুদ্ধি নোট: মূল Chorcha পেজে অপশন গ) অসম্পূর্ণ/ভাঙা অবস্থায় (\\(0) ছিল; তবে চিহ্নিত সঠিক উত্তর ঘ) $\\left(0, \\frac{1}{3}\\right) \\cup \\left(\\frac{1}{3}, \\frac{2}{3}\\right)$ গাণিতিকভাবে সঠিক।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q5",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "1<|x + 1| < 3 অসমতার সমাধান সেট কোনটি?",
          "options": [
            "$[-4,-2) \\cup (0,2)$",
            "$(4,-2) \\cup (0,2)$",
            "$(-4,-2) \\cup (0,2)$",
            "$(-4,-2] \\cup [0,2)$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 25-26 (Shift-2)",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "$(-4,-2) \\cup (0,2)$।",
            "steps": [
              "প্রদত্ত অসমতাটি হলো $1 < |x + 1| < 3$। প্রথম অংশ: $|x + 1| > 1 \\implies x > 0$ অথবা $x < -2$। দ্বিতীয় অংশ: $|x + 1| < 3 \\implies -3 < x + 1 < 3 \\implies -4 < x < 2$। এই দুটি শর্তের ছেদ সেট নিলে সমাধান সেটটি হলো $(-4, -2) \\cup (0, 2)$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q6",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "$|3x - 2| \\leq 1$ অসমতাটির সমাধান কোনটি?",
          "options": [
            "$x > 1$",
            "$x \\leq 2$ or $\\frac{1}{2} \\leq x$",
            "$\\frac{1}{3} \\leq x \\leq 1$",
            "$x \\leq 3$ or $x > 1$"
          ],
          "correctIndex": 2,
          "sourceTag": "JnU A 17-18",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "$\\frac{1}{3} \\leq x \\leq 1$।",
            "steps": [
              "$|3x - 2| \\leq 1 \\Rightarrow -1 \\leq 3x - 2 \\leq 1 \\therefore \\frac{1}{3} \\leq x \\leq 1$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q7",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "$x^2 - 3x + 2 \\le 0$ অসমতাটির সমাধান কোনটি?",
          "options": [
            "$[1, 2)$",
            "$(1, 2)$",
            "$[1, 2]$",
            "$(1, 2]$"
          ],
          "correctIndex": 2,
          "sourceTag": "BUP FST 21-22",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "$[1, 2]$।",
            "steps": [
              "$x^2 - 3x + 2 \\le 0 \\Rightarrow (x - 2)(x - 1) \\le 0 \\Rightarrow 1 \\le x \\le 2 \\Rightarrow [1, 2]$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q8",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "$\\frac{1}{|x+2|}>4$ অসমতাটির সমাধান সেট হবে নিচের কোনটি? (Which one of the following is a solution of the inequality $\\frac{1}{|x+2|}>4$ ?)",
          "options": [
            "$\\left(-\\frac{9}{4},-\\frac{7}{4}\\right), x \\neq-2$",
            "$\\left[-\\frac{7}{4},-\\frac{1}{4}\\right]$",
            "$\\left[-\\frac{9}{4}, \\frac{1}{4}\\right], x \\neq-2$",
            "$\\left[-\\frac{7}{4}, \\frac{1}{4}\\right]$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "$\\left(-\\frac{9}{4},-\\frac{7}{4}\\right), x \\neq-2$।",
            "steps": [
              "দেওয়া আছে, $\\frac{1}{|x + 2|} > 4$। যেহেতু $x \\neq -2$, তাই $|x + 2| < \\frac{1}{4} \\Rightarrow -\\frac{1}{4} < x + 2 < \\frac{1}{4} \\Rightarrow -\\frac{9}{4} < x < -\\frac{7}{4}$। কিন্তু $x = -2$ হলে হর শূন্য হয়। তাই $x \\in \\left(-\\frac{9}{4}, -\\frac{7}{4}\\right), x \\neq -2$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q9",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "|x-8|< 4 কে অসমতা আকারে প্রকাশ করলে হবে-",
          "options": [
            "4 < x < 10",
            "4 < x < 12",
            "x < 12",
            "x > 4"
          ],
          "correctIndex": 1,
          "sourceTag": "JnU A 16-17",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "4 < x < 12।",
            "steps": [
              "$|x-8| < 4 \\Rightarrow -4 < x-8 < 4 \\Rightarrow 4 < x < 12$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q10",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "x≤1/2 বা x≥9/2 কে পরমমান হিসেবে প্রকাশ করলে হবে ____",
          "options": [
            "|2x-5|≤4",
            "|5-2x|≥4",
            "|5-2x|≤4",
            "|5-2x|≤1/4"
          ],
          "correctIndex": 1,
          "sourceTag": "JnU A 15-16",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "|5-2x|≥4।",
            "steps": [
              "$x \\leq \\frac{1}{2} \\Rightarrow -2x \\geq -1 \\Rightarrow 5-2x \\geq 4$ এবং $x \\geq \\frac{9}{2} \\Rightarrow -2x \\leq -9 \\Rightarrow 5-2x \\leq -4 \\therefore |5-2x| \\geq 4$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q11",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "$\\frac{x}{2}+\\frac{x}{3}$ এর সরল মান $\\frac{43}{60}$ অপেক্ষা বৃহত্তর হলে অসমতার রূপ কী?",
          "options": [
            "$\\frac{6 x}{5}>\\frac{43}{60}$",
            "$\\frac{5 x}{6}>\\frac{43}{60}$",
            "$\\frac{x}{6}>\\frac{43}{60}$",
            "$5 x>\\frac{43}{60}$"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU A Unit 2016-17",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "$\\frac{5 x}{6}>\\frac{43}{60}$।",
            "steps": [
              "$\\frac{x}{2}+\\frac{x}{3}>\\frac{43}{60} \\Rightarrow \\frac{5x}{6}>\\frac{43}{60}$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q12",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "8x+3<3x2 হলে x এর মান নির্ণয় কর-",
          "options": [
            "x >3 or x<-$\\frac{1}{3}$",
            "x<3",
            "x>8",
            "-1/3"
          ],
          "correctIndex": 0,
          "sourceTag": "CU A 18-19",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "x >3 or x<-$\\frac{1}{3}$।",
            "steps": [
              "$8x+3<3x^{2} \\Rightarrow 3x^{2}-8x-3>0 \\Rightarrow (3x+1)(x-3)>0 \\therefore x>3$ অথবা $x<-\\frac{1}{3}$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q13",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "অসমতা $x^2 - 3x + 2 \\le 0$-এর সমাধান হচ্ছে-",
          "options": [
            "$(-\\infty,1)$",
            "(1,2)",
            "[1,2]",
            "$[2,\\infty)$"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 17-18",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "[1,2]।",
            "steps": [
              "$x^2 - 3x + 2 \\le 0 \\Rightarrow (x - 1)(x - 2) \\le 0 \\Rightarrow 1 \\le x \\le 2$, অর্থাৎ $[1, 2]$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q14",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "বাস্তব সংখ্যায় |x+2| < |4x+1| -এর সমাধান সেট কোনটি?",
          "options": [
            "$\\left(-\\infty, -\\frac{3}{5}\\right] \\cup \\left(\\frac{1}{3}, \\infty\\right)$",
            "$\\left(-\\infty, -\\frac{3}{5}\\right) \\cup \\left[\\frac{1}{3}, \\infty\\right)$",
            "$\\left(-\\infty, -\\frac{3}{5}\\right) \\cup \\left(\\frac{1}{3}, \\infty\\right)$",
            "$\\left(-\\frac{3}{5}, \\frac{1}{3}\\right)$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 20-21 (SET 1)",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "$\\left(-\\infty, -\\frac{3}{5}\\right) \\cup \\left(\\frac{1}{3}, \\infty\\right)$।",
            "steps": [
              "$|x+2|<|4x+1|$ এর উভয় পক্ষ বর্গ করে পাই: $(x+2)^2<(4x+1)^2 \\Rightarrow 15x^2+4x-3>0$। মূলদ্বয় $x=-\\frac{3}{5}, \\frac{1}{3}$। সুতরাং সমাধান সেট $\\left(-\\infty,-\\frac{3}{5}\\right)\\cup\\left(\\frac{1}{3},\\infty\\right)$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q15",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "$|x^2+1|<10$ এর সমাধান-",
          "options": [
            "$-3< x<3$",
            "$-3\\le x<3$",
            "$-3< x\\le3$",
            "$-3\\le x\\le3$"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 16-17, অসীম স্যার, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "$-3< x<3$।",
            "steps": [
              "যেহেতু $x^2+1 > 0$, তাই $x^2+1 < 10 \\Rightarrow x^2 < 9 \\Rightarrow -3 < x < 3$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q16",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "যদি $-7 < x < -1$ হয়, তবে নিচের কোনটি সত্য?",
          "options": [
            "|x+4|<4",
            "|x+4|<3",
            "|x+4|<5",
            "|x+4|<6"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 15-16, DU A 04-05, JU A 16-17 SET 7, JU A 11-12 SET 1, JU A 11-12 SET 4",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "|x+4|<3।",
            "steps": [
              "$-7<x<-1 \\Rightarrow -7+4<x+4<-1+4 \\Rightarrow -3<x+4<3 \\Rightarrow |x+4|<3$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q17",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "4 < x < 10 অসমতাকে পরমমান চিহ্ন দ্বারা প্রকাশ করলে কোনটি হবে?",
          "options": [
            "|x - 4| < 10",
            "|10 - x| < 4",
            "|x - 7| > 4",
            "|x - 7| < 3"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 13-14",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "|x - 7| < 3।",
            "steps": [
              "$4 < x < 10$ এর মধ্যবিন্দু $\\frac{4+10}{2} = 7$ এবং উভয় প্রান্তের দূরত্ব $3$। তাই পরমমান আকার $|x - 7| < 3$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q18",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "x এর কোন মানের জন্য (x2-1)(x-2) > 0?",
          "options": [
            "s = {x : x < -1}",
            "$S = \\{x : -1 < x < 1 \\text{ বা } x > 2\\}$",
            "S = {x: -1<x}",
            "S = {x: x<1, x>2}"
          ],
          "correctIndex": 1,
          "sourceTag": "RU H 17-18, অসীম স্যার",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "$S = \\{x : -1 < x < 1 \\text{ বা } x > 2\\}$।",
            "steps": [
              "$(x-1)(x+1)(x-2) > 0$ এর ক্রিটিক্যাল পয়েন্ট $-1, 1, 2$। চিহ্ন পরীক্ষা করে সমাধান ব্যবধান $(-1, 1)$ এবং $(2, \\infty)$, অর্থাৎ $S = \\{x : -1 < x < 1 \\text{ বা } x > 2\\}$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q19",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "$\\frac{1}{|2 x-5|}>2$ এর সমাধান কত?",
          "options": [
            "$\\frac{9}{4}<x<\\frac{11}{4}$",
            "$-\\frac{10}{4}>x>\\frac{11}{4}$",
            "$-\\frac{9}{4}>x>\\frac{11}{4}$",
            "$\\frac{10}{4}>x>\\frac{11}{4}$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU H 16-17",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "$\\frac{9}{4}<x<\\frac{11}{4}$।",
            "steps": [
              "$\\frac{1}{|2x - 5|} > 2$ (যেখানে $x \\neq \\frac{5}{2}$) $\\Rightarrow |2x - 5| < \\frac{1}{2} \\Rightarrow -\\frac{1}{2} < 2x - 5 < \\frac{1}{2} \\Rightarrow \\frac{9}{2} < 2x < \\frac{11}{2} \\Rightarrow \\frac{9}{4} < x < \\frac{11}{4}$। (শুদ্ধি নোট: Chorcha চিহ্নিত উত্তর ক) $\\frac{9}{4} < x < \\frac{11}{4}$। তবে হর $2x - 5 \\neq 0$ হওয়ায় $x = \\frac{5}{2}$ বিন্দুতে অসমতাটি অসংজ্ঞায়িত; সুতরাং নির্ভুল সমাধান সেট হলো $\\left(\\frac{9}{4}, \\frac{5}{2}\\right) \\cup \\left(\\frac{5}{2}, \\frac{11}{4}\\right)$।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q20",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "$-7<x<-1$ হলে-",
          "options": [
            "| x + 4 | < 4",
            "| x + 4 | < 3",
            "| x + 4 | < 5",
            "| x + 4 | < 6"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 11-12 SET 4",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "| x + 4 | < 3।",
            "steps": [
              "$-7 < x < -1 \\Rightarrow -7 + 4 < x + 4 < -1 + 4 \\Rightarrow -3 < x + 4 < 3 \\Rightarrow |x + 4| < 3$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch01-real-numbers:t4:q21",
          "typeId": 40104,
          "formulaIndex": 0,
          "formulaLabel": "অসমতা সংক্রান্ত",
          "prompt": "|x|<=5 হলে কোনটি কত?",
          "options": [
            "-5<=x<=5",
            "-5>=x>=5",
            "x> -5",
            "x >=5"
          ],
          "correctIndex": 0,
          "sourceTag": "RU F 14-15",
          "explanation": {
            "formulaUsed": "অসমতা সংক্রান্ত",
            "whyThisValue": "-5<=x<=5।",
            "steps": [
              "$|x| \\leq 5 \\Rightarrow -5 \\leq x \\leq 5$।"
            ]
          }
        }
      ]
    }
  ]
};
