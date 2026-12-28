import type { FullBankChapterData } from "./types";

export const FULL_BANK_P1_CH10_IDEAL_GAS: FullBankChapterData = {
  "subject": "physics",
  "paper": 1,
  "chapterNumber": 10,
  "chapterId": "ch10-ideal-gas",
  "chapterNameBn": "আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব",
  "sourceKind": "full-md",
  "totalMcqCount": 170,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "ch10-ideal-gas:t1",
      "title": "আদর্শ গ্যাস",
      "questions": [
        {
          "typeId": 11001,
          "prompt": "আদর্শ গ্যাসের ক্ষেত্রে চাপ, আয়তন ও তাপমাত্রার মধ্যে সম্পর্ক কোনটি?",
          "options": [
            "$\\text{PV} = \\text{RT}$",
            "$\\text{PV} = n\\text{RT}$",
            "$\\text{PV} = \\text{KT}^{-1}$",
            "$\\text{PV} = \\text{RT}^{-1}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আদর্শ গ্যাস",
            "whyThisValue": "সঠিক উত্তর: (খ) $PV=nRT$ আদর্শ গ্যাসের সমীকরণ হলো $PV=nRT$ এখানে $P$ হলো চাপ, $V$ হলো আয়তন, $n$ হলো গ্যাসের মোল সংখ্যা, $R$ হলো সার্বজনীন গ্যাস ধ্রুবক এবং $T$ হলো পরম তাপমাত্রা। নির্দিষ্ট পরিমাণ গ্যাসের জন্য $n$ ও $R$ ধ্রুবক হওয়ায় $PV\\propto T$ অর্থাৎ চাপ ও আয়তনের গুণফল তাপমাত্রার সমানুপাতিক।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t1:q1",
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "formulaIndex": 0,
          "formulaLabel": "আদর্শ গ্যাস"
        },
        {
          "typeId": 11001,
          "prompt": "আদর্শ তাপমাত্রা ও চাপে (STP) থাকা একটি গ্যাসের আয়তন রুদ্ধতাপীয় প্রক্রিয়ায় সংকুচিত করায় এর চাপ প্রাথমিক চাপের $2.5$ গুণ হলো। গ্যাসটির চূড়ান্ত চাপ কত $\\text{N/m}^2$? (গ্যাসটির $\\gamma = 1.4$)",
          "options": [
            "$2.5325 \\times 10^5$",
            "$2.908 \\times 10^4$",
            "$2.098 \\times 10^4$",
            "$2.980 \\times 10^4$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "আদর্শ গ্যাস",
            "whyThisValue": "দেওয়া আছে: প্রাথমিক চাপ, $P_1 = 1 \\text{ atm} = 1.013 \\times 10^5 \\text{ N/m}^2$ (যেহেতু STP বলা হয়েছে) চূড়ান্ত চাপ, $P_2 = 2.5 \\times P_1$ গ্যাসের মোলার আপেক্ষিক তাপের অনুপাত, $\\gamma = 1.4$ হিসাব: যেহেতু প্রশ্নে সরাসরি বলা হয়েছে চাপ বেড়ে 2.5 গুণ হয়, তাই আমাদের শুধু প্রাথমিক চাপের সাথে 2.5 গুণ করলেই চূড়ান্ত চাপ পাওয়া যাবে। $P_2 = 2.5 \\times P_1$ $P_2 = 2.5 \\times (1.013 \\times 10^5 \\text{ N/m}^2)$ $P_2 = 2.5325 \\times 10^5 \\text{ N/m}^2$ সঠিক উত্তর: ক) $2.5325 \\times 10^5 \\text{ N/m}^2$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t1:q2",
          "sourceTag": "KhU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "আদর্শ গ্যাস"
        },
        {
          "typeId": 11001,
          "prompt": "আদর্শ গ্যাস কর্তৃক প্রযুক্ত চাপ হলো-",
          "options": [
            "$\\frac{1}{2} \\rho^{2} c$",
            "$\\frac{1}{4} \\rho c^{2}$",
            "$\\frac{1}{3} \\rho c^{2}$",
            "$\\frac{1}{3} \\rho c^{3}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আদর্শ গ্যাস",
            "whyThisValue": "আদর্শ গ্যাস কর্তৃক প্রযুক্ত চাপ হলো $\\frac{1}{3} \\rho c^{2}$ । এখানে, $\\rho$ হলো গ্যাসের ঘনত্ব এবং $c$ হলো গ্যাসের অণুসমূহের মূল গড় বর্গবেগ।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t1:q3",
          "sourceTag": "Jnu A 24-25(Shift-1)",
          "formulaIndex": 0,
          "formulaLabel": "আদর্শ গ্যাস"
        },
        {
          "typeId": 11001,
          "prompt": "নিচের কোনটি আদর্শ গ্যাসের বৈশিষ্ট্য নয়?",
          "options": [
            "গ্যাস অণুগুলোর মধ্যে কোন আন্তঃআণবিক বল থাকে না",
            "গ্যাসের আণবিক গতিশক্তি নির্দিষ্ট তাপমাত্রায় সবসময় একই থাকে",
            "গ্যাস অণুগুলোর মধ্যে স্থিতিস্থাপক সংঘর্ষ হয়",
            "গ্যাসের আণবিক গতি ব্রাউনীয় গতির সাথে সম্পর্কিত থাকে"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "আদর্শ গ্যাস",
            "whyThisValue": "আদর্শ গ্যাসের বৈশিষ্ট্যগুলি হল:",
            "steps": [
              "গ্যাসের অণুগুলির মধ্যে কোনো আন্তঃআণবিক আকর্ষণ বা বিকর্ষণ বল নেই।",
              "গ্যাসের অণুগুলির মধ্যে সংঘর্ষ সম্পূর্ণ স্থিতিস্থাপক হয়।",
              "নির্দিষ্ট তাপমাত্রায় গ্যাসের অণুগুলির গড় গতিশক্তি সর্বদা একই থাকে। ব্রাউনীয় গতি হল তরল বা গ্যাসের মধ্যে ভাসমান কণার এলোমেলো গতি, যা আদর্শ গ্যাসের বৈশিষ্ট্য নয়।"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t1:q4",
          "sourceTag": "RU C 24-25",
          "formulaIndex": 0,
          "formulaLabel": "আদর্শ গ্যাস"
        },
        {
          "typeId": 11001,
          "prompt": "বাস্তব গ্যাস কখন আদর্শ গ্যাসের ন্যায় আচরণ করে?",
          "options": [
            "উচ্চচাপে ও নিম্ন তাপমাত্রায়",
            "উচ্চচাপে ও উচ্চ তাপমাত্রায়",
            "নিম্নচাপে ও নিম্ন তাপমাত্রায়",
            "নিম্নচাপে ও উচ্চ তাপমাত্রায়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "আদর্শ গ্যাস",
            "whyThisValue": "আদর্শ গ্যাস : তাত্ত্বিকভাবে যেসব গ্যাস সকল তাপমাত্রা ও চাপে গ্যাসসূত্রসমূহ (বয়েল ও চার্লসের সূত্র) এবং গ্যাসের গতিতত্ত্বের স্বীকার্যসমূহ পুরোপুরি মেনে চলে সেসব গ্যাসকে আদর্শ গ্যাস বলে। সাধারণভাবে কোনো গ্যাসই সকল তাপমাত্রা বা চাপে বয়েলের সূত্র বা চার্লসের সূত্র মেনে চলে না; এ গ্যাসগুলোকে বাস্তব গ্যাস (Real gas) বলে। যেমন, $\\text{O}_2$, $\\text{N}_2$, $\\text{H}_2$, He, বায়ু ইত্যাদি বাস্তব গ্যাস। বাস্তব গ্যাসসমূহ নিম্নচাপ ও উচ্চ তাপমাত্রায় আদর্শ গ্যাসের মতো আচরণ করে। বাস্তব ক্ষেত্রে আদর্শ গ্যাস পাওয়া সম্ভব নয়, আদর্শ গ্যাস একটি কাল্পনিক ধারণা মাত্র।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t1:q5",
          "sourceTag": "BB 15, BUP FST 20-21",
          "formulaIndex": 0,
          "formulaLabel": "আদর্শ গ্যাস"
        },
        {
          "typeId": 11001,
          "prompt": "কোন শর্তে বাস্তব গ্যাসগুলো আদর্শ গ্যাস সমীকরণ অনুসরন করে?",
          "options": [
            "কম চাপ ও অধিক তাপমাত্রা",
            "বেশী চাপ ও কম তাপমাত্রা",
            "পরম শূণ্য তাপমাত্রা",
            "অধিক তাপমাত্রা"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "আদর্শ গ্যাস",
            "whyThisValue": "বাস্তব গ্যাসের বৈশিষ্ট্য : (১) বাস্তব গ্যাসগুলো পুরোপুরিভাবে গ্যাসীয় সমীকরণ PV =nRT মেনে চলে না। (২) $1 \\mathrm{~atm}$ চাপ বা তার নিচে এবং উচ্চ তাপমাত্রায় বাস্তব গ্যাসসমূহ মোটামুটি আদর্শ আচরণ করে। (৩) চাপ যতই নিম্ন এবং তাপমাত্রা যতই উচ্চ হয়, বাস্তব গ্যাসসমূহের আচরণ ততই আদর্শ গ্যাসের ন্যায় হয়। কিন্তু উচ্চচাপ ও নিম্নতাপমাত্রায় আদর্শ আচরণ থেকে বাস্তব গ্যাসের যথেষ্ট বিচ্যুতি ঘটে। (8) বাস্তব গ্যাসের জন্য প্রয্যোজ্য হলো ভ্যানডার ওয়ালস্ সমীকরণ; যেমন $\\left(P+\\frac{n^{2} a}{V^{2}}\\right)(V-n b)=n R T$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t1:q6",
          "sourceTag": "CU-A 19-20 Set-1",
          "formulaIndex": 0,
          "formulaLabel": "আদর্শ গ্যাস"
        },
        {
          "typeId": 11001,
          "prompt": "10 লিটার আয়তনের বদ্ধ পাত্রে 300 K তাপমাত্রায় 16g অক্সিজেন যে চাপ প্রদর্শন করে, একই পাত্রে একই তাপমাত্রায় কত গ্রাম নাইট্রোজেন রাখলে একই চাপ প্রদর্শন করবে?",
          "options": [
            "14",
            "16",
            "18",
            "32"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "আদর্শ গ্যাস",
            "whyThisValue": "নাইট্রোজেনের জন্য, $\\mathrm{V}{2}=\\mathrm{V}{1}=10 \\mathrm{~L} ; \\mathrm{T}{2}=\\mathrm{T}{1}=300 \\mathrm{~K} ; \\mathrm{m}{2}=? ; \\mathrm{n}{2}=28$ অক্সিজেনের জন্য, $\\mathrm{V}{1}=10 \\mathrm{~L} ; \\mathrm{T}{1}=300 \\mathrm{~K} ; \\mathrm{m}{1}=16 \\mathrm{~g} ; \\mathrm{n}{1}=32$ $\\frac{P_{1} V_{1}}{n_{1} T_{1}}=\\frac{P_{2} v_{2}}{n_{2} T_{2}} \\Rightarrow n_{1}=n_{2} \\Rightarrow \\frac{16}{32}=\\frac{m}{28} \\therefore m=14$ বিকল্প সমাধান: $\\mathrm{O}{2}$ এর মোল সংখ্যা $=\\frac{16}{32}=0.5 \\mathrm{~mol}$ $\\therefore \\mathrm{N}{2}$ এর মোল সংখ্যা $=0.5 \\mathrm{~mol}$ $\\therefore$ ভর $=0.5 \\times 28 \\mathrm{~g}=14 \\mathrm{~g}$",
            "steps": [
              "(শুদ্ধি নোট: ব্যাখ্যায় অক্সিজেন ও নাইট্রোজেনের মোলার ভর $M_1 = 32\\ \\text{g/mol}$ ও $M_2 = 28\\ \\text{g/mol}$-এর পরিবর্তে ভুলবশত মোল সংখ্যার প্রতীক $n_1 = 32$ ও $n_2 = 28$ লেখা হয়েছে (যদিও চূড়ান্ত হিসাব $m = 14\\ \\text{g}$ সঠিক)।)"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t1:q7",
          "sourceTag": "GST A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "আদর্শ গ্যাস"
        },
        {
          "typeId": 11001,
          "prompt": "কী অবস্থায় বাস্তব গ্যাস আদর্শ গ্যাস সমীকরণ অনুসরণ করে?",
          "options": [
            "Low temperature and high pressure",
            "High temperature and low pressure",
            "Absolute zero temperature",
            "High pressure"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আদর্শ গ্যাস",
            "whyThisValue": "বাস্তব গ্যাসসমূহ নিম্নচাপ ও উচ্চ তাপমাত্রায় আদর্শ গ্যাসের মতো আচরণ করে। বাস্তব ক্ষেত্রে আদর্শ গ্যাস পাওয়া সম্ভব নয়, আদর্শ গ্যাস একটি কাল্পনিক ধারণা মাত্র।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t1:q8",
          "sourceTag": "DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "আদর্শ গ্যাস"
        },
        {
          "typeId": 11001,
          "prompt": "নিচের কোনটি আদর্শ গ্যাস?",
          "options": [
            "O2",
            "He",
            "N2",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "আদর্শ গ্যাস",
            "whyThisValue": "যে গ্যাস সব তাপমাত্রা ও চাপে গ্যাস সূত্রসমূহ যথা বয়েল, চার্লস এবং আভোগেড্রো সূত্র পুরোপুরি মেনে চলে, তাকে আদর্শ গ্যাস বলে। যখন কোন গ্যাস গ্যাসীয় সূত্রসমূহ মেনে চলে তখন তার আচরণ $\\mathrm{PV}=\\mathrm{nRT}$ সমীকরণ দ্বারা নিয়ন্ত্রিত হয়। বাস্তবে কোন গ্যাস আদর্শভাবে আচরণ করে না এবং আদর্শ গ্যাস একটি কাল্পনিক ধারণা মাত্র।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t1:q9",
          "sourceTag": "CU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "আদর্শ গ্যাস"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "ch10-ideal-gas:t2",
      "title": "গ্যাস সূত্রাবলি",
      "questions": [
        {
          "typeId": 11002,
          "prompt": "27°C তাপমাত্রায় কোন গ্যাসের চাপ 4.5 × 10⁵ Pa হলে 127°C তাপমাত্রায় চাপ কত হবে?",
          "options": [
            "6 x 10⁵ Pa",
            "4.5 x 10⁵ Pa",
            "9 x 10⁵ Pa",
            "6.5 x 10⁵ Pa"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "স্থির আয়তনে চাপের সূত্র অনুযায়ী, $\\frac{P_1}{T_1}=\\frac{P_2}{T_2}$ $T_1=27+273=300\\text{ K}$, $T_2=127+273=400\\text{ K}$ $P_2=\\frac{P_1T_2}{T_1}=\\frac{4.5\\times10^{5}\\times400}{300}=6\\times10^{5}\\text{ Pa}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q1",
          "sourceTag": "JnU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "একটি পাত্রে $0^\\circ$ সেলসিয়াস তাপমাত্রায় কিছু গ্যাস রক্ষিত আছে। কত তাপমাত্রায় গ্যাসের চাপ $0^\\circ$ সেলসিয়াস তাপমাত্রার চাপের এক-তৃতীয়াংশ হবে?",
          "options": [
            "$91 K$",
            "$71 K$",
            "$51 K$",
            "$111 K$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "এই সমস্যার সমাধানের জন্য চার্লসের সূত্র ব্যবহার করতে হবে, যেখানে স্থির আয়তনে গ্যাসের চাপ তার পরম তাপমাত্রার সমানুপাতিক। প্রদত্ত তথ্য: প্রাথমিক তাপমাত্রা, $T_1 = 0^\\circ C = (0 + 273) K = 273 K$ প্রাথমিক চাপ, $P_1$ অন্তিম চাপ, $P_2 = \\frac{1}{3} P_1$ অন্তিম তাপমাত্রা, $T_2 = ?$ চার্লসের সূত্র প্রয়োগ: স্থির আয়তনে গ্যাসের চাপ ($P$) তার পরম তাপমাত্রার ($T$) সমানুপাতিক, অর্থাৎ, $\\frac{P_1}{T_1} = \\frac{P_2}{T_2}$ মান বসিয়ে গণনা: $\\frac{P_1}{273} = \\frac{\\frac{1}{3} P_1}{T_2}$ এখন, $P_1$ উভয় পাশ থেকে বাতিল করা যায়: $\\frac{1}{273} = \\frac{1}{3 T_2}$ আড়াআড়ি গুণ করে পাই: $3 T_2 = 273$ $T_2 = \\frac{273}{3}$ $T_2 = 91 K$ সুতরাং, $91 K$ তাপমাত্রায় গ্যাসের চাপ $0^\\circ$ সেলসিয়াস তাপমাত্রার চাপের এক-তৃতীয়াংশ হবে।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q2",
          "sourceTag": "GST A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "গ্যাস প্রসঙ্গে 'PV' কি নির্দেশ করে?",
          "options": [
            "ক্ষমতা",
            "ভরবেগ",
            "শক্তি",
            "জড়তা"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "গ্যাসের ক্ষেত্রে 'PV' দ্বারা শক্তি (Energy) নির্দেশ করা হয়। এখানে 'P' হল গ্যাসের চাপ (pressure) এবং 'V' হল গ্যাসের আয়তন (volume)। চাপ এবং আয়তনের গুণফল গ্যাসের মোট অভ্যন্তরীণ শক্তি বা কাজের সাথে সম্পর্কিত। আদর্শ গ্যাসের ক্ষেত্রে, PV = nRT, যেখানে n হল মোলের সংখ্যা, R হল সার্বজনীন গ্যাস ধ্রুবক এবং T হল পরম তাপমাত্রা। এই সমীকরণটিও মূলত গ্যাসের শক্তির ধারণার সাথে সামঞ্জস্যপূর্ণ।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q3",
          "sourceTag": "KhU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "ভিন্ন ভিন্ন চারটি পাত্রে নিম্নলিখিত গ্যাসগুলোর প্রতিটির 0.5 মোল রাখা হয়েছে। কোন গ্যাসটির তাপমাত্রা সর্বোচ্চ হবে? (There are four different containers, each containing 0.5 mole of the following gases. Which gas will be at the highest temperature?)",
          "options": [
            "3.0 L ক্রিপ্টন 300 kPa চাপে (3.0 L of krypton at 300 kPa)",
            "6.0 L নিয়ন 160 kPa চাপে (6.0 L of neon at 160 kPa)",
            "8.0 L হিলিয়াম 120 kPa চাপে (8.0 L of helium at 120 kPa)",
            "4.0 L আর্গন 250 kPa চাপে (4.0 L of argon at 250 kPa)"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "আদর্শ গ্যাস সমীকরণ থেকে তাপমাত্রা $T=\\frac{PV}{nR}$। সব পাত্রে মোল সংখ্যা সমান (0.5 mol), তাই $PV$ যার বেশি তার তাপমাত্রা বেশি। (ক) ক্রিপ্টন: $300\\times3.0=900\\text{ kPa L}$ (খ) নিয়ন: $160\\times6.0=960\\text{ kPa L}$ (গ) হিলিয়াম: $120\\times8.0=960\\text{ kPa L}$ (ঘ) আর্গন: $250\\times4.0=1000\\text{ kPa L}$ $\\therefore$ 250 kPa চাপে 4.0 L আর্গনের তাপমাত্রা সর্বোচ্চ ($T=\\frac{1000}{0.5\\times8.314}\\approx240.6\\text{ K}$)।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q4",
          "sourceTag": "DU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "পরম স্কেলে চার্লসের সূত্র কোনটি?",
          "options": [
            "$PV = k$",
            "$V = kT'$",
            "$\\frac{V_1}{T_2} = \\frac{V_2}{T_1}$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "সঠিক উত্তর: (B) $V = kT'$ চার্লসের সূত্র অনুযায়ী, স্থির চাপে নির্দিষ্ট ভরের গ্যাসের আয়তন ($V$) পরম তাপমাত্রার ($T'$) সমানুপাতিক। গাণিতিকভাবে একে লেখা যায়: $V \\propto T'$ বা, $V = kT'$ যেখানে $k$ একটি সমানুপাতিক ধ্রুবক। এখানে $T'$ হলো পরম স্কেলে তাপমাত্রা। তাই পরম স্কেলে চার্লসের সঠিক সূত্রটি হলো $V = kT'$।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q5",
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "PV = RT সমীকরণ অনুসারে স্থির তাপমাত্রায় P-V লেখচিত্র কেমন হবে?",
          "options": [
            "মূলবিন্দুগামী সরলরেখা",
            "V-অক্ষের সমান্তরাল রেখা",
            "পরাবৃত্ত",
            "আয়তাকার অধিবৃত্ত"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "আদর্শ গ্যাস সমীকরণ $PV=RT$ (এখানে $n=1$ মোল ধরা হয়েছে) অনুযায়ী, স্থির তাপমাত্রায় ($T =$ ধ্রুবক) $P$ ও $V$ এর সম্পর্ক হলো $PV =$ ধ্রুবক। এই সম্পর্কটি বয়লের সূত্র নামে পরিচিত। যখন $PV =$ ধ্রুবক হয়, তখন $P$ বনাম $V$ লেখচিত্রটি একটি আয়তাকার অধিবৃত্ত বা হাইপারবোলা হয়। এই লেখচিত্রটি অক্ষদ্বয়কে স্পর্শ করে না, কিন্তু অনন্তের দিকে অক্ষদ্বয়ের কাছাকাছি চলে যায়।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q6",
          "sourceTag": "RU C 25-26 (Shift-2)",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "স্থির চাপে গ্যাসের আয়তন প্রসারণ সহগের মান -",
          "options": [
            "$0.0366^\\circ\\text{C}^{-1}$",
            "$0.366^\\circ\\text{C}^{-1}$",
            "$\\frac{1}{273} ^\\circ\\text{C}^{- 1}$",
            "273° C-1"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "স্থির চাপে গ্যাসের আয়তন প্রসারণ সহগের মান হলো $\\frac{1}{273} ^\\circ\\text{C}^{- 1}$। এর কারণ হলো, চার্লসের সূত্র অনুযায়ী, স্থির চাপে যেকোনো নির্দিষ্ট ভরের গ্যাসের আয়তন প্রতি ডিগ্রি সেলসিয়াস তাপমাত্রা বৃদ্ধিতে 0°C তাপমাত্রায় গ্যাসের আয়তনের $\\frac{1}{273}$ অংশ বৃদ্ধি পায়।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q7",
          "sourceTag": "তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "কোন সূত্রানুসারে শুষ্ক বায়ুতে জলীয়বাষ্প মিশালে ঐ জলীয়বাষ্পের চাপের সমপরিমাণ চাপ যোগ হয়ে শুষ্ক বায়ুর মোট চাপ বেড়ে যায়?",
          "options": [
            "বয়েলের সূত্র",
            "চার্লসের সূত্র",
            "গে-লুসাকের সূত্র",
            "ডাল্টনের আংশিক চাপ সূত্র"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "সঠিক উত্তর: (ঘ) ডাল্টনের আংশিক চাপ সূত্র ডাল্টনের আংশিক চাপ সূত্র অনুযায়ী, কোনো গ্যাসমিশ্রণের মোট চাপ উপাদান গ্যাসগুলোর পৃথক আংশিক চাপের সমষ্টির সমান। তাই শুষ্ক বায়ুতে জলীয়বাষ্প মিশালে জলীয়বাষ্পের আংশিক চাপ যোগ হয়ে মোট চাপ বৃদ্ধি পায়।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q8",
          "sourceTag": "JU 25-26 (D Unit-Set V)",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "$\\frac{P V}{K T}$ রাশিটি বর্ণনা করে -",
          "options": [
            "গ্যাসের ভর",
            "গ্যাসের গতিশক্তি",
            "গ্যাসের মোল সংখ্যা",
            "গ্যাসের মধ্যে অণুর সংখ্যা"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "আদর্শ গ্যাসের ক্ষেত্রে, $PV = nRT \\Rightarrow n = \\frac{PV}{RT}$ এখন, বোল্টজম্যান ধ্রুবক, $k =$ (মোলার গ্যাস ধ্রুবক) / (অ্যাভোগেড্রো সংখ্যা) $= \\frac{R}{N_A} \\Rightarrow R = kN_A$ $\\therefore n = \\frac{PV}{kN_AT} \\Rightarrow n.N_A = \\frac{PV}{kT} = N,$ যা গ্যাসের অণু সংখ্যা। [কারণ, $n = \\frac{N}{N_A}$]",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q9",
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "30°C উষ্ণতায় 95 kPa চাপে 250 mL আয়তনের কোন গ্যাসের ভর 0.2 g হলে গ্যাসটির আণবিক ভর কত?",
          "options": [
            "20.22",
            "19.22",
            "21.22",
            "22.22"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$M = \\frac{\\text{WRT}}{\\text{PV}} = \\frac{0.2 \\times 0.082 \\times (30 + 273)}{\\left(\\frac{95}{101.325}\\right) \\times \\left(\\frac{250}{1000}\\right)} = 21.22$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q10",
          "sourceTag": "JU D 24-25(Set-13)",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "PV = K সমীকরণটি সাধারণভাবে কোন সূত্রের প্রকাশ?",
          "options": [
            "বয়েলের সুত্র",
            "চাপের সূত্র",
            "চার্লসের সুত্র",
            "আর্দশ গ্যাস সমীকরন"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "বয়েলের সুত্র: স্থির তাপমাত্রায়, নির্দিষ্ট ভরের কোনো গ্যাসের আয়তন ঐ গ্যাসের উপর প্রযুক্ত চাপের ব্যস্তানুপাতিক। $v \\propto \\frac{1}{p}$ বা, $P V=K$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q11",
          "sourceTag": "JnU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "যদি $30^{\\circ} \\mathrm{C}$ তাপমাত্রা ও $6 \\times 10^{5} \\mathrm{~Pa}$ চাপের একটি গ্যাসকে সমোষ্ণ প্রক্রিয়ায় তিনগুণ আয়তনে প্রসারিত করা হয়, তবে গ্যাসটির চূড়ান্ত চাপ কত $\\mathrm{Pa}$ ?",
          "options": [
            "$2 \\times 10^{5}$",
            "$2.5 \\times 10^{5}$",
            "$3 \\times 10^{5}$",
            "$4.5 \\times 10^{5}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$\\begin{array}{l}P_{1}=6 \\times 10^{5} \\mathrm{~Pa} \\\\ V_{1}=V, V_{2}=3 \\mathrm{~V} \\\\ P_{1} V_{1}=P_{2} V_{2} \\\\ P_{2}=\\frac{\\left(6 \\times 10^{5}\\right) \\mathrm{V}}{3 \\mathrm{~V}} \\\\ \\therefore P_{2}=2 \\times 10^{5} \\mathrm{~Pa}\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q12",
          "sourceTag": "GST A 22-23",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "30°C তাপমাত্রায় কোন গ্যাস নমুনার আয়তন-চাপ গুণফল যত, তা দ্বিগুণ করতে কত তাপমাত্রা প্রয়োজন?",
          "options": [
            "540° С",
            "906° C",
            "303° C",
            "333° C"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$\\frac{P_2V_2}{T_2} = \\frac{P_1V_1}{T_1}$ $\\Rightarrow T_2 = \\frac{P_2V_2 \\times T_1}{P_1V_1} = \\frac{2 \\times P_1V_1 \\times 303}{P_1V_1} = 606 , \\text{K} = 333^{\\circ} , \\text{C}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q13",
          "sourceTag": "JU A 24-25 [Set : 4]",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "নিচের কোনটির চার্লস এর সূত্র?",
          "options": [
            "V ব্যস্থানুপাতিক T(Pধ্রুবক)",
            "P ব্যস্থানুপাতিক V(T ধ্রুবক)",
            "V সমানুপাতিক T(Pধ্রুবক)",
            "P ব্যস্থানুপাতিক T(V ধ্রুবক)"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "২. চার্লসের সূত্র : ১৭৮৭ সালে ফ্রান্সের বিজ্ঞানী জে. চার্লস স্থির চাপে কোনো গ্যাসের তাপমাত্রার সাথে আয়তনের সম্পর্ক নির্দেশ করে একটি সূত্র আবিষ্কার করেন। একে চার্লসের সূত্র বলে। বিবৃতি : ‘স্থির চাপে কোনো নির্দিষ্ট ভরের গ্যাসের আয়তন, $0^\\circ\\text{C}$ থেকে প্রতি ডিগ্রি সেলসিয়াস তাপমাত্রা বৃদ্ধি বা হ্রাসের জন্য $0^\\circ\\text{C}$ তাপমাত্রার আয়তনের $\\frac{1}{273}$ অংশ যথাক্রমে বৃদ্ধি বা হ্রাস পায়।’ ব্যাখ্যা : যদি স্থির চাপে কোনো নির্দিষ্ট ভরের গ্যাসের আয়তন, $0^\\circ\\text{C}$ তাপমাত্রায় $\\text{V}0$ এবং $\\theta^\\circ\\text{C}$ তাপমাত্রায় $\\text{V}\\theta$ হয় তবে, চার্লসের সূত্রানুসারে স্থির চাপে, $1^\\circ\\text{C}$ তাপমাত্রায় আয়তন, $\\text{V}_1 = \\text{V}_0 + \\frac{\\text{V}_0}{273}$ $2^\\circ\\text{C}$ তাপমাত্রায় আয়তন, $\\text{V}_2 = \\text{V}_0 + \\frac{2\\text{V}0}{273}$ $\\theta^\\circ\\text{C}$ তাপমাত্রায় আয়তন, $\\text{V}\\theta = \\text{V}_0 + \\frac{\\theta\\text{V}0}{273}$ বা, $\\text{V}\\theta = \\text{V}_0 \\left(1 + \\frac{\\theta}{273}\\right) = \\text{V}0 \\left(\\frac{273 + \\theta}{273}\\right)$ $\\therefore~~ \\text{V}\\theta = \\frac{\\text{V}_0}{273} (273 + \\theta) = \\frac{\\text{V}_0}{273} \\times \\text{T}$ ................................. (১০.২) এখানে, $\\text{T} = (273 + \\theta)$ হলো $\\theta^\\circ\\text{C}$ তাপমাত্রার আনুষঙ্গিক কেলভিন তাপমাত্রা। $\\therefore$ (১০.২) সমীকরণ থেকে লেখা যায়, $V =$ ধ্রুবক $\\times T$ বা, $\\text{V} = \\text{K} \\times \\text{T}$ ; এখানে $\\text{K}$ একটি সমানুপাতিক ধ্রুবক। বা, $\\text{V} \\propto \\text{T}$ অতএব, লেখা যায়, স্থির চাপে নির্দিষ্ট ভরের কোনো গ্যাসের আয়তন এর পরম তাপমাত্রার সমানুপাতিক। X-অক্ষে পরম তাপমাত্রা T ও Y-অক্ষে আয়তন V স্থাপন করে লেখচিত্র অঙ্কন করলে তা মূল বিন্দুগামী সরলরেখা হবে [চিত্র ১০.৩ (খ)]।",
            "steps": [
              "ব্যাখ্যার ছবি: চিত্র",
              "ব্যাখ্যার ছবি: চিত্র"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q14",
          "sourceTag": "CU A 21-22, CU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "আদর্শ গ্যাসের জন্য কোনটি সঠিক নয়?",
          "options": [
            "$\\text{PV=K}$",
            "$\\frac{\\mathrm{V}}{\\mathrm{T}}=\\mathrm{K}$",
            "$\\frac{V_{1}}{T_{1}}=\\frac{V_{2}}{T_{2}}$",
            "$V=K \\frac{1}{T}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$\\mathrm{V}=\\mathrm{K} \\cdot \\frac{1}{\\mathrm{~T}} \\Rightarrow \\mathrm{VT}=\\mathrm{K}$ কিন্তু, এটি সঠিক নয়, $\\frac{\\mathrm{V}}{\\mathrm{T}}=\\mathrm{K}$ Boyle's Law $\\quad V \\propto \\frac{1}{\\mathrm{p}}$ Charles's Law $\\quad V \\propto T$ Avogadro's Law $\\quad V \\propto n$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q15",
          "sourceTag": "CU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "T তাপমাত্রায় বায়ুকে উত্তপ্ত করা হলো যতক্ষন না বায়ুর আয়তন ও চাপ 3 গুণ হয়। বায়ুর চূড়ান্ত তাপমাত্রা কত?",
          "options": [
            "9 T",
            "3 T",
            "6 T",
            "12 T"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "বায়ুর আয়তন ($V$) এবং চাপ ($P$) উভয়ই $3$ গুণ বৃদ্ধি পায়, অর্থাৎ $V_2 = 3V_1$ এবং $P_2 = 3P_1$। আদর্শ গ্যাস সমীকরণ থেকে আমরা পাই: $\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$ এখানে, $P_1 = P$ (আদি চাপ) $V_1 = V$ (আদি আয়তন) $T_1 = T$ (আদি তাপমাত্রা) এবং $P_2 = 3P$ (চূড়ান্ত চাপ) $V_2 = 3V$ (চূড়ান্ত আয়তন) $T_2 = ?$ (চূড়ান্ত তাপমাত্রা) এখন, মানগুলো সমীকরণে বসিয়ে পাই: $\\frac{P \\times V}{T} = \\frac{3P \\times 3V}{T_2}$ $\\frac{PV}{T} = \\frac{9PV}{T_2}$ উভয় পক্ষ থেকে $PV$ বাতিল করে পাই: $\\frac{1}{T} = \\frac{9}{T_2}$ এখন, $T_2$ এর জন্য সমাধান করি: $T_2 = 9T$ সুতরাং, বায়ুর চূড়ান্ত তাপমাত্রা হবে $9T$।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q16",
          "sourceTag": "JU A 2024-25 Set 13",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "একটি আদর্শ গ্যাসের তাপমাত্রা 20°C, যদি নমুনাটির চাপ ও আয়তন দ্বিগুণ করা হয়, তবে পরিবর্তিত তাপমাত্রা কত?",
          "options": [
            "52°C",
            "712°C",
            "909°C",
            "None"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "আদর্শ গ্যাসের অবস্থার সমীকরণ ব্যবহার করে এই সমস্যার সমাধান করা যায়। আমরা জানি: $\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$ দেওয়া আছে: আদি তাপমাত্রা, $T_1 = 20^\\circ C = (20+273)K = 293K$ আদি চাপ = $P_1$, আদি আয়তন = $V_1$ পরবর্তী চাপ, $P_2 = 2P_1$ (দ্বিগুণ) পরবর্তী আয়তন, $V_2 = 2V_1$ (দ্বিগুণ) পরবর্তী তাপমাত্রা, $T_2 =?$ সূত্র অনুযায়ী: $T_2 = \\frac{P_2V_2T_1}{P_1V_1}$ মানগুলো বসিয়ে পাই: $T_2 = \\frac{(2P_1) \\times (2V_1) \\times 293}{P_1V_1}$ $T_2 = 4 \\times 293 = 1172K$ এখন এই তাপমাত্রাকে সেলসিয়াসে নিতে হলে: $\\text{Temperature in } ^\\circ C = 1172-273 = 899^\\circ C$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q17",
          "sourceTag": "JU A 2024-25 Set 13",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "স্থির চাপে কোন গ্যাসের আয়তন দ্বিগুণ করা হল। প্রসারণের পূর্বে গ্যাসের তাপমাত্রা $27^{\\circ} \\mathrm{C}$ হলে, শেষ তাপমাত্রা কত?",
          "options": [
            "$327^{\\circ} \\mathrm{C}$",
            "$373^{\\circ} \\mathrm{C}$",
            "$600{ }^{\\circ} \\mathrm{C}$",
            "$327 \\mathrm{~K}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$\\begin{array}{l}\\frac{ V_{1}}{T_{1}}=\\frac{ V_{2}}{T_{2}} \\\\ T_{2}=\\frac{T_{1} V_{2}}{V_{1}}=\\frac{(27+273) \\times 2 V}{V}=600 K = 327C\\end{array}$ এখানে, আদি আয়তন, $V_1$ চূড়ান্ত আয়তন, $V_2$ আদি তাপমাত্রা,$T_1$ চূড়ান্ত তাপমাত্রা, $T_2$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q18",
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "স্থির তাপমাত্রায় একটি নির্দিষ্ট ভরের গ্যাসের ক্ষেত্রে কোনটি সঠিক?",
          "options": [
            "$\\frac{P_1}{P_2} = \\frac{\\rho_1}{\\rho_2}$",
            "$\\frac{2P_1}{V_2} = \\frac{P_1}{V_1}$",
            "$\\frac{T_1}{T_2} = \\frac{\\rho_1}{\\rho_2}$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "আমরা জানি, $P = \\frac{1}{3}\\rho c^2$ $\\therefore P \\propto \\rho$, অর্থাৎ চাপ তার ঘনত্বের সমানুপাতিক। 70. একটি কার্নো ইঞ্জিন যখন $210^\\circ C$ তাপমাত্রায় তাপহারকে থাকে তখন এর কর্মদক্ষতা হয় $30\\%$। এক্ষেত্রে ইঞ্জিনটির উৎসের তাপমাত্রা কত?",
            "steps": [
              "(শুদ্ধি নোট: Chorcha-র মূল ব্যাখ্যার শেষে অন্য অধ্যায়ের একটি অপ্রাসঙ্গিক প্রশ্ন (70. একটি কার্নো ইঞ্জিন...) ভুলবশত যুক্ত রয়েছে; প্রথম দুই লাইনই ($P = \\frac{1}{3}\\rho c^2 \\Rightarrow P \\propto \\rho$) এই প্রশ্নের মূল ব্যাখ্যা।)"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q19",
          "sourceTag": "JU A 23-24 SET-I",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "স্থির তাপমাত্রা ও 2 atm চাপে কোনো নির্দিষ্ট ভরের অক্সিজেন গ্যাসের আয়তন 1.75 L হয়। ওই অক্সিজেন গ্যাসের চাপ হ্রাস করে 1 atm করা হলো; তখন ওই গ্যাসের আয়তন কত হবে?",
          "options": [
            "1.75 L",
            "3.50 L",
            "0.875 L",
            "0.75 L"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$P_2V_2=P_1V_1$ $\\Rightarrow V_2 = \\frac{P_1V_1}{P_2} = \\frac{2 \\times 1.75}{1} = 3.50$ L",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q20",
          "sourceTag": "JU A 23-24 SET-N",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "বয়েলের সূত্রে কোন রাশিটি স্থির থাকে?",
          "options": [
            "$P$",
            "$V$",
            "$T$",
            "$S$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "বয়েলের সূত্র (Boyle's law) হল পদার্থবিজ্ঞানের একটি মৌলিক নীতি যা একটি constant তাপমাত্রায় গ্যাসের চাপ এবং আয়তনের মধ্যে সম্পর্ককে বর্ণনা করে। বয়েলের law তে বলে যে গ্যাসের চাপ তার আয়তনের বিপরীতভাবে সমানুপাতিক, যতক্ষণ পর্যন্ত তাপমাত্রা এবং গ্যাসের পরিমাণ স্থির থাকে।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q21",
          "sourceTag": "RU C 21-22 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "14g N2 গ্যাসের জন্য নিচের কোনটি আদর্শ গ্যাস সমীকরণ -",
          "options": [
            "PV=nRT",
            "PV=RT/2",
            "PV/2=RT",
            "PV=RT"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "V = আয়তন n = মোল সংখ্যা R = মোলার গ্যাস ধ্রুবক T = পরম তাপমাত্রা W = ভর M = আনবিক ভর $\\begin{array}{l}P V=\\frac{W}{M} R T \\\\ P V=\\frac{14}{28} R T \\\\ P V=\\frac{1}{2} R T \\\\ P V=\\frac{R T}{2}\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q22",
          "sourceTag": "RU C 20-21 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "গ্যাসের ঘনত্ব মাপতে ব্যবহৃত হয়-",
          "options": [
            "Arrhenius equation",
            "Perfect gas equation",
            "Einstein equation",
            "Faraday equation"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "আদর্শ গ্যাস সমীকরণের ব্যবহার:",
            "steps": [
              "গ্যাসের আণবিক ভর নির্ণয়,$M=\\frac{wRT}{PV}$",
              "গ্যাসের ঘনত্ব নির্ণয়,$d=\\frac{PM}{RT}$"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q23",
          "sourceTag": "DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "আদর্শ দ্রবণ সর্বদা কোন সুত্রটি মেনে চলে?",
          "options": [
            "বয়েলের সুত্র",
            "রাউল্টের সুত্র",
            "গ্রাহামের সুত্র",
            "হেজের সুত্র"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "রাউল্টের সূত্র অনুসারে, আদর্শ দ্রবণের দ্রবণের বাষ্পচাপ দ্রাবকের বাষ্পচাপের মোল ভগ্নাংশের সমানুপাতিক।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q24",
          "sourceTag": "CU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "নিচের কোনটি বয়েলের সূত্র নির্দেশ করে ?",
          "options": [
            "$V \\propto T \\left ( P ~c o n s tan{t} \\right )$",
            "$V \\propto \\frac{1}{P} \\left ( T c o n s tan{t} \\right )$",
            "PV=nRT",
            "$P \\propto T \\left ( V c o n s \\tan{t} \\right )$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "| সূত্র | আবিষ্কার ও সাল | স্থির রাশি | সম্পর্ক | লেখচিত্র | | :--- | :--- | :--- | :--- | :--- | | বয়েলের সূত্র (Boyle's law) | ১৬৬২ খ্রি: ইংরেজ বিজ্ঞানী রবার্ট বয়েল | তাপমাত্রা | V∝ $\\frac{1}{P}$ বা, PV = K (Isotherm / সমোষ্ণ সমীকরণ) | আয়তাকার | | চার্লসের সূত্র (Charle's law) | ১৭৮৭ খ্রিঃ ফরাসী বিজ্ঞানী চার্লস | চাপ | V∝T or, $\\frac{V}{T}$=K (Isobar / সমচাপীয় সমীকরণ) | মূলবিন্দুগামী সরলরেখা | | চাপীয় সূত্র/রেনোর সূত্র (Law of pressure) | ১৮৪২ খ্রি: ফরাসী বিজ্ঞানী রেনো | আয়তন | P∝T or, $\\frac{P}{T}$=K (Isochar / সমআয়তন সমীকরণ) | মূলবিন্দুগামী সরলরেখা |",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q25",
          "sourceTag": "CU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "নিচের কোনটি আদর্শ গ্যাস সমীকরণ নয়?",
          "options": [
            "M=dRT",
            "PM=dRT",
            "RT=PV/n",
            "M=wRT/PV"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "M=dRT আদর্শ গ্যাস সমীকরণ নয় কারণ $PV = nRT$ $\\implies PV = \\frac{W}{M} RT$ $\\implies M = \\frac{W}{V} \\frac{RT}{P}$ $\\implies M = \\frac{dRT}{P}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q26",
          "sourceTag": "RU C 20-21 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "স্থির চাপে 27°C তাপমাত্রার 200 m$^3$ আয়তনের গ্যাসকে 327°C তাপমাত্রায় উত্তপ্ত করা হলো। গ্যাসটির আয়তন কত?",
          "options": [
            "300 m$^3$",
            "400 m$^3$",
            "600 m$^3$",
            "200 m$^3$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "স্থির চাপে, $V \\propto T \\Rightarrow \\frac{V_{1}}{T_{1}}=\\frac{V_{2}}{T_{2}}$ $\\Rightarrow V_{2}=\\frac{T_{2}}{T_{1}} \\times V_{1}=\\frac{(327+273)}{(27+273)} \\times 200=2 \\times 200=400 \\mathrm{~m}^{3}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q27",
          "sourceTag": "JU A 22-23 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "25°C তাপমাত্রায় 1atm চাপে 4L O2 গ্যাসকে 0.8L এ পরিণত করতে চাপ বৃদ্ধির পরিমাণ হবে-",
          "options": [
            "5 atm",
            "4 atm",
            "3 atm",
            "2 atm"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "আদি আয়তন, $P_1 V_1 = 4L$ আদি চাপ, $P_1 = 1 atm$ চূড়ান্ত আয়তন, $V_2 = 0.8L$ চূড়ান্ত চাপ, $P_2 = ?$ $P_1 V_1 = P_2 V_2$ $P_2 = \\frac{P_1 V_1}{V_2} = \\frac{1 \\times 4}{0.8} = 5 atm$ $\\Delta P = P_2 - P_1 = (5-1) atm$ $= 4 atm$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q28",
          "sourceTag": "RU C 19-20 (Group-1)",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "0.95 atm চাপে 25°C একটি গ্যাসের আয়তন 40L হলে উক্ত তাপমাত্রায় 1.0 atm চাপে গ্যাসটির আয়তন কত হবে?",
          "options": [
            "0.3 L",
            "0.38 L",
            "0.389 L",
            "38 L"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$P_{1} V_{1}=P_{2} V_{2} \\Rightarrow V_{2}=\\frac{0.95 \\times 40}{1}=38$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q29",
          "sourceTag": "JU A 21-22 SET F",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "30° C তাপমাত্রায় $120 c m^{3}$ আয়তন পাত্রে একটি নির্দিষ্ট গ্যাস 120 KPa চাপ প্রদান করে । একই তাপমাত্রায় উল্লেখিত গ্যাসকে $100 c m^{3}$ আয়তনের একটি পাত্রে স্থানান্তরিত করা হলে গ্যাসটির চাপ কত হবে ?",
          "options": [
            "140KPa",
            "14.4KPa",
            "144KPa",
            "1.44KPa"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "আদি আয়তন $V_{1}=120 \\mathrm{~cm}^{3}$ আদি চাপ ${ }^{} P_{1}=120 \\mathrm{kPa}$ চূড়ান্ত আয়তন $V_{2}=100 \\mathrm{~cm}^{3}$ চূড়ান্ত চাপ $P_2=?$ $\\begin{aligned} P_{1} V_{1} & =P_{2} V_{2} \\ P_{2} & =\\frac{P_{1} V_{1}}{V_{2}} \\ & =\\frac{120 \\times 120}{100} \\ & =144 \\mathrm{kPa}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q30",
          "sourceTag": "JU A 21-22 SET M",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "স্থির তাপমাত্রায় কোনো গ্যাসের চাপ P এবং আয়তন V এর মধ্যে সম্পর্ক কী?",
          "options": [
            "$P/V^2 =$ স্থির",
            "PV=স্থির",
            "$PV^2 =$ স্থির",
            "P/V= স্থির"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "| সূত্র | আবিষ্কার ও সাল | স্থির রাশি | সম্পর্ক | লেখচিত্র | |---|---|---|---|---| | বয়েলের সূত্র (Boyle's law) | ১৬৬২ খ্রি: ইংরেজ বিজ্ঞানী রবার্ট বয়েল | তাপমাত্রা | V∝ $\\frac{1}{P}$ বা, PV = K (Isotherm / সমোষ্ণ সমীকরণ) | আয়তাকার | | চার্লসের সূত্র (Charle's law) | ১৭৮৭ খ্রিঃ ফরাসী বিজ্ঞানী চার্লস | চাপ | V∝T or, $\\frac{V}{T}$=K (Isobar / সমচাপীয় সমীকরণ) | মূলবিন্দুগামী সরলরেখা | | চাপীয় সূত্র/রেনোর সূত্র (Law of pressure) | ১৮৪২ খ্রি: ফরাসী বিজ্ঞানী রেনো | আয়তন | P∝T or, $\\frac{P}{T}$=K (Isochar / সমআয়তন সমীকরণ) | মূলবিন্দুগামী সরলরেখা |",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q31",
          "sourceTag": "CU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "\"কোনো একটি নির্দিষ্ট ভরের গ্যাসের তাপমাত্রা স্থির থাকলে উহার আয়তন চাপের ব্যস্তানুপাতে পরিবর্তিত হয়\" - সূত্রটি কার?",
          "options": [
            "চার্লসের",
            "বয়েলের",
            "লে গুসাকের",
            "প্যাসকেলের"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "বয়েল-এর সূত্র Boyle's law 1662 খ্রিস্টাব্দে রবার্ট বয়েল নির্দিষ্ট তাপমাত্রায় কোনো গ্যাসের চাপ ও আয়তনের মধ্যে সম্পর্ক নির্দেশ একটি সূত্র আবিষ্কার করেন। এর নাম বয়েল-এর সূত্র। সূত্রটি নিম্নে বিবৃত হলো : 'তাপমাত্রা স্থির থাকলে, কোনো নির্দিষ্ট ভরের গ্যাসের আয়তন তার চাপের ব্যস্তানুপাতিক।' মনে করি স্থির তাপমাত্রায় কোনো নির্দিষ্ট ভরের গ্যাসের চাপ এবং আয়তন যথাক্রমে P এবং V। অতএব আমরা পাই, $V \\propto \\frac{1}{P}$ বা, $V =$ ধ্রুবক $\\times \\frac{1}{P}$ বা, $PV =$ ধ্রুবক $= K$ বা, $PV = K$ ... (10.1) এই সমীকরণকে সমোষ্ণ সমীকরণ (Isothermal equation) বলে।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q32",
          "sourceTag": "CU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "নিচের কোনটি বয়েলের সূত্র নির্দেশ করে ?",
          "options": [
            "$V \\propto T$",
            "$V \\propto \\left ( \\frac{1}{P} \\right )$",
            "P1V1=P2T2",
            "P=P1+P2+P3"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "বয়লারের সূত্রঃ $V \\propto \\frac{1}{\\mathrm{P}}$ চার্লসের সূত্র বা গে-লুস্যাকের সূত্র $\\mathrm{V} \\propto \\mathrm{T}$ চাপের সূত্র বা গে-লুস্যাকের সূত্র $\\mathrm{P} \\propto \\mathrm{T}$ অ্যাভোগেড্রোর সূত্র : $\\mathrm{V} \\propto \\mathrm{n}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q33",
          "sourceTag": "CU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "একটি সিলিন্ডারে রাখা একটি আদর্শ গ্যাসের অণুগুলোর বর্গমূল-গড়-বৰ্গবেগ u। গ্যাসে তাপ প্রয়োগের ফলে চাপ 9 গুণ বৃদ্ধি পেল । সিলিন্ডারের আয়তন অপরিবর্তিত থাকলে গ্যাসের অণুগুলোর পরিবর্তিত বর্গমূল-গড়-বর্গবেগ কত?",
          "options": [
            "9 u",
            "6 u",
            "√3u/2",
            "$\\sqrt{10u}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$P_2 = P_1 + 9P_1 = 10P_1$; $P_1V = \\frac{1}{3}mn\\bar{C^2}$; $P_2V = \\frac{1}{3}mn\\bar{C'^{2}}$ $\\therefore \\frac{\\bar{C'^{2}}}{\\bar{C^2}} = \\frac{P_2}{P_1} = 10$ $\\therefore \\frac{C'{rms}}{C{rms}} = \\sqrt{\\frac{\\bar{C'^{2}}}{\\bar{C^2}}} = \\sqrt{10} \\therefore C'{rms} = \\sqrt{10}u \\quad [C{rms} = u]$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q34",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "100°C তাপমাত্রায় ও 1 বায়ুমন্ডলীয় চাপে 1 কিলোগ্রাম জলীয় বাষ্পের আয়তন কত ?",
          "options": [
            "12 L",
            "100 L",
            "1200 L",
            "1701 L"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$V=\\frac{wRT}{PM}=\\frac{1000\\times0.0821\\times373}{1\\times18}=1701\\ L$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q35",
          "sourceTag": "DU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "গো-লুসাকের চাপ সূত্র কোনটি?",
          "options": [
            "$P \\propto \\frac{1}{T}$ (V, n স্থির)",
            "$P \\propto T$ (V,n স্থির)",
            "$V \\propto \\frac{1}{T}$ (P, n স্থির)",
            "$V \\propto T$ (P, n স্থির)"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "সঠিক উত্তর: (B) $P \\propto T$ (V, n স্থির) গেলুসাকের চাপ সূত্রানুসারে, স্থির আয়তনে নির্দিষ্ট ভরের কোনো গ্যাসের চাপ উক্ত গ্যাসের পরম তাপমাত্রার সমানুপাতিক। গাণিতিকভাবে এটি $P \\propto T$ হিসেবে প্রকাশ করা হয়, যেখানে গ্যাসের আয়তন $V$ এবং মোল সংখ্যা $n$ স্থির থাকে।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q36",
          "sourceTag": "JU D 17-18 SET-1",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "একটি আদর্শ গ্যাসের নমুনার তাপমাত্রা 20°C, যদি নমুনাটির চাপ এবং আয়তন দ্বিগুণ করা হয়, তবে পরিবর্তিত তাপমাত্রা কত?",
          "options": [
            "20°C",
            "80°C",
            "900°C",
            "1200°C"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$\\frac{PV}{(273+20)}=\\frac{2P\\times2V}{T}$ $\\Rightarrow T=4\\times(293)=1172K=899^\\circ\\text{C}\\approx900^\\circ\\text{C}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q37",
          "sourceTag": "DU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "27°C তাপমাত্রায় একটি গ্যাসের আয়তন 1.0 L । একই চাপে গ্যাসের তাপমাত্রা 30°C করলে গ্যাসের আয়তন কত হবে?",
          "options": [
            "0.082 L",
            "0.10 L",
            "1.01 L",
            "1.2 L"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$\\begin{aligned} \\frac{T_{2}}{T_{1}} & =\\frac{V_{2}}{V_{1}} \\ V_{1} & =1.0 \\mathrm{~L} \\ T_{2} & =30^{\\circ} \\mathrm{C} \\ & =303 \\mathrm{~K} \\ T_{1} & =27^{\\circ} \\mathrm{C} \\ & =300 \\mathrm{~K} \\ V_{2} & =1.01 \\mathrm{~L}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q38",
          "sourceTag": "RU C 14-15",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "27oC তাপমাত্রায় 102 kPa চাপে 250 mL মিথেন গ্যাসের ভর নির্নয় কর?",
          "options": [
            "0.1635 g",
            "0.1700 g",
            "0.1699 g",
            "0.1654 g"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$PV = nRT$ $PV = \\frac{W}{M} RT$ $W = \\frac{PVM}{RT}$ $= \\frac{102 \\times 10^{3} \\times 250 \\times 10^{-6} \\times 16 \\times 10^{-3}}{8.316 \\times (27 + 273)} = 0.1635 \\times 10^{-3} \\text{ kg}$ $= 0.1635 \\text{ g}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q39",
          "sourceTag": "RU C 12-13",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "29°C তাপমাত্রায় 1atm চাপে 200 L মিশ্রণ প্রস্তুত করতে কি পরিমাণ লৌহ এর প্রয়োজন?",
          "options": [
            "45.199 g",
            "451.99 g",
            "4.5199 g",
            "0.4519 g"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "এখানে, $\\begin{array}{l} P=\\text { 1~atm } \\\\ V=200 \\mathrm{~L} \\\\ T=29+273=302 \\mathrm{~K} \\\\ M_{\\mathrm{Fe}}=56 \\mathrm{~g} \\\\ W=? \\end{array}$ আদর্শ গ্যাসের সূত্রানুসারে , $\\begin{aligned} P V & =n R T \\ \\Rightarrow P V & =\\frac{W}{M} R T \\ \\Rightarrow & \\frac{M P V}{R T}=W \\ \\Rightarrow W & =\\frac{56 \\times 1 \\times 200}{302 \\times 0.0821} \\ & =451.72 \\mathrm{~g} \\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q40",
          "sourceTag": "RU C 12-13",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "স্থির তাপমাত্রায় 100 kPa চাপে একটি গ্যাসের আয়তন 1L হয়। 125 kPa চাপে ঐ গ্যাসের আয়তন হবে-",
          "options": [
            "0.6L",
            "0.7L",
            "0.8L",
            "0.73L"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "স্থির তাপমাত্রায় বয়েলের সূত্র প্রযোজ্য। $P_1 V_1$ = $P_2 V_2$ এখানে, $\\begin{aligned} P_{1} & =100~ \\mathrm{KPa} \\ V_{1} & =1 \\mathrm{~L} \\ P_{2} & =125 ~\\mathrm{KPa} \\ V_{2} & =? \\ \\therefore V_{2} & =\\frac{P_{1} V_{1}}{P_{2}} \\ & =\\frac{100 \\times 1}{125} \\ & =0.8 \\mathrm{~L}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q41",
          "sourceTag": "RU C 12-13",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "একটি অক্সিজেন সিলিন্ডার 300 atm চাপ সহ্য করতে পারে। সিলিন্ডারটিকে 150 atm চাপ ও 27°C উষ্ণতায় অক্সিজেন পূর্ণ করা হল। কত তাপমাত্রায় সিলিন্ডারটি বিস্ফোরিত হবে?",
          "options": [
            "300°C",
            "325°C",
            "327°C",
            "330°C"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$\\begin{array}{l}\\frac{P_{2}}{P_{1}}=\\frac{T_{2}}{T_{1}} \\\\ \\Rightarrow T_{2}=\\frac{{3} 00 \\times 300}{150} \\\\ \\therefore T_{2}=600 \\mathrm{~K} \\ =327^{\\circ} \\mathrm{C} \\\\ \\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q42",
          "sourceTag": "RU C 12-13",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "750 mm চাপে ও 27°C তাপমাত্রায় 22 mL গ্যাসে কতটি অণু থাকে?",
          "options": [
            "6.023 × 1023",
            "5.306 × 1018",
            "5.306 × 1020",
            "5.603 × 1020"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$\\text{P} = 750\\text{ mm}$ $= \\frac{750}{760}\\text{ atm.}$ $\\text{T} = 27^{\\circ}\\text{C} = 27 + 273 = 300\\text{ K}$ $\\text{V} = 22\\text{ ml} = 22 \\times 10^{-3}\\text{ L}$ $\\text{R} = 0.0821\\text{ L atm/mol K}$ আমরা জানি, $\\text{PV} = \\text{nRT}$ $\\Rightarrow\\text{ n} = \\frac{\\text{PV}}{\\text{RT}}$ $\\Rightarrow \\frac{\\text{N}}{\\text{N}{\\text{A}}} = \\frac{\\text{PV}}{\\text{RT}}$ $\\Rightarrow\\text{ N} = \\frac{\\text{PVN}{\\text{A}}}{\\text{RT}}$ $= \\frac{750 \\times 22 \\times 10^{-3} \\times 6.023 \\times 10^{23}}{0.0821 \\times 760 \\times 300}$ $= 5.3091 \\times 10^{20}$ টি",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q43",
          "sourceTag": "RU C 12-13",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "3L কোন গ্যাসের চাপ ও তাপমাত্রা যথাক্রমে ত্রিগুন ও দ্বিগুন বৃদ্ধি করলে গ্যাসটির নতুন আয়তন হবে",
          "options": [
            "4L",
            "2L",
            "6L",
            "3L"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "প্রদত্ত তথ্য অনুযায়ী, আদি আয়তন $V_1 = 3L$। আদি চাপ $P_1$ এবং আদি তাপমাত্রা $T_1$ ধরা যাক। প্রশ্নানুসারে, চাপ তিনগুণ বৃদ্ধি করা হয়েছে, তাই নতুন চাপ $P_2 = 3P_1$। তাপমাত্রা দ্বিগুণ বৃদ্ধি করা হয়েছে, তাই নতুন তাপমাত্রা $T_2 = 2T_1$। আমরা আদর্শ গ্যাস সূত্র ব্যবহার করব: $\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$ এখন আমরা প্রাপ্ত মানগুলো সূত্রে বসাব: $\\frac{P_1 \\times 3}{T_1} = \\frac{3P_1 \\times V_2}{2T_1}$ উভয় পক্ষ থেকে $P_1$ এবং $T_1$ বাদ দিলে পাই: $3 = \\frac{3V_2}{2}$ এখন $V_2$ এর মান নির্ণয় করব: $3 \\times 2 = 3V_2$ $6 = 3V_2$ $V_2 = \\frac{6}{3}$ $V_2 = 2L$ সুতরাং, গ্যাসটির নতুন আয়তন হবে $2L$।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q44",
          "sourceTag": "RU C 10-11",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "17°C তাপমাত্রার 290mL কোন গ্যাসকে স্থির চাপে -13°C তাপমাত্রায় শীতলীকরণ করলে গ্যাসটির পরিবর্তিত আয়তন হবেঃ",
          "options": [
            "260mL",
            "270mL",
            "280mL",
            "290mL"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$\\begin{array}{l}\\frac{V_{1}}{V_{2}}=\\frac{T_{1}}{T_{2}} \\\\ V_{1}=290 \\mathrm{~mL} \\\\ T_{1}=17^{\\circ} \\mathrm{C}=290 \\mathrm{~K} \\\\ T_{2}=-13^{\\circ} \\mathrm{C}=260 \\mathrm{~K} \\\\ \\therefore V_{2}=260 \\mathrm{mL}\\end{array}$ $\\begin{array}{l}\\frac{V_{1}}{T_{1}}=\\frac{V_{2}}{T_{2}} \\\\ \\text { or, } \\quad V_{2}=\\frac{T_{1}}{V_{1}} \\times T_{2} \\ =\\frac{290}{290} \\times 260 \\ =260 \\mathrm{ml} \\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q45",
          "sourceTag": "RU C 10-11",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "27℃ তাপমাত্রায় 0.8 Pa চাপে একটি গ্যাসের আয়তন 9 $\\text{m}^3$ 127℃ ও আয়তন 3 $\\text{m}^3$ করতে হলে কত চাপ প্রয়োগ করতে হবে?",
          "options": [
            "5 N/m2",
            "0.8 N/m2",
            "3.2 N/m2",
            "4 N/m2"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$\\frac{P_{1} V_{1}}{T_{1}}=\\frac{P_{2} V_{2}}{T_{2}}$ $\\therefore \\mathrm{P}{2}=\\frac{\\mathrm{P}{1} \\mathrm{~V}{1} \\mathrm{~T}{2}}{\\mathrm{~V}{2} \\mathrm{~T}{1}}=\\frac{9 \\times 400 \\times 0.8}{300 \\times 3}=3.2 \\mathrm{~N} / \\mathrm{m}^{2}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q46",
          "sourceTag": "JU A 14-15 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "সাধারণ তাপমাত্রা ও 1 বায়ু চাপে 4 গ্রাম অক্সিজেন গ্যাসের আয়তন কত হবে?",
          "options": [
            "28 লি.",
            "2.8 লি.",
            "4 লি.",
            "5.6 লি."
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$P = 1\\ \\mathrm{atm}$, $T = 273\\ \\mathrm{K}$, $V = ?$, $n = \\frac{4}{32} = 0.125$; $PV = nRT \\therefore V = 2.8$ লি.",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q47",
          "sourceTag": "RU H 14-15",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "একটি খোলা লিটার ফ্লাস্কে 27°C তাপমাত্রায় 1.32 × $10^{-3}$ kg বায়ু আছে। 97°C তাপমাত্রায় ফ্লাস্ক হতে কী পরিমাণ বায়ু বের হয়ে যাবে?",
          "options": [
            "3.3 × $10^{-3}$ kg",
            "2.5 × $10^{-4}$ kg",
            "3.3 × $10^{-4}$ kg",
            "2.5 × $10^{-3}$ kg"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "একটি খোলা ফ্লাস্কে বায়ুর পরিমাণ এবং পরম তাপমাত্রার মধ্যে সম্পর্কটি হলো: $n_1 T_1 = n_2 T_2$ যেখানে, $n_1$ = প্রাথমিক বায়ুর পরিমাণ = $1.32 \\times 10^{-3} \\text{ kg}$ $T_1$ = প্রাথমিক তাপমাত্রা = $27^\\circ\\text{C} = 27 + 273 = 300\\text{ K}$ $T_2$ = চূড়ান্ত তাপমাত্রা = $97^\\circ\\text{C} = 97 + 273 = 370\\text{ K}$ ফ্লাস্কের মধ্যে অবশিষ্ট বায়ুর পরিমাণ ($n_2$) নির্ণয় করি: $n_2 = \\frac{n_1 T_1}{T_2}$ $n_2 = \\frac{(1.32 \\times 10^{-3} \\text{ kg}) \\times (300 \\text{ K})}{370 \\text{ K}}$ $n_2 = \\frac{396 \\times 10^{-3}}{370} \\text{ kg}$ $n_2 \\approx 1.070 \\times 10^{-3} \\text{ kg}$ ফ্লাস্ক হতে যে পরিমাণ বায়ু বের হয়ে যাবে তা হলো: বের হয়ে যাওয়া বায়ু = $n_1 - n_2$ = $1.32 \\times 10^{-3} \\text{ kg} - 1.070 \\times 10^{-3} \\text{ kg}$ = $(1.32 - 1.070) \\times 10^{-3} \\text{ kg}$ = $0.25 \\times 10^{-3} \\text{ kg}$ = $2.5 \\times 10^{-4} \\text{ kg}$ সুতরাং, $97^\\circ\\text{C}$ তাপমাত্রায় ফ্লাস্ক হতে $2.5 \\times 10^{-4} \\text{ kg}$ বায়ু বের হয়ে যাবে।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q48",
          "sourceTag": "RU H 13-14",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "27°C তাপমাত্রায় কোন গ্যাস নমুনার আয়তন-চাপ গুণফল যত, তা দ্বিগুণ করতে কত তাপমাত্রা প্রয়োজন?",
          "options": [
            "54°C",
            "327K",
            "300K",
            "327°C"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$ $T_2 = \\frac{P_2V_2T_1}{P_1V_1}$ $= \\frac{2P_1V_1 \\times (27+273)}{P_1V_1}$ $= 600K$ $= 327^\\circ c$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q49",
          "sourceTag": "RU H 13-14",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "13° C তাপমাত্রায় নির্দিষ্ট ভরের একটি আদর্শ গ্যাসের আয়তন স্থির চাপে দ্বিগুন করা হল। এই অবস্থায় গ্যাসটির তাপমাত্রা কত হবে?",
          "options": [
            "7.5° C",
            "299° C",
            "13° C",
            "26° C"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "আমরা জানি, $\\frac{V_{1}}{T_{1}} = \\frac{V_{2}}{T_{2}}$ এখানে, $T_{1} = 13^{\\circ}C = (13+273) = 286K$ $V_{2} = 2V_{1}$ $T_{2} = ?$ $\\Rightarrow \\frac{V_{1}}{286} = \\frac{2V_{1}}{T_{2}}$ $\\therefore T_{2} = 572K$ $= (572-273) = 299^{\\circ}C.$ (Ans.)",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q50",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "সমচাপে ও 17° C তাপমাত্রায় 2 লিটার বায়ুকে 3 লিটার আয়তন করার জন্য তাপমাত্রা কত হতে হবে ?",
          "options": [
            "100° C",
            "152° C",
            "162° C",
            "262° C"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "এখানে, $V_1 = 2\\text{ L}$ $V_2 = 3\\text{ L}$ $T_1 = 17^\\circ\\text{C} = 290\\text{ K}$ $T_2 = ?$ আমরা জানি, $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ $\\Rightarrow T_2 = \\frac{V_2}{V_1} \\times T_1$ $= \\frac{3}{2} \\times 290$ $\\therefore T_2 = 435\\text{K} = (435-273)^\\circ\\text{C}$ $= 162^\\circ\\text{C}. \\text{ (Ans).}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q51",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "স্থির চাপে কোনো আদর্শ গ্যাসের আয়তন $(V)$ বনাম সেলসিয়াস তাপমাত্রা $(T, , ^{\\circ}\\text{C})$ লেখচিত্রটি তাপমাত্রাঅক্ষকে কত ডিগ্রি সেলসিয়াস তাপমাত্রায় ছেদ করে?",
          "options": [
            "0°",
            "-273° সে.",
            "273 কেলভিন",
            "25°C"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "গ্যাসের আয়তনকে Y অক্ষ ও সংশ্লিষ্ট তাপমাত্রাকে X অক্ষ হিসেবে তাপমাত্রার বিপরীতে গ্যাসের আয়তনভিত্তিক লেখচিত্র অঙ্কন করলে দেখা যায় যে, স্থির চাপে গ্যাসের আয়তন তাপমাত্রা হ্রাসের সাথে সরল রৈখিকভাবে হ্রাস পায়। অর্থাৎ $-273~^{\\circ}\\text{C}$ তাপমাত্রায় গ্যাসের আয়তন তাত্ত্বিকভাবে শূন্য হয়ে যায়। প্রকৃতপক্ষে এ মান $-273.15~^{\\circ}\\text{C}$।",
            "steps": [
              "ব্যাখ্যার ছবি: চিত্র"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q52",
          "sourceTag": "RU H 11-12",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "27°C তাপমাত্রায় ও 0.651 atm চাপে 25 লিটার নাইট্রোজেন গ্যাসের ভর-",
          "options": [
            "0.182 g",
            "9.26 g",
            "18.52 g",
            "25.05 g"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$pV = nRT$ $pV = \\frac{w}{M} RT$ $w = \\frac{pMV}{RT}$ $= \\frac{0.651 \\times 101325 \\times 28 \\times 10^{-3} \\times 25 \\times 10^{-3}}{8.316 \\times (27+273)}$ $= 18.52 \\times 10^{-3} \\text{ kg}$ $= 18.52 \\text{ g}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q53",
          "sourceTag": "RU H 11-12",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "স্থির তাপমাত্রায় এক বায়ুমন্ডলীয় চাপে রক্ষিত 90 ml হাইড্রোজেন গ্যাসের উপর চাপ বৃদ্ধি করলে এর আয়তন 76 ml হয়।গ্যাসের চাপ বৃদ্ধির পরিমাণ নির্ণয় কর।",
          "options": [
            "140mm (Hg))",
            "240 mm(Hg)",
            "160 mm(Hg)",
            "260 mm(Hg)"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$P_{1} V_{1}=P_{2} V_{2} \\Rightarrow P_{2}=\\frac{1 \\times 90}{76}=1.184 \\mathrm{~atm}=900 \\mathrm{~mm}(\\mathrm{Hg})$ ((1 atm=760 mm Hg)) $∆P=P2-P1=900-760=140 mm(Hg)$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q54",
          "sourceTag": "JU A 12-13 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "একটি অক্সিজেন সিলিন্ডারের আয়তন 5 × 105 cc এবং এতে প্রথমে 250 বায়ুমণ্ডলীয় চাপে অক্সিজেন ভর্তি ছিল। কিছুটা ব্যবহারের পর দেখা গেল চাপ 100 বায়ুমণ্ডলীয় চাপে নেমে গেছে। ব্যবহৃত অক্সিজেনের পরিমান বায়ুমণ্ডলীয় চাপে কত?",
          "options": [
            "7 × 105 cc",
            "10 $\\text{m}^3$",
            "0.75 $\\text{m}^3$",
            "75 × 108 cc"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "এখানে, $V_1 = 5 \\times 10^5 \\text{cc} = \\frac{5 \\times 10^5}{10^6} \\text{m}^3 = 0.5 \\text{ m}^3$ $P_1 = 250 \\text{ atm}$ $P_2 = 100 \\text{ atm}$ $V_2 = ?$ $P_2 V_2 = P_1 V_1$ $\\Rightarrow V_2 = \\frac{250 \\times 0.5}{100} = 1.25 \\text{ m}^3$ $\\therefore$ ব্যবহাত $O_2$ এর পরিমান $(1.25 - 0.5) \\text{ m}^3 = 0.75 \\text{ m}^3$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q55",
          "sourceTag": "RU H 10-11",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "চাপ স্থির রেখে একটি গ্যাসের (আয়তন 1000$cm^3$) তাপমাত্রা অর্ধেক করা হল। পরিবর্তিত অবস্থায় উহার আয়তন কত হবে?",
          "options": [
            "2000$cm^3$",
            "500$cm^3$",
            "1000$cm^3$",
            "1500$cm^3$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "চাপ স্থির, $\\begin{aligned} \\frac{V_{1}}{V_{2}} & =\\frac{T_{1}}{T_{2}} \\ V_{2} & =\\frac{T_{2}}{T_{1}} \\times V_{1} \\ & =\\frac{T_{1}}{2} \\times \\frac{1}{T_{1}} \\times V_{1} \\ & =\\frac{1000}{2} \\ & =500 \\mathrm{~cm}^{3} \\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q56",
          "sourceTag": "DU A 06-07",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "স্থির তাপমাত্রা নির্দিষ্ট ভরের গ‍্যাসের আয়তন গ‍্যাসেটির উপর প্রযুক্ত চাপের ব্যাস্ততানুপাতিক -এটি কোন সূত্র?",
          "options": [
            "বয়েলের সূত্র",
            "চার্লস সূত্র",
            "ডালটনের আংশিক চাপ সূত্র",
            "গে লুসাকের চাপীয় সূত্র"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "বয়েল-এর সূত্র Boyle's law 1662 খ্রিস্টাব্দে রবার্ট বয়েল নির্দিষ্ট তাপমাত্রায় কোনো গ্যাসের চাপ ও আয়তনের মধ্যে সম্পর্ক নির্দেশক একটি সূত্র আবিষ্কার করেন। এর নাম বয়েল-এর সূত্র। সূত্রটি নিম্নে বিবৃত হলো : 'তাপমাত্রা স্থির থাকলে, কোনো নির্দিষ্ট ভরের গ্যাসের আয়তন তার চাপের ব্যস্তানুপাতিক।' মনে করি স্থির তাপমাত্রায় কোনো নির্দিষ্ট ভরের গ্যাসের চাপ এবং আয়তন যথাক্রমে P এবং V। অতএব আমরা পাই, $V \\propto \\frac{1}{P}$ বা, $V =$ ধ্রুবক $\\times \\frac{1}{P}$ বা, $PV =$ ধ্রুবক $= K$ বা, $PV = K$ এই সমীকরণকে সমোষ্ণ সমীকরণ (Isothermal equation) বলে।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q57",
          "sourceTag": "RU F 14-15",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "যে কোন গ্যাসের চাপ ও আয়তনের গুণফল পরম তাপমাত্রার-",
          "options": [
            "সমানুপাতিক",
            "ব্যস্তানুপাতিক",
            "গুণানুপাতিক",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$PV=nRT$ অর্থাৎ $PV \\propto T$ $n =$ মোল সংখ্যা $R =$ মোলার গ্যাস ধ্রুবক $T =$ কেলভিন স্কেলে তাপমাত্রা $w =$ ভর $M =$ আণবিক ভর $P =$ চাপ $V =$ আয়তন",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q58",
          "sourceTag": "JU A 10-11 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "স্থির তাপমাত্রায় $10^5\\ \\text{Nm}^{-2}$ চাপে নির্দিষ্ট ভরের কিছু গ্যাসের আয়তন 0.002 $\\text{m}^3$ । $4 \\times 10^5\\ \\text{Nm}^{-2}$ চাপে গ্যাসটির আয়তন কত?",
          "options": [
            "0.0003 $\\text{m}^3$",
            "0.0004 $\\text{m}^3$",
            "0.0005 $\\text{m}^3$",
            "0.0007 $\\text{m}^3$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "স্থির তাপমাত্রায় বয়েলের সূত্র প্রযোজ্য। $P_{1} V_{1}=P_{2} V_{2}$ এখানে, $P_{1}=10^{5}$ $V_{1}=0.002 \\mathrm{~m}^{3}$ $P_{2}=4 \\times 10^{5}$ $V_{2}=?$ $\\begin{aligned}V_{2} & =\\frac{P_{1} V_{1}}{P_{2}} \\& =\\frac{10^{5} \\times 2 \\times 10^{-3}}{4 \\times 10^{5}} \\& =5 \\times 10^{-4} \\mathrm{~m}^{3} \\text { Ans. }\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q59",
          "sourceTag": "RU F 12-13",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "নির্দিষ্ট ভরের একটি আদর্শ গ্যাসের আয়তন ধ্রুব রেখে চাপ দ্বিগুন করা হলো। যদি গ্যাসের প্রাথমিক তাপমাত্রা 13°C হয় তবে চূড়ান্ত তাপমাত্রা কত ?",
          "options": [
            "7.5°C",
            "299°C",
            "13°C",
            "26°C"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$P_1=$ আদি চাপ$=P$ $P_2=$ চূড়ান্ত চাপ = 2P $T_1=$ আদি তাপমাত্রা = 13℃ = 286K $T_2=$ চূড়ান্ত তাপমাত্রা = ? $P \\propto T$ $\\begin{array}{l}\\frac{P_{1}}{T_{1}} = \\frac{P_{2}}{T_{2}} \\Rightarrow \\frac{2P_{1} T_{1}}{P_{1}}=572K & =(572-273)^{\\circ} \\mathrm{C} & =299^{\\circ}\\mathrm{C}\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q60",
          "sourceTag": "DU A 04-05",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "PV=nRT সমীকরণে T এর মান প্রকাশ করা হয় কোন স্কেলে?",
          "options": [
            "ফারেনহাইট",
            "সেলসিয়াস",
            "পরম তাপমাত্রা/কেলভিন স্কেল",
            "রোমার"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$PV = nRT$ সমীকরণে, $P$ এর একক $atm/kPa/Pa/Nm^{-2}/barr/torr$ $V~~~~~\"~~~~~\"~~~~~L/ml/cm^3/cc/m^3$ $T~~~~~\"~~~~~\"~~~~~K$ (কেলভিন) $n~~~~~\"~~~~~\"~~~~~mole$ $R~~~~~\"~~~~~\"~~~~~Latm/molK$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q61",
          "sourceTag": "RU F 11-12",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "100° সে. তাপমাত্রায় এবং 1.0526 অ্যাটমোসফিয়ারিক চাপে কার্বন ডাই-অক্সাইড গ্যাসের ঘনত্ব কত?",
          "options": [
            "3.523 g/l",
            "4.632 g/l",
            "9.624 g/l",
            "1.514 g/l"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$d = \\frac{PM}{RT}$ $= \\frac{1.0526 \\times 44}{0.082 \\times (100+273)} \\text{ g/L}$ $= 1.5142 \\text{ g/L}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q62",
          "sourceTag": "RU F 11-12",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "গ্যাসের আয়তন কোন তাপমাত্রায় শূন্য হয়?",
          "options": [
            "-273K",
            "0°C",
            "32°F",
            "0K"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "গ্যাসের আয়তন 0k তাপমাত্রায় শূন্য হয়, কারণ চাপ পরম তাপমাত্রার সমানুপাতিক চাপীয় সূত্র হতে, $V \\propto T~~~~$ [P constant] $V_2 = \\frac{T_2}{T_1} \\times V_1$ পরমশূন্য তাপমাত্রায়, $T_2 = 0\\text{ K}$ so, $V_2 = \\frac{0}{T_1} \\times V_1$ $V_2 = 0\\text{ m}^3$ Answer",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q63",
          "sourceTag": "RU F 11-12",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "স্থির চাপে 27°C তাপমাত্রায় 2Litre বাতাসের আয়তন 4L করতে হলে উত্তপ্ত করে যে তাপমাত্রায় নিতে হবে।",
          "options": [
            "54°C",
            "237°C",
            "300°C",
            "327°C"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "$\\begin{array}{c}\\frac{\\mathrm{T}{2}}{300}=\\frac{4}{2} \\\\ \\therefore \\mathrm{T}{2}=600 \\mathrm{~K}=(600-273)^{\\circ} \\mathrm{C}=327^{\\circ} \\mathrm{C}\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q64",
          "sourceTag": "DU A 02-03",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        },
        {
          "typeId": 11002,
          "prompt": "আদর্শ গ্যাস সকল তাপমাত্রা ও চাপে কোন সুত্র মেনে চলে?",
          "options": [
            "Vnb=nRT",
            "PV=nRT",
            "U/V=0",
            "V/T=0"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস সূত্রাবলি",
            "whyThisValue": "* বয়েলের সূত্র মতে, $\\mathrm{V} \\propto 1 / \\mathrm{P}$, যখন $\\mathrm{n}, \\mathrm{T}$ স্থির থাকে;",
            "steps": [
              "চার্লসের সূত্র মতে, $\\mathrm{V} \\propto \\mathrm{T}$, যখন $\\mathrm{n}, \\mathrm{P}$ স্থির থাকে; অ্যাভোগাড্রো সূত্র মতে, $\\mathrm{V} \\propto \\mathrm{n}$, যখন $\\mathrm{P}, \\mathrm{T}$ স্থির থাকে; এ তিনটি সূত্র সমন্বিত করে পাই, যখন n, P, T তিনটিই পরিবর্তনশীল; $\\mathrm{V} \\propto \\frac{\\mathrm{nT}}{\\mathrm{P}}$, বা, $\\mathrm{PV}=\\mathrm{nRT}$, এক্ষেত্রে R হলো মোলার গ্যাস ধ্রুবক। এ সমীকরণটিকে আদর্শ গ্যাস সমীকরণ বলে। এক মোল গ্যাসের বেলায়, n = 1 হয়। তখন এক মোল গ্যাসের আদর্শ গ্যাস সমীকরণ হয়, $\\mathrm{PV}{\\mathrm{m}}=\\mathrm{RT}$, $\\mathrm{V}{\\mathrm{m}}=$ মোলার আয়তন হয়।"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t2:q65",
          "sourceTag": "RU G 12-13",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস সূত্রাবলি"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "ch10-ideal-gas:t3",
      "title": "প্রমাণ তাপমাত্রা ও চাপ",
      "questions": [
        {
          "typeId": 11003,
          "prompt": "পরম শূন্য তাপমাত্রা -",
          "options": [
            "$- 273 K$",
            "$0 ^\\circ\\text{C}$",
            "$273 K$",
            "$- 273 ^\\circ\\text{C}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রমাণ তাপমাত্রা ও চাপ",
            "whyThisValue": "* পরম শূন্য তাপমাত্রাঃ",
            "steps": [
              "কেলভিন বা পরম তাপমাত্রা স্কেলের সর্বনিম্ন যে তাপমাত্রার নিচে গ্যাসের আয়তন ঋণাত্মক হতে শুরু করে তাকে পরম শূন্য তাপমাত্রা বলে।",
              "পরম শূন্য তাপমাত্রা গ্যাসের প্রকৃতি ও চাপের উপর নির্ভর করে না।",
              "এ তাপমাত্রাকে absolute zero temperature বলা হয়। এর মান $-273^\\circ\\text{C}$ বা $0\\text{ K}$ বা $-459^\\circ\\text{F}$ বা, $-218\\text{ Re}$ বা $0^\\circ\\text{ Rn}$। ($\\text{Re}$ মানে রোমার স্কেল এর তাপমাত্রা বুঝানো হয়েছে, $\\text{Rn}$ দ্বারা $\\text{Rankine scale}$ এর তাপমাত্রা বুঝানো হয়েছে।)",
              "পরম শূন্য তাপমাত্রায় গ্যাসের স্থানান্তর গতি শূন্য হয় এবং তাত্ত্বিকভাবে গ্যাসের কোনো আয়তন থাকে না।",
              "পরম শূন্য তাপমাত্রায় কম্পন গতির জন্য পদার্থের যে শক্তি অবশিষ্ট থাকে, তাকে শূন্য বিন্দু শক্তি (zero point energy) বলা হয়।"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t3:q1",
          "sourceTag": "MAT 19-20, BUET 13-14, প্রামাণিক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "প্রমাণ তাপমাত্রা ও চাপ"
        },
        {
          "typeId": 11003,
          "prompt": "127°C এর সমতা হচ্ছে-",
          "options": [
            "200 K",
            "300 K",
            "400 K",
            "40K"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রমাণ তাপমাত্রা ও চাপ",
            "whyThisValue": "$T=\\left(t^{\\circ}+273\\right)=(127+273)=400 K$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t3:q2",
          "sourceTag": "CU A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "প্রমাণ তাপমাত্রা ও চাপ"
        },
        {
          "typeId": 11003,
          "prompt": "$SI$ এককে গ্যাসের চাপ কোনটি?",
          "options": [
            "$N$",
            "$Pa$",
            "$Nm$",
            "$Jk$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রমাণ তাপমাত্রা ও চাপ",
            "whyThisValue": "SI এককে Pa বা N/m² প্রমাণ চাপ $= 760\\text{ mm}$ বা $76\\text{ cm}$ বা, $0\\cdot76\\text{ m}$ পারদ চাপ $$\\begin{aligned} & = {\\text{h}\\rho\\text{g}} \\ & = 0.76\\text{ m} \\times 13596\\text{ kg m}^{-3} \\times 9.806\\text{ m s}^{-2} \\ & = 1.01325 \\times 10^{5}\\text{ Nm}^{-2} \\ & = 1.01325 \\times 10^{5}\\text{ Pa} \\ & = 1\\text{ atm P} = 1.01325\\text{ Bar} \\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t3:q3",
          "sourceTag": "RU C 21-22 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "প্রমাণ তাপমাত্রা ও চাপ"
        },
        {
          "typeId": 11003,
          "prompt": "পরম শূন্য (absolute zero) সমান কত ?",
          "options": [
            "00C",
            "00F",
            "00 R",
            "0 K"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রমাণ তাপমাত্রা ও চাপ",
            "whyThisValue": "✔ পরম শূন্য তাপমাত্রায় গ্যাসের- • আয়তন শূন্য • চাপ শূন্য হয় • গতিশক্তি শূন্য হয় ✔ পরম শূন্য তাপমাত্রার নীচে গ্যাসের আয়তন ঋণাত্মক হয় বিধায় তাত্ত্বিকভাবে মহাবিশ্বে কোন কিছুরই তাপমাত্রা $-273^{\\circ}\\text{C}$ এর চেয়ে কম হতে পারে না বা এর নীচে তাপমাত্রা থাকতে পারে না। ■ পরম শূন্য তাপমাত্রা $0\\text{ K}$ বা $-273^{\\circ}\\text{C}$ (বা $-459.4^{\\circ}\\text{F}$) বয়েলের সূত্র মনে রাখার কৌশল- কোন কিছু বয়েল (Boil) করতে তাপ দি",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t3:q4",
          "sourceTag": "CU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "প্রমাণ তাপমাত্রা ও চাপ"
        },
        {
          "typeId": 11003,
          "prompt": "64gm অক্সিজেন (O $_2$ ) গ্যাসের কত গুলো অনু আছে?",
          "options": [
            "$N_A$",
            "$2N_A$",
            "$32N_A$",
            "$64N_A$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রমাণ তাপমাত্রা ও চাপ",
            "whyThisValue": "$$\\begin{array}{l}\\mathrm{W}=64 \\mathrm{gm} \\\\ \\mathrm{n}=?\\end{array}$$$\\mathrm{n}=\\frac{\\mathrm{W}}{M}=\\frac{64}{32}=2$মোল অণুর সংথ্যা$=2 \\times 6.02 \\times 10^{23}$টি$=2 \\mathrm{~N}_{\\mathrm{A}}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t3:q5",
          "sourceTag": "JU A 22-23 SET-G",
          "formulaIndex": 0,
          "formulaLabel": "প্রমাণ তাপমাত্রা ও চাপ"
        },
        {
          "typeId": 11003,
          "prompt": "কোন তাপমাত্রায় একটি অণুর গতিশক্তি শূন্য হবে?",
          "options": [
            "298 K",
            "116°C",
            "- 273°C",
            "0°C"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রমাণ তাপমাত্রা ও চাপ",
            "whyThisValue": "-273⁰ C = 0 K . 0 K তাপমাত্রাকে পরম শূন্য তাপমাত্রা বলে যে তাপমাত্রায় গ্যাসের গতিশক্তি শূন্য হয় । Ek=3/2nRT Ek = 3/2nR×0 [T = 0 K] Ek = 0 J",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t3:q6",
          "sourceTag": "RB 21, CU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "প্রমাণ তাপমাত্রা ও চাপ"
        },
        {
          "typeId": 11003,
          "prompt": "বায়ুচাপ সমান-",
          "options": [
            "$1.01325 \\times 10^5\\ \\text{Nm}^{-2}$",
            "101.325 $\\text{Nm}^{-2}$",
            "$101.325 \\times 10^5\\ \\text{Nm}^{-2}$",
            "760 $\\text{Nm}^{-2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রমাণ তাপমাত্রা ও চাপ",
            "whyThisValue": "i. প্রমাণ বা স্বাভাবিক তাপমাত্রা = 0° C বা 273.16 K ii. প্রমাণ বা স্বাভাবিক চাপ = সমুদ্র পৃষ্ঠে 45° অক্ষাংশে 0° C বা 273.16 K তাপমাত্রায় উলম্বভাবে অবস্থিত 760 mm উচ্চ- শুষ্ক ও বিশুদ্ধ পারদ স্তম্ভ যে চাপ দেয় তাকে প্রমাণ বা স্বাভাবিক চাপ বলে। প্রমাণ চাপ = 760 mm পারদ স্তম্ভ চাপ ⇒ 76 cmHg ⇒ 0.76 mHg ⇒1.013 × 10 $^5$ Nm $^{-2}$ ⇒1.013 x 10 $^5$ Pa iii. প্রমাণ তাপমাত্রা ও চাপে এক মোল গ্যাস 22.4 litre বা 22.4 × 10 $^{-3}$ m³ আয়তন দখল করে।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t3:q7",
          "sourceTag": "RU C 13-14",
          "formulaIndex": 0,
          "formulaLabel": "প্রমাণ তাপমাত্রা ও চাপ"
        },
        {
          "typeId": 11003,
          "prompt": "1 atm সমান কত N/m² ?",
          "options": [
            "1",
            "~1.014 × 10⁵",
            "1.013548 × $10^{-5}$",
            "1013548"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রমাণ তাপমাত্রা ও চাপ",
            "whyThisValue": "1 ATM=$1.0135 \\times 10^5\\ \\text{N/m}^2$ সমুদ্রপৃষ্ঠে, গড় বায়ুমণ্ডলীয় চাপ হল 1.013 × 10⁵ নিউটন প্রতি বর্গমিটার (N/m² একক প্যাসকেল বা Pa নামেও পরিচিত) এই মানটি সাধারণ ব্যবহারে চাপের আরেকটি একক সংজ্ঞায়িত করতে ব্যবহৃত হয়, বায়ুমণ্ডল (এটিএম) .",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t3:q8",
          "sourceTag": "RU H 17-18",
          "formulaIndex": 0,
          "formulaLabel": "প্রমাণ তাপমাত্রা ও চাপ"
        },
        {
          "typeId": 11003,
          "prompt": "কোনো একটি হ্রদের তলদেশ থেকে পানির উপরিতলে আসায় একটি বায়ু বুদবুদ আয়তনে পাঁচগুণ হয় । বায়ুমণ্ডলের চাপ এবং পানির ঘনত্ব যথাক্রমে $10^5\\ N/m^2$ এবং $10^3\\ kgm^{-3}$ হলে হ্রদের গভীরতা কত? $g=9.8\\ ms^{-2}$",
          "options": [
            "40.82 m",
            "51 m",
            "61 m",
            "30 m"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রমাণ তাপমাত্রা ও চাপ",
            "whyThisValue": "হ্রদের তলদেশে মোট চাপ হলো বায়ুমণ্ডলের চাপ (P) এবং পানির স্তম্ভের চাপের (hpg) সমষ্টি। অন্যদিকে, পানির উপরিভাগে চাপ শুধুমাত্র বায়ুমণ্ডলের চাপের সমান। বয়েলের সূত্রানুসারে: $P_1V_1 = P_2V_2$ এখানে, পানির উপরিভাগে (অবস্থা ২): চাপ, $P_2 = P = 10^5 \\text{ N/m}^2$ আয়তন, $V_2 = 5V$ (প্রশ্নমতে আয়তন ৫ গুণ হয়) হ্রদের তলদেশে (অবস্থা ১): চাপ, $P_1 = P + hpg$ আয়তন, $V_1 = V$ পানির ঘনত্ব, $\\rho = 10^3 \\text{ kg/m}^3$ অভিকর্ষজ ত্বরণ, $g = 9.8 \\text{ ms}^{-2}$ সূত্রে মানগুলো বসিয়ে পাই: $(P+hpg) \\times V = P \\times 5V$ $P+hpg = 5P$ $hpg = 5P - P$ $hpg = 4P$ $h = \\frac{4P}{\\rho g}$ এখন মানগুলো বসাই: $h = \\frac{4 \\times 10^5}{10^3 \\times 9.8}$ $h = \\frac{400,000}{9,800}$ $h \\approx 40.816 \\text{ m}$ হ্রদের গভীরতা প্রায় ৪০.৮২ মিটার। সঠিক অপশন হলো (ক) 40.82 m",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t3:q9",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "প্রমাণ তাপমাত্রা ও চাপ"
        },
        {
          "typeId": 11003,
          "prompt": "সকল গ্যাসের জন্য আয়তন প্রসারণ সহগের মান-",
          "options": [
            "1/272° C-1",
            "1/273° C-1",
            "1/275° C-1",
            "1/271° C-1"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রমাণ তাপমাত্রা ও চাপ",
            "whyThisValue": "চার্লসের সূত্র: স্থির চাপে কোনো নির্দিষ্ট ভরের গ্যাসের আয়তন $0^\\circ\\text{C}$ থেকে প্রতি $^\\circ\\text{C}$ তাপমাত্রা বৃদ্ধি বা হ্রাসের জন্য এর $0^\\circ\\text{C}$ তাপমাত্রার আয়তনের $\\frac{1}{273}$ অংশ বৃদ্ধি বা হ্রাস পায়। $$\\begin{aligned} V &= V_0 + \\frac{\\theta}{273} V_0 \\ &= V_0 \\left(1 + \\frac{\\theta}{273}\\right) \\ &= \\frac{V_0}{273} (273 + \\theta) \\ &= \\frac{V_0}{273} \\cdot T \\end{aligned}$$আয়তন প্রসারণ গুণাঙ্কের মান$= \\frac{1}{273 ^\\circ\\text{C}}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t3:q10",
          "sourceTag": "RU F 13-14",
          "formulaIndex": 0,
          "formulaLabel": "প্রমাণ তাপমাত্রা ও চাপ"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "ch10-ideal-gas:t4",
      "title": "গ্যাসের অণুর মৌলিক স্বীকার্যসমূহ ও গ্যাসের গতিতত্ত",
      "questions": [
        {
          "typeId": 11004,
          "prompt": "গ্যাসের আণবিক গতিতত্ত্বের স্বীকার্য নয় কোনটি?",
          "options": [
            "অণুগুলোর গড় গতিশক্তি কেলভিন তাপমাত্রার সমানুপাতিক",
            "গ্যাসের মোট আয়তনের অধিকাংশ স্থানই খালি",
            "অণুগুলোর মধ্যে পারস্পরিক আকর্ষণ-বিকর্ষণ প্রবল",
            "যেকোনো গ্যাস অসংখ্য ক্ষুদ্র কণিকার সমন্বয়ে গঠিত"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাসের অণুর মৌলিক স্বীকার্যসমূহ ও গ্যাসের গতিতত্ত",
            "whyThisValue": "পেজে ব্যাখ্যা দেওয়া নেই।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t4:q1",
          "sourceTag": "JU 25-26 (D Unit-Set M)",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের অণুর মৌলিক স্বীকার্যসমূহ ও গ্যাসের গতিতত্ত"
        },
        {
          "typeId": 11004,
          "prompt": "নিচের কোন সমীকরণটি গ্যাসের গতিতত্ত্ব থেকে উদ্ভুত?",
          "options": [
            "$\\mathrm{C}=\\sqrt{\\frac{3 \\mathrm{R}}{\\mathrm{M}}}$",
            "$P V=\\frac{2}{3} \\mathrm{kT}$",
            "${V}=\\sqrt{\\frac{8 \\mathrm{R}}{\\mathrm{kM}}}$",
            "$\\mathrm{PV}=\\frac{1}{3} \\mathrm{mNc}^{2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাসের অণুর মৌলিক স্বীকার্যসমূহ ও গ্যাসের গতিতত্ত",
            "whyThisValue": "আমরা জানি, গ্যাসের গতিতত্ত্ব অনুসারে, $$\\begin{aligned} & P=\\frac{1}{3} \\frac{m N c^{2}}{V} \\ \\therefore & P V=\\frac{1}{3} m N c^{2}\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t4:q2",
          "sourceTag": "FET 23-24",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের অণুর মৌলিক স্বীকার্যসমূহ ও গ্যাসের গতিতত্ত"
        },
        {
          "typeId": 11004,
          "prompt": "গ্যাসের গতি তত্ত্ব অনুসারে নিম্নের কোনটি সঠিক?",
          "options": [
            "Molecules attract each other",
            "Molecules repel each other",
            "Molecules neither attract nor repel each other",
            "There is no attractive or repulsive force between molecules"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাসের অণুর মৌলিক স্বীকার্যসমূহ ও গ্যাসের গতিতত্ত",
            "whyThisValue": "গ্যাসের গতিতত্ত্ব অনুসারে অণুগুলোর নিজেদের মধ্যে কোনো আকর্ষণ (attractive) বা বিকর্ষণ বল (Repulsive force) নেই।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t4:q3",
          "sourceTag": "FET 21-22",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের অণুর মৌলিক স্বীকার্যসমূহ ও গ্যাসের গতিতত্ত"
        },
        {
          "typeId": 11004,
          "prompt": "কোন একটি হ্রদের তলদেশ হতে একটি বায়ু বুদবুদ পানির উপরিপৃষ্ঠে আসলে এর আয়তন দ্বিগুণ হয়। বায়ুর চাপ $1.01 \\times 10^{5} \\mathrm{~Pa}$ হলে হ্রদের গভীরতা কত?",
          "options": [
            "$10.0 \\mathrm{~m}$",
            "$10.1 \\mathrm{~m}$",
            "$10.2 \\mathrm{~m}$",
            "$10.3 \\mathrm{~m}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাসের অণুর মৌলিক স্বীকার্যসমূহ ও গ্যাসের গতিতত্ত",
            "whyThisValue": "ধরি, হ্রদের গভীরতা = $h$ মিটার। চাপ ($P_1$) = বায়ুমণ্ডলীর চাপ = $1.01 \\times 10^5$ Pa আয়তন ($V_1$) = $2V$ (যেহেতু আয়তন দ্বিগুণ হয়েছে) তলদেশে (অবস্থা ২): চাপ ($P_2$) = বায়ুমণ্ডলীর চাপ + পানির স্তম্ভের চাপ = $P_1 + h\\rho g$ আয়তন ($V_2$) = $V$ বয়েলের সূত্রানুসারে: $P_1V_1 = P_2V_2$ $(1.01 \\times 10^5) \\times 2V = (1.01 \\times 10^5 + h\\rho g) \\times V$ $2 \\times 1.01 \\times 10^5 = 1.01 \\times 10^5 + h\\rho g$ $h\\rho g = 1.01 \\times 10^5$ এখানে, পানির ঘনত্ব $\\rho = 1000$ kg/m³ এবং অভিকর্ষজ ত্বরণ $g = 9.8$ ms$^{-2}$। $h = \\frac{1.01 \\times 10^5}{1000 \\times 9.8}$ $h \\approx 10.306 \\text{ m}$ অর্থাৎ, হ্রদের গভীরতা প্রায় 10.3 m",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t4:q4",
          "sourceTag": "GST A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের অণুর মৌলিক স্বীকার্যসমূহ ও গ্যাসের গতিতত্ত"
        },
        {
          "typeId": 11004,
          "prompt": "একটি গ্যাস অণুর ব্যাস $2\\times10^{-8}cm$ এবং প্রতি ঘন সেন্টিমিটারে অণুর সংখ্যা $3\\times10^{19}$ হলে গ্যাস অণুর গড় মুক্তপথ হবে কত ?",
          "options": [
            "$3\\times10^{-3}\\ cm$",
            "$3\\times10^{-4}\\ cm$",
            "$2.65\\times10^{-5}\\ cm$",
            "$3\\times10^{-6}\\ cm$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাসের অণুর মৌলিক স্বীকার্যসমূহ ও গ্যাসের গতিতত্ত",
            "whyThisValue": "$\\lambda=\\frac{1}{\\pi d^2N}=\\frac{1}{3.14\\times(2\\times10^{-8})^2\\times3\\times10^{19}}$ =2.65X10^{-5} $\\lambda$ = গড় মুক্ত পথ $\\pi=3.14$ d= অনুর ব্যাস= $2 \\times 10^{-8}$ N= প্রতি ঘন সেন্টিমিটারে অণুর সংখ্যা =$3 \\times 10^{19}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t4:q5",
          "sourceTag": "DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের অণুর মৌলিক স্বীকার্যসমূহ ও গ্যাসের গতিতত্ত"
        },
        {
          "typeId": 11004,
          "prompt": "নিম্নের কোন বস্তুর কণাগুলোর শুধুমাত্র কম্পন-গতি রয়েছে?",
          "options": [
            "$NaCl(s)$",
            "$H_2O(l)$",
            "$H_2O(g)$",
            "$H_2(g)$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাসের অণুর মৌলিক স্বীকার্যসমূহ ও গ্যাসের গতিতত্ত",
            "whyThisValue": "$NaCl$ কঠিন পদার্থ হওয়ায় এর অণুসমূহের মধ্যে শুধুমাত্র কম্পন গতি আছে।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t4:q6",
          "sourceTag": "DU A 06-07",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের অণুর মৌলিক স্বীকার্যসমূহ ও গ্যাসের গতিতত্ত"
        },
        {
          "typeId": 11004,
          "prompt": "স্বাভাবিক তাপমাত্রা ও চাপে হাইড্রোজেন অণুর গড় মুক্তপথ প্রায়-",
          "options": [
            "$10^9\\ m$",
            "$10^{-7}m$",
            "$10^5\\ m$",
            "$10^4\\ m$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাসের অণুর মৌলিক স্বীকার্যসমূহ ও গ্যাসের গতিতত্ত",
            "whyThisValue": "স্বাভাবিক তাপমাত্রায় ও চাপে হাইড্রোজেন অণুর গড় মুক্তপথ $10^{-7}m$ স্বাভাবিক তাপমাত্রা ও চাপে (STP), হাইড্রোজেন অণুর গড় মুক্তপথ প্রায় 100 ন্যানোমিটার। গড় মুক্তপথ বলতে বোঝায়, একটি হাইড্রোজেন অণু অন্য কোনো অণুর সাথে সংঘর্ষ করার আগে গড়ে কতটা দূরত্ব অতিক্রম করে। STP-তে, হাইড্রোজেন গ্যাসের ঘনত্ব তুলনামূলকভাবে কম থাকে, যার ফলে অণুগুলোর মধ্যে সংঘর্ষের সম্ভাবনাও কম থাকে।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t4:q7",
          "sourceTag": "DU A 05-06",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের অণুর মৌলিক স্বীকার্যসমূহ ও গ্যাসের গতিতত্ত"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "ch10-ideal-gas:t5",
      "title": "গ্যাস ধ্রুবক",
      "questions": [
        {
          "typeId": 11005,
          "prompt": "মোলার গ্যাস ধ্রুবকের SI একক কোনটি?",
          "options": [
            "$\\text{ergK}^{-1}\\text{mole}^{-1}$",
            "$\\text{JK}^{-1}\\text{mole}^{-1}$",
            "$\\text{Calm}^{-1}\\text{mole}^{-1}$",
            "$\\text{JKmole}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাস ধ্রুবক",
            "whyThisValue": "$>\\mathrm{R}=8.314 \\mathrm{JK}^{-1} \\mathrm{~mole}^{-1}$ [SI এককে] $>\\mathrm{R}=8.32 \\times 10^{7} \\mathrm{erg} \\mathrm{mole}^{-1} \\mathrm{~K}^{-1}$ [CGS এককে] $>\\mathrm{R}=0.0821 \\mathrm{Latm} \\mathrm{K}^{-1} \\mathrm{~mole}^{-1}$ [Litre atmosphere এককে] $>\\mathrm{R}=1.987 \\mathrm{CalK}^{-1} \\mathrm{~mol}^{-1}$ [Calorie এককে]",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t5:q1",
          "sourceTag": "JU 25-26 (A Unit-Set Q), RU C 10-11, ইস্‌হাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস ধ্রুবক"
        },
        {
          "typeId": 11005,
          "prompt": "স্বাভাবিক তাপমাত্রা ও চাপে R এর মান হচ্ছে-",
          "options": [
            "$8.31\\ \\text{JK}^{-1}\\text{mol}^{-1}$",
            "$8.31\\ \\text{KJ}^{-1}\\text{mol}^{-1}$",
            "$8.31\\ \\text{JK}^{-1}\\text{mol}$",
            "$8.31\\ \\text{J}^{-1}\\text{K mol}^{-1}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাস ধ্রুবক",
            "whyThisValue": "পেজে টেক্সট ব্যাখ্যা দেওয়া নেই (উক্ত ছবিটি যুক্ত রয়েছে)।",
            "steps": [
              "ব্যাখ্যার ছবি: চিত্র"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t5:q2",
          "sourceTag": "প্রামাণিক স্যার, ইস্‌হাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস ধ্রুবক"
        },
        {
          "typeId": 11005,
          "prompt": "নিচের কোনটি গ্যাসের ধ্রুবক? R এর মান জুল/কেলভিন/মোল–",
          "options": [
            "0.08321",
            "8.9999",
            "8.314",
            "10"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস ধ্রুবক",
            "whyThisValue": "মোলার গ্যাস ধ্রুবক(Universal gas constant), R: এস.আই এককে $8.314 \\mathrm{JK}^{-1} \\mathrm{~mol}^{-1}$ সি.জি.এস এককে $8.314 \\times 10^{7} \\mathrm{ergK}^{-1} \\mathrm{~mol}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t5:q3",
          "sourceTag": "CU A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস ধ্রুবক"
        },
        {
          "typeId": 11005,
          "prompt": "সার্বজনীন গ্যাস ধ্রুবকের একক কোনটি?",
          "options": [
            "$\\text{JKmole}^{-1}$",
            "$\\text{JK}^{-1}\\text{mole}^{-2}$",
            "$\\text{J}^{0}\\text{K}^{-1}\\text{mole}^{-1}$",
            "$\\text{JK}^{-1}\\text{mole}^{-1}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাস ধ্রুবক",
            "whyThisValue": "পেজে ব্যাখ্যা দেওয়া নেই।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t5:q4",
          "sourceTag": "JU A 23-24 SET-N",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস ধ্রুবক"
        },
        {
          "typeId": 11005,
          "prompt": "R এর কোন মানটি সঠিক নয়?",
          "options": [
            "$0.082\\ \\text{L}\\cdot\\text{atm}\\cdot\\text{mol}^{-1}\\text{K}^{-1}$",
            "$8.32 \\times 10^7\\ \\text{erg}\\cdot\\text{mol}^{-1}\\text{K}^{-1}$",
            "$1.987\\ \\text{cal}\\cdot\\text{mol}^{-1}\\text{K}^{-1}$",
            "0.8314 J.mol-1K"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাস ধ্রুবক",
            "whyThisValue": "১। লিটার-বায়ুচাপ: 0.0821 L. atm. $K^{-1}mol^{-1}$ ২। এস. আই: 8.314 $JK^{-1}mol^{-1}$ ৩। সি.জি.এস: $8.314\\times10^7$ $erg.K^{-1}mol^{-1}$ ৪। ক্যালরি: 1.987 $Cal\\ K^{-1}mol^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t5:q5",
          "sourceTag": "RU C 20-21 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস ধ্রুবক"
        },
        {
          "typeId": 11005,
          "prompt": "বোল্টজম্যান ধ্রুবকের একক হলো-",
          "options": [
            "J/molecule",
            "J.s",
            "J/K",
            "g/cc"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস ধ্রুবক",
            "whyThisValue": "আমরা জানি, সার্বজনীন গ্যাস ধ্রুবক $R$ এবং অ্যাভোগাড্রো সংখ্যা $N_A$ এর অনুপাতই হলো বোল্টজম্যান ধ্রুবক: $k = \\frac{R}{N_A}$ একক নির্ণয়: $R$ (সার্বজনীন গ্যাস ধ্রুবক) এর একক = $J K^{-1}mol^{-1}$ $N_A$ (অ্যাভোগাড্রো সংখ্যা) এর একক = $mol^{-1}$ সুতরাং, $k$ এর একক হবে: $\\text{Unit of } k = \\frac{J K^{-1}mol^{-1}}{mol^{-1}} = J/K$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t5:q6",
          "sourceTag": "DU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস ধ্রুবক"
        },
        {
          "typeId": 11005,
          "prompt": "Liter পদ্ধতিতে R এর মান কত?",
          "options": [
            "0.085",
            "0.9",
            "0.0821",
            "1"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাস ধ্রুবক",
            "whyThisValue": "লিটার-অ্যাটমসফিয়ার এককে R এর মান নির্ণয় : লিটার অ্যাটমসফিয়ার এককে মোলার আয়তন লিটারে হয়। $V = 22.414\\text{L}$ ও চাপ $P = 1 \\text{ atm}$ ধরা হয়; $R = \\frac{PV}{nT} = \\frac{1\\text{atm} \\times 22.414\\text{ L}}{1\\text{mol} \\times 273.15\\text{ K}} = 0.082058\\text{ L.atm.mol}^{-1}\\text{.K}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t5:q7",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস ধ্রুবক"
        },
        {
          "typeId": 11005,
          "prompt": "প্রমাণ তাপমাত্রা ও চাপে গ্যাস ধ্রুবক R এর মান?",
          "options": [
            "$8.314\\ \\text{JK}^{-1}\\text{mol}^{-1}$",
            "$8.314\\ \\text{mol}^{-1}\\text{K}^{-1}$",
            "$8.314\\ \\text{JK mol}^{-1}$",
            "$8.0314\\ \\text{mol K}^{-1}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাস ধ্রুবক",
            "whyThisValue": "SI এককে R-এর মান নির্ণয় : SI এককে গ্যাসের মোলার আয়তন কিউবিক মিটারে হয়। $\\mathrm{V}=22.414 \\times 10^{-3} \\mathrm{~m}^{3}$ ও চাপকে প্যাস্কেল এককে $\\mathrm{P}=101.325 \\times 10^{3} \\mathrm{Nm}^{-2}$ এ ধরা হয়। যেমন - $R=\\frac{PV}{n T}=\\frac{101.325 \\times 10^{3} \\mathrm{Nm}^{-2} \\times 22.414 \\times 10^{-3} \\mathrm{m}^{3}}{1 \\mathrm{mol} \\times 273.15 \\mathrm{~K}}=8.314 \\mathrm{J.mol}^{-1} \\cdot \\mathrm{K}^{-1}[\\because 1 \\mathrm{Nm}=1 \\mathrm{~J}]$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t5:q8",
          "sourceTag": "JU A 14-15 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাস ধ্রুবক"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "ch10-ideal-gas:t6",
      "title": "গ্যাসের গতিশক্তি",
      "questions": [
        {
          "typeId": 11006,
          "prompt": "29°C তাপমাত্রায় 3g নাইট্রোজেন গ্যাসের মোট গতিশক্তি কত J? (নাইট্রোজেনের গ্রাম আনবিক ভর 28 g)",
          "options": [
            "430",
            "413",
            "403",
            "407"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "প্রদত্ত তাপমাত্রা $T = 29^\\circ\\text{C} = 29 + 273 = 302\\text{ K}$ নাইট্রোজেনের ভর $m = 3\\text{ g}$ নাইট্রোজেনের গ্রাম আণবিক ভর $M = 28\\text{ g/mol}$ সর্বজনীন গ্যাস ধ্রুবক $R = 8.314\\text{ J} \\cdot \\text{mol}^{-1} \\cdot \\text{K}^{-1}$ গ্যাসের মোল সংখ্যা $n$ হলো: $n = \\frac{m}{M} = \\frac{3\\text{ g}}{28\\text{ g/mol}} = \\frac{3}{28}\\text{ mol}$ আদর্শ গ্যাসের মোট গতিশক্তি (Total Kinetic Energy) $E_k$ নির্ণয়ের সূত্র হলো: $E_k = \\frac{3}{2}nRT$ মান বসিয়ে পাই: $E_k = \\frac{3}{2} \\times \\frac{3}{28}\\text{ mol} \\times 8.314\\text{ J} \\cdot \\text{mol}^{-1} \\cdot \\text{K}^{-1} \\times 302\\text{ K}$ $E_k = \\frac{9 \\times 8.314 \\times 302}{56}\\text{ J}$ $E_k \\approx 403.0\\text{ J}$ এই মানটি প্রদত্ত বিকল্পগুলির মধ্যে 403 জুলের খুব কাছাকাছি।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q1",
          "sourceTag": "KhU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "গ্যাসের গতিতত্ত্ব অনুযায়ী পরমশূন্য তাপমাত্রায় গ্যাসের গতিশক্তি হবে-",
          "options": [
            "সর্বাধিক",
            "মাঝামাঝি",
            "শূন্য",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "পেজে ব্যাখ্যা দেওয়া নেই।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q2",
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "কোন আদর্শ গ্যাসের তাপমাত্রা কেলভিন স্কেলে চারগুণ করলে তার অণুগুলোর R.M.S. বেগ কত গুণ বৃদ্ধি পাবে?",
          "options": [
            "4",
            "2",
            "1.41",
            "3"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "$\\frac{c_2}{c_1} = \\sqrt{\\frac{T_2}{T_1}} = \\sqrt{\\frac{4T_1}{T_1}} \\Rightarrow c_2 = 2c_1$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q3",
          "sourceTag": "JU A 24-25 [Set : 6]",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "27°C তাপমাত্রায় 14g নাইট্রোজেন এর গতিশক্তি কত?",
          "options": [
            "2.5 RT",
            "2 RT",
            "1.25 RT",
            "5 RT"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "$\\text{E} = \\frac{5}{2}\\text{nRT} = \\frac{5}{2} \\frac{\\text{m}}{\\text{M}}\\text{RT}$ $= \\frac{5}{2} \\times \\frac{14}{28} \\times \\text{RT} = \\frac{5}{4}\\text{RT} = 1.25\\text{ RT}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q4",
          "sourceTag": "JU A 24-25 SET-7",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "স্থির আয়তনে একটি গ্যাসের তাপমাত্রা বাড়ালে ঐ গ্যাসের-",
          "options": [
            "চাপ ও গতিশক্তি কমবে",
            "ঘনত্ব বাড়বে",
            "চাপ ও গতিশক্তি বাড়বে",
            "ঘনত্ব কমবে"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "যেহেতু, গতিশক্তি ও চাপ তাপমাত্রার সমানুপাতিক, তাই তাপমাত্রা বৃদ্ধি করলে চাপ ও গতিশক্তি বৃদ্ধি পাবে। আমরা জানি, $E_k = \\frac{3}{2} nRT$ (\"Ek ∝ T\")। আবার, $PV = nRT$ (\"P ∝ T\")।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q5",
          "sourceTag": "GST A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "$29^{\\circ} \\mathrm{C}$ তাপমাত্রায় $3 \\mathrm{~g}$ নাইট্রোজেন গ্যাসের মোট গতিশক্তি কত? [নাইট্রোজেনের গ্রাম আণবিক ভর 28g]",
          "options": [
            "$403.33 \\mathrm{~J}$",
            "$268.88 \\mathrm{~J}$",
            "$302 \\mathrm{~J}$",
            "$29 \\mathrm{~J}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "$$\\begin{aligned} E & =\\frac{3}{2} \\times n R T \\ & =\\frac{3}{2} \\times \\frac{3}{28} \\times 8.314(273+29) \\ & =403.53 \\mathrm{~J} \\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q6",
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "29°C তাপমাত্রায় নাইট্রোজেন এর মোট গতিশক্তি E1 জুল। কোন তাপমাত্রায় নাইট্রোজেন গ্যাসের এর মোট গতিশক্তি দ্বিগুণ হবে?",
          "options": [
            "302 K",
            "604 K",
            "453 K",
            "403 K"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "$E \\propto T$ ; $\\frac{T_2}{T_1} = \\frac{E_2}{E_1} \\Rightarrow T_2 = \\frac{E_2}{E_1} \\times T_1 = \\frac{2E_1}{E_1} \\times 302 = 604 K$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q7",
          "sourceTag": "JU A 24-25 SET-10",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "গ্যাসের চাপ একক আয়তনের গতিশক্তির কত অংশ?",
          "options": [
            "2/3",
            "3/2",
            "1/2",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "গ্যাসের চাপ একক আয়তনের গতিশক্তির ২/৩ অংশ $$\\begin{array}{l} P V=1 / 3 M c^{2} \\\\ \\text { or } P=1 / 3 \\frac{M}{V} c^{2} \\ =\\frac{2}{3} \\frac{1 / 2 M c^{2}}{V} \\\\ \\therefore P=\\frac{2}{3} \\times \\frac{E}{V}\\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q8",
          "sourceTag": "RU C 21-22 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "27°C তাপমাত্রায় এক মােল হিলিয়াম গ্যাসের গতিশক্তির পরিমান.......।",
          "options": [
            "3500j",
            "3845j",
            "3650j",
            "3741j"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "$\\mathrm{E}=\\frac{3}{2} \\mathrm{RT}=\\frac{3}{2} \\times 8.314 \\times 300=3741 \\mathrm{~J}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q9",
          "sourceTag": "CU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "T পরম তাপমাত্রায় এক-গ্রাম অণু গ্যাসের রৈখিক গতিশক্তি কত?",
          "options": [
            "$\\frac{3}{5}$ RT",
            "$\\frac{3}{2}$ RT",
            "$\\frac{4}{3}$ RT",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "T তাপমাত্রায় এক-গ্রাম গ্যাস অণুর রৈখিক গতিশক্তি = $\\frac{3}{2}$ RT কিন্তু পরম তাপমাত্রা তথা 0 K তাপমাত্রার এক গ্রাম অণুর রৈখিক গতিশক্তি = $\\frac{3}{2}$ R $\\times$ 0 = 0 J",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q10",
          "sourceTag": "JU A 23-24 SET-L",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "$L^3$ আয়তনের পাত্রে $m$ ভরের $n$ সংখ্যক অণুর গড়বেগ $C$ হলে, পাত্রের অভ্যন্তরীন পৃষ্ঠে অনুভূত চাপ কত?",
          "options": [
            "$\\frac{1}{3} \\rho c^2$",
            "$\\frac{1}{4} \\rho c^2$",
            "$\\frac{2}{5} \\rho c^2$",
            "$\\frac{3}{5} \\rho c^2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "$L^3$ আয়তনের পাত্রে $m$ ভরের $n$ সংখ্যক অণুর গড়বেগ $c$ হলে, পাত্রের অভ্যন্তরীণ পৃষ্ঠে চাপ, $P = \\frac{1}{3} \\frac{mnc^2}{L^3} = \\frac{1}{3} \\frac{m}{V} c^2 \\Rightarrow P = \\frac{1}{3} \\rho c^2$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q11",
          "sourceTag": "JU A 23-24 SET-Q",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "দুইটি গ্যাসের গতিশক্তি কখন সমান হয়?",
          "options": [
            "চাপ সমান থাকলে",
            "তাপমাত্রা সমান হলে",
            "আণবিক ভর সমান হলে",
            "আয়তন সমান হলে"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "গ্যাসের গতিশক্তি $E_k = \\frac{3}{2}$ nRT অর্থাৎ, $E_k \\propto T$ সুতরাং, গ্যাসের গতিশক্তি কেবল তাপমাত্রার ওপর নির্ভর করে।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q12",
          "sourceTag": "JU A 23-24 SET-Q",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "গ্যাসের গতিতত্ত্ব অনুসারে 0K তাপমাত্রায় গ্যাসের গতিশক্তি হবে-",
          "options": [
            "সর্বাধিক",
            "শূন্য",
            "খুব বেশিও না আবার কমও না",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "💣পরম শূন্য তাপমাত্রাঃ",
            "steps": [
              "কেলভিন বা পরম তাপমাত্রা স্কেলের সর্বনিম্ন যে তাপমাত্রার নিচে গ্যাসের আয়তন ঋণাত্মক হতে শুরু করে তাকে পরম শূন্য তাপমাত্রা বলে।",
              "পরম শূন্য তাপমাত্রা গ্যাসের প্রকৃতি ও চাপের উপর নির্ভর করে না।",
              "এ তাপমাত্রাকে absolute zero temperature বলা হয়। এর মান $-273^\\circ\\text{C}$ বা $0\\text{ K}$ বা $-459^\\circ\\text{F}$ বা, $-218\\text{ Re}$ বা $0^\\circ\\text{ Rn}$। (Re দ্বারা রোমার স্কেল ও Rn দ্বারা Rankine scale এর তাপমাত্রা বুঝানো হয়েছে)।",
              "পরম শূন্য তাপমাত্রায় গ্যাসের স্থানান্তর গতি শূন্য হয় এবং তাত্ত্বিকভাবে গ্যাসের কোনো আয়তন থাকে না।",
              "পরম শূন্য তাপমাত্রায় কম্পন গতির জন্য পদার্থের যে শক্তি অবশিষ্ট থাকে, তাকে শূন্য বিন্দু শক্তি (zero point energy) বলা হয়।"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q13",
          "sourceTag": "JU A 20-21 SET A, JU A 18-19 SET A, ইস্‌হাক স্যার, তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "আদর্শ গ্যাসের অভ্যন্তরীণ শক্তি নির্ভর করে-",
          "options": [
            "তাপমাত্রার উপর",
            "চাপের উপর",
            "আয়তনের উপর",
            "গ্যাসের প্রকৃতির উপর"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "জানি, আদর্শ গ্যাসের শক্তি, $E = \\frac{3}{2} nRT$ n ও R ধ্রুবক হলে, $\\therefore E \\propto T$ গ্যাসের শক্তি তাপমাত্রার উপর নির্ভর করে।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q14",
          "sourceTag": "RU C 17-18",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "দ্বি-পরমাণুক গ্যাসের গতিশক্তির পরিমাণ কত?",
          "options": [
            "3/4 KT",
            "3/2 KT",
            "5/2 KТ",
            "7/2 KT"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "গ্যাসের গতিশক্তি = $f\\times \\frac{1}{2} kT$ $$\\begin{array}{l}=5 \\times \\frac{1}{2} \\mathrm{KT} \\ =\\frac{5}{2} k T\\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q15",
          "sourceTag": "JU A 20-21 SET C",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "T তাপমাত্রায় আদর্শ গ্যাসের একটি অণুর গড় গতিশক্তি-",
          "options": [
            "$\\frac{2}{3}$ KT",
            "$\\frac{1}{3}$ KT",
            "$\\frac{3}{2}$ KT4",
            "$\\frac{3}{2}$ KT"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "পেজে ব্যাখ্যা দেওয়া নেই।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q16",
          "sourceTag": "JU A 18-10 SET D",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "একটি পাত্রে 27° C তাপমাত্রায় হিলিয়াম গ্যাস আছে। হিলিয়াম অণুর গড় গতিশক্তি কত? [বোলজম্যান ধ্রুবক, $k=1.38\\times10^{-23}\\ J/K$ ]",
          "options": [
            "$6.21\\times10^{-21}J$",
            "$5.6\\times10^{-22}J$",
            "$1.9\\times10^{-21}J$",
            "$2\\times10^{-21}J$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "$T=300K;\\ k=1.38\\times10^{-23}J/K$ $\\therefore E_k=\\frac{3}{2}kT=\\frac{3}{2}\\times1.38\\times10^{-23}\\times300=6.21\\times10^{-21}J$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q17",
          "sourceTag": "DU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "30°C তাপমাত্রায় একটি হাইড্রোজেন অণু গতিশীল আছে। উক্ত অণুর গতিশক্তি নির্ণয়ের সমীকরণ কোনটি?",
          "options": [
            "$\\sqrt{\\left(\\frac{8RT}{\\pi M}\\right)}$",
            "$\\sqrt{\\left(\\frac{3RT}{M}\\right)}$",
            "$\\sqrt{\\left(\\frac{3RT}{2M}\\right)}$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "গড় গতিবেগ $= \\sqrt{\\frac{8RT}{\\pi M}}$ সম্ভাব্যতম বেগ, $a = \\sqrt{\\frac{2RT}{M}}$ বর্গমূল গড় বর্গবেগ, $C = \\sqrt{\\frac{3RT}{M}}$ $n$ মোল গ্যাসের গতিশক্তি $= 3nRT$ $1$ অণুর গড় গতিশক্তি $= \\frac{3RT}{2N_A}$",
            "steps": [
              "(শুদ্ধি নোট: ব্যাখ্যায় $n$ মোল গ্যাসের গতিশক্তি $= 3nRT$ লেখাটি ভুল; সঠিক সূত্র হলো $n$ মোল আদর্শ গ্যাসের গড় রৈখিক গতিশক্তি $E = \\frac{3}{2}nRT$ (এবং ১টি অণুর গড় গতিশক্তি $\\frac{3RT}{2N_A} = \\frac{3}{2}kT$)।)"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q18",
          "sourceTag": "JU A 16-17 SET 7",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "$T$ তাপমাত্রার আদর্শ গ্যাসের ক্ষেত্রে একটি অণুর গড় গতিশক্তি-",
          "options": [
            "$\\frac{2}{3}\\ T$",
            "$\\frac{3}{2}\\ KT^2$",
            "$\\frac{3}{2}\\ KT^4$",
            "$\\frac{3}{2}\\ KT$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "* এক-পরমাণুক গ্যাস: স্বাধীনতার মাত্রা 3, $\\gamma (C_p \\text{ and } C_v)$ এর অনুপাত 1.67, গড়শক্তি = $\\frac{3}{2}KT$",
            "steps": [
              "দ্বি-পরমাণুক গ্যাস: স্বাধীনতার মাত্রা 5, অনুপাত 1.4, গড়শক্তি = $\\frac{5}{2}KT$",
              "ত্রি-পরমাণুক গ্যাস: স্বাধীনতার মাত্রা 6, অনুপাত 1.33, গড়শক্তি = $\\frac{6}{2}KT$"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q19",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "25°C তাপমাত্রায় 22 গ্রাম CO2 গ্যাসের অনুসমূহের রৈখিক গতিশক্তি কত?",
          "options": [
            "84.46 J",
            "1858.12 J",
            "2858.12 J",
            "3716.4 J"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "তাপমাত্রা $(T) = 25^\\circ C = 25 + 273.15 = 298.15$ K $\\text{CO}_2$ গ্যাসের ভর $(m) = 22$ g গ্যাস ধ্রুবক $(R) = 8.314$ J/mol·K কার্বনের আণবিক ভর $(\\text{C}) = 12$ g/mol, অক্সিজেনের আণবিক ভর $(\\text{O}) = 16$ g/mol $\\text{CO}_2$ এর আণবিক ভর $(M) = 12 + 2 \\times 16 = 44$ g/mol অণুর সংখ্যা $(n)$ নির্ণয় করি: $n = \\frac{m}{M} = \\frac{22 \\text{ g}}{44 \\text{ g/mol}} = 0.5 \\text{ mol}$ আদর্শ গ্যাসের গতিশক্তির সূত্রটি হলো: $E_k = \\frac{3}{2} nRT$ $E_k = \\frac{3}{2} \\times 0.5 \\text{ mol} \\times 8.314 \\text{ J/mol} \\cdot \\text{K} \\times 298.15 \\text{ K} = 1858.12 \\text{ J}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q20",
          "sourceTag": "RU H 12-13",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "25°C তাপমাত্রায় 0.5g একটি গ্যাসের অনুসমূহের গতিশক্তি 66.36J । গ্যাসটি কি?",
          "options": [
            "CO2",
            "Cl2",
            "CO",
            "O2"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "গ্যাসের আণবিক ভর = M = ? $T=25^{\\circ}\\text{C}=298~\\text{K}$, $w=0.5~\\text{g}$, $E=66.36~\\text{J}$ $\\therefore E = \\frac{3}{2}nRT$ $\\Rightarrow \\frac{66.36 \\times 2}{3RT} = \\frac{w}{M}$ $\\Rightarrow M = \\frac{3wRT}{66.36 \\times 2} = \\frac{3 \\times 0.5 \\times 8.314 \\times 298}{66.36 \\times 2} = 28~\\text{g}$ যা $\\text{CO}$ এর আণবিক ভর।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q21",
          "sourceTag": "RU H 10-11",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "27°C তাপমাত্রায় 3gm নাইট্রোজেনের মোট গতিশক্তি কত?",
          "options": [
            "398.66j",
            "400.86j",
            "410.66j",
            "420.66j"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "আমরা জানি, n মোল গ্যাসের মোট গতিশক্তি ($E_k$): $E_k = \\frac{3}{2} nRT$ যেখানে মোলের সংখ্যা, $n = \\frac{m}{M}$। মানগুলো বসিয়ে পাই: $E_k = \\frac{3}{2} \\times \\frac{3}{28} \\times 8.314 \\times 300$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q22",
          "sourceTag": "JUST 18-19",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "27°C তাপমাত্রার প্রতি গ্রাম অণুর হিলিয়াম গ্যাসের গতিশক্তি হবে-",
          "options": [
            "3741.3 J",
            "3739.5 J",
            "$7335\\ \\text{J mol}^{-1}$",
            "7335 J"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "প্রদত্ত তাপমাত্রা $T$ হলো $27^\\circ C$। এটিকে কেলভিন স্কেলে রূপান্তর করতে, আমরা 273 যোগ করি। $T = 27 + 273 = 300 K$ প্রতি গ্রাম অণু (বা প্রতি মোল) গ্যাসের গতিশক্তি নির্ণয়ের সূত্র হলো: $E = \\frac{3}{2} RT$ যেখানে, $R = 8.314 J \\cdot mol^{-1} \\cdot K^{-1}$ এবং $T = 300 K$। $E = \\frac{3}{2} \\times 8.314 \\times 300 = 1.5 \\times 8.314 \\times 300 = 3741.3 J$ $27^\\circ C$ তাপমাত্রায় প্রতি গ্রাম অণু হিলিয়াম গ্যাসের গতিশক্তি হবে $3741.3 J$।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q23",
          "sourceTag": "JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "অবস্থান সাপেক্ষে এক চক্র পরিমানে গড় গতিশক্তি হবে-",
          "options": [
            "3/2xমোট শক্তি",
            "2/3xমোট শক্তি",
            "1/3Xমোট শক্তি",
            "1/2Xমোট শক্তি"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "একটি পূর্ণ চক্র সম্পন্ন করতে গড় গতিশক্তি, $\\mathrm{E}_{\\mathrm{k}}=\\frac{1}{2} \\times$ মোট শক্তি",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q24",
          "sourceTag": "JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "গ‍্যাসের গতিতত্ত্ব অনুসারে 0 K তাপমাত্রায় গ‍্যাসের গতিশক্তি কত হবে?",
          "options": [
            "সর্বাধিক",
            "শূন্য",
            "গড় গতিশক্তি",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "অর্থাৎ স্থির চাপে গ্যাসকে ঠাণ্ডা করে তার তাপমাত্রা $-273^\\circ\\text{C}$ করলে আয়তন শূন্য হবে। তাপমাত্রা আরও কমালে গ্যাসের আয়তন ঋণাত্মক হবে। কিন্তু ঋণাত্মক আয়তন অর্থহীন। অতএব সর্বনিম্ন তাপমাত্রা $-273^\\circ\\text{C}$। প্রকৃতপক্ষে এই তাপমাত্রা $-273.16^\\circ\\text{C}$। কোনো কিছুরই তাপমাত্রা এর চেয়ে কম হতে পারে না। শুধু পৃথিবীতে নয়, সৌরজগৎ তথা মহাবিশ্বে এর কম তাপমাত্রা কোথাও থাকতে পারে না। এজন্য $-273^\\circ\\text{C}$ তাপমাত্রাকে সর্বনিম্ন তাপমাত্রা বা চরম শীতলতা বা চরম বা পরম শূন্য তাপমাত্রা (Absolute zero temperature) বলা হয়। কাজেই, স্থির চাপে একটি নির্দিষ্ট ভরের কোনো গ্যাসের তাপমাত্রা ক্রমশ কমাতে থাকলে, চার্লসের সূত্রানুযায়ী যে তাপমাত্রায় পৌঁছে তার আয়তন শূন্য হয় ও গ্যাসের গতিশক্তি সম্পূর্ণরূূপে লোপ পায় তাকে পরম শূন্য তাপমাত্রা বলে। $0\\text{K}$ বা $-273^\\circ\\text{C}$ কে পরম শূন্য তাপমাত্রা ধরা হয়। সংজ্ঞা (যে তাপমাত্রায় স্থির চাপে কোনো নির্দিষ্ট ভরের গ্যাসের আয়তন শূন্য হয় এবং গতিশক্তি পুরোপুরি লোপ পায় তাকে পরম শূন্য তাপমাত্রা বলে।)",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q25",
          "sourceTag": "RU F 14-15",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "25°C তাপমাত্রায় 22g CO2 গ্যাসের অণুসমুহের রৈখিক গতিশক্তি-",
          "options": [
            "929.989J",
            "𝟏𝟖𝟓𝟖.𝟗𝟖 J",
            "0J",
            "3097.7 J"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "গ্যাসের ভর ($w$) = 22 g কার্বন ডাই অক্সাইডের আণবিক ভর ($M$) = 44 g/mol (যেহেতু $C = 12, O = 16 \\times 2 = 32$) তাপমাত্রা ($T$) = $25^\\circ C = (25+273)$ K = 298 K মোলার গ্যাস ধ্রুবক ($R$) = $8.314$ J $mol^{-1} K^{-1}$ মোল সংখ্যা ($n$) নির্ণয়: $n = \\frac{w}{M} = \\frac{22}{44} = 0.5 \\text{ mol}$ রৈখিক গতিশক্তি ($E_k$) নির্ণয়: $E_k = \\frac{3}{2}nRT$ $E_k = \\frac{3}{2} \\times 0.5 \\times 8.314 \\times 298 = 1.5 \\times 0.5 \\times 8.314 \\times 298 = 1858.18 \\text{ Joule}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q26",
          "sourceTag": "RU F 12-13",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        },
        {
          "typeId": 11006,
          "prompt": "গ‍্যাসের অভ‍্যন্তরীণ শক্তি নির্ভর করে কোন রাশির ওপর?",
          "options": [
            "চাপ",
            "তাপমাত্রা",
            "আয়তন",
            "এন্ট্রপি"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গ্যাসের গতিশক্তি",
            "whyThisValue": "Note: আদর্শ গ্যাসের মোট শক্তি = গতিশক্তি = অন্তঃস্থশক্তি। গ্যাসের শক্তি শুধু পরম তাপমাত্রা (T) এর উপর নির্ভরশীল।",
            "steps": [
              "ব্যাখ্যার ছবি: চিত্র"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t6:q27",
          "sourceTag": "RU G 16-17",
          "formulaIndex": 0,
          "formulaLabel": "গ্যাসের গতিশক্তি"
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "ch10-ideal-gas:t7",
      "title": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
      "questions": [
        {
          "typeId": 11007,
          "prompt": "মূল গড় বর্গ বেগের সাথে তাপমাত্রার সম্পর্ক",
          "options": [
            "$c = \\frac{3}{2}RT$",
            "$c = \\sqrt{\\frac{3RT}{M}}$",
            "$c = \\sqrt{\\frac{3RT}{2M}}$",
            "$c = \\sqrt{\\frac{3RT}{4M}}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "সঠিক উত্তর: $c = \\sqrt{\\frac{3RT}{M}}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q1",
          "sourceTag": "JnU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "$32\\text{ K}$ তাপমাত্রায় অক্সিজেন গ্যাসের R.M.S. বেগ কত?",
          "options": [
            "$\\sqrt{R}$",
            "$\\sqrt{6 R}$",
            "$\\sqrt{2 R}$",
            "$\\sqrt{3 R}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "$$\\begin{aligned} \\text{Crms} & =\\sqrt{\\frac{3 R T}{m}} \\ & =\\sqrt{\\frac{3 R \\times 32}{32}} \\ & =\\sqrt{3 R}\\end{aligned}$$",
            "steps": [
              "(শুদ্ধি নোট: ব্যাখ্যায় অক্সিজেনের মোলার ভর $M = 32\\ \\text{g/mol}$-কে SI এককে ($32 \\times 10^{-3}\\ \\text{kg/mol}$) রূপান্তর না করে সরাসরি $32$ বসিয়ে $\\sqrt{3R}$ পাওয়া হয়েছে; SI এককে সঠিক মান $c_{\\text{rms}} = \\sqrt{\\frac{3R \\times 32}{32 \\times 10^{-3}}} = \\sqrt{3R \\times 10^3}\\ \\text{ms}^{-1}$ (তুলনা: টাইপ ৭-এর প্রশ্ন ১৩)।)"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q2",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "$27^\\circ\\text{C}$ তাপমাত্রার গ্যাসকে কত তাপমাত্রায় নেয়া হলে মূল গড় বর্গবেগের দ্বিগুণ হবে?",
          "options": [
            "$54^\\circ\\text{C}$",
            "$927^\\circ\\text{C}$",
            "$27^\\circ\\text{C}$",
            "$540^\\circ\\text{C}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "$C_{rms} = \\sqrt{\\frac{3RT}{M}}$ $\\Rightarrow C_{rms} \\propto \\sqrt{T} \\Rightarrow \\frac{C_{rms_2}}{C_{rms_1}} = \\sqrt{\\frac{T_2}{T_1}}$ $\\Rightarrow \\frac{2C_{rms_1}}{C_{rms_1}} = \\sqrt{\\frac{T_2}{27+273}} \\Rightarrow T_2 = 4 \\times 300$ $\\Rightarrow T_2 = 1200\\text{ K} = (1200-273)^\\circ\\text{C} = 927^\\circ\\text{C}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q3",
          "sourceTag": "GST A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "তাপমাত্রা কতগুণ হলে অক্সিজেন গ্যাসের অণুর বেগ দ্বিগুণ হবে?",
          "options": [
            "$2$",
            "$4$",
            "$8$",
            "$16$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "$C_{\\text{rms}} = \\sqrt{\\frac{3 R T}{M}}$ $\\therefore C_{\\text{rms}} \\propto \\sqrt{T}$ $\\frac{{C_{\\text{rms}}}1}{{C{\\text{rms}}}_2} = \\frac{\\sqrt{T_1}}{\\sqrt{T_2}}$ $\\Rightarrow \\frac{1}{2} = \\frac{\\sqrt{T_1}}{\\sqrt{T_2}}$ $\\Rightarrow \\frac{1}{4} = \\frac{T_1}{T_2}$ $\\Rightarrow T_2 = 4 T_1$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q4",
          "sourceTag": "SB 16, তপন স্যার, KhU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "গ্যাসের অনু গুলোর মূলগড় বর্গবেগ $V_{rms}$ এবং পরম তাপমাত্রা $T$ হলে নিচের কোনটি সঠিক?",
          "options": [
            "$V_{rms} \\propto T$",
            "$V_{r m s} \\propto \\sqrt{T}$",
            "$V_{r m s} \\propto \\frac{1}{T}$",
            "$V_{r m s} \\propto \\frac{1}{\\sqrt{T}}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "সঠিক উত্তর: $V_{r m s} \\propto \\sqrt{T}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q5",
          "sourceTag": "তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "কত তাপমাত্রায় অক্সিজেন অণুর মূল গড় বর্গবেগ $-100^\\circ\\text{C}$ তাপমাত্রায় হাইড্রোজেন অণুর মূল গড় বর্গবেগের সমান হবে?",
          "options": [
            "$27.68\\text{ K}$",
            "$227.8\\text{ K}$",
            "$276.8\\text{ K}$",
            "$2768\\text{ K}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "অক্সিজেন অণুর মূল গড় বর্গবেগ (rms velocity) হাইড্রোজেন অণুর মূল গড় বর্ণবেগের সমান হওয়ার তাপমাত্রাটি হবে $2495^{\\circ}C$। আমরা জানি, কোনো গ্যাসের অণুর মূল গড় বর্ণবেগের সূত্র হলো: $c = \\sqrt{\\frac{3RT}{M}}$ এখানে, $c$ = মূল গড় বর্গবেগ $R$ = সর্বজনীন গ্যাস ধ্রুবক $T$ = পরম তাপমাত্রা (কেলভিন স্কেলে) $M$ = মোলার ভর শর্তমতে, অক্সিজেনের rms বেগ ($c_{O_2}$) এবং হাইড্রোজেনের rms বেগ ($c_{H_2}$) সমান হবে। অর্থাৎ, $c_{O_2} = c_{H_2}$ $\\sqrt{\\frac{3RT_{O_2}}{M_{O_2}}} = \\sqrt{\\frac{3RT_{H_2}}{M_{H_2}}}$ উভয় পক্ষ থেকে ধ্রুবকগুলো সরিয়ে দিলে পাই: $\\frac{T_{O_2}}{M_{O_2}} = \\frac{T_{H_2}}{M_{H_2}}$ তথ্যসমূহ: হাইড্রোজেনের মোলার ভর, $M_{H_2} = 2 \\text{ g/mol}$ অক্সিজেনের মোলার ভর, $M_{O_2} = 32 \\text{ g/mol}$ হাইড্রোজেনের তাপমাত্রা, $T_{H_2} = -100^{\\circ}C = (-100 + 273) \\text{ K} = 173 \\text{ K}$ অক্সিজেনের তাপমাত্রা, $T_{O_2} = ?$ $\\frac{T_{O_2}}{32} = \\frac{173}{2}$ $T_{O_2} = \\frac{173 \\times 32}{2}$ $T_{O_2} = 173 \\times 16$ $T_{O_2} = 2768 \\text{ K}$ এখন তাপমাত্রা কেলভিন থেকে সেলসিয়াসে রূপান্তর করলে: $T(^{\\circ}C) = 2768 - 273 = \\mathbf{2495^{\\circ}C}$ উত্তর: $2495^{\\circ}C$ তাপমাত্রায় অক্সিজেন অণুর মূল গড় বর্গবেগ $-100^{\\circ}C$ তাপমাত্রায় হাইড্রোজেন অণুর বেগের সমান হবে।",
            "steps": [
              "(শুদ্ধি নোট: ব্যাখ্যার শেষে তাপমাত্রা সেলসিয়াস স্কেলে $2495^\\circ\\text{C}$ লেখা হয়েছে (এবং 'বর্গবেগ'-এর পরিবর্তে 'বর্ণবেগ' মুদ্রণ ত্রুটি রয়েছে), তবে প্রশ্নের অপশনগুলো কেলভিন স্কেলে থাকায় সঠিক উত্তর ঘ) $2768\\ \\text{K}$ (যা $2495^\\circ\\text{C}$-এর সমতুল্য)।)"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q6",
          "sourceTag": "GST A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "পাঁচটি বস্তুর বেগ $2v, \\sqrt{6}v, 3v, 4v, 5v$ । বস্তুগুলোর গড় বর্গের বর্গমূল কত $v$ ?",
          "options": [
            "$\\sqrt{11}$",
            "$\\sqrt{12}$",
            "$\\sqrt{10}$",
            "$\\sqrt{13}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "$C_{\\text{rms}} = \\sqrt{\\frac{(2v)^2 + (\\sqrt{6}v)^2 + (3v)^2 + (4v)^2 + (5v)^2}{5}}$ $= \\sqrt{\\frac{4v^2 + 6v^2 + 9v^2 + 16v^2 + 25v^2}{5}}$ $= \\sqrt{\\frac{60v^2}{5}} = v\\sqrt{12}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q7",
          "sourceTag": "JU A 24-25 SET-2",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "$32\\text{ K}$ তাপমাত্রায় অক্সিজেন গ্যাসের R.M.S. বেগ কত?",
          "options": [
            "${\\sqrt{R}}$",
            "${\\sqrt{6R}}$",
            "${\\sqrt{3R \\times 10^3}}$",
            "${\\sqrt{3R}}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "$$\\text{C}_{\\text{RMS}} = \\sqrt{\\frac{3\\text{RT}}{\\text{M}}} = \\sqrt{\\frac{3\\text{R} \\times 32}{32 \\times 10^{-3}}} = \\sqrt{3\\text{R} \\times 10^3} \\text{ ms}^{-1}$$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q8",
          "sourceTag": "JU A 24-25 [Set : 4]",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "$27^{\\circ} \\mathrm{C}$ তাপমাত্রায় $\\mathrm{He}$ গ্যাসের RMS বেগ কত? ($M=4g, R =$ গ্যাস ধ্রুবক)",
          "options": [
            "$15 \\sqrt{\\mathrm{R}}$",
            "$7.5 \\sqrt{\\mathrm{R}}$",
            "$30 \\sqrt{\\mathrm{R} / 2}$",
            "$9 \\sqrt{\\mathrm{R}} / 2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "$$\\begin{array}{l} M=4 \\mathrm{~g} \\\\ T=27^{\\circ} \\mathrm{C}=300 \\mathrm{~K} \\\\ \\text{Crms}=\\sqrt{\\frac{3 R T}{m}} \\\\ \\text{Crms}=\\sqrt{\\frac{3 \\times R \\times 300}{4}} \\\\ \\therefore C_{\\text{rms}}=15 \\sqrt{R}\\end{array}$$",
            "steps": [
              "(শুদ্ধি নোট: ব্যাখ্যায় হিলিয়ামের মোলার ভর $M = 4\\ \\text{g}$-কে SI এককে ($4 \\times 10^{-3}\\ \\text{kg/mol}$) না নিয়ে সরাসরি $4$ বসিয়ে $15\\sqrt{R}$ বের করা হয়েছে; SI এককে সঠিক মান $c_{\\text{rms}} = \\sqrt{\\frac{3R \\times 300}{4 \\times 10^{-3}}} = 15\\sqrt{10^3 R}\\ \\text{ms}^{-1}$।)"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q9",
          "sourceTag": "GST A 22-23",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "কোনাে আদর্শ গ্যাসের তাপমাত্রা কেলভিন স্কেলে $4$ গুণ হলে তার অণুগুলাের মূল গড় বর্গবেগ কত গুণ বৃদ্ধি পায়?",
          "options": [
            "$4$",
            "$1/2$",
            "$2.3$",
            "$2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "যদি কোনো আদর্শ গ্যাসের তাপমাত্রা কেলভিন স্কেলে ৪ গুণ বৃদ্ধি পায়, তাহলে তার অণুগুলাের মূল গড় বর্গবেগ ২ গুণ বৃদ্ধি পাবে।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q10",
          "sourceTag": "DU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "ম্যাক্সওয়েল সম্ভাব্যতম বেগ $(\\alpha)$ এর ক্ষেত্রে কোনটি সঠিক?",
          "options": [
            "$\\alpha=\\sqrt{\\frac{\\mathrm{RT}}{\\mathrm{M}}}$",
            "$\\alpha=\\sqrt{\\frac{2 \\mathrm{RT}}{\\mathrm{M}}}$",
            "$\\alpha=\\sqrt{\\frac{3 R T}{M}}$",
            "$\\alpha=\\sqrt{\\frac{4 \\mathrm{RT}}{\\mathrm{M}}}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "আদর্শ গ্যাসের ক্ষেত্রে, অণুগুলোর সম্ভাব্যতম বেগ, $C_p = \\sqrt{\\frac{2RT}{M}}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q11",
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "$25^\\circ\\text{C}$ এ $\\text{O}_2$ এর RMS বেগ কোন তাপমাত্রায় ($^\\circ\\text{C}$) $\\text{SO}_2$ এর RMS বেগের সমান?",
          "options": [
            "$298$",
            "$396$",
            "$489$",
            "$\\text{None}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "সঠিক উত্তর: $\\text{None}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q12",
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "কোন আদর্শ গ্যাসের তাপমাত্রা $120\\text{K}$ থেকে $480\\text{ K}$ এ উন্নীত করা হল। যদি $120\\text{K}$ এ মূল গড় বর্গবেগ $v$ হয় তবে $480\\text{K}$ এ তা হবে-",
          "options": [
            "$4v$",
            "$2v$",
            "$v/2$",
            "$v/4$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "$$\\frac{c_{1}}{c_{2}}=\\sqrt{\\frac{T_{1}}{T_{2}}} \\Rightarrow c_{2}=\\sqrt{\\frac{T_{2}}{T_{1}}} c_{1}=\\sqrt{\\frac{480}{120}} v=2 v$$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q13",
          "sourceTag": "CU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "কোন আদর্শ গ্যাসের তাপমাত্রা কেলভিন স্কেলে দ্বিগুণ করা হলে, তার অণুগুলোর r.m.s বেগ কত গুণ ?",
          "options": [
            "$4$",
            "$2$",
            "$1.41$",
            "$0.5$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "জানি, $C = \\sqrt{\\frac{3RT}{M}}$ এখন, $\\frac{C_1}{C_2} = \\sqrt{\\frac{3RT_1}{M}} \\times \\sqrt{\\frac{M}{3RT_2}}$ $\\Rightarrow C_1 = \\sqrt{\\frac{T_1}{2T_1}} \\times C_2$ $\\Rightarrow C_2 = \\sqrt{2} C_1$ $\\therefore C_2 = 1.41 C_1$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q14",
          "sourceTag": "DU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "$n$ সংখ্যক গ্যাসের অণুর প্রত্যেকটির দ্রুতি $2 \\mathrm{~ms}^{-1}$ । অণুগুলোর r. m. s দ্রুতি কত $\\mathrm{ms}^{-1}$ ?",
          "options": [
            "$\\frac{2}{n}$",
            "$\\frac{n}{2}$",
            "$\\frac{\\sqrt{2}}{\\mathrm{n}}$",
            "$2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "$$C_{\\mathrm{rms}}=\\sqrt{\\frac{\\mathrm{n} 2^{2}}{\\mathrm{n}}}=2$$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q15",
          "sourceTag": "RU C 18-19",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "স্থির চাপে কত তাপমাত্রায় কোন গ্যাস অণুর গড় বর্গ বেগের বর্গমূল, স্বাভাবিক চাপ ও তাপমাত্রার গড় বর্গ বেগের বর্গমূলের দ্বিগুন হবে?",
          "options": [
            "$1000\\text{K}$",
            "$1092\\text{K}$",
            "$2000\\text{K}$",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "$$\\begin{array}{l}\\frac{C^{\\prime}}{C}=\\sqrt{\\frac{T^{\\prime}}{T}} \\\\ \\Rightarrow \\frac{T^{\\prime}}{T}=2^{2} \\\\ \\Rightarrow T^{\\prime}=4 \\times 273 \\\\ \\therefore T^{\\prime}=1092 \\mathrm{~K}\\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q16",
          "sourceTag": "RU H 14-15",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "কোন গ্যাসের সম্ভাব্যতম বেগ হল-",
          "options": [
            "$\\sqrt{ \\frac{8 R T}{M}}$",
            "$\\sqrt{ \\frac{2 R T}{M}}$",
            "$\\sqrt{ \\frac{3 R T}{M}}$",
            "$\\sqrt{ \\frac{5 R T}{M}}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "গ্যাসের অণুগুলোর গতির ওপর ভিত্তি করে তিন ধরনের বেগ আমরা সাধারণত হিসাব করি। এর মধ্যে সম্ভাব্যতম বেগ (Most Probable Velocity) বলতে সেই বেগকে বোঝায়, যা ওই গ্যাসের অধিকাংশ অণু ধারণ করে। গাণিতিকভাবে এর সূত্রটি হলো: $C_{mp} = \\sqrt{\\frac{2RT}{M}}$ $R$ = সার্বজনীন গ্যাস ধ্রুবক। $T$ = পরম তাপমাত্রা। $M$ = গ্যাসের আণবিক ভর। $\\sqrt{\\frac{2RT}{M}}$ সহজে মনে রাখার জন্য আপনি বেগের ক্রমানুসার মনে রাখতে পারেন (RMS > Average > Most Probable):",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q17",
          "sourceTag": "JU A 14-15 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "একই তাপমাত্রায় $H_2$ ও $O_2$ গ্যাসের $r.m.s$ বেগের অনুপাত হচ্ছে-",
          "options": [
            "$1:8$",
            "$4:1$",
            "$1:4$",
            "$8:1$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "গ্যাসের মূল গড় বর্গ বেগ (r.m.s. velocity) এর সূত্র হলো: $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$ যেখানে $R$ হলো সার্বজনীন গ্যাস ধ্রুবক, $T$ হলো পরম তাপমাত্রা, এবং $M$ হলো গ্যাসের মোলার ভর। একই তাপমাত্রায় ($T$) হাইড্রোজেন ($\\text{H}_2$) ও অক্সিজেন ($\\text{O}2$) গ্যাসের r.m.s বেগের অনুপাত হবে: $\\frac{v{\\text{rms}}(\\text{H}2)}{v{\\text{rms}}(\\text{O}2)} = \\frac{\\sqrt{\\frac{3RT}{M{\\text{H}2}}}}{\\sqrt{\\frac{3RT}{M{\\text{O}2}}}} = \\sqrt{\\frac{M{\\text{O}2}}{M{\\text{H}2}}}$ হাইড্রোজেনের মোলার ভর $M{\\text{H}2} \\approx 2 \\text{ g/mol}$ এবং অক্সিজেনের মোলার ভর $M{\\text{O}2} \\approx 32 \\text{ g/mol}$. $\\frac{v{\\text{rms}}(\\text{H}2)}{v{\\text{rms}}(\\text{O}_2)} = \\sqrt{\\frac{32}{2}} = \\sqrt{16} = 4$ সুতরাং, অনুপাতটি হলো $4 : 1$. একই তাপমাত্রায় $\\text{H}_2$ ও $\\text{O}_2$ গ্যাসের r.m.s বেগের অনুপাত হচ্ছে $4 : 1$.",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q18",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "সর্বাধিক সংখ্যক অণুর বেগকে কী বলে?",
          "options": [
            "গড় বেগ",
            "মূল গড় বর্গবেগ",
            "সর্বাধিক সম্ভাব্য বেগ",
            "গড় বর্গবেগ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "সম্ভাব্যতম বেগ : গ্যাসের গতিতত্ত্ব মতে, অনবরত সংঘর্ষে রত গ্যাস অণুগুলোর বেগ সব সময় পরিবর্তিত হয়। গ্যাস অণুগুলোর মধ্যে নিম্নবেগ থেকে উচ্চ বেগের-সব ধরনের বেগ যুক্ত অণুসমূহ থাকে। বিজ্ঞানী ম্যাক্সওয়েল তাঁর ‘সম্ভাবনা-তত্ত্বের’ (theory of probability) ভিত্তিতে গাণিতিক উপায়ে প্রমাণ করেন যে, কোনো গ্যাসের অধিকাংশ অণু এদের মধ্যে আন্তঃসংঘর্ষের কারণে কোনো একটি নির্দিষ্ট মুহূর্তে একটি বিশেষ বেগ লাভ করে থাকে। বিশেষ মুহূর্তের এ অধিকাংশ অণুর বিশেষ বেগকে সম্ভাব্যতম বেগ বলা হয়। সম্ভাব্যতম বেগকে $\\alpha$ (আল্ফা) দ্বারা প্রকাশ করা হয়।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q19",
          "sourceTag": "RU F 15-16",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "গ্যাস অণুর গড় বর্গবেগ গ্যাসের পরম তাপমাত্রার-",
          "options": [
            "ব্যস্তানুপাতিক",
            "বর্গমূলের সমানুপাতিক",
            "বর্গের সমানুপাতিক",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "$C_{\\text{rms}} = \\sqrt{\\frac{3 R T}{M}}$ $\\therefore C_{\\text{rms}} \\propto \\sqrt{T}$",
            "steps": [
              "(শুদ্ধি নোট: প্রশ্নে 'গড় বর্গবেগ' ($c^2$) লেখা হলেও প্রদত্ত উত্তর ও ব্যাখ্যায় 'মূল গড় বর্গবেগ' ($c_{\\text{rms}} \\propto \\sqrt{T}$) ধরা হয়েছে; প্রকৃতপক্ষে গড় বর্গবেগ পরম তাপমাত্রার সরাসরি সমানুপাতিক ($c^2 \\propto T$) এবং মূল গড় বর্গবেগ বর্গমূলের সমানুপাতিক ($c_{\\text{rms}} \\propto \\sqrt{T}$)।)"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q20",
          "sourceTag": "JU A 10-11 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        },
        {
          "typeId": 11007,
          "prompt": "এক মোল হাইড্রোজেন এবং এক মোল অক্সিজেনের ভর যথাক্রমে $2\\text{g}$ ও $32\\text{g}$ হলে কোন এক নির্দিষ্ট তাপমাত্রায় অনুপাত হাইড্রোজেন অণুর মূল গড় বর্গ বেগ / অক্সিজেন অণুর মূল গড় বর্গ বেগ এর মান কত হবে ?",
          "options": [
            "$1/8$",
            "$1/4$",
            "$4$",
            "$8$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ",
            "whyThisValue": "$$\\frac{c_{\\text{rms}}(\\mathrm{H}2)}{c{\\text{rms}}(\\mathrm{O}2)} = \\sqrt{\\frac{M{\\mathrm{O}2}}{M{\\mathrm{H}_2}}} = \\sqrt{\\frac{32}{2}} = 4$$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t7:q21",
          "sourceTag": "DU A 04-05",
          "formulaIndex": 0,
          "formulaLabel": "গড়বেগ, গড়বর্গ বেগ, মূল গড়বর্গ বেগ ও সর্বাধিক সম্ভাব্য বেগ"
        }
      ]
    },
    {
      "typeNumber": 8,
      "typeKey": "ch10-ideal-gas:t8",
      "title": "গড় মুক্তপথ সংক্রান্ত",
      "questions": [
        {
          "typeId": 11008,
          "prompt": "গ্যাসের অণুর গড় মুক্তপথ তার ঘনত্বের ....... ।",
          "options": [
            "বর্গের সমানুপাতিক",
            "সমানুপাতিক",
            "ব্যস্তানুপাতিক",
            "বর্গ মূলের ব্যস্তানুপাতিক"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গড় মুক্তপথ সংক্রান্ত",
            "whyThisValue": "সঠিক উত্তর: ব্যস্তানুপাতিক",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t8:q1",
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "formulaIndex": 0,
          "formulaLabel": "গড় মুক্তপথ সংক্রান্ত"
        },
        {
          "typeId": 11008,
          "prompt": "গ্যাসের অণুর গড় মুক্তপথ $(\\lambda)$ ও ঘনত্ব $(\\rho)$ এর মধ্যে সম্পর্ক-",
          "options": [
            "$\\lambda \\propto \\rho$",
            "$\\lambda \\propto 1/(\\rho)$",
            "$\\lambda \\propto \\frac{1}{\\rho^{2}}$",
            "$\\lambda \\propto \\rho^{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গড় মুক্তপথ সংক্রান্ত",
            "whyThisValue": "• ক্লসিয়াসের সমীকরণ, $\\lambda = \\frac{1}{\\pi a^2 n}$ • ম্যাক্সওয়েলের সমীকরণ, $\\lambda = \\frac{1}{\\sqrt{2}\\pi a^2 n}$ • বোল্টজম্যানের সমীকরণ, $\\lambda = \\frac{3}{4\\pi a^2 n}$ • এর মধ্যে ম্যাক্সওয়েলের সূত্রটি সাধারণত গড় মুক্ত পথের রাশিমালা নির্ণয়ে ব্যবহার করা হয়। আণবিক বেগ বন্টন সূত্র অবলম্বনে এ রাশিমালা নির্ণয় করেন। • $\\lambda \\propto \\frac{T}{na^2 \\rho P} \\implies \\lambda \\propto \\frac{1}{\\rho}$ ফলে গ্যাসের ঘনত্ব বৃদ্ধি পেলে গ্যাস অণুগুলোর গড়মুক্ত পথ কমবে।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t8:q2",
          "sourceTag": "GST A 22-23",
          "formulaIndex": 0,
          "formulaLabel": "গড় মুক্তপথ সংক্রান্ত"
        },
        {
          "typeId": 11008,
          "prompt": "গড় মুক্ত পথ গ্যাসের ঘনত্ব এর –",
          "options": [
            "সমানুপাতিক",
            "বর্গের ব্যস্তানুপাতিক",
            "বর্গের সমানুপাতিক",
            "ব্যস্তানুপাতিক"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গড় মুক্তপথ সংক্রান্ত",
            "whyThisValue": "সঠিক উত্তর: ব্যস্তানুপাতিক",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t8:q3",
          "sourceTag": "JnU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "গড় মুক্তপথ সংক্রান্ত"
        }
      ]
    },
    {
      "typeNumber": 9,
      "typeKey": "ch10-ideal-gas:t9",
      "title": "স্বাধীনতার মাত্রা",
      "questions": [
        {
          "typeId": 11009,
          "prompt": "ত্রিপারমানবিক গ্যাসের স্থির চাপ ও স্থির আয়তনে মোলার আপেক্ষিক তাপের অনুপাত কত?",
          "options": [
            "$1.33$",
            "$1.40$",
            "$1.21$",
            "$1.67$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্বাধীনতার মাত্রা",
            "whyThisValue": "সঠিক উত্তর: $1.33$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t9:q1",
          "sourceTag": "CU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "স্বাধীনতার মাত্রা"
        },
        {
          "typeId": 11009,
          "prompt": "একটি বদ্ধ পাত্রে গ্যাসের অণুর সঙ্গে দেয়ালের সংঘর্ষ $2$ গুণ বেড়ে গেল। তাপমাত্রা অপরিবর্তিত থাকলে চাপ কত হবে?",
          "options": [
            "একই থাকবে",
            "অর্ধেক হবে",
            "দ্বিগুণ হবে",
            "চারগুণ হবে"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্বাধীনতার মাত্রা",
            "whyThisValue": "সঠিক উত্তর: দ্বিগুণ হবে",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t9:q2",
          "sourceTag": "KhU Unit-A 2025-26",
          "formulaIndex": 0,
          "formulaLabel": "স্বাধীনতার মাত্রা"
        },
        {
          "typeId": 11009,
          "prompt": "একটি দ্বিপারমাণবিক গ্যাসের জন্য স্বাধীনতার মাত্রা......।",
          "options": [
            "$3$",
            "$8$",
            "$4$",
            "$5$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্বাধীনতার মাত্রা",
            "whyThisValue": "• এক পারমাণবিক গ্যাসের জন্য স্বাধীনতার মাত্রা 3 । • দ্বিপারমাণবিক গ্যাসের জন্য স্বাধীনতার মাত্রা 5।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t9:q3",
          "sourceTag": "CU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "স্বাধীনতার মাত্রা"
        },
        {
          "typeId": 11009,
          "prompt": "একটি কণার স্বাধীনতার মাত্রার সংখ্যা $5$ হলে শক্তির সমবিভাজন নীতি অনুযায়ী কণাটির মোট শক্তি কত?",
          "options": [
            "$KT/2$",
            "$KT$",
            "$3KT/2$",
            "$5KT/2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্বাধীনতার মাত্রা",
            "whyThisValue": "আমরা জানি, $E = \\frac{f}{2} KT$ এখানে, স্বাধীনতার মাত্রা, $f = 5$ $\\therefore E = \\frac{5}{2} KT$ Answer",
            "steps": [
              "ব্যাখ্যার ছবি: চিত্র"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t9:q4",
          "sourceTag": "DAT 21-22, DU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "স্বাধীনতার মাত্রা"
        },
        {
          "typeId": 11009,
          "prompt": "মুক্ত হাইড্রোজেনের স্বাধীনতার মাত্রা কত?",
          "options": [
            "$5$",
            "$3$",
            "$0$",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্বাধীনতার মাত্রা",
            "whyThisValue": "মুক্ত হাইড্রোজেন বলতে বাতাসে বিদ্যমান $H_2$ কে বুঝায় যা দ্বিপারমাণবিক গ্যাস তাই এর স্বাধীনতার মাত্রা 5। আরও জেনে রাখি, এক পারমানবিক গ্যাসের স্বাধীনতার মাত্রা 3 বহু পারমানবিক গ্যাসের স্বাধীনতার মাত্রা 6।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t9:q5",
          "sourceTag": "JU A 21-22 SET M",
          "formulaIndex": 0,
          "formulaLabel": "স্বাধীনতার মাত্রা"
        }
      ]
    },
    {
      "typeNumber": 10,
      "typeKey": "ch10-ideal-gas:t10",
      "title": "সম্পৃক্ত ও অসম্পৃক্ত বাষ্পচাপ",
      "questions": [
        {
          "typeId": 11010,
          "prompt": "অসম্পৃক্ত বাষ্পের ক্ষেত্রে কোনটি সঠিক নয়?",
          "options": [
            "অসম্পৃক্ত বাষ্প বয়েলের সূত্র মানে",
            "অসম্পৃক্ত বাষ্প আবদ্ধ স্থানে তৈরি হয়",
            "তাপমাত্রা বৃদ্ধি করে অসম্পৃক্ত বাষ্পকে সম্পৃক্ত বাষ্পে পরিণত করা যায়",
            "অসম্পৃক্ত বাষ্প চার্লসের সূত্র মেনে চলে"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সম্পৃক্ত ও অসম্পৃক্ত বাষ্পচাপ",
            "whyThisValue": "সঠিক উত্তর: (গ) প্রশ্নে জানতে চাওয়া হয়েছে কোন উক্তিটি সঠিক নয়। (ক) অসম্পৃক্ত বাষ্প প্রায় আদর্শ গ্যাসের মতো আচরণ করে, তাই এটি বয়েলের সূত্র মেনে চলে। উক্তিটি সঠিক। (খ) বদ্ধ পাত্রে তরল থেকে বাষ্প সৃষ্টি হওয়ার সময় সম্পৃক্ত হওয়ার আগ পর্যন্ত বাষ্প অসম্পৃক্ত থাকে; মুক্ত স্থানেও অসম্পৃক্ত বাষ্প থাকতে পারে। সুতরাং আবদ্ধ স্থানে অসম্পৃক্ত বাষ্প তৈরি হতে পারে—উক্তিটি সঠিক। (সম্পৃক্ত বাষ্প কেবল আবদ্ধ স্থানেই সৃষ্টি হয়।) (গ) তাপমাত্রা বৃদ্ধি করলে সম্পৃক্ত বাষ্পচাপ বেড়ে যায়, ফলে বাষ্প আরও অসম্পৃক্ত হয়। অসম্পৃক্ত বাষ্পকে সম্পৃক্ত করতে হলে তাপমাত্রা কমাতে হয় অথবা চাপ বাড়িয়ে (আয়তন কমিয়ে) দিতে হয়। তাই এ উক্তিটি সঠিক নয়। (ঘ) অসম্পৃক্ত বাষ্প চার্লসের সূত্রও মেনে চলে। উক্তিটি সঠিক। অতএব সঠিক উত্তর (গ)।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t10:q1",
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "formulaIndex": 0,
          "formulaLabel": "সম্পৃক্ত ও অসম্পৃক্ত বাষ্পচাপ"
        },
        {
          "typeId": 11010,
          "prompt": "$0^\\circ\\text{C}$ তাপমাত্রায় পানিকে বাষ্পীভূত করা যেতে পারে, যদি পারিপার্শ্বিক চাপ হয় --",
          "options": [
            "$760\\text{ mm of Hg}$",
            "$76\\text{ mm of Hg}$",
            "$40\\text{ mm of Hg}$",
            "$4\\text{ mm of Hg}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সম্পৃক্ত ও অসম্পৃক্ত বাষ্পচাপ",
            "whyThisValue": "০° সে পানিকে বাষ্পীভূত করতে হলে পারিপার্শ্বিক চাপ হতে হবে ৪.৬ বা ৪ mm of hg অন্যথায় পানিকে বাষ্পীভূত করা সম্ভব নয়।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t10:q2",
          "sourceTag": "JUST A 15-16, JU A 24-25 SET-10",
          "formulaIndex": 0,
          "formulaLabel": "সম্পৃক্ত ও অসম্পৃক্ত বাষ্পচাপ"
        }
      ]
    },
    {
      "typeNumber": 11,
      "typeKey": "ch10-ideal-gas:t11",
      "title": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার",
      "questions": [
        {
          "typeId": 11011,
          "prompt": "সিক্ত ও শুষ্ক বাল্ব আর্দ্রতামাপক যন্ত্রের দুই থার্মোমিটারের তাপমাত্রার পার্থক্য হঠাৎ বেড়ে গেলে বুঝা যায় ঐ স্থানে —",
          "options": [
            "i, iii",
            "ii, iii",
            "i",
            "i, ii, iii"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার",
            "whyThisValue": "সঠিক উত্তর: ii, iii",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t11:q1",
          "sourceTag": "RU C 25-26 (Shift-1)",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার"
        },
        {
          "typeId": 11011,
          "prompt": "শুষ্ক ও সিক্ত বাল্ব আর্দ্রতামাপক যন্ত্রে থার্মোমিটার দুটির তাপমাত্রা পার্থক্য হঠাৎ কমে গেলে কোনটি বোঝায়?",
          "options": [
            "বাতাস শুষ্ক",
            "বৃষ্টি হতে পারে",
            "ঝড় হতে পারে",
            "বাতাস আর্দ্র"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার",
            "whyThisValue": "সঠিক উত্তর: ঝড় হতে পারে",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t11:q2",
          "sourceTag": "BUP 25-26 (FST)",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার"
        },
        {
          "typeId": 11011,
          "prompt": "বায়ুর জলীয় বাষ্পের পরিমাণ মাপার জন্য কোন যন্ত্র ব্যবহৃত হয়?",
          "options": [
            "ব্যারোমিটার",
            "হাইগ্রোমিটার",
            "ভোল্টমিটার",
            "থার্মোমিটার"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার",
            "whyThisValue": "সঠিক উত্তর: হাইগ্রোমিটার",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t11:q3",
          "sourceTag": "Jnu A 24-25(Shift-2)",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার"
        },
        {
          "typeId": 11011,
          "prompt": "বায়ুর আপেক্ষিক আর্দ্রতা হ্রাস পেলে বাষ্পায়নের কিরূপ পরিবর্তন হবে?",
          "options": [
            "দ্রুত",
            "অতি ধীরে",
            "ধীরে",
            "অপরিবর্তিত"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার",
            "whyThisValue": "বায়ুর আপেক্ষিক আর্দ্রতা কম হলে বাষ্পায়ন দ্রুত হবে।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t11:q4",
          "sourceTag": "BUP FST 21-22",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার"
        },
        {
          "typeId": 11011,
          "prompt": "কোন স্থানের বায়ুর প্রতি একক আয়তনে উপস্থিত জলীয় বাষ্পের ভরকে ঐ স্থানের—",
          "options": [
            "আর্দ্রতা",
            "শিশিরাঙ্ক",
            "পরম আর্দ্রতা",
            "আপেক্ষিক আর্দ্রতা"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার",
            "whyThisValue": "কোনো স্থানের একক আয়তনের বায়ুতে যে পরিমাণ জলীয় বাষ্প থাকে তাকে ঐ বায়ুর পরম আর্দ্রতা বলা হয়। সাধারণত এক ঘন মিটার আয়তনের বায়ুতে যে পরিমাণ জলীয় বাষ্প থাকে তা বায়ুর পরম আর্দ্রতা নির্দেশ করে। \"বায়ুর পরম আর্দ্রতা $10^{-2}\\text{ kgm}^{-3}$\" এটি দ্বারা বুঝা যায় যে এক ঘনমিটার আয়তনের বায়ুতে $10^{-2}\\text{ kg}$ জলীয় বাষ্প বিদ্যমান আছে।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t11:q5",
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার"
        },
        {
          "typeId": 11011,
          "prompt": "$27^\\circ\\text{C}$ তাপমাত্রায় বায়ুর আপেক্ষিক আর্দ্রতা $70\\%$ এবং শিশিরাঙ্কে সম্পৃক্ত জলীয়বাষ্প চাপ $14 \\times 10^{-3}\\text{mHg}$ হলে ঐ তাপমাত্রায় সম্পৃক্ত জলীয়বাষ্পচাপ কত?",
          "options": [
            "$12 \\times 10^{-3}$",
            "$16 \\times 10^{-3}$",
            "$20 \\times 10^{-3}$",
            "$22 \\times 10^{-3}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার",
            "whyThisValue": "$R_f = \\frac{f}{F}$ $70\\% = \\frac{14 \\times 10^{-3} \\text{mHg}}{F}$ $\\Rightarrow F = \\frac{14 \\times 10^{-3} \\times 100}{70} = 20 \\times 10^{-3} \\text{mHg}$",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t11:q6",
          "sourceTag": "GST A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার"
        },
        {
          "typeId": 11011,
          "prompt": "কোন স্থানের একক আয়তনের বায়ুতে উপস্থিত জলীয় বাষ্পের ভরকে কি বলা হয়?",
          "options": [
            "আপেক্ষিক আর্দ্রতা",
            "শিশিরাংক",
            "পরম আর্দ্রতা",
            "সান্দ্রতা"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার",
            "whyThisValue": "পরম আর্দ্রতা : কোনো সময় কোনো স্থানের একক আয়তনের বায়ুতে উপস্থিত জলীয় বাষ্পের ভরকে ঐ স্থানের পরম আর্দ্রতা বলে। একক : SI একক হলো $\\text{kg m}^{-3}$ এবং CGS একক হলো $\\text{gm cm}^{-3}$ । তাৎপর্য : কোনো স্থানের পরম আর্দ্রতা $10^{-2} \\text{ kg/m}^{3}$ বলতে বুঝায় এক ঘনমিটার আয়তনের বায়ুতে $10^{-2} \\text{ kg}$ জলীয় বাষ্প আছে।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t11:q7",
          "sourceTag": "RU C 21-22 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার"
        },
        {
          "typeId": 11011,
          "prompt": "কোনটি মিথ্যা?",
          "options": [
            "আর্দ্রতামাপক যন্ত্রে দুই থার্মোমিটারের পাঠের পার্থক্য হ্রাস পেলে ঝড় হতে পারে",
            "পর্বতের চূড়ায় বায়ুর চাপ বেশি, পানির স্ফুটনাঙ্ক বেশি, তাই রান্না করা সহজ",
            "বর্ষার দিন অপেক্ষা শীতকালে ভেজা কাপড় তাড়াতাড়ি শুকায় না",
            "বায়ুর পরম আর্দ্রতা $10^{-2}\\text{kgm}^{-3}$ দ্বারা বুঝা যায় যে, এক ঘনমিটার আয়তনের বায়ুতে $10\\text{ g}$ জলীয় বাষ্প বিদ্যমান"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার",
            "whyThisValue": "পর্বতের চূড়ায় বায়ুমণ্ডলীয় চাপ কম থাকে। চাপের সাথে স্ফুটনাঙ্কের সরাসরি সম্পর্ক আছে (চাপ কমলে স্ফুটনাঙ্ক কমে)। তাই পাহাড়ে পানি $100^\\circ\\text{C}$ এর অনেক আগেই ফুটে যায়। পর্যাপ্ত তাপ না পাওয়ায় সেখানে রান্না করা অনেক কঠিন এবং সময়সাপেক্ষ।",
            "steps": [
              "(শুদ্ধি নোট: এই প্রশ্নে অপশন খ ও অপশন গ উভয় বিবৃতিই অসত্য—বর্ষার তুলনায় শীতকালে বায়ুর আপেক্ষিক আর্দ্রতা কম থাকায় ভেজা কাপড় তাড়াতাড়ি শুকায় (তাই গ-তে 'তাড়াতাড়ি শুকায় না' বলাটিও মিথ্যা); তবে ভর্তি পরীক্ষার উত্তরপত্র ও Chorcha-য় অপশন খ-কে সঠিক উত্তর হিসেবে চিহ্নিত করা হয়েছে।)",
              "ব্যাখ্যার ছবি: চিত্র"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t11:q8",
          "sourceTag": "RU C 20-21 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার"
        },
        {
          "typeId": 11011,
          "prompt": "সম্পৃক্ত বাষ্প কোন সূত্র মেনে চলে?",
          "options": [
            "বয়েল এর সূত্র",
            "চার্লস এর সূত্র",
            "উভয়টি",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার",
            "whyThisValue": "সম্পৃক্ত বাষ্পচাপ বয়েল এবং চালর্সের সূত্রের অনুসারে কাজ করে না, কিন্তু অসম্পৃক্ত বাষ্পচাপ তা মেনে চলে।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t11:q9",
          "sourceTag": "JU A 21-22 SET F",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার"
        },
        {
          "typeId": 11011,
          "prompt": "শুষ্ক ও সিক্ত হাইগ্রোমিটার বাল্বের মধ্যে তাপমাত্রার পার্থক্য অধিক নির্দেশ করলে-",
          "options": [
            "উচ্চ আপেক্ষিক আর্দ্রতা",
            "নিম্ন আপেক্ষিক আর্দ্রতা",
            "উচ্চ শিশিরাঙ্ক",
            "নিম্ন শিশিরাঙ্ক"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার",
            "whyThisValue": "শুষ্ক ও সিক্ত হাইগ্রোমিটার বাল্বের মধ্যে তাপমাত্রার পার্থক্য অধিক নির্দেশ করলে আবহাওয়া শুষ্ক হয় অর্থাৎ আপেক্ষিক আর্দ্রতা নিম্ন হয়।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t11:q10",
          "sourceTag": "JU A 19-20 SET P",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার"
        },
        {
          "typeId": 11011,
          "prompt": "কোনটির উপর বাষ্পায়ন নির্ভর করে না?",
          "options": [
            "তরলের প্রকৃতি",
            "বায়ুর তাপমাত্রা",
            "তরলের তাপমাত্রা",
            "বায়ুর আর্দ্রতা"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার",
            "whyThisValue": "সঠিক উত্তর: (খ) বায়ুর তাপমাত্রা তরলের মুক্ত তল থেকে যেকোনো তাপমাত্রায় ধীরে ধীরে তরলের বাষ্পে পরিণত হওয়াকে বাষ্পায়ন বলে। পাঠ্যপুস্তক অনুসারে বাষ্পায়নের হার নিম্নলিখিত বিষয়গুলোর উপর নির্ভর করে: ১. তরলের প্রকৃতি: উদ্বায়ী তরল (যেমন ইথার, স্পিরিট) দ্রুত বাষ্পীভূত হয়। ২. তরলের তাপমাত্রা: তাপমাত্রা বাড়লে বাষ্পায়ন দ্রুত হয়। ৩. বায়ুর আর্দ্রতা বা শুষ্কতা: বায়ু শুষ্ক হলে বাষ্পায়ন দ্রুত হয়, আর্দ্র হলে ধীর হয়। ৪. তরলের উপরিতলের ক্ষেত্রফল: ক্ষেত্রফল বেশি হলে বাষ্পায়ন দ্রুত হয়। ৫. তরলের উপর বায়ুপ্রবাহ: বায়ুপ্রবাহ বেশি হলে বাষ্পায়ন দ্রুত হয়। ৬. তরলের উপরিতলে চাপ: চাপ কম হলে বাষ্পায়ন দ্রুত হয়। বিকল্পগুলোর মধ্যে তরলের প্রকৃতি, তরলের তাপমাত্রা ও বায়ুর আর্দ্রতা এই তালিকায় আছে, কিন্তু বায়ুর তাপমাত্রা বাষ্পায়নের নির্ধারক হিসেবে উল্লিখিত নয়। তাই সঠিক উত্তর (খ)।",
            "steps": [
              "(শুদ্ধি নোট: বাস্তব পদার্থবিজ্ঞানে বায়ুর তাপমাত্রা বাড়লে জলীয় বাষ্প ধারণক্ষমতা বৃদ্ধি পায় ও বাষ্পায়নের হার প্রভাবিত হয়; তবে প্রচলিত HSC পাঠ্যপুস্তকের নির্দিষ্ট তালিকায় 'তরলের তাপমাত্রা' উল্লেখ থাকায় এবং 'বায়ুর তাপমাত্রা' আলাদাভাবে উল্লেখ না থাকায় ভর্তি পরীক্ষায় (খ) উত্তর হিসেবে গৃহীত হয়েছে।)"
            ]
          },
          "signature": "fullmd:ch10-ideal-gas:t11:q11",
          "sourceTag": "ISCM 24, MAT 03/04, JU A 18-19 SET A",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার"
        },
        {
          "typeId": 11011,
          "prompt": "শুষ্ক ও সিক্ত বাল্বের মধ্যে তাপমাত্রার অধিক পার্থক্য নির্দেশ করে-",
          "options": [
            "উচ্চ আপেক্ষিক আর্দ্রতা",
            "নিম্ন আপেক্ষিক আর্দ্রতা",
            "উচ্চ শিশিরাংক",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার",
            "whyThisValue": "শুষ্ক ও আর্দ্র বাল্ব হাইগ্রোমিটারের সাহায্যে আবহাওয়ার পূর্বাভাস : শুষ্ক ও আর্দ্র বাল্ব থার্মোমিটার দুটির পাঠের পার্থক্য হতে আবহাওয়া সম্পর্কে নিম্নরূপ পূর্বাভাস দেওয়া সম্ভব : ১. থার্মোমিটার দুটির পাঠের পার্থক্য বেশি হলে বুঝতে হবে বায়ুতে জলীয় বাষ্পের পরিমাণ কম, অর্থাৎ আবহাওয়া শুষ্ক থাকবে। ২. থার্মোমিটার দুটির পাঠের পার্থক্য কম হলে বুঝতে হবে বায়ুতে জলীয় বাষ্পের পরিমাণ বেশি অর্থাৎ আবহাওয়া আর্দ্র থাকবে। ৩. থার্মোমিটার দুটির পাঠের পার্থক্য ধীরে ধীরে কমতে থাকলে বুঝতে হবে জলীয় বাষ্পের পরিমাণ ধীরে ধীরে বাড়ছে এবং বৃষ্টি হওয়ার সম্ভাবনা রয়েছে। ৪. থার্মোমিটার দুটির পাঠের পার্থক্য হঠাৎ কমতে থাকলে বুঝতে হবে জলীয় বাষ্পের পরিমাণ হঠাৎ বেড়ে গেছে এবং ঝড়-বৃষ্টির সম্ভাবনা রয়েছে। ৫. থার্মোমিটার দুটির পাঠের পার্থক্য না থাকলে বুঝতে হবে বাতাস জলীয় বাষ্প দ্বারা সম্পৃক্ত আছে।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t11:q12",
          "sourceTag": "RU H 15-16",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার"
        },
        {
          "typeId": 11011,
          "prompt": "কোন ব্যাক্তি পর্বতের চূড়ায় পানি ফুটাতে চাইলে পানির পাত্রকে যে তাপমাত্রায় উত্তপ্ত করতে হবে তা-",
          "options": [
            "higher than $100^\\circ\\text{C}$",
            "lower than $100^\\circ\\text{C}$",
            "to $100^\\circ\\text{C}$",
            "cannot be determined"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার",
            "whyThisValue": "পর্বতের চূড়ায় পানি ফোটাতে যে তাপমাত্রায় উত্তপ্ত করতে হবে তা সমুদ্রপৃষ্ঠের তুলনায় কম। কারণ, উচ্চতা বৃদ্ধির সাথে সাথে বায়ুমণ্ডলীয় চাপ কমে যায়। বায়ুমণ্ডলীয় চাপ কমে গেলে, পানির স্ফুটনাঙ্কও কমে যায়। ফলে, পর্বতের চূড়ায় পানি $100^\\circ\\text{C}$ এর চেয়ে কম তাপমাত্রায় ফোটে।",
            "steps": []
          },
          "signature": "fullmd:ch10-ideal-gas:t11:q13",
          "sourceTag": "DU A 09-10",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক আদ্রতা ওঁ শিশিরাংক , হাইগ্রোমিটার"
        }
      ]
    }
  ]
};
