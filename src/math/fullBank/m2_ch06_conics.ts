import type { FullBankChapterData } from '../../physics/fullBank/types';

export const FULL_BANK_M2_CH06_CONICS: FullBankChapterData = {
  "subject": "math",
  "paper": 2,
  "chapterNumber": 6,
  "chapterId": "ch06-conics",
  "chapterNameBn": "কণিক",
  "sourceKind": "full-md",
  "totalMcqCount": 195,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "ch06-conics:t1",
      "mappedTypeId": 40601,
      "title": "কনিক নির্ণয়",
      "questions": [
        {
          "signature": "fullmd:math:ch06-conics:t1:q1",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "$r(1+\\cos\\theta) = 2$ সমীকরণটি কি প্রকাশ করে?",
          "options": [
            "সরল রেখা",
            "বৃত্ত",
            "উপবৃত্ত",
            "পরাবৃত্ত"
          ],
          "correctIndex": 3,
          "sourceTag": "KhU B 25-26",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "পরাবৃত্ত।",
            "steps": [
              "$r + x = 2 \\Rightarrow x^2 + y^2 = (2-x)^2 \\Rightarrow y^2 = -4(x-1)$, যা একটি পরাবৃত্ত।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q2",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "$y=\\frac{1}{x}$ সমীকরণটি নির্দেশ করে -",
          "options": [
            "সরলরেখা",
            "পরাবৃত্ত",
            "উপবৃত্ত",
            "অধিবৃত্ত"
          ],
          "correctIndex": 3,
          "sourceTag": "GST A 24-25",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "অধিবৃত্ত।",
            "steps": [
              "$xy = 1 \\Rightarrow$ অধিবৃত্ত।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q3",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "$a^{2}x + a^{2} y = 1$ সমীকরণটি কী নির্দেশ করে?",
          "options": [
            "বৃত্ত",
            "উপবৃত্ত",
            "অধিবৃত্ত",
            "সরলরেখা"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 23-24",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "সরলরেখা।",
            "steps": [
              "$a \\neq 0$ হলে $x+y = \\frac{1}{a^2}$, যা একটি সরলরেখা। (শুদ্ধি নোট: প্রশ্নে $a \\neq 0$ ধরে নিলে এটি একটি সরলরেখা; $a = 0$ হলে $0 = 1$ অসম্ভব।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q4",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "$7x^2+7y^2-2xy+30x+50y+103=0$ সমীকরণটি কি নির্দেশ করে?",
          "options": [
            "বৃত্ত",
            "পরাবৃত্ত",
            "উপবৃত্ত",
            "অধিবৃত্ত"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 24-25 SET-2",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "উপবৃত্ত।",
            "steps": [
              "$a=7, b=7, h=-1 \\Rightarrow h^2 = 1 < ab = 49$, অর্থাৎ উপবৃত্ত।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q5",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "উৎকেন্দ্রিকতা শূন্যে হলে কি হয়?",
          "options": [
            "বৃত্ত",
            "পরাবৃত্ত",
            "অধিবৃত্ত",
            "উপবৃত্ত"
          ],
          "correctIndex": 0,
          "sourceTag": "BUP FST 21-22",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "বৃত্ত।",
            "steps": [
              "বৃত্তের উৎকেন্দ্রিকতা $e = 0$। (শুদ্ধি নোট: প্রশ্নের বানান: 'শূন্যে' এর স্থলে 'শূন্য' হবে; তবে উত্তর $e = 0$ (বৃত্ত) সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q6",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "$9x^2 - 24xy + 12y^2 - 48x - 24y + 36 = 0$ সমীকরণটি কি নির্দেশ করে?",
          "options": [
            "বৃত্ত",
            "পরাবৃত্ত",
            "উপবৃত্ত",
            "অধিবৃত্ত"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 24-25 [Set : 4]",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "অধিবৃত্ত।",
            "steps": [
              "$a=9, b=12, h=-12 \\Rightarrow h^2 = 144 > ab = 108$, অর্থাৎ অধিবৃত্ত।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q7",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "কোন কনিকের উৎকেন্দ্রিকতা 0 < e < 1 হলে ঐ কনিকের আদর্শ সমীকরণ কোনটি?",
          "options": [
            "y²=4ax",
            "x²+y²=a²",
            "$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$",
            "$\\frac{x^{2}}{a^{2}}-\\frac{y^{2}}{b^{2}}=1.$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 24-25 [Set : 4]",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$।",
            "steps": [
              "$0 < e < 1$ হলে কনিকটি উপবৃত্ত, যার আদর্শ সমীকরণ $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q8",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "$5x^2 + 5y^2 - 12xy + 22x - 26y + 29 = 0$ সমীকরণটি কি নির্দেশ করে?",
          "options": [
            "পরাবৃত্ত",
            "উপবৃত্ত",
            "অধিবৃত্ত",
            "বৃত্ত"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 24-25 [Set : 6]",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "অধিবৃত্ত।",
            "steps": [
              "$a=b=5, h=-6 \\Rightarrow h^2 = 36 > ab = 25$, অর্থাৎ অধিবৃত্ত।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q9",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "কোন শর্তে $a x^{2}+b y^{2}+2 h x y+2 g x+2 f y + c =0$ একটি পরাবৃত্তের সমীকরণ নির্দেশ করবে?",
          "options": [
            "$a b<h^{2}$",
            "$a b=h^{2}$",
            "$a b>h^{2}$",
            "$\\mathrm{abc}=0$"
          ],
          "correctIndex": 1,
          "sourceTag": "FCC 24, JGCC 24, PCC 24",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "$a b=h^{2}$।",
            "steps": [
              "পরাবৃত্তের শর্ত $ab = h^2$ (সাথে $\\Delta \\neq 0$)। (শুদ্ধি নোট: পূর্ণ শর্ত হলো $ab = h^2$ এবং $\\Delta = abc + 2fgh - af^2 - bg^2 - ch^2 \\neq 0$ (অবক্ষয়ী যুগল সরলরেখা বাদ দিতে)।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q10",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "$9x^2 -16y^2 - 104x - 140y + 446 = 0$ বক্র রেখাটির জ্যামিতিক পরিচয় কি?",
          "options": [
            "পরাবৃত্ত",
            "উপবৃত্ত",
            "অধিবৃত্ত",
            "বৃত্ত"
          ],
          "correctIndex": 2,
          "sourceTag": "CB 21, CUET 10-11, CU A 21-22, CU A 20-21, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "অধিবৃত্ত।",
            "steps": [
              "$a=9, b=-16, h=0 \\Rightarrow ab - h^2 = -144 < 0$, যা অধিবৃত্ত।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q11",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "$x = a \\cos \\theta + b \\sin \\theta, y = a \\sin \\theta - b \\cos \\theta$ কোন কনিকের সমীকরণ?",
          "options": [
            "ellipse",
            "parabola",
            "circle",
            "hyperbola"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 20-21",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "circle।",
            "steps": [
              "বর্গ করে যোগ করলে $x^2+y^2 = a^2+b^2$, যা একটি বৃত্ত।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q12",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "y² - 4y- x² + 6x = 12 সমীকরণটি কোন ধরনের কনিক?",
          "options": [
            "বৃত্ত (Circle)",
            "উপবৃত্ত (Ellipse)",
            "পরাবৃত্ত (Parabola)",
            "অধিবৃত্ত (Hyperbola)"
          ],
          "correctIndex": 3,
          "sourceTag": "DU A 18-19",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "অধিবৃত্ত (Hyperbola)।",
            "steps": [
              "$(y-2)^2 - (x-3)^2 = 7 \\Rightarrow \\frac{(y-2)^2}{7} - \\frac{(x-3)^2}{7} = 1$, যা একটি অধিবৃত্ত।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q13",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "$a^{4}x+b^{3}y+c=0$ যেখানে a, b, c ধ্রুবক। সমীকরণটির জ্যামিতিক পরিচয় কোনটি?",
          "options": [
            "সরলরেখা",
            "উপবৃত্ত",
            "পরাবৃত্ত",
            "বৃত্ত"
          ],
          "correctIndex": 0,
          "sourceTag": "JUST 18-19",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "সরলরেখা।",
            "steps": [
              "$x$ ও $y$-এর একঘাত সমীকরণ হওয়ায় এটি সরলরেখা। (শুদ্ধি নোট: এখানে $a, b$ উভয়ই শূন্য নয় ধরে নিলে এটি একটি সরলরেখা।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q14",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "y = √(x−1) বক্ররেখাটির জ্যামিতিক পরিচয়",
          "options": [
            "পরাবৃত্ত",
            "উপবৃত্ত",
            "বৃত্ত",
            "অধিবৃত্ত"
          ],
          "correctIndex": 0,
          "sourceTag": "CU A 15-16",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "পরাবৃত্ত।",
            "steps": [
              "$y^2 = x-1$, যা পরাবৃত্তের (অর্ধ-)অংশ নির্দেশ করে। (শুদ্ধি নোট: $y = \\sqrt{x-1}$ সমীকরণটি কেবল $y \\ge 0$ হওয়ায় এটি $y^2 = x-1$ পরাবৃত্তের উপরের অর্ধেক (অর্ধ-পরাবৃত্ত) নির্দেশ করে।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q15",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "$x^{2}+2x = y$ এর জ্যামিতিক পরিচয় কোনটি ?",
          "options": [
            "বৃত্ত",
            "পরাবৃত্ত",
            "উপবৃত্ত",
            "অধিবৃত্ত"
          ],
          "correctIndex": 1,
          "sourceTag": "CU A 14-15, CU A 12-13",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "পরাবৃত্ত।",
            "steps": [
              "$(x+1)^2 = y+1$, যা পরাবৃত্ত।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q16",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "$5x^{2} + 6y^{2} + 12y = 0$ সমীকরণটি নির্দেশ করে-",
          "options": [
            "অধিবৃত্ত",
            "বৃত্ত",
            "পরাবৃত্ত",
            "উপবৃত্ত"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 13-14",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "উপবৃত্ত।",
            "steps": [
              "$a=5, b=6, h=0$ ($a \\neq b$ ও একই চিহ্ন), তাই উপবৃত্ত।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q17",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "$11 x^{2}+14 y^{2}-4 x y-48 x-24 y+66=0$ সমীকরণটি কী নির্দেশ করে?",
          "options": [
            "বৃত্ত",
            "পরাবৃত্ত",
            "উপবৃত্ত",
            "অধিবৃত্ত"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 18-19",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "উপবৃত্ত।",
            "steps": [
              "$ab - h^2 = 11 \\times 14 - (-2)^2 = 150 > 0$, তাই উপবৃত্ত।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q18",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "$5x^{2}+3y=9$ সমীকরণটির জ্যামিতিক পরিচয় হচ্ছে-",
          "options": [
            "পরাবৃত্ত",
            "যুগল সরল রেখা",
            "উপবৃত্ত",
            "বৃত্ত"
          ],
          "correctIndex": 0,
          "sourceTag": "CU A 10-11",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "পরাবৃত্ত।",
            "steps": [
              "$x^2 = -\\frac{3}{5}(y-3)$, যা পরাবৃত্ত।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q19",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "$7x^{2} -2y² +12xy -2x +4y -7 =0$ সমীকরণটি নির্দেশ করে-",
          "options": [
            "বৃত্ত",
            "উপবৃত্ত",
            "পরাবৃত্ত",
            "অধিবৃত্ত"
          ],
          "correctIndex": 3,
          "sourceTag": "MBSTU A 18-19",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "অধিবৃত্ত।",
            "steps": [
              "$B^2 - 4AC = 12^2 - 4(7)(-2) = 200 > 0$, তাই অধিবৃত্ত।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q20",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "$4x^{2} + 5y^{2} – 16x + 10y + 1 =0$ সমীকরণটি নির্দেশ করে-",
          "options": [
            "বৃত্ত",
            "উপবৃত্ত",
            "পরাবৃত্ত",
            "অধিবৃত্ত"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 11-12 SET 4",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "উপবৃত্ত।",
            "steps": [
              "$h^2 - ab = 0 - 20 = -20 < 0$, তাই উপবৃত্ত।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t1:q21",
          "typeId": 40601,
          "formulaIndex": 0,
          "formulaLabel": "কনিক নির্ণয়",
          "prompt": "$4x^2+py^2=80$ কিসের সমীকরণ? (যেখানে $p>0$ এবং $p\\neq 4$)",
          "options": [
            "বৃত্ত",
            "উপবৃত্ত",
            "অধিবৃত্ত",
            "পরাবৃত্ত"
          ],
          "correctIndex": 1,
          "sourceTag": "RU F 15-16",
          "explanation": {
            "formulaUsed": "কনিক নির্ণয়",
            "whyThisValue": "উপবৃত্ত।",
            "steps": [
              "$\\frac{x^2}{20} + \\frac{y^2}{80/p} = 1$, যেখানে $p>0, p \\neq 4$ হওয়ায় এটি উপবৃত্ত।",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "ch06-conics:t2",
      "mappedTypeId": 40602,
      "title": "পরাবৃত্ত",
      "questions": [
        {
          "signature": "fullmd:math:ch06-conics:t2:q1",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "একটি পরাবৃত্তের শীর্ষ $(4,-3)$, উপকেন্দ্রিক লম্বের দৈর্ঘ্য $4$ এবং অক্ষটি $X$ অক্ষের সমান্তরাল হলে দিকাক্ষের সমীকরণ কোনটি?",
          "options": [
            "$x=3$",
            "$x=4$",
            "$y=5$",
            "$y+3=0$"
          ],
          "correctIndex": 0,
          "sourceTag": "KhU Unit-A 2025-26",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$x=3$।",
            "steps": [
              "শীর্ষ $(4,-3)$, $4a=4 \\Rightarrow a=1$। $(y+3)^2=4(x-4)$। দিকাক্ষ $x-4=-1 \\Rightarrow x=3$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q2",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "পরাবৃত্ত $y^2 = 4ax$ এবং বৃত্ত $x^2 + y^2 + 2bx = 0$ পরস্পরকে স্পর্শ করলে $a$ ও $b$ এর মধ্যে সম্পর্ক হবে-",
          "options": [
            "$ab = 1$",
            "$b^2 = a^2 + 1$",
            "$a + b = 0$",
            "$b = 2a$"
          ],
          "correctIndex": 2,
          "sourceTag": "GST A 25-26",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$a + b = 0$।",
            "steps": [
              "বৃত্ত $(x+b)^2+y^2=b^2$ ও $y^2=4ax$ মূলবিন্দু $(0,0)$-এ সাধারণ স্পর্শক $x=0$ রাখে; চর্চায় $a+b=0$ মার্ক করা আছে। (শুদ্ধি নোট: বৃত্ত $x^2+y^2+2bx=0$ ও পরাবৃত্ত $y^2=4ax$ ছেদ করলে $x^2+(4a+2b)x=0 \\Rightarrow x=0$ অথবা $x=-(4a+2b)$। যেকোনো $a, b \\neq 0$-এর জন্যই মূলবিন্দু $(0,0)$-এ উভয়ের সাধারণ স্পর্শক $x=0$। দ্বিতীয় ছেদবিন্দুটি মূলবিন্দুতে মিলিত হওয়ার শর্ত $2a+b=0$ এবং সমান বক্রতার শর্ত $|b|=2|a|$; চর্চায় $a+b=0$ (যেখানে বৃত্তের কেন্দ্র $(-b,0)$ পরাবৃত্তের উপকেন্দ্র $(a,0)$-এ থাকে) মার্ক করা হয়েছে।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q3",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$x^2 = -10y$ পরাবৃত্তের উপকেন্দ্রিক লম্বের দৈর্ঘ্য হবে-",
          "options": [
            "$5$",
            "$10$",
            "$20$",
            "$25$"
          ],
          "correctIndex": 1,
          "sourceTag": "GST A 25-26",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$10$।",
            "steps": [
              "$4a=10 \\Rightarrow$ উপকেন্দ্রিক লম্বের দৈর্ঘ্য $10$ একক।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q4",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2 = 4x$ পরাবৃত্তের উপরিস্থিত কোনো বিন্দুর উপকেন্দ্রিক দূরত্ব $5$ হলে; ঐ বিন্দুর স্থানাঙ্ক কত হবে?",
          "options": [
            "$(4, \\pm 4)$",
            "$(4, \\pm 5)$",
            "$(4, \\pm 8)$",
            "$(4, \\pm 16)$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(4, \\pm 4)$।",
            "steps": [
              "$a=1$, $x+1=5 \\Rightarrow x=4$, $y=\\pm 4$। বিন্দু $(4, \\pm 4)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q5",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y=2x+b$ রেখাটি $y^2=16x$ পরাবৃত্তের স্পর্শক হলে $b$ এর মান কত?",
          "options": [
            "$1$",
            "$2$",
            "$3$",
            "$4$"
          ],
          "correctIndex": 1,
          "sourceTag": "DRMC 24",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$2$।",
            "steps": [
              "$a=4, m=2 \\Rightarrow b = \\frac{a}{m} = 2$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q6",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2 = 4x + 8y$ পরাবৃত্তের শীর্ষবিন্দুটির স্থানাঙ্ক কত?",
          "options": [
            "$(-4, 4)$",
            "$(4, 4)$",
            "$(4, -4)$",
            "$(-4, -4)$"
          ],
          "correctIndex": 0,
          "sourceTag": "JnU A 25-26",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(-4, 4)$।",
            "steps": [
              "$(y-4)^2=4(x+4) \\Rightarrow$ শীর্ষ $(-4, 4)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q7",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "যদি $5y = x + 50$ রেখাটি $y^2 = 4ax$ পরাবৃত্তের একটি স্পর্শক হয়, তবে তার ফোকাস হবে-",
          "options": [
            "$(1,0)$",
            "$(2,0)$",
            "$(5, 0)$",
            "$(10, 0)$"
          ],
          "correctIndex": 1,
          "sourceTag": "CU A 25-26",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(2,0)$।",
            "steps": [
              "$m=\\frac{1}{5}, c=10 \\Rightarrow a=mc=2 \\Rightarrow$ ফোকাস $(2,0)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q8",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$x^2 = 4(2 - y)$ পরাবৃত্তের দিকাক্ষের সমীকরণ কোনটি?",
          "options": [
            "$y = 2$",
            "$x = 2$",
            "$y = 3$",
            "$x = 3$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 25-26 (Shift-1)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$y = 3$।",
            "steps": [
              "$x^2=-4(y-2) \\Rightarrow a=1$, দিকাক্ষ $y-2=1 \\Rightarrow y=3$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q9",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^{2}=8 x$ পরাবৃত্তের উপকেন্দ্রের স্থানাঙ্ক কত?",
          "options": [
            "$(-2, 0)$",
            "$(2, 0)$",
            "$(0,-2)$",
            "$(0, 2)$"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU B Unit 24-25",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(2, 0)$।",
            "steps": [
              "$4a=8 \\Rightarrow a=2 \\Rightarrow$ উপকেন্দ্র $(2,0)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q10",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "যদি $x = 1$ রেখাটি প্যারাবোলা $y^2 - kx + 8 = 0$ এর নিয়ামক রেখা হয় তবে $k$ এর মান কোনটি?",
          "options": [
            "$\\frac{1}{8}$",
            "$8$",
            "$4$",
            "$\\frac{1}{4}$"
          ],
          "correctIndex": 2,
          "sourceTag": "KhU A 24-25",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$4$।",
            "steps": [
              "$h-a = \\frac{8}{k} - \\frac{k}{4} = 1 \\Rightarrow k^2+4k-32=0 \\Rightarrow k=4, -8$। (শুদ্ধি নোট: দিকাক্ষ $x = 1$ হওয়ার শর্ত $\\frac{8}{k} - \\frac{k}{4} = 1 \\Rightarrow k^2+4k-32=0 \\Rightarrow k = 4, -8$। অপশনে কেবল $k=4$ দেওয়া আছে, তাই গ) সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q11",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^{2}-10 y-2 x+11=0$ পরাবৃত্তের শীর্ষবিন্দু কোনটি?",
          "options": [
            "$(5,-2)$",
            "$(2,-5)$",
            "$(7,-5)$",
            "$(-7,5)$"
          ],
          "correctIndex": 3,
          "sourceTag": "KhU A 24-25",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(-7,5)$।",
            "steps": [
              "$(y-5)^2 = 2(x+7) \\Rightarrow$ শীর্ষ $(-7,5)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q12",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2 + 8x - 2y - 23 = 0$ পরাবৃত্তের নিয়ামক রেখার সমীকরণ কোনটি?",
          "options": [
            "$x - 3 = 0$",
            "$y - 3 = 0$",
            "$x - 5 = 0$",
            "$y - 5 = 0$"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 25-26",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$x - 5 = 0$।",
            "steps": [
              "$(y-1)^2=-8(x-3) \\Rightarrow a=-2$, নিয়ামক $x-3=2 \\Rightarrow x-5=0$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q13",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y = x$ সরলরেখা $y = x^2$ পরাবৃত্তকে যেসব বিন্দুতে ছেদ করে সেগুলোর স্থানাঙ্ক হবে-",
          "options": [
            "$(0, 0)$ এবং $(1, 2)$",
            "$(0, 0)$ এবং $(1, 2)$",
            "$(1, 0)$ এবং $(2, 2)$",
            "$(0, 0)$ এবং $(1, 1)$"
          ],
          "correctIndex": 3,
          "sourceTag": "BUP FST 24-25",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(0, 0)$ এবং $(1, 1)$।",
            "steps": [
              "$x^2=x \\Rightarrow x=0,1 \\Rightarrow$ ছেদবিন্দু $(0,0)$ এবং $(1,1)$। (শুদ্ধি নোট: অপশন ক) এবং খ) উভয়ই হুবহু অভিন্ন $(0, 0)$ এবং $(1, 2)$ (চর্চায় মুদ্রণত্রুটি); তবে সঠিক উত্তর ঘ) $(0, 0)$ এবং $(1, 1)$।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q14",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$(3,2)$ এবং $(-2,-1)$ বিন্দুগামী পরাবৃত্তের অক্ষরেখা $x$ অক্ষ হলে পরাবৃত্তের সমীকরণ নিচের কোনটি হবে?",
          "options": [
            "$5y^2 = 3x - 11$",
            "$y^2 = 3x - 11$",
            "$5y^2 = 3x + 11$",
            "$x^2 = 3x - 11$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 25-26 (Shift-2)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$5y^2 = 3x + 11$।",
            "steps": [
              "$y^2=Px+Q$-এ বিন্দুদ্বয় বসিয়ে $P=\\frac{3}{5}, Q=\\frac{11}{5} \\Rightarrow 5y^2=3x+11$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q15",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2 + 9x + 8y + 7 = 0$ পরাবৃত্তের শীর্ষবিন্দু কত?",
          "options": [
            "$(1,-4)$",
            "$\\left(\\frac{9}{8}, 7\\right)$",
            "$(9,7)$",
            "$(8,7)$"
          ],
          "correctIndex": 0,
          "sourceTag": "Jnu A 24-25(Shift-1)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(1,-4)$।",
            "steps": [
              "$(y+4)^2=-9(x-1) \\Rightarrow$ শীর্ষ $(1,-4)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q16",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2 = 9x$ পরাবৃত্তের উপরিস্থিত কোন বিন্দুর উপকেন্দ্রিক দূরত্ব $8$ হলে; ঐ বিন্দুর স্থানাঙ্ক কত হবে?",
          "options": [
            "$(6, \\pm 4\\sqrt{3})$",
            "$\\left(\\frac{23}{4}, \\pm \\frac{3\\sqrt{23}}{2}\\right)$",
            "$\\left(\\frac{21}{4}, \\pm \\frac{7\\sqrt{3}}{2}\\right)$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$\\left(\\frac{23}{4}, \\pm \\frac{3\\sqrt{23}}{2}\\right)$।",
            "steps": [
              "$a=\\frac{9}{4}$, $x=8-\\frac{9}{4}=\\frac{23}{4}$, $y=\\pm\\frac{3\\sqrt{23}}{2}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q17",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$(x - 4)^2 = -4(y - 5)$ পরাবৃত্তের নিয়ামকের সমীকরণ কোনটি?",
          "options": [
            "$x = 6$",
            "$y = 5$",
            "$x = 5$",
            "$y = 6$"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 25-26 (Shift-2), JU A 24-25 SET-7",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$y = 6$।",
            "steps": [
              "$k=5, a=1 \\Rightarrow$ নিয়ামক $y=5+1=6$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q18",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y = ax - 1$ রেখাটি $y = x^2 + 3$ পরাবৃত্তের স্পর্শক হলে, 'a' এর মান কোনটি?",
          "options": [
            "$\\pm 4$",
            "$\\sqrt{2}$",
            "$-4\\sqrt{2}$",
            "$4\\sqrt{2}$"
          ],
          "correctIndex": 0,
          "sourceTag": "Jnu A 24-25(Shift-2)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$\\pm 4$।",
            "steps": [
              "$x^2-ax+4=0$-এর নিশ্চায়ক $a^2-16=0 \\Rightarrow a=\\pm 4$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q19",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$\\mathrm{x}=2 \\mathrm{t}, \\mathrm{y}=\\mathrm{t}^{2}$ দ্বারা প্রকাশিত পরাবৃত্তের উপকেন্দ্রের স্থানাংক-",
          "options": [
            "$(0,1)$",
            "$(1,0)$",
            "$(2,0)$",
            "$(0,2)$"
          ],
          "correctIndex": 0,
          "sourceTag": "RUET 09-10, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(0,1)$।",
            "steps": [
              "$x^2=4y \\Rightarrow a=1 \\Rightarrow$ উপকেন্দ্র $(0,1)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q20",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$\\mathrm{y}^{2}=4 \\mathrm{P}(\\mathrm{x}-2)$ পরাবৃত্তটি $(3,4)$ বিন্দু দিয়ে অতিক্রম করলে $P$ এর মান কত?",
          "options": [
            "$-4$",
            "$1$",
            "$2$",
            "$4$"
          ],
          "correctIndex": 3,
          "sourceTag": "KhU A 19-20",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$4$।",
            "steps": [
              "$4^2 = 4P(3-2) \\Rightarrow P = 4$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q21",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$x^{2}+12 y=0$ পরাবৃত্তের নিয়ামকের সমীকরণ-",
          "options": [
            "$x = 3$",
            "$y = 3$",
            "$x = -3$",
            "$y = -3$"
          ],
          "correctIndex": 1,
          "sourceTag": "GST A 24-25",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$y = 3$।",
            "steps": [
              "$x^2=-12y \\Rightarrow a=3 \\Rightarrow$ নিয়ামক $y=3$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q22",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2=4px$ পরাবৃত্তটি $(3,-2)$ বিন্দু দিয়ে অতিক্রম করলে উপকেন্দ্রের স্থানাঙ্ক-",
          "options": [
            "$(4,0)$",
            "$(1/4, 0)$",
            "$(3, 0)$",
            "$(1/3, 0)$"
          ],
          "correctIndex": 3,
          "sourceTag": "GST A 24-25",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(1/3, 0)$।",
            "steps": [
              "$(-2)^2 = 4p(3) \\Rightarrow p = \\frac{1}{3} \\Rightarrow$ উপকেন্দ্র $(\\frac{1}{3}, 0)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q23",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2 = 16x$ পরাবৃত্তের নিয়ামক রেখা কোনটি?",
          "options": [
            "$x = 4$",
            "$x = -4$",
            "$x = 4\\sqrt{2}$",
            "$x = -4\\sqrt{2}$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$x = -4$।",
            "steps": [
              "$a=4 \\Rightarrow$ নিয়ামক $x=-4$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q24",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2 = 4x + 3y - 7$ পরাবৃত্তটির (parabola) উপকেন্দ্রিক লম্বের দৈর্ঘ্য কত?",
          "options": [
            "$8$",
            "$4$",
            "$16$",
            "$12$"
          ],
          "correctIndex": 1,
          "sourceTag": "Jnu A 24-25 (Shift-3)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$4$।",
            "steps": [
              "$\\left(y-\\frac{3}{2}\\right)^2=4\\left(x-\\frac{19}{16}\\right) \\Rightarrow$ উপকেন্দ্রিক লম্বের দৈর্ঘ্য $4$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q25",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "একটি পরাবৃত্তের দিকাক্ষের সমীকরণ $x - 1 = 0$ এবং শীর্ষবিন্দু $(3,0)$ হলে পরাবৃত্তের সমীকরণ কোনটি?",
          "options": [
            "$y^{2}=4(x-3)$",
            "$y^{2}=8(x+3)$",
            "$y^{2}=8(x-3)$",
            "None"
          ],
          "correctIndex": 2,
          "sourceTag": "SUST A 12-13, FET 20-21",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$y^{2}=8(x-3)$।",
            "steps": [
              "$a=3-1=2 \\Rightarrow y^2=8(x-3)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q26",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "যে পরাবৃত্তের শীর্ষবিন্দু মূলবিন্দুতে এবং অক্ষ $x$-অক্ষ বরাবর এবং উপকেন্দ্র $(3, 0)$ বিন্দুতে, তার সমীকরণ কোনটি?",
          "options": [
            "$y^2 = 4x$",
            "$y^2 = 9x$",
            "$y^2 = 12x$",
            "$y^2 = 16x$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU 25-26 (A Unit-Set Q)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$y^2 = 12x$।",
            "steps": [
              "$a=3 \\Rightarrow y^2=12x$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q27",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2 + 4x + 2y - 8 = 0$ পরাবৃত্তের শীর্ষবিন্দু হবে-",
          "options": [
            "$\\left(\\frac{9}{4},-1\\right)$",
            "$\\left(-\\frac{9}{4}, 1\\right)$",
            "$(0,2)$",
            "$(2,0)$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 24-25, DU A 16-17",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$\\left(\\frac{9}{4},-1\\right)$।",
            "steps": [
              "$(y+1)^2 = -4\\left(x-\\frac{9}{4}\\right) \\Rightarrow$ শীর্ষবিন্দু $\\left(\\frac{9}{4}, -1\\right)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q28",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2 =-4ax$ পরাবৃত্তের নিয়ামকের সমীকরণ কোনটি?",
          "options": [
            "$x + a = 0$",
            "$x - a = 0$",
            "$y + a = 0$",
            "$y - a = 0$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 24-25 [Set : 4]",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$x - a = 0$।",
            "steps": [
              "নিয়ামক $x=a \\Rightarrow x-a=0$। (শুদ্ধি নোট: আদর্শভাবে $a > 0$ ধরে নিয়ামকের সমীকরণ $x = a \\Rightarrow x - a = 0$।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q29",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$x^{2}+8 x+2 y+7=0$ পরাবৃত্তের শীর্ষবিন্দুর স্থানাংক হবে-",
          "options": [
            "$\\left(-4, \\frac{9}{2}\\right)$",
            "$(-4,9)$",
            "$(9,-4)$",
            "$\\left(-\\frac{9}{2}, 4\\right)$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$\\left(-4, \\frac{9}{2}\\right)$।",
            "steps": [
              "$(x+4)^2=-2\\left(y-\\frac{9}{2}\\right) \\Rightarrow$ শীর্ষ $\\left(-4,\\frac{9}{2}\\right)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q30",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2=8x$ পরাবৃত্তের উপরস্থিত কোন বিন্দুর ফোকাস দূরত্ব $8$ হলে ঐ বিন্দুর স্থানাঙ্ক-",
          "options": [
            "$(3,7)$",
            "$(\\pm 2\\sqrt{3},4)$",
            "$(6,\\pm 4\\sqrt{3})$",
            "$(1,5)$"
          ],
          "correctIndex": 2,
          "sourceTag": "BUP FST 20-21, IU D 18-19",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(6,\\pm 4\\sqrt{3})$।",
            "steps": [
              "$a=2, x+2=8 \\Rightarrow x=6, y=\\pm 4\\sqrt{3}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q31",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$5x^2 + 15x - 10y - 4 = 0$ পরাবৃত্তের নিয়ামকের সমীকরণ কোনটি?",
          "options": [
            "$40x + 81 = 0$",
            "$2x + 3 = 0$",
            "$40y + 81 = 0$",
            "$40y + 41 = 0$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 24-25 [Set : 6]",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$40y + 81 = 0$।",
            "steps": [
              "$\\left(x+\\frac{3}{2}\\right)^2=2\\left(y+\\frac{61}{40}\\right) \\Rightarrow a=\\frac{1}{2}$, নিয়ামক $y = -\\frac{61}{40}-\\frac{1}{2} \\Rightarrow 40y+81=0$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q32",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$2y^2=5x$ পরাবৃত্তের (parabola) উপকেন্দ্রের স্থানাংক কত?",
          "options": [
            "$(1,0)$",
            "$(5/8,0)$",
            "$(5,0)$",
            "$(8,0)$"
          ],
          "correctIndex": 1,
          "sourceTag": "CU A 21-22",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(5/8,0)$।",
            "steps": [
              "$y^2=\\frac{5}{2}x \\Rightarrow a=\\frac{5}{8} \\Rightarrow$ উপকেন্দ্র $\\left(\\frac{5}{8},0\\right)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q33",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$x^2 - 8x + 4y - 4 = 0$ কণিকটির দিকাক্ষের পাদবিন্দুর স্থানাঙ্ক",
          "options": [
            "$(4, 6)$",
            "$(4,-6)$",
            "$(-4,-6)$",
            "$(6, 4)$"
          ],
          "correctIndex": 0,
          "sourceTag": "GST A 22-23",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(4, 6)$।",
            "steps": [
              "$(x-4)^2=-4(y-5)$, শীর্ষ $(4,5)$, $a=1$, দিকাক্ষের পাদবিন্দু $(4,6)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q34",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "যে কণিকের প্যারামিতিক সমীকরণ $x = 3 + at^2,\\ y = 2at$ সেটার শীর্ষবিন্দুর স্থানাঙ্ক-",
          "options": [
            "$(0, 0)$",
            "$(2, 0)$",
            "$(3, 0)$",
            "$(2, 3)$"
          ],
          "correctIndex": 2,
          "sourceTag": "GST A 22-23",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(3, 0)$।",
            "steps": [
              "$y^2=4a(x-3) \\Rightarrow$ শীর্ষ $(3,0)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q35",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$2 \\mathrm{x}=\\mathrm{y}^{2}+8 \\mathrm{y}+22$ পরাবৃত্তের শীর্ষবিন্দুর স্থানাঙ্ক কোনটি?",
          "options": [
            "$(3,-4)$",
            "$(-3,4)$",
            "$(-3,-3)$",
            "$(3,4)$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(3,-4)$।",
            "steps": [
              "$(y+4)^2=2(x-3) \\Rightarrow$ শীর্ষ $(3,-4)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q36",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2=-8x$ ও $x^2 = 16y$ পরাবৃত্ত দুইটির উপকেন্দ্রদ্বয়ের মধ্যবর্তী দূরত্ব কোনটি?",
          "options": [
            "$0$",
            "$\\sqrt{2}$",
            "$2 \\sqrt{5}$",
            "$6$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$2 \\sqrt{5}$।",
            "steps": [
              "$(-2,0)$ ও $(0,4)$ এর দূরত্ব $=\\sqrt{4+16}=2\\sqrt{5}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q37",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$u$ ও $a$ ধ্রুবক হলে, $y^2 = u^2 + 2as$ এর লেখচিত্র হবে?",
          "options": [
            "সরলরেখা",
            "পরাবৃত্ত",
            "অধিবৃত্ত",
            "উপবৃত্ত"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 24-25 SET-7",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "পরাবৃত্ত।",
            "steps": [
              "$y^2=2a\\left(s+\\frac{u^2}{2a}\\right)$, যা পরাবৃত্ত।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q38",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "যদি $y = 2x + 2$ রেখা $y^2 = 4ax$ পরাবৃত্তকে স্পর্শ করে তবে এর উপকেন্দ্রিক লম্বের দৈর্ঘ্য কত ?",
          "options": [
            "$4$",
            "$16$",
            "$36$",
            "$32$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 15-16 SET 1, অসীম স্যার",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$16$।",
            "steps": [
              "$a=mc=4 \\Rightarrow 4a=16$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q39",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2 = 8x + 2y - 9$ পরাবৃত্তটির উপকেন্দ্রের স্থানাঙ্ক কত?",
          "options": [
            "$(3, 1)$",
            "$(3, 0)$",
            "$(-1,1)$",
            "$(2, 0)$"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 21-22",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(3, 1)$।",
            "steps": [
              "$(y-1)^2=8(x-1)$, শীর্ষ $(1,1)$, $a=2 \\Rightarrow$ উপকেন্দ্র $(3,1)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q40",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^{2}=3x$ এবং $x^{2}=3y$ পরাবৃত্তদ্বয়ের ছেদ বিন্দু দিয়ে গমনকারী সরলরেখার ঢাল কত?",
          "options": [
            "-1",
            "1",
            "2",
            "3"
          ],
          "correctIndex": 1,
          "sourceTag": "GST A 21-22",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "1।",
            "steps": [
              "ছেদবিন্দুদ্বয় $(0,0)$ ও $(3,3)$, তাই সরলরেখার ঢাল $= \\frac{3-0}{3-0} = 1$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q41",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$\\mathrm{y}^{2}=4 \\mathrm{ax}$ পরাবৃত্তের $\\left(\\mathrm{at}^{2}, 2 \\mathrm{at}\\right)$ বিন্দুতে স্পর্শকের ঢাল কত?",
          "options": [
            "$\\mathrm{t}$",
            "$\\frac{1}{\\mathrm{t}}$",
            "$\\frac{2}{\\mathrm{t}}$",
            "$\\frac{3}{\\mathrm{t}}$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$\\frac{1}{\\mathrm{t}}$।",
            "steps": [
              "$\\frac{dy}{dx} = \\frac{2a}{y} = \\frac{2a}{2at} = \\frac{1}{t}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q42",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$r(1 + \\cos\\theta) = 2$ এর কার্টেসীয় সমীকরণ-",
          "options": [
            "$x^2 + y^2 + x - 2 = 0$",
            "$y^2 - 4x = 4$",
            "$x^2 + 4x = 2$",
            "$y^2 + 4x = 4$"
          ],
          "correctIndex": 3,
          "sourceTag": "GST A 21-22",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$y^2 + 4x = 4$।",
            "steps": [
              "$r + x = 2 \\Rightarrow x^2 + y^2 = (2-x)^2 \\Rightarrow y^2 + 4x = 4$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q43",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$6y+14=0$ সরলরেখাটি $3x^{2}-4y+6x-5=0$ কনিকটির কি নির্দেশ করে?",
          "options": [
            "উপকেন্দ্রিক লম্বের",
            "স্পর্শকের",
            "অভিলম্বের",
            "নিয়ামকের"
          ],
          "correctIndex": 3,
          "sourceTag": "BUP FST 18 19",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "নিয়ামকের।",
            "steps": [
              "$(x+1)^2 = \\frac{4}{3}(y+2) \\Rightarrow a = \\frac{1}{3}$, নিয়ামক $y+2 = -\\frac{1}{3} \\Rightarrow 3y+7=0 \\Rightarrow 6y+14=0$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q44",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$2x = y^2 + 8y + 22$ পরাবৃত্তের শীর্ষবিন্দুর স্থানাঙ্ক হবে-",
          "options": [
            "(3,-4)",
            "(-3,4)",
            "(-3,-4)",
            "(3,4)"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 20-21",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "(3,-4)।",
            "steps": [
              "$(y+4)^2 = 2(x-3) \\Rightarrow$ শীর্ষবিন্দু $(3,-4)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q45",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$x+ 2y- 1= 0$ রেখার উপর লম্ব এবং $y^2 = 12x$ পরাবৃত্তকেস্পর্শ করে এরূপ রেখার সমীকরণ কোনটি?",
          "options": [
            "4x + 2y +3 = 0",
            "4x - 2y -3 = 0",
            "4x - 2y +3 = 0",
            "4x + 2y -3 = 0"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "4x - 2y +3 = 0।",
            "steps": [
              "লম্বরেখা $y=2x+k$, $a=3, m=2 \\Rightarrow k=\\frac{3}{2} \\Rightarrow 4x-2y+3=0$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q46",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^{2}-4x - 4y + 16 = 0$ পরাবৃত্তের নিয়ামকের সমীকরণ কোনটি?",
          "options": [
            "y-2 = 0",
            "x+2 =0",
            "y +2 = 0",
            "x-2 = 0"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 2024-25 Set 13",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "x-2 = 0।",
            "steps": [
              "$(y-2)^2 = 4(x-3)$, $a=1 \\Rightarrow$ নিয়ামক $x-3=-1 \\Rightarrow x-2=0$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q47",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$x^2 + 12x +3y = 0$ পরাবৃত্তের শীর্ষবিন্দুকোনটি?",
          "options": [
            "(-6,-12)",
            "(6, 12)",
            "(-6, 12)",
            "(6,-12)"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "(-6, 12)।",
            "steps": [
              "$(x+6)^2 = -3(y-12) \\Rightarrow$ শীর্ষবিন্দু $(-6, 12)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q48",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "এরূপ একটি পরাবৃত্তের সমীকরণ নির্ণয় কর, যার শীর্ষ (4, -3) বিন্দুতে অবস্থিত, উপকেন্দ্রিক লম্বের দৈর্ঘ্য 4 এবং যার অক্ষরেখা x অক্ষের সমান্তরাল।",
          "options": [
            "$y^{2}-4x+6y+25=0$",
            "$x^{2}-4y-8x+4=0$",
            "$y^{2}-16x+6y+73=0$",
            "None of these"
          ],
          "correctIndex": 0,
          "sourceTag": "BUP FST 17-18, CUET 10-11, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$y^{2}-4x+6y+25=0$।",
            "steps": [
              "$(y+3)^2 = 4(x-4) \\Rightarrow y^2 - 4x + 6y + 25 = 0$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q49",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^{2}-6x+4y+11=0$ পরাবৃত্তের অক্ষের সমীকরণ কোনটি?",
          "options": [
            "y=0",
            "y+2=0",
            "6x-7=0",
            "x=0"
          ],
          "correctIndex": 1,
          "sourceTag": "NSTU A 19-20, JU A 24-25 SET-2, JU A 24-25 SET-10",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "y+2=0।",
            "steps": [
              "$(y+2)^2 = 6\\left(x-\\frac{7}{6}\\right) \\Rightarrow$ অক্ষের সমীকরণ $y+2=0$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q50",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$(y+\\sqrt{3})^{2}=8(x+3)$ পরাবৃত্তের উপকেন্দ্রের পোলার স্থানাংক কোনটি?",
          "options": [
            "$\\left(2,-\\frac{\\pi}{3}\\right)$",
            "$\\left(2 \\sqrt{3}, \\frac{\\pi}{3}\\right)$",
            "$\\left(2, \\frac{4 \\pi}{3}\\right)$",
            "$\\left(2 \\sqrt{3}, \\frac{\\pi}{6}\\right)$"
          ],
          "correctIndex": 2,
          "sourceTag": "GST A 20-21",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$\\left(2, \\frac{4 \\pi}{3}\\right)$।",
            "steps": [
              "উপকেন্দ্র $(-1, -\\sqrt{3})$, পোলার স্থানাঙ্ক $\\left(2, \\frac{4\\pi}{3}\\right)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q51",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$3x^{2}-4y+6x-5=0$ পরাবৃত্তের দিকাক্ষের সমীকরণ নির্ণয় কর-",
          "options": [
            "3y+7=0",
            "x=-7",
            "x+y=0",
            "x=y-3"
          ],
          "correctIndex": 0,
          "sourceTag": "CU A 18-19",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "3y+7=0।",
            "steps": [
              "$(x+1)^2 = \\frac{4}{3}(y+2)$, $a=\\frac{1}{3} \\Rightarrow$ দিকাক্ষ $y+2+\\frac{1}{3}=0 \\Rightarrow 3y+7=0$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q52",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2 - 4y - 4x + 16 = 0$ পরাবৃত্তের উপকেন্দ্র কোনটি?",
          "options": [
            "(4, 2)",
            "(2, 4)",
            "(2, 0)",
            "(0, 4)"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 23-24 SET-N",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "(4, 2)।",
            "steps": [
              "$(y-2)^2 = 4(x-3) \\Rightarrow$ উপকেন্দ্র $(3+1, 2) = (4, 2)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q53",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2 = 4px$ পরাবৃত্তের $(pt^2, 2pt)$ বিন্দুতে স্পর্শকের ঢাল কত হবে?",
          "options": [
            "$-1/t$",
            "$-1/t^2$",
            "$1/t$",
            "$t$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 21-22 (SET 1)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$1/t$।",
            "steps": [
              "$\\frac{dy}{dx} = \\frac{2p}{y} = \\frac{2p}{2pt} = \\frac{1}{t}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q54",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "(1, 0) বিন্দু এবং $x +1 = 0$ সরলরেখা থেকে সমদূরবর্তী বিন্দুসমূহের সেট যে সঞ্চারপথ গঠন করে তার সমীকরণ হবে-",
          "options": [
            "$x^2=2y$",
            "$y^2=4x$",
            "$x^2=4y$",
            "$y^2=2x$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 23-24 SET-L",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$y^2=4x$।",
            "steps": [
              "$(x-1)^2 + y^2 = (x+1)^2 \\Rightarrow y^2 = 4x$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q55",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$5y^{2} + 2x = 0$ পরাবৃত্তের দিকাক্ষের সমীকরণ.......।",
          "options": [
            "10x + 1 = 0",
            "10x - 1 = 0",
            "y = -3",
            "y = 3"
          ],
          "correctIndex": 1,
          "sourceTag": "CU A 16-17",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "10x - 1 = 0।",
            "steps": [
              "$y^2 = -\\frac{2}{5}x = -4 \\cdot \\frac{1}{10}x \\Rightarrow$ দিকাক্ষ $x = \\frac{1}{10} \\Rightarrow 10x - 1 = 0$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q56",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^{2} = 8x - 8y$ পরাবৃত্তের নিয়ামকের সমীকরণ কোনটি?",
          "options": [
            "x-4=0",
            "x+ 4 = 0",
            "y+4= 0",
            "y-4=0"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 21-22 (SET 2)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "x+ 4 = 0।",
            "steps": [
              "$(y+4)^2 = 8(x+2)$, $a=2 \\Rightarrow$ নিয়ামক $x+2=-2 \\Rightarrow x+4=0$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q57",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2-4y-4x + 16 = 0$ পরাবৃত্তের উপকেন্দ্রিক লম্ব কোনটি?",
          "options": [
            "4",
            "2",
            "3",
            "16"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 23-24 SET-L",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "4।",
            "steps": [
              "$(y-2)^2 = 4(x-3) \\Rightarrow$ উপকেন্দ্রিক লম্বের দৈর্ঘ্য $4$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q58",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2 - 4y - 4x + 16 = 0$ পরাবৃত্তের শীর্ষবিন্দু কোনটি?",
          "options": [
            "(3, 2)",
            "(2, 3)",
            "(3, 0)",
            "(0, 2)"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 23-24 SET-Q",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "(3, 2)।",
            "steps": [
              "$(y-2)^2 = 4(x-3) \\Rightarrow$ শীর্ষবিন্দু $(3, 2)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q59",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$x^2 - 8x + 2y + 7 = 0$ পরাবৃত্তের শীর্ষবিন্দু হবে-",
          "options": [
            "$(0, 0)$",
            "$(4, \\frac{9}{2})$",
            "$(-4, -\\frac{9}{2})$",
            "$(1, 2)$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 20-21 (SET 1)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(4, \\frac{9}{2})$।",
            "steps": [
              "$(x-4)^2 = -2\\left(y-\\frac{9}{2}\\right) \\Rightarrow$ শীর্ষবিন্দু $\\left(4, \\frac{9}{2}\\right)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q60",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y=3 x+1$ রেখাটি $y^{2}=4 a x$ পরাবৃত্তকে স্পর্শ করলে পরাবৃত্তটির উপকেন্দ্রিক লম্বের দৈর্ঘ্য কোনটি?",
          "options": [
            "10 একক",
            "11 একক",
            "12 একক",
            "13 একক"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 22-23 SET-G",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "12 একক।",
            "steps": [
              "$a = cm = 1 \\times 3 = 3 \\Rightarrow |4a| = 12$ একক।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q61",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2=9x$ পরাবৃত্তের ( 4, 6) বিন্দুতে অঙ্কিত স্পর্শকের সমীকরণ কোনটি?",
          "options": [
            "$3x+4y+12=0$",
            "$3x-4y+12=0$",
            "$3x-4y+6=0$",
            "$3x+4y+11=0$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 22-23 SET-G",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$3x-4y+12=0$।",
            "steps": [
              "$y \\cdot 6 = \\frac{9}{2}(x+4) \\Rightarrow 12y = 9x + 36 \\Rightarrow 3x - 4y + 12 = 0$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q62",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$x^{2}+4x+4y=0$ পরাবৃত্তটির শীর্ষবিন্দু কোনটি?",
          "options": [
            "(2,1)",
            "(-2,1)",
            "(2,-1)",
            "(-2,-1)"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 20-21 (SET 2)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "(-2,1)।",
            "steps": [
              "$(x+2)^2 = -4(y-1) \\Rightarrow$ শীর্ষবিন্দু $(-2, 1)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q63",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$5x^2+15x-10y-4=0$ পরাবৃত্তটির নিয়ামকের সমীকরণ কোনটি?",
          "options": [
            "40x +81=0",
            "40y + 81 = 0",
            "40y +41 = 0",
            "40x +41 =0"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 22-23 SET-P",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "40y + 81 = 0।",
            "steps": [
              "$\\left(x+\\frac{3}{2}\\right)^2 = 2\\left(y+\\frac{61}{40}\\right) \\Rightarrow a = \\frac{1}{2}$, নিয়ামক $40y + 81 = 0$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q64",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2=4px$ পরাবৃত্তটি (3, 2) বিন্দু দিয়ে গমন করলে উপকেন্দ্রিক লম্বের দৈর্ঘ্য কত একক?",
          "options": [
            "$\\frac{4}{3}$",
            "4",
            "3",
            "3/2"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 22-23 SET-P",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$\\frac{4}{3}$।",
            "steps": [
              "$4 = 12p \\Rightarrow p = \\frac{1}{3} \\Rightarrow 4p = \\frac{4}{3}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q65",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^{2} = 10x$ পরাবৃত্তের নাভিলম্বের দৈর্ঘ্য কত?",
          "options": [
            "8",
            "10",
            "0",
            "5"
          ],
          "correctIndex": 1,
          "sourceTag": "CU A 13-14, CU A 10-11",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "10।",
            "steps": [
              "$|4a| = 10$ একক।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q66",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$x^2 + 4x + 4y = 0$ পরাবৃত্তটির শীর্ষবিন্দুর স্থানাংক হবে-",
          "options": [
            "(-2, 1)",
            "(2,-1)",
            "(1, -2)",
            "(-1, 2)"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 19-20 (Group-1)",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "(-2, 1)।",
            "steps": [
              "$(x+2)^2 = -4(y-1) \\Rightarrow$ শীর্ষ $(-2, 1)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q67",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2 -8x -6y-23 = 0$ পরাবৃত্তের উপকেন্দ্রে স্থানাঙ্ক কত?",
          "options": [
            "(-2,3)",
            "(-4,3)",
            "(0,3)",
            "(-6,3)"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 21-22 SET M",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "(-2,3)।",
            "steps": [
              "$(y-3)^2 = 8(x+4)$, $a=2 \\Rightarrow$ উপকেন্দ্র $(-4+2, 3) = (-2, 3)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q68",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^{2}+ 8x - 2y - 23 = 0$ পরাবৃত্ত (Parabola) এর উপকেন্দ্র (Focus) কোনটি?",
          "options": [
            "(1, 2)",
            "(5, 1)",
            "(3, 1)",
            "(1, 1)"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 20-21 SET A",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "(1, 1)।",
            "steps": [
              "$(y-1)^2 = -8(x-3)$, $a=-2 \\Rightarrow$ উপকেন্দ্র $(3-2, 1) = (1, 1)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q69",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$5x^2+15x-10y-4=0$ পরাবৃত্তের নিয়ামকের সমীকরণ-",
          "options": [
            "$40x+81=0$",
            "$2x+3=0$",
            "$40y+81=0$",
            "$40y+41=0$"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 14-15",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$40y+81=0$।",
            "steps": [
              "$\\left(x+\\frac{3}{2}\\right)^2 = 2\\left(y+\\frac{61}{40}\\right) \\Rightarrow$ নিয়ামক $40y + 81 = 0$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q70",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^{2}- 4x - 4y + 16 = 0$ পরাবৃত্ত (parabola) এর উপকেন্দ্র (focus) কোনটি?",
          "options": [
            "(-4,-2)",
            "(6, 2)",
            "(4, 2)",
            "(2, 4)"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 20-21 SET C",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "(4, 2)।",
            "steps": [
              "$(y-2)^2 = 4(x-3) \\Rightarrow$ উপকেন্দ্র $(4, 2)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q71",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^{2} = 4ax$ পরাবৃত্ত এবং $y = x$ সরলরেখা দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল-",
          "options": [
            "$\\frac{4}{3} a^{2}$",
            "$\\frac{7}{3} a^{2}$",
            "$\\frac{8}{3} a^{2}$",
            "$\\frac{4}{3}$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 14-15",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$\\frac{8}{3} a^{2}$।",
            "steps": [
              "ক্ষেত্রফল $= \\frac{8a^2}{3m^3} = \\frac{8}{3}a^2$। (শুদ্ধি নোট: অফ-টাইপ (ক্রস-টাইপ) প্রশ্ন — এটি পরাবৃত্ত ও সরলরেখা দ্বারা আবদ্ধ ক্ষেত্রফল নির্ণয়ের (টাইপ ৫ ধরনের) প্রশ্ন; তবে উত্তর $\\frac{8}{3}a^2$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q72",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$x^{2} – 4x + 12y – 40 = 0$ পরাবৃত্তের উপকেন্দ্রিক লম্বের দৈর্ঘ্য কত?",
          "options": [
            "12",
            "8",
            "6",
            "4"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 18-10 SET D, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "12।",
            "steps": [
              "$(x-2)^2 = -12\\left(y-\\frac{11}{3}\\right) \\Rightarrow$ উপকেন্দ্রিক লম্বের দৈর্ঘ্য $12$। (শুদ্ধি নোট: ট্যাগে JU A 18-10 সম্ভবত JU A 18-19-এর মুদ্রণত্রুটি; তবে উত্তর 12 সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q73",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$x^{2}= - 4ay, a>0$ অক্ষরেখা কোনদিকে অবস্থিত?",
          "options": [
            "x অক্ষের উপর",
            "y অক্ষের ডান দিকে",
            "y অক্ষের বাম দিকে",
            "x অক্ষের নিচে"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 13-14",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "x অক্ষের নিচে।",
            "steps": [
              "$y = -\\frac{x^2}{4a} \\le 0$, তাই পরাবৃত্তটি $x$-অক্ষের নিচে অবস্থিত।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q74",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$x^2+4x+2y=0$ পরাবৃত্তের শীর্ষবিন্দু হবে-",
          "options": [
            "$(2,-2)$",
            "$(-2,-2)$",
            "$(-2,2)$",
            "$(2,2)$"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 12-13",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(-2,2)$।",
            "steps": [
              "$(x+2)^2 = -2(y-2) \\Rightarrow$ শীর্ষবিন্দু $(-2, 2)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q75",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^{2}=9x+6y$ পরাবৃত্তটির শীর্ষ বিন্দু কোনটি?",
          "options": [
            "(-1,3)",
            "(3,1)",
            "(-1,-3)",
            "(1,3)"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 17-18 SET 1",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "(-1,3)।",
            "steps": [
              "$(y-3)^2 = 9(x+1) \\Rightarrow$ শীর্ষ $(-1, 3)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q76",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^{2}= 4y + 4x - 16$ পরাবৃত্তের উপকেন্দ্র কোনটি?",
          "options": [
            "(3,2)",
            "(2,3)",
            "(4,2)",
            "(2,4)"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 12-13",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "(4,2)।",
            "steps": [
              "$(y-2)^2 = 4(x-3) \\Rightarrow$ উপকেন্দ্র $(4, 2)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q77",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y = \\alpha x - 1$ রেখাটি $y = x^{2} + 3$ পরাবৃত্তের স্পর্শক হলে $\\alpha$ এর মান কোনটি?",
          "options": [
            "$\\pm 4$",
            "$\\sqrt{2}$",
            "$- 4 \\sqrt{2}$",
            "$4 \\sqrt{2}$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 17-18 SET 5",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$\\pm 4$।",
            "steps": [
              "$x^2 - \\alpha x + 4 = 0$-এর নিশ্চায়ক $0 \\Rightarrow \\alpha = \\pm 4$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q78",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^{2}= 4px$ পরাবৃত্তে $x=p$ হলে উপকেন্দ্রিক লম্বের দৈর্ঘ্য কত?",
          "options": [
            "2p",
            "4p",
            "$4p^{2}$",
            "3p"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 11-12",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "4p।",
            "steps": [
              "উপকেন্দ্রিক লম্বের দৈর্ঘ্য $= 4p$। (শুদ্ধি নোট: এটি প্রশ্ন ৯২-এর পুনর্বার মুদ্রিত রূপ; অপশনে 2P, 4P, 3D মুদ্রণত্রুটি আছে (হওয়া উচিত 2p, 4p, 3p)।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q79",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$x^2-8x+4y+24=0$ পরাবৃত্তের শীর্ষবিন্দুর স্থানাংক-",
          "options": [
            "$(-4,2)$",
            "$(4,-2)$",
            "$(4,5)$",
            "$(5,4)$"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 11-12",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(4,-2)$।",
            "steps": [
              "$(x-4)^2 = -4(y+2) \\Rightarrow$ শীর্ষবিন্দু $(4, -2)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q80",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^{2}=4x$ পরাবৃত্ত এবং $y=x$ সরলরেখা দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত?",
          "options": [
            "5/8",
            "3/8",
            "8/3",
            "2/5"
          ],
          "correctIndex": 2,
          "sourceTag": "RU H 16-17",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "8/3।",
            "steps": [
              "ক্ষেত্রফল $= \\frac{8(1)^2}{3(1)^3} = \\frac{8}{3}$। (শুদ্ধি নোট: অফ-টাইপ (ক্রস-টাইপ) প্রশ্ন — এটি ক্ষেত্রফল নির্ণয়ের (টাইপ ৫ ধরনের) প্রশ্ন; তবে উত্তর 8/3 সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q81",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2=4x+8y$ পরাবৃত্তটির শীর্ষবিন্দুর স্থানাঙ্ক-",
          "options": [
            "$(4,4)$",
            "$(-4,-4)$",
            "$(4,-4)$",
            "$(-4,4)$"
          ],
          "correctIndex": 3,
          "sourceTag": "DU A 09-10",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(-4,4)$।",
            "steps": [
              "$(y-4)^2 = 4(x+4) \\Rightarrow$ শীর্ষবিন্দু $(-4, 4)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q82",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^{2}= 4x$ এবং $x^{2}= 4y$ পরাবৃত্তদ্বয়ের উভয়কে স্পর্শ করে এরূপ সরলরেখা কোনটি?",
          "options": [
            "y + x + 1 = 0",
            "y - x + 1 = 0",
            "y - x - 1 = 0",
            "y + x - 1 = 0"
          ],
          "correctIndex": 0,
          "sourceTag": "RU H 12-13",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "y + x + 1 = 0।",
            "steps": [
              "সাধারণ স্পর্শক $x+y+1=0$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q83",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "যে পরাবৃত্তের উপকেন্দ্রের স্থানাংক (4,0) এবং নিয়ামক (দিকাক্ষ) $x + 2 = 0$, তার সমীকরণ-",
          "options": [
            "$y^{2}=4(x-1)$",
            "$y^{2}=6(x-2)$",
            "$y^{2}=10(x-3)$",
            "$y^{2}=12(x-1)$"
          ],
          "correctIndex": 3,
          "sourceTag": "DU A 08-09",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$y^{2}=12(x-1)$।",
            "steps": [
              "শীর্ষ $(1,0)$, $a=3 \\Rightarrow y^2 = 12(x-1)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q84",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^{2} = 16x$ পরাবৃত্তের শীর্ষবিন্দু A এবং উপকেন্দ্রিক লম্বের প্রান্ত বিন্দু P Q হলে $\\Delta APQ$ এর ক্ষেত্রফল নির্ণয় কর।",
          "options": [
            "16 বর্গ একক",
            "32 বর্গ একক",
            "64 বর্গ একক",
            "25 বর্গ একক"
          ],
          "correctIndex": 1,
          "sourceTag": "RU H 10-11",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "32 বর্গ একক।",
            "steps": [
              "$a=4$, $A(0,0), P(4,8), Q(4,-8) \\Rightarrow$ ক্ষেত্রফল $= \\frac{1}{2} \\times 16 \\times 4 = 32$ বর্গ একক।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q85",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$3x^{2} + 6x - 4y -5 =0$ পরাবৃত্তের শীর্ষ বিন্দু-",
          "options": [
            "(-1, -5/3)",
            "(1, 8/3)",
            "(1, 2)",
            "(-1, -2)"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 11-12 SET 1",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "(-1, -2)।",
            "steps": [
              "$(x+1)^2 = \\frac{4}{3}(y+2) \\Rightarrow$ শীর্ষ $(-1, -2)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q86",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y^2 = 4x + 8y$ পরাবৃত্তের শীর্ষবিন্দুর স্থানাঙ্ক কত?",
          "options": [
            "$(4, 4)$",
            "$(-4, -4)$",
            "$(4, -4)$",
            "$(-4, 4)$"
          ],
          "correctIndex": 3,
          "sourceTag": "FCC 23, RU F 14-15",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "$(-4, 4)$।",
            "steps": [
              "$(y-4)^2 = 4(x+4) \\Rightarrow$ শীর্ষ $(-4, 4)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t2:q87",
          "typeId": 40602,
          "formulaIndex": 0,
          "formulaLabel": "পরাবৃত্ত",
          "prompt": "$y = 3x + 1$ ও $y^{2} = 4x$ পরাবৃত্তকে স্পর্শ করলে উপকেন্দ্রিক লম্বের দৈর্ঘ্য কত?",
          "options": [
            "16",
            "8",
            "12",
            "4"
          ],
          "correctIndex": 2,
          "sourceTag": "RU F 14-15",
          "explanation": {
            "formulaUsed": "পরাবৃত্ত",
            "whyThisValue": "12।",
            "steps": [
              "প্রশ্নে $y^2 = 4ax$ এর স্থলে মুদ্রণজনিত $y^2 = 4x$ লেখা; $a = cm = 3 \\Rightarrow 4a = 12$। (শুদ্ধি নোট: প্রশ্নে মুদ্রণত্রুটি রয়েছে ($y^2=4x$ এর স্থলে $y^2=4ax$ হবে); $y^2=4ax$ ধরেই উত্তর 12 আসে।)",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "ch06-conics:t3",
      "mappedTypeId": 40603,
      "title": "উপবৃত্ত",
      "questions": [
        {
          "signature": "fullmd:math:ch06-conics:t3:q1",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "কোনো উপবৃত্তের ক্ষুদ্র অক্ষের দৈর্ঘ্যের অর্ধেক তার কেন্দ্র ও উপকেন্দ্রের মধ্যবর্তী দূরত্বের সমান হলে, তার উৎকেন্দ্রিকতা কত?",
          "options": [
            "$\\frac{1}{\\sqrt{3}}$",
            "$\\frac{1}{\\sqrt{2}}$",
            "$\\sqrt{2}$",
            "$\\frac{1}{2}$"
          ],
          "correctIndex": 1,
          "sourceTag": "BUP 25-26 (FST)",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{1}{\\sqrt{2}}$।",
            "steps": [
              "$b = ae \\Rightarrow a^2e^2 = a^2(1-e^2) \\Rightarrow 2e^2 = 1 \\Rightarrow e = \\frac{1}{\\sqrt{2}}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q2",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "25x2 + 16y2 = 400 উপবৃত্তের উৎকেন্দ্রিকতা কত?",
          "options": [
            "$\\frac{3}{5}$",
            "$\\frac{4}{5}$",
            "$\\frac{5}{4}$",
            "$\\frac{5}{3}$"
          ],
          "correctIndex": 0,
          "sourceTag": "JnU A 25-26",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{3}{5}$।",
            "steps": [
              "$\\frac{x^2}{16} + \\frac{y^2}{25} = 1 \\Rightarrow e = \\sqrt{1 - \\frac{16}{25}} = \\frac{3}{5}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q3",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "k এর কোন মানের জন্য $x - y = 5$ সরলরেখা $\\frac{x^2}{k^2} + \\frac{y^2}{9} = 1$ উপবৃত্তকে স্পর্শ করে?",
          "options": [
            "2",
            "1/4",
            "4",
            "1/2"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 25-26 (Shift-1)",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "4।",
            "steps": [
              "$c^2 = a^2 m^2 + b^2 \\Rightarrow 25 = k^2(1)^2 + 9 \\Rightarrow k^2 = 16 \\Rightarrow k = \\pm 4$। (শুদ্ধি নোট: $c^2 = a^2m^2 + b^2$ থেকে $k^2 = 16 \\Rightarrow k = \\pm 4$। অপশনে কেবল ধনাত্মক মান 4 আছে, তাই গ) সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q4",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "4x2 + py² = 80 উপবৃত্তটি (0, 4) বিন্দু দিয়ে অতিক্রম করলে উপবৃত্তটির উৎকেন্দ্রিকতা কত হবে?",
          "options": [
            "$\\sqrt{5}$",
            "1/ $\\sqrt{5}$",
            "2/3",
            "1/ $\\sqrt{3}$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 25-26 (Shift-2)",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "1/ $\\sqrt{5}$।",
            "steps": [
              "$16p = 80 \\Rightarrow p = 5 \\Rightarrow \\frac{x^2}{20} + \\frac{y^2}{16} = 1 \\Rightarrow e = \\sqrt{1 - \\frac{16}{20}} = \\frac{1}{\\sqrt{5}}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q5",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$16 x^{2}+9 y^{2}-32 x-128=0$ উপবৃত্তটির ক্ষেত্রফল হবে-",
          "options": [
            "$6 \\pi$",
            "$12 \\pi$",
            "6",
            "12"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$12 \\pi$।",
            "steps": [
              "$\\frac{(x-1)^2}{9} + \\frac{y^2}{16} = 1 \\Rightarrow a=3, b=4 \\Rightarrow A = \\pi ab = 12\\pi$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q6",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$\\frac{x^{2}}{25}+\\frac{y^{2}}{9}=1$ সমীকরণের উৎকেন্দ্রিকতা-",
          "options": [
            "4/5",
            "7/9",
            "5/4",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "sourceTag": "GST A 24-25",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "4/5।",
            "steps": [
              "$e = \\sqrt{1 - \\frac{9}{25}} = \\frac{4}{5}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q7",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$9 x^{2}+25 y^{2}=225$ কনিকের নিয়ামকদ্বয়ের মধ্যবর্তী দূরত্ব কত?",
          "options": [
            "$\\frac{25}{2}$",
            "25",
            "$\\frac{15}{2}$",
            "5"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 24-25",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{25}{2}$।",
            "steps": [
              "$a=5, b=3, e=\\frac{4}{5} \\Rightarrow$ দূরত্ব $= \\frac{2a}{e} = \\frac{10}{4/5} = \\frac{25}{2}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q8",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "(4, ${\\frac{3}{2}}$ ) এবং (3, 2) বিন্দুগামী একটি উপবৃত্তের অক্ষদ্বয়, ছানাঙ্কের অক্ষদ্বয় বরাবর হলে উপবৃত্তটির উৎকেন্দ্রিকতা কত?",
          "options": [
            "$2 \\sqrt{3}$",
            "$\\frac{\\sqrt{3}}{2}$",
            "$\\frac{\\sqrt{3}}{4}$",
            "$\\sqrt{\\frac{3}{2}}$"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU A 18-19",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{\\sqrt{3}}{2}$।",
            "steps": [
              "$a^2 = 25, b^2 = \\frac{25}{4} \\Rightarrow e = \\sqrt{1 - \\frac{1}{4}} = \\frac{\\sqrt{3}}{2}$। (শুদ্ধি নোট: প্রশ্নে 'ছানাঙ্কের' মুদ্রণত্রুটি রয়েছে (হবে 'স্থানাঙ্কের'); তবে উত্তর $\\frac{\\sqrt{3}}{2}$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q9",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$4 x^{2}+5 y^{2}=20$ উপবৃত্তের উৎকেন্দ্রিকতা হবে-",
          "options": [
            "$\\frac{1}{\\sqrt{5}}$",
            "$\\frac{1}{2}$",
            "$\\frac{3}{4}$",
            "$\\sqrt{5}$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 24-25",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{1}{\\sqrt{5}}$।",
            "steps": [
              "$\\frac{x^2}{5} + \\frac{y^2}{4} = 1 \\Rightarrow e = \\sqrt{1 - \\frac{4}{5}} = \\frac{1}{\\sqrt{5}}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q10",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "যদি $3x^2 + 5y^2 = 15$ একটি উপবৃত্তের সমীকরণ হয়, তাহলে উৎকেন্দ্রতা নিচের কোনটি?",
          "options": [
            "$\\sqrt{\\frac{3}{5}}$",
            "$\\sqrt{\\frac{5}{3}}$",
            "$\\sqrt{\\frac{5}{2}}$",
            "$\\sqrt{\\frac{2}{5}}$"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 23-24",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\sqrt{\\frac{2}{5}}$।",
            "steps": [
              "$\\frac{x^2}{5} + \\frac{y^2}{3} = 1 \\Rightarrow e = \\sqrt{1 - \\frac{3}{5}} = \\sqrt{\\frac{2}{5}}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q11",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$3x^2 + 4y^2 = 12$ উপবৃত্তের উৎকেন্দ্রিকতা কত?",
          "options": [
            "$\\frac{1}{4}$",
            "$\\frac{1}{2}$",
            "$\\frac{3}{4}$",
            "$\\frac{\\sqrt{3}}{2}$"
          ],
          "correctIndex": 1,
          "sourceTag": "DRMC 26, JnU A 17-18, DRMC 24",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{1}{2}$।",
            "steps": [
              "$\\frac{x^2}{4} + \\frac{y^2}{3} = 1 \\Rightarrow e = \\sqrt{1 - \\frac{3}{4}} = \\frac{1}{2}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q12",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "y=x+a রেখাটি 9x² + 16y² = 144 উপবৃত্তকে স্পর্শ করলে a এর মান হবে-",
          "options": [
            "$\\pm 3$",
            "$\\pm 4$",
            "$\\pm 5$",
            "$\\pm 6$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 24-25",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\pm 5$।",
            "steps": [
              "$a^2 = 16(1)^2 + 9 = 25 \\Rightarrow a = \\pm 5$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q13",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$\\frac{x^{2}}{a^{2}}-\\frac{y^{2}}{b^{2}}=1$ অধিবৃত্তের পরামিতিক সমীকরণ কোনটি?",
          "options": [
            "$\\mathrm{x}=\\mathrm{a} \\tan \\theta, \\mathrm{y}=\\mathrm{b} \\sec \\theta$",
            "$\\mathrm{x}=\\mathrm{b} \\tan \\theta, \\mathrm{y}=\\mathrm{a} \\sec \\theta$",
            "$\\mathrm{x}=\\mathrm{a} \\sec \\theta, \\mathrm{y}=\\mathrm{b} \\tan \\theta$",
            "$\\mathrm{x}=\\mathrm{b} \\sec \\theta, \\mathrm{y}=\\mathrm{a} \\tan \\theta$"
          ],
          "correctIndex": 2,
          "sourceTag": "GST A 23-24",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\mathrm{x}=\\mathrm{a} \\sec \\theta, \\mathrm{y}=\\mathrm{b} \\tan \\theta$।",
            "steps": [
              "$\\sec^2\\theta - \\tan^2\\theta = 1$, তাই $x = a\\sec\\theta, y = b\\tan\\theta$। (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি অধিবৃত্তের (টাইপ ৪) পরামিতিক সমীকরণের প্রশ্ন, উপবৃত্তের নয়; তবে উত্তর গ) সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q14",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$\\frac{(x+4)^2}{100} + \\frac{(y-2)^2}{64} = 1$ উপবৃত্তটির উৎকেন্দ্রিকতা কোনটি?",
          "options": [
            "1",
            "$\\frac{3}{5}$",
            "$\\frac{5}{4}$",
            "$\\frac{4}{5}$"
          ],
          "correctIndex": 1,
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{3}{5}$।",
            "steps": [
              "$e = \\sqrt{1 - \\frac{64}{100}} = \\frac{6}{10} = \\frac{3}{5}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q15",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$\\frac{x^{2}}{p}+\\frac{y^{2}}{25}=1$ উপবৃত্তটি (6,4) বিন্দুগামী হলে উপবৃত্তের উৎকেন্দ্রিকতা হবে-",
          "options": [
            "$\\frac{\\sqrt{3}}{2}$",
            "$\\sqrt{3}$",
            "$\\frac{3}{4}$",
            "$2 \\sqrt{3}$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{\\sqrt{3}}{2}$।",
            "steps": [
              "$\\frac{36}{p} + \\frac{16}{25} = 1 \\Rightarrow p = 100 \\Rightarrow e = \\sqrt{1 - \\frac{25}{100}} = \\frac{\\sqrt{3}}{2}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q16",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "(0,±be) উপকেন্দ্রদ্বয়ের স্থানাঙ্ক বিশিষ্ট উপবৃত্তের সমীকরণ কোনটি ?",
          "options": [
            "$\\frac{x^{2}}{a^{2}} + \\frac{y^{2}}{b^{2}} = 1 ; a > b$",
            "$\\frac{x^{2}}{a^{2}} + \\frac{y^{2}}{b^{2}} = 1 ; a < b$",
            "$\\frac{x^{2}}{a^{2}} - \\frac{y^{2}}{b^{2}} = 1$",
            "$\\frac{y^{2}}{b^{2}} - \\frac{x^{2}}{a^{2}} = 1$"
          ],
          "correctIndex": 1,
          "sourceTag": "IU D 19-20",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{x^{2}}{a^{2}} + \\frac{y^{2}}{b^{2}} = 1 ; a < b$।",
            "steps": [
              "উপকেন্দ্র $y$-অক্ষের উপর হলে $b > a$ অর্থাৎ $a < b$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q17",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$\\frac{x^2}{30} + \\frac{y^2}{14} = 1$ উপবৃত্তের নিয়ামক রেখাদ্বয়ের মধ্যবর্তী দূরত্ব কত একক?",
          "options": [
            "7",
            "14",
            "15",
            "30"
          ],
          "correctIndex": 2,
          "sourceTag": "GST A 22-23",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "15।",
            "steps": [
              "দূরত্ব $= \\frac{2a^2}{\\sqrt{a^2-b^2}} = \\frac{2 \\times 30}{\\sqrt{16}} = 15$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q18",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "2x² + y²- 8x - 2y + 1 = 0 উপবৃত্তটির কেন্দ্রের স্থানাঙ্ক কোনটি?",
          "options": [
            "(2, 1)",
            "(-2, 1)",
            "(1, 2)",
            "(1, -2)"
          ],
          "correctIndex": 0,
          "sourceTag": "GST A 22-23",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "(2, 1)।",
            "steps": [
              "$2(x-2)^2 + (y-1)^2 = 8 \\Rightarrow$ কেন্দ্র $(2, 1)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q19",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$\\frac{x^{2}}{25}+\\frac{y^{2}}{m}=1$ উপবৃত্তটি (4,6) বিন্দু দিয়ে অতিক্রম করলে উৎকেন্দ্রিকতা কোনটি?",
          "options": [
            "$\\frac{2}{\\sqrt{3}}$",
            "$\\frac{\\sqrt{3}}{2}$",
            "$\\sqrt{3}$",
            "$\\sqrt{2}$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{\\sqrt{3}}{2}$।",
            "steps": [
              "$\\frac{16}{25} + \\frac{36}{m} = 1 \\Rightarrow m = 100 \\Rightarrow e = \\sqrt{1 - \\frac{25}{100}} = \\frac{\\sqrt{3}}{2}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q20",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$3 x^{2}+4 y^{2}=12$ উপবৃত্তের উপকেন্দ্রদ্বয়ের দূরত্ব কত?",
          "options": [
            "2",
            "$\\sqrt{3}$",
            "1",
            "$\\frac{2}{\\sqrt{3}}$"
          ],
          "correctIndex": 0,
          "sourceTag": "FET 22-23, FET 23-24, FET 21-22, CKRUET22-23",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "2।",
            "steps": [
              "$a=2, b=\\sqrt{3}, e=\\frac{1}{2} \\Rightarrow 2ae = 2$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q21",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "3x2+4y2=27 উপবৃত্তের উপরিস্থিত (1, $\\sqrt{2}$ ) বিন্দুর ফোকাস দূরত্ব নির্ণয় কর।",
          "options": [
            "1/2, 5/2",
            "$\\frac{3}{2},\\frac{\\sqrt{33}}{2}$",
            "5/2, 7/2",
            "2/5, 5/2"
          ],
          "correctIndex": 1,
          "sourceTag": "BUP FST 19 20",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{3}{2},\\frac{\\sqrt{33}}{2}$।",
            "steps": [
              "উপকেন্দ্র $\\left(\\pm\\frac{3}{2}, 0\\right)$ থেকে $(1,\\sqrt{2})$ এর দূরত্ব $\\frac{3}{2}$ ও $\\frac{\\sqrt{33}}{2}$। (শুদ্ধি নোট: প্রশ্নে উল্লিখিত $(1, \\sqrt{2})$ বিন্দুটি $3x^2+4y^2=27$ উপবৃত্তের উপর অবস্থিত নয় ($3(1)^2+4(\\sqrt{2})^2 = 11 \\neq 27$, বিন্দুটি উপবৃত্তের ভেতরে অবস্থিত)। তবে উপকেন্দ্রদ্বয় $\\left(\\pm\\frac{3}{2}, 0\\right)$ থেকে $(1, \\sqrt{2})$-এর সরাসরি দূরত্ব নির্ণয় করলে $\\frac{3}{2}$ ও $\\frac{\\sqrt{33}}{2}$ পাওয়া যায় (যাদের যোগফল $2a=6$ নয়), যা চর্চায় মার্ক করা উত্তর খ)-এর সাথে মেলে।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q22",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "একটি উপবৃত্তের উপকেন্দ্রিক লম্বের দৈর্ঘ্য বৃহদাক্ষের দৈর্ঘ্যের অর্ধেক, উপবৃত্তটির উৎকেন্দ্রিকতা কত?",
          "options": [
            "$\\frac{1}{\\sqrt{3}}$",
            "$\\frac{1}{\\sqrt{2}}$",
            "$\\frac{2}{\\sqrt{3}}$",
            "$\\frac{2}{3}$"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 21-22",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{1}{\\sqrt{2}}$।",
            "steps": [
              "$\\frac{2b^2}{a} = a \\Rightarrow \\frac{b^2}{a^2} = \\frac{1}{2} \\Rightarrow e = \\frac{1}{\\sqrt{2}}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q23",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "9x²+4y²= 36 উপবৃত্তের উপকেন্দ্রিক লম্বের দৈর্ঘ্য কত?",
          "options": [
            "$\\frac{3}{8}$",
            "$\\frac{8}{3}$",
            "$\\frac{9}{2}$",
            "9"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 24-25 SET-10",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{8}{3}$।",
            "steps": [
              "$a=2, b=3 \\Rightarrow$ উপকেন্দ্রিক লম্ব $= \\frac{2a^2}{b} = \\frac{8}{3}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q24",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$2x^2 + 3y^2 - 12x + 12y + 29 = 0$ কনিকটির উপকেন্দ্রিক লম্বের দৈর্ঘ্য কত?",
          "options": [
            "$\\frac{\\sqrt{2}}{3}$",
            "$\\frac{\\sqrt{3}}{2}$",
            "$\\frac{2\\sqrt{2}}{3}$",
            "$2\\sqrt{\\frac{2}{3}}$"
          ],
          "correctIndex": 2,
          "sourceTag": "GST A 21-22",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{2\\sqrt{2}}{3}$।",
            "steps": [
              "$\\frac{(x-3)^2}{1/2} + \\frac{(y+2)^2}{1/3} = 1 \\Rightarrow \\frac{2b^2}{a} = \\frac{2/3}{1/\\sqrt{2}} = \\frac{2\\sqrt{2}}{3}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q25",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "25x2 +16y² = 400 উপবৃত্তের উপকেন্দ্রিক লম্বের দৈর্ঘ্য কত?",
          "options": [
            "$\\frac{32}{5}$",
            "$\\frac{5}{32}$",
            "$\\frac{25}{2}$",
            "$\\frac{4}{5}$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 2024-25 Set 13",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{32}{5}$।",
            "steps": [
              "$a=4, b=5 \\Rightarrow \\frac{2a^2}{b} = \\frac{32}{5}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q26",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$6x^2 + 4y^2 - 36x - 4y + 43 = 0$ সমীকরণটি কি নির্দেশ করে?",
          "options": [
            "পরাবৃত্ত",
            "উপবৃত্ত",
            "অধিবৃত্ত",
            "বৃত্ত"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 2024-25 Set 13",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "উপবৃত্ত।",
            "steps": [
              "$ab - h^2 = 24 > 0$ এবং $a \\neq b$, তাই উপবৃত্ত। (শুদ্ধি নোট: অফ-টাইপ (ক্রস-টাইপ) প্রশ্ন — এটি কণিক নির্ণয়ের (টাইপ ১ ধরনের) প্রশ্ন; তবে উত্তর 'উপবৃত্ত' সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q27",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$3x^{2}+6y^{2}=8$ বক্ররেখার জ্যামিতিক পরিচয় কোনটি?",
          "options": [
            "বৃত্ত",
            "পরাবৃত্ত",
            "অধিবৃত্ত",
            "উপবৃত্ত"
          ],
          "correctIndex": 3,
          "sourceTag": "CU-A 19-20 Set-1",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "উপবৃত্ত।",
            "steps": [
              "$\\frac{x^2}{8/3} + \\frac{y^2}{8/6} = 1$, যা উপবৃত্ত। (শুদ্ধি নোট: অফ-টাইপ (ক্রস-টাইপ) প্রশ্ন — এটি কণিক নির্ণয়ের (টাইপ ১ ধরনের) প্রশ্ন; তবে উত্তর 'উপবৃত্ত' সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q28",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "কোন উপবৃত্তের উপকেন্দ্রিক লম্ব উপবৃত্তটির বৃহৎ অক্ষের অর্ধেক। তার উৎকেন্দ্রিকতা নির্ণয় কর।",
          "options": [
            "$\\frac{\\sqrt{3}}{2}$",
            "$\\frac{1}{3}$",
            "$\\frac{1}{2}$",
            "$\\frac{1}{\\sqrt{2}}$"
          ],
          "correctIndex": 3,
          "sourceTag": "BSMRSTU A 14-15",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{1}{\\sqrt{2}}$।",
            "steps": [
              "$\\frac{2b^2}{a} = a \\Rightarrow b^2 = \\frac{a^2}{2} \\Rightarrow e = \\frac{1}{\\sqrt{2}}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q29",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$\\frac{x^2}{16} + \\frac{y^2}{36} = 1$ উপবৃত্তের উপকেন্দ্রিক লম্ব কোনটি?",
          "options": [
            "$18$",
            "$\\frac{16}{3}$",
            "$12$",
            "$8$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 23-24 SET-I",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{16}{3}$।",
            "steps": [
              "$\\frac{2a^2}{b} = \\frac{2 \\times 16}{6} = \\frac{16}{3}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q30",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$25x^{2}+ 16y^{2}= 400$ উপবৃত্তের উৎকেন্দ্রিকতা কত?",
          "options": [
            "$\\frac{2}{3}$",
            "$\\frac{4}{5}$",
            "$\\frac{3}{4}$",
            "$\\frac{3}{5}$"
          ],
          "correctIndex": 3,
          "sourceTag": "DU A 19-20, HSTU B 2025-26 Set-3",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{3}{5}$।",
            "steps": [
              "$\\frac{x^2}{16} + \\frac{y^2}{25} = 1 \\Rightarrow e = \\sqrt{1 - \\frac{16}{25}} = \\frac{3}{5}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q31",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ উপবৃত্তের উপকেন্দ্রিক লম্ব উপবৃত্তটির বৃহৎ অক্ষের অর্ধেক এবং $a > b$ হলে, তার উৎকেন্দ্রিকতা কত?",
          "options": [
            "$1/3$",
            "$1/\\sqrt{3}$",
            "$1/\\sqrt{2}$",
            "$1/2$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$1/\\sqrt{2}$।",
            "steps": [
              "$a^2 = 2b^2 \\Rightarrow e = \\frac{1}{\\sqrt{2}}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q32",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$\\frac{x^2}{9} + \\frac{y^2}{4} = 1$ উপবৃত্তের ফোকাসদ্বয়ের মধ্যবর্তী দূরত্ব কোনটি?",
          "options": [
            "$2\\sqrt{3}$",
            "$2\\sqrt{5}$",
            "$2$",
            "$3\\sqrt{2}$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$2\\sqrt{5}$।",
            "steps": [
              "$2\\sqrt{a^2 - b^2} = 2\\sqrt{9-4} = 2\\sqrt{5}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q33",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$\\frac{x^2}{144} + \\frac{y^2}{169} = 1$ উপবৃত্তের উপকেন্দ্রের স্থানাঙ্ক কোনটি?",
          "options": [
            "$(\\pm 5, 0)$",
            "$(0, \\pm 5)$",
            "$(0, \\pm 12)$",
            "$(\\pm 13, 0)$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 23-24 SET-N",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$(0, \\pm 5)$।",
            "steps": [
              "$(0, \\pm\\sqrt{169-144}) = (0, \\pm 5)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q34",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$9x^2 + 16y^2 = 144$ উপবৃত্ত দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কোনটি?",
          "options": [
            "$6\\pi$",
            "$12\\pi$",
            "$8\\pi$",
            "$3\\pi$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 23-24 SET-N, HSTU B 2025-26 Set-3",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$12\\pi$।",
            "steps": [
              "$a=4, b=3 \\Rightarrow A = \\pi ab = 12\\pi$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q35",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "একটি উপবৃত্তের সমীকরণ নির্ণয় কর যার উপকেন্দ্র $(1, -1)$ দিকাক্ষের সমীকরণ $x - y + 2 = 0$ এবং উৎকেন্দ্রিকতা $\\frac{1}{\\sqrt{2}}$",
          "options": [
            "$x + 7 = y$",
            "$3x^2 + 3y^2 + 2xy - 12x + 12y + 4 = 0$",
            "$3x^2 + 2x = 7$",
            "$3x^2 - 3y^2 - 2xy + 12x + 4 = 0$"
          ],
          "correctIndex": 1,
          "sourceTag": "CU A 18-19",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$3x^2 + 3y^2 + 2xy - 12x + 12y + 4 = 0$।",
            "steps": [
              "$(x-1)^2 + (y+1)^2 = \\frac{1}{2}\\cdot\\frac{(x-y+2)^2}{2} \\Rightarrow 3x^2 + 3y^2 + 2xy - 12x + 12y + 4 = 0$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q36",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$\\frac{x^{2}}{25}+\\frac{y^{2}}{9}=1$ উপবৃত্তের ক্ষেত্রফল কোনটি?",
          "options": [
            "$25\\pi$",
            "$15\\pi$",
            "$9\\pi$",
            "$5\\pi$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 23-24 SET-P",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$15\\pi$।",
            "steps": [
              "$A = \\pi \\times 5 \\times 3 = 15\\pi$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q37",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$y = 2x + c$ রেখাটি $\\frac{x^2}{4} + \\frac{y^2}{3} = 1$ উপবৃত্তের স্পর্শক হলে, $c$ এর মান কত?",
          "options": [
            "$\\pm 19$",
            "$-19$",
            "$19$",
            "$\\pm \\sqrt{19}$"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 21-22 (SET 2)",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\pm \\sqrt{19}$।",
            "steps": [
              "$c = \\pm\\sqrt{4 \\times 2^2 + 3} = \\pm\\sqrt{19}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q38",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$\\frac{x^2}{36} + \\frac{y^2}{25} = 1$ উপবৃত্তের স্পর্শক $y = 2x + c$ হলে, $c$ এর মান কত?",
          "options": [
            "$\\pm 10$",
            "$\\pm 11$",
            "$\\pm 12$",
            "$\\pm 13$"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 21-22 (SET 2), RU C 20-21 (SET 1)",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\pm 13$।",
            "steps": [
              "$c = \\pm\\sqrt{36 \\times 4 + 25} = \\pm 13$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q39",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$\\frac{x^{2}}{169} + \\frac{y^{2}}{144} = 1$ উপবৃত্তের উপকেন্দ্রের স্থানাঙ্ক কোনটি?",
          "options": [
            "$(0, \\pm 5)$",
            "$(\\pm 5, 0)$",
            "$(0, \\pm 12)$",
            "$(\\pm 13, 0)$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 23-24 SET-L",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$(\\pm 5, 0)$।",
            "steps": [
              "$(\\pm\\sqrt{169-144}, 0) = (\\pm 5, 0)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q40",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$\\frac{x^2}{36} + \\frac{y^2}{16} = 1$ উপবৃত্তের উপকেন্দ্রিক লম্ব কোনটি?",
          "options": [
            "$18$",
            "$\\frac{16}{3}$",
            "$\\frac{13}{3}$",
            "$8$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 23-24 SET-Q",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{16}{3}$।",
            "steps": [
              "$\\frac{2b^2}{a} = \\frac{2 \\times 16}{6} = \\frac{16}{3}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q41",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$4x^2+y^2=2$ উপবৃত্তটির বৃহৎ ও ক্ষুদ্র অক্ষের দৈর্ঘ্য যথাক্রমে-",
          "options": [
            "4 and 2",
            "2 and 4",
            "$\\sqrt{2}$ and $2\\sqrt{2}$",
            "$2\\sqrt{2}$ and $\\sqrt{2}$"
          ],
          "correctIndex": 3,
          "sourceTag": "CTG.B 23, DU A 16-17",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$2\\sqrt{2}$ and $\\sqrt{2}$।",
            "steps": [
              "$\\frac{x^2}{1/2} + \\frac{y^2}{2} = 1 \\Rightarrow$ বৃহৎ অক্ষ $2\\sqrt{2}$, ক্ষুদ্র অক্ষ $\\sqrt{2}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q42",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$\\frac{x^{2}}{64} + \\frac{y^{2}}{36} = 1$ উপবৃত্ত এর উৎকেন্দ্রিকতা e এর মান-",
          "options": [
            "$\\frac{5}{8}$",
            "$\\frac{\\sqrt{7}}{8}$",
            "$\\frac{\\sqrt{7}}{4}$",
            "$-\\frac{\\sqrt{7}}{4}$"
          ],
          "correctIndex": 2,
          "sourceTag": "MCC 24, JU A 21-22 SET F, RU C 16-17, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{\\sqrt{7}}{4}$।",
            "steps": [
              "$e = \\sqrt{1 - \\frac{36}{64}} = \\frac{\\sqrt{7}}{4}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q43",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$\\frac{x^{2}}{36} + \\frac{y^{2}}{81} = 1$ উপবৃত্তটির উপকেন্দ্রিক লম্বের দৈর্ঘ্য কোনটি?",
          "options": [
            "$4$",
            "$8$",
            "$9$",
            "$16$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 18-19 SET A",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$8$।",
            "steps": [
              "$\\frac{2a^2}{b} = \\frac{2 \\times 36}{9} = 8$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q44",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$\\frac{(x+4)^2}{100} + \\frac{(y-2)^2}{64} = 1$ উপবৃত্তের উৎকেন্দ্রিকতা কত?",
          "options": [
            "$1$",
            "$\\frac{3}{5}$",
            "$\\frac{5}{3}$",
            "$\\frac{4}{5}$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 18-10 SET D",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{3}{5}$।",
            "steps": [
              "$e = \\sqrt{1 - \\frac{64}{100}} = \\frac{3}{5}$। (শুদ্ধি নোট: ট্যাগে JU A 18-10 সম্ভবত JU A 18-19-এর মুদ্রণত্রুটি; তবে উত্তর $\\frac{3}{5}$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q45",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$\\frac{(x+4)^2}{100}+\\frac{(y-2)^2}{64}=1$, হলে $e=?$",
          "options": [
            "$1$",
            "$\\frac{3}{5}$",
            "$\\frac{5}{3}$",
            "$\\frac{4}{5}$"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 11-12",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{3}{5}$।",
            "steps": [
              "$e = \\sqrt{1 - \\frac{64}{100}} = \\frac{3}{5}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q46",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "উপবৃত্তের প্রধান অক্ষ দুটিকে x ও y অক্ষ বিবেচনা করে $(0,\\pm4)$ উপকেন্দ্র এবং $\\frac{4}{5}$ উৎকেন্দ্রিকতা বিশিষ্ট উপবৃত্তের সমীকরণ কত?",
          "options": [
            "$\\frac{x^{2}}{25}+\\frac{y^{2}}{16}=1$",
            "$\\frac{x^{2}}{25}+\\frac{y^{2}}{9}=1$",
            "$\\frac{x^{2}}{9}+\\frac{y^{2}}{25}=1$",
            "$\\frac{x^{2}}{16}+\\frac{y^{2}}{25}=1$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU H 17-18",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{x^{2}}{9}+\\frac{y^{2}}{25}=1$।",
            "steps": [
              "$be=4, e=\\frac{4}{5} \\Rightarrow b=5, a^2 = 25(1-\\frac{16}{25})=9 \\Rightarrow \\frac{x^2}{9} + \\frac{y^2}{25} = 1$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q47",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "একটি উপবৃত্তের ক্ষুদ্র অক্ষের দৈর্ঘ্য উহার ফোকাসদ্বয়ের মধ্যকার দূরত্বের সমান । উপবৃত্তটির উৎকেন্দ্রিকতা-",
          "options": [
            "$\\frac{1}{2}$",
            "$\\frac{d}{2}$",
            "$\\frac{1}{\\sqrt{2}}$",
            "$\\frac{d}{\\sqrt{2}}$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU H 16-17, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\frac{1}{\\sqrt{2}}$।",
            "steps": [
              "$2b = 2ae \\Rightarrow e^2 = 1-e^2 \\Rightarrow e = \\frac{1}{\\sqrt{2}}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q48",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "উপবৃত্তের উপকেন্দ্র দুটি $x^{2}/144 + y^{2}/169 = 1$",
          "options": [
            "$(0, \\pm 5)$",
            "$(0, \\pm 12)$",
            "$(0, \\pm 13)$",
            "$(0, \\pm 25)$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU H 14-15",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$(0, \\pm 5)$।",
            "steps": [
              "$(0, \\pm\\sqrt{169-144}) = (0, \\pm 5)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q49",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$\\frac{x^2}{p} + \\frac{y^2}{25} = 1$ উপবৃত্তটি $(6,4)$ বিন্দু দিয়ে যায় উপবৃত্তের উৎকেন্দ্রিকতা কত?",
          "options": [
            "$\\sqrt{3}/2$",
            "$100$",
            "$3/4$",
            "$5\\sqrt{3}$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 21-22 (SET 1)",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$\\sqrt{3}/2$।",
            "steps": [
              "$p=100 \\Rightarrow e = \\sqrt{1 - \\frac{25}{100}} = \\frac{\\sqrt{3}}{2}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t3:q50",
          "typeId": 40603,
          "formulaIndex": 0,
          "formulaLabel": "উপবৃত্ত",
          "prompt": "$9x^{2} + 5y^{2} = 45$ উপবৃত্তের উপকেন্দ্রদ্বয়ের মধ্যবর্তী দূরত্ব কত?",
          "options": [
            "$3$",
            "$4$",
            "$5$",
            "$6$"
          ],
          "correctIndex": 1,
          "sourceTag": "JUST A 19-20",
          "explanation": {
            "formulaUsed": "উপবৃত্ত",
            "whyThisValue": "$4$।",
            "steps": [
              "$\\frac{x^2}{5} + \\frac{y^2}{9} = 1 \\Rightarrow 2\\sqrt{9-5} = 4$।",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "ch06-conics:t4",
      "mappedTypeId": 40604,
      "title": "অধিবৃত্ত",
      "questions": [
        {
          "signature": "fullmd:math:ch06-conics:t4:q1",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "$4 x^{2}-9 y^{2}-1=0$ কনিকটি কী?",
          "options": [
            "বৃত্ত",
            "উপবৃত্ত",
            "অধিবৃত্ত",
            "পরাবৃত্ত"
          ],
          "correctIndex": 2,
          "sourceTag": "FET 23-24",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "অধিবৃত্ত।",
            "steps": [
              "$\\frac{x^2}{1/4} - \\frac{y^2}{1/9} = 1$, যা অধিবৃত্ত।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q2",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "অধিবৃত্তের প্রধান অক্ষদ্বয় স্থানাঙ্কের অক্ষ বরাবর। উপকেন্দ্রদ্বয়ের দূরত্ব 10 একক। $\\mathrm{e}=\\frac{5}{4}$ হলে, অধিবৃত্তের সমীকরণ কোনটি ?",
          "options": [
            "$\\frac{x^{2}}{25}-\\frac{y^{2}}{12}=1$",
            "$\\frac{x^{2}}{16}+\\frac{y^{2}}{9}=1$",
            "$\\frac{x^{2}}{16}-\\frac{y^{2}}{9}=1$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "sourceTag": "FET 23-24",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "$\\frac{x^{2}}{16}-\\frac{y^{2}}{9}=1$।",
            "steps": [
              "$2ae = 10 \\Rightarrow a=4$, $b^2 = a^2(e^2-1) = 9 \\Rightarrow \\frac{x^2}{16} - \\frac{y^2}{9} = 1$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q3",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "$\\frac{x^2}{9}-\\frac{y^2}{36}=1$ অধিবৃত্তের উপকেন্দ্রিক লম্বের দৈর্ঘ্য কত?",
          "options": [
            "24",
            "3",
            "50/3",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 25-26 (Shift-1)",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "24।",
            "steps": [
              "$a=3, b^2=36 \\Rightarrow \\frac{2b^2}{a} = \\frac{72}{3} = 24$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q4",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "x²-3y² – 2x = 8 অধিবৃত্তের কেন্দ্রের স্থানাংক কত?",
          "options": [
            "(1, 0)",
            "(0, 1)",
            "(1, 1)",
            "(2, 2)"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 25-26 (Shift-2)",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "(1, 0)।",
            "steps": [
              "$\\frac{(x-1)^2}{9} - \\frac{y^2}{3} = 1 \\Rightarrow$ কেন্দ্র $(1,0)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q5",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "$x^2-y^2=18$ অধিবৃত্তের উপকেন্দ্রদ্বয়ের মধ্যবর্তী দূরত্ব কত?",
          "options": [
            "$6$",
            "$6\\sqrt{2}$",
            "$12$",
            "18"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 24-25 SET-2",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "$12$।",
            "steps": [
              "$2\\sqrt{a^2+b^2} = 2\\sqrt{36} = 12$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q6",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "x² - 8y² = 2 অধিবৃত্তের উপকেন্দ্রিক লম্বের দৈর্ঘ্য-",
          "options": [
            "$\\frac{\\sqrt{3}}{2}$",
            "$\\sqrt{\\frac{3}{2}}$",
            "$\\frac{1}{2 \\sqrt{2}}$",
            "$\\frac{1}{2}$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 24-25",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "$\\frac{1}{2 \\sqrt{2}}$।",
            "steps": [
              "$a^2=2, b^2=\\frac{1}{4} \\Rightarrow \\frac{2b^2}{a} = \\frac{1}{2\\sqrt{2}}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q7",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "9y²- 16x² = 144 অধিবৃত্তটির উৎকেন্দ্রিকতা কোনটি?",
          "options": [
            "$\\frac{4}{5}$",
            "$\\frac{5}{3}$",
            "$\\frac{1}{2}$",
            "$\\frac{5}{4}$"
          ],
          "correctIndex": 3,
          "sourceTag": "BUP FST 21-22",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "$\\frac{5}{4}$।",
            "steps": [
              "$\\frac{y^2}{16} - \\frac{x^2}{9} = 1 \\Rightarrow e = \\sqrt{1 + \\frac{9}{16}} = \\frac{5}{4}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q8",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "$x^{2}-y^{2}=18$ অধিবৃত্তের ফোকাসদ্বয়ের মধ্যবর্তী দূরত্ব কত একক?",
          "options": [
            "$12 \\sqrt{2}$",
            "12",
            "3",
            "15"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "12।",
            "steps": [
              "$2\\sqrt{18+18} = 12$ একক।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q9",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "$\\frac{x^2}{16} - \\frac{y^2}{9} = 1$ অধিবৃত্তের নিয়ামক রেখার সমীকরণ-",
          "options": [
            "5x = ±9",
            "x = ± 16",
            "5x = 48",
            "5x = ±16"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 24-25 [Set : 6]",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "5x = ±16।",
            "steps": [
              "$x = \\pm\\frac{a^2}{\\sqrt{a^2+b^2}} = \\pm\\frac{16}{5} \\Rightarrow 5x = \\pm 16$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q10",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "$\\frac{x^{2}}{9}-\\frac{y^{2}}{7}=1$ অধিবৃত্তের উৎকেন্দ্রিকতা হবে-",
          "options": [
            "$\\frac{9}{7}$",
            "$\\frac{7}{9}$",
            "$\\frac{3}{4}$",
            "$\\frac{4}{3}$"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "$\\frac{4}{3}$।",
            "steps": [
              "$e = \\sqrt{1 + \\frac{7}{9}} = \\frac{4}{3}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q11",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "$y^{2}-\\frac{x^{2}}{2}=1$ অধিবৃত্তের উপকেন্দ্রিক লম্বের দৈর্ঘ্য কোনটি?",
          "options": [
            "2",
            "3",
            "4",
            "$\\sqrt{5}$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "4।",
            "steps": [
              "$\\frac{2a^2}{b} = \\frac{2 \\times 2}{1} = 4$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q12",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "$\\frac{y^2}{64} - \\frac{x^2}{36} = 1$ অধিবৃত্তটির শীর্ষবিন্দু দুইটির স্থানাঙ্ক কত?",
          "options": [
            "$(\\pm 6,0)$",
            "$(\\pm 8,0)$",
            "$(0, \\pm 8)$",
            "$(0, \\pm 6)$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 24-25 SET-7",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "$(0, \\pm 8)$।",
            "steps": [
              "শীর্ষবিন্দু $(0, \\pm 8)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q13",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "$\\frac{x^2}{16} - \\frac{y^2}{9} = 1$ অধিবৃত্ত (Hyperbola)- এর নিয়ামক রেখা (Directrix)- এর সমীকরণ কোনটি?",
          "options": [
            "5x = 48",
            "5x = ±16",
            "5x = 16",
            "x= 16"
          ],
          "correctIndex": 1,
          "sourceTag": "JnU A 15-16",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "5x = ±16।",
            "steps": [
              "$x = \\pm\\frac{16}{5} \\Rightarrow 5x = \\pm 16$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q14",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "x² - 3y² – 2x = 8 অধিবৃত্তের শীর্ষবিন্দুদ্বয়",
          "options": [
            "(-4, 0), (2, 0)",
            "(0, 4), (0, 2)",
            "(0, —4), (0, -1)",
            "(4, 0), (-2, 0)"
          ],
          "correctIndex": 3,
          "sourceTag": "DU A 21-22",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "(4, 0), (-2, 0)।",
            "steps": [
              "$\\frac{(x-1)^2}{9} - \\frac{y^2}{3} = 1 \\Rightarrow$ শীর্ষ $(1\\pm 3, 0) = (4,0), (-2,0)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q15",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "9x²-16y²-36x-32y – 124 = 0 সমীকরণটি কী নির্দেশ করে?",
          "options": [
            "পরাবৃত্ত",
            "উপবৃত্ত",
            "অধিবৃত্ত",
            "বৃত্ত"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 24-25 SET-10",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "অধিবৃত্ত।",
            "steps": [
              "$x^2$ ও $y^2$ এর সহগ বিপরীত চিহ্নযুক্ত এবং $xy$ পদ নেই, তাই অধিবৃত্ত। (শুদ্ধি নোট: অফ-টাইপ (ক্রস-টাইপ) প্রশ্ন — এটি কণিক নির্ণয়ের (টাইপ ১ ধরনের) প্রশ্ন; তবে উত্তর 'অধিবৃত্ত' সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q16",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "$4y^2 - 5x^2 = 20$ অধিবৃত্তের নিয়ামকের সমীকরণ কোনটি?",
          "options": [
            "$3x = \\pm5$",
            "$3x = \\pm\\frac{1}{5}$",
            "$3y = \\pm\\frac{1}{5}$",
            "$3y = \\pm5$"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "$3y = \\pm5$।",
            "steps": [
              "$\\frac{y^2}{5} - \\frac{x^2}{4} = 1 \\Rightarrow y = \\pm\\frac{5}{\\sqrt{9}} \\Rightarrow 3y = \\pm 5$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q17",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "$x=\\sqrt{2} \\sec \\theta$ এবং $y=\\frac{1}{2} \\tan \\theta$ দ্বারা নির্দেশিত অধিবৃত্তের উপকেন্দ্রিক লম্বের দৈর্ঘ্য কত একক?",
          "options": [
            "$\\frac{1}{2 \\sqrt{2}}$",
            "$2 \\sqrt{2}$",
            "$\\frac{1}{2 \\sqrt{3}}$",
            "$2 \\sqrt{3}$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "$\\frac{1}{2 \\sqrt{2}}$।",
            "steps": [
              "$\\frac{x^2}{2} - \\frac{y^2}{1/4} = 1 \\Rightarrow \\frac{2b^2}{a} = \\frac{1}{2\\sqrt{2}}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q18",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "x2/144 - y2/25 = 1 অধিবৃত্তের উপকেন্দ্রিক লম্বের দৈর্ঘ্য কত একক?",
          "options": [
            "25/6",
            "6/25",
            "144/25",
            "25/144"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 21-22 (SET 1)",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "25/6।",
            "steps": [
              "$\\frac{2b^2}{a} = \\frac{50}{12} = \\frac{25}{6}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q19",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "$2x^2 - 8y^2 = 2$ অধিবৃত্তের উৎকেন্দ্রিকতার মান-",
          "options": [
            "$\\frac{3}{2\\sqrt{2}}$",
            "$\\frac{3}{2}$",
            "$\\frac{\\sqrt{5}}{2}$",
            "$\\sqrt{\\frac{5}{2}}$"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 18-19",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "$\\frac{\\sqrt{5}}{2}$।",
            "steps": [
              "$x^2 - \\frac{y^2}{1/4} = 1 \\Rightarrow e = \\sqrt{1 + \\frac{1}{4}} = \\frac{\\sqrt{5}}{2}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q20",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "$\\frac{\\left ( x - 3 \\right )^{2}}{25} - \\frac{\\left ( y - 2 \\right )^{2}}{16} = 1$ অধিবৃত্তের শীর্ষবিন্দুর স্থানাংক কত?",
          "options": [
            "(2,8) এবং (-1,2)",
            "(5,4) এবং (3,2)",
            "(8,2) এবং (-2,2)",
            "(4,5) এবং (3,2)"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 21-22 (SET 2)",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "(8,2) এবং (-2,2)।",
            "steps": [
              "$(3\\pm 5, 2) = (8,2), (-2,2)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q21",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "$\\frac{y^2}{36} - \\frac{x^2}{4} = 1$ অধিবৃত্তের অসীমত্যয়ের সমীকরণ-",
          "options": [
            "$y = \\pm \\frac{1}{3} x$",
            "$y = \\pm \\frac{1}{6} x$",
            "$y = \\pm 3x$",
            "$y = \\pm 6x$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 21-22 (SET 2)",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "$y = \\pm 3x$।",
            "steps": [
              "$y = \\pm\\frac{6}{2}x = \\pm 3x$। (শুদ্ধি নোট: প্রশ্নে 'অসীমত্যয়ের' মুদ্রণত্রুটি রয়েছে (হবে 'অসীমতটদ্বয়ের'); তবে উত্তর $y = \\pm 3x$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q22",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "4x2-9y2 – 16x + 18y – 29 = 0 অধিবৃত্তটির অসীমতটদ্বয়ের ছেদবিন্দুর স্থানাঙ্ক কত?",
          "options": [
            "(1, 2)",
            "(-2, 1)",
            "(2,-1)",
            "(2, 1)"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 20-21 (SET 1)",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "(2, 1)।",
            "steps": [
              "$\\frac{(x-2)^2}{9} - \\frac{(y-1)^2}{4} = 1 \\Rightarrow$ কেন্দ্র $(2,1)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q23",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "16×2 + y² = 16 অধিবৃত্তের উপকেন্দ্রের স্থানাংক কত?",
          "options": [
            "(±4, 0)",
            "(0, ±4)",
            "(1, 16)",
            "none"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 20-21 (SET 2)",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "none।",
            "steps": [
              "এটি উপবৃত্ত $\\frac{x^2}{1} + \\frac{y^2}{16} = 1$, উপকেন্দ্র $(0, \\pm\\sqrt{15})$, তাই none। (শুদ্ধি নোট: অফ-টাইপ ও মুদ্রণত্রুটি — প্রশ্নে 16×2 + y² = 16 সমীকরণে $x$-এর বদলে গুণ চিহ্ন × ব্যবহৃত হয়েছে এবং এটি অধিবৃত্ত নয়, বরং একটি উপবৃত্ত ($\\frac{x^2}{1}+\\frac{y^2}{16}=1$, উপকেন্দ্র $(0, \\pm\\sqrt{15})$)। তাই উত্তর none সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q24",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "$9x^2 - 4y^2 + 36 = 0$ অধিবৃত্তের উৎকেন্দ্রিকতা কত?",
          "options": [
            "$\\frac{3}{\\sqrt{13}}$ / $\\frac{4}{\\sqrt{10}}$",
            "$\\frac{\\sqrt{13}}{3}$",
            "$\\frac{\\sqrt{10}}{4}$",
            "$\\frac{4}{\\sqrt{10}}$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 20-21 (SET 2)",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "$\\frac{\\sqrt{13}}{3}$।",
            "steps": [
              "$\\frac{y^2}{9} - \\frac{x^2}{4} = 1 \\Rightarrow e = \\sqrt{1 + \\frac{4}{9}} = \\frac{\\sqrt{13}}{3}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q25",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "$y^{2} - x^{2} = 1$ হাইপারবোলার শীর্ষবিন্দু দুটির স্থানাঙ্ক কত?",
          "options": [
            "$\\left ( 0 , \\pm 1 \\right )$",
            "$\\left ( 0 , \\pm 2 \\right )$",
            "$\\left ( \\pm 1 , 0 \\right )$",
            "$\\left ( \\pm 2 , 0 \\right )$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 21-22 SET F",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "$\\left ( 0 , \\pm 1 \\right )$।",
            "steps": [
              "শীর্ষবিন্দু $(0, \\pm 1)$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q26",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "$y=k-2 x$ সরলরেখাটি $x y=1$ অধিবৃত্তকে স্পর্শ করলে, $k$ -এর মান কত?",
          "options": [
            "$\\pm \\sqrt{2}$",
            "$\\pm 5 \\sqrt{2}$",
            "$\\pm 2 \\sqrt{2}$",
            "$\\pm 3 \\sqrt{2}$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "$\\pm 2 \\sqrt{2}$।",
            "steps": [
              "$2x^2 - kx + 1 = 0$-এর নিশ্চায়ক $k^2 - 8 = 0 \\Rightarrow k = \\pm 2\\sqrt{2}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q27",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "2y2=5x পরাবৃত্তের উপকেন্দ্রের স্থানাঙ্ক কত?",
          "options": [
            "(5/2,0)",
            "(5/2,1)",
            "(5/8,0)",
            "(-5/8,0)"
          ],
          "correctIndex": 2,
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "(5/8,0)।",
            "steps": [
              "$y^2 = \\frac{5}{2}x \\Rightarrow a = \\frac{5}{8} \\Rightarrow$ উপকেন্দ্র $\\left(\\frac{5}{8}, 0\\right)$। (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি পরাবৃত্তের (টাইপ ২) প্রশ্ন (2y^2 = 5x), অধিবৃত্তের নয়; তবে উত্তর (5/8,0) সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q28",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "$4x^2 - y^2 = 20$ অধিবৃত্ত (Hyperbola) টির উৎকেন্দ্রিকতা (Eccentricity) কত?",
          "options": [
            "$\\sqrt{5}$",
            "$\\sqrt{6}$",
            "$\\sqrt{4}$",
            "$\\sqrt{7}$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 20-21 SET C",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "$\\sqrt{5}$।",
            "steps": [
              "$\\frac{x^2}{5} - \\frac{y^2}{20} = 1 \\Rightarrow e = \\sqrt{1 + 4} = \\sqrt{5}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t4:q29",
          "typeId": 40604,
          "formulaIndex": 0,
          "formulaLabel": "অধিবৃত্ত",
          "prompt": "$\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ অধিবৃত্তের অসীমতটের সমীকরণ-",
          "options": [
            "$y = \\frac{\\pm ax}{b}$",
            "$y = \\frac{bx^2}{a}$",
            "$y = \\frac{\\pm bx}{a}$",
            "$y = \\frac{-ax^2}{b}$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 17-18",
          "explanation": {
            "formulaUsed": "অধিবৃত্ত",
            "whyThisValue": "$y = \\frac{\\pm bx}{a}$।",
            "steps": [
              "অসীমতট $y = \\pm\\frac{bx}{a}$।",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "ch06-conics:t5",
      "mappedTypeId": 40605,
      "title": "ক্ষেত্রফল নির্ণয়",
      "questions": [
        {
          "signature": "fullmd:math:ch06-conics:t5:q1",
          "typeId": 40605,
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "prompt": "$x^2 + \\frac{y^2}{4} = 1$ এর ক্ষেত্রফল কত?",
          "options": [
            "$\\pi$",
            "$\\frac{\\pi}{2}$",
            "$2\\pi$",
            "$4\\pi$"
          ],
          "correctIndex": 2,
          "sourceTag": "BUP 25-26 (FST)",
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$2\\pi$।",
            "steps": [
              "$a=1, b=2 \\Rightarrow A = \\pi ab = 2\\pi$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t5:q2",
          "typeId": 40605,
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "prompt": "$16x^2 + 25y^2 = 400$ উপবৃত্ত দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত?",
          "options": [
            "$20 \\pi$",
            "$10 \\pi$",
            "$100 \\pi$",
            "$50 \\pi$"
          ],
          "correctIndex": 0,
          "sourceTag": "Jnu A 24-25(Shift-2)",
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$20 \\pi$।",
            "steps": [
              "$\\frac{x^2}{25} + \\frac{y^2}{16} = 1 \\Rightarrow a=5, b=4 \\Rightarrow A = \\pi ab = 20\\pi$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t5:q3",
          "typeId": 40605,
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "prompt": "4x² +9y² = 36 উপবৃত্ত (ellipse) দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত?",
          "options": [
            "8π বর্গ একক",
            "2π বর্গ একক",
            "6π বর্গ একক",
            "12π বর্গ একক"
          ],
          "correctIndex": 2,
          "sourceTag": "JnU A 15-16",
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "6π বর্গ একক।",
            "steps": [
              "$a=3, b=2 \\Rightarrow A = \\pi ab = 6\\pi$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t5:q4",
          "typeId": 40605,
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "prompt": "$\\frac{x^{2}}{9} + \\frac{y^{2}}{16} = 1$ উপবৃত্তটি X ও Y অক্ষকে যথাক্রমে A, B, C ও D বিন্দুতে ছেদ করে। ABCD চতুর্ভুজের ক্ষেত্রফল কত একক?",
          "options": [
            "9",
            "12",
            "24",
            "25"
          ],
          "correctIndex": 2,
          "sourceTag": "BUP FST 18 19",
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "24।",
            "steps": [
              "রম্বসের কর্ণদ্বয় $2a=6$ ও $2b=8$, ক্ষেত্রফল $= \\frac{1}{2} \\times 6 \\times 8 = 24$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t5:q5",
          "typeId": 40605,
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "prompt": "$9x^{2} + 25y^{2} = 225$ উপবৃত্ত দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "15$\\pi$",
            "10$\\pi$",
            "20$\\pi$",
            "25$\\pi$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "15$\\pi$।",
            "steps": [
              "$a=5, b=3 \\Rightarrow A = \\pi ab = 15\\pi$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t5:q6",
          "typeId": 40605,
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "prompt": "$\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ উপবৃত্তের ক্ষেত্রফল কোনটি?",
          "options": [
            "$4\\pi$",
            "$3\\pi$",
            "$12\\pi$",
            "$12\\pi^2$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 23-24 SET-M",
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$12\\pi$।",
            "steps": [
              "$a=4, b=3 \\Rightarrow A = \\pi ab = 12\\pi$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t5:q7",
          "typeId": 40605,
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "prompt": "x = 2cosϕ + 1, 2y = sinϕ + 2 উপবৃত্তের ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "π/4",
            "π",
            "2π",
            "4π"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 20-21 (SET 2)",
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "π।",
            "steps": [
              "$\\frac{(x-1)^2}{4} + \\frac{(y-1)^2}{(1/2)^2} = 1 \\Rightarrow a=2, b=\\frac{1}{2} \\Rightarrow A = \\pi \\cdot 2 \\cdot \\frac{1}{2} = \\pi$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch06-conics:t5:q8",
          "typeId": 40605,
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল নির্ণয়",
          "prompt": "পরাবৃত্ত $y^{2}=4 x$ এবং সরলরেখা $y=x$ দ্বারা বেষ্টিত এলাকার ক্ষেত্রফল বর্গ এককে-",
          "options": [
            "$\\frac{8}{3}$",
            "$\\frac{5}{3}$",
            "$\\frac{4}{3}$",
            "$\\frac{2}{3}$"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 08-09",
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল নির্ণয়",
            "whyThisValue": "$\\frac{8}{3}$।",
            "steps": [
              "$y^2=4ax, y=mx$ এর ক্ষেত্রফল $= \\frac{8a^2}{3m^3} = \\frac{8(1)^2}{3(1)^3} = \\frac{8}{3}$।",
              "________________"
            ]
          }
        }
      ]
    }
  ]
};
