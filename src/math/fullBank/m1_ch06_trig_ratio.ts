import type { FullBankChapterData } from "../../physics/fullBank/types";

export const FULL_BANK_M1_CH06_TRIG_RATIO: FullBankChapterData = {
  "subject": "math",
  "paper": 1,
  "chapterNumber": 6,
  "chapterId": "math-p1-ch06-trig-ratio",
  "chapterNameBn": "ত্রিকোণমিতিক অনুপাত",
  "sourceKind": "full-md",
  "totalMcqCount": 35,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "math-p1-ch06-trig-ratio:t1",
      "title": "বৃত্ত চাপের ক্ষেত্রফল ও বৃত্তচাপের দৈর্ঘ্য",
      "questions": [
        {
          "typeId": 30601,
          "prompt": "$5\\text{ cm}$ ব্যাসার্ধ বিশিষ্ট বৃত্তের একটি চাপ কেন্দ্রে $40^\\circ$ কোণ উৎপন্ন করলে ঐ চাপের দৈর্ঘ্য কত $\\text{cm}$?",
          "options": [
            "$3.491$",
            "$3.520$",
            "$3.641$",
            "$4.00$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্ত চাপের ক্ষেত্রফল ও বৃত্তচাপের দৈর্ঘ্য",
            "whyThisValue": "$3.491$।",
            "steps": [
              "$S = r \\theta = r \\times \\theta^\\circ \\times \\frac{\\pi}{180} = 5 \\times 40 \\times \\frac{\\pi}{180} = 3.491\\text{ cm}$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t1:q1",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্ত চাপের ক্ষেত্রফল ও বৃত্তচাপের দৈর্ঘ্য",
          "sourceTag": "KhU A 19-20"
        },
        {
          "typeId": 30601,
          "prompt": "$5$ সে. মি. ব্যাসবিশিষ্ট বৃত্তের একটি চাপ $40^\\circ$ কোণ উৎপন্ন করলে ঐ চাপের দৈর্ঘ্য কত সে.মি.?",
          "options": [
            "$3.641$",
            "$1.7453$",
            "$3.520$",
            "$4.20$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্ত চাপের ক্ষেত্রফল ও বৃত্তচাপের দৈর্ঘ্য",
            "whyThisValue": "$1.7453$।",
            "steps": [
              "ব্যাস $2r = 5\\text{ cm}$। বৃত্তচাপের দৈর্ঘ্য $= \\frac{\\theta}{360^\\circ} \\times 2\\pi r = \\frac{40^\\circ}{360^\\circ} \\times \\pi \\times 5 = 1.7453$ একক।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t1:q2",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্ত চাপের ক্ষেত্রফল ও বৃত্তচাপের দৈর্ঘ্য",
          "sourceTag": "GST A 23-24"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "math-p1-ch06-trig-ratio:t2",
      "title": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
      "questions": [
        {
          "typeId": 30602,
          "prompt": "$\\sec\\theta = \\frac{13}{12}$ হলে $\\cot\\theta$ এর মান কোনটি?",
          "options": [
            "$\\frac{12}{5}$",
            "$\\frac{5}{12}$",
            "$\\frac{15}{18}$",
            "$\\frac{2}{3}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "$\\frac{12}{5}$।",
            "steps": [
              "$\\tan^2\\theta = \\sec^2\\theta - 1 = \\left(\\frac{13}{12}\\right)^2 - 1 = \\frac{169 - 144}{144} = \\frac{25}{144} \\Rightarrow \\tan\\theta = \\frac{5}{12} \\therefore \\cot\\theta = \\frac{1}{\\tan\\theta} = \\frac{12}{5}$। (শুদ্ধি নোট: প্রশ্নে চতুর্ভাগ উল্লেখ না থাকায় সাধারণভাবে $\\cot\\theta = \\pm\\frac{12}{5}$; ১ম চতুর্ভাগ ধরে অপশন ক) $\\frac{12}{5}$ নেওয়া হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q1",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "JU 25-26 (A Unit-Set M)"
        },
        {
          "typeId": 30602,
          "prompt": "$\\tan\\theta = \\frac{3}{4}$ হলে, $\\frac{\\sin\\theta - \\cos\\theta}{\\sin\\theta + \\cos\\theta}$ এর মান কোনটি?",
          "options": [
            "$7$",
            "$\\frac{1}{7}$",
            "$-7$",
            "$-\\frac{1}{7}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "$-\\frac{1}{7}$।",
            "steps": [
              "$\\tan\\theta = \\frac{3}{4} \\Rightarrow \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{3}{4} \\Rightarrow \\frac{\\sin\\theta - \\cos\\theta}{\\sin\\theta + \\cos\\theta} = \\frac{3 - 4}{3 + 4} = -\\frac{1}{7}$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q2",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "BUP FST 24-25"
        },
        {
          "typeId": 30602,
          "prompt": "যদি $\\tan\\theta = \\frac{6}{8}$ হয় এবং $\\cos\\theta$ ঋণাত্মক হয়, তবে $\\frac{\\sin\\theta - \\cos\\theta}{\\sin\\theta + \\cos\\theta} =$ ?",
          "options": [
            "$1/7$",
            "$-7$",
            "$-1/7$",
            "$7$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "$-1/7$।",
            "steps": [
              "$\\tan\\theta = \\frac{6}{8} = \\frac{3}{4}$। লব ও হরকে $\\cos\\theta$ দিয়ে ভাগ করে পাই, $\\frac{\\tan\\theta - 1}{\\tan\\theta + 1} = \\frac{\\frac{3}{4} - 1}{\\frac{3}{4} + 1} = \\frac{-1/4}{7/4} = -\\frac{1}{7}$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q3",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "RU C 25-26 (Shift-2)"
        },
        {
          "typeId": 30602,
          "prompt": "এক রেডিয়ান সমান কত সমকোণ?",
          "options": [
            "$\\pi$",
            "$\\frac{2}{\\pi}$",
            "$\\frac{\\pi}{2}$",
            "$2\\pi$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "$\\frac{2}{\\pi}$।",
            "steps": [
              "$1^\\circ = \\frac{\\pi}{180}$ রেডিয়ান $\\Rightarrow 1$ রেডিয়ান $= \\frac{180^\\circ}{\\pi} = \\frac{2}{\\pi} \\times 90^\\circ = \\frac{2}{\\pi}$ সমকোণ।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q4",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "PCC 23"
        },
        {
          "typeId": 30602,
          "prompt": "$\\tan\\theta = \\frac{3}{4} \\left(0 < \\theta < \\frac{\\pi}{2}\\right)$ হলে $\\frac{\\sin\\theta - \\cos\\theta}{\\sin\\theta + \\cos\\theta}$ এর মান কোনটি??",
          "options": [
            "$7$",
            "$\\frac{1}{7}$",
            "$-\\frac{1}{7}$",
            "$-7$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "$-\\frac{1}{7}$।",
            "steps": [
              "$\\frac{\\sin\\theta - \\cos\\theta}{\\sin\\theta + \\cos\\theta} = \\frac{\\tan\\theta - 1}{\\tan\\theta + 1} = \\frac{\\frac{3}{4} - 1}{\\frac{3}{4} + 1} = -\\frac{1}{7}$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q5",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "RU C 23-24 (GROUP 1)"
        },
        {
          "typeId": 30602,
          "prompt": "কোন লেখচিত্রটি মুলবিন্দুগামী?",
          "options": [
            "$y = \\sin(x + 30^\\circ)$",
            "$y = \\tan x$",
            "$y = \\sec x$",
            "$y = \\cos x$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "$y = \\tan x$।",
            "steps": [
              "$x = 0$ বসালে $y = \\tan 0 = 0$, তাই $y = \\tan x$ মূলবিন্দু $(0, 0)$ গামী।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q6",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "BUP FST 18 19"
        },
        {
          "typeId": 30602,
          "prompt": "$\\tan\\theta = 3/7$ হলে $\\sin\\theta$ এর মান কোনটি?",
          "options": [
            "$\\frac{5}{\\sqrt{61}}$",
            "$\\frac{3}{\\sqrt{61}}$",
            "$\\frac{7}{\\sqrt{61}}$",
            "None"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "None।",
            "steps": [
              "$\\tan\\theta = \\frac{3}{7}$। অতিভুজ $= \\sqrt{7^2 + 3^2} = \\sqrt{49 + 9} = \\sqrt{58}$। $\\therefore \\sin\\theta = \\frac{3}{\\sqrt{58}}$ (অপশনে নেই, তাই None)।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q7",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "BUP FST 17-18"
        },
        {
          "typeId": 30602,
          "prompt": "$\\sin\\theta$ অনুপাতের নিয়মিত ব্যবধান কোনটি?",
          "options": [
            "$\\pi/2$",
            "$\\pi$",
            "$0$",
            "$2\\pi$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "$2\\pi$।",
            "steps": [
              "$\\sin\\theta$ অনুপাতের মৌলিক পর্যায় বা নিয়মিত ব্যবধান $2\\pi$ এবং $\\tan\\theta$ অনুপাতের নিয়মিত ব্যবধান $\\pi$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q8",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "BUP FST 17-18"
        },
        {
          "typeId": 30602,
          "prompt": "যদি $\\cos A = \\frac{13}{14}$ হয়, তবে $\\tan A$ এর মান কত?",
          "options": [
            "$\\frac{3\\sqrt{3}}{14}$",
            "$-\\frac{3\\sqrt{3}}{14}$",
            "$\\pm\\frac{3\\sqrt{3}}{14}$",
            "$\\pm\\frac{3\\sqrt{3}}{13}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "$\\pm\\frac{3\\sqrt{3}}{13}$।",
            "steps": [
              "$\\sin^2 A = 1 - \\left(\\frac{13}{14}\\right)^2 = 1 - \\frac{169}{196} = \\frac{27}{196} \\Rightarrow \\sin A = \\pm\\frac{3\\sqrt{3}}{14}$। $\\therefore \\tan A = \\frac{\\sin A}{\\cos A} = \\pm\\frac{3\\sqrt{3}}{13}$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q9",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "CU A 17-18"
        },
        {
          "typeId": 30602,
          "prompt": "$\\tan(-945^\\circ)$ এর মান কত ?",
          "options": [
            "$1$",
            "$\\infty$",
            "$0$",
            "$-1$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "$-1$।",
            "steps": [
              "$\\tan(-945^\\circ) = -\\tan(945^\\circ) = -\\tan(10 \\times 90^\\circ + 45^\\circ) = -\\tan 45^\\circ = -1$। (শুদ্ধি নোট: মূল Chorcha ব্যাখ্যায় ভুলবশত $-\\cot 45^\\circ$ লেখা ছিল; যেহেতু $10$ একটি জোড় গুণিতক, তাই সঠিক রূপ $-\\tan 45^\\circ = -1$।)"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q10",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "CU A 15-16"
        },
        {
          "typeId": 30602,
          "prompt": "একটি বৈদ্যুতিক $6$ ফুট উচ্চতায় ভেঙে গিয়ে গোড়া থেকে $8$ দুরত্বে মাটি স্পর্শ করেছে। খুটিটির উচ্চতা কত ছিল?",
          "options": [
            "$17$ ফুট",
            "$35$ ফুট",
            "$13$ ফুট",
            "$16$ ফুট"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "$16$ ফুট।",
            "steps": [
              "ধরি খুঁটির উচ্চতা $= h$ ফুট। ভাঙা অংশের দৈর্ঘ্য $= h - 6$ ফুট। পিথাগোরাসের উপপাদ্য অনুযায়ী $(h - 6)^2 = 6^2 + 8^2 = 36 + 64 = 100 \\Rightarrow h - 6 = 10 \\Rightarrow h = 16$ ফুট। (শুদ্ধি নোট: প্রশ্নে \"বৈদ্যুতিক\"-এর পর \"খুঁটি\" এবং \"$8$\"-এর পর \"ফুট\" শব্দটি বাদ পড়েছে; সঠিক প্রশ্ন: \"একটি বৈদ্যুতিক খুঁটি $6$ ফুট উচ্চতায় ভেঙে গিয়ে গোড়া থেকে $8$ ফুট দূরত্বে মাটি স্পর্শ করেছে\"।)"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q11",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "CU A 14-15, CU A 10-11"
        },
        {
          "typeId": 30602,
          "prompt": "$\\tan\\theta = \\frac{3}{4}$ এবং $180^{\\circ} < \\theta < 270^{\\circ}$ হলে $\\cos\\theta$ এর মান কত?",
          "options": [
            "$\\frac{4}{5}$",
            "$\\frac{-4}{5}$",
            "$\\pm\\frac{4}{5}$",
            "$\\frac{3}{5}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "$\\frac{-4}{5}$।",
            "steps": [
              "$\\tan\\theta = \\frac{3}{4}$ এবং $180^\\circ < \\theta < 270^\\circ$ (৩য় চতুর্ভাগ) হওয়ায় $\\cos\\theta$ ঋণাত্মক। $\\therefore \\cos\\theta = -\\frac{4}{5}$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q12",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "RU C 20-21 (SET 2)"
        },
        {
          "typeId": 30602,
          "prompt": "ষাটমূলক পদ্ধতিতে $\\frac{5\\pi}{16}$ রেডিয়ানের মান কত ?",
          "options": [
            "$56^\\circ 15'$",
            "$56^\\circ 30'$",
            "$30^\\circ 15'$",
            "$30^\\circ 30'$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "$56^\\circ 15'$।",
            "steps": [
              "$\\frac{5\\pi}{16} \\times \\frac{180^\\circ}{\\pi} = \\frac{225^\\circ}{4} = 56.25^\\circ = 56^\\circ 15'$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q13",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "BSMRSTU A 16-17"
        },
        {
          "typeId": 30602,
          "prompt": "একটি ত্রিভুজের দুইটি কোণ যথাক্রমে $70^\\circ 53' 51''$ এবং $37^\\circ 6' 9''$ । তৃতীয় কোণটির মান রেডিয়ানে কত?",
          "options": [
            "$\\frac{7\\pi}{18}$",
            "$\\frac{\\pi}{18}$",
            "$\\frac{8\\pi}{18}$",
            "None of these"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "None of these।",
            "steps": [
              "দুইটি কোণের যোগফল $= 70^\\circ 53' 51'' + 37^\\circ 6' 9'' = 108^\\circ$। তৃতীয় কোণ $= 180^\\circ - 108^\\circ = 72^\\circ = 72 \\times \\frac{\\pi}{180} = \\frac{2\\pi}{5}$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q14",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "RU C 14-15"
        },
        {
          "typeId": 30602,
          "prompt": "$7\\pi/20$ রেডিয়ানকে ষাটমূলক এককে প্রকাশ কর-",
          "options": [
            "$63$",
            "$73$",
            "$80$",
            "$45$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "$63$।",
            "steps": [
              "$\\frac{7\\pi}{20} = \\frac{7 \\times 180^\\circ}{20} = 63^\\circ$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q15",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "JU A 16-17 SET 7"
        },
        {
          "typeId": 30602,
          "prompt": "কোণ $90^\\circ$ থেকে বেড়ে $180^\\circ$ হলে - i. $\\cos\\theta$ এর মান $0$ থেকে কমে $-1$ হবে ii. $\\sin\\theta$ এর মান $1$ থেকে কমে $0$ হবে iii. $\\cot\\theta$ এর মান $0$ থেকে বাড়তে থাকবে নিচের কোনটি সঠিক ?",
          "options": [
            "i, ii",
            "i, iii",
            "ii, iii",
            "i, ii, iii"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "i, ii।",
            "steps": [
              "দ্বিতীয় চতুর্ভাগে ($90^\\circ$ থেকে $180^\\circ$): $\\cos\\theta$ এর মান $0$ থেকে কমে $-1$ হয় (সঠিক), $\\sin\\theta$ এর মান $1$ থেকে কমে $0$ হয় (সঠিক), এবং $\\cot\\theta$ এর মান $0$ থেকে কমে $-\\infty$ এর দিকে যায় (তাই iii ভুল)। সুতরাং সঠিক উত্তর i, ii।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q16",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "RU H 17-18, কেতাব স্যার"
        },
        {
          "typeId": 30602,
          "prompt": "$\\cot\\theta$ এর ডোমেন ও রেন্জ যথাক্রমে -",
          "options": [
            "$\\mathbb{R}, [-1, 1]$",
            "$\\mathbb{R} - {(2n + 1)\\frac{\\pi}{2}, n \\in \\mathbb{Z}}, \\mathbb{R}$",
            "$\\mathbb{R}, \\mathbb{R}$",
            "$\\mathbb{R} - {n\\pi, n \\in \\mathbb{Z}}, \\mathbb{R}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "$\\mathbb{R} - {n\\pi, n \\in \\mathbb{Z}}, \\mathbb{R}$।",
            "steps": [
              "$\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$। যেখানে $\\sin\\theta = 0$ অর্থাৎ $\\theta = n\\pi$ ($n \\in \\mathbb{Z}$) সেখানে এটি অসংজ্ঞায়িত। তাই ডোমেন $= \\mathbb{R} - {n\\pi, n \\in \\mathbb{Z}}$ এবং রেঞ্জ $= \\mathbb{R}$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q17",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "RU H 13-14, কেতাব স্যার"
        },
        {
          "typeId": 30602,
          "prompt": "$1$ ডিগ্রী সমান কত রেডিয়ান?",
          "options": [
            "$0.00165$",
            "$0.0075$",
            "$0.0165$",
            "$0.0175$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "$0.0175$।",
            "steps": [
              "$1^\\circ = \\frac{\\pi}{180}\\text{ rad} \\approx 0.017453 \\approx 0.0175$ রেডিয়ান।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q18",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "RU H 16-17"
        },
        {
          "typeId": 30602,
          "prompt": "কোন বৃত্তের ব্যাসার্ধের সমান বৃত্তচাপ কেন্দ্রে যে কোণ উৎপন্ন করে তাকে বলা হয়?",
          "options": [
            "$\\pi$ রেডিয়ান",
            "$1$ ডিগ্রি",
            "$1$ রেডিয়ান",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "$1$ রেডিয়ান।",
            "steps": [
              "ব্যাসার্ধ $r$ ও বৃত্তচাপ $s$ সমান হলে কেন্দ্রস্থ কোণ $\\theta = \\frac{s}{r} = \\frac{r}{r} = 1$ রেডিয়ান।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q19",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "RU H 16-17"
        },
        {
          "typeId": 30602,
          "prompt": "$\\cos\\theta = -1/2, 450^{\\circ} < \\theta < 540^{\\circ}$ হলে $\\theta$ এর মান হলো-",
          "options": [
            "$460^\\circ$",
            "$530^\\circ$",
            "$480^\\circ$",
            "$470^\\circ$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "$480^\\circ$।",
            "steps": [
              "$\\cos(5 \\times 90^\\circ + 30^\\circ) = -\\sin 30^\\circ = -\\frac{1}{2} \\therefore \\theta = 450^\\circ + 30^\\circ = 480^\\circ$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q20",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "JU A 11-12 SET 4"
        },
        {
          "typeId": 30602,
          "prompt": "$12\\text{ m}$ একটি বৃত্তচাপ $18\\text{ m}$ ব্যাসার্ধের একটি বৃত্তের কেন্দ্রে কত কোণ উৎপন্ন হয়?",
          "options": [
            "$120^\\circ$",
            "$90^\\circ$",
            "$38^\\circ$",
            "$45^\\circ$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
            "whyThisValue": "$38^\\circ$।",
            "steps": [
              "$S = r\\theta \\Rightarrow \\theta = \\frac{12}{18} = \\frac{2}{3}\\text{ rad} = \\frac{2}{3} \\times \\frac{180^\\circ}{\\pi} \\approx 38.20^\\circ \\approx 38^\\circ$। (শুদ্ধি নোট: সঠিক মান $\\frac{120^\\circ}{\\pi} \\approx 38.197^\\circ \\approx 38.20^\\circ$ (কোনো কোনো সূত্রে ভুলবশত $38.10^\\circ$ লেখা হয়); নিকটতম পূর্ণসংখ্যায় অপশন গ) $38^\\circ$ সঠিক।)"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t2:q21",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক কোণের মধ্যে সম্পর্ক",
          "sourceTag": "RU F 11-12"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "math-p1-ch06-trig-ratio:t3",
      "title": "ত্রিকোণমিতিক অনুপাত অন্যান্য",
      "questions": [
        {
          "typeId": 30603,
          "prompt": "একটি ত্রিভুজের বাহুর দৈর্ঘ্য $9, 40$ এবং $41$। ত্রিভুজটির পরিবৃত্তের ব্যাসার্ধ কত?",
          "options": [
            "$24.5$",
            "$30.0$",
            "$20.5$",
            "$25.0$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক অনুপাত অন্যান্য",
            "whyThisValue": "$20.5$।",
            "steps": [
              "$9, 40, 41$ পিথাগোরীয় ত্রয়ী ($9^2 + 40^2 = 41^2$), তাই এটি সমকোণী ত্রিভুজ এবং অতিভুজ $= 41$। $\\therefore$ পরিবৃত্তের ব্যাসার্ধ $= \\frac{41}{2} = 20.5$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t3:q1",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক অনুপাত অন্যান্য",
          "sourceTag": "BUET 13-14, অসীম স্যার, কেতাব স্যার"
        },
        {
          "typeId": 30603,
          "prompt": "একটি বৃত্তচাপ কেন্দ্রে $60^{\\circ}$ কোণ উৎপন্ন করে। বৃত্তটির ব্যাসার্ধ $3\\text{ cm}$ হলে, বৃত্তকলার ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "$\\frac{2\\pi}{3}$ বর্গ একক",
            "$\\frac{\\pi}{2}$ বর্গ একক",
            "$\\frac{3\\pi}{2}$ বর্গ একক",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক অনুপাত অন্যান্য",
            "whyThisValue": "$\\frac{3\\pi}{2}$ বর্গ একক।",
            "steps": [
              "এখানে $\\theta = 60^\\circ = \\frac{\\pi}{3}$ এবং $r = 3\\text{ cm}$। বৃত্তকলার ক্ষেত্রফল $= \\frac{1}{2} r^2 \\theta = \\frac{1}{2} \\times 3^2 \\times \\frac{\\pi}{3} = \\frac{3\\pi}{2}$ বর্গ একক।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t3:q2",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক অনুপাত অন্যান্য",
          "sourceTag": "RU C 22-23 (SHIFT 2)"
        },
        {
          "typeId": 30603,
          "prompt": "$\\sin\\theta = \\frac{3}{5}$ হলে $\\tan\\theta$ এর মান কত?",
          "options": [
            "$5/4$",
            "$4/3$",
            "$5/3$",
            "$3/4$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক অনুপাত অন্যান্য",
            "whyThisValue": "$3/4$।",
            "steps": [
              "$\\sin\\theta = \\frac{3}{5} \\Rightarrow \\cos\\theta = \\sqrt{1 - \\frac{9}{25}} = \\frac{4}{5}$। $\\therefore \\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{3/5}{4/5} = \\frac{3}{4}$। (শুদ্ধি নোট: প্রশ্নে চতুর্ভাগ উল্লেখ না থাকায় সাধারণভাবে $\\tan\\theta = \\pm\\frac{3}{4}$; ১ম চতুর্ভাগ ধরে অপশনের মান $\\frac{3}{4}$ নেওয়া হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t3:q3",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক অনুপাত অন্যান্য",
          "sourceTag": "JU A 20-21 SET A"
        },
        {
          "typeId": 30603,
          "prompt": "$\\sec\\theta = 5/2$ হলে, $\\tan\\theta$ এর মান কত?",
          "options": [
            "$\\sqrt{21}/2$",
            "$2/\\sqrt{21}$",
            "$5/7$",
            "$5/2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক অনুপাত অন্যান্য",
            "whyThisValue": "$\\sqrt{21}/2$।",
            "steps": [
              "$\\tan\\theta = \\sqrt{\\sec^2\\theta - 1} = \\sqrt{\\frac{25}{4} - 1} = \\frac{\\sqrt{21}}{2}$। (ব্যাখ্যাটি নিচের ছবিতে দেওয়া আছে) (শুদ্ধি নোট: প্রশ্নে চতুর্ভাগ উল্লেখ না থাকায় সাধারণভাবে $\\tan\\theta = \\pm\\frac{\\sqrt{21}}{2}$; ১ম চতুর্ভাগ ধরে অপশনের মান $\\frac{\\sqrt{21}}{2}$ নেওয়া হয়েছে।)"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t3:q4",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক অনুপাত অন্যান্য",
          "sourceTag": "JU A 19-20 SET P"
        },
        {
          "typeId": 30603,
          "prompt": "কোনটি অসম্ভব ?",
          "options": [
            "$\\tan\\theta = \\frac{3}{7}$",
            "$\\cot\\theta = \\frac{7}{3}$",
            "$\\sec\\theta = \\frac{11}{3}$",
            "$\\csc\\theta = 0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক অনুপাত অন্যান্য",
            "whyThisValue": "$\\csc\\theta = 0$।",
            "steps": [
              "$\\csc\\theta$ এর রেঞ্জ হলো $\\mathbb{R} - (-1, 1)$, অর্থাৎ $|\\csc\\theta| \\ge 1$। তাই $\\csc\\theta = 0$ অসম্ভব।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t3:q5",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক অনুপাত অন্যান্য",
          "sourceTag": "JU A 13-14 SET 3"
        },
        {
          "typeId": 30603,
          "prompt": "$\\sin\\theta, \\cos\\theta, \\tan\\theta \\dots$ এগুলো হচ্ছে ত্রিভুজের ___।",
          "options": [
            "দুই বাহুর অনুপাত",
            "দুই কোণের অনুপাত",
            "বাহুর দৈর্ঘ্য",
            "কোণের পরিমাণ"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক অনুপাত অন্যান্য",
            "whyThisValue": "দুই বাহুর অনুপাত।",
            "steps": [
              "সমকোণী ত্রিভুজে $\\sin\\theta =$ লম্ব/অতিভুজ, $\\cos\\theta =$ ভূমি/অতিভুজ, $\\tan\\theta =$ লম্ব/ভূমি।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t3:q6",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক অনুপাত অন্যান্য",
          "sourceTag": "JU A 13-14 SET 3"
        },
        {
          "typeId": 30603,
          "prompt": "একটি ত্রিভুজের বাহুগুলোর দৈর্ঘ্য যথাক্রমে $5\\text{ cm}, 12\\text{ cm}, 13\\text{ cm}$ হলে ত্রিভুজটি?",
          "options": [
            "স্থূলকোণী ত্রিভুজ",
            "সূক্ষ্মকোণী ত্রিভুজ",
            "সমকোণী ত্রিভুজ",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক অনুপাত অন্যান্য",
            "whyThisValue": "সমকোণী ত্রিভুজ।",
            "steps": [
              "$5^2 + 12^2 = 25 + 144 = 169 = 13^2$, অর্থাৎ $a^2 + b^2 = c^2$। $\\therefore$ সমকোণী ত্রিভুজ।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t3:q7",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক অনুপাত অন্যান্য",
          "sourceTag": "RUET 10-11, CUET 09-10, RU F 12-13, অসীম স্যার"
        },
        {
          "typeId": 30603,
          "prompt": "ত্রিভুজের লম্ব ও ভূমি উভয়ের মান $9$ হলে $\\tan\\theta =$ ?",
          "options": [
            "$1/\\sqrt{2}$",
            "$1$",
            "$1/\\sqrt{3}$",
            "$\\sqrt{3}/2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক অনুপাত অন্যান্য",
            "whyThisValue": "$1$।",
            "steps": [
              "$\\tan\\theta = \\frac{\\text{opposite}}{\\text{adjacent}} = \\frac{9}{9} = 1$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t3:q8",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক অনুপাত অন্যান্য",
          "sourceTag": "RU F 11-12"
        },
        {
          "typeId": 30603,
          "prompt": "$\\sin(4x+1)$ এর পর্যায় কত?",
          "options": [
            "$4\\pi$",
            "$\\pi$",
            "$2\\pi$",
            "$\\pi/2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিকোণমিতিক অনুপাত অন্যান্য",
            "whyThisValue": "$\\pi/2$।",
            "steps": [
              "$\\sin x$ এর মৌলিক পর্যায় $2\\pi$। সুতরাং $\\sin(4x+1)$ এর পর্যায় $= \\frac{2\\pi}{4} = \\frac{\\pi}{2}$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t3:q9",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিকোণমিতিক অনুপাত অন্যান্য",
          "sourceTag": "BSMRSTU A 19-20"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "math-p1-ch06-trig-ratio:t4",
      "title": "ঘড়ির কাটা সম্পর্কিত",
      "questions": [
        {
          "typeId": 30604,
          "prompt": "বেলা ২ টার সময় ঘন্টা ও মিনিটের কাঁটা পরস্পর কত ডিগ্রি কোণ উৎপন্ন করে?",
          "options": [
            "$45$",
            "$50$",
            "$65$",
            "$60$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ঘড়ির কাটা সম্পর্কিত",
            "whyThisValue": "$60$।",
            "steps": [
              "ঘড়ির কাঁটাদ্বয়ের মধ্যবর্তী কোণ $\\theta = \\left|30H - \\frac{11}{2}M\\right|$। এখানে $H = 2, M = 0 \\therefore \\theta = |30 \\times 2 - 0| = 60^\\circ$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t4:q1",
          "formulaIndex": 0,
          "formulaLabel": "ঘড়ির কাটা সম্পর্কিত",
          "sourceTag": "JU D 16-17 SET 3, JU D 14-15 SET 1"
        },
        {
          "typeId": 30604,
          "prompt": "বিকেল $4$ টায় ঘন্টার কাঁটা ও মিনিটের কাঁটার মধ্যে কোণের পরিমাণ -",
          "options": [
            "$90^\\circ$",
            "$180^\\circ$",
            "$120^\\circ$",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ঘড়ির কাটা সম্পর্কিত",
            "whyThisValue": "$120^\\circ$।",
            "steps": [
              "প্রতি ঘণ্টার ব্যবধান $30^\\circ$। বিকাল ৪টায় ব্যবধান ৪ ঘর, তাই কোণ $= 4 \\times 30^\\circ = 120^\\circ$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t4:q2",
          "formulaIndex": 0,
          "formulaLabel": "ঘড়ির কাটা সম্পর্কিত",
          "sourceTag": "JU A 11-12 SET 1"
        },
        {
          "typeId": 30604,
          "prompt": "বিকাল $5$ টায় ঘন্টার কাঁটা ও মিনিটের কাঁটার মধ্যে কোণের পরিমাণ-",
          "options": [
            "$150^\\circ$",
            "$120^\\circ$",
            "$180^\\circ$",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ঘড়ির কাটা সম্পর্কিত",
            "whyThisValue": "$150^\\circ$।",
            "steps": [
              "$\\theta = \\frac{|60H - 11M|}{2} = \\frac{|60 \\times 5 - 11 \\times 0|}{2} = 150^\\circ$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch06-trig-ratio:t4:q3",
          "formulaIndex": 0,
          "formulaLabel": "ঘড়ির কাটা সম্পর্কিত",
          "sourceTag": "JU A 11-12 SET 4"
        }
      ]
    }
  ]
};
