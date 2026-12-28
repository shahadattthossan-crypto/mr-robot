import type { FullBankChapterData } from '../../physics/fullBank/types';

export const FULL_BANK_M2_CH09_MOTION_IN_PLANE: FullBankChapterData = {
  "subject": "math",
  "paper": 2,
  "chapterNumber": 9,
  "chapterId": "math-p2-ch09-motion-in-plane",
  "chapterNameBn": "সমতলে বস্তুকণার গতি",
  "sourceKind": "full-md",
  "totalMcqCount": 84,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "math-p2-ch09-motion-in-plane:t1",
      "mappedTypeId": 40901,
      "title": "লব্ধি বেগ",
      "questions": [
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t1:q1",
          "typeId": 40901,
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি বেগ",
          "prompt": "$12 \\mathrm{~ms}^{-1}$ বেগের দুই পাশে $30^{\\circ}$ ও $60^{\\circ}$ কোণে ক্রিয়ারত অংশকদ্বয় কত $\\mathrm{ms}^{-1}$ ?",
          "options": [
            "$6 \\sqrt{3}, 6$",
            "$6,6 \\sqrt{2}$",
            "$24,24 \\sqrt{3}$",
            "$24 \\sqrt{2}, 24$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লব্ধি বেগ",
            "whyThisValue": "$6 \\sqrt{3}, 6$।",
            "steps": [
              "প্রদত্ত মানসমূহ: $v=12,\\mathrm{m,s^{-1}},\\qquad \\theta_1=30^\\circ,\\qquad \\theta_2=60^\\circ$ নির্ণেয়: অংশকদ্বয়ের মান? সূত্র: $v_1=v\\cos30^\\circ,\\qquad v_2=v\\cos60^\\circ$ সমাধান: $\\begin{aligned} v_1&=12\\cos30^\\circ\\\\ &=12\\times\\frac{\\sqrt{3}}{2}\\\\ &=6\\sqrt{3},\\mathrm{m,s^{-1}} \\end{aligned}$ $\\begin{aligned} v_2&=12\\cos60^\\circ\\\\ &=12\\times\\frac{1}{2}\\\\ &=6,\\mathrm{m,s^{-1}} \\end{aligned}$ অতএব সঠিক উত্তর: (ক) $6\\sqrt{3},6$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t1:q2",
          "typeId": 40901,
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি বেগ",
          "prompt": "একটি গাড়ি 8kmh-1 বেগে চলছে। গাড়ি থেকে 16kmh-1 বেগে একটি বস্তু কোন দিকে নিক্ষেপ করলে বস্তুটি গাড়ির বেগের সাথে সমকোণে চলবে?",
          "options": [
            "$90^0$ (মূল সাইটে প্লেইন টেক্সটে 900)",
            "$150^0$ (মূল সাইটে প্লেইন টেক্সটে 1500)",
            "$120^0$ (মূল সাইটে প্লেইন টেক্সটে 1200)",
            "$45^0$ (মূল সাইটে প্লেইন টেক্সটে 450)"
          ],
          "correctIndex": 2,
          "sourceTag": "SB 22, BUET 12-13, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "লব্ধি বেগ",
            "whyThisValue": "$120^0$ (মূল সাইটে প্লেইন টেক্সটে 1200)।",
            "steps": [
              "দেওয়া আছে, গাড়ির বেগ,u=8 km/h বস্তুর বেগ,v=16 km/h প্রশ্নমতে, গাড়িটির সাথে বস্তুটি সমকোণে অতিক্রম করে।তাহলে লব্ধি বেগ গাড়ির বেগের সাথে সমকোণে চলে। অর্থাৎ $\\theta =90°$ ধরি, বস্তটিকে $\\alpha$ কোণে নিক্ষেপ করে। আমরা জানি, $\\tan \\theta =\\frac{16 sin\\alpha}{8+16 cos\\alpha}$ $\\Rightarrow tan90°=\\frac{1}{0} = \\frac{16 sin\\alpha}{8+16cos\\alpha}$ $\\Rightarrow 8+16cos\\alpha=0$ $\\Rightarrow cos\\alpha=-\\frac{1}{2}$ $\\therefore \\alpha=120°$ Shortcut: বস্তুটি গাড়ির বেগের সাথে সমকোণে এবং বেগ একটি অপরটির 2 গুণ বলে $\\alpha=120^{\\circ}$ (শুদ্ধি নোট: অপশনসমূহে ডিগ্রি চিহ্ন OCR-এ 900, 1500, 1200, 450 রূপে এসেছে; প্রকৃত মান যথাক্রমে $90^\\circ, 150^\\circ, 120^\\circ, 45^\\circ$। মূল উত্তর (গ) $120^\\circ$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t1:q3",
          "typeId": 40901,
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি বেগ",
          "prompt": "12 m-1 বেগের দুই পার্শ্বে 30° ও 60° কোণে ক্রিয়ারত অংশকদ্বয় কত ms-1?",
          "options": [
            "$6 \\sqrt{3}, 6$",
            "$6,6 \\sqrt{2}$",
            "$24,24 \\sqrt{3}$",
            "$24 \\sqrt{2}, 24$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "explanation": {
            "formulaUsed": "লব্ধি বেগ",
            "whyThisValue": "$6 \\sqrt{3}, 6$।",
            "steps": [
              "অংশকদ্বয় $12 \\cos 30^{\\circ}$ ও $12 \\cos 60^{\\circ} = 12 \\times \\frac{\\sqrt{3}}{2}$ ও $12 \\times \\frac{1}{2} = 6\\sqrt{3}$ ও $6$ (মূল সাইটে \\text { অংশকদ্বয়} 12 \\cos 30^{\\circ} \\text { В } 12 \\cos 60^{\\circ}=12 \\times \\frac{\\sqrt{3}}{2} \\text { В } 12 \\times \\frac{1}{2} \\\\ =6 \\sqrt{3} \\otimes 6) (শুদ্ধি নোট: প্রশ্নে 12 m-1 মুদ্রণত্রুটি রয়েছে; সঠিক একক 12 ms-1 ($12,\\mathrm{m,s^{-1}}$)। মূল উত্তর (ক) $6\\sqrt{3}, 6$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t1:q4",
          "typeId": 40901,
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি বেগ",
          "prompt": "আনুভূমিক চলন্ত একটি ক্রিকেট বলকে তার বেগের সাথে সমকোণে ব্যাট দ্বারা 40 মি./সে. বেগে আঘাত করায় তা 50 মি./সে. বেগ প্রাপ্ত হয়।বলটির বেগ কত ছিল?",
          "options": [
            "30 মি./সে.",
            "40 মি./সে.",
            "45 মি./সে.",
            "50 মি./সে."
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 16-17",
          "explanation": {
            "formulaUsed": "লব্ধি বেগ",
            "whyThisValue": "30 মি./সে.।",
            "steps": [
              "ধরি, $x$ বেগের বলের বেগ $x\\text{ ms}^{-1}$ $50^2 = 40^2 + x^2 + 2 \\times 40 \\times x \\cos 90^{\\circ}$ $\\Rightarrow x^2 = 50^2 - 40^2 = (50+40)(50-40)$ $\\Rightarrow x^2 = 90 \\times 10 = 900 = 30^2$ $\\Rightarrow x = 30\\text{ ms}^{-1}$ $\\underline{\\text{Ans}}$",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "math-p2-ch09-motion-in-plane:t2",
      "mappedTypeId": 40902,
      "title": "নদী ও স্রোত সংক্রান্ত",
      "questions": [
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t2:q1",
          "typeId": 40902,
          "formulaIndex": 0,
          "formulaLabel": "নদী ও স্রোত সংক্রান্ত",
          "prompt": "এক ব্যক্তি নদীর স্রোতের সাথে সমকোণে যাত্রা করে অপর পাড়ে যাত্রাস্থানের বিপরীত বিন্দু হতে নদীর তীর বরাবর 250 m দূরত্বে পৌঁছে। সাঁতারুর বেগ স্রোতের বেগের দ্বিগুন হলে, নদীর প্রস্থ কত?",
          "options": [
            "300 m",
            "400 m",
            "500 m",
            "1000 m"
          ],
          "correctIndex": 2,
          "sourceTag": "KhU B 25-26",
          "explanation": {
            "formulaUsed": "নদী ও স্রোত সংক্রান্ত",
            "whyThisValue": "500 m।",
            "steps": [
              "নদীর প্রস্থ বরাবর বেগ এবং স্রোতের বেগ ব্যবহার করে নদীর প্রস্থ নির্ণয় করা হলো। ধরি, সাঁতারুর বেগ $v_s$ এবং স্রোতের বেগ $v_r$। প্রশ্নানুসারে, সাঁতারুর বেগ স্রোতের বেগের দ্বিগুণ, অর্থাৎ $v_s = 2v_r$। সাঁতারু স্রোতের সাথে সমকোণে যাত্রা শুরু করলেও স্রোতের কারণে সে নদীর তীর বরাবর $250 \\text{ m}$ দূরে পৌঁছেছে। এটি হলো তার আপেক্ষিক সরণ। নদীর প্রস্থ $d$ এবং তীর বরাবর সরণ $x = 250 \\text{ m}$। সাঁতারুর লব্ধি বেগ $v$ নদীর প্রস্থ বরাবর এবং তীর বরাবর বেগের উপাংশগুলোর ভেক্টরের সমষ্টি হবে। যেহেতু সাঁতারু স্রোতের সাথে সমকোণে যাত্রা শুরু করে, তার নদীর প্রস্থ বরাবর বেগ হবে $v_s$ এবং স্রোতের কারণে তার তীর বরাবর সরণ হবে $x$। এখানে সাঁতারুর বেগ, স্রোতের বেগ এবং লব্ধি বেগের সম্পর্ক একটি সমকোণী ত্রিভুজের মাধ্যমে প্রকাশ করা যেতে পারে। যদি সাঁতারু নদীর প্রস্থ বরাবর বেগ $v_w$ এবং স্রোতের বেগ $v_r$ হয়, তাহলে লব্ধি বেগ $v = \\sqrt{v_w^2 + v_r^2}$। কিন্তু এখানে, সাঁতারু স্রোতের সাথে সমকোণে যাত্রা করে, অর্থাৎ তার নিজস্ব বেগ নদীর প্রস্থের সাথে সমকোণে। সাঁতারুর বেগ $v_s$ (নদীর প্রস্থ বরাবর) এবং স্রোতের বেগ $v_r$ (নদীর তীর বরাবর)। লব্ধি বেগ $v_L$ এর দিক হবে $\\theta = \\arctan\\left(\\frac{v_r}{v_s}\\right)$। সাঁতারু যদি $t$ সময়ে নদী পার হয়, তবে নদীর প্রস্থ $d = v_s t$ এবং তীর বরাবর সরণ $x = v_r t$। আমাদের কাছে $x = 250 \\text{ m}$ এবং $v_s = 2v_r$ দেওয়া আছে। $x = v_r t \\implies 250 = v_r t \\quad (1)$ $d = v_s t \\implies d = (2v_r) t \\quad (2)$ এখন সমীকরণ (2) কে সমীকরণ (1) দ্বারা ভাগ করে পাই: $\\frac{d}{250} = \\frac{2v_r t}{v_r t}$\\frac{d}{250} = 2$d = 2 \\times 250$ $d = 500 \\text{ m}$ সুতরাং, নদীর প্রস্থ $500 \\text{ m}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t2:q2",
          "typeId": 40902,
          "formulaIndex": 0,
          "formulaLabel": "নদী ও স্রোত সংক্রান্ত",
          "prompt": "স্রোতের বেগের দ্বিগুণ বেগে লম্ব বরাবর রওনা দিলে নৌকা ঠিক বিপরীত বিন্দু হতে 3.5 km দূরে পৌঁছায়। নদীর প্রস্থ কত?",
          "options": [
            "10.5",
            "8",
            "7",
            "3.5"
          ],
          "correctIndex": 2,
          "sourceTag": "BUET 22-23",
          "explanation": {
            "formulaUsed": "নদী ও স্রোত সংক্রান্ত",
            "whyThisValue": "7।",
            "steps": [
              "এখানে, u= স্রোতের বেগ V= নৌকার বেগ পাড় বরাবর অতিক্রান্ত দূরত্ব=u + vcos$\\alpha$ $\\begin{array}{l}x=(u+v \\cos \\alpha) \\times \\frac{d}{v \\sin \\alpha}\\left[\\alpha=90^{\\circ}\\right] \\\\ 3.5=u \\times \\frac{d}{v} \\\\ 3.5=u\\times \\frac{d}{2 u} \\\\ \\therefore d=7 \\mathrm{~km} .\\end{array}$ (শুদ্ধি নোট: ব্যাখ্যার লাইন পাড় বরাবর অতিক্রান্ত দূরত্ব = u + v cos α-তে আসলে পাড় বরাবর লব্ধি বেগের উপাংশ বোঝানো হয়েছে; দূরত্ব $x = (u + v\\cos\\alpha)\\times t$। মূল উত্তর (গ) $7$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t2:q3",
          "typeId": 40902,
          "formulaIndex": 0,
          "formulaLabel": "নদী ও স্রোত সংক্রান্ত",
          "prompt": "একটি স্টিমার 12 km/hr বেগে চলতে পারে। স্টিমারটি কত কোণে চললে 6 km/hr বেগে প্রবাহিত নদীকে আড়াআড়িভাবে পার হতে পারবে?",
          "options": [
            "$120^{\\circ}$",
            "$90^{\\circ}$",
            "$130^{\\circ}$",
            "$45^{\\circ}$"
          ],
          "correctIndex": 0,
          "sourceTag": "FET 20-21",
          "explanation": {
            "formulaUsed": "নদী ও স্রোত সংক্রান্ত",
            "whyThisValue": "$120^{\\circ}$।",
            "steps": [
              "কোণ, $\\alpha=\\cos ^{-1}\\left(-\\frac{\\text{স্রোতের বেগ}}{\\text{স্টিমারের বেগ}}\\right)=\\cos ^{-1}\\left(-\\frac{6}{12}\\right)=120^{\\circ}$",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "math-p2-ch09-motion-in-plane:t3",
      "mappedTypeId": 40903,
      "title": "আপেক্ষিক বেগ সংক্রান্ত ও বৃষ্টি ছাতা",
      "questions": [
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t3:q1",
          "typeId": 40903,
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক বেগ সংক্রান্ত ও বৃষ্টি ছাতা",
          "prompt": "B এর সাপেক্ষে A কণার আপেক্ষিক বেগের সঠিক সূত্র কোনটি?",
          "options": [
            "$\\vec{V_{R}} = \\vec{V_{A}} - \\vec{V_{B}}$",
            "$\\vec{V_{R}} = \\vec{V_{A}} + \\vec{V_{B}}$",
            "$\\vec{V_{R}} = \\vec{V_{A}} \\times \\vec{V_{B}}$",
            "$\\vec{V_{R}} = \\vec{V_{B}} - \\vec{V_{A}}$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 21-22 (SET 2)",
          "explanation": {
            "formulaUsed": "আপেক্ষিক বেগ সংক্রান্ত ও বৃষ্টি ছাতা",
            "whyThisValue": "$\\vec{V_{R}} = \\vec{V_{A}} - \\vec{V_{B}}$।",
            "steps": [
              "B এর সাপেক্ষে A কণার আপেক্ষিক বেগ, $\\vec{V_{R}} = \\vec{V_{A}} - \\vec{V_{B}}$ এখানে যার সাপেক্ষে ভেক্টর নিবো সেই ভেক্টর বিয়োগ আকারে থাকবে।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t3:q2",
          "typeId": 40903,
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক বেগ সংক্রান্ত ও বৃষ্টি ছাতা",
          "prompt": "একজন সাইকেল আরোহী সমতল রাস্তার ওপর দিয়ে কত মিটার/সেকেন্ড বেগে চললে অনুভূমিকের সাথে 30° কোণে 5 m/s বেগে পড়ন্ত বৃষ্টির ফোঁটা তার গায়ে খাড়াভাবে পড়বে?",
          "options": [
            "2.5",
            "$\\frac{5}{\\sqrt{3}}$",
            "$\\frac{5}{2}\\sqrt{3}$",
            "$6 \\sqrt{3}$"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 13-14, অসীম স্যার",
          "explanation": {
            "formulaUsed": "আপেক্ষিক বেগ সংক্রান্ত ও বৃষ্টি ছাতা",
            "whyThisValue": "$\\frac{5}{2}\\sqrt{3}$।",
            "steps": [
              "$\\begin{aligned} & \\alpha=180 ^\\circ - 30 ^\\circ = 150 ^\\circ \\\\ \\therefore & \\tan 90^{\\circ}=\\frac{5 \\sin 150}{u+5 \\cos 150^{\\circ}}=\\frac{1}{0} \\\\ \\Rightarrow & u+5 \\cos 150^{\\circ}=\\frac{1}{0} \\\\ \\Rightarrow & u=-5 \\cos 150^{\\circ} \\\\ \\Rightarrow & u=\\frac{5 \\sqrt{3}}{2} { ms^{-1} }\\end{aligned}$",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "math-p2-ch09-motion-in-plane:t4",
      "mappedTypeId": 40904,
      "title": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
      "questions": [
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q1",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "একটি ট্রেন অচল অবস্থা হতে 5 m/sec² ত্বরণে চলতে শুরু করার পর ঘন্টায় 72 km বেগ প্রাপ্ত হতে কত সময় লাগবে?",
          "options": [
            "2 sec",
            "3 sec",
            "4 sec",
            "5 sec"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 25-26",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "4 sec।",
            "steps": [
              "প্রদত্ত তথ্য: প্রাথমিক বেগ, $u = 0$ m/s (অচল অবস্থা থেকে শুরু) ত্বরণ, $a = 5$ m/s² শেষ বেগ, $v = 72$ km/h প্রথমে শেষ বেগকে km/h থেকে m/s এ রূপান্তর করতে হবে: $v = 72 \\text{ km/h} = 72 \\times \\frac{1000 \\text{ m}}{3600 \\text{ s}} = 72 \\times \\frac{5}{18} \\text{ m/s} = 4 \\times 5 \\text{ m/s} = 20 \\text{ m/s}$ এখন, গতির প্রথম সূত্র ব্যবহার করে প্রয়োজনীয় সময় $t$ নির্ণয় করা যায়: $v = u + at$ মান বসিয়ে পাই: $20 = 0 + 5 \\times t$20 = 5t$t = \\frac{20}{5}$ $t = 4 \\text{ sec}$ সুতরাং, ট্রেনটির 72 km/h বেগ প্রাপ্ত হতে 4 সেকেন্ড সময় লাগবে।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q2",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "একটি বস্তু স্থির অবস্থা হতে যাত্রা শুরু করে 5 ft/sec² সমত্বরণে চলতে থাকলে 5 সেকেন্ড পরে বস্তুর বেগ হবে-",
          "options": [
            "5 ft/sec",
            "10 ft/sec",
            "15 ft/sec",
            "25 ft/sec"
          ],
          "correctIndex": 3,
          "sourceTag": "GST A 24-25",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "25 ft/sec।",
            "steps": [
              "দেওয়া আছে, আদিবেগ, $u = 0$ ft/sec ত্বরণ, $a = 5$ ft/sec² সময়, $t = 5$ sec আমরা জানি, $v = u + at$v = 0 + (5 \\times 5)$v = 25$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q3",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "একটি বস্তুকণা 35 সে.মি. ব্যাসার্ধবিশিষ্ট বৃত্তের পরিধি বরাবর 10 সেকেন্ডে ব্যাসের একপ্রান্ত থেকে অপর প্রান্তে পৌঁছালে, তার গড়বেগ কত সে.মি.?",
          "options": [
            "3.5",
            "7",
            "11",
            "109"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU A 17-18",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "7।",
            "steps": [
              "ব্যাসার্ধ 35 cm হলে, বৃত্তের ব্যাস হবে $2 \\times 35 = 70$ cm। বস্তুটি ব্যাসের একপ্রান্ত থেকে অপর প্রান্তে 10 সেকেন্ডে পৌঁছায়। এর মানে হলো, সরণ $70$ cm। সুতরাং, গড়বেগ = $\\frac{\\text{মোট সরণ}}{\\text{মোট সময়}} = \\frac{70}{10} = 7$ cm/s।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q4",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "একখণ্ড পাথর ভূমি থেকে u বেগে খাড়া উপরে নিক্ষেপ করলে সর্বোচ্চ উচ্চতা হবে-",
          "options": [
            "$\\frac{u^2}{2g}$",
            "$\\frac{u^2}{g}$",
            "$\\frac{u}{2g}$",
            "$\\frac{2u}{g}$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 24-25 [Set : 4]",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "$\\frac{u^2}{2g}$।",
            "steps": [
              "সর্বোচ্চ উচ্চতায় পৌঁছানোর জন্য বস্তুর শেষ বেগ (v) শূন্য হয়। আমরা গতির সূত্র ব্যবহার করে পাই, $v^2 = u^2 - 2gh$ এখানে, v = 0 (সর্বোচ্চ উচ্চতায়), u = আদি বেগ, g = অভিকর্ষজ ত্বরণ, h = সর্বোচ্চ উচ্চতা। তাহলে, $0^2 = u^2 - 2gh$0 = u^2 - 2gh$2gh = u^2$ $h = \\frac{u^2}{2g}$ তাই, একখণ্ড পাথর ভূমি থেকে u বেগে খাড়া উপরে নিক্ষেপ করলে সর্বোচ্চ উচ্চতা হবে $h = \\frac{u^2}{2g}$। (শুদ্ধি নোট: টাইপ-নোট: এটি উলম্ব গতি সংক্রান্ত (Type 7) প্রশ্ন; Chorcha-র মূল শ্রেণিবিন্যাস অনুযায়ী এখানেই রাখা হলো। মূল উত্তর (ক) $\\frac{u^2}{2g}$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q5",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "15 kg ভরের একটি গোলা 6.56 ft দীর্ঘ একটি কামানের নলের মুখ থেকে 4 m/s বেগে নির্গত হয়। গোলাটির উপর প্রযুক্ত বলের মান কত?",
          "options": [
            "60 N",
            "90 N",
            "120 N",
            "60kg - wt"
          ],
          "correctIndex": 0,
          "sourceTag": "KhU A 17-18",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "60 N।",
            "steps": [
              "$F=mf$ আবার, $f=\\frac{v^2}{2s}=\\frac{16}{2 \\times 1.99}=4.001\\text{ ms}^{-2}$ $\\therefore F=mf=15 \\times 4.001=60.015\\text{ N} \\approx 60\\text{ N}$ (শুদ্ধি নোট: একক রূপান্তর: $6.56\\text{ ft} = 6.56 \\times 0.3048\\text{ m} \\approx 1.9995\\text{ m} \\approx 2.00\\text{ m}$, ফলে $a \\approx 4.001\\text{ m/s}^2$ এবং $F \\approx 60.02\\text{ N} \\approx 60\\text{ N}$। মূল ব্যাখ্যায় 1.99 বসিয়ে লিখলে 16 / (2 × 1.99) ≈ 4.020 m/s^2 হতো; প্রকৃত মান 1.9995 m ব্যবহার করলেই 4.001 m/s^2 পাওয়া যায়।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q6",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "36 kg ভরের একটি স্থির বস্তুর উপর কী পরিমাণ বল প্রয়োগ করলে এক মিনিটে এর বেগ ঘণ্টায় 15 km এ বৃদ্ধি পাবে?",
          "options": [
            "1.5 N",
            "2.5 N",
            "3.6 N",
            "4.5 N"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU A 17-18",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "2.5 N।",
            "steps": [
              "$\\begin{array}{l} \\text{ ত্বরণ, } \\mathrm{f}=\\frac{15 \\times 1000}{60 \\times 60 \\times 60} \\mathrm{~ms}^{-2} \\\\ \\therefore \\text{ প্রযুক্ত বল, } \\mathrm{P}=\\mathrm{mf}=36 \\times \\frac{15 \\times 1000}{60 \\times 60 \\times 60} \\mathrm{~N}=2.5 \\mathrm{~N}\\end{array}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q7",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "একটি গাড়ি স্থিরাবস্থা হতে সমত্বরণ-এ চলা শুরু করে 5 সেকেন্ডে 75 m/s গতিবেগ প্রাপ্ত হল।গাড়িটির ত্বরণ কত?",
          "options": [
            "15 m/s^2",
            "7 m/s^2",
            "18 m/s^2",
            "12 m/s^2"
          ],
          "correctIndex": 0,
          "sourceTag": "JnU A 15-16",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "15 m/s^2।",
            "steps": [
              "v=শেষবেগ u=আদিবেগ $v=u+f t \\Rightarrow 75=0+f \\times 5 \\Rightarrow f=15 \\mathrm{~ms}^{-2}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q8",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "1 টি বস্তুকে $98ms^{-1}$ বেগে খাড়া উপরের দিকে নিক্ষেপ করলে তা সর্বোচ্চ কত উচ্চতায় উঠবে?",
          "options": [
            "260m",
            "590m",
            "290m",
            "490m"
          ],
          "correctIndex": 3,
          "sourceTag": "BUP FST 19 20",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "490m।",
            "steps": [
              "$v^2 = u^2 - 2gh$\\Rightarrow 0 = (98)^2 - 2 \\times 9.8 \\times h$\\Rightarrow 2 \\times 9.8h = (98)^2$\\Rightarrow h = \\frac{(98)^2}{2 \\times 9.8}$= 490m$ (শুদ্ধি নোট: টাইপ-নোট: এটি উলম্ব গতি সংক্রান্ত (Type 7) প্রশ্ন; Chorcha-র মূল শ্রেণিবিন্যাস অনুযায়ী এখানেই রাখা হলো। মূল উত্তর (ঘ) $490\\text{ m}$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q9",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "একটি রেলগাড়ী A হতে B পর্যন্ত $\\frac{1}{2}$ কি.মি. পথ 50 সেকেন্ডে এবং B হতে C পর্যন্ত $\\frac{3}{4}$ কি.মি. পথ একই সময়ে অতিক্রম করে। ত্বরণ সুষম হলে, A ও C বিন্দুতে গাড়ীর গতিবেগ কত কি.মি./ঘ?",
          "options": [
            "27 ও 60",
            "30 ও 63",
            "27 ও 63",
            "None"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "27 ও 63।",
            "steps": [
              "মনে করি, A, B, C বিন্দুতে রেলগাড়িটির বেগ যথাক্রমে $u_1, u_2, u_3$ কিলোমিটার/ঘন্টা $50s = \\frac{50}{60×60} = \\frac{1}{72} h$ AB দূরত্বের ক্ষেত্রে, 1/72 ঘন্টায় ½ কিলোমিটার পথ অতিক্রম করে $\\therefore \\frac{u_1+u_2}{2}=\\frac{\\frac{1}{2}}{\\frac{1}{72}}$ $\\text{ বা, }\\mathrm{}{1} u{1}+u_{2}=72 \\cdots \\cdots (i)$ BC দূরত্বের ক্ষেত্রে, 1/72 ঘণ্টায় ¾ কিলোমিটার পথ অতিক্রম করে $\\begin{array}{l} \\frac{u_2+u_{3}}{2}-\\frac{\\frac{3}{4}}{\\frac{1}{72}} \\\\ \\text{ বা, } u_{2}+u_{3}=108 \\ldots \\ldots \\text { (iii) } \\end{array}$ AC দূরত্বের ক্ষেত্রে $\\frac{u_{1}+u_{3}}{2}=\\frac{\\frac{1}{2}+\\frac{3}{4}}{\\frac{1}{72}+\\frac{1}{72}}$ $\\begin{array}{l} \\text{ বা, } \\frac{u_{1}+u_{3}}{2}=\\frac{5}{4} \\times 16 \\\\ \\text{ বা, } u_{1}+u_{3}=90 \\cdots \\cdots (iii)\\end{array}$ $\\begin{array}{l} \\text { (i) }+ \\text { (ii) }+ \\text { (iii) } \\Rightarrow \\\\ 2\\left(u_{1}+u_{2}+u_{1}\\right)=72+108+90 \\\\ \\text{ বা, } 2\\left(u_{1}+u_{2}+u_{3}\\right)=270 \\\\ \\text{ বা, } u_{1}+u_{2}+u_{3}=135 \\cdots \\cdots (iv) \\\\ \\text { (iv) }- \\text { (ii) } \\Rightarrow \\\\ u_{1}+u_{2}+u_{3}-u_{2}-u_{3}=135-108 \\\\ \\text{ বা, } u_{1}=27 \\\\ (n)-(i) \\Rightarrow \\\\ u_{1}+u_{2}+u_{3}-u_{1}-u_{2}=135-72 \\\\ \\text{ বা, } u_{3}=63 \\end{array}$ A বিন্দুতে গাড়ির বেগ 27 কিলোমিটার/ঘন্টা এবং বিন্দুতে গাড়ির বেগ 63 কিলোমিটার/ঘন্টা। (শুদ্ধি নোট: ব্যাখ্যায় দুটি মুদ্রণত্রুটি রয়েছে: (১) BC অংশের সমীকরণটিকে (iii) লেখা হয়েছে, যা (ii) হওয়া উচিত; (২) AC অংশে $\\frac{5}{4}\\times 16$-এর স্থলে সঠিক মান হবে $\\frac{5}{4}\\times 36 = 45$, ফলে $u_1+u_3 = 90$। চূড়ান্ত উত্তর (গ) $27$ ও $63$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q10",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "একটি চলন্ত ট্রেনকে ব্রেক করে 10 সেকেন্ডে থামিয়ে দেওয়া হলো ট্রেনটির গড় মন্দন $70\\ ms^{-2}$ হলে এর গতিবেগ কত ছিল?",
          "options": [
            "$1000ms^{-1}$",
            "$800ms^{-1}$",
            "$700ms^{-1}$",
            "$500ms^{-1}$"
          ],
          "correctIndex": 2,
          "sourceTag": "NGDC 24, DU A 18-19",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "$700ms^{-1}$।",
            "steps": [
              "$v=u-at\\Rightarrow0=u-at\\ \\Rightarrow u=70\\times10=700ms^{-1}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q11",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "স্থির অবস্থা থেকে যাত্রা করে একটি কণা 3sec এ 18m অতিক্রম করলে চতুর্থ সেকেন্ডে যত পথ অতিক্রম করবে-",
          "options": [
            "12m",
            "14m",
            "16m",
            "20m"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 19-20 SET-C",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "14m।",
            "steps": [
              "দেওয়া আছে, আদিবেগ, u=0 m/s সরণ, s=18 m সময়, t=3 আমরা জানি, $s = ut + \\frac{1}{2}at^2$ বা, $18 = \\frac{1}{2} \\times a \\times 3^2$ বা, $a = \\frac{2 \\times 18}{9}$ $\\therefore a = 4$ আবার, $S_{th} = u + \\frac{1}{2} \\times a \\times (2t - 1)$S_4 = 0 + \\frac{1}{2} \\times 4 \\times (2 \\times 4 - 1)$= 2 \\times (8 - 1)$= 2 \\times 7$= 14\\text{ m}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q12",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "একটি কণা স্থিরাবস্থা হতে যাত্রা করে সমত্বরণে চলে ৪র্থ সেকেন্ডে 14 m দূরত্ব অতিক্রম করে। ৮ম সেকেন্ডে এ কণাটি কত দূরত্ব অতিক্রম করবে?",
          "options": [
            "30 m",
            "32 m",
            "35 m",
            "40 m"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 22-23 SET-P",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "30 m।",
            "steps": [
              "একটি কণা স্থিরাবস্থা থেকে যাত্রা শুরু করে সমত্বরণে চলে। যেহেতু কণাটি স্থিরাবস্থা থেকে যাত্রা শুরু করেছে, এর আদি বেগ $u = 0 , \\text{m/s}$। আমরা জানি, $t$-তম সেকেন্ডে অতিক্রান্ত দূরত্বের সূত্র হলো: $s_t = u + \\frac{1}{2}a(2t - 1)$ যেখানে $a$ হলো ত্বরণ। চতুর্থ সেকেন্ডে অতিক্রান্ত দূরত্ব $s_4 = 14 , \\text{m}$। এখন, চতুর্থ সেকেন্ডের জন্য $t = 4$ বসিয়ে পাই: $14 = 0 + \\frac{1}{2}a(2 \\times 4 - 1)$ $14 = \\frac{1}{2}a(8 - 1)$ $14 = \\frac{1}{2}a(7)$ $14 \\times 2 = 7a$ $28 = 7a$ $a = \\frac{28}{7}$ $a = 4 , \\text{m/s}^2$ সুতরাং, ত্বরণ $a = 4 , \\text{m/s}^2$। এখন আমরা ৮ম সেকেন্ডে অতিক্রান্ত দূরত্ব নির্ণয় করব। ৮ম সেকেন্ডের জন্য $t = 8$ এবং $u = 0$, $a = 4 , \\text{m/s}^2$ বসিয়ে পাই: $s_8 = u + \\frac{1}{2}a(2t - 1)$ $s_8 = 0 + \\frac{1}{2}(4)(2 \\times 8 - 1)$ $s_8 = 2(16 - 1)$ $s_8 = 2(15)$ $s_8 = 30 , \\text{m}$ সুতরাং, ৮ম সেকেন্ডে কণাটি $30 , \\text{m}$ দূরত্ব অতিক্রম করবে।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q13",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "স্থির অবস্থা থেকে একটি গাড়ি $4\\ ms^{-2}$ সমত্বরনে চলছে। 10s সেকেন্ড পর গাড়িটি কত দূরত্ব অতিক্রম করবে?",
          "options": [
            "100 m",
            "200 m",
            "300 m",
            "400 m"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 20-21 SET A",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "200 m।",
            "steps": [
              "$S=v_{0} t+\\frac{1}{2} a t^{2}=0+\\frac{1}{2} \\times 4 \\times(10)^{2}=200 m$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q14",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "একটি শূন্য কূপের মধ্যে একখন্ড পাথরের টুকরা ছেড়ে দেয়ার পর তা 19.6 মি./সে. বেগে কূপের তলদেশে পতিত হয়। কূপের গভীরতা কত মিটার?",
          "options": [
            "9.8",
            "32.0",
            "16.5",
            "19.6"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 17-18",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "19.6।",
            "steps": [
              "দেওয়া আছে, আদিবেগ, u = 0 m/s [কারণ পড়ন্ত বস্তুর আদিবেগ ০ হয়] শেষবেগ, v = 19.6 m/s অভিকর্ষজ ত্বরণ, g = 9.8 m/s² আমরা জানি, $v² = u² + 2gh$ বা, $(19.6)² = 0² + 2 \\times 9.8 \\times h$ বা, $(2 \\times 9.8)² = 2 \\times 9.8 \\times h$ বা, $h = 2 \\times 9.8$ সুতরাং $h = 19.6\\text{ m}$ (শুদ্ধি নোট: টাইপ-নোট: এটি উলম্ব গতি / পড়ন্ত বস্তু সংক্রান্ত (Type 7) প্রশ্ন; Chorcha-র মূল শ্রেণিবিন্যাস অনুযায়ী এখানেই রাখা হলো। মূল উত্তর (ঘ) $19.6$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q15",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "একটি 13N ওজনের ও একটি 12N ওজনের দুইটি বস্তু একটি ভরবিহীন দড়ির দ্বারা ঘর্ষণ বিহীন কপিকলের উপর ঝুলন্ত। 13 N ওজনের বস্তুর নিম্নমুখী ত্বরণ মুক্তভাবে পড়ন্ত বস্তুর ত্বরণের যতগুণ তা হলো-",
          "options": [
            "1/12",
            "1/13",
            "1/25",
            "13/25"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 14-15",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "1/25।",
            "steps": [
              "$f=\\frac{m_1-m_2}{m_1+m_2}g$ $\\Rightarrow f=\\left(\\frac{\\frac{13}{9.8}-\\frac{12}{9.8}}{\\frac{13}{9.8}+\\frac{12}{9.8}}\\right)g\\Rightarrow f=\\frac{1}{25}g$ ms^-2 আবার, মুক্তভাবে পড়ন্ত বস্তুর ত্বরণ $=g$ ms^-2 এখন, $\\frac{\\text{13 N ওজনের বস্তুর নিম্নমুখী ত্বরণ}}{\\text{মুক্তভাবে পড়ন্ত বস্তুর ত্বরণ}}=\\frac{\\frac{1}{25}g}{g}=\\frac{1}{25}$ $\\therefore$ 13 N ওজনের বস্তুর নিম্নমুখী ত্বরণ $=\\frac{1}{25}$ মুক্তভাবে পড়ন্ত বস্তুর ত্বরণ",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q16",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "একটি বস্তুর গতি ত্রিমাত্রিক, এর ত্বরণ হবে-",
          "options": [
            "এক মাত্রিক",
            "দ্বিমাত্রিক",
            "ত্রিমাত্রিক",
            "যে কোনটিই হতে পারে"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 19-20 SET-C",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "যে কোনটিই হতে পারে।",
            "steps": [
              "বস্তুর উপর প্রযুক্ত বলের উপর নির্ভর করে এর ত্বরণ যা এক, দুই বা তিন- যে কোন মাত্রারই হতে পারে।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q17",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "একটি গতিশীল বস্তুর সরণের সমীকরণ $x=(4t^2+3t)m$। 3s পরে বস্তুটির বেগ-",
          "options": [
            "$39.02ms^{-1}$",
            "$20ms^{-1}$",
            "$15ms^{-1}$",
            "$27ms^{-1}$"
          ],
          "correctIndex": 3,
          "sourceTag": "IU D 18-19",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "$27ms^{-1}$।",
            "steps": [
              "$x = (4t^2 + 3t)$ এখানে, $x$ বস্তুর সরণ, $t$ সময়, আবার $4t^2 + 3t$ হলো $x$ এর প্রতিনিটি সময়ের মানের ফাংশন। তাহলে, বস্তুর বেগ $v$ হলো সরণের সমীকরণের প্রথম ডিরিভেটিভ, অর্থাৎ: $v = \\frac{dx}{dt}$v = \\frac{d}{dt} (4t^2 + 3t)$v = 8t + 3$ তাহলে বস্তুর বেগ $v$ হলো $8t + 3$ m/s। তোমার প্রশ্নে বলা আছে 3 সেকেন্ড পরে বস্তুর বেগ কত। তাহলে $t = 3$ সেকেন্ড পরের বেগ হবে: $v(3) = 8 \\times 3 + 3$v(3) = 24 + 3$v(3) = 27 , \\text{m/s}$ তাহলে, 3 সেকেন্ড পরে বস্তুর বেগ 27 m/s হবে।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q18",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "একটি বাঘ 20 মিটার দূরে একটি হরিণকে দেখতে পেয়ে স্থির অবস্থা হতে 3 মিটার/বর্গসেকেন্ড ত্বরণে হরিণটিকে তাড়া করল। হরিণটি 13 মিটার/সেকেন্ড সমবেগে পালাতে থাকলে কত সেকেন্ড পর বাঘটি হরিণটিকে ধরতে পারবে?",
          "options": [
            "5",
            "10",
            "15",
            "20"
          ],
          "correctIndex": 1,
          "sourceTag": "CUET 15-16",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "10।",
            "steps": [
              "মনে করি, A বিন্দুতে একটি বাঘ স্থিরাবস্থায় আছে। এ থেকে 20 মিটার দূরে B বিন্দুতে একটি হরিণকে দেখতে পেয়ে বাঘটি দৌড় শুরু করলো এবং t সময়ে C বিন্দুতে হরিণটিকে ধরে ফেললো। যেখানে, AB = 20 মিটার, f=3 মি./সে$^2$, BC =x মিটার। $\\therefore$ AC=AB+BC =(20+x) মিটার হরিণটির ক্ষেত্রে, $\\mathrm{BC}=\\mathrm{x}=13 \\mathrm{t}[\\because s=v t]$ এবং বাঘের ক্ষেত্রে, AC=$\\frac{1}{2} \\mathrm{ft}^{2}$। $[\\because$ স্থিরাবস্থায় $~~s=v t]$ বা, $\\mathrm{AB}+\\mathrm{BC}=\\frac{1}{2} \\mathrm{ft}^{2}$ বা, $20+\\mathrm{x}=\\frac{1}{2} \\mathrm{ft}^{2}$ বা, $20+13 \\mathrm{t}=\\frac{1}{2} \\times 3 \\times \\mathrm{t}^{2}$ বা, $20+13 \\mathrm{t}=\\frac{3 \\mathrm{t}^{2}}{2}$ বা, $3 \\mathrm{t}^{2}-26 \\mathrm{t}-40=0$ বা, $(\\mathrm{t}-10)(3 \\mathrm{t}+4)=0$ $\\therefore t-10=0 \\quad$ আবার, $3 t+4=0$\\therefore \\mathrm{t}=10$~~~~~~~~~~\\therefore \\mathrm{t}=-\\frac{4}{3}$ কিন্তু $t$ এর মান ঋণাত্মক হতে পারে না। $\\therefore t=10$ সেকেন্ড $\\therefore$ : বাঘের অতিক্রান্ত দূরত্ব $\\mathrm{AC}=\\frac{3 \\mathrm{t}^{2}}{2}=\\frac{3 \\times 10^{2}}{2}=\\frac{3 \\times 100}{2}=150$ মিটার সুতরাং বাঘটি বাঘের আদি অবস্থান থেকে 150 মিটার দূরে 10 সেকেন্ডে হরিণটিকে ধরবে। (শুদ্ধি নোট: ব্যাখ্যায় বাঘের ক্ষেত্রে স্থিরাবস্থায় s=vt মুদ্রণত্রুটি রয়েছে; সমত্বরণে স্থিরাবস্থা হতে সঠিক সূত্র $s = \\frac{1}{2}ft^2$। চূড়ান্ত গণনা ও উত্তর (খ) $10$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q19",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "গতি প্রধানত -",
          "options": [
            "7 প্রকার",
            "2 প্রকার",
            "5 প্রকার",
            "10 প্রকার"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 17-18 SET 1",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "2 প্রকার।",
            "steps": [
              "2 প্রকার = রৈখিক ও ঘূর্ণন।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q20",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "একটি ট্রেন স্থির অবস্থা হতে 4 ft/sec² ত্বরনে চলা শুরু করার পর ঘন্টায় 30 মাইল বেগে যেতে তার কত সেকেন্ড লাগবে?",
          "options": [
            "8",
            "9",
            "10",
            "11"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 16-17 SET 3, অসীম স্যার",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "11।",
            "steps": [
              "এখানে v=শেষবেগ u=আদিবেগ a=ত্বরণ v $=30 \\mathrm{mile} / \\mathrm{h}=\\frac{30 \\times 1760 \\times 3}{3600}=44 \\mathrm{ft} / \\mathrm{s}$ $\\therefore v=u+a t \\Rightarrow 44=0+4 t \\Rightarrow t=11$ (শুদ্ধি নোট: একক রূপান্তর যাচাই: $1\\text{ mile} = 1760\\text{ yard} = 1760\\times 3\\text{ ft} = 5280\\text{ ft}$, ফলে $30\\text{ mph} = 44\\text{ ft/s}$ এবং $t = 11\\text{ s}$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q21",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "একটি ট্রেন একটি স্টেশন থেকে ছেড়ে 4 মিনিট পর 2 কি.মি. দূরে অপর একটি স্টেশনে থামে। ট্রেনটি তার গতিপথের প্রথমাংশ x সমত্বরণে এবং দ্বিতীয়াংশ y সমমন্দনে চললে নিচের কোনটি সঠিক?",
          "options": [
            "x + y = 4",
            "1/x+1/y=4",
            "x + y = 1/4",
            "1/x+1/y =1/4"
          ],
          "correctIndex": 1,
          "sourceTag": "RU H 16-17",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "1/x+1/y=4।",
            "steps": [
              "মনে করি, ট্রেনটি A স্টেশন থেকে x সমত্বরণে $t_1$ মিনিটে $s_1$ কি.মি. অতিক্রম করে B তে v বেগ প্রাপ্ত হয়। অতঃপর B হতে v আদিবেগে y সমমন্দনে $t_2$ মিনিটে $s_2$ কি.মি. অতিক্রম করে C স্টেশনে থামে। প্রশ্নমতে, $s_1+s_2=2$, $t_1+t_2=4$ AB অংশে: $v=0+xt_1$ বা, $t_1=\\frac{v}{x}$ ...(1) $s_1=\\frac{0+v}{2}\\times t_1$ ...(2) BC অংশে: $0=v-yt_2$ বা, $t_2=\\frac{v}{y}$ ...(3) $s_2=\\frac{v+0}{2}\\times t_2$ ...(4) (2)+(4): $s_1+s_2=\\frac{v}{2}(t_1+t_2)$ বা, $2=\\frac{v}{2}\\times 4$ বা, $v=1$ (1)+(3): $t_1+t_2=v\\left(\\frac{1}{x}+\\frac{1}{y}\\right)$ বা, $4=1\\times\\left(\\frac{1}{x}+\\frac{1}{y}\\right)$ $\\therefore \\frac{1}{x}+\\frac{1}{y}=4$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q22",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "$s=4t^3+2t^2+6t$ সূত্রানুসারে একটি বস্তু সরলরেখায় গতিশীল আছে। 2 sec পর বস্তুটির বেগ হবে—",
          "options": [
            "24 একক",
            "62 একক",
            "50 একক",
            "60 একক"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 12-13 SET 1",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "62 একক।",
            "steps": [
              "$s = 4t^3 + 2t^2 + 6t$v = \\frac{ds}{dt} = \\frac{d}{dt} (4t^3 + 2t^2 + 6t)$= 4 \\cdot 3t^2 + 2 \\cdot 2t + 6$\\left[ \\frac{d}{dx} (x^n) = nx^{n-1} \\right]$= 12t^2 + 4t + 6$ $\\therefore 2s$ পর, $v = 12 \\cdot 2^2 + 4 \\cdot 2 + 6$= 12 \\cdot 4 + 8 + 6$= 48 + 8 + 6$= 56 + 6$= 62.$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q23",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "একটি বস্তু স্থিরাবস্থা হতে $4\\ m/s^2$ সমত্বরণে যাত্রা শুরু করল। 6s পর বস্তুটির গড় বেগ হবে-",
          "options": [
            "12 m/s",
            "4 m/s",
            "24 m/s",
            "10 m/s"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 11-12 SET 4",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "12 m/s।",
            "steps": [
              "গতির সমীকরণ, v =u + at $\\Rightarrow \\mathrm{v}=0+4 \\times 6=24 \\mathrm{~ms}^{-1}$ গড়বেগ $=\\frac{u+v}{2}=\\frac{0+24}{2}=12 \\mathrm{~ms}^{-1}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t4:q24",
          "typeId": 40904,
          "formulaIndex": 0,
          "formulaLabel": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
          "prompt": "একটি বস্তুকে 196 m/s বেগে খাড়া উপরের দিকে নিক্ষেপ করা হলাে। 20 sec পরে বস্তুটির বেগ হবে- $\\left[g = 9 . 8 \\ m / s^{2}\\right]$",
          "options": [
            "50 m/s",
            "60 m/s",
            "0 m/s",
            "10 m/s"
          ],
          "correctIndex": 2,
          "sourceTag": "KUET 06-07, DU A 04-05",
          "explanation": {
            "formulaUsed": "গতির সূত্রাবলীর ব্যবহার সংক্রান্ত",
            "whyThisValue": "0 m/s।",
            "steps": [
              "দেওয়া আছে, আদিবেগ, u=196 m/s সময়, t=20 s অভিকর্ষজ ত্বরণ, g=9.8 m/s শেষবেগ, v=? আমরা জানি, v=u -gt =196-(9.8×20) =196-196 =0 m/s (শুদ্ধি নোট: টাইপ-নোট: এটি উলম্ব গতি সংক্রান্ত (Type 7) প্রশ্ন; Chorcha-র মূল শ্রেণিবিন্যাস অনুযায়ী এখানেই রাখা হলো। মূল উত্তর (গ) $0\\text{ m/s}$ সঠিক।)",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "math-p2-ch09-motion-in-plane:t5",
      "mappedTypeId": 40905,
      "title": "বুলেটের তক্তা ভেদ সংক্রান্ত",
      "questions": [
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t5:q1",
          "typeId": 40905,
          "formulaIndex": 0,
          "formulaLabel": "বুলেটের তক্তা ভেদ সংক্রান্ত",
          "prompt": "একটি তীর একটি মাটির দেয়ালের ভিতর 3 ইঞ্চি ঢুকবার পর তার অর্ধেক বেগ হারায়। তীরটির বেগ শূন্য হওয়ার পূর্বে দেয়ালের ভিতর আর কত ইঞ্চি ঢুকবে?",
          "options": [
            "$\\frac{1}{2}$",
            "1",
            "$\\frac{1}{3}$",
            "$\\frac{2}{3}$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 17-18",
          "explanation": {
            "formulaUsed": "বুলেটের তক্তা ভেদ সংক্রান্ত",
            "whyThisValue": "1।",
            "steps": [
              "মনে করি,বুলেটটি u বেগে দেয়ালে আঘাত করল। প্রশ্ন মতে, 3 inch ডুকার পর বুলেটির বেগ u/2 হয় এবং মন্দন f হলে আমরা পাই, $\\left(\\frac{u}{2}\\right)^{2}=u^{2}-2 f \\times 3$ বা, $\\frac{u^{2}}{4}=u^{2}-6 f$ বা, $6 f=\\frac{3 u^{2}}{4}$ $\\therefore \\mathrm{f}=\\frac{ \\mathrm{u}^{2}}{ 8}$ ধরি,বুলেট টির বেগ শূন্য হওয়ার আগ পর্যন্ত s দূরত্ব আরো অতিক্রম করে। $\\therefore \\quad 0^{2}=\\left(\\frac{\\mathrm{u}}{2}\\right)^{2}-2 \\mathrm{fs}$ বা, $2 \\mathrm{fs}=\\frac{\\mathrm{u}^{2}}{4}$ বা, $2 \\times \\frac{1}{8} \\mathrm{u}^{2} \\times \\mathrm{s}=\\frac{\\mathrm{u}^{2}}{4}$ $\\therefore \\quad s= 1 inch$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t5:q2",
          "typeId": 40905,
          "formulaIndex": 0,
          "formulaLabel": "বুলেটের তক্তা ভেদ সংক্রান্ত",
          "prompt": "একটি বুলেট কোনো লক্ষ্যবস্তুতে 3 cm ভেদ করতে তার বেগের অর্ধেক অংশ হারায়। এটি আরও কতটা ভেদ করবে ?",
          "options": [
            "1 cm",
            "1.5 cm",
            "3 cm",
            "2 cm"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 18-19 SET A, NSTU A 15-16",
          "explanation": {
            "formulaUsed": "বুলেটের তক্তা ভেদ সংক্রান্ত",
            "whyThisValue": "1 cm।",
            "steps": [
              "মনে করি,বুলেটটি u বেগে দেয়ালে আঘাত করল। প্রশ্ন মতে, 3 cm ডুকার পর বুলেটির বেগ u/2 হয় এবং মন্দন f হলে আমরা পাই, $\\ (\\frac{u}{2}) ² = u ² - 2fs$ বা,$\\frac{u ²}{4}= u ² - 2f ×3$ বা,6f=$\\ u ²- u ²/4$ বা, 6f= $\\frac{4 u ²-u²}{4}$ বা,f=$\\frac{3 u ²}{6×4}$ বা,f=$\\frac{u ²}{8}$ ধরি,বুলেট টির বেগ শূন্য হওয়ার আগ পর্যন্ত s দূরত্ব আরো অতিক্রম করে। $\\ 0 ² =(\\frac{u }{2})²- 2 f s$ বা,2×$\\frac{u ²}{8}×s=\\frac{u ²}{4}$ সুতরাং, s=1 cm",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "math-p2-ch09-motion-in-plane:t6",
      "mappedTypeId": 40906,
      "title": "প্রাস সংক্রান্ত",
      "questions": [
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q1",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "একটি বস্তু 40 ms¯1 বেগে অনুভূমিকের সাথে 30° কোণে নিক্ষেপ করা হলো। কত সময় পরে বস্তুটি ভূমিতে ফিরে আসবে?",
          "options": [
            "2 সেকেন্ড",
            "4 সেকেন্ড",
            "5 সেকেন্ড",
            "2.4 সেকেন্ড"
          ],
          "correctIndex": 1,
          "sourceTag": "JnU A 25-26",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "4 সেকেন্ড।",
            "steps": [
              "একটি বস্তু অনুভূমিকের সাথে $\\theta$ কোণে $v_0$ বেগে নিক্ষেপ করা হলে, বস্তুটি ভূমিতে ফিরে আসার সময় বা উড্ডয়নকাল (Time of Flight) $T$ নির্ণয়ের সূত্র হলো: $T = \\frac{2v_0 \\sin\\theta}{g}$ এখানে দেওয়া আছে: নিক্ষেপণ বেগ $v_0 = 40 \\text{ ms}^{-1}$ নিক্ষেপণ কোণ $\\theta = 30^{\\circ}$ অভিকর্ষজ ত্বরণ $g = 9.8 \\text{ ms}^{-2}$ এখন, এই মানগুলি সূত্রে বসিয়ে পাই: $T = \\frac{2 \\times 40 \\times \\sin 30^{\\circ}}{9.8}$T = \\frac{80 \\times 0.5}{9.8}$T = \\frac{40}{9.8}$ $T \\approx 4.08$ সেকেন্ড অতএব, বস্তুটি প্রায় 4 সেকেন্ড পরে ভূমিতে ফিরে আসবে। প্রদত্ত অপশনগুলির মধ্যে, 4 সেকেন্ড হলো সঠিক উত্তর।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q2",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "একই আদিবেগে অনুভূমিক এর সাথে যথাক্রমে 15° এবং 75° কোনে দুটি বস্তু প্রক্ষিপ্ত হলো। যদি বস্তুদ্বয়ের আনুভূমিক পাল্লা যথাক্রমে R1 এবং R₂ হয় তবে নিচের কোনটি সত্য?",
          "options": [
            "$R_1 > R_2$",
            "$R_1 = R_2$",
            "$R_1 < R_2$",
            "$R_1 = 2R_2$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 25-26 (Shift-1)",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "$R_1 = R_2$।",
            "steps": [
              "অনুভূমিক পাল্লার সূত্র হলো $R = \\frac{u^2 \\sin 2\\theta}{g}$। এখানে $u$ হলো আদিবেগ এবং $g$ হলো অভিকর্ষজ ত্বরণ, যা উভয় ক্ষেত্রের জন্য একই। আমরা দেখতে পাচ্ছি যে পাল্লা $R$ নির্ভর করে $\\sin 2\\theta$ এর মানের উপর। প্রথম বস্তুর জন্য, প্রক্ষেপণ কোণ $\\theta_1 = 15^\\circ$। তাহলে, $R_1 = \\frac{u^2 \\sin (2 \\times 15^\\circ)}{g} = \\frac{u^2 \\sin 30^\\circ}{g}$। দ্বিতীয় বস্তুর জন্য, প্রক্ষেপণ কোণ $\\theta_2 = 75^\\circ$। তাহলে, $R_2 = \\frac{u^2 \\sin (2 \\times 75^\\circ)}{g} = \\frac{u^2 \\sin 150^\\circ}{g}$। এখন, আমরা জানি যে $\\sin (180^\\circ - x) = \\sin x$। সুতরাং, $\\sin 150^\\circ = \\sin (180^\\circ - 30^\\circ) = \\sin 30^\\circ$। তাহলে, $R_2 = \\frac{u^2 \\sin 30^\\circ}{g}$। আমরা দেখতে পাচ্ছি যে $R_1$ এবং $R_2$ এর রাশিমালা একই। সুতরাং, $R_1 = R_2$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q3",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "কোন বিন্দু থেকে $\\alpha$ কোণে প্রক্ষিপ্ত বস্তুর গতিপথের উপর $t_1$ এবং $t_2$ ($t_1 < t_2$) সময়ে গতিবেগের অনুভূমিক উপাংশ যথাক্রমে $u_1$ এবং $u_2$ হলে নিচের কোনটি সত্য?",
          "options": [
            "$u_1 = u_2$",
            "$u_1 > u_2$",
            "$u_1 < u_2$",
            "$u_1 = u_2 \\cos \\alpha$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 25-26 (Shift-2)",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "$u_1 = u_2$।",
            "steps": [
              "প্রক্ষিপ্ত বস্তুর গতিপথের উপর যে কোনো সময়ে অনুভূমিক উপাংশ ধ্রুবক থাকে, কারণ অনুভূমিক দিকে কোনো ত্বরণ বা মন্দন কাজ করে না। তাই, $t_1$ এবং $t_2$ উভয় সময়েই গতিবেগের অনুভূমিক উপাংশ একই থাকবে। সুতরাং, $u_1 = u_2$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q4",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "কোন বিন্দু থেকে $\\alpha$ কোণে প্রক্ষিপ্ত বস্তুর গতিপথের উপর $t_1$ এবং $t_2 (t_1 < t_2)$ সময়ে গতিবেগের অনুভূমিক উপাংশ যথাক্রমে $u_1$ এবং $u_2$ হলে নিচের কোনটি সত্য?",
          "options": [
            "$u_1 > u_2$",
            "$u_1 = u_2$",
            "$u_1 < u_2$",
            "$u_1 = u_2 \\cos \\alpha$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 25-26 (Shift-2)",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "$u_1 = u_2$।",
            "steps": [
              "প্রক্ষিপ্ত বস্তুর গতিপথের ক্ষেত্রে অনুভূমিক দিকে কোনো ত্বরণ কাজ করে না, তাই অনুভূমিক গতিবেগ সর্বদা ধ্রুবক থাকে। ফলে, যেকোনো সময়ে গতিবেগের অনুভূমিক উপাংশ একই থাকবে, অর্থাৎ $u_1 = u_2$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q5",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "আনুভূমিকের সাথে $\\alpha$ কোণে $\\upsilon$ বেগে নিক্ষিপ্ত বস্তুর সর্বোচ্চ উচ্চতা কত?",
          "options": [
            "$\\frac{u^2 \\sin^2 \\alpha}{2g}$",
            "$\\frac{u^2}{2g}$",
            "$\\frac{u \\sin \\alpha}{2g}$",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "sourceTag": "CU A 24-25",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "$\\frac{u^2 \\sin^2 \\alpha}{2g}$।",
            "steps": [
              "আনুভূমিকের সাথে $\\alpha$ কোণে $\\upsilon$ বেগে নিক্ষিপ্ত বস্তুর সর্বোচ্চ উচ্চতা হলো $\\frac{u^2 \\sin^2 \\alpha}{2g}$। (শুদ্ধি নোট: প্রশ্নে আদিবেগের প্রতীক $v$ দেওয়া থাকলেও অপশনসমূহ ও ব্যাখ্যায় $u$ ব্যবহৃত হয়েছে। প্রতীকী সামঞ্জস্যে $\\frac{v^2\\sin^2\\alpha}{2g}$ ও $\\frac{u^2\\sin^2\\alpha}{2g}$ একই রাশি নির্দেশ করে।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q6",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "32 ft/sec আদিবেগ এবং ভূমির সাথে 15° কোণে একটি বস্তু নিক্ষেপ করা হলো। ইহার আনুভূমিক পাল্লা কত হবে?",
          "options": [
            "16 ft",
            "$16\\sqrt{3}$ ft",
            "32 ft",
            "$32\\sqrt{3}$ ft"
          ],
          "correctIndex": 0,
          "sourceTag": "JnU A 17-18",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "16 ft।",
            "steps": [
              "$g = 32$ ft/ $sec^2$ $\\therefore R = \\frac{u^2}{g} \\sin2\\theta = \\frac{(32)^2 \\times \\sin 30^\\circ}{32} = 32 \\times \\frac{1}{2} = 16 \\text{ ft}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q7",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "যদি H সর্বোচ্চ উচ্চতা এবং R আনুভূমিক পাল্লা হয়, তবে একটি বস্তুকে ভূমির সাথে 30° কোণে নিক্ষেপ করা হলে নিচের কোনটি সঠিক?",
          "options": [
            "$R=\\sqrt{3} H$",
            "$R=4 H$",
            "$R=4 \\sqrt{3} H$",
            "$R=3 \\sqrt{2} H$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "$R=4 \\sqrt{3} H$।",
            "steps": [
              "$\\begin{array}{l} tan\\theta = \\frac{4H}{R} \\\\ tan 30 ^{\\circ} = \\frac{4H}{R}[\\because R = 4\\sqrt{3}H]\\\\ \\boxed{\\frac{1}{\\sqrt{3}} = \\frac{4H}{R}}\\end{array}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q8",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "একটি রাইফেলের পাল্লা 1200m। চন্দ্রের মাধ্যাকর্ষণ শক্তি পৃথিবীর মাধ্যাকর্ষণ শক্তির $\\frac{1}{6}$ হলে চন্দ্র পৃষ্ঠে রাইফেলের পাল্লা কত মিটার হবে?",
          "options": [
            "5000",
            "6000",
            "6500",
            "7200"
          ],
          "correctIndex": 3,
          "sourceTag": "BUP FST 20-21, অসীম স্যার",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "7200।",
            "steps": [
              "দেওয়া আছে, পৃথিবীতে রাইফেল এর পাল্লা,R=1200 m. প্রশ্নমতে, $g^{\\prime}=\\frac{g}{6}$ $\\begin{array}{l} \\frac{R^{\\prime}}{R}=\\frac{\\frac{u^{2} \\sin 2 \\alpha}{g^{\\prime}}}{\\frac{u^{2} \\sin 2 \\alpha}{g}}=\\frac{g}{g^{\\prime}}=\\frac{g}{\\frac{g}{6}}=6 \\\\ \\therefore R^{\\prime}=6 R=6 \\times 1200=7200 \\text{ মিটার। } \\end{array}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q9",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "আনুভূমিকের সাথে কত ডিগ্রি কোণে একটি গোলা নিক্ষেপ করলে তা সবচেয়ে বেশি দূরে যাবে?",
          "options": [
            "30°",
            "45°",
            "60°",
            "90°"
          ],
          "correctIndex": 1,
          "sourceTag": "BUP FST 20-21",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "45°।",
            "steps": [
              "45° নিক্ষেপণ কোণে নিক্ষিপ্ত বস্তুর পাল্লা সর্বাধিক।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q10",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "প্রক্ষেপকের বিচরণকালের সমীকরণ-",
          "options": [
            "$T=\\frac{u \\sin \\alpha}{g^{2}}$",
            "$T=\\frac{u \\sin \\alpha}{g}$",
            "$T=\\frac{2 u \\sin \\alpha}{g}$",
            "$T=\\frac{u\\sin \\alpha}{2 g}$"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 21-22",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "$T=\\frac{2 u \\sin \\alpha}{g}$।",
            "steps": [
              "মনে করি, কোনো O বস্তুকণা বিন্দু থেকে u আদিবেগে আনুভূমিকের সাথে $\\alpha$ কোণে প্রক্ষিপ্ত হলো। O বিন্দুতে u এর আনুভূমিক উপাংশ ucos$\\alpha$ এবং উল্লম্ব উপাংশ usin$\\alpha$। অভিকর্ষজ ত্বরণ g নিম্নদিকে উল্লম্বভাবে ক্রিয়াশীল বিধায় ucos$\\alpha$ এর উপর g এর কোন প্রভাব থাকবে না। বস্তুকণাটি T সময় পর আনুভূমিক তলে ফিরে আসলে লম্বিক সরণ শূন্য হবে। $\\therefore 0=$ usin $\\alpha . \\mathrm{T}-\\frac{1}{2} \\mathrm{gT}^{2}$ বা, $0=2 \\mathrm{usin} \\alpha \\cdot \\mathrm{T}-\\mathrm{gT}^{2}$ বা, $\\mathrm{gT}^{2}-2 \\mathrm{usin} \\alpha . \\mathrm{T}=0$ বা, $\\mathrm{T}(\\mathrm{gT}-2 \\mathrm{usin} \\alpha)=0 \\therefore \\mathrm{gT}-2 \\mathrm{u} \\sin \\alpha=0[\\because \\mathrm{T} \\neq 0]$ বা, $\\mathrm{T}=\\frac{2 \\mathrm{u}}{\\mathrm{g}} \\sin \\alpha$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q11",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "ভূমি থেকে শূন্যে নিক্ষিপ্ত একটি বল 100 মিটার দূরে ভূমিতে ফিরে আসে। সেটারবিচরণপথের সর্বাধিক উচ্চতা 75/4 মিটার হলে নিক্ষেপণ কোণ কত?",
          "options": [
            "tan-¹ (4/3)",
            "cos-¹ (4/5)",
            "sin-¹ (5/3)",
            "sin-¹ (3/4)"
          ],
          "correctIndex": 1,
          "sourceTag": "GST A 22-23",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "cos-¹ (4/5)।",
            "steps": [
              "ব্যাখ্যা: আমরা জানি, $\\frac{\\text{H}}{\\text{R}} = \\frac{\\tan \\alpha}{4} \\implies \\frac{75/4}{100} = \\frac{\\tan \\alpha}{4}$\\implies \\tan \\alpha = \\frac{3}{4} \\implies \\alpha = \\tan^{-1}\\left(\\frac{3}{4}\\right)$\\therefore \\alpha = \\cos^{-1}\\left(\\frac{4}{5}\\right)$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q12",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "কত কোণে প্রক্ষেপণ করলে একটি প্রাসকে সর্বোচ্চ পরিসরের জন্য নিক্ষেপ করা হবে?",
          "options": [
            "30°",
            "45°",
            "60°",
            "90°"
          ],
          "correctIndex": 1,
          "sourceTag": "CU A 20-21",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "45°।",
            "steps": [
              "$R=\\frac{\\mathrm{u}^{2} \\sin 2 \\theta_{0}}{\\mathrm{~g}} ; \\sin 2 \\theta_{0}$ সর্বোচ্চ হলে R সর্বোচ্চ হবে। $\\sin 2 \\theta_{0}$ এর সর্বোচ্চ মান 1। $\\therefore \\sin 2 \\theta_{0}=1 \\Rightarrow 2 \\theta_{0}=90^{\\circ} \\therefore \\theta_{0}=45^{\\circ}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q13",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "32 ft/sec আদিবেগে এবং ভূমির সাথে 30° কোণে একটি বস্তু নিক্ষেপ করা হলে আনুভূমিক পাল্লা কত ফুট হবে?",
          "options": [
            "16",
            "32$\\sqrt{3}$",
            "32",
            "16$\\sqrt{3}$"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 2024-25 Set 13",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "16$\\sqrt{3}$।",
            "steps": [
              "দেওয়া আছে, * আদিবেগ, $u = 32 \\text{ ft/s}$ * নিক্ষেপ কোণ, $\\theta = 30^\\circ$ * অভিকর্ষজ ত্বরণ, $g = 32 \\text{ ft/s}^2$ আনুভূমিক পাল্লার সূত্র, $R = \\frac{u^2 \\sin 2\\theta}{g}$ মান বসিয়ে, $R = \\frac{32^2 \\times \\sin 60^\\circ}{32}$= \\frac{1024 \\times \\frac{\\sqrt{3}}{2}}{32}$= 32 \\times \\frac{\\sqrt{3}}{2} = 16\\sqrt{3} \\text{ ft}$ প্রায়, $16\\sqrt{3} \\approx 27.7 \\text{ ft}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q14",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "শূন্যে নিক্ষিপ্ত একটি পাথর খণ্ডের সর্বাধিক পাল্লার মান 40 মিটার। পাথরের সর্বাধিক উচ্চতা কত মিটার?",
          "options": [
            "20.1",
            "20",
            "21.0",
            "21.5"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "20।",
            "steps": [
              "সমাধান: (b); $R_{\\text{max}} = 40$ [যখন $\\theta = 45^\\circ$] $\\Rightarrow \\frac{u^2}{g} = 40 \\ldots \\ldots \\ldots$ (i) এখন, $H_{\\text{max}} = \\left(\\frac{u^2 \\sin^2 \\theta}{2g}\\right){\\text{max}}$ লক্ষ করো, সর্বোচ্চ উচ্চতা পাওয়া যায় যখন, যখন $\\frac{u^2 \\sin^2 \\theta}{2g}$ এর মান সর্বোচ্চ হবে অর্থাৎ, $\\sin^2 \\theta$ এর মান সর্বোচ্চ হতে হবে। $\\left[\\because \\frac{u^2}{2g} = 20\\right]$ $\\sin \\theta = 1$ হলে, $\\sin^2 \\theta$ তথা $\\frac{u^2 \\sin^2 \\theta}{2g}$ এর সর্বোচ্চ মান পাওয়া যায়। $\\therefore H{\\text{max}} = 20$m [Note: সর্বোচ্চ উচ্চতা পেতে হলে এটি আর প্রাস থাকবে না, উল্লম্বভাবে নিক্ষিপ্ত বস্তুতে পরিণত হবে, যেহেতু $\\sin 90^\\circ = 1$] সার্বাধিক পাল্লার শর্তস্বরূপ $\\theta = 45^\\circ$ বিবেচনা করলে সঠিক সর্বোচ্চ উচ্চতা পাওয়া যাবে না।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q15",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "5m উচ্চতা হতে একটি বলকে 20 m/s বেগে অনুভূমিকের সাথে 30° কোণে উপরের দিকে নিক্ষেপ করা হলাে। তাহলে বলটির বিচরণ কাল কত?",
          "options": [
            "$\\frac{10+\\sqrt{198}}{9.8} s$",
            "$\\frac{10 \\sqrt{198}}{9.8} s$",
            "$\\frac{10 \\pm \\sqrt{198}}{9.8} s$",
            "$\\frac{10 \\pm \\sqrt{2}}{9.8} s$"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 19-20",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "$\\frac{10+\\sqrt{198}}{9.8} s$।",
            "steps": [
              "সরনের সমীকরণ অনুযায়ী, $y\\ =\\ usin\\alpha\\times t+\\frac{1}{2}gt^2$ => $5\\ =\\ -\\ 20\\ \\times Sin\\ 30^\\circ\\times t+\\frac{1}{2}\\times9.8\\times t^2$ => $5\\ =\\ -\\ 20\\ \\times\\frac{1}{2}\\times t+4.9\\ t^2$ => $4.9\\ t^2-\\ 10t\\ -\\ 5\\ =\\ 0$t\\ =\\ \\frac{-\\left(-10\\right)\\pm\\sqrt{\\left(-10\\right)^2-4.\\left(4.9\\right).\\left(-5\\right)}}{2.\\left(4.9\\right)}$=\\ \\frac{10\\pm\\sqrt{100+98}}{9.8}\\ =\\ \\frac{10+\\sqrt{198}}{9.8}$ (-) মান অর্থহীন তাই (+) নিয়ে $t\\ =\\frac{10+\\sqrt{198}}{9.8}$ (শুদ্ধি নোট: ব্যাখ্যায় প্রাসের সমীকরণের চিহ্ন প্রথা অনুযায়ী $y = -u\\sin\\alpha\\cdot t + \\frac{1}{2}gt^2$ হওয়া উচিত (নিম্নমুখী দিক ধনাত্মক ধরে); এখানে প্রথম লাইনে + লেখা হলেও পরের লাইনে সঠিকভাবে $-20\\sin 30^\\circ t + \\frac{1}{2}\\cdot 9.8 t^2$ বসানো হয়েছে।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q16",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "$19.6 \\mathrm{~ms}^{-1}$ আদিবেগে এবং আনুভূমিকের সাথে $30^{\\circ}$ কোণে একটি বস্তুকে প্রক্ষেপ করা হল। বস্তুটির বিচরণ কাল কত সেকেন্ড?",
          "options": [
            "5",
            "2",
            "3",
            "4"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "2।",
            "steps": [
              "বিচরণকাল, $T = \\frac{2\\text{usin}\\alpha}{\\text{g}} = \\frac{2 \\times 19.6 \\times \\text{sin}30^\\circ}{9.8} = 2$ সে.",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q17",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "আনুভূমিকের সাথে কত কোণে নিক্ষেপ করলে একটি নিক্ষিপ্ত বস্তু সর্বাধিক অনুভূমিক দূরত্ব অতিক্রম করবে?",
          "options": [
            "450",
            "00",
            "900",
            "600"
          ],
          "correctIndex": 0,
          "sourceTag": "CU A 18-19",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "450।",
            "steps": [
              "আমরা জানি, আনুভূমিক পাল্লা,R $=\\frac{\\mathrm{u}^{2} \\sin 2 \\alpha}{\\mathrm{g}}$ বেগ ও অভিকর্ষজ ত্বরণ ধ্রুব হলে, $\\therefore \\mathrm{R} \\propto \\sin 2 \\alpha$ অর্থাৎ sin$\\ 2 \\alpha$ এর মান যত বড় হবে পাল্লা এর মান তত বড় হবে। আবার,sin এর মান +১ থেকে -১ এর মধ্যে হয়ে থাকে। sin এর সর্বোচ্চ মান হলো+1। $\\ sin(2\\alpha)=1$ বা,$\\ sin(2\\alpha) =sin90°$ বা,$\\ 2\\alpha=90°$ বা $\\alpha=45°$হলে $\\mathrm{R}$ এর মান সর্বোচ্চ হবে। (শুদ্ধি নোট: মূল সাইটে অপশনসমূহে ডিগ্রি চিহ্ন OCR-এ 450, 00, 900, 600 রূপে এসেছে; প্রকৃত মান যথাক্রমে $45^\\circ, 0^\\circ, 90^\\circ, 60^\\circ$। মূল উত্তর (ক) $45^\\circ$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q18",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "u বেগে অনুভূমিকের সাথে 30o কোণে নিক্ষিপ্ত বস্তুকণার সর্বোচ্চ উচ্চতা কত হবে?",
          "options": [
            "u2/(2g)",
            "u2/(4g)",
            "u2/(8g)",
            "u2/(16g)"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 17-18",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "u2/(8g)।",
            "steps": [
              "দেওয়া আছে, প্রক্ষেপণ বেগ=u প্রক্ষেপণ কোণ,$\\alpha$=30° আমরা জানি, $\\text{ সর্বোচ্চ উচ্চতা, }\\mathrm{H}=\\frac{\\mathrm{u}^{2} \\sin ^{2} \\alpha}{2 \\mathrm{~g}}=\\frac{\\mathrm{u}^{2} \\sin ^{2} 30^{\\circ}}{2 \\mathrm{~g}}=\\frac{\\mathrm{u}^{2}}{8 \\mathrm{~g}}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q19",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "প্রাসের সর্বোচ্চ উচ্চতার সমীকরণ কোনটি?",
          "options": [
            "$H = \\frac{v_{0}^{2} \\sin{\\theta}}{2 g}$",
            "$H = \\frac{v_{0} \\cos{\\theta}}{g}$",
            "$H = \\frac{2 v_{0}^{2}}{g}$",
            "$H = \\frac{v_{0}^{2} \\sin^{2}{\\theta}}{2 g}$"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 16-17, MBSTU A 16-17",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "$H = \\frac{v_{0}^{2} \\sin^{2}{\\theta}}{2 g}$।",
            "steps": [
              "প্রাসের- সর্বোচ্চ উচ্চতা, $\\mathrm{H}=\\frac{\\mathrm{V}{0}{ }^{2} \\sin ^{2} \\theta}{2 \\mathrm{~g}}$ - সর্বোচ্চ উচ্চতায় উঠার সময়, $\\mathrm{t}=\\frac{\\mathrm{V}{0} \\sin \\theta}{\\mathrm{g}}$ - উড্ডয়নকাল, $T=\\frac{2 V_{0} \\sin \\theta}{g}$ - আনুভূমিক পাল্লা, $\\mathrm{R}=\\frac{\\mathrm{V}_{0}^{2} \\sin 2 \\theta}{\\mathrm{g}}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q20",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "একটি বস্তু 15 ms-1 বেগে অনুভূমিকের সাথে 30° কোণে নিক্ষিপ্ত হলে, বস্তুটির ভ্রমণকাল কত?",
          "options": [
            "1.4 s",
            "1.53 s",
            "2.53 s",
            "2.4 s"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 20-21 (SET 1)",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "1.53 s।",
            "steps": [
              "একটি বস্তুর ভ্রমণকাল নির্ণয়ের জন্য সূত্রটি হলো $T = \\frac{2u \\sin\\alpha}{g}$। এখানে, $u = 15 \\text{ ms}^{-1}$ (আদি বেগ), $\\alpha = 30^{\\circ}$ (নিক্ষেপণ কোণ) এবং $g = 9.8 \\text{ ms}^{-2}$ (অভিকর্ষজ ত্বরণ)। প্রদত্ত মানগুলি সূত্রে বসিয়ে পাই: $T = \\frac{2 \\times 15 \\times \\sin(30^{\\circ})}{9.8}$T = \\frac{30 \\times 0.5}{9.8}$T = \\frac{15}{9.8}$ $T \\approx 1.5306 \\text{ s}$ সুতরাং, বস্তুটির ভ্রমণকাল প্রায় $1.53 \\text{ s}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q21",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "32ft/s আদিবেগে এবং ভূমির সাথে 30° কোণে একটি বস্তু নিক্ষেপ করা হলো। ইহার ভ্রমণকাল-",
          "options": [
            "0.5s",
            "1s",
            "1.5s",
            "2s"
          ],
          "correctIndex": 1,
          "sourceTag": "butex colleges 23-24, DU A 16-17",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "1s।",
            "steps": [
              "$T = \\frac{2u \\sin\\alpha}{g} = \\frac{2 \\times 32 \\times \\sin 30^\\circ}{32} = 1s$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q22",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "আনুভূমিক তলের পাল্লা সর্বোচ্চ পাল্লার অর্ধেক হলে প্রক্ষিপ্ত কোণ কত?",
          "options": [
            "30°",
            "45°",
            "60°",
            "15°"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 11-12",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "15°।",
            "steps": [
              "g=অভিকর্ষজ ত্বরণ u=আদিবেগ $\\begin{array}{l} \\frac{u^{2} \\sin 2 \\alpha}{g}=\\frac{1}{2} \\times \\frac{u^{2}}{g} \\\\ \\Rightarrow \\sin 2 \\alpha=\\frac{1}{2} \\Rightarrow 2 \\alpha=30^{\\circ} \\therefore \\alpha=15^{\\circ} \\end{array}$ (শুদ্ধি নোট: $\\sin 2\\alpha = \\frac{1}{2}$ থেকে $2\\alpha = 30^\\circ$ অথবা $150^\\circ$, অর্থাৎ $\\alpha = 15^\\circ$ অথবা $75^\\circ$। তবে প্রদত্ত অপশনসমূহে কেবল $15^\\circ$ থাকায় (ঘ) $15^\\circ$ সঠিক (তুলনা: পরবর্তী প্রশ্ন #26-এ উভয় কোণ দেওয়া আছে)।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q23",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "কোন নিক্ষিপ্ত বস্তুর অনুভুমিক পাল্লা বৃহত্তম পাল্লার অর্ধেক হলে, নিক্ষেপণ কোণ কত?",
          "options": [
            "120°",
            "90°",
            "15° অথবা 75°",
            "কোনটিই না"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 17-18",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "15° অথবা 75°।",
            "steps": [
              "আমরা জানি, আনুভূমিক পাল্লা, $R=\\frac{v_{o}² \\sin 2\\theta_{0}}{g}$ বৃহত্তম পাল্লা, $r=\\frac{v_{o}² }{g}$ তাহলে, $\\frac{R}{r}=$ $\\frac{1}{2}$ বা, $\\frac{v_{o}² \\sin 2\\theta_{0}}{g}$ × $\\frac{g}{v ² _o }$ = $\\frac{1}{2}$ বা, $\\sin(2\\theta_o) = \\frac{1}{2}$ বা, $2\\theta_o = \\sin^{-1}(1/2)$ বা, $2\\theta_o = 30^\\circ$ or $150^\\circ$ সুতরাং $\\theta_o = 15^\\circ$ or $75^\\circ$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q24",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "প্রাসের বিচরণ পথ একটি-",
          "options": [
            "বৃত্ত",
            "অধিবৃত্ত",
            "পরাবৃত্ত",
            "উপবৃত্ত"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 17-18 SET 5",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "পরাবৃত্ত।",
            "steps": [
              "$y=x \\tan \\alpha-\\frac{g x^{2}}{2 u^{2} \\cos^{2} \\alpha}$ হলো প্রাসের সমীকরণ যা $y=b x+c x^{2}$ সমীকরণের অনুরূপ, অর্থাৎ প্রাসের বিচরণ পথ পরাবৃত্তাকার।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q25",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "32ft/sec আদিবেগে এবং ভূমির সাথে 30° কোণে একটি বস্তু নিক্ষেপ করা হলাে। ইহার আনুভূমিক পাল্লা কত হবে?",
          "options": [
            "16ft",
            "32√3ft",
            "16√3ft",
            "32ft"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 16-17 SET 7, JnU A 17-18, অসীম স্যার",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "16√3ft।",
            "steps": [
              "দেওয়া আছে,আদিবেগ,u=32 ft/sec অভিকর্ষজ ত্বরণ,g=32 ft/sec প্রক্ষেপণ কোণ,alpha=30° আমরা জানি, আনুভূমিক পাল্লা, $\\mathrm{R}=\\frac{\\mathrm{u}^{2} \\sin 2 \\alpha}{\\mathrm{g}}$ ={(32).(32).sin(2×30)}÷32 =32sin(60) =32×√(3)/2 =16√3 ft/sec (শুদ্ধি নোট: ব্যাখ্যার শেষ লাইনে পাল্লার একক ft/sec মুদ্রণত্রুটি রয়েছে; আনুভূমিক পাল্লা একটি দূরত্ব, তাই সঠিক একক ft ($16\\sqrt{3}\\text{ ft}$)।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q26",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "একটি বস্তুকে 20ms-1 আদিবেগে এবং 30° নিক্ষেপণ কোণে শূন্যে নিক্ষেপ করলে R=?",
          "options": [
            "30.5m",
            "35.35m",
            "40.34m",
            "20.34m"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 15-16 SET 4",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "35.35m।",
            "steps": [
              "$\\begin{array}{l} \\text{ অনুভূমিক পাল্লা, } \\mathrm{R}=\\frac{\\mathrm{u}^{2} \\sin 2 \\theta}{\\mathrm{g}}=\\frac{20^{2} \\sin (2 \\times 30)}{9.8} =35.35 \\mathrm{~m} \\\\ \\text { } \\end{array}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q27",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "একটি স্তম্ভের চূড়া হতে 5 ms-1 বেগে আনুভূমিক দিকে নিক্ষিপ্ত একটি বল স্তম্ভের পাদদেশ হতে 20 মিটারে দূরে মাটিতে পড়ে স্তম্ভের উচ্চতা কত?",
          "options": [
            "78.4 m",
            "78 m",
            "68.4 m",
            "80.4 m"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 14-15 SET 3",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "78.4 m।",
            "steps": [
              "দেওয়া আছে, নিক্ষিপ্ত বিন্দু থেকে আনুভূমিক দূরত্ব x=20m নিক্ষিপ্ত বেগ,u=5 m/s তাহলে উচ্চতা, $y=\\frac{\\mathrm{gx}^{2}}{2 \\mathrm{u}^{2}}=\\frac{9.8 \\times 20^{2}}{2 \\times 5^{2}}=78.4 \\mathrm{~m}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q28",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "সমতলে বস্তু কণার গতি সম্পর্কে নিম্নের কোনটি সঠিক নয়?",
          "options": [
            "u বেগে আনুভূমিকের সাথে α কোণে প্রক্ষিপ্ত কণার বিচরণ কাল = 2usinα /g",
            "উলম্ব তলে প্রক্ষিপ্ত কণার গতিপথ একটি পরাবৃত্ত",
            "u বেগে আনুভূমিকের সাথে α কোণে প্রক্ষিপ্ত কণার বৃহত্তর উচ্চতায় পৌঁছানোর সময় = usinα /g",
            "u বেগে আনুভূমিকের সাথে α কোণে প্রক্ষিপ্ত কণার আনুভূমিক পাল্লা = usinα /g"
          ],
          "correctIndex": 3,
          "sourceTag": "RU H 14-15",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "u বেগে আনুভূমিকের সাথে α কোণে প্রক্ষিপ্ত কণার আনুভূমিক পাল্লা = usinα /g।",
            "steps": [
              "আমরা জানি, আনুভূমিক পাল্লা, R =$\\frac{u ² sin 2 \\alpha}{g}$ এখানে এটাই ভুল আছে, অন্যগুলো সঠিক ভাবে আছে।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q29",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "একটি বস্তুকে 40 ms-1 বেগে অনুভূমিকের সাথে 60° কোণে উপরের দিকে নিক্ষেপ করা হল। বস্তুটির অনুভূমিক পাল্লা- হবে-",
          "options": [
            "1413 m",
            "114.39 m",
            "1413.90 m",
            "141.39 m"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 11-12 SET 1",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "141.39 m।",
            "steps": [
              "পাল্লা, $\\begin{aligned} R=\\frac{v_{0}^{2} \\times \\sin 2 \\theta}{g} & =\\frac{(40)^{2} \\times \\sin (2 \\times 60)}{9.8} & =141.39 \\mathrm{~m} \\end{aligned}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t6:q30",
          "typeId": 40906,
          "formulaIndex": 0,
          "formulaLabel": "প্রাস সংক্রান্ত",
          "prompt": "প্রক্ষেপকের উত্থানকাল t এবং সর্বোচ্চ উচ্চতা H হলে $\\frac{H}{t^{2}}=?$",
          "options": [
            "2",
            "1/2",
            "g/2",
            "1/g"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 01-02",
          "explanation": {
            "formulaUsed": "প্রাস সংক্রান্ত",
            "whyThisValue": "g/2।",
            "steps": [
              "দেওয়া আছে, প্রক্ষেপণ বেগ=u প্রক্ষেপণ কোণ=$\\theta$ অভিকর্ষজ ত্বরণ=g আমরা জানি, সর্বোচ্চ উচ্চতা,H=$\\frac{u ² sin ² \\theta}{2 g}$ উত্থানকাল,t=$\\frac{u sin\\theta}{g}$ তাহলে, $\\frac{H}{t^{2}}=\\frac{u^{2} \\sin ^{2} \\theta}{2 g} \\times \\frac{g^{2}}{u^{2} \\sin ^{2} \\theta}=\\frac{g}{2}$",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "math-p2-ch09-motion-in-plane:t7",
      "mappedTypeId": 40907,
      "title": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
      "questions": [
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t7:q1",
          "typeId": 40907,
          "formulaIndex": 0,
          "formulaLabel": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
          "prompt": "$19.62 \\text{ ms}^{-1}$ আদিবেগ এবং অনুভূমিকের সাথে $30^\\circ$ কোণে একটি বস্তুকে শূন্যে নিক্ষেপ করা হলে, বস্তুটির মোট বিচরণ কাল কত সেকেন্ড",
          "options": [
            "2",
            "5",
            "10",
            "12"
          ],
          "correctIndex": 0,
          "sourceTag": "KhU A 25-26",
          "explanation": {
            "formulaUsed": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
            "whyThisValue": "2।",
            "steps": [
              "বস্তুটির মোট বিচরণ কাল হলো সেটি বাতাসে থাকার মোট সময়। অনুভূমিকের সাথে একটি নির্দিষ্ট কোণে নিক্ষিপ্ত বস্তুর মোট বিচরণ কাল নির্ণয়ের সূত্রটি হলো: $T = \\frac{2u \\sin\\alpha}{g}$ এখানে, $u$ হলো আদিবেগ $= 19.62 \\text{ ms}^{-1}$ $\\alpha$ হলো নিক্ষেপণ কোণ $= 30^\\circ$ $g$ হলো অভিকর্ষজ ত্বরণ $\\approx 9.8 \\text{ ms}^{-2}$ এখন, এই মানগুলো সূত্রে বসিয়ে পাই: $T = \\frac{2 \\times 19.62 \\times \\sin(30^\\circ)}{9.8}$ আমরা জানি, $\\sin(30^\\circ) = 0.5$ সুতরাং, $T = \\frac{2 \\times 19.62 \\times 0.5}{9.8}$T = \\frac{19.62}{9.8}$T \\approx 2.002 \\text{ s}$ প্রায় 2 সেকেন্ড। সুতরাং, বস্তুটির মোট বিচরণ কাল 2 সেকেন্ড। (শুদ্ধি নোট: টাইপ-নোট: এটি প্রাস সংক্রান্ত (Type 6) প্রশ্ন; Chorcha-র মূল শ্রেণিবিন্যাস অনুযায়ী এখানেই রাখা হলো। $g=9.8$ ধরলে $T \\approx 2.002\\text{ s} \\approx 2\\text{ s}$ (এবং $g=9.81$ ধরলে ঠিক $2\\text{ s}$)।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t7:q2",
          "typeId": 40907,
          "formulaIndex": 0,
          "formulaLabel": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
          "prompt": "একটি বস্তুকে একটি টাওয়ারের শীর্ষ থেকে উপরের দিকে $10\\text{ ms}^{-1}$ বেগে ছোঁড়া হলো। এটি $3$ সেকেন্ড পর মাটি স্পর্শ করলে, টাওয়ারের উচ্চতা কত?",
          "options": [
            "$14.1\\text{ m}$",
            "$44.1\\text{ m}$",
            "$74.1\\text{ m}$",
            "None"
          ],
          "correctIndex": 0,
          "sourceTag": "BUP 25-26 (FST)",
          "explanation": {
            "formulaUsed": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
            "whyThisValue": "$14.1\\text{ m}$।",
            "steps": [
              "প্রদত্ত মানসমূহ: আদি বেগ, $u=10,\\text{m/s}$ সময়, $t=3,\\text{s}$ অভিকর্ষজ ত্বরণ, $g=9.8,\\text{m/s}^2$ টাওয়ারের উচ্চতা, $h=?$ সূত্র: ভূমিকে শূন্য অবস্থান ধরে উল্লম্ব সরণের সমীকরণ, $0=h+ut-\\frac{1}{2}gt^2$ অতএব, $h=-ut+\\frac{1}{2}gt^2$ সমাধান: $\\begin{aligned} h&=-(10)(3)+\\frac{1}{2}(9.8)(3)^2\\\\ &=-30+4.9\\times9\\\\ &=-30+44.1\\\\ &=14.1,\\text{m} \\end{aligned}$ সঠিক উত্তর: (ক) $14.1,\\text{m}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t7:q3",
          "typeId": 40907,
          "formulaIndex": 0,
          "formulaLabel": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
          "prompt": "ভূমি হতে u আদিবেগে একটি বস্তু উলম্বভাবে উপরের দিকে নিক্ষেপ করলে বস্তুটি সর্বাধিক কত উপরে উঠবে?",
          "options": [
            "$\\frac{u^{2}}{g}$",
            "$\\frac{u^{2}}{2 g}$",
            "$\\frac{u}{g}$",
            "$\\frac{2 u}{g}$"
          ],
          "correctIndex": 1,
          "sourceTag": "JUST 18-19",
          "explanation": {
            "formulaUsed": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
            "whyThisValue": "$\\frac{u^{2}}{2 g}$।",
            "steps": [
              "U আদিবেগে একটি বস্তুকণাকে ভূমি থেকে খাড়া উপরের দিকে নিক্ষেপ করলে অভিকর্ষজ ত্বরণ প্রতিকূলে কারে বের বলে g মন্দনের সৃষ্টি হয় ফলে বস্তুকণাটির বেগ ক্রমশঃ কমতে থাকে। T₁ সময়ে সর্বাধিক H উচ্চতায় বস্তুকণাটির বেগ শূন্য হবে। $\\begin{array}{l} \\therefore 0=\\mathrm{u}^{2}-2 \\mathrm{gH}\\left[\\mathrm{v}^{2}=\\mathrm{u}^{2}-2 \\mathrm{gh}\\right. \\text{ সূত্রের সাহায্যে] বা, } 2 \\mathrm{gH}=\\mathrm{u}^{2} \\\\ \\therefore \\mathrm{H}=\\frac{\\mathrm{u}^{2}}{2 \\mathrm{~g}}= \\text{ সর্বাধিক উচ্চতা } \\end{array}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t7:q4",
          "typeId": 40907,
          "formulaIndex": 0,
          "formulaLabel": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
          "prompt": "স্থিরাবস্থা হতে খাড়া নিম্নমুখী গমনের ক্ষেত্রে পতনকাল কত?",
          "options": [
            "$\\sqrt{\\frac{h}{g}}$",
            "$\\sqrt{\\frac{2h}{g}}$",
            "$\\sqrt{\\frac{h}{2g}}$",
            "$\\sqrt{\\frac{g}{h}}$"
          ],
          "correctIndex": 1,
          "sourceTag": "JnU A 25-26, MC 24",
          "explanation": {
            "formulaUsed": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
            "whyThisValue": "$\\sqrt{\\frac{2h}{g}}$।",
            "steps": [
              "দেওয়া আছে, আদিবেগ,u=0 m/s অভিকর্ষজ ত্বরণ=+g আমরা জানি, $\\begin{aligned} h & =u t+\\frac{1}{2} g t^{2} \\\\ & h=0 + \\frac{1}{2} g t² \\\\ \\therefore t & =\\sqrt{\\frac{2 h}{g}}\\end{aligned}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t7:q5",
          "typeId": 40907,
          "formulaIndex": 0,
          "formulaLabel": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
          "prompt": "$50$ মিটার উঁচু হতে একটি পাথর ছেড়ে দিলে ভূমিতে পড়তে কত সেকেন্ড সময় লাগবে?",
          "options": [
            "$2.25$",
            "$3.19$",
            "$5.10$",
            "$10.20$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "explanation": {
            "formulaUsed": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
            "whyThisValue": "$3.19$।",
            "steps": [
              "প্রদত্ত মানসমূহ: উচ্চতা, $h = 50$ মিটার অভিকর্ষজ ত্বরণ, $g = 9.8$ মিটার/সেকেন্ড $^2$ সময়, $t = ?$ সূত্র: বস্তু স্থির অবস্থান থেকে ভূমিতে পড়ার ক্ষেত্রে, $h = \\frac{1}{2}gt^2$ সমাধান: $h = \\frac{1}{2}gt^2$50 = \\frac{1}{2} \\times 9.8 \\times t^2$50 = 4.9 t^2$t^2 = \\frac{50}{4.9}$t^2 = 10.20408$t = \\sqrt{10.20408}$t \\approx 3.194$ সেকেন্ড সুতরাং, ভূমিতে পড়তে প্রায় $3.19$ সেকেন্ড সময় লাগবে। সঠিক উত্তর: (B) $3.19$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t7:q6",
          "typeId": 40907,
          "formulaIndex": 0,
          "formulaLabel": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
          "prompt": "64 মিটার উঁচু দালানের ছাদ থেকে একটি পাথর ছেড়ে দিলে ভূমিতে পড়তে কত সময় লাগবে?",
          "options": [
            "3.5 sec",
            "3.6 sec",
            "3.7 sec",
            "3.8 sec"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU A 19-20",
          "explanation": {
            "formulaUsed": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
            "whyThisValue": "3.6 sec।",
            "steps": [
              "$h=\\frac{1}{2} \\mathrm{gt}^{2} \\Rightarrow t=\\sqrt{\\frac{2 \\times 64}{9.8}}=3.6 \\mathrm{sec}$.",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t7:q7",
          "typeId": 40907,
          "formulaIndex": 0,
          "formulaLabel": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
          "prompt": "একটি ভবনের ছাদ হতে মুক্তভাবে পড়ন্ত একটি বস্তু মাটিতে পড়তে 5 সেকেন্ড সময় নেয়। ভবনের উচ্চতা কত?",
          "options": [
            "245m",
            "24.5m",
            "122.5m",
            "150.5m"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 24-25",
          "explanation": {
            "formulaUsed": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
            "whyThisValue": "122.5m।",
            "steps": [
              "আমরা জানি, $h = ut + \\frac{1}{2}gt^2$ $= 0 \\times 5 + \\frac{1}{2} \\times 9.8 \\times (5)^2 = 0 + 4.9 \\times 25 = 122.5$m",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t7:q8",
          "typeId": 40907,
          "formulaIndex": 0,
          "formulaLabel": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
          "prompt": "একটি বস্তু উলম্বভাবে নিস্ক্রিয় হলে সর্বাধিক উচ্চতা ও ঐ উচ্চতায় পৌছাবার সময় কত হব ?",
          "options": [
            "$\\frac{u^{2}}{2 g}, \\frac{u}{2 g}$",
            "$\\frac{u^{2}}{2 g}, \\frac{u}{g}$",
            "$\\frac{u^{2}}{g}, \\frac{u}{g}$",
            "$\\frac{\\mathrm{u}^{2}}{\\mathrm{~g}}, \\frac{2 \\mathrm{u}}{\\mathrm{g}}$"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU A 18-19",
          "explanation": {
            "formulaUsed": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
            "whyThisValue": "$\\frac{u^{2}}{2 g}, \\frac{u}{g}$।",
            "steps": [
              "১. সর্বাধিক উচ্চতায় পৌঁছানোর সময় $t_{\\text{max}}$: $v = u - gt_{\\text{max}}$0 = u - gt_{\\text{max}}$t_{\\text{max}} = \\frac{u}{g}$ ২. সর্বাধিক উচ্চতা $h_{\\text{max}}$: গতিসূত্র: $v^2 = u^2 - 2gh$0 = u^2 - 2gh_{\\text{max}}$h_{\\text{max}} = \\frac{u^2}{2g}$ ৩. উত্তর (প্রতীকী আকারে): $t_{\\text{max}} = \\frac{u}{g}$, $h_{\\text{max}} = \\frac{u^2}{2g}$ (শুদ্ধি নোট: প্রশ্নে নিস্ক্রিয় শব্দটি OCR/মুদ্রণত্রুটি; প্রকৃত শব্দ নিক্ষিপ্ত। মূল উত্তর (খ) $\\frac{u^2}{2g}, \\frac{u}{g}$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t7:q9",
          "typeId": 40907,
          "formulaIndex": 0,
          "formulaLabel": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
          "prompt": "একটি শূন্য কূপে একটি পাথর খণ্ড ফেললে তা 4 sec-এ কূপের তলদেশে পৌঁছলে কূপের গভীরতা কত মিটার হবে-",
          "options": [
            "78.4",
            "44.1",
            "88.2",
            "87.4"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 24-25",
          "explanation": {
            "formulaUsed": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
            "whyThisValue": "78.4।",
            "steps": [
              "একটি প্রাথমিক বেগ $u=0$ নিয়ে পড়ছে (স্থিরভাবে মুক্তভাবে)। মহাকর্ষীয় ত্বরণ $g=9.8 \\text{ m/s}^2$ ধরি। সময় $t=4\\text{s}$ গভীরতা (উচ্চতা) $h$ বের করতে নিচের সমীকরণ ব্যবহার করি: $h = ut + \\frac{1}{2}gt^2$h = 0 \\cdot 4 + \\frac{1}{2} \\cdot 9.8 \\cdot (4)^2$h = 0.5 \\cdot 9.8 \\cdot 16$h = 4.9 \\cdot 16$h = 78.4 \\text{ m}$ ঐ কূপের গভীরতা = $78.4$ মিটার (প্রায়)।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t7:q10",
          "typeId": 40907,
          "formulaIndex": 0,
          "formulaLabel": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
          "prompt": "যদি একটি কণা V বেগে নিক্ষিপ্ত হয় এবং এর আনুভূমিক পাল্লা সর্বোচ্চ উচ্চতার 4 গুণ হয়, নিক্ষেপণ কোণের মান কত?",
          "options": [
            "30°",
            "45°",
            "60°",
            "90°"
          ],
          "correctIndex": 1,
          "sourceTag": "GST A 23-24",
          "explanation": {
            "formulaUsed": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
            "whyThisValue": "45°।",
            "steps": [
              "এখানে, $R = 4H \\Rightarrow \\frac{v^2 \\sin 2\\alpha}{g} = 4 \\cdot \\frac{v^2 \\sin^2 \\alpha}{2g}$\\Rightarrow 2\\sin\\alpha \\cos\\alpha = 2\\sin^2\\alpha$\\Rightarrow \\cos\\alpha = \\sin\\alpha \\Rightarrow \\tan\\alpha = 1 \\Rightarrow \\alpha = 45^\\circ$ (শুদ্ধি নোট: টাইপ-নোট: এটি প্রাস সংক্রান্ত (Type 6) প্রশ্ন; Chorcha-র মূল শ্রেণিবিন্যাস অনুযায়ী এখানেই রাখা হলো। মূল উত্তর (খ) $45^\\circ$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t7:q11",
          "typeId": 40907,
          "formulaIndex": 0,
          "formulaLabel": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
          "prompt": "0.45 kg এবং 0.90 kg ভরের দুইটি বস্তু যথাক্রমে $h_{1}$ এবং $h_{2}$ উচ্চতা হতে মুক্তভাবে একই গতিশক্তিতে ভূপৃষ্ঠে পড়ল।$\\left| \\frac{h_1}{h_2} \\right| = ?$",
          "options": [
            "$\\frac{3}{5}$",
            "$\\frac{11}{15}$",
            "$\\frac{1}{2}$",
            "$\\frac{2}{1}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
            "whyThisValue": "$\\frac{2}{1}$।",
            "steps": [
              "ধরা যাক, প্রথম বস্তুর ভর (m₁) = 0.45 kg এবং দ্বিতীয় বস্তুর ভর (m₂) = 0.90 kg। বস্তু দুটি যথাক্রমে h₁ এবং h₂ উচ্চতা থেকে মুক্তভাবে একই গতিশক্তিতে ভূপৃষ্ঠে পড়ল। আমরা জানি, মুক্তভাবে পড়ন্ত বস্তুর গতিশক্তি (KE) = বিভব শক্তি (PE) = mgh যেহেতু উভয় বস্তুর গতিশক্তি একই, তাই আমরা লিখতে পারি: KE₁ = KE₂ m₁gh₁ = m₂gh₂ g উভয় পাশে থাকায়, এটি কেটে যায়: m₁h₁ = m₂h₂ এখন, h₁/h₂ এর মান বের করতে হবে: h₁/h₂ = m₂/m₁ মান বসিয়ে পাই: h₁/h₂ = 0.90 kg / 0.45 kg h₁/h₂ = 2 অর্থাৎ, h₁/h₂ = 2/1",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t7:q12",
          "typeId": 40907,
          "formulaIndex": 0,
          "formulaLabel": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
          "prompt": "একটি বস্তু উপর থেকে মুক্তভাবে 4 সেকেন্ডে পড়ল। বস্তুটি শেষের 2 সেকেন্ডে কত ফুট পড়েছিল?",
          "options": [
            "128 ft",
            "16 ft",
            "96 ft",
            "192 ft"
          ],
          "correctIndex": 3,
          "sourceTag": "JnU A 16-17",
          "explanation": {
            "formulaUsed": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
            "whyThisValue": "192 ft।",
            "steps": [
              "প্রদত্ত মানসমূহ: বস্তুটি মোট $4$ সেকেন্ডে পড়েছিল। শেষের $2$ সেকেন্ডে কত ফুট পড়েছিল? সূত্র: $t$ সময়ে অতিক্রান্ত দূরত্ব $h = \\frac{1}{2}gt^2$ যেখানে $g \\approx 32 \\text{ ft/s}^2$। সমাধান: প্রথম $4$ সেকেন্ডে অতিক্রান্ত দূরত্ব: $h_4 = \\frac{1}{2}g(4)^2 = \\frac{1}{2} \\times 32 \\times 16 \\text{ ft} = 16 \\times 16 \\text{ ft} = 256 \\text{ ft}$ প্রথম $(4-2)=2$ সেকেন্ডে অতিক্রান্ত দূরত্ব: $h_2 = \\frac{1}{2}g(2)^2 = \\frac{1}{2} \\times 32 \\times 4 \\text{ ft} = 16 \\times 4 \\text{ ft} = 64 \\text{ ft}$ শেষের $2$ সেকেন্ডে অতিক্রান্ত দূরত্ব: $h = h_4 - h_2 = 256 - 64 \\text{ ft} = 192 \\text{ ft}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t7:q13",
          "typeId": 40907,
          "formulaIndex": 0,
          "formulaLabel": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
          "prompt": "গাছ থেকে 3 kg ভরের একটি নারিকেল নিচের দিকে পড়ে। বাতাসের বাঁধা 7.6 N হলে নারিকেলের মন্দন কত m/s²?",
          "options": [
            "13.6",
            "10.9",
            "7.267",
            "10.6"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "explanation": {
            "formulaUsed": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
            "whyThisValue": "7.267।",
            "steps": [
              "১. অভিকর্ষ বল (Gravitational Force): দড়িরকোণে ওর $m = 3 \\text{ kg}$ অভিকর্ষজ ত্বরণ $g$-এর আদর্শ মান সাধারণত $9.8 \\text{ m/s}^2$ হয়। অভিকর্ষ বল ($F_\\{ \\text{ অভিকর্ষ } \\}$) $= mg$ $F_{\\text{অভিকর্ষ}} = 3 \\text{ kg} \\times 9.8 \\text{ m/s}^2 = \\textbf{29.4 N}$ এই বলটি নিচের দিকে কাজ করে। ২. মোট বল (Net Force): দড়িরকোণের উপর দুটি বল কাজ করে: * অভিকর্ষ বল ($F_\\{ \\text{ অভিকর্ষ } \\}$) – নিচের দিকে। * বাতাসের বাধা ($F_\\{ \\text{ বাধা } \\}$) – উপরের দিকে (গতির বিপরীত দিকে)। মোট বল ($F_\\{ \\text{ মোট } \\}$) $= F_{\\text{অভিকর্ষ}} - F_\\{ \\text{ বাধা } \\}$ মোট বল ($F_\\{ \\text{ মোট } \\}$) $= 29.4 \\text{ N} - 7.6 \\text{ N} = \\textbf{21.8 N}$ এই বলটি নিচের দিকে কাজ করে। নিউটনের দ্বিতীয় সূত্র থেকে, $F_{\\text{মোট}} = ma$ ত্বরণ $(a) = \\frac{F_{\\text{মোট}}}{m}$ $a = \\frac{21.8 \\text{ N}}{3 \\text{ kg}} \\approx \\textbf{7.267 m/s}^2$ (শুদ্ধি নোট: প্রশ্নে মন্দন শব্দটি ব্যবহৃত হলেও ব্যাখ্যায় নির্ণীত মান $7.267\\text{ m/s}^2$ আসলে নারিকেলের নিম্নমুখী লব্ধি ত্বরণ (অভিকর্ষজ ত্বরণ $9.8$ থেকে বাতাসের বাধার কারণে সৃষ্ট মন্দন $7.6/3 \\approx 2.533\\text{ m/s}^2$ বাদ দিয়ে)। এছাড়া ব্যাখ্যায় দড়িরকোণের শব্দটি OCR/টাইপো (নারিকেলের)।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t7:q14",
          "typeId": 40907,
          "formulaIndex": 0,
          "formulaLabel": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
          "prompt": "ভূমি থেকে উলম্ব তলে নিক্ষিপ্ত বস্তু 4s পর পুনরায় ভূমিতে ফিরে আসে। সর্বাধিক উচ্চতা কত হবে?",
          "options": [
            "1.96m",
            "19.6m",
            "196m",
            "123m"
          ],
          "correctIndex": 1,
          "sourceTag": "BUP FST 19 20",
          "explanation": {
            "formulaUsed": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
            "whyThisValue": "19.6m।",
            "steps": [
              "$\\begin{aligned} T & =\\frac{2 u}{g} \\\\ \\Rightarrow 4 & =\\frac{2 u}{9.8} \\\\ \\therefore u & =19.6 \\mathrm{~ms}^{-1} \\\\ H=\\frac{u^{2}}{2 g} & =\\frac{(19.6)^{2}}{2 \\times 9.8} \\\\ & =19.6 \\mathrm{~m}\\end{aligned}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t7:q15",
          "typeId": 40907,
          "formulaIndex": 0,
          "formulaLabel": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
          "prompt": "একটি বস্তু উপর থেকে মুক্তভাবে 4 সেকেন্ডে পড়ল । বস্তুটি শেষের 2 সেকেন্ড কত ফুট পড়েছিল?",
          "options": [
            "128 ft",
            "16 ft",
            "96 ft",
            "192 ft"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 24-25 SET-10",
          "explanation": {
            "formulaUsed": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
            "whyThisValue": "192 ft।",
            "steps": [
              "দূরত্ব $= \\frac{1}{2} \\times 32 \\times 4^2 - \\frac{1}{2} \\times 32 \\times 2^2$ $= 16 (4^2 - 2^2) = 192 \\text{ ft}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t7:q16",
          "typeId": 40907,
          "formulaIndex": 0,
          "formulaLabel": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
          "prompt": "10 m/s বেগে ঊর্ধ্বগামী কোন বেলুন হতে একটি পাথরের টুকরা ফেলে দেয়ার 10 সেকেন্ড পর মাটিতে পড়ে পাথরটি ফেলে দেয়ার সময় বেলুনের উচ্চতা কত ছিলো?",
          "options": [
            "590 m",
            "390 m",
            "49 m",
            "490 m"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 19-20 (Group-1)",
          "explanation": {
            "formulaUsed": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
            "whyThisValue": "390 m।",
            "steps": [
              "যে মুহূর্তে পাথরটি পড়ে যায়, তখন পাথরটি বেলুনের গতিবেগেই, অর্থাৎ, 10 মি./সে. এ উপরের দিকে চলতে থাকে। সুতরাং ঐ মুহূর্তে নিচের দিকে পাথরটির বেগ – 10 মি./সে. এবং সাথে সাথে পাথরটির উপর অভিকর্ষজ ত্বরণ g ক্রিয়াশীল হবে। ধরি, পাথরটি পড়ার মুহূর্তে অনুভূমিক তল থেকে বেলুনটির উচ্চতা h। h=(- 10 x 10) +$\\frac{1}{2}$ x 9.8 x $\\ 10 ²$ [নিচের দিকে ধনাত্মক এবং g = 9.8 মি/সে ধরে] =-100+490 =390m উচ্চতা 390 মিটার (Ans)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t7:q17",
          "typeId": 40907,
          "formulaIndex": 0,
          "formulaLabel": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
          "prompt": "কোনো স্তম্ভের শীর্ষ হতে 19.5 m/sec বেগে খাড়া উপরের দিকে প্রক্ষিপ্ত কোনো বস্তু 5 sec পরে স্তম্ভের পাদদেশে পতিত হলে স্তম্ভের উচ্চতা কত m?",
          "options": [
            "20",
            "25",
            "30",
            "39"
          ],
          "correctIndex": 1,
          "sourceTag": "HC 24, DU A 05-06, অসীম স্যার",
          "explanation": {
            "formulaUsed": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
            "whyThisValue": "25।",
            "steps": [
              "দেওয়া আছে, নিক্ষিপ্ত বেগ,u=19.5 m/s সময়,t=5 অভির্কষজ ত্বরণ,g=9.8 m /s ² তাহলে $\\begin{aligned} h & =-u t+\\frac{1}{2} g t^{2} \\\\ & =-19.5 \\times 5+\\frac{1}{2} \\times 9.8 \\times 5^{2}=25 \\mathrm{~m} \\end{aligned}$ (শুদ্ধি নোট: গণনা যাচাই: $h = -19.5\\times 5 + \\frac{1}{2}\\times 9.8\\times 5^2 = -97.5 + 122.5 = 25.0\\text{ m}$ (সঠিক)।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t7:q18",
          "typeId": 40907,
          "formulaIndex": 0,
          "formulaLabel": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
          "prompt": "প্যারাশুট দিয়ে এক বিমানসেনা 5km উচ্চতা থেকে নেমে এলো। ভূমি স্পর্শের সময় তার ত্বরণ হলো—",
          "options": [
            "$g$",
            "$\\frac{g(R+5 k m)^{2}}{R^{2}}$",
            "0",
            "$\\frac{g R^{2}}{(R+5 k m)^{2}}$"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 03-04",
          "explanation": {
            "formulaUsed": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
            "whyThisValue": "0।",
            "steps": [
              "প্যারাশুট দিয়ে কোনো বস্তু বা ব্যক্তি উপর থেকে নিচে নামলে সে প্রান্তবেগ অর্জন করে ফলে তার কোনো ত্বরণ থাকে না। অর্থাৎ, তার ত্বরণ শূন্য হয় ।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch09-motion-in-plane:t7:q19",
          "typeId": 40907,
          "formulaIndex": 0,
          "formulaLabel": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
          "prompt": "একটি প্রস্তর খন্ডকে 196ms$^{-1}$ বেগে সোজা উপরের দিকে নিক্ষেপ করা হলো। প্রস্তর খন্ডটি প্রাথমিক অবস্থায় ফিরে আসতে সময় লাগবে?",
          "options": [
            "10sec",
            "20sec",
            "30sec",
            "40sec"
          ],
          "correctIndex": 3,
          "sourceTag": "DU A 01-02",
          "explanation": {
            "formulaUsed": "উলম্ব গতি সংক্রান্ত ও পড়ন্ত বস্তু",
            "whyThisValue": "40sec।",
            "steps": [
              "$\\mathrm{T}=\\frac{2 \\mathrm{u}}{\\mathrm{g}}=\\frac{2 \\times 196}{9.8}=40 \\mathrm{sec}$",
              "________________"
            ]
          }
        }
      ]
    }
  ]
};
