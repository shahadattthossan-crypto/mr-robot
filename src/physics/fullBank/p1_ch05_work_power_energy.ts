import type { FullBankChapterData } from "./types";

export const FULL_BANK_P1_CH05_WORK_POWER_ENERGY: FullBankChapterData = {
  "subject": "physics",
  "paper": 1,
  "chapterNumber": 5,
  "chapterId": "ch05-work-power-energy",
  "chapterNameBn": "কাজ, শক্তি ও ক্ষমতা",
  "sourceKind": "full-md",
  "totalMcqCount": 182,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "ch05-work-power-energy:t1",
      "title": "কাজ",
      "questions": [
        {
          "typeId": 10501,
          "prompt": "ধনাত্মক কাজের ক্ষেত্রে বল ও সরণের মধ্যবর্তী কোণ $\\theta$ এর মান-",
          "options": [
            "$0^\\circ \\le \\theta < 90^\\circ$",
            "$0^\\circ < \\theta \\le 180^\\circ$",
            "$0^\\circ \\le \\theta < 180^\\circ$",
            "$90^\\circ < \\theta \\le 180^\\circ$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "ধনাত্মক কাজের ক্ষেত্রে বল এবং সরণের মধ্যবর্তী কোণ $\\theta$ এর মান $0^\\circ \\le \\theta < 90^\\circ$ হবে। এর কারণ হলো কাজ $W = FScos\\theta$ সূত্র দ্বারা প্রকাশিত হয়। যখন $\\theta$ এর মান $0^\\circ$ থেকে $90^\\circ$ এর মধ্যে থাকে, তখন $\\cos\\theta$ এর মান ধনাত্মক হয়, যার ফলে কাজের মানও ধনাত্মক হয়।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q1",
          "sourceTag": "GST A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "নিচের কোন্ শর্তের জন্য কৃতকাজ ধনাত্মক বলে বিবেচিত হবে?",
          "options": [
            "$0^\\circ < \\theta < 90^\\circ$",
            "$0^\\circ \\leq \\theta < 90^\\circ$",
            "$90^\\circ < \\theta \\leq 180^\\circ$",
            "$90^\\circ \\leq \\theta \\leq 180^\\circ$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "আমরা জানি, কৃতকাজের সমীকরণটি হলো:",
            "steps": [
              "$W = Fs \\cos \\theta$",
              "এখানে: $W$ = কাজ, $F$ = প্রযুক্ত বল, $s$ = সরণ, $\\theta$ = বল ও সরণের মধ্যবর্তী কোণ।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q2",
          "sourceTag": "KhU B 25-26",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "কাজের পরিমাণ সবচেয়ে বেশি হয় যখন প্রযুক্ত বল ও সরণের মধ্যে কোণের মান হয়",
          "options": [
            "0°",
            "45°",
            "90°",
            "30°"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "কাজের পরিমাণ সর্বাধিক হয় যখন প্রযুক্ত বল এবং সরণের মধ্যবর্তী কোণ $0^{\\circ}$ হয়। এটি কারণ কাজের সূত্র হল $W = Fs \\cos\\theta$, যেখানে $W$ কাজ, $F$ প্রযুক্ত বল, $s$ সরণ এবং $\\theta$ হল বল ও সরণের মধ্যবর্তী কোণ। যখন $\\theta = 0^{\\circ}$ হয়, তখন $\\cos 0^{\\circ} = 1$ হয়, যা $\\cos\\theta$ এর সর্বোচ্চ মান। ফলে, $W = Fs \\times 1 = Fs$, যা কাজের সর্বাধিক পরিমাণ নির্দেশ করে।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q3",
          "sourceTag": "JnU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "বল ও সরণের মধ্যবর্তী কোণ কত হলে কাজ শুন্য হবে?",
          "options": [
            "60°",
            "90°",
            "120°",
            "180°"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "কাজ $W$ কে বল $F$ এবং সরণ $s$ এর ডট গুণফল হিসাবে সংজ্ঞায়িত করা হয়। গাণিতিকভাবে, $W = F \\cdot s = Fs \\cos\\theta$, যেখানে $\\theta$ হলো বল $F$ এবং সরণ $s$ এর মধ্যবর্তী কোণ। কাজ শূন্য হবে যখন $Fs \\cos\\theta = 0$ হবে। যেহেতু $F$ এবং $s$ অ-শূন্য, তাই $\\cos\\theta = 0$ হতে হবে। $\\cos\\theta = 0$ হয় যখন $\\theta = 90^\\circ$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q4",
          "sourceTag": "KhU B 25-26",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "500 g ড়রের একটি বস্তু 1N বলের ক্রিয়ায় বলের সাথে 60° কোণে 50 cm সরন হলে বস্তুর উপর কৃত কাজের পরিমাণ কত?",
          "options": [
            "25 J",
            "0.25 J",
            "0.50 J",
            "12.50 J"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "প্রদত্ত তথ্য অনুযায়ী, বস্তুর ভর $m = 500\\text{ g} = 0.5\\text{ kg}$, প্রযুক্ত বল $F = 1\\text{ N}$, বলের সাথে কোণ $\\theta = 60^\\circ$ এবং সরণ $s = 50\\text{ cm} = 0.5\\text{ m}$। কৃত কাজ $W = F s \\cos\\theta$ সূত্র ব্যবহার করে গণনা করা যেতে পারে। এখানে, $W = 1\\text{ N} \\times 0.5\\text{ m} \\times \\cos(60^\\circ) = 0.5 \\times 0.5 = 0.25\\text{ J}$। সুতরাং, বস্তুর উপর কৃত কাজের পরিমাণ $0.25\\text{ J}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q5",
          "sourceTag": "CU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "কেন্দ্রমুখী বল দ্বারা কৃত কাজ-",
          "options": [
            "ধনাত্মক",
            "অসীম",
            "শূন্য",
            "ঋণাত্মক"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "সঠিক উত্তর: (C) শূন্য",
            "steps": [
              "বৃত্তাকার পথে ঘূর্ণায়মান বস্তুর ক্ষেত্রে কেন্দ্রমুখী বল ($F$) সর্বদা বৃত্তের কেন্দ্রের দিকে, অর্থাৎ ব্যাসার্ধ বরাবর ক্রিয়া করে। অন্যদিকে, বস্তুর সরণ ($s$) সর্বদা বৃত্তের স্পর্শক বরাবর ঘটে। বল এবং সরণের মধ্যবর্তী কোণ ($\\theta$) সবসময় $90^\\circ$ হয়।",
              "কাজ বা কৃতকার্যের সংজ্ঞা অনুযায়ী, $W = Fs \\cos\\theta$",
              "এখানে, $\\theta = 90^\\circ$ হলে, $W = Fs \\cos 90^\\circ = Fs \\times 0 = 0$",
              "যেহেতু বল ও সরণ পরস্পর লম্বভাবে কাজ করে, তাই কেন্দ্রমুখী বল দ্বারা কৃত কাজ শূন্য।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q6",
          "sourceTag": "IU-E 16-17 (Set A), BSc NURSING 24-25, DIN.B 25, CU A 25-26, DB 19",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "একটি মার্বেলকে সুতায় বেঁধে বৃত্তাকার পথে ঘোরালে কাজের পরিমাণ হবে-",
          "options": [
            "ঋণাত্মক",
            "ধনাত্মক",
            "সর্বোচ্চ",
            "শূন্য"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "বৃত্তাকার পথে ঘোরানোর সময় যদি বস্তুটির দ্রুতি (speed) স্থির থাকে, তাহলে সরণ এবং বলের মধ্যবর্তী কোণ 90 ডিগ্রি হয়। এই ক্ষেত্রে, কৃতকাজ (Work done) শূন্য হয়, কারণ কৃতকাজের সূত্র হলো W = Fd cosθ, যেখানে θ হলো বল ও সরণের মধ্যবর্তী কোণ। যখন θ = 90°, তখন cos 90° = 0, সুতরাং W = 0।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q7",
          "sourceTag": "KhU B Unit 24-25",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "একটি গাড়ি ভূমির সাথে $30^\\circ$ কোণে $120\\text{ N}$ বল প্রয়োগ করে একটি বস্তুকে টেনে $2\\text{ ms}^{-1}$ সমবেগে সরাতে পারে। গাড়িটি $1\\text{ min}$ সময়ে কতটুকু কাজ করবে?",
          "options": [
            "$1.24 \\times 10^4\\text{ J}$",
            "$1.5 \\times 10^4\\text{ J}$",
            "$2.24 \\times 10^4\\text{ J}$",
            "$2.2 \\times 10^4\\text{ J}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "প্রদত্ত মানসমূহ:",
            "steps": [
              "প্রয়োগকৃত বলের মান, $F = 120\\text{ N}$, ভূমির সাথে কোণ, $\\theta = 30^\\circ$, সমবেগ, $v = 2\\text{ ms}^{-1}$, সময়, $t = 1\\text{ min} = 60\\text{ s}$।",
              "অণুভূমিক সরণ: $s = v \\times t = 2\\text{ ms}^{-1} \\times 60\\text{ s} = 120\\text{ m}$",
              "কৃত কাজ: $W = Fs\\cos\\theta = 120\\text{ N} \\times 120\\text{ m} \\times \\cos(30^\\circ) = 14400 \\times 0.8660 = 12470.4\\text{ J} \\approx 1.24 \\times 10^4\\text{ J}$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q8",
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "What is the value of angle $\\theta$ between force and displacement in positive work? (ধনাত্মক (Positive Work) কাজের ক্ষেত্রে বল ও সরণের মধ্যবর্তী কোণ $\\theta$ এর মান কোনটি)",
          "options": [
            "$0^{\\circ}\\leq\\theta<90^{\\circ}$",
            "$90^{\\circ}<\\theta\\leq180^{\\circ}$",
            "$0^{\\circ}<\\theta \\leq 90^{\\circ}$",
            "$90^{\\circ}\\leq\\theta<180^{\\circ}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$W=\\vec{F}\\cdot\\vec{S}=FS\\cos\\theta$। $W$ ধনাত্মক হবে যখন $\\cos\\theta>0$, অর্থাৎ $0^{\\circ}\\leq\\theta<90^{\\circ}$। $\\theta=90^{\\circ}$ হলে $\\cos\\theta=0$, কাজ শূন্য; $90^{\\circ}<\\theta\\leq180^{\\circ}$ হলে কাজ ঋণাত্মক।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q9",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "500 gm ভরের একটি বস্তুকে স্থির অবস্থান থেকে 2N বল প্রয়োগে 1m দূরত্বে সরানো হল। বস্তুর উপর কৃতকাজের পরিমাণ কত?",
          "options": [
            "9.8J",
            "2.0J",
            "4.9J",
            "0.5J"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "আমরা জানি, কোনো বস্তুর ওপর বল প্রয়োগের ফলে যদি তার সরণ ঘটে, তবে কৃতকাজ $(W)$ হলো বল $(F)$ এবং সরণের $(s)$ গুণফল।",
            "steps": [
              "$W = F \\cdot s$",
              "এখানে, প্রযুক্ত বল $(F) = 2\\text{ N}$, সরণ $(s) = 1\\text{ m}$, বস্তুর ভর $(m) = 500\\text{ gm}$ (প্রয়োজন নেই)।",
              "$W = 2\\text{ N} \\times 1\\text{ m} = 2\\text{ J}$। অতএব, বস্তুর ওপর কৃতকাজের পরিমাণ 2.0 জুল।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q10",
          "sourceTag": "CU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "8 মিটার দৈর্ঘ্যের একটি মই দেয়ালের সাথে 60 ডিগ্রি কোণে হেলানো আছে। 80 কেজি ভরের একজন ব্যাক্তি মইয়ের চূড়ায় ওঠে। ব্যক্তি কর্তৃক কাজের পরিমাণ নির্ণয় কর।",
          "options": [
            "320J",
            "5440J",
            "544J",
            "3136J"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$\\cos 60^{\\circ} = \\frac{h}{8} \\Rightarrow h = 4\\text{ m}$। এখানে, $W = mgh = 80 \\times 9.8 \\times 4 = 3136\\text{ J}$।",
            "steps": [
              "এখানে ব্যাক্তি অভিকর্ষজ বলের বিরুদ্ধে কাজ করছে, অভিকর্ষ বল উলম্ব দিকে হওয়ায় ব্যাক্তির উলম্ব সরণ বের করতে হবে"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q11",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "কাজের মাত্রা সমীকরণ কোনটি?",
          "options": [
            "$MLT^{-1}$",
            "$MLT^{-2}$",
            "$ML^2T^{-2}$",
            "$ML^2\\ T^2$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$W=FS \\Rightarrow\\left[W\\right]=\\left[MLT^{-2}\\right]\\times\\left[L\\right]=\\left[\\ ML^2T^{-2}\\right]$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q12",
          "sourceTag": "CB 19, DAT 1-2",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "কাজের মান শূন্য হবে যদি প্রযুক্ত বল ও সরণের মধ্যবর্তী কোণ",
          "options": [
            "900",
            "1800",
            "00",
            "3600"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "প্রযুক্ত বল ও সরণের মধ্যবর্তী কোণ $90^\\circ$ হলে কাজের মান শূন্য হবে। এর কারণ হলো কাজের সূত্র হলো $W = Fd \\cos\\theta$, যেখানে $W$ কাজ, $F$ প্রযুক্ত বল, $d$ সরণ এবং $\\theta$ হলো বল ও সরণের মধ্যবর্তী কোণ। যখন $\\theta = 90^\\circ$ হয়, তখন $\\cos 90^\\circ = 0$ হয়। ফলে, $W = Fd \\times 0 = 0$। (শুদ্ধি নোট: অপশনগুলোর \"900\", \"1800\", \"00\", \"3600\" মূলত OCR ত্রুটি, যা যথাক্রমে $90^\\circ, 180^\\circ, 0^\\circ, 360^\\circ$ নির্দেশ করে।)",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q13",
          "sourceTag": "Jnu A 24-25 (Shift-3)",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "যদি বল $F = 8\\hat{i} - 2\\hat{j}$ এবং সরণ $r = 6\\hat{i} + 8\\hat{k}$ হয়, তবে কৃতকাজ এর মান কত?",
          "options": [
            "48",
            "32",
            "8",
            "6"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$\\mathrm{W}=\\overrightarrow{\\mathrm{F}} \\cdot \\overrightarrow{\\mathrm{r}}=(8 \\hat{\\mathrm{i}}-2 \\hat{\\mathrm{j}}) \\cdot(6 \\hat{\\mathrm{i}}+8 \\hat{\\mathrm{k}})=48+0=48$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q14",
          "sourceTag": "CU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "2N বল কোন নির্দিষ্ট ভরের বস্তুর উপর ক্রিয়া করায় বস্তুটি বলের দিকের সাথে 60° কোণ উৎপন্ন করে 5m দূরে সরে গেল। কাজের পরিমাণ কত?",
          "options": [
            "2.5 J",
            "10 J",
            "5 J",
            "20 J"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$\\mathrm{W}=\\mathrm{F} \\operatorname{s} \\cos \\theta=2 \\mathrm{~N} \\times 5 \\mathrm{~m} \\times \\cos 60^{\\circ}=5 \\mathrm{~J}$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q15",
          "sourceTag": "CU A 12-13, FET 20-21",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "একটি কণার উপর $\\vec{F}=(-2 \\hat{\\imath}+3 \\hat{\\jmath}+3 \\hat{k})$ নিউটন বল প্রয়োগের ফলে কণাটি (3, -4, -2) বিন্দু থেকে (-2, 3, 5) বিন্দুতে স্থানান্তরিত হয়। বল কর্তৃক সম্পাদিত কাজের পরিমাণ কত?",
          "options": [
            "52 J",
            "59 J",
            "48 J",
            "54 J"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$\\vec{r} = (-2\\hat{i} + 3\\hat{j} + 5\\hat{k}) - (3\\hat{i} - 4\\hat{j} - 2\\hat{k}) = -5\\hat{i} + 7\\hat{j} + 7\\hat{k}$",
            "steps": [
              "$\\therefore W = \\vec{F} \\cdot \\vec{r} = 10 + 21 + 21 = 52 J$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q16",
          "sourceTag": "RU C 24-25",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "একটি রাইফেলের গুলির বেগ যদি দ্বিগুণ করা হয় তাহলে এর গতিশক্তি কতগুণ হবে?",
          "options": [
            "দ্বিগুণ",
            "আটগুণ",
            "চারগুণ",
            "ষোলগুণ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "কোনো বস্তুর গতিশক্তি তার বেগের বর্গের সমানুপাতিক; $E_k\\propto\\ v^2$ অর্থাৎ বেগ দ্বিগুণ বৃদ্ধি পেলে গতিশক্তি 4 গুণ বৃদ্ধি পাবে।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q17",
          "sourceTag": "CU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "একটি রাইফেলের গুলি একটি তক্তাকে ঠিক ভেদ করতে পারে। যদি গুলির বেগ দ্বিগুণ করা হয় তবে অনুরূপ কয়টি তক্তা ভেদ করতে পারবে?",
          "options": [
            "2",
            "20",
            "16",
            "4"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "বেগ 2 গুণ করলে গতিশক্তি $2^2 = 4$ গুণ হয়।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q18",
          "sourceTag": "JnU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "একটি কণার উপর $\\vec{F}=(6 \\hat{i}-3 \\hat{j}+3 \\hat{k})$ নিউটন বল প্রয়োগের ফলে কণাটির $\\vec{r}=(2 \\hat{i}+2 \\hat{j}+\\hat{k})$ সরণ হয়। প্রযুক্ত বল কর্তৃক সম্পাদিত কাজের পরিমাণ কত?",
          "options": [
            "12J",
            "5J",
            "20J",
            "9J"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "(6×2)-6+3=9J",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q19",
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "কাজের অভিকর্ষীয় একক কি?",
          "options": [
            "kgm",
            "N.m",
            "N.m2",
            "kg.m2"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "অভিকর্ষীয় একক হলো এমন একক যেখানে বলের মানকে অভিকর্ষজ ত্বরণের সাপেক্ষে প্রকাশ করা হয়।",
            "steps": [
              "পরম একক: $J$ বা $N \\cdot m$",
              "অভিকর্ষীয় একক: $kg \\cdot m$ (কিলোগ্রাম-মিটার) বা $gm \\cdot cm$",
              "১ কিলোগ্রাম-মিটার কাজ বলতে বোঝায়, ১ কেজি ভরের কোনো বস্তুকে অভিকর্ষজ বলের বিরুদ্ধে ১ মিটার উপরে তুলতে যে পরিমাণ কাজ সম্পন্ন হয়। গাণিতিকভাবে, $1 , kg \\cdot m = 1 , kg \\times 9.8 , ms^{-2} \\times 1 , m = 9.8 , J$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q20",
          "sourceTag": "ইস্‌হাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "$500 \\mathrm{~g}$ ভরের একটি কণার উপর $(6x^{2}-4x) \\mathrm{N}$ বল ক্রিয়া করায় বস্তুটি বলের দিকে $x=0$ অবস্থান হতে $x=2$ অবস্থানে সরে গেলে বলের দ্বারা কৃতকাজের পরিমাণ কত J?",
          "options": [
            "8",
            "6",
            "4",
            "2"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$\\begin{array}{l} W =\\int F d x =\\int_{0}^{2}\\left(6 x^{2}-4 x\\right) d x =\\left[2 x^{3}-2 x^{2}\\right]_{0}^{2} =(16-8)-(0-0) =8 J\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q21",
          "sourceTag": "GST A 22-23",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "কাজের মান শূন্য হবে যদি প্রযুক্ত বল ও সরণের মধ্যর্তী কোণ-",
          "options": [
            "$0^\\circ$",
            "$90^\\circ$",
            "$60^\\circ$",
            "$180^\\circ$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "আমরা জানি, কাজের গাণিতিক সমীকরণ হলো: $W = Fs \\cos \\theta$। যখন বল ও সরণের মধ্যবর্তী কোণ $\\theta = 90^\\circ$ হয়, তখন $W = Fs \\cos 90^\\circ = Fs \\times 0 = 0$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q22",
          "sourceTag": "CU A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "বল, সরণ ও কাজ এর মধ্যে সম্পর্ক হলো—",
          "options": [
            "$W = \\vec{F}.\\vec{S}$",
            "$W = FS \\cos\\theta$",
            "$\\vec{W} = \\vec{F} \\times \\vec{S} \\cos\\theta$",
            "a ও b উভয়ই"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "কাজ, বল এবং সরণের মধ্যে সম্পর্ক হলো $W = \\vec{F}.\\vec{S}$ অথবা $W = FS \\cos\\theta$। ভেক্টর রূপে $W = \\vec{F}.\\vec{S}$ এবং স্কেলার রূপে $W = FS \\cos\\theta$। এই দুটি সমীকরণ একই সম্পর্ককে প্রকাশ করে, কারণ ডট গুণফলের সংজ্ঞা অনুযায়ী $\\vec{F}.\\vec{S} = FS \\cos\\theta$। সুতরাং, বিকল্প A এবং B উভয়ই সঠিক।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q23",
          "sourceTag": "JnU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "$(4 \\hat{j}+3 \\hat{k})N$ বল প্রয়োগ করায় একটি বস্তু $(-2 \\hat{i}+5 \\hat{j})$ অবস্থান থেকে $(4 \\hat{i}$ $+3 \\hat{\\mathbf{j}}$ ) অবস্থান সরে যায় ।কাজ কত?",
          "options": [
            "-8J",
            "11J",
            "5J",
            "2J"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "প্রযুক্ত বল $F = (0\\hat{i} + 4\\hat{j} + 3\\hat{k})$ N, আদি অবস্থান $r_1 = (-2\\hat{i} + 5\\hat{j})$ m, শেষ অবস্থান $r_2 = (4\\hat{i} + 3\\hat{j})$ m।",
            "steps": [
              "সরণ $\\Delta r = r_2 - r_1 = (6\\hat{i} - 2\\hat{j})$ m।",
              "কৃতকাজ $W = F \\cdot \\Delta r = (0 \\times 6) + (4 \\times -2) + (3 \\times 0) = -8 \\text{ Joule}$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q24",
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "একটি রাবার ব্যাণ্ডকে টেনে $x$ পরিমাণ বৃদ্ধি করলে রাবার ব্যান্ডে সৃষ্ট প্রত্যাবর্তী বল হলো $F=a x+b x^{2}$ (এখানে a এবং b ধ্রুবক) I রবার ব্যান্ডকে $x=0$ থেকে $x=L$ পর্যন্ত প্রসারিত করতে সম্পন্ন কৃতকাজের মান কত?",
          "options": [
            "$a L^{2}+b L x^{3}$",
            "$\\frac{a L^{2}}{2}+2 b L^{2}$",
            "$a+2 b L$",
            "$\\frac{a L^{2}}{2}+\\frac{b L^{3}}{3}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$\\int \\mathrm{dW}=\\int \\mathrm{Fdx} \\Rightarrow \\mathrm{W}=\\int_{0}^{\\mathrm{L}}\\left(\\mathrm{ax}+\\mathrm{bx}^{2}\\right) \\mathrm{dx}=\\left[\\frac{\\mathrm{ax^{2 }}}{2}+\\frac{\\mathrm{bx}^{3}}{3}\\right]_{0}^{\\mathrm{L}}=\\frac{\\mathrm{aL}^{2}}{2}+\\frac{\\mathrm{bL}^{3}}{3}$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q25",
          "sourceTag": "DU A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "1 টি মোটরের ক্ষমতা 16W। 4 মিনিটে এর দ্বারা কৃতকাজ কত হবে?",
          "options": [
            "3400j",
            "3440j",
            "3700j",
            "3840j"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$W=16 \\times( 4 \\times 60)=3840 J$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q26",
          "sourceTag": "BUP FST 19 20",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "সংরক্ষণশীল বল দ্বারা 1kg ভরের বস্তুকে A বিন্দু থেকে B বিন্দুতে নেওয়া হলো এবং B বিন্দু থেকে A বিন্দুতে ফিরিয়ে আনা হলো।বস্তটির উপর কত জুল কাজ করা হলো?",
          "options": [
            "1",
            "0",
            ".5",
            "2"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "সংরক্ষণশীল বল দ্বারা সম্পাদিত কাজের একটি প্রধান বৈশিষ্ট্য হলো—এই বল দ্বারা কোনো বস্তুকে একটি পূর্ণ চক্রে আবর্তন করালে সর্বমোট কাজের পরিমাণ শূন্য (0) হয়।",
            "steps": [
              "$W_{\\text{total}} = W_{A \\to B} + W_{B \\to A} = W_{A \\to B} - W_{A \\to B} = 0 \\text{ J}$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q27",
          "sourceTag": "GST A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "একটি মোটরের ক্ষমতা 16 watt হলে 4 মিনিটে এর দ্বারা কৃতকাজের পরিমাণ কত?",
          "options": [
            "64 J",
            "3840 J",
            "240 J",
            "960 J"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$\\mathrm{W}=\\mathrm{Pt}=16 \\times 4 \\times 60=3840 \\mathrm{~J}$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q28",
          "sourceTag": "CU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "একটি কণার উপর $\\vec{F}=(-2 \\hat{i}+3 \\hat{j}+4 \\hat{k}) N$ বল প্রয়োগের ফলে $Q(3,-$ $4,-2)$ বিন্দু থেকে $P(-2,3,5)$ বিন্দুতে স্থানান্তরিত হয়। বল কর্তৃক সম্পাদিত কাজের পরিমাণ কত?",
          "options": [
            "$50 \\mathrm{~J}$",
            "$55 \\mathrm{~J}$",
            "$59 \\mathrm{~J}$",
            "$60 \\mathrm{~J}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$\\vec{s}=(-2-3)\\hat{i}+(3+4)\\hat{j}+(5+2)\\hat{k}=-5\\hat{i}+7\\hat{j}+7\\hat{k}$",
            "steps": [
              "$W=\\vec{F}\\cdot\\vec{s}=(2)\\cdot(5)+(3\\times 7)+(4\\times 7)=59 J$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q29",
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "5টি ঘনাকৃতির পাথর খন্ডের প্রতিটির আয়তন $0.216 \\mathrm{~m}^{3}$ ও ভর $300 \\mathrm{~kg}$ । এদের একটি অপরটির উপর রেখে একটি স্তম্ভ প্রস্তুত করতে কৃত কাজের পরিমান কত? [g=9.8 $\\mathrm{ms}^{-2}$ ]",
          "options": [
            "$17600 \\mathrm{~J}$",
            "$17650 \\mathrm{~J}$",
            "$17640 \\mathrm{~J}$",
            "$17000 \\mathrm{~J}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "প্রতিটি পাথরের উচ্চতা $h = \\sqrt[3]{0.216} = 0.6 \\text{ m}$।",
            "steps": [
              "১ম পাথর: $W_1 = 0$, ২য় পাথর: $mgh$, ৩য় পাথর: $2mgh$, ৪থ পাথর: $3mgh$, ৫ম পাথর: $4mgh$।",
              "মোট কাজ $W = \\frac{n(n-1)}{2}mgh = \\frac{5(5-1)}{2} \\times 300 \\times 9.8 \\times 0.6 = 17,640 J$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q30",
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "15 N বল প্রয়োগে একটি গাড়িকে 50 m সরাতে কাজ কত কাজ করতে হবে?বল ও সরণের মধ্যবর্তী কোণ 60°। কাজের মান নির্ণয় কর।",
          "options": [
            "500 J",
            "350 J",
            "750 J",
            "375 J"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$W = Fscos\\theta = 15 \\times 50 \\times \\cos60^{\\circ} = 375 , \\text{J}$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q31",
          "sourceTag": "JU A 24-25 SET-10",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "6Kg ভর বিশিষ্ট একটি কণা x=0.2t2-0.02t3 সুত্র অনুসারে গতিশীল হয়।প্রথম 4 সেকেন্ডে বল দ্বারা কৃতকাজ কত?",
          "options": [
            "1.1231j",
            "2.6428j",
            "2.1324j",
            "1.2288j"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "কাজ, $W = \\text{E}{\\text{k}2} - \\text{E}{\\text{k}1}$",
            "steps": [
              "$x = 0.2t^2 - 0.02t^3 \\implies v = \\frac{dx}{dt} = 0.4t - 0.06t^2$",
              "$t=0$ এ $v = 0$; $t=4$ এ $v = 0.4 \\times 4 - 0.06 \\times 4^2 = 0.64\\text{ m/s}$",
              "$\\therefore W = \\frac{1}{2} \\times 6 \\times 0.64^2 - 0 = 1.2288j$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q32",
          "sourceTag": "CU-A 19-20 Set-1",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "একটি চলন্ত বস্তুর ওপর 50 N বল প্রয়োগ করলে তার বেগ বৃদ্ধি পেয়ে 10 m/sec এ পৌঁছায় এবং বস্তুর গতি সামান্যই পরিবর্তিত হয়। বস্তুটি দ্বারা একক সময়ে কৃত কাজের পরিমাণ কত?",
          "options": [
            "500 J/sec",
            "200 J/sec",
            "350 J/sec",
            "800 J/sec"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "একক সময়ে কৃতকাজ, $P = Fv = 50 \\times 10 = 500$ J/sec",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q33",
          "sourceTag": "JU A 23-24 SET-I",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "একটা কণার উপর $F = \\left ( \\hat{i} - 2 \\hat{j} + 4 \\hat{k} \\right ) N$ বল প্রয়োগ করার ফল কণাটির $d = \\left ( 2 \\hat{i} + n \\hat{j} + \\hat{k} \\right ) m$ সরণ হয়।n এর মান কত হলে সম্পাদিত কাজের মান শূন্য হবে?",
          "options": [
            "2",
            "5",
            "3",
            "6"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$W = \\vec{F} \\cdot \\vec{d} = (\\hat{i} - 2\\hat{j} + 4\\hat{k}) \\cdot (2\\hat{i} + n\\hat{j} + \\hat{k}) \\implies 0 = 2 - 2n + 4 \\implies 2n = 6 \\implies n = 3$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q34",
          "sourceTag": "RU C 21-22 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "একটি 20 তলা দালানের প্রতিটি তলার উচ্চতা 4 m। 0.5 kg ভরের একটি বস্তু দালানটির ছাদ থেকে নিচের দিকে পড়ে কিন্তু দ্বিতীয় তলায় বাধা পেয়ে সেখানে স্থির হয়ে যায়। বস্তুটির গতিশক্তির পরিমাণ কত?",
          "options": [
            "353.1 J",
            "39.2 J",
            "392.0 J",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$= mgh = 0.5 \\times 9.8 \\times (20 \\times 4 - 8) = 352.8 \\text{ J}$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q35",
          "sourceTag": "JU A 23-24 SET-N",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "একটি চলন্ত বস্তুর উপর 1 N বল প্রয়োগ করলে তার বেগ 15 m/sec এ পৌঁছায় এবং বস্তুটির গতির দিক সামান্যই পরিবর্তিত হয়। বস্তুটির দ্বারা একক সময়ে কৃত কাজের পরিমাণ কত?",
          "options": [
            "15 J/sec",
            "12 J/sec",
            "11 J/sec",
            "9 J/sec"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "একক সময়ে কৃতকাজকে ক্ষমতা বলে।",
            "steps": [
              "ক্ষমতা, $P=\\frac{W}{t}=\\frac{F s}{t}=F v=1 \\times 15 \\quad \\therefore P=15 \\mathrm{~J} / \\mathrm{sec}$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q36",
          "sourceTag": "JU A 23-24 SET-M",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "একটি কণার উপর$\\overrightarrow{F}=(10\\hat{i}+10\\hat{j}+10\\hat{k})N$বল প্রয়োগ করলে কণাটির সরণ হয়,$\\overrightarrow{r}=(2\\hat{i}+2\\hat{j}-2\\hat{k})m$। বল কর্তৃক সম্পাদিত কাজ কত হবে?",
          "options": [
            "20 J",
            "30 J",
            "10 J",
            "40 J"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$W=\\overrightarrow{F}.\\overrightarrow{r}=(20+20-20)J=20J$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q37",
          "sourceTag": "DU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "একটি চলন্ত বস্তুর ওপর $1 \\text{ N}$ বল প্রয়োগ করলে তার বেগ $10 \\text{ m/sec}$ এ পোঁছায় এবং বস্তুর গতির দিক সামান্যই পরিবর্তিত হয়। বস্তুটিয় দ্বারা একক সময়ে কৃত কাজের পরিমাণ কত?",
          "options": [
            "$20 \\text{ J/sec}$",
            "$12 \\text{ J/sec}$",
            "$10 \\text{ J/sec}$",
            "$15 \\text{ J/sec}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "একক সময়ে কৃতকাজকে ক্ষমতা বলে। $P = \\frac{W}{t} = \\frac{Fs}{t} = Fv \\therefore P = 1 \\times 10 = 10 \\text{ J/sec}$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q38",
          "sourceTag": "JU A 23-24 SET-Q",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "কাজের পরিমাণ সবচেয়ে বেশি হবে যখন প্রযুক্ত বল ও সরণের মধ্যে কোণের পরিমাণ----।",
          "options": [
            "0°",
            "45°",
            "90°",
            "30°"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$w = Fs cos\\theta$ এখানে $cos\\theta$ সবচেয়ে বড় হবে, যদি $cos 0^\\circ = 1$ হয়।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q39",
          "sourceTag": "CU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "প্রযুক্ত বল ও সরণের মধ্যবর্তী কোণ 180° হলে, কাজের পরিমাণ হবে-",
          "options": [
            "ঋণাত্মক",
            "ধনাত্মক",
            "শূন্য",
            "অসীম"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$\\mathrm{W}=\\mathrm{Fscos} \\theta=\\mathrm{Fscos}\\left(180^{\\circ}\\right)=-\\mathrm{Fs}$। অর্থাৎ, $\\theta=180^{\\circ}$ হওয়ায় কৃতকাজ ঋণাত্মক।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q40",
          "sourceTag": "JU A 22-23 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "1g ভরের একটি বস্তুকে 0.5m ব্যাসার্ধের একটি আনুভূমিক বৃত্তাকার পথে 2m/s সমদ্রুতিতে ঘোরানো হচ্ছে। এক পূর্ণ ঘূর্ণনের জন্য প্রয়োজনীয় কাজের মান কত?",
          "options": [
            "O J",
            "1 J",
            "2 J",
            "4 J"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "একটি পূর্ণ চক্রের জন্য কেন্দ্রমুখী বল দ্বারা কৃতকাজ শূন্য । কারণ সরণ শূন্য",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q41",
          "sourceTag": "DU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "কেন্দ্রবিমুখী বল দ্বারা কৃতকাজ কত?",
          "options": [
            "অসীম",
            "শূন্য",
            "ধনাত্মক",
            "ঋণাত্মক"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "বল ও সরণের মধ্যকার কোণ: কেন্দ্রবিমুখী বল সর্বদা বৃত্তাকার পথের স্পর্শকের লম্বভাবে বাইরের দিকে ক্রিয়া করে। অর্থাৎ, বল এবং বস্তুর সরণের মধ্যবর্তী কোণ 90 ডিগ্রি। কাজের সূত্র: কাজ = বল × সরণ × cosθ। যখন $\\theta=90^{\\circ}$, তখন $\\cos \\theta=0$। সুতরাং, কাজ = 0।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q42",
          "sourceTag": "JU A 21-22 SET F",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "কাজের মান শূন্য হবে যদি প্রযুক্ত বল ও সরনের মধ্যবর্তী কোণ -",
          "options": [
            "0°",
            "45°",
            "90°",
            "180°"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$W=$ Fs $\\cos \\theta=0 \\Rightarrow \\cos \\theta=\\cos 90^{\\circ} \\Rightarrow \\theta=90^{\\circ}$ অর্থাৎ, কাজের মান শূন্য হবে যদি প্রযুক্ত বল ও সরণের মধ্যবর্তী কোণ $90^{\\circ}$ হয় ।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q43",
          "sourceTag": "JU A 20-21 SET A",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "কোনো ব্যক্তি 30° ঢালের 5 m উঁচু ঘর্ষণবিহীন তল বরাবর একটি 100N ব্লক টেনে তুলছে। ব্লকটি সমদ্রুতিতে চললে ব্যক্তি কি পরিমাণ কাজ করবে?",
          "options": [
            "250 J",
            "500 J",
            "200√3 J",
            "1000 J"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "ঢালের কোণ $\\theta = 30^{\\circ}$, উচ্চতা $h = 5$ m, ব্লকের ওজন $W = 100$ N।",
            "steps": [
              "ব্যক্তি কর্তৃক প্রযুক্ত বল $F = W\\sin(\\theta) = 100 \\times \\sin(30^{\\circ}) = 50$ N",
              "সরণ $s = h/\\sin(\\theta) = 5/0.5 = 10$ m",
              "কাজ $U = F \\times s = 50 \\times 10 = 500$ J"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q44",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "6 V শক্তির উৎস দ্বারা একটি বাতির মধ্য দিয়ে 0.3 A বিদ্যুৎ 2 min ধরে প্রবাহিত করা হলো। এই 2 মিনিটে বাতিটি দ্বারা শক্তি ব্যয়ের পরিমাণ কত?",
          "options": [
            "12 J",
            "1.8 J",
            "216 J",
            "220 J"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$W=VIt=6\\times0.3\\times2\\times60=216\\ J$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q45",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "একটি কনার উপর $\\vec{F}=(-5 \\hat{i}-3 \\hat{j}-6 \\hat{k}) N$ বল প্রয়োগ করার ফলে কণাটির $\\vec{S}=(3 \\hat{i}+m \\hat{j}+5 \\hat{k}) m$ সরণ হয়। $\\mathrm{m}$ এর মান কত হলে সম্পাদিত কাজের পরিমাণ শূন্য হয়?",
          "options": [
            "0",
            "-15",
            "5",
            "-10"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$W= \\vec{F}.\\vec{s}$",
            "steps": [
              "$0=(-5\\times 3)+(-3\\times m)+(-6\\times 5)$",
              "$m=-15$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q46",
          "sourceTag": "RU H 15-16",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "একটি বস্তু বৃত্তাকার পথে সমদ্রুতিতে ঘুরলে এর উপর-",
          "options": [
            "কোন কাজ হয় না",
            "সর্বাধিক কাজ হয়",
            "কোন বল ক্রিয়া করে না",
            "কাজ হবে"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "♦ সংরক্ষণশীল বলঃ যে বল কোনো বস্তুর উপর ক্রিয়া করলে তাকে যে কোনো পথে ঘুরিয়ে পুনরায় প্রাথমিক অবস্থানে আনলে বল কর্তৃক কৃত কাজ শূন্য হয় তাকে সংরক্ষণশীল বল বলে। উদাহরণ- অভিকর্ষীয় বল, বৈদ্যুতিক বল, আদর্শ স্প্রিং- এর বিকৃতি প্রতিরোধী বল, তড়িৎ বল, চৌম্বক বল ইত্যাদি।",
            "steps": [
              "একটি বস্তু বৃত্তাকার পথে সমদ্রুতিতে ঘুরলে এর উপর-কোন কাজ হয় না"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q47",
          "sourceTag": "RU H 15-16",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "একটি নল থেকে$2m/s$বেগে পানি বের হয়ে একটি দেয়ালকে লম্বভাবে আঘাত করছে। নলের প্রস্থচ্ছেদ হচ্ছে$0.0\\ 3\\ m^2$। ধরা যাক, পানি দেয়াল থেকে রিবাউন্ড করছে না । দেয়ালের উপর পানি কি পরিমাণ বল প্রয়োগ করছে? [পানির ঘনত্ব$1000\\ kg/m^3$]",
          "options": [
            "1000 N",
            "300 N",
            "120 N",
            "240 N"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$F=\\rho AV^2=10^3\\times0.03\\times2^2=120\\ N$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q48",
          "sourceTag": "DU A 09-10",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "একটি বস্তুকে সমতল ভূমির (i) a স্থান হতে উলম্বভাবে উপরে $b$ স্থানে নেওয়া হলো। এরপর (ii) $b$ স্থান হতে অনুভূমিকভাবে $c$ স্থানে নেওয়া হলো এবং সবশেষে (iii) $c$ স্থান হতে খাড়া নিচের দিকে ভূমির $d$ স্থানে নামানো হলো। অভিকর্ষ বলের সাপেক্ষে নিচের কোনটি সঠিক?",
          "options": [
            "(i)-এ কৃতকাজ ঋণাত্মক",
            "(ii)-এ কৃতকাজ ধনাত্মক",
            "(iii)-এ কৃতকাজ ঋণাত্মক",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "এখানে কাজ পরিমাপ করা হচ্ছে অভিকর্ষ বলের ($F = mg$) সাপেক্ষে, যা সবসময় খাড়া নিচের দিকে কাজ করে।",
            "steps": [
              "$a$ থেকে $b$ (উপরে উঠানো): বল ও সরণের মধ্যবর্তী কোণ $\\theta = 180^\\circ$, তাই কৃতকাজ $W = Fs \\cos 180^\\circ = -mgh$ (ঋণাত্মক)। সুতরাং এই বিবৃতিটি সঠিক।",
              "$b$ থেকে $c$ (অনুভূমিক সরণ): কোণ $\\theta = 90^\\circ$, কৃতকাজ শূন্য।",
              "$c$ থেকে $d$ (নিচে নামানো): কোণ $\\theta = 0^\\circ$, কৃতকাজ $W = mgh$ (ধনাত্মক)।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q49",
          "sourceTag": "RU H 14-15",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "বল ও সরণের মধ্যবর্তী কোণ 90° হলে কৃতকাজ হবে-",
          "options": [
            "সর্বাধিক",
            "শূন্য",
            "অসীম",
            "যে কোন মানের"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "কৃতকাজ, W = Fs $\\cos \\theta=$ Fs $\\cos 90^{\\circ}=0$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q50",
          "sourceTag": "JU A 13-14 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "5N বল 19.6N ওজনের বস্তুর উপর ক্রিয়া করায় বস্তুটি বলের দিকের সাথে 60° কোণ উৎপন্ন করে 10m দূরে গেল। কাজের পরিমাণ কত?",
          "options": [
            "10 J",
            "20 J",
            "25 J",
            "50 J"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$m = \\frac{W}{g} = \\frac{19.6}{9.8} = 2\\text{ kg}$",
            "steps": [
              "$W = Fs \\cos 60^\\circ = 5 \\times 10 \\times \\cos 60^\\circ = 25\\text{ J}$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q51",
          "sourceTag": "RU H 12-13",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "কাজের একক কি?",
          "options": [
            "জুল",
            "নিউটন",
            "ওয়াট",
            "জুল-সেকেন্ড"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "- কাজ ও শক্তি উভয়ের একক জুল এবং মাত্রা $\\mathrm{ML}^{2} \\mathrm{~T}^{-2}$",
            "steps": [
              "ক্ষমতার একক ওয়াট বা জুল/সেকেন্ড এবং মাত্রা $\\mathrm{ML}^{2} \\mathrm{~T}^{-3}$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q52",
          "sourceTag": "RU F 15-16, CU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "যদি বল $\\vec{F}=2 \\hat{i}+3 \\hat{j}+\\hat{k}$ এর সরণ $\\vec{s}=\\hat{i}+2 \\hat{j}+5 \\hat{k}$ হয় তবে কাজ $\\mathrm{W}=?$",
          "options": [
            "13J",
            "3J",
            "9J",
            "19J"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$W = \\mathbf{F} \\cdot \\mathbf{S} = (2\\hat{i} + 3\\hat{j} + \\hat{k}) \\cdot (\\hat{i} + 2\\hat{j} + 5\\hat{k}) = (2 \\times 1) + (3 \\times 2) + (1 \\times 5) = 2 + 6 + 5 = 13$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q53",
          "sourceTag": "RU F 15-16",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "2 N বল একটি নির্দিষ্ট ভরের বস্তুর সাথে ক্রিয়া করায় বস্তুটি বলের দিকের সাথে 60° কোণ উৎপন্ন করে 5 cm দূরে গেলে কাজের পরিমাণ কত?",
          "options": [
            "0.005 J",
            "0.5 J",
            "50 J",
            ".05 J"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "$W=Fs\\cos\\theta=2\\times 0.05\\times \\cos 60^\\circ=0.05\\text{ J}$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q54",
          "sourceTag": "RU F 14-15",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "কোন বস্তুর উপর প্রযুক্ত বল দ্বারা কৃত কাজ বস্তুটির গতি শক্তির পরিবর্তনের -",
          "options": [
            "চেয়ে বেশি",
            "চেয়ে কম",
            "সমান",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "কাজ শক্তি উপপাদ্য অনুসারে, \"কোন বস্তুর উপর প্রযুক্ত বল দ্বারা কৃত কাজ বস্তুটির গতি শক্তির পরিবর্তনের সমান\"",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q55",
          "sourceTag": "RU F 13-14",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "কাজের পরিমাণ সবচেয়ে বেশি হয় যখন প্রযুক্ত বল ও সরণের মধ্যে কোণের মান-",
          "options": [
            "0°",
            "45°",
            "90°",
            "30°"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "কাজ, শক্তি ও ক্ষমতা",
            "steps": [
              "(ক) ধনাত্মক কাজ : $\\theta=0^{\\circ}$ হলে, অর্থাৎ বলের দিকে যখন বস্তুর সরণ হয়, তখন",
              "$\\mathrm{W}=\\overrightarrow{\\mathrm{F}} \\cdot \\vec{s}=\\mathrm{Fs} \\cos \\theta=\\mathrm{Fs} \\cos 0^{\\circ} = F_{S}$ ($\\because \\cos 0^{\\circ}=1$)",
              "এখানে কাজ ধনাত্মক (positive)। এক কথায় $\\theta$ সূক্মকোণ হলে কাজ ধনাত্মক। কাজ ধনাত্মক হলে বলের দ্বারা কাজ বুঝায়। ধনাত্মক কাজের ক্ষেত্রে গতিশক্তি বৃদ্ধি পায় এবং ত্বরণ হয়।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q56",
          "sourceTag": "DU A 03-04",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        },
        {
          "typeId": 10501,
          "prompt": "কেন্দ্রমুখী বল দ্বারা কৃতকাজ কোনটি?",
          "options": [
            "অসীম",
            "ঋণাত্মক",
            "শুন্য",
            "ধনাত্মক"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কাজ",
            "whyThisValue": "কেন্দ্রমুখী বল দ্বারা কৃতকাজ শূন্য ।",
            "steps": [
              "বৃত্তাকার পথে সমদ্রুতিতে ঘূর্ণায়মান বস্তুর ক্ষেত্রে কেন্দ্রমুখী বল দ্বারা কৃতকাজ শূন্য, কেননা বল ও সরণের মধ্যবর্তী কোণ $90^\\circ$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t1:q57",
          "sourceTag": "RU G 16-17",
          "formulaIndex": 0,
          "formulaLabel": "কাজ"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "ch05-work-power-energy:t2",
      "title": "শক্তি",
      "questions": [
        {
          "typeId": 10502,
          "prompt": "$80 m$ উচ্চতা থেকে যদি কোন বল মেঝেতে পড়ে এবং বলটির $20\\%$ শক্তি মেঝের সাথে প্রতিঘাতে হ্রাস পায়, তবে বলটি মেঝেতে বাড়ি খেয়ে যে উচ্চতায় উঠবে-",
          "options": [
            "$60 m$",
            "$64 m$",
            "$68 m$",
            "$72 m$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "সঠিক উত্তর: $64 m$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q1",
          "sourceTag": "GST A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "একটি রাইফেলের গুদি ঐ পুরুত্বেরতক্তা ভেদ করতে পারে। গুলির বেগ চারগুণ বৃদ্ধি করলে তা কতগুলো তক্তা ভেদ করবে?",
          "options": [
            "4",
            "8",
            "16",
            "32"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "ব্যাখ্যা দেওয়া নেই (শুদ্ধি নোট: প্রশ্নে \"গুদি ঐ পুরুত্বেরতক্তা\" মূল উৎসের OCR ত্রুটি; এটি \"গুলি একটি নির্দিষ্ট পুরুত্বের তক্তা\" নির্দেশ করে। যেহেতু $n \\propto v^2$, বেগ ৪ গুণ করলে $4^2 = 16$টি তক্তা ভেদ করবে।)",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q2",
          "sourceTag": "RU C 25-26 (Shift-1)",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "250 m উঁচু একটি ঝরনা থেকে পানি মাটিতে পড়ে অনুভূমিকভাবে নির্দিষ্ট গতিবেগে গড়িয়ে পড়ছে। শক্তির কোনো অপচয় নেই ধরে নিয়ে পানি কী বেগে গড়িয়ে যাবে বের কর।",
          "options": [
            "$80\\text{ ms}^{-1}$",
            "$70\\text{ ms}^{-1}$",
            "$25\\text{ ms}^{-1}$",
            "$150\\text{ ms}^{-1}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "সঠিক উত্তর: $70\\text{ ms}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q3",
          "sourceTag": "BUP 25-26 (FST)",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "ইলেকট্রন ভোল্ট (eV) কিসের একক?",
          "options": [
            "তড়িৎ প্রবাহের একক",
            "বিভব পার্থক্যের একক",
            "চার্জের একক",
            "শক্তির একক"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "সঠিক উত্তর: শক্তির একক",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q4",
          "sourceTag": "CU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "ভূ-পৃষ্ঠ থেকে m ভরের একটি পাথরকে v বেগে উপরের দিকে খাড়াভাবে নিক্ষেপ করা হলো। নিচের কোন বিবৃতিটি সঠিক নয়?",
          "options": [
            "পাথরটির সর্বোচ্চ বিন্দুতে গতিশক্তি শূন্য",
            "নিক্ষেপণ বিন্দু হতে সর্বোচ্চ বিন্দু পর্যন্ত সকল অবস্থানে মোট শক্তি সমান",
            "পাথরটির নিক্ষেপণ বিন্দুতে গতিশক্তি সর্বোচ্চ",
            "পাথরটির সর্বোচ্চ বিন্দুতে বিভব শক্তি (স্থিতিশক্তি) শূন্য"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "পাথরটির সর্বোচ্চ বিন্দুতে বিভব শক্তি (স্থিতিশক্তি) শূন্য।",
            "steps": [
              "কেন এটি সঠিক নয়? যখন একটি পাথরকে উপরে নিক্ষেপ করা হয়, তখন উচ্চতা বৃদ্ধির সাথে সাথে তার গতিশক্তি কমতে থাকে এবং বিভব শক্তি (Potential Energy) বাড়তে থাকে।",
              "সর্বোচ্চ বিন্দুতে: পাথরটির বেগ মুহূর্তের জন্য শূন্য হয়ে যায়, তাই গতিশক্তি শূন্য হয় (বিবৃতি 'ক' সঠিক)।",
              "সর্বোচ্চ উচ্চতায়: পাথরটি মাটি থেকে সবচেয়ে বেশি দূরে থাকে ( $h = \\text{max}$ ), তাই তার বিভব শক্তি ( $mgh$ ) সেখানে সর্বোচ্চ হয়, শূন্য নয়।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q5",
          "sourceTag": "CU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "5 kg ভরের একটি বস্তু 30 m উচ্চতা থেকে মুক্তভাবে অভিকর্ষের প্রভাবে পড়তে থাকলে, 3s পর এর গতিশক্তি কত হবে? (ধরি, $g = 9.8 \\text{ ms}^{-2}$ )",
          "options": [
            "2190.6 J",
            "2160.9 J",
            "2169.0 J",
            "2196.0 J"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "বস্তুর ভর, $m = 5 \\text{ kg}$",
            "steps": [
              "আদিবেগ, $u = 0 \\text{ ms}^{-1}$ (যেহেতু মুক্তভাবে পড়ছে)",
              "সময়, $t = 3 \\text{ s}$",
              "অভিকর্ষজ ত্বরণ, $g = 9.8 \\text{ ms}^{-2}$",
              "৩ সেকেন্ড পর বেগ ( $v$ ) নির্ণয় আমরা জানি, $v = u + gt$",
              "$v = 0 + (9.8 \\times 3)$",
              "$v = 29.4 \\text{ ms}^{-1}$",
              "গতিশক্তি ( $E_k$ ) নির্ণয় আমরা জানি, $E_k = \\frac{1}{2}mv^2$",
              "$E_k = \\frac{1}{2} \\times 5 \\times (29.4)^2$",
              "$E_k = 2.5 \\times 864.36$",
              "$E_k = 2160.9 \\text{ J}$ (শুদ্ধি নোট: পদার্থবিজ্ঞানের দৃষ্টিতে $3\\text{ s}$-এ মুক্তভাবে অতিক্রান্ত দূরত্ব $s = \\frac{1}{2}gt^2 = 44.1\\text{ m} > 30\\text{ m}$, অর্থাৎ বস্তুটি $t \\approx 2.47\\text{ s}$-এই ভূমিতে পড়ে যাবে। তবে ভর্তি পরীক্ষার প্রশ্নে $30\\text{ m}$ উচ্চতার সীমা উপেক্ষা করে সরাসরি $v = gt$ ধরে $2160.9\\text{ J}$ উত্তর গৃহীত হয়েছে।)"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q6",
          "sourceTag": "GST A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "নিচের কোন শক্তি অন্য শক্তিতে সহজে রূপান্তরিত হতে চায় না?",
          "options": [
            "আলো",
            "তাপ",
            "তড়িৎ",
            "শব্দ"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "সঠিক উত্তর: তাপ",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q7",
          "sourceTag": "KhU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "5 kg ভরের একটি বস্তুর উপর 980 J গতিশক্তি প্রয়োগ করে বস্তুটিকে কত উচ্চতায় উঠানো যাবে?",
          "options": [
            "10 m",
            "19.6 m",
            "20 m",
            "16.5 m"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "সঠিক উত্তর: 20 m",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q8",
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "$10\\text{ gm}$ ভরের একটি গাড়ির উপর একটি বল ক্রিয়া করলে $2\\text{ s}$ পরে $16\\text{ cm s}^{-1}$ বেগ লাভ করে। গাড়িটির গতিশক্তি কত?",
          "options": [
            "$1280\\text{ J}$",
            "$1050\\text{ erg}$",
            "$1280\\text{ erg}$",
            "$658\\text{ J}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "সঠিক উত্তর: $1280\\text{ erg}$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q9",
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "গতিশক্তি পরিবর্তনের সমান হলো-",
          "options": [
            "বল",
            "ভর",
            "ক্ষমতা",
            "সম্পন্ন কাজ"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "সঠিক উত্তর: সম্পন্ন কাজ",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q10",
          "sourceTag": "Jnu A 24-25 (Shift-3)",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "200 g ভরের একটি বস্তু 20 m উপর থেকে পড়লে ভূমি স্পর্শ করার পূর্ব মুহূর্তে গতিশক্তি কত হবে?",
          "options": [
            "3.92 J",
            "39.2 J",
            "9.8 J",
            "98 J"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "ভূমি স্পর্শ করার পূর্ব মুহূর্তে সমস্ত বিভবশক্তি গতিশক্তিতে পরিণত হবে।",
            "steps": [
              "$mgh = \\frac{1}{2}mv^2 = E_k$",
              "$E_k = mgh$",
              "$= .2 \\times 9.8 \\times 20$",
              "$= 39.2 J$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q11",
          "sourceTag": "GST A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "গতিশক্তি ও ভরবেগের সমীকরণ একটি-",
          "options": [
            "বৃত্ত",
            "উপবৃত্ত",
            "পরাবৃত্ত",
            "অধিবৃত্ত"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "গতিশক্তি ও ভরবেগের মধ্যে সম্পর্কযুক্ত সমীকরণটি হলো:",
            "steps": [
              "$E_k = \\frac{p^2}{2m}$",
              "গণিতের স্থানাঙ্ক জ্যামিতি অনুযায়ী, কোনো সমীকরণে যদি একটি চলরাশির ঘাত ১ এবং অন্য চলরাশির ঘাত ২ হয় (যেমন: $y = ax^2$ বা $x = ay^2$ ), তবে সেই সমীকরণটি একটি পরাবৃত্ত (Parabola) নির্দেশ করে।",
              "এখানে গতিশক্তি ও ভরবেগের সমীকরণটি লক্ষ্য করি:",
              "$E_k = \\left(\\frac{1}{2m}\\right) p^2$",
              "যদি আমরা y-অক্ষে গতিশক্তি ( $E_k$ ) এবং x-অক্ষে ভরবেগ ( $p$ ) স্থাপন করি, তবে সমীকরণটি অনেকটা $y = Kx^2$ আকারের হয় (যেখানে $K = \\frac{1}{2m}$ একটি ধ্রুবক)। এই ধরনের সমীকরণের লেখচিত্র সবসময় একটি পরাবৃত্ত হয়।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q12",
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "60 kg ভরের জনৈক ব্যক্তি 20 min এ 180 m উচ্চ চূড়ায় আরোহণ করেন। তার বিভবশক্তি কত জুল?",
          "options": [
            "$9.58 \\times 10^{4} \\mathrm{~J}$",
            "$10.58 \\times 10^{4} \\mathrm{~J}$",
            "$12.58 \\times 10^{4} \\mathrm{~J}$",
            "$15.58 \\times 10^{4} \\mathrm{~J}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$\\mathrm{E}_{\\mathrm{p}}=\\mathrm{mgh}$",
            "steps": [
              "$=60 \\times 9.8 \\times 180=105840=10.58 \\times 10^{4} \\mathrm{~J}$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q13",
          "sourceTag": "KhU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "100 kg ভরের একটি বস্তুর ভরবেগ 200kg m/s হলে, এর গতিশক্তি কত?",
          "options": [
            "400 J",
            "300 J",
            "200 J",
            "100 J"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$K.E=\\frac{P^2}{2m}=\\frac{200^2}{2\\times100}=200\\ J$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q14",
          "sourceTag": "DU A 08-09, butex colleges 23-24, BUTEX college 23-24",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "একটি কণা t = 0 সময়ে স্থির অবস্থা থেকে যাত্রা শুরু করে। কণাটির ওপর প্রযুক্ত লব্ধি বল, সময় t এর সমানুপাতিক। কণাটির গতিশক্তি নিচের কোনটির সমানুপাতিক হবে? (A particle starts from rest at t = 0. The net force acting on the particle is proportional to time t. Its kinetic energy is proportional to which one of the following?)",
          "options": [
            "$t^{2}$",
            "$t^{3}$",
            "$\\sqrt{t}$",
            "$t^{4}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "লব্ধি বল $F \\propto t \\implies F = kt \\implies a = \\frac{k}{m}t$; $t$ সময় পর কণাটির বেগ, $v = \\frac{k}{m} \\frac{t^2}{2}$; কণাটির গতিশক্তি $E_k = \\frac{1}{2} mv^2 \\implies E_k = \\frac{1}{2} m \\left( \\frac{k}{m} \\frac{t^2}{2} \\right)^2 \\implies E_k = \\frac{k^2 t^4}{8m} \\implies E_k \\propto t^4$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q15",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "একটি নিউট্রনের ভর $1.67 \\times 10^{-27}\\text{kg}$ এবং এটি $4 \\times 10^{4}\\text{ms}^{-1}$ বেগে গতিশীল। এর গতিশক্তি হবে -",
          "options": [
            "5.67 x 10-4",
            "1.67 x 10-4",
            "1.67 x 10-10",
            "1.28 x 10-18"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "নিউট্রনের ভর, $m_n = 1.67 \\times 10^{-27}$ kg",
            "steps": [
              "বেগ, $v = 4 \\times 10^4$ $ms^{-1}$",
              "∴ নিউট্রনের গতিশক্তি $= \\frac{1}{2}mv^2 = \\frac{1}{2} \\times 1.67 \\times 10^{-27} \\times (4 \\times 10^4)^2$",
              "$= 1.336 \\times 10^{-18}$ J",
              "অতএব, নিউট্রনটির গতিশক্তির মান $1.336 \\times 10^{-18}$ J $\\approx 1.28 \\times 10^{-18}$ J"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q16",
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "2 kg ভরের একটি বস্তুর ভরবেগ $2\\text{ kg ms}^{-1}$ হলে গতিশক্তি কত হবে?",
          "options": [
            "2J",
            "4 J",
            "1 J",
            "2.5 J"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$E_k = \\frac{P^2}{2m} = \\frac{2^2}{2 \\times 2} = 1 \\text{ J}$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q17",
          "sourceTag": "JU A 24-25 [Set : 4], JU A 24-25 [SET:4]",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "5 kg ভরের একটি বস্তু স্থির অবস্থায় ছিল। 20 N বল প্রয়োগ করায় 5 s পর বস্তুটির গতিশক্তি কত হবে?",
          "options": [
            "4.2kj",
            "2 kj",
            "1 kj",
            "20 kj"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$$\\begin{array}{l}\\mathrm{F}=\\mathrm{ma}=\\frac{\\mathrm{mv}}{\\mathrm{t}} \\Rightarrow \\mathrm{v}=\\frac{\\mathrm{Ft}}{\\mathrm{m}}=\\frac{20 \\times 5}{5}=20 \\mathrm{~ms}^{-1} \\\\ \\therefore \\mathrm{E}_{\\mathrm{k}}=\\frac{1}{2} \\mathrm{mv}^{2}=\\frac{1}{2} \\times 5 \\times(20)^{2}=1000 \\mathrm{~J}=1 \\mathrm{~kJ}\\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q18",
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "100kg ভরের 1 টি বস্তুর ভরবেগ 200 kgm/s হলে গতিশক্তি কত?",
          "options": [
            "200j",
            "100j",
            "300j",
            "400j"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$E_{K}=p^2/2m$",
            "steps": [
              "$Where,P=200 kgm/s,m=100kg$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q19",
          "sourceTag": "BUP FST 19 20",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "নিচের বস্তুসমূহের মধ্যে কোনটির গতিশক্তি বেশি?",
          "options": [
            "ভর 2 M ও বেগ 3V",
            "ভর 3 M ও বেগ 2V",
            "ভর 3 M ও বেগ V",
            "ভর 2 M ও বেগ 5V"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$E_1 = \\frac{1}{2} \\times 2M \\times (3V)^2 = 9 \\text{ MV}^2$",
            "steps": [
              "$E_2 = \\frac{1}{2} \\times 3M \\times (2V)^2 = 6 \\text{ MV}^2$",
              "$E_3 = \\frac{1}{2} \\times 3M \\times V^2 = \\frac{3}{2} \\text{ MV}^2$",
              "$E_4 = \\frac{1}{2} \\times 2M \\times (5V)^2 = 25 \\text{ MV}^2$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q20",
          "sourceTag": "JU A 24-25 SET-7",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "একটি গাড়ির ভরবেগের মান তার গতিশক্তির সমান। গাড়িটির বেগ কত?",
          "options": [
            "$5 \\mathrm{~ms}^{-1}$",
            "$0.5 \\mathrm{~ms}^{-1}$",
            "$2 \\mathrm{~ms}^{-1}$",
            "$4 \\mathrm{~ms}^{-1}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$P = E_k$",
            "steps": [
              "$\\Rightarrow mv = \\frac{1}{2}mv^2$",
              "$\\Rightarrow 2V = V^2$",
              "$\\Rightarrow V^2 - 2V = 0$",
              "$V = 2ms^{-1}, 0ms^{-1}$",
              "যেহেতু গাড়িটির গতিশক্তি বিদ্যমান, $V \\neq 0$",
              "$\\therefore V = 2ms^{-1}$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q21",
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "45 m উচ্চতা থেকে একটি বলকে বিনা বাধায় পড়তে দিলে কোন উচ্চতায় বলটির গতিশক্তি বিভবশক্তিরদ্বিগুণ হবে?",
          "options": [
            "15 m",
            "10 m",
            "45 m",
            "28 m"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$x = \\frac{h}{n+1}$",
            "steps": [
              "$= \\frac{45}{2+1} = 15 \\text{ m}$",
              "$E_k = 2E_p$",
              "$\\Rightarrow \\frac{1}{2}mv^2 = 2mgx$",
              "$\\Rightarrow \\frac{1}{2}m \\times 2g(h-x) = 2mgx$",
              "$\\Rightarrow h-x = 2x \\Rightarrow x = \\frac{h}{3} = \\frac{45}{3} = 15 \\text{ m}$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q22",
          "sourceTag": "JU A 24-25 SET-10",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "200gm ভরের একটি বস্তু 10m উপর থেকে নিচে পড়ে যায়। ভূ-পৃষ্ঠ কে স্পর্শ করার পূর্ব মুহূর্তে এর গতিশক্তি-",
          "options": [
            "20.6J",
            "19.6J",
            "18.6J",
            "17.6J"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$E_{k}=\\frac{1}{2}mv^2,\\ m=0.2\\text{ kg},\\ v^2=u^2+2gh=(0+2\\times 9.8\\times 10)\\text{ m}^2\\text{s}^{-2}$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q23",
          "sourceTag": "BUP FST 17-18",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "M ভরের একটি বম্তুর গতিশক্তি E হলে, এর ভরবেগ কত?",
          "options": [
            "$\\sqrt{\\frac{1}{2} \\mathrm{ME}}$",
            "$\\sqrt{2 \\mathrm{ME}}$",
            "$(\\sqrt{2 \\mathrm{M}}) \\mathrm{E}$",
            "$\\mathrm{M} \\sqrt{2 \\mathrm{E}}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$E_{k}=p^2/2m$",
            "steps": [
              "=>p= $\\sqrt{2 \\mathrm{ME}}$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q24",
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "কাজ-ক্ষমতা-শক্তির উপপাদ্য অনুসারে বস্তুর উপর কৃত কাজ কোনটির সমান?",
          "options": [
            "গতিশক্তির পরিবর্তনের সমান",
            "কৌণিক ভরবেগ",
            "রৈখিক ভরবেগ",
            "রৈখিক ত্বরণ"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "কার্য শক্তি উপপাদ্য: কোনো কণার উপর ক্রিয়াশীল মোট বল দ্বারা কৃতকার্য তার গতিশক্তি পরিবর্তনের সমান হয়",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q25",
          "sourceTag": "RU C 21-22 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "কোনো বস্তু 20m উচ্চতা থেকে বিনা বাঁধায় পড়লে, ভূমি হতে কত উচ্চতায় গতিশক্তি বিভবশক্তির তিনগুণ হবে?",
          "options": [
            "5 m",
            "10 m",
            "15 m",
            "20 m"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$$\\begin{array}{l} \\frac{1}{2} m v^{2}=3 m g x \\\\ \\frac{1}{2} \\cdot 2 g(h-x)=3 g x \\\\ h=4 x \\\\ \\therefore x=h / 4=20 / 4 \\ =5 m\\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q26",
          "sourceTag": "RU C 21-22 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "এক কিলোওয়াট-আওয়ার(Kwh) সমান কত জুল?",
          "options": [
            "550 j",
            "746 j",
            "3.6×106 j",
            "9.8 j"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "- $1 \\mathrm{Kwh}=3.6 \\times 10^{6} \\mathrm{~J}$",
            "steps": [
              "$1 \\mathrm{H} . \\mathrm{P}=746 \\mathrm{Watt}$",
              "$1 \\mathrm{eV}=1.6 \\times 10^{-19} \\mathrm{~J}$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q27",
          "sourceTag": "CU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "একটি রাইফেলের গুলির বেগ যদি দ্বিগুণ করা হয় তাহলে এর গতিশক্তি কতগুন হবে?",
          "options": [
            "2 গুন",
            "8 গুন",
            "4 গুন",
            "16 গুন"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$$\\begin{array}{l}E_{k}=\\frac{1}{2} m v^{2} \\\\ \\therefore E_{k} \\propto v^{2}\\end{array}$$",
            "steps": [
              "একটি রাইফেলের গুলির বেগ যদি দ্বিগুণ করা হয় তাহলে এর গতি শক্তি চার গুণ হবে। এখানে দেখা যাচ্ছে যে, গতি শক্তি বেগের বর্গের সমানুপাতিক। অর্থাৎ, বেগ দ্বিগুণ হলে, গতি শক্তি চার গুণ হবে। সুতরাং, একটি রাইফেলের গুলির বেগ যদি দ্বিগুণ করা হয় তাহলে এর গতি শক্তি চার গুণ হবে।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q28",
          "sourceTag": "CU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "20Kg ভরের একটি কণার বেগ $\\left ( 4 \\hat{i} + 5 \\hat{j} + 6 \\hat{k} \\right ) m s^{- 1}$ হলে এর গতিশক্তি কত হবে?",
          "options": [
            "300J",
            "600J",
            "770J",
            "1440J"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$$\\begin{array}{l}V=\\sqrt{4^{2}+5^{2}+6^{2}} \\\\ E_{k}=1 / 2 m v^{2} \\\\ m=20 \\mathrm{~kg} \\\\ \\therefore E_{k}=770 \\mathrm{~J}\\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q29",
          "sourceTag": "RU C 20-21 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "100g ভরের একটি বস্তু $45^{\\circ}$ কোণে $20 \\text{ m/sec}$ বেগে নিক্ষিপ্ত হলে তার আনুভূমিক বেগের জন্য অর্জিত সর্বোচ্চ গতিশক্তি কত?",
          "options": [
            "$11.04 \\text{ J}$",
            "$10\\text{ J}$",
            "$7.50\\text{ J}$",
            "$4.50\\text{ J}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "প্রশ্নে বস্তুটির ভরের একক দেয়া নেই।",
            "steps": [
              "বস্তুর ভর $100 \\text{ g} = 0.1 \\text{ kg}$ ধরে নিয়ে।",
              "বস্তুর বেগের আনুভূমিক উপাংশ, $v_{x} = v\\cos\\theta = 20 \\cos 45^{\\circ} = \\frac{20}{\\sqrt{2}}$",
              "∴ গতিশক্তি $=\\frac{1}{2}mv^{2} = \\frac{1}{2} \\times 0.1 \\times \\left(\\frac{20}{\\sqrt{2}}\\right)^{2} = 10 \\text{ J}$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q30",
          "sourceTag": "JU A 23-24 SET-L",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "শক্তির মাত্রা কী হবে?",
          "options": [
            "$[MLT^2]$",
            "$[ML^2T^{-1}]$",
            "$[M^2LT^{-2}]$",
            "$[ML^2T^{-2}]$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "শক্তি = কাজ = বল × সরণ",
            "steps": [
              "= ভর × ত্বরণ × সরণ",
              "$\\therefore$ শক্তির মাত্রা সমীকরণ, $[E]=[ML^2T^{-2}]$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q31",
          "sourceTag": "DU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "একটি দালান 20 তলা উচ্চ যার প্রতিটি তলার উচ্চতা 4 মিটার। 500 gm ভরের একটি বস্তু দালানটির ছাদ থেকে নিচের দিকে পড়ে কিন্তু দ্বিতীয় তলায় আটকে যায়। বস্তুটির মোট শক্তির পরিমাণ কত?",
          "options": [
            "49.4 J",
            "39.2 J",
            "30.0 J",
            "35.5 J"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "যেহেতু বস্তুটি ২য় তলায় আটকে যায়, সেহেতু,",
            "steps": [
              "$h = (4 \\times 2) = 8 \\text{ m}$",
              "$g = 9.8 \\text{ ms}^{-2}$",
              "$m = 500 \\text{ gm} = 0.5 \\text{ kg}$",
              "শক্তি, $\\text{E} = ?$",
              "আমরা জানি, $\\text{E} = \\text{mgh} = 0.5 \\times 9.8 \\times 8 = 39.2 \\text{ J}$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q32",
          "sourceTag": "JU A 23-24 SET-Q",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "নিচের কোনটি শক্তির মাত্রা সমীকরণ?",
          "options": [
            "$[\\text{M}^1\\text{L}^1\\text{T}^{-2}]$",
            "$[\\text{M}^1\\text{L}^2\\text{T}^{-2}]$",
            "$[\\text{M}^1\\text{L}^1\\text{T}^{-2}]$",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "সঠিক উত্তর: $[\\text{M}^1\\text{L}^2\\text{T}^{-2}]$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q33",
          "sourceTag": "JU A 23-24 SET-Q",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "যদি 60 kg ওজনের একটি লোক 4m দৈর্ঘ্যের একটি দোলনায় বসে 3m বিস্তারে দুলতে থাকে, তাহলে লোকটির সর্বোচ্চ গতিশক্তি কত হব? $g = 10ms^{-2}$",
          "options": [
            "660 J",
            "680 J",
            "700 J",
            "812 J"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "দোলনাটি যখন তার সাম্যাবস্থান থেকে $x$ দূরত্বে সরে যায়, তখন এটি কিছুটা উপরে উঠে যায়। দোলনার ঝুলন বিন্দু থেকে সাম্যাবস্থানের দূরত্ব $L$ । যখন এটি $x$ বিস্তারে থাকে, তখন উলম্ব উচ্চতা কমে হয় $\\sqrt{L^2 - x^2}$ ।",
            "steps": [
              "সুতরাং, সাম্যাবস্থান থেকে উচ্চতা বৃদ্ধি, $h = L - \\sqrt{L^2 - x^2}$",
              "$h = 4 - \\sqrt{4^2 - 3^2}$",
              "$h = 4 - \\sqrt{16 - 9}$",
              "$h = 4 - \\sqrt{7}$",
              "$h \\approx 4 - 2.646 = 1.354 \\text{ m}$",
              "শক্তির সংরক্ষণশীলতা অনুযায়ী, সর্বোচ্চ গতিশক্তি ( $E_k$ ) = সর্বোচ্চ বিভব শক্তি ( $E_p$ )",
              "$E_k = mgh$",
              "$E_k = 60 \\times 10 \\times 1.354$",
              "$E_k = 812.4 \\text{ J}$",
              "লোকটির সর্বোচ্চ গতিশক্তি হবে প্রায় $812.4$ জুল (J)।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q34",
          "sourceTag": "DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "60 m উচ্চতা থেকে একটি বস্তুকে বিনা বাধায় নিচে পড়তে দেওয়া হলাে। কোন উচ্চতায় বস্তুটির গতিশক্তি বিভবশক্তির পাঁচগুণ হবে?",
          "options": [
            "10 m",
            "15 m",
            "12 m",
            "5 m"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$$\\frac{1}{2} m(2 g(h-x))=5 m g x \\ \\Rightarrow h-x =5 x \\ \\Rightarrow 6 x =h \\ \\therefore x =h / 6 \\ = \\frac{60}{6}=10 \\mathrm{~m}$$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q35",
          "sourceTag": "RU C 20-21 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "50 N ওজনের একটি বস্তুকে 6 m উচ্চতায় উঠানোর জন্যে একটি লিফট ব্যবহার করা হলে। এটি 70 J শক্তি ব্যয় করে। অপচয়কৃত শক্তির পরিমান কত?",
          "options": [
            "230 J",
            "200 J",
            "300 J",
            "100 J"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "লিফট কর্তৃক ব্যবহৃত শক্তি, W $=F h=50 \\times 6=300 \\mathrm{~J}$ $\\therefore$ অপচয়কৃত শক্তি $=300-70=230 \\mathrm{~J}$ (শুদ্ধি নোট: $50\\text{ N}$ ওজনের বস্তুকে $6\\text{ m}$ তুলতে ন্যূনতম $300\\text{ J}$ শক্তি প্রয়োজন, তাই মাত্র $70\\text{ J}$ ব্যয় করে তা তোলা পদার্থবিজ্ঞানের দিক থেকে অসম্ভব—মূল প্রশ্নের তথ্যে অসঙ্গতি রয়েছে। তবে ভর্তি পরীক্ষায় $300 - 70 = 230\\text{ J}$ উত্তরই গৃহীত হয়েছে।)",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q36",
          "sourceTag": "JU A 21-22 SET F",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "1km উঁচুতে অবস্থিত একটি বিমান হতে 500g ভরের একটি বোমা ফেলে দেওয়া হল। ভূমি স্পর্শ করার পূর্ব মুহূর্তে এর গতিশক্তি কত?",
          "options": [
            "4900 J",
            "9800 J",
            "800 J",
            "900 J"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "ভূমি স্পর্শ করার পূর্ব মুহূর্তে এর গতিশক্তি $=$ বিভবশক্তি $=\\mathrm{mgh}=0.5 \\times 9.8 \\times 1000=4900 \\mathrm{~J}$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q37",
          "sourceTag": "JU A 21-22 SET M",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "20 kg ভরের একটি কণার বেগ $(4 \\hat{i}+5 \\hat{j}+6 \\hat{k}) \\mathrm{ms}^{-1}$ হলে এর গতিশক্তি কত জুল?",
          "options": [
            "300",
            "600",
            "770",
            "1440"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "দেওয়া আছে:",
            "steps": [
              "কণার ভর $m = 20 \\text{ kg}$",
              "কণার বেগ $(v) = (4\\hat{i} + 5\\hat{j} + 6\\hat{k}) \\text{ ms}^{-1}$",
              "ভেক্টর রূপে দেওয়া বেগের মান বের করতে হবে:",
              "$v = |v| = \\sqrt{4^2 + 5^2 + 6^2}$",
              "$v = \\sqrt{16 + 25 + 36}$",
              "$v = \\sqrt{77} \\text{ ms}^{-1}$",
              "আমরা জানি, গতিশক্তির সূত্র হলো:",
              "$E_k = \\frac{1}{2}mv^2$",
              "এখন মানগুলো বসিয়ে পাই:",
              "$E_k = \\frac{1}{2} \\times 20 \\times (\\sqrt{77})^2$",
              "$E_k = 10 \\times 77$",
              "$E_k = 770 \\text{ Joule}$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q38",
          "sourceTag": "RU C 18-19",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "একটি ইলেকট্রনের ভর 9.1 x10-31kg এবং 1.0 x108 m/s বেগ হলে এর গতি শক্তি কত?",
          "options": [
            "4.55 x 10-15জুল",
            "4.55 x10-19জুল",
            "2.50 x10-15জুল",
            "1.53 x10 2জুল"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$$\\begin{aligned} E_{K}=\\frac{1}{2} m v^{2} & =\\frac{1}{2} \\times 9.1 \\times 10^{-31} \\times\\left(1.0 \\times 10^{8}\\right)^{2} \\ & =4.55 \\times 10^{-15} \\mathrm{~J} \\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q39",
          "sourceTag": "CU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "স্থির অবস্থা থেকে 40kg ভরবিশিষ্ট কোন বস্তু নির্দিষ্ট বলের ক্রিয়ার ফলে 2s পর $15\\text{ ms}^{-1}$ বেগ প্রাপ্ত হলো। 4s পর বস্তুটির গতিশক্তি কত হবে?",
          "options": [
            "6000 J",
            "12000 J",
            "18000 J",
            "0 J"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$a=\\frac{15 \\mathrm{~m} / \\mathrm{s}-0 \\mathrm{~m} / \\mathrm{s}}{2 \\mathrm{~s}}=7.5 \\mathrm{~m} / \\mathrm{s}^{2}$",
            "steps": [
              "$v^{\\prime}=0+7.5 \\times 4=30 \\mathrm{~m} / \\mathrm{s}$",
              "$E=\\frac{1}{2} m v^{\\prime 2}$ :",
              "$=\\frac{1}{2} \\times 40 \\times\\left(30^{2}\\right)=18000 \\mathrm{~J}$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q40",
          "sourceTag": "RU C 17-18",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "200gm ভরের একটি বস্তুর বেগ $\\overline{v} = 2 \\hat{i} + 5 \\hat{j}$ হলে এর গতিশক্তি হবে-",
          "options": [
            "3J",
            "2.9J",
            "3.74J",
            "6J"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "এখানে,",
            "steps": [
              "$\\left \\lvert \\vec{V} \\right \\rvert = \\sqrt{2^{2} + 5^{2}} = \\sqrt{29}$ এবং $E_{k} = \\frac{1}{2} m v^{2} = \\frac{1}{2} \\cdot \\left ( 0.2 \\right ) . \\left ( 29 \\right ) = 2.9 J$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q41",
          "sourceTag": "JU A 19-20 SET P",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "একটি কণার ভরবেগ P. কণাটির গতিশক্তি দ্বিগুণ করা হলে এর নতুন ভরবেগ কত হবে?",
          "options": [
            "√2P",
            "2P",
            "4P",
            "8P"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$$\\begin{aligned} E_{k} & =\\frac{P^{2}}{2 m} \\ P & =\\sqrt{2 E_{k} m} \\end{aligned}$$",
            "steps": [
              "Now,",
              "$$\\begin{array}{l} E_{k^{\\prime}}=2 E_{k} \\\\ \\Rightarrow P^{\\prime}=\\sqrt{2 E_{k}^{\\prime} m} \\\\ \\Rightarrow P^{\\prime}=\\sqrt{2.2 E_{k} m} \\\\ \\Rightarrow P^{\\prime}=\\sqrt{2} P \\end{array}$$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q42",
          "sourceTag": "DU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "1 m উচু টেবিলের উপর অবস্থিত 100g ভরের একটি বইকে 30 cm দূরে সরানো হল। বইটির স্থৈতিক শক্তির পরিবর্তন কত?",
          "options": [
            "9.8×105 erg",
            "2.94×104 erg",
            "0 erg",
            "3×108 erg"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "বইটির স্থৈতিক শক্তির পরিবর্তন 0 erg কারন উচ্চতার কোনো পরিবর্তন হয় নি",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q43",
          "sourceTag": "RU C 13-14",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "5kg ভরের একটি বলকে উপর থেকে ছেড়ে দেওয়া হল। মাটিতে স্পর্শ করার মূহুর্তে তার গতিশক্তি 980j হলে, বলটি কত উচ্চতা থেকে ছাড়া হয়েছিলো?",
          "options": [
            "20 m",
            "2 m",
            "20 km",
            "2 cm"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$mgh = 980$",
            "steps": [
              "$\\Rightarrow h = \\frac{980}{5 \\times 9.8}$",
              "$\\therefore h = 20 \\text{ m}$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q44",
          "sourceTag": "RU C 13-14",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "50 kg ভরের একটি বোমা ভূপৃষ্ঠ থেকে 1 km উঁচুতে অবস্থিত একটি বিমান থেকে ফেলে দেওয়া হলো। ভূমি স্পর্শ করার পূর্ব মুহুর্তে এর গতিশক্তি কত?",
          "options": [
            "$49 \\times 10^{4} J$",
            "$49 \\times 10^{5} J$",
            "$49 \\times 10^{6} J$",
            "$49 \\times 10^{7} J$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "ভূমি স্পর্শ করার পূর্ব মুহুর্তে গতিশক্তি = সর্বোচ্চ উচ্চতায় বিভবশক্তি",
            "steps": [
              "$=\\mathrm{mgh}=50 \\times 9.8 \\times 1000=49 \\times 10^{4} \\mathrm{~J}$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q45",
          "sourceTag": "JU A 16-17 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "জলবিদ্যুৎ উৎপাদনের ক্ষেত্রে নিচের কোনটি ব্যবহার করা হয়?",
          "options": [
            "পানির বিভব শক্তি",
            "পানির সান্দ্রতা",
            "পানির গতিশক্তি",
            "পানির পৃষ্ঠটান"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "জলবিদ্যুৎ কেন্দ্রে সাধারণত নদীর পানিকে বাঁধ দিয়ে একটি উঁচু জলাধারে আটকে রাখা হয়। এই প্রক্রিয়ায় পানির শক্তি নিচের ধাপগুলোতে রূপান্তরিত হয়:",
            "steps": [
              "বিভব শক্তি (Potential Energy): বাঁধের পেছনে জমানো পানিতে প্রচুর পরিমাণে বিভব শক্তি জমা থাকে ( $E_p = mgh$ )। এখানে $h$ হলো পানির উচ্চতা।",
              "গতিশক্তি (Kinetic Energy): যখন এই পানিকে ওপর থেকে নিচের দিকে ছাড়া হয়, তখন বিভব শক্তি দ্রুত গতিশক্তিতে রূপান্তরিত হয়।",
              "যান্ত্রিক শক্তি: এই প্রবহমান পানি টারবাইনকে ঘোরায়, যা যান্ত্রিক শক্তি উৎপন্ন করে।",
              "তড়িৎ শক্তি: পরিশেষে জেনারেটরের মাধ্যমে এই যান্ত্রিক শক্তি বিদ্যুৎ শক্তিতে রূপান্তরিত হয়।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q46",
          "sourceTag": "RU H 17-18",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "রৈখিক ভরবেগ 60% বাড়লে গতিশক্তি বৃদ্ধি পায়-",
          "options": [
            "60%",
            "125%",
            "156%",
            "160%"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "ধরি:",
            "steps": [
              "প্রাথমিক ভরবেগ $=p$",
              "ভরবেগ বৃদ্ধি পেয়ে হয়েছে $=p^{\\prime}=p+60 \\%$ of $p=1.6 p$",
              "আমরা জানি,",
              "ভরবেগ $p=m v$",
              "গতিশক্তি $K E=\\frac{1}{2} m v^{2}$",
              "এখন, ভরবেগ $p=m v \\Rightarrow v=\\frac{p}{m}$",
              "তাহলে গতিশক্তি,",
              "$K E=\\frac{1}{2} m\\left(\\frac{p}{m}\\right)^{2}=\\frac{p^{2}}{2 m}$",
              "যদি ভরবেগ 1.6 গুণ হয়:",
              "$K E^{\\prime}=\\frac{(1.6 p)^{2}}{2 m}=\\frac{2.56 p^{2}}{2 m}=2.56 \\times K E$",
              "অর্থাৎ, গতিশক্তি ২.৫৬ গুণ হয়ে গেছে।",
              "অতএব, বৃদ্ধি পেয়েছে:",
              "$(2.56-1) \\times 100 \\%=156 \\%$",
              "উত্তর: যদি রৈখিক ভরবেগ ৬০% বাড়ে, তাহলে গতিশক্তি ১৫৬% বৃদ্ধি পায়।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q47",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "একটি ট্রাকের ওজন একটি কারের ওজনের দ্বিগুণ এবং ট্রাকটি কারের দ্বিগুণ গতিতে চলছে । কারের তুলনায় ট্রাকের গতিশক্তির জন্য কোনটি সত্য?",
          "options": [
            "ট্রাকের গতিশক্তি বেশী- শুধু এটা বলা যায়",
            "ট্রাকের গতিশক্তি কারের তুলনায় 8 গুণ বেশী",
            "ট্রাকের গতিশক্তি কারের তুলনায় 4 গুণ বেশী",
            "ট্রাকের গতিশক্তি কারের তুলনায় দ্বিগুণ বেশী"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "গতিশক্তির সমীকরণ হল:",
            "steps": [
              "$\\mathrm{K}=\\frac{1}{2} \\mathrm{~m} v^{2}$",
              "এখানে,",
              "ট্রাকের ভর = 2 ×কারের ভর",
              "ট্রাকের বেগ $=2 \\times$ কারের বেগ",
              "কারের গতিশক্তি:",
              "$K_{c}=\\frac{1}{2} m_{c} v_{c}^{2}$",
              "ট্রাকের গতিশক্তি:",
              "$$\\begin{array}{l} K_{t}=\\frac{1}{2}\\left(2 m_{c}\\right)\\left(2 v_{c}\\right)^{2} \\\\ K_{t}=8 K_{c} \\end{array}$$",
              "সুতরাং, ট্রাকের গতিশক্তি কারের তুলনায় আট গুন বেশী।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q48",
          "sourceTag": "RU H 13-14",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "একটি সিলিন্ডারের ভর 50 কেজি এবং ব্যাসার্ধ 0.2m । সিলিন্ডারটির অক্ষের সাপেক্ষে এর জড়তার ভ্রামক $1\\text{ kg m}^2$ । সিলিন্ডারটি যখন $4\\text{ ms}^{-1}$ বেগে অনুভূমিকভাবে গড়াতে থাকে, তখন তার মোট গতিশক্তি কত হবে?",
          "options": [
            "150 J",
            "300 J",
            "400 J",
            "600 J"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "যখন কোনো বস্তু কোনো তলে না পিছলিয়ে গড়াতে থাকে, তখন তার মধ্যে একই সাথে দুই ধরনের গতিশক্তি কাজ করে:",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q49",
          "sourceTag": "RU H 12-13",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "ইলেকট্রন ভোল্ট কিসের একক?",
          "options": [
            "শক্তি",
            "আধান",
            "বিভব",
            "ধারকত্ব"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "ইলেকট্রনভোল্ট হলো শক্তির একক, $1~\\text{eV} = 1.6 \\times 10^{-19}~\\text{J}$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q50",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "যে যন্ত্রের সাহায্যে বৈদ্যুতিক শক্তি যান্ত্রিক শক্তিতে রূপান্তরিত করা হয় তাকে বলে-",
          "options": [
            "বৈদ্যুতিক মটর",
            "ট্রান্সফর্মার",
            "ডায়নামো",
            "জেনারেটর"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "বৈদ্যুতিক জেনারেটর or মটর এক ধরনের বৈদ্যুতিক যন্ত্র যা যান্ত্রিক শক্তি বা ক্ষমতাকে বৈদ্যুতিক শক্তি বা ক্ষমতায় রুপান্তরিত করে। (শুদ্ধি নোট: মূল ব্যাখ্যায় মটর ও জেনারেটরকে গুলিয়ে ফেলা হয়েছে। সঠিক তথ্য হলো—বৈদ্যুতিক মটর বৈদ্যুতিক শক্তিকে যান্ত্রিক শক্তিতে রূপান্তরিত করে, আর জেনারেটর/ডায়নামো যান্ত্রিক শক্তিকে বৈদ্যুতিক শক্তিতে রূপান্তরিত করে।)",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q51",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "3 kg ভরের বস্তুকে 20m উচ্চতা থেকে ছেড়ে দেয়া হলে ভূ-পৃষ্ঠকে স্পর্শ করার ঠিক পূর্ব মূহুর্তে এর গতিশক্তি হবে-",
          "options": [
            "588 J",
            "313.6 J",
            "330 J",
            "400J"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "ভূমিতে পড়ার মুহূর্তে তার গতিশক্তি একদম উচ্চতায় বিভব শক্তির সমান,",
            "steps": [
              "$$\\begin{array}{l}\\text { K.E. }=\\mathrm{mgh}=3 \\times 9.8 \\times 20=588 \\mathrm{~J}\\end{array}$$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q52",
          "sourceTag": "JU A 11-12 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "64m উঁচু স্থান হতে 0.5kg ভরের একটি বস্তুকে খাড়া নিচে ফেলে দেয়া হল। ভূমি স্পর্শ করার মুহুর্তে বস্তুটির গতিশক্তি হবে -",
          "options": [
            "31.36J",
            "313.6J",
            "320J",
            "400J"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "ভূমি স্পর্শ করার পূর্ব মুহুর্তে, $\\mathrm{E}{\\mathrm{k}}=\\mathrm{E}{\\mathrm{p}}=\\mathrm{mgh}$",
            "steps": [
              "$=0.5 \\times 9.8 \\times 64=313.6 \\mathrm{~J}$"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q53",
          "sourceTag": "JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "3 kg ভরের বস্তুকে ভূপৃষ্ঠ থেকে 20 m উচ্চতায় উঠানো হলো। বস্তুটির শক্তি কত?",
          "options": [
            "580 J",
            "588 J",
            "600 J",
            "560 J"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "বস্তুটির শক্তি $=\\mathrm{mgh}=3 \\times 9.8 \\times 20=588 \\mathrm{~J}$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q54",
          "sourceTag": "RU F 12-13",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "একটি গাড়ি 36 km/hr বেগে গতিশীল। প্রায় কোন গতিতে চললে গাড়িটির গতিশক্তি দ্বিগুণ হবে?",
          "options": [
            "7 m/s",
            "20 m/s",
            "54 m/s",
            "14 m/s"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$36\\text{ km/h} = 10\\text{ ms}^{-1}$, $E_{k_1} = \\frac{1}{2}m(10\\text{ ms}^{-1})^2$ ও $E_{k_2} = \\frac{1}{2}mv^2$। এখন, $\\frac{E_{k_2}}{E_{k_1}} = \\frac{\\frac{1}{2}mv^2}{\\frac{1}{2}m(10\\text{ ms}^{-1})^2} \\Rightarrow 2 = \\frac{v^2}{10^2} \\therefore v = 14.14\\text{ ms}^{-1}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q55",
          "sourceTag": "DU A 02-03",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "একটি রাইফেলের গুলির বেগ যদি দ্বিগুন করা হয় তবে এর গতিশক্তি হবে",
          "options": [
            "2 গুণ",
            "4 গুণ",
            "6 গুণ",
            "8 গুণ"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$$\\begin{array}{l}E_{k} \\propto V^{2} \\\\ \\frac{E_{k}^{\\prime}}{E_{k}}=\\left(\\frac{V^{\\prime}}{V}\\right)^{2}=\\left(\\frac{2 V}{V}\\right)^{2} \\\\ \\therefore E_{k}^{\\prime}=4 \\cdot E_{k}\\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q56",
          "sourceTag": "RU G 15-16",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "10m উঁচু স্থান‌ হতে 100gm ভর বিশিষ্ট একটি বলকে ফেলে দিলে যদি বলটি পুনরায় 8m উঁচু পর্যন্ত উঠে তবে কি পরিমান শক্তি ক্ষয় হবে?",
          "options": [
            "1J",
            "100J",
            "2.6J",
            "1.96J"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "শক্তি ক্ষয় $= mg(10-8) = mg \\times 2 = 1.96\\text{ J}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q57",
          "sourceTag": "DU A 01-02",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        },
        {
          "typeId": 10502,
          "prompt": "3kg ভরের একটি পাথরকে 30 m/s বেগে উপরের দিকে নিক্ষেপ করা হলো। 2s পর উহার গতিশক্তি কত?",
          "options": [
            "161.62J",
            "1500J",
            "1200J",
            "1000J"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শক্তি",
            "whyThisValue": "$E_k = \\frac{1}{2}mv^2 = \\frac{1}{2}m(u -gt)^2 = 162.24 J$",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t2:q58",
          "sourceTag": "DU A 00-01",
          "formulaIndex": 0,
          "formulaLabel": "শক্তি"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "ch05-work-power-energy:t3",
      "title": "শক্তির নিত্যতা",
      "questions": [
        {
          "typeId": 10503,
          "prompt": "কোন বুলেট কোন দেয়ালে 0.04 m প্রবেশের পর 75% বেগ হারায়। বুলেটটি ঐ দেয়ালে আর কতদূর প্রবেশ করতে পারবে?",
          "options": [
            "2.67 mm",
            "2.76 mm",
            "2.50 mm",
            "2.60 mm"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শক্তির নিত্যতা",
            "whyThisValue": "দেওয়া আছে: প্রাথমিক বেগ $u$, দেয়ালে প্রবেশের পর $x_1 = 0.04\\text{ m}$ দূরত্বে বেগ $v_1 = u - 0.75u = 0.25u$।",
            "steps": [
              "গতিবিদ্যার তৃতীয় সূত্র অনুযায়ী: $(0.25u)^2 = u^2 + 2a(0.04) \\Rightarrow 0.0625u^2 = u^2 + 0.08a \\Rightarrow 0.08a = -0.9375u^2 \\Rightarrow a = \\frac{-0.9375u^2}{0.08}$।",
              "বুলেটটি থামার জন্য ($v_2 = 0$) মোট দূরত্ব $x_{total}$: $0^2 = u^2 + 2ax_{total} \\Rightarrow x_{total} = \\frac{-u^2}{2a} = \\frac{0.08}{1.875} \\approx 0.042666\\text{ m}$।",
              "অতিরিক্ত দূরত্ব $x_{additional} = x_{total} - x_1 = 0.042666 - 0.04 = 0.002666\\text{ m} \\approx 2.67\\text{ mm}$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t3:q1",
          "sourceTag": "CU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "শক্তির নিত্যতা"
        },
        {
          "typeId": 10503,
          "prompt": "30 m উচ্চতা থেকে একটি বস্তুকে বিনা বাঁধায় পড়তে দিলে কোথায় উহার গতিশক্তি বিভব শক্তির দ্বিগুণ হবে?",
          "options": [
            "ভূমি হতে 10 m উচ্চতায়",
            "ভূমি হতে 20 m উচ্চতায়",
            "ভূমি হতে 15 m উচ্চতায়",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শক্তির নিত্যতা",
            "whyThisValue": "ধরি, বস্তুটি $H = 30\\text{ m}$ উচ্চতা থেকে বিনা বাধায় পড়ছে এবং ভূমি থেকে $h$ উচ্চতায় বস্তুটির গতিশক্তি বিভবশক্তির দ্বিগুণ হবে।",
            "steps": [
              "ভূ-পৃষ্ঠ থেকে $H$ উচ্চতায় মোট শক্তি $E_H = mgH$। ভূমি থেকে $h$ উচ্চতায় বিভবশক্তি $P_h = mgh$ এবং গতিশক্তি $K_h = mg(H-h)$।",
              "প্রশ্নানুসারে, $K_h = 2P_h \\Rightarrow mg(H-h) = 2mgh \\Rightarrow H-h = 2h \\Rightarrow H = 3h \\Rightarrow h = \\frac{H}{3} = \\frac{30}{3} = 10\\text{ m}$। সঠিক উত্তর: A. ভূমি হতে 10 m উচ্চতায়।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t3:q2",
          "sourceTag": "CU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "শক্তির নিত্যতা"
        },
        {
          "typeId": 10503,
          "prompt": "$m$ ভরের একটি স্থির বস্তুকে নির্দিষ্ট উচ্চতা হতে ফেলে দেওয়া হলো। ভূমি থেকে $15$ m উচ্চতায় বস্তুটির গতিশক্তি বিভবশক্তির 5 গুণ। বস্তুটি ভূমি স্পর্শ করার সময় গতিশক্তি কত হবে?",
          "options": [
            "$15$ mg J",
            "$45$ mg J",
            "$75$ mg J",
            "$90$ mg J"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শক্তির নিত্যতা",
            "whyThisValue": "ভূমি থেকে $h = 15$ m উচ্চতায় বিভবশক্তি $PE_h = mgh = 15mg$ এবং গতিশক্তি $KE_h = 5 \\times PE_h = 5 \\times 15mg = 75mg$। মোট যান্ত্রিক শক্তি $E = KE_h + PE_h = 75mg + 15mg = 90mg$। ভূমি স্পর্শ করার মুহূর্তে বিভবশক্তি শূন্য হওয়ায় গতিশক্তি $KE_0 = E = 90mg$ J।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t3:q3",
          "sourceTag": "RU C 25-26 (Shift-2)",
          "formulaIndex": 0,
          "formulaLabel": "শক্তির নিত্যতা"
        },
        {
          "typeId": 10503,
          "prompt": "$250\\text{ m}$ উঁচু একটি ঝর্ণা থেকে পানি মাটিতে পড়ে অনুভূমিকভাবে নির্দিষ্ট গতিবেগে গড়িয়ে যাচ্ছে। শক্তির অপচয় অগ্রাহ্য করলে পানির বেগ কত?",
          "options": [
            "$100\\text{ ms}^{-1}$",
            "$90\\text{ ms}^{-1}$",
            "$80\\text{ ms}^{-1}$",
            "$70\\text{ ms}^{-1}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শক্তির নিত্যতা",
            "whyThisValue": "$\\frac{1}{2} m V^{2} = m g h \\Rightarrow V = \\sqrt{2gh} = \\sqrt{2 \\times 9.8 \\times 250} = 70\\text{ m/s}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t3:q4",
          "sourceTag": "GST A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "শক্তির নিত্যতা"
        },
        {
          "typeId": 10503,
          "prompt": "10 g এর একটি ভর ঘর্ষণহীন একটি অনুভূমিক তলের ওপর দিয়ে গিয়ে দেয়ালের সাথে সংযুক্ত একটি অনুভূমিক স্প্রিংকে $6\\text{ ms}^{-1}$ বেগে আঘাত করে। যদি স্প্রিংটির স্প্রিং ধ্রুবক $400\\text{ Nm}^{-1}$ হয় তাহলে এটিতে সর্বোচ্চ সংকোচন কত হবে?",
          "options": [
            "$0.3\\text{ cm}$",
            "$\\frac{3}{\\sqrt{10}}\\text{ cm}$",
            "$3\\text{ cm}$",
            "$0.9\\text{ cm}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তির নিত্যতা",
            "whyThisValue": "প্রশ্নানুসারে, $\\frac{1}{2}\\text{mv}^2 = \\frac{1}{2}\\text{kx}^2 \\Rightarrow x^2 = \\frac{mv^2}{k} = \\frac{10 \\times 10^{-3} \\times (6)^2}{400} \\Rightarrow x = 0.03\\text{ m} = 3\\text{ cm}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t3:q5",
          "sourceTag": "DU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "শক্তির নিত্যতা"
        },
        {
          "typeId": 10503,
          "prompt": "200 g ভরের একটি বস্তু 100 m ওপর থেকে পড়লে ভূমি স্পর্শ করার পূর্ব মুহূর্তে এর গতিশক্তি কত?",
          "options": [
            "392 J",
            "196 J",
            "78.4 J",
            "98 J"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শক্তির নিত্যতা",
            "whyThisValue": "এখানে বস্তুর ভর $m = 200\\text{ g} = 0.2\\text{ kg}$, উচ্চতা $h = 100\\text{ m}$, $g = 9.8\\text{ m/s}^2$। ভূমি স্পর্শ করার পূর্ব মুহূর্তে বস্তুটির গতিশক্তি $E_k = E_p = mgh = 0.2 \\times 9.8 \\times 100 = 196\\text{ J}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t3:q6",
          "sourceTag": "JU A 2024-25 Set 13",
          "formulaIndex": 0,
          "formulaLabel": "শক্তির নিত্যতা"
        },
        {
          "typeId": 10503,
          "prompt": "300 g ভরের একটি বস্তুকে স্থির অবস্থা থেকে 3N বল প্রয়োগে 2m দূরত্বে সরানো হল। বস্তুটির উপর কি পরিমান কাজ করা হল?",
          "options": [
            "9.8 J",
            "3 J",
            "6 J",
            "5 J"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তির নিত্যতা",
            "whyThisValue": "কৃত কাজের সূত্র: $W = F \\times d = 3\\text{ N} \\times 2\\text{ m} = 6\\text{ J}$। সঠিক উত্তর: C।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t3:q7",
          "sourceTag": "JU A 2024-25 Set 13",
          "formulaIndex": 0,
          "formulaLabel": "শক্তির নিত্যতা"
        },
        {
          "typeId": 10503,
          "prompt": "একটি চলন্ত গাড়ির ওপর $100\\text{ N}$ বল প্রয়োগ করলে তার বেগ বৃদ্ধি পেয়ে $10\\text{ ms}^{-1}$ হয়। গতির দিক পরিবর্তিত না হলে গাড়িটি দ্বারা একক সময়ে কৃত কাজের পরিমাণ কত?",
          "options": [
            "$1000\\text{ J/sec}$",
            "$100\\text{ J/sec}$",
            "$1\\text{ J/sec}$",
            "$10\\text{ J/sec}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শক্তির নিত্যতা",
            "whyThisValue": "$P = \\frac{W}{t} = \\frac{Fs}{t} = Fv \\therefore P = 100 \\times 10 = 1000\\text{ J/sec}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t3:q8",
          "sourceTag": "JU A 23-24 SET-N",
          "formulaIndex": 0,
          "formulaLabel": "শক্তির নিত্যতা"
        },
        {
          "typeId": 10503,
          "prompt": "একটি দালান 10 তলা উঁচু যার প্রতিটি তলার উচ্চতা 4 মিটার। একটি বস্তু দালানটির ছাদ থেকে নিচের দিকে পড়ে কিন্তু দ্বিতীয় তলায় আটকে যায়। বস্তুটির মোট শক্তির পরিমাণ সমান কত হবে?",
          "options": [
            "গতিশক্তি",
            "স্থিতিশক্তি",
            "গতিশক্তি ও স্থিতিশক্তি",
            "গতিশক্তি, স্থিতিশক্তি ও বস্তু হারানো শক্তি"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তির নিত্যতা",
            "whyThisValue": "পদার্থবিজ্ঞানের শক্তির নিত্যতা নীতি অনুযায়ী, কোনো বস্তু যখন ওপর থেকে নিচে পড়ে, তখন তার শক্তির রূপান্তর ঘটে কিন্তু মোট শক্তি অপরিবর্তিত থাকে। সঠিক উত্তর হবে: গ) গতিশক্তি ও স্থিতিশক্তি।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t3:q9",
          "sourceTag": "JU A 23-24 SET-M",
          "formulaIndex": 0,
          "formulaLabel": "শক্তির নিত্যতা"
        },
        {
          "typeId": 10503,
          "prompt": "একটি 20 তলা দালানের প্রতিটি তলার উচ্চতা $4$ m। একটি বস্তু দালানের ছাদ থেকে নিচের দিকে পড়ে কিন্তু দ্বিতীয় তলায় আটকে যায়। বস্তুটি নিচে পড়ার সময় সর্বোচ্চ $37.56$ m/sec গতিবেগ অর্জন করে। যদি বস্তুটির পতনের মুহূর্তে মোট বিভব শক্তি $282.24$ Joules (বা জুল) হয়, তবে বস্তুটির ভর কত?",
          "options": [
            "3.5 kg",
            "½ KG",
            "200 gm",
            "400 gm"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শক্তির নিত্যতা",
            "whyThisValue": "আমরা জানি, বিভব শক্তি $E_p = mgh$। এখানে $E_p = 282.24\\text{ J}$, $g = 9.8\\text{ m/s}^2$, $h = 72\\text{ m}$।",
            "steps": [
              "$282.24 = m \\times 9.8 \\times 72 = m \\times 705.6 \\Rightarrow m = \\frac{282.24}{705.6} = 0.4\\text{ kg} = 400\\text{ gm}$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t3:q10",
          "sourceTag": "JU A 23-24 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "শক্তির নিত্যতা"
        },
        {
          "typeId": 10503,
          "prompt": "আলোক নিঃসারক ডায়োডে কোন শক্তি আলোক শক্তিতে রূপান্তরিত হয়?",
          "options": [
            "যান্ত্রিক",
            "তাপ",
            "বিদ্যুৎ",
            "সৌর"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তির নিত্যতা",
            "whyThisValue": "আলোক নিঃসারক ডায়োডে (LED) তে বিদ্যুৎ শক্তি আলোক শক্তিতে রূপান্তরিত হয়।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t3:q11",
          "sourceTag": "RU C 11-12",
          "formulaIndex": 0,
          "formulaLabel": "শক্তির নিত্যতা"
        },
        {
          "typeId": 10503,
          "prompt": "একটি বৈদ্যুতিক বাতির মাধ্যমে বিদ্যুৎ শক্তিকে রূপান্তরিত করে পাওয়া যায়-",
          "options": [
            "শুধু তাপ শক্তি",
            "শুধু আলোক শক্তি",
            "তাপ শক্তি এবং আলোক শক্তি",
            "পারমাণবিক শক্তি"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শক্তির নিত্যতা",
            "whyThisValue": "একটি বৈদ্যুতিক বাতির মাধ্যমে বিদ্যুৎ শক্তিকে রূপান্তরিত করে পাওয়া যায়—তাপ শক্তি এবং আলোক শক্তি।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t3:q12",
          "sourceTag": "DU A 02-03",
          "formulaIndex": 0,
          "formulaLabel": "শক্তির নিত্যতা"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "ch05-work-power-energy:t4",
      "title": "স্প্রিং",
      "questions": [
        {
          "typeId": 10504,
          "prompt": "একটি স্প্রিং $10\\text{ m}$ দৈর্ঘ্য থেকে $6\\text{ m}$ দৈর্ঘ্যে সংকুচিত করা হলে কাজের পরিমাণ কত? (স্প্রিং এর ধ্রুবক $2.5\\text{ Nm}^{-1}$)",
          "options": [
            "$25\\text{ J}$",
            "$20\\text{ Nm}$",
            "$24\\text{ J}$",
            "$16\\text{ Nm}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্প্রিং",
            "whyThisValue": "স্প্রিং এর আদি দৈর্ঘ্য $x_1 = 10\\text{ m}$, চূড়ান্ত দৈর্ঘ্য $x_2 = 6\\text{ m}$, সংকোচন $\\Delta x = |6\\text{ m} - 10\\text{ m}| = 4\\text{ m}$, স্প্রিং ধ্রুবক $k = 2.5\\text{ Nm}^{-1}$।",
            "steps": [
              "কৃত কাজ $W = \\frac{1}{2}k(\\Delta x)^2 = \\frac{1}{2} \\times 2.5 \\times (4)^2 = 20\\text{ J}$। সঠিক উত্তর: (B) $20\\text{ Nm}$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t4:q1",
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং"
        },
        {
          "typeId": 10504,
          "prompt": "একটি স্প্রিংকে এমনভাবে কাটা হলো যেন $l_1 : l_2 = 2 : 1$। এদের স্প্রিং ধ্রুবকের অনুপাত কত?",
          "options": [
            "$2 : 1$",
            "$4 : 1$",
            "$1 : 4$",
            "$1 : 2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্প্রিং",
            "whyThisValue": "একটি স্প্রিং ধ্রুবক তার দৈর্ঘ্যের ব্যস্তানুপাতিক: $k \\propto \\frac{1}{l} \\Rightarrow k_1 l_1 = k_2 l_2 \\Rightarrow \\frac{k_1}{k_2} = \\frac{l_2}{l_1}$।",
            "steps": [
              "প্রদত্ত $l_1 : l_2 = 2 : 1 \\Rightarrow \\frac{l_2}{l_1} = \\frac{1}{2}$। অতএব, $k_1 : k_2 = 1 : 2$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t4:q2",
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং"
        },
        {
          "typeId": 10504,
          "prompt": "100 সেন্টিমিটার দৈর্ঘ্যের একটি স্প্রিং 20 সেন্টিমিটার প্রসারিত হয় যখন 20 গ্রাম ভরের একটি বস্তু ঝুলানো হয়। যদি বস্তুটিকে টেনে ছেড়ে দেয়া হয় তাহলে স্প্রিংটি 0.5 সেকেন্ডের সময়কালে দোলতে থাকে। দোলনের রৈখিক বেগ নির্ণয় কর।",
          "options": [
            "$15\\text{ m}/\\text{s}$",
            "$2.5\\text{ m}/\\text{s}$",
            "$0.1\\text{ m}/\\text{s}$",
            "$0.4\\text{ m}/\\text{s}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্প্রিং",
            "whyThisValue": "বিস্তার $A = 20\\text{ cm} = 0.20\\text{ m}$, দোলনকাল $T = 0.5\\text{ s}$। কৌণিক কম্পাঙ্ক $\\omega = \\frac{2\\pi}{T} = \\frac{2\\pi}{0.5} = 4\\pi\\text{ rad s}^{-1}$।",
            "steps": [
              "সর্বোচ্চ রৈখিক বেগ $v_{\\text{max}} = \\omega A = 4\\pi \\times 0.20 = 0.8\\pi \\approx 2.51\\text{ m s}^{-1}$। সঠিক উত্তর: (খ) $2.5\\text{ m s}^{-1}$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t4:q3",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং"
        },
        {
          "typeId": 10504,
          "prompt": "কোন স্প্রিং-এর এক প্রান্তে m ভরের একটি বস্তু ঝুলালে এটি $8\\text{ cm}$ প্রসারিত হয়। বস্তুটি এরপর একটু টেনে ছেড়ে দিলে এর পর্যায়কাল কত হবে?",
          "options": [
            "0.59 sec",
            "0.57 sec",
            "0.65 sec",
            "0.75 sec"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্প্রিং",
            "whyThisValue": "$T = 2\\pi\\sqrt{\\frac{L}{g}} = 2\\pi\\sqrt{\\frac{0.08}{9.8}} = 0.57\\text{ sec}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t4:q4",
          "sourceTag": "GST A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং"
        },
        {
          "typeId": 10504,
          "prompt": "একটি স্প্রিং যদি দ্বিগুণ সংকোচিত বা প্রসারিত করা হয় তাহলে বিভব শক্তি কিভাবে পরিবর্তিত হবে?",
          "options": [
            "দ্বিগুণ হবে",
            "চারগুণ হবে",
            "অর্ধেক হবে",
            "অপরিবর্তিত থাকবে"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্প্রিং",
            "whyThisValue": "বিভব শক্তি $U = \\frac{1}{2} kx^2 \\Rightarrow U \\propto x^2$। সরণ $x_2 = 2x$ হলে $U_2 = \\frac{1}{2}k(2x)^2 = 4 \\times \\left(\\frac{1}{2}kx^2\\right) = 4U_1$। সুতরাং বিভব শক্তি চারগুণ হয়ে যায়।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t4:q5",
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং"
        },
        {
          "typeId": 10504,
          "prompt": "1 টি স্প্রিং এর উপর 1kg ভর রাখা হলে সেটি 10cm সংকুচিত হয়। 1 টি 5kg ভর 1m উপর থেকে স্প্রিংটির উপর ছেড়ে দিলে স্প্রিংটি কত m সংকুচিত হবে?",
          "options": [
            "0.98",
            "1.00",
            "1.41",
            "14.1"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্প্রিং",
            "whyThisValue": "$F = kx \\Rightarrow k = \\frac{mg}{x} = \\frac{1 \\times 9.8}{0.1} = 98\\text{ Nm}^{-1}$।",
            "steps": [
              "স্প্রিং এর ক্ষেত্রে $W = \\frac{1}{2}kx^2 \\Rightarrow mgh = \\frac{1}{2}kx^2 \\Rightarrow x = \\sqrt{\\frac{2mgh}{k}} = \\sqrt{\\frac{2 \\times 5 \\times 9.8 \\times 1}{98}} = 1\\text{ m}$। (শুদ্ধি নোট: এখানে সংকোচন $x$ চলাকালীন ভরের অতিরিক্ত নিচে নামা উপেক্ষা করে $mgh = \\frac{1}{2}kx^2$ ধরায় $x = 1.00\\text{ m}$ এসেছে, যা ভর্তি পরীক্ষায় গৃহীত। পূর্ণ শক্তির নিত্যতা $mg(h+x) = \\frac{1}{2}kx^2$ ধরলে $x^2 - x - 1 = 0 \\Rightarrow x = \\frac{1+\\sqrt{5}}{2} \\approx 1.62\\text{ m}$ হয়।)"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t4:q6",
          "sourceTag": "BUP FST 19 20",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং"
        },
        {
          "typeId": 10504,
          "prompt": "একটি m ভরের বস্তু ঘর্ষণবিহীন একটি তলে v বেগে চলার সময় একটি স্প্রিং-এর সাথে ধাক্কা লেগে স্প্রিংটিকে সংকুচিত করল। স্প্রিংটির বল-ধ্রুবক k হলে স্প্রিংটি কতটুকু সংকুচিত হবে?",
          "options": [
            "$\\sqrt{\\frac{m}{k}} v$",
            "$\\sqrt{\\frac{k}{m}} v$",
            "$\\sqrt{k v}$",
            "$\\sqrt{m v}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্প্রিং",
            "whyThisValue": "শক্তির সংরক্ষণশীলতা অনুযায়ী: $\\frac{1}{2}mv^2 = \\frac{1}{2}kx^2 \\Rightarrow v^2 = \\frac{k}{m}x^2 \\Rightarrow x = \\sqrt{\\frac{m}{k}} \\cdot v$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t4:q7",
          "sourceTag": "DU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং"
        },
        {
          "typeId": 10504,
          "prompt": "একটি স্প্রিংয়ের অগ্রভাগে $100\\text{ g}$ ভর ঝুলিয়ে দেয়ায় $0.1\\text{ m}$ বৃদ্ধি হল। এ অবস্থা থেকে স্প্রিংটিকে টেনে আরও $2 \\times 10^{-2}\\text{ m}$ বৃদ্ধি করে ছেড়ে দেয়ায় বস্তুর মোট শক্তি-",
          "options": [
            "$1.96 \\times 10^{-3}\\text{ J}$",
            "$100\\text{ J}$",
            "$5 \\times 10^{-3}\\text{ J}$",
            "$6 \\times 10^{-3}\\text{ J}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্প্রিং",
            "whyThisValue": "$W = \\frac{1}{2}kx^2 = \\frac{1}{2}\\frac{F}{x} \\times (0.02)^2 = \\frac{1}{2} \\times \\frac{0.1 \\times 9.8}{0.1} \\times (0.02)^2 = 1.96 \\times 10^{-3}\\text{ J}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t4:q8",
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং"
        },
        {
          "typeId": 10504,
          "prompt": "একটি স্প্রিংকে 20N বল দ্বারা টানলে 5cm প্রসারিত হয়। 10cm প্রসারণে কৃতকাজ কত?",
          "options": [
            "5j",
            "4j",
            "3j",
            "2j"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্প্রিং",
            "whyThisValue": "$W = \\frac{1}{2}Kx^2 = \\frac{1}{2}\\frac{f}{x_0}x^2 = \\frac{1}{2}\\frac{20}{0.05}(0.1)^2\\text{ J} = 2\\text{ J}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t4:q9",
          "sourceTag": "RU C 21-22 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং"
        },
        {
          "typeId": 10504,
          "prompt": "300 Nm$^{-1}$ বল ধ্রুবক সম্পন্ন একটি স্প্রিংকে কতটুকু সংকুচিত করলে 1.5 J কাজ হবে?",
          "options": [
            "0.1 m",
            "1.0 m",
            "1.5 m",
            "3.0 m"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্প্রিং",
            "whyThisValue": "$E_p = W = \\frac{1}{2}kx^2 \\Rightarrow 1.5 = \\frac{1}{2} \\times 300 \\times x^2 \\Rightarrow x = 0.1\\text{ m}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t4:q10",
          "sourceTag": "JU A 22-23 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং"
        },
        {
          "typeId": 10504,
          "prompt": "25N বল দ্বারা কোন স্প্রিংকে টেনে 10cm বৃদ্ধি করা হল। এর স্প্রিং ধ্রুবক কত?",
          "options": [
            "4.250 Ncm",
            "2.5 Nm",
            "250 Nm$^{-1}$",
            "25 Nm"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্প্রিং",
            "whyThisValue": "স্প্রিং বল $F_s = Kx \\therefore K = \\frac{25\\text{ N}}{0.1\\text{ m}} = 250\\text{ Nm}^{-1}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t4:q11",
          "sourceTag": "CU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং"
        },
        {
          "typeId": 10504,
          "prompt": "$300\\text{ Nm}^{-1}$ বল ধ্রুবক সম্পন্ন একটি স্প্রিংকে কতটুকু সংকুচিত করলে $1.5\\text{ J}$ কাজ করা হবে?",
          "options": [
            "0.1 m",
            "1.5 m",
            "3.01 m",
            "1.0 m"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্প্রিং",
            "whyThisValue": "$W = \\frac{1}{2}kx^2 \\Rightarrow 1.5 = \\frac{1}{2} \\times 300 \\times x^2 \\therefore x = 0.1\\text{ m}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t4:q12",
          "sourceTag": "DU A 06-07",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং"
        },
        {
          "typeId": 10504,
          "prompt": "একটি স্প্রিং এ 5kg ভর ঝুলান হল। এতে দৈর্ঘ্য 2cm বৃদ্ধি পেল স্প্রিং ধ্রুবকের মান হচ্ছে-",
          "options": [
            "24.5 N/m",
            "245 N/m",
            "250 N/m",
            "2450 N/m"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্প্রিং",
            "whyThisValue": "$F = mg = 5 \\times 9.8 = 49\\text{ N}$। $F = kx \\Rightarrow k = \\frac{49}{0.02} = 2450\\text{ Nm}^{-1}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t4:q13",
          "sourceTag": "DU A 05-06",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং"
        },
        {
          "typeId": 10504,
          "prompt": "2 N/m স্প্রিং ধ্রুবক সম্পন্ন একটি আদর্শ স্প্রিংয়ের দৈর্ঘ্য সাম্যবস্থা থেকে 0.1 m বৃদ্ধি করলে স্প্রিংয়ের স্থিতিশক্তির বৃদ্ধি হবে?",
          "options": [
            "0.1 J",
            "0.001 J",
            "1 J",
            "0.01 J"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্প্রিং",
            "whyThisValue": "$W = \\frac{1}{2}kx^2 = \\frac{1}{2} \\times 2 \\times 0.1^2 = 0.01\\text{ J}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t4:q14",
          "sourceTag": "DU A 04-05",
          "formulaIndex": 0,
          "formulaLabel": "স্প্রিং"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "ch05-work-power-energy:t5",
      "title": "সংরক্ষণশীল ও অসংরক্ষণশীল বল",
      "questions": [
        {
          "typeId": 10505,
          "prompt": "অসংরক্ষণশীল বল—",
          "options": [
            "সান্দ্র বল",
            "মাধ্যাকর্ষণ বল",
            "তড়িৎ বল",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সংরক্ষণশীল ও অসংরক্ষণশীল বল",
            "whyThisValue": "* সংরক্ষণশীল বল: তাড়িত বল, অভিকর্ষ বল, চৌম্বক বল, আদর্শ স্প্রিং এর বল।",
            "steps": [
              "অসংরক্ষণশীল বল: সান্দ্রবল, ঘর্ষণবল।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t5:q1",
          "sourceTag": "JU A 12-13 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "সংরক্ষণশীল ও অসংরক্ষণশীল বল"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "ch05-work-power-energy:t6",
      "title": "হাতুড়ি পেরেক",
      "questions": [
        {
          "typeId": 10506,
          "prompt": "কোনো সরল দোলকের দোলক পিণ্ডের ভর ও সর্বোচ্চ বেগ যথাক্রমে 50 gm এবং 6.30 m/sec। ভারসাম্যের অবস্থান থেকে গোলক পিণ্ডের কৌণিক বিস্তার 30° হলে দোলকটির কার্যকর দৈর্ঘ্য কত?",
          "options": [
            "10 m",
            "20 m",
            "12 m",
            "15 m"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "হাতুড়ি পেরেক",
            "whyThisValue": "$\\frac{1}{2}mv^2 = mgh \\Rightarrow \\frac{1}{2} \\times 6.3^2 = 9.8 \\times h \\Rightarrow h = 2.025\\text{ m}$।",
            "steps": [
              "দোলকের কার্যকর দৈর্ঘ্য $x$ হলে, $\\triangle OAB$ হতে পাই: $\\cos 30^\\circ = \\frac{x-h}{x} \\Rightarrow x\\cos 30^\\circ = x - 2.025 \\Rightarrow x \\approx 15\\text{ m}$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t6:q1",
          "sourceTag": "JU A 23-24 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "হাতুড়ি পেরেক"
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "ch05-work-power-energy:t7",
      "title": "ক্ষমতা ও কর্মদক্ষতা",
      "questions": [
        {
          "typeId": 10507,
          "prompt": "একটি বস্তুর উপর $(5\\hat{i} - 3\\hat{j} - 2\\hat{k}) N$ বল প্রয়োগ করায় $7 s$ সময় পর বেগ $(3\\hat{i} + 2\\hat{j} + \\hat{k}) ms^{-1}$ হলে বস্তুটির ক্ষমতা কত?",
          "options": [
            "$1 W$",
            "$3.3 W$",
            "$7.0 W$",
            "$23.19 W$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "প্রদত্ত বল $\\vec{F} = (5\\hat{i} - 3\\hat{j} - 2\\hat{k}) N$, বেগ $\\vec{v} = (3\\hat{i} + 2\\hat{j} + \\hat{k}) ms^{-1}$।",
            "steps": [
              "ক্ষমতা $P = \\vec{F} \\cdot \\vec{v} = (5)(3) + (-3)(2) + (-2)(1) = 15 - 6 - 2 = 7 W$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q1",
          "sourceTag": "GST A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "প্রতি সেকেন্ডে 10 L পানি 10 m উপরে তোলার জন্য অন্তত কত ক্ষমতার পাম্প দরকার?",
          "options": [
            "9.8 W",
            "98 W",
            "980 W",
            "0.98 W"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$1\\text{ L}$ পানির ভর $1\\text{ kg}$, সুতরাং $m = 10\\text{ kg}$, $g = 9.8\\text{ m/s}^2$, $h = 10\\text{ m}$, $t = 1\\text{ s}$।",
            "steps": [
              "$P = \\frac{mgh}{t} = \\frac{10 \\times 9.8 \\times 10}{1} = 980\\text{ W}$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q2",
          "sourceTag": "JnU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "270 kg ভরের একটি বোঝা ক্রেনের সাহায্যে $0.1\\text{ ms}^{-1}$ বেগে উঠালে ক্রেনটির ক্ষমতা কত?",
          "options": [
            "260.8 W",
            "264.6 W",
            "246.1 W",
            "206.3 W"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "ভর $m = 270\\text{ kg}$, বেগ $v = 0.1\\text{ ms}^{-1}$, $g = 9.8\\text{ ms}^{-2}$।",
            "steps": [
              "ক্ষমতা $P = F \\times v = mgv = 270 \\times 9.8 \\times 0.1 = 264.6\\text{ W}$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q3",
          "sourceTag": "KhU B 25-26",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "74.6 Kg ভরের একজন লোক প্রতিটি 25cm উঁচু 20টি সিঁড়ি 10 sec এ উঠতে পারে। তার ক্ষমতা কত?",
          "options": [
            "355.54 W",
            "360.24 W",
            "365.54 W",
            "370.24 W"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$P = \\frac{mgH}{t} = \\frac{74.6 \\times 9.8 \\times (0.25 \\times 20)}{10} = 365.54\\text{ W}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q4",
          "sourceTag": "CTG.B 15, NSTU C 18-19",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "100 kg ভরের একটি বস্তুকে ক্রেনের সাহায্যে $10\\text{ cm s}^{-1}$ বেগে ছাদের উপর উঠালে ক্রেনের ক্ষমতা কত Watt?",
          "options": [
            "0.98",
            "10",
            "98",
            "9800"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$P = \\frac{mgh}{t} = mgv = 100 \\times 9.8 \\times 10 \\times 10^{-2} = 98\\text{ W}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q5",
          "sourceTag": "KhU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "প্রতি সেকেন্ডে 10 লি. পানি 10 m উপরে তোলার জন্য কত ক্ষমতার পাম্প প্রয়োজন হবে ?",
          "options": [
            "980 J",
            "998 J",
            "980 W",
            "998 W"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$P = mgh/t = (10 \\times 9.8 \\times 10)/1 = 980\\text{ W}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q6",
          "sourceTag": "GST A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "1 HP ক্ষমতা বিশিষ্ট একটি ইঞ্জিন দিয়ে 20 মিটার গভীরতার কুয়া খালি করতে প্রতি মিনিটে কত কেজি পানি উঠানো যাবে?",
          "options": [
            "456.73 Kg",
            "452.11 Kg",
            "450.81 Kg",
            "356.73 Kg"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "ক্ষমতা $P = 1\\text{ HP} = 746\\text{ W}$, কার্যকর উচ্চতা $h = 20 / 2 = 10\\text{ m}$, সময় $t = 60\\text{ s}$।",
            "steps": [
              "$P = \\frac{mgh}{t} \\Rightarrow m = \\frac{P \\times t}{g \\times h} = \\frac{746 \\times 60}{9.8 \\times 10} = \\frac{44760}{98} \\approx 456.73\\text{ kg}$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q7",
          "sourceTag": "BUP FST 21-22",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "$50\\text{ kg}$ ভরের এক ব্যক্তি $3$ সেকেন্ডে $6\\text{ m}$ উঁচু একটি সিঁড়ি বেয়ে উপরে উঠে। তার ক্ষমতা কত?",
          "options": [
            "$980\\text{ W}$",
            "$740\\text{ W}$",
            "$490\\text{ W}$",
            "$830\\text{ W}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$P = \\frac{W}{t} = \\frac{mgh}{t} = \\frac{50 \\times 9.8 \\times 6}{3} = 980\\text{ W}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q8",
          "sourceTag": "JU A 24-25 SET-2",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "একটি মটর একটি 120m গভীর কূপ থেকে 5 মিনিট এ 400 kg পানি উত্তোলন করতে সক্ষম। মটরটির অশ্বক্ষমতা কত?",
          "options": [
            "3.0 hp",
            "2.5 hp",
            "2.8 hp",
            "2.1 hp"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$\\frac{P}{746} = \\frac{mgh}{746 \\times t} = \\frac{400 \\times 9.8 \\times 120}{746 \\times 5 \\times 60} = 2.1\\text{ hp}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q9",
          "sourceTag": "BUET 7-8",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "75 kg ভরের একজন লোক প্রতিটি 25 cm উঁচু 20 টি সিঁড়ি 10s এ উঠতে পারলে তার ক্ষমতা কত?",
          "options": [
            "$367.5\\ N\\ ms^{-1}$",
            "$360\\ N\\ ms^{-1}$",
            "$400.02\\ N\\ ms^{-1}$",
            "300"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$P = W/t = mgh/t = 75 \\times 9.8 \\times (25 \\times 10^{-2}) \\times 20 / 10 = 367.5\\text{ N ms}^{-1}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q10",
          "sourceTag": "IU D 18-19",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "এক কিলোওয়াট ঘন্টা = ?",
          "options": [
            "$6.3 \\times 10^6\\text{ J}$",
            "$3.6 \\times 10^5\\text{ J}$",
            "$6 \\times 10^5\\text{ J}$",
            "$3.6 \\times 10^6\\text{ J}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$1\\text{ kWh} = 10^3\\text{ Wh} = 10^3 \\times 60 \\times 60\\text{ W}\\cdot\\text{s} = 3.6 \\times 10^6\\text{ J}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q11",
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "1 Watt সমান কত Lumen?",
          "options": [
            "600",
            "620",
            "550",
            "621"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "১ ওয়াট প্রায় ৬২১ লুমেনের সমান।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q12",
          "sourceTag": "AHC 23, JnU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "1 টি ইঞ্জিনের কর্মদক্ষতা 30%। ইঞ্জিনটি গৃহীত তাপের কত অংশ বর্জন করে?",
          "options": [
            "60%",
            "50%",
            "70%",
            "80%"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "1 টি ইঞ্জিনের কর্মদক্ষতা 30%। ইঞ্জিনটি গৃহীত তাপের 70% অংশ বর্জন করে।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q13",
          "sourceTag": "BUP FST 19 20",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "74.6 kg ভরের একজন লোক 25 cm উঁচু 20 টি সিঁড়ি 10 sec এ উঠতে পারে। তার ক্ষমতা কত?",
          "options": [
            "300 W",
            "375 W",
            "365.45 W",
            "395 W"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$P = \\frac{mgh}{t} = \\frac{74.6 \\times 9.8 \\times (0.25 \\times 20)}{10} = 365.54\\text{ W}$। (শুদ্ধি নোট: সঠিক গণনায় মান $365.54\\text{ W}$ আসে; প্রশ্নের অপশনে অঙ্ক বিপর্যয়ে $365.45\\text{ W}$ ছাপা হয়েছে।)",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q14",
          "sourceTag": "MAT 7-8, ইস্‌হাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "একটি পাম্প প্রতি মিনিটে ওয়াটার ট্যাঙ্ক হতে 650 গ্যালন পানি 40 ft উচ্চতায় তুলতে পারে। পাম্পের ক্ষমতা 80% কার্যকর হলে, এর ক্ষমতা কত HP?",
          "options": [
            "9.848",
            "8.225",
            "7.748",
            "10.548"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$1\\text{ gal} = 3.79\\text{ kg}$, $650\\text{ gallon} = 2463.5\\text{ kg}$, $h = 40\\text{ ft} = 12.2\\text{ m}$, $t = 60\\text{ s}$।",
            "steps": [
              "$80\\% = \\frac{mgh/t}{P_{\\text{in}}} \\Rightarrow P_{\\text{in}} = 8.225\\text{ Hp}$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q15",
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "একটি দালানের ছাদের সাথে লাগানো 10 m লম্বা একটি মই ভূমির সাথে 30° কোণে আনত আছে। 68 kg ভরের এক ব্যক্তি 12 kg ভরের জিনিসসহ 19.6 s এ মই বেয়ে ছাদে উঠে। ঐ ব্যক্তি কত ওয়াট (W) ক্ষমতা প্রয়োগ করেছে?",
          "options": [
            "200",
            "300",
            "400",
            "600"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "মোট ভর $m = (68 + 12)\\text{ kg} = 80\\text{ kg}$।",
            "steps": [
              "$P = \\frac{mg l\\sin\\theta}{t} = \\frac{80 \\times 9.8 \\times 10 \\times \\sin 30^\\circ}{19.6} = 200\\text{ W}$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q16",
          "sourceTag": "GST A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "নিচের কোনটি ক্ষমতার মাত্রা সমীকরণ?",
          "options": [
            "$[\\text{M}^1\\text{L}^2\\text{T}^{-2}]$",
            "$[\\text{M}^1\\text{L}^1\\text{T}^{-1}]$",
            "$[\\text{M}^1\\text{L}^2\\text{T}^{-3}]$",
            "$[\\text{M}^1\\text{L}^2\\text{T}^0]$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$\\text{I} = \\text{Mr}^2 = 1 \\times 1^2 = 1\\text{ kgm}^2$ (ওয়েবসাইটে প্রদত্ত ব্যাখ্যা)। (শুদ্ধি নোট: ওয়েবসাইটে ভুলবশত জড়তার ভ্রামকের ব্যাখ্যা যুক্ত হয়েছে। সঠিক ব্যাখ্যা: ক্ষমতা $P = \\frac{W}{t}$, তাই মাত্রা $[P] = \\frac{[\\text{M}\\text{L}^2\\text{T}^{-2}]}{[\\text{T}]} = [\\text{M}^1\\text{L}^2\\text{T}^{-3}]$।)",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q17",
          "sourceTag": "JU A 23-24 SET-I",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "একটি চলন্ত রেলগাড়িতে 200 N বল প্রয়োগ করলে তার বেগ 2000 m হয়। রেলগাড়িটির দ্বারা একক সময়ে, কৃত কাজের হার কত?",
          "options": [
            "$2.0 \\times 10^{5}\\text{ J}/\\text{sec}$",
            "$4 \\times 10^{5}\\text{ J}/\\text{sec}$",
            "$2.0 \\times 10^{4}\\text{ J}/\\text{sec}$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "ক্ষমতার সমীকরণ $P = F \\times v$। এখানে $F = 200\\text{ N}$ এবং $v = 2000\\text{ m/s}$ ধরলে $P = 200 \\times 2000 = 400,000\\text{ Watt} = 4 \\times 10^5\\text{ J/sec}$। (শুদ্ধি নোট: প্রশ্নে \"2000 m\" মূল উৎসের মুদ্রণ ত্রুটি; এটি $2000\\text{ ms}^{-1}$ নির্দেশ করে।)",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q18",
          "sourceTag": "JU A 23-24 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "একটি যন্ত্রের কর্মদক্ষতা সমান কত?",
          "options": [
            "নিবেশ কাজ / উৎপাদিত কাজ × 100%",
            "উৎপাদিত কাজ / নিবেশ কাজ × 100%",
            "নিবেশ কাজ / (নিবেশ কাজ + উৎপাদিত কাজ) × 100%",
            "উৎপাদিত কাজ / (নিবেশ + উৎপাদিত) × 100%"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "কর্মদক্ষতা = (উৎপাদিত কাজ / নিবেশ কাজ) × 100%।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q19",
          "sourceTag": "CU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "এক অশ্ব শক্তি সমান ______ ওয়াট।",
          "options": [
            "746",
            "846",
            "546",
            "446"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "1 HP = 746 Watt।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q20",
          "sourceTag": "CU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "একটি পানিপূর্ণ কূয়ার গভীরতা $12\\text{ m}$ এবং ব্যাস $1.8\\text{ m}$। একটি পাম্প $24$ মিনিটে কুয়াটিকে পানিশূন্য করতে পারে। পানির ঘনত্ব $1000\\text{ kg/m}^3$ হলে পাম্পটির ক্ষমতা কত?",
          "options": [
            "1.67 H.P.",
            "3.34 H.P.",
            "6.68 H.P.",
            "26.72 H.P."
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$P = \\frac{mgh}{t} = \\frac{\\pi\\left(\\frac{d}{2}\\right)^2 \\times h \\times \\rho \\times g \\times h_c}{t} = \\frac{3.1416 \\times (0.9)^2 \\times 12 \\times 1000 \\times 9.8 \\times 6}{24 \\times 60} = 1246.90\\text{ W} = \\frac{1246.90}{746}\\text{ H.P.} = 1.67\\text{ H.P.}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q21",
          "sourceTag": "DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "ক্রেনের সাহায্যে 200 kg ভরের একটি বোমকে 0.1 m/s বেগে উঠানো হলে ক্রেনের ক্ষমতা কত?",
          "options": [
            "19.6W",
            "98W",
            "196W",
            "200W"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$P = Fv = mg \\times v = (200 \\times 9.8 \\times 0.1)\\text{ W} = 196\\text{ W}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q22",
          "sourceTag": "JU A 22-23 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "1 অশ্বক্ষমতা সমান-",
          "options": [
            "None",
            "764 ওয়াট",
            "647 ওয়াট",
            "476 ওয়াট"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "1 অশ্বক্ষমতা সমান- 746W।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q23",
          "sourceTag": "JGCC 23, MAT 4-5, CU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "কাজ - সময় লেখচিত্রে ঢাল নির্দেশ করে-",
          "options": [
            "সরণ",
            "ত্বরণ",
            "শক্তি",
            "ক্ষমতা"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "ক্ষমতা $P = \\frac{W}{t} \\Rightarrow W = Pt$। $y = mx$ রেখার সাথে তুলনা করে বলা যায় ঢাল $m = P$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q24",
          "sourceTag": "JU A 19-20 SET P",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "নিচের মিশ্রিত একক গুলোর মধ্যে কোনটি ওয়াট এর সমতুল্য নয়?",
          "options": [
            "$Joul/\\sec$",
            "$(Amp)(Volt)$",
            "$(Amp^2)(\\Omega)$",
            "$\\Omega^2/Volt$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$P = \\frac{W}{t} = \\text{Joule/sec} \\Rightarrow VI = (\\text{Amp})(\\text{Volt}) \\Rightarrow I^2R = (\\text{Amp})^2\\Omega$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q25",
          "sourceTag": "DU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "60kg ভরের এক লোক 30 মিনিটে 600m উচুতে উঠতে পারে। তার কাজ করার ক্ষমতা কত?",
          "options": [
            "196W",
            "392W",
            "588W",
            "98W"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$P = \\frac{W}{t} = \\frac{mgh}{t} = \\frac{60 \\times 9.8 \\times 600}{30 \\times 60} = 196\\text{ W}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q26",
          "sourceTag": "JU A 18-10 SET D, তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "55kg ভরের এক ব্যক্তি 3 সেকেন্ড 3 meter উঁচু এবং সিড়ি বেয়ে উপরে উঠে। ব্যক্তির ক্ষমতা কত?",
          "options": [
            "539 Watt",
            "639 Watt",
            "739 Watt",
            "839 Watt"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$P = \\frac{W}{t} = \\frac{mgh}{t} = \\frac{55 \\times 9.8 \\times 3}{3} = 539\\text{ Watt}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q27",
          "sourceTag": "JU A 17-18 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "110 Ib ভরের এক ব্যক্তি দৌড়ে 5 সেকেন্ডে 10 ft উঁচু সিড়ি বেয়ে উপরে উঠে। লোকটির অশ্বক্ষমতা কত?",
          "options": [
            "0.6 HP",
            "0.8 HP",
            "0.4 HP",
            "0.3 HP"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$m = 110 \\times 0.4536 = 49.896\\text{ kg}$, $h = 10 \\times 0.3048 = 3.048\\text{ m}$, $t = 5\\text{ s}$।",
            "steps": [
              "$W = 49.896 \\times 9.8 \\times 3.048 \\approx 1489.13\\text{ J}$। $P = \\frac{1489.13}{5} \\approx 297.826\\text{ W} = \\frac{297.826}{745.7}\\text{ HP} \\approx 0.399\\text{ HP} \\approx 0.4\\text{ HP}$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q28",
          "sourceTag": "JU A 17-18 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "60 কেজি ভরের একজন লোক প্রতিটি 15 সে.মি. উঁচু 40 টি সিড়ি 20 সেকেন্ডে উঠতে পারে। লোকটির অশ্বক্ষমতা কত?",
          "options": [
            "0.236 H.P",
            "0.246 H.P",
            "0.256 H.P",
            "0.266 H.P"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "ক্ষমতা $P = \\frac{W}{t} = \\frac{mgh}{t} = \\frac{60 \\times 9.8 \\times (0.15 \\times 40)}{20} = 176.4\\text{ Js}^{-1} = \\frac{176.4}{746}\\text{ H.P} = 0.236\\text{ H.P}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q29",
          "sourceTag": "JU A 16-17 SET 7",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "ক্ষমতার মাত্রা-",
          "options": [
            "$\\left[ML^2T^{-2}\\right]$",
            "$\\left[ML^3T^{-2}\\right]$",
            "$\\left[ML^2T^{-3}\\right]$",
            "$\\left[ML^2T^{-1}\\right]$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "কাজ/শক্তি $= \\left[ML^2T^{-2}\\right]$, ক্ষমতা $= \\left[ML^2T^{-3}\\right]$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q30",
          "sourceTag": "DU A 09-10",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "প্রতি ঘন্টায় 5000 gallon পানি 36 ft উপরে তুলতে সর্বনিম্ন কত অশ্বক্ষমতার ইঞ্জিন লাগবে?",
          "options": [
            "0.5",
            "1",
            "1.5",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$m = 5000 \\times 3.78541178 = 18927.0589\\text{ kg}$, $h = 36 \\times 0.3048 = 10.9728\\text{ m}$।",
            "steps": [
              "$P = \\frac{mgh}{t} = \\frac{18927.0589 \\times 9.8 \\times 10.9728}{60 \\times 60} = 565.358\\text{ W} = \\frac{565.358}{746}\\text{ H.P} = 0.757\\text{ H.P}$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q31",
          "sourceTag": "RU H 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "কোন কুয়া থেকে 20m উপরে পানি তোলার জন্য 6 kW এর একটি পাম্প ব্যবহার করা হচ্ছে। পাম্পের দক্ষতা 88.2% হলে প্রতি মিনিটে কত লিটার পানি তোলা যাবে?",
          "options": [
            "1620L",
            "2016L",
            "1602L",
            "2061L"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "দক্ষতা $\\eta =$ (লভ্য কার্যকর শক্তি / প্রদত্ত কার্যকর শক্তি) $\\times 100\\%$।",
            "steps": [
              "$\\Rightarrow \\frac{mgh}{t} = 6 \\times 1000 \\times 0.882 \\Rightarrow m = \\frac{6 \\times 1000 \\times 0.882 \\times 60}{9.8 \\times 20} = 1620\\text{ kg} = 1620\\text{ L}$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q32",
          "sourceTag": "JU A 13-14 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "একটি পরিপূর্ণ কুয়ার গভীরতা 20m এবং ব্যাস 2m । একটি পাম্প 24 মিনিটে কুয়াটি পানিশূন্য করতে পারে। পাম্পটির অশ্বক্ষমতা কত?",
          "options": [
            "6.53 HP",
            "5.73 HP",
            "4.63 HP",
            "1.67 HP"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$m = \\rho V = 1000 \\times \\pi \\times 1^2 \\times 20$, $h = 20/2 = 10\\text{ m}$, $t = 24 \\times 60\\text{ s}$।",
            "steps": [
              "$P = \\frac{mgh}{t} \\therefore P = 5.73\\text{ HP}$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q33",
          "sourceTag": "RU H 12-13",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "ক্ষমতার মাত্রা সমীকরণ কোনটি?",
          "options": [
            "$ML^2T^{-3}$",
            "$ML^2T^{-2}$",
            "$MLT^{-3}$",
            "$ML^2T^2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "ক্ষমতার একক W এবং মাত্রা $\\text{ML}^2\\text{T}^{-3}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q34",
          "sourceTag": "RU F 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "একটি মোটর মিনিটে $5.5 \\times 10^5$ Kg পানি 100m উপরে তুলতে পারে, মোটরটির দক্ষতা 70% হলে এর ক্ষমতা কত?",
          "options": [
            "17202.85 HP",
            "1.720 HP",
            "1759 HP",
            "172 HP"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$P' = \\frac{W}{t} \\Rightarrow 0.7P = \\frac{mgh}{t} \\Rightarrow P = \\frac{5.5 \\times 10^5 \\times 9.8 \\times 100}{60 \\times 0.7 \\times 746} = 17202.85\\text{ HP}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q35",
          "sourceTag": "JU A 10-11 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "100m গভীর একটি কুয়া থেকে ইঞ্জিনের সাহায্যে প্রতি মিনিটে 1000kg পানি উঠানো হয়। যদি ইঞ্জিনটির ক্ষমতা 42% নষ্ট হয়, তাহলে এর অশ্বক্ষমতা-",
          "options": [
            "80.00HP",
            "7.3HP",
            "7.5HP",
            "37.7HP"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "কার্যকর ক্ষমতা $= (100 - 42)\\% = 58\\%$।",
            "steps": [
              "$P_{\\text{in}} = \\frac{P_{\\text{out}}}{\\eta} = \\frac{mgh}{t} \\times \\frac{100}{58} = \\frac{1000 \\times 9.8 \\times 100}{60} \\times \\frac{100}{58} = 28160.22\\text{ W} = 37.7\\text{ HP}$।"
            ]
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q36",
          "sourceTag": "JU A 10-11 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "1000kg ভর বিশিষ্ট একটি গাড়ি সমান্তরাল রাস্তায় $10\\text{ ms}^{-1}$ সমগতিতে চলা অবস্থায় বিপরীত দিকে 400N বল অনুভব করে। এ অবস্থায় গাড়িটির ইঞ্জিনের ক্ষমতা হল-",
          "options": [
            "4 kW",
            "4200 kW",
            "4500 kW",
            "400 W"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$P = FV = 400 \\times 10 = 4000\\text{ W} = 4\\text{ kW}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q37",
          "sourceTag": "DU A 03-04",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "পাম্পের সাহায্যে একটি ওভারহেড পানির ট্যাঙ্কে 100s সময়ে 1000 kg পানি উত্তোলন করা যায়। ট্যাংকে পানির গড় উচ্চতা 20 হলে পাম্পের ক্ষমতা কত kW।",
          "options": [
            "1.96",
            "2.96",
            "1.02",
            "1.01"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$P = \\frac{W}{t} = \\frac{mgh}{t} = \\frac{1000 \\times 9.8 \\times 20}{100} = 1.96\\text{ kW}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q38",
          "sourceTag": "DU A 02-03",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        },
        {
          "typeId": 10507,
          "prompt": "প্রতি সেকেন্ডে 10 লিটার পানি 10m উপরে তোলার জন্য অন্তত কত ক্ষমতার পাম্প দরকার?",
          "options": [
            "980 J",
            "98 J",
            "980 W",
            "98 W"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষমতা ও কর্মদক্ষতা",
            "whyThisValue": "$P = \\frac{mgh}{t} = \\frac{10 \\times 9.8 \\times 10}{1} = 980\\text{ W}$।",
            "steps": []
          },
          "signature": "fullmd:ch05-work-power-energy:t7:q39",
          "sourceTag": "DU A 00-01, NSTU B 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষমতা ও কর্মদক্ষতা"
        }
      ]
    }
  ]
};
