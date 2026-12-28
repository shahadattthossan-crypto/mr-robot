import type { FullBankChapterData } from "./types";

export const FULL_BANK_P2_CH06_GEOMETRICAL_OPTICS: FullBankChapterData = {
  "subject": "physics",
  "paper": 2,
  "chapterNumber": 6,
  "chapterId": "p2-ch06-geometrical-optics",
  "chapterNameBn": "জ্যামিতিক আলোকবিজ্ঞান",
  "sourceKind": "full-md",
  "totalMcqCount": 173,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "p2-ch06-geometrical-optics:t1",
      "title": "লেন্সের ক্ষমতা ও তুল্য লেন্স সংক্রান্ত সমস্যাবলী",
      "questions": [
        {
          "typeId": 20601,
          "prompt": "এক ব্যক্তি ত্রুটিপূর্ণ চোখে 50 cm এর অধিক দূরের বস্তু দেখতে পান না। সংশোধিত লেন্সের ক্ষমতা কত হলে তিনি সহজে ও স্পষ্টভাবে দূরের বস্তু দেখতে সক্ষম হবেন?",
          "options": [
            "+2D",
            "-2D",
            "$+\\frac{1}{50}$ D",
            "$-\\frac{1}{50}$ D"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লেন্সের ক্ষমতা ও তুল্য লেন্স সংক্রান্ত সমস্যাবলী",
            "whyThisValue": "প্রশ্নানুসারে, ব্যক্তি 50 cm এর অধিক দূরের বস্তু দেখতে পান না। এর অর্থ হলো, তার চোখের দূরবিন্দুর অবস্থান $50\\text{ cm}$, তাই $v = -50\\text{ cm}$ এবং দূরের বস্তুর জন্য $u = \\infty$। লেন্সের সূত্র: $\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u} = \\frac{1}{-50\\text{ cm}} - \\frac{1}{\\infty} = -\\frac{1}{0.50\\text{ m}}$। সুতরাং $P = \\frac{1}{f} = -2\\text{ D}$। এটি মায়োপিয়া (Myopia) সংশোধনের অবতল লেন্স।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t1:q1",
          "sourceTag": "CU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "লেন্সের ক্ষমতা ও তুল্য লেন্স সংক্রান্ত সমস্যাবলী"
        },
        {
          "typeId": 20601,
          "prompt": "f ফোকাস দূরত্বের দুটি উত্তল লেন্স পরস্পর সংস্পর্শে রাখলে তুল্য ফোকাস দুরত্ব কত?",
          "options": [
            "শূন্য",
            "f/2",
            "f",
            "2f"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লেন্সের ক্ষমতা ও তুল্য লেন্স সংক্রান্ত সমস্যাবলী",
            "whyThisValue": "$F=\\left(\\frac{1}{f}+\\frac{1}{f}\\right)^{-1}=\\frac{f}{2}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t1:q2",
          "sourceTag": "RU C 18-19",
          "formulaIndex": 0,
          "formulaLabel": "লেন্সের ক্ষমতা ও তুল্য লেন্স সংক্রান্ত সমস্যাবলী"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "p2-ch06-geometrical-optics:t2",
      "title": "স্নেলের সুত্র",
      "questions": [
        {
          "typeId": 20602,
          "prompt": "একটি লেন্সের বায়ুতে ফোকাস দূরত্ব 18 cm হলে, পানিতে এর ফোকাস দূরত্ব কত হবে? (${a}\\mu{w} = \\frac{4}{3}$ ও ${a}\\mu{g} = \\frac{3}{2}$)",
          "options": [
            "54 cm",
            "72 cm",
            "36 cm",
            "62 cm"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্নেলের সুত্র",
            "whyThisValue": "লেন্স প্রস্তুতকারকের সূত্র: $\\frac{1}{f} = (\\mu - 1) \\left( \\frac{1}{R_1} - \\frac{1}{R_2} \\right)$। দেওয়া আছে, $f_a = 18\\text{ cm}$, ${a}\\mu{w} = \\frac{4}{3}$ এবং ${a}\\mu{g} = \\frac{3}{2}$। সুতরাং ${w}\\mu{g} = \\frac{{a}\\mu{g}}{{a}\\mu{w}} = \\frac{3/2}{4/3} = \\frac{9}{8}$। অতএব $\\frac{f_w}{f_a} = \\frac{{a}\\mu{g} - 1}{{w}\\mu{g} - 1} = \\frac{3/2 - 1}{9/8 - 1} = \\frac{1/2}{1/8} = 4 \\Rightarrow f_w = 4 \\times 18\\text{ cm} = 72\\text{ cm}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t2:q1",
          "sourceTag": "KhU B 25-26",
          "formulaIndex": 0,
          "formulaLabel": "স্নেলের সুত্র"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "p2-ch06-geometrical-optics:t3",
      "title": "আলোর প্রতিসরণ ও প্রতিফলন",
      "questions": [
        {
          "typeId": 20603,
          "prompt": "20 cm ফোকাস দূরত্বের একটি পাতলা উত্তল লেন্স 30 cm দূরত্বে রাখা একটি বস্তুর বাস্তব প্রতিবিম্ব তৈরি করে। যদি 6 cm পুরুত্ব ও 1.5 প্রতিসরাঙ্ক বিশিষ্ট একটি কাঁচের পাত প্রতিবিম্বের পথে স্থাপন করা হয়, তবে চুড়ান্ত প্রতিবিম্বের অবস্থানে কী পরিবর্তন হবে?",
          "options": [
            "প্রতিবিম্বটি লেন্স থেকে 4 cm দূরে সরে যাবে",
            "প্রতিবিম্বটি লেন্সের দিকে 2 cm কাছে আসবে",
            "প্রতিবিম্বটি লেন্সের দিকে 3 cm কাছে আসবে",
            "প্রতিবিম্বটির অবস্থান অপরিবর্তিত থাকবে"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আলোর প্রতিসরণ ও প্রতিফলন",
            "whyThisValue": "প্রদত্ত মানসমূহ: $f=20\\text{ cm}$, $u=30\\text{ cm}$, কাঁচের পাতের পুরুত্ব $t=6\\text{ cm}$, প্রতিসরাঙ্ক $\\mu=1.5$। লেন্সের সূত্র: $\\frac{1}{f}=\\frac{1}{v}+\\frac{1}{u} \\Rightarrow \\frac{1}{v}=\\frac{1}{20}-\\frac{1}{30}=\\frac{1}{60} \\Rightarrow v=60\\text{ cm}$। সমতল কাঁচের পাতের আপাত পুরুত্ব $= \\frac{t}{\\mu} = \\frac{6}{1.5} = 4\\text{ cm}$। অতএব প্রতিবিম্বের সরণ $\\Delta x = t - \\frac{t}{\\mu} = 6 - 4 = 2\\text{ cm}$। কাঁচের পাত স্থাপনের ফলে প্রতিবিম্বটি লেন্সের দিকে $2\\text{ cm}$ কাছে আসবে। গুরুত্বপূর্ণ পদার্থবিজ্ঞানগত ত্রুটি! অভিসারী আলোকরশ্মি অর্থাৎ বাস্তব প্রতিবিম্বের পথে $t$ পুরুত্ব ও $\\mu$ প্রতিসরাঙ্কের সমান্তরাল কাঁচের পাত রাখলে প্রতিবিম্বটি লেন্সের দিকে নয়, বরং লেন্স থেকে দূরে সরে যায় (সরণ $\\Delta x = t(1 - 1/\\mu) = 6 - 4 = 2,\\text{cm}$, অর্থাৎ $60,\\text{cm}$ থেকে $62,\\text{cm}$)। অপশন খ-তে কাছে আসবে লেখা হয়েছে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t3:q1",
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "formulaIndex": 0,
          "formulaLabel": "আলোর প্রতিসরণ ও প্রতিফলন"
        },
        {
          "typeId": 20603,
          "prompt": "আলোর কোন ঘটনা রংধনু সৃষ্টি ব্যাখ্যা করতে পারে?",
          "options": [
            "ব্যাতিচার",
            "বিচ্ছুরণ",
            "সমবর্তন",
            "অপবর্তন"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আলোর প্রতিসরণ ও প্রতিফলন",
            "whyThisValue": "আলোর বিচ্ছুরণ (dispersion) ঘটনার কারণে রংধনু সৃষ্টি হয়। যখন সূর্যের আলো বৃষ্টির কণার মধ্য দিয়ে যায়, তখন আলোকরশ্মি প্রতিসৃত ও প্রতিফলিত হয়ে এর উপাদান রঙগুলিতে বিভক্ত হয়ে যায়, যা আমরা রংধনু হিসেবে দেখতে পাই।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t3:q2",
          "sourceTag": "JU A 23-24 SET-I",
          "formulaIndex": 0,
          "formulaLabel": "আলোর প্রতিসরণ ও প্রতিফলন"
        },
        {
          "typeId": 20603,
          "prompt": "আলো বক্রপথে অপটিক্যাল ফাইবারের মধ্য দিয়ে সঞ্চালিত হতে পারে। নিম্নের কোন ঘটনাটি একে ব্যাখ্যা করতে পারে?",
          "options": [
            "বিচ্ছুরণ",
            "অপবর্তন",
            "পূর্ণ-অভ্যন্তরীণ প্রতিফলন",
            "ব্যতিচার"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আলোর প্রতিসরণ ও প্রতিফলন",
            "whyThisValue": "পূর্ণ-অভ্যন্তরীণ প্রতিফলন এর মাধ্যমে ব্যাখ্যা করা যায়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t3:q3",
          "sourceTag": "DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "আলোর প্রতিসরণ ও প্রতিফলন"
        },
        {
          "typeId": 20603,
          "prompt": "\"বিপদ সংকেতে সবসময় লাল আলো ব্যাবহৃত হয়\" আলোর কোন নীতির সাহায্যে এটি ব্যখ্যা করা হয়?",
          "options": [
            "আলোর বিক্ষেপণ",
            "আলোর বিচ্ছুরণ",
            "আলোর প্রতিফলন",
            "আলোর প্রতিসরণ"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "আলোর প্রতিসরণ ও প্রতিফলন",
            "whyThisValue": "আলোর বিক্ষেপণ নীতি দিয়ে বিপদে লাল আলোর ব্যবহার ব্যাখ্যা করা যায়। দৃশ্যমান আলোর মধ্যে লাল আলোর তরঙ্গদৈর্ঘ্য সবচেয়ে বেশি বিধায় লাল আলো বায়ুমণ্ডলের অণু-পরমাণু দ্বারা সবচেয়ে কম বিক্ষিপ্ত হয় এবং অন্যান্য রঙের আলোর তুলনায় অনেক দূর থেকে শনাক্ত করা যায়। এছাড়াও কুয়াশা, বৃষ্টি বা ধোঁয়ার মধ্য দিয়েও লাল আলো সহজেই শনাক্ত করা যায়। এই কারণে বিপদ সংকেতে সবসময় লাল আলো ব্যবহৃত হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t3:q4",
          "sourceTag": "RU C 19-20 (Group-1)",
          "formulaIndex": 0,
          "formulaLabel": "আলোর প্রতিসরণ ও প্রতিফলন"
        },
        {
          "typeId": 20603,
          "prompt": "একটি আলোক রশ্মি লম্বভাবে বায়ু হতে পানি মাধ্যমে প্রবেশ করলে প্রতিসরণ কোণ কত হবে?",
          "options": [
            "90°",
            "45°",
            "0°",
            "180°"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আলোর প্রতিসরণ ও প্রতিফলন",
            "whyThisValue": "$0^\\circ$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t3:q5",
          "sourceTag": "RU C 14-15",
          "formulaIndex": 0,
          "formulaLabel": "আলোর প্রতিসরণ ও প্রতিফলন"
        },
        {
          "typeId": 20603,
          "prompt": "একটি আলোকরশ্মি শূন্য মাধ্যমে প্রবেশ করলে এতে-",
          "options": [
            "তরঙ্গদৈর্ঘ্য হ্রাস পায়",
            "কম্পাঙ্ক হ্রাস পায়",
            "তরঙ্গবেগ অপরিবর্তিত থাকবে",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "আলোর প্রতিসরণ ও প্রতিফলন",
            "whyThisValue": "অন্য কোনো মাধ্যম থেকে শূন্য মাধ্যমে প্রবেশ করলে আলোর কম্পাঙ্ক অপরিবর্তিত থাকে, কিন্তু বেগ বৃদ্ধি পেয়ে $c$ হয় এবং $\\lambda = \\frac{v}{f}$ অনুযায়ী তরঙ্গদৈর্ঘ্যও বৃদ্ধি পায়। তাই (ক), (খ), (গ) কোনটিই সঠিক নয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t3:q6",
          "sourceTag": "JU A 17-18 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "আলোর প্রতিসরণ ও প্রতিফলন"
        },
        {
          "typeId": 20603,
          "prompt": "আলোর কোন ধর্মের জন্য ছায়া তৈরি হয়?",
          "options": [
            "প্রতিফলন",
            "প্রতিসরণ",
            "বিচ্ছুরণ",
            "সরল পথে চলন"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "আলোর প্রতিসরণ ও প্রতিফলন",
            "whyThisValue": "সরল পথে চলন",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t3:q7",
          "sourceTag": "RU C 11-12",
          "formulaIndex": 0,
          "formulaLabel": "আলোর প্রতিসরণ ও প্রতিফলন"
        },
        {
          "typeId": 20603,
          "prompt": "বায়ুতে একটি কাচ লেন্সের ফোকাস দূরত্ব 20 সে.মি. হলে পানিতে ফোকাস দূরত্ব হবে (বায়ুতে কাচের প্রতিসরাংক 3/2 এবং পানির প্রতিসরাংক 4/3)",
          "options": [
            "20 সে.মি",
            "20 সে.মি এর চেয়ে বড়",
            "20 সে.মি এর চেয়ে ছোট",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আলোর প্রতিসরণ ও প্রতিফলন",
            "whyThisValue": "${}{w}\\mu{g}=\\frac{{}{a}\\mu{g}}{{}{a}\\mu{w}}=\\frac{3/2}{4/3}=\\frac{9}{8}$। $\\frac{f_{w}}{f_{a}}=\\frac{{}{a}\\mu{g}-1}{{}{w}\\mu{g}-1}=\\frac{3/2-1}{9/8-1}=\\frac{1/2}{1/8}=4 \\therefore f_{w}=4\\times 20=80\\text{ cm}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t3:q8",
          "sourceTag": "JU A 16-17 SET 7",
          "formulaIndex": 0,
          "formulaLabel": "আলোর প্রতিসরণ ও প্রতিফলন"
        },
        {
          "typeId": 20603,
          "prompt": "একটি আলোকরশ্মি 60° কনের একটি কাঁচের প্লেটে আপাতিত হলো। যদি প্রতিফলিত ও প্রতিসরিত রশ্মি একে অপরের উপর লম্ব হয় তবে কাঁচের প্রতিসরাঙ্ক কত হবে?",
          "options": [
            "√3",
            "3/2",
            "√3/2",
            "1/2"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "আলোর প্রতিসরণ ও প্রতিফলন",
            "whyThisValue": "$r=180^{\\circ}-90^{\\circ}-60^{\\circ}=30^{\\circ}$। $\\mu=\\frac{\\sin i}{\\sin r}=\\frac{\\sin 60^{\\circ}}{\\sin 30^{\\circ}}=\\sqrt{3}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t3:q9",
          "sourceTag": "RU H 17-18",
          "formulaIndex": 0,
          "formulaLabel": "আলোর প্রতিসরণ ও প্রতিফলন"
        },
        {
          "typeId": 20603,
          "prompt": "আলোক রশ্মি একটি মাধ্যম হতে অন্য মাধ্যমে প্রবেশ করে প্রতিসরিত হলে আলোক রশ্মির কোন বৈশিষ্ট্যটি পরিবর্তিত হয়েছে?",
          "options": [
            "রং",
            "কম্পাঙ্ক",
            "বেগ",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আলোর প্রতিসরণ ও প্রতিফলন",
            "whyThisValue": "আলোর বেগ পরিবর্তিত হয়েছে",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t3:q10",
          "sourceTag": "RU H 14-15",
          "formulaIndex": 0,
          "formulaLabel": "আলোর প্রতিসরণ ও প্রতিফলন"
        },
        {
          "typeId": 20603,
          "prompt": "পূর্ণ অভ্যন্তরীণ প্রতিফলনের জন্য ঘন মাধ্যমে আপতন কোণ অবশ্যই-",
          "options": [
            "সংকট কোণ অপেক্ষা বড় হতে হবে",
            "সংকট কোণ অপেক্ষা ছোট হতে হবে",
            "সংকট কোণের সমান হতে হবে",
            "উপরের কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "আলোর প্রতিসরণ ও প্রতিফলন",
            "whyThisValue": "পূর্ণ অভ্যন্তরীণ প্রতিফলনের শর্ত: (i) আলোকরশ্মি ঘন মাধ্যম হতে হালকা মাধ্যমে প্রবেশ করতে হবে। (ii) আপতন কোণের মান সংকট কোণ অপেক্ষা বড় হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t3:q11",
          "sourceTag": "JU A 13-14 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "আলোর প্রতিসরণ ও প্রতিফলন"
        },
        {
          "typeId": 20603,
          "prompt": "নিচের কোন বাক্যটি সঠিক নয়?",
          "options": [
            "সংকট কোণে আপতিত রশ্মির প্রতিসরণ কোণ সমকোণ",
            "মরীচিকা কারণ পূর্ণঅভ্যন্তরীণ প্রতিফলন",
            "আলো হালকা মাধ্যম থেকে ঘন মাধ্যমে প্রতিসরিত হলে পূর্নঅভ্যন্তরীণ প্রতিফলন হয়",
            "স্নেলের সূত্র আলোর প্রতিফলনের সাথে সম্পর্কিত"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আলোর প্রতিসরণ ও প্রতিফলন",
            "whyThisValue": "আলোর পূর্ণ অভ্যন্তরীণ প্রতিফলনের জন্য শর্তাবলী: (i) আলোকরশ্মি ঘন মাধ্যম হতে হালকা মাধ্যমে প্রবেশ করতে হবে। (ii) আপতন কোণ সংকট কোণ অপেক্ষা বড় হতে হবে। অপশন ঘ)-তেও মুদ্রণত্রুটি রয়েছে: স্নেলের সূত্র আলোর প্রতিসরণের সাথে সম্পর্কিত, প্রতিফলনের সাথে নয়। তবে মূল অসত্য বিবৃতি হিসেবে Chorcha-এর চিহ্নিত উত্তর গ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t3:q12",
          "sourceTag": "JU A 12-13 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "আলোর প্রতিসরণ ও প্রতিফলন"
        },
        {
          "typeId": 20603,
          "prompt": "আলোকরশ্মি ঘন হতে হালকা মাধ্যমে প্রবেশ করলে কোনটি সঠিক?",
          "options": [
            "r",
            "r=i",
            "r>i",
            "r>θC"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আলোর প্রতিসরণ ও প্রতিফলন",
            "whyThisValue": "$r > i$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t3:q13",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "আলোর প্রতিসরণ ও প্রতিফলন"
        },
        {
          "typeId": 20603,
          "prompt": "আলো ঘন হতে লঘুতর মাধ্যমে প্রবেশ কালে প্রতিসৃত রশ্মি-",
          "options": [
            "অভিলম্ব হতে দূরে সরে যায়",
            "অভিলম্বের নিকটবর্তি হয়",
            "দিক পরিবর্তন করে না",
            "বিভেদতল ঘেঁষে যায়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "আলোর প্রতিসরণ ও প্রতিফলন",
            "whyThisValue": "আলোক রশ্মি হালকা মাধ্যম থেকে ঘন মাধ্যমে যাওয়ার সময় প্রতিসরিত রশ্মি অভিলম্বের দিকে সরে যায়, অর্থাৎ $i>r$। আলোক রশ্মি ঘন মাধ্যম হতে হালকা মাধ্যমে যাওয়ার সময় প্রতিসরিত রশ্মি অভিলম্ব থেকে দূরে সরে যায়, অর্থাৎ $i<r$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t3:q14",
          "sourceTag": "JU A 11-12 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "আলোর প্রতিসরণ ও প্রতিফলন"
        },
        {
          "typeId": 20603,
          "prompt": "আপতন কোণ সংকট কোণের সমান হলে প্রতিসরণ কোণ কত ?",
          "options": [
            "0°",
            "θc",
            "90°",
            "45°"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আলোর প্রতিসরণ ও প্রতিফলন",
            "whyThisValue": "প্রতিসরণ কোণ $90^\\circ$ হলে আপতন কোণকে সংকট কোণ বলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t3:q15",
          "sourceTag": "JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "আলোর প্রতিসরণ ও প্রতিফলন"
        },
        {
          "typeId": 20603,
          "prompt": "মরুভূমিতে মরীচিকা সৃষ্টির কারণ, আলোর-",
          "options": [
            "প্রতিফলন",
            "প্রতিসরণ",
            "পূর্ণ অভ্যন্তরীণ প্রতিফলন",
            "বিচ্ছুরণ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আলোর প্রতিসরণ ও প্রতিফলন",
            "whyThisValue": "মরীচিকার মূল কারণ পূর্ণ অভ্যন্তরীণ প্রতিফলন।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t3:q16",
          "sourceTag": "RU F 11-12",
          "formulaIndex": 0,
          "formulaLabel": "আলোর প্রতিসরণ ও প্রতিফলন"
        },
        {
          "typeId": 20603,
          "prompt": "কোনটি মৌলিক বর্ণ নয়?",
          "options": [
            "লাল",
            "সবুজ",
            "হলুদ",
            "আসমানী"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আলোর প্রতিসরণ ও প্রতিফলন",
            "whyThisValue": "হলুদ একটি মৌলিক বর্ণ নয়। মৌলিক বর্ণগুলো হলো লাল, সবুজ এবং নীল। হলুদ বর্ণটি লাল এবং সবুজ আলোর মিশ্রণে তৈরি হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t3:q17",
          "sourceTag": "RU G 16-17",
          "formulaIndex": 0,
          "formulaLabel": "আলোর প্রতিসরণ ও প্রতিফলন"
        },
        {
          "typeId": 20603,
          "prompt": "প্রতিফলক দূরবীক্ষণ যন্ত্র নয় কোনটি?",
          "options": [
            "নিউটন",
            "গ্যালিলিও",
            "হার্সেল",
            "গ্রেগরি"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আলোর প্রতিসরণ ও প্রতিফলন",
            "whyThisValue": "গ্যালিলিওর দূরবীক্ষণ যন্ত্রে লেন্স ব্যবহার করে প্রতিবিম্ব তৈরি করা হয়। তাই এটি একটি প্রতিসরণ দূরবীক্ষণ যন্ত্র। সুতরাং, প্রতিফলক দূরবীক্ষণ যন্ত্র নয়— গ্যালিলিওর দূরবীক্ষণ যন্ত্র।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t3:q18",
          "sourceTag": "RU G 15-16",
          "formulaIndex": 0,
          "formulaLabel": "আলোর প্রতিসরণ ও প্রতিফলন"
        },
        {
          "typeId": 20603,
          "prompt": "একটি জলাশয়ের প্রকৃত গভীরতা 12m যদি পানির প্রতিসরাঙ্ক $\\frac{4}{3}$ হয়, আপাত গভীরতা কত?",
          "options": [
            "4.5m",
            "0.5m",
            "4.9m",
            "9m"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "আলোর প্রতিসরণ ও প্রতিফলন",
            "whyThisValue": "$\\mu=\\frac{u}{v} \\therefore v=\\frac{u}{\\mu}=\\frac{12}{4/3}=9\\text{ m}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t3:q19",
          "sourceTag": "DU A 01-02",
          "formulaIndex": 0,
          "formulaLabel": "আলোর প্রতিসরণ ও প্রতিফলন"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "p2-ch06-geometrical-optics:t4",
      "title": "প্রতিসরনাংক সংক্রান্ত",
      "questions": [
        {
          "typeId": 20604,
          "prompt": "একটি স্থির পুকুরের পানির উপর থেকে 2.0 মিটার গভীরে একটি ছোট মাছ অবস্থান করছে। মাছরাঙা পাখির নিকট ঐ ছোট মাছটিকে কতটুকু গভীরে মনে হবে? উল্লেখ্য বায়ুর সাপেক্ষে পানির প্রতিসরাঙ্ক 1.33.",
          "options": [
            "1.75 m",
            "1.45 m",
            "1.50 m",
            "1.65 m"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "আমরা জানি, প্রতিসরাঙ্ক $\\mu = \\frac{h}{h'}$। এখানে প্রকৃত গভীরতা $h = 2.0\\text{ m}$, $\\mu = 1.33$। সুতরাং আপাত গভীরতা $h' = \\frac{2.0}{1.33} \\approx 1.5038\\text{ m} \\approx 1.50\\text{ m}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q1",
          "sourceTag": "JnU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "একটি বিশেষ ধরনের পানি ও বিশেষ ধরনের কাচের প্রতিসরাঙ্ক যথাক্রমে 1.2 এবং 1.8 হলে, ঐ কাচে আলোর বেগ কত? (বিশেষ ধরনের পানিতে আলোর বেগ $2.4 \\times 10^8\\text{ ms}^{-1}$)",
          "options": [
            "$3.6 \\times 10^8\\text{ ms}^{-1}$",
            "$0.9 \\times 10^8\\text{ ms}^{-1}$",
            "$1.5 \\times 10^8\\text{ ms}^{-1}$",
            "$1.6 \\times 10^8\\text{ ms}^{-1}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\mu_w = 1.2$, $\\mu_g = 1.8$, $v_w = 2.4 \\times 10^8\\text{ ms}^{-1}$। আমরা জানি $\\mu_w v_w = \\mu_g v_g \\Rightarrow v_g = \\frac{1.2 \\times 2.4 \\times 10^8}{1.8} = 1.6 \\times 10^8\\text{ ms}^{-1}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q2",
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "পানি ও কাঁচের প্রতিসরণাঙ্ক যথাক্রমে 1.33 এবং 1.50 হলে কাঁচে আলোর বেগ কত? পানিতে আলোর বেগ 2.28×108 ms-1",
          "options": [
            "2.02×108 ms-1",
            "2.28×108 ms-1",
            "2.82×108 ms-1",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$c = v_w \\times n_w = 2.28 \\times 10^8 \\times 1.33 = 3.0324 \\times 10^8\\text{ ms}^{-1}$। কাঁচে আলোর বেগ $v_g = \\frac{c}{n_g} = \\frac{3.0324 \\times 10^8}{1.50} = 2.0216 \\times 10^8\\text{ ms}^{-1} \\approx 2.02 \\times 10^8\\text{ ms}^{-1}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q3",
          "sourceTag": "CU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "বায়ু সাপেক্ষে পানি ও কাঁচের প্রতিসরণাঙ্ক যথাক্রমে 4/3 ও 3/2 হলে কাঁচ সাপেক্ষে পানির প্রতিসরণাঙ্ক হবে-",
          "options": [
            "3/2",
            "2",
            "8/9",
            "9/8"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "${}g\\mu{w} = {}g\\mu{a} \\times {}a\\mu{w} = \\frac{1}{{}a\\mu{g}} \\times {}a\\mu{w} = \\frac{2}{3} \\times \\frac{4}{3} = \\frac{8}{9}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q4",
          "sourceTag": "GST A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "বাতাসের প্রতিসরাংক 1 এবং পানির 1.33 পানিতে আলোর বেগ নির্ণয় কর।",
          "options": [
            "$3 \\times 10^{8} \\mathrm{~m} / \\mathrm{s}$",
            "$1.33 \\times 10^{8} \\mathrm{~m} / \\mathrm{s}$",
            "$2.25 \\times 10^{8} \\mathrm{~m} / \\mathrm{s}$",
            "$1 \\times 10^{8} \\mathrm{~m} / \\mathrm{s}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "${}{w}\\eta{a}=\\frac{\\eta_{a}}{\\eta_{w}}=\\frac{C_{w}}{C_{A}} \\Rightarrow \\frac{1}{1.33}=\\frac{C_{w}}{3 \\times 10^{8}} \\therefore C_{w}=2.25 \\times 10^{8} \\mathrm{~ms}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q5",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "কোন পুকুরের তলদেশে একটি মাছকে খাড়াভাবে দেখলে 3 m নিচে দেখা যায়। পানির প্রতিসরাঙ্ক 4/3 হলে, পুকুরটির প্রকৃত গভীরতা কত?",
          "options": [
            "2.25 m",
            "2.67 m",
            "1.33 m",
            "4.0 m"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "প্রকৃত দৈর্ঘ্য, $l_0 = l \\times \\mu = 3 \\times \\frac{4}{3} = 4\\text{ m}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q6",
          "sourceTag": "RU C 24-25",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "বায়ু ও হীরকের মধ্যকার সংকট কোণ 25°। হীরকের প্রতিসরাঙ্ক কত?",
          "options": [
            "2",
            "2.5",
            "2.546",
            "2.366"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\frac{1}{\\sin 25^\\circ}=\\frac{\\mu_d}{\\mu_a} \\Rightarrow \\mu_d = \\frac{1}{\\sin 25^\\circ} = 2.366$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q7",
          "sourceTag": "JnU A 17-18, DU A 07-08",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "একটি জলাশয় এর প্রকৃত গভীরতা যদি 6 m.পানির প্রতিসরাঙ্ক $\\frac{4}{3}$ হয় তবে এর আপাত গভীরতা কত?",
          "options": [
            "4m",
            "5m",
            "4.5m",
            "5.5m"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\mu=\\frac{u}{v} \\Rightarrow v=\\frac{6}{4/3}=4.5\\text{ m}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q8",
          "sourceTag": "JnU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "পানির প্রতিসরাঙ্ক 1.3 হলে পানিতে আলোর বেগ কত? [শূন্যস্থান এ আলোর বেগ 3 × 108 m/s]",
          "options": [
            "3.33 × 108m/s",
            "2.31 × 108m/s",
            "2 × 108m/s",
            "4.31 × 108m/s"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$n = \\frac{c}{v} \\Rightarrow v = \\frac{c}{n} = \\frac{3 \\times 10^8}{1.3} \\approx 2.31 \\times 10^8\\text{ m/s}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q9",
          "sourceTag": "JnU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "শূন্যস্থানে আলোর বেগ $3 \\times 10^{8} \\mathrm{~ms}^{-1}$ হলে 1.5 প্রতিসরাংকের একটি তরলে আলোর বেগ কত?",
          "options": [
            "$2 \\times 10^{8} \\mathrm{~ms}^{-1}$",
            "$4.5 \\times 10^{3} \\mathrm{~ms}^{-1}$",
            "$3 \\times 10^{8} \\mathrm{~ms}^{-1}$",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$v = \\frac{c}{n} = \\frac{3 \\times 10^8}{1.5} = 2 \\times 10^8\\text{ ms}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q10",
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "পানি ও গ্লিসারিনের প্রতিসরাংক যথাক্রমে 1.33 এবং 1.47। এদের সংকট কোণ-",
          "options": [
            "sin-1(1.33/1.47)",
            "sin-1(1.47/1.33)",
            "tan-1(1.33/1.47)",
            "tan-1(1.47/1.33)"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\sin \\theta_{c}=\\frac{\\mu_{w}}{\\mu_{g}} \\Rightarrow \\theta_{c}=\\sin ^{-1}\\left(\\frac{1.33}{1.47}\\right)$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q11",
          "sourceTag": "JU A 10-11 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "একটি পুকুর 6 ফুট গভীর । পানির প্রতিসরণাঙ্ক 1.33 হলে গভীরতা কত মনে হবে?",
          "options": [
            "7.98 ft",
            "4.10 ft",
            "0.22 ft",
            "4.5 ft"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\mu = \\frac{l}{l'} \\Rightarrow 1.33 = \\frac{6}{l'} \\therefore l' = 4.5\\text{ ft}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q12",
          "sourceTag": "তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "একটি সমবাহু ত্রিভুজের প্রতিসরাঙ্ক √2 এর ন্যূণতম বিচ্যুতি কোণ কত?",
          "options": [
            "30°",
            "45°",
            "40°",
            "60°"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\mu=\\frac{\\sin \\left(\\frac{A+\\delta_m}{2}\\right)}{\\sin \\frac{A}{2}} \\Rightarrow \\sqrt{2}=\\frac{\\sin \\left(\\frac{60^\\circ+\\delta_m}{2}\\right)}{\\sin 30^{\\circ}} \\Rightarrow \\sin \\left(\\frac{60^\\circ+\\delta_m}{2}\\right)=\\frac{1}{\\sqrt{2}} \\Rightarrow \\frac{60^\\circ+\\delta_m}{2}=45^\\circ \\therefore \\delta_m=30^{\\circ}$ প্রশ্নে মুদ্রণত্রুটি রয়েছে: সমবাহু ত্রিভুজের এর স্থলে সমবাহু প্রিজমের হবে। হিসাব ও উত্তর ক) 30° সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q13",
          "sourceTag": "MBSTU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "আলোর তরঙ্গদৈর্ঘ্য ও মাধ্যমের প্রতিসরাঙ্কের মধ্যে সম্পর্ক কোনটি?",
          "options": [
            "${}{a}\\mu{b}=\\frac{\\lambda_{b}}{\\lambda_{a}}$",
            "${}{a}\\mu{b}=\\frac{\\lambda_{a}}{\\lambda_{b}}$",
            "${}{a}\\mu{b}=\\lambda_{a}\\lambda_{b}$",
            "${}{a}\\mu{b}=\\sqrt{\\frac{\\lambda_{b}}{\\lambda_{a}}}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "${}{a}\\mu{b}=\\frac{c_{a}}{c_{b}}=\\frac{f\\lambda_{a}}{f\\lambda_{b}}=\\frac{\\lambda_{a}}{\\lambda_{b}}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q14",
          "sourceTag": "CU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "সঙ্কট কোণ ও প্রতিসরাঙ্কের মধ্যে সম্পর্ক কোনটি?",
          "options": [
            "$\\mu=\\sin \\theta_{c}$",
            "$\\frac{\\mu}{2}=\\sin \\theta_{c}$",
            "$\\mu=\\frac{1}{\\sin \\theta_{c}}$",
            "$\\sin \\theta_{c}=2\\mu$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "প্রতিসরাঙ্ক $= \\frac{1}{\\sin \\theta_c}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q15",
          "sourceTag": "CU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "পানি সাপেক্ষে কাঁচের প্রতিসরাংক $\\frac{9}{8}$ । বায়ু সাপেক্ষে কাঁচের প্রতিসরাংক $\\frac{3}{2}$। বায়ু সাপেক্ষে পানির প্রতিসরাংক কত?",
          "options": [
            "1.44",
            "1.34",
            "1.54",
            "1.33"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "${}{a}\\mu{w} \\times {}{w}\\mu{g} \\times {}{g}\\mu{a}=1 \\Rightarrow {}{a}\\mu{w} \\times \\frac{9}{8} \\times \\frac{2}{3}=1 \\Rightarrow {}{a}\\mu{w}=\\frac{4}{3}=1.33$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q16",
          "sourceTag": "CU A 13-14, DAT 13-14",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "বায়ুসাপেক্ষে কাচের প্রতিসরণাঙ্ক 1.5। বায়ুতে এক আলোক বছর 7.5 × 1012 km, হলে কাচে এক আলোক বছরের মান কত হবে?",
          "options": [
            "$3 \\times 10^{12}$ km",
            "$6.47 \\times 10^{12}$ km",
            "$4 \\times 10^{12}$ km",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "${}{a}\\mu{g} = \\frac{c_a}{c_g} = \\frac{d_a}{d_g} \\Rightarrow d_g = \\frac{d_a}{{}{a}\\mu{g}} = \\frac{7.5 \\times 10^{12}}{1.5} = 5 \\times 10^{12}\\text{ km}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q17",
          "sourceTag": "JU A 24-25 SET-10",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "একটি আলোক রশ্মি আলোকীয় ঘন মাধ্যম হতে হালকা মাধ্যমে ভ্রমন করে।এ দু'টি মাধ্যমের জন্য সংকট কোণ c হলে এ রশ্মির সর্বোচ্চ বিচ্যূতি কত?",
          "options": [
            "2π-2c",
            "π-c",
            "π -2c",
            "2c"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "সর্বোচ্চ বিচ্যুতি ঘটে পূর্ণ অভ্যন্তরীণ প্রতিফলনের ঠিক উপর মুহূর্তে, অর্থাৎ যখন আপতন কোণ সংকট কোণের সমান ($i = c$) হয়। পূর্ণ অভ্যন্তরীণ প্রতিফলনের ক্ষেত্রে বিচ্যুতি কোণের সূত্র: $\\delta = \\pi - 2i$। সুতরাং $i = c$ বসালে সর্বোচ্চ বিচ্যুতি $\\delta_{max} = \\pi - 2c$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q18",
          "sourceTag": "CU-A 19-20 Set-1",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "কাগজের ভার হিসাবে ব্যবহৃত একটি পুরু কাঁচ (প্রতিসরাঙ্ক 1.5) খণ্ডের উপর থেকে খাড়া নিচের দিকে তাকালে কাগজের উপর একটি দাগ কাঁচের উপর প্রান্ত থেকে 6 cm নিচে দেখা যায়। কাচ খণ্ডটির পুরুত্ব কত?",
          "options": [
            "4cm",
            "6cm",
            "9cm",
            "12cm"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "আমরা জানি, প্রতিসরাঙ্ক $\\mu =$ প্রকৃত দূরত্ব / আপাত দূরত্ব। এখানে আপাত দূরত্ব $= 6\\text{ cm}$, $\\mu = 1.5 \\Rightarrow$ প্রকৃত দূরত্ব $= 1.5 \\times 6 = 9\\text{ cm}$ (খণ্ডটির পুরুত্ব)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q19",
          "sourceTag": "DU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "একটি প্রিজমের প্রিজম কোণ 60° এবং প্রতিসরাংক 1.48। প্রিজমটির ন্যূনতম বিচ্যুতি কোণ কত?",
          "options": [
            "45°",
            "34°",
            "35.46°",
            "41.39°"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$n=\\frac{\\sin \\left(\\frac{A + D_m}{2}\\right)}{\\sin \\left(\\frac{A}{2}\\right)} \\Rightarrow 1.48 = \\frac{\\sin\\left(\\frac{60^\\circ + D_m}{2}\\right)}{\\sin 30^\\circ} \\Rightarrow \\sin\\left(\\frac{60^\\circ + D_m}{2}\\right) = 0.74 \\Rightarrow \\frac{60^\\circ + D_m}{2} \\approx 47.73^\\circ \\Rightarrow D_m \\approx 35.46^\\circ$ (ব্যাখ্যায় $47.85^\\circ$ ও $35.7^\\circ$ লেখা আছে)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q20",
          "sourceTag": "CU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "কাঁচ ও পানির সাথে শূন্য মাধ্যমের সংযােগস্থলের জন্য সংকটকোণ যথাক্রমে θ1, ও θ2 l পানি ও কাঁচের সংযােগস্থলের জন্য সংকট কোণের মান কেমন হবে? [µg=3/2, µw= 4/3]",
          "options": [
            "θ2 -এর চেয়ে কম",
            "θ1 ও θ2 এর মধ্যবর্তী",
            "θ2 -এর চেয়ে বেশি",
            "θ1 -এর চেয়ে কম"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "সংকট কোনের মান হবে ৯/৮ যা থেটা ২ এর চেয়ে বেশি ব্যাখ্যায় গুরুতর ত্রুটি! $\\frac{9}{8}$ হলো পানি সাপেক্ষে কাঁচের প্রতিসরাঙ্ক (${}_w\\mu_g$), সংকট কোণ নয়। প্রকৃত সংকট কোণ $\\theta_c = \\sin^{-1}(8/9) \\approx 62.73^\\circ$, যা $\\theta_2 = \\sin^{-1}(3/4) \\approx 48.59^\\circ$ অপেক্ষা বড়। মূল উত্তর গ সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q21",
          "sourceTag": "RU C 20-21 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "একটি কাচ স্ল্যাবের সংকট কোণ 60° হলে কাচ উপাদানের প্রতিসরাঙ্ক হবে-",
          "options": [
            "$\\frac{1}{\\sqrt{2}}$",
            "$\\sqrt{2}$",
            "$\\frac{\\sqrt{3}}{2}$",
            "$\\frac{2}{\\sqrt{3}}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\mu=\\frac{1}{\\sin\\theta_c}=\\frac{1}{\\sin 60^\\circ}=\\frac{2}{\\sqrt{3}}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q22",
          "sourceTag": "DU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "কাঁচ ও হীরকের প্রতিসরাঙ্ক যথাক্রমে 3/2 এবং 5/2। কাঁচ ও হীরকের মধ্যে সংকট কোণ কত?",
          "options": [
            "$\\sin^{-1}(3/2)$",
            "$\\sin^{-1}(2/3)$",
            "$\\sin^{-1}(3/5)$",
            "$\\sin^{-1}(5/3)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\frac{3/2}{5/2}=\\sin \\theta_{c} \\therefore \\theta_c=\\sin^{-1}\\left(\\frac{3}{5}\\right)$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q23",
          "sourceTag": "RU C 20-21 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "বায়ুতে আলোর বেগ $3.0\\times 10^8\\text{ m/s}$। বায়ু সাপেক্ষে কাচের প্রতিসরাঙ্ক $1.5$ হলে কাচে আলোর বেগ হবে -",
          "options": [
            "$1.5\\times 10^8\\text{ m/s}$",
            "$2.0\\times 10^8\\text{ m/s}$",
            "$3.0\\times 10^8\\text{ m/s}$",
            "$4.5\\times 10^8\\text{ m/s}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "${}_a\\mu_g=\\frac{c_a}{c_g}\\Rightarrow c_g=\\frac{c_a}{{}_a\\mu_g}=\\frac{3\\times 10^8}{1.5}=2\\times 10^8\\text{ m/s}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q24",
          "sourceTag": "DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "পানির প্রতিসরাঙ্ক $\\frac{4}{3}$ হলে, পানিতে আলোর বেগের মান কত?",
          "options": [
            "$2.25 \\times 10^{8} \\mathrm{cms}^{-1}$",
            "$2.25 \\times 10^{8} \\mathrm{ms}^{-1}$",
            "$2.25 \\times 10^{-8} \\mathrm{ms}^{-1}$",
            "$2.25 \\times 10^{-8} \\mathrm{cms}^{-1}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "${}a\\mu_w=\\frac{V_a}{V_w} \\Rightarrow \\frac{4}{3}=\\frac{3 \\times 10^{8}}{V{w}} \\Rightarrow V_{w}=2.25 \\times 10^{8}\\text{ ms}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q25",
          "sourceTag": "CU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "কাঁচ মাধ্যমে কোন বর্ণের আলোর বেগ সর্বনিম্ন?",
          "options": [
            "বেগুনী",
            "নীল",
            "সবুজ",
            "লাল"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\frac{\\mu_{2}}{\\mu_{1}}=\\frac{C_{1}}{C_{2}}=\\frac{\\lambda_{1}}{\\lambda_{2}}$। যে আলোক তরঙ্গের তরঙ্গদৈর্ঘ্য বড় তার বেগ বেশি হবে, আর যার তরঙ্গদৈর্ঘ্য ছোট তার বেগ কম হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q26",
          "sourceTag": "RU C 18-19",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "একটি পুকুরের তলদেশে অবস্থিত কোন মাছের দিকে খাড়াভাবে তাকালে মাছটির দূরত্ব 3m মনে হয়। পুকুরটির প্রকৃত গভীরতা কত?(পানির প্রতিসারাংক-1.33)",
          "options": [
            "4.99 m",
            "5.99 m",
            "3.99 m",
            "3.33 m"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "প্রতিসরাঙ্ক $\\mu =$ প্রকৃত গভীরতা ($u$) / আপাত গভীরতা ($v$) $\\Rightarrow 1.33 = \\frac{u}{3} \\Rightarrow u = 3.99\\text{ m}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q27",
          "sourceTag": "CU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "পানির প্রতিসরাঙ্ক $1.3$ হলে, পানিতে আলোর বেগ কত? শূন্য স্থানে আলোর বেগ $3\\times 10^8\\text{ ms}^{-1}$.",
          "options": [
            "$3.0\\times 10^8\\text{ m/s}$",
            "$2.31\\times 10^8\\text{ m/s}$",
            "$2.0\\times 10^8\\text{ m/s}$",
            "$4.4\\times 10^8\\text{ m/s}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$c_w=\\frac{3\\times 10^8}{1.3}=2.31\\times 10^8\\text{ ms}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q28",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "পানি সাপেক্ষে কাচের প্রতিসরাঙ্ক 9/8. বায়ু সাপেক্ষে কাচের প্রতিসরাঙ্ক 3/2 হলে বায়ুর সাপেক্ষে পানির প্রতিসরাঙ্ক কত?",
          "options": [
            "2/3",
            "4/5",
            "4/3",
            "3/4"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "${}_w\\mu_g=\\frac{{}_a\\mu_g}{{}_a\\mu_w}\\Rightarrow {}_a\\mu_w=\\frac{{}_a\\mu_g}{{}_w\\mu_g}=\\frac{3/2}{9/8}=\\frac{4}{3}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q29",
          "sourceTag": "DU A 12-13, প্রামাণিক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "একটি সমবাহু প্রিজমের উপাদানের প্রতিসরাঙ্ক $\\sqrt{2}$, এর ন্যূনতম বিচ্যুতি কোন কত ডিগ্রী?",
          "options": [
            "45°",
            "40°",
            "30°",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\mu=\\sqrt{2}$ হলে $A=60^{\\circ}, \\delta_{m}=30^{\\circ}, I=45^{\\circ}, \\theta_{c}=45^{\\circ}, \\delta=15^{\\circ}$ ট্যাগে JU A 18-10 সম্ভবত মুদ্রণত্রুটি (সম্ভাব্য JU A 18-19); মূল ট্যাগ অপরিবর্তিত। হিসাব ও উত্তর গ) 30° সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q30",
          "sourceTag": "JU A 18-10 SET D",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "পানি ও গ্লিসারিনের প্রতিসরাঙ্ক যথাক্রমে 1.33 ও 1.47 । এদের মধ্যকার সংকট কোণ কত?",
          "options": [
            "$60^\\circ 9'$",
            "$69^\\circ 4'$",
            "$64^\\circ 47'$",
            "$60^\\circ 42'$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\theta_c=\\sin^{-1}\\left(\\frac{1.33}{1.47}\\right)=64^\\circ 47'$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q31",
          "sourceTag": "DU A 11-12, JnU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "একটি পুকুর 10m গভীর। পানির প্রতিসরাঙ্ক যদি 1.33 হয়, তবে পুকুরের আপাত গভীরতা কত?",
          "options": [
            "13.3 m",
            "7.52 m",
            "7.8 m",
            "10 m"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "${}_a\\mu_w =$ প্রকৃত গভীরতা / আপাত গভীরতা $\\Rightarrow 1.33 = \\frac{10\\text{ m}}{}$ $\\therefore$ আপাত গভীরতা $= 7.52\\text{ m}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q32",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "কাচ ও হীরকের প্রতিসরাঙ্ক যথাক্রমে 1.5 এবং 2.5। কাচ ও হীরকের মধ্যে সংকট কোণ-",
          "options": [
            "26.50°",
            "36.87°",
            "47.75°",
            "51.25°"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\sin(\\theta_c) = \\frac{n_2}{n_1} = \\frac{1.5}{2.5} = 0.6 \\Rightarrow \\theta_c = \\sin^{-1}(0.6) \\approx 36.87^\\circ$। সুতরাং, কাচ ও হীরকের মধ্যে সংকট কোণ হলো $36.87^\\circ$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q33",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "কাচের মধ্যে একটি আলোকরশ্মি কাচ-পানি বিভেদ তলের উপর আপতিত হলো । আপতন কোণ 50° হলে প্রতিসরণ কোণ কত হবে? কাচ এবং পানি প্রতিসরাঙ্ক যথাক্রমে 1.5 এবং 1.33।",
          "options": [
            "75.5°",
            "51.2°",
            "69.3°",
            "59.8°"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "${}_g\\mu_w=\\frac{\\sin 50^\\circ}{\\sin r} \\Rightarrow \\frac{{}_a\\mu_w}{{}_a\\mu_g}=\\frac{\\sin 50^\\circ}{\\sin r} \\Rightarrow \\sin r = \\sin 50^\\circ \\times \\frac{1.5}{1.33} \\therefore r = 59.76^\\circ$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q34",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "একটি পুকুর $6$ ফুট গভীর। পানির প্রতিসরাঙ্ক $1.33$ হলে পুকুরের আপাত গভীরতা কত?",
          "options": [
            "7.98 ft",
            "4.10 ft",
            "0.22 ft",
            "4.51 ft"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "প্রতিসরাঙ্ক $\\mu =$ প্রকৃত গভীরতা / আপাত গভীরতা $\\Rightarrow 1.33 = \\frac{6}{h'} \\Rightarrow h' = 4.511\\text{ ft}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q35",
          "sourceTag": "HSTU B Unit 18-19, Set B1, DU A 09-10",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "দুইটি মাধ্যমের প্রতিসরাঙ্ক অনুপাত 0.5 হলে হালকা মাধ্যমের সাপেক্ষে ঘন মাধ্যমের সংকট কোণ কত হবে ?",
          "options": [
            "30°",
            "45°",
            "60°",
            "90°"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\mu = 0.5 = \\frac{\\sin i}{\\sin r} \\Rightarrow 0.5 = \\frac{\\sin i}{\\sin 90^\\circ} \\Rightarrow \\sin i = 0.5 \\Rightarrow i = \\sin^{-1}(0.5) = 30^\\circ$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q36",
          "sourceTag": "RU H 15-16",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "বায়ুর সাপেক্ষে কাঁচের প্রতিসরাঙ্ক 3/2। বায়ুতে আলোকের তরঙ্গ দৈর্ঘ্য 4800Å হলে কাঁচে কত হবে?",
          "options": [
            "7200Å",
            "3200Å",
            "4200Å",
            "5400Å"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "বায়ু সাপেক্ষে কাঁচের প্রতিসরাঙ্ক, ${}_a\\mu_g = \\frac{\\lambda_a}{\\lambda_g} \\Rightarrow \\frac{3}{2} = \\frac{4800}{\\lambda_g} \\Rightarrow \\lambda_g = 3200\\text{ \\AA}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q37",
          "sourceTag": "JU A 14-15 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "শূন্য মাধ্যম সাপেক্ষে বায়ুর প্রতিসরাংক 1.0003। শূন্য মাধ্যম ও বায়ুতে আলোর বেগের অনুপাত কত হবে?",
          "options": [
            "1:1",
            "1.0003:1",
            "1:1.0003",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "${}_0\\mu_a = \\frac{C_0}{C_a} \\Rightarrow 1.0003 = \\frac{C_0}{C_a} \\therefore C_0 : C_a = 1.0003 : 1$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q38",
          "sourceTag": "JU A 14-15 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "পানি দ্বারা পূর্ন 0.4m গভীর একটি বালতির তলদেশে একটি কয়েন আছে। খাড়াভাবে তাকালে কয়েনটি কত নিচে মনে হবে? (পানির প্রতিসরাঙ্ক 4/3)",
          "options": [
            "0.3",
            "0.4",
            "0.1",
            "0.7"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\mu = \\frac{u}{v} \\Rightarrow v = \\frac{u}{\\mu} = \\frac{0.4}{4/3} = 0.3$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q39",
          "sourceTag": "RU H 13-14",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "3 মিটার গভীর একটি পুকুরের তলদেশ প্রকৃত অবস্থান হতে কত উপরে দেখা যাবে?(পানির প্রতিসরাংক =1.33)",
          "options": [
            "0.4777m",
            "0.8444m",
            "0.7444",
            "0.8484m"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\mu =$ প্রকৃত গভীরতা / আপাত গভীরতা $\\Rightarrow$ আপাত গভীরতা $= \\frac{3}{1.33} = 2.26\\text{ m}$। ব্যবধান $= 3 - 2.26 = 0.74\\text{ m}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q40",
          "sourceTag": "JU A 13-14 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "শূন্যস্থানে আলোর বেগ 3 × 10^(8 )ms^(-1 )হলে 1.5 প্রতিসরাংকের একটি তরলে আলোর বেগ কত?",
          "options": [
            "2 × 10^(8) ms^(-1)",
            "0.5 × 10^(8) ms^(-1)",
            "4.5 × 10^(8) ms^(-1)",
            "3 × 10^(8) ms^(-1)"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$n = \\frac{c}{v} \\Rightarrow v = \\frac{c}{n} = \\frac{3 \\times 10^8}{1.5} = 2 \\times 10^8\\text{ ms}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q41",
          "sourceTag": "RU H 12-13",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "পানির সাপেক্ষে কাচের প্রতিসরণাঙ্ক 9/8. বায়ুর সাপেক্ষে কাচের প্রতিসরণাঙ্ক 3/2. বায়ু সাপেক্ষে পানির প্রতিসরণাঙ্ক কত?",
          "options": [
            "2/3",
            "4/5",
            "3/2",
            "4/3"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "${}_w\\mu_g \\times {}_g\\mu_a \\times {}_a\\mu_w = 1 \\Rightarrow \\frac{9}{8} \\times \\frac{1}{3/2} \\times {}_a\\mu_w = 1 \\therefore {}_a\\mu_w = \\frac{4}{3}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q42",
          "sourceTag": "RU F 14-15",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "বায়ু ও হীরকের মধ্যকার সংকট কোণ 25° হলে হীরকের প্রতিসরাঙ্ক কত?",
          "options": [
            "$\\sin 25^\\circ$",
            "$1.33/\\sin 25^\\circ$",
            "$1/(1.33\\sin 25^\\circ)$",
            "$1/\\sin 25^\\circ$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "${}_a\\mu_b = \\frac{1}{\\sin \\theta_c} \\Rightarrow \\frac{\\mu_b}{\\mu_a} = \\frac{1}{\\sin 25^\\circ} \\Rightarrow \\mu_b = \\frac{1}{\\sin 25^\\circ}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q43",
          "sourceTag": "JU A 10-11 SET 1, প্রামাণিক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "বায়ু থেকে অন্য কোনো মাধ্যমের ভিতর একটি আলোক রশ্মি প্রবেশ করার পর তার বেগ $15\\%$ হ্রাস পায়। ঐ মাধ্যমের প্রতিসরাঙ্ক হল-",
          "options": [
            "$1.50$",
            "$1.33$",
            "$1.21$",
            "$1.18$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "বেগ হ্রাস পেয়েছে $15\\%$, অর্থাৎ $v = 85\\%$ of $c = 0.85c$। $\\therefore$ প্রতিসরাঙ্ক $n = \\frac{c}{v} = \\frac{1}{0.85} = 1.176 \\approx 1.18$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q44",
          "sourceTag": "SB 15, DU A 06-07",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "পানি ও গ্লিসারিনের প্রতিসরাঙ্ক 1.33 এবং 1.47, এদের মধ্যেকার সঙ্কট কোণ কত?",
          "options": [
            "45°",
            "70.26°",
            "64.82°",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\frac{1.33}{1.47}=\\sin \\theta_c \\therefore \\theta_c = 64.79^\\circ$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q45",
          "sourceTag": "RU F 13-14",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "পানি ও কাঁচের পরম প্রতিসরাঙ্ক যথাক্রমে 1.33 এবং 1.5 হলো, পানির সাপেক্ষে কাঁচের প্রতিসরাঙ্ক হবে ?",
          "options": [
            "1.13",
            "1.5",
            "1.33",
            "1.693"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "${}_w\\mu_g = \\frac{\\mu_g}{\\mu_w} = \\frac{1.5}{1.33} = 1.13$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q46",
          "sourceTag": "DU A 04-05",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "বায়ুর সাপেক্ষে কাঁচের প্রতিসরাঙ্ক 1.06 এবং বায়ু সাপেক্ষে পানির প্রতিসরাঙ্ক 1.3 হলে, পানির সাপেক্ষে কাঁচের প্রতিসরাঙ্ক হলো-",
          "options": [
            "0.83",
            "1.05",
            "1.20",
            "0.63"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "${}_a\\mu_g \\times {}_g\\mu_w \\times {}_w\\mu_a = 1 \\Rightarrow 1.06 \\times \\frac{1}{{}_w\\mu_g} \\times \\frac{1}{1.3} = 1 \\therefore {}_w\\mu_g = 0.83$ সঠিক অনুপাত $\\frac{1.06}{1.3} \\approx 0.8154$ (ব্যাখ্যায় 0.83 লেখা হয়েছে; নিকটতম অপশন ক) 0.83)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q47",
          "sourceTag": "DU A 03-04",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "6.65m গভীর একটি পুকুর পানিতে ভর্তি। পানির প্রতিসরাঙ্ক 1.33 হলে, পুকুরের তলদেশ কত উপরে দেখা যাবে?",
          "options": [
            "6m",
            "20m",
            "5m",
            "10m"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\mu = \\frac{u}{v} \\Rightarrow 1.33 = \\frac{6.65}{v} \\therefore v = 5\\text{ m}$ উত্তর-কি ও প্রশ্নগত অসঙ্গতি! প্রশ্নে চাওয়া হয়েছে পুকুরের তলদেশ কত উপরে দেখা যাবে অর্থাৎ উপরের সরণ $\\Delta d = d - d' = 6.65 - 5 = 1.65,\\text{m}$। কিন্তু Chorcha-এর চিহ্নিত উত্তর গ) 5m হলো পুকুরের আপাত গভীরতা ($d' = 6.65/1.33 = 5,\\text{m}$), সরণ নয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q48",
          "sourceTag": "DU A 03-04",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "অস্তগামীসূর্য দেখার জন্য পানির ভিতর থেকে একটি মাছকে অভিলম্ভের সাপেক্ষে যে কোণে দৃষ্টিপাত করতে হবে তা হলো।",
          "options": [
            "57.55°",
            "48.75°",
            "34.75°",
            "34.75°"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\sin \\theta_c = \\frac{1}{\\mu} \\Rightarrow \\theta_c = \\sin^{-1}\\left(\\frac{1}{1.33}\\right) = 48.75^\\circ$ প্রশ্নে মুদ্রণত্রুটি (অভিলম্ভের $\\to$ অভিলম্বের) এবং অপশন গ) ও ঘ) একই (34.75°) মুদ্রিত হয়েছে। সঠিক উত্তর খ) 48.75°।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q49",
          "sourceTag": "DU A 02-03",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "একটি আলোকরশ্মির তরঙ্গ দৈর্ঘ্য বায়ুতে 480 nm হলে, কাঁচে (u=1.5) তরঙ্গদৈর্ঘ্য হবে-",
          "options": [
            "400 nm",
            "380 nm",
            "320 nm",
            "120 nm"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\frac{\\lambda_1}{\\lambda_2} = \\frac{\\mu_2}{\\mu_1} \\Rightarrow \\frac{480}{\\lambda_2} = \\frac{1.5}{1} \\therefore \\lambda_2 = 320\\text{ nm}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q50",
          "sourceTag": "DU A 02-03",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "কোন রঙের বিচ্যুতি সবথেকে বেশি?",
          "options": [
            "হলুদ",
            "লাল",
            "বেগুনি",
            "কমলা"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "লাল আলোর প্রতিসরাঙ্ক কম তাই বিচ্যুতি কম। বেগুনি আলোর প্রতিসরাঙ্ক বেশি তাই বিচ্যুতি বেশি।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q51",
          "sourceTag": "RU G 15-16",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "বাতাসের সাপেক্ষে হীরকের প্রতিসরাঙ্ক 2.42। হীরক বাতাস সীমানার সংকট কোণ কত?",
          "options": [
            "24.2°",
            "42.2°",
            "48°",
            "40°"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "$\\frac{1}{\\sin \\theta_c} = 2.42 \\Rightarrow \\sin \\theta_c = \\frac{1}{2.42} \\therefore \\theta_c = 24.2^\\circ$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q52",
          "sourceTag": "DU A 01-02",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        },
        {
          "typeId": 20604,
          "prompt": "পানি ও গ্লিসারিনের প্রতিসরণাঙ্ক যথাক্রমে 1.33 ও 1.47। এদের মধ্যকার সংকট কোণ কত?",
          "options": [
            "60°9'",
            "69°87'",
            "64°47'",
            "60°42'"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিসরনাংক সংক্রান্ত",
            "whyThisValue": "দেওয়া আছে, পানির প্রতিসরণাঙ্ক $\\mu_w = 1.33$, গ্লিসারিনের প্রতিসরণাঙ্ক $\\mu_g = 1.47$। স্নেলের সূত্র অনুযায়ী $\\sin\\theta_c = \\frac{\\mu_w}{\\mu_g} = \\frac{1.33}{1.47} = 0.9048 \\therefore \\theta_c = \\sin^{-1}(0.9048) \\approx 64.79^\\circ \\approx 64^\\circ 47'$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t4:q53",
          "sourceTag": "DU A 00-01, তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিসরনাংক সংক্রান্ত"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "p2-ch06-geometrical-optics:t5",
      "title": "লেন্স ও দর্পণ",
      "questions": [
        {
          "typeId": 20605,
          "prompt": "লেন্সের সামনে খুব কাছাকাছি আঙুল রেখে অপরদিক থেকে দেখলে যদি আঙুলের সোজা ও বিবর্ধিত বিম্ব গঠিত হয় তবে লেন্সটি কোন প্রকারের?",
          "options": [
            "উত্তল লেন্স",
            "অবতল লেন্স",
            "সমতল লেন্স",
            "সবগুলোই সঠিক"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "উত্তল লেন্সে বস্তু যখন আলোক কেন্দ্র ও প্রধান ফোকাসের মধ্যে থাকে, তখন বস্তুর একটি সোজা, বিবর্ধিত এবং অবাস্তব প্রতিবিম্ব গঠিত হয়। অবতল লেন্সে সর্বদা সোজা, খর্বাকার এবং অবাস্তব বিম্ব গঠিত হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q1",
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি দ্বি-অবতল লেন্সের বক্রতার ব্যাসার্ধ যথাক্রমে 30 cm ও 20 cm। লেন্সের উপাদানের প্রতিসরাঙ্ক 1.5 হলে এর ফোকাস দূরত্ব-",
          "options": [
            "-20 cm",
            "-22 cm",
            "-24 cm",
            "-26 cm"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "$\\frac{1}{f} = (\\mu - 1) \\left( \\frac{1}{r_1} - \\frac{1}{r_2} \\right) = (1.5 - 1)\\left(\\frac{1}{-30} - \\frac{1}{+20}\\right) = -\\frac{1}{2} \\times \\frac{5}{60} \\Rightarrow f = -24\\text{ cm}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q2",
          "sourceTag": "GST A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি স্ফেরোমিটারের তিন পায়ের মধ্যবর্তী গড় দূরত্ব $2.4 \\text{ cm}$। এর সাহায্যে একটি উত্তল লেন্সের গভীরতা পরিমাপ করে $0.125 \\text{ cm}$ পাওয়া গেল। লেন্সটির বক্রতার ব্যাসার্ধ কত?",
          "options": [
            "3.65 cm",
            "3.68 cm",
            "7.74 cm",
            "3.58 cm"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "সূত্র: $R = \\frac{l^2}{6h} + \\frac{h}{2}$। এখানে $l = 2.4\\text{ cm}$, $h = 0.125\\text{ cm}$। $R = \\frac{(2.4)^2}{6 \\times 0.125} + \\frac{0.125}{2} = \\frac{5.76}{0.75} + 0.0625 = 7.68 + 0.0625 = 7.7425\\text{ cm}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q3",
          "sourceTag": "GST A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি উভোত্তল লেন্সের দুই পৃষ্ঠের বক্রতার ব্যাসার্ধ যথাক্রমে 15cm এবং 30cm. লেন্সটির ফোকাস দূরত্ব 20cm হলে, এর উপাদানের প্রতিসরাঙ্ক কত?",
          "options": [
            "0.5",
            "1.5",
            "2.5",
            "3.5"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "$\\frac{1}{f}=(\\mu-1)\\left(\\frac{1}{r_1}-\\frac{1}{r_2}\\right) \\Rightarrow \\mu = \\frac{1}{20\\left(\\frac{1}{15}-\\frac{1}{-30}\\right)} + 1 = 1.5$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q4",
          "sourceTag": "KhU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি উত্তল লেন্সের ফোকাস দূরত্ব (focal length) 0.5m হলে লেন্সটির ক্ষমতা-",
          "options": [
            "+2 D",
            "0 D",
            "-2 D",
            "0.5 D"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "ক্ষমতা, $P=\\frac{1}{f}=\\frac{1}{0.5}=+2\\text{ D}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q5",
          "sourceTag": "CU A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "অবতল দর্পনে বক্রতার কেন্দ্রে বস্তু স্থাপন করলে প্রতিবিম্ব সমান হবে-",
          "options": [
            "বক্রতার কেন্দ্রে",
            "ফোকাস বিন্দুতে",
            "অসীমে",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "লক্ষ্যবস্তু বক্রতার কেন্দ্রে থাকলে অবস্থান: বক্রতার কেন্দ্রে, প্রকৃতি: সদ ও উল্টো, আকৃতি: লক্ষ্যবস্তুর সমান।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q6",
          "sourceTag": "BUP FST 19 20",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "গাড়ী ও মোটর সাইকেলের প্রতিফলক হিসেবে কোন ধরনের দর্পণ ব্যবহার করা হয়?",
          "options": [
            "উত্তল দর্পণ",
            "অবতল দর্পণ",
            "সমতল দর্পণ",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "গাড়িতে ও মোটর সাইকেলে উত্তল দর্পণ ব্যবহৃত হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q7",
          "sourceTag": "CU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "কোনটি স্নেলের সূত্র?",
          "options": [
            "$\\frac{\\sin i}{\\sin r}=\\frac{\\mu_a}{\\mu_b}$",
            "$\\frac{\\sin i}{\\sin r}=\\frac{\\mu_b}{\\mu_a}$",
            "$\\frac{\\sin i}{\\sin r}=\\sqrt{\\frac{\\mu_b}{\\mu_a}}$",
            "$\\frac{\\sin i}{\\sin r}=\\sqrt{\\frac{\\mu_a}{\\mu_b}}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "স্নেলের সূত্র: $\\frac{\\sin i}{\\sin r} = \\frac{\\mu_b}{\\mu_a}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q8",
          "sourceTag": "CU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি গোলীয় দর্পণের $15\\ \\text{cm}$ সামনে লক্ষ্যবস্তু স্থাপন করলে $30\\ \\text{cm}$ পেছনে বিম্ব গঠিত হয়। দর্পণটির ফোকাস দূরত্ব কত?",
          "options": [
            "$10 \\mathrm{~cm}$",
            "15 cm",
            "20 cm",
            "30 cm"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "দর্পণের পেছনে বিম্ব মানে অবাস্তব বিম্ব, তাই $u = 15\\text{ cm}$, $v = -30\\text{ cm}$। $\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v} = \\frac{1}{15} - \\frac{1}{30} = \\frac{1}{30} \\therefore f = 30\\text{ cm}$ (অবতল দর্পণ)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q9",
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "$F$ ফোকাস দূরত্ব বিশিষ্ট দুটি উত্তল লেন্সকে পরস্পরের সংস্পর্শে রাখলে তাদের মিলিত ফোকাস দূরত্ব কত হবে?",
          "options": [
            "$4F$",
            "$2F$",
            "$F/2$",
            "$F$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "$\\frac{1}{F'}=\\frac{1}{F}+\\frac{1}{F}=\\frac{2}{F} \\Rightarrow F'=\\frac{F}{2}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q10",
          "sourceTag": "DU A 17-18, প্রামাণিক স্যার, butex colleges 18-19, BUTEX college 18-19",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "'-50 D' ক্ষমতা বিশিষ্ট একটি অবতল লেন্সের ফোকাস দূরত্ব কত ?",
          "options": [
            "0.02m",
            "0.20m",
            "0.25m",
            "-0.02m"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "$f = \\frac{1}{P} = -\\frac{1}{50} = -0.02\\text{ m}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q11",
          "sourceTag": "CU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি উত্তল লেন্সের ফোকাস দূরত্ব 100 cm হলে লেন্সটির ক্ষমতা হবে?",
          "options": [
            "$P=100\\ D$",
            "$P=\\frac{1}{100}D$",
            "$P=\\frac{1}{10}D$",
            "$1D$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "ফোকাস দূরত্ব $f = 100\\text{ cm} = 1\\text{ m}$। ক্ষমতা $P = \\frac{1}{f} = \\frac{1}{1} = 1\\text{ D}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q12",
          "sourceTag": "DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "25cm ফোকাস দূরত্ব বিশিষ্ট উত্তল লেন্স থেকে কত দূরে বস্তু স্থাপন করলে বাস্তব বিম্বের আকার বস্তুটির 5 গুন হবে?",
          "options": [
            "30 cm",
            "5cm",
            "10cm",
            "20cm"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "$v = 5u$; $\\frac{1}{25} = \\frac{1}{u} + \\frac{1}{5u} \\therefore u = 30\\text{ cm}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q13",
          "sourceTag": "KUET 10-11, CU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "বাস্তব এবং লক্ষ্য বস্তুর সমান বিম্ব পেতে হলে অবতল দর্পনের সাপেক্ষে লক্ষ্য বস্তুতে কোথায় রাখতে হবে?",
          "options": [
            "বক্রতার কেন্দ্রে",
            "অসীম দূরত্বে",
            "কেন্দ্র এবং ফোকাসের মধ্যবর্তী স্থানে",
            "দর্পন ও ফোকাসের মাঝে"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "$2f$ দূরত্বে: বস্তু = বিম্ব",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q14",
          "sourceTag": "CU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি লেন্স দ্বারা সৃষ্ট বাস্তব বিম্ব লক্ষ্যবস্তুর আকারের দ্বিগুণ এবং লেন্স থেকে 120cm দূরে অবস্থিত। লেন্সটির ক্ষমতা কত?",
          "options": [
            "1.25D",
            "2.25D",
            "2.5D",
            "none of the above"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "বিবর্ধন $|m|=\\frac{v}{u} \\Rightarrow u=\\frac{1.2}{2}=0.6\\text{ m}$। $\\therefore P = \\frac{1}{f} = \\frac{1}{1.2} + \\frac{1}{0.6} = \\frac{3}{1.2} = 2.5\\text{ D}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q15",
          "sourceTag": "JU A 20-21 SET A",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "16 cm ফোকাস দূরত্ব বিশিষ্ট উত্তল লেন্স থেকে কত দূরে বস্তু স্থাপন করলে বাস্তব বিম্বের আকার বস্তুর আকারের দ্বিগুণ হবে?",
          "options": [
            "24 cm",
            "16 cm",
            "8 cm",
            "32 cm"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "$f = 16\\text{ cm}$, $m = |v/u| = 2 \\Rightarrow v = 2u$। $\\frac{1}{16} = \\frac{1}{u} + \\frac{1}{2u} = \\frac{3}{2u} \\therefore u = 24\\text{ cm}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q16",
          "sourceTag": "DU A 01-02",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "1.6 প্রতিসরাঙ্ক বিশিষ্ট একটি সমোত্তল লেন্সের বক্রতার ব্যাসার্ধ 60 cm। ফোকাস দূরত্ব কত?",
          "options": [
            "50 cm",
            "100 cm",
            "200 cm",
            "96 cm"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "সমোত্তল লেন্সের $R_1 = 60\\text{ cm}$, $R_2 = -60\\text{ cm}$, $\\mu = 1.6$। $\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right) = 0.6 \\times \\left(\\frac{1}{60} + \\frac{1}{60}\\right) = \\frac{1}{50} \\therefore f = 50\\text{ cm}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q17",
          "sourceTag": "JU A 18-19 SET A, তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি ঘরের বিপরীত দুটি দেয়ালের মধ্যবর্তী দূরত্ব 4 m. একটি দেয়ালে একটি অবতল দর্পণ লাগানো আছে । দর্পণ হতে 2.5 m. দূরে একটি বস্তু রাখলে তার প্রতিবিম্ব বিপরীত দেয়ালে গঠিত হয়। দর্পণের ফোকাস দূরত্ব কত?",
          "options": [
            "2.5 m",
            "1.54 m",
            "1.44 m",
            "2.25 m"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "$\\frac{1}{u}+\\frac{1}{v}=\\frac{1}{f} \\Rightarrow \\frac{1}{f}=\\frac{1}{2.5}+\\frac{1}{4} \\Rightarrow f=1.54\\text{ m}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q18",
          "sourceTag": "DU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "পিছনের যানবাহন দেখার জন্য গাড়িতে কোন ধরনের দর্পন ব্যবহার করা হয়?",
          "options": [
            "অবতল",
            "সমতল",
            "উত্তল",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "উত্তল লেন্স আতসি কাচ হিসেবে ব্যবহৃত হয় ব্যাখ্যায় অপ্রাসঙ্গিক তথ্য! প্রশ্নে গাড়ির উত্তল দর্পণ জানতে চাওয়া হয়েছে, কিন্তু ব্যাখ্যায় উত্তল লেন্স আতসি কাচ সম্পর্কে লেখা হয়েছে। মূল উত্তর গ) উত্তল সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q19",
          "sourceTag": "RU C 13-14",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি বস্তুকে অবতল দর্পণ থেকে 18 cm দূরে স্থাপন করা হলো। ফোকাস দূরত্ব কত হলে 5 গুণ বিবর্ধিত প্রতিবিম্ব পাওয়া যাবে?",
          "options": [
            "18 cm",
            "15 cm",
            "25 cm",
            "23 cm"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "$f=\\frac{mu}{1+m}=\\frac{5\\times 18}{6}=15\\text{ cm}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q20",
          "sourceTag": "DU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "অসীম ফোকাসিং এর ক্ষেত্রে একটি নভোদুরবিক্ষণ যন্ত্রের অভিলক্ষ্য ও অভিনেত্রের মধ্যবর্তী দূরত্ব 100cm ও বিবর্ধন 4. অভিনেত্রের ফোকাস দূরত্ব -",
          "options": [
            "50cm",
            "25cm",
            "20cm",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "নভোদূরবীক্ষণ যন্ত্রের বিবর্ধন $m=\\frac{f_0}{f_e} \\Rightarrow 4=\\frac{f_0}{f_e} \\Rightarrow f_0=4f_e$। নলের দৈর্ঘ্য $L=f_0+f_e \\Rightarrow 100=5f_e \\Rightarrow f_e=20\\text{ cm}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q21",
          "sourceTag": "JU A 15-16 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "অসীম ফোকাসিং-এর ক্ষেত্রে একটি নভোদূরবীক্ষণ যন্ত্রের অভিলক্ষ্য ও অভিনেত্রের মধ্যবর্তী দূরত্ব 80 cm। যদি অভিলক্ষ্যের ফোকাস দূরত্ব 60 cm হয়, তবে যন্ত্রটির বিবর্ধন কত?",
          "options": [
            "2",
            "6",
            "3",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "নলের দৈর্ঘ্য $L = f_o + f_e \\Rightarrow 80 = 60 + f_e \\Rightarrow f_e = 20\\text{ cm}$। অসীম ফোকাসিং-এর ক্ষেত্রে বিবর্ধন $M = \\frac{f_o}{f_e} = \\frac{60}{20} = 3$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q22",
          "sourceTag": "JU A 15-16 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি উত্তল লেন্স এর 20cm সামনে একটি বস্তু রাখা আছে এবং লেন্সের বিপরীত পাশে ঠিক 20cm দূরে বস্তুটির একটি বাস্তব প্রতিবিম্ব দেখা গেল। লেন্সটির ফোকাস দূরত্ব কত?",
          "options": [
            "40cm",
            "20cm",
            "10cm",
            "15cm"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "$\\frac{1}{v}+\\frac{1}{u}=\\frac{1}{f} \\Rightarrow \\frac{1}{f}=\\frac{1}{20}+\\frac{1}{20} \\Rightarrow f=\\frac{20}{2}=10\\text{ cm}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q23",
          "sourceTag": "DU A 09-10",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি গোলকীয় দর্পণ হতে 0.11 দূরে একটি বস্তু রাখা হল এবং এর প্রতিবিম্ব দর্পণের একই পার্শে 0.31 m দূরে গঠিত হলো। দর্পণটি কী ধরনের?",
          "options": [
            "সমতল",
            "অবতল",
            "উত্তল",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "অবাস্তব ও বস্তুর আকারের চেয়ে বড় প্রতিবিম্ব হলে দর্পণটি অবতল। এখানে বিবর্ধন $m = \\frac{v}{u} = \\frac{0.31}{0.11} = 2.8 > 1$, তাই অবতল দর্পণ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q24",
          "sourceTag": "JU A 14-15 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "অবতল দর্পণে প্রধান লক্ষ্যবস্তু প্রধান ফোকাসে থাকলে বিম্বের আকার হবে-",
          "options": [
            "খর্বিত",
            "অত্যন্ত খর্বিত",
            "বিবর্ধিত",
            "অত্যন্ত বিবর্ধিত"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "অত্যন্ত বিবর্ধিত হবে",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q25",
          "sourceTag": "JU A 14-15 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "2m এবং 3m ফকাস দূরত্বের দুইটি অবতল লেন্স সংযুক্ত করলে উৎপন্ন লেন্সের ক্ষমতা কত?",
          "options": [
            "-5/6D",
            "+5/6D",
            "-6/5D",
            "+6/5D"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "অবতল লেন্সের $f$ ঋণাত্মক হয়। $P_1 = -\\frac{1}{2}$, $P_2 = -\\frac{1}{3} \\therefore P = P_1 + P_2 = -\\frac{1}{2} - \\frac{1}{3} = -\\frac{5}{6}\\text{ D}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q26",
          "sourceTag": "JU A 14-15 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একজন ছাত্র ত্রুটিপূর্ণ চোখে 0.50 m এর অধিক দূরের বস্তু দেখতে পাই না। সংশোধিত লেন্সের ক্ষমতা কত হলে সে সহজে ও স্পষ্টভাবে দূরের সব বস্তুকে দেখতে সক্ষম হবে?",
          "options": [
            "-2D",
            "+2D",
            "- 1/2 D",
            "+ 1/2 D"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "$\\frac{1}{f}=\\frac{1}{u}+\\frac{1}{v} \\Rightarrow P=\\frac{1}{-0.5}+\\frac{1}{\\infty}=-2\\text{ D}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q27",
          "sourceTag": "JU A 14-15 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "গোলীয় দর্পণের ফোকাস দূরত্ব এর বক্রতার ব্যাসার্ধের-",
          "options": [
            "সমান",
            "অর্ধেক",
            "দ্বিগুণ",
            "চার গুণ"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "অবতল বা উত্তল অর্থাৎ যেকোনো গোলীয় দর্পণের ফোকাস দূরত্ব বক্রতার ব্যাসার্ধের অর্ধেক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q28",
          "sourceTag": "JU A 14-15 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি উত্তল লেন্সের ফোকাস দূরত্ব 10 cm। এর প্রধান ছেদ থেকে বাম দিকে 15 cm দূরে একটি মোমবাতি রাখা আছে। মোমবাতির প্রতিবিম্ব সম্পর্কে নিচের কোনটি সঠিক?",
          "options": [
            "বাস্তব, লেন্সের ডানদিকে বিবর্ধিত, উল্টো",
            "বাস্তব, লেন্সের ডানদিকে, বিবর্ধিত, সিধা",
            "বাস্তব, লেন্সের ডানদিকে, খর্বিত, উল্টো",
            "অবাস্তব, লেন্সের বামদিকে, বিবর্ধিত, সিধা"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "$f = +10\\text{ cm}$, $u = -15\\text{ cm}$। $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f} \\Rightarrow \\frac{1}{v} = \\frac{1}{10} - \\frac{1}{15} = \\frac{1}{30} \\Rightarrow v = +30\\text{ cm}$। বিবর্ধন $m = \\frac{v}{u} = \\frac{30}{-15} = -2$। সুতরাং প্রতিবিম্বটি বাস্তব, লেন্সের ডানদিকে, বিবর্ধিত এবং উল্টো হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q29",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি স্লাইড প্রোজেক্টরের উত্তল লেন্সের ফোকাস দূরত্ব $20\\ cm$। এই প্রোজেক্টর $5\\ cm^2$ ক্ষেত্রফল বিশিষ্ট স্লাইডকে বিবর্ধন করে পর্দার উপরে তার ক্ষেত্রফল $0.8\\ m^2$ করতে পারে । প্রোজেক্টরের লেন্স থেকে স্লাইডের দূরত্ব নির্ণয় কর ।",
          "options": [
            "20 cm",
            "21 cm",
            "21.5 cm",
            "20.5 cm"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "ক্ষেত্রফল বিবর্ধন $= \\frac{0.8\\text{ m}^2}{5\\text{ cm}^2} = \\frac{8000}{5} = 1600$। রৈখিক বিবর্ধন $m = \\sqrt{1600} = 40 \\Rightarrow v = 40u$। লেন্স সূত্র: $\\frac{1}{20} = \\frac{1}{u} + \\frac{1}{40u} = \\frac{41}{40u} \\therefore u = \\frac{41 \\times 20}{40} = 20.5\\text{ cm}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q30",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "কোন ব্যক্তি আয়নায় নিজেকে আপাদমস্তক দেখতে চাইলে আয়নার দৈর্ঘ্য নূন্যতম কত হওয়া উচিত?",
          "options": [
            "ব্যক্তির দৈর্ঘ্যর দ্বিগুণ",
            "ব্যক্তি ও আয়নার মাঝে দূরত্বের উপর নির্ভরশীল",
            "ব্যক্তির দৈর্ঘ্যর অর্ধেক",
            "ব্যক্তির দৈর্ঘ্যর সমান"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "কোনো ব্যক্তি আয়নায় নিজেকে আপাদমস্তক দেখতে চাইলে আয়নার দৈর্ঘ্য ন্যূনতম ব্যক্তির দৈর্ঘ্যের অর্ধেক হওয়া উচিত।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q31",
          "sourceTag": "RU H 11-12",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি উত্তল দর্পণের ফোকাস দূরত্ব 10cm মেরু হতে 15cm রে একটি যন্ত্র স্থাপন করা হল। প্রতিবিম্বের অবস্থান ও প্রকৃতি-",
          "options": [
            "দর্পণের পশ্চাতে ও অবাস্তব",
            "দর্পণের সামনে ও বাস্তব",
            "দর্পণের পশ্চাতে ও বাস্তব",
            "দর্পণের সামনে ও বাস্তব"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "$\\frac{1}{f}=\\frac{1}{u}+\\frac{1}{v} \\Rightarrow \\frac{1}{v}=\\frac{1}{u}-\\frac{1}{f}=\\frac{1}{15}-\\frac{1}{-10} \\therefore v=6\\text{ cm}$ ব্যাখ্যায় চিহ্ন-প্রথার (sign convention) ভুল! বাস্তব-ধনাত্মক প্রথায় উত্তল দর্পণের জন্য $f = -10,\\text{cm}$, $u = +15,\\text{cm}$, তাই $\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u} = \\frac{1}{-10} - \\frac{1}{15} = -\\frac{1}{6} \\Rightarrow v = -6,\\text{cm}$ (দর্পণের পশ্চাতে ও অবাস্তব)। ব্যাখ্যায় উল্টোভাবে $\\frac{1}{u} - \\frac{1}{f}$ লেখা হয়েছে। মূল উত্তর ক সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q32",
          "sourceTag": "JU A 11-12 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "সমোত্তল ও সমাবতল লেন্সে আলোক কেন্দ্রের অবস্থান কোথায়?",
          "options": [
            "লেন্সের ভেতর",
            "বক্রতলের মেরুতে",
            "লেন্সের বাইরে",
            "লেন্সের ভেতরে মধ্য বিন্দুতে"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "সমোত্তল ও সমাবতল লেন্সে দুই তলের বক্রতা ব্যাসার্ধ সমান। তাই আলোক কেন্দ্র লেন্সের জ্যামিতিক কেন্দ্রে, অর্থাৎ মুখ্য অক্ষের ওপর দুই তলের ঠিক মাঝখানে (লেন্সের ভেতরে মধ্য বিন্দুতে) থাকে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q33",
          "sourceTag": "ইসহাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "এক ব্যক্তি একটি বিবর্ধক কাচ চোখের খুব নিকটে ধরে দেখল কাঁচটির বিবর্ধন ক্ষমতা 12 । চোখের সুস্পষ্ট দর্শনের ন্যূনতম 0.25m হলে বিবর্ধক কাচটির ফোকাস দূরত্ব কত?",
          "options": [
            "2.3m",
            "0.23m",
            "0.023m",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "$m=1+\\frac{D}{f} \\Rightarrow 12=1+\\frac{0.25}{f} \\Rightarrow f=0.023\\text{ m}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q34",
          "sourceTag": "JU A 11-12 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "10 cm ফোকাস দূরত্বের একটি অবতল দর্পণের বক্রতা ব্যাসার্ধ কত?",
          "options": [
            "5cm",
            "10 cm",
            "20cm",
            "30cm"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "$r = 2f = 2 \\times 10 = 20\\text{ cm}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q35",
          "sourceTag": "RU F 15-16",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "উত্তল লেন্সে বাস্তব বস্তুর প্রতিবিম্ব -",
          "options": [
            "সর্বদা বাস্তব",
            "সর্বদা অবাস্তব",
            "বাস্তব বা অবাস্তব",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "অবতল লেন্সে অবাস্তব বিম্ব গঠন হয়। উত্তল লেন্সে বাস্তব বা অবাস্তব প্রতিবিম্ব হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q36",
          "sourceTag": "JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি অবতল দর্পণ থেকে 12cm ও 20cm সামনের দুটি বিন্দুকে অনুবন্ধী ফোকাস গণ্য করলে, দর্পণের ফোকাস দূরত্ব কত হবে ?",
          "options": [
            "5.7cm",
            "7.5cm",
            "16cm",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "অনুবন্ধী ফোকাসের জন্য $\\frac{1}{F}=\\frac{1}{f_1}+\\frac{1}{f_2}=\\frac{1}{12}+\\frac{1}{20} \\Rightarrow F=7.5\\text{ cm}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q37",
          "sourceTag": "JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি উত্তল লেন্সের ফোকাস দূরত্ব 10 cm । লেন্সের বাম পাশে, লেন্স হতে 30 cm দূরে একটি বস্তু রাখা হল।প্রতিবিম্বের অবস্থানের ব্যস্তানুপাত অর্থাৎ 1/v হবে-",
          "options": [
            "1/10 - 1/30",
            "1/30 - 1/10",
            "1/30  + 1/10",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "উত্তল লেন্সের জন্য $\\frac{1}{f}=\\frac{1}{u}+\\frac{1}{v} \\Rightarrow \\frac{1}{v}=\\frac{1}{10}-\\frac{1}{30}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q38",
          "sourceTag": "JU A 10-11 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি ঘরের বিপরীত দু'দেয়ালের মধ্যে দূরত্ব 4 মিটার। একটি দেয়ালে একটি অবতল দর্পন বসানো আছে।দর্পন হতে 2.5 মিটার দূরে একটি বস্তু রাখলে তার প্রতিবিম্ব বিপরীতে দেয়ালে গটিত হয়।ফোকাস দূরত্ব 1/f হলে এর মান-",
          "options": [
            "1/4 + 1/2.5",
            "-1/4 + 1/2.5",
            "1/4 - 1/2.5",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "দর্পণটি একটি দেয়ালে বসানো, তাই বিপরীত দেয়ালে গঠিত প্রতিবিম্বের দূরত্ব $v = 4\\text{ m}$ (বাস্তব প্রতিবিম্ব) এবং বস্তুর দূরত্ব $u = 2.5\\text{ m}$। $\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v} = \\frac{1}{2.5} + \\frac{1}{4}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q39",
          "sourceTag": "JU A 10-11 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি অবতল দর্পণের বক্রতার ব্যাসার্ধ 30 cm। একটি বস্তুকে বক্রতার কেন্দ্রে রাখলে এর প্রতিবিম্বের দূরত্ব কত?",
          "options": [
            "15 cm",
            "45 cm",
            "30 cm",
            "60 cm"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "বস্তু বক্রতার কেন্দ্রে অবস্থিত হলে, বিম্বের দূরত্ব = বক্রতার ব্যাসার্ধ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q40",
          "sourceTag": "DU A 06-07",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি উত্তল লেন্সের ফোকাস দূরত্ব 20cm এবং একটি অবতল লেন্সের ফোকাস দূরত্ব 10cm তাদের পরস্পর সংস্পর্শে স্থাপন করলে তুল্য লেন্সের ফোকাস দূরত্ব কত?",
          "options": [
            "-0.1 m",
            "-0.2 m",
            "-0.5 m",
            "0.1m"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "$f_1 = 20\\text{ cm} = 0.2\\text{ m}$, $f_2 = 10\\text{ cm} = 0.1\\text{ m} \\therefore f = (0.2^{-1} - 0.1^{-1})^{-1} = -0.2\\text{ m}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q41",
          "sourceTag": "DU A 05-06",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি অভিসারী ও একটি অপসারী লেন্সের ক্ষমতা যথাক্রমে 5D 3D এদের পরস্পরকে যুক্ত করলে তুল্য লেন্সের ক্ষমতা ও ফোকাস দূরত্ব কত হবে?",
          "options": [
            "2D, 0.5 m",
            "1D, 1.0 m",
            "8D, 0.25 m",
            "4D, 0.25 m"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "$P = P_1 + P_2 = 5 - 3 = 2\\text{ D} \\therefore f = \\frac{1}{P} = \\frac{1}{2} = 0.5\\text{ m}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q42",
          "sourceTag": "DU A 05-06",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "20 cm ফোকাস দূরত্বের একটি উত্তল দর্পণ তার প্রধান অক্ষের উপর মেরু হতে 10 cm দূরে একটি প্রতিবিম্ব গঠন করে। বস্তুর দূরত্বের ব্যস্তানুপাতের মান হবে -",
          "options": [
            "$\\frac{1}{10} - \\frac{1}{20}$",
            "$- \\frac{1}{10} + \\frac{1}{20}$",
            "$\\frac{1}{10} + \\frac{1}{20}$",
            "$- \\frac{1}{10} - \\frac{1}{20}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "উত্তল দর্পণের ফোকাস দূরত্ব $f = +20\\text{ cm}$, প্রতিবিম্বের দূরত্ব $v = -10\\text{ cm}$। দর্পণ সূত্র $\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v} \\Rightarrow \\frac{1}{u} = \\frac{1}{f} - \\frac{1}{v} = \\frac{1}{20} - \\frac{1}{-10} = \\frac{1}{20} + \\frac{1}{10}$। ব্যাখ্যায় চিহ্ন-প্রথার (sign convention) গুরুতর ভুল! বাস্তব-ধনাত্মক প্রথায় উত্তল দর্পণের ফোকাস দূরত্ব $f = -20,\\text{cm}$ (অবতল দর্পণের মতো $+20,\\text{cm}$ নয়) এবং অবাস্তব প্রতিবিম্ব $v = -10,\\text{cm}$। সুতরাং $\\frac{1}{u} = \\frac{1}{f} - \\frac{1}{v} = \\frac{1}{-20} - \\frac{1}{-10} = \\frac{1}{10} - \\frac{1}{20}$ (অপশন ক)। Chorcha ভুলভাবে $f = +20,\\text{cm}$ ধরে গ চিহ্নিত করেছে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q43",
          "sourceTag": "JU A 10-11 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি দর্পনের 30 cm সামনে লক্ষ্যবস্তু স্থাপন করলে দর্পণ হতে 60 cm পিছনে বিম্ব গঠিত হয়। দর্পণটির ফোকাস দুরত্ব কত?",
          "options": [
            "30 m",
            "60 m",
            "30 cm",
            "60 cm"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "। যাচাই: $u = 30,\\text{cm}$, দর্পণের পিছনে বিম্ব অর্থাৎ $v = -60,\\text{cm}$। $\\frac{1}{f} = \\frac{1}{30} - \\frac{1}{60} = \\frac{1}{60} \\Rightarrow f = 60,\\text{cm}$ (অবতল দর্পণ)। মূল উত্তর ঘ সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q44",
          "sourceTag": "RU F 11-12",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        },
        {
          "typeId": 20605,
          "prompt": "একটি ক্যামেরা অসীম দূরত্বের বস্তুতে ফোকাস করলে লেন্স ও ফিল্মের মধ্যে দূরত্বের থাকে 2cm। এখন 2m দূরত্বে ফোকাস করলে লেন্সটি কতখানি সরাতে হবে?",
          "options": [
            "0.01cm",
            "0.02cm",
            "0.03cm",
            "0.1cm"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লেন্স ও দর্পণ",
            "whyThisValue": "$\\frac{1}{\\infty}+\\frac{1}{2}=\\frac{1}{f} \\Rightarrow f=2\\text{ cm}$। আবার, $\\frac{1}{200}+\\frac{1}{v}=\\frac{1}{2} \\Rightarrow v=2.02\\text{ cm} \\therefore d = 2.02 - 2 = 0.02\\text{ cm}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t5:q45",
          "sourceTag": "DU A 03-04",
          "formulaIndex": 0,
          "formulaLabel": "লেন্স ও দর্পণ"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "p2-ch06-geometrical-optics:t6",
      "title": "প্রতিবিম্ব",
      "questions": [
        {
          "typeId": 20606,
          "prompt": "উত্তল লেন্সে বস্তু অসীম দূরত্বে অবস্থিত হলে বিম্বের প্রকৃতি কেমন হবে?",
          "options": [
            "অবাস্তব ও সিধা",
            "বাস্তব ও সিধা",
            "অবাস্তব ও উল্টা",
            "বাস্তব ও উল্টো"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রতিবিম্ব",
            "whyThisValue": "উত্তল লেন্সে বিম্বের প্রকৃতি: অসীম দূরত্বে বাস্তব ও উল্টা; ফোকাসের ভিতরে অবাস্তব ও সোজা।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t6:q1",
          "sourceTag": "FET 23-24",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিবিম্ব"
        },
        {
          "typeId": 20606,
          "prompt": "উত্তল লেন্সে লক্ষ্যবস্তুর অবস্থান $f$ ও $2f$ এর ভিতরে, বিম্বের অবস্থান $2f$ এর বাইরে, বিম্বের আকৃতি কেমন হবে?",
          "options": [
            "খর্বিত",
            "বিবর্ধিত",
            "অত্যন্ত খর্বিত",
            "অত্যন্ত বিবর্ধিত"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিবিম্ব",
            "whyThisValue": "যখন উত্তল লেন্সে লক্ষ্যবস্তুকে $f$ ও $2f$ এর মধ্যে রাখা হয়, তখন বিম্ব $2f$ এর বাইরে গঠিত হয় এবং এটি বিবর্ধিত (magnified) হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t6:q2",
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিবিম্ব"
        },
        {
          "typeId": 20606,
          "prompt": "20 cm ফোকাস দূরত্বের একটি অভিসারী লেন্সের সামনে লেন্স থেকে 10 cm দূরে একটি লক্ষ্যবস্তু স্থাপন করলে বিম্বের ক্ষেত্রে নিচের কোনটি সঠিক?",
          "options": [
            "বিম্বটি বাস্তব হবে এবং লেন্স থেকে আরো দূরে সরে যাবে",
            "বিম্বটি অবাস্তব হবে এবং লেন্সের পেছনে চলে যাবে",
            "বিম্বটি বাস্তব হবে এবং লেন্সের কাছাকাছি চলে আসবে",
            "বিম্বটি অদৃশ্য হয়ে যাবে কারণ কোনো প্রতিসরণ হবে না"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিবিম্ব",
            "whyThisValue": "$f = 20\\text{ cm}$; $u = 30\\text{ cm}$ হলে উত্তল লেন্সে বাস্তব বিম্ব হয়। $u = 10\\text{ cm}$ হলে অবাস্তব বিম্ব হবে, যা লেন্সের পেছনে থাকবে। ভাষাগত/অবস্থানগত অস্পষ্টতা: $u = 10,\\text{cm} < f = 20,\\text{cm}$ হলে উত্তল লেন্সের সামনেই (অর্থাৎ লক্ষ্যবস্তুর একই পাশে, $v = -20,\\text{cm}$) অবাস্তব, সোজা ও বিবর্ধিত বিম্ব গঠিত হয় — লেন্সের বিপরীত পাশে (পেছনে) নয়। মূল উত্তর খ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t6:q3",
          "sourceTag": "RU C 24-25",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিবিম্ব"
        },
        {
          "typeId": 20606,
          "prompt": "একটি সমতল দর্পণের বিম্ব বিবর্ধন-",
          "options": [
            "0",
            "1",
            "2",
            "$\\infty$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিবিম্ব",
            "whyThisValue": "সমতল দর্পণের বিম্ব বস্তুর সমান।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t6:q4",
          "sourceTag": "CU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিবিম্ব"
        },
        {
          "typeId": 20606,
          "prompt": "একটি অবতল দর্পণের বক্রতার ব্যাসার্ধ 30cm দর্পণ হতে 20cm দূরে একটি বস্তু রাখলে প্রতিবিম্বের দূরত্ব কত হবে?",
          "options": [
            "60cm",
            "50cm",
            "30cm",
            "45cm"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিবিম্ব",
            "whyThisValue": "$\\frac{1}{v}+\\frac{1}{u}=\\frac{2}{r} \\Rightarrow \\frac{1}{v}=\\frac{2}{30}-\\frac{1}{20}=\\frac{4-3}{60}=\\frac{1}{60} \\therefore v=60\\text{ cm}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t6:q5",
          "sourceTag": "CU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিবিম্ব"
        },
        {
          "typeId": 20606,
          "prompt": "0.5 m×1 m একটি জানালা 1.5 m ফোকাস দূরত্বের একটি উত্তল লেন্স হতে 3 m দূরে অবস্থিত। প্রতিবিম্বের ক্ষেত্রফল কত?",
          "options": [
            "0.5m2",
            "1.5m2",
            "0.75m2",
            "3m2"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিবিম্ব",
            "whyThisValue": "বস্তু $2f$ দূরে অবস্থিত হলে প্রতিবিম্ব বস্তুর সমান হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t6:q6",
          "sourceTag": "RU C 14-15",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিবিম্ব"
        },
        {
          "typeId": 20606,
          "prompt": "f ফোকাস দূরত্বের একটি উত্তল লেন্সে একটি বস্তুর m গুণ বিবর্ধিত বাস্তব প্রতিবিম্ব গঠিত হয়। প্রতিবিম্বের দূরত্ব কত হবে?",
          "options": [
            "$\\left ( 1 + \\frac{1}{m} \\right ) f$",
            "$\\left ( 1 - \\frac{1}{m} \\right ) f$",
            "$(1+m)f$",
            "$(1-m)f$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিবিম্ব",
            "whyThisValue": "বাস্তব প্রতিবিম্বের ক্ষেত্রে $v=(m+1)f$; অবাস্তব প্রতিবিম্বের ক্ষেত্রে $v=(m-1)f$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t6:q7",
          "sourceTag": "JU A 14-15 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিবিম্ব"
        },
        {
          "typeId": 20606,
          "prompt": "(1,1) বিন্দুর সাপেক্ষে (3,4) বিন্দুর প্রতিবিম্ব কোনটি?",
          "options": [
            "(-2, -3)",
            "(-1, -2)",
            "(-3,-4)",
            "(-2,3)"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিবিম্ব",
            "whyThisValue": "কোনো বিন্দু $(a, b)$-এর সাপেক্ষে $(x, y)$ বিন্দুর প্রতিবিম্ব $(2a - x, 2b - y)$। এখানে $(a, b) = (1, 1)$, $(x, y) = (3, 4)$। প্রতিবিম্ব $= (2\\times 1 - 3, 2\\times 1 - 4) = (-1, -2)$। অধ্যায়-বহির্ভূত প্রশ্ন (Misclassified)! এটি উচ্চতর গণিতের (স্থানাঙ্ক জ্যামিতি) বিন্দু-প্রতিবিম্ব নির্ণয়ের প্রশ্ন, পদার্থবিজ্ঞানের জ্যামিতিক আলোকবিজ্ঞানের নয়। তবে হিসাব ও উত্তর খ) (-1, -2) সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t6:q8",
          "sourceTag": "RU H 13-14",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিবিম্ব"
        },
        {
          "typeId": 20606,
          "prompt": "অবতল দর্পণে লক্ষ্যবস্তু প্রধান ফোকাসে থাকলে বিম্বের আকার হবে-",
          "options": [
            "খর্বিত",
            "অত্যন্ত খর্বিত",
            "বিবর্ধিত",
            "অত্যন্ত বিবর্ধিত"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রতিবিম্ব",
            "whyThisValue": "সঠিক উত্তর: অত্যন্ত বিবর্ধিত।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t6:q9",
          "sourceTag": "JU A 12-13 SET 1, JU A 13-14 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিবিম্ব"
        },
        {
          "typeId": 20606,
          "prompt": "একটি অবতল দর্পণের ফোকাস দূরত্ব 25 cm । দর্পণটি হতে কত দূরে একটি বস্তু স্থাপন করলে বাস্তব প্রতিবিম্বের আকার বস্তুর আকারের 5 গুণ হবে?",
          "options": [
            "125 cm",
            "5 cm",
            "30 cm",
            "20 cm"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিবিম্ব",
            "whyThisValue": "$\\frac{1}{f}=\\frac{1}{u}+\\frac{1}{v} \\Rightarrow \\frac{1}{25}=\\frac{1}{u}+\\frac{1}{5u}=\\frac{6}{5u} \\therefore u=30\\text{ cm}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t6:q10",
          "sourceTag": "RU H 12-13, RU H 10-11",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিবিম্ব"
        },
        {
          "typeId": 20606,
          "prompt": "একটি অবতল দর্পণের ফোকাস দূরত্ব 12cm। দর্পন হতে 4cm দূরে একটি বস্তু রাখা হল। প্রতিবিম্বের অবস্থান কত দূরে হবে?",
          "options": [
            "12cm",
            "8cm",
            "6cm",
            "10cm"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রতিবিম্ব",
            "whyThisValue": "$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f} \\Rightarrow v = \\frac{fu}{u - f} = \\frac{12 \\times 4}{4 - 12} = -6\\text{ cm}$ উত্তর গ) 6cm বিম্বের দূরত্বের মান হিসেবে সঠিক; ঋণাত্মক চিহ্ন ($v = -6,\\text{cm}$) নির্দেশ করে বিম্বটি অবাস্তব ও দর্পণের পেছনে গঠিত।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t6:q11",
          "sourceTag": "RU F 14-15, CU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিবিম্ব"
        },
        {
          "typeId": 20606,
          "prompt": "18 cm বক্রতার ব্যাসার্ধ বিশিষ্ট একটি অবতল দর্পন হতে 10 cm দূরে একটি বস্তু রাখা হলো । প্রতিবিম্বটির আকার বস্তুর কত গুন বড় হবে?",
          "options": [
            "50",
            "9",
            "20",
            "15"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রতিবিম্ব",
            "whyThisValue": "$\\frac{2}{r}=\\frac{1}{v}+\\frac{1}{u} \\Rightarrow \\frac{2}{18}=\\frac{1}{v}+\\frac{1}{10} \\Rightarrow \\frac{1}{v}=\\frac{1}{9}-\\frac{1}{10}=\\frac{1}{90} \\therefore v=90\\text{ cm}$। $|m|=\\frac{v}{u}=\\frac{90}{10}=9$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t6:q12",
          "sourceTag": "DU A 04-05",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিবিম্ব"
        },
        {
          "typeId": 20606,
          "prompt": "3.0m উচ্চতায় একটি বস্তুকে একটি অবতল লেন্স থেকে 20.0cm দূরত্ব রাখা হলো। লেন্সটির ফোকাস দূরত্ব 30.0cm প্রতিবিম্বের উচ্চতা কত হবে?",
          "options": [
            "1.8m",
            "1.12m",
            "5.0m",
            "3.0m"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রতিবিম্ব",
            "whyThisValue": "$-\\frac{1}{30}=\\frac{1}{20}-\\frac{1}{v} \\Rightarrow \\frac{1}{v}=\\frac{1}{20}+\\frac{1}{30}=\\frac{1}{12} \\therefore v=12\\text{ cm}$। এখন $|m|=\\frac{v}{u}=\\frac{12}{20}=\\frac{3}{5}=\\frac{l'}{l} \\Rightarrow l'=\\frac{3}{5}\\times 300=180\\text{ cm}=1.8\\text{ m}$ ব্যাখ্যায় চিহ্ন-প্রথার অস্পষ্টতা: বাস্তব-ধনাত্মক প্রথায় অবতল লেন্সের জন্য $\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v} \\Rightarrow -\\frac{1}{30} = \\frac{1}{20} + \\frac{1}{v} \\Rightarrow v = -12,\\text{cm}$। ব্যাখ্যায় $-\\frac{1}{v}$ লিখে বিম্ব দূরত্বের মান ধরা হয়েছে, ফলে চূড়ান্ত মান $l' = \\frac{12}{20} \\times 3.0 = 1.8,\\text{m}$ ও উত্তর ক সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t6:q13",
          "sourceTag": "DU A 01-02",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিবিম্ব"
        },
        {
          "typeId": 20606,
          "prompt": "একটি ক্যামেরা লেন্সের ফোকাস দূরত্ব 2 m। যদি ক্যামেরা লেন্স থেকে 2 m দূরে দাঁড়ানো একজন বালককে ফোকাস করা হয়, তবে লেন্স থেকে ফিল্ম এর দূরত্ব কত?",
          "options": [
            "0.5 m",
            "2m",
            "5 m",
            "অসীমে"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রতিবিম্ব",
            "whyThisValue": "$\\frac{1}{v} = 0 \\therefore v = \\infty$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t6:q14",
          "sourceTag": "DU A 00-01",
          "formulaIndex": 0,
          "formulaLabel": "প্রতিবিম্ব"
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "p2-ch06-geometrical-optics:t7",
      "title": "চোখের ত্রুটি",
      "questions": [
        {
          "typeId": 20607,
          "prompt": "কোন ত্রুটি দূরীকরণে উত্তল লেন্স ব্যবহার করা হয়?",
          "options": [
            "ক্ষীণ দৃষ্টি",
            "দূর দৃষ্টি",
            "চালশে",
            "বিষম দৃষ্টি"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চোখের ত্রুটি",
            "whyThisValue": "যারা কাছের জিনিস দেখতে পারে না অর্থাৎ দূর দৃষ্টি তাদেরকে উত্তল লেন্স ব্যবহার করতে হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t7:q1",
          "sourceTag": "প্রামাণিক স্যার, DU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "চোখের ত্রুটি"
        },
        {
          "typeId": 20607,
          "prompt": "দীর্ঘদৃষ্টিসম্পন্ন ব্যক্তি 50cm বা তার বেশি দূরের বস্তুকে ভালভাবে দেখতে পায়। স্বাভাবিক দর্শনের জন্য তাকে কত ক্ষমতার লেন্সবিশিষ্ট চশমা ব্যবহার করতে হবে?",
          "options": [
            "+ 2D",
            "- 2D",
            "+ 1.5D",
            "- 1.5D"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "চোখের ত্রুটি",
            "whyThisValue": "$\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v} = \\frac{1}{25} - \\frac{1}{50} = 0.02 \\Rightarrow f = 50\\text{ cm} = 0.5\\text{ m} \\therefore P = \\frac{1}{f} = +2\\text{ D}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t7:q2",
          "sourceTag": "RU C 15-16",
          "formulaIndex": 0,
          "formulaLabel": "চোখের ত্রুটি"
        },
        {
          "typeId": 20607,
          "prompt": "একজন ছাত্র তার ত্রুটিপূর্ণ চোখে 50cm অপেক্ষা অধিক দূরের বস্তু দেখতে পায় না।চশমায় লেন্সের ক্ষমতা কত হলে সে সহজে ও স্পষ্টভাবে দূরের বস্তু দেখতে পাবে?",
          "options": [
            "-2D",
            "+4D",
            "+5D",
            "-50D"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "চোখের ত্রুটি",
            "whyThisValue": "$\\frac{1}{f} = \\frac{1}{\\infty} - \\frac{1}{50} \\therefore f = -50\\text{ cm} = -0.5\\text{ m} \\therefore P = \\frac{1}{-0.5} = -2\\text{ D}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t7:q3",
          "sourceTag": "RU H 15-16",
          "formulaIndex": 0,
          "formulaLabel": "চোখের ত্রুটি"
        },
        {
          "typeId": 20607,
          "prompt": "স্বাভাবিক চোখের সুক্ষ্ম দৃষ্টির নিকটতম দূরত্ব কত?",
          "options": [
            "25 cm",
            "15 cm",
            "30 cm",
            "35 cm"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "চোখের ত্রুটি",
            "whyThisValue": "২৫ সেমি হচ্ছে মানুষের স্পষ্ট দর্শনের ন্যূনতম দূরত্ব।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t7:q4",
          "sourceTag": "RU F 15-16, RU F 11-12",
          "formulaIndex": 0,
          "formulaLabel": "চোখের ত্রুটি"
        },
        {
          "typeId": 20607,
          "prompt": "দীর্ঘ দৃষ্টির সম্পন্ন ব্যক্তির স্পষ্ট দর্শনের নিকটতম দূরত্ব 0.50m হলে পড়ার জন্য তাকে কি ক্ষমতার লেন্স ব্যবহার করতে হবে?",
          "options": [
            "2D",
            "2.2D",
            "4D",
            "1.5D"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "চোখের ত্রুটি",
            "whyThisValue": "$P=\\frac{1}{f}=\\frac{1}{0.50}=2\\text{ D}$ ব্যাখ্যায় সূত্রের শর্টকাট ত্রুটি: সঠিক হিসাব $P = \\frac{1}{u} + \\frac{1}{v} = \\frac{1}{0.25} - \\frac{1}{0.50} = 4 - 2 = +2,\\text{D}$ (এখানে $1/0.50 = 2,\\text{D}$ কেবল কাকতালীয়ভাবে সমান হয়েছে)। মূল উত্তর ক) 2D সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t7:q5",
          "sourceTag": "RU F 13-14",
          "formulaIndex": 0,
          "formulaLabel": "চোখের ত্রুটি"
        },
        {
          "typeId": 20607,
          "prompt": "একটি ছেলে ত্রুটিপূর্ণ চোখে 60cm এর অধিক দূরে বস্তু দেখতে পায় না। সংশোধিত লেন্সের ক্ষমতা কত হলে সে সহজে স্পষ্টভাবে দূরের বস্তুকে দেখতে পারবে-",
          "options": [
            "- 2.5 D",
            "-1.67 D",
            "+2.5 D",
            "+ 1.6D"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চোখের ত্রুটি",
            "whyThisValue": "$-1.67\\text{ D}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t7:q6",
          "sourceTag": "DU A 03-04",
          "formulaIndex": 0,
          "formulaLabel": "চোখের ত্রুটি"
        }
      ]
    },
    {
      "typeNumber": 8,
      "typeKey": "p2-ch06-geometrical-optics:t8",
      "title": "ফার্মার্টের নীতি",
      "questions": [
        {
          "typeId": 20608,
          "prompt": "পুকুরের মধ্য অবস্থিত একটি আলোক উৎস হতে আলোক রশ্মি পানির উপর আপতিত হচ্ছে। প্রতিসরণ কোণ 40° হলে, আপাতন কোণ কত?",
          "options": [
            "cos-1 (sin40 °/1.33)",
            "sin(1.33/sin40 °)",
            "sin-1(sin40 °/1.33)",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ফার্মার্টের নীতি",
            "whyThisValue": "${}{w}\\mu{a}=\\frac{\\mu_{a}}{\\mu_{w}}=\\frac{\\sin i}{\\sin r} \\Rightarrow \\sin i=\\frac{1}{1.33}\\sin 40^\\circ \\Rightarrow i=\\sin^{-1}\\left(\\frac{\\sin 40^\\circ}{1.33}\\right)$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t8:q1",
          "sourceTag": "JU A 10-11 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "ফার্মার্টের নীতি"
        }
      ]
    },
    {
      "typeNumber": 9,
      "typeKey": "p2-ch06-geometrical-optics:t9",
      "title": "প্রিজম",
      "questions": [
        {
          "typeId": 20609,
          "prompt": "আলোর রঙ কোনটির সাহায্যে নির্ণয় করা যায়?",
          "options": [
            "বেগ",
            "তরঙ্গ দৈর্ঘ্য",
            "তীব্রতা",
            "বিস্তার"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "আলোর রঙ তরঙ্গ দৈর্ঘ্যের সাহায্যে নির্ণয় করা যায়। আলোর প্রতিটি রঙের নির্দিষ্ট তরঙ্গ দৈর্ঘ্য রয়েছে। যেমন, লাল আলোর তরঙ্গ দৈর্ঘ্য ৬৪৭-৭৮০ ন্যানোমিটার, যা দৃশ্যমান আলোর মধ্যে সর্বোচ্চ। বিভিন্ন রঙের আলোর তরঙ্গ দৈর্ঘ্য ভিন্ন ভিন্ন হওয়ায় আমরা আলোর বিভিন্ন রঙ দেখতে পাই।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q1",
          "sourceTag": "KhU B 25-26",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "বায়ুমণ্ডল না থাকলে আকাশ কেমন দেখাতো?",
          "options": [
            "বেগুনি",
            "নীল",
            "সাদা",
            "কালো"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "যদি বায়ুমণ্ডল না থাকে তাহলে আলোর বিক্ষেপণ ঘটবে না। তাই বায়ুমণ্ডল না থাকলে আকাশের রঙ হতো কালো।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q2",
          "sourceTag": "CCC 25, MGCC 23, RCC 23, ISCD 23, প্রামাণিক স্যার, JU A 24-25 [SET:4], RU C 25-26 (Shift-1)",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "একটি ফ্লিন্ট কাচের তৈরি প্রিজমের প্রতিসারক কোণ 10°। লাল আলোর জন্য উপাদানের প্রতিসরাঙ্ক 1.57 হলে বিচ্যুতি কোণ কত ডিগ্রি?",
          "options": [
            "-5.7",
            "-0.57",
            "0.57",
            "5.7"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "$\\mu=\\frac{\\sin\\left(\\frac{A+\\delta_m}{2}\\right)}{\\sin\\frac{A}{2}} \\Rightarrow 1.57 \\times \\sin 5^\\circ = \\sin\\left(\\frac{10^\\circ+\\delta_m}{2}\\right) \\Rightarrow \\delta_m = 5.7^\\circ$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q3",
          "sourceTag": "KhU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "একটি ফ্লিন্ট কাঁচের তৈরি প্রিজমের প্রতিসারক কোণ 10° এবং লাল আলোর জন্য উপাদানের প্রতিসরণাঙ্ক 1.57 হলে বিচ্যুতি নির্ণয় কর?",
          "options": [
            "$10.5^\\circ$",
            "$5.7^\\circ$",
            "$3.8^\\circ$",
            "$6.8^\\circ$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "$\\mu=1.57$, $A=10^\\circ$। বিচ্যুতি $\\delta = (\\mu-1)A = (1.57-1)\\times 10^\\circ = 5.7^\\circ$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q4",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "প্রিজমের ন্যূনতম বিচ্যুতি অবস্থানের জন্য কোনটি সঠিক?",
          "options": [
            "আপতন কোণ > নির্গমন কোণ",
            "আপতন কোণ নির্গমন কোণ",
            "আপতন কোণ = নির্গমন কোণ",
            "আপতন কোণ = প্রতিসরণ কোণ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "(i) $i_1 = i_2 = \\frac{A+\\delta_m}{2}$, যেখানে $i_1$ = আপতন কোণ, $i_2$ = নির্গমন কোণ। সর্বনিম্ন বিচ্যুতিতে $r_1 = r_2 = \\frac{A}{2}$ এবং $\\delta_m = 2i - A$। (ii) আলোকরশ্মি প্রিজমের মধ্য দিয়ে প্রতিসমভাবে গমন করে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q5",
          "sourceTag": "CU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "একটি ফ্লিন্ট কাচের তৈরি প্রিজমের প্রতিসারক কোন 120, লাল আলোর জন্য এর উপাদানের প্রতিসরাংক 1.64 হলে, বিচ্যুতি কোণ কত?",
          "options": [
            "19.680",
            "3180",
            "7.680",
            "120"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "বিচ্যুতি $= (\\mu-1)A = (1.64-1)\\times 12^\\circ = 7.68^\\circ$ ডিগ্রি চিহ্নের মুদ্রণত্রুটি! প্রশ্নে ও বিকল্পগুলোতে °-এর পরিবর্তে 0 মুদ্রিত হয়েছে (120 $\\to$ 12°, 19.680 $\\to$ 19.68°, 3180 $\\to$ 31.8°, 7.680 $\\to$ 7.68°)। হিসাব ও উত্তর গ) 7.68° সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q6",
          "sourceTag": "PUST A 17-18, BUP FST 20-21",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "সমবাহু ত্রিভুজাকৃতির একটি প্রিজমের প্রতিসরাঙ্ক √2 হলে এর ন্যূনতম বিচ্যুতি কোণ কত?",
          "options": [
            "35°",
            "40°",
            "30°",
            "45°"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "$A = 60^\\circ$, $\\mu = \\sqrt{2}$। $\\sqrt{2} = \\frac{\\sin\\frac{60^\\circ+\\delta_m}{2}}{\\sin 30^\\circ} \\Rightarrow \\sin\\frac{60^\\circ+\\delta_m}{2} = \\frac{1}{\\sqrt{2}} \\Rightarrow \\frac{60^\\circ+\\delta_m}{2} = 45^\\circ \\Rightarrow \\delta_m = 30^\\circ$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q7",
          "sourceTag": "DU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "কোন রঙের বিচ্যুতি সবচেয়ে বেশি?",
          "options": [
            "হলুদ",
            "লাল",
            "বেগুনি",
            "কমলা"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "বেগুনি রঙের আলোর বেগ সবচেয়ে কম, তাই বিচ্যুতি বেশি। আবার লাল রঙের আলোর বেগ সবচেয়ে বেশি, তাই বিচ্যুতি কম।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q8",
          "sourceTag": "KhU A Unit 2016-17",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "একটি প্রিজমের প্রতিসারক কোণ 600 এবং এর উপাদানের প্রতিসরাংক 1.36। ন্যূনতম বিচ্যুতি কোণ কত ডিগ্রী?",
          "options": [
            "35.4",
            "15.4",
            "22.4",
            "25.6"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "$A = 60^\\circ$, $\\mu = 1.36$। $\\delta_m = 2\\sin^{-1}\\left(\\mu \\sin\\frac{A}{2}\\right) - A = 2\\sin^{-1}(1.36 \\sin 30^\\circ) - 60^\\circ = 25.687^\\circ \\approx 25.6^\\circ$। প্রশ্নে ডিগ্রি চিহ্নের মুদ্রণত্রুটি: 600-এর স্থলে 60° হবে। সঠিক হিসাব $\\delta_m = 2\\sin^{-1}(1.36\\sin 30^\\circ) - 60^\\circ = 25.687^\\circ \\approx 25.7^\\circ$ (নিকটতম অপশন ঘ) 25.6)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q9",
          "sourceTag": "BUP FST 18 19",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "ফ্লিন্ট কাঁচের তৈরী প্রিজমের প্রিজম কোণ 10°। লাল আলোর জন্য প্রিজমের উপাদান প্রতিসরাঙ্ক 1.64 হলে বিচ্যুতি কোণ কত?",
          "options": [
            "6.4°",
            "7.68°",
            "12°",
            "10°"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "বিচ্যুতি কোণ $= (\\mu-1)\\times A = (1.64-1)\\times 10^\\circ = 6.4^\\circ$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q10",
          "sourceTag": "RU C 17-18",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "একটি প্রিজমের মধ্য দিয়ে কোন আলোক রশ্মি যাবার সময় 6o বিচ্যুতি ঘটে। প্রিজম পদার্থের প্রতিসরাংক 1.6 হলে, প্রিজম কোন কত?",
          "options": [
            "11o",
            "15o",
            "22o",
            "10o"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "$\\delta = (\\mu-1)A \\Rightarrow 6 = (1.6-1)A \\Rightarrow A = 10^\\circ$ প্রশ্নে ও বিকল্পগুলোতে ডিগ্রি চিহ্নের মুদ্রণত্রুটি: o-এর স্থলে ° হবে (6o $\\to$ 6°, 10o $\\to$ 10° ইত্যাদি)। হিসাব ও উত্তর ঘ) 10° সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q11",
          "sourceTag": "CU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "একটি প্রিজমের প্রতিসারক কোণ $60^\\circ$ উপাদানের প্রতিসরাংক 1.48। ন্যুনতম বিচ্যুতি কোণ কত ?",
          "options": [
            "$35.46^\\circ$",
            "$45.46^\\circ$",
            "$28.75^\\circ$",
            "$38.25^\\circ$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "$\\frac{\\sin\\frac{A+\\delta_m}{2}}{\\sin\\frac{A}{2}}=1.48 \\therefore \\delta_m = 35.46^\\circ$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q12",
          "sourceTag": "ইসহাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "যে সকল প্রিজমের প্রতিসারক কোন __ ডিগ্রী এর চেয়ে বড় নয় তাদের সরু প্রিজম বলে।",
          "options": [
            "60",
            "66",
            "6",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "যে সকল প্রিজমের প্রতিসারক কোণ $6^\\circ$ এর চেয়ে বড় নয় তাদের সরু প্রিজম বলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q13",
          "sourceTag": "JU A 19-20 SET-C",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "একটি প্রিজমের উপাদানের প্রতিসারাংক √2 এবং এর ভিতর হতে নির্গত আলোক রশ্মির ন্যূনতম বিচ্যুতি কোণ 30° হলে প্রিজম কোণ কত?",
          "options": [
            "60°",
            "55°",
            "40°",
            "35°"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "$\\mu=\\sqrt{2}$ হলে $A=60^\\circ, \\delta_m=30^\\circ, I=45^\\circ, \\theta_c=45^\\circ, \\delta=15^\\circ$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q14",
          "sourceTag": "CU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "প্রিজমের ন্যূনতম বিচ্যুতি অবস্থানের জন্য প্রথম তলে আপতন কোণ ∠i1 ও দ্বিতীয় তলে নির্গমন কোণ ∠i2 এর মধ্যে সম্পর্ক হল-",
          "options": [
            "∠i1 < ∠i2",
            "∠i1 > ∠i2",
            "∠i1 = ∠i2",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "$\\angle i_1 = \\angle i_2$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q15",
          "sourceTag": "RU C 15-16",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "একটি সমবাহু প্রিজমের প্রতিসরাঙ্ক √2 হলে, এর ন্যূনতম বিচ্যুতি কোণ কত?",
          "options": [
            "60°",
            "15°",
            "30°",
            "45°"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "$\\sqrt{2}=\\frac{\\sin\\left(\\frac{60^\\circ+\\delta_m}{2}\\right)}{\\sin 30^\\circ} \\Rightarrow \\delta_m = 30^\\circ$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q16",
          "sourceTag": "DU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "এক প্রকার ক্রাউন কাঁচে তৈরি প্রিজমের প্রতিসরণ কোন 8°। হলুদ ও নীল আলোর জন্য উপাদানের প্রতিসরণাঙ্ক যথাক্রমে 1.51 ও 1.54 হলে কৌণিক বিচ্ছুরণ কত ?",
          "options": [
            "2.4°",
            "4.2°",
            "0.24°",
            "0.42°"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "কৌণিক বিচ্ছুরণ $= \\delta_b - \\delta_r = A(\\mu_b - \\mu_r) = 8(1.54 - 1.51) = 0.24^\\circ$ ট্যাগে JU A 18-10 সম্ভবত মুদ্রণত্রুটি (সম্ভাব্য JU A 18-19); মূল ট্যাগ অপরিবর্তিত। হিসাব ও উত্তর গ) 0.24° সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q17",
          "sourceTag": "JU A 18-10 SET D",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "একটি প্রিজমের কোণ এবং নুন্যতম বিচ্যুতি কোণ যথাক্রমে 60° এবং 30°। প্রিজমটির আকৃতি ঠিক রেখে পদার্থের প্রতিসরাংক বাড়ালে-",
          "options": [
            "নুন্যতম বিচ্যুতি বেড়ে যাবে",
            "নুন্যতম বিচ্যুতি কমে যাবে",
            "নুন্যতম বিচ্যুতি আগের মতো থাকবে",
            "নুন্যতম বিচ্যুতি মাপাই যাবে না"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "বিচ্যুতি $\\delta = (\\mu - 1)A$। অর্থাৎ প্রতিসরাঙ্ক বাড়লে ন্যূনতম বিচ্যুতি কোণ বেড়ে যাবে। ব্যাখ্যায় $60^\\circ$ প্রিজমের জন্য সরু প্রিজমের সূত্র $\\delta = (\\mu - 1)A$ ব্যবহার করা হয়েছে; সঠিক সাধারণ সূত্র $\\sin\\left(\\frac{A + \\delta_m}{2}\\right) = \\mu\\sin\\left(\\frac{A}{2}\\right)$। তবে প্রতিসরাঙ্ক বাড়লে ন্যূনতম বিচ্যুতি বেড়ে যায় — মূল উত্তর ক সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q18",
          "sourceTag": "JU A 17-18 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "একটি প্রিজমের কোণ $60^\\circ$ । এর উপাদানের প্রতিসরাঙ্ক 2। ন্যূনতম বিচ্যুতি কোণ হতে পারে -",
          "options": [
            "$60^\\circ$ এর বেশি",
            "$60^\\circ$ এর কম",
            "$60^\\circ$ এর সমান",
            "$90^\\circ$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "$\\mu = \\frac{\\sin\\frac{A+\\delta_m}{2}}{\\sin\\frac{A}{2}} \\Rightarrow \\sin\\frac{60^\\circ+\\delta_m}{2} = 2\\sin 30^\\circ = 1 \\Rightarrow \\frac{60^\\circ+\\delta_m}{2} = 90^\\circ \\Rightarrow \\delta_m = 120^\\circ$। অর্থাৎ ন্যূনতম বিচ্যুতি $60^\\circ$-এর বেশি।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q19",
          "sourceTag": "JU A 16-17 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "কোনো প্রিজমের ন্যূনতম বিচ্যুতি কোণ 30°। প্রিজমের প্রতিসরণ কোণ 60° হলে, এর প্রতিসরাঙ্ক কত?",
          "options": [
            "1.414",
            "2.414",
            "1.214",
            "2.141"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "$\\mu = \\frac{\\sin\\left(\\frac{60^\\circ+30^\\circ}{2}\\right)}{\\sin\\left(\\frac{60^\\circ}{2}\\right)} = \\frac{\\sin 45^\\circ}{\\sin 30^\\circ} = 1.414$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q20",
          "sourceTag": "DU A 09-10",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "একটি সমবাহু প্রিজমের প্রতিসরাঙ্ক $\\sqrt{2}$ হলে, এর ন্যূনতম বিচ্যুতি কোণ কত?",
          "options": [
            "60°",
            "15°",
            "30°",
            "45°"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "$\\sqrt{2} = \\frac{\\sin\\left(\\frac{60^\\circ+\\delta_m}{2}\\right)}{\\sin\\left(\\frac{60^\\circ}{2}\\right)} \\therefore \\delta_m = 30^\\circ$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q21",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "একটি সরু প্রিজমের প্রিজম কোণ 6° এবং উপাদানের প্রতিসরনাংক 1.67। এ প্রিজমের মধ্য দিয়ে যাওয়ার সময় বিচ্যুতি কোণ হবে-",
          "options": [
            "10.01°",
            "4.02°",
            "5.05°",
            "8.05°"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "প্রতিসরাঙ্ক $\\mu = \\frac{\\sin\\left(\\frac{A+\\delta}{2}\\right)}{\\sin\\frac{A}{2}} \\Rightarrow 1.67 = \\frac{\\sin\\left(\\frac{6^\\circ+\\delta}{2}\\right)}{\\sin 3^\\circ} \\Rightarrow \\delta = 4.02^\\circ$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q22",
          "sourceTag": "JU A 12-13 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "একটি সমবাহু প্রিজমের ন্যূনতম বিচ্যুতি কোণ 30° হলে এর প্রতিসরণাঙ্ক কত?",
          "options": [
            "0.5",
            "√2",
            "1/√2",
            "√3/2"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "প্রিজমের প্রতিসরাঙ্ক $\\mu = \\frac{\\sin\\left(\\frac{A+\\delta_m}{2}\\right)}{\\sin\\frac{A}{2}} = \\frac{\\sin\\left(\\frac{60^\\circ+30^\\circ}{2}\\right)}{\\sin 30^\\circ} = \\sqrt{2}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q23",
          "sourceTag": "JU A 12-13 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        },
        {
          "typeId": 20609,
          "prompt": "যখন সাদা আলো প্রিজমের মধ্য দিয়ে প্রতিসরিত হয়, আলোর বিচ্যুতি-",
          "options": [
            "নীল অপেক্ষা লালের জন্য বেশি",
            "হলুদ অপেক্ষা বেগুনির জন্য বেশি",
            "লালের চেয়ে সবুজের জন্য কম",
            "কমলার চেয়ে বেগুনির জন্য কম"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রিজম",
            "whyThisValue": "যখন সাদা আলো প্রিজমের মধ্য দিয়ে প্রতিসরিত হয়, তখন হলুদ আলোর চেয়ে বেগুনি আলোর বিচ্যুতি বেশি হয়। বেগুনি আলো সবচেয়ে বেশি বাঁকে এবং লাল আলো সবচেয়ে কম বাঁকে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t9:q24",
          "sourceTag": "DU A 02-03",
          "formulaIndex": 0,
          "formulaLabel": "প্রিজম"
        }
      ]
    },
    {
      "typeNumber": 10,
      "typeKey": "p2-ch06-geometrical-optics:t10",
      "title": "মাইক্রোস্কোপ ও টেলিস্কোপ",
      "questions": [
        {
          "typeId": 20610,
          "prompt": "একটি নভো-দূরবীক্ষণ যন্ত্রের অভিলক্ষ্য ও অভিনেত্রের ফোকাস দূরত্ব যথাক্রমে 0.5m ও 0.05m। যন্ত্রটির নলের দৈর্ঘ্য কত ?",
          "options": [
            "0.621m",
            "0.50 m",
            "0.54 m",
            "0.64 m"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মাইক্রোস্কোপ ও টেলিস্কোপ",
            "whyThisValue": "$L = f_e + f_0 = 0.5 + 0.05 = 0.55\\text{ m}$ উত্তর-কি ও বিকল্পের অসঙ্গতি! নলের সঠিক দৈর্ঘ্য $L = f_o + f_e = 0.5 + 0.05 = 0.55,\\text{m}$, যা প্রদত্ত কোনো বিকল্পেই নেই। Chorcha-এর চিহ্নিত উত্তর গ) 0.54 m সম্ভবত মূল প্রশ্নের মুদ্রণত্রুটি/রাউন্ডিং অসঙ্গতি।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t10:q1",
          "sourceTag": "ইসহাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "মাইক্রোস্কোপ ও টেলিস্কোপ"
        },
        {
          "typeId": 20610,
          "prompt": "অপটিক্যাল টেলিস্কোপে বস্তুর প্রতিবিম্ব হয়-",
          "options": [
            "অত্যন্ত বিবর্ধিত",
            "খর্বিত",
            "বস্তুর সমান",
            "বিবর্ধিত"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মাইক্রোস্কোপ ও টেলিস্কোপ",
            "whyThisValue": "অপটিক্যাল টেলিস্কোপে বস্তুর প্রতিবিম্ব অত্যন্ত বিবর্ধিত হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t10:q2",
          "sourceTag": "KhU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "মাইক্রোস্কোপ ও টেলিস্কোপ"
        },
        {
          "typeId": 20610,
          "prompt": "একটি নভোদূরবীক্ষণ যন্ত্রের লেন্স দুটির ক্ষমতা 0.5 D ও 10 D। যন্ত্রটির বিবর্ধন ক্ষমতা-",
          "options": [
            "0.05",
            "10",
            "20",
            "200"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মাইক্রোস্কোপ ও টেলিস্কোপ",
            "whyThisValue": "$m = \\frac{10}{0.5} = 20$",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t10:q3",
          "sourceTag": "RU C 16-17",
          "formulaIndex": 0,
          "formulaLabel": "মাইক্রোস্কোপ ও টেলিস্কোপ"
        },
        {
          "typeId": 20610,
          "prompt": "জটিল অণুবীক্ষণ যন্ত্রে গঠিত চুড়ান্ত প্রতিবিম্ব-",
          "options": [
            "উল্টা ও খর্বিত",
            "উল্টা ও বিবর্ধিত",
            "সোজা ও খর্বিত",
            "সোজা ও বিবর্ধিত"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মাইক্রোস্কোপ ও টেলিস্কোপ",
            "whyThisValue": "জটিল অণুবীক্ষণ যন্ত্রে গঠিত চূড়ান্ত প্রতিবিম্ব উল্টো ও বিবর্ধিত।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t10:q4",
          "sourceTag": "JU A 12-13 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "মাইক্রোস্কোপ ও টেলিস্কোপ"
        },
        {
          "typeId": 20610,
          "prompt": "প্রতিফলক দূরবীক্ষণ যন্ত্রের জন্য কোনটি সঠিক?",
          "options": [
            "বিচ্ছুরণ ক্ষমতা কম",
            "প্রতিবিম্বের বর্ণে ত্রুটি থাকে",
            "প্রতিবিম্বের উজ্জ্বল হবে",
            "অভিলক্ষ হচ্ছে লেন্স"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মাইক্রোস্কোপ ও টেলিস্কোপ",
            "whyThisValue": "প্রতিফলক দূরবীক্ষণ যন্ত্রে প্রতিবিম্ব উজ্জ্বল হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t10:q5",
          "sourceTag": "JU A 10-11 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "মাইক্রোস্কোপ ও টেলিস্কোপ"
        },
        {
          "typeId": 20610,
          "prompt": "একটি নভো-দূরবীক্ষণ যন্ত্রের অভিলক্ষ্যের ফোকাস দূরত্ব 4m অসীম দূরত্বে ফোকাসিং-এর জন্য এর বিবর্ধন 100 হলে, ফোকাস দূরত্ব কত?",
          "options": [
            "4cm",
            "2cm",
            "6cm",
            "8cm"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মাইক্রোস্কোপ ও টেলিস্কোপ",
            "whyThisValue": "অসীমে ফোকাসিং-এর ক্ষেত্রে বিবর্ধন $m = \\frac{f_o}{f_e}$। এখানে $m = 100$, $f_o = 4\\text{ m} \\therefore f_e = \\frac{4}{100} = 0.04\\text{ m} = 4\\text{ cm}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t10:q6",
          "sourceTag": "DU A 05-06",
          "formulaIndex": 0,
          "formulaLabel": "মাইক্রোস্কোপ ও টেলিস্কোপ"
        },
        {
          "typeId": 20610,
          "prompt": "নিউটন দূরবীক্ষণ যন্ত্রের জন্য কোনটি সঠিক?",
          "options": [
            "অভিনেত্র উত্তল দর্পণ",
            "অভিনেত্র উত্তল লেন্স",
            "সমতল দর্পণ",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মাইক্রোস্কোপ ও টেলিস্কোপ",
            "whyThisValue": "নিউটনের প্রতিফলক দূরবীক্ষণ যন্ত্র: ১. একটি ফাঁপা নলের এক প্রান্তে অবতল দর্পণ থাকে। ২. নলের এক পার্শ্বে পার্শ্বনলে একটি উত্তল লেন্স অভিনেত্র হিসেবে থাকে। ৩. একটি সমতল দর্পণ $45^\\circ$ কোণে বসানো থাকে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t10:q7",
          "sourceTag": "JU A 10-11 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "মাইক্রোস্কোপ ও টেলিস্কোপ"
        },
        {
          "typeId": 20610,
          "prompt": "16 বিবর্ধন বিশিষ্ট নভো-দূরবীক্ষন যন্তের লেন্সে দুটির মধ্যে দূরত্ব 85 cm, লেন্স দুইটির ফোকাস দূরত্ব কত?",
          "options": [
            "100 cm, 10 cm",
            "80 cm, 5 cm",
            "200 cm, 2 cm",
            "500 cm, 20 cm"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মাইক্রোস্কোপ ও টেলিস্কোপ",
            "whyThisValue": "$\\frac{f_o}{f_e} = 16$ এবং $f_o + f_e = 85 \\Rightarrow 17 f_e = 85 \\therefore f_e = 5\\text{ cm}$ এবং $f_o = 80\\text{ cm}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch06-geometrical-optics:t10:q8",
          "sourceTag": "DU A 04-05, তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "মাইক্রোস্কোপ ও টেলিস্কোপ"
        }
      ]
    }
  ]
};
