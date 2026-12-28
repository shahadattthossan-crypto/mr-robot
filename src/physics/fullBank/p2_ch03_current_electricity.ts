import type { FullBankChapterData } from "./types";

export const FULL_BANK_P2_CH03_CURRENT_ELECTRICITY: FullBankChapterData = {
  "subject": "physics",
  "paper": 2,
  "chapterNumber": 3,
  "chapterId": "p2-ch03-current-electricity",
  "chapterNameBn": "চল তড়িৎ",
  "sourceKind": "full-md",
  "totalMcqCount": 234,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "p2-ch03-current-electricity:t1",
      "title": "ইলেক্ট্রনের তাড়নবেগ ও প্রবাহ ঘনত্ব",
      "questions": [
        {
          "typeId": 20301,
          "prompt": "কোনো পরিবাহীর মধ্য দিয়ে 20 টি ইলেকট্রন কত সময়ের জন্য প্রবাহিত হলে 2 mA মিলিম্পিয়ার তড়িৎ প্রবাহ পাওয়া যাবে?",
          "options": [
            "$1.6 \\times 10^{-15} \\text{s}$",
            "$2.1 \\times 10^{-15} \\text{s}$",
            "$9 \\times 10^{-15} \\text{s}$",
            "$4.5 \\times 10^{-15} \\text{s}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ইলেক্ট্রনের তাড়নবেগ ও প্রবাহ ঘনত্ব",
            "whyThisValue": "$I = \\frac{Q}{t} \\Rightarrow t = \\frac{Q}{I} = \\frac{20 \\times 1.6 \\times 10^{-19}}{2 \\times 10^{-3}} = 1.6 \\times 10^{-15} \\text{ s}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t1:q1",
          "sourceTag": "JU A 24-25 [Set : 4",
          "formulaIndex": 0,
          "formulaLabel": "ইলেক্ট্রনের তাড়নবেগ ও প্রবাহ ঘনত্ব"
        },
        {
          "typeId": 20301,
          "prompt": "একটি তামার তারে মুক্ত ইলেক্ট্রনের ঘনত্ব 3 × 1019 m-3 এবং প্রবাহ ঘনত্ব 1.65 × 106 Am-²। তারটিতে ইলেক্ট্রনের তাড়নবেগ কত?",
          "options": [
            "$3.43 \\mathrm{~ms}^{-1}$",
            "$8.8 \\times 10^{-6} \\mathrm{~ms}^{-1}$",
            "$437 \\times 10^{-5} \\mathrm{~ms}^{-1}$",
            "$3.437 \\times 10^{5} \\mathrm{~ms}^{-1}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ইলেক্ট্রনের তাড়নবেগ ও প্রবাহ ঘনত্ব",
            "whyThisValue": "প্রদত্ত তথ্য:",
            "steps": [
              "◦ মুক্ত ইলেকট্রনের ঘনত্ব $(n) = 3 \\times 10^{19} \\text{ m}^{-3}$",
              "◦ প্রবাহ ঘনত্ব $(J) = 1.65 \\times 10^6 \\text{ A m}^{-2}$",
              "◦ ইলেকট্রনের চার্জ $(e) = 1.6 \\times 10^{-19} \\text{ C}$ সূত্র: আমরা জানি, প্রবাহ ঘনত্ব $(J)$ এবং তাড়নবেগ $(v_d)$-এর মধ্যকার সম্পর্ক হলো: $J = nev_d$ সুতরাং, তাড়নবেগ $(v_d)$-এর জন্য সূত্রটি দাঁড়ায়: $v_d = \\frac{J}{ne}$ মান বসিয়ে পাই: $v_d = \\frac{1.65 \\times 10^6}{(3 \\times 10^{19}) \\times (1.6 \\times 10^{-19})}$ $v_d = \\frac{1.65 \\times 10^6}{4.8}$ উত্তর: তারটিতে ইলেকট্রনের তাড়নবেগ $3.4375 \\times 10^5 \\text{ m s}^{-1}$ (বা $3.44 \\times 10^5 \\text{ m s}^{-1}$)।"
            ]
          },
          "signature": "fullmd:p2-ch03-current-electricity:t1:q2",
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "formulaIndex": 0,
          "formulaLabel": "ইলেক্ট্রনের তাড়নবেগ ও প্রবাহ ঘনত্ব"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "p2-ch03-current-electricity:t2",
      "title": "রোধ",
      "questions": [
        {
          "typeId": 20302,
          "prompt": "রোধের ব্যান্ডে যদি লাল, লাল, বাদামী রং থাকে তাহলে এর মান কত হবে?",
          "options": [
            "240 Ω",
            "470 Ω",
            "220 Ω",
            "450Ω"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "রোধের প্রথম ব্যান্ডটি হলো লাল, যা ২ নির্দেশ করে। দ্বিতীয় ব্যান্ডটিও লাল, যা ২ নির্দেশ করে। তৃতীয় ব্যান্ডটি হলো বাদামী, যা গুণক (multiplier) $10^1$ নির্দেশ করে। সুতরাং, রোধের মান হবে: $R = (2 \\times 10 + 2) \\times 10^1 \\Omega$ $R = 22 \\times 10 \\Omega$ $R = 220 \\Omega$ অতএব, রোধের মান হলো $220 \\Omega$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q1",
          "sourceTag": "JnU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি $3 \\Omega$ রোধের তারকে সমবাহু ত্রিভুজের আকারে বাঁকানো হলো। একটি বাহুর দুই প্রান্তের রোধের মান -",
          "options": [
            "$1 \\Omega$",
            "$2 \\Omega$",
            "$3/2 \\Omega$",
            "$2/3 \\Omega$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "একটি $3 \\Omega$ রোধের তারকে সমবাহু ত্রিভুজের আকারে বাঁকানো হলে, প্রতিটি বাহুর রোধ হবে $\\frac{3 \\Omega}{3} = 1 \\Omega$। ধরা যাক, আমরা ত্রিভুজের একটি বাহুর (যেমন $AB$) দুই প্রান্তের মধ্যে তুল্য রোধ নির্ণয় করব। তাহলে, বাকি দুটি বাহু ($BC$ এবং $CA$) পরস্পর শ্রেণি সমবায়ে থাকবে এবং তাদের সম্মিলিত রোধ হবে $1 \\Omega + 1 \\Omega = 2 \\Omega$। এখন, এই $2 \\Omega$ রোধ এবং যে বাহুটির দুই প্রান্তের মধ্যে রোধ নির্ণয় করা হচ্ছে ($AB$, যার রোধ $1 \\Omega$), তারা পরস্পর সমান্তরাল সমবায়ে থাকবে। সমান্তরাল সমবায়ের তুল্য রোধের সূত্র ব্যবহার করে পাই: $\\frac{1}{R_{eq}} = \\frac{1}{R_{AB}} + \\frac{1}{R_{BC+CA}}$ এখানে, $R_{AB} = 1 \\Omega$ এবং $R_{BC+CA} = 2 \\Omega$। সুতরাং, $\\frac{1}{R_{eq}} = \\frac{1}{1 \\Omega} + \\frac{1}{2 \\Omega}$ $\\frac{1}{R_{eq}} = \\frac{2}{2 \\Omega} + \\frac{1}{2 \\Omega}$ $\\frac{1}{R_{eq}} = \\frac{2+1}{2 \\Omega}$ $\\frac{1}{R_{eq}} = \\frac{3}{2 \\Omega}$ $R_{eq} = \\frac{2}{3} \\Omega$ সুতরাং, একটি বাহুর দুই প্রান্তের রোধের মান হবে $\\frac{2}{3} \\Omega$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q2",
          "sourceTag": "GST A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "6 mg/cc ঘনত্বের 12 g পদার্থকে 10 m লম্বা তার বানানো হল। পদার্থের আপেক্ষিক রোধ $2 \\times 10^{-8} , \\Omega$-m হলে তারটির রোধ কত?",
          "options": [
            "$100 , \\Omega$",
            "$20 , \\Omega$",
            "$10 , \\Omega$",
            "$10^{-3} , \\Omega$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "প্রদত্ত তথ্য অনুযায়ী, পদার্থের ঘনত্ব $\\rho_{mass} = 6 \\text{ mg/cc} = 6 \\times 10^{-3} \\text{ g/cc} = 6 \\times 10^{-3} \\times 10^3 \\text{ kg/m}^3 = 6 \\text{ kg/m}^3$। পদার্থের ভর $m = 12 \\text{ g} = 0.012 \\text{ kg}$। তারের দৈর্ঘ্য $L = 10 \\text{ m}$। পদার্থের আপেক্ষিক রোধ $R_{spec} = 2 \\times 10^{-8} , \\Omega\\text{-m}$। এখন, তারটির আয়তন $V = \\frac{m}{\\rho_{mass}} = \\frac{0.012 \\text{ kg}}{6 \\text{ kg/m}^3} = 0.002 \\text{ m}^3$। তারের প্রস্থচ্ছেদের ক্ষেত্রফল $A = \\frac{V}{L} = \\frac{0.002 \\text{ m}^3}{10 \\text{ m}} = 0.0002 \\text{ m}^2$। সুতরাং, তারটির রোধ $R = R_{spec} \\frac{L}{A}$। মান বসিয়ে পাই, $R = (2 \\times 10^{-8} , \\Omega\\text{-m}) \\times \\frac{10 \\text{ m}}{0.0002 \\text{ m}^2}$ $R = 2 \\times 10^{-8} \\times \\frac{10}{2 \\times 10^{-4}}$ $R = 2 \\times 10^{-8} \\times 5 \\times 10^4$ $R = 10 \\times 10^{-4}$ $R = 10^{-3} , \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q3",
          "sourceTag": "KhU B 25-26",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "$5\\ \\Omega$, $10\\ \\Omega$ এবং $15\\ \\Omega$ এর তিনটি রোধ সমান্তরাল সমবায়ে সাজানো আছে। তুল্যরোধ কত?",
          "options": [
            "$30\\ \\Omega$",
            "$2.72\\ \\Omega$",
            "$27.2\\ \\Omega$",
            "$3.27\\ \\Omega$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "প্রদত্ত মানসমূহ: $R_1=5,\\Omega$, $R_2=10,\\Omega$, $R_3=15,\\Omega$ সমান্তরাল সমবায়ের তুল্যরোধ $R_{\\mathrm{eq}}=?$ সূত্র: $\\frac{1}{R_{\\mathrm{eq}}}=\\frac{1}{R_1}+\\frac{1}{R_2}+\\frac{1}{R_3} =\\frac{1}{5}+\\frac{1}{10}+\\frac{1}{15}$ সমাধান: $\\frac{1}{R_{\\mathrm{eq}}} =\\frac{6}{30}+\\frac{3}{30}+\\frac{2}{30} =\\frac{11}{30}$ $R_{\\mathrm{eq}}=\\frac{30}{11},\\Omega =2.7272\\ldots,\\Omega \\approx 2.72,\\Omega$ সঠিক উত্তর: (B) $2.72,\\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q4",
          "sourceTag": "BUP 25-26 (FST)",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "$95\\ \\Omega$ রোধের একটি গ্যালভানোমিটার এর সাথে $5\\ \\Omega$ রোধের একটি শান্ট যুক্ত করলে মূল প্রবাহের শতকরা কত অংশ গ্যালভানোমিটার এর মধ্য দিয়ে যাবে?",
          "options": [
            "20%",
            "15%",
            "5%",
            "95%"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "প্রদত্ত মানসমূহ: গ্যালভানোমিটারের রোধ, $R_g = 95\\ \\Omega$ শান্টের রোধ, $R_s = 5\\ \\Omega$ মূল প্রবাহের শতকরা অংশ, $\\frac{I_g}{I}\\times 100\\%$ ? সূত্র: সমান্তরাল সংযোগে গ্যালভানোমিটারের মধ্য দিয়ে প্রবাহিত প্রবাহের অনুপাত, $\\frac{I_g}{I}=\\frac{R_s}{R_g+R_s}$ সূত্রে মান বসিয়ে, $\\frac{I_g}{I}=\\frac{5}{95+5}$ সমাধান: $\\frac{I_g}{I}=\\frac{5}{100}$ $\\frac{I_g}{I}=0.05$ অতএব, শতকরা অংশ $0.05\\times 100\\%=5\\%$ সঠিক উত্তর: (গ) $5\\%$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q5",
          "sourceTag": "BUP 25-26 (FST)",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "60W - 220V এবং 60W -110V লেখা বাল্ব দুটির রোধের অনুপাত কত?",
          "options": [
            "1:3",
            "2:1",
            "1:4",
            "4:1"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "প্রথম বাল্বের রেটিং হলো $P_1 = 60 \\text{ W}$ এবং $V_1 = 220 \\text{ V}$। দ্বিতীয় বাল্বের রেটিং হলো $P_2 = 60 \\text{ W}$ এবং $V_2 = 110 \\text{ V}$। আমরা জানি, ক্ষমতা, $P = \\frac{V^2}{R}$। সুতরাং, রোধ, $R = \\frac{V^2}{P}$। প্রথম বাল্বের রোধ হলো: $R_1 = \\frac{V_1^2}{P_1} = \\frac{(220 \\text{ V})^2}{60 \\text{ W}}$ দ্বিতীয় বাল্বের রোধ হলো: $R_2 = \\frac{V_2^2}{P_2} = \\frac{(110 \\text{ V})^2}{60 \\text{ W}}$ এখন আমরা রোধের অনুপাত বের করব: $\\frac{R_1}{R_2} = \\frac{\\frac{(220 \\text{ V})^2}{60 \\text{ W}}}{\\frac{(110 \\text{ V})^2}{60 \\text{ W}}}$ $\\frac{R_1}{R_2} = \\frac{(220 \\text{ V})^2}{(110 \\text{ V})^2}$ $\\frac{R_1}{R_2} = \\left(\\frac{220}{110}\\right)^2$ $\\frac{R_1}{R_2} = (2)^2$ $\\frac{R_1}{R_2} = 4$ সুতরাং, $R_1 : R_2 = 4 : 1$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q6",
          "sourceTag": "KhU Unit-A 2025-26",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি বৈদ্যুতিক বাল্বকে \"40 W-200 V\" এভাবে চিহ্নিত করা আছে। বাল্বটির রোধ কত?",
          "options": [
            "1000 Ω",
            "500 Ω",
            "0 Ω",
            "100 Ω"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "P=V^2 / R",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q7",
          "sourceTag": "KhU B Unit 24-25",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একজন শিক্ষার্থীকে দুটি ভিন্ন রোধ $R_1$ এবং $R_2$ দেওয়া হলো। এগুলোকে বিভিন্নভাবে সংযোগ করে সে $3 \\Omega$, $4 \\Omega$, $12 \\Omega$, এবং $16 \\Omega$ রোধ তৈরী করতে পারে। $R_1$ এবং $R_2$ এর মান কত? (A student is given two different resistors $R_1$ and $R_2$. By using these resistors in different connections, he can obtain $3 \\Omega$, $4 \\Omega$, $12 \\Omega$, and $16 \\Omega$ resistances. What are the values of $R_1$ and $R_2$?",
          "options": [
            "$3 \\Omega$, $4 \\Omega$",
            "$2 \\Omega$, $12 \\Omega$",
            "$3 \\Omega$, $16 \\Omega$",
            "$4 \\Omega$, $12 \\Omega$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "সঠিক উত্তর: (ঘ) $4,\\Omega$, $12,\\Omega$ যুক্তি: দুটি রোধ দিয়ে চার রকম রোধ পাওয়া যায়: $R_1$ একা, $R_2$ একা, শ্রেণি সমবায় $R_s=R_1+R_2$ (সর্বোচ্চ) এবং সমান্তরাল সমবায় $R_p=\\frac{R_1R_2}{R_1+R_2}$ (সর্বনিম্ন)। সুতরাং $R_s=16,\\Omega$, $R_p=3,\\Omega$ এবং বাকি দুটি মান $4,\\Omega$ ও $12,\\Omega$ হলো রোধ দুটির নিজস্ব মান। যাচাই: শ্রেণি সমবায়ে, $R_s=4+12=16,\\Omega$ সমান্তরাল সমবায়ে, $R_p=\\frac{4\\times12}{4+12}=\\frac{48}{16}=3,\\Omega$ বীজগাণিতিকভাবে: $R_1+R_2=16$ এবং $\\frac{R_1R_2}{16}=3\\Rightarrow R_1R_2=48$। অতএব $R_1, R_2$ হলো $x^2-16x+48=0$ সমীকরণের মূল, অর্থাৎ $(x-4)(x-12)=0\\Rightarrow x=4,\\ 12$। সুতরাং রোধ দুটি $4,\\Omega$ ও $12,\\Omega$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q8",
          "sourceTag": "DU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "What is the frequency of your home direction electric supply line?",
          "options": [
            "50",
            "60",
            "110",
            "220"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "The frequency of alternating voltage supplied is 50 Hz",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q9",
          "sourceTag": "FET 22-23",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি তারের রোধ $2\\Omega$, দৈর্ঘ্য $2\\text{ m}$, ক্ষেত্রফল $1 \\times 10^{-2}\\text{m}^2$ হলে তারের আপেক্ষিক রোধ কত?",
          "options": [
            "$1 \\times 10^{-2}\\ \\Omega\\text{m}$",
            "$4 \\times 10^{-2}\\ \\Omega\\text{m}$",
            "$4 \\times 10^{-3}\\ \\Omega\\text{m}$",
            "$1 \\times 10^{-3}\\ \\Omega\\text{m}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "প্রদত্ত মানসমূহ: তারের রোধ, $R = 2\\ \\Omega$ তারের দৈর্ঘ্য, $L = 2\\ \\text{m}$ প্রস্থচ্ছেদের ক্ষেত্রফল, $A = 1 \\times 10^{-2}\\ \\text{m}^2$ আপেক্ষিক রোধ, $\\rho = ?$ সূত্র: $R = \\frac{\\rho L}{A}$ $\\rho = \\frac{RA}{L}$ সমাধান: $\\rho = \\frac{(2\\ \\Omega)(1 \\times 10^{-2}\\ \\text{m}^2)}{2\\ \\text{m}}$ $\\rho = \\frac{2 \\times 10^{-2}}{2}\\ \\Omega\\text{m}$ $\\rho = 1 \\times 10^{-2}\\ \\Omega\\text{m}$ সঠিক উত্তর: (A) $1 \\times 10^{-2}\\ \\Omega\\text{m}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q10",
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "$9 \\Omega$ রোধের একটি তারের আয়তন অপরিবর্তিত রেখে তিনগুণ লম্বা করা হলো। এই অবস্থায় তারটির রোধ কত হবে?",
          "options": [
            "$25 \\Omega$",
            "$55 \\Omega$",
            "$81 \\Omega$",
            "$89 \\Omega$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "যখন কোনো তারের উপাদানের আয়তন অপরিবর্তিত থাকে, তখন তারের দৈর্ঘ্য ও রোধের সম্পর্কটি নিচের মতো হয়: $R \\propto L^2$ এখানে, $R$ = তারের রোধ $L$ = তারের দৈর্ঘ্য ধরি, তারটির আদি রোধ $R_1 = 9\\Omega$ এবং আদি দৈর্ঘ্য $L_1 = L$। প্রশ্নমতে, দৈর্ঘ্য পরিবর্তন করে করা হয়েছে $L_2 = 3L$। আমরা জানি, $\\frac{R_2}{R_1} = \\left(\\frac{L_2}{L_1}\\right)^2$ এখন মানগুলো বসিয়ে পাই: $\\frac{R_2}{9} = \\left(\\frac{3L}{L}\\right)^2$ $\\frac{R_2}{9} = 3^2$ $\\frac{R_2}{9} = 9$ $R_2 = 9 \\times 9$ $R_2 = 81\\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q11",
          "sourceTag": "JU A 24-25 SET-2",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "নিম্নের কোনটির উপর পরিবাহকের রোধ নির্ভর করে না?",
          "options": [
            "পরিবাহকের দৈর্ঘ্য",
            "পরিবাহকের প্রস্থচ্ছেদের ক্ষেত্রফল",
            "পরিবাহকের আয়তন",
            "পরিবাহকের তাপমাত্রা"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "পরিবাহীর যে ধর্মের জন্য এর মধ্য দিয়ে তড়িৎপ্রবাহ বাধাগ্রস্ত হয় তাকে রোধ বলে। রোধ চারটি বিষয়ের উপর নির্ভর নির্ভর করে। যথা: (a) তারের দৈর্ঘ্য (L) (b) প্রস্থচ্ছেদের ক্ষেত্রফল (A) (c) তাপমাত্রা (d) তারের উপাদান",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q12",
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "বস্তুর আপেক্ষিক রোধ কোন বিষয়ের উপর নির্ভর করে?",
          "options": [
            "দৈর্ঘ্য",
            "প্রস্থচ্ছেদের ক্ষেত্রফল",
            "তাপমাত্রা",
            "তড়িৎ প্রবাহ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "কোনো পরিবাহীর আপেক্ষিক রোধ বা রোধাঙ্ক এর উপাদান এবং তাপমাত্রার ওপর নির্ভর করে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q13",
          "sourceTag": "GST A 22-23",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "কোনটি ওহমিক উপাদান নয়?",
          "options": [
            "তামার তার",
            "রোধক",
            "ধারক",
            "অ্যালুমিনিয়ামের তার"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "ধারক ওহমের সূত্র মানে না, তাই এটি ওহমিক উপাদান নয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q14",
          "sourceTag": "GST A 22-23",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "যদি কোনো পরিবাহীর দৈর্ঘ্য ও ব্যাস তিনগুণ হয় তাহলে রোধ হবে-",
          "options": [
            "একই",
            "দ্বিগুণ",
            "এক-তৃতীয়াংশ",
            "অর্ধেক"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "$\\frac{R_2}{R_1} = \\frac{\\rho L_2}{\\pi r_2^2} \\times \\frac{\\pi r_1^2}{\\rho L_1} = \\frac{3L_1}{9r_1^2} \\times \\frac{r_1^2}{L_1} = \\frac{1}{3} \\Rightarrow R_2 = \\frac{1}{3} R_1$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q15",
          "sourceTag": "JU A 24-25 [Set : 4",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "নয়টি বেলনাকৃতির তার, যাদের প্রতিটির ব্যাস d ও দৈর্ঘ্য L, একত্রে শ্রেণি সজ্জায় সংযুক্ত আছে। সজ্জাটির রোধ যদি একটি L দৈর্ঘ্যের বেলনাকৃতির তারের রোধের সমান হয়, তবে তারটির ব্যাস কত?",
          "options": [
            "$3 d$",
            "$9 d$",
            "$\\frac{d}{3}$",
            "$\\frac{d}{9}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "প্রশ্নমতে, $Rs = R \\implies R_1 + R_2 + \\ldots + R_9 = R \\implies 9 R_1 = R \\implies 9 \\frac{\\rho L}{A} = \\frac{\\rho L}{A'} \\implies 9 \\times \\frac{1}{4} \\pi d^2 = \\frac{11}{4} \\pi d'^2 \\implies 9 d^2 = d'^2 \\implies d'^2 = \\frac{d^2}{9} \\implies d' = \\frac{d}{3}$ ব্যাখ্যায় $A$ হরে থাকার বদলে লবে এবং $\\frac{1}{4}$-এর বদলে $\\frac{11}{4}$ মুদ্রিত হয়েছে। সঠিক সমীকরণ: $9\\frac{\\rho L}{\\frac{1}{4}\\pi d^2} = \\frac{\\rho L}{\\frac{1}{4}\\pi d'^2} \\Rightarrow \\frac{9}{d^2} = \\frac{1}{d'^2} \\Rightarrow d' = \\frac{d}{3}$ (উত্তর সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q16",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "6 ohm রোধের একটি তারকে টেনে ৩ গুণ লম্বা করা হলে, তারটির বর্তমান রোধ কত?",
          "options": [
            "50 ohm",
            "18 ohm",
            "54 ohm",
            "36 ohm"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "এখানে, R=6Ω n=3(তারকে যত গুন লম্বা করা হবে) ∴বর্তমান রোধ,R'=n²×R =3²× 6 =54Ω",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q17",
          "sourceTag": "BUTEX 12-13",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "$2 \\Omega$ রোধবিশিষ্ট একটি তারের দৈর্ঘ্য ও ব্যাস দ্বিগুণ করলে তারটির রোধ কত হবে?",
          "options": [
            "$0.5 \\Omega$",
            "$1 \\Omega$",
            "$2 \\Omega$",
            "$4 \\Omega$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "আমরা জানি, $\\mathrm{R}=\\frac{\\rho l}{\\mathrm{~A}}=\\rho \\frac{l}{\\pi \\mathrm{r}^{2}}=\\rho \\frac{4 l}{\\pi \\mathrm{~d}^{2}}$ $\\begin{array}{l} \\therefore \\frac{\\mathrm{R}{2}}{\\mathrm{R}{1}}=\\frac{l_{2}}{l_{1}} \\times \\frac{\\mathrm{d}{1}{ }^{2}}{\\mathrm{d}{2}{ }^{2}}=\\frac{2 l_{1}}{l_{1}} \\times \\frac{\\mathrm{d}{1}^{2}}{\\left(2 \\mathrm{~d}{1}\\right)^{2}} \\Rightarrow \\mathrm{R}{2}=\\frac{1}{2} \\mathrm{R}{1} \\ \\therefore \\mathrm{R}_{2}=\\frac{1}{2} \\times 2=1 \\Omega \\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q18",
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "কোন রোধের চতুর্থ পট্টি সোনালী- এর মান কত?",
          "options": [
            "20%",
            "10%",
            "5%",
            "0%"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "কোন রোধের চতুর্থ পট্টি সোনালী হলে তার মান 5%। রোধের মান $=$ ($FS \\times 10^T$) $\\pm D\\%$ B B ROY GOOD BOY VERY GOOD WORKER 0 1 2 3 4 5 6 7 8 9 কালো (0, $10^0$), বাদামি (1, $10^1$), লাল (2, $10^2$, $\\pm 2\\%$), কমলা (3, $10^3$), হলুদ (4, $10^4$), সবুজ (5, $10^5$), নীল (6, $10^6$), বেগুনী (7, $10^7$), ধূসর (8, $10^8$), সাদা (9, $10^9$), সোনালী ($10^{-1}$, $\\pm 5\\%$), রূপালী ($10^{-2}$, $\\pm 10\\%$) সুতরাং, চতুর্থ পট্টি সোনালী এর মান 5%",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q19",
          "sourceTag": "JnU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একক রোধের কোনো পরিবাহীর তাপমাত্রা প্রতি একক বৃদ্ধিতে রোধের যে বৃদ্ধি ঘটে তাকে বলে—",
          "options": [
            "অতিপরিবাহিতা",
            "যান্ত্রিক সমতা",
            "রোধের উষ্ণতা সহগ",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "প্রতি ডিগ্রি সেলসিয়াস তাপমাত্রা বৃদ্ধির জন্য 0°C তাপমাত্রায় একক রোধ সম্পন্ন কোন পরিবাহীর রোধের যে পরিবর্তন হয় তাকে উক্ত পরিবাহীর উপাদানের রোধের তাপমাত্রা সহগ বা উষ্ণতা সহগ বলে। রোধের উষ্ণতা সহগের একক (°C)¯¹ বা K⁻ ¹।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q20",
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি কোষের তড়িৎচালক বল 2 V। এতে যখন 5 A তড়িৎ প্রবাহিত হয় এর বিভব পার্থক্য 1.8 V হয়। কোষের অভ্যন্তরীণ রোধ কত?",
          "options": [
            "$0.1 \\Omega$",
            "$0.01 \\Omega$",
            "$0.04\\Omega$",
            "$0.4 \\Omega$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "$\\text{Ir} = \\text{E} - \\text{V} \\Rightarrow \\text{r} = \\frac{\\text{E} - \\text{V}}{\\text{I}} = \\frac{2 - 1.8}{5} = 0.04 , \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q21",
          "sourceTag": "JU A 24-25 [Set : 6",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি তারের রোধ $12\\ \\Omega$। এটিকে সমান দুইভাগে কেটে সমান্তরালে যুক্ত করা হলে রোধ কত হবে?",
          "options": [
            "3 $\\Omega$",
            "6 $\\Omega$",
            "12 $\\Omega$",
            "24 $\\Omega$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "তারকে সমান দুইখণ্ডে কাটলে প্রতিখণ্ডের রোধ হবে $6 \\Omega$ । $\\therefore R_p = \\left( \\frac{1}{6} + \\frac{1}{6} \\right)^{-1} = 3 \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q22",
          "sourceTag": "JU A 24-25 [Set : 6",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি মোটর গাড়ির হেড লাইটের ফিলামেন্ট 5 A তড়িৎবাহ বহন করে। এর প্রান্তদ্বয়ের বিভব পার্থক্য 6 V হলে ফিলামেন্টের রোধ কত?",
          "options": [
            "$1 \\Omega$",
            "$1.2 \\Omega$",
            "$2.5 \\Omega$",
            "$4 \\Omega$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "R = $\\frac{V}{I}$ $\\implies$ R = $\\frac{6}{5}$ = $1.2 \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q23",
          "sourceTag": "JU A 24-25 SET-10",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "আপেক্ষিক রোধের একক কোনটি?",
          "options": [
            "$\\Omega$",
            "$\\Omega - m$",
            "Coulomb",
            "A"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "$\\Omega$ রোধের একক, Coulomb- বৈদ্যুতিক চার্জের একক, A - বিদ্যুৎ প্রবাহের একক। $\\begin{aligned} \\rho & =\\frac{R A}{L} \\\\ & =\\frac{\\Omega \\cdot m^{2}}{m} \\\\ & =\\Omega - m\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q24",
          "sourceTag": "JGCC 24, JB 19, JB 15",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "$6 \\Omega$ রোধের একটি তারকে টেনে 3 গুণ লম্বা করা হলে, বর্তমান রোধ কত?",
          "options": [
            "$18 \\Omega$",
            "$9 \\Omega$",
            "$54 \\Omega$",
            "$15 \\Omega$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "R রোধ বিশিষ্ট একটি তড়িৎ পরিবাহী তারের দৈর্ঘ্যকে টেনে এর আসল দৈর্ঘ্যের n গুণ লম্বা করা হলে নতুন রোধ Rn^2 তার সিলিন্ডার আকৃতির, যার দৈর্ঘ্য l ও ব্যাসার্ধ r হলে, v = $\\pi r^2 l \\Rightarrow r^2 \\propto \\frac{1}{l}$ আবার, রোধ $R \\propto \\frac{l}{r^2}$ $R_2 = R \\frac{n}{\\frac{1}{n}} = R n^2$ 6 × 3^2 = 54 $\\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q25",
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "5Ω বিশিষ্ট কোন তারকে টেনে তিনগুণ লম্বা করলে তারের রোধ কত হবে?",
          "options": [
            "25Ω",
            "15Ω",
            "50Ω",
            "45Ω"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "$R=n^{2} R_{1}=3^{2} \\times 5=45 \\Omega$ যেখানে, $\\mathrm{R}=$ নতুন রোধ $\\begin{array}{l} \\mathrm{n}=\\text{n-factor}=\\frac{\\mathrm{L}{2}}{\\mathrm{~L}{1}} \\ \\mathrm{R}_{1}=\\text{R} \\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q26",
          "sourceTag": "CU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি বৈদ্যুতিক বাল্বে 40 Watt – 200 V লেখা থাকলে বাল্বটির রোধ কত ?",
          "options": [
            "$1600 \\Omega$",
            "$1200 \\Omega$",
            "$1000 \\Omega$",
            "$800 \\Omega$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "$\\mathrm{R}=\\frac{\\mathrm{V}^{2}}{\\mathrm{P}}=\\frac{200^{2}}{40}=1000 \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q27",
          "sourceTag": "JU A 23-24 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "সমান রােধবিশিষ্ট দুটি তামার তারের দৈর্ঘ্য যথাক্রমে 1 m ও 16 m হলে, তার দুটির ব্যাসার্ধের অনুপাত হবে-",
          "options": [
            "1:4",
            "4:1",
            "1:16",
            "16:1"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "তামার তারের দৈর্ঘ্য $l_1$ ও $l_2$ হলে, $l_1$=1m ও $l_2$=16m ধরি, ব্যাসার্ধ, r আমরা জানি, $R=\\rho \\frac{L}{A}=\\rho \\frac{L}{\\pi(r)^{2}}$ এখানে, $R, \\rho, {L}, \\pi$ কে constant হিসেবে নিই। $\\begin{array}{c}\\therefore \\frac{L_{1}}{L_{2}}=\\left(\\frac{r_{1}}{r_{2}}\\right)^{2} \\\\ , \\frac{r_{1}}{r_{2}}=\\sqrt{\\frac{L_{1}}{L_{2}}} \\\\ \\text{or} \\frac{r_{1}}{r_{2}}=\\sqrt{\\frac{1}{16}} \\\\ \\text{or} \\frac{r_{1}}{r_{2}}=\\frac{1}{4} \\ \\therefore r_{1}: r_{2}=1: 4\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q28",
          "sourceTag": "RU C 20-21 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "'আপেক্ষিক রোধ' এর একক কি ?",
          "options": [
            "Ω",
            "m",
            "Ω·m",
            "m·Ω"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "আপেক্ষিক রোধের একক হল ওহম-মিটার (Ω·m)। এটি একটি উৎপাদিত একক। আপেক্ষিক রোধ : একক - $\\Omega \\mathrm{m}$ মাত্রা $\\mathrm{ML}^{3} \\mathrm{~T}^{-3} \\mathrm{I}^{-2}$ রোধ : একক- $\\Omega$ মাত্রা - $\\mathrm{ML}^{2} \\mathrm{~T}^{-3} \\mathrm{I}^{-2}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q29",
          "sourceTag": "CU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "27Ω রােধের একটি তারকে সমবাহু ত্রিভুজের আকারে বাঁকানাে হলাে। এর একটি বাহুর প্রান্তদ্বয়ের মধ্যবর্তী তুল্য রােধ কত?",
          "options": [
            "9 Ω",
            "6 Ω",
            "1.35 Ω",
            "18 Ω"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "প্রাথমিক বাহুর রোধ নির্ণয় তারটির মোট রোধ $R = 27\\Omega$। যেহেতু তারটিকে একটি সমবাহু ত্রিভুজের আকারে বাঁকানো হয়েছে, তাই প্রতিটি বাহুর রোধ সমান হবে। $R = \\frac{27\\Omega}{3} = 9\\Omega$ যেকোনো একটি বাহুর প্রান্তদ্বয়ের মধ্যবর্তী তুল্য রোধ নির্ণয় করতে হলে, ওই বাহুটি এবং বাকি দুটি বাহুর শ্রেণী সমবায়ের সমান্তরাল সমবায় বিবেচনা করতে হবে। বাকি দুটি বাহুর মোট রোধ হবে: $R = R + R = 9\\Omega + 9\\Omega = 18\\Omega$ এখন, $R$ এবং $R$ সমান্তরাল সমবায়ে যুক্ত আছে। তুল্য রোধ $R$ হলে: $\\frac{1}{R} = \\frac{1}{R} + \\frac{1}{R} = \\frac{1}{9\\Omega} + \\frac{1}{18\\Omega}$ $\\frac{1}{R} = \\frac{2+1}{18\\Omega} = \\frac{3}{18\\Omega} = \\frac{1}{6\\Omega}$ $R = 6\\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q30",
          "sourceTag": "RU C 20-21 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি 1.5 V ব্যাটারির সাথে সংযুক্ত থাকাকালীন 0.12 A বহনকারী একটি আলোক বাল্বের রোধ কত হবে?",
          "options": [
            "0.18 ohms",
            "1 ohms",
            "10 ohms",
            "12.5 ohms"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "$\\begin{array}{l}V=1.5 \\text{ volt } \\\\ I=0.12 \\mathrm{~A} \\ \\mathrm{R}=?\\end{array}$ $\\begin{array}{l} V=I R \\Rightarrow R=\\frac{V}{I}=\\frac{1.5}{0.12} \\\\ =\\frac{15}{12} \\times \\frac{100}{10}=\\frac{25}{2}=12.5 \\mathrm{~ohms}\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q31",
          "sourceTag": "JU A 22-23 SET-G",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি তামার তারের দৈর্ঘ্য 2m ও ব্যাস 5 mm । যদি তারটির দৈর্ঘ্য দ্বিগুণ ও ব্যাস অর্ধেক করা হয় তবে তারটির আপেক্ষিক রোধের কী পরিবর্তন হবে?",
          "options": [
            "আপেক্ষিক রোধ অর্ধেক হবে",
            "আপেক্ষিক রোধ একই থাকবে",
            "আপেক্ষিক রোধ দ্বিগুণ হবে",
            "আপেক্ষিক রোধ চারগুণ হবে"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "আপেক্ষিক রোধ তারের দৈর্ঘ্য ও প্রস্থের উপর নির্ভর করে না, শুধুমাত্র উপাদান ও তাপমাত্রার উপর নির্ভর করে ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q32",
          "sourceTag": "DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "যদি একটি রোধক সম্বলিত একটি সার্কিটের জন্য 9 V ব্যাটারি রয়েছে। 1.5 V ব্যাটারি দিয়ে ঐ 9 V ব্যাটারি প্রতিস্থাপন করা হলে বর্তমান প্রবাহ কি হবে?",
          "options": [
            "প্রবাহ বাড়বে",
            "প্রবাহ কমে যাবে",
            "প্রবাহ একই থাকবে",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "$\\mathrm{V}=\\mathrm{IR} \\Rightarrow \\mathrm{V} \\propto \\mathrm{I}$ বিভব বাড়লে প্রবাহ বাড়বে। বিভব কমলে একই রোধের ক্ষেত্রে প্রবাহ কমবে। তাই 1.5V ব্যাটারির ক্ষেত্রে প্রবাহ কমে যাবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q33",
          "sourceTag": "JU A 22-23 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "P, Q, R, S ও T বস্তু সমুহের রোধকত্ব যথাক্রমে 1.0×10-8 Ωm, 3.0×10-8 Ωm, 2.0×10-8 Ωm, 4.0×10-8 Ωm এবং 4.0×10-8 Ωm। এদের মধ্যে সবচেয়ে ভাল পরিবাহক কোনটি?",
          "options": [
            "Q",
            "P",
            "T",
            "S"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "রোধকত্বের মান যত কম হবে তত বেশি ভাল পরিবাহক হবে একটি বস্তু। এখানে, P এর রোধকত্ব সবচেয়ে কম তাই এটি সবচেয়ে ভাল পরিবাহক। অন্যদিকে, T এর রোধকত্ব সবচেয়ে বেশি তাই এটি সবচেয়ে খারাপ পরিবাহক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q34",
          "sourceTag": "CU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "4 Ω রোধের একটি তারকে টেনে দৈর্ঘ্যে দ্বিগুণ এবং প্রস্থচ্ছেদের ক্ষেত্রফল অর্ধেক করা হলে তারটির রোধ হবে-",
          "options": [
            "2 Ω",
            "4 Ω",
            "8 Ω",
            "16 Ω"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "দৈর্ঘ্য l, প্রস্থচ্ছেদ A হলে, রোধ $R \\propto \\frac{l}{A}$ দেয়া আছে, $\\frac{l_1}{l_2} = 2$ এবং $\\frac{A_1}{A_2} = \\frac{1}{2}$ এবং $R_1 = 4$ বা, $R_2 = R_1 \\frac{l_1}{l_2} \\frac{A_2}{A_1} = R_1 2\\times 2 = 4\\times 2^2 = 16$ ব্যাখ্যায় অনুপাতের সূচক উল্টে লেখা হয়েছে: সঠিক হবে $\\frac{l_2}{l_1} = 2$ এবং $\\frac{A_1}{A_2} = 2$, ফলে $R_2 = R_1\\frac{l_2}{l_1}\\frac{A_1}{A_2} = 4 \\times 2 \\times 2 = 16,\\Omega$ (উত্তর সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q35",
          "sourceTag": "JU A 20-21 SET A",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "কোনো পরিবাহীর দৈর্ঘ্য ও প্রস্থচ্ছেদের ক্ষেত্রফল একই থাকলে তাপমাত্রা বৃদ্ধির ফলে এর রোধ কী হবে?",
          "options": [
            "বৃদ্ধি পাবে",
            "হ্রাস পাবে",
            "একই থাকবে",
            "তাপমাত্রা বর্গের সাথে পরিবর্তিত হবে"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "কোন পরিবাহীর দৈর্ঘ্য ও প্রস্থচ্ছেদের ক্ষেত্রফল একই থাকলে তাপমাত্রা বৃদ্ধির ফলে এর রোধ বৃদ্ধি পাবে। তাপমাত্রা বৃদ্ধি পেলে পরিবাহীর প্রতিরোধিতা বৃদ্ধি পায়। কারণ, তাপমাত্রা বৃদ্ধি পেলে পরিবাহীর অণুগুলোর কম্পন বৃদ্ধি পায়। ফলে মুক্ত ইলেকট্রনগুলোর গতিশক্তি বৃদ্ধি পায় এবং এরা পরিবাহীর অণুগুলোর সাথে অধিক সংঘর্ষে লিপ্ত হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q36",
          "sourceTag": "CU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "আপেক্ষিক রোধের ব্যবহারিক একক কোনটি?",
          "options": [
            "ওহম",
            "ওহম -মিটার",
            "ওহম/মিটার",
            "মহো-মিটার"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "$\\begin{aligned} \\rho & =R \\frac{A}{L} \\\\ & =\\Omega \\times \\frac{m^{2}}{m} \\\\ & =\\Omega m .\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q37",
          "sourceTag": "CU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "সমান রােধ বিশিষ্ট দুইটি তামার তারের দৈর্ঘ্য যথাক্রমে 1m ও 9m। তার দুইটির ব্যাসার্ধের অনুপাত হবে-",
          "options": [
            "3 : 1",
            "1 : 3",
            "9 : 1",
            "1 : 9"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "এখানে রোধের সূত্র ব্যবহার করে আমরা সহজেই ব্যাসার্ধের অনুপাত বের করতে পারি। তার দুটি যেহেতু একই উপাদানের (তামা), তাই এদের আপেক্ষিক রোধ ($\\rho$) একই হবে। আমরা জানি, রোধ $R = \\rho \\frac{L}{A}$ যেহেতু তারের প্রস্থচ্ছেদের ক্ষেত্রফল $A = \\pi r^2$, তাই সূত্রটি দাঁড়ায়: $R = \\rho \\frac{L}{\\pi r^2}$ প্রশ্নমতে, দুইটির রোধ সমান ($R_1 = R_2$) এবং উপাদানও এক ($\\rho_1 = \\rho_2$)। সুতরাং, $\\frac{L_1}{r_1^2} = \\frac{L_2}{r_2^2}$ বা, $\\frac{r_1^2}{r_2^2} = \\frac{L_1}{L_2}$ বা, $\\frac{r_1}{r_2} = \\sqrt{\\frac{L_1}{L_2}}$ এখানে দেওয়া আছে: প্রথম তারের দৈর্ঘ্য, $L_1 = 1$ m দ্বিতীয় তারের দৈর্ঘ্য, $L_2 = 9$ m মান বসিয়ে পাই: $\\frac{r_1}{r_2} = \\sqrt{\\frac{1}{9}}$ $\\frac{r_1}{r_2} = \\frac{1}{3}$ অর্থাৎ, তার দুইটির ব্যাসার্ধের অনুপাত হবে ১:৩।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q38",
          "sourceTag": "ইসহাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি নলাকার তামার তারের রোধ R। আয়তন সমান রেখে তারটির দৈর্ঘ্য দ্বিগুণ করা হলে পরিবর্তিত রোধ কত?",
          "options": [
            "2R",
            "4R",
            "8R",
            "R/2"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "ধরি, আদি আয়তন, $V$ বর্তমান আয়তন, $V'$ প্রশ্নমতে, $V = V'$ বা, $AL = A'L'$ বা, $AL = A' \\times 2L$ $[L' = 2L]$ বা, $\\frac{A}{A'} = 2$ $\\therefore A' = \\frac{A}{2}$ আবার, নতুন রোধ, $R'$ আদি রোধ, $R$ $\\therefore R = \\rho \\frac{L}{A}$ এখন, $R' = \\rho \\frac{L'}{A'}$ $= \\rho \\frac{2L}{\\frac{A}{2}}$ $= \\rho \\frac{4L}{A}$ $= 4\\rho \\frac{L}{A}$ $= 4R$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q39",
          "sourceTag": "DRMC 25, DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "কোনো পরিবাহীর তাপমাত্রা গুণাংক ঋণাত্মক হলে এর রোধ 00C তাপমাত্রায় 20Ω। এতে 1 A বিদ্যুৎ প্রবাহ চালনা করলে-",
          "options": [
            "রোধের তাপমাত্রা কমে যাবে",
            "রোধের মান বেড়ে যাবে",
            "রোধে প্রবাহিত বিদ্যুৎ কমবে",
            "কোনোটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "$\\alpha = \\frac{\\mathrm{R}{t}-\\mathrm{R}{0}}{\\mathrm{R}{0} t}$; $\\mathrm{R}{0} = 1, t=1^{\\circ}\\mathrm{C}$ হলে $\\alpha = \\mathrm{R}{t}-\\mathrm{R}{0}$ $0^{\\circ} \\mathrm{C}$ তাপমাত্রার একক রোধের কোনো পরিবাহীর তাপমাত্রা প্রতি একক বৃদ্ধিতে তার রোধের যে বৃদ্ধি ঘটে তাকে ওই পরিবাহীর উপাদানের রোধের উষ্ণতা সহগ বা তাপমাত্রা গুণাঙ্ক বলে। তাপমাত্রা গুণাঙ্কের একক ${ }^{\\circ} \\mathrm{C}^{-1}$ বা $\\mathrm{K}^{-1}$ “অ্যালুমিনিয়ামের রোধের তাপমাত্রা গুণাঙ্ক $3.9 \\times 10^{-3}{ }^{\\circ} \\mathrm{C}-1$ \" বলতে বুঝায় $0^{\\circ} \\mathrm{C}$ তাপমাত্রায় $1 \\Omega$ রোধবিশিফ কোনো অ্যালুমিনিয়াম পরিবাহীর তাপমাত্রা $1^{\\circ} \\mathrm{C}$ বৃদ্ধি পেলে এর রোধ $39 \\times 10^{-3} \\Omega$ বৃদ্ধি পাবে। প্রশ্ন ও ব্যাখ্যায় মুদ্রণত্রুটি রয়েছে: 00C-এর স্থলে $0^\\circ\\text{C}$, ${}^{\\circ}\\mathrm{C}-1$-এর স্থলে ${}^{\\circ}\\mathrm{C}^{-1}$, রোধবিশিফ-এর স্থলে রোধবিশিষ্ট এবং $39 \\times 10^{-3},\\Omega$-এর স্থলে $3.9 \\times 10^{-3},\\Omega$ হবে। তাছাড়া ঋণাত্মক তাপমাত্রা গুণাঙ্কের ($\\alpha < 0$) পরিবাহীতে প্রবাহ চালনা করলে জুল তাপের কারণে তাপমাত্রা বাড়ে এবং রোধ কমে, তাই ক, খ, গ কোনোটিই সঠিক নয় (উত্তর ঘ সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q40",
          "sourceTag": "JU A 19-20 SET P",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "দুটি রোধ 20Ω এবং 1000Ω সমান্তরালভাবে সংযুক্ত। এদের তুল্য রোধের জন্য কোনটি প্রযোজ্য হবে?",
          "options": [
            "R<20Ω",
            "20Ω",
            "R=20Ω",
            "R=1000Ω"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "$\\begin{aligned} R_{p} & =\\left(\\frac{1}{20}+\\frac{1}{1000}\\right)^{-1} \\\\ & =\\left(\\frac{51}{1000}\\right)^{-1} \\\\ & =19.61 \\Omega\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q41",
          "sourceTag": "RU C 14-15",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "কোন তারের দৈর্ঘ্য দ্বিগুন বৃদ্ধি ও প্রস্থচ্ছেদের ক্ষেত্রফল অর্ধেক হ্রাস করলে আপেক্ষিক রোধের পরিবর্তন কত?",
          "options": [
            "দ্বিগুন",
            "চারগুন",
            "অর্ধেক",
            "একই থাকবে"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "কারণ তারের উপাদানের পরিবর্তন হয়নি। তারের উপাদান একই থাকলে আপেক্ষিক রোধ একই থাকে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q42",
          "sourceTag": "RU C 14-15",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "15Ω রোধে একটি তামার তারকে টেনে এমন ভাবে লম্বা করা হল যে তারের দৈর্ঘ্য চারগুন এবং প্রস্থচ্ছেদের ক্ষেত্রফল (1/4) গুন হয়। পরিশেষে রোধ কত?",
          "options": [
            "140Ω",
            "340Ω",
            "250Ω",
            "240Ω"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "দৈর্ঘ্য l, প্রস্থচ্ছেদ A হলে, রোধ $R \\propto \\frac{l}{A}$ দেয়া আছে, $\\frac{l_1}{l_2} = 4$ এবং $\\frac{A_1}{A_2} = \\frac{1}{4}$ এবং $R_1 = 15$ বা, $R_2 = R_1 \\frac{l_1}{l_2} \\frac{A_2}{A_1} = R_1 4\\times 4 = 15\\times 4^2 = 240$ ব্যাখ্যায় অনুপাতের সূচক উল্টে লেখা হয়েছে: সঠিক হবে $\\frac{l_2}{l_1} = 4$ এবং $\\frac{A_1}{A_2} = 4$, ফলে $R_2 = R_1\\frac{l_2}{l_1}\\frac{A_1}{A_2} = 15 \\times 4 \\times 4 = 240,\\Omega$ (উত্তর সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q43",
          "sourceTag": "JU A 18-19 SET A",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "বৃত্তাকার প্রস্থচ্ছেদের কোনো পরিবাহীর ব্যাসার্ধ অর্ধেক করা হলে রোধ হবে-",
          "options": [
            "এক-চতুর্থাংশ",
            "অর্ধেক",
            "দিগুন",
            "চারগুন"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "রোধ এবং প্রস্থচ্ছেদের ক্ষেত্রফলের সম্পর্ক থেকে পাই, $\\begin{aligned} R &= \\rho \\frac{L}{A} \\\\ &= \\rho \\frac{L}{\\pi r^2} \\end{aligned}$ এখন ব্যাসার্ধ $(r)$ অর্ধেক করা হলে, $R' = \\rho \\frac{L}{\\pi (\\frac{r}{2})^2}$ শর্তমতে, $\\frac{R}{R'} = \\frac{\\frac{\\rho L}{\\pi r^2}}{\\frac{\\rho L}{\\pi (\\frac{r}{2})^2}}$ $\\Rightarrow \\frac{R}{R'} = \\frac{(\\frac{r}{2})^2}{r^2}$ $\\Rightarrow \\frac{R}{R'} = \\frac{1}{4}$ $\\therefore R' = 4R'$ ∴ রোধ হবে পূর্বের চারগুন। ব্যাখ্যার শেষ সমীকরণে মুদ্রণত্রুটি রয়েছে: $R' = 4R'$-এর স্থলে সঠিক হবে $R' = 4R$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q44",
          "sourceTag": "JU A 18-19 SET A",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "রোধ নিচের কোন বিষয়ের উপর নির্ভর করে না?",
          "options": [
            "উপাদান",
            "দৈর্ঘ্য",
            "তড়িৎ প্রবাহ",
            "প্রস্থচ্ছেদের ক্ষেত্রফল"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "রোধ নির্ভর করে : • প্রস্থচ্ছেদের ক্ষেত্রফল, R $\\propto \\frac{1}{A}$; যখন L ধ্রুবক। • তাপমাত্রা • উপাদান (উপাদানের আপেক্ষিক রোধ, $\\rho=\\frac{R A}{L}$ )",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q45",
          "sourceTag": "তপন স্যার, ইসহাক স্যার, AFMC 23-24",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি 3 ওহম রোধের তারকে সমবাহু ত্রিভুজের আকারে বাঁকানো হলো। একটি বাহুর দুই প্রান্তের রোধের মান-",
          "options": [
            "1",
            "2",
            "3/2",
            "2/3"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "$\\begin{array}{l}\\mathrm{R}_{\\mathrm{p}}=\\left\\{(1+1)^{-1}+1^{-1}\\right\\}^{-1} \\ \\therefore \\mathrm{R}=\\frac{2}{3} \\Omega\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q46",
          "sourceTag": "JU A 17-18 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি রোধের গায়ে যথাক্রমে বাদামী, কালো এবং লাল রং দেয়া আছে, রোধের মান কত?",
          "options": [
            "10 Ω",
            "100 Ω",
            "1000 Ω",
            "10000 Ω"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "রোধের মান $=10 \\times 10^{2}=1000 \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q47",
          "sourceTag": "RU C 11-12",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি পদার্থের দুইটি তারের দৈর্ঘ্যের অনুপাত 1:2; যদি প্রথমটির জন্য আপেক্ষিক রোধ 10-7 Ωm তবে দ্বিতীয়টির জন্য আপেক্ষিক রোধ কত?",
          "options": [
            "2 × 10-7 Ωm",
            "5 × 10-7 Ωm",
            "10-7 Ωm",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "কোনো রোধের আপেক্ষিক রোধ সে রোধের দৈর্ঘ্যের উপর নয় বরং তার উপাদানের উপর নির্ভর করে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q48",
          "sourceTag": "RU C 11-12",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "R রোধবিশিষ্ট একটি তামার তারকে টেনে দৈর্ঘ্য তিনগুণ করা হলে রোধ হবে-",
          "options": [
            "4R",
            "R",
            "9R",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "R রোধ বিশিষ্ট একটি তড়িৎ পরিবাহী তারের দৈর্ঘ্যকে টেনে এর আসল দৈর্ঘ্যের n গুণ লম্বা করা হলে নতুন রোধ Rn^2 তার সিলিন্ডার আকৃতির, যার দৈর্ঘ্য l ও ব্যাসার্ধ r হলে, v = $\\pi r^2 l \\Rightarrow r^2 \\propto \\frac{1}{l}$ আবার, রোধ $R \\propto \\frac{l}{r^2}$ $R_2 = R \\frac{n}{\\frac{1}{n}} = R n^2$ R × 3^2 = 9R $\\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q49",
          "sourceTag": "JU A 15-16 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "10Ω রোধের একটি তারকে টেনে দৈর্ঘ্যে দ্বিগুণ ও প্রস্থচ্ছেদের ক্ষেত্রফল অর্ধেক করা হল। তারপর তারটিকে সমান দুই অংশে ভাগ করে সমান্তরালে যুক্ত করা হলে তূল্য রোধ হবে-",
          "options": [
            "20Ω",
            "5Ω",
            "10Ω",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "দৈর্ঘ্য $n$ গুণ বাড়লে এবং প্রস্থচ্ছেদের ক্ষেত্রফল $n$ গুণ কমালে পরিবর্তিত রোধ $\\mathrm{R}=\\mathrm{n}^{2} \\mathrm{r}=2^{2} \\times 10=40 \\Omega$ $\\therefore$ কেটে সমান দুই অংশে বিভক্ত করলে দৈর্ঘ্য অর্ধেক হয়ে যায় অর্থাৎ নতুন রোধ $\\mathrm{r}_{1}=20 \\Omega$ $\\therefore$ নতুন তুল্য রোধ $= \\left(\\frac{1}{20}+\\frac{1}{20}\\right)^{-1} = 10,\\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q50",
          "sourceTag": "JU A 15-16 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "সমান্তরালে সংযুক্ত 10 MΩ, 10KΩ, 1 KΩ, 100 Ω এবং 0Ω রোধের তুল্য রোধ কত?",
          "options": [
            "প্রায় 10MΩ",
            "1 KΩ",
            "0 Ω",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "দেয়া আছে, $\\begin{aligned} R_{\\text{eq }} & =\\left(\\frac{1}{10 \\times 10^{6}}+\\frac{1}{10 \\times 10^{3}}+\\frac{1}{100}+\\frac{1}{1 \\times 10^{3}}+\\frac{1}{0}\\right)^{-1} \\\\ & =0 \\Omega\\end{aligned}$ সমান্তরালে যুক্ত কোনো রোধের মান ০ হলে, তুল্যরোধ এর মান ০ হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q51",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "5Ω রোধের একটি অ্যালুমিনিয়াম তারকে টেনে দৈর্ঘ্য চারগুন করা হলে রোধ হবে-",
          "options": [
            "10 Ω",
            "80 Ω",
            "20 Ω",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "R রোধ বিশিষ্ট একটি তড়িৎ পরিবাহী তারের দৈর্ঘ্যকে টেনে এর আসল দৈর্ঘ্যের n গুণ লম্বা করা হলে নতুন রোধ Rn^2 তার সিলিন্ডার আকৃতির, যার দৈর্ঘ্য l ও ব্যাসার্ধ r হলে, v = $\\pi r^2 l \\Rightarrow r^2 \\propto \\frac{1}{l}$ আবার, রোধ $R \\propto \\frac{l}{r^2}$ $R_2 = R \\frac{n}{\\frac{1}{n}} = R n^2$ 5 × 4^2 = 80 $\\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q52",
          "sourceTag": "JU A 15-16 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি রোধের গায়ে ১ম,২য় ও ৩য় ব্যান্ডে কমলা, সাদা ও রূপালী রং আছে। চতুর্থ ব্যান্ডে সোনালী রঙ থাকলে রোধের মান ও টলারেন্স কত হবে?",
          "options": [
            "0.39Ω,5%",
            "39Ω,10%",
            "3.9Ω,10%",
            "0.39Ω,10%"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "রোধের মান = $\\left(\\text{FS} \\times 10^{\\text{T}}\\right) \\pm \\mathbf{D} \\%$ B ($\\downarrow$ 0), B ($\\downarrow$ 1), ROY ($\\downarrow\\downarrow\\downarrow$ 234), GOOD ($\\downarrow$ 5), BOY ($\\downarrow$ 6), VERY ($\\downarrow$ 7), GOOD ($\\downarrow$ 8), WORKER ($\\downarrow$ 9) কালো: 0 ($10^0$), বাদামি: 1 ($10^1$), লাল: 2 ($10^2$, $\\pm 2\\%$), কমলা: 3 ($10^3$), হলুদ: 4 ($10^4$), সবুজ: 5 ($10^5$), নীল: 6 ($10^6$), বেগুনী: 7 ($10^7$), ধূসর: 8 ($10^8$), সাদা: 9 ($10^9$), সোনালী: $10^{-1}$ ($\\pm 5\\%$), রূপালী: $10^{-2}$ ($\\pm 10\\%$) কমলা=3= দশক স্থান ,সাদা =9=একক স্থান , রূপালী =0.01= গুণক ,সোনালী =+-5%= টলারেন্স রোধের মান = $39 \\times 0.01 \\pm 5 \\%=0.39 \\pm 5 \\%$ More Details: প্রথম দুটি ব্যান্ড থেকে প্রাপ্ত সংখ্যা দিয়ে একটি দ্বি-অঙ্ক সংখ্যা গঠন করতে হবে। প্রথম অঙ্ক (কমলা) = 3 দ্বিতীয় অঙ্ক (সাদা) = 9 প্রাপ্ত সংখ্যা = 39 এখন এই সংখ্যাকে গুণক দিয়ে গুণ করতে হবে। রোধের মান = $39 \\times 10^{-2}\\Omega = 0.39\\Omega$ চতুর্থ ব্যান্ড সোনালী হওয়ায়, টলারেন্স হবে $\\pm 5\\%$। রোধের মান ও টলারেন্স হলো $0.39\\Omega$, $\\pm 5\\%$। প্রদত্ত বিকল্পগুলির মধ্যে সঠিক উত্তর হলো (a) $0.39\\Omega$, $5\\%$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q53",
          "sourceTag": "RU H 15-16",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "A প্রস্থচ্ছেদের ক্ষেত্রফল ও L দৈর্ঘ্যের একটি তামার তারের তুলনায় A/2 প্রস্থচ্ছেদের ক্ষেত্রফল ও 4L দৈর্ঘ্যের তামার তারের আপেক্ষিক রোধ -",
          "options": [
            "4 গুন",
            "অর্ধেক",
            "8 গুন",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "তারের আপেক্ষিক রোধ তাপমাত্রা এবং এর উপাদানের উপর নির্ভর করে। এখানে উভয়ই তামার তার বলে আপেক্ষিক রোধ অপরিবর্তনশীল।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q54",
          "sourceTag": "RU H 14-15",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "30 Ω রোধের একটি তারকে টেনে এমনভাবে লম্বা করা হলো যাতে এর দৈর্ঘ্য দ্বিগুণ ও প্রস্থচ্ছেদ অর্ধেক হয়। এখন তারটিকে সমান 4 অংশে বিভক্ত করে অংশগুলোকে সমান্তরালে সংযুক্ত করা হলো। এই অবস্থায় তারটির তুল্য রোধ কত?",
          "options": [
            "15 Ω",
            "7.5 Ω",
            "5 Ω",
            "3.75 Ω"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "দৈর্ঘ্য $l$, প্রস্থচ্ছেদ A হলে, রোধ $R \\propto \\frac{l}{A} \\Rightarrow \\frac{2}{\\frac{1}{2}} \\Rightarrow 2^2$ $30\\Omega$ তারকে লম্বা করার পর নতুন রোধ, $R^{\\prime}=2^{2} \\times 30=120 \\Omega$ $\\therefore$ প্রতি অংশের রোধ, $\\begin{array}{l}R^{\\prime \\prime}=\\frac{120}{4}=30 \\Omega . \\\\ R_{P}=\\frac{30}{4}=7.5 \\Omega .\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q55",
          "sourceTag": "RU H 12-13",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "12m দৈর্ঘ্য বিশিষ্ট কোন তামার তারকে টেনে চারগুণ করা হলে রোধের মান পূর্বের মানের",
          "options": [
            "চারগুন",
            "দ্বিগুন",
            "ষোল গুন",
            "দশ গুন"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "টেনে $n$ গুণ লম্বা করা হলে, $R^{\\prime}=n^{2} R=4^{2} R=16 R$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q56",
          "sourceTag": "JU A 12-13 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি রোধকের প্রথম ব্যান্ড লাল, দ্বিতীয় ব্যান্ড সবুজ এবং তৃতীয় ব্যান্ড কমলা। এর রোধ কত?",
          "options": [
            "2.5 kΩ",
            "25 kΩ",
            "2.5 Ω",
            "25 Ω"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "রোধের মান = $\\left(\\mathrm{FS} \\times 10^{\\mathrm{T}}\\right) \\pm \\mathrm{D}\\%$ B (0), B (1), ROY (234), GOOD (5), BOY (6), VERY (7), GOOD (8), WORKER (9) কালো: 0 ($10^0$), বাদামি: 1 ($10^1$), লাল: 2 ($10^2$, $\\pm 2\\%$), কমলা: 3 ($10^3$), হলুদ: 4 ($10^4$), সবুজ: 5 ($10^5$), নীল: 6 ($10^6$), বেগুনী: 7 ($10^7$), ধূসর: 8 ($10^8$), সাদা: 9 ($10^9$), সোনালী: $10^{-1}$ ($\\pm 5\\%$), রূপালী: $10^{-2}$ ($\\pm 10\\%$) রোধ $=25 \\times 10^{3} \\Omega=25 \\mathrm{k} \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q57",
          "sourceTag": "RU H 11-12",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "$5\\ mm\\times7\\ mm$প্রস্থচ্ছেদ বিশিষ্ট এবং$15\\ mm$দীর্ঘ একটি দন্ডের আপেক্ষিক রোধ হচ্ছে$0.105\\Omega-m$। বস্তুটিকে কেটে এর প্রস্থচ্ছেদ$3\\ mm\\times2\\ mm$করলে এবং দৈর্ঘ্য$10\\ mm$করতে তার আপেক্ষিক রোধ হবে-",
          "options": [
            "$0.012\\ \\Omega-m$",
            "$0.053\\ \\Omega-m$",
            "$0.105\\ \\Omega\\ m$",
            "$00.94$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "আপেক্ষিক রোধ একই উপাদানের বস্তুর জন্য সর্বদা একই।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q58",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি বৈদ্যুতিক বাতি, পাখা ও হিটারের গায়ে যথাক্রমে '100W-230V', ও '80W-230V', ও '1KW-230V' লেখা আছে। কোনটির রোধ সবচেয়ে কম?",
          "options": [
            "বাতি",
            "পাখা",
            "হিটার",
            "বাতি ও পাখার রোধ সমান"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "$P=I^{2} R=\\frac{V^{2}}{R}=V I$ বাতির রোধ, $R=\\frac{\\mathrm{V}^{2}}{\\mathrm{P}}=\\frac{230^{2}}{100}=529 \\Omega$ পাখার রোধ, $R=\\frac{V^{2}}{P}=\\frac{230^{2}}{80}=661.25 \\Omega$ হিটারের রোধ, $R=\\frac{V^{2}}{P}=\\frac{230^{2}}{1000}=52.9 \\Omega$ হিটারের রোধ সবচেয়ে কম",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q59",
          "sourceTag": "JU A 12-13 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "যে সব পদার্থের তাপমাত্রা বাড়লে রোধ বাড়ে তাদের বলে-",
          "options": [
            "অন্তরক",
            "ধাতু",
            "অর্ধপরিবাহী",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "যে সব পদার্থের তাপমাত্রা বাড়লে রোধ বাড়ে তাদেরকে ধাতু বলে। ধাতু ব্যতীত অন্যান্য অনেক পদার্থ আছে যাদের তাপমাত্রা বাড়লে রোধের পরিবর্তন ঘটে। অর্ধপরিবাহী: অর্ধপরিবাহীর ক্ষেত্রে, তাপমাত্রা বাড়লে রোধ কমে যায়। অন্তরক: অন্তরকের ক্ষেত্রে, তাপমাত্রা বাড়লে রোধ বেশি হয়। তরল: তরলের ক্ষেত্রে, তাপমাত্রা বাড়লে রোধ কমে যায়। বিদ্যুৎ-চৌম্বক তরঙ্গ: বিদ্যুৎ-চৌম্বক তরঙ্গের ক্ষেত্রে, তাপমাত্রা বাড়লে রোধের কোন পরিবর্তন হয় না। ব্যাখ্যায় বলা হয়েছে অন্তরকের তাপমাত্রা বাড়লে রোধ বেশি হয়—এটি ভুল। প্রকৃতপক্ষে অন্তরকের (ও অর্ধপরিবাহীর) তাপমাত্রা বাড়লে রোধ কমে ($\\alpha < 0$); কেবল ধাতব পরিবাহীর ক্ষেত্রে তাপমাত্রা বাড়লে রোধ বাড়ে (উত্তর খ সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q60",
          "sourceTag": "JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "6Ω ও 4Ω এর দুইটি রোধককে শ্রেণি সমবায়ে যুক্ত করে সমবায়টিকে 2.2V তড়িচ্চালক শক্তি ও 1Ω অভ্যন্তরীণ রোধের একটি কোষের সাথে যুক্ত করে বর্তনী পূর্ণ করা হল। প্রতিটি রোধের প্রান্তীয় বিভব হবে যথাক্রমে-",
          "options": [
            "1.2V, 0.8V",
            "0.8V,1.2V",
            "1.2V, 2.2V",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "$\\begin{array}{l}R_{S}=(6+4) \\Omega=10 \\Omega \\ \\begin{aligned} I=\\frac{E}{R_{S}+r} & =\\frac{2.2}{10+1} \\\\ & =0.2 \\mathrm{~A}\\end{aligned} \\ \\begin{aligned} V_{1} & =I \\times 6=0.2 \\times 6=1.2 \\mathrm{~V}\\end{aligned} \\ V_{2}=I \\times 4=0.2 \\times 4=0.8 V\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q61",
          "sourceTag": "JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি রোধের গায়ে সাদা,বাদামী, কালো রং দেওয়া হয়েছে? রোধের মান কত?",
          "options": [
            "546 Ω",
            "960 Ω",
            "91 Ω",
            "90 Ω"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "রোধের মান = $(\\mathbf{FS} \\times 10^{\\mathrm{T}}) \\pm \\mathbf{D} \\%$ B (↓ 0), B (↓ 1), ROY (↓↓↓ 234), GOOD (↓ 5), BOY (↓ 6), VERY (↓ 7), GOOD (↓ 8), WORKER (↓ 9) কালো: $0$ ($10^{0}$), বাদামি: $1$ ($10^{1}$), লাল: $2$ ($10^{2}$, $\\pm 2\\%$), কমলা: $3$ ($10^{3}$), হলুদ: $4$ ($10^{4}$), সবুজ: $5$ ($10^{5}$), নীল: $6$ ($10^{6}$), বেগুনী: $7$ ($10^{7}$), ধূসর: $8$ ($10^{8}$), সাদা: $9$ ($10^{9}$), সোনালী: $10^{-1}$ ($\\pm 5\\%$), রুপালী: $10^{-2}$ ($\\pm 10\\%$) FS $\\times 10^{\\mathrm{T}}=91 \\times 10^{0}=91 \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q62",
          "sourceTag": "RU F 15-16",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "15Ω রোধের একটি তামার তারকে টেনে এমনভাবে লম্বা করা হয়েছে, যাতে তারের দৈর্ঘ্য দ্বিগুণ হয় এবং প্রস্থচ্ছেদের ক্ষেত্রফল অর্ধেক হয়। পরিশেষে রোধ কত হবে?",
          "options": [
            "40Ω",
            "30Ω",
            "55Ω",
            "60Ω"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "$\\rho=\\frac{\\mathrm{R}{1} \\mathrm{~A}{1}}{\\mathrm{~L}{1}}=\\frac{\\mathrm{R}{2} \\mathrm{~A}{2}}{\\mathrm{~L}{2}} ; \\frac{15 \\times \\mathrm{A}{1}}{\\mathrm{~L}{1}}=\\frac{\\mathrm{R}{2} \\times \\frac{\\mathrm{A}{1}}{2}}{2 \\mathrm{~L}{1}} \\quad \\therefore \\mathrm{R}{2}=60 \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q63",
          "sourceTag": "KUET 08-09, JU A 10-11 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "কোনো পরিবাহকের রোধ 2Ω হলে এর পরিবাহিতা -",
          "options": [
            "4 s",
            "2 s",
            "0.5 s",
            "0.25 s"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "$G=\\frac{1}{R}=\\frac{1}{2}=0.5 \\mathrm{~s}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q64",
          "sourceTag": "RU F 13-14",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি উপাদানের দুটি রোধকের রোধ সমান। রোধক দুটির দৈর্ঘ্যের অনুপাত 4:9 হলে দুটির ব্যাসের অনুপাত কত?",
          "options": [
            "4:9",
            "9:4",
            "9:2",
            "2:3"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "$\\begin{array}{l} A \\propto L \\ \\therefore \\frac{L_{1}}{L_{2}}=\\frac{A_{1}}{A_{2}} \\ \\Rightarrow \\frac{r_{1}}{r_{2}}=\\sqrt{\\frac{L_{1}}{L_{2}}} \\\\ =\\sqrt{\\frac{4}{9}} \\\\ =\\frac{2}{3} \\ \\therefore r_{1}: r_{2}=2: 3\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q65",
          "sourceTag": "SCC 24, RU F 12-13",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "9Ω রোধের একটি তামার তারকে আয়তন অপরিবর্তিত রেখে টেনে তিনগুন লম্বা করা হলো। এই অবস্থায় তারটির রোধ কত ?",
          "options": [
            "9Ω",
            "27Ω",
            "81Ω",
            "243Ω"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "$\\mathrm{R}^{\\prime}=\\mathrm{n}^{2} \\mathrm{R}=3^{2} \\times 9=81 \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q66",
          "sourceTag": "DU A 04-05",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "1Ω রোধের একটি তারকে টেনে তিনগুণ লম্বা করা হলে তারটির বর্তমান রোধ হবে-",
          "options": [
            "3",
            "1/3",
            "9",
            "1/9"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "এখানে, R=1Ω n=3(তারকে টেনে যত গুণ করা হবে) ∴ বর্তমান রোধ, R'=n²×R = 3²×1 = 9",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q67",
          "sourceTag": "RU G 15-16",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি রোধ যুক্ত তারের রোধ$6\\Omega$। তারটি সমান দুই ভাগে কেটে সমান্তরালে যুক্ত করলে তুল্য রোধ কত?",
          "options": [
            "$1.5\\Omega$",
            "$3\\Omega$",
            "$6\\Omega$",
            "$0\\Omega$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "আমরা জানি, রোধ R, দৈর্ঘ্য L হলে,$R \\propto L$. তাই তার কেটে অর্ধেক করলে রোধও অর্ধেক হয়ে যাবে। $\\begin{aligned} R_{p} & =\\left(\\frac{1}{3}+\\frac{1}{3}\\right)^{-1} \\\\ & =1.5 \\Omega \\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q68",
          "sourceTag": "DU A 01-02",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        },
        {
          "typeId": 20302,
          "prompt": "একটি পরিবাহীর দৈর্ঘ্য L, প্রস্থচ্ছেদ A ও রোধ R এবং আপেক্ষিক রোধ ρ এদের মধ্যে সম্পর্ক কি?",
          "options": [
            "$\\frac{RA}{L} = \\rho$",
            "$\\frac{RL}{A} = \\rho$",
            "$\\frac{\\rho A}{I} = R$",
            "None"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "রোধ",
            "whyThisValue": "পরিবাহীর রোধের মৌলিক সূত্র $R = \\rho \\frac{L}{A}$ কে পক্ষান্তর করলে আমরা পাই $\\rho = \\frac{RA}{L}$ । এই সমীকরণ থেকে দেখা যায় যে, আপেক্ষিক রোধের একক হলো Ohm-meter ($\\Omega m$)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t2:q69",
          "sourceTag": "DU A 00-01",
          "formulaIndex": 0,
          "formulaLabel": "রোধ"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "p2-ch03-current-electricity:t3",
      "title": "ভোল্ট মিটার",
      "questions": [
        {
          "typeId": 20303,
          "prompt": "একটি ব্যাটারীর অভ্যন্তরীণ রোধ 1Ω। একটি ভোল্টমিটারের সাহায্যে এই ব্যাটারীর তড়িচ্চালক বল পরিমাপ করলে 1% ত্রুটি হয়। ভোল্টমিটারের রোধ কত?",
          "options": [
            "1Ω",
            "1/99Ω",
            "99Ω",
            "100Ω"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ভোল্ট মিটার",
            "whyThisValue": "ব্যাটারীর তড়িচ্চালক বল পরিমাপকালে ভোল্টমিটারের রোধের কারণে অভ্যন্তরীণ রোধের উপর বিভব পতন ঘটে, ফলে তড়িচ্চালক বলের পরিমাপে ত্রুটি দেখা দেয়। ধরি, ব্যাটারীর তড়িচ্চালক বল $E$, অভ্যন্তরীণ রোধ $r = 1\\Omega$ এবং ভোল্টমিটারের রোধ $R_V$। যখন একটি ভোল্টমিটার ব্যাটারীর সাথে সংযুক্ত থাকে, তখন ভোল্টমিটারটি ব্যাটারীর টার্মিনাল বিভব পার্থক্য পরিমাপ করে, যা তড়িচ্চালক বল থেকে অভ্যন্তরীণ রোধের উপর বিভব পতনের ফলে কম হয়। পরিবর্তী রোধ $R_{eq} = R_V + r$ বর্তনীর মোট প্রবাহ $I = \\frac{E}{R_V + r}$ ভোল্টমিটার দ্বারা পরিমাপকৃত বিভব $V = I \\cdot R_V = \\frac{E \\cdot R_V}{R_V + r}$ ত্রুটি % = $\\frac{E - V}{E} \\times 100$ দেওয়া আছে, ত্রুটি = 1% $1 = \\frac{E - \\frac{E \\cdot R_V}{R_V + r}}{E} \\times 100$ $1 = \\left(1 - \\frac{R_V}{R_V + r}\\right) \\times 100$ $\\frac{1}{100} = \\frac{R_V + r - R_V}{R_V + r}$ $0.01 = \\frac{r}{R_V + r}$ $0.01 (R_V + r) = r$ $0.01 R_V + 0.01 r = r$ $0.01 R_V = r - 0.01 r$ $0.01 R_V = 0.99 r$ $R_V = \\frac{0.99}{0.01} r$ $R_V = 99 r$ এখানে, $r = 1\\Omega$ $R_V = 99 \\times 1\\Omega$ $R_V = 99\\Omega$ সুতরাং, ভোল্টমিটারের রোধ $99\\Omega$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t3:q1",
          "sourceTag": "KhU Unit-A 2025-26",
          "formulaIndex": 0,
          "formulaLabel": "ভোল্ট মিটার"
        },
        {
          "typeId": 20303,
          "prompt": "কোনো একটি ভোল্টমিটারের রোধ 100$\\Omega$ এবং এটি 100 V মাপতে পারে। ভোল্টমিটারটি দ্বারা 10000 V মাপতে হলে কী ব্যবস্থা নিতে হবে?",
          "options": [
            "$99000 \\ \\Omega$ শ্রেণিতে",
            "$99 \\ \\Omega$ শ্রেণিতে",
            "$990 \\ \\Omega$ শ্রেণিতে",
            "$9900 \\ \\Omega$ শ্রেণিতে"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ভোল্ট মিটার",
            "whyThisValue": "ভোল্টমিটারের পাল্লা বৃদ্ধির জন্য এর সাথে শ্রেণি সমবায়ে একটি উচ্চ মানের রোধ যুক্ত করতে হয়, যাকে multiplier বলা হয়। দেওয়া আছে: ভোল্টমিটারের অভ্যন্তরীণ রোধ, $G = 100\\ \\Omega$ প্রাথমিক সর্বোচ্চ ভোল্টেজ, $V = 100\\ \\text{V}$ নতুন সর্বোচ্চ ভোল্টেজ, $V' = 10000\\ \\text{V}$ আমরা জানি, পাল্লা বৃদ্ধির গুণক, $n = \\frac{V'}{V}$ , $n = \\frac{10000}{100} = 100$ এখন, শ্রেণিতে প্রয়োজনীয় বর্ধিত রোধ $R$ হলে: $R = (n-1)G$ $R = (100-1) \\times 100$ $R = 99 \\times 100$ $R = 9900\\ \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t3:q2",
          "sourceTag": "JU A 24-25 SET-7",
          "formulaIndex": 0,
          "formulaLabel": "ভোল্ট মিটার"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "p2-ch03-current-electricity:t4",
      "title": "ও'মের সূত্র",
      "questions": [
        {
          "typeId": 20304,
          "prompt": "একটি ব্যাটারির emf, E=12 V এবং অভ্যন্তরীণ রোধ r। কিন্তু এই ব্যাটারির দুই প্রান্তে একটি 5$\\Omega$এর রোধ সংযুক্ত করে ভোল্ট মিটার দিয়ে মাপলে 6 V পাওয়া যায়। r এর মান কত?",
          "options": [
            "2.5$\\Omega$",
            "5$\\Omega$",
            "10$\\Omega$",
            "12$\\Omega$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ও'মের সূত্র",
            "whyThisValue": "আমরা জানি, ব্যাটারির প্রান্তীয় বিভব পার্থক্য ($V$), তড়িৎচালক বল ($E$), এবং অভ্যন্তরীণ রোধের ($r$) মধ্যে সম্পর্কটি হলো: $V = E - Ir$ যেখানে, $I$ হলো বর্তনীর মধ্য দিয়ে প্রবাহিত তড়িৎপ্রবাহ। ওহমের সূত্র অনুযায়ী, বহিরাগত রোধ ($R$) এর মধ্য দিয়ে প্রবাহিত তড়িৎপ্রবাহ হলো: $I = \\frac{V}{R}$ দেওয়া আছে: ব্যাটারির তড়িৎচালক বল, $E = 12 \\text{ V}$, বহিরাগত রোধ, $R = 5 \\Omega$, প্রান্তীয় বিভব পার্থক্য, $V = 6 \\text{ V}$ প্রথমে আমরা বর্তনীর মধ্য দিয়ে প্রবাহিত তড়িৎপ্রবাহ ($I$) নির্ণয় করি: $I = \\frac{V}{R} = \\frac{6 \\text{ V}}{5 \\Omega} = 1.2 \\text{ A}$ এখন, আমরা অভ্যন্তরীণ রোধ ($r$) নির্ণয় করার জন্য প্রথম সমীকরণে মানগুলি বসাই: $V = E - Ir$ $6 \\text{ V} = 12 \\text{ V} - (1.2 \\text{ A} \\times r)$ $1.2 \\text{ A} \\times r = 12 \\text{ V} - 6 \\text{ V}$ $1.2 \\text{ A} \\times r = 6 \\text{ V}$ $r = \\frac{6 \\text{ V}}{1.2 \\text{ A}} = 5 \\Omega$ সুতরাং, ব্যাটারির অভ্যন্তরীণ রোধ হলো $5 \\Omega$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t4:q1",
          "sourceTag": "RU C 25-26 (Shift-1)",
          "formulaIndex": 0,
          "formulaLabel": "ও'মের সূত্র"
        },
        {
          "typeId": 20304,
          "prompt": "একই উপাদানের দুটি রোধকের রোধ সমান এবং তাদের দৈর্ঘ্যের অনুপাত 4 : 1। তাদের ব্যাসের অনুপাত কত?",
          "options": [
            "1 : 2",
            "2 : 1",
            "1 : 4",
            "4 : 1"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ও'মের সূত্র",
            "whyThisValue": "প্রদত্ত মানসমূহ: প্রথম রোধকের রোধ $R_1$, দৈর্ঘ্য $L_1$ এবং ব্যাস $d_1$। দ্বিতীয় রোধকের রোধ $R_2$, দৈর্ঘ্য $L_2$ এবং ব্যাস $d_2$। প্রশ্নানুসারে, $R_1 = R_2$, $\\frac{L_1}{L_2} = \\frac{4}{1}$। ব্যাসের অনুপাত $d_1 : d_2$ নির্ণয় করতে হবে। সূত্র: $R = \\rho \\frac{L}{A}$, যেখানে $A = \\pi r^2 = \\pi (d/2)^2 = \\frac{\\pi d^2}{4}$। সুতরাং, $R = \\rho \\frac{4L}{\\pi d^2}$। যেহেতু উভয় রোধকের উপাদান একই, তাই $\\rho$ একই। এবং $R_1 = R_2$ হওয়ায়: $\\rho \\frac{4L_1}{\\pi d_1^2} = \\rho \\frac{4L_2}{\\pi d_2^2} \\Rightarrow \\frac{L_1}{d_1^2} = \\frac{L_2}{d_2^2} \\Rightarrow \\frac{d_1^2}{d_2^2} = \\frac{L_1}{L_2}$ সমাধান: $\\frac{d_1^2}{d_2^2} = \\frac{4}{1} \\Rightarrow \\sqrt{\\frac{d_1^2}{d_2^2}} = \\sqrt{\\frac{4}{1}} \\Rightarrow \\frac{d_1}{d_2} = \\frac{2}{1}$ অতএব, ব্যাসের অনুপাত $d_1 : d_2 = 2 : 1$। সঠিক উত্তর: (খ) 2 : 1",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t4:q2",
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "formulaIndex": 0,
          "formulaLabel": "ও'মের সূত্র"
        },
        {
          "typeId": 20304,
          "prompt": "দুইটি রোধ যথাক্রমে 4 এবং 6 ওহম, শ্রেণি সমবায়ে 2 ভোল্ট তড়িৎ কোষের সাথে যুক্ত। তড়িৎ কোষের অভ্যন্তরীণ রোধ 1 ওহম হলে, 6 ওহম রোধের বিভব নির্ণয় কর।",
          "options": [
            "$1.4 \\mathrm{~V}$",
            "$0.8 \\mathrm{~V}$",
            "$1.2 \\mathrm{~V}$",
            "$1.6 \\mathrm{~V}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ও'মের সূত্র",
            "whyThisValue": "$6 \\Omega$ রোধের দুই প্রান্তের বিভব, $\\begin{array}{l} \\mathrm{V}_{6}=\\frac{6}{4+6+1} \\times 2=\\frac{12}{11} \\\\ =1.09 \\approx 1.2 \\mathrm{~V} \\end{array}$ বর্তনীটি সাজিয়ে",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t4:q3",
          "sourceTag": "FET 21-22",
          "formulaIndex": 0,
          "formulaLabel": "ও'মের সূত্র"
        },
        {
          "typeId": 20304,
          "prompt": "একটি তড়িৎ কোষের তড়িচ্চালক বল 2.0 V। এর সাথে $10 \\Omega$ একটি রোধক যুক্ত করলে কোষের পাত দুইটির মধ্যে বিভব পার্থক্য দাঁড়ায় 1.6 V। কোষটির অভ্যন্তরীণ রোধ কত?",
          "options": [
            "$0.4 \\Omega$",
            "$2.5 \\Omega$",
            "$1.5 \\Omega$",
            "$0.5 \\Omega$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ও'মের সূত্র",
            "whyThisValue": "আমরা জানি, $\\mathrm{E}=\\mathrm{V}+\\mathrm{Ir}$ $\\begin{array}{l} \\Rightarrow r=\\frac{E-V}{I}=\\frac{E-V}{\\frac{V}{R}}=\\frac{2-1.6}{\\frac{1.6}{10}}=\\frac{0.4}{0.16}=2.5 \\Omega \\ \\therefore r=2.5 \\Omega \\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t4:q4",
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "formulaIndex": 0,
          "formulaLabel": "ও'মের সূত্র"
        },
        {
          "typeId": 20304,
          "prompt": "ওহমের সূত্র নিম্নের কোনটির ক্ষেত্রে প্রযোজ্য নহে?",
          "options": [
            "দিক পরিবর্তী প্রবাহ বর্তনী",
            "পরিবাহী",
            "অর্ধ-পরিবাহী",
            "তাপমাত্রা অপরিবর্তনশীল পরিবাহী"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ও'মের সূত্র",
            "whyThisValue": "ওহমের সূত্র: স্থির তাপমাত্রায় কোনো পরিবাহীর মধ্য দিয়ে প্রবাহিত তড়িৎ প্রবাহের মান দুই প্রান্তের বিভব পার্থক্যের সমানুপাতিক। I=V/R। ∴ ওহমের সূত্র শুধুমাত্র পরিবাহীর ক্ষেত্রে প্রযোজ্য। অর্ধপরিবাহীর ক্ষেত্রে প্রযোজ্য নয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t4:q5",
          "sourceTag": "CU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "ও'মের সূত্র"
        },
        {
          "typeId": 20304,
          "prompt": "একটি বাড়ির মেইন মিটারে 15A-200V চিহ্নিত করা আছে। 30 ওয়াটের সর্বোচ্চ কয়টি বাতি ওই বাড়িতে নিরাপদে ব্যবহার করা যাবে?",
          "options": [
            "55 টি",
            "80 টি",
            "110 টি",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ও'মের সূত্র",
            "whyThisValue": "$n = \\frac{VI}{P} = \\frac{200 \\times 15}{30} = 100$ টি",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t4:q6",
          "sourceTag": "JU A 23-24 SET-N",
          "formulaIndex": 0,
          "formulaLabel": "ও'মের সূত্র"
        },
        {
          "typeId": 20304,
          "prompt": "একটি বৈদ্যুতিক হিটারের প্রান্তদ্বয়ের মধ্যে 1kV বিভব প্রয়োগে 10A প্রবাহ হলে, এর রোধ কত হবে ?",
          "options": [
            "100Ω",
            "1Ω",
            "10Ω",
            "0.1Ω"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ও'মের সূত্র",
            "whyThisValue": "$\\begin{aligned} 1 K V & =1000 \\mathrm{~V} \\\\ I & =\\frac{V}{R} \\\\ R & =\\frac{V}{I} \\\\ R & =\\frac{1000}{10} \\\\ & =100 \\Omega\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t4:q7",
          "sourceTag": "CU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ও'মের সূত্র"
        },
        {
          "typeId": 20304,
          "prompt": "একটি সার্কিটে কত কারেন্ট প্রবাহিত হবে যদি 15 Ohm এর রোধ 3.0 V এর উৎসের প্রান্ত জুড়ে প্রয়োগ করা হয়?",
          "options": [
            "1 A",
            "5 A",
            "0.60 A",
            "0.20 A"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ও'মের সূত্র",
            "whyThisValue": "$\\mathrm{V}=\\mathrm{IR} \\Rightarrow \\mathrm{I}=\\frac{\\mathrm{V}}{\\mathrm{R}}= \\frac{3 \\mathrm{~V}}{15 \\Omega}=0.2 \\mathrm{~A}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t4:q8",
          "sourceTag": "JU A 22-23 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "ও'মের সূত্র"
        },
        {
          "typeId": 20304,
          "prompt": "তাপমাত্রা স্থির থাকলে নিম্নের কোনটি ওহম সূত্র?",
          "options": [
            "V ∝ I",
            "V ∝ IR",
            "V ∝ R",
            "I ∝ V"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ও'মের সূত্র",
            "whyThisValue": "তাপমাত্রা স্থির থাকলে কোনো নির্দিষ্ট পরিবাহীর মধ্য দিয়ে যে তড়িৎ প্রবাহ চলে তা পরিবাহীর দুই প্রান্তের বিভব পার্থক্যের সমানুপাতিক। তাই, I ∝ V",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t4:q9",
          "sourceTag": "RU H 10-11",
          "formulaIndex": 0,
          "formulaLabel": "ও'মের সূত্র"
        },
        {
          "typeId": 20304,
          "prompt": "তড়িৎ প্রবাহ মূলত-",
          "options": [
            "প্রোটনের প্রবাহ",
            "ইলেকট্রনের প্রবাহ",
            "আয়নিক পদার্থের প্রবাহ",
            "গ্যাসের প্রবাহ"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ও'মের সূত্র",
            "whyThisValue": "তড়িৎ প্রবাহ মূলত ইলেকট্রনের প্রবাহ। i=qe",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t4:q10",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "ও'মের সূত্র"
        },
        {
          "typeId": 20304,
          "prompt": "তাপমাত্রা স্থির থাকলে কোন নির্দিষ্ট পরিবাহকের মধ্যে দিয়ে যে তড়িৎ প্রবাহ চলে তা পরিবাহকের দুই প্রান্তের বিভব পার্থক্যের-",
          "options": [
            "ব্যস্থানুপাতিক",
            "বর্গের সমানুপাতিক",
            "সমানুপাতিক",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ও'মের সূত্র",
            "whyThisValue": "আমরা জানি, V=IR, I = $\\frac{V}{R}$ অর্থাৎ I $\\propto V$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t4:q11",
          "sourceTag": "JU A 10-11 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ও'মের সূত্র"
        },
        {
          "typeId": 20304,
          "prompt": "তাপমাত্রা স্থির থাকলে কোনো পরিবাহীর মধ্যে দিয়ে প্রবাহিত তড়িৎ এর মান ঐ পরিবাহীর দুই প্রান্তের বিভব পার্থক্যের কি?",
          "options": [
            "সমানুপাতিক",
            "ব্যস্তনুপাতিক",
            "বর্গের সমানুপাতিক",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ও'মের সূত্র",
            "whyThisValue": "তাপমাত্রা স্থির থাকলে কোনো পরিবাহীর মধ্যে দিয়ে প্রবাহিত তড়িৎ এর মান ঐ পরিবাহীর দুই প্রান্তের বিভব পার্থক্যের সমানুপাতিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t4:q12",
          "sourceTag": "RU F 14-15",
          "formulaIndex": 0,
          "formulaLabel": "ও'মের সূত্র"
        },
        {
          "typeId": 20304,
          "prompt": "একটি অটোমোবাইল হেডলাইট দিয়ে $4.8A$ তড়িৎ প্রবাহিত হয়। এটি দিয়ে $2.0h$ সময়ে কত কুলম্ব চার্জ প্রবাহিত হবে?",
          "options": [
            "$4.0\\times10^4\\ C$",
            "$3.5\\times10^4\\ C$",
            "$1.7\\times10^4\\ C$",
            "$0.35\\times10^{4\\ }C$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ও'মের সূত্র",
            "whyThisValue": "আমরা জানি, চার্জ, $Q = It$ এখানে, $I$ = তড়িৎ প্রবাহ, $t$ = সময় এখন, $\\mathrm{Q}=\\mathrm{It}=4.8 \\times 2 \\times 3600=3.5 \\times 10^{4} \\mathrm{C}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t4:q13",
          "sourceTag": "DU A 05-06",
          "formulaIndex": 0,
          "formulaLabel": "ও'মের সূত্র"
        },
        {
          "typeId": 20304,
          "prompt": "একটি মোটর গাড়ির হেড লাইটের ফিলামেন্ট 5 অ্যাম্পিয়ার তড়িৎ প্রবাহ বহন করে। এর প্রান্ত দ্বয়ের বিভব পার্থক্য 6 ভোল্ট, ফিলামেন্টের রোধ হবে---",
          "options": [
            "৬ ওহম",
            "৩০ ওহম",
            "২.১ ওহম",
            "১.২ ওহম"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ও'মের সূত্র",
            "whyThisValue": "V $=I R \\Rightarrow R=\\frac{V}{I}=\\frac{6}{5}=1.2 \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t4:q14",
          "sourceTag": "RU G 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ও'মের সূত্র"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "p2-ch03-current-electricity:t5",
      "title": "তড়িতশক্তি থেকে তাপ",
      "questions": [
        {
          "typeId": 20305,
          "prompt": "কোন পরিবাহীর প্রবাহের মাত্রা ও প্রবাহ কাল অপরিবর্তিত রেখে রোধ দ্বিগুণ করলে উৎপন্ন তাপ পূর্বেের কত গুণ হবে?",
          "options": [
            "$\\frac{1}{4}$",
            "$\\frac{1}{2}$",
            "$2$",
            "$4$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি থেকে তাপ",
            "whyThisValue": "$H = I^2 Rt$. $I$ ও $t$ স্থির রেখে $R$ দ্বিগুণ করলে $H$ দ্বিগুণ হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t5:q1",
          "sourceTag": "BUP FST 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি থেকে তাপ"
        },
        {
          "typeId": 20305,
          "prompt": "একটি $10\\ \\Omega$ বিশিষ্ট তারের মধ্য দিয়ে $1\\text{ A}$ বিদ্যুৎ প্রবাহিত হলে প্রতি সেকেন্ডে কাজের পরিমাণ কত?",
          "options": [
            "$100\\text{ J}$",
            "$50\\text{ J}$",
            "$20\\text{ J}$",
            "$10\\text{ J}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি থেকে তাপ",
            "whyThisValue": "প্রদত্ত মানসমূহ: রোধ, $R = 10\\ \\Omega$, তড়িৎ প্রবাহমাত্রা, $I = 1\\text{ A}$, সময়, $t = 1\\text{ s}$, কাজের পরিমাণ বা ব্যয়িত শক্তি, $W = ?$ সূত্র: আমরা জানি, বৈদ্যুতিক কাজ বা শক্তি, $W = I^2Rt$ সমাধান: $W = (1\\text{ A})^2 \\times 10\\ \\Omega \\times 1\\text{ s} = 1 \\times 10 \\times 1\\text{ J} = 10\\text{ J}$ সঠিক উত্তর: (D) $10\\text{ J}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t5:q2",
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি থেকে তাপ"
        },
        {
          "typeId": 20305,
          "prompt": "If current of $2 \\mathrm{~A}$ flows trough the $50 \\Omega$ resistor for 100 sec, how much water temperature wil reach $100^{\\circ} \\mathrm{C}$ at $0^{\\circ} \\mathrm{C}$ ?",
          "options": [
            "$0.0476 \\mathrm{~kg}$",
            "$0.0647 \\mathrm{~kg}$",
            "$0.0764 \\mathrm{~kg}$",
            "$0.0876 \\mathrm{~kg}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি থেকে তাপ",
            "whyThisValue": "$\\begin{aligned} & W=m S \\Delta \\theta \\ \\Rightarrow & P t=m S \\Delta \\theta \\ \\Rightarrow & I^{2} R t=m S \\Delta \\theta \\ \\Rightarrow & (2)^{2} \\times 50 \\times 100=m \\times 4200 \\times(100-0) \\ \\Rightarrow & m=0.047 \\mathrm{~kg}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t5:q3",
          "sourceTag": "FET 22-23",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি থেকে তাপ"
        },
        {
          "typeId": 20305,
          "prompt": "একটি 100 ওহম রোধের হিটার 2.5 কেজি পানিতে ডুবানো আছে। হিটারের বিদ্যুৎ 5 অ্যাম্পিয়ার হলে পানির তাপমাত্রা 24 ডিগ্রী বাড়াতে কত সময় লাগবে?",
          "options": [
            "100 s",
            "1247 s",
            "10 min",
            "20 min"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি থেকে তাপ",
            "whyThisValue": "$\\begin{array}{l}m s \\Delta \\theta=I^{2} R t \\\\ t=\\frac{m s \\Delta \\theta}{I^{2} R}\\end{array} = \\frac{2.5 \\times 4200 \\times 24}{5^{2} \\times 100} = 100.8\\mathrm{~S} \\approx 100 \\mathrm{~S}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t5:q4",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি থেকে তাপ"
        },
        {
          "typeId": 20305,
          "prompt": "কোনটি জুলের তাপীয় ক্রিয়ার সূত্র?",
          "options": [
            "$H \\propto I^2$",
            "$H \\propto R$",
            "$H \\propto I^2 Rt$",
            "উপরের সবগুলো"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি থেকে তাপ",
            "whyThisValue": "বিজ্ঞানী জুলের তড়িৎ প্রবাহের তাপীয় ক্রিয়া সম্পর্কিত সূত্রগুলো হলো: ১. প্রবাহের সূত্র: পরিবাহীর রোধ $(R)$ এবং তড়িৎ প্রবাহের সময় $(t)$ অপরিবর্তিত থাকলে, উৎপন্ন তাপ তড়িৎ প্রবাহের বর্গের সমানুপাতিক $(H \\propto I^{2})$। ২. রোধের সূত্র: তড়িৎ প্রবাহমাত্রা $(I)$ এবং সময় $(t)$ অপরিবর্তিত থাকলে, উৎপন্ন তাপ পরিবাহীর রোধের সমানুপাতিক $(H \\propto R)$। ৩. সময়ের সূত্র: তড়িৎ প্রবাহমাত্রা $(I)$ এবং রোধ $(R)$ অপরিবর্তিত থাকলে, উৎপন্ন তাপ প্রবাহের সময়ের সমানুপাতিক $(H \\propto t)$। এই তিনটি সূত্রকে একত্রে সমন্বয় করে লেখা যায়: $H \\propto I^{2}Rt$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t5:q5",
          "sourceTag": "KhU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি থেকে তাপ"
        },
        {
          "typeId": 20305,
          "prompt": "$10\\ \\Omega$ রোধে $2\\text{ A}$ তড়িৎ প্রবাহ $5\\text{ s}$ ধরে চলল। উৎপন্ন তাপের পরিমাণ কত জুল?",
          "options": [
            "$100\\text{ J}$",
            "$25\\text{ J}$",
            "$200\\text{ J}$",
            "$400\\text{ J}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি থেকে তাপ",
            "whyThisValue": "প্রদত্ত মানসমূহ: $R=10\\ \\Omega$, $I=2\\ \\text{A}$, $t=5\\ \\text{s}$, উৎপন্ন তাপ, $H=?$ সূত্র: $H=I^2Rt$ সমাধান: $\\begin{aligned} H&=(2\\\\ \\text{A})^2\\times(10\\ \\Omega)\\times(5\\\\ \\text{s})\\\\ &=4\\times10\\times5\\\\ \\text{J}\\\\ &=200\\\\ \\text{J} \\end{aligned}$ উৎপন্ন তাপের পরিমাণ $200\\ \\text{J}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t5:q6",
          "sourceTag": "JU 25-26 (A Unit-Set Q)",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি থেকে তাপ"
        },
        {
          "typeId": 20305,
          "prompt": "কোনো বৈদ্যুতিক হিটার 110 ভোল্ট সরবরাহ লাইনের সাথে যুক্ত করলে 5 A প্রবাহ নেয়। এক মিনিট সময়ে ঐ হিটার কত জুল তাপ উৎপন্ন করবে?",
          "options": [
            "330 J",
            "3300 J",
            "300 J",
            "33000 J"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি থেকে তাপ",
            "whyThisValue": "Q = I²Rt = VIt = 110 x 5 x 60 = 33000 J",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t5:q7",
          "sourceTag": "JU A 24-25 [Set : 4",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি থেকে তাপ"
        },
        {
          "typeId": 20305,
          "prompt": "দুইটি তারের উপাদান ও ভর সমান, কিন্তু একটির দৈর্ঘ্য অপরটির চার গুণ। প্রতিটি তারের দুই প্রান্তের বিভব পার্থক্য সমান হলে, তার দুইটিতে উৎপন্ন তাপের অনুপাত হবে-",
          "options": [
            "1 : 4",
            "1 : 10",
            "1 : 16",
            "1 : 14"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি থেকে তাপ",
            "whyThisValue": "যেহেতু তারটির উপাদান ও ভর সমান তাই আয়তন সমান হবে। আবার $L_1 = 4L_2$। অর্থাৎ, $A_1L_1 = A_2L_2 \\Rightarrow \\frac{A_2}{A_1} = 4$ যেহেতু তারের দুই প্রান্তের বিভব পার্থক্য সমান তাই $Q = \\frac{V^2}{R}t$ $\\therefore \\frac{Q_1}{Q_2} = \\frac{R_2}{R_1} = \\frac{\\rho L_2}{A_2} \\times \\frac{A_1}{\\rho L_1} = \\frac{1}{16} \\therefore \\frac{Q_1}{Q_2} = \\frac{1}{16} = 1 : 16$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t5:q8",
          "sourceTag": "JU A 24-25 SET-10",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি থেকে তাপ"
        },
        {
          "typeId": 20305,
          "prompt": "কোন পরিবাহীর রোধ 25Ω। এর মধ্য দিয়ে 1A প্রবাহ 2.5 মিনিট কাল প্রবাহিত হলে কত ক্যালরী তাপ উৎপন্ন হয়?",
          "options": [
            "600Cal",
            "300Cal",
            "900Cal",
            "12Cal"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি থেকে তাপ",
            "whyThisValue": "এখানে, $I = 1\\text{A}$, $R = 25 ;\\Omega$, $t = 2.5 \\text{ min} = 150 \\text{ s}$, $H = ?$ আমরা জানি, $H = I^{2} R t = 1^{2} \\times 25 \\times 150 = 3750 \\text{ J}$ আবার, $1 \\text{ J} = 0.24 \\text{ cal}$ $\\therefore H = 0.24 \\times 3750 = 900 \\text{ cal}$.",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t5:q9",
          "sourceTag": "BUP FST 17-18",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি থেকে তাপ"
        },
        {
          "typeId": 20305,
          "prompt": "কোন পরিবাহীর মধ্য দিয়ে তড়িৎ প্রবাহের ফলে উৎপন্ন তাপের রাশিমালা.....।",
          "options": [
            "H=I2RT",
            "H=R2Vt",
            "H=IRt",
            "H=V2Rt"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি থেকে তাপ",
            "whyThisValue": "তড়িৎ প্রবাহের ফলে উৎপন্ন তাপের রাশিমালা: $\\mathrm{H}=\\mathrm{VIt}=\\frac{\\mathrm{V}^{2}}{\\mathrm{R}} \\mathrm{t}=\\mathrm{I}^{2} \\mathrm{Rt}=\\mathrm{Pt}$ জুল",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t5:q10",
          "sourceTag": "CU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি থেকে তাপ"
        },
        {
          "typeId": 20305,
          "prompt": "100 $\\Omega$ রোধবিশিষ্ট কোন পরিবাহীর মধ্যে দিয়ে 5.25 সেকেন্ড ধরে 2A তড়িৎ প্রবাহ প্রেরণ করলে উৎপন্ন তাপের পরিমাণ কত?",
          "options": [
            "250 cal",
            "1050 cal",
            "2100 cal",
            "500 cal"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি থেকে তাপ",
            "whyThisValue": "উৎপন্ন তাপ, $Q = i^{2}Rt = 100 \\times 5.25 \\times 2^{2} = 2100$ J $=\\frac{2100}{4.2}$ cal $=$ 500 cal",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t5:q11",
          "sourceTag": "JU A 23-24 SET-L",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি থেকে তাপ"
        },
        {
          "typeId": 20305,
          "prompt": "একই রকম দুটি হীটারের কয়েলকে প্রথমে শ্রেণী ও পরে সমাক্তরাল সমবায়ে সংযােগ করা হলাে। 100V সাের্সের সাথে যুক্ত করলে তাদের মধ্যে (শ্রেণী ও সমান্তরাল সমবায়ে) উৎপাদিত তাপের অনুপাত কত?",
          "options": [
            "1:2",
            "2:1",
            "4:1",
            "1:5"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি থেকে তাপ",
            "whyThisValue": "ধরি, হীটারের কয়লার রোধ, $R$, শ্রেণীতে যুক্ত উৎপাদিত তাপ, $H_s$, সমান্তরালে যুক্ত উৎপাদিত তাপ, $H_p$। এখন, $H_s : H_p = ?$ সিরিজ সংযোগে রোধ, $R_{S}=2 R$ সমান্তরাল সংযোগে রোধ, $R_{p}=\\frac{R}{2}$ সুতরাং, $\\frac{H_{s}}{H_{p}}=\\frac{I^{2}(2 R) t}{I^{2}(R / 2) t} \\Rightarrow \\frac{H_{S}}{H_{p}}=\\frac{4}{1} \\therefore H_{s}: H_{p}=4: 1$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t5:q12",
          "sourceTag": "RU C 20-21 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি থেকে তাপ"
        },
        {
          "typeId": 20305,
          "prompt": "1 KW ক্ষমতার একটি ইলেকট্রিক কেটলিতে গ্রীষ্মকালে 1 লিটার পানি 5 মিনিটে ফুটে। শীতকালে একই পরিমাণ পানি ফুটতে 1 মিনিট সময় বেশি লাগে। শীতকালে কেটলিতে কত ভাগ তাপ উৎপন্ন হয়-",
          "options": [
            "3.6 × 10⁵ J",
            "3.0 × 10⁵ J",
            "3.6 KJ",
            "3.0 KJ"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি থেকে তাপ",
            "whyThisValue": "শীতকালে কেটলীতে উৎপন্ন তাপ, $\\begin{aligned} \\mathrm{H} & =\\mathrm{ms} \\Delta \\theta=\\mathrm{P} \\times \\mathrm{t} \\\\ & =1000 \\times 6 \\times 60[\\mathrm{t}=6 \\mathrm{~min}] \\\\ & =3.6 \\times 10^{5} \\mathrm{~J} \\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t5:q13",
          "sourceTag": "JU A 21-22 SET M",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি থেকে তাপ"
        },
        {
          "typeId": 20305,
          "prompt": "R রোধ বিশিষ্ট পরিবাহির ভিতর দিয়ে t সময়ব্যাপী I পরিমান বিদ্যুৎ প্রবাহ চালনা করলে পরিবাহিতে উদ্ভূত তাপের পরিমান কত?",
          "options": [
            "IRt",
            "I²Rt",
            "IR²t",
            "IR/t"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি থেকে তাপ",
            "whyThisValue": "আমরা জানি, প্রবাহমাত্রা, $I=\\frac{Q}{t}$ বা, $Q=I t$ $\\therefore \\mathrm{W}=\\text{VIt}$ সুতরাং কোনো পরিবাহীর দুই প্রান্তের বিভব পার্থক্য v ভোল্ট হলে এবং তার মধ্য দিয়ে I অ্যাম্পিয়ার তড়িৎ প্রবাহ t সে. সময় ব্যাপী চালালে ব্যয়িত তড়িৎ শক্তি W এর মান হবে VIt জুল। তড়িৎ প্রবাহ পরিবাহীর রোধ অতিক্রম করার সময় এই কাজ তাপশক্তিতে রূপান্তরিত হয়। উৎপন্ন তাপ H হলে, $\\mathrm{H}=\\mathrm{W}$ জুল হয়। বা, $\\mathrm{H}=$ VIt জুল ….(3a) আবার ও'মের সূত্র (Ohm's Law) থেকে আমরা জানি, V = IR $\\mathrm{H}=\\mathrm{IR} \\times \\mathrm{It}=\\mathrm{I}^{2} \\mathrm{Rt}$ জুল …….(3b) $\\mathrm{I}=\\frac{\\mathrm{V}}{\\mathrm{R}}$ এই মান সমীকরণ 3.1(b)-এ বসিয়ে পাই, $\\mathrm{H}=\\left(\\frac{\\mathrm{V}}{\\mathrm{R}}\\right)^{2} \\times \\mathrm{Rt}=\\frac{\\mathrm{V}^{2}}{\\mathrm{R}} t$ জুল ……(3c) আমরা জানি বৈদ্যুতিক ক্ষমতা $\\mathrm{P}=\\mathrm{VI}$ সমীকরণ 3.1(a) থেকে পাই, $\\mathrm{H}=\\mathrm{Pt}$ …..(3d) $\\therefore \\mathrm{H}=\\mathrm{VIt}=\\mathrm{I}^{2} \\mathrm{Rt}$ যা, $\\frac{\\mathrm{V}^{2}}{\\mathrm{R}} t=\\mathrm{Pt}$ জুল এটিই উৎপন্ন তাপের (Generated Heat) হিসাব।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t5:q14",
          "sourceTag": "CU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি থেকে তাপ"
        },
        {
          "typeId": 20305,
          "prompt": "100 W ক্ষমতা সম্পন্ন একটি হিটারে 2 kg ভরের একটি কপারের খন্ডকে 40s যাবৎ তাপ দেওয়া হলে খণ্ডটির তাপমাত্রা কত বৃদ্ধি হবে ? কপারের (Copper) আপেক্ষিক তাপ (specific heat capacity) 385 J/kg°C হিসাবে ধরা হয়।",
          "options": [
            "5K",
            "10K",
            "20K",
            "50K"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি থেকে তাপ",
            "whyThisValue": "$ms\\Delta\\theta=Pt\\Rightarrow\\Delta\\theta=\\frac{Pt}{ms}=\\frac{100\\times40}{2\\times385}\\Rightarrow\\Delta\\theta=5K$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t5:q15",
          "sourceTag": "DU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি থেকে তাপ"
        },
        {
          "typeId": 20305,
          "prompt": "তাপ- তড়িৎ প্রবাহের জন্য কোনটির দরকার নেই?",
          "options": [
            "দুটি ভিন্ন ধাতু",
            "ব্যাটারী",
            "বদ্ধ বর্তনী",
            "দুটি সংযোগস্থলের ভিন্ন তাপমাত্রা"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি থেকে তাপ",
            "whyThisValue": "দুটি ভিন্ন ধাতুর তৈরি দুটি তারের প্রান্ত পরস্পর সংযুক্ত করে বর্তনী তৈরি করে সংযোগস্থল দুটিকে ভিন্ন তাপমাত্রায় রাখলে উষ্ণতার পার্থক্যের দরুন একটি তড়িচ্চালক শক্তির উদ্ভব হয় এবং বর্তনীতে তড়িৎপ্রবাহের সৃষ্টি হয়। এই ক্রিয়াকে সিবেক ক্রিয়া বলে। এক্ষেত্রে কোন ব্যাটারী বা বৈদ্যুতিক সংযোগের প্রয়োজন হয় না।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t5:q16",
          "sourceTag": "RU C 13-14",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি থেকে তাপ"
        },
        {
          "typeId": 20305,
          "prompt": "অসমভাবে উত্তপ্ত কোন পরিবাহিকে তড়িৎ প্রবাহ চালনা করলে পরিবাহকের কোথাও তাপের উদ্ভব এবং কোথাও তাপের শোষণ হয় একে বলে-",
          "options": [
            "পোলশিয়ার ক্রিয়া",
            "থমসন ক্রিয়া",
            "জুলের সূত্র",
            "সিবেক ক্রিয়া"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি থেকে তাপ",
            "whyThisValue": "পোলশিয়ার ক্রিয়া : তাপযুগলের সংযোগ স্থলের তাপমাত্রা সমান হলে পরিবাহকে বিদ্যুৎ প্রবাহ চালনা করলে একটি সংযোগস্থলে তাপের শোষণ হয় ও অপরটিতে তাপের উদ্ভব হয়। থমসন ক্রিয়া : অসমভাবে উত্তপ্ত কোন পরিবাহকে তড়িৎ প্রবাহ চালনা করলে পরিবাহকের কোথাও তাপের উদ্ভব হয় ও কোথাও তাপের শোষণ হয়। সিবেক ক্রিয়া : অসম তাপমাত্রায় পরিবাহকে তাপমাত্রার পার্থক্যের জন্য দুই সংযোগস্থলের সংযোগে বিভব পার্থক্যের অসমতা দেখা যায়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t5:q17",
          "sourceTag": "JU A 10-11 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি থেকে তাপ"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "p2-ch03-current-electricity:t6",
      "title": "তড়িতশক্তি ও ক্ষমতা",
      "questions": [
        {
          "typeId": 20306,
          "prompt": "একটি বাসায় $250\\text{ W}$ টিভি $1\\text{ h}$ চলে এবং একটি $2000\\text{ W}$ ওভেন $15\\text{ min}$ চললে কোনটি সঠিক?",
          "options": [
            "টিভির শক্তি $= 2 \\times$ ওভেনের শক্তি",
            "ওভেনের শক্তি $= 2 \\times$ টিভির শক্তি",
            "টিভির শক্তি $= 4 \\times$ ওভেনের শক্তি",
            "ওভেনের শক্তি $= 4 \\times$ টিভির শক্তি"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "প্রদত্ত মানসমূহ: টিভির ক্ষমতা, $P_{\\text{TV}} = 250\\text{ W}$ টিভির চলার সময়, $t_{\\text{TV}} = 1\\text{ h}$ ওভেনের ক্ষমতা, $P_{\\text{oven}} = 2000\\text{ W}$ ওভেনের চলার সময়, $t_{\\text{oven}} = 15\\text{ min}$ সূত্র: ব্যয়িত শক্তি $E = P \\times t$ সমাধান: প্রথমে টিভির ব্যয়িত শক্তি নির্ণয় করি: $E_{\\text{TV}} = P_{\\text{TV}} \\times t_{\\text{TV}}$ $E_{\\text{TV}} = 250\\text{ W} \\times 1\\text{ h} = 250\\text{ Wh}$ এবার ওভেনের ব্যয়িত শক্তি নির্ণয় করি। প্রথমে সময়কে ঘণ্টায় রূপান্তর করতে হবে: $t_{\\text{oven}} = 15\\text{ min} = \\frac{15}{60}\\text{ h} = \\frac{1}{4}\\text{ h}$ $E_{\\text{oven}} = P_{\\text{oven}} \\times t_{\\text{oven}}$ $E_{\\text{oven}} = 2000\\text{ W} \\times \\frac{1}{4}\\text{ h} = 500\\text{ Wh}$ এখন টিভির শক্তি এবং ওভেনের শক্তির মধ্যে সম্পর্ক স্থাপন করি: আমরা দেখতে পাচ্ছি যে: $E_{\\text{oven}} = 500\\text{ Wh}$ $E_{\\text{TV}} = 250\\text{ Wh}$ সুতরাং, $E_{\\text{oven}} = 2 \\times E_{\\text{TV}}$ $500\\text{ Wh} = 2 \\times 250\\text{ Wh}$ অতএব, ওভেনের শক্তি টিভির শক্তির দ্বিগুণের সমান। সঠিক উত্তর: (B) ওভেনের শক্তি $= 2 \\times$ টিভির শক্তি",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q1",
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "40 ওয়াটের একটি বাল্বকে 220 ভোল্ট লাইনে সংযুক্ত করা হলে এর মধ্য দিয়ে কি পরিমাণ বিদ্যুৎ প্রবাহিত হবে?",
          "options": [
            "0.5 অ্যাম্পিয়ার",
            "0.18 অ্যাম্পিয়ার",
            "2.0 অ্যাম্পিয়ার",
            "5.5 অ্যাম্পিয়ার"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "এখানে, আমাদের একটি $40$ ওয়াটের বাল্বের মধ্য দিয়ে প্রবাহিত বিদ্যুৎ প্রবাহের পরিমাণ নির্ণয় করতে হবে যা $220$ ভোল্টের লাইনে সংযুক্ত। আমরা জানি, বৈদ্যুতিক ক্ষমতার সূত্রটি হলো: $P = V \\times I$ যেখানে, $P$ = ক্ষমতা (ওয়াট) $V$ = ভোল্টেজ (ভোল্ট) $I$ = বিদ্যুৎ প্রবাহ (অ্যাম্পিয়ার) প্রদত্ত মানগুলো হলো: $P = 40 \\text{ W}$ $V = 220 \\text{ V}$ আমরা $I$ এর মান নির্ণয় করতে চাই। সূত্রটি পুনর্বিন্যাস করে পাই: $I = \\frac{P}{V}$ মানগুলো বসিয়ে পাই: $I = \\frac{40 \\text{ W}}{220 \\text{ V}}$ $I \\approx 0.1818 \\text{ A}$ প্রায়, $I \\approx 0.18 \\text{ A}$ সুতরাং, বাল্বটির মধ্য দিয়ে $0.18$ অ্যাম্পিয়ার বিদ্যুৎ প্রবাহিত হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q2",
          "sourceTag": "CU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "এক কিলোওয়াট ঘন্টা = কত জুল?",
          "options": [
            "$3.6\\times10^8$",
            "$3.6\\times10^{-6}$",
            "$3.6\\times10^6$",
            "$3.6\\times10^7$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "1kWh = 1000W×3600sec = 36×10⁵J =3.6×10⁶J",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q3",
          "sourceTag": "DB 16",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "যন্ত্রের (machine) ক্ষমতা প্রকাশ করা যায় নিচের কোনটি দিয়ে?",
          "options": [
            "mv",
            "pv",
            "Fv",
            "FS"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "ক্ষমতা (Power) হলো কাজ করার হার, অর্থাৎ প্রতি একক সময়ে কৃত কাজ। ক্ষমতাকে বল (F)- এবং বেগ (v)-এর গুণফল হিসাবেও প্রকাশ করা যায়, অর্থাৎ $P = Fv$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q4",
          "sourceTag": "Jnu A 24-25(Shift-1)",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি বাড়ির মেইন মিটারে 5 amp - 220 volt চিহ্নিত করা আছে। ঐ বাড়িতে নিরাপদভাবে 100 watts এর ক'টি বাল্ব ব্যবহার করা যাবে?",
          "options": [
            "11",
            "10",
            "20",
            "22"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "মেইন মিটারের সর্বোচ্চ ক্ষমতা ($P_{max}$): আমরা জানি, বৈদ্যুতিক ক্ষমতা $P = V \\times I$ এখানে: বিভব পার্থক্য ($V$) = 220 volt তড়িৎ প্রবাহ ($I$) = 5 amp $\\therefore P_{max} = 220 \\times 5 = 1100$ watt একটি বাল্বের ক্ষমতা ($P_{bulb}$) = 100 watt ধরি, ঐ বাড়িতে নিরাপদভাবে $n$ টি বাল্ব ব্যবহার করা যাবে। $\\therefore n \\times 100 = 1100 \\Rightarrow n = \\frac{1100}{100} \\Rightarrow n = 11$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q5",
          "sourceTag": "CU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি 1200W হিটারকে 120V লাইনে 1 ঘন্টার জন্য সংযুক্ত করা হলো। ঐ হিটারে বিদ্যুৎ প্রবাহ কত হবে?",
          "options": [
            "5 A",
            "360 A",
            "1 A",
            "10 A"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$P = VI \\Rightarrow 1200 = 120 \\times I \\Rightarrow I = 10 \\text{ A}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q6",
          "sourceTag": "GST A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "যদি 100 W এর একটি কম্পিউটার এক ঘণ্টা কাজ করে তবে কী পরিমাণ শক্তি খরচ হয়?",
          "options": [
            "0.1 kWh",
            "1 kWh",
            "10 kWh",
            "0.01 kWh"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "শক্তি, $\\mathrm{E}=100 \\mathrm{~W} \\times 1 \\mathrm{~h}=100 \\mathrm{~Wh}=0.1 \\mathrm{kWh}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q7",
          "sourceTag": "CU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি বাড়ির বৈদ্যুতিক মিটারে “10 A-220 V” লেখা আছে। কতগুলো 40 W এর বাতি নিরাপদে লাগানো যাবে ?",
          "options": [
            "35",
            "45",
            "55",
            "65"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "প্রদত্ত তথ্য অনুযায়ী, বাড়ির বৈদ্যুতিক মিটারে “10 A-220 V” লেখা আছে। এই তথ্যে আমরা নিম্নোক্ত বিষয়গুলি জানতে পারি: সর্বোচ্চ ভোল্টেজ $V = 220$ V সর্বোচ্চ কারেন্ট $I = 10$ A প্রত্যেক বাতির ক্ষমতা $P = 40$ W বৈদ্যুতিক শক্তি হিসাব করার সূত্র: $P = IV$ যেখানে $I$ হলো কারেন্ট এবং $V$ হলো ভোল্টেজ। সর্বোচ্চ বৈদ্যুতিক শক্তি যা মিটারে ব্যবহার করা যেতে পারে: $P_{\\text{max}} = 10 \\times 220 = 2200 , \\text{W}$ এখন, কতগুলো 40 W এর বাতি লাগানো যাবে তা পাওয়ার জন্য: সর্বোচ্চ সম্ভাব্য বাতির সংখ্যা: $n = \\frac{P_{\\text{max}}}{P} = \\frac{2200}{40} = 55$ অতএব, সর্বোচ্চ 55টি 40 W এর বাতি নিরাপদে লাগানো যাবে। সঠিক উত্তর: 55",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q8",
          "sourceTag": "GST A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "কোনো বাড়ির মেইন মিটারে 6 A-220 V চিহ্নিত করা আছে। কতগুলো 60 Watt এর বাতি ঐ বাড়িতে নিরাপত্তার সাথে ব্যবহার করা যাবে?",
          "options": [
            "$10$",
            "$22$",
            "$40$",
            "$4$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$P = VI = 220 \\times 6 = 1320; \\therefore N = \\frac{1320}{60} = 22$টি।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q9",
          "sourceTag": "JU A 24-25 SET-2",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি বৈদ্যুতিক বাল্বকে ‘40 W – 200 V' চিহ্নিত করা আছে। বাল্বটির রোধ কত?",
          "options": [
            "800 Ω",
            "5 Ω",
            "1000 Ω",
            "8000 Ω"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "দেয়া আছে $$\\begin{array}{l} P=40 \\mathrm{~W} \\\\ V=200 \\mathrm{~V} \\end{array}$$ জানি, $$\\begin{aligned} P & =\\frac{V^{2}}{R} \\ \\Rightarrow R & =\\frac{(200)^{2}}{40} \\Omega \\ \\therefore R & =1000 \\Omega \\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q10",
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি 220-44 W বাল্বের মধ্য দিয়ে প্রতি সেকেন্ডে কি পরিমাণ তড়িৎ প্রবাহিত হবে?",
          "options": [
            "0.002A",
            "2A",
            "0.2A",
            "5A"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$$\\begin{aligned} P & =V I \\\\ 44 & =220 I \\ \\Rightarrow I & =0.2 \\mathrm{~A}\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q11",
          "sourceTag": "JnU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি 220V-44W বাল্বের মধ্য দিয়ে কী পরিমাণ তড়িৎ প্রবাহিত হবে?",
          "options": [
            "0.5A",
            "0.2 A",
            "2A",
            "0A"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "এখানে, বিভব পার্থক্য, V=220V ক্ষমতা, P=44W তড়িৎ প্রবাহ, I=? $$\\begin{aligned} P & =V I \\ \\Rightarrow I & =\\frac{44}{220} \\\\ & =0.2 \\mathrm{~A}\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q12",
          "sourceTag": "PUST A 17-18, BUP FST 20-21",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "100 W -এর 5 টি বাতি দিনে 8 ঘণ্টা জ্বললে মে মাসে কত kW-h বিদ্যুৎ ব্যয় হবে?",
          "options": [
            "12",
            "24",
            "120",
            "124"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "মে মাস = 31 দিনে বিদ্যুৎ ব্যয় হবে = (100×5×8×31)/1000 = 124kWh",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q13",
          "sourceTag": "GST A 22-23",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "2.2 kw হিটার 220V সরবরাহে কি পরিমান কারেন্ট প্রবাহিত হবে?",
          "options": [
            "11 A",
            "10 A",
            "0 A",
            "2.2 A"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$P=V I \\Rightarrow I=\\frac{P}{V}=\\frac{2.2 \\times 10^{3}}{220}=10 A$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q14",
          "sourceTag": "CU A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি ব্যাটারির মধ্যে তড়িৎ প্রবাহ। দ্বারা প্রকাশ করা হয়। ঐ ব্যাটারির তড়িৎচালক বল, এর দুই প্রান্তের বিভব পার্থক্যের সমান কখন হবে?",
          "options": [
            "সবসময়",
            "কখনোই না",
            "শুধুমাত্র যখন i=0",
            "শুধুমাত্র যখন i= ধ্রুবক"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "তড়িচ্চালক বল $\\mathrm{E}=\\mathrm{V}+\\mathrm{ir} ; \\mathrm{E}=\\mathrm{V}[\\mathrm{i}=0]$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q15",
          "sourceTag": "DU A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "1 B.O.T unit= ?",
          "options": [
            "$56\\times10^5$",
            "$36\\times10^5$",
            "$35\\times10^5$",
            "$55\\times10^5$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "(B.O.T) বোর্ড অব ট্রেড ইউনিট। 1 B.O.T Unit = 1 kWh $=1000\\text{Wh}=1000\\times3600=36\\times10^5$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q16",
          "sourceTag": "BUP FST 19 20",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "কোন বাড়ির মেইন মিটারে 8A - 200V লেখা আছে। ঐ বাড়িতে 40 টি বাতি নিরাপত্তার সাথে ব্যবহার করতে হলে প্রতিটি বাতির ক্ষমতা কত W হবে?",
          "options": [
            "40",
            "50",
            "60",
            "70"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$$\\begin{aligned} P & =200 \\times 8 \\\\ & =1600 \\mathrm{~W} \\end{aligned}$$ $\\therefore$ প্রতিটি বাতির ক্ষমতা, $P^{\\prime}=\\frac{1600}{40}=40 \\mathrm{~W}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q17",
          "sourceTag": "GST A 21-22, প্রামাণিক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি বৈদ্যুতিক ইঞ্জিনে 220 V এবং 1200 Watt লেখা আছে। যদি প্রতি ইউনিট বিদ্যুৎ শক্তির মূল্য 2.50 টাকা হয়, তাহলে ইঞ্জিনটি 2 ঘন্টা চালালে কত খরচ পড়বে?",
          "options": [
            "5 টাকা",
            "6 টাকা",
            "7.2 টাকা",
            "8 টাকা"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$W = Pt = 1200 \\times 2 = 2400$ watt hr $= 2.4$ kWhr 1 unit বিদ্যুৎ $= 1$ kWhr. এর মূল্য $= 2.5$ টাকা $\\therefore 2.4$ unit বিদ্যুৎ এর মূল্য $= 2.4 \\times 2.5 = 6$ টাকা",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q18",
          "sourceTag": "JU A 23-24 SET-I",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি বৈদ্যুতিক হিটার 220 V সরবরাহ লাইন থেকে 255 mA বিদ্যুৎ গ্রহণ করে। হিটারটি 700 ঘণ্টা ব্যবহার করলে কত শক্তি ব্যয় হবে?",
          "options": [
            "27.5 KWh",
            "4.5 KWh",
            "39.27 KWh",
            "26.47 KWh"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$$\\begin{aligned} E & =P t \\\\ & =V I t \\\\ & =\\frac{220 \\times 255 \\times 10^{-3} \\times 700}{1000} \\\\ & =39.27 \\mathrm{~kWh}\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q19",
          "sourceTag": "KUET 16-17",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "কোন রাশির একক কিলোওয়াট ঘন্টা (k-Wh).",
          "options": [
            "আধান",
            "শক্তি",
            "প্রবাহ",
            "ক্ষমতা"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "শক্তি রাশির একক কিলোওয়াট ঘন্টা (k-Wh) As, W=Pt",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q20",
          "sourceTag": "CU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "\"তড়িৎচালক বল আসলে বল নয়\" উহা-",
          "options": [
            "মিথ্যা কারণ এর একক নিউটন",
            "শক্তি কারণ এটা দ্বারা কাজ পরিমাপ করা যায়",
            "কখনো বলের ন্যায় আচরণ করে, সকল সময় নয়",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "আমরা জানি, তড়িচ্চালক বল বা বিভব = $V = \\frac{W}{q}$ বা, $V = \\frac{W}{q}$ ; অর্থাৎ, এটি প্রতি কুলম্ব চার্জের জন্য কৃতকাজকে বোঝায়। আবার আমরা এটাও জানি যে, কৃতকাজ = ব্যয়িত শক্তি। সুতরাং, তড়িচ্চালক বল আসলে একটি শক্তি। মূল ব্যাখ্যায় খালি ভগ্নাংশ ছিল, যা $W/q$ হবে; তড়িচ্চালক বল একক আধানের কৃতকাজ/শক্তি (একক $\\text{J C}^{-1}$ বা $\\text{V}$), কেবল 'শক্তি' নয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q21",
          "sourceTag": "JU A 21-22 SET F",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি বৈদ্যুতিক বাল্বের গায়ে লেখা আছে 220V এবং 100W | বাল্বটির রোধ কত?",
          "options": [
            "2.2 $\\Omega$",
            "400 $\\Omega$",
            "484 $\\Omega$",
            "200 $\\Omega$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$P=\\frac{V^{2}}{R} \\Rightarrow R=\\frac{(220)^{2}}{100}=484 \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q22",
          "sourceTag": "CU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "1 MW সমান কত?",
          "options": [
            "$10^6\\text{ W}$",
            "$10^6\\text{ J/s}$",
            "$1000\\text{ kW}$",
            "সবগুলো"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$1 \\mathrm{MW}=10^{6} \\mathrm{w}=10^{6} \\mathrm{Js}^{-1}=10^{3} \\mathrm{kw}=1000 \\mathrm{~kW}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q23",
          "sourceTag": "JU A 21-22 SET M",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "১ কিলো ওয়াট ঘণ্টা সমান কত জুল?",
          "options": [
            "$3.6 \\times 10^6\\text{ J}$",
            "$3.6 \\times 10^5\\text{ J}$",
            "$3.6 \\times 10^7\\text{ J}$",
            "$3.9 \\times 10^6\\text{ J}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "1 কিলোওয়াট ঘন্টা = 1 কিলোওয়াট $\\times 1$ ঘন্টা $$\\begin{array}{l} =1000 \\times 1 \\text{hr} \\\\ =1000 / \\times(60 \\times 60) \\\\ =3.6 \\times 10^{6} \\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q24",
          "sourceTag": "JGCC 24, BCC 24, CU A 11-12, HSTU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "100 ওয়াটের একটি বৈদ্যুতিক বাতি প্রতিদিন 5 ঘণ্টা করে জ্বালানো হয়। প্রতি কিলোওয়াট ঘণ্টা বৈদ্যুতিক শক্তির মূল্য 2 টাকা হলে 30 দিনে কত খরচ পড়বে?",
          "options": [
            "20 টাকা",
            "30 টাকা",
            "40 টাকা",
            "80 টাকা"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "100W একটি বাতি 5 ঘন্টা জ্বলে, এক মাসের মোট কাজ, W=100×5×30 =15000Wh=15Kwh 1kwh=2tk সুতরাং, বিল =15×2=30tk Shortcut: মাসিক বিদ্যুৎ বিল $=\\frac{30}{1000}$ PNTb [এখানে, P = ক্ষমতা, N = বাতির সংখ্যা, T = সময়, b = প্রতি ইউনিটের মূল্য] $\\therefore \\text{Bill}=\\frac{30}{1000} \\times 100 \\times 1 \\times 5 \\times 2=30 $",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q25",
          "sourceTag": "CU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি বাড়ির বৈদ্যুতিক মিটারে 5A, 200V চিহ্নিত করা আছে। 100W এর সর্বোচ্চ কয়টি বাতি একত্রে নিরাপদে ব্যবহার করা যাবে?",
          "options": [
            "5টি",
            "20টি",
            "2টি",
            "10টি"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$\\begin{aligned} n p & =V I \\ \\Rightarrow n & =\\frac{200 \\times 5}{100} \\\\ & =10 \\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q26",
          "sourceTag": "RU C 15-16",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "প্রতি একক বিদ্যুতের মূল্য 5.00 টাকা হলে 100 watt এর একটি বাল্ব 100 ‍ঘন্টা জ্বালালে খরচ কত হবে?",
          "options": [
            "25 টাকা",
            "50 টাকা",
            "100 টাকা",
            "200 টাকা"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "জানি, $\\begin{array}{l} W=P t \\ \\Rightarrow W=(100 \\times 100) W H r \\ \\Rightarrow W=10000 \\mathrm{WHr} \\ \\Rightarrow W=10 \\mathrm{KWHr} \\\\ 1 \\text{unit}=5 \\text{Tk} \\ \\therefore 10 \\text{ unit } =(5 \\times 10) \\\\ =50 \\text{Tk} \\ \\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q27",
          "sourceTag": "RU C 14-15",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি বৈদ্যুতিক ইস্ত্রিতে 220 V এবং 1200 W লেখা আছে। যদি প্রতি ইউনিট বিদ্যুৎ শক্তির মূল্য 1.00 টাকা হয়, তাহলে ইস্ত্রিটি 2 ঘন্টা চালালে কত খরচ পড়বে ?",
          "options": [
            "3 Tk",
            "2.6 Tk",
            "2.3 Tk",
            "2.4 Tk"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "মোট খরচ=মোট ইউনিট×প্রতি ইউনিটের মুল্য$=\\frac{1200\\times2}{1000}\\times1.00=2.4$Tk",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q28",
          "sourceTag": "DU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি বাড়ির বাতি 6A ও 220V লেখা আছে। বাড়িটিতে সর্বোচ্চ কতগুলি 60W এর বাল্ব নিরাপদে ব্যবহার করা যাবে?",
          "options": [
            "6",
            "10",
            "11",
            "22"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "একটি বাতির ক্ষমতা P হলে, $\\begin{aligned} n P & =V I \\ \\Rightarrow n & =\\frac{220 \\times 6}{60} \\\\ & =22 \\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q29",
          "sourceTag": "RU C 13-14",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "12 W চিহ্নিত একটি বৈদ্যুতিক বাল্বের ভিতর দিয়ে 50s এ মোট 100 C চার্জ প্রবাহিত হয় । এই সময়ে বাল্বের দুই প্রান্তের বিভব পার্থক্য কত?",
          "options": [
            "0.12 V",
            "2.0 V",
            "6.0 V",
            "24 V"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$\\begin{aligned} I & =\\frac{Q}{t} \\\\ & =\\frac{100 \\mathrm{C}}{50} \\\\ & =2 \\mathrm{~A}\\end{aligned}$ $\\begin{aligned} P & =V I \\\\ or, ~V & =\\frac{P}{I} \\\\ & =\\frac{12}{2} \\\\ & =6 V\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q30",
          "sourceTag": "DU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "বৈদ্যুতিক পাখা ধীরে ধীরে ঘুরলে বিদ্যুৎ খরচ কি হয়?",
          "options": [
            "কম হয়",
            "খুব কম হয়",
            "একই হয়",
            "বেশি হয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "বৈদ্যুতিক পাখা ধীরে ধীরে ঘুরলে বিদ্যুৎ খরচ - একই হয়। বৈদ্যুতিক পাখা ধীরে ঘুরলেও বিদ্যুৎ খরচ একই হয়: বৈদ্যুতিক পাখার গতি নিয়ন্ত্রণের জন্য রেগুলেটর ব্যবহার করা হয়। রেগুলেটরের মধ্যে থাকা পরিবর্তনশীল রোধের কারণে, পাখা ধীরে ঘুরলেও বিদ্যুৎ খরচ একই হয়। রেগুলেটর ভোল্টেজ কমানোর মাধ্যমে পাখার গতি কমায়। তবে, পাখার গতি কমালে বিদ্যুৎ খরচ বাঁচানো যায় না। রেগুলেটর কমালে ফ্যানের রোটেশন কমে, তবে রেগুলেটর উত্তপ্ত হয়। এই অপ্রয়োজনীয় উত্তাপের কারণে বিদ্যুৎ খরচ হয়। Ans: C. প্রচলিত পুরোনো রোধক-ভিত্তিক (resistive) রেগুলেটরের ধারণা থেকে এখানে উত্তর গ) একই হয় দেওয়া হয়েছে; কিন্তু আধুনিক ইলেকট্রনিক/ক্যাপাসিটর-ভিত্তিক রেগুলেটরে পাখার গতি কমালে বিদ্যুৎ খরচ উল্লেখযোগ্যভাবে কমে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q31",
          "sourceTag": "JU A 16-17 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "কোনো বৈদ্যুতিক সরবরাহ লাইন 220v-10A  সরবরাহ করে থাকে। এই সরবরাহ লাইনে কতগুলি 40w এর বৈদ্যুতিক বাতি সমান্তরালে সংযোগে পূর্ন উজ্জ্বলতায় জ্বালানো যাবে?",
          "options": [
            "5",
            "50",
            "55",
            "22"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "P = IV = 10 x 220 = 2200 w বাতির সংখ্যা=2200/40= 55",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q32",
          "sourceTag": "RU H 17-18",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "1h এ একটি 200 watt এর TV সেট এবং 20min এ 1000 watt এর একটি ইস্ত্রির বিদ্যুৎ শক্তি ব্যবহারের অনুপাত কত হবে?",
          "options": [
            "3:5",
            "1:5",
            "6:5",
            "12:5"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "এখানে সময় সেকেন্ড এককে গণনা করা হয়েছে। যেহেতু দুইটার অনুপাত সেহেতু একক যাইহোক কোন সমস্যা হবে না $\\begin{aligned} \\frac{W_{1}}{W_{2}}=\\frac{P_{1} t_{1}}{P_{2} t_{2}} & =\\frac{200 \\times 3600}{1000 \\times 20 \\times 60} \\\\ & =\\frac{3}{5}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q33",
          "sourceTag": "JU A 14-15 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি বাড়িতে 60 ওয়াটের 10 টি বাতি দৈনিক 5 ঘন্টা ব্যবহৃত হয়। ওই বাড়িতে 1000 ওয়াটের একটি ইস্ত্রি দৈনিক 1 ঘন্টা ব্যবহৃত হয়। প্রতি ইউনিট বিদ্যুতের দাম 5 টাকা হলে এক মাসে কত বিল হবে?",
          "options": [
            "৬০০ টাকা",
            "১২০০ টাকা",
            "৩০০ টাকা",
            "১০০০ টাকা"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$t$ সময়ে বিদ্যুৎ বিল $=\\frac{\\text{ PNtb }}{1000}$ এখানে, $\\mathrm{P}=$ পরিবাহীর ক্ষমতা $\\mathrm{N}=$ বস্তুর সংখ্যা $\\mathrm{b}=$ প্রতি ইউনিট বিদ্যুৎ বিল $\\begin{aligned} \\therefore \\text{Bill}= & 30 \\times\\left(\\frac{60 \\times 10 \\times 5 \\times 5}{1000}+\\frac{1000 \\times 1 \\times 1 \\times 5}{1000}\\right) \\\\ & =600 \\mathrm{taka} \\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q34",
          "sourceTag": "JU A 14-15 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "তােমার পড়ার কক্ষে একটি 30 W এর বাতি এবং 250W এর একটি কম্পিউটার আছে। বাতিটি দৈনিক 8 ঘন্টা জ্বলে এবং কম্পিউটারটি দৈনিক 3 ঘন্টা চলে। 1 KWH এর জন্য 4 টাকা খরচ হলে, 2012 সালের ফেব্রুয়ারি মাসে কত খরচ হয়েছিল?",
          "options": [
            "110.88 টাকা",
            "114.84 টাকা",
            "118.80 টাকা",
            "সবগুলােই"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$\\begin{array}{l}W=P_{t} \\\\ W_{\\text{Bulb }}=30 \\times 8=240 \\mathrm{Wh}=0.24 \\mathrm{kWh} \\times 29=6.96 \\mathrm{KWh} \\\\ W_{\\text{comp }}=250 \\times 3=750 W{h}=0.75 \\mathrm{KWh} \\times 29=21.75 \\mathrm{KWh}\\end{array}$ $W_{\\text{Total }}=W_{\\text{Bulb }}+W_{\\text{comp }}=28.71 \\mathrm{kWh}$ $\\therefore$ খরচ হবে $=28.71 \\times 4=114.84$ taka.",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q35",
          "sourceTag": "RU H 13-14",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "1m² প্রস্থচ্ছেদের ক্ষেত্রফলবিশিষ্ট 6.25 Ω-m আপেক্ষিক রােধের একটি নাইক্রোম তারের দৈর্ঘ্য কত হলে 250V, 1000 W ক্ষমতার একটি বৈদ্যুতিক হিটার তৈরি করা যাবে?",
          "options": [
            "4 m",
            "6.25 m",
            "10 m",
            "62.20 m"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$\\begin{aligned} P & =\\frac{V^{2}}{R} \\ \\Rightarrow R & =\\frac{V^{2}}{P} \\\\ & =\\frac{250^{2}}{1000}=62.5 \\Omega\\end{aligned}$ $R=\\frac{\\rho L}{A}$ $\\begin{array}{l}\\Rightarrow \\frac{R A}{L}=\\rho \\ \\Rightarrow \\frac{R A}{\\rho}=L \\ \\therefore L=10 \\mathrm{~m}\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q36",
          "sourceTag": "RU H 13-14",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "40W একটি বৈদ্যুতিক বাল্ব 240V উৎসের সাথে যুক্ত আছে। এক মোল পরিমাণ ইলেকট্রন ঐ বাল্ব এর মধ্য দিয়ে প্রবাহিত হতে কত সময় লাগবে?",
          "options": [
            "160.8 ঘন্টা",
            "176.8 ঘন্টা",
            "189.7 ঘন্টা",
            "100.5 ঘন্টা"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$\\begin{aligned} & P=V I \\ \\Rightarrow & I=\\frac{40}{240}=\\frac{1}{6} A \\ \\Rightarrow & \\frac{Q}{t}=\\frac{1}{6} A \\ \\Rightarrow & \\frac{N_{A} \\times e}{t}=\\frac{1}{6}\\end{aligned}$ $\\begin{aligned} \\Rightarrow t & =6 \\times N_{A} \\times e \\\\ & =6 \\times 96500 \\\\ & =160.833 \\mathrm{hr}\\end{aligned}$ ব্যাখ্যায় $t = 6 \\times 96500 = 579000,\\text{s}$ হলো সেকেন্ডে সময়; ঘণ্টায় নিতে $3600$ দিয়ে ভাগ করা দেখানো হয়নি: $t = \\frac{6 \\times 96500}{3600} \\approx 160.83,\\text{hr}$ (উত্তর সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q37",
          "sourceTag": "RU H 13-14",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি বাড়িতে 60 ওয়াটের  5টি এবং 40 ওয়াটের 3টি বাতি দৈনিক 5 ঘন্টা করে ব্যবহৃত হয়। যদি এক ইউনিট বিদ্যুৎ এর মূল্য 40 পয়সা হয়, তবে এক মাসে কত ব্যয় হবে?",
          "options": [
            "25 টাকা",
            "25.2 টাকা",
            "125.2 টাকা",
            "12.52 টাকা"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$\\begin{aligned} \\text{Bill} & =0.40\\left(\\frac{60 \\times 5 \\times 5 \\times 30}{1000}+\\frac{40 \\times 3 \\times 5 \\times 30}{1000}\\right) \\\\ & =25.2 \\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q38",
          "sourceTag": "JU A 13-14 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি বাড়ীর মেইন মিটারে 15 Amp - 220 Volt চিহ্নিত করা আছে। কতটি 100 ওয়াটের বাতি ঐ বাড়ীতে নিরাপদে ব্যবহার করা যাবে?",
          "options": [
            "15 টি",
            "33 টি",
            "6 টি",
            "14 টি"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$\\begin{aligned} n P & =V I \\ \\Rightarrow n & =\\frac{220 \\times 15}{100} =33\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q39",
          "sourceTag": "RU H 12-13",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "কোনো বৈদ্যুতিক সরবরাহ লাইন 230V-5A সরবরাহ করে। এই সরবরাহ লাইনে কতগুলো 100W-এর বৈদ্যুতিক বাতি সমান্তরাল সংযোগে জ্বালানো যাবে ?",
          "options": [
            "15 টি",
            "14 টি",
            "13 টি",
            "11 টি"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$P=VI=230\\times5=1150\\ \\therefore$বাতির সংখ্যা $=\\frac{1150}{100}=11.5\\approx11$টি",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q40",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "100 watt এর একটি বৈদ্যুতিক বাতিকে প্রতিদিন 5 ঘন্টা করে জ্বালানো হয়। প্রতি কিলোওয়াট-ঘন্টা বৈদ্যুতিক শক্তির মূল্য 2.00 টাকা হলে 30 দিনে খরচ পড়বে-",
          "options": [
            "300 টাকা",
            "30 টাকা",
            "3000 টাকা",
            "3 টাকা"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$t$ সময়ে বিদ্যুৎ বিল $=\\frac{\\text{ PNtb }}{1000}$ এখানে, $\\mathrm{P}=$ পরিবাহীর ক্ষমতা $\\mathrm{N}=$ বস্তুর সংখ্যা b = প্রতি ইউনিট বিদ্যুতের বিল $\\therefore$ খরচ $=\\frac{100 \\times 1 \\times 5 \\times 2}{1000} \\times 30=30$ টাকা",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q41",
          "sourceTag": "JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি 100 W বৈদ্যুতিক বাতিকে 220 V তড়িৎ সরবরাহ উৎসের সাথে যুক্ত করা হলো। ঐ বাতিতে কি পরিমাণ তড়িৎ প্রবাহিত হবে?",
          "options": [
            "0.4545 A",
            "0.5454 A",
            "0.4545 mA",
            "0.5454 mA"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "ক্ষমতা, P=100W বিভব পার্থক্য, V=220V তড়িৎ প্রবাহ, I=? $\\begin{aligned} P & =V I \\ \\Rightarrow I & =P/V = 100/220 = 0.4545\\mathrm{~A}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q42",
          "sourceTag": "RU F 15-16",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "100 ওহম রোধ বিশিষ্ট একটি তারের কুন্ডলীর মধ্য দিয়ে 10 মিনিট ধরে 2A তড়িৎপ্রবাহ প্রেরণ করা হলে তড়িচ্চালক শক্তির উৎস কর্তৃক কৃতকাজ-",
          "options": [
            "2×100×600 J",
            "$2^2\\times100\\times600\\text{ J}$",
            "2×100×10 W",
            "None of them"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "কৃতকাজ , $\\begin{aligned} \\omega & =I^{2} R t \\\\ & =2^{2} \\times 100 \\times 10 \\times 60 \\\\ & =2^{2} \\times 100 \\times 600J \\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q43",
          "sourceTag": "JU A 10-11 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি 240 V ও 60 W লেখা বৈদ্যুতিক বাল্বের মধ্যে দিয়ে প্রবাহিত তড়িৎ এর  মান?",
          "options": [
            "4 A",
            "0.4 A",
            "0.25 A",
            "2.5 A"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$\\begin{aligned} I & =\\frac{P}{V} =\\frac{60}{240}=0.25 \\mathrm{~A}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q44",
          "sourceTag": "RU F 14-15",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি 60W বৈদ্যুতিক বাতিকে 220V তড়িৎ সরবরাহ উৎসের সংগে সংযুক্ত করা হলো । ঐ বাতিতে কি পরিমাণ তড়িৎ প্রবাহিত হবে?",
          "options": [
            "0.2727 A",
            "2.727 A",
            "0.2727 mA",
            "2.727 mA"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$P=VI$ $\\Rightarrow I=\\frac{P}{V}=\\frac{60}{220}=0.2727\\ A$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q45",
          "sourceTag": "DU A 06-07",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "200V এবং 40W লিখা বাল্বের মধ্য দিয়ে কত তড়িৎ প্রবাহিত হবে?",
          "options": [
            "0.20 A",
            "0.22 A",
            "0.21 A",
            "0.24 A"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$\\begin{aligned} I & =\\frac{P}{V} \\\\ & =\\frac{40}{200} \\\\ & =0.2 \\mathrm{~A}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q46",
          "sourceTag": "RU F 13-14",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "কোন কারখানার সব বৈদ্যুতিক যন্ত্রপাতির জন্য মোট 22kW ক্ষমতার প্রয়োজন। 220 V লাইনের মূল লাইন অন্তত কত প্রবাহ বহনক্ষম তার লাগতে পারে  ?",
          "options": [
            "10 A",
            "100 A",
            "22 A",
            "48.4 A"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$P=V I \\Rightarrow I=\\frac{P}{V}=\\frac{22000}{220}=100 A$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q47",
          "sourceTag": "DU A 04-05",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "কোন বাড়িতে 60 ওয়াটের এর 5টি এবং 40 ওয়াটের এর 3 টি বাতি দৈনিক 5 ঘন্টা জ্বলে। যদি 1 ইউনিট বিদ্যুতের মূল্য 4 টাকা হয় তবে ঐ বাড়ির দৈনিক বিদ্যুৎ খরচ কত?",
          "options": [
            "4.20 টাকা",
            "8.40 টাকা",
            "5.00 টাকা",
            "6.30 টাকা"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$\\begin{array}{l}E_{1}=\\frac{60 \\times 5 \\times 5}{1000} \\\\ =1.5 \\mathrm{KWh} \\\\ E_{2}=\\frac{40 \\times 3 \\times 5}{1000}=0.6 \\ \\therefore =(1.5+0.6) \\times 4 \\\\ =8.4 \\mathrm{tk} \\text{. } \\\\ \\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q48",
          "sourceTag": "RU F 11-12",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "প্রতিটি 60W - এর 5টি বাতি কয়েক ঘন্টা করে জ্বালানো হয়। প্রতি ইউনিট বিদ্যুৎ মুল্য 3.00 টাকা এবং মাসে 30দিন বিদ্যুৎ বিল 162.00 টাকা হলে দৈনিক বিদ্যুৎ ব্যবহারের সময়কাল কত?",
          "options": [
            "10h",
            "6h",
            "8h",
            "4h"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$\\begin{array}{c}\\mathrm{B}=\\frac{\\mathrm{Pt}}{1000} \\times \\mathrm{b} \\ \\Rightarrow 162=\\frac{60 \\times 5 \\times \\mathrm{t} \\times 30}{1000} \\times 3 \\quad \\therefore \\mathrm{t}=6 \\mathrm{~h}\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q49",
          "sourceTag": "DU A 03-04",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "একটি বৈদ্যুতিক ইস্ত্রিতে ২২০ ভোল্ট ও ১০০০ ওয়াট লিখা আছে।ইহার রোধ কত ওহম?",
          "options": [
            "48.4",
            "44.8",
            "60.0",
            "40.0"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$\\begin{aligned} R=\\frac{V^{2}}{P} & =\\frac{220^{2}}{1000} =48.4 \\Omega .\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q50",
          "sourceTag": "RU G 17-18",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "220V, 40W এবং 110V, 40W লেখা দুটো ইলেকট্রিক বাল্বের রোধের অনুপাত-",
          "options": [
            "1:2",
            "2:1",
            "4:1",
            "6:1"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$\\begin{aligned} R_{1}=\\frac{V_{1}^{2}}{P_{1}} & =\\frac{220^{2}}{40} \\\\ & =1210 \\Omega \\\\ R_{2}=\\frac{V_{2}^{2}}{P_{2}} & =\\frac{110^{2}}{40} \\\\ & =302.5 \\ \\frac{R_{1}}{R_{2}} & =\\frac{1210}{302.5}=4 \\ \\therefore R_{1}: R_{2} & =4: 1\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q51",
          "sourceTag": "DU A 02-03",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "100 ওয়াটের একটি বৈদ্যুতিক বাতি প্রতিদিন 8 ঘণ্টা করে জ্বালানো হয়। প্রতি কিলোওয়াট-ঘণ্টা (kWh) বিদ্যুৎ শক্তির মূল্য 2.00 টাকা হলে, 30 দিনে ঐ বাতিটির জন্য মোট কত টাকা বিদ্যুৎ বিল আসবে?",
          "options": [
            "24 Tk",
            "48 Tk",
            "64 Tk",
            "72 Tk"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$\\mathrm{B}=\\frac{\\mathrm{Pt}}{1000} \\times \\mathrm{b}=\\frac{100 \\times 8 \\times 30}{1000} \\times 2=48 \\mathrm{Tk}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q52",
          "sourceTag": "DU A 02-03",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "100W এর 5টি বাতি 6 ঘণ্টা করে প্রতিদিন জ্বালানো হয়। প্রতি ইউনিট বিদ্যুৎ খরচ 2.5 টাকা হলে মাসিক বিদ্যুৎ বিল কত টাকা?",
          "options": [
            "825 টাকা",
            "425 টাকা",
            "225 টাকা",
            "325 টাকা"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "$\\begin{array}{l}P=100 \\times 5 \\times 6 \\times 30 \\mathrm{Wh} \\\\ =90000 \\mathrm{wh} \\\\ =90 \\mathrm{kwh} \\\\ =90 \\text{ B.O.T.U } \\\\ \\text{Bill}=(90 \\times 2.5) \\text{Tk} \\\\ =225 \\text{Tk} \\\\ \\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q53",
          "sourceTag": "RU G 15-16",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        },
        {
          "typeId": 20306,
          "prompt": "100W 5টি বাতি প্রতিদিন ছয় ঘন্টা করে জ্বালানো হয়। প্রতি ইউনিট বিদ্যুৎ খরচ 2.50 টাকা হলে মাসে বিদ্যুৎ বিল কত টাকা হবে?",
          "options": [
            "300টাকা",
            "250টাকা",
            "200টাকা",
            "225টাকা"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতশক্তি ও ক্ষমতা",
            "whyThisValue": "মোট বিল, $\\mathrm{B}=\\frac{\\mathrm{Pt}}{1000} \\times \\mathrm{b}=\\frac{100 \\times 5 \\times 6 \\times 30}{1000} \\times 2.5=225 \\mathrm{Tk}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t6:q54",
          "sourceTag": "DU A 01-02",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতশক্তি ও ক্ষমতা"
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "p2-ch03-current-electricity:t7",
      "title": "বর্তনী",
      "questions": [
        {
          "typeId": 20307,
          "prompt": "খুব উচ্চ ফ্রিকোয়েন্সিতে ধারক কি হিসেবে কাজ করে?",
          "options": [
            "ওপেন সার্কিট",
            "শর্ট সার্কিট",
            "পরিবর্ধক",
            "সেমিকন্ডাকটর"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "খুব উচ্চ ফ্রিকোয়েন্সিতে ধারক শর্ট সার্কিট হিসেবে কাজ করে। এর কারণ হলো ধারকের প্রতিক্রিয়াশীলতা (reactance) ফ্রিকোয়েন্সির ব্যস্তানুপাতিক। অর্থাৎ, ফ্রিকোয়েন্সি যত বাড়ে, ধারকের প্রতিক্রিয়াশীলতা তত কমে। যখন ফ্রিকোয়েন্সি খুব বেশি হয়, তখন ধারকের প্রতিক্রিয়াশীলতা প্রায় শূন্য হয়ে যায়, যা এটিকে একটি শর্ট সার্কিটের মতো আচরণ করতে বাধ্য করে। এটিকে গাণিতিকভাবে প্রকাশ করা যায় $X_C = \\frac{1}{2\\pi fC}$ দ্বারা, যেখানে $X_C$ হলো ধারকীয় প্রতিক্রিয়াশীলতা, $f$ হলো ফ্রিকোয়েন্সি এবং $C$ হলো ধারকত্ব।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q1",
          "sourceTag": "JnU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "তিনটি তড়িৎ কোষ যাদের প্রত্যেকের তড়িৎচালক বল $2 \\text{ V}$ এবং অভ্যন্তরীণ রোধ $1.5 \\text{ Ω}$, শ্রেণি সমবায়ে $150 \\text{ Ω}$ রোধের সাথে যুক্ত। বর্তনীর তড়িৎ প্রবাহের মান কত?",
          "options": [
            "0.0388 A",
            "0.0450 A",
            "0.09 A",
            "0.05 A"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "দেওয়া আছে: কোষের সংখ্যা, $n = 3$ প্রতিটি কোষের তড়িৎচালক বল, $E = 2 \\text{ V}$ প্রতিটি কোষের অভ্যন্তরীণ রোধ, $r = 1.5 \\text{ Ω}$ বাহ্যিক রোধ, $R = 150 \\text{ Ω}$ আমরা জানি, শ্রেণি সমবায়ে যুক্ত তড়িৎ কোষের ক্ষেত্রে তড়িৎ প্রবাহের সূত্র হলো: $I = \\frac{nE}{R + nr}$ মান বসিয়ে পাই: $I = \\frac{3 \\times 2}{150 + (3 \\times 1.5)}$ $I = \\frac{6}{150 + 4.5}$ $I = \\frac{6}{154.5}$ $I \\approx 0.0388 \\text{ A}$ সঠিক উত্তর: (ক) $0.0388 \\text{ A}$ (প্রায়)",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q2",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "100 $\\Omega$ রোধের একটি গ্যালভানোমিটারের সাথে 5 $\\Omega$ এর শান্ট যুক্ত করে একটি বর্তনীর সাথে যুক্ত করা হলো। গ্যালভানোমিটারে 0.5 A প্রবাহ হলে বর্তনীর মূল প্রবাহ কত?",
          "options": [
            "1A",
            "1.5 A",
            "10 A",
            "10.5 A"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "আমরা জানি, শান্টযুক্ত গ্যালভানোমিটারের ক্ষেত্রে মূল প্রবাহ $I$ এবং গ্যালভানোমিটারের মধ্য দিয়ে প্রবাহিত প্রবাহ $I_g$ এর সম্পর্ক হলো: $I_g = \\frac{S}{S+G} \\times I$ যেখানে, $G$ হলো গ্যালভানোমিটারের রোধ, এবং $S$ হলো শান্টের রোধ। দেওয়া আছে, গ্যালভানোমিটারের রোধ $G = 100 , \\Omega$। শান্টের রোধ $S = 5 , \\Omega$। গ্যালভানোমিটারের মধ্য দিয়ে প্রবাহিত প্রবাহ $I_g = 0.5 , \\text{A}$। আমাদেরকে মূল প্রবাহ $I$ নির্ণয় করতে হবে। উপরিউক্ত সমীকরণটি $I$ এর জন্য সাজিয়ে লিখি: $I = I_g \\frac{S+G}{S}$ এখন মানগুলো বসিয়ে পাই: $I = 0.5 \\times \\frac{5+100}{5}$ $I = 0.5 \\times \\frac{105}{5}$ $I = 0.5 \\times 21$ $I = 10.5 , \\text{A}$ সুতরাং, বর্তনীর মূল প্রবাহ হলো $10.5 , \\text{A}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q3",
          "sourceTag": "RU C 25-26 (Shift-2)",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "1.5 V ব্যাটারির অভ্যন্তরীণ রোধ 1.5Ω । এর প্রান্তদ্বয় 6Ω রোধের সাথে যুক্ত করলে তড়িৎ প্রবাহ কত হবে?",
          "options": [
            "0.2mA",
            "0.25A",
            "0.2A",
            "7A"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "ব্যাটারি,E=1.5V অভ্যন্তরীণ রোধ,r=1.5Ω রোধ, R=6Ω আমরা জানি, $I=\\frac{E}{R+r} = \\frac{1.5}{6+1.5} = 0.2,\\text{A}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q4",
          "sourceTag": "PUST A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "$6 \\Omega$ এবং $12 \\Omega$ মানের দুইটি রোধ সমান্তরালে সংযুক্ত আছে। এই সমান্তরাল সংযোগকে $4 \\Omega$ মানের রোধ এবং $24 \\mathrm{~V}$ ব্যাটারির সাথে সিরিজে সংযুক্ত করা হলো। উক্ত সংযোগে $6 \\Omega$ রোধের ভিতরে প্রবাহিত তড়িৎ-এর পরিমাণ কত?",
          "options": [
            "2A",
            "3A",
            "6A",
            "12A"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "$6 \\Omega$ ও $12 \\Omega$ সমান্তরালে তূল্য রোধ $=\\frac{6 \\times 12}{6+12}=4$ $\\therefore$ বর্তনীর তূল্য রোধ $=4+4=8 \\Omega$ $\\begin{array}{l} \\therefore \\mathrm{I}=\\frac{\\mathrm{V}}{\\mathrm{R}}=\\frac{24}{8}=3 \\mathrm{~A} \\ \\mathrm{I}_{6}=\\frac{12}{6+12} \\times 3[\\mathrm{CDR} \\text{ Formula } \\text{from}]=2 \\mathrm{~A} \\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q5",
          "sourceTag": "DU A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "1.5 V তড়িচ্চালক বল ও 1 $\\Omega$ অভ্যন্তরীণ রোধ বিশিষ্ট 10 টি কোষকে শ্রেণি সমবায়ে সাজিয়ে এদের প্রান্তদ্বয়কে 150 $\\Omega$ রোধের একটি পরিবাহীর দ্বারা যুক্ত করা হলে কত তড়িৎ প্রবাহ চলবে?",
          "options": [
            "$\\frac{3}{32}$ A",
            "$\\frac{5}{32}$ A",
            "5 A",
            "2 A"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "$I = \\frac{nE}{R + nr} = \\frac{10 \\times 1.5}{150 + 10 \\times 1} = \\frac{3}{32}$ A",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q6",
          "sourceTag": "JU A 24-25 SET-7",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "তড়িচ্চালক বল (emf) এর ধারণা দেয় কে?",
          "options": [
            "Oersested",
            "Faraday",
            "Lenz",
            "Kirchhoff"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "কোনো বর্তনীতে 1C চার্জ কোষসহ এক বিন্দু হতে পুরো বর্তনী ঘুরে আবার উক্ত বিন্দুতে আনতে যে পরিমাণ কাজ সম্পন্ন হয় তাকে তড়িচ্চালক বল বলে। তড়িচ্চালক বল (emf) এর ধারণা দেয় ফ্যারাডে যা তিনি তার ভোল্টাইক কোষের থেকে ধারণা পান।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q7",
          "sourceTag": "CU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "5V তড়িৎ চালক শক্তি ও 4 Ohm অভ্যন্তরীণ রোধ বিশিষ্ট একটি কোষের প্রান্ত দ্বয় সমান্তরাল ভাবে সংযুক্ত 10 Ohm & 15 Ohm রোধের ছোট তার দ্বারা যুক্ত। কোষের ভিতর দিয়ে তড়িৎ প্রবাহের পরিমাণ কত অ্যাম্পিয়ার?",
          "options": [
            "5/29",
            "5/4",
            "5/11",
            "1/2"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "$\\begin{aligned} R_{P} & =\\left(\\frac{1}{10}+\\frac{1}{15}\\right)^{-1}=6 \\Omega \\\\ E & =I\\left(R_{P}+4\\right) \\ \\Rightarrow 5 & =I(6+4) \\ \\Rightarrow I & =\\frac{1}{2} A=0.5 \\mathrm{~A} .\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q8",
          "sourceTag": "BUP FST 18 19",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "চারটি বৈদ্যুতিক রোধ যথাক্রমে 1 ohm , 2 ohm, 3 ohm & 4 ohm পরস্পর সমান্তরালে যুক্ত করলে কোনটির মধ্যে দিয়ে সবচেয়ে বেশি বিদ্যুৎ প্রবাহিত হবে?",
          "options": [
            "1Ω",
            "2Ω",
            "3Ω",
            "4Ω"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "V=IR সমান্তরালে যুক্ত থাকায় V ধ্রুবক। $\\therefore I\\alpha\\frac{1}{R}$ তাই যার রোধ যত কম তার মধ্য দিয়ে তত বেশি বিদ্যুৎ প্রবাহিত হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q9",
          "sourceTag": "BUP FST 18 19",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "2 Ω, 4Ω এবং 8Ω রোধের তিনটি তারকে সমান্তরাল সমবায়ে সংযোগ করা হল। তাদের তুল্যরোধ কত?",
          "options": [
            "0.88 Ω",
            "1.41 Ω",
            "2.41 Ω",
            "1.14 Ω"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "আমরা জানি, $\\frac{1}{R_{p}} = \\frac{1}{R_{1}} + \\frac{1}{R_{2}} + \\frac{1}{R_{3}} \\Rightarrow R_{p} = \\left ( \\frac{1}{R_{1}} + \\frac{1}{R_{2}} + \\frac{1}{R_{3}} \\right )^{- 1}$ $\\Rightarrow R_{p} = \\left ( \\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} \\right )^{- 1} = \\frac{8}{7} = 1.14 \\Omega $",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q10",
          "sourceTag": "CU-A 19-20 Set-1",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "একটি কোষের তড়িৎচালক বল 2.0 V । এর সাথে একটি 10ohm রোধক যুক্ত করলে কোষের পাত দুইটির মধ্যে বিভর পার্থক্য 1.6V হয়। কোষের অভ্যন্তরীন রোধ কত?",
          "options": [
            "0.4 ohm",
            "2.5 ohm",
            "1.5 ohm",
            "0.5 ohm"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "$\\begin{aligned} V & =I R \\ \\Rightarrow I & =\\frac{1.6}{10}=0.16 \\\\ & E=I(R+r) \\ \\Rightarrow & r=2.5 \\Omega\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q11",
          "sourceTag": "RU C 21-22 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "$12V$ তড়িচ্চালক শক্তি এবং $0.1\\Omega$ অভ্যন্তরীণ রোধের একটি ব্যাটারিকে একটি বৈদ্যুতিক মোটরের সঙ্গে সংযুক্ত করলে ব্যাটারির প্রান্তদ্বয়ের বিভব পার্থক্য দাঁড়ায় $7.0V$। মোটরে সরবরাহকৃত কারেন্টের মান কত?",
          "options": [
            "50 A",
            "70 A",
            "120 A",
            "190 A"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "তড়িচ্চালক শক্তি,E=12V বিভব পার্থক্য, V=7.0V অভ্যন্তরীণ রোধ,r=0.1$\\Omega$ তড়িৎ প্রবাহ, I=? $E=V+Ir\\ \\ \\ \\therefore I=\\frac{E-V}{r}=\\frac{12-7}{0.1}=50\\ A$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q12",
          "sourceTag": "DU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "2Ω অন্তরােধের একটি কোষের প্রান্তদ্বয় 8Ω রােধের সাথে যুক্ত করলে 0.3A বিদ্যুৎ প্রবাহিত হয়। কোষটির তড়িচ্চালক বল কত?",
          "options": [
            "3V",
            "6V",
            "2V",
            "5V"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "ওহমের সূত্র অনুসারে, $E = IR_\\text{total}$ যেখানে, তড়িচ্চালক বল = E আভ্যন্তরীন রোধ, $r =2\\Omega$ বিদ্যুৎ প্রবাহ, I = 0.3 A তুল্য রোধ, $R_\\text{total} = R + r = 8 + 2 = 10\\Omega$ $E = 0.3\\times{10} = 3\\mathrm{~V}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q13",
          "sourceTag": "CU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "একটি কোষের তড়িচ্চালক বল 1.5V এবং অভ্যন্তরীণ রোধ 2 Ω। এর প্রান্তদ্বয় 10 Ω রোধের একটি তার দ্বারা যুক্ত করলে তড়িৎ প্রবাহের মান -",
          "options": [
            "0.125A",
            "0.321A",
            "0.251A",
            "0.145A"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "$I=\\frac{E}{R+r}=\\frac{1.5}{2+10}=0.125 A$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q14",
          "sourceTag": "CU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "যে যন্ত্র দিয়ে তড়িৎ প্রবাহ, বিভব পার্থক্য ও রোধ মাপা হয় তাকে কি বলে?",
          "options": [
            "মাল্টিমিটার",
            "ভোল্টমিটার",
            "ভোল্টামিটার",
            "গ্যালভানোমিটার"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "মাল্টিমিটার : কোন বর্তনীতে বিদ্যুৎ প্রবাহমাত্রা, বর্তনীর দুই প্রান্তের বিভব পার্থক্য এবং কোন পরিবাহীর রোধ মাপা যায়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q15",
          "sourceTag": "CU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "100V বিভব বিশিষ্ট একটি ব্যাটারির সাথে 400ohm একটি রোধ সংযুক্ত। উক্ত রোধের সাথে কত ওহমের রোধ শ্রেণী সমবায়ে যুক্ত করলে সংযোজিত রোধের দু'প্রান্তে 20V বিভব পার্থক্য পাওয়া যাবে?",
          "options": [
            "200ohm",
            "150ohm",
            "130ohm",
            "100ohm"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "$\\begin{aligned} V_{2}=\\frac{R_{2}}{R_{1}+R_{2}} \\times V & \\Rightarrow 20=\\frac{R_{2}}{400+R_{2}} \\times 100 \\\\ & \\Rightarrow 8000+20 R_{2}=100 R_{2} \\\\ & \\therefore R_{2}=100 \\Omega \\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q16",
          "sourceTag": "CU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "একটি কোষের তড়িৎচালক বল 2.0V এবং অভ্যন্তরীন রোধ 0.5 ohm। এর দুপ্রান্তে 1.5 ohm, 2.0 ohm এবং 4.0 ohm তিনটি রোধ শ্রেণী সমবায়ে যুক্ত করা হল। 2.0 ohm রোধের প্রান্তদ্বয়ে বিভব পার্থক্য কত হবে?",
          "options": [
            "1V",
            "2V",
            "0.5V",
            "1.5V"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "$\\begin{aligned} V_{2} & =\\frac{R_{2}}{R_{1}+R_{2}+R_{3}+r} \\times E \\\\ & =\\frac{2}{1.5+2+4+0.5} \\times 2=\\frac{4}{8}=0.5 V \\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q17",
          "sourceTag": "CU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "কোন একটি রোধকের মধ্য দিয়ে নির্দিষ্ট মাত্রার তড়িৎ প্রবাহ চলে। এর সাথে 120 ohm রোধ শ্রেণীবদ্বভাবে যুক্ত করলে প্রবাহ মাত্রা অর্ধেকে নেমে আসে। রোধকটির রোধ কত?",
          "options": [
            "220 ohm",
            "210 ohm",
            "120 ohm",
            "320 ohm"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "$R = R_1$, $I_1 = I_1$, $\\mathrm{V} = \\mathrm{I}_1 R_1$; $R' = (R_1 + 120),\\Omega$, $I_2 = \\frac{I_1}{2}$, $\\mathrm{V} = \\frac{I_1}{2}(R_1 + 120)$; $\\therefore I_1 R_1 = (R_1 + 120)\\times \\frac{I_1}{2} \\Rightarrow 2R_1 = R_1 + 120 \\Rightarrow R_1 = 120,\\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q18",
          "sourceTag": "CU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "15Ω, 50Ω ও 60Ω এর তিনটি রোধকে সমান্তরালে সংযুক্ত করে তাদের সাথে 250 V বিভবের কোষ যুক্ত করলে 50Ω রোধের দুই প্রান্তে বিভব পার্থক্য কত হবে?",
          "options": [
            "250 V",
            "125 V",
            "100 V",
            "50 V"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "সমান্তরাল সংযোগে দুই প্রান্তের বিভব পার্থক্য কোষের বিভব এর সমান থাকে। এখানে যেহেতু সকল রোধ সমান্তরাল সংযোগে তাই দুই প্রান্তের বিভব পার্থক্য কোষের বিভবের সমান হবে যার মান 250V।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q19",
          "sourceTag": "RU C 16-17",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "একটি শ্রেণি সমবায়ে সোলার বিভব 60V এবং 5Ω রোধের মধ্যে প্রতি মিনিটে কত চার্জ প্রবাহিত হয়?",
          "options": [
            "720",
            "12",
            "300",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "$\\mathrm{I}=\\frac{\\mathrm{V}}{\\mathrm{R}}=\\frac{60}{5}=12,\\mathrm{A}$; Now, $\\mathrm{Q}=\\mathrm{It}=12\\times 60=720,\\mathrm{C}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q20",
          "sourceTag": "JU A 19-20 SET-C",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "একটি কোষের তড়িচ্চালক শক্তি 1.5V এবং অভ্যন্তরীণ রোধ 2 Ω, এর প্রান্তদ্বয় 10 Ω রোধের তার দ্বারা যুক্ত করলে কত তড়িৎ প্রবাহিত হবে?",
          "options": [
            "0.125 A",
            "0.251A",
            "0.521A",
            "0.25A"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "$I=\\frac{E}{R+r}=\\frac{1.5}{10+2}=0.125 A$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q21",
          "sourceTag": "JU A 18-10 SET D",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "তোমার একটি $15\\Omega$ রোধ প্রয়োজন কিন্তু তোমার কাছে কয়েকটা $10\\Omega$ রোধ আছে । কীভাবে তুমি $10\\Omega$ রোধ ব্যবহার করে $15\\Omega$ রোধটি তৈরি করবে?",
          "options": [
            "তিনটি সমান্তরাল সংযোগে",
            "তিনটি শ্রেণিবদ্ধ সংযোগে",
            "দুটি শ্রেণিবদ্ধ সংযোগে",
            "দুটি সমান্তরাল সংযোগে ও একটি শ্রেণিবদ্ধ সংযোগে"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "$\\frac{1}{R_p} = \\frac{1}{10} + \\frac{1}{10}$ $\\Rightarrow R_p = 5~\\Omega$ $\\therefore R_s = 10 + 5$ $= 15~\\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q22",
          "sourceTag": "DU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "একই দৈর্ঘ্য এবং একই পদার্থ দিয়ে তৈরি দুটি তার P এবং Q কে একটি ব্যাটারির সাথে সমান্তরালে সংযুক্ত করা হয়েছে। P তারের ব্যাস 2 mm এবং Q তারের ব্যাস 1 mm. P এবং Q এর তড়িৎ প্রবাহের অনুপাত কত?",
          "options": [
            "1/4",
            "1/2",
            "2/1",
            "4/1"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "এখানে, P ও Q রোধ সমান্তরালে যুক্ত, তাই বিভব পার্থক্য একই (V) $\\begin{array}{l} R_{P}=\\rho_{1} \\frac{L_{1}}{A_{2}} ; P \\text{ (for)} \\\\ R_{Q}=\\rho_{2} \\frac{L_{2}}{A_{L}} ; Q \\operatorname{} \\ \\end{array}$ এখানে, $L_{1}=L_{2}$ এবং $\\rho_{1}=\\rho_{2}$ $\\begin{aligned} & \\frac{I_{P}}{I_{Q}}=\\frac{\\frac{V}{R_{P}}}{\\frac{V}{R_{Q}}} \\ \\Rightarrow \\frac{I_{P}}{I_{Q}} & =\\frac{R_{Q}}{R_{P}} \\ \\Rightarrow & \\frac{I_{P}}{I_{Q}}=\\frac{\\rho_{2} \\frac{L_{2}}{A_{2}}}{\\rho_{1} \\frac{L_{1}}{A_{1}}} \\ \\Rightarrow & \\frac{I_{P}}{I_{Q}}=\\frac{A_{1}}{A_{2}} \\ \\Rightarrow \\frac{I_{P}}{I_{Q}} & =\\frac{\\pi r_{1}^{2}}{\\pi r_{2}^{2}} \\ \\Rightarrow \\frac{I_{P}}{I_{Q}} & =\\frac{\\left(1 \\times 10^{-3}\\right)^{2}}{\\left(0.5 \\times 10^{-3}\\right)^{2}} \\ \\therefore \\frac{I_{P}}{I_{Q}} & =\\frac{4}{I}=4: 1 \\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q23",
          "sourceTag": "DU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "শ্রেণি ও সমান্তরাল সমবায়ে দুটি রোধের তুল্য রোধ যথাক্রমে $25\\Omega$ ও $4\\Omega$ । রোধ দুটির মান কত?",
          "options": [
            "$12\\Omega\\ \\&\\ 11\\Omega$",
            "$20\\Omega\\ \\&\\ 5\\Omega$",
            "$10\\Omega\\ \\&\\ 15\\Omega$",
            "$22\\Omega\\ \\&\\ 3\\Omega$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "$(20^{-1}+5^{-1})=4$ যা সমান্তরাল তুল্যরোধ । আবার, $20+5=25$ যা শ্রেণি তুল্যরোধ । ব্যাখ্যায় সূচক ^{-1} বাদ পড়েছে: $20^{-1} + 5^{-1} = 0.25 \\neq 4$; সঠিক হবে $(20^{-1} + 5^{-1})^{-1} = 4,\\Omega$ (উত্তর খ সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q24",
          "sourceTag": "DU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "একটি আদর্শ ব্যাটারির অভ্যন্তরীণ রোধ কত ওহম?",
          "options": [
            "অসীম",
            "1",
            "শূন্য",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "আদর্শ ব্যাটারির অভ্যন্তরীণ রোধ হল শূন্য ওহম। কেননা এর ভিতর দিয়ে কোনো ভোল্টেজ ক্ষয় হয় না ও তড়িৎ প্রবাহ কোন বাঁধা অনুভব করে না।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q25",
          "sourceTag": "RU H 17-18",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "একটি $10\\Omega$ রোধকে একটি $E$ তড়িৎচালকবল এবং r অভ্যন্তরীণ রোধ বিশিষ্ট কোষের দুইপ্রান্তে সংযোগ দিলে 0.10A তড়িৎ বর্তনী দিয়ে প্রবাহিত হয়। $10\\Omega$ রোধকে একটি $3\\Omega$ রোধ দ্বারা প্রতিস্থাপন করলে তড়িৎ প্রবাহ বৃদ্ধি পেয়ে 0.24A হয়। r এর মান কত?",
          "options": [
            "$12\\Omega$",
            "$1.2\\Omega$",
            "$0.2\\Omega$",
            "$2.0\\Omega$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "আমরা জানি, $I=\\frac{E}{r+R}$; $\\therefore \\frac{0.24}{0.10}=\\frac{E/(r+3)}{E/(r+10)}$; $\\Rightarrow 2.4=\\frac{r+10}{r+3} \\Rightarrow r=2,\\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q26",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "প্রতিটি 3V এর তিনটি ড্রাইসেল (যাদের প্রত্যোকের অভ্যন্তরীণ রোধ 1Ω) শ্রেণি সমবায়ে সাজিয়ে 27Ω এর বৈদ্যুতিক বাতিতে দেওয়া হলো। প্রবাহ কত হবে?",
          "options": [
            "3/28 A",
            "3/10 A",
            "10/3 A",
            "10 A"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "$\\mathrm{I}=\\frac{\\mathrm{nE}}{\\mathrm{R}+\\mathrm{nr}}=\\frac{3 \\times 3}{27+3 \\times 1}=\\frac{3}{10} \\mathrm{~A}$ Ans : B",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q27",
          "sourceTag": "JU A 14-15 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "কার্বন গুড়ার উপর চাপের প্রভাবে কাজে লাগিয়ে নিচের কোনটি নির্মিত হয়েছে?",
          "options": [
            "ওহম মিটার",
            "বিদ্যুৎ কোষ",
            "মাইক্রোফোন",
            "পোটেনশিওমিটার"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "কার্বন গুঁড়ার উপর চাপ বৃদ্ধি পেলে এর রোধ হ্রাস পায়। এই ধর্মটি মাইক্রোফোনে ব্যবহার করা হয়। মাইক্রোফোন হল একটি যন্ত্র যা শব্দকে বৈদ্যুতিক সংকেতে রূপান্তর করে। মাইক্রোফোনের একটি অংশ হল একটি কার্বন মাইক্রোফোন, যা কার্বন গুঁড়া দিয়ে তৈরি। যখন কার্বন গুঁড়ার উপর চাপ প্রয়োগ করা হয়, তখন কার্বন দানাগুলি কাছাকাছি আসে, যা রোধ হ্রাস করে। এই কম রোধের কারণে, বৈদ্যুতিক প্রবাহ বৃদ্ধি পায়, যা শব্দের শক্তির সাথে সমানুপাতিক",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q28",
          "sourceTag": "RU H 14-15",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "একটি তড়িৎকোষের বিদ্যুৎ চালক বল 1.4 V এবং অভ্যন্তরীণ রোধ 0.2 $\\Omega$ ইহার প্রান্তদ্বয় 2.6 $\\Omega$ রোধের একটি তার দ্বারা যুক্ত করলে কোষটির প্রান্তীয় বিভব পার্থক্য কত হবে?",
          "options": [
            "1.0 V",
            "1.5 V",
            "2.0 V",
            "1.3 V"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "Here, E=1.4V R=2.6 ohm r=0,2 ohm $I=\\frac{E}{R+r}=\\frac{1.4}{2.6+0.2}=0.5\\ \\ \\therefore V=IR=0.5\\times2.6=1.3\\ V$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q29",
          "sourceTag": "DU A 07-08",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "একটি রোধযুক্ত তারের রোধ 6 Ω . তারটি সমান দুইভাগে কেটে সমান্তরালে যুক্ত করলে তুল্য রোধ কত?",
          "options": [
            "1.5 Ω",
            "6 Ω",
            "3 Ω",
            "2.5 Ω"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "তার দুটি সমান ২ ভাগে ভাগ করলে নতুন রোধ, $\\begin{aligned} R_{n} & =6 / 2=3 \\Omega \\\\ R_{p} & =\\left(\\frac{1}{3}+\\frac{1}{3}\\right)^{-1} \\\\ & =3 / 2=1.5 \\Omega\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q30",
          "sourceTag": "RU F 14-15",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "একটি কোষের তড়িৎ চালক শক্তি 1.5V এবং অভ্যন্তরীণ রোধ 2 ওহম, প্রান্ত দ্বয় 13 ওহম রোধের তার দ্বারা যুক্ত করলে কত তড়িৎ প্রবাহিত হবে?",
          "options": [
            "$\\frac{1.5}{2 + 13} A$",
            "$\\frac{2 + 13}{1.5} A$",
            "$\\frac{1.5}{\\frac{1}{2} + \\frac{1}{13}} A$",
            "$1.5 \\left ( \\frac{1}{2} + \\frac{1}{13} \\right ) A$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "$I=\\frac{E}{r+R}=\\frac{1.5}{2+13} A$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q31",
          "sourceTag": "JU A 10-11 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "2.4Ω , 3.6Ω , 3.8Ω তিনটি রোধক 54V ব্যাটারির সাথে সিরিজ সংযোগ করা আছে। ব্যাটারির অভ্যন্তরীণ রোধ না থাকলে 3.6Ω রোধকের দুই প্রান্তে বিভব পার্থক্য কত?",
          "options": [
            "6 V",
            "12 V",
            "20 V",
            "24 V"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "$R_{s}=2.4+3.6+3.8=9.8 \\Omega$ $\\mathrm{I}=\\frac{54}{9.8}=5.51$ এখন $\\mathrm{V}_{3.6}=5.51 \\times 3.6=19.84 \\mathrm{~V} \\approx 20 \\mathrm{~V}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q32",
          "sourceTag": "DU A 05-06",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "কোন তড়িৎ কোষের তড়িচ্চালক শক্তি ও অভ্যন্তরীণ রোধ যথাক্রমে 2V ও 0.5 Ω একে 1Ω, 2Ω ও 4Ω রোধের তিনটি রোধকের সাথে সমান্তরাল সমবায়ে সাজানো হলো। মধ্যবর্তী রোধকের প্রান্তদ্বয় এর বিভব পার্থক্য বের কর।",
          "options": [
            "1.03 V",
            "1.04 V",
            "2.07 V",
            "1.09 V"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "$\\begin{aligned} & E=2 \\mathrm{~V} \\\\ & r=0.5 \\Omega \\\\ R_{p}= & \\left(\\frac{1}{1}+\\frac{1}{2}+\\frac{1}{4}\\right)^{-1} \\\\ = & 0.57 \\\\ E & =I(R+r) \\ \\Rightarrow I & =\\frac{2}{(0.6+0.5)}=1.82 \\mathrm{~A} \\ \\therefore V & =I R=1.82 \\times 0.57=1.04 \\mathrm{~V}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q33",
          "sourceTag": "RU F 12-13",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        },
        {
          "typeId": 20307,
          "prompt": "তিনটি ভিন্ন মানের রোধ R1, R2, R3 সমান্তরালে সংযুক্ত হলে-",
          "options": [
            "প্রত্যেকটির দুই প্রান্তে বিভব পার্থক্য সমান",
            "মোট রোধ R = R1, R2, R3",
            "প্রত্যেকটি রোধের মধ্যে দিয়ে তড়িৎ প্রবাহমাত্রার মান",
            "মোট রোধ R = (R1,R2,R3)"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বর্তনী",
            "whyThisValue": "কতগুলো রোধকে সমান্তরাল সমবায়ে যুক্ত করলে প্রত্যেকটির দুই প্রান্তের বিভব পার্থক্য (V) সমান এবং তড়িৎপ্রবাহ(I) আলাদা হয় । শ্রেণি সমবায়ে যুক্ত করলে তড়িৎ প্রবাহ (I) সমান এবং বিভব পার্থক্য(V) আলাদা হয় ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t7:q34",
          "sourceTag": "DU A 02-03",
          "formulaIndex": 0,
          "formulaLabel": "বর্তনী"
        }
      ]
    },
    {
      "typeNumber": 8,
      "typeKey": "p2-ch03-current-electricity:t8",
      "title": "কির্শফের সূত্র",
      "questions": [
        {
          "typeId": 20308,
          "prompt": "কার্শফের দ্বিতীয় সূত্র নিচের কোনটির সংরক্ষণ নির্দেশ করে?",
          "options": [
            "ভর",
            "আধান",
            "ভরবেগ",
            "শক্তি"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কির্শফের সূত্র",
            "whyThisValue": "কার্শফের দুটি সূত্র মূলত পদার্থবিজ্ঞানের দুটি মৌলিক সংরক্ষণশীল নীতির উপর ভিত্তি করে তৈরি:",
            "steps": [
              "প্রথম সূত্র (KCL): এটি আধানের (Charge) সংরক্ষণশীলতা নীতি মেনে চলে। একটি জাংশনে যে পরিমাণ আধান প্রবেশ করে, ঠিক সেই পরিমাণ আধানই বের হয়ে যায়।",
              "দ্বিতীয় সূত্র (KVL): এটি শক্তির (Energy) সংরক্ষণশীলতা নীতি মেনে চলে। একটি বদ্ধ লুপের মধ্যে ব্যাটারির দ্বারা সরবরাহকৃত মোট শক্তি (তড়িৎ চালক শক্তি) এবং রোধকগুলোতে ব্যয়িত মোট শক্তির পরিমাণ সমান হয়। গাণিতিকভাবে, একটি বদ্ধ লুপের বিভব পার্থক্যের বীজগাণিতিক সমষ্টি শূন্য ($\\sum V = 0$)।"
            ]
          },
          "signature": "fullmd:p2-ch03-current-electricity:t8:q1",
          "sourceTag": "KhU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "কির্শফের সূত্র"
        },
        {
          "typeId": 20308,
          "prompt": "কোন সুত্র ব্যবহার করে হুইটস্টোন ব্রীজ নীতি প্রতিপাদন করা যায়?",
          "options": [
            "কুলম্বের সুত্র",
            "কির্শফের সুত্র",
            "ফ্যারাডের সুত্র",
            "অ্যাম্পিয়ারের সুত্র"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কির্শফের সূত্র",
            "whyThisValue": "হুইটস্টোন ব্রিজের সাম্যাবস্থার শর্ত $(P/Q = R/S)$ প্রমাণ করার জন্য কির্শফের দুটি সূত্রই প্রয়োগ করা হয়:",
            "steps": [
              "কির্শফের প্রথম সূত্র (KCL): ব্রিজের প্রতিটি জংশন বা সংযোগ বিন্দুতে (যেমন B এবং D বিন্দু) তড়িৎ প্রবাহের বণ্টন নির্ণয়ে এটি ব্যবহৃত হয়।",
              "কির্শফের দ্বিতীয় সূত্র (KVL): ব্রিজের আবদ্ধ লুপগুলোর (যেমন ABD এবং BCD লুপ) মধ্য দিয়ে বিভব পার্থক্যের হিসাব করতে এটি ব্যবহৃত হয়।",
              "যখন গ্যালভানোমিটারের মধ্য দিয়ে কোনো তড়িৎ প্রবাহিত হয় না $(I_g = 0)$, তখন ব্রিজটি সাম্যাবস্থায় থাকে। কির্শফের সূত্র প্রয়োগ করে এই অবস্থায় পাওয়া যায়: $\\frac{P}{Q} = \\frac{R}{S}$"
            ]
          },
          "signature": "fullmd:p2-ch03-current-electricity:t8:q2",
          "sourceTag": "CU A 17-18, তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "কির্শফের সূত্র"
        },
        {
          "typeId": 20308,
          "prompt": "কোন সূত্র অনুসারে তড়িৎ বর্তনীর কোন সংযোগ বিন্দুতে মিলিত প্রবাহগুলোর বীজগাণিতিক সমষ্টি শূন্য হয়?",
          "options": [
            "ওহমের সূত্র",
            "কার্শফের ২য় সূত্র",
            "হুইটস্টনের সূত্র",
            "কোনোটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কির্শফের সূত্র",
            "whyThisValue": "কার্শফের ১ম সূত্র: “কোন তড়িৎ বর্তনীর সংযোগ বিন্দুতে মিলিত প্রবাহগুলোর বীজগণিতিক সমষ্টি শূন্য ।” কার্শফের ১ম সূত্রকে জাংশনের সূত্র বলা হয়",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t8:q3",
          "sourceTag": "JU A 21-22 SET M",
          "formulaIndex": 0,
          "formulaLabel": "কির্শফের সূত্র"
        },
        {
          "typeId": 20308,
          "prompt": "কোন সার্কিটের একটি সংযোগ বিন্দুতে যথাক্রমে 10A, 5A ও I প্রবেশ করে ও 20A বের হয়। কার্শফের সূত্র ব্যবহার করে এর মান বের কর।",
          "options": [
            "15A",
            "10A",
            "5A",
            "-5A"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কির্শফের সূত্র",
            "whyThisValue": "$$\\begin{array}{l}\\sum I_{\\text{in }}=\\sum I_{\\text{out }} \\\\ 10+5+I=20 \\\\ I=20-10-5 \\\\ =5 \\mathrm{~A}\\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t8:q4",
          "sourceTag": "JU A 12-13 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "কির্শফের সূত্র"
        }
      ]
    },
    {
      "typeNumber": 9,
      "typeKey": "p2-ch03-current-electricity:t9",
      "title": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
      "questions": [
        {
          "typeId": 20309,
          "prompt": "100 Ω রোধের একটি গ্যালভানোমিটার 10mA তড়িৎ প্রবাহ নিরাপদে গ্রহণ করতে পারে। 10A তড়িৎ প্রবাহ মাপার জন্য কত রোধের সান্ট দরকার?",
          "options": [
            "0.4 Ω",
            "0.3 Ω",
            "0.2 Ω",
            "0.1 Ω"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "এখানে, $n=\\frac{10}{10 \\times 10^{-3}}=1000$ $\\therefore$ সান্ট, $S=\\frac{r}{n-1}=\\frac{100}{1000-1}=0.1$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q1",
          "sourceTag": "JU A 18-10 SET D",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "একটি হুইটস্টোন ব্রিজের চার বাহুতে যথাক্রমে 6, 3, 4 ও 6$\\Omega$ মানের চারটি রোধ রয়েছে। চতুর্থ বাহুর রোধের সাথে কত রোধ সমান্তরালে ব্যবহার করলে ব্রিজটি সাম্যাবস্থায় থাকবে?",
          "options": [
            "3 Ω",
            "4Ω",
            "5Ω",
            "6Ω"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "একটি হুইটস্টোন ব্রিজের চার বাহুর রোধগুলো হলো $P = 6\\ \\Omega$, $Q = 3\\ \\Omega$, $R = 4\\ \\Omega$ এবং $S = 6\\ \\Omega$। সাম্যাবস্থার শর্ত: $\\frac{P}{Q} = \\frac{R}{S_{new}}$ $\\frac{6}{3} = \\frac{4}{S_{new}} \\implies 2 = \\frac{4}{S_{new}} \\implies S_{new} = \\frac{4}{2} = 2\\ \\Omega$। সমান্তরাল সংযোগের সূত্রানুযায়ী: $\\frac{1}{S_{new}} = \\frac{1}{S} + \\frac{1}{R_x}$ $\\frac{1}{2} = \\frac{1}{6} + \\frac{1}{R_x} \\implies \\frac{1}{R_x} = \\frac{1}{2} - \\frac{1}{6} = \\frac{3 - 1}{6} = \\frac{2}{6} = \\frac{1}{3} \\implies R_x = 3\\ \\Omega$। সুতরাং, চতুর্থ বাহুর রোধের সাথে $3\\ \\Omega$ রোধ সমান্তরালে ব্যবহার করলে ব্রিজটি সাম্যাবস্থায় থাকবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q2",
          "sourceTag": "JnU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "একটি ব্যাটারির অভ্যন্তরীণ রোধ 10Ω ভোল্টমিটার দিয়ে ব্যাটারির তড়িচ্চালক বল মাপলে 1% ত্রুটি পাওয়া যায়। ভোল্টমিটারের রোধ কত?",
          "options": [
            "890 Ω",
            "870 Ω",
            "970 Ω",
            "990Ω"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "প্রদত্ত মানসমূহ: ব্যাটারির অভ্যন্তরীণ রোধ, $r = 10 \\ \\Omega$, ত্রুটির পরিমাণ = $1\\% = 0.01$, ভোল্টমিটারের রোধ, $R = ?$ $\\text{Error} = \\frac{E - V}{E} = 0.01$, যেখানে $V = \\frac{R}{R + r} E$। সুতরাং, $1 - \\frac{R}{R + r} = 0.01 \\Rightarrow \\frac{r}{R + r} = 0.01 \\Rightarrow r = 0.01(R + r)$ $\\Rightarrow 10 = 0.01R + 0.1 \\Rightarrow 0.01R = 9.9 \\Rightarrow R = \\frac{9.9}{0.01} = 990 \\ \\Omega$। সঠিক উত্তর: (D) 990Ω (যদি ত্রুটি $\\frac{E-V}{V} = 0.01$ হয়, তবে $\\frac{r}{R} = 0.01 \\Rightarrow R = 1000\\ \\Omega$; কিন্তু প্রশ্নের প্রদত্ত অপশন অনুযায়ী ত্রুটি $\\frac{Ir}{E} = 0.01$ ধরা হয়েছে।)",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q3",
          "sourceTag": "JnU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "শান্ট ব্যবহার করা হয়-",
          "options": [
            "বিদ্যুৎ প্রবাহ কমাতে",
            "রোধ কমাতে",
            "বিভব কমাতে",
            "বিভব বাড়াতে"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "অত্যধিক বিদ্যুৎ প্রবাহের হাত থেকে রক্ষা পাওয়ার জন্য গ্যালভানোমিটারের সাথে শান্ট যুক্ত করা হয় অর্থাৎ গ্যালভানোমিটারের বিদ্যুৎ প্রবাহ কমানোর জন্য শান্ট ব্যবহার করা হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q4",
          "sourceTag": "JB 22",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "মিটার ব্রিজ নিচের কোনটির ভিত্তিতে কাজ করে?",
          "options": [
            "কাশফ এর নীতি",
            "হুইটস্টোন ব্রিজ নীতি",
            "বায়োট-স্যাভার্টের সূত্র",
            "অ্যাম্পিয়ারের সূত্র"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "মিটার ব্রিজ হুইটস্টোন ব্রিজের নীতির ভিত্তিতে কাজ করে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q5",
          "sourceTag": "CU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "সাম্যাবস্থায় হুইটস্টোন ব্রিজের গ্যালভানোমিটার প্রবাহের মান-",
          "options": [
            "সর্বোচ্চ",
            "শূণ্য",
            "মূল প্রবাহের সমান",
            "অসীম"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "ব্রিজটি সাম্যাবস্থায় থাকলে, IG = 0A",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q6",
          "sourceTag": "GST A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "100 Ω একটি গ্যালভানোমিটার 10 mA তড়িৎ প্রবাহ নিরাপদে গ্রহণ করতে পারে। 10 A তড়িৎ প্রবাহ মাপার জন্য কত ওহম রোধের একটি শান্টের দরকার হবে?",
          "options": [
            "0.01",
            "0.1",
            "1.0",
            "10.0"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "$$\\begin{aligned} S & =\\frac{r}{n-1}=\\frac{100}{1000-1} ;\\left[\\mathrm{n}=\\frac{10}{10 \\times 10^{-3}}=1000\\right] \\\\ & =0.1 \\Omega\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q7",
          "sourceTag": "KhU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "একটি 100 ওহমের গ্যালভানোমিটার 10 মিলি অ্যাম্পিয়ার বিদ্যুৎ নিরাপদে ব্যবহার করে। উক্ত গ্যালভানো মিটার দিয়ে 10 অ্যাম্পিয়ার বিদ্যুৎ নিরাপদে প্রবাহের জন্য সান্ট এর রোধ নির্ণয় কর।",
          "options": [
            "$10 \\Omega$",
            "$1 \\Omega$",
            "$0.1 \\Omega$",
            "$0.01 \\Omega$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "$\\mathrm{n}=\\frac{I}{I_g}=\\frac{10}{10 \\times 10^{-3}}=1000$ $\\therefore R=\\frac{r}{(n-1)}=\\frac{100}{1000-1}=\\frac{100}{999}=0.1001 \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q8",
          "sourceTag": "FET 21-22",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "একটি পোস্ট অফিস বক্সের ৪র্থ বাহু S-এ 1.0 m দৈর্ঘ্য এবং 1 × 10-6 m² প্রস্থচ্ছেদের একই ধাতুর দুটি তার সমান্তরালে যুক্ত করা হলো। এখন P বাহু থেকে 1000$\\Omega$, Q বাহু থেকে 10$\\Omega$ এবং R বাহু থেকে 2000$\\Omega$ রোধের প্লাগ উঠালে গ্যালভানোমিটার শূন্য বিক্ষেপ দেয়। তারের উপাদানের আপেক্ষিক রোধ কত?",
          "options": [
            "$20 \\times 10^{-6} \\Omega \\cdot \\mathrm{~m}$",
            "$40 \\times 10^{-6} \\Omega \\cdot \\mathrm{~m}$",
            "$20 \\times 10^{6} \\Omega \\cdot \\mathrm{~m}$",
            "$40 \\times 10^{6} \\Omega \\cdot \\mathrm{~m}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "হুইটস্টোন ব্রিজের সাম্যাবস্থার সূত্রানুসারে: $\\frac{P}{Q} = \\frac{R}{S} \\Rightarrow \\frac{1000}{10} = \\frac{2000}{S} \\Rightarrow S = \\frac{2000}{100} = 20 , \\Omega$ যেহেতু দুটি একই রকম তার সমান্তরালে যুক্ত হয়ে 20 Ω রোধ তৈরি করেছে: $\\frac{1}{S} = \\frac{1}{r} + \\frac{1}{r} \\implies \\frac{1}{20} = \\frac{2}{r} \\Rightarrow r = 40 , \\Omega$ আপেক্ষিক রোধ ($\\rho$) নির্ণয়: $\\rho = \\frac{rA}{L} = \\frac{40 \\times (1 \\times 10^{-6})}{1.0} = 4 \\times 10^{-5} , \\Omega m$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q9",
          "sourceTag": "DU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "হুইটস্টোন ব্রীজের সাহায্যে কী পরিমাপ করা হয়?",
          "options": [
            "প্রবাহ",
            "বিভব পার্থক্য",
            "তড়িৎ চালক শক্তি",
            "রোধ"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "হুইটস্টোন ব্রীজের সাহায্যে পরস্পর শ্রেণিবদ্ধভাবে চারটি রোধের যে কোনো তিনটি রোধের মান জানা থাকলে অপর রোধের মান বের করা যায়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q10",
          "sourceTag": "CU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "একটি হুইটস্টোন ব্রিজের চার বাহুতে যথাক্রমে $100 \\Omega, 300 \\Omega$ ， $24 \\Omega$ এবং $60 \\Omega$ একটি হুইটস্টোন ব্রিজের চতুর্থ বাহুতে কত মানের রোধ যুক্ত করলে এটি সাম্যাবস্থায় থাকবে?",
          "options": [
            "$12 \\Omega$ সমান্তরালে",
            "$12 \\Omega$ শ্রেণিতে",
            "$84 \\Omega$ সমান্তরালে",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "হুইটস্টোন ব্রিজ সাম্যাবস্থায় থাকার শর্ত: $\\frac{P}{Q} = \\frac{R}{S'}$ $\\frac{100}{300} = \\frac{24}{S'} \\Rightarrow \\frac{1}{3} = \\frac{24}{S'} \\Rightarrow S' = 24 \\times 3 = 72 , \\Omega$ বর্তমানে চতুর্থ বাহুতে $60 , \\Omega$ রোধ আছে। যেহেতু আমাদের $72 , \\Omega$ প্রয়োজন, তাই অতিরিক্ত রোধ শ্রেণি সমবায়ে (Series) যুক্ত করতে হবে। $S + x = S' \\Rightarrow 60 + x = 72 \\Rightarrow x = 72 - 60 = 12 , \\Omega$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q11",
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "100 Ω রোধের একটি গ্যালভানোমিটার 10 mA বিদ্যুৎ প্রবাহ নিরাপদে গ্রহণ করতে পারে। 10 A বিদ্যুৎ প্রবাহ পরিমাপের জন্য কত ওহম রোধের শান্ট ব্যবহার করা দরকার?",
          "options": [
            "0.1",
            "0.5",
            "1",
            "10"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "$$\\begin{array}{l} \\frac{\\mathrm{i}_{\\mathrm{S}}}{\\mathrm{i}}=\\frac{\\mathrm{S}}{\\mathrm{S}+\\mathrm{G}} \\ \\Rightarrow \\frac{10 \\times 10^{-3}}{10}=\\frac{\\mathrm{S}}{\\mathrm{S}+100} \\ \\Rightarrow 0.999 \\mathrm{~S}=100 \\times 10^{-3} \\ \\Rightarrow \\mathrm{~S}=\\frac{100}{999} \\therefore \\mathrm{~S}=0.1 \\Omega\\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q12",
          "sourceTag": "KhU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "একটি হুইটস্টেন ব্রিজের চারটি বাহু $P, Q, R$ এবং $S$-এ যথাক্রমে $8 \\Omega, 12 \\Omega, 16 \\Omega$ এবং $48 \\Omega$ রোধ যুক্ত আছে। ব্রিজটিকে সাম্যবস্থায় আনতে চতুর্থ বাহুতে কত রোধ কীভাবে যুক্ত করতে হবে?",
          "options": [
            "$24 \\Omega$ series",
            "$24 \\Omega$, parallel",
            "$48 \\boldsymbol{\\Omega}$ series",
            "$48 \\Omega$, paralles"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "$\\frac{12}{8}=\\frac{S}{16} \\Rightarrow S=\\frac{16 \\times 12}{8}=24$ কিন্তু S বাহুতে 48 রোধ যুক্ত থাকায় তুল্য রোধের পরিমাণ কমাতে হলে একটি রোধ সমান্তরালে যুক্ত করতে হবে। মনে করি, x মানের রোধ সমান্তরালে যুক্ত করতে হবে: $\\frac{1}{\\mathrm{~S}}=\\frac{1}{\\mathrm{x}}+\\frac{1}{48} \\Rightarrow \\frac{1}{\\mathrm{x}}=\\frac{1}{24}-\\frac{1}{48} \\Rightarrow \\mathrm{x}=\\frac{24 \\times 48}{48-24}=48 \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q13",
          "sourceTag": "DU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "$20\\Omega$ রোধের একটি গ্যালভানোমিটারের সাথে কত রোধের একটি শান্ট যুক্ত করলে মোট তড়িৎ প্রবাহ মাত্রার 1% গ্যালভানোমিটারের মধ্য দিয়ে যাবে?",
          "options": [
            "$0.25\\Omega$",
            "$2.0\\Omega$",
            "$0.2\\Omega$",
            "$0.02\\Omega$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "$I_g=\\frac{S}{S+G}I\\ \\Rightarrow\\frac{I_g}{I}=\\frac{S}{G+S}\\ \\ \\ \\therefore0.01=\\frac{S}{S+20}\\ \\ \\therefore S=0.2\\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q14",
          "sourceTag": "DU A 11-12, RU H 17-18",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "নিচের কোন যন্ত্রের সাহায্যে আপেক্ষিক রোধ পরিমাপ করা হয়?",
          "options": [
            "সবগুলো",
            "পটেনশিওমিটার",
            "মিটার ব্রীজ",
            "হুইস্টোন ব্রীজ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "যে যন্ত্রে এক মিটার দৈর্ঘ্যের সুষম প্রস্থচ্ছেদের রোধবিশিষ্ট তার লাগিয়ে হুইটস্টোন ব্রিজ নীতির সাহায্যে কোনো তারের উপাদানের রোধ তথা আপেক্ষিক রোধ নির্ণয় করা যায় তাকে মিটার ব্রিজ বলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q15",
          "sourceTag": "CU A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "মিটার ব্রীজ কোন নীতি অনুসারে কাজ করে?",
          "options": [
            "অ্যাম্পিয়ারের সূত্র",
            "হুইটস্টোন ব্রীজ নীতি",
            "ফার্মেটের নীতি",
            "কার্শফের সূত্র"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "মিটার ব্রীজ হুইটস্টোন ব্রীজ নীতি অনুসারে কাজ করে। মিটার ব্রীজের সাহায্যে অজানা রোধের মান নির্ণয় করা হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q16",
          "sourceTag": "CU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "একটি হুইটস্টোন ব্রিজের প্রথম, দ্বিতীয় ও তৃতীয় বাহুতে যথাক্রমে 8, 12 ও 16 ওহমের রোধ স্থাপন করে চতুর্থ বাহুতে কত রােধ যুক্ত করলে ব্রিজটি সাম্যাবস্থা প্রাপ্ত হবে?",
          "options": [
            "6Ω",
            "12Ω",
            "18Ω",
            "24Ω"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "$\\frac{\\mathrm{P}}{\\mathrm{Q}}=\\frac{\\mathrm{R}}{\\mathrm{s}} \\therefore \\mathrm{S}=\\frac{\\mathrm{R} \\times \\mathrm{Q}}{\\mathrm{P}}=\\frac{12 \\times 16}{\\mathrm{~8}}=24 \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q17",
          "sourceTag": "BUP FST 18 19",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "একটি অ্যামিটার 5A বিদ্যুৎ নিরাপদে মাপতে পারে। অ্যামিটারের অভ্যন্তরীণ রোধ r হলে ঐ অ্যামিটার দ্বারা 7.5A বিদ্যুৎ মাপার জন্য কত রোধের শান্ট দরকার?",
          "options": [
            "2r",
            "4r",
            "r/4",
            "r/2"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "$\\mathrm{I}_{\\mathrm{r}}=\\frac{\\mathrm{S}}{\\mathrm{r}+\\mathrm{S}} \\times \\mathrm{I} \\Rightarrow 5=\\frac{\\mathrm{S}}{\\mathrm{r}+\\mathrm{S}} \\times 7.5 \\Rightarrow 5 \\mathrm{r}+5 \\mathrm{~S}=7.5 \\mathrm{~S}$ $\\Rightarrow 2.5 S=5 r \\Rightarrow S=2 r$ (Ans : A.)",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q18",
          "sourceTag": "RU C 21-22 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "একটি হুইটস্টোন ব্রীজের চার বাহুর রোধ যথাক্রমে 8 Ω, 12 Ω, 16 Ω এবং 20 Ω । চতুর্থ বাহুর সাথে কত রোধ যুক্ত করলে ব্রীজটি সাম্যাবস্থায় আসবে?",
          "options": [
            "24 Ω",
            "12 Ω",
            "4 Ω",
            "2 Ω"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "$$\\begin{array}{l}\\frac{p}{q}=\\frac{r}{s} \\quad[p=8, q=12, r=16, s=20] \\ \\rightarrow s=\\frac{q \\times r}{p} \\ \\rightarrow s=\\frac{12 \\times 16}{8} \\ \\rightarrow s=24 \\\\ s>20,(\\text{ series }) \\\\ s_{1}=24-20=4\\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q19",
          "sourceTag": "RU C 21-22 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "শান্ট কি?",
          "options": [
            "স্বল্প মানের রােধ",
            "সমান্তরালে সংযুক্ত স্বল্পমানের রোধ",
            "স্বল্পমানের রােধ",
            "গ্যালভানােমিটারের সাথে সমান্তরালে সংযুক্ত স্বল্পমানের রােধ"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "অধিক পরিমাণ প্রবাহ গিয়ে যাতে গ্যালভানোমিটারকে নষ্ট করতে না পারে তার জন্য গ্যালভানোমিটারের সাথে সমান্তরাল সমবায়ে যে অল্পমানের রোধ সংযুক্ত করা হয় তাকে শান্ট বলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q20",
          "sourceTag": "CU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "100Ω রোধের একটি গ্যালভানোমিটারের সাথে কত শান্ট যুক্ত করলে মূল প্রবাহের শতকরা 99 ভাগ শান্টের মধ্য দিয়ে প্রবাহিত হবে?",
          "options": [
            "10.1Ω",
            "1.01Ω",
            "1.09Ω",
            "10.1Ω"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "$$\\begin{array}{l}I_{s}=\\frac{G I}{G+S} \\Rightarrow \\frac{99}{100} I=\\frac{100 I}{100+S} \\ \\Rightarrow(100+S) 99=100 \\times 100 \\ \\Rightarrow S=1.01 \\Omega\\end{array}$$ মূল প্রশ্নের বিকল্প ক) এবং ঘ) একই (10.1Ω) মুদ্রিত হয়েছে। সঠিক হিসাব ও উত্তর খ) 1.01Ω।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q21",
          "sourceTag": "JU A 18-19 SET A",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "সাম্যাবস্থায় একটি হুইটস্টোন ব্রীজের প্রথম তৃতীয় ও চতুর্থ বাহুতে যথাক্রমে 2Ω ,6Ω ও 12Ω রোধ যুক্ত আছে। দ্বিতীয় বাহুতে রোধ কত?",
          "options": [
            "2Ω",
            "4Ω",
            "6Ω",
            "8Ω"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "হইটস্টোন ব্রীজ নীতি, P = ১ম বাহু, Q = ২য় বাহু, R = ৩য় বাহু, S = ৪র্থ বাহু $$\\begin{array}{l} \\frac{P}{R}=\\frac{Q}{S} \\ \\Rightarrow Q=\\frac{2}{6} \\times 12 \\\\ =4 \\Omega\\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q22",
          "sourceTag": "RU C 14-15",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "100 ওহম গ্যালভানোমিটারের সাথে 1 ওহম সান্ট যুক্ত করলে মূল প্রবাহের কত শতাংশ গ্যালভানোমিটারের মধ্যে যাবে (কাছাকাছি মান)?",
          "options": [
            ".99%",
            "10%",
            "101%",
            "0.1%"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "$\\frac{\\mathrm{I}_{\\mathrm{g}}}{\\mathrm{I}}=\\frac{\\mathrm{S}}{\\mathrm{S}+\\mathrm{G}}=\\frac{1}{1+100}=0.0099=.99\\%$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q23",
          "sourceTag": "JU A 17-18 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "একটি হুইটস্টোন ব্রীজের চার বাহুতে যথাক্রমে 100 Ω, 300 Ω, 24 Ω এবং 60 Ω রোধ আছে। চতুর্থ বাহুতে কত রোধ কিভাবে সংযুক্ত করলে ব্রীজটি ভারসাম‌্য অবস্থায় আসবে?",
          "options": [
            "সমান্তরাল সংযোগে 12 Ω",
            "শ্রেণি সংযোগে 12 Ω",
            "সমান্তরাল সংযোগে 100 Ω",
            "শ্রেণি সংযোগে 100 Ω"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "$$\\begin{aligned} & \\frac{P}{Q}=\\frac{R}{S} \\ \\Rightarrow & \\frac{100}{300}=\\frac{24}{S} \\ \\Rightarrow & S=24 \\times 3=72 \\Omega \\ \\therefore & S=60+R_{x} \\ \\Rightarrow & R_{x}=12 \\Omega\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q24",
          "sourceTag": "DC 23, RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "একটি হুইটস্টোন মিটার ব্রীজের চার বাহুতে যথাক্রমে 6ohm, 3ohm, 4ohm, 4ohm। এর চারটি রোধ রয়েছে। চতুর্থ বাহুর সাথে কত মানের রোধ সমান্তরালে যুক্ত করলে ব্রীজটি সাম্যাবস্থায় থাকবে?",
          "options": [
            "2 ohm",
            "4 ohm",
            "6ohm",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "সঠিক উত্তর: 4 ohm।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q25",
          "sourceTag": "JU A 15-16 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "100$\\Omega$ রোধের একটি গ্যালভানোমিটার 10 mA তড়িৎ নিরাপদে গ্রহণ করতে পারে। 10 A তড়িৎ প্রবাহ মাপার জন্য কত রোধের এটি শান্টের দরকার?",
          "options": [
            "$1.000\\ \\Omega$",
            "$0.1001\\ \\Omega$",
            "$0.200\\ \\Omega$",
            "$0.001\\ \\Omega$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "$n=\\frac{10}{10\\times10^{-3}}=1000\\ \\ \\therefore S=\\frac{G}{n-1}=\\frac{100}{1000-1}=0.1001\\ \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q26",
          "sourceTag": "DU A 09-10",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "15V পর্যন্ত মাপা যায় একটি ভোল্টমিটারের রোধ 1000 Ω, ভোল্টমিটারটি দ্বারা সর্বোচ্চ 45V পর্যন্ত মাপার জন্য শ্রেণী সমবায়ে কত রোধ যোগ করতে হবে?",
          "options": [
            "2000Ω",
            "3000Ω",
            "1000Ω",
            "500Ω"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "$$\\begin{aligned} n & =\\frac{45}{15}=3 \\\\ R & =(n-1) r \\\\ & =(3-1) \\times 1000 \\\\ & =2000 \\Omega .\\end{aligned}$$ $\\therefore$ যুক্ত রোধ, $S = (n-1)r = (3-1) \\times 1000 = 2000~\\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q27",
          "sourceTag": "RU H 14-15",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "3A বিদ্যুৎ প্রবাহে একটি ট্যানজেন্ট গ্যালভানোমিটারের বিক্ষেপ 30° হয়। কত প্রবাহের বিক্ষেপ 45° হবে?",
          "options": [
            "$\\frac{\\sqrt 3}{3} A$",
            "3√3 A",
            "$\\frac{\\sqrt 3}{2} A$",
            "2√3 A"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "$I \\propto \\tan \\theta$ $\\frac{I_{1}}{I_{2}}=\\frac{\\tan \\theta_{1}}{\\tan \\theta_{2}} \\Rightarrow \\frac{3}{I_{2}}=\\frac{\\tan 30^{\\circ}}{\\tan 45^{\\circ}} \\Rightarrow \\frac{3}{I_{2}}=\\frac{\\frac{1}{\\sqrt{3}}}{1} \\Rightarrow I_{2}=3 \\sqrt{3} \\mathrm{~A}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q28",
          "sourceTag": "JU A 14-15 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "20Ω রোধের একটি গ্যালভানোমিটারের সাথে কত রোধের একটি শান্ট যুক্ত করলে মোট তড়িৎ প্রবাহমাত্রার 1% গ্যালভানোমিটারের মধ্য দিয়ে যাবে?",
          "options": [
            "0.25 Ω",
            "2.0 Ω",
            "0.2 Ω",
            "0.02 Ω"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "$1\\%$ তড়িৎ গ্যালভানোমিটার এর মধ্য দিয়ে যায়, $I_G = \\frac{1 \\times I}{100} = 0.01 I A$, $I_S = (1 - 0.01) I = 0.99 I A$ $I_G R_G = I_S R_S \\Rightarrow 0.01 I \\times 20 = 0.99 I \\times R_S \\Rightarrow R_S = 0.20~\\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q29",
          "sourceTag": "JU A 13-14 SET 1, RU H 13-14",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "2.7 ওহম রোধের একটি অ্যামিটার 1 অ্যাম্পিয়ার তড়িৎপ্রবাহ গ্রহণ করতে পারে। 10 অ্যাম্পিয়ার তড়িৎপ্রবাহ মাপতে এর সাথে কত রোধের শান্ট ব্যবহার করতে হবে?",
          "options": [
            "$0.1\\Omega$",
            "$0.3\\Omega$",
            "$0.27\\Omega$",
            "$0.4\\Omega$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "দেয়া আছে, $r = 2.7 \\Omega$, $n = \\frac{10}{1} = 10$ শান্টের রোধ, $S = \\frac{r}{n-1} = \\frac{2.7}{\\frac{10}{1}-1} = 0.3 \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q30",
          "sourceTag": "RU H 11-12",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "ভোল্টমিটার বা অ্যামিটার এর জন্য নিচের কোন বাক্যটি সঠিক?",
          "options": [
            "অ্যামিটারের রোধ উচ্চ মানের",
            "ভোল্টমিটার বর্তনীতে সিরিজ সংযোগ করতে হয়",
            "অ্যামিটার বর্তনীতে সিরিজ সংযোগ করতে হয়",
            "গ্যালভানোমিটারের সাথে স্বল্প মানের রোধ সমান্তরালে যুক্ত করে ভোল্টমিটার তৈরি করা হয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "অ্যামিটার বর্তনীতে সিরিজে সংযুক্ত করা হয়।",
            "steps": [
              "ভোল্টমিটার বর্তনীতে সমান্তরালে সংযুক্ত করা হয়।"
            ]
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q31",
          "sourceTag": "JU A 12-13 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "একটি পোস্ট অফিস বক্সের অনুপাত বাহু দুটিতে 100 ওহম ও 10 ওহম রোধ যুক্ত করা হল। তৃতীয় বাহুতে 511 ওহম রোধ যুক্ত করায় গ্যালভানোমিটারে শূন্য বিক্ষেপ পাওয়া গেল। চতুর্থ বাহুতে অজানা রোধের মান-",
          "options": [
            "0.511",
            "5.11",
            "51.1",
            "511"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "প্রথম বাহু, $P=100\\Omega$, দ্বিতীয় বাহু, $Q=10\\Omega$, তৃতীয় বাহু, $R=511\\Omega$, চতুর্থ বাহু, $S=?\\Omega$ আমরা জানি, $\\frac{P}{Q}=\\frac{R}{S} \\Rightarrow S=\\frac{Q}{P} \\times R=\\frac{10}{100} \\times 511=51.1 \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q32",
          "sourceTag": "JU A 11-12 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "বিদ্যুৎ প্রবাহমাত্রা নির্ভুলভাবে জানা যায় কিসের সাহায্য?",
          "options": [
            "ভোল্টমিটার",
            "অ্যামিটার",
            "পোটেনসিও মিটার",
            "ভোল্টামিটার"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "অ্যামিটার— বিদ্যুৎ প্রবাহমাত্রা নির্ভুলভাবে পরিমাপ করা যায়।",
            "steps": [
              "পোষ্ট অফিস বক্স— অজানা রোধ নির্ণয়",
              "মিটার ব্রীজ— আপেক্ষিক রোধ নির্ণয়",
              "পোটেনশিওমিটার— দুটি কোষের তড়িচ্চালক বলের তুলনা"
            ]
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q33",
          "sourceTag": "RU F 15-16",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "সমান পাক সংখ্যার A ও B দুটি টাঞ্জেন্ট গ্যাল্ভানোমিটার শ্রেণী সমবায়ে যুক্ত করা আছে। এদের মধ্য দিয়ে বিদ্যুৎ প্রবাহিত করায় বিক্ষেপ যথাক্রমে 30° ও 60° পাওয়া গেল। A ও B এর কুন্ডলীর ব্যাসার্ধের অনুপাত হবে -",
          "options": [
            "1:3",
            "4:1",
            "1:2",
            "3:1"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "$r_{1}: r_{2}=\\tan 30^{\\circ}: \\tan 60^{\\circ}=\\frac{1}{\\sqrt{3}}: \\sqrt{3}=1: 3$ গুরুত্বপূর্ণ উত্তর-ত্রুটি! ট্যাঞ্জেন্ট গ্যালভানোমিটারের সূত্র $I = \\frac{2r B_H}{\\mu_0 N}\\tan\\theta$। শ্রেণি সমবায়ে $I$, $N$ ও $B_H$ সমান হওয়ায় $r \\propto \\cot\\theta$ (বা $r_1\\tan\\theta_1 = r_2\\tan\\theta_2$)। তাই $\\frac{r_1}{r_2} = \\frac{\\tan 60^\\circ}{\\tan 30^\\circ} = \\frac{\\sqrt{3}}{1/\\sqrt{3}} = 3:1$। Chorcha-এর চিহ্নিত উত্তর ক) 1:3 ভুল; সঠিক উত্তর ঘ) 3:1।",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q34",
          "sourceTag": "JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "একটি হুইটস্টোন ব্রীজের চারটি বাহুতে যথাক্রমে 6, 18, 10 এবং 20 ওহমের রোধ যুক্ত আছে। চতুর্থ বাহুতে কত মানের রোধ শ্রেণি সমবায়ে যুক্ত করলে ব্রীজটি সাম্যাবস্থা প্রাপ্ত হবে?",
          "options": [
            "20$\\Omega$",
            "30$\\Omega$",
            "10$\\Omega$",
            "40$\\Omega$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "$\\frac{6}{18}=\\frac{10}{S}\\ \\therefore S=30\\Omega$ এক্ষেত্রে, $S>20\\ \\ \\ \\ \\therefore S'=(30-20)=10\\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q35",
          "sourceTag": "DU A 06-07",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "একটি অ্যামিটারের অভ্যন্তরীণ রোধ 2Ω এবং সর্বোচ্চ 0.2 A পর্যন্ত প্রবাহ মাপতে পারে। এর সাহায্যে 2 A পর্যন্ত প্রবাহ মাপতে হলে শান্টে কত রোধ লাগাতে হবে ?",
          "options": [
            "5Ω",
            "1Ω",
            "0.22Ω",
            "0.80Ω"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "$$\\begin{array}{l}n=\\frac{2}{0.2}=10 \\ \\therefore \\mathrm{S}=\\frac{\\mathrm{R}}{\\mathrm{n}-1}=\\frac{2}{9}=0.22 \\Omega\\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q36",
          "sourceTag": "DU A 04-05",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "কি নির্ণয়ে পটেনশিওমিটার ব্যবহৃত হয়?",
          "options": [
            "রোধ নির্ণয়ে",
            "প্রবাহমাত্রা নির্ণয়ে",
            "তড়িচ্চালক শক্তি নির্ণয়ে",
            "চার্জের পরিমাণ নির্ণয়ে"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "যে যন্ত্রের সাহায্যে বিভব পতন পদ্ধতিতে বিভব পার্থক্য ও তড়িচ্চালক শক্তি পরিমাপ করা হয় তাকে পটেনশিওমিটার (Potentiometer) বলে",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q37",
          "sourceTag": "RU F 11-12",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        },
        {
          "typeId": 20309,
          "prompt": "20Ω রোধের একটি গ্যালভানোমিটারের সাথে কত রোধের একটি শান্ট যুক্ত করলে মোট তড়িৎ প্রবাহমাত্রার 1% গ্যালভানোমিটারের ভিতর দিয়ে যাবে?",
          "options": [
            "20Ω",
            "0.20Ω",
            "0.85 Ω",
            "None"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ",
            "whyThisValue": "$\\frac{I_g}{I} = \\frac{S}{G+S} \\implies \\frac{1}{100} = \\frac{S}{20 +S} \\therefore S = 0.20 \\Omega$",
            "steps": []
          },
          "signature": "fullmd:p2-ch03-current-electricity:t9:q38",
          "sourceTag": "DU A 00-01",
          "formulaIndex": 0,
          "formulaLabel": "শান্ট,মিটার ব্রিজ . হুইটস্টোন ব্রিজ, ফিউজ"
        }
      ]
    }
  ]
};
