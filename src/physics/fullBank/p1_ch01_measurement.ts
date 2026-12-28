import type { FullBankChapterData } from "./types";

export const FULL_BANK_P1_CH01_MEASUREMENT: FullBankChapterData = {
  "subject": "physics",
  "paper": 1,
  "chapterNumber": 1,
  "chapterId": "p1-ch01-measurement",
  "chapterNameBn": "ভৌত জগৎ ও পরিমাপ",
  "sourceKind": "full-md",
  "totalMcqCount": 72,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "p1-ch01-measurement:t1",
      "title": "মাত্রা ও একক বিষয়ক",
      "questions": [
        {
          "typeId": 10101,
          "prompt": "নিচের কোনটি বলের মাত্রা?",
          "options": [
            "$ML^2 T^{-2}$",
            "$MLT^{-3}$",
            "$M^2 T^{-2}$",
            "$MLT^{-2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "$MLT^{-2}$।",
            "steps": [
              "বলের মাত্রা নির্ণয় করার সহজ পদ্ধতিটি নিচে দেওয়া হলো:",
              "আমরা জানি, নিউটনের গতির দ্বিতীয় সূত্র অনুযায়ী, বল (F) = ভর (m) × ত্বরণ (a)",
              "এখন, প্রতিটি রাশির মাত্রা বসিয়ে পাই:",
              "ভরের মাত্রা = $M$",
              "ত্বরণের মাত্রা = $\\frac{\\text{বেগের মাত্রা}}{\\text{সময়ের মাত্রা}} = \\frac{LT^{-1}}{T} = LT^{-2}$",
              "সুতরাং, বলের মাত্রা হবে:",
              "$[F] = M \\times LT^{-2} = MLT^{-2}$"
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q1",
          "sourceTag": "BUP FST 24-25",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "কাজের মাত্রা কোনটি?",
          "options": [
            "$\\left[M L^{1} \\mathrm{T}^{-2}\\right]$",
            "$\\left[\\mathrm{ML}^{1} \\mathrm{T}^{-1}\\right]$",
            "$\\left[M L^{2} T^{-2}\\right]$",
            "$\\left[M L^{-2} T^{-2}\\right]$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "কাজ হলো বল এবং সরণের গুণফল। আমরা জানি বলের মাত্রা হলো $MLT^{-2}$ এবং সরণের মাত্রা হলো $L$।",
            "steps": [
              "সুতরাং, কাজের মাত্রা হবে: $MLT^{-2} \\times L = ML^2T^{-2}$।"
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q2",
          "sourceTag": "KhU A 24-25, CU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "পদার্থে পরিমাণ নির্ণয়ের SI একক কোনটি?",
          "options": [
            "গ্রাম",
            "রেডিয়ান",
            "মোল",
            "ক্যান্ডেলা"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "সঠিক উত্তর: (C) মোল",
            "steps": [
              "আন্তর্জাতিক একক পদ্ধতিতে (SI) পদার্থের পরিমাণের একক হলো মোল (mole)। অন্য এককগুলোর মধ্যে গ্রাম হলো ভরের একটি সাধারণ একক, রেডিয়ান হলো কোণের একক এবং ক্যান্ডেলা হলো দীপন তীব্রতার একক।"
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q3",
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "শূন্য মাধ্যমে আলো 3 বছরে কত দূরত্ব অতিক্রম করবে?",
          "options": [
            "$9.48 \\times 10^{13} \\mathrm{~km}$",
            "$2.83 \\times 10^{16} \\mathrm{~m}$",
            "$9.48 \\times 10^{12} \\mathrm{~km}$",
            "$3.83 \\times 10^{13} \\mathrm{~km}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "সঠিক উত্তর: (খ) $2.83\\times10^{16}$ m",
            "steps": [
              "দেওয়া আছে,",
              "শূন্য মাধ্যমে আলোর বেগ, $c=3\\times10^{8}\\ \\mathrm{m,s^{-1}}$",
              "সময়, $t=3$ বছর $=3\\times365.25\\times24\\times3600\\approx9.47\\times10^{7}$ s",
              "বের করতে হবে, অতিক্রান্ত দূরত্ব, $d=?$",
              "আমরা জানি, $d=ct$",
              "সমাধান:",
              "$d=3\\times10^{8}\\times9.47\\times10^{7}\\approx2.84\\times10^{16}$ m $\\approx2.83\\times10^{13}$ km",
              "অর্থাৎ 3 আলোকবর্ষ $=3\\times9.46\\times10^{15}$ m $\\approx2.83\\times10^{16}$ m।",
              "অন্য বিকল্পগুলো: (ক) ও (গ)-এ এক আলোকবর্ষের মান (প্রায় $9.46\\times10^{12}$ km) বা তার ভুল ঘাত দেওয়া হয়েছে; (ঘ) সংখ্যাটি সঠিক নয়।"
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q4",
          "sourceTag": "KhU B Unit 24-25",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "ভরবেগের মাত্রা কোনটি?",
          "options": [
            "$\\text{MLT}^{-1}$",
            "$\\text{MLT}^{-2}$",
            "$\\text{ML}^{-1}\\text{T}^{-1}$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "ভরবেগের মাত্রা নির্ণয় করতে, প্রথমে ভরবেগের সংজ্ঞা মনে করি: ভরবেগ = ভর $\\times$ বেগ।",
            "steps": [
              "ভর = মাস = M",
              "বেগ = দূরত্ব / সময় = L / T = $\\text{LT}^{-1}$",
              "সুতরাং, ভরবেগের মাত্রা = $\\text{M} \\times \\text{LT}^{-1} = \\text{MLT}^{-1}$"
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q5",
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "1 ন্যানোমিটার = ?",
          "options": [
            "1 Å",
            "10 Å",
            "0. 1 Å",
            "100 Å"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "1 ন্যানোমিটার (nm) হলো 10 অ্যাংস্ট্রম (Å) এর সমান।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q6",
          "sourceTag": "Jnu A 24-25(Shift-1)",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "1 nm = ?",
          "options": [
            "$0.1\\ \\mu\\text{m}$",
            "$0.01\\ \\mu\\text{m}$",
            "$0.001\\ \\mu\\text{m}$",
            "$0.0001\\ \\mu\\text{m}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "To convert nanometers (nm) to micrometers (µm), we use the following relationships:",
            "steps": [
              "We know that: $1 \\text{ nm} = 10^{-9} \\text{ m}$ and $1 \\text{ µm} = 10^{-6} \\text{ m}$.",
              "$1 \\text{ nm} = \\frac{10^{-9} \\text{ m}}{10^{-6} \\text{ m/µm}} = 10^{-9 - (-6)} \\text{ µm} = 10^{-3} \\text{ µm} = 0.001 \\text{ µm}$. This matches option C."
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q7",
          "sourceTag": "JU 25-26 (D Unit-Set K)",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "এক ন্যানোমিটার সমান কত মিটার?",
          "options": [
            "$10^{-8}\\text{ m}$",
            "$10^{-7}\\text{ m}$",
            "$10^{-14}\\text{ m}$",
            "$10^{-9}\\text{ m}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "ডেসি | d | $10^{-1}$ ; সেন্টি | c | $10^{-2}$ ; মিলি | m | $10^{-3}$ ; মাইক্রো | μ | $10^{-6}$ ; ন্যানো | n | $10^{-9}$ ; পিকো | p | $10^{-12}$ ; ফেমটো | f | $10^{-15}$ ; এটো | a | $10^{-18}$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q8",
          "sourceTag": "তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "কোনটি মৌলিক রাশি নয়?",
          "options": [
            "তড়িৎ বিভব",
            "তাপমাত্রা",
            "দীপন মাত্রা",
            "পদার্থের পরিমাণ"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "মৌলিক রাশি- 7টি: i. দৈর্ঘ্য, ii. ভর, iii. সময়, iv. তাপমাত্রা, v. তড়িৎ প্রবাহ, vi. দীপন তীব্রতা ও vii. পদার্থের পরিমাণ।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q9",
          "sourceTag": "CU A 23-24, CU A 21-22, ইস্‌হাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "Torque এর ইউনিট কোনটি?",
          "options": [
            "$\\mathrm{kgms}^{-2}$",
            "$\\text{Joule}$",
            "$\\text{N.m}$",
            "$\\mathrm{Nm}^{-1}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "$\\vec{\\tau}=\\overrightarrow{\\mathrm{r}} \\times \\overrightarrow{\\mathrm{F}}$; এখানে, $\\overrightarrow{\\mathrm{r}}$ এর একক $\\mathrm{m}$; $\\overrightarrow{\\mathrm{F}}$ এর একক $\\mathrm{N}$ $\\therefore \\vec{\\tau}$ এর একক $\\mathrm{Nm}$।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q10",
          "sourceTag": "FET 20-21",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "এক পারসেক কত আলোকবর্ষের সমান?",
          "options": [
            "3.26",
            "3.36",
            "3.46",
            "3.56"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "আলো এক বছরে যে দূরত্ব অতিক্রম করে তাকে এক আলোক বর্ষ বলে। পারসেক হচ্ছে আলোক বর্ষের চেয়েও বড় একক। 1 PC = 3.26 light year.",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q11",
          "sourceTag": "ACC 26, KhU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "কৌণিক বেগের মাত্রা সমীকরণ-",
          "options": [
            "$\\mathrm{MLT}^{-1}$",
            "$\\mathrm{LT}^{-1}$",
            "$\\mathrm{LT}^{-2}$",
            "$\\mathrm{T}^{-1}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "কৌণিক বেগের একক $\\text{rads}^{-1}$; মাত্রা $[\\text{T}^{-1}]$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q12",
          "sourceTag": "RU C 24-25",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "কোনটি মৌলিক এককের পরিমাপ নয় ?",
          "options": [
            "সময়",
            "ভর",
            "ভরবেগ",
            "তাপমাত্রা"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "মৌলিক একক হলো সেইসব একক যা অন্য কোনো এককের উপর নির্ভরশীল নয়। আন্তর্জাতিক একক পদ্ধতি (SI) অনুযায়ী, সময়, ভর এবং তাপমাত্রা হলো মৌলিক রাশি এবং এদের এককগুলো মৌলিক একক। অন্যদিকে, ভরবেগ হলো একটি লব্ধ রাশি যা ভর এবং বেগের গুণফল থেকে পাওয়া যায় ($p = mv$)। বেগ নিজেই একটি লব্ধ রাশি (দূরত্ব/সময়), তাই ভরবেগ কোনো মৌলিক একক নয়।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q13",
          "sourceTag": "GST A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "নিম্নের কোনটি স্প্রিং ধ্রুবকের মাত্রা সূত্র (Dimensional Formula)?",
          "options": [
            "$\\left[M T^{-2}\\right]$",
            "$\\left[M T^{2}\\right]$",
            "$\\left[M^{2} T^{2}\\right]$",
            "$\\left[M^{2} T^{-2}\\right]$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "$\\begin{aligned} k & =\\frac{F}{x} \\ & =\\frac{M L T^{-2}}{L} \\ & =MT^{-2}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q14",
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "কোন রঙ এর বিচ্যুতি সর্বনিম্ন?",
          "options": [
            "বেগুনি",
            "কমলা",
            "হলুদ",
            "লাল"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "বিচ্যুতি বেগুনি রঙের সর্বাধিক (কারন: কম wavelength) এবং আলোর লাল রঙের জন্য সর্বনিম্ন (কারন: বেশি wavelength)।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q15",
          "sourceTag": "PUST A 17-18, BUP FST 20-21",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "তাপ ধারণ ক্ষমতার মাত্রা কোনটি?",
          "options": [
            "$\\mathrm{ML}^{2} \\mathrm{~T}^{-2} \\theta^{-1}$",
            "$\\mathrm{M}^{-1} \\mathrm{~L}^{2} \\mathrm{~T}^{-2} \\theta^{-1}$",
            "$\\mathrm{MLT}^{-2} \\theta^{-1}$",
            "$\\mathrm{MLT}^{-2} \\theta^{-2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "কোনো বস্তুর তাপমাত্রা বাড়াতে যে পরিমাণ তাপের প্রয়োজন তাকে তাপধারণ ক্ষমতা বলে। $\\mathrm{C}=\\frac{\\mathrm{Q}}{\\Delta \\theta}=\\frac{\\mathrm{ML}^{2} \\mathrm{~T}^{-2}}{\\theta}=\\mathrm{ML}^{2} \\mathrm{~T}^{-2} \\theta^{-1}$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q16",
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "এককের সঠিক ক্রম কোনটি?",
          "options": [
            "পারসেক > মেগামিটার > অ্যাংস্ট্রম > আলোকবর্ষ",
            "আলোকবর্ষ > পারসেক > মেগামিটার > অ্যাংস্ট্রম",
            "পারসেক > আলোকবর্ষ > মেগামিটার > অ্যাংস্ট্রম",
            "অ্যাংস্ট্রম > পারসেক > মেগামিটার > আলোকবর্ষ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "১. পারসেক (Parsec): 1 parsec $\\approx 3.08 \\times 10^{16}$ m (বা প্রায় ৩.২৬ আলোকবর্ষ)",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q17",
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "1Å সমান কত?",
          "options": [
            "$10^{-10}\\text{ m}$",
            "$10^{-8}\\text{ m}$",
            "$10^{-9}\\text{ m}$",
            "$10^{6}\\text{ m}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "1 Å (angstrom) is equal to $10^{-10}$ meters. Therefore, the correct answer is: A) $10^{-10}$ m",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q18",
          "sourceTag": "JnU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "নিচের কোনটি কাজের মাত্রা সমীকরণ?",
          "options": [
            "$\\left[\\mathrm{M}^{1} \\mathrm{~L}^{2} \\mathrm{~T}^{-2}\\right]$",
            "$\\left[\\mathrm{M}^{1} \\mathrm{~L}^{1} \\mathrm{~T}^{-2}\\right]$",
            "$\\left[\\mathrm{M}^{1} \\mathrm{~L}^{1} \\mathrm{~T}^{-1}\\right]$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "কাজ $=$ বল $\\times$ সরণ $=\\left[\\mathrm{MLT}^{-2}\\right] \\times[\\mathrm{L}]=\\left[\\mathrm{M}^{1} \\mathrm{~L}^{2} \\mathrm{~T}^{-2}\\right]$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q19",
          "sourceTag": "JU A 23-24 SET-M",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "একটি যন্ত্রের পরিমাপের রেঞ্জ বলতে কি বুঝায়?",
          "options": [
            "সর্বনিম্ন মান যেটি পরিমাপ হয়",
            "সর্বোচ্চ মান যেটি পরিমাপ হয়",
            "সর্বনিম্ন থেকে সর্বোচ্চ যে মান পর্যন্ত মাপা হয়",
            "পরিমাপ করা যায় এমন মানের গড়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "একটি যন্ত্রের পরিমাপের রেঞ্জ বলতে সর্বনিম্ন থেকে সর্বোচ্চ যে মান পর্যন্ত মাপা হয় তা বুঝায়।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q20",
          "sourceTag": "RU C 21-22 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "কত আর্গে 10 জুল?",
          "options": [
            "$10^{6}$",
            "$10^{7}$",
            "$10^{8}$",
            "$10^{9}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "জুল এবং আর্গ উভয়ই শক্তির একক",
            "steps": [
              "আমরা জানি, 1 জুল = $10^7$ আর্গ",
              "$\\therefore$ 10 জুল = ($10^7 \\times 10$) = $10^8$ আর্গ"
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q21",
          "sourceTag": "RU C 21-22 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "এককগুলাের সঠিক ক্রম কোনটি বড় থেকে ছােট?",
          "options": [
            "পারসেক > কিলােমিটার > ফার্মি > আলােকবর্ষ",
            "আলোকবর্ষ > পারসেক > কিলােমিটার > ফার্মি",
            "ফার্মি > পারসেক > কিলােমিটার > আলােকবর্ষ",
            "পারসেক > আলোকবর্ষ > কিলােমিটার > ফার্মি"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "$10^{-18}$ কিলোমিটার বা $10^{-15}$ মিটার বা $10^{-13}$ সেন্টিমিটার দূরত্বকে 1 ফার্মি বলে ।",
            "steps": [
              "১ পারসেক = ৩.২৬ আলোকবর্ষ।"
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q22",
          "sourceTag": "RU C 20-21 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "নিচের কোনটি মৌলিক একক?",
          "options": [
            "কুলম্ব",
            "অ্যাম্পিয়ার",
            "ভােল্ট",
            "ওহম"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "SI পদ্ধতিতে সাতটি মৌলিক একক আছে। এগুলো হলো- ১) দৈর্ঘ্য-মিটার। ২) ভর-কিলোগ্রাম। ৩) সময়-সেকেন্ড। ৪) তাপমাত্রা-কেলভিন। ৫) তড়িৎ প্রবাহমাত্রা-অ্যাম্পিয়ার। ৬) দীপন ক্ষমতা-ক্যান্ডেলা। ৭) পদার্থের পরিমাণ-মোল।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q23",
          "sourceTag": "RU C 20-21 (SET 2), DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "নিচের কোন জোড়ায় মাত্রা সমান ?",
          "options": [
            "কাজ ও শক্তি",
            "বল ও পীড়ন",
            "কাজ ও বল",
            "বল ও শক্তি"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "কাজ ও শক্তি উভয়ের একক জুল এবং মাত্রা $\\mathrm{ML}^{2} \\mathrm{~T}^{-2}$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q24",
          "sourceTag": "CU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "কোনটি ভূমি রাশি (base quantity) নয়?",
          "options": [
            "ঘনত্ব",
            "সময়",
            "তাপমাত্রা",
            "ভর"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "ভূমি রাশি (৭টি): সময়, তাপমাত্রা, ভর, দৈর্ঘ্য, বিদ্যুৎ প্রবাহ, দীপন তীব্রতা, মোল সংখ্যা।",
            "steps": [
              "ঘনত্বকে ভর এবং দৈর্ঘ্যের সাহায্যে প্রকাশ করা যায়। অতএব, ঘনত্ব ভূমি রাশি নয়।"
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q25",
          "sourceTag": "CU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "কোনটি ক্ষমতার মাত্রা?",
          "options": [
            "$[ML^{-2}T^{-3}]$",
            "$[ML^{-2}T^{-2}]$",
            "$[ML^{3}T^{-2}]$",
            "None"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "কাজ ও শক্তির মাত্রা $\\left[\\mathrm{ML}^{2} \\mathrm{~T}^{-2}\\right]$ ক্ষমতার মাত্রা $\\left[\\mathrm{ML}^{2} \\mathrm{~T}^{-3}\\right]$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q26",
          "sourceTag": "CU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "প্লাঙ্কের ধ্রুবকের মাত্রা কোনটি?",
          "options": [
            "$M L^{-1} T^{-1}$",
            "$M L^{2} T^{-1}$",
            "$M L^{2} T^{-2}$",
            "$M L T^{-1}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "প্লাঙ্কের ধ্রুবক, $\\mathrm{h}=6.63 \\times 10^{-34} \\mathrm{Js}$",
            "steps": [
              "একক: Js $=\\mathrm{kgm}^{2} \\mathrm{~s}^{-1}$",
              "মাত্রা: $\\left[\\mathrm{ML}^{2} \\mathrm{~T}^{-1}\\right]$"
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q27",
          "sourceTag": "JU A 21-22 SET F",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "মৌলিক একক হলো- (i) কি.গ্রা., মিটার ও সেকেন্ড (ii) সেকেন্ড ও ভোল্ট (iii) কেলভিন, ক্যান্ডেলা ও নিউটন",
          "options": [
            "i",
            "ii",
            "i, iii",
            "i, ii, iii"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "মৌলিক একক তিনটি: (i) দৈর্ঘ্যের একক (ii) ভরের একক (iii) সময়ের একক",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q28",
          "sourceTag": "RU C 18-19",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "কোন লোক 12 মিনিটে 4800 ফুট পথ গেলে তার বেগ মাইল/ঘন্টা এককে কত?",
          "options": [
            "$3\\frac{6}{11}$",
            "$4\\frac{6}{11}$",
            "$4\\frac{5}{11}$",
            "$4\\frac{5}{6}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "ফুটকে মাইলে নিলে; $4800 \\mathrm{ft}=\\frac{4800}{5280}$ mile",
            "steps": [
              "$\\therefore$ বেগ, $v=\\frac{s}{t}=\\frac{4800 / 5280}{12 / 60}=4 \\frac{6}{11}$ mile/hr."
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q29",
          "sourceTag": "CU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "সান্দ্রতা গুনাংকের মাত্রা সমীকরন কোনটি??",
          "options": [
            "$ML^{-1}T^{-1}$",
            "$ML^{2}T$",
            "$M^{-1}LT$",
            "$ML^{-1}T$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "সান্দ্রতা গুণাঙ্কের মাত্রা সমীকরণ হলো: $[ML^{-1}T^{-1}]$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q30",
          "sourceTag": "CU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "বিনা প্রমাণে যা মেনে নেওয়া হয় তাকে কি বলা হয়?",
          "options": [
            "তত্ত্ব",
            "স্বীকার্য",
            "মডেল",
            "নীতি"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "স্বীকার্য (Postulates): কোন গাণিতিক মডেল বা সূত্র প্রতিষ্ঠা করার লক্ষ্যে যদি কিছু পূর্বশর্ত স্বীকার করে নেওয়া হয়, তবে ঐ পূর্বশর্তসমূহকে স্বীকার্য বলে। আইনস্টাইনের বিশেষ আপেক্ষিক তত্ত্ব দুটি মৌলিক স্বীকার্যের উপর প্রতিষ্ঠিত। পদার্থবিজ্ঞানী নীলস্ বোর তাঁর পরমাণু মডেলের ভিত্তি হিসেবে তিনটি স্বীকার্য প্রদান করেন।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q31",
          "sourceTag": "RU C 16-17",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "$1Å$(অ্যাংস্ট্রম) কত মিটারের সমান?",
          "options": [
            "$10^{-10}$",
            "$10^{-8}$",
            "$10^{-6}$",
            "$10^{-9}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "$\\begin{aligned} 1 Å & =10^{-10} \\mathrm{~m} \\ & =10^{-8} \\mathrm{~cm}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q32",
          "sourceTag": "RU C 16-17",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "স্লাইড ক্যালিপার্স দ্বারা ন্যূনতম কত দূরত্ব মাপা যায়?",
          "options": [
            "1 mm",
            "0.01 cm",
            "0.1 mm",
            "ভার্নিয়ার ধ্রুবক"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "কারণ ভার্নিয়ার ধ্রুবক ও লঘিষ্ঠ গণন একই, আর এটিই ক্যালিপার দিয়ে মাপা যায় এমন সর্বনিম্ন দূরত্ব",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q33",
          "sourceTag": "RU C 14-15",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "ভূমিকম্প পরিমাপক যন্ত্রের নাম কী?",
          "options": [
            "সিসমোগ্রাফ",
            "ম্যানোমিটার",
            "সিসমোমিটার",
            "রিখটারস্কেল"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "ভূমিকম্প পরিমাপক যন্ত্রের নাম সিসমোগ্রাফ আর ভূমিকম্পের মাত্রা নির্ণায়ক যন্ত্রের নাম রিখটারস্কেল।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q34",
          "sourceTag": "JU A 17-18 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "ইলেকট্রন ভোল্ট (eV) কিসের একক?",
          "options": [
            "বিভব",
            "বিদ্যুৎ ক্ষেত্র",
            "শক্তি",
            "চার্জ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "ইলেকট্রন ভোল্ট হলো শক্তি বা কাজের একক।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q35",
          "sourceTag": "RU C 11-12",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "১ ইঞ্চি সমান কত=?",
          "options": [
            "$2.54\\times 10^{4}$ মাইক্রন",
            "$2.54\\times 10^{5}$ মাইক্রন",
            "$2.54\\times 10^{-4}$ cm",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "১ ইঞ্চি সমান 25400 মাইক্রন",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q36",
          "sourceTag": "RU H 17-18",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "বলের মাত্রা সমীকরণ-",
          "options": [
            "$ML^{2}T$",
            "$MLT^{-2}$",
            "$M^{2}LT$",
            "$MLT^{-1}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "$\\begin{aligned} F & =m a \\ & =[M]\\left[L T^{-2}\\right] \\ \\therefore F & =\\left[M L T^{-2}\\right]\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q37",
          "sourceTag": "JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "এসআই পদ্ধতিতে দীপন তীব্রতার একক কি?",
          "options": [
            "লুমেন",
            "লাক্স",
            "ওয়াট",
            "ক্যান্ডেলা"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "মৌলিক রাশি: দীপন তীব্রতা | এস.আই (S.I) একক: ক্যান্ডেলা | এককের প্রতীক: cd",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q38",
          "sourceTag": "RU F 15-16",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "এক ন্যানােমিটার সমান কত মিটার?",
          "options": [
            "$10^{-7}\\text{ m}$",
            "$10^{-5}\\text{ m}$",
            "$10^{-9}\\text{ m}$",
            "$10^{-12}\\text{ m}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "$1\\text{ nm}=10^{-9}\\text{ m}$; ন্যানো (n) = $10^{-9}$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q39",
          "sourceTag": "RU F 13-14",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "1 এ‌্যাংস্ট্রম = কত মিটার?",
          "options": [
            "$10^{-3}$",
            "$10^{-6}$",
            "$10^{-9}$",
            "$10^{-10}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "$1 \\mathrm{~A}^{\\circ}=10^{-10} \\mathrm{~m}$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q40",
          "sourceTag": "RU F 10-11",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        },
        {
          "typeId": 10101,
          "prompt": "এক এ্যাস্ট্রোনোমিক্যাল ইউনিট সমান কত মিটার?",
          "options": [
            "$1.552\\times 10^{7}$",
            "$1.495\\times 10^{11}$",
            "$1.453\\times 10^{9}$",
            "$1.425\\times 10^{10}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "মাত্রা ও একক বিষয়ক",
            "whyThisValue": "দৈর্ঘ্যের বৃহৎ একক: 1 মেগামিটার (Mm) = $10^{8}$ সেমি. = $10^{6}$ মিটার; 1 অ্যাস্ট্রোনোমিক্যাল ইউনিট (AU) = $1.496 \\times 10^{8}$ কিলোমিটার = $9.2696 \\times 10^{7}$ মাইল; 1 আলোক বর্ষ (ly) = $9.42 \\times 10^{15}$ মিটার = $5.865 \\times 10^{12}$ মাইল = $9.42 \\times 10^{12}$ km; 1 পারসেক (pc) = $3.083 \\times 10^{13}$ কিলোমিটার = $3.26$ ly; 1 একক পারমাণবিক ভর (a.m.u) = $1.66 \\times 10^{-27}$ কিলোগ্রাম; 1 গ্যালন = $4.54 \\times 10^{-3}\\text{ m}^{3}$। AU-কে বর্তমানে সংজ্ঞায়িত করা হয় ঠিক ১৪৯ ৫৯৭ ৮৭০ ৭০০ মিটার (প্রায় ১৫০ মিলিয়ন কিলোমিটার বা ৯৩ মিলিয়ন মাইল) হিসেবে।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t1:q41",
          "sourceTag": "RU G 15-16",
          "formulaIndex": 0,
          "formulaLabel": "মাত্রা ও একক বিষয়ক"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "p1-ch01-measurement:t2",
      "title": "ত্রুটি নির্ণয়",
      "questions": [
        {
          "typeId": 10102,
          "prompt": "কোনো বস্তুর ভর 100kg±2% এবং আয়তন 10m³±3% হলে বস্তুর ঘনত্বের শতকরা ত্রুটি কত হবে?",
          "options": [
            "0.1%",
            "0.5%",
            "5%",
            "32%"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রুটি নির্ণয়",
            "whyThisValue": "ঘনত্ব $(\\rho) = \\frac{\\text{ভর} (M)}{\\text{আয়তন} (V)}$।",
            "steps": [
              "$\\frac{\\Delta \\rho}{\\rho} \\times 100\\% = \\left(\\frac{\\Delta M}{M} \\times 100\\%\\right) + \\left(\\frac{\\Delta V}{V} \\times 100\\%\\right) = 2\\% + 3\\% = 5\\%$।"
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t2:q1",
          "sourceTag": "ইস্‌হাক স্যার, তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "ত্রুটি নির্ণয়"
        },
        {
          "typeId": 10102,
          "prompt": "the radius of a sphere $R=(10 \\pm 0.1) \\mathrm{cm}$, what is the percentage error in its volume?",
          "options": [
            "$1 \\%$",
            "$2 \\%$",
            "$3 \\%$",
            "$4 \\%$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রুটি নির্ণয়",
            "whyThisValue": "$V = \\frac{4}{3}\\pi R^3$, $R = 10\\text{ cm}$, $\\Delta R = 0.1\\text{ cm}$, $\\frac{\\Delta R}{R} = \\frac{0.1}{10} = 0.01$।",
            "steps": [
              "$\\frac{\\Delta V}{V} = 3 \\times \\frac{\\Delta R}{R} = 3 \\times 0.01 = 0.03$।",
              "$\\text{Percentage Error} = 0.03 \\times 100\\% = 3\\%$।"
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t2:q2",
          "sourceTag": "FET 22-23",
          "formulaIndex": 0,
          "formulaLabel": "ত্রুটি নির্ণয়"
        },
        {
          "typeId": 10102,
          "prompt": "কোনো একটি দণ্ডের পরিমাপকৃত দৈর্ঘ্য 20 cm এবং প্রকৃতমান 25 cm হলে পরিমাপের শতকরা ত্রুটি কত?",
          "options": [
            "20%",
            "15%",
            "25%",
            "10%"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রুটি নির্ণয়",
            "whyThisValue": "পরিমাপের শতকরা ত্রুটি = $\\frac{\\text{প্রকৃতমান} - \\text{প্রাপ্ত মান}}{\\text{প্রকৃতমান}} \\times 100\\% = \\frac{25-20}{25} \\times 100\\% = 20\\%$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t2:q3",
          "sourceTag": "FET 23-24, BUP FST 23-24",
          "formulaIndex": 0,
          "formulaLabel": "ত্রুটি নির্ণয়"
        },
        {
          "typeId": 10102,
          "prompt": "একটি গোলকের পরিমাপ ব্যাসার্ধ (2.5 $\\pm$ 0.2) cm হলে, এর আয়তন পরিমাপে শতকরা ত্রুটি কত?",
          "options": [
            "8",
            "11",
            "24",
            "32"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রুটি নির্ণয়",
            "whyThisValue": "$\\frac{\\Delta V}{V}=\\frac{3 \\Delta r}{r}=\\frac{3 \\times 0.2}{2.5}=0.24$, শতকরা ত্রুটি $=\\frac{\\Delta V}{V} \\times 100 \\%=24 \\%$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t2:q4",
          "sourceTag": "KhU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "ত্রুটি নির্ণয়"
        },
        {
          "typeId": 10102,
          "prompt": "একটি দণ্ডের পরিমাপকৃত দৈর্ঘ্য 100 cm এবং প্রকৃত মান 100.4 cm হলে, এর পরিমাপের শতকরা ত্রুটি কত?",
          "options": [
            "0.0398",
            "0.398",
            "0.4",
            "0.4016"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রুটি নির্ণয়",
            "whyThisValue": "শতকরা ত্রুটি $=\\frac{100.4-100}{100.4} \\times 100 \\% = 0.398 \\%$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t2:q5",
          "sourceTag": "KhU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ত্রুটি নির্ণয়"
        },
        {
          "typeId": 10102,
          "prompt": "একটি তারের ব্যাসার্ধ (3 $\\pm 0.06$ )mm হলে এর প্রস্থচ্ছেদের ক্ষেত্রফল নির্ণয়ে ত্রুটি --",
          "options": [
            "2%",
            "3%",
            "5%",
            "4%"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রুটি নির্ণয়",
            "whyThisValue": "$A = \\pi r^2$, $\\frac{\\Delta A}{A} \\times 100\\% = 2 \\times \\frac{\\Delta r}{r} \\times 100\\% = 2 \\times \\frac{0.06}{3} \\times 100\\% = 4\\%$। সুতরাং, এর প্রস্থচ্ছেদের ক্ষেত্রফল নির্ণয়ে ত্রুটি 4%।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t2:q6",
          "sourceTag": "GST A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "ত্রুটি নির্ণয়"
        },
        {
          "typeId": 10102,
          "prompt": "কোন যন্ত্রগুলো পরিমাপের জন্য শূণ্য ত্রুটি বিবেচনা হয় ?",
          "options": [
            "স্লাইড ক্যালিপার্স",
            "স্ক্রু গজ",
            "স্ফেরোমিটার",
            "এগুলোর সবকটিতে শুন্য ত্রুটি বিবেচনা করতে হয়।"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রুটি নির্ণয়",
            "whyThisValue": "১. যান্ত্রিক ত্রুটি (Instrumental error): ভৌত রাশি পরিমাপে যে সমস্ত যন্ত্র ব্যবহার করা হয়, সেগুলো সঠিক এবং সুবেদী না হলে পরিমাপে ত্রুটি দেখা দেয়। একে যান্ত্রিক ত্রুটি বলে। বিভিন্ন ধরনের যান্ত্রিক ত্রুটিগুলোর মধ্যে উল্লেখযোগ্য হলো – (i) শূন্য ত্রুটি (zero error), (ii) পিছট ত্রুটি (backlash error) ও (iii) লেভেল ত্রুটি (level error)।",
            "steps": [
              "(i) শূন্য ত্রুটি (zero error): সাধারণত ভার্নিয়ার স্কেল, ক্রুগজ, স্লাইড ক্যালিপার্স, স্ফেরোমিটার ইত্যাদির প্রধান স্কেলের ‘0’ দাগ ভার্নিয়ার বা বৃত্তাকার স্কেলের ‘0’ দাগের সাথে না মিলে যদি আগে বা পিছনে থাকে, তবে একে শূন্য ত্রুটি বলে।"
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t2:q7",
          "sourceTag": "CU-A 19-20 Set-1",
          "formulaIndex": 0,
          "formulaLabel": "ত্রুটি নির্ণয়"
        },
        {
          "typeId": 10102,
          "prompt": "একটি গোলকের ব্যাসার্ধ (2.0 ± 0.1)m ধরে পৃষ্ঠতলের ক্ষেত্রফল হিসাব করলে শতকরা ত্রুটি কত?",
          "options": [
            "5",
            "10",
            "15",
            "20"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রুটি নির্ণয়",
            "whyThisValue": "$\\mathrm{A}=4 \\pi \\mathrm{r}^{2} \\therefore \\frac{\\Delta A}{A}=\\frac{2 \\Delta r}{r}=2 \\times \\frac{0.1}{2}=0.1=10 \\%$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t2:q8",
          "sourceTag": "GST A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "ত্রুটি নির্ণয়"
        },
        {
          "typeId": 10102,
          "prompt": "কোন ঘনকের বাহু পরিমাপে $2 \\%$ ভুল হলে, এর আয়তন পরিমাপে কত শতাংশ ভুল হবে?",
          "options": [
            "2%",
            "6.7%",
            "6%",
            "1%"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রুটি নির্ণয়",
            "whyThisValue": "$\\frac{\\Delta V}{V} \\times 100 \\% = 3 \\frac{\\Delta L}{L} \\times 100 \\% = 3 \\times 2 \\% = 6 \\%$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t2:q9",
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "formulaIndex": 0,
          "formulaLabel": "ত্রুটি নির্ণয়"
        },
        {
          "typeId": 10102,
          "prompt": "পর্যবেক্ষকের দৃষ্টির দিক পরিবর্তনের সাথে লক্ষ্যবস্তুর আপাত পরিবর্তনজনিত পরিমাপের ত্রুটিকে বলে-",
          "options": [
            "প্রান্তদাগ ত্রুটি",
            "সূচক ত্রুটি",
            "লম্বন ত্রুটি",
            "ব্যক্তিগত ত্রুটি"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রুটি নির্ণয়",
            "whyThisValue": "পর্যবেক্ষকের দৃষ্টির দিক পরিবর্তনের সাথে লক্ষ্যবস্তুর আপাত পরিবর্তনজনিত পরিমাপের ত্রুটিকে লম্বন ত্রুটি (Parallax error) বলে।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t2:q10",
          "sourceTag": "CU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "ত্রুটি নির্ণয়"
        },
        {
          "typeId": 10102,
          "prompt": "পদার্থবিজ্ঞান ল্যাবরেটরিতে সরল দোলকের সাহায্যে g-এর মান নির্ণয় করতে গিয়ে 9.78 ms⁻² পাওয়া গেল। g-এর প্রকৃত মান 9.81 ms⁻² হলে প্রাপ্ত মানের শতকরা ত্রুটি হবে-",
          "options": [
            "30%",
            "3%",
            "0.3%",
            "0.03%"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রুটি নির্ণয়",
            "whyThisValue": "$\\text{ত্রুটি} = \\frac{9.81-9.78}{9.81} \\times 100 \\% = 0.3 \\%$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t2:q11",
          "sourceTag": "RU C 20-21 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "ত্রুটি নির্ণয়"
        },
        {
          "typeId": 10102,
          "prompt": "একটি গোলকের ব্যাসার্ধ, R পরিমাপ করা হল। R=(10±0.1) হলে, এর আয়তনের শতকরা ত্রুটি কত?",
          "options": [
            "1%",
            "3%",
            "5%",
            "0.001%"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রুটি নির্ণয়",
            "whyThisValue": "আয়তন ত্রুটি, $3 \\times \\frac{\\Delta r}{r} \\times 100 \\% = 3 \\times \\frac{0.1}{10} \\times 100 \\% = 3 \\%$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t2:q12",
          "sourceTag": "RU C 17-18, DIN.B 17",
          "formulaIndex": 0,
          "formulaLabel": "ত্রুটি নির্ণয়"
        },
        {
          "typeId": 10102,
          "prompt": "পুনরাবৃত্তিক ত্রুটি কোনটি?",
          "options": [
            "স্ক্রু গজের শূন্য ত্রুটি",
            "দৃষ্টিভ্রম ত্রুটি",
            "অনিয়মিত ত্রুটি",
            "সামগ্রিক ত্রুটি"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রুটি নির্ণয়",
            "whyThisValue": "স্ক্রু গজের শূন্য ত্রুটি হলো পুনরাবৃত্তিক ত্রুটির উদাহরন।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t2:q13",
          "sourceTag": "JU A 19-20 SET-C",
          "formulaIndex": 0,
          "formulaLabel": "ত্রুটি নির্ণয়"
        },
        {
          "typeId": 10102,
          "prompt": "পর্যবেক্ষকের কারণে পাঠে যে ত্রুটি আসে তাকে বলা হয়-",
          "options": [
            "দৈব ত্রুটি",
            "শূন্য ত্রুটি",
            "যান্ত্রিক ত্রুটি",
            "লম্বন ত্রুটি"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রুটি নির্ণয়",
            "whyThisValue": "পর্যবেক্ষকের পর্যবেক্ষণে ভুল এবং সঠিক মূল্যায়নের অভাবে এ ত্রুটি পরিলক্ষিত হয়। একে পর্যবেক্ষণমূলক ত্রুটি বা ব্যক্তিগত ত্রুটি বলে। পর্যবেক্ষণ ত্রুটি বিভিন্নভাবে হতে পারে। যেমন— (i) ব্যক্তিগত ত্রুটি (ii) প্রান্ত দাগ ত্রুটি (iii) লম্বন ত্রুটি (iv) সূচক ত্রুটি (v) পরিবেশগত ত্রুটি। দৃষ্টিভ্রম (Parallax error) এ ধরনের একটি ত্রুটি।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t2:q14",
          "sourceTag": "JU A 19-20 SET P",
          "formulaIndex": 0,
          "formulaLabel": "ত্রুটি নির্ণয়"
        },
        {
          "typeId": 10102,
          "prompt": "একটি আয়তক্ষেত্রের দৈর্ঘ্য 20% বৃদ্ধি এবং প্রস্থ 20% হ্রাস করলে এর ক্ষেত্রফলের শতকরা পরিবর্তন-",
          "options": [
            "decreases by 4%",
            "increases by 4%",
            "increases by 5%",
            "remains unchanged"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রুটি নির্ণয়",
            "whyThisValue": "ধরি, আয়তক্ষেত্রের প্রাথমিক দৈর্ঘ্য ($l$) = 100 একক এবং প্রাথমিক প্রস্থ ($w$) = 100 একক। প্রাথমিক ক্ষেত্রফল ($A$) = $100 \\times 100 = 10000$।",
            "steps": [
              "দৈর্ঘ্য 20% বৃদ্ধি পেলে $l' = 120$, প্রস্থ 20% হ্রাস পেলে $w' = 80$, পরিবর্তিত ক্ষেত্রফল $A' = 120 \\times 80 = 9600$।",
              "ক্ষেত্রফল হ্রাস পেয়েছে $= 10000 - 9600 = 400$।",
              "শতকরা পরিবর্তন $= \\frac{400}{10000} \\times 100\\% = 4\\%$ হ্রাস।"
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t2:q15",
          "sourceTag": "DU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "ত্রুটি নির্ণয়"
        },
        {
          "typeId": 10102,
          "prompt": "ধরা যাক, π = 3.14159265 কে কর্তিত করে 3.14159 ধরা হয়। এতে ভুলের শতকরা হার নির্ণয় কর।",
          "options": [
            "$8.435 \\times 10^{-5}$",
            "$8.435 \\times 10^{-7}$",
            "$8.411 \\times 10^{-5}$",
            "$8.440 \\times 10^{-8}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ত্রুটি নির্ণয়",
            "whyThisValue": "ত্রুটি $= \\frac{3.14159265-3.14159}{3.14159265} \\times 100 \\% = 8.435 \\times 10^{-5} \\%$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t2:q16",
          "sourceTag": "RU C 11-12",
          "formulaIndex": 0,
          "formulaLabel": "ত্রুটি নির্ণয়"
        },
        {
          "typeId": 10102,
          "prompt": "একটি গোলকের পরিমাপ্য ব্যাসার্ধ $\\left ( 2.5 \\pm 0.2 \\right ) c m$ হলে এর আয়তন পরিমাপে শতকরা ত্রুটি কত ?",
          "options": [
            "4",
            "11",
            "24",
            "32"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ত্রুটি নির্ণয়",
            "whyThisValue": "গোলকের আয়তন, $4/3 \\pi r^3$",
            "steps": [
              "$\\therefore \\frac{\\Delta V}{V} = \\frac{3 \\Delta R}{R} = \\frac{3 \\times 0.2}{2.5} = 0.24$",
              "শতকরা ত্রুটি $= 0.24 \\times 100\\% = 24\\%$"
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t2:q17",
          "sourceTag": "DAT 22-23",
          "formulaIndex": 0,
          "formulaLabel": "ত্রুটি নির্ণয়"
        },
        {
          "typeId": 10102,
          "prompt": "একটি গোলকের ব্যাসার্ধ পরিমাপের 1.2% ভুল করলে, ঐ গোলকের আয়তনে শতকরা কত ভুল হবে?",
          "options": [
            "8.6%",
            "6.6%",
            "5.6%",
            "3.6%"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রুটি নির্ণয়",
            "whyThisValue": "$V = \\frac{4}{3} \\pi R^3 \\therefore V \\propto R^3 \\therefore \\frac{\\Delta V}{V} = 3 \\frac{\\Delta R}{R} = 3 \\times 1.2\\% = 3.6\\%$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t2:q18",
          "sourceTag": "RU G 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ত্রুটি নির্ণয়"
        },
        {
          "typeId": 10102,
          "prompt": "একটি স্লাইড ক্যালিপার্সের প্রধান স্কেলের ৩৯ ভাগ ভার্নিয়ার স্কেলের ৪০ ভাগের সমান। প্রধান স্কেলের এক ভাগের মান 1.00mm ভার্নিয়ার স্কেলের ধ্রুবক কত?",
          "options": [
            "0.011mm",
            "0.025mm",
            "0.1mm",
            "None"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রুটি নির্ণয়",
            "whyThisValue": "ভার্নিয়ার স্কেলের 40 ঘর = 39 mm, 1 ঘর = $(\\frac{39}{40})\\text{ mm}$।",
            "steps": [
              "$\\therefore$ ভার্নিয়ার ধ্রুবক = প্রধান স্কেলের ক্ষুদ্রতম এক ঘর – ভার্নিয়ার স্কেলের এক ঘর $= 1 \\mathrm{~mm} - \\frac{39}{40} \\mathrm{~mm} = \\frac{1}{40} \\mathrm{~mm} = 0.025 \\mathrm{~mm}$"
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t2:q19",
          "sourceTag": "DU A 01-02",
          "formulaIndex": 0,
          "formulaLabel": "ত্রুটি নির্ণয়"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "p1-ch01-measurement:t3",
      "title": "ভার্নিয়ার স্কেল, স্ক্রু-গজ, স্পেরোমিটার",
      "questions": [
        {
          "typeId": 10103,
          "prompt": "একটি স্ক্রু গজের বৃত্তাকার স্কেলের ভাগ সংখ্যা 50 এবং পিচ এর মান 1 mm হলে এর লঘিষ্ঠ ধ্রুবকের মান কত?",
          "options": [
            "0.1 mm",
            "0.01 mm",
            "0.2 mm",
            "0.02 mm"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ভার্নিয়ার স্কেল, স্ক্রু-গজ, স্পেরোমিটার",
            "whyThisValue": "স্ক্রু গজের লঘিষ্ঠ ধ্রুবক (Least Count, LC) = $\\frac{\\text{পিচ}}{\\text{বৃত্তাকার স্কেলের ভাগ সংখ্যা}} = \\frac{1 \\text{ mm}}{50} = 0.02 \\text{ mm}$।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t3:q1",
          "sourceTag": "JnU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "ভার্নিয়ার স্কেল, স্ক্রু-গজ, স্পেরোমিটার"
        },
        {
          "typeId": 10103,
          "prompt": "একটি স্ফেরোমিটারের লঘিষ্ঠ ধ্রুবক এর মান-",
          "options": [
            "0.1 mm",
            "0.01 mm",
            "0.1 cm",
            "1 cm"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ভার্নিয়ার স্কেল, স্ক্রু-গজ, স্পেরোমিটার",
            "whyThisValue": "একটি স্ফেরোমিটার সর্বনিম্ন 0.01mm পর্যন্ত পরিমাপ করতে পারে।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t3:q2",
          "formulaIndex": 0,
          "formulaLabel": "ভার্নিয়ার স্কেল, স্ক্রু-গজ, স্পেরোমিটার"
        },
        {
          "typeId": 10103,
          "prompt": "কোন স্ফেরোমিটারে +0.02 cm zero error রয়েছে। zero error সংশোধন না করলে ফেরোমিটার দ্বারা নির্ণীত বক্রতার ব্যাসার্ধ হবে",
          "options": [
            "প্রকৃত মানের চেয়ে কম",
            "প্রকৃত মানের চেয়ে বেশি",
            "প্রকৃত মানের সমান",
            "নির্ভর করে না"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ভার্নিয়ার স্কেল, স্ক্রু-গজ, স্পেরোমিটার",
            "whyThisValue": "যখন একটি স্ফেরোমিটারের +0.02 cm শূন্য ত্রুটি থাকে, তখন এটি নির্দেশ করে যে যন্ত্রটি পরিমাপ শুরু করার আগেই 0.02 cm বেশি রিডিং দেখাচ্ছে। এর মানে হল, যখন স্ফেরোমিটার কোনো পৃষ্ঠের বক্রতার ব্যাসার্ধ পরিমাপ করবে, তখন পরিমাপ করা মান প্রকৃত মানের চেয়ে 0.02 cm বেশি হবে। যদি এই শূন্য ত্রুটি সংশোধন না করা হয়, তাহলে প্রাপ্ত বক্রতার ব্যাসার্ধ সর্বদা প্রকৃত মানের চেয়ে বেশি হবে।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t3:q3",
          "sourceTag": "RU C 25-26 (Shift-2)",
          "formulaIndex": 0,
          "formulaLabel": "ভার্নিয়ার স্কেল, স্ক্রু-গজ, স্পেরোমিটার"
        },
        {
          "typeId": 10103,
          "prompt": "একটি স্ফেরোমিটারের দুটি পায়ের মধ্যবর্তী দূরত্ব ৪০ মিলিমিটার স্ফেরোমিটার কর্তৃক একটি লেন্সের উচ্চতা ০৩ (তিন) মিলিমিটার পাওয়া যায়। উক্ত লেন্সের বক্রতার ব্যাসার্ধ নির্ণয় কর।",
          "options": [
            "$40 \\mathrm{~mm}$",
            "$120 \\mathrm{~mm}$",
            "$3.70 \\mathrm{~mm}$",
            "$90.4 \\mathrm{~mm}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ভার্নিয়ার স্কেল, স্ক্রু-গজ, স্পেরোমিটার",
            "whyThisValue": "বক্রতার ব্যাসার্ধ, $\\mathrm{R}=\\frac{\\mathrm{d}^{2}}{6 \\mathrm{~h}}+\\frac{\\mathrm{h}}{2}=\\frac{(40)^{2}}{6 \\times 3}+\\frac{3}{2}=90.4 \\mathrm{~mm}$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t3:q4",
          "sourceTag": "FET 21-22",
          "formulaIndex": 0,
          "formulaLabel": "ভার্নিয়ার স্কেল, স্ক্রু-গজ, স্পেরোমিটার"
        },
        {
          "typeId": 10103,
          "prompt": "কোনো গোলীয় তলের বক্রতার ব্যাসার্ধ $R$ নির্ণয়ে নিচের কোন যন্ত্রটি ব্যবহার করা হয়?",
          "options": [
            "স্লাইড ক্যালিপার্স",
            "স্ক্রু-গেজ",
            "স্পেরোমিটার",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ভার্নিয়ার স্কেল, স্ক্রু-গজ, স্পেরোমিটার",
            "whyThisValue": "স্পেরোমিটার (Spherometer) হলো এমন একটি যন্ত্র যা দিয়ে কোনো গোলীয় তলের (যেমন: লেন্স বা গোলক) বক্রতার ব্যাসার্ধ অত্যন্ত সূক্ষ্মভাবে পরিমাপ করা যায়। এটি মূলত তলের উচ্চতা বা গভীরতা ($h$) এবং স্পেরোমিটারের তিনটি পায়ের মধ্যবর্তী গড় দূরত্ব বা ক্ষেত্রফল সংক্রান্ত উপাত্ত ($l$) ব্যবহার করে বক্রতার ব্যাসার্ধ নির্ণয় করে।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t3:q5",
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "formulaIndex": 0,
          "formulaLabel": "ভার্নিয়ার স্কেল, স্ক্রু-গজ, স্পেরোমিটার"
        },
        {
          "typeId": 10103,
          "prompt": "একটি ভার্নিয়ার ক্যালিপার্সের ভার্নিয়ার স্কেলে 50 টি ভাগ আছে যা প্রধান স্কেলের 49 ভাগের সাথে মিলে যায়। ভার্নিয়ার ধ্রুবক কত? দেওয়া আছে, প্রতি সে.মি এ প্রধান স্কেলে 20 টি ভাগ।",
          "options": [
            "100μm",
            "1000μm",
            "10μm",
            "1μm"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ভার্নিয়ার স্কেল, স্ক্রু-গজ, স্পেরোমিটার",
            "whyThisValue": "প্রধান স্কেলের ক্ষুদ্রতম এক ভাগের মান ($s$) = $\\frac{1 \\text{ cm}}{20} = 0.05 \\text{ cm} = 0.5 \\text{ mm}$।",
            "steps": [
              "ভার্নিয়ার স্কেলের মোট ভাগ সংখ্যা ($n$) = 50।",
              "ভার্নিয়ার ধ্রুবক ($VC$) $= \\frac{s}{n} = \\frac{0.5 \\text{ mm}}{50} = 0.01 \\text{ mm}$।",
              "$1 \\text{ mm} = 1000 \\mu\\text{m}$ $\\therefore VC = 0.01 \\times 1000 \\mu\\text{m} = 10 \\mu\\text{m}$।"
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t3:q6",
          "sourceTag": "CU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "ভার্নিয়ার স্কেল, স্ক্রু-গজ, স্পেরোমিটার"
        },
        {
          "typeId": 10103,
          "prompt": "যদি $A=B^nC^m$ এবং $A,B$ ও $C$ এর মাত্রা যথাক্রমে, $[LT],\\ [L^2T^{-1}]$ এবং $[LT^2]$ হয়, তবে $n$ ও $m$ এর মান হবে-",
          "options": [
            "2/3, 1/3",
            "2, 3",
            "4/5, -1/5",
            "1/5, 3/5"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ভার্নিয়ার স্কেল, স্ক্রু-গজ, স্পেরোমিটার",
            "whyThisValue": "$A=B^nC^m$, $(LT)= (L^2T^{-1})^n.(LT^2)^m$",
            "steps": [
              "$L$ এর সহগ সমীকৃত করে, $1=2n+m \\dots (i)$",
              "$T$ এর সহগ সমীকৃত করে, $1=2m-n \\dots (ii)$",
              "$(i)$ ও $(ii)$ সমাধান করে, $n=\\frac{1}{5};\\ m=\\frac{3}{5}$"
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t3:q7",
          "sourceTag": "DU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ভার্নিয়ার স্কেল, স্ক্রু-গজ, স্পেরোমিটার"
        },
        {
          "typeId": 10103,
          "prompt": "একটি স্লাইড ক্যালিপার্সের প্রধান স্কেলের এক ভাগের ন্যূনতম মান 1mm এবং এর 99 ভাগ ভার্নিয়ার স্কেলের 100 ভাগের সমান। স্লাইড ক্যালিপার্সটির ভার্নিয়ার ধ্রুবক কত?",
          "options": [
            "0.001mm",
            "0.01mm",
            "0.1mm",
            "1.0mm"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ভার্নিয়ার স্কেল, স্ক্রু-গজ, স্পেরোমিটার",
            "whyThisValue": "ভার্নিয়ার ধ্রুবক $= \\frac{1}{100} \\mathrm{~mm}=0.01 \\mathrm{~mm}$",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t3:q8",
          "sourceTag": "RU C 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ভার্নিয়ার স্কেল, স্ক্রু-গজ, স্পেরোমিটার"
        },
        {
          "typeId": 10103,
          "prompt": "10 m দৈর্ঘ্য পরিমাপে ত্রুটির পরিমাণ 10cm হলে ত্রুটির হার কত?",
          "options": [
            "0.01%",
            "0.1%",
            "1%",
            "10%"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ভার্নিয়ার স্কেল, স্ক্রু-গজ, স্পেরোমিটার",
            "whyThisValue": "প্রথমে 10 সেন্টিমিটারকে মিটারে রূপান্তর করি যা হলো 0.1 মিটার। এরপর, ত্রুটির হার নির্ণয় করি যা হলো ত্রুটির পরিমাণ বিভাজিত প্রকৃত মান গুণিত 100 শতাংশ। এখানে ত্রুটির পরিমাণ 0.1 মিটার এবং প্রকৃত মান 10 মিটার। তাই ত্রুটির হার হলো $(0.1/10) \\times 100\\% = 1\\%$।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t3:q9",
          "sourceTag": "JU A 16-17 SET 3, প্রামাণিক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "ভার্নিয়ার স্কেল, স্ক্রু-গজ, স্পেরোমিটার"
        }
      ]
    },
    {
      "typeNumber": 0,
      "typeKey": "p1-ch01-measurement:textra",
      "title": "বিবিধ ও অতিরিক্ত প্রশ্ন",
      "questions": [
        {
          "typeId": 10199,
          "prompt": "(মূল তালিকার ৫ নম্বর) একটি গোলীয় তলের ব্যাসার্ধ ক্ষেত্রফলের সাহায্যে পরিমাপ করা যায় কোনটি দ্বারা?",
          "options": [
            "স্লাইড ক্যালিপার্স",
            "স্ক্রু-গেজ",
            "স্ফোরোমিটার",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিবিধ ও অতিরিক্ত প্রশ্ন",
            "whyThisValue": "কোনো গোলীয় পৃষ্ঠের বক্রতার ব্যাসার্ধের নির্ভুল পরিমাপের জন্য স্ফেরোমিটার ব্যবহার করা হয়। এ যন্ত্রের সাহায্যে গোলীয় তলের বক্রতার ব্যাসার্ধ মাপা যায় বলে এর নাম স্ফেরোমিটার।",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t0:q1",
          "formulaIndex": 0,
          "formulaLabel": "বিবিধ ও অতিরিক্ত প্রশ্ন"
        },
        {
          "typeId": 10199,
          "prompt": "(মূল তালিকার ৪৭ নম্বর) 1 ফেমটো মিটার=কত মিটার?",
          "options": [
            "$10^{-10}\\text{ m}$",
            "$10^{-15}\\text{ m}$",
            "$10^{-13}\\text{ m}$",
            "$10^{-20}\\text{ m}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিবিধ ও অতিরিক্ত প্রশ্ন",
            "whyThisValue": "1 ফেমটো মিটার=$10^{-15}$ মিটার",
            "steps": []
          },
          "signature": "fullmd:p1-ch01-measurement:t0:q2",
          "sourceTag": "BUP FST 19 20",
          "formulaIndex": 0,
          "formulaLabel": "বিবিধ ও অতিরিক্ত প্রশ্ন"
        },
        {
          "typeId": 10199,
          "prompt": "(মূল তালিকার ৫৭ নম্বর) এক শিক্ষার্থী একটি তারের ব্যাসার্ধ নির্ণয়ের জন্য 0.01 mm লঘিষ্ঠ গণনের একটি স্ক্রু গজ ব্যবহার করল। তার প্রাপ্ত ফলাফলের সঠিক মান কোনটি?",
          "options": [
            "14 mm",
            "14.1 mm",
            "14.02 mm",
            "14.021 mm"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিবিধ ও অতিরিক্ত প্রশ্ন",
            "whyThisValue": "স্ক্রু গজের লঘিষ্ঠ গণন 0.01 mm হলে এটি দিয়ে মিলিমিটারের দশমিকের পর দুই ঘর পর্যন্ত (0.01 mm পর্যন্ত) সঠিকভাবে মাপা যায়।",
            "steps": [
              "তাই পাঠ লিখতে হবে দশমিকের পর ঠিক দুই অঙ্ক পর্যন্ত: 14.02 mm। 14 mm বা 14.1 mm-এ যন্ত্রের পূর্ণ সূক্ষ্মতা প্রকাশ পায় না, আর 14.021 mm-এর শেষ অঙ্ক এই যন্ত্র দিয়ে মাপা সম্ভব নয়।",
              "সঠিক উত্তর: (গ) 14.02 mm"
            ]
          },
          "signature": "fullmd:p1-ch01-measurement:t0:q3",
          "sourceTag": "RU C 21-22 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "বিবিধ ও অতিরিক্ত প্রশ্ন"
        }
      ]
    }
  ]
};
