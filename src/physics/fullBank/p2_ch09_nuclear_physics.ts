import type { FullBankChapterData } from "./types";

export const FULL_BANK_P2_CH09_NUCLEAR_PHYSICS: FullBankChapterData = {
  "subject": "physics",
  "paper": 2,
  "chapterNumber": 9,
  "chapterId": "p2-ch09-nuclear-physics",
  "chapterNameBn": "পরমাণুর মডেল ও নিউক্লিয়ার পদার্থবিজ্ঞান",
  "sourceKind": "full-md",
  "totalMcqCount": 160,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "p2-ch09-nuclear-physics:t1",
      "title": "পরমানু মডেল",
      "questions": [
        {
          "typeId": 20901,
          "prompt": "হলোগ্রাফি তৈরিতে কোন রশ্মি ব্যবহৃত হয়?",
          "options": [
            "ক্যাথোড রশ্মি",
            "গামা রশ্মি",
            "লেজার রশ্মি",
            "এক্স রশ্মি"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "হলোগ্রাফি তৈরিতে লেজার রশ্মি ব্যবহৃত হয়। লেজার রশ্মির সুসংগত (coherent) এবং মনোকোমাটিক (monochromatic) বৈশিষ্ট্য হলোগ্রাফিক ধারণের জন্য অপরিহার্য।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q1",
          "sourceTag": "JnU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "কোয়ান্টাম তত্ত্বের উপর প্রতিষ্ঠিত বোর পরমাণু মডেল সম্পর্কিত প্রস্তাব নয় কোনটি?",
          "options": [
            "শক্তিস্তর",
            "কৌণিক ভরবেগ",
            "শক্তির বিকিরণ",
            "জড়তার ভ্রামক"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "সঠিক উত্তর: (ঘ) জড়তার ভ্রামক। বোর পরমাণু মডেলের মূল প্রস্তাবনাগুলো হলো: শক্তিস্তর (Energy levels): ইলেকট্রনগুলো নিউক্লিয়াসের চারপাশে নির্দিষ্ট কিছু বৃত্তাকার কক্ষপথে ঘোরে, যাদের নির্দিষ্ট শক্তি থাকে। এই কক্ষপথগুলোকে শক্তিস্তর বা অনুমোদিত কক্ষপথ বলা হয়। কৌণিক ভরবেগ (Angular momentum): অনুমোদিত কক্ষপথে ঘূর্ণায়মান ইলেকট্রনের কৌণিক ভরবেগ কোয়ান্টায়িত হয়, অর্থাৎ এটি $\\frac{h}{2\\pi}$ এর পূর্ণ গুণিতক হয়। গাণিতিকভাবে, $L = n\\frac{h}{2\\pi}$ যেখানে $n = 1, 2, 3, \\dots$। শক্তির বিকিরণ (Emission of energy): ইলেকট্রন যখন উচ্চতর শক্তিস্তর থেকে নিম্নতর শক্তিস্তরে লাফিয়ে আসে, তখন এটি ফোটন আকারে শক্তি বিকিরণ করে। আবার, শক্তি শোষণ করে এটি নিম্নস্তর থেকে উচ্চস্তরে যেতে পারে। এই শক্তি বিকিরণ বা শোষণ কোয়ান্টায়িত হয়। জড়তার ভ্রামক (Moment of inertia) বোর পরমাণু মডেলের কোনো প্রস্তাবনা নয়। এটি ঘূর্ণন গতিবিদ্যায় বস্তুর জড়তা পরিমাপের একটি রাশি।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q2",
          "sourceTag": "JU 25-26 (D Unit-Set K)",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "বোরের মডেল অনুসারে হাইড্রোজেন পরমাণুতে, $r_n$ ব্যাসার্ধে ইলেকট্রনের রৈখিক ভরবেগ কোনটি? (এখানে, $n$ হচ্ছে প্রধান কোয়ান্টাম সংখ্যা এবং $\\hbar = \\frac{h}{2\\pi}$ প্লাঙ্কের হ্রাস ধ্রুবক।) (What will be the linear momentum of the electron of hydrogen at the orbit of radius $r_n$ according to the Bohr atomic model? Here, $n$ is the principal quantum number and $\\hbar = \\frac{h}{2\\pi}$ is the reduced Planck's constant.)",
          "options": [
            "$n\\hbar$",
            "$\\frac{n\\hbar}{r_n}$",
            "$n^2 r_n \\hbar$",
            "$n r_n \\hbar$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "$mvr_n = \\frac{nh}{2\\pi} \\Rightarrow mvr_n = n\\hbar \\Rightarrow p = mv = \\frac{n\\hbar}{r_n}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q3",
          "sourceTag": "DU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "নিচের কোনটি নিউক্লিয়াসে থাকে না?",
          "options": [
            "প্রোটন",
            "ইলেকট্রন",
            "নিউট্রন",
            "মেসন"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "নিউক্লিয়াসে ইলেকট্রন থাকে না। নিউক্লিয়াসে প্রোটন ও নিউট্রন থাকে। ইলেকট্রন নিউক্লিয়াসের বাইরে নির্দিষ্ট কক্ষপথে নিউক্লিয়াসকে কেন্দ্র করে ঘোরে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q4",
          "sourceTag": "Jnu A 24-25(Shift-1)",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "কোনো মৌলিক পদার্থের নিউক্লিয়াসের সাধারণ সংকেত কোনটি?",
          "options": [
            "${}_{A}^{Z} X$",
            "${}_{Z}^{A} X$",
            "${}_{Z}^{X} A$",
            "$\\mathrm{X}_{\\mathrm{Z}}^{\\mathrm{A}}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "কোনো মৌলিক পদার্থের নিউক্লিয়াসের সাধারণ সংকেত হলো ${}_{Z}^{A} X$। এখানে, $X$ হলো মৌলের প্রতীক, $A$ হলো ভরসংখ্যা (প্রোটন ও নিউট্রনের মোট সংখ্যা), এবং $Z$ হলো পারমাণবিক সংখ্যা (প্রোটনের সংখ্যা)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q5",
          "sourceTag": "KhU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "${}{18}^{40}\\mathrm{Ar}$ এবং ${}{20}^{40}\\mathrm{Ca}$ হচ্ছে-",
          "options": [
            "আইসোটোপ",
            "আইসোবার",
            "আইসোটোন",
            "আইসোমার"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "আইসোবার",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q6",
          "sourceTag": "KhU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "হাইড্রোজেনের আইসোটোপ ট্রিটিয়ামে কয়টি নিউট্রন থাকে?",
          "options": [
            "0",
            "1",
            "2",
            "3"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "ট্রিটিয়াম $\\left({}_{1}^{3}\\mathrm{H}\\right)$ এর নিউট্রন সংখ্যা $= (3 - 1) = 2$ টি",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q7",
          "sourceTag": "CU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "তড়িৎচৌম্বকীয় বর্ণালির নিচের কোন অঞ্চলের শক্তি সবচেয়ে বেশি?",
          "options": [
            "অবলোহিত (Infrared)",
            "বেতার তরঙ্গ (Radio wave)",
            "গামা রশ্মি (Gamma ray)",
            "এক্স-রশ্মি (X-ray)"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "গামা রশ্মির তরঙ্গদৈর্ঘ্য সবচেয়ে কম এবং কম্পাঙ্ক সর্বাধিক হওয়ায় এর শক্তি সবচেয়ে বেশি। বর্ণালিসমূহের শক্তিক্রম নিম্নরূপ: গামা রশ্মি > X-রশ্মি > অতিবেগুনি রশ্মি > দৃশ্যমান রশ্মি > অবলোহিত রশ্মি > মাইক্রোওয়েভ > বেতার তরঙ্গ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q8",
          "sourceTag": "CU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "${}_{90}^{234}\\mathrm{Th}$ নিউক্লিয়াসে ইলেকট্রনের সংখ্যা-",
          "options": [
            "234",
            "144",
            "90",
            "0"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "ইলেকট্রন কখনই পরমাণুর নিউক্লিয়াসে থাকে না। নিউক্লিয়াসে থাকে প্রোটন ও নিউট্রন। ইলেকট্রন থাকে নিউক্লিয়াসের বাইরে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q9",
          "sourceTag": "CU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "এলুমিনিয়াম নিউক্লিয়াসের সংকেত ${}^{27}_{13}\\text{Al}$ হলে এর নিউট্রন সংখ্যা কত?",
          "options": [
            "14",
            "13",
            "27",
            "7"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "$n = 27 - 13 = 14$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q10",
          "sourceTag": "JnU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "তড়িৎ চৌম্বক বলের ক্ষেত্রে বাহক বলা হয় কোনটি কে?",
          "options": [
            "গ্রাভিটন",
            "মেসন",
            "ফোটন",
            "বোসন"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "চার মৌলিক বলের বাহক কণা: মহাকর্ষ বল — গ্রাভিটন; তড়িৎচৌম্বক বল — ফোটন; দুর্বল নিউক্লীয় বল — $W^{\\pm}$ ও $Z^0$ বোসন; সবল নিউক্লীয় বল — গ্লুয়ন (নিউক্লিয়নের মধ্যে কার্যকর বল হিসেবে মেসন)। তাই তড়িৎচৌম্বক বলের বাহক কণা ফোটন।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q11",
          "sourceTag": "BUP FST 21-22",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "ইলেকট্রন এর অ্যান্টিপার্টিকেল হলো –",
          "options": [
            "পজিট্রন",
            "নিউট্রন",
            "প্রোটন",
            "অ্যান্টিপ্রোটন"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "ইলেকট্রনের অ্যান্টিপার্টিকেল হলো পজিট্রন। পজিট্রন ইলেকট্রনের মতোই ভরবিশিষ্ট কিন্তু এটি ধনাত্মক চার্জযুক্ত।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q12",
          "sourceTag": "JnU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "নিউক্লিয়াসের আবিষ্কারক কে?",
          "options": [
            "আর্নেস্ট রাদারফোর্ড",
            "জে, জে থমসন",
            "ম্যাক্স প্লাঙ্ক",
            "আলবার্ট আইনস্টাইন"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "আর্নেস্ট রাদারফোর্ড ১৯১১ সালে নিউক্লিয়াস আবিষ্কার করেন।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q13",
          "sourceTag": "AFMC 22-23, JU D 23-24 SET-S",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "${}^{23}_{11}\\text{Na}$ পরমাণুতে নিউক্লিয়ন আছে-",
          "options": [
            "23 টি",
            "44 টি",
            "11 টি",
            "12 টি"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "কোনো পরমাণুর প্রোটন ও নিউট্রন সংখ্যার সমষ্টিকে নিউক্লিয়ন সংখ্যা বলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q14",
          "sourceTag": "JU A 23-24 SET-I",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "$^{235}_{92}\\text{U}$ পরমাণুর নিউট্রন সংখ্যা কত?",
          "options": [
            "235",
            "92",
            "327",
            "143"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "$^{235}{92}\\text{U}$-এ নিউট্রন সংখ্যা,  চর্চায় ব্যাখ্যাটি অসম্পূর্ণ অবস্থায় শেষ হয়েছে। সম্পূর্ণ হিসাব: $^{235}{92}\\text{U}$ নিউক্লিয়াসে ভর সংখ্যা $A = 235$ ও প্রোটন সংখ্যা $Z = 92$, তাই নিউট্রন সংখ্যা $N = A - Z = 235 - 92 = 143$। মূল উত্তর ঘ) 143 সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q15",
          "sourceTag": "JU A 23-24 SET-N",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "অ্যালুমিনিয়াম নিউক্লিয়াসের সংকেত ${}_{13}^{27}\\mathrm{Al}$ এর নিউট্রন সংখ্যা কত?",
          "options": [
            "27",
            "13",
            "14",
            "40"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "নিউট্রন সংখ্যা $= 27 - 13 = 14$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q16",
          "sourceTag": "JU A 23-24 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "নিচের কোন নিউক্লিয়াসে প্রোটন ও নিউট্রনের সংখ্যা সমান?",
          "options": [
            "${}^1_1\\text{H}$",
            "${}^7_3\\text{Li}$",
            "${}^{12}_6\\text{C}$",
            "${}^{23}_{11}\\text{Na}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "$^{12}\\text{C}$ এ প্রোটন সংখ্যা $= 6$, নিউট্রন সংখ্যা $= 12 - 6 = 6$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q17",
          "sourceTag": "JU A 23-24 SET-L",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "একটি হাইড্রোজেন পরমাণু -1.5 eV শক্তি অবস্থা থেকে -3.4 eV এ আসতে হলে যে ফোটন নিঃসরন করে তার কম্পাংক-",
          "options": [
            "4.9/h",
            "-1.5/h",
            "-4.9/h",
            "1.9/h"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "$E_2 - E_1 = {-1.5 - (-3.4)}\\text{ eV} \\Rightarrow hf = 1.9 \\Rightarrow f = \\frac{1.9}{h}$ একক রূপান্তর নোট: $E_2 - E_1 = 1.9\\text{ eV}$ হওয়ায় $f = \\frac{1.9\\text{ eV}}{h}$ সমীকরণে $f$ (Hz)-এর সঠিক মান পেতে হলে প্ল্যাঙ্কের ধ্রুবক $h$-কে অবশ্যই $\\text{eV}\\cdot\\text{s}$ এককে ($h = 4.136 \\times 10^{-15}\\text{ eV}\\cdot\\text{s}$) বসাতে হবে (SI একক $\\text{J}\\cdot\\text{s}$ নয়)। মূল উত্তর ঘ) 1.9/h সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q18",
          "sourceTag": "HC 23, JU A 16-17 SET 7",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "কোনটির ফোটন শক্তি বেশি?",
          "options": [
            "এক্সরে রশ্মি",
            "ইনফ্রারেড রশ্মি",
            "লাল রশ্মি",
            "সবুজ রশ্মি"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "$E = \\frac{hc}{\\lambda} \\therefore E \\propto \\frac{1}{\\lambda}$। এখানে, এক্স-রের তরঙ্গদৈর্ঘ্য সবচেয়ে কম তাই ফোটন শক্তি বেশি।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q19",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "কোনটি সঠিক নয়?",
          "options": [
            "পানি দ্বারা লেসার রশ্মি সহজে শোষিত হয় না",
            "তড়িৎ ক্ষেত্র প্রয়োগে ফোটনকে চার্জিত করা সহজ",
            "নিম্ন চাপের গ্যাসকে উত্তপ্ত করে গ্যাসে প্লাজমা অবস্থা সৃষ্টি করা যায়",
            "ক্যাথোড রশ্মির সাহায্যে এক্স-রশ্মি উৎপন্ন করা যায়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "(ক) পানি দ্বারা লেসার রশ্মি সহজে শোষিত হয় না কারণ লেজারের আলো সুসংহত, অত্যন্ত উজ্জ্বল ও তীক্ষ্ণ; এ রশ্মি পানি দ্বারা শোষিত হয় না; এটি দিকাভিমুখী। এটি সঠিক। (খ) তড়িৎ ক্ষেত্রে ফোটনকে চার্জিত করা সহজ নয়, কারণ ফোটন একটি অযুক্ত কণা যা চার্জ বা মাস নেই। এটি সঠিক নয়। (গ) প্লাজমার কণাগুলি আয়নিত হওয়ায় গ্যাসের সাথে এর কিছু আচরণগত পার্থক্য আছে। গবেষণাগারে নিম্নচাপে রেখে গ্যাসকে (যতক্ষণ না গ্যাসীয় কণাগুলির গড় গতিশক্তি গ্যাসীয় অণু বা পরমাণুসমূহের আয়নীকরণ শক্তির কাছাকাছি হচ্ছে ততক্ষণ) উত্তপ্ত করে প্লাজমা তৈরি করা যায়। এটি সঠিক। (ঘ) ক্যাথোড রশ্মির সাহায্যে কুলীজ নলে 50000 – 100000 ভোল্ট পর্যন্ত উচ্চ বিভব প্রয়োগ করে কম তরঙ্গ দৈর্ঘ্যের এবং বেশি ভেদ ক্ষমতাসম্পন্ন এক্স-রশ্মি উৎপন্ন করা হয়। কুলীজ নল : বিজ্ঞানী কুলীজের (Coolidge) তৈরি এক্স-রশ্মি যন্ত্রই বর্তমানে এক্স-রশ্মি উৎপন্নের জন্য ব্যবহৃত হয়। যন্ত্রটিকে কুলীজ নল (Coolidge tube) বলে। এটি সঠিক। ব্যাখ্যায় ভাষাগত/ধারণাগত ত্রুটি: অযুক্ত কণা যা চার্জ বা মাস নেই অস্পষ্ট ও মুদ্রণত্রুটিযুক্ত। সঠিক তথ্য হলো ফোটন একটি চার্জহীন ও শূন্য স্থির ভরবিশিষ্ট (zero rest mass) কণা (তবে এর আপেক্ষিক ভরবেগ $p = h/\\lambda$ বিদ্যমান)। মূল উত্তর খ সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q20",
          "sourceTag": "RU H 10-11",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "কে নিউট্রন আবিষ্কার করেন?",
          "options": [
            "E.Rutherford",
            "J.Chadwick",
            "J.Thomson",
            "H.Yukawa"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "J Chadwick 1932 সালে নিউট্রন আবিষ্কার করেন। E. Rutherfur 1911 সালে নিউক্লিয়াস আবিষ্কার করেন। J. Thomson 1897 সালে ইলেকট্রন আবিষ্কার করেন।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q21",
          "sourceTag": "DU A 05-06",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "অ্যালুমিনিয়াম নিউক্লিয়াসের সংকেত হচ্ছে ${}_{13}\\text{Al}^{27}$ । এর নিউট্রন সংখ্যা কত?",
          "options": [
            "27",
            "13",
            "40",
            "14"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "নিউট্রন সংখ্যা $= 27 - 13 = 14$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q22",
          "sourceTag": "DU A 03-04",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        },
        {
          "typeId": 20901,
          "prompt": "আলফা কণা বিক্ষেপণ পরীক্ষা করেন কে?",
          "options": [
            "থমসন",
            "রাদারফোর্ড",
            "বোর",
            "বেকরেল"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পরমানু মডেল",
            "whyThisValue": "১৯১১ সালে বিজ্ঞানী রাদারফোর্ড পাতলা স্বর্ণপাতের উপর আলফা কণা অর্থাৎ হিলিয়াম পরমাণুর নিউক্লিয়াস বিক্ষেপণ করেন। পর্যাবেক্ষনঃ অধিকাংশ কণিকা স্বর্ণপাত ভেদ করে চলে যায় এবং কিছু সংখ্যাক কণিকা সামান্য পরিমাণ এদিক সেদিক বেকে যায়। আরো দেখা যায় যে, প্রায় প্রতি ২০ হাজার কণিকার মধ্যে মাত্র একটি কণিকা পুরো বেকে পিছনে ফিরে আসে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t1:q23",
          "sourceTag": "RU G 17-18, প্রামাণিক স্যার, ইসহাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "পরমানু মডেল"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "p2-ch09-nuclear-physics:t2",
      "title": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
      "questions": [
        {
          "typeId": 20902,
          "prompt": "হাইড্রোজেনের n-তম কক্ষপথের শক্তির সমীকরণ-",
          "options": [
            "$E_n = \\frac{1}{n} \\times (-13.6\\text{ eV})$",
            "$E_n = \\frac{1}{n} \\times (13.6\\text{ eV})$",
            "$E_n = \\frac{1}{n^2} \\times (-13.6\\text{ eV})$",
            "$E_n = \\frac{1}{n^2} \\times (13.6\\text{ eV})$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
            "whyThisValue": "হাইড্রোজেনের $n$-তম কক্ষপথের শক্তির সমীকরণ হলো: $E_n = - \\frac{13.6\\text{ eV}}{n^2}$। এটি বিকল্প C-এর সাথে মিলে যায়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t2:q1",
          "sourceTag": "JnU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি"
        },
        {
          "typeId": 20902,
          "prompt": "একটি $\\alpha$-কণায় ইলেকট্রনের সংখ্যা কত?",
          "options": [
            "0",
            "1",
            "2",
            "4"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
            "whyThisValue": "একটি $\\alpha$-কণায় ইলেকট্রনের সংখ্যা $0$। $\\alpha$-কণা হলো হিলিয়াম পরমাণুর নিউক্লিয়াস, যার দুটি প্রোটন এবং দুটি নিউট্রন থাকে। যেহেতু এটি দুটি ইলেকট্রন হারিয়েছে, তাই এর কোনো ইলেকট্রন নেই।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t2:q2",
          "sourceTag": "CU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি"
        },
        {
          "typeId": 20902,
          "prompt": "কোনো একটি পরমাণুর প্রথম কক্ষপথের শক্তি $-16\\text{ eV}$ হলে তার দ্বিতীয় কক্ষপথের শক্তি কত?",
          "options": [
            "$-1$",
            "$-32$",
            "$-8$",
            "$-4$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
            "whyThisValue": "প্রদত্ত মানসমূহ: প্রথম কক্ষপথের শক্তি, $E_1 = -16\\text{ eV}$, দ্বিতীয় কক্ষপথের শক্তি, $E_2 = ?$। সূত্র: বোর মডেল অনুযায়ী, একটি পরমাণুর $n$-তম কক্ষপথে ইলেকট্রনের শক্তি নিম্নলিখিত সূত্র দ্বারা প্রকাশিত হয়: $E_n = \\frac{E_1}{n^2}$ যেখানে $E_1$ হলো প্রথম কক্ষপথের শক্তি এবং $n$ হলো কক্ষপথের ক্রমসংখ্যা। সমাধান: দ্বিতীয় কক্ষপথে ($n=2$), $E_2 = \\frac{E_1}{2^2} = \\frac{-16\\text{ eV}}{4} = -4\\text{ eV}$। সুতরাং, দ্বিতীয় কক্ষপথের শক্তি হবে $-4\\text{ eV}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t2:q3",
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি"
        },
        {
          "typeId": 20902,
          "prompt": "হাইড্রোজেনের n-তম কক্ষপথের ব্যাসার্ধের সমীকরণ-",
          "options": [
            "$r_n = n \\times 0.53\\text{ \\AA}$",
            "$r_n = n^2 \\times 0.53\\text{ \\AA}$",
            "$r_n = \\frac{0.53}{n^2}\\text{ \\AA}$",
            "$r_n = \\frac{0.53}{n}\\text{ \\AA}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
            "whyThisValue": "হাইড্রোজেনের $n$-তম কক্ষপথের ব্যাসার্ধের সমীকরণ হলো: $r_n = n^2 \\times 0.53\\text{ \\AA}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t2:q4",
          "sourceTag": "BUP FST 24-25",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি"
        },
        {
          "typeId": 20902,
          "prompt": "হাইড্রোজেন পরমাণুর প্রথম বোর কক্ষের শক্তি -13.6 eV, এর ২য় কক্ষের শক্তি কত?",
          "options": [
            "-6.8 eV",
            "-3.4 eV",
            "-27.2 eV",
            "-4.7 eV"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
            "whyThisValue": "হাইড্রোজেন পরমাণুর ২য় কক্ষপথের শক্তি হবে $-3.4\\text{ eV}$। বোর মডেল অনুসারে, হাইড্রোজেন পরমাণুর $n$-তম কক্ষপথের শক্তির সমীকরণটি হলো: $E_n = \\frac{E_1}{n^2}$। দেওয়া আছে, প্রথম কক্ষের শক্তি $(E_1) = -13.6\\text{ eV}$, ২য় কক্ষের জন্য $n = 2$। সুতরাং, $E_2 = \\frac{-13.6}{2^2}\\text{ eV} = \\frac{-13.6}{4}\\text{ eV} = -3.4\\text{ eV}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t2:q5",
          "sourceTag": "GST A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি"
        },
        {
          "typeId": 20902,
          "prompt": "একটি নিউট্রনের ভর $1.67 \\times 10^{-27}$ kg এবং এটি $4 \\times 10^4$ m/s বেগে গতিশীল। এর গতিশক্তি কত?",
          "options": [
            "$5.67 \\times 10^{-4}\\text{ J}$",
            "$1.67 \\times 10^{-4}\\text{ J}$",
            "$1.6 \\times 10^{-10}\\text{ J}$",
            "$1.28 \\times 10^{-18}\\text{ J}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
            "whyThisValue": "নিউট্রনের ভর, $m = 1.67 \\times 10^{-27}\\text{ kg}$, বেগ, $v = 4 \\times 10^4\\text{ m/s}$। গতিশক্তি, $E_k = \\frac{1}{2}mv^2 = \\frac{1}{2} \\times (1.67 \\times 10^{-27}) \\times (4 \\times 10^4)^2 = 0.5 \\times 1.67 \\times 10^{-27} \\times 16 \\times 10^8 = 1.336 \\times 10^{-18}\\text{ J}$ গণনা ও অপশন ত্রুটি: প্রদত্ত মান দিয়ে সঠিক হিসাব করলে $E_k = \\frac{1}{2} \\times 1.67 \\times 10^{-27} \\times (4 \\times 10^4)^2 = 1.336 \\times 10^{-18}\\text{ J}$ আসে; কিন্তু অপশন ঘ) ও চিহ্নিত উত্তরে $1.28 \\times 10^{-18}\\text{ J}$ লেখা হয়েছে। নিকটতম বিকল্প হিসেবে মূল উত্তর ঘ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t2:q6",
          "sourceTag": "FET 20-21",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি"
        },
        {
          "typeId": 20902,
          "prompt": "বোর মডেল অনুসারে, n-তম কক্ষপথে ইলেকট্রনের মোট শক্তি $E_n$ হলে, নিচের কোনটি সঠিক?",
          "options": [
            "$E_n \\propto \\frac{1}{n}$",
            "$E_n \\propto \\frac{1}{n^2}$",
            "$E_n \\propto n$",
            "$E_n \\propto n^2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
            "whyThisValue": "বোর মডেল অনুসারে, $n$-তম কক্ষপথে ইলেকট্রনের মোট শক্তি ($E_n$) $n$-এর বর্গের ব্যস্তানুপাতিক। অর্থাৎ, $E_n \\propto \\frac{1}{n^2}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t2:q7",
          "sourceTag": "RU C 24-25",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি"
        },
        {
          "typeId": 20902,
          "prompt": "$6630\\text{ \\AA}$ তরঙ্গদৈর্ঘ্য এর ফোটনের শক্তি কত?",
          "options": [
            "$6 \\times 10^{-19}\\text{ J}$",
            "$4 \\times 10^{-19}\\text{ J}$",
            "$5 \\times 10^{-19}\\text{ J}$",
            "$3 \\times 10^{-19}\\text{ J}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
            "whyThisValue": "ফোটনের শক্তি $E = \\frac{hc}{\\lambda} = \\frac{6.63 \\times 10^{-34} \\times 3 \\times 10^8}{6630 \\times 10^{-10}} = 3 \\times 10^{-19}\\text{ J}$। সঠিক উত্তর: ঘ) $3 \\times 10^{-19}\\text{ J}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t2:q8",
          "sourceTag": "JnU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি"
        },
        {
          "typeId": 20902,
          "prompt": "একটি ইলেকট্রনকে v বিভব পার্থক্যের মধ্যে রাখলে, ইলেকট্রনের বেগ v ও প্রযুক্ত বিভব পার্থক্যের মধ্যে সম্পর্ক কোনটি?",
          "options": [
            "$v = \\sqrt{\\left(\\frac{eV}{m}\\right)}$",
            "$v = \\sqrt{\\left(\\frac{2eV}{m}\\right)}$",
            "$v = \\frac{eV^2}{m}$",
            "$v = \\frac{1}{2}mV^2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
            "whyThisValue": "$E = \\frac{1}{2}mv^2; w = E = VQ = eV \\Rightarrow eV = \\frac{1}{2}mv^2 \\Rightarrow v = \\sqrt{\\frac{2eV}{m}}$ প্রশ্নে মুদ্রণত্রুটি: বেগ এবং বিভব পার্থক্য উভয়কে ছোটহাতের v লেখা হয়েছে; বিভব পার্থক্য বড়হাতের V হবে। মূল উত্তর খ) সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t2:q9",
          "sourceTag": "DU A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি"
        },
        {
          "typeId": 20902,
          "prompt": "বোরের স্বীকার্য অনুযায়ী অনুমোদিত কক্ষপথে ইলেকট্রনের কৌণিক ভরবেগ হলো-",
          "options": [
            "$L = \\frac{nh}{2\\pi}$",
            "$L = \\frac{2\\pi}{nh}$",
            "$L = \\frac{2n\\pi}{h}$",
            "$\\frac{2nh}{\\pi}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
            "whyThisValue": "বোরের ২য় স্বীকার্য (কৌণিক ভরবেগের কোয়ান্টায়ন) অনুসারে, অনুমোদিত কক্ষপথে ঘূর্ণায়মান ইলেকট্রনের কৌণিক ভরবেগ $\\frac{h}{2\\pi}$-এর পূর্ণ সংখ্যার গুণিতক, অর্থাৎ $L = mvr = \\frac{nh}{2\\pi}$। সঠিক উত্তর: ক) $L = \\frac{nh}{2\\pi}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t2:q10",
          "sourceTag": "JU A 2024-25 Set 13",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি"
        },
        {
          "typeId": 20902,
          "prompt": "হাইড্রোজেন পরমানুর প্রথম বোর কক্ষে ইলেকট্রনের মোট শক্তি -13.6eV। তৃতীয় বোর কক্ষে মোট শক্তি কত?",
          "options": [
            "-1.5 eV",
            "-3.4 eV",
            "-4.5 eV",
            "-40.8 eV"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
            "whyThisValue": "বোর মডেল অনুসারে $E_n = \\frac{E_1}{n^2}$। তৃতীয় কক্ষপথের ($n = 3$) জন্য $E_3 = \\frac{-13.6}{3^2} = \\frac{-13.6}{9} = -1.51\\text{ eV} \\approx -1.5\\text{ eV}$। সঠিক উত্তর: ক) -1.5 eV।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t2:q11",
          "sourceTag": "JU A 2024-25 Set 13",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি"
        },
        {
          "typeId": 20902,
          "prompt": "একটি হাইড্রোজেন পরমাণু উত্তেজিত অবস্থা থেকে ভূমি অবস্থায় ফিরে আসলে-",
          "options": [
            "ফোটন শোষণ করে",
            "ফোটন নিঃসরণ করে",
            "শক্তি শোষণ করে",
            "আয়নিত হয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
            "whyThisValue": "একটি হাইড্রোজেন পরমাণু ভূমি অবস্থা থেকে শক্তি শোষণ করে উত্তেজিত অবস্থায় পৌছায়। একইভাবে, হাইড্রোজেন পরমাণুটি উত্তেজিত অবস্থা থেকে ভূমি অবস্থায় ফিরে আসলে সম-পরিমাণ শক্তি বিকিরণ করবে, যা ফোটন আকারে নিঃসরিত হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t2:q12",
          "sourceTag": "GST A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি"
        },
        {
          "typeId": 20902,
          "prompt": "হাইড্রোজেন পরমাণুর প্রথম বোর কক্ষের শক্তি $-13.6\\text{ eV}$ হলে, এর তৃতীয় কক্ষের শক্তি কত?",
          "options": [
            "$-1.5\\text{ eV}$",
            "$-3.4\\text{ eV}$",
            "$-4.5\\text{ eV}$",
            "$-40.8\\text{ eV}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
            "whyThisValue": "আমরা জানি, $E_n = \\frac{1}{n^2} \\times (-13.6\\text{ eV}) \\Rightarrow E_3 = \\frac{1}{3^2} \\times (-13.6\\text{ eV}) = -1.5\\text{ eV}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t2:q13",
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি"
        },
        {
          "typeId": 20902,
          "prompt": "হাইড্রোজেন পরমাণুর প্রথম বোর কক্ষে ইলেক্ট্রনের মােট শক্তি –13.6 eV। তৃতীয় বাের কক্ষে মােট শক্তি কত?",
          "options": [
            "-1.5eV",
            "-3.4eV",
            "-4.5eV",
            "-40.8eV"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
            "whyThisValue": "$n$ তম কক্ষপথে ইলেকট্রনের মোট শক্তি $E_n = \\frac{-13.6}{n^2}\\text{ eV}$। তৃতীয় কক্ষপথে ইলেকট্রনের শক্তি $E_3 = \\frac{-13.6}{(3)^2}\\text{ eV} = -1.51\\text{ eV}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t2:q14",
          "sourceTag": "DU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি"
        },
        {
          "typeId": 20902,
          "prompt": "হাইড্রোজেন পরমাণুর প্রথম বোর কক্ষে ইলেক্ট্রনের মোট শক্তি -13.6eV । তৃতীয় বোর কক্ষে মোট শক্তি কত?",
          "options": [
            "-1.5 eV",
            "-3.4 eV",
            "-4.5 eV",
            "-40.8 eV"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
            "whyThisValue": "$n$ তম কক্ষে মোট শক্তি $= \\frac{e_1}{n^2} = \\frac{-13.6}{3^2} = -1.5\\text{ eV}$, যেখানে $e_1$ = প্রথম বোর কক্ষে ইলেকট্রনের শক্তি, $n$ = কক্ষের সংখ্যা।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t2:q15",
          "sourceTag": "JU A 23-24 SET-M",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি"
        },
        {
          "typeId": 20902,
          "prompt": "হাইড্রোজেন পরমাণুর প্রথম বোর কক্ষে ইলেকট্রনের মোট শক্তি $-13.6\\text{ eV}$ হলে এর দ্বিতীয় বোর কক্ষের শক্তি কত?",
          "options": [
            "$-54.4\\text{ eV}$",
            "$-27.2\\text{ eV}$",
            "$-3.4\\text{ eV}$",
            "$-6.8\\text{ eV}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
            "whyThisValue": "আমরা জানি, $E_n = -\\frac{13.6}{n^2} \\Rightarrow E_2 = -\\frac{13.6}{2^2} = -\\frac{13.6}{4} = -3.4\\text{ eV}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t2:q16",
          "sourceTag": "JU A 23-24 SET-Q",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি"
        },
        {
          "typeId": 20902,
          "prompt": "প্রথম তিনটি বোর কক্ষপথের ব্যাসার্ধের অনুপাত হচ্ছে -",
          "options": [
            "1 : 1/4 : 1/9",
            "1 : 2 : 3",
            "1 : 4 : 9",
            "1 : 8 : 27"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
            "whyThisValue": "বোর পরমাণু মডেল অনুসারে, $r_n \\propto n^2$ অর্থাৎ ইলেকট্রনের কক্ষপথের ব্যাসার্ধ কক্ষপথের ক্রম সংখ্যার অর্থাৎ প্রধান কোয়ান্টামসংখ্যার বর্গের সমানুপাতে পরিবর্তিত হয়। $r_n = n^2 r_1$; $n = 2$ হলে, $r_2 = 4r_1$; $n = 3$ হলে, $r_3 = 9r_1$। প্রথম তিনটি বোর কক্ষপথের ব্যাসার্ধের অনুপাত হচ্ছে— $1:4:9$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t2:q17",
          "sourceTag": "RU C 19-20 (Group-1)",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি"
        },
        {
          "typeId": 20902,
          "prompt": "\"হাইড্রোজেন পরমাণুর আয়নায়ন বিভব 13.6 eV\" এর অর্থ কি?",
          "options": [
            "ইলেক্ট্রন ও প্রোটনের মধ্যে ভর পার্থক্য 13.6 eV",
            "প্রথম শক্তিস্তরের ইলেক্ট্রনের শক্তি -13.6 eV",
            "প্রথম হতে দ্বিতীয় শক্তিস্তরে পরমাণুকে উত্তেজিত করতে 13.6 eV শক্তির প্রয়োজন",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
            "whyThisValue": "আয়নায়ন বিভব হলো- কোনো পরমাণুর 1 mol ইলেকট্রন কে অসীমে নিয়ে যে পরিমাণ শক্তির প্রয়োজন হয়। যেহেতু H এর ১ম শক্তিস্তরের শক্তি $-13.6\\text{ eV}$ এবং এর ইলেকট্রন সংখ্যা 1 তাই H এর আয়নায়ন বিভব $13.6\\text{ eV}$। ব্যাখ্যায় পদার্থবিজ্ঞান ত্রুটি: একটি একক হাইড্রোজেন পরমাণুর ১টি ইলেকট্রনকে অসীমে নিতে $13.6\\text{ eV}$ শক্তি লাগে ($1\\text{ mol}$ ইলেকট্রনের জন্য প্রায় $1312\\text{ kJ/mol}$)। এছাড়া আয়নন বিভব-এর সঠিক একক V ($13.6\\text{ V}$) এবং আয়নন শক্তি-র একক eV ($13.6\\text{ eV}$)। মূল উত্তর খ) সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t2:q18",
          "sourceTag": "RU C 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি"
        },
        {
          "typeId": 20902,
          "prompt": "সোডিয়াম পরমাণু থেকে হলুদ বর্ণের একটি বিকিরণ নিঃসৃত হয় যার তরঙ্গদৈর্ঘ্য $6630 \\times 10^{-10}\\text{ m}$। যে দুটি শক্তিস্তরের মধ্যে এই বিকিরণ হয় তাদের শক্তির পার্থক্য হবে-",
          "options": [
            "2.075eV",
            "1.87eV",
            "3.175eV",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি",
            "whyThisValue": "$E = \\frac{hc}{\\lambda} = \\frac{6.63 \\times 10^{-34} \\times 3 \\times 10^8}{6630 \\times 10^{-10}} = 3 \\times 10^{-19}\\text{ J} = \\frac{3 \\times 10^{-19}}{1.6 \\times 10^{-19}}\\text{ eV} = 1.87\\text{ eV}$ রাউন্ডিং নোট: $\\frac{3 \\times 10^{-19}}{1.6 \\times 10^{-19}} = 1.875\\text{ eV}$ (দশমিকের দুই ঘরে রাউন্ড করলে $1.88\\text{ eV}$, তবে প্রদত্ত বিকল্পে $1.87\\text{ eV}$ থাকায় মূল উত্তর খ) 1.87eV গ্রহণযোগ্য)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t2:q19",
          "sourceTag": "JU A 15-16 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাসার্ধ,বেগ,ইলেক্ট্রনের শক্তি"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "p2-ch09-nuclear-physics:t3",
      "title": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
      "questions": [
        {
          "typeId": 20903,
          "prompt": "সবচেয়ে বেশি ভেদনক্ষমতা সম্পন্ন রশ্মি কোনটি?",
          "options": [
            "আলফা",
            "বিটা",
            "গামা",
            "এক্স রশ্মি"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "সর্বোচ্চ ভেদনক্ষমতা সম্পন্ন রশ্মি হলো গামা রশ্মি। প্রদত্ত Supporting Details অনুসারে, গামা রশ্মি উচ্চ ভেদনক্ষমতা সম্পন্ন এবং এটি জীবদেহের কোষের DNA-কে ক্ষতিগ্রস্ত করতে পারে। তাই বিকল্প C সঠিক উত্তর।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q1",
          "sourceTag": "RU C 25-26 (Shift-1)",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "কোন একটি তেজস্ক্রিয় পদার্থের অর্ধায়ু 10 দিন। কত দিনে ঐ পদার্থের $75\\%$ ক্ষয়প্রাপ্ত হয়?",
          "options": [
            "20",
            "30",
            "40",
            "50"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "কোন একটি তেজস্ক্রিয় পদার্থের অর্ধায়ু ($T_{1/2}$) $= 10$ দিন। আমরা জানি, তেজস্ক্রিয় ক্ষয়ের সূত্রানুযায়ী, অবশিষ্ট পদার্থের ভগ্নাংশ ($N/N_0$) $= (1/2)^n$, যেখানে $n$ হলো অর্ধায়ুর সংখ্যা। যদি 75% ক্ষয়প্রাপ্ত হয়, তাহলে অবশিষ্ট থাকে $100\\% - 75\\% = 25\\%$। অর্থাৎ, অবশিষ্ট পদার্থের ভগ্নাংশ হলো $0.25$ বা $1/4$। $\\frac{N}{N_0} = \\left(\\frac{1}{2}\\right)^n \\Rightarrow \\frac{1}{4} = \\left(\\frac{1}{2}\\right)^n = \\left(\\frac{1}{2}\\right)^2 \\therefore n = 2$। মোট সময় $t = n \\times T_{1/2} = 2 \\times 10 = 20$ দিন। টাইপ বিন্যাস নোট: এটি অর্ধায়ু ও ক্ষয় সূত্রের প্রশ্ন, যা বিষয়বস্তুগতভাবে টাইপ ৫-এর অন্তর্ভুক্ত (একই অধ্যায়ের)। হিসাব ও মূল উত্তর ক) 20 সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q2",
          "sourceTag": "GST A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "বিটা ক্ষয় হয় কোন বলের কারণে?",
          "options": [
            "সবল নিউক্লীয়",
            "দুর্বল নিউক্লীয়",
            "তড়িৎ চুম্বকীয়",
            "মহাকর্ষ"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "বিটা ক্ষয় একটি পারমাণবিক প্রক্রিয়া যেখানে একটি নিউট্রন একটি প্রোটনে রূপান্তরিত হয়ে একটি বিটা কণা এবং একটি নিউট্রিনো নির্গত করে। এই প্রক্রিয়াটি দুর্বল নিউক্লীয় বল দ্বারা পরিচালিত হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q3",
          "sourceTag": "FET 23-24",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "কোন কণার সাথে এন্টি-নিউট্রিনো নির্গত হয়?",
          "options": [
            "আলফা",
            "বিটা",
            "গামা",
            "সব"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "বিটা ক্ষয়ের সময় এন্টি-নিউট্রিনো নির্গত হয়। যখন একটি নিউট্রন একটি প্রোটন, একটি ইলেকট্রন এবং একটি এন্টি-নিউট্রিনোতে বিভক্ত হয়, তখন এই প্রক্রিয়া ঘটে। এটিকে বিটা ক্ষয় বলা হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q4",
          "sourceTag": "RU C 25-26 (Shift-1)",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "বিটা ক্ষয়- এর সাথে কোন চার্জহীন কণা নির্গত হয়?",
          "options": [
            "প্রোটন",
            "ইলেক্ট্রন",
            "ফোটন",
            "নিউট্রিনো"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "বিটা ক্ষয়- হল একটি ধরনের পারমাণবিক ক্ষয় যাতে একটি নিউট্রন একটি প্রোটন, একটি ইলেকট্রন এবং একটি নিউট্রিনোতে বিভক্ত হয়। এই প্রক্রিয়ায়, নিউট্রনের নিউট্রিনো বাহিত চার্জের পরিমাণ ইলেকট্রনের চার্জের সমান কিন্তু বিপরীত চিহ্নের হয়। তাই, বিটা ক্ষয়- এর সাথে একটি চার্জহীন কণা নির্গত হয়, যা হল নিউট্রিনো। ব্যাখ্যায় গুরুতর পদার্থবিজ্ঞান ত্রুটি! মূল ব্যাখ্যায় দাবি করা হয়েছে যে নিউট্রিনো বাহিত চার্জের পরিমাণ ইলেকট্রনের চার্জের সমান কিন্তু বিপরীত চিহ্নের হয়—যা সম্পূর্ণ ভুল। সঠিক তথ্য: নিউট্রিনো ($\\nu_e$) ও অ্যান্টিনিউট্রিনো ($\\bar{\\nu}_e$) উভয়ই চার্জহীন কণা (কোনো বৈদ্যুতিক আধান নেই)। $\\beta^-$ ক্ষয়ে ($n \\to p + e^- + \\bar{\\nu}_e$) ইলেকট্রনের সাথে অ্যান্টিনিউট্রিনো নির্গত হয়। মূল উত্তর ঘ) নিউট্রিনো।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q5",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "ভেদনক্ষমতার ক্রম অনুসারে $\\alpha$-কণা, $\\beta$-কণা ও $\\gamma$-কণা রশ্মির বিকিরণগুলো সাজানো যায়-",
          "options": [
            "$\\alpha, \\beta, \\gamma$",
            "$\\gamma, \\alpha, \\beta$",
            "$\\gamma, \\beta, \\alpha$",
            "$\\alpha, \\gamma, \\beta$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "ভেদনক্ষমতার ক্রম অনুসারে $\\alpha$-কণা, $\\beta$-কণা ও $\\gamma$-কণা রশ্মির বিকিরণগুলো হলো $\\gamma > \\beta > \\alpha$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q6",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "গামা রশ্মির ক্ষেত্রে নিচের কোনটি ভুল?",
          "options": [
            "কোনো ভর নেই",
            "চার্জ ধনাত্মক",
            "আলোর বেগে চলে",
            "আয়নায়ন ক্ষমতা আছে"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "সঠিক উত্তর: (B) চার্জ ধনাত্মক। গামা রশ্মি তড়িৎচৌম্বকীয় বিকিরণ। এর ভর নেই, এটি আলোর বেগে চলে এবং এর কোনো বৈদ্যুতিক আধান নেই। তাই গামা রশ্মির চার্জ ধনাত্মক নয়—উক্তিটি ভুল।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q7",
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "রেডিয়ামের অর্ধজীবন 1590 বছর। এর গড় জীবন কত বছর?",
          "options": [
            "2304",
            "2300",
            "2294",
            "2290"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "রেডিয়ামের অর্ধজীবন $T_{1/2} = 1590$ বছর। গড় জীবন কাল, $\\tau = \\frac{T_{1/2}}{\\ln 2} = \\frac{1590}{0.693} = 2294$ বছর। টাইপ বিন্যাস নোট: এটি অর্ধায়ু ও গড় আয়ুর প্রশ্ন, যা বিষয়বস্তুগতভাবে টাইপ ৫-এর অন্তর্ভুক্ত (একই অধ্যায়ের)। হিসাব ও মূল উত্তর গ) 2294 সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q8",
          "sourceTag": "GST A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "$\\alpha, \\beta$ এবং $\\gamma$ কনা গুলোর চার্জ যথাক্রমে-",
          "options": [
            "$-2, +1$ and $0$",
            "$+1, -1$ and $0$",
            "$-1, +1$ and $0$",
            "$+2, -1$ and $0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "Ans: $\\alpha$ কণা ধনাত্মক চার্জ বহন করে এবং এর চার্জ +2; $\\beta$ কণা ঋণাত্মক চার্জ বহন করে, এর চার্জ হলো -1; এবং $\\gamma$ কনা হলো চার্জ বিহীন অর্থাৎ এর চার্জ 0।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q9",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "নিচের কোনটি বিটা রশ্মির ধর্ম?",
          "options": [
            "তরঙ্গধর্মী",
            "কণাধর্মী",
            "চার্জ নাই",
            "জড়তা নাই"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "বিটা রশ্মির উল্লেখযোগ্য ধর্মগুলো হলো: এরা ঋণ চার্জ বহন করে। এই চার্জের মান $1.6 \\times 10^{-19}\\text{ C}$। বিভিন্ন তেজস্ক্রিয় বস্তু হতে বিটা রশ্মি প্রচণ্ড বেগে নির্গত হয়। এই বেগ $0.9 \\times 10(-19)$ হতে পর্যন্ত হতে $2.9 \\times 10^{8}\\text{ ms}^{-1}$ পারে যা আলোর বেগের কাছাকাছি। ব্যাখ্যায় বেগের মান বিকৃত/মুদ্রণত্রুটি: $0.9 \\times 10(-19)$ ভুল; বিটা রশ্মির বেগ সাধারণত প্রায় $0.9 \\times 10^8\\text{ ms}^{-1}$ (বা $0.3c$) থেকে $2.9 \\times 10^8\\text{ ms}^{-1}$ (আলোর বেগের কাছাকাছি) পর্যন্ত হতে পারে। মূল উত্তর খ) কণাধর্মী সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q10",
          "sourceTag": "JCC 25, প্রামাণিক স্যার, JU A 24-25 SET-7",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "কোন রশ্মি/ কণার ভেদন ক্ষমতা সবচেয়ে বেশী?",
          "options": [
            "আলফা",
            "এক্স-রে",
            "গামা",
            "বিটা"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "তড়িৎ চৌম্বকীয় তরঙ্গের প্রকৃতি এবং ভরহীন হওয়ার কারণে গামা রশ্মির শক্তি ও ভেদন ক্ষমতা সবচেয়ে বেশি। গামা ($\\gamma$): এর ভেদন ক্ষমতা সবচেয়ে বেশি। বিটা ($\\beta$): এর ভেদন ক্ষমতা আলফা কণার চেয়ে প্রায় ১০০ গুণ বেশি। আলফা ($\\alpha$): এর ভেদন ক্ষমতা সবচেয়ে কম।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q11",
          "sourceTag": "GST A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "কোনটি ফোটন কণার বৈশিষ্ট্য নয়?",
          "options": [
            "আয়নিত করা যায় না",
            "এর ভর শূন্য",
            "এর ভরবেগ শূন্য",
            "এটি আলোর বেগে চলে"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "ফোটন কণার প্রধান ধর্মগুলি হলো: প্রতিটি ফোটন কণাই চার্জহীন অর্থাৎ নিস্তড়িৎ; প্রতিটি ফোটন কণা আলোর বেগে চলে; একটি ফোটন কণার শক্তি $E = h\\nu$; ফোটন কণার স্থির ভর শূন্য; এদের আয়নিত করা যায় না; ফোটন ভরহীন কণা হলেও এর সুনির্দিষ্ট ভরবেগ আছে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q12",
          "sourceTag": "RU C 21-22 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "তেজস্ক্রিয়তা হল-",
          "options": [
            "পরমানুর স্বতঃস্ফূর্ত ভাঙ্গন",
            "পরমানুর নিউক্লিয়াসের স্বতঃস্ফূর্ত ভাঙ্গন",
            "নিউক্লিয়াসস্থ প্রোটন সমুহের স্বতঃস্ফূর্ত ভাঙ্গন",
            "নিউক্লিয়াসস্থ ইলেক্ট্রন সমুহের স্বতঃস্ফূর্ত ভাঙ্গন"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "তেজস্ক্রিয় মৌলিক পদার্থের স্বতঃস্ফূর্তভাবে ভেঙ্গে যাওয়া এবং তা থেকে আলফা, বিটা ও গামা তেজস্ক্রিয় রশ্মি নির্গত হওয়ার ঘটনাকে তেজস্ক্রিয়তা বলে। দেখা গেছে, যেসব মৌলের পারমাণবিক সংখ্যা 83 অপেক্ষা বেশি তারা সকলেই তেজস্ক্রিয়। তবে 83 বা তা অপেক্ষা কম পারমাণবিক সংখ্যা বিশিষ্ট মৌলের কিছু তেজস্ক্রিয় আইসোটোপ আছে। তেজস্ক্রিয়তার এস.আই একক বেকেরেল (Bq)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q13",
          "sourceTag": "CU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "2020 সালে নােবেলজয়ী পদার্থবিজ্ঞানী হচ্ছেন-",
          "options": [
            "Reinhard Genzel",
            "James Peebles",
            "Arthur Ashkin",
            "Kip S. Thorne"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "২০২০ সালে নোবেলজয়ী পদার্থবিজ্ঞানী হচ্ছেন রেইনহার্ড গেনজেল (Reinhard Genzel), আন্দ্রেয়া গেজ (Andrea Ghez) এবং রজার পেনরোজ (Roger Penrose)। অফ-চ্যাপ্টার/সাধারণ জ্ঞান নোট: ২০২০ সালের পদার্থবিজ্ঞানে নোবেল পুরস্কার কৃষ্ণগহ্বর গবেষণার জন্য দেওয়া হয়েছিল, যা পরমাণুর মডেল বা তেজস্ক্রিয়তা টপিকের সাথে সরাসরি সম্পৃক্ত নয়। তথ্যগতভাবে উত্তর ক) Reinhard Genzel সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q14",
          "sourceTag": "RU C 20-21 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "পোলোনিয়াম $^{214}\\text{Po}(Z=84)$ এর $\\alpha$-বিকিরণের মাধ্যমে প্রাপ্ত মৌল হচ্ছে-",
          "options": [
            "$^{214}\\text{Po}(Z=84)$",
            "$^{210}\\text{Pb}(Z=82)$",
            "$^{214}\\text{At}(Z=85)$",
            "$^{210}\\text{Bi}(Z=83)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "$_{84}^{214}\\text{Po} - _{2}^{4}\\text{He} \\to _{82}^{210}\\text{Pb}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q15",
          "sourceTag": "DU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "বিটা ক্ষয়-এর সাথে কোন চার্জহীন কণা নির্গত হয়?",
          "options": [
            "প্রোটন",
            "ইলেক্ট্রন",
            "ফোটন",
            "নিউট্রিনো"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "আলফা কণা → ${2}^{4}\\text{He}^{2+}$; বিটা কণা → ${-1}^{0}\\text{e}$; গামা কণা → $\\gamma$ ব্যাখ্যা অপ্রাসঙ্গিক: চর্চার ব্যাখ্যায় কেবল $\\alpha, \\beta, \\gamma$ কণার প্রতীক দেওয়া হয়েছে, প্রশ্নের চার্জহীন কণার কোনো উল্লেখ নেই। সঠিক ব্যাখ্যা: $\\beta^+$ ক্ষয়ে নিউট্রিনো ($\\nu_e$) এবং $\\beta^-$ ক্ষয়ে অ্যান্টিনিউট্রিনো ($\\bar{\\nu}_e$) নামক চার্জহীন কণা নির্গত হয়। মূল উত্তর ঘ) নিউট্রিনো।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q16",
          "sourceTag": "RU C 18-19",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "আলফা রশ্মি কি?",
          "options": [
            "হাইড্রোজেন এট্ম",
            "টিট্রিয়াম নিউক্লিয়াস",
            "হিলিয়াম এট্ম",
            "হিলিয়াম নিউক্লিয়াস"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "দ্বি-ধনাত্মক হিলিয়ামের নিউক্লিয়াসকে আলফা কণা বা আলফা রশ্মি বলে। আলফা কণা বা আলফা রশ্মি হিলিয়াম নিউক্লিয়াসের সমতুল্য। দুটি প্রোটন আর দুটো নিউট্রন থাকে। এর ভর হাইড্রোজেন পরমাণুর চার গুণ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q17",
          "sourceTag": "CU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "একটি পাত্রে রক্ষিত তেজস্ক্রিয় পদার্থ থেকে নির্গত কোন রশ্মিটি তড়িৎচুম্বকীয় ধর্ম প্রকাশ করে-",
          "options": [
            "আলফা রশ্মি",
            "বিটা রশ্মি",
            "গামা রশ্মি",
            "সকলেই"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "সাধারণ ভাবে $\\alpha$ ও $\\beta$ কণার নির্গমনের মাধ্যমে কোন তেজস্ক্রিয় মৌলের নিউক্লিয়াস একটি সুস্থিত অতেজস্ক্রিয় মৌলের নিউক্লিয়াসে পরিণত হলেও সেই নিউক্লিয়াসে কিছু অতিরিক্ত শক্তি থেকে যায়। এই শক্তিই তড়িৎ-চুম্বকীয় তরঙ্গ রূপে পরমাণুর কেন্দ্রক বা নিউক্লিয়াস থেকে নির্গত হয় যা $\\gamma$-রশ্মি নামে পরিচিত।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q18",
          "sourceTag": "JU A 19-20 SET-C",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "বেশি থেকে কম ভেদন ক্ষমতা ক্রমে তিনটি তেজস্ক্রিয় রশ্মি হলো-",
          "options": [
            "Alpha, Gamma & Beta",
            "Beta, Gamma & Alpha",
            "Gamma, Alpha & Beta",
            "Gamma, Beta & Alpha"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "বেশি থেকে কম ভেদন ক্ষমতা ক্রমে তিনটি তেজস্ক্রিয় রশ্মি হলো- Gamma, Beta & Alpha.",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q19",
          "sourceTag": "DU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "$_{83}^{214}\\text{Bi}$ আইসোটোপ হতে একটি আলফা কণা নিঃসরণ এর ফলে প্রোডাক্ট আইসোটোপ হবে-",
          "options": [
            "$_{79}^{210}\\text{Au}$",
            "$_{81}^{210}\\text{Tl}$",
            "$_{83}^{210}\\text{Bi}$",
            "$_{85}^{218}\\text{At}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "যখন একটি নিউক্লিয়াস থেকে একটি আলফা কণা ($2^4\\text{He}$) নির্গত হয়, তখন এর ভর সংখ্যা 4 কমে যায় এবং পারমাণবিক সংখ্যা 2 কমে যায়। ${83}^{214}\\text{Bi} \\rightarrow _Z^A\\text{X} + 2^4\\text{He}$। ভর সংখ্যা $A = 214 - 4 = 210$ এবং পারমাণবিক সংখ্যা $Z = 83 - 2 = 81$। সুতরাং নতুন আইসোটোপটি হলো ${81}^{210}\\text{Tl}$ (থ্যালিয়াম)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q20",
          "sourceTag": "DU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "রঙিন টেলিভিশন থেকে কোন ধরনের ক্ষতিকারক রশ্মি নির্গত হয়-",
          "options": [
            "গামা",
            "বিটা",
            "রঞ্জন",
            "কসমিক"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "রঙিন টেলিভিশনের সিআরটি (Cathode Ray Tube) মনিটরে উচ্চ গতির ইলেকট্রন যখন পর্দার ফ্লুরোসেন্ট পদার্থের ওপর আঘাত করে, তখন সেখানে কিছু গৌণ বিকিরণ তৈরি হয়। এই উচ্চ গতির ইলেকট্রনগুলো পর্দার কাঁচ বা ভেতরের ধাতব অংশের সাথে সংঘর্ষের ফলে খুব মৃদু মাত্রার রঞ্জন রশ্মি বা এক্স-রে (X-ray) উৎপন্ন করতে পারে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q21",
          "sourceTag": "RU C 10-11",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "গামা রশ্মি সম্পর্কে কোনটি সঠিক?",
          "options": [
            "ধনাত্মক চার্জ যুক্ত",
            "ঋণাত্মক চার্জ যুক্ত",
            "চার্জ নিরপেক্ষ",
            "চৌম্বক ক্ষেত্র দ্বারা বিক্ষিপ্ত হয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "গামা রশ্মির বৈশিষ্ট্য: তড়িৎ চৌম্বক তরঙ্গ, ভরহীন, আধান নিরপেক্ষ/আধান নেই, বেগ $3 \\times 10^8\\text{ ms}^{-1}$, পাল্লা $30\\text{ cm}$ লোহা, তরঙ্গদৈর্ঘ্য $1.37 \\times 10^{-10}\\text{ m}$ থেকে $7.1 \\times 10^{-14}\\text{ m}$। ধারণাগত নোট: গামা রশ্মি ($\\gamma$) তড়িৎচুম্বকীয় তরঙ্গ হওয়ায় এর কোনো নির্দিষ্ট/সুনির্দিষ্ট পাল্লা (range) নেই; পদার্থের মধ্য দিয়ে যাওয়ার সময় এর তীব্রতা সূচকীয়ভাবে ($I = I_0 e^{-\\mu x}$) হ্রাস পায়। মূল উত্তর গ) চার্জ নিরপেক্ষ সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q22",
          "sourceTag": "JU A 14-15 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "কোন তেজস্ক্রিয় মৌল হতে আলফা নির্গত হলে নিচের কোন উক্তিটি সত্যি?",
          "options": [
            "প্রোটন সংখ্যার পরিবর্তন হয় না",
            "ভর সংখ্যা বাড়ে",
            "পারমানবিক সংখ্যা বৃদ্ধি পায়",
            "ভর সংখ্যা কমে"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "$\\alpha$ কণা নির্গত হলে, ভরসংখ্যা 4 কমে এবং পারমাণবিক সংখ্যা 2 কমে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q23",
          "sourceTag": "JU A 12-13 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "গামা রশ্মির আধান কি?",
          "options": [
            "ধনাত্মক",
            "ঋণাত্মক",
            "আধান নিরপেক্ষ",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "এটি আধান নিরপেক্ষ। এর বেগ আলোর বেগের সমান। এটি আলফা এবং বিটা হতে বেশি ভেদনযোগ্য।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q24",
          "sourceTag": "RU H 11-12",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "আলফা কনা হল-",
          "options": [
            "$^{3}_{2}\\mathrm{He}$",
            "$^{4}_{2}\\mathrm{He}^{2+}$",
            "$^{3}_{1}\\mathrm{H}$",
            "$^{2}_{1}\\mathrm{H}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "আলফা কণা হলো দ্বি-ধনাত্মক হিলিয়াম নিউক্লিয়াস, যা 2টি প্রোটন এবং 2টি নিউট্রন দিয়ে গঠিত। প্রতীক: $\\alpha, \\text{He}^{2+}$, আধান $+2e$, গতিবেগ আলোর বেগের প্রায় 10%।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q25",
          "sourceTag": "RU H 16-17, প্রামাণিক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "তেজস্ক্রিয়ার একক কোনটি?",
          "options": [
            "ওহম",
            "কুরি",
            "কুলম্ব",
            "রঞ্জেন"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "কুরী, বেকেরেল। প্রতি সেকেন্ডে একটি নিউক্লিয়াসের ক্ষয় হওয়ার সক্রিয়তাকে এক বেকেরেল হিসাবে সংজ্ঞায়িত করা হয়। $1\\text{ Ci} = 3.7 \\times 10^{10}\\text{ Bq}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q26",
          "sourceTag": "RU F 15-16",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "রেডিয়াম থেকে আলফা রশ্মি নির্গত হলে কি উৎপন্ন হয়?",
          "options": [
            "থোরিয়াম",
            "রেডিয়াম",
            "ইউরেনিয়াম",
            "রেডন"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "${}{88}^{226}\\mathrm{Ra} - {}{2}^{4}\\mathrm{He} \\rightarrow {}_{86}^{222}\\mathrm{Rn}$। যখন রেডিয়াম আলফা কণা নির্গত করে তখন এটি রেডন নামক একটি নতুন মৌলে পরিণত হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q27",
          "sourceTag": "JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "কৃষি ক্ষেত্রে বীজের গুণগতমান যাচাইয়ের জন্য ব্যবহৃত হয়-",
          "options": [
            "লেজার রশ্মি",
            "এক্স রশ্মি",
            "ক্যাথোড রশ্মি",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "দ্রুতগতিসম্পন্ন $e^-$ কোনো ধাতুকে আঘাত করলে তা থেকে উচ্চ ভেদন ক্ষমতা সম্পন্ন এক প্রকার বিকিরণ উৎপন্ন হয়, একে এক্স-রে বলে। শরীরের কোনো অংশের হাড় স্থানচ্যুত হলে তা x-ray এর মাধ্যমে নির্ণয় করা যায়। এছাড়াও কৃষিক্ষেত্রে বীজের গুণগত মান যাচাইয়ের জন্য এটি ব্যবহৃত হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q28",
          "sourceTag": "RU G 16-17",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "ক্যান্সার ও চর্মরোগ চিকিৎসায় কোনটি ব্যবহৃত হয়?",
          "options": [
            "রেডিও আইসোটপ",
            "X-ray",
            "MRI",
            "অ্যান্টিবায়োটিক"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "রেডিওআইসোটোপ হল এমন একটি আইসোটোপ যা অস্থিতিশীল এবং বিকিরণ (রেডিয়েশন) নির্গত করে। ক্যান্সার ও চর্মরোগ চিকিৎসায় ব্যবহৃত কিছু রেডিও আইসোটোপ হলো: আয়োডিন-১৩১, সামারিয়াম-১৫৩, ইরিডিয়াম-১৯২, টেকনেসিয়াম-৯৯m।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q29",
          "sourceTag": "RU G 16-17",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "$\\beta$ রশ্মির আপেক্ষিক চার্জ হলো-",
          "options": [
            "-1",
            "0",
            "-2",
            "-3"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "$\\alpha$-রশ্মি: আপেক্ষিক চার্জ $+2$, আপেক্ষিক ভর $4$ (${}{2}^{4}\\text{He}^{2+}$); $\\beta$-রশ্মি: আপেক্ষিক চার্জ $-1$, আপেক্ষিক ভর $0$ (${}{-1}^{0}\\text{e}$); $\\gamma$-রশ্মি: আপেক্ষিক চার্জ $0$, আপেক্ষিক ভর $0$ (${}_{0}^{0}\\gamma$)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q30",
          "sourceTag": "RU G 15-16",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "একটি তেজস্ক্রিয় মৌলের নিউক্লিয়াস থেকে যে ইলেকট্রন নির্গত হয় তাকে বলা হয়-",
          "options": [
            "প্রজিট্রন",
            "এ্যান্টিপ্রোটন",
            "বিটা কণা",
            "আলফা কণ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "নিউক্লিয়াস থেকে নির্গত: আলফা কণা ধনাত্মক আধানযুক্ত হিলিয়াম নিউক্লিয়াস; বিটা কণা ঋণাত্মক আধানযুক্ত ইলেকট্রন; গামা কণা আধান নিরপেক্ষ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q31",
          "sourceTag": "DU A 00-01",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        },
        {
          "typeId": 20903,
          "prompt": "কোনটি অসত্য? আইসোবার এর-",
          "options": [
            "রাসায়নিক ধর্ম ভিন্ন",
            "ভৌত ধর্ম একই",
            "ভর সংখ্যা সমান",
            "প্রোটন সংখ্যা সমান"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি",
            "whyThisValue": "সঠিক উত্তর: (ঘ) প্রোটন সংখ্যা সমান। যেসব পরমাণুর ভরসংখ্যা ($A$) সমান কিন্তু পারমাণবিক সংখ্যা ($Z$) ভিন্ন, তাদের আইসোবার বলে। যেমন: $^{40}{18}\\mathrm{Ar}$, $^{40}{19}\\mathrm{K}$, $^{40}_{20}\\mathrm{Ca}$। আইসোবারের পারমাণবিক সংখ্যা, অর্থাৎ প্রোটন সংখ্যা ভিন্ন হয়। প্রোটন সংখ্যা সমান হয় আইসোটোপের। তাই (ঘ) অসত্য।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t3:q32",
          "sourceTag": "RU G 12-13",
          "formulaIndex": 0,
          "formulaLabel": "তেজস্ক্রিয়তা ও তেজস্ক্রিয় রশ্মি"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "p2-ch09-nuclear-physics:t4",
      "title": "নিউক্লিয় ফিশন ও ফিউশন",
      "questions": [
        {
          "typeId": 20904,
          "prompt": "সৌর শক্তি কোন পদ্ধতিতে উৎপন্ন হয়",
          "options": [
            "আবেশিত ফিশন",
            "ফিশন",
            "ফিউশন",
            "রাসায়নিক বিক্রিয়া"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নিউক্লিয় ফিশন ও ফিউশন",
            "whyThisValue": "সৌর শক্তি নিউক্লীয় ফিউশন পদ্ধতিতে উৎপন্ন হয়। সূর্যের কেন্দ্রে উচ্চ তাপমাত্রা ও চাপে হাইড্রোজেন নিউক্লিয়াসগুলি একত্রিত হয়ে হিলিয়াম নিউক্লিয়াসে রূপান্তরিত হয় এবং এই প্রক্রিয়ায় বিপুল পরিমাণ শক্তি নির্গত হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t4:q1",
          "sourceTag": "CU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় ফিশন ও ফিউশন"
        },
        {
          "typeId": 20904,
          "prompt": "দুটি হালকা মৌল একত্রিত হয়ে একটি ভারী মৌল গঠনের প্রক্রিয়াকে কি বলে?",
          "options": [
            "নিউক্লিয় ফিউশন বিক্রিয়া",
            "শৃঙ্খল বিক্রিয়া",
            "নিউক্লিয় ফিশন বিক্রিয়া",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নিউক্লিয় ফিশন ও ফিউশন",
            "whyThisValue": "দুটি হালকা মৌল একত্রিত হয়ে ভারী মৌল গঠিত হলে সেটি ফিউশন এবং ভারী মৌল ভেঙ্গে হালকা মৌলে পরিণত হলে সেটি ফিশন।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t4:q2",
          "sourceTag": "GST A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় ফিশন ও ফিউশন"
        },
        {
          "typeId": 20904,
          "prompt": "সূর্য শক্তি পায় কোন প্রক্রিয়া থেকে?",
          "options": [
            "নিউক্লিয়ার ফিশন",
            "নিউক্লিয়ার ফিউশন",
            "নিউক্লীয় চুল্লি",
            "রাসায়নিক ক্রিয়া"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নিউক্লিয় ফিশন ও ফিউশন",
            "whyThisValue": "সূর্য নিউক্লিয়ার ফিউশন প্রক্রিয়া থেকে শক্তি পায়। এই প্রক্রিয়ায় সূর্যের কেন্দ্রে হাইড্রোজেন পরমাণু হিলিয়ামে রূপান্তরিত হয় এবং প্রচুর পরিমাণে শক্তি উৎপন্ন হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t4:q3",
          "sourceTag": "JU A 2024-25 Set 13",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় ফিশন ও ফিউশন"
        },
        {
          "typeId": 20904,
          "prompt": "নিউক্লিয়ার ফিউশন পৃথিবীর সমমাপের যেকোনো জ্বালানির চেয়ে আনুমানিক কত গুণ বেশি শক্তি সরবরাহ করে?",
          "options": [
            "দুই",
            "লক্ষাধিক",
            "একশত",
            "পাঁচ"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নিউক্লিয় ফিশন ও ফিউশন",
            "whyThisValue": "$E = mc^2 = 9 \\times 10^{16} \\times m$। নিউক্লিয়ার ফিউশন বিক্রিয়া হলো চলমান বিক্রিয়া। ভর শক্তির রূপান্তরের তত্ত্বানুযায়ী, লক্ষাধিক গুণ বেশি শক্তি পাওয়া যায় পৃথিবীর সমমাপের যেকোনো জ্বালানীর চেয়ে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t4:q4",
          "sourceTag": "JU A 22-23 SET-G",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় ফিশন ও ফিউশন"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "p2-ch09-nuclear-physics:t5",
      "title": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
      "questions": [
        {
          "typeId": 20905,
          "prompt": "ইউরেনিয়ামের অর্ধায়ু $45 \\times 10^8$ । এর গড় আয়ু কত?",
          "options": [
            "$69.3 \\times 10^6\\text{ years}$",
            "$64.9 \\times 10^6\\text{ years}$",
            "$69.3 \\times 10^8\\text{ years}$",
            "$64.9 \\times 10^8\\text{ years}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "অর্ধায়ু $T_{1/2} = 45 \\times 10^8$ বছর। গড় আয়ু $\\tau = \\frac{T_{1/2}}{\\ln 2} = \\frac{45 \\times 10^8}{0.693} = 64.935 \\times 10^8 \\approx 64.9 \\times 10^8$ বছর। প্রশ্নে মুদ্রণত্রুটি: $45 \\times 10^8$-এর পর একক বছর বাদ পড়েছে। মূল হিসাব ও উত্তর ঘ) $64.9 \\times 10^8\\text{ years}$ সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q1",
          "sourceTag": "BUP 25-26 (FST)",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "কোনো তেজস্ক্রিয় মৌলের ক্ষয় ধ্রুবকের মান 0.01 decay/s। এর অর্ধায়ু-",
          "options": [
            "0.693 s",
            "6.93 s",
            "69.3 s",
            "693 s"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "দেয়া আছে, $\\lambda = 0.01\\text{ decay/s}$। আমরা জানি, $T_{1/2} = \\frac{\\ln 2}{\\lambda} = \\frac{0.693}{0.01} = 69.3\\text{ s}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q2",
          "sourceTag": "FET 23-24",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "যদি রেডনের অর্ধজীবন 4 দিন হয়, তবে গড় জীবন কত দিন?",
          "options": [
            "4.77",
            "5.77",
            "6.77",
            "7.77"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$\\tau = \\frac{T_{1/2}}{\\ln 2} = \\frac{4}{0.693} \\approx 5.77$ দিন।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q3",
          "sourceTag": "KhU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "একটি তেজস্ক্রিয় মৌলের গড় আয়ু 1 বছর হলে এর অর্ধায়ু হবে-",
          "options": [
            "$0.693\\text{ y}$",
            "$0.5\\text{ y}$",
            "$0.4\\text{ y}$",
            "$0.75\\text{ y}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$T_{1/2} = 0.693 \\times \\tau = 0.693 \\times 1 = 0.693\\text{ y}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q4",
          "sourceTag": "BUP FST 24-25",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "If the half life of radon is $6.93 \\times 10^{-3}\\text{ d}^{-1}$, What is the vaule of $\\lambda$ (রেডনের অর্ধায় $6.93 \\times 10^{-3}\\text{ d}^{-1}$ হলে $\\lambda$ -এর মান কি?)",
          "options": [
            "$10\\text{ d}$",
            "$100\\text{ d}$",
            "$1000\\text{ d}$",
            "$100\\text{ y}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$\\lambda = \\frac{0.693}{T_{1/2}} = \\frac{0.693}{6.93 \\times 10^{-3}\\text{ days}} = 100\\text{ days}^{-1}$ প্রশ্ন ও অপশনে গুরুতর একক বিপর্যয়! অর্ধায়ু $T_{1/2}$-এর একক d (দিন), কিন্তু প্রশ্নে ভুলবশত d^{-1} লেখা হয়েছে; আবার ক্ষয় ধ্রুবক $\\lambda$-এর একক d^{-1}, কিন্তু অপশনগুলোতে d লেখা হয়েছে। সঠিক প্রকাশ হবে: $T_{1/2} = 6.93 \\times 10^{-3}\\text{ d}$ এবং $\\lambda = \\frac{0.693}{6.93 \\times 10^{-3}} = 100\\text{ d}^{-1}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q5",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "একটি তেজস্ক্রিয় মৌলের গড় আয়ু 1 বছর হলে এর অর্ধায়ু হবে-",
          "options": [
            "0.5 বছর",
            "0.6 বছর",
            "1 বছর",
            "0.693 বছর"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "গড় আয়ু ($\\tau$) এবং অর্ধায়ু ($T_{1/2}$) এর মধ্যে সম্পর্ক: $\\tau = \\frac{T_{1/2}}{0.693}$। এখানে $\\tau = 1$ বছর, তাই $T_{1/2} = 1 \\times 0.693 = 0.693$ বছর।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q6",
          "sourceTag": "Jnu A 24-25(Shift-2)",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "2 ঘন্টা পরে কোন তেজস্ক্রিয় মৌলের 1/16 অংশ অবশিষ্ট থাকে। মৌলটির অর্ধজীবন কত?",
          "options": [
            "30 min",
            "15 min",
            "45 min",
            "1 hour"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "অবশিষ্ট অংশ $= \\frac{N}{N_0} = \\frac{1}{2^n} \\Rightarrow \\frac{1}{16} = \\frac{1}{2^n} \\Rightarrow 2^n = 2^4 \\Rightarrow n = 4$। আবার, $T = n \\times T_{1/2} \\Rightarrow 2 = 4 \\times T_{1/2} \\Rightarrow T_{1/2} = \\frac{1}{2}\\text{ hour} = 30\\text{ min}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q7",
          "sourceTag": "GST A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "$\\text{C}^{14}$ এর অর্ধজীবনকাল হলো 5760 বছর। 200 mg $\\text{C}^{14}$ এর পরিমান 25 mg এ পরিনত হবে কত বছরে?",
          "options": [
            "11520",
            "14040",
            "23040",
            "17280"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "কার্বন-14 এর অর্ধজীবনকাল $t_{1/2} = 5760$ বছর, $M_0 = 200\\text{ mg}$, $M = 25\\text{ mg}$। $M = M_0 \\left(\\frac{1}{2}\\right)^n \\Rightarrow \\frac{25}{200} = \\frac{1}{8} = \\left(\\frac{1}{2}\\right)^3 \\Rightarrow n = 3$। মোট সময় $T = 3 \\times 5760 = 17280$ বছর।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q8",
          "sourceTag": "RU C 25-26 (Shift-2)",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "ইউরেনিয়াম একটি তেজস্ক্রিয় নিউক্লিয়াস। এটির অর্ধায়ু 4.5 বিলিয়ন বছর। ইউরেনিয়ামের গড় আয়ু নির্ণয় কর।",
          "options": [
            "4.5 billion years",
            "6.5 billion years",
            "6.5 million years",
            "6.5 million years"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "গড় আয়ু $\\tau = \\frac{T_{1/2}}{0.693} = \\frac{4.5}{0.693} = 6.49 \\approx 6.5$ billion years। ডুপ্লিকেট অপশন: অপশন গ) ও ঘ) উভয়েই 6.5 million years দেওয়া আছে। মূল হিসাব ও উত্তর খ) 6.5 billion years সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q9",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "Radon একটি রেডিও এক্টিভ গ্যাস, যার 4 দিনের অর্ধায়ু আছে। Radon এর decay কনস্ট্যান্ট নির্ণয় কর।",
          "options": [
            "$2 \\times 10^{-6}\\text{ s}^{-1}$",
            "$2 \\times 10^{-4}\\text{ min}^{-1}$",
            "$2 \\times 10^{-3}\\text{ H}^{-1}$",
            "$1.7\\text{ day}^{-1}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$T_{1/2} = 4\\text{ days} \\therefore \\lambda = \\frac{0.693}{4} = 173.25 \\times 10^{-3}\\text{ day}^{-1} = 7.218 \\times 10^{-3}\\text{ h}^{-1} = 2 \\times 10^{-6}\\text{ s}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q10",
          "sourceTag": "FET 20-21",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "কোন বিষয়ের উপর তেজস্ক্রিয় মৌলের অর্ধ-জীবন নির্ভর করে?",
          "options": [
            "তাপমাত্রা",
            "চাপ",
            "মৌলের প্রকৃতি",
            "মৌলের পরিমাণ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "অর্ধ-জীবন তেজস্ক্রিয় পদার্থের একটি নিজস্ব বৈশিষ্ট্য। যেমন-ইউরেনিয়ামের অর্ধ জীবন 450 কোটি বছর।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q11",
          "sourceTag": "KhU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "কোনো তেজস্ক্রিয় মৌলের অর্ধায়ু ও গড় আয়ুর মধ্যে সম্পর্ক কী?",
          "options": [
            "ব্যাস্তানুপাতিক",
            "বর্গের সমানুপাতিক",
            "সমানুপাতিক",
            "সমান"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$T_{1/2} = 0.693,\\tau \\Rightarrow T_{1/2} \\propto \\tau$। অর্থাৎ, অর্ধায়ু গড় আয়ুর সমানুপাতিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q12",
          "sourceTag": "KhU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "বিটা ক্ষয়ে ট্রিটিয়ামের ($^3_1\\text{H}$) অর্ধায়ু 12.5 বছর। 25 বছর পর একটি খাঁটি ট্রিটিয়াম বস্তুখণ্ডের কত অংশ অবশিষ্ট থাকবে?",
          "options": [
            "1/8",
            "1/2",
            "1/4",
            "1/6"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$\\lambda = \\frac{0.693}{T_{1/2}} = \\frac{0.693}{12.5\\text{ y}} = 0.05544\\text{ y}^{-1}$। আবার, $N = N_0 e^{-\\lambda t} \\Rightarrow \\frac{N}{N_0} = e^{-0.05544 \\times 25} = 0.25 = \\frac{1}{4}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q13",
          "sourceTag": "তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "কোনো একটি যৌগের মধ্যে একই উপাদানের কিছু তেজস্ক্রিয় পদার্থ বিদ্যমান। তেজস্ক্রিয় পদার্থের অর্ধায়ু 25 বছর। 100 বছর পর ঐ তেজস্ক্রিয় পদার্থের কত অংশ অবশিষ্ট থাকবে?",
          "options": [
            "$1/4$",
            "$1/8$",
            "$1/12$",
            "$1/16$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$T_{1/2} = 25\\text{ year} \\Rightarrow \\lambda = \\frac{\\ln 2}{25}$। 100 বছর পর অবশিষ্ট অংশ $N = 1 \\times e^{-\\frac{\\ln 2}{25} \\times 100} = \\frac{1}{16}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q14",
          "sourceTag": "GST A 22-23",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "$^{226}\\text{Ra}$-এর অর্ধায়ু 1620 বছর। কত বছর তেজস্ক্রিয় নিঃসরণের পর এক চতুর্থাংশ অবশিষ্ট থাকবে ?",
          "options": [
            "810",
            "1620",
            "3240",
            "405"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$\\frac{1}{2}$ অংশ অবশিষ্ট থাকে 1620 বছর পর; $\\frac{1}{4}$ অংশ অবশিষ্ট থাকে $1620 \\times 2 = 3240$ বছর পর।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q15",
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "কোন একটি তেজস্ক্রিয় মৌলের অর্ধজীবন $6.93 \\times 10^9\\text{ y}$ হলে, এর গড় জীবন কত?",
          "options": [
            "$1 \\times 10^{10}\\text{ y}$",
            "$4 \\times 10^9\\text{ y}$",
            "$1.5 \\times 10^9\\text{ y}$",
            "$2 \\times 10^9\\text{ y}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$\\tau = \\frac{T_{1/2}}{0.693} = \\frac{6.93 \\times 10^9}{0.693} \\approx 1 \\times 10^{10}\\text{ y}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q16",
          "sourceTag": "JU A 24-25 [Set : 6",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "রেডিয়ামের গড় আয়ু 2294 বছর। অর্ধায়ু কত?",
          "options": [
            "2294 বছর",
            "1590 বছর",
            "1147 বছর",
            "200 বছর"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$\\lambda = \\frac{1}{\\tau} \\Rightarrow \\frac{0.693}{T_{1/2}} = \\frac{1}{\\tau} \\Rightarrow T_{1/2} = 0.693 \\times 2294 = 1590$ বছর।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q17",
          "sourceTag": "BUP FST 19 20",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "14 মিনিট পরে একটি তেজস্ক্রিয় মৌলের 1/16 অংশ অবশিষ্ট থাকে। এর অর্ধায়ু হবে-",
          "options": [
            "7/8 min",
            "7/4 min",
            "7/2 min",
            "14/3 min"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$N = \\frac{1}{16}N_0 = N_0 e^{-\\lambda \\times 14} \\Rightarrow \\lambda = 0.1980\\text{ min}^{-1}$। $T_{1/2} = \\frac{0.693}{\\lambda} = 3.5\\text{ min} = \\frac{7}{2}\\text{ min}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q18",
          "sourceTag": "DU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "ইউরেনিয়ামের অর্ধায়ু $45 \\times 10^8$ বছর। এর গড় আয়ু কত?",
          "options": [
            "$90 \\times 10^8\\text{ y}$",
            "$65 \\times 10^8\\text{ y}$",
            "$45 \\times 10^8\\text{ y}$",
            "$22.5 \\times 10^8\\text{ y}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "অর্ধায়ু $T_{1/2} = 45 \\times 10^8$ বছর। গড় আয়ু $\\tau = \\frac{T_{1/2}}{0.693} = \\frac{45 \\times 10^8}{0.693} \\approx 64.9 \\times 10^8 \\approx 65 \\times 10^8$ বছর।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q19",
          "sourceTag": "JU A 2024-25 Set 13",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "ট্রিটিয়াম এর অর্ধায়ু 12.5 বছর। 50 বছর পর এক খন্ড ট্রিটিয়ামের কত অংশ অবশিষ্ট থাকবে?",
          "options": [
            "$\\frac{1}{4}$",
            "$\\frac{1}{8}$",
            "$\\frac{1}{16}$",
            "$\\frac{1}{32}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "অবক্ষয় ধ্রুবক $\\lambda = \\frac{0.693}{12.5} = 0.05544\\text{ year}^{-1}$। $\\frac{N}{N_0} = e^{-0.05544 \\times 50} = 0.0625 = \\frac{1}{16}$। Shortcut: অবশিষ্ট অংশ $= \\left(\\frac{1}{2}\\right)^{\\frac{50}{12.5}} = \\left(\\frac{1}{2}\\right)^4 = \\frac{1}{16}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q20",
          "sourceTag": "JU A 23-24 SET-I",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "একটি তেজস্ক্রিয় নমুনার গড় জীবন 100s। এর অর্ধ-জীবন মিনিটে প্রকাশ করলে তা হবে-",
          "options": [
            "0.693",
            "1",
            "$10^{-4}$",
            "1.155"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$\\tau = \\frac{T_{1/2}}{0.693} \\Rightarrow T_{1/2} = \\tau \\times 0.693 = (100 \\times 0.693)\\text{ s} = 69.3\\text{ s} = 1.155\\text{ min}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q21",
          "sourceTag": "CU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "ট্রিটিয়াম এর অর্ধায়ু 12.5 বছর। 25 বছর পর এক খণ্ড ট্রিটিয়ামের কত অংশ অবশিষ্ট থাকবে?",
          "options": [
            "$\\frac{1}{2}$",
            "$\\frac{1}{4}$",
            "$\\frac{1}{8}$",
            "$\\frac{1}{8}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "12.5 বছরে ট্রিটিয়ামের অবশিষ্ট থাকে $\\frac{1}{2}$ অংশ; 25 বছরে অবশিষ্ট থাকে $\\frac{1}{4}$ অংশ। ডুপ্লিকেট অপশন: অপশন গ) ও ঘ) উভয়েই $\\frac{1}{8}$ দেওয়া আছে। মূল হিসাব ও উত্তর খ) $\\frac{1}{4}$ সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q22",
          "sourceTag": "JU A 23-24 SET-N",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "একটি প্রথম ক্রম বিক্রিয়ার হার ধ্রুবক $k = 4.2 \\times 10^{-3}\\text{ s}^{-1}$ বিক্রিয়াটির অর্ধায়ু কত?",
          "options": [
            "3.75min",
            "3.25min",
            "1.75min",
            "2.75min"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$t_{1/2} = \\frac{0.693}{k} = \\frac{0.693}{4.2 \\times 10^{-3}} = 165\\text{ s} = 2.75\\text{ min}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q23",
          "sourceTag": "CU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "একটি তেজস্ক্রিয় পদার্থের অর্ধায়ু 693 দিন। এর গড় আয়ু কত দিন?",
          "options": [
            "1293 দিন",
            "1386 দিন",
            "1000 দিন",
            "2145 দিন"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "গড় আয়ু, $\\tau = \\frac{T_{1/2}}{0.693} = \\frac{693}{0.693} = 1000$ দিন।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q24",
          "sourceTag": "JU A 23-24 SET-L",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "14min শেষে তেজস্ক্রিয় Polonium-এর 1/16 অংশ অবশিষ্ট থাকে । মৌলটির অর্ধায়ু কত?",
          "options": [
            "$\\frac{7}{8}\\text{ min}$",
            "$\\frac{8}{7}\\text{ min}$",
            "$\\frac{7}{2}\\text{ min}$",
            "$\\frac{14}{3}\\text{ min}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$\\ln\\frac{1}{16} = -\\lambda \\times 14 \\Rightarrow \\lambda = 0.198\\text{ min}^{-1}$। $T_{1/2} = \\frac{0.693}{0.198} = \\frac{7}{2}\\text{ min}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q25",
          "sourceTag": "ইসহাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "প্রথম ক্রম বিক্রিয়ার অর্ধায়ু $t_{1/2}$ এর মান _____।",
          "options": [
            "0.563 /k",
            "0.963 /k",
            "0.593 /k",
            "0.693 /k"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "প্রথম ক্রম বিক্রিয়ার হার ধ্রুবকের মান নির্ভরশীল নয়— বিক্রিয়কের ঘনমাত্রার উপর। প্রথম ক্রম বিক্রিয়ার অর্ধায়ু $t_{1/2}$ এর মান $0.693/k$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q26",
          "sourceTag": "CU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "রেডনের অর্ধায়ু 3.82 দিন। কত দিনে ঐ পদার্থের 75% ক্ষয় প্রাপ্ত হবে?",
          "options": [
            "7.64",
            "8.64",
            "6.63",
            "5.73"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "রেডনের অর্ধায়ু $T_{1/2} = 3.82$ দিন। 75% ক্ষয়প্রাপ্ত হলে অবশিষ্ট থাকে $25\\% = \\frac{1}{4} = \\left(\\frac{1}{2}\\right)^2 \\therefore n = 2$। মোট সময় $t = 2 \\times 3.82 = 7.64$ দিন।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q27",
          "sourceTag": "CU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "একটি প্রথম ক্রম বিক্রিয়ার অর্ধায়ু 15 মিনিট। এর হার ধ্রুবক কত?",
          "options": [
            "$4.52 \\times 10^{-2}\\text{ min}^{-1}$",
            "$4.62 \\times 10^{-2}\\text{ min}^{-1}$",
            "$4.72 \\times 10^{-2}\\text{ min}^{-1}$",
            "$4.70 \\times 10^{-2}\\text{ min}^{-1}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$T_{1/2} = \\frac{0.693}{\\lambda} \\Rightarrow \\lambda = \\frac{0.693}{15} = 4.62 \\times 10^{-2}\\text{ min}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q28",
          "sourceTag": "CU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "কোনো তেজস্ক্রিয় মৌলের ক্ষয় ধ্রুবকের মান 0.01/s । এর অর্ধায়ু -",
          "options": [
            "0.693 s",
            "6.93 s",
            "69.3 s",
            "693 s"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$T_{1/2} = \\frac{0.693}{\\lambda} = \\frac{0.693}{0.01} = 69.3\\text{ s}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q29",
          "sourceTag": "DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "ট্রিটিয়ামের অর্ধজীবন 12.5 বছর। 25 বছর পর একটি নির্দিষ্ট ট্রিটিয়ামের বস্তুখন্ডের কত অংশ অবশিষ্ট থাকবে?",
          "options": [
            "1/3",
            "1/4",
            "1/5",
            "1/6"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$\\lambda = \\frac{0.693}{12.5}\\text{ yr}^{-1} \\therefore \\frac{N}{N_0} = e^{-\\lambda t} = e^{-\\frac{0.693}{12.5} \\times 25} = e^{-2\\ln 2} = \\frac{1}{4}$। 25 বছর পর 2টি অর্ধায়ু অতিবাহিত হয়, তাই অবশিষ্ট অংশ $= \\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q30",
          "sourceTag": "JU A 20-21 SET A",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "কোনো তেজষ্ক্রিয় পদার্থের ক্ষয় ধ্রুবকের মান $3.75 \\times 10^{-3}\\text{ y}^{-1}$ হলে এটির অর্ধজীবন কত?",
          "options": [
            "184.8 y",
            "180.8 y",
            "176.8 y",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$T_{1/2} = \\frac{0.693}{\\lambda} = \\frac{0.693}{3.75 \\times 10^{-3}} = 184.8\\text{ y}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q31",
          "sourceTag": "JU A 20-21 SET C",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "একটি তেজষ্ক্রিয় পদার্থের অর্ধায়ু 10 দিন। কত দিনে ঐ পদার্থের 75% ক্ষয়প্রাপ্ত হবে?",
          "options": [
            "10 দিন",
            "15 দিন",
            "20 দিন",
            "25 দিন"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "অবশিষ্ট পরিমাণ $N = 25\\% = \\frac{1}{4}N_0 \\Rightarrow \\left(\\frac{1}{2}\\right)^n = \\frac{1}{4} \\Rightarrow n = 2$। মোট সময় $t = n \\times T_{1/2} = 2 \\times 10 = 20$ দিন।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q32",
          "sourceTag": "CU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "ধরা যাক, CO-60 তেজস্ক্রিয় পদার্থের অর্ধায়ু 5 বৎসর। কত বৎসর পরে ঐ তেজস্ক্রিয় পদার্থের তেজস্ক্রিয়তা কমে প্রাথমিক অবস্থার 1/32 অংশ অবশিষ্ট থাকবে?",
          "options": [
            "10 years",
            "16 years",
            "25 years",
            "32 years"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$\\frac{1}{32} = e^{-\\frac{\\ln 2}{5} \\times t} \\therefore t = 25\\text{ years}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q33",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "একটি প্রথম বিক্রিয়ায় অর্ধায়ু 15 min হলে হার ধ্রুবক কত?",
          "options": [
            "$4.62 \\times 10^{-2}\\text{ min}^{-1}$",
            "$3.20 \\times 10^{-2}\\text{ min}^{-1}$",
            "$5.01 \\times 10^{-2}\\text{ min}^{-1}$",
            "$4.50 \\times 10^{-2}\\text{ min}^{-1}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$k = \\frac{0.693}{t_{1/2}} = \\frac{0.693}{15} = 4.62 \\times 10^{-2}\\text{ min}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q34",
          "sourceTag": "DU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "একটি তেজষ্ক্রিয় পদার্থের অর্ধায়ু 1600 বছর। কত সময় পরে তেজস্ক্রিয় পদার্থের 15/16 অংশ ক্ষয়প্রাপ্ত হবে?",
          "options": [
            "1500 years",
            "4800 years",
            "6400 years",
            "9600 years"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$\\lambda = \\frac{\\ln 2}{T_{1/2}}$। $\\frac{N}{N_0} = \\frac{1}{16} = e^{-\\frac{\\ln 2}{1600}t} \\Rightarrow t = 1600 \\times \\frac{\\ln(1/16)}{\\ln(0.5)} = 6400\\text{ years}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q35",
          "sourceTag": "DU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "কোনো তেজষ্ক্রিয় নিউক্লিয়াসের অর্ধায়ু ও গড় আয়ুর অনুপাত কত?",
          "options": [
            "0.369",
            "0.963",
            "0.639",
            "0.693"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "অর্ধায়ু ও গড় আয়ুর মধ্যে সম্পর্ক, $\\tau = \\frac{T_{1/2}}{\\ln 2} \\Rightarrow \\frac{T_{1/2}}{\\tau} = \\ln 2 = 0.693$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q36",
          "sourceTag": "DU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "এক খণ্ড রেডিয়াম 4000 বছর তেজস্ক্রিয় বিকিরণ করে একপঞ্চমাংশে পরিণত হলে রেডিয়ামের অবক্ষয় ধ্রুবক লেখা যায়—",
          "options": [
            "$1/5 = e^{-4000\\lambda}$",
            "$5 = e^{-4000}\\lambda$",
            "$5 = e^{-4000\\lambda}$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$\\frac{N}{N_0} = \\frac{\\frac{1}{5}N_0}{N_0} = e^{-\\lambda t} \\Rightarrow \\frac{1}{5} = e^{-4000\\lambda}$। এখানে সময় $t = 4000\\text{ y}$। ডুপ্লিকেট অপশন: অপশন খ) ও গ) উভয়েই $5 = e^{-4000\\lambda}$ দেওয়া আছে। মূল হিসাব ও উত্তর ক) $1/5 = e^{-4000\\lambda}$ সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q37",
          "sourceTag": "JU A 16-17 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "$^{14}\\text{C}$ এর একটি তেজস্ক্রিয় নমুনা ফেলে রাখা হলো। কত সময় পরে এর পরমাণুর সংখ্যা এক চতুর্থাংশে নেমে আসবে? $^{14}\\text{C}$ এর ক্ষয় ধ্রুবক $\\lambda = 3.84 \\times 10^{-12}\\text{ s}^{-1}$",
          "options": [
            "$3.6 \\times 10^{12}\\text{ s}$",
            "$1.8 \\times 10^{11}\\text{ s}$",
            "$3.6 \\times 10^{11}\\text{ s}$",
            "$1.8 \\times 10^{12}\\text{ s}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$T_{1/2} = \\frac{0.693}{3.84 \\times 10^{-12}} = 1.805 \\times 10^{11}\\text{ s}$। পরমাণুর সংখ্যা এক-চতুর্থাংশে নেমে আসতে সময় $= 2 \\times T_{1/2} = 3.6 \\times 10^{11}\\text{ s}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q38",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "একটি তেজস্ক্রিয় পদার্থের নির্দিষ্ট আইসোটোপের অর্ধায়ু 6.5h। প্রারম্ভে পরমাণু সংখ্যা ছিল $4.8 \\times 10^{20}$। 26 ঘন্টা পরে তেজস্ক্রিয় পরমাণু সংখ্যা কত হবে?",
          "options": [
            "$6.0 \\times 10^{19}$ টি",
            "$1.2 \\times 10^{20}$ টি",
            "$2.4 \\times 10^{20}$ টি",
            "$3 \\times 10^{19}$ টি"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "অবশিষ্ট পরমাণুর সংখ্যা, $N = N_0 e^{-\\lambda t} = 4.8 \\times 10^{20} e^{-\\left(\\frac{0.693}{6.5} \\times 26\\right)} = 3 \\times 10^{19}$ টি।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q39",
          "sourceTag": "DU A 09-10",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "কোন একটি তেজষ্ক্রিয় পদার্থের অর্ধায়ু 15 বছর। 30 বছর পর উক্ত পদার্থের একটি নির্দিষ্ট অংশের কতটুক অবশিষ্ট থাকে?",
          "options": [
            "1/2",
            "1/4",
            "1/3",
            "1/8"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "অর্ধায়ু $T_{1/2} = 15$ বছর, সময় $t = 30$ বছর। $\\frac{N}{N_0} = e^{-\\frac{\\ln 2}{15} \\times 30} = \\frac{1}{4}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q40",
          "sourceTag": "RU H 14-15",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "$\\text{Au}^{198}$ এর অর্ধায়ু 2.7 দিন। 2 দিন পর এক টুকরো $\\text{Au}^{198}$ এর কতটুকু অবশিষ্ট থাকবে? ধরি, শুরুতে ছিল ১ একক।",
          "options": [
            "0.432",
            "0.598",
            "0.312",
            "0.135"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$N_0 = 1$, $T_{1/2} = 2.7\\text{ day}$, $\\lambda = \\frac{0.693}{2.7}$। অবশিষ্ট পরিমাণ $N = 1 \\times e^{-\\frac{0.693}{2.7} \\times 2} = 0.598$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q41",
          "sourceTag": "RU H 12-13",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "15 দিনে বিসমাথের তেজস্ক্রিয়তার কার্যকারিতা এক অষ্টমাংশে নেমে আসে। বিসমাথের অর্ধায়ু কত?",
          "options": [
            "10 days",
            "5 days",
            "7.5 days",
            "12.5 days"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$\\frac{1}{8} = e^{-\\lambda \\times 15} \\Rightarrow \\lambda = 0.1386\\text{ d}^{-1}$। $T_{1/2} = \\frac{0.693}{0.1386} = 5\\text{ days}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q42",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "তেজস্ক্রিয় রেডনের অর্ধায়ু 3.8 দিন। আদি পরমাণু সংখ্যার 30% ক্ষয় হতে কত সময় লাগবে?",
          "options": [
            "3.8 days",
            "1.95 days",
            "30 days",
            "0.7 days"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "অবশিষ্ট পরমাণু $= (100 - 30)\\% = 70\\%$। $\\ln(0.70) = -\\frac{0.693}{3.8}t \\Rightarrow t = 1.95\\text{ days}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q43",
          "sourceTag": "DU A 07-08",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "কোনো প্রথম বিক্রিয়ার অর্ধায়ু 15 মিনিট হলে হার ধ্রুবক—",
          "options": [
            "$4.62 \\times 10^{-1}\\text{ min}^{-1}$",
            "$4.62 \\times 10^{-2}\\text{ min}^{-1}$",
            "$2.31 \\times 10^{-1}\\text{ min}^{-1}$",
            "$2.31 \\times 10^{-2}\\text{ min}^{-2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$k = \\frac{0.693}{t_{1/2}} = \\frac{0.693}{15} = 4.62 \\times 10^{-2}\\text{ min}^{-1}$ অপশন ঘ)-তে এককে মুদ্রণত্রুটি: min^{-2}-এর স্থলে min^{-1} হবে। মূল উত্তর খ) $4.62 \\times 10^{-2}\\text{ min}^{-1}$ সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q44",
          "sourceTag": "JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "একটি ভারী তেজষ্ক্রিয় পদার্থ আলফা কণা বিকিরণ করে যার ভর 10g। এক অর্ধায়ু পরে এর ভর হবে—",
          "options": [
            "5g",
            "প্রায় 10g",
            "10g",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "মোট ভর $= 10\\text{ g}$। এক অর্ধায়ু পর ভর হবে $= \\frac{10}{2} = 5\\text{ g}$। ধারণাগত নোট: ১ অর্ধায়ু পর অবশিষ্ট মূল তেজস্ক্রিয় আইসোটোপের ভর হবে $\\frac{10}{2} = 5\\text{ g}$; তবে আলফা ক্ষয়ের ফলে উৎপন্ন কন্যা নিউক্লিয়াসসহ (daughter nuclei) সম্পূর্ণ নমুনার মোট ভর হবে প্রায় $10\\text{ g}$ (ভরত্রুটি নগণ্য)। DU/চর্চার চিহ্নিত উত্তর ক) 5g।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q45",
          "sourceTag": "DU A 06-07",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "রেডিয়ামের অর্ধায়ু 2341 বছর, এর অবক্ষয় ধ্রুবকের মান কত?",
          "options": [
            "$2.9 \\times 10^{-4}\\text{ y}^{-1}$",
            "$2.69 \\times 10^{4}\\text{ y}^{-1}$",
            "$8.54 \\times 10^{4}\\text{ m}^{-1}$",
            "$1.24 \\times 10^{4}\\text{ y}^{-1}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "অবক্ষয় ধ্রুবক $\\lambda = \\frac{\\ln 2}{t_{1/2}} = \\frac{0.693}{2341} = 2.9 \\times 10^{-4}\\text{ y}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q46",
          "sourceTag": "DU A 05-06",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "তেজস্ক্রিয় বর্জ্যের একটি নমুনার অর্ধায়ু 60 বছর। বর্জ্যের তেজস্ক্রিয়তা তার বর্তমান মানের 12.5% হতে হলে কত সময় লাগবে?",
          "options": [
            "180 years",
            "120 years",
            "200 years",
            "240 years"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$T_{1/2} = 60\\text{ years}$, $N_0 = 1$, $N = 0.125$। $0.125 = e^{-\\frac{\\ln 2}{60}t} \\Rightarrow t = -60 \\times \\frac{\\ln(0.125)}{\\ln 2} = 180\\text{ years}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q47",
          "sourceTag": "DU A 02-03",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        },
        {
          "typeId": 20905,
          "prompt": "এক টুকরো তেজস্ক্রিয় পদার্থের আদিতে $8.0 \\times 10^{22}$ পরমাণু আছে। অর্ধায়ু দুইদিন হলে ১৬ দিন পর পরমাণুর সংখ্যা হবে?",
          "options": [
            "$4.12 \\times 10^{22}$",
            "$5.12 \\times 10^{21}$",
            "$4.12 \\times 10^{12}$",
            "$3.12 \\times 10^{20}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু",
            "whyThisValue": "$\\ln\\left(\\frac{N}{N_0}\\right) = -\\lambda t \\Rightarrow \\ln\\left(\\frac{N}{8 \\times 10^{22}}\\right) = -\\left(\\frac{0.693}{2}\\right) \\times 16 \\therefore N = 3.12 \\times 10^{20}\\text{ /days}$ ব্যাখ্যায় ভুল একক: পরমাণু সংখ্যার শেষে /days লেখা হয়েছে, যা ভুল। পরমাণু সংখ্যা একটি এককবিহীন সংখ্যা ($3.12 \\times 10^{20}$ টি)। মূল উত্তর ঘ) $3.12 \\times 10^{20}$ সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t5:q48",
          "sourceTag": "DU A 01-02",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষয় সূত্র,অর্ধায়ু ও গড় আয়ু"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "p2-ch09-nuclear-physics:t6",
      "title": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি",
      "questions": [
        {
          "typeId": 20906,
          "prompt": "$_{86}^{222}\\text{A} \\to {82}^{206}\\text{B} + 8{0}^{1}\\text{n} + (\\alpha)$ বিক্রিয়ায় কতটি $\\alpha$ কণা বের হবে?",
          "options": [
            "2 টি",
            "4 টি",
            "6 টি",
            "8 টি"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি",
            "whyThisValue": "প্রদত্ত নিউক্লীয় বিক্রিয়া: $_{86}^{222}\\text{A} \\to {82}^{206}\\text{B} + 8{0}^{1}\\text{n} + x\\alpha$। ভর সংখ্যা সংরক্ষণ নীতি অনুযায়ী: $222 = 206 + 8 + 4x \\Rightarrow 4x = 8 \\Rightarrow x = 2$। পারমাণবিক সংখ্যা সংরক্ষণ অনুযায়ী: $86 = 82 + 0 + 2x \\Rightarrow 2x = 4 \\Rightarrow x = 2$। অতএব 2টি $\\alpha$ কণা বের হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t6:q1",
          "sourceTag": "KhU Unit-A 2025-26",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি"
        },
        {
          "typeId": 20906,
          "prompt": "নিউক্লিয়ার বন্ধন শক্তি হলো --------- নিউক্লিয়াসে একত্রে বেধে রাখার শক্তি-",
          "options": [
            "প্রোটন ও নিউট্রনসমূহকে",
            "ইলেকট্রন ও নিউক্লিয়নসমূহকে",
            "শুধুমাত্র নিউট্রনসমূহকে",
            "শুধুমাত্র প্রোটনসমূহকে"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি",
            "whyThisValue": "যে শক্তি বলে প্রোটন ও নিউট্রনগুলো নিউক্লিয়াসে আবদ্ধ থাকে তাকে বন্ধনশক্তি বলে। প্রয়োজনীয় সংখ্যক নিউক্লিয়নকে (প্রোটন ও নিউট্রন) একত্রিত করে একটি স্থায়ী নিউক্লিয়াস গঠন কালে যে পরিমাণ শক্তি নির্গত হয়, তাকে বন্ধনশক্তি বলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t6:q2",
          "sourceTag": "GST A 22-23",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি"
        },
        {
          "typeId": 20906,
          "prompt": "একটি পরীক্ষায় কিছু মৌলিক কণার ভর 10 amu পাওয়া গেল। উক্ত ভর কয়টি ইলেকট্রন ভরের সমান হবে?",
          "options": [
            "$1.52 \\times 10^4$ টি",
            "$1.62 \\times 10^4$ টি",
            "$1.72 \\times 10^4$ টি",
            "$1.82 \\times 10^4$ টি"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি",
            "whyThisValue": "$1\\text{ amu} = 1.66057 \\times 10^{-27}\\text{ kg} \\therefore 10\\text{ amu} = 16.605 \\times 10^{-27}\\text{ kg}$। ১টি ইলেকট্রনের ভর $= 9.11 \\times 10^{-31}\\text{ kg}$। ইলেকট্রনের সংখ্যা $= \\frac{16.605 \\times 10^{-27}}{9.11 \\times 10^{-31}} = 1.82 \\times 10^4$ টি।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t6:q3",
          "sourceTag": "KhU A Unit 2016-17",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি"
        },
        {
          "typeId": 20906,
          "prompt": "$^9_4\\text{Be} + X \\to ^{12}_6\\text{C} + ^1_0\\text{n}$ বিক্রিয়ায় 'X' কণাটি কী?",
          "options": [
            "$\\alpha$-particle",
            "$\\beta$-particle",
            "$\\gamma$-ray",
            "Neutron"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি",
            "whyThisValue": "প্রোটন সংখ্যার পার্থক্য $= 6 - 4 = 2$, ভর সংখ্যার পার্থক্য $= 13 - 9 = 4$। সুতরাং $X$ কণাটি হলো ${}_2^4\\text{He}$ অর্থাৎ $\\alpha$-particle। টাইপ বিন্যাস নোট: এটি নিউক্লিয় বিক্রিয়ার প্রশ্ন, যা বিষয়বস্তুগতভাবে টাইপ ৭-এর অন্তর্ভুক্ত (একই অধ্যায়ের)। মূল উত্তর ক) α-particle সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t6:q4",
          "sourceTag": "JnU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি"
        },
        {
          "typeId": 20906,
          "prompt": "5 amu=? Mev",
          "options": [
            "$4.67 \\times 10^3$",
            "$4 \\times 10^5$",
            "$3 \\times 10^3$",
            "$5 \\times 10^3$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি",
            "whyThisValue": "$1\\text{ amu} = 931\\text{ MeV}/c^2$। সুতরাং $5\\text{ amu} = 5 \\times 931 = 4.67 \\times 10^3$ গণনা ও রাউন্ডিং ত্রুটি: $1\\text{ amu} = 931.5\\text{ MeV}$ ধরলে $5 \\times 931.5 = 4657.5\\text{ MeV} \\approx 4.66 \\times 10^3\\text{ MeV}$ (এবং $931$ ধরলে $4655\\text{ MeV} = 4.655 \\times 10^3\\text{ MeV}$)। চর্চার অপশন ক) ও ব্যাখ্যায় $4.67 \\times 10^3$ লেখা হয়েছে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t6:q5",
          "sourceTag": "BUP FST 19 20",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি"
        },
        {
          "typeId": 20906,
          "prompt": "কোনো নিউক্লিয়াসের ভরত্রুটি 0.0377 amu হলে বন্ধন শক্তি কত?",
          "options": [
            "31.2 MeV",
            "32.5 MeV",
            "33.1 MeV",
            "35.1 MeV"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি",
            "whyThisValue": "বন্ধনশক্তি, $E = \\Delta m c^2 = 0.0377 \\times 1.66 \\times 10^{-27} \\times (3 \\times 10^8)^2 = 5.63 \\times 10^{-12}\\text{ J} = 35.1\\text{ MeV}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t6:q6",
          "sourceTag": "JU A 24-25 SET-7",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি"
        },
        {
          "typeId": 20906,
          "prompt": "1 amu ভরের সমতুল্য শক্তি কোনটি দ্বারা প্রকাশ করা যায়?",
          "options": [
            "934 J",
            "934 MeV",
            "934 eV",
            "934 Kg"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি",
            "whyThisValue": "$1\\text{ amu} = 1.67 \\times 10^{-27}\\text{ kg}$। সমতুল্য শক্তি $E = mc^2 = 1.67 \\times 10^{-27} \\times (3 \\times 10^8)^2 = 15.03 \\times 10^{-11}\\text{ J} = \\frac{15.03 \\times 10^{-11}}{1.6 \\times 10^{-13}}\\text{ MeV} = 939.375\\text{ MeV} \\approx 934\\text{ MeV}$। ব্যাখ্যায় গুরুতর গণনা ত্রুটি! আদর্শ মান $1\\text{ amu} = 1.6605 \\times 10^{-27}\\text{ kg} = 931.5\\text{ MeV}$। চর্চার ব্যাখ্যায় ভুলবশত $1.67 \\times 10^{-27}\\text{ kg}$ বসিয়ে $939.375\\text{ MeV}$ বের করে পরক্ষণেই $\\approx 934\\text{ MeV}$ লেখা হয়েছে। নিকটতম বিকল্প হিসেবে মূল উত্তর খ) 934 MeV।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t6:q7",
          "sourceTag": "JU A 21-22 SET F",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি"
        },
        {
          "typeId": 20906,
          "prompt": "নিম্নের নিউক্লিয়ার বিক্রিয়ায় $X$ কণাটি কি? $_4^9\\text{Be} + _2^4X \\to _6^{12}\\text{C} + _0^1\\text{n}$",
          "options": [
            "$\\alpha$-particle",
            "$\\gamma$-particle",
            "$\\beta$-particle",
            "Neutron"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি",
            "whyThisValue": "উত্তর: $\\alpha$-particle। $_4^9\\text{Be} + _2^4X \\to _6^{12}\\text{C} + _0^1\\text{n}$। হিলিয়াম পরমাণুর নিউক্লিয়াসই হলো আলফা রশ্মি। টাইপ বিন্যাস নোট: এটি নিউক্লিয় বিক্রিয়ার প্রশ্ন, যা বিষয়বস্তুগতভাবে টাইপ ৭-এর অন্তর্ভুক্ত (একই অধ্যায়ের)। মূল উত্তর ক) α-particle সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t6:q8",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি"
        },
        {
          "typeId": 20906,
          "prompt": "একটি $^{23}{11}\\text{Na}$ পারমাণবিক ভর 22.989770 কিন্তু অন্য দিকে $^{238}{92}\\text{U}$ এর পারমাণবিক ভর 238.050784। কারণ-",
          "options": [
            "উভয়েরই আইসোটোপ রয়েছে",
            "$^{238}_{92}\\text{U}$ এর আইসোটোপ",
            "$^{23}_{11}\\text{Na}$ একটি তেজক্রিয় পদার্থ",
            "কোনোটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি",
            "whyThisValue": "পারমাণবিক ভর নির্ভর করে প্রোটন ও নিউট্রন সংখ্যার উপর এবং নিউক্লিয়াসের বন্ধন শক্তির উপর।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t6:q9",
          "sourceTag": "JU A 19-20 SET P",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি"
        },
        {
          "typeId": 20906,
          "prompt": "1 amu ভর শক্তিতে রূপান্তরিত হলে তার মান হবে --",
          "options": [
            "931 eV",
            "931 MeV",
            "931 J",
            "931 KeV"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি",
            "whyThisValue": "$m = 1\\text{ amu} = 1.66 \\times 10^{-27}\\text{ kg}$। $E = mc^2 = \\frac{1.66 \\times 10^{-27} \\times 9 \\times 10^{16}}{1.6 \\times 10^{-19}}\\text{ eV} = 9.31 \\times 10^8\\text{ eV} = 931\\text{ MeV}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t6:q10",
          "sourceTag": "JU A 16-17 SET 3, BUTEX college 24-25",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি"
        },
        {
          "typeId": 20906,
          "prompt": "নিম্নোক্ত বিক্রিয়ার শূন্যস্থানে কি হতে পারে ? $_{13}^{27}\\text{Al} + _2^4\\text{He} \\to _{15}^{30}\\text{P} + \\dots$",
          "options": [
            "$_0^1\\text{n}$",
            "$_{-1}^0\\text{e}$",
            "$_1^1\\text{H}$",
            "$_1^3\\text{K}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি",
            "whyThisValue": "বাম পাশে মোট ভর সংখ্যা $= 27 + 4 = 31$, মোট প্রোটন সংখ্যা $= 13 + 2 = 15$। ডান পাশে ফসফরাসের ভর সংখ্যা 30 ও প্রোটন সংখ্যা 15, তাই বাকি কণাটির ভর সংখ্যা 1 ও প্রোটন সংখ্যা 0, অর্থাৎ $_0^1\\text{n}$ (নিউট্রন)। টাইপ বিন্যাস নোট: এটি নিউক্লিয় বিক্রিয়ার প্রশ্ন, যা বিষয়বস্তুগতভাবে টাইপ ৭-এর অন্তর্ভুক্ত (একই অধ্যায়ের)। মূল উত্তর ক) সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t6:q11",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি"
        },
        {
          "typeId": 20906,
          "prompt": "ধীর গতি সম্পন্ন নিউট্রন দ্বারা একটি $\\text{U}_{92}^{235}$ নিউক্লিয়াসের ফিশন ক্রিয়ার ফলে নির্গত শক্তির পরিমাণ কত?",
          "options": [
            "235 MeV",
            "200MeV",
            "100 MeV",
            "1000MeV"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি",
            "whyThisValue": "${}{92}^{235}\\text{U} + {}0^1\\text{n} \\longrightarrow [{}{92}^{236}\\text{U}]^* \\longrightarrow {}{56}^{141}\\text{Ba} + {}_{36}^{92}\\text{Kr} + 3{}_0^1\\text{n} + 200\\text{ MeV}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t6:q12",
          "sourceTag": "DU A 05-06",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় শক্তি , ভরত্রুটি, বন্ধন শক্তি"
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "p2-ch09-nuclear-physics:t7",
      "title": "নিউক্লিয় বিক্রিয়া",
      "questions": [
        {
          "typeId": 20907,
          "prompt": "নিউক্লিয়ার বিক্রিয়ায় নির্গত অজানা নিউক্লিয়াসটি বের কর। $_{13}\\mathrm{Al}^{27} + {2}\\mathrm{He}^4 \\rightarrow {{15}}\\mathrm{P}^{30} + ?$",
          "options": [
            "$3{_0}\\mathrm{n}^1$",
            "${_0}\\mathrm{n}^1$",
            "${_1}\\mathrm{e}^0$",
            "$2{_0}\\mathrm{n}^1$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "ভর সংখ্যার সংরক্ষণ: $27 + 4 = 30 + A \\Rightarrow A = 1$। পারমাণবিক সংখ্যার সংরক্ষণ: $13 + 2 = 15 + Z \\Rightarrow Z = 0$। তাই $? = {}_0\\text{n}^1$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q1",
          "sourceTag": "BUP 25-26 (FST)",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "কোন বিক্রিয়ার ফলে নক্ষত্রে শক্তি উৎপন্ন হয়?",
          "options": [
            "ফিশন",
            "ফিউশন",
            "রাসায়নিক",
            "শৃঙ্খল"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "সূর্য ও নক্ষত্রসমূহের অভ্যন্তরে তাপ-নিউক্লীয় ফিউশন বিক্রিয়ার মাধ্যমে শক্তি উৎপন্ন হয়। প্রতিটি চক্রে চারটি প্রোটনের নিউক্লীয় ফিউশনের ফলে একটি হিলিয়াম নিউক্লিয়াস ও দুটি পজিট্রন উৎপন্ন হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q2",
          "sourceTag": "ইসহাক স্যার, RB 19",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "ফিশনে একটি ইউরেনিয়াম নিউক্লিয়াস থেকে নির্গত শক্তি প্রায়-",
          "options": [
            "50 MeV",
            "150 MeV",
            "200 MeV",
            "250 MeV"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "প্রতিটি ফিশনে প্রায় $200\\text{ MeV}$ শক্তি নির্গত হয়। পারমাণবিক চুল্লিতে নিউক্লিয়ার ফিশন বিক্রিয়া সংঘটিত হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q3",
          "sourceTag": "CU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "নিউক্লিয়ার ফিশন বিক্রিয়ায় নির্গত শক্তি হলো-",
          "options": [
            "তেজস্ক্রিয় নিউক্লিয়াসের বন্ধনশক্তি",
            "ফিশন ভগ্নাংশ ও নিউট্রনের গতিশক্তি",
            "নিউট্রনের বিভবশক্তি",
            "শুধুমাত্র ফিশন ভগ্নাংশের গতিশক্তি"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "নিউক্লিয়ার ফিশন বিক্রিয়ায় একটি ভারী নিউক্লিয়াস ($^{235}\\text{U}$) নিউট্রন দ্বারা আঘাতপ্রাপ্ত হয়ে দুটি হালকা নিউক্লিয়াসে (ফিশন ভগ্নাংশ) বিভক্ত হয় এবং সাথে কয়েকটি নিউট্রন ও প্রচুর শক্তি নির্গত হয়। নির্গত শক্তির সিংহভাগ ফিশন ভগ্নাংশের গতিশক্তি এবং নিউট্রনের গতিশক্তি হিসেবে থাকে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q4",
          "sourceTag": "GST A 22-23",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "$^{27}{13}\\mathrm{Al} + {}{2}^{4}\\mathrm{He} \\rightarrow {}_{14}^{30}\\mathrm{Si} + \\text{'X'}$ নিউক্লীয় বিক্রিয়াটিতে অনুপস্থিত কণাটি হলাে-",
          "options": [
            "আলফা কণা",
            "ইলেক্ট্রন",
            "প্রোটন",
            "নিউট্রন"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "ধরি শূন্যস্থানে বসবে $_b^a X$। ভরের নিত্যতা: $27 + 4 = 30 + a \\Rightarrow a = 1$। প্রোটনের নিত্যতা: $13 + 2 = 14 + b \\Rightarrow b = 1$। সুতরাং $X = _1^1\\text{H}$ (প্রোটন)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q5",
          "sourceTag": "DU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "অ্যালুমিনিয়াম, হিলিয়াম এবং সিলিকনের পারমাণবিক সংখ্যা যথাক্রমে 13, 2 এবং 14 হলে, $_{13}^{27}\\text{Al} + _2^4\\text{He} \\to _{14}^{30}\\text{Si} + ()$ নিউক্লিয়ার বিক্রিয়াতে অনুপস্থিত কণা কোনটি?",
          "options": [
            "an $\\alpha$ particle",
            "an election",
            "a positron",
            "a proton"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "প্রোটন সংখ্যা $= (13 + 2) - 14 = 1$, ভর সংখ্যা $= (27 + 4) - 30 = 1$। সুতরাং কণাটি $_1^1\\text{H}$ (a proton)। অপশন খ)-তে বানান মুদ্রণত্রুটি: election-এর স্থলে electron হবে। মূল উত্তর ঘ) a proton সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q6",
          "sourceTag": "DU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "কোন প্রক্রিয়ায় ${90}^{234}\\text{Th}$ থেকে ${91}^{234}\\text{Pa}$ তৈরি হয় ?",
          "options": [
            "$\\alpha$-emission",
            "$\\beta$-emission",
            "$\\gamma$-emission",
            "neutron-emission"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "$\\beta$-কণা নির্গমনে পারমাণবিক সংখ্যা 1 একক বৃদ্ধি পায় এবং ভরসংখ্যা অপরিবর্তিত থাকে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q7",
          "sourceTag": "DU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "নিচের সমীকরণে $\\text{U-235}$ এর ফিশান বিক্রিয়া দেখানো হয়েছে । খালি বক্সটিতে নিচের কোন সংখ্যাটি হবে? ${}{92}^{235}\\mathbf{U} + {}{0}^{1}\\mathbf{n} \\rightarrow {}{56}^{\\square}\\mathbf{Ba} + {}{36}^{92}\\mathbf{Kr} + 3,{}_{0}^{1}\\mathbf{n}$",
          "options": [
            "141",
            "142",
            "143",
            "144"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "খালি বক্সটিতে হবে $(235 + 1) - (92 + 3) = 141$। ${}{92}^{235}\\text{U} + {}0^1\\text{n} \\rightarrow {}{56}^{141}\\text{Ba} + {}{36}^{92}\\text{Kr} + 3,{}_0^1\\text{n}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q8",
          "sourceTag": "DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "একাধিক হাল্কা নিউক্লিয়াস একত্রিত হয়ে অপেক্ষাকৃত ভারী নিউক্লিয়াস গঠন প্রক্রিয়াকে কি বলা হয়?",
          "options": [
            "ফিউশন",
            "ফিশন",
            "শৃঙ্খল বিক্রিয়া",
            "তাপীয় বিক্রিয়া"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "একাধিক হালকা নিউক্লিয়াস একত্রিত হয়ে একটি অপেক্ষাকৃত ভারী নিউক্লিয়াস গঠন করার প্রক্রিয়াকে নিউক্লীয় ফিউশন (Nuclear Fusion) বা কেন্দ্রীন সংযোজন বলা হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q9",
          "sourceTag": "CU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "নিম্নের কোনটি একটি নিউক্লিয় ফিউশন বিক্রিয়া প্রদর্শন করে যেটি থেকে প্রচুর পরিমাণে শক্তি উৎপাদিত হয়?",
          "options": [
            "$_{92}^{238}\\text{U} \\to _{90}^{234}\\text{Th} + _2^4\\text{He}$",
            "$_1^3\\text{H} + _1^2\\text{H} \\to _2^4\\text{He} + _0^1\\text{n}$",
            "$_{12}^{332}\\text{U} \\to _1^2\\text{H} \\to _2^4\\text{He} + _0^1\\text{n}$",
            "$_{20}^{320}\\text{Na} \\to _1^2\\text{Mg} \\to _2^4\\text{He}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "(খ)-এর বিক্রিয়াটিতে একাধিক হালকা নিউক্লিয়াস মিলিত হয়ে ভারী নিউক্লিয়াস তৈরি হয়, তাই এটি নিউক্লিয় ফিউশন বিক্রিয়া।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q10",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "নিচের নিউক্লিয়ার বিক্রিয়ায় $X$-কে কি বলা যায়? $_{7}^{14}\\text{N} + \\alpha \\to _{8}^{17}\\text{O} + X$",
          "options": [
            "Proton",
            "$\\beta$-particle",
            "$\\gamma$-ray",
            "Neutron"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "ভরসংখ্যা: $14 + 4 = 17 + A \\Rightarrow A = 1$। প্রোটন সংখ্যা: $7 + 2 = 8 + Z \\Rightarrow Z = 1$। সুতরাং $X = _1^1\\text{H}$ (Proton)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q11",
          "sourceTag": "DU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "সূর্যের শক্তির উৎস কী?",
          "options": [
            "ফিউশন",
            "ফিশন",
            "তেজস্ক্রীয়তা",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "১. সূর্যের অভ্যন্তরে ফিউশন ঘটে। ২. হাইড্রোজেন বোমায় ফিউশন ঘটে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q12",
          "sourceTag": "RU C 14-15, NSTU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "সৌরশক্তি কোন পদ্ধতিতে সৃষ্টি হয়?",
          "options": [
            "Fission",
            "Induced Fission",
            "Fusion",
            "Chemical Reaction"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "সৌরশক্তি Fusion পদ্ধতিতে সৃষ্টি হয়। সৌরশক্তির মূল উৎস ফিউশন, যাতে চারটি হাইড্রোজেন পরমাণু যুক্ত হয়ে একটি হিলিয়াম পরমাণু উৎপন্ন হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q13",
          "sourceTag": "DU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "কোন বিক্রিয়ার মাধ্যমে উৎপন্ন তাপশক্তি থেকে পারমাণবিক চুল্লীতে বিদ্যুৎ শক্তি উৎপাদন করা হয়?",
          "options": [
            "ফিশন",
            "ফিউশন",
            "বিক্ষেপণ",
            "ট্রান্সম্যুটেশন"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "পারমাণবিক চুল্লীতে, ইউরেনিয়াম-২৩৫ এর মতো ভারী পারমাণবিক নিউক্লিয়াস নিয়ন্ত্রিতভাবে বিভক্ত হয়। এই প্রক্রিয়াটি চেইন রিঅ্যাকশন নামে পরিচিত এবং এর ফলে প্রচুর তাপশক্তি উৎপন্ন হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q14",
          "sourceTag": "RU C 14-15",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "একটি $^{238}{92}\\text{U}$ নিউক্লিয়াস দুই ধাপে ক্ষয় হয়ে $^{234}{91}\\text{Pa}$ নিউক্লিয়াস সৃষ্টি করে । এই দুই ধাপে কী কী ধরনের রশ্মি নির্গত হয়?",
          "options": [
            "$\\alpha\\text{ and }\\beta$",
            "$\\beta^-\\text{ and }\\beta^-$",
            "$\\beta^-\\text{ and }\\gamma$",
            "$\\alpha\\text{ and }\\gamma$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "$^{238}{92}\\text{U} = {}^{234}{90}\\text{Th} + {}^{4}{2}\\text{He} = {}^{234}{91}\\text{Pa} + {}^{1}{0}\\text{B}$। অতএব $\\alpha, \\beta$ নির্গত হয়। ব্যাখ্যায় প্রতীকগত ও সমীকরণ ত্রুটি: বিটা কণার স্থলে ${}^1_0\\text{B}$ লেখা হয়েছে (সঠিক প্রতীক ${}^0_{-1}\\beta$ বা ${}^0_{-1}\\text{e}$), এবং বিক্রিয়ার তীরচিহ্ন (\\to)-এর স্থলে = চিহ্ন ব্যবহৃত হয়েছে। সঠিক ধাপ: ${}^{238}{92}\\text{U} \\to {}^{234}{90}\\text{Th} + {}^4_2\\text{He} \\to {}^{234}{91}\\text{Pa} + {}^4_2\\text{He} + {}^0_{-1}\\beta$। মূল উত্তর ক সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q15",
          "sourceTag": "DU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "নিম্নের বিক্রিয়ার শূন্যস্থানে কি হতে পারে ? $^{26}{12}\\text{Mg} + {}^{2}{1}\\text{H} \\to {}^{24}_{11}\\text{Na} + \\dots$",
          "options": [
            "$\\alpha$-particle",
            "$\\beta$-particle",
            "$\\gamma$-ray",
            "neutron"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "বাম পাশে মোট ১৩টি প্রোটন ও ১৫টি নিউট্রন আছে। ডান পাশে সোডিয়ামে ১১টি প্রোটন ও ১৩টি নিউট্রন আছে। তাই অবশিষ্ট ২টি প্রোটন ও ২টি নিউট্রন অর্থাৎ ${}^4_2\\text{He}^{2+}$ ($\\alpha$-কণা) হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q16",
          "sourceTag": "DU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "একটি নিউক্লিয়াসকে ভেঙে পৃথক পৃথক প্রোটন ও নিউট্রন এ পরিণত করতে যে পরিমাণ শক্তির প্রয়োজন হয় তাকে বলা হয়-",
          "options": [
            "পারমাণবিক ভর",
            "ভর ত্রুটি",
            "বন্ধন শক্তি",
            "নিউক্লিয় ফিশন"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "কোনো নিউক্লিয়াসকে ভেঙ্গে এর নিউক্লিয়নগুলোকে পরস্পরের প্রভাব হতে মুক্ত করতে নিউক্লিয়াসকে বাইরে থেকে যে পরিমাণ শক্তি সরবরাহ করতে হয় তাকে নিউক্লিয়ার বন্ধন শক্তি বলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q17",
          "sourceTag": "JU A 16-17 SET 7",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "$^{12}{6}\\text{C} + {}^{3}{1}\\text{H} \\to {}^{14}_{7}\\text{N} + ?$",
          "options": [
            "$^{1}_{1}\\text{H}$",
            "gamma",
            "$^{1}_{0}\\text{n}$",
            "$^{0}_{-1}\\text{e}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "বাম দিকে মোট ৭টি প্রোটন ও ৮টি নিউট্রন আছে। ডান দিকে নাইট্রোজেনে ৭টি প্রোটন ও ৭টি নিউট্রন আছে। তাই বাকি ১টি নিউট্রন ($^1_0\\text{n}$) হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q18",
          "sourceTag": "RU H 15-16",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "নিচের নিউক্লিয়ার বিক্রিয়ার $X$ কোন কণা? $^{14}{6}\\text{C} \\to {}^{14}{7}\\text{N} + X$",
          "options": [
            "$\\alpha$-particle",
            "$\\gamma$-ray",
            "$\\beta$-particle",
            "neutron"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "${}{6}^{14}\\text{C} \\longrightarrow {}{7}^{14}\\text{N} + {}_{-1}^{0}\\text{e}$ ($\\beta$-particle)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q19",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "অ্যাক্টিনিয়াম থেকে বিটা রশ্মি বিকিরিত হয়ে কী উৎপন্ন হয়?",
          "options": [
            "থোরিয়াম",
            "পোলোনিয়াম",
            "রেডন",
            "ইউরেনিয়াম"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "${}{89}^{234}\\mathrm{Ac} \\rightarrow {}{90}^{234}\\mathrm{Th} + {}_{-1}^{0}\\mathrm{e}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q20",
          "sourceTag": "JU A 11-12 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "একটি ভারী নিউক্লিয়াস ভেঙে প্রায় সমান ভরের দুটি নিউক্লিয়াসে বিভক্ত হওয়ার পদ্ধতিকে কি বলে?",
          "options": [
            "নিউক্লিয়ার ফিশন",
            "নিউক্লিয়ার ফিউশন",
            "শৃঙ্খল বিক্রিয়া",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "যে প্রক্রিয়ায় ভারী পরমাণুর নিউক্লিয়াস বিশ্লিষ্ট হয়ে প্রায় সমান ভরের দুটি নিউক্লিয়াস তৈরি হয় এবং বিপুল পরিমাণ শক্তি নির্গত হয়, তাকে নিউক্লীয় ফিশন বা নিউক্লিয়ার বিভাজন বলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q21",
          "sourceTag": "RU F 15-16",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        },
        {
          "typeId": 20907,
          "prompt": "নিম্নের নিউক্লিয়ার বিক্রিয়ায় X কে কি বলা হয় ? $^{226}{88}\\text{Ra} \\to {}^{222}{86}\\text{Rn} + \\text{X}$",
          "options": [
            "$\\alpha$ কণা",
            "$\\beta$ রশ্মি",
            "$\\gamma$ রশ্মি",
            "নিউট্রন"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নিউক্লিয় বিক্রিয়া",
            "whyThisValue": "${}{88}^{226}\\mathrm{Ra} \\rightarrow {}{86}^{222}\\mathrm{Rn} + {}_{2}^{4}\\mathrm{He}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch09-nuclear-physics:t7:q22",
          "sourceTag": "DU A 04-05",
          "formulaIndex": 0,
          "formulaLabel": "নিউক্লিয় বিক্রিয়া"
        }
      ]
    }
  ]
};
