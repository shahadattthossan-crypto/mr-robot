import type { FullBankChapterData } from '../../physics/fullBank/types';

export const FULL_BANK_M2_CH02_LINEAR_PROGRAMMING: FullBankChapterData = {
  "subject": "math",
  "paper": 2,
  "chapterNumber": 2,
  "chapterId": "math-p2-ch02-linear-programming",
  "chapterNameBn": "যোগাশ্রয়ী প্রোগ্রাম",
  "sourceKind": "full-md",
  "totalMcqCount": 20,
  "types": [
    {
      "typeNumber": 0,
      "typeKey": "math-p2-ch02-linear-programming:t0",
      "mappedTypeId": 40200,
      "title": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
      "questions": [
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q1",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "একটা কাজ সফলভাবে করতে পারার জন্য তোমাকে 5 টাকা দেয়া হল। পরবর্তিতে প্রতিটা সফলভাবে করা কাজের জন্য তার ঠিক আগের কাজের পারিশ্রমিকের দ্বিগুণ করে দেয়া হল। দশম কাজটা সফলভাবে করলে তুমি কত টাকা পারে।",
          "options": [
            "5120 টাকা",
            "250 টাকা",
            "2560 টাকা",
            "100 টাকা"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 24-25",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "2560 টাকা।",
            "steps": [
              "প্রথম সফল কাজের জন্য ৫ টাকা এবং প্রতিটি পরবর্তী কাজের জন্য দ্বিগুণ হলে দশম কাজের পারিশ্রমিক $= 5 \\times 2^{10-1} = 5 \\times 2^9 = 5 \\times 512 = 2560$ টাকা। (শুদ্ধি নোট: মূল প্রশ্নে মুদ্রণজনিত ত্রুটি রয়েছে — \"পারে।\" এর পরিবর্তে \"পাবে।\" হওয়া উচিত।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q2",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "যদি $0 < a < b < c < d$ হয়, তাহলে নিচের কোনটি সর্বোচ্চ?",
          "options": [
            "$\\frac{a+d}{b+c}$",
            "$\\frac{b+c}{a+d}$",
            "$\\frac{a+b}{c+d}$",
            "$\\frac{c+d}{a+b}$"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 24-25",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "$\\frac{c+d}{a+b}$।",
            "steps": [
              "$0 < a < b < c < d$ হওয়ার কারণে লব $c+d$ সর্বোচ্চ এবং হর $a+b$ সর্বনিম্ন। তাই $\\frac{c+d}{a+b}$ সর্বোচ্চ।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q3",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "দশমিক বা ডেসিম্যাল সংখ্যা হিসেবে $2^{2024} \\times 5^{2026}$ গুণফলটির সবগুলো অঙ্ক বা ডিজিট যোগ করলে কত হবে?",
          "options": [
            "9",
            "8",
            "7",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 24-25",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "7।",
            "steps": [
              "$2^{2024} \\times 5^{2026} = (2 \\times 5)^{2024} \\times 5^2 = 25 \\times 10^{2024}$। এর অঙ্কগুলোর যোগফল $= 2 + 5 + 0 = 7$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q4",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "$x+y \\leq 7, 2x+5y \\leq 20, x, y \\geq 0$ শর্তাধীনে $z=3x+4y$ এর সর্বোচ্চমান কত?",
          "options": [
            "21",
            "23",
            "28",
            "30"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU A 17-18",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "23।",
            "steps": [
              "$x+y=7$ এবং $2x+5y=20$ সমীকরণদ্বয়ের ছেদবিন্দু $E(5,2)$। $A(7,0)$-এ $z=21$, $E(5,2)$-এ $z=3(5)+4(2)=23$, $C(0,4)$-এ $z=16$। $\\therefore$ সর্বোচ্চ মান $= 23$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q5",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "নিচের কোন অসমতাটি মূলবিন্দুতে সত্য?",
          "options": [
            "$4x+3y>0$",
            "$4x+3y-1>0$",
            "$3x+4y-1<0$",
            "Y < X"
          ],
          "correctIndex": 2,
          "sourceTag": "KhU A 17-18",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "$3x+4y-1<0$।",
            "steps": [
              "মূলবিন্দু $(0,0)$ বসিয়ে: Option C-তে $3(0)+4(0)-1 < 0 \\Rightarrow -1 < 0$ সত্য।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q6",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "$\\log_x 1728 = 6$ হলে $x$ এর মান কত?",
          "options": [
            "$2\\sqrt{3}$",
            "$3\\sqrt{2}$",
            "$4\\sqrt{3}$",
            "$3\\sqrt{3}$"
          ],
          "correctIndex": 0,
          "sourceTag": "CU A 20-21, CU A 17-18",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "$2\\sqrt{3}$।",
            "steps": [
              "$x^6 = 1728 = 12^3 \\Rightarrow x^2 = 12 \\Rightarrow x = \\sqrt{12} = 2\\sqrt{3}$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q7",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "M={0,1} এবং N={0,2} হলে M∪N এবং M-N এর মান যথাক্রমে-",
          "options": [
            "{0,1,2} এবং {1}",
            "{0,0,1,2} এবং {2}",
            "{1,2} এবং {1}",
            "{2,1,0} এবং {-1}"
          ],
          "correctIndex": 0,
          "sourceTag": "CU-A 19-20 Set-1",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "{0,1,2} এবং {1}।",
            "steps": [
              "$M \\cup N = \\{0,1,2\\}$ এবং $M - N = \\{1\\}$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q8",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "log4 ও log16 এর গড় কত?",
          "options": [
            "log10",
            "log8",
            "log6",
            "0"
          ],
          "correctIndex": 1,
          "sourceTag": "CU-A 19-20 Set-1",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "log8।",
            "steps": [
              "$\\frac{\\log 4 + \\log 16}{2} = \\frac{\\log(4 \\times 16)}{2} = \\frac{\\log 64}{2} = \\frac{\\log 8^2}{2} = \\log 8$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q9",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "32x-1, 9x এবং 243 একটি জ্যামিতিক প্রগমনের তিনটি পর্যায় ক্রমিক সংখ্যা হলে x এর মান নির্ণয় কত?",
          "options": [
            "x=3",
            "x=9",
            "x=2",
            "x=7"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 18-19",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "x=2।",
            "steps": [
              "সাধারণ অনুপাত $r = \\frac{9^x}{3^{2x-1}} = \\frac{243}{9^x} \\Rightarrow 9^{2x} = 3^{2x-1} \\cdot 3^5 \\Rightarrow 3^{4x} = 3^{2x+4} \\Rightarrow 4x = 2x+4 \\Rightarrow x = 2$। (শুদ্ধি নোট: মূল প্রশ্নে সূচক ফরম্যাটিং বাদ পড়েছে — \"32x-1, 9x\" মূলত $3^{2x-1}, 9^x$ নির্দেশ করে।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q10",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "4,2,5,7 সংখ্যা সমূহের জ্যামিতিক গড় কত?",
          "options": [
            "9",
            "12",
            "8",
            "$\\sqrt[4]{280}$"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 18-19",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "$\\sqrt[4]{280}$।",
            "steps": [
              "জ্যামিতিক গড় $= (4 \\times 2 \\times 5 \\times 7)^{\\frac{1}{4}} = \\sqrt[4]{280}$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q11",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "$\\sqrt[3]{a^{4}} \\sqrt[4]{a^{5}} \\sqrt[6]{a^{7}}$ এর মান হচ্ছে-",
          "options": [
            "a3",
            "a13/4",
            "a15/4",
            "a11/4"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 17-18",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "a15/4।",
            "steps": [
              "$\\sqrt[3]{a^{4}} \\sqrt[4]{a^{5}} \\sqrt[6]{a^{7}} = a^{4/3} \\cdot a^{5/4} \\cdot a^{7/6} = a^{\\frac{45}{12}} = a^{15/4}$। (শুদ্ধি নোট: মূল অপশনগুলোতে সূচক ফরম্যাটিং বাদ পড়েছে — সঠিক গাণিতিক রূপ যথাক্রমে $a^3$, $a^{13/4}$, $a^{15/4}$ এবং $a^{11/4}$।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q12",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "$x+y\\ge2,\\ x+4y\\le4,\\ x\\ge0,\\ y\\ge0$ শর্ত সাপেক্ষে $z=3x+6y$ এর সর্বনিম্ন মান কোনটি?",
          "options": [
            "$6$",
            "$10$",
            "$12$",
            "$18$"
          ],
          "correctIndex": 0,
          "sourceTag": "BB 17",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "$6$।",
            "steps": [
              "সম্ভাব্য ক্ষেত্রের কৌণিক বিন্দু $(2,0), (4,0), (\\frac{4}{3}, \\frac{2}{3})$। $z = 3x+6y$-এর মান যথাক্রমে $6, 12, 8$। সর্বনিম্ন মান $6$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q13",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "$\\log_{x}{\\left ( \\frac{1}{8} \\right )} = - \\frac{3}{2}$ হলে x এর মান-",
          "options": [
            "-4",
            "-12",
            "8",
            "4"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 16-17",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "4।",
            "steps": [
              "$\\log_x\\left(\\frac{1}{8}\\right) = -\\frac{3}{2} \\Rightarrow x^{-3/2} = \\frac{1}{8} \\Rightarrow x^{3/2} = 8 \\Rightarrow x^3 = 64 \\Rightarrow x = 4$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q14",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "x=4 এবং y=10 হলে y% = x এর মান কত হবে?",
          "options": [
            "6",
            "2.5",
            "2",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 20-21 (SET 1)",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "কোনটিই নয়।",
            "steps": [
              "$y$-এর $x\\%$ (অর্থাৎ $10$-এর $4\\%$) $= 10 \\times 0.04 = 0.4$, যা অপশনে নেই। তাই সঠিক উত্তর ঘ) কোনটিই নয়। (শুদ্ধি নোট: মূল প্রশ্নের \"y% = x\" অংশটি মুদ্রণজনিত ত্রুটি; অভীষ্ট অর্থ $y$-এর $x\\%$ অথবা $x$-এর $y\\%$, উভয় ক্ষেত্রেই মান $0.4$, যা অপশন ক–গ-তে নেই।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q15",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "$x^{e^{2 \\log{x}}} = ?$",
          "options": [
            "x2logx",
            "xx",
            "$x^{x^{2}}$",
            "x2x"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 14-15",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "$x^{x^{2}}$।",
            "steps": [
              "$x^{e^{2 \\log x}} = x^{e^{\\log x^2}} = x^{x^2}$। (শুদ্ধি নোট: এখানে $\\log x$ বলতে স্বাভাবিক লগারিদম $\\ln x$ বোঝানো হয়েছে; এছাড়া ক, খ ও ঘ অপশনে সূচক ফরম্যাটিং বাদ পড়েছে — যথাক্রমে $x^{2\\log x}$, $x^x$ ও $x^{2x}$।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q16",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "$a + a r + a r^{2} + \\ldots . + a r^{n - 1} = ?$",
          "options": [
            "$\\frac{a \\left ( 1 - r^{n} \\right )}{1 - r}$",
            "$\\frac{a \\left ( 1 - r^{n} \\right )}{1 - r^{3}}$",
            "$\\frac{a^{2} \\left ( 1 - r^{n} \\right )}{1 - r^{2}}$",
            "$\\frac{a^{2} \\left ( 1 - r^{n} \\right )}{1 - r}$"
          ],
          "correctIndex": 0,
          "sourceTag": "CU A 13-14",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "$\\frac{a \\left ( 1 - r^{n} \\right )}{1 - r}$।",
            "steps": [
              "গুণোত্তর ধারার $n$ পদের সমষ্টি $= \\frac{a(1-r^n)}{1-r}$ ($r < 1$) অথবা $\\frac{a(r^n-1)}{r-1}$ ($r > 1$)। (শুদ্ধি নোট: সূত্রটি সকল $r \\neq 1$-এর জন্যই অভিন্ন; $r = 1$ হলে সমষ্টি হবে $na$।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q17",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "$5^{3 x + 1} = \\left ( \\sqrt{5} \\right )^{x + 4}$ হলে x এর মান?",
          "options": [
            "5",
            "$\\frac{5}{2}$",
            "$\\frac{2}{5}$",
            "$\\frac{3}{4}$"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 11-12",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "$\\frac{2}{5}$।",
            "steps": [
              "$5^{3x+1} = 5^{\\frac{x+4}{2}} \\Rightarrow 3x+1 = \\frac{x+4}{2} \\Rightarrow 6x+2 = x+4 \\Rightarrow 5x = 2 \\Rightarrow x = \\frac{2}{5}$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q18",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "মুক্তার ক্ষেত্রে ১ পার্লগ্রেন কত ক্যারাটের সমান?",
          "options": [
            "১/২",
            "১/৩",
            "১/৪",
            "১/৫"
          ],
          "correctIndex": 2,
          "sourceTag": "JU D 14-15 SET 1",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "১/৪।",
            "steps": [
              "মুক্তার ক্ষেত্রে ১ পার্ল গ্রেন (pearl grain) $= \\frac{1}{4}$ ক্যারাট (৫০ মিলিগ্রাম; ১ ক্যারাট $= 200$ মিলিগ্রাম)।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q19",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "পৃথিবী তার নিজ কক্ষপথে ২৪ ঘন্টায় একটি পূর্ণ আবর্তন(৩৬০°) করে। ৮০° আবর্তনে পৃথিবীর কত সময় লাগবে?",
          "options": [
            "৩ ঘন্টা ৪০ মিনিট",
            "৪ ঘন্টা ৩০ মিনিট",
            "৫ ঘন্টা ২০ মিনিট",
            "৬ ঘন্টা ৩০ মিনিট"
          ],
          "correctIndex": 2,
          "sourceTag": "JU D 12-13 SET 1, JU D 12-13 SET 3",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "৫ ঘন্টা ২০ মিনিট।",
            "steps": [
              "$80^\\circ$ আবর্তনে সময় $= \\frac{24}{360} \\times 80 = \\frac{16}{3}$ ঘণ্টা $= 5$ ঘণ্টা $20$ মিনিট।"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch02-linear-programming:t0:q20",
          "typeId": 40200,
          "formulaIndex": 0,
          "formulaLabel": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
          "prompt": "নিম্নের লিনিয়ার প্রোগ্রামিং সমস্যার সমাধান করঃ গরিষ্ঠকরণ কর $z=3x+4y$ শর্ত হচ্ছে $x+y\\le7,\\ 2x+5y\\le20,\\ x\\ge0,y\\ge0.$",
          "options": [
            "$(5,2)$",
            "$(7,0)$",
            "$(10,0)$",
            "$(0,7)$"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 09-10",
          "explanation": {
            "formulaUsed": "অধ্যায়ভিত্তিক প্রশ্নসমূহ",
            "whyThisValue": "$(5,2)$।",
            "steps": [
              "কৌণিক বিন্দুগুলো $(0,4), (5,2), (7,0)$। $(5,2)$ বিন্দুতে $z=3(5)+4(2)=23$ সর্বোচ্চ।"
            ]
          }
        }
      ]
    }
  ]
};
