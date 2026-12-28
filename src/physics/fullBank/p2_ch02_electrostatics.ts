import type { FullBankChapterData } from "./types";

export const FULL_BANK_P2_CH02_ELECTROSTATICS: FullBankChapterData = {
  "subject": "physics",
  "paper": 2,
  "chapterNumber": 2,
  "chapterId": "p2-ch02-electrostatics",
  "chapterNameBn": "স্থির তড়িৎ",
  "sourceKind": "full-md",
  "totalMcqCount": 148,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "p2-ch02-electrostatics:t1",
      "title": "চার্জ",
      "questions": [
        {
          "typeId": 20201,
          "prompt": "চার্জের কোয়ান্টাম নিয়মানুসারে নিচের কোন চার্জটি কোনও বস্তুতে থাকা সম্ভব? (ইলেকট্রনের $= 1.6 \\times 10^{-19}\\text{ C}$)",
          "options": [
            "$3 \\times 10^{-19}\\text{ C}$",
            "$3.2 \\times 10^{-19}\\text{ C}$",
            "$4.9 \\times 10^{-19}\\text{ C}$",
            "$6 \\times 10^{-19}\\text{ C}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চার্জ",
            "whyThisValue": "সঠিক উত্তর: (B) $3.2 \\times 10^{-19}\\text{ C}$ প্রদত্ত মানসমূহ: ইলেকট্রনের চার্জ, $e = 1.6 \\times 10^{-19}\\text{ C}$ সূত্র: আধানের কোয়ান্টায়ন নীতি অনুযায়ী, কোনো বস্তুর আধান $Q = ne$, যেখানে $n$ একটি পূর্ণসংখ্যা ($1, 2, 3, \\dots$)। সুতরাং, $n = \\frac{Q}{e}$। সমাধান: প্রতিটি বিকল্পের জন্য $n$ এর মান নির্ণয় করি: বিকল্প (A): $n = \\frac{3 \\times 10^{-19}}{1.6 \\times 10^{-19}} = 1.875$ যেহেতু $1.875$ পূর্ণসংখ্যা নয়, তাই এটি সম্ভব নয়। বিকল্প (B): $n = \\frac{3.2 \\times 10^{-19}}{1.6 \\times 10^{-19}} = 2$ যেহেতু $2$ একটি পূর্ণসংখ্যা, তাই এই চার্জটি বস্তুতে থাকা সম্ভব। বিকল্প (C): $n = \\frac{4.9 \\times 10^{-19}}{1.6 \\times 10^{-19}} = 3.0625$ যেহেতু $3.0625$ পূর্ণসংখ্যা নয়, তাই এটি সম্ভব নয়। বিকল্প (D): $n = \\frac{6 \\times 10^{-19}}{1.6 \\times 10^{-19}} = 3.75$ যেহেতু $3.75$ পূর্ণসংখ্যা নয়, তাই এটি সম্ভব নয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t1:q1",
          "sourceTag": "CU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "চার্জ"
        },
        {
          "typeId": 20201,
          "prompt": "সবচেয়ে বেশি চার্জ থাকে চার্জিত বস্তুর কোন অংশে?",
          "options": [
            "অবতল তলে",
            "উত্তল তলে",
            "কেন্দ্রে",
            "সমতল তলে"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চার্জ",
            "whyThisValue": "সবচেয়ে বেশি চার্জ থাকে চার্জিত বস্তুর উত্তল তলে বা বাহিরের প্রান্তে",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t1:q2",
          "sourceTag": "HC 24, প্রামাণিক স্যার, KhU A 19-20, ACPSC 26, MB 25",
          "formulaIndex": 0,
          "formulaLabel": "চার্জ"
        },
        {
          "typeId": 20201,
          "prompt": "কাচ থেকে রেশমে ইলেকট্রন চলে গেলে রেশমের আধান কোনটি হবে?",
          "options": [
            "ধনাত্মক",
            "ঋণাত্মক",
            "অঋণাত্মক",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চার্জ",
            "whyThisValue": "সঠিক উত্তর: (খ) ঋণাত্মক কাচ থেকে ইলেকট্রন রেশমে চলে গেলে রেশম ইলেকট্রন গ্রহণ করে। অতিরিক্ত ইলেকট্রনের কারণে রেশম ঋণাত্মক আধানযুক্ত হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t1:q3",
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "formulaIndex": 0,
          "formulaLabel": "চার্জ"
        },
        {
          "typeId": 20201,
          "prompt": "4 cm ব্যাসার্ধের একটি চার্জিত গোলকের চার্জের তল ঘনত্ব 2.5 একক। ঐ গোলকে সঞ্চিত চার্জের পরিমাণ কত একক?",
          "options": [
            "402.4",
            "502.6",
            "202.4",
            "125.6"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চার্জ",
            "whyThisValue": "গোলকের ব্যাসার্ধ, $r = 4 \\text{ cm}$ চার্জের তল ঘনত্ব, $\\sigma = 2.5$ একক সঞ্চিত চার্জের পরিমাণ, $Q=?$ আমরা জানি, কোনো গোলকের তল ঘনত্ব হলো তার প্রতি একক ক্ষেত্রফলের চার্জ। $\\sigma = \\frac{Q}{A}$ যেহেতু গোলকের পৃষ্ঠতলের ক্ষেত্রফল $A = 4\\pi r^2$, তাই সূত্রটি দাড়ায়: $Q = \\sigma \\times 4\\pi r^2$ মানগুলো বসিয়ে পাই: $Q = 2.5 \\times 4 \\times \\pi \\times (4)^2$ $Q = 2.5 \\times 4 \\times 3.1416 \\times 16$ $Q = 10 \\times 3.1416 \\times 16$ $Q = 502.656$ একক",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t1:q4",
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "formulaIndex": 0,
          "formulaLabel": "চার্জ"
        },
        {
          "typeId": 20201,
          "prompt": "কোনো ধাতব পরিবাহীর মধ্য দিয়ে 2.5amp তড়িৎ প্রবাহ চলছে। 1 মিনিট এর যেকোনো প্রস্থচ্ছেদের মধ্য দিয়ে কী পরিমাণ চার্জ স্থানান্তরিত হবে?",
          "options": [
            "24C",
            "0.04167C",
            "150C",
            "2.5C"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "চার্জ",
            "whyThisValue": "আমরা জানি, $I = \\frac{Q}{t} \\Rightarrow Q = I \\times t$ এখানে, $Q$ = প্রবাহিত চার্জ $I$ = তড়িৎ প্রবাহ $t$ = সময় এখন, $Q = I \\times t = (2.5 \\times 60)\\text{ C} = 150\\text{ C}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t1:q5",
          "sourceTag": "BUP FST 17-18",
          "formulaIndex": 0,
          "formulaLabel": "চার্জ"
        },
        {
          "typeId": 20201,
          "prompt": "1 কুলম্ব চার্জের জন্য কতগুলাে ইলেক্ট্রনের প্রয়ােজন হবে?",
          "options": [
            "$6.02 \\times 10^{23}$",
            "$1.6 \\times 10^{19}$",
            "$9.0 \\times 10^{16}$",
            "$6.25 \\times 10^{18}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "চার্জ",
            "whyThisValue": "$q=n e$. $\\begin{aligned} \\Rightarrow n=\\frac{q}{e} &= \\frac{1}{1.6 \\times 10^{-19}} \\\\ &= 6.25 \\times 10^{18} \\end{aligned}$ টি",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t1:q6",
          "sourceTag": "CU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "চার্জ"
        },
        {
          "typeId": 20201,
          "prompt": "নিচের কোনটি স্থির বিদ্যুতের ব্যবহারিক প্রয়োগ?",
          "options": [
            "এয়ার ফিল্টার",
            "কপিয়ার",
            "পেইন্ট স্প্রেয়ার",
            "উপরের সবগুলো"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "চার্জ",
            "whyThisValue": "স্থির বিদ্যুতের ব্যবহার: • ক্যাপাসিটর। • ফটোকপি মেশিন লেজার প্রিন্টার। • গাড়ির পেইন্টিং সামগ্রী/পেইন্ট স্প্রেয়ার। • বায়ু পরিশোধন/এয়ার ফিল্টার।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t1:q7",
          "sourceTag": "JU A 22-23 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "চার্জ"
        },
        {
          "typeId": 20201,
          "prompt": "যদি 5A তড়িৎ 3 ঘন্টা ধরে একটি বাতির মধ্য দিয়ে প্রবাহিত হয় তাহলে ঐ বাতির মধ্য দিয়ে প্রবাহিত চার্জের মান-",
          "options": [
            "$3.6\\times10^4C$",
            "$5.4\\times10^4C$",
            "$1.4\\times10^3C$",
            "$3.6\\times10^6C$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চার্জ",
            "whyThisValue": "$Q=It=5\\times3\\times60\\times60=5.4\\times10^4C$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t1:q8",
          "sourceTag": "DU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "চার্জ"
        },
        {
          "typeId": 20201,
          "prompt": "আধানের কোয়ান্টায়ন (Quantization of Charge) নীতি অনুসারে কোনো বস্তুতে নিচের কোন আধানটি থাকা সম্ভব?",
          "options": [
            "$9.4 \\times 10^{19}\\text{ C}$",
            "$3.2 \\times 10^{-19}\\text{ C}$",
            "$6.2 \\times 10^{-19}\\text{ C}$",
            "ক ও খ উভয়ই"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চার্জ",
            "whyThisValue": "একটি আধান কোনো বস্তুতে থাকা সম্ভব কি-না তা যাচাই করার জন্য আমাদের $n = \\frac{Q}{e}$ সূত্রটি ব্যবহার করে দেখতে হবে $n$ এর মান পূর্ণসংখ্যা আসে কি-না। অপশন (খ) এর জন্য: $n = \\frac{3.2 \\times 10^{-19} \\text{ C}}{1.6 \\times 10^{-19} \\text{ C}} = 2$ যেহেতু 2 একটি পূর্ণসংখ্যা, তাই এই আধানটি প্রকৃতিতে থাকা সম্ভব। অপশন (গ) এর জন্য: $n = \\frac{6.2 \\times 10^{-19} \\text{ C}}{1.6 \\times 10^{-19} \\text{ C}} \\approx 3.875$ যেহেতু এটি পূর্ণসংখ্যা নয়, তাই এই আধানটি থাকা সম্ভব নয়। ট্যাগে মুদ্রণত্রুটি JU A 18-10 SET D (সম্ভবত 18-19 হবে); অপশন (ক)-এর $9.4 \\times 10^{19}$ সম্ভবত $10^{-19}$-এর মুদ্রণত্রুটি, তবে $9.4/1.6 = 5.875$ পূর্ণসংখ্যা নয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t1:q9",
          "sourceTag": "JU A 18-10 SET D",
          "formulaIndex": 0,
          "formulaLabel": "চার্জ"
        },
        {
          "typeId": 20201,
          "prompt": "দুইটি গোলকের ব্যাসার্ধ যথাক্রমে 2 cm এবং 4 cm। এদেরকে যথাক্রমে 1000 কুলম্ব এবং 2000 কুলম্ব চার্জে চার্জিত করা হল। ক্ষুদ্র ও বৃহৎ গোলকের চার্জের তল ঘনত্বের অনুপাত কত?",
          "options": [
            "2:1",
            "1:2",
            "4:1",
            "1:4"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "চার্জ",
            "whyThisValue": "গোলকের পৃষ্ঠে চার্জের তল ঘনত্ব $\\sigma = \\frac{Q}{4\\pi r^2}$ ক্ষুদ্র গোলক: $r_1 = 2,\\text{cm}$, $Q_1 = 1000,\\text{C}$ ⇒ $\\sigma_1 = \\frac{1000}{4\\pi \\times 2^2}$ বৃহৎ গোলক: $r_2 = 4,\\text{cm}$, $Q_2 = 2000,\\text{C}$ ⇒ $\\sigma_2 = \\frac{2000}{4\\pi \\times 4^2}$ $\\frac{\\sigma_1}{\\sigma_2} = \\frac{Q_1}{Q_2} \\times \\frac{r_2^2}{r_1^2} = \\frac{1000}{2000} \\times \\frac{16}{4} = 2$ $\\therefore \\sigma_1 : \\sigma_2 = 2 : 1$ সঠিক উত্তর: (ক) 2:1",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t1:q10",
          "sourceTag": "JU A 14-15 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "চার্জ"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "p2-ch02-electrostatics:t2",
      "title": "কুলম্বের সূত্র",
      "questions": [
        {
          "typeId": 20202,
          "prompt": "বায়ু মাধ্যমে দুটি চার্জের মধ্যবর্তী বল $F$। এদেরকে 4 পরাবৈদ্যুতিক ধ্রুবক বিশিষ্ট মাধ্যমে স্থাপন করা হলে বল কত হবে?",
          "options": [
            "$F/16$",
            "$4F$",
            "$F/4$",
            "$F$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "বায়ু মাধ্যমে দুটি চার্জের মধ্যবর্তী বলের জন্য কুলম্বের সূত্র থেকে আমরা পাই: $F = \\frac{1}{4\\pi\\epsilon_0} \\frac{q_1 q_2}{r^2}$। এখানে, $q_1$ এবং $q_2$ হলো চার্জদ্বয়ের মান, $r$ হলো তাদের মধ্যবর্তী দূরত্ব, $\\epsilon_0$ হলো শূন্য মাধ্যমের প্রবেশ্যতা। যখন চার্জ দুটিকে $K$ পরাবৈদ্যুতিক ধ্রুবক বিশিষ্ট একটি মাধ্যমে স্থাপন করা হয়, তখন মধ্যবর্তী বল হয়: $F' = \\frac{1}{4\\pi\\epsilon} \\frac{q_1 q_2}{r^2}$। যেখানে, $\\epsilon$ হলো ওই মাধ্যমের প্রবেশ্যতা। আমরা জানি, $\\epsilon = K\\epsilon_0$। সুতরাং, $F' = \\frac{1}{4\\pi K\\epsilon_0} \\frac{q_1 q_2}{r^2}$। এই সমীকরণটিকে আমরা এভাবে লিখতে পারি: $F' = \\frac{1}{K} \\left(\\frac{1}{4\\pi\\epsilon_0} \\frac{q_1 q_2}{r^2}\\right)$। এখানে বন্ধনীর মধ্যে থাকা অংশটি হলো বায়ু মাধ্যমে বল $F$। অতএব, $F' = \\frac{F}{K}$। প্রশ্নে দেওয়া আছে যে, পরাবৈদ্যুতিক ধ্রুবক $K = 4$। সুতরাং, নতুন মাধ্যমে বল হবে: $F' = \\frac{F}{4}$। সুতরাং, সঠিক উত্তর হলো $F/4$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q1",
          "sourceTag": "GST A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "একটি বিচ্ছিন্ন পরিবাহী গোলকের উপর চার্জ (Q) প্রদান করা হলে, গোলকের ভেতরের যেকোনো বিন্দুতে বৈদ্যুতিক ক্ষেত্রের মান কত?",
          "options": [
            "$Q/4\\pi r^2$",
            "শূণ্য",
            "সর্বাধিক",
            "দূরত্বের সমানুপাতিক"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "একটি বিচ্ছিন্ন পরিবাহী গোলকের উপর চার্জ (Q) প্রদান করা হলে, সেই চার্জ গোলকের বাইরের পৃষ্ঠে ছড়িয়ে পড়ে। গোলকের অভ্যন্তরে কোন মুক্ত চার্জ থাকে না। গাউসের সূত্র অনুযায়ী, একটি বদ্ধ তলের মধ্যে যদি কোন চার্জ না থাকে, তাহলে সেই তলের মধ্যে দিয়ে অতিক্রান্ত মোট বৈদ্যুতিক ফ্লাক্স শূন্য হয়। যেহেতু পরিবাহী গোলকের অভ্যন্তরে কোন চার্জ থাকে না, তাই গোলকের ভেতরের যেকোনো বিন্দুতে বৈদ্যুতিক ক্ষেত্রের মান শূন্য হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q2",
          "sourceTag": "RU C 25-26 (Shift-1)",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "দুটি আধানের মধ্যবর্তী দূরত্ব অর্ধেক হলে, আধানদ্বয়ের মধ্যে ক্রিয়াশীল বল কি হয়?",
          "options": [
            "দ্বিগুণ হ্রাস পায়",
            "দ্বিগুণ হ্রাস পায়",
            "চারগুণ হ্রাস পায়",
            "চারগুণ বৃদ্ধি পায়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "$\\begin{array}{l}F_{1}=k \\frac{q_{1} q_{2}}{r^{2}} \\\\ F_{2}=k \\frac{q_{1} q_{2}}{\\left(\\frac{\\pi}{2}\\right)^{2}}=4 k \\frac{q_{1} q_{2}}{r^{2}}=4 F_{1}\\end{array}$ ব্যাখ্যায় OCR ত্রুটি: $\\left(\\frac{\\pi}{2}\\right)^2$-এর পরিবর্তে $\\left(\\frac{r}{2}\\right)^2$ হবে। অপশন (ক) ও (খ) হুবহু একই।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q3",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "দুইটি চার্জের মধ্যে বিকর্ষণ বল $400\\text{ N}$। চার্জ দুইটির মধ্যবর্তী দূরত্ব দ্বিগুণ করলে বল কত হবে?",
          "options": [
            "$20\\text{ N}$",
            "$200\\text{ N}$",
            "$100\\text{ N}$",
            "$10\\text{ N}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "প্রদত্ত মানসমূহ: প্রাথমিক বিকর্ষণ বল, $F_1 = 400\\text{ N}$ চার্জদ্বয়ের প্রাথমিক মধ্যবর্তী দূরত্ব, $r_1$ চার্জদ্বয়ের নতুন মধ্যবর্তী দূরত্ব, $r_2 = 2r_1$ নতুন বিকর্ষণ বল, $F_2 = ?$ সূত্র: কুলম্বের সূত্রানুযায়ী, দুইটি চার্জের মধ্যে বিকর্ষণ বল তাদের মধ্যবর্তী দূরত্বের বর্গের ব্যস্তানুপাতিক। $F \\propto \\frac{1}{r^2}$ সুতরাং, আমরা লিখতে পারি: $\\frac{F_1}{F_2} = \\frac{r_2^2}{r_1^2}$ সমাধান: মানগুলো সূত্রে বসিয়ে পাই: $\\frac{400}{F_2} = \\frac{(2r_1)^2}{r_1^2}$ $\\frac{400}{F_2} = \\frac{4r_1^2}{r_1^2}$ $\\frac{400}{F_2} = 4$ $F_2 = \\frac{400}{4}$ $F_2 = 100\\text{ N}$ সঠিক উত্তর: (C) $100\\text{ N}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q4",
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "দুটি সমান চার্জকে বায়ু থেকে একটি নিরোধক মাধ্যমে স্থাপন করলে তাদের মধ্যকার বৈদ্যুতিক বল",
          "options": [
            "হ্রাস পায়",
            "বৃদ্ধি পায়",
            "অপরিবর্তিত থাকে",
            "শূণ্য হয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "যখন দুটি সমান চার্জকে বায়ু থেকে একটি নিরোধক মাধ্যমে স্থাপন করা হয়, তখন তাদের মধ্যকার বৈদ্যুতিক বল হ্রাস পায়। এর কারণ হলো, নিরোধক মাধ্যমের পরাবৈদ্যুতিক ধ্রুবক (dielectric constant) বায়ুর চেয়ে বেশি হয়, যা চার্জগুলোর মধ্যে ক্রিয়াশীল বলকে কমিয়ে দেয়। কুলম্বের সূত্র অনুযায়ী, দুটি চার্জের মধ্যকার বৈদ্যুতিক বল মাধ্যমের পরাবৈদ্যুতিক ধ্রুবকের ব্যস্তানুপাতিক। অর্থাৎ, পরাবৈদ্যুতিক ধ্রুবক যত বেশি হবে, বল তত কম হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q5",
          "sourceTag": "RU C 25-26 (Shift-2)",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "একটি বর্গক্ষেত্রের দুটি বিপরীত শীর্ষে Q চার্জ স্থাপন করা হয়। অপর দুটি শীর্ষে q চার্জ স্থাপন করা হয়। চার্জের যে কোনোটির উপর যদি লব্ধি বৈদ্যুতিক বল শূন্য হয়, তাহলে $\\frac{Q}{q}$ এর মান কত?",
          "options": [
            "$-1$",
            "$1$",
            "$-\\frac{1}{\\sqrt{2}}$",
            "$-2\\sqrt{2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "$\\begin{aligned} & \\overrightarrow{\\mathrm{F}}{1}+\\overrightarrow{\\mathrm{F}}{2}+\\overrightarrow{\\mathrm{F}}{3}=0 \\Rightarrow \\overrightarrow{\\mathrm{~F}}{1}+\\overrightarrow{\\mathrm{F}}{2}=-\\overrightarrow{\\mathrm{F}}{3} \\Rightarrow\\left|\\overrightarrow{\\mathrm{~F}}{1}+\\overrightarrow{\\mathrm{F}}{2}\\right|=-\\left|\\overrightarrow{\\mathrm{F}}{3}\\right| \\ \\Rightarrow & \\sqrt{\\mathrm{F}{1}^{2}+\\mathrm{F}{2}^{2}}=-\\mathrm{F}{3} \\Rightarrow \\sqrt{2} \\mathrm{~F}{1}=-\\mathrm{F}{3}\\left[\\because \\mathrm{~F}{1}=\\mathrm{F}{2}=\\frac{\\mathrm{CQq}}{\\mathrm{a}^{2}}\\right] \\ \\Rightarrow & \\sqrt{2} \\times \\frac{\\mathrm{CQq}}{\\mathrm{a}^{2}}=\\frac{-\\mathrm{CQ}^{2}}{(\\sqrt{2} \\mathrm{a})^{2}} \\Rightarrow \\mathrm{q}=-\\frac{\\mathrm{Q}}{2 \\sqrt{2}} \\therefore \\frac{\\mathrm{Q}}{\\mathrm{q}}=-2 \\sqrt{2} \\text{ (Ans.) } \\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q6",
          "sourceTag": "DU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "পরস্পরকে স্পর্শ করা দুইটি অভিন্ন গোলকের (যাদের ভর 100 kg ও ব্যাসার্ধ 5 m) মধ্যে মহাকর্ষ বল প্রায়-",
          "options": [
            "$6.67 \\times 10^{-11}\\text{ N}$",
            "$6.67 \\times 10^{-9}\\text{ N}$",
            "$6.67 \\times 10^{11}\\text{ N}$",
            "$6.7 \\times 10^{9}\\text{ N}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "মহাকর্ষ বল, $F=G \\times \\frac{M_{1} \\times M_{2}}{r^{2}}$ $=\\frac{6.67 \\times 10^{-11} \\times 100 \\times 100}{(5+5)^{2}}=6.67 \\times 10^{-9} \\mathrm{~N}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q7",
          "sourceTag": "CU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "ইলেকট্রন ভোল্ট কিসের একক?",
          "options": [
            "আধান",
            "তীব্রতা",
            "কাজ",
            "প্রবাহ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িত বিভব",
            "whyThisValue": "ইলেকট্রন ভোল্ট (Electron volt) : পারমাণবিক এবং নিউক্লীয় পদার্থবিদ্যায় কাজ বা শক্তির একক জুল ছাড়াও ইলেকট্রন ভোল্ট একক বহুল ব্যবহৃত হয়। তড়িৎ ক্ষেত্রের দুটি বিন্দুর বিভব পার্থক্য যদি 1 V হয় এবং একটি মুক্ত ইলেকট্রন এক বিন্দু হতে অপর বিন্দুতে গতিশীল হলে যে গতিশক্তি অর্জন করে তাকে 1 ইলেকট্রন ভোল্ট বা সংক্ষেপে 1 eV বলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q8",
          "sourceTag": "JU A 24-25 SET-2, butex colleges 22-23, BUTEX college 22-24, BUTEX college 22-23",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "কুলম্বের সূত্রানুসারে দুটি আধানের মধ্যকার বল হচ্ছে-",
          "options": [
            "$\\frac{1}{4 \\pi}\\frac{q_{1} q_{2}}{d_{2}}$",
            "$\\frac{1}{4 \\pi \\varepsilon_0}\\frac{q_{1} q_{2}}{d^{2}}$",
            "$\\frac{1}{4 \\pi (\\in)_{0}}\\frac{q^{\\frac{2}{1}} q^{\\frac{2}{2}}}{d}$",
            "$\\frac{1}{4 \\pi (\\in){0}}\\frac{q{1} q_{2}}{d}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "কুলম্বের সূত্রানুসারে, $\\begin{aligned} & F=\\frac{1}{4 \\pi t_{0}} \\times \\frac{q_{1} q_{2}}{d^{2}} \\ \\Rightarrow & F \\propto q_{1} q_{2} \\ \\Rightarrow & F \\propto \\frac{1}{d^{2}} .\\end{aligned}$ ব্যাখ্যায় OCR ত্রুটি: $t_0$-এর পরিবর্তে $\\epsilon_0$ হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q9",
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "মাধ্যম এবং আধানের পরিমাণ ঠিক রেখে দুইটি আধানের মধ্যবর্তী দূরত্ব পাঁচ, গুণ করা হলো। আধান দুইটির মধ্যবর্তীবল পূর্বের বলের কত গুণ হবে?",
          "options": [
            "$\\frac{1}{9}$",
            "$\\frac{1}{25}$",
            "$\\frac{1}{5}$",
            "25"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "$F \\propto \\frac{1}{\\text{d}^{2}} :: \\frac{\\text{F}{1}}{\\text{F}{2}} = \\frac{\\text{d}{2}^{2}}{\\text{d}{1}^{2}} = \\frac{(5\\text{d}{1})^{2}}{\\text{d}{1}^{2}} = 25 \\Rightarrow \\text{F}{2} = \\frac{\\text{F}{1}}{25}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q10",
          "sourceTag": "JU A 24-25 SET-7",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "আয়রন নিউক্লিয়াসের দুটো প্রোটন $4\\times10^{-15\\ }m$ দূরত্বে অবস্থান করলে তাদের মধ্যে বৈদ্যুতিক বল কত হবে?",
          "options": [
            "$7.2\\text{ N}$",
            "$14.4\\text{ N}$",
            "$1.44\\text{ N}$",
            "$144.0\\text{ N}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "আমরা জানি, তড়িৎ বল, $\\begin{aligned} F & =\\frac{1}{4 \\pi \\varepsilon_{0}} \\cdot \\frac{q_{1} q_{2}}{r^{2}} \\\\ & =9 \\times 10^{9} \\cdot \\frac{q_{p} \\cdot q_{p}}{r^{2}} \\\\ & =9 \\times 10^{9}-\\frac{\\left(1.6 \\times 10^{-19}\\right)^{2}}{\\left(4 \\times 10^{-15}\\right)^{2}}=14.4 \\mathrm{~N} \\end{aligned}$ ব্যাখ্যায় মুদ্রণত্রুটি: 9×10^9 - (...)-এর স্থানে গুণ চিহ্ন (·) হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q11",
          "sourceTag": "CU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "লোহার নিউক্লিয়াসে দু'টি প্রোটনের মধ্যে ক্রিয়াশীল তড়িত বল কত হবে যদি তাদের দূরত্ব $4 \\times 10^{-15}\\text{ m}$ হয়?",
          "options": [
            "100 N",
            "14.4 N",
            "11.8 N",
            "12 N"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "আমরা জানি, $\\begin{array}{l}F=\\frac{1}{4 \\pi \\epsilon_{0}} \\times \\frac{q_{1} q_{2}}{d^{2}} \\\\ =9 \\times 10^{9} \\times \\frac{\\left(1.6 \\times 10^{-19}\\right)^{2}}{\\left(4 \\times 10^{-15}\\right)^{2}} \\mathrm{~N} \\\\ =14.4 \\mathrm{~N}\\end{array}$ এখানে, $\\begin{array}{l}q_{1}=q_{2}=1.6 \\times 10^{-19} \\mathrm{c} \\\\ d=4 \\times 10^{-15} \\mathrm{~m} \\\\ k=\\frac{1}{4 \\pi \\epsilon_{0}}=9 \\times 10^{9}\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q12",
          "sourceTag": "CU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "যদি 1 coulomb মানের দুটি চার্জ বাতাসে পরস্পরের সাথে 1 meter দূরত্ব রেখে অবস্থান করে তবে তাদের মধ্যবর্তী বল কত ?",
          "options": [
            "2.2 N",
            "$8.85 \\times 10^{22}\\text{ N}$",
            "$1.6 \\times 10^{19}\\text{ N}$",
            "$9 \\times 10^{9}\\text{ N}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "এখানে, $\\begin{array}{l}\\frac{1}{4 \\pi \\epsilon_{0}}=9 \\times 10^{9} \\mathrm{Nm}^{2} \\mathrm{C}^{-2} \\\\ Q_{1}=Q_{2}=1 \\mathrm{C} \\\\ d=1\\end{array}$ আমরা জানি, বিকর্ষণ বল $\\begin{aligned} F & =\\frac{1}{4 \\pi \\epsilon_{0}} \\times \\frac{Q_{1} \\times Q_{2}}{d^{2}} \\\\ & =9 \\times 10^{9} \\times \\frac{1 \\times 1}{1^{2}} \\\\ & =9 \\times 10^{9} \\mathrm{~N}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q13",
          "sourceTag": "CU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "দুটি আধানের মধ্যবর্তী দূরত্ব অর্ধেক হলে, আধানদ্বয়ের মধ্যে ক্রিয়াশীল বল কি হয়?",
          "options": [
            "দ্বিগুণ",
            "তিনগুণ",
            "চারগুণ",
            "পাঁচগুণ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "আমরা জানি, $F \\propto 1/r^2$ এখান থেকে বলা যায়, দূরত্ব দ্বিগুণ হলে বল চারগুন হবে. বৃদ্ধি পায় = ৪-১ = ৩ গুন প্রশ্নে দূরত্ব অর্ধেক বলা হয়েছে (সঠিক উত্তর গ: চারগুণ), কিন্তু ব্যাখ্যায় ভুলবশত \"দূরত্ব দ্বিগুণ হলে বল চারগুণ হবে\" এবং \"বৃদ্ধি পায় = ৪-১ = ৩ গুণ\" লেখা হয়েছে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q14",
          "sourceTag": "CU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "$\\frac{1}{4 \\pi \\epsilon_{0}}$ এর মান কত?",
          "options": [
            "$9.0 \\times 10^{9}\\text{ Nm}^{-2}\\text{C}^{2}$",
            "$9.0 \\times 10^{9}\\text{ NmC}^{-2}$",
            "$9.0 \\times 10^{9}\\text{ Nm}^{2}\\text{C}^{-2}$",
            "$8.5 \\times 10^{-12}\\text{ Nm}^{2}\\text{C}^{-2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "$C = \\frac{1}{4 \\pi \\epsilon_{0}} = 9 \\times 10^{9} \\mathrm{Nm}^{2} \\mathrm{C}^{-2}$। এখানে, $\\epsilon_{0} = 8.854 \\times 10^{-12} \\mathrm{C}^{2} \\mathrm{~N}^{-1} \\mathrm{~m}^{-2}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q15",
          "sourceTag": "CU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "শূন্য স্থানের ভেদ্যতা কত ?",
          "options": [
            "$8.854 \\times 10^{-16} \\mathrm{C}^{2} \\mathrm{~N}^{-1} \\mathrm{~m}^{-2}$",
            "$8.854 \\times 10^{-12} \\mathrm{C}^{2} \\mathrm{~N}^{-1} \\mathrm{~m}^{-2}$",
            "$8.854 \\times 10^{-8} \\mathrm{C}^{2} \\mathrm{~N}^{-1} \\mathrm{~m}^{-2}$",
            "$8.854 \\times 10^{-1} \\mathrm{C}^{2} \\mathrm{~N}^{-1} \\mathrm{~m}^{-2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "শূণ্য-মাধ্যমের ভেদনযোগ্যতা, $\\begin{array}{l}=\\frac{1}{4 \\pi \\times 9 \\times 10^{9}} \\mathrm{C}^{2} \\mathrm{~N}^{-1} \\mathrm{~m}^{-2} \\\\ =8.859 \\times 10^{-12} \\mathrm{C}^{2} \\mathrm{~N}^{-1}\\mathrm{m}^{-2}\\end{array}$ সঠিক হিসাব: $\\frac{1}{4\\pi \\times 9 \\times 10^9} \\approx 8.842 \\times 10^{-12},\\mathrm{C^2 N^{-1} m^{-2}}$ (প্রকৃত $k = 8.98755 \\times 10^9$ ব্যবহার করলে $\\epsilon_0 = 8.854 \\times 10^{-12}$); ব্যাখ্যায় $8.859 \\times 10^{-12}$ লেখা হয়েছে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q16",
          "sourceTag": "CU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "বায়ুতে 1 কুলম্বের দুইটি চার্জকে 1 m দূরত্বে স্থাপন করলে বিকর্ষণ বলের মান হবে-",
          "options": [
            "$8 \\times 10^{9}\\text{ N}$",
            "$9 \\times 10^{9}\\text{ N}$",
            "$1.6 \\times 10^{9}\\text{ N}$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "এখানে, $\\begin{array}{l}\\frac{1}{4 \\pi \\epsilon_{0}}=9 \\times 10^{9} \\mathrm{Nm}^{2} \\mathrm{e}^{-2} \\\\ Q_{1}=Q_{2}=1 \\mathrm{C} \\\\ d=1\\end{array}$ আমরা জানি, বিকর্ষণ বল, $\\begin{aligned} F & =\\frac{1}{4 \\pi \\epsilon_{0}} \\times \\frac{Q_{1} \\times Q_{2}}{d^{2}} \\\\ & =9 \\times 10^{9} \\times \\frac{1 \\times 1}{1^{2}} \\\\ & =9 \\times 10^{9} \\mathrm{~N}\\end{aligned}$ ব্যাখ্যায় এককের OCR ত্রুটি: $\\mathrm{Nm^2 e^{-2}}$-এর পরিবর্তে $\\mathrm{Nm^2 C^{-2}}$ হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q17",
          "sourceTag": "JU A 20-21 SET C",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "সমান্তরাল দুটি ধাতব পাতের মধ্যকার দূরত্ব d এবং বিভব পার্থক্য V যদি Q আধানের একটি বিন্দু চার্জ পাত দুটির ঠিক মধ্যবর্তী বিন্দুতে রাখা হয় তবে চার্জটির উপর ক্রিয়াশীল স্থির তড়িৎ বলের মান কত?",
          "options": [
            "2 VQ/d",
            "VQ/d",
            "VQ/2d",
            "dQ/V"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "পাতদ্বয়ের মধ্যে তড়িৎ ক্ষেত্রে সুষম হওয়ার পাতদ্বয়ের মধ্যে যে কোনো বিন্দুতেই $F=\\left(\\frac{VQ}{d}\\right)$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q18",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "কুলম্বের সূত্র নিচের কোনটির ক্ষেত্রে প্রযোজ্য-",
          "options": [
            "গতিশীল চার্জের ক্ষেত্র",
            "বৃহৎ চার্জের ক্ষেত্র",
            "আবদ্ধ চার্জের ক্ষেত্র",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "কুলম্বের সূত্রের কিছু নির্দিষ্ট সীমাবদ্ধতা বা শর্ত রয়েছে। কেন উপরের অপশনগুলো সঠিক নয়, তা নিচে ব্যাখ্যা করা হলো: কুলম্বের সূত্রের শর্তাবলি: ১. বিন্দু চার্জ (Point Charge): কুলম্বের সূত্রটি কেবল বিন্দু চার্জের জন্য প্রযোজ্য। চার্জিত বস্তুর আকার যদি তাদের মধ্যবর্তী দূরত্বের তুলনায় অনেক বড় হয় (অর্থাৎ বৃহৎ চার্জের ক্ষেত্র), তবে এই সূত্র সরাসরি কাজ করে না। ২. স্থির চার্জ (Static Charge): সূত্রটি কেবল স্থির চার্জের ক্ষেত্রে প্রযোজ্য। যদি চার্জ গতিশীল থাকে (গতিশীল চার্জের ক্ষেত্র), তবে সেখানে তড়িৎ ক্ষেত্রের পাশাপাশি চুম্বক ক্ষেত্রের সৃষ্টি হয়, ফলে কুলম্বের সূত্রটি আর যথেষ্ট থাকে না। ৩. দূরত্ব: চার্জ দুটির মধ্যবর্তী দূরত্ব খুব কম ($10^{-15}\\text{ m}$ এর কম) হলে নিউক্লীয় বল আধিপত্য বিস্তার করে, ফলে তখন আর কুলম্বের সূত্র খাটে না।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q19",
          "sourceTag": "JU A 16-17 SET 7",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "শূন্য মাধ্যমে 1C মানের দুটি চার্জকে 1m দূরত্বে স্থাপন করলে এদের বিকর্ষণ বলের মান হবে-",
          "options": [
            "$9 \\times 10^{9}$",
            "$11 \\times 10^{9}\\text{ N}$",
            "$1.6 \\times 10^{9}$",
            "কোনটিই নয়।"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "$\\begin{aligned} F & =\\frac{1}{4 \\pi \\epsilon_{0}} \\times \\frac{q_{1} q_{2}}{d^{2}} \\\\ & =9 \\times 10^{9} \\times \\frac{1 \\times 1}{1^{2}} \\\\ & =9 \\times 10^{9} \\mathrm{~N} .\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q20",
          "sourceTag": "JU A 15-16 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "একটি ক্ষুদ্র বল 8 μC ধনাত্বক আধান বহন করে। বলটিকে একটি সুতার সাহায্যে নিম্নমুখী তড়িৎক্ষেত্রে ঝুলিয়ে দেয়া হলো। তড়িৎক্ষেত্রের প্রাবল্য 600N/C হলে সুতার টান নির্ণয় কর।",
          "options": [
            "$8.28 \\times 10^{-3}\\text{ N}$",
            "$4.8 \\times 10^{-3}\\text{ N}$",
            "$7.35 \\times 10^{-3}\\text{ N}$",
            "$12.15 \\times 10^{-3}\\text{ N}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "$E = \\frac{F}{q} \\Rightarrow F = Eq$; চার্জ, $q = 8,\\mu\\mathrm{C}$ $= 8 \\times 10^{-6},\\mathrm{C}$; প্রাবল্য, $E = 600,\\mathrm{NC}^{-1}$ বল, $\\begin{aligned} F &= 600 \\times 8 \\times 10^{-6} \\\\ &= 4.8 \\times 10^{-3},\\mathrm{N} \\end{aligned}$ প্রশ্নে সুতার টান ($T = mg + qE$) চাওয়া হলেও বলটির ভর $m$ দেওয়া নেই; তাই Chorcha-র ব্যাখ্যায় কেবল তড়িৎ বল $F = qE = 4.8 \\times 10^{-3},\\mathrm{N}$ নির্ণয় করা হয়েছে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q21",
          "sourceTag": "RU H 12-13",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "আপেক্ষিক ভেদনযোগ্যতা সবচেয়ে বেশি-",
          "options": [
            "অভ্রের",
            "এবংনাইটের (এবোনাইটের)",
            "কাচের",
            "প্লাস্টিকের"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "| ডাইইলেকট্রিক পদার্থ (Dielectric material) | ডাইইলেকট্রিক ধ্রুবক (Dielectric constant) | |---|---| | পানি (Water) | 20.0 | | অভ্র (Mica) | 7.0 | | কাঁচ (Glass) | 5.10 | | ইবোনাইট (Ebonite) | 2.8 | | মোমে ভেজানো কাগজ (Wax soaked paper) | 2.7 | | পলিথিন (Polythene) | 2.3 | | বায়ু (Air) | 1.05 | | শূন্যস্থান (Vacuum) | 1.00 | ব্যাখ্যার সারণিতে পানির পরাবৈদ্যুতিক ধ্রুবক 20.0 লেখা হয়েছে যা ভুল (কক্ষতাপমাত্রায় পানির পরাবৈদ্যুতিক ধ্রুবক প্রায় 80 / 80.4); বায়ুর মান 1.05 নয়, প্রায় 1.0006। প্রদত্ত ৪টি অপশনের মধ্যে অভ্রের মানই সর্বোচ্চ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q22",
          "sourceTag": "CCC 24, DIN.B 15, RU G 17-18, প্রামাণিক স্যার, তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        },
        {
          "typeId": 20202,
          "prompt": "এক কুলম্ব মানের দুটি ধনাত্মক আধান 1cm দূরে অবস্থিত। যদি একটি ধনাত্মক আধানকে সরিয়ে সেখানে একটি এক কুলম্ব মানের ঋণাত্মক আধান বসানো হয়, তবে আধান দুটির মধ্যকার বলের মান-",
          "options": [
            "শূন্য",
            "আগের চেয়ে কম",
            "আগের চেয়ে বেশি",
            "আগের সমান"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কুলম্বের সূত্র",
            "whyThisValue": "আধান দুটির মধ্যকার বলের মান বলের প্রকৃতির ওপর নির্ভর করে না। ঋণাত্মক বল আকর্ষণ ও ধনাত্মক বল বিকর্ষণ বুঝায়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t2:q23",
          "sourceTag": "DU A 02-03",
          "formulaIndex": 0,
          "formulaLabel": "কুলম্বের সূত্র"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "p2-ch02-electrostatics:t3",
      "title": "তড়িত - ক্ষেত্র,প্রাবাল্য",
      "questions": [
        {
          "typeId": 20203,
          "prompt": "একটি সুষম তড়িৎক্ষেত্রে 50 cm ব্যবধানে অবস্থিত দুটি বিন্দুর বিভব পার্থক্য 200 V । তড়িৎ প্রাবল্য নির্ণয় কর।",
          "options": [
            "$1000\\text{ Vm}^{-1}$",
            "$40\\text{ Vm}^{-1}$",
            "$400\\text{ Vm}^{-1}$",
            "$100\\text{ Vm}^{-1}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "প্রদত্ত মানসমূহ: বিভব পার্থক্য, $V = 200\\ \\text{V}$ দুটি বিন্দুর দূরত্ব, $d = 50\\ \\text{cm} = 0.50\\ \\text{m}$ নির্ণেয়: তড়িৎ প্রাবল্য, $E$?",
            "steps": [
              "সূত্র: সুষম তড়িৎক্ষেত্রে, $E = \\frac{V}{d} = \\frac{200\\ \\text{V}}{0.50\\ \\text{m}}$",
              "সমাধান: $E = \\frac{200}{0.50}\\ \\text{V m}^{-1}$ $E = 400\\ \\text{V m}^{-1}$ অতএব, সঠিক উত্তর: (গ) $400\\ \\text{V m}^{-1}$।"
            ]
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q1",
          "sourceTag": "BUP 25-26 (FST)",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "15 cm ব্যাসার্ধের একটি চার্জিত গোলকের কেন্দ্র থেকে 20 cm দূরে অবস্থিত একটি বিন্দুতে বৈদ্যুতিক ক্ষেত্র 6.0 x $10^{3}$ N/C গোলকটিতে চার্জের পরিমান কত nC?",
          "options": [
            "27.6",
            "26.7",
            "37.6",
            "36.7"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "গোলকের ব্যাসার্ধ, $R = 15$ cm",
            "steps": [
              "কেন্দ্র থেকে দূরত্ব, $r = 20$ cm",
              "বৈদ্যুতিক ক্ষেত্র, $E = 6.0 \\times 10^3$ N/C",
              "কুলম্ব ধ্রুবক, $k = 9 \\times 10^9$ N $\\cdot$ m$^2$/C$^2$",
              "একটি চার্জিত গোলকের কেন্দ্র থেকে $r$ দূরত্বে বৈদ্যুতিক ক্ষেত্রের মান নির্ণয়ের সূত্রটি হলো: $E = k \\frac{q}{r^2}$ যেখানে $q$ হলো গোলকের চার্জের পরিমাণ।",
              "উপরের সূত্র থেকে $q$ এর জন্য সমাধান করে পাই: $q = \\frac{E \\cdot r^2}{k}$ প্রদত্ত মানগুলো SI এককে রূপান্তর করে বসিয়ে পাই:",
              "$r = 20$ cm $= 0.20$ m $q = \\frac{(6.0 \\times 10^3) \\cdot (0.20)^2}{9 \\times 10^9}$ $q = \\frac{6.0 \\times 10^3 \\times 0.04}{9 \\times 10^9}$ $q = \\frac{0.24 \\times 10^3}{9 \\times 10^9}$ $q = 0.02667 \\times 10^{-6}$ $q \\approx 2.67 \\times 10^{-8} \\text{ C}$"
            ]
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q2",
          "sourceTag": "KhU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "একটি $m$ ভরের পানির ফোঁটাকে শূন্যে ভাসিয়ে রাখতে হলে পরিমাণ $e$ এর চার্জ দেওয়া হলো। এই পানির ফোঁটাকে শূন্যে ভাসিয়ে রাখতে কী পরিমাণ তড়িৎক্ষেত্র প্রয়োজন হবে?",
          "options": [
            "$\\frac{mg}{e}$",
            "$\\frac{em}{g}$",
            "$emg$",
            "$mg$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "$F = mg \\Rightarrow eE = mg \\therefore E = \\frac{mg}{e}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q3",
          "sourceTag": "BUP FST 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "$10\\text{ kg}$ ভরের একটি বল $100\\text{ C}$ চার্জে চার্জিত। বলটিকে অভিকর্ষীয় ক্ষেত্রে স্থির রাখতে প্রয়োজনীয় তড়িৎক্ষেত্রের তীব্রতা কত হবে?",
          "options": [
            "0.98",
            "10",
            "9.8",
            "1.0"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "প্রদত্ত মানসমূহ: বলটির ভর, $m = 10\\text{ kg}$ চার্জের পরিমাণ, $q = 100\\text{ C}$ অভিকর্ষজ ত্বরণ, $g = 9.8\\text{ m/s}^2$ প্রয়োজনীয় তড়িৎক্ষেত্রের তীব্রতা, $E = ?$",
            "steps": [
              "সূত্র: বলটিকে অভিকর্ষীয় ক্ষেত্রে স্থির রাখতে হলে, অভিকর্ষ বল তড়িৎ বলের সমান ও বিপরীত হতে হবে। অর্থাৎ, $F_g = F_e$ $mg = qE$",
              "সমাধান: $E = \\frac{mg}{q}$ $E = \\frac{10\\text{ kg} \\times 9.8\\text{ m/s}^2}{100\\text{ C}}$ $E = \\frac{98\\text{ N}}{100\\text{ C}}$ $E = 0.98\\text{ N/C}$ সঠিক উত্তর: (A) 0.98"
            ]
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q4",
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "ইলেকট্রন ভোল্ট কীসের একক?",
          "options": [
            "চার্জ",
            "প্রাবল্য",
            "কাজ",
            "প্রবাহ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "ইলেকট্রন ভোল্ট হচ্ছে কাজ বা শক্তির একক। সাধারণত পারমাণবিক পদার্থবিদ্যায় শক্তির এই একক ব্যবহার করা হয়। তড়িৎক্ষেত্রের দুইটি বিন্দুর বিভব পার্থক্য যদি 1V হয় তবে একটি ইলেকট্রন মুক্তভাবে এক বিন্দু থেকে অন্য বিন্দুতে গতিশীল হলে যে গতিশক্তি লাভ করে তাকে 1 ইলেকট্রন। ভোল্ট বা সংক্ষেপে 1 eV বলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q5",
          "sourceTag": "CU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "তড়িৎ ক্ষেত্রের মান নির্ণয় করা যায়- i. কুলম্বের সূত্র থেকে ii. অ্যাম্পিয়ারের সূত্র থেকে iii. গাউসের সূত্র থেকে নিচের কোনটি সঠিক?",
          "options": [
            "i ও ii",
            "i ও iii",
            "ii ও iii",
            "i, ii ও iii"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "তড়িৎ ক্ষেত্রের মান কুলম্বের সূত্র এবং গাউসের সূত্র থেকে নির্ণয় করা যায়। অ্যাম্পিয়ারের সূত্র চৌম্বক ক্ষেত্রের সাথে সম্পর্কিত, তড়িৎক্ষেত্রের সাথে নয়। তাই, i এবং iii সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q6",
          "sourceTag": "KhU A 18-19, SB 25",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "একটি পাতলা ফাঁপা পরিবাহী গোলকের ব্যাসার্ধ R = 15 cm । এতে $Q=6 \\times 10^{-6} \\mathrm{C}$ আধান প্রদান করা হয়েছে। গোলকের কেন্দ্রে বৈদ্যুতিক ক্ষেত্রের মান কত?",
          "options": [
            "$0 \\mathrm{NC}^{-1}$",
            "$2.4 \\times 10^{6} \\mathrm{NC}^{-1}$",
            "$4.8 \\times 10^{6} \\mathrm{NC}^{-1}$",
            "$6.0 \\times 10^{6} \\mathrm{NC}^{-1}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "গোলকের অভ্যন্তরে, $E = 0 \\text{ NC}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q7",
          "sourceTag": "RU C 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "সমবিভব তল এবং তড়িৎক্ষেত্রের মধ্যবর্তী কোণ",
          "options": [
            "$60^{\\circ}$",
            "$90^{\\circ}$",
            "$45^{\\circ}$",
            "$180^{\\circ}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "সমবিভব তলের মধ্যে কোনো চার্জ সরানো হলে কোনো কাজ করতে হয় না, কারণ সম্ভাব্য বিভবের কোনো পরিবর্তন হয় না। অপরদিকে, তড়িৎক্ষেত্রের দিক সেই দিক নির্দেশ করে যেখানে বিভব দ্রুততম হারে হ্রাস পায়। যদি তড়িৎক্ষেত্র সমবিভব তলের সমান্তরালে থাকত, তাহলে সেই দিকেও বিভব পরিবর্তন হতো, যা সমবিভব তলের সংজ্ঞার বিরোধী। তাই, সমবিভব তল এবং তড়িৎক্ষেত্রের মধ্যকার কোণ সর্বদা 90° হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q8",
          "sourceTag": "JU A 24-25 SET-2",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "$40 \\times 10^{-20} \\mathrm{C}$ চার্জযুক্ত একটি বস্তু $4.9 \\times 10^{4} \\mathrm{~V} \\cdot \\mathrm{m}^{-1}$ মানের সুষম বৈদ্যুতিক ক্ষেত্রে ঝুলন্ত অবস্থায় আছে। বস্তুটির ভর কত kg?",
          "options": [
            "$20 \\times 10^{-16}$",
            "$30 \\times 10^{-16}$",
            "$40 \\times 10^{-16}$",
            "$60 \\times 10^{-16}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "$\\begin{array}{l}E=\\frac{F}{q}=\\frac{m g}{q} \\\\ E=4.9 \\times 10^{4} \\mathrm{Vm}^{-1} \\\\ g=9.8 \\mathrm{~ms}^{-2} \\\\ q=40 \\times 10^{-20} \\mathrm{C}^{} \\ \\therefore m=20 \\times 10^{-16} \\mathrm{~kg}\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q9",
          "sourceTag": "GST A 22-23",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "$q$ মানের পাঁচটি ধনাত্নক চার্জ । $r$ ব্যাসার্ধের একটি বৃত্তের পরিধি বরাবর প্রতিসমভাবে সাজানো হলো। বৃত্তের কেন্দ্রে বৈদ্যুতিক ক্ষেত্রের মান কত? (Five positive charges of magnitude $q$ are arranged symmetrically along the circumference of a circle of radius $r$. What is the magnitude of the electric field at the center of the circle?)",
          "options": [
            "$\\frac{4^{4}}{4 \\pi c_{0} r^{2}}$",
            "$\\frac{q^{5}}{4 \\pi \\varepsilon_{0} r^{2}}$",
            "0",
            "$\\frac{5 q}{4 \\pi \\varepsilon_{0} r^{2}}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "চিত্রে আহিত গোলকের ক্ষেত্রে দূরত্বের সাথে প্রাবল্যের পরিবর্তন দেখানো হয়েছে। গোলকের ভেতরে কোনো আধান না থাকায় গোলকের ভেতরে অর্থাৎ r = 0 থেকে r = r$_0$ পর্যন্ত যেকোনো বিন্দুতে প্রাবল্য, E = 0। সমীকরণ থেকে এটা স্পষ্ট যে, গোলকের পৃষ্ঠে প্রাবল্যের মান সর্বোচ্চ এবং প্রাবল্যের মান গোলক থেকে দূরত্বের বর্গের ব্যস্তানুপাতিক। লেখচিত্রের BC দ্বারা তা নির্দেশ করা হচ্ছে। প্রতিসাম্যের কারণে বৃত্তের কেন্দ্রে প্রাবল্য শূন্য হওয়ায় উত্তর (গ) 0 সঠিক; কিন্তু প্রদত্ত ব্যাখ্যা ও চিত্রটি ভিন্ন একটি প্রশ্নের (ফাঁপা চার্জিত গোলকের প্রাবল্য লেখচিত্র BC সংক্রান্ত)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q10",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "পরস্পর থেকে 2 m দূরে অবস্থিত $-9 \\times 10^{-9}$ C ও $-9 \\times 10^{-9}$ C এর দুইটি চার্জের সংযোগ রেখার মধ্য বিন্দুতে তড়িৎ প্রাবল্য হবে:",
          "options": [
            "$1\\ NC^{-1}$",
            "$2\\ NC^{-1}$",
            "$3\\ NC^{-1}$",
            "শূন্য"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "অর্থাৎ মধ্যবিন্দুতে প্রাবল্য $= |E_A - E_B|$ $= \\left|\\frac{1}{4\\pi\\epsilon_0} \\frac{9 \\times 10^{-9}}{1^2} - \\frac{1}{4\\pi\\epsilon_0} \\frac{9 \\times 10^{-9}}{1^2}\\right| = 0 \\text{ NC}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q11",
          "sourceTag": "JU A 24-25 [Set : 4",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "1000 V বিভব পার্থক্যসহ দুইটি তামার পাত পরস্পর সমান্তরালে 10 m দূরত্বে অবস্থিত। পাতদ্বয়ের মাঝখানে $1 \\times 10^{-10} \\mathrm{C}$ চার্জের m ভরবিশিষ্ট একটি বস্তুর ওপর প্রযুক্তি বৈদ্যুতিক বলের মান কত?",
          "options": [
            "0.01 ডাইন",
            "0.001 ডাইন",
            "0.01 মিলিডাইন",
            "0.1 ডাইন"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "$\\begin{array}{l} \\mathrm{F}=\\mathrm{qE} \\ \\Rightarrow \\mathrm{F}=\\mathrm{q} \\frac{\\mathrm{V}}{\\mathrm{d}}=\\frac{10^{-10} \\times 1000}{10}=10^{-8} \\mathrm{~N}=10^{-8} \\times 10^{5} \\mathrm{~N}=10^{-3} \\text{ dyne } \\ \\therefore \\mathrm{F}=0.001 \\text{ dyne }\\end{array}$ ব্যাখ্যার মধ্যবর্তী ধাপে একক ভুল: $10^{-8} \\times 10^5,\\mathrm{N}$-এর পরিবর্তে $\\mathrm{dyne}$ হবে (চূড়ান্ত উত্তর 0.001 dyne সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q12",
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "একটি ধনাত্মক চার্জ থেকে সর্বোচ্চ কত সংখ্যক তড়িৎ বলরেখা বের হতে পারে?",
          "options": [
            "$\\frac{1}{\\varepsilon_0}$ সংখ্যক",
            "$\\epsilon_0$ সংখ্যক",
            "$\\varepsilon_{0}\\text{k}$ সংখ্যক",
            "$\\epsilon_0\\pi$ সংখ্যক"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "গাউসের সূত্র, $\\phi = \\frac{q}{\\epsilon_0}$। $q = 1 \\text{ C}$ হলে, $\\phi = \\frac{1}{\\epsilon_0}$ প্রশ্নে একক ধনাত্মক চার্জ উল্লেখ নেই; গাউসের সূত্র $\\Phi = q/\\epsilon_0$ কেবল $q = 1,\\mathrm{C}$ হলে $1/\\epsilon_0$ হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q13",
          "sourceTag": "JU A 24-25 [Set : 6",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "1 m ব্যাসার্ধের একটি গোলাকার পরিবাহীতে 100 C চার্জ দেওয়া হলো। কেন্দ্র হতে 1 cm দূরে কোনো বিন্দুতে তড়িৎ প্রাবল্য হবে-",
          "options": [
            "$9\\times 10^{-7}NC^{-1}$",
            "$0\\ NC^{-1}$",
            "$4\\times 10^{-11}\\ NC^{-1}$",
            "$9 \\times 10^{11}\\ NC^{-1}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "গোলাকার পরিবাহীর কেন্দ্র হতে 1 cm দূরে একটি গাউসীয় তল কল্পনা করা হলো। যেহেতু গাউসীয় তল দ্বারা কোনো আধান আবদ্ধ নেই, তাই $\\therefore \\oint \\vec{E} \\cdot d\\vec{s} = \\frac{q}{\\epsilon_0} = \\frac{0}{\\epsilon_0} = 0$ অর্থাৎ $E = 0$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q14",
          "sourceTag": "JU A 24-25 SET-7",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "r ব্যাসার্ধের একটি বৃত্তের কেন্দ্রে Q আধান আছে। বৃত্তের পরিধি বরাবর একটি আধান q-কে একবার ঘুরিয়ে আনতে কৃতকাজ কত?",
          "options": [
            "$\\frac{q Q}{\\left ( 4 \\pi \\epsilon_{o} r \\right.}$",
            "$\\frac{q Q}{\\left ( 4 \\pi \\epsilon_{o}^{2} r^{2} \\right.}$",
            "$\\frac{q Q}{\\left ( 4 \\pi \\epsilon_{o} r^{2} \\right.}$",
            "0"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "বৃত্তের কেন্দ্রে Q আধান এবং পরিধি বরাবর q আধানকে একবার ঘুরিয়ে আনতে কৃতকাজ নির্ণয় করতে হবে। এখানে, Q আধানটি স্থির এবং q আধানটি বৃত্তের পরিধি বরাবর ঘুরছে। যেহেতু q আধানটি একটি বৃত্তাকার পথে ঘুরছে এবং Q আধানটি কেন্দ্রে অবস্থিত, তাই q আধানের উপর Q আধানের কারণে সৃষ্ট বৈদ্যুতিক ক্ষেত্রটি কেন্দ্রমুখী এবং সমমানের। একটি বদ্ধ পথে (যেমন বৃত্তাকার পথে) একটি আধানকে ঘুরিয়ে আনলে বৈদ্যুতিক ক্ষেত্র দ্বারা কৃতকাজ শূন্য হয়। কারণ, বৈদ্যুতিক ক্ষেত্রটি একটি সংরক্ষণশীল ক্ষেত্র, এবং সংরক্ষণশীল ক্ষেত্রে একটি বদ্ধ পথে কৃতকাজ শূন্য। সুতরাং, q আধানকে বৃত্তের পরিধি বরাবর একবার ঘুরিয়ে আনতে কৃতকাজ শূন্য।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q15",
          "sourceTag": "CU-A 19-20 Set-1",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "যদি তড়িৎ ক্ষেত্রের প্রাবল্য +x অক্ষ বরাবর ক্রিয়া করে এবং এর মান E = c$x^{2}$ হয়, যেখানে c = ধ্রুবক, তবে তড়িৎ বিভব V =?",
          "options": [
            "-2cx",
            "2cx",
            "-$\\frac{cx^3}{3}$",
            "$\\frac{cx^3}{3}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "$\\begin{array}{l}E=c x^{2} ; E=\\frac{-d v}{d x} \\Rightarrow d v=-E d x \\ \\therefore v=-\\int E d x=-\\int c x^{2} d x=-c \\int x^{2} d x=\\frac{-c x^{3}}{3}\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q16",
          "sourceTag": "DU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "তড়িৎক্ষেত্রের প্রাবল্যের সমীকরণ $E \\left ( x \\right ) = a x^{2}$ হলে, তড়িৎ বিভবের রাশি-",
          "options": [
            "2ax",
            "$- \\frac{a x^{3}}{3} + b$",
            "$ax^{3}/3$",
            "$\\frac{a x^{3}}{3} - b$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "$E = -\\frac{dv}{dx}$ $\\Rightarrow dv = -Edx$ $\\Rightarrow V = -\\int Edx = -\\frac{ax^3}{3} + b$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q17",
          "sourceTag": "RU C 20-21 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "300 V দ্বারা বিভক্ত দুটি কণার বৈদ্যুতিক ক্ষেত্র নির্ধারণ করতে আপনার কোন পরিবর্তনশীল মানের প্রয়োজন হবে ?",
          "options": [
            "একটি কণার চার্জ",
            "উভয় কণার চার্জ",
            "দুটি কণার মধ্যে দূরত্ব",
            "উপরের সবগুলো"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "তড়িৎ ক্ষেত্র, $\\mathrm{E}=\\frac{\\mathrm{V}}{\\mathrm{d}}$; অর্থাৎ $\\mathrm{V}=300 \\mathrm{~V}$ তাই $\\mathrm{d}=$ দুটি কণার মধ্যবর্তী দূরত্ব জানা থাকলে, তড়িৎ ক্ষেত্র নির্ধারণ করা সম্ভব।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q18",
          "sourceTag": "JU A 22-23 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "একটি বিন্দু চার্জ হতে 2m দুরত্বে তড়িৎক্ষেত্রের প্রাবল্যের মান E হলে, 1m দূরত্বে তড়িৎক্ষেত্রের প্রাবল্যের মান কত?",
          "options": [
            "E",
            "2E",
            "4E",
            "6E"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "তড়িৎক্ষেত্রের প্রাবল্যের মান দূরত্বের বর্গের ব্যস্তানুপাতিক। নিচে এর সহজ ব্যাখ্যা দেওয়া হলো: আমরা জানি, একটি বিন্দু চার্জ $Q$ হতে $r$ দূরত্বে তড়িৎক্ষেত্রের প্রাবল্য $E$ হলে: $E = \\frac{1}{4\\pi\\epsilon_0} \\cdot \\frac{Q}{r^2}$ অর্থাৎ, প্রাবল্য দূরত্বের বর্গের ব্যস্তানুপাতিক: $E \\propto \\frac{1}{r^2}$ এখানে দুটি ক্ষেত্র বিবেচনা করি: প্রথম ক্ষেত্রে দূরত্ব $r_1 = 2m$ এবং প্রাবল্য $E_1 = E$ দ্বিতীয় ক্ষেত্রে দূরত্ব $r_2 = 1m$ এবং প্রাবল্য $E_2 =?$ আমরা জানি, $\\frac{E_2}{E_1} = \\left(\\frac{r_1}{r_2}\\right)^2$ $\\frac{E_2}{E} = \\left(\\frac{2}{1}\\right)^2$ $\\frac{E_2}{E} = 4$ $E_2 = 4E$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q19",
          "sourceTag": "DU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "দুটি পরিবাহী তারে $I_{1}$ এবং $I_{2}$ প্রবাহ পরস্পর বিপরীত দিকে প্রবাহিত হচ্ছে। এরা-",
          "options": [
            "কোন বল অনুভব করবে না",
            "পরস্পর আকর্ষণ অনুভব করবে",
            "পরস্পর বিকর্ষণ অনুভব করবে",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "দুটি পরিবাহী পরস্পর বিপরীত দিকে প্রবাহিত হলে এরা পরস্পরকে বিকর্ষণ করবে এবং একই দিকে প্রবাহিত হলে আকর্ষণ করে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q20",
          "sourceTag": "RU C 15-16",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "তড়িৎক্ষেত্রের কোন বিন্দুর প্রাবল্য $E$ হলে সেখানে $q$ আধান যে বল অনুভব করে তা-",
          "options": [
            "$qE$",
            "$\\frac{q}{E}$",
            "$\\frac{E}{q}$",
            "$\\frac{q^2}{E}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "আমরা জানি, কোনো তড়িৎ ক্ষেত্রে আধান রাখলে অনুভূত বল, $F=qE$। দিক: ধনাত্মক আধান প্রাবল্যের অভিমুখে এবং ঋণাত্মক আধান প্রাবল্যের বিপরীতে বল অনুভব করে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q21",
          "sourceTag": "JU A 18-19 SET A",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "একটি ইলেক্ট্রিক ফিল্ডে ইলেক্ট্রনের ত্বরণ এবং শক্তি সমানুপাতিক । $10^{-20}\\ N$ শক্তির জন্য ত্বরণ $100\\ m/s^2$ হলে, $10^{-25}\\ N$ শক্তির জন্য ত্বরণ হবে-",
          "options": [
            "$10^5\\ m/s^2$",
            "$10^{15}\\ m/s^2$",
            "$10^{-15}\\ m/s^2$",
            "$10^{-3}\\ m/s^2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "$\\frac{F_1}{a_1}=\\frac{F_2}{a_2}\\Rightarrow\\frac{10^{2}\\times10^{-25}}{10^{-20}}=10^{-3}\\ ms^{-2}$ প্রশ্নে বল-এর পরিবর্তে শক্তি লেখা হয়েছে (একক N হওয়ায় এটি বল নির্দেশ করে)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q22",
          "sourceTag": "DU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "0.002kg ভরের একটি শোলার বল $10^{-4}$ কুলম্ব চার্জিত। বলটিকে স্থির রাখতে হলে, কত তড়িৎ ক্ষেত্রের প্রয়োজন হবে?",
          "options": [
            "$\\frac{0.002 \\times 9.8}{10^{-4}}$",
            "$\\frac{0.002 \\times 10^{-4}}{9.8}$",
            "$\\frac{10^{-4}}{0.002}$",
            "$0.002\\times 10^{-4}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "প্রদত্ত মানগুলো হলো: বলের ভর, $m = 0.002\\text{kg}$ চার্জ, $q = 10^{-4}\\text{C}$ অভিকর্ষজ ত্বরণ, $g \\approx 9.8\\text{m/s}^2$ (ধরে নেওয়া হলো)",
            "steps": [
              "বলটিকে স্থির রাখতে হলে, অভিকর্ষ বলের সমান ও বিপরীতমুখী তড়িৎ বল প্রয়োগ করতে হবে। অভিকর্ষ বল, $F_g = mg$ $F_g = 0.002 \\times 9.8 = 0.0196\\text{N}$",
              "প্রয়োজনীয় তড়িৎ বল $F_e = F_g$. তড়িৎ ক্ষেত্র $E$ এবং তড়িৎ বল $F_e$ এর সম্পর্ক হলো $F_e = qE$. সুতরাং, $E = \\frac{F_e}{q} = \\frac{F_g}{q}$ $E = \\frac{0.0196}{10^{-4}} = 196\\text{N/C}$ প্রয়োজনীয় তড়িৎ ক্ষেত্রের মান $196\\text{N/C}$।"
            ]
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q23",
          "sourceTag": "JU A 17-18 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "0.50m ব্যাসার্ধের একটি গোলকে 20C চার্জ দেওয়া আছে। গোলকের কেন্দ্রে বৈদ্যুতিক প্রাবল্যের মান-",
          "options": [
            "0",
            "$3.6 \\times 10^{11}$",
            "$2.81 \\times 10^{11}$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "গোলকের অভ্যন্তরে যেকোন বিন্দুর তড়িৎ প্রাবল্য শূন্য, তাই গোলকের কেন্দ্রে বৈদ্যুতিক প্রাবল্যের মান শূন্য হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q24",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "পরস্পর থেকে 10cm দূরে অবস্থিত $2 \\times 10^{- 9} C$ ও $2 \\times 10^{- 9} C$ দুটি চার্জের সংযোগ রেখার ঠিক মধ্যবিন্দুতে প্রাবল্য হবে-",
          "options": [
            "$200 N C^{- 1}$",
            "$180 N C^{- 1}$",
            "$0 N C^{- 1}$",
            "$400 N C^{- 1}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "প্রাবল্য, $E \\begin{aligned} & =\\frac{1}{4 \\pi \\varepsilon_{0}} \\frac{q}{r^{2}} \\ \\therefore E & =\\frac{1}{4 \\pi \\varepsilon_{0}} \\frac{\\left(q_{1}-q_{2}\\right)}{r^{2}} \\\\ & =\\frac{1}{4 \\pi \\varepsilon_{0}} \\frac{\\left(2 \\times 10^{-9}-2 \\times 10^{-9}\\right)}{r^{2}} \\\\ & =0\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q25",
          "sourceTag": "JU A 15-16 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "$1 \\times 10^{- 9} C$ চার্জে চার্জিত 100cm ব্যাসার্ধের একটি গোলককে বায়ুতে স্থাপন করা হল। গোলকের কেন্দ্র থেকে 0.1cm দূরে কোন বিন্দুতে তড়িৎ প্রাবল্য ও বিভব যথাক্রমে -",
          "options": [
            "$9 N C^{- 1}$ ও 9V",
            "$0 N C^{- 1}$ ও 9V",
            "$10 N C^{- 1}$ ও 9V",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "গোলকের ক্ষেত্রে তড়িৎ প্রাবল্য, $E = 0 \\mathrm{NC}^{-1}$ এবং তড়িৎ বিভব, $V=\\frac{1}{4 \\pi \\epsilon_{0}} \\frac{\\mathrm{q}}{\\mathrm{r}}=9 \\times 10^{9} \\times \\frac{1 \\times 10^{-9}}{1}=9 \\mathrm{~V}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q26",
          "sourceTag": "JU A 15-16 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "40 cm দূরত্ব অবস্থিত $-6 \\times 10^{-9} C$ ও $-6 \\times 10^{-9} C$ মানের দুটি চার্জের সংযোগ রেখার ঠিক মধ্যবিন্দুতে তড়িৎ প্রাবল্য হবে-",
          "options": [
            "$-3.375 \\times 10^{-2}\\ NC^{-1}$",
            "$2 \\times 10^{-2}\\ NC^{-1}$",
            "$0\\ NC^{-1}$",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "এখানে, $d=40 \\mathrm{~cm}$, $\\therefore$ মধ্যবিন্দু $d^{\\prime}=\\frac{d}{2}=\\frac{40}{2}=20 \\mathrm{~cm}=20 \\times 10^{-2} \\mathrm{~m}$, $Q_{1}=6 \\times 10^{-9} C$ (শুধু মান)। মধ্যবিন্দুতে তড়িৎ প্রাবল্য, $E_{1} = \\frac{1}{4 \\pi \\epsilon_{0}} \\times \\frac{Q_{1}}{d^{\\prime 2}} = \\frac{9 \\times 10^{9}\\times 6 \\times 10^{-9}}{\\left(20 \\times 10^{-2}\\right)^{2}} = 1350 \\mathrm{NC}^{-1}$ আবার, $Q_{2}=6 \\times 10^{-9} C$ (শুধু মান), $\\therefore$ মধ্যবিন্দু $d^{\\prime}=20 \\times 10^{-2} \\mathrm{~m}$ প্রাবল্য $E_{2} = \\frac{1}{4 \\pi \\epsilon_{0}} \\times \\frac{Q_{2}}{d^{\\prime 2}} = \\frac{9 \\times 10^{9} \\times 6 \\times 10^{-9}}{\\left(20 \\times 10^{-2}\\right)^{2}} = 1350 \\mathrm{NC}^{-1}$ অতএব, লব্ধি প্রাবল্য $E = E_{1} - E_{2} = 1350 - 1350 = 0\\ NC^{-1}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q27",
          "sourceTag": "JU A 15-16 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "দুইটি ধাতুর পাত একটি 9V ব্যাটারীর দুই প্রান্তে যুক্ত আছে। পাত দুটি 10 cm দূরত্বে অবস্থান করলে, পাত দুইটির মধ্যবর্তী কোন বিন্দুতে বৈদ্যুতিক প্রাবল্যোর মান কত হবে?",
          "options": [
            "শূণ্য হবে",
            "$90NC^{-1}$",
            "$9.0NC^{-1}$",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "$\\mathrm{E}=\\frac{\\mathrm{V}}{\\mathrm{d}}=\\frac{9}{10 \\times 10^{-2}}=90 \\mathrm{NC}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q28",
          "sourceTag": "RU H 13-14",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "2m ব্যাসের একটি গোলাকৃতি পরিবাহী পৃষ্ঠে $3\\times 10^{-9}$ চার্জ দেওয়া হল। গোলকের কেন্দ্র থেকে 0.80m দুরে কোন বিন্দুর বিভব ও প্রাবল্য হবে-",
          "options": [
            "20 ও 20N/C",
            "27 V ও 27N/C",
            "27V ও 0 N/C",
            "0V ও 20N/C"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "গোলাকার পরিবাহীর ভেতরের প্রাবল্য শূন্য। গোলকের ক্ষেত্রে, $\\therefore$ বিভব, $V=\\frac{1}{4 \\pi \\epsilon_{0}} \\frac{q}{r}=9 \\times 10^{9} \\times \\frac{3 \\times 10^{-9}}{1}=27 V$। গোলকের পৃষ্ঠে বিভব এবং অভ্যন্তরীন বিভব একই।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q29",
          "sourceTag": "JU A 12-13 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "কত প্রাবল্যের একটি বৈদ্যুতিক ক্ষেত্রের মধ্যে একটি ইলেকট্রন স্থাপন করলে ইলেকট্রনটি তার ওজনের সমান বল অনূভব করবে?",
          "options": [
            "$5.57 \\times 10^{-11}$ Newton/C",
            "$5.57 \\times 10^{-11}$ C/Newton",
            "$5.57\\times 10^{11}$ Newton/C",
            "$5.57 \\times 10^{11}$ C/Newton"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "একটি ইলেকট্রনকে একটি বৈদ্যুতিক ক্ষেত্রে স্থাপন করলে, তার ওজনের সমান বল অনুভব করার জন্য প্রয়োজনীয় তড়িৎ প্রাবল্য হলো, $E = F/q = mg/q = (9.11 \\times 10^{-31} \\times 9.8) / (1.6 \\times 10^{-19}) = 5.57 \\times 10^{-11}\\ \\text{NC}^{-1}$। এখানে, $m$ হলো ইলেকট্রনের ভর, $g$ হলো ভূমিকর্ষণ ত্বরণ এবং $q$ হলো ইলেকট্রনের চার্জ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q30",
          "sourceTag": "JU A 11-12 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "$3.25\\times 10^{-29}$ C চার্জের একটি প্লাস্টিকের বল কোন স্থানে $2.6\\times 10^{4}$ volt/m প্রাবল্যের একটি সুষম বৈদ্যুতিক ক্ষেত্রে ঝুলন্ত অবস্থায় রাখা হল। উক্ত স্থানে অভিকর্ষজ ত্বরণের মান $10m/s^{2}$ হলে বলটির ভর-",
          "options": [
            "$8.398\\times 10^{-16}$",
            "$1.205\\times 10^{15}$",
            "$1.205\\times 10^{-15}$",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "এখানে, $q = 3.25 \\times 10^{-29} \\mathrm{C}$, $E = 2.6 \\times 10^{4} \\mathrm{~V}/\\mathrm{m}$, অভিকর্ষজ ত্বরণ $g = 10 \\mathrm{~ms}^{-2}$। $F = mg \\Rightarrow qE = mg \\Rightarrow m = \\frac{qE}{g} = \\frac{3.25 \\times 10^{-29} \\times 2.6 \\times 10^{4}}{10} = 8.45 \\times 10^{-26} \\mathrm{~kg}$ গাণিতিকভাবে $m = 8.45 \\times 10^{-26},\\mathrm{kg}$ (মূল পরীক্ষায় সম্ভবত চার্জ $10^{-19},\\mathrm{C}$ ছিল), তাই অপশন (ঘ) কোনটিই নয় সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q31",
          "sourceTag": "JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "দুইটি ধনাত্বক বিন্দু চার্জ $q_1$ ও $q_2$ পরস্পর থেকে $d$ দূরত্বে অবস্থান করছে। $q_1/q_2=16$ হলে $q_1$ থেকে কত দূরত্বে তড়িৎক্ষেত্র প্রাবল্যের মান শূন্য হবে?",
          "options": [
            "$\\frac{d}{2}$",
            "$\\frac{4}{5}d$",
            "$\\frac{1}{16}d$",
            "$2d$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "ধরি, $q_{1}$ হতে $x$ দূরত্বে প্রাবল্য শূন্য। শর্তমতে, $\\frac{q_{1}}{x^{2}} = \\frac{q_{2}}{(d-x)^{2}} \\Rightarrow \\frac{q_{1}}{q_{2}} = \\frac{x^{2}}{(d-x)^{2}} = 16 \\Rightarrow \\frac{x}{d-x} = 4 \\Rightarrow x = 4d - 4x \\Rightarrow x = \\frac{4}{5} d$ Short Technique: $q_1$ চার্জ থেকে দুরত্ব, $x=\\frac{d}{1+\\sqrt{\\frac{q_2}{q_1}}}=\\frac{d}{1+\\frac{1}{4}}=\\frac{4}{5}d$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q32",
          "sourceTag": "DU A 07-08",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "দুটি চার্জ যথাক্রমে – 60C এবং + 60C পরস্পর থেকে 0.12 m দূরত্বে অবস্থিত। চার্জ দুটির সংযোজন রেখার ঠিক মধ্যস্থলে প্রাবল্য হবে-",
          "options": [
            "$3\\times10^{14}N/C$",
            "$3.5\\times10^{15}N/C$",
            "$2.5\\times10^{16}N/C$",
            "$4\\times10^{15}N/C$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "মধ্যবিন্দু থেকে চার্জদূরের দূরত্ব, $r = 12/2=0.06m$ $\\therefore$ মধ্যবিন্দুতে প্রাবল্য, $E = E_{1}+E_{2} = \\frac{1}{4 \\pi \\varepsilon_{0}} \\times \\frac{1}{r^{2}}\\left(q_{1}+q_{2}\\right) = 9 \\times 10^{9} \\times \\frac{1}{(0.06)^{2}} \\times(60+60) = 3 \\times 10^{14}\\ \\text{NC}^{-1}$ ব্যাখ্যায় r = 12/2 = 0.06 m-এ দশমিক বাদ পড়েছে (সঠিক 0.12/2 = 0.06 m), এবং বিপরীতধর্মী চার্জের কারণে মধ্যবিন্দুতে প্রাবল্যের মান যোগ করা হয়েছে ($|q_1|+|q_2| = 120,\\mathrm{C}$)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q33",
          "sourceTag": "DU A 03-04",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "একটি বিন্দুতে তড়িৎ বিভব, $v = -5x + 3y + \\sqrt{15}z$ ঐ বিন্দুতে তড়িৎ প্রাবল্য কত?",
          "options": [
            "4 একক",
            "5 একক",
            "6 একক",
            "7 একক"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "তড়িৎ বিভব V এবং তড়িৎ প্রাবল্য E এর সম্পর্ক হলো: $E = - \\left( \\frac{\\partial V}{\\partial x} \\hat{i} + \\frac{\\partial V}{\\partial y} \\hat{j} + \\frac{\\partial V}{\\partial z} \\hat{k} \\right)$ দেওয়া আছে, $V = -5x + 3y + \\sqrt{15}z$ $\\frac{\\partial V}{\\partial x} = -5$, $\\frac{\\partial V}{\\partial y} = 3$, $\\frac{\\partial V}{\\partial z} = \\sqrt{15}$ সুতরাং, $E = -(-5\\hat{i} + 3\\hat{j} + \\sqrt{15}\\hat{k}) = 5\\hat{i} - 3\\hat{j} - \\sqrt{15}\\hat{k}$ প্রাবল্যের মান, $|E| = \\sqrt{5^2 + (-3)^2 + (\\sqrt{15})^2} = \\sqrt{25 + 9 + 15} = \\sqrt{49} = 7$ একক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q34",
          "sourceTag": "RU G 15-16",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        },
        {
          "typeId": 20203,
          "prompt": "একটি টেলিভিশন টিউবের কোন এক বিন্দুতে $1.6\\times 10^{-19} C$ চার্জের একটি ইলেকট্রনের উপর $8\\times 10^{-14} N$ বল অনুভূত হয়। ঐ বিন্দুতে বৈদ্যুতিক ক্ষেত্রের তীব্রতা কত?",
          "options": [
            "$8 \\times 10^{-14} N/C$",
            "$2.5\\times 10^{-33} N/C$",
            "$5\\times10^5 N/C$",
            "None"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িত - ক্ষেত্র,প্রাবাল্য",
            "whyThisValue": "সঠিক উত্তর: (গ) $5\\times10^{5},\\mathrm{N,C^{-1}}$ দেওয়া আছে, ইলেকট্রনের আধানের মান, $q=1.6\\times10^{-19},\\mathrm{C}$ এবং ইলেকট্রনের উপর ক্রিয়াশীল বল, $F=8\\times10^{-14},\\mathrm{N}$। বের করতে হবে, তড়িৎক্ষেত্রের তীব্রতা, $E=?$ আমরা জানি, $E=\\frac{F}{q}=\\frac{8\\times10^{-14}}{1.6\\times10^{-19}}=5\\times10^{-14+19}=5\\times10^{5},\\mathrm{N,C^{-1}}$। অতএব, ঐ বিন্দুতে তড়িৎক্ষেত্রের তীব্রতা $5\\times10^{5},\\mathrm{N,C^{-1}}$। দ্রষ্টব্য: ইলেকট্রন ঋণাত্মক আধানযুক্ত বলে তার উপর ক্রিয়াশীল বল তড়িৎক্ষেত্রের বিপরীত দিকে হয়; তবে তীব্রতার মান নির্ণয়ে আধানের মানই ব্যবহৃত হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t3:q35",
          "sourceTag": "DU A 00-01",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত - ক্ষেত্র,প্রাবাল্য"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "p2-ch02-electrostatics:t4",
      "title": "তড়িত বিভব",
      "questions": [
        {
          "typeId": 20204,
          "prompt": "সমবিভব তলের যে কোনো দুটি বিন্দুর বিভব পার্থক্য-",
          "options": [
            "শূন্য",
            "অসীম",
            "এক ভোল্ট",
            "দুই ভোল্ট"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িত বিভব",
            "whyThisValue": "সমবিভব তলের যে কোনো দুটি বিন্দুর বিভব পার্থক্য শূন্য হয়। এর মানে হল যে, সমবিভব তল একটি একক বৈদ্যুতিক ক্ষেত্র যা কোন স্থানীয় বৈদ্যুতিক শক্তির পার্থক্য সৃষ্টি করে না। এর ফলে, এই তল দুটি বিন্দুর মধ্যে বিভব পার্থক্য শূন্য হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t4:q1",
          "sourceTag": "FET 23-24",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত বিভব"
        },
        {
          "typeId": 20204,
          "prompt": "তড়িৎ ক্ষেত্রে যেকোন বিন্দুতে বিভব-",
          "options": [
            "Acting force on unit positive charge at that point",
            "Acting force on unit negative charge at that point",
            "Work done to bring unit positive charge from infinity",
            "Work done to bring unit negative charge from infinity."
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িত বিভব",
            "whyThisValue": "একক ধনাত্মক চার্জকে অসীম দূরত্ব হতে তড়িৎ ক্ষেত্রের কোনো বিন্দুতে আনতে বাইরের এজেন্ট কর্তৃক যে পরিমাণ কাজ করতে হয় তাকে তড়িৎ বিভব বলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t4:q2",
          "sourceTag": "FET 21-22",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত বিভব"
        },
        {
          "typeId": 20204,
          "prompt": "কোনো একটি বর্গক্ষেত্রের তিনটি কৌণিক বিন্দুতে যথাক্রমে 10 C, 18 C এবং -12 C মানের চার্জ স্থাপন করা হলো। চতুর্থ কৌণিক বিন্দুতে কত চার্জ স্থাপনকরলে বর্গক্ষেত্রের কেন্দ্রে বৈদ্যুতিক বিভবের মান শূন্য হবে?",
          "options": [
            "$-15^{}\\text{C}$",
            "$-16^{}\\text{C}$",
            "$-12^{}\\text{C}$",
            "$12^{}\\text{C}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িত বিভব",
            "whyThisValue": "$10 + 18 - 12 + x = 0 \\Rightarrow x = -16C$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t4:q3",
          "sourceTag": "JU A 24-25 SET-2",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত বিভব"
        },
        {
          "typeId": 20204,
          "prompt": "তড়িচ্চালক শক্তির মাত্রা সমীকরণ-",
          "options": [
            "ML2T-3I-1",
            "MLT-2I",
            "ML2T-2I",
            "ML23I2"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িত বিভব",
            "whyThisValue": "$v = \\frac{w}{q} = \\frac{M L^{2} T^{- 2}}{I T} = M L^{2} T^{- 3} I^{- 1}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t4:q4",
          "sourceTag": "BUP FST 19 20",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত বিভব"
        },
        {
          "typeId": 20204,
          "prompt": "দুইটি বিন্দুর মধ্যে বিভব পার্থক্য 3.43 KV। এদের এক বিন্দু থেকে অপর বিন্দুতে 9μC. চার্জ স্থানান্তর করলে কৃত কাজ",
          "options": [
            "$2.342 \\mathrm{~J}$",
            "$2.898 \\mathrm{~J}$",
            "$2.542 \\mathrm{~J}$",
            "None"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িত বিভব",
            "whyThisValue": "দেওয়া আছে: বিভব পার্থক্য (V) = $3.43 \\text{ KV} = 3.43 \\times 10^3 \\text{ V} = 3430 \\text{ V}$ চার্জের পরিমাণ (q) = $9\\mu\\text{C} = 9 \\times 10^{-6} \\text{ C}$ আমরা জানি, বৈদ্যুতিক কৃতকাজের সমীকরণ হলো: $W = qV$ মানগুলো সমীকরণে বসিয়ে পাই: $W = (9 \\times 10^{-6} \\text{ C}) \\times (3.43 \\times 10^3 \\text{ V})$ $W = 30.87 \\times 10^{-3} \\text{ J}$ $W = 0.03087 \\text{ J}$ বৈজ্ঞানিক পদ্ধতিতে লিখলে: $W = 3.087 \\times 10^{-2} \\text{ J}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t4:q5",
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত বিভব"
        },
        {
          "typeId": 20204,
          "prompt": "2 m ব্যাসের একটি গোলকে 40 C চার্জ দেওয়া হলো। গোলকের কেন্দ্র হতে 0.40 m দূরে কোনো বিন্দুতে বিভব হবে-",
          "options": [
            "9×1011V",
            "3.6 × 1011V",
            "4.5 × 109V",
            "4.5 x 10-9V"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িত বিভব",
            "whyThisValue": "গোলকের অভ্যন্তরে কোনো বিন্দুতে বিভব পৃষ্ঠের বিভবের সমান। $\\therefore V = \\frac{1}{4\\pi\\epsilon_0} \\frac{q}{r} = 9 \\times 10^9 \\times \\frac{40}{1} = 3.6 \\times 10^{11} V$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t4:q6",
          "sourceTag": "JU A 24-25 SET-10",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত বিভব"
        },
        {
          "typeId": 20204,
          "prompt": "কোনো গোলকের পৃষ্ঠে $20C$ মানের $10$ টি আধান সুষমভাবে ছড়িয়ে দেওয়া হয়। উক্ত গোলকের ব্যাসার্ধ $15cm$। গোলকের কেন্দ্র থেকে $5cm$ দূরে বিভব কত?",
          "options": [
            "1.2×1013V",
            "3.6×1013V",
            "8×1013V",
            "7.2×1014V"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িত বিভব",
            "whyThisValue": "q=20×10=200C r=15cm=0.15m $V=kq/r$ $k=9\\times 10^9Nm^2C^{-2}$ $V=1.2\\times 10^{13}V$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t4:q7",
          "sourceTag": "BUP FST 17-18",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত বিভব"
        },
        {
          "typeId": 20204,
          "prompt": "একটি বর্গক্ষেত্রের তিনটি কৌনিক বিন্দুতে 2 × 10-9, 4 × 10-9,8 × 10-9 চার্জ স্থাপন করা হল। এর চতুর্থ কৌনিক বিন্দুতে কত চার্জ স্থাপন করলে কেন্দ্র বিভব শূন্য হবে?",
          "options": [
            "7 × 10-9 C",
            "- 14 × 10-9 C",
            "10 × 10-9 C",
            "12 × 10-9 C"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িত বিভব",
            "whyThisValue": "কেন্দ্রের বিভব শূন্য বলে,Q1 + Q2 + Q3 + Q4 = 0. Q4 = - ( Q1 + Q2 + Q3 ) = - ( 2+4+8) × 10-9 C = -14 × 10-9C",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t4:q8",
          "sourceTag": "CU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত বিভব"
        },
        {
          "typeId": 20204,
          "prompt": "18 cm ব্যাসার্ধ বিশিষ্ট একটি ফাপা গোলকীয় পরিবাহীতে চার্জের পরিমাণ 10-2 μC। গোলকের পৃষ্ঠতলে বিভব কত?",
          "options": [
            "0V",
            "50V",
            "200V",
            "500V"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িত বিভব",
            "whyThisValue": "একটি গোলকীয় পরিবাহীর পৃষ্ঠে বিভব $(V)$ নির্ণয়ের সূত্র হলো: $V = \\frac{1}{4\\pi\\epsilon_0} \\cdot \\frac{Q}{r}$ এখানে দেওয়া আছে: চার্জের পরিমাণ $(Q): 10^{-2} \\mu C = 10^{-2} \\times 10^{-6} C = 10^{-8} C$ ব্যাসার্ধ $(r): 18\\ cm = 0.18\\ m$ ধ্রুবক $\\left(\\frac{1}{4\\pi\\epsilon_0}\\right): 9 \\times 10^9\\ Nm^2C^{-2}$ হিসাব: $V = (9 \\times 10^9) \\times \\frac{10^{-8}}{0.18} V = \\frac{90}{0.18} V = 500\\ V$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t4:q9",
          "sourceTag": "RU C 16-17",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত বিভব"
        },
        {
          "typeId": 20204,
          "prompt": "একটি মোটর গাড়ির ব্যাটারির দুই প্রান্তের বিভব পার্থক্য 12V। 2.5C চার্জ ব্যাটারির ঋণাত্মক প্রান্ত থেকে ধনাত্মক প্রান্তে স্থানান্তরের জন্য কাজের পরিমান কত?",
          "options": [
            "20j",
            "25j",
            "30j",
            "35j"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িত বিভব",
            "whyThisValue": "দেওয়া আছে, $\\begin{array}{l}V=12 \\mathrm{~V} \\\\ Q=2.5 \\mathrm{C}\\end{array}$ আমরা জানি, $\\begin{aligned} W & =V Q \\\\ & =(12 \\times 2.5) \\mathrm{J} \\\\ & =30 \\mathrm{~J}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t4:q10",
          "sourceTag": "JU A 18-19 SET A",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত বিভব"
        },
        {
          "typeId": 20204,
          "prompt": "10 cm ব্যাসার্ধের একটি গোলকের পৃষ্ঠে 10 C আধান স্থাপন করলে এর পৃষ্ঠে তড়িৎ বিভব কত হবে?",
          "options": [
            "9 × 1011V",
            "0.9 × 1011V",
            "9 × 1012V",
            "0.9 × 1010V"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িত বিভব",
            "whyThisValue": "$V=\\frac{1}{4 \\pi \\epsilon_{0}} \\frac{\\mathrm{q}}{\\mathrm{r}}=9 \\times 10^{9} \\times \\frac{10}{10 \\times 10^{-2}}=9 \\times 10^{11} \\mathrm{~V}$ ট্যাগে মুদ্রণত্রুটি JU A 18-10 SET D (সম্ভবত 18-19 হবে)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t4:q11",
          "sourceTag": "JU A 18-10 SET D, তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত বিভব"
        },
        {
          "typeId": 20204,
          "prompt": "1m ব্যাসার্ধের একটি গোলককে বায়ুতে স্থাপন করে 2 × 10-9 C চার্জে চার্জিত করা হলো। গোলকের কেন্দ্র থেকে 0.1 m দূরে কোন বিন্দুতে তড়িৎ প্রাবল্য ও বিভব যথাক্রমে-",
          "options": [
            "180 NC-1 18 V",
            "1.8 NC-1 1.8 V",
            "0 NC-1 18 V",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িত বিভব",
            "whyThisValue": "এখানে, ব্যাসার্ধ $= 1,\\mathrm{m}$, চার্জ $Q = 2 \\times 10^{-9},\\mathrm{C}$ গোলকের 0.1m দূরে তড়িৎপ্রাবল্য শূণ্য হবে। কারণ গোলকের ব্যাসার্ধের অভ্যন্তরে তড়িৎ প্রাবল্য ০ হবে। $\\therefore E=O N C^{-1}$ আবার, গোলকের অভ্যন্তরের বিভব এর পৃষ্ঠের বিভবের সমান। $\\begin{aligned} \\therefore V & =\\frac{1}{4 \\pi \\epsilon_{0}} \\times \\frac{Q}{R} \\\\ & =\\frac{9 \\times 10^{9} \\times 2 \\times 10^{-9}}{1} \\\\ & =18 \\mathrm{~V} \\end{aligned}$ ব্যাখ্যায় সংখ্যার 0-এর পরিবর্তে ইংরেজি অক্ষর O (ONC^{-1}) ছাপা হয়েছে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t4:q12",
          "sourceTag": "JU A 15-16 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত বিভব"
        },
        {
          "typeId": 20204,
          "prompt": "কোন নিঃসঙ্গ চার্জ হতে 10cm দূরে 100V বিভব সৃষ্টি হলে ঐ চার্জটির পরিমাণ কত?",
          "options": [
            "11×10-10C",
            "1.1×10-10C",
            "0.11×10-9C",
            "1.1×10-9C"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িত বিভব",
            "whyThisValue": "$\\begin{array}{l} V=\\frac{1}{4 \\pi \\epsilon_{0}} \\cdot \\frac{q}{r} \\Rightarrow 100=9 \\times 10^{9} \\times \\frac{q}{\\left(\\frac{10}{100}\\right)} \\ \\Rightarrow 100=9 \\times 10^{9} \\times q \\times 10 \\Rightarrow q=1.11 \\times 10^{-9} C \\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t4:q13",
          "sourceTag": "JU A 13-14 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত বিভব"
        },
        {
          "typeId": 20204,
          "prompt": "কোনো বর্গক্ষেত্রের তিনটি কৌণিক বিন্দুতে যথাক্রমে 3, -6 এবং 7 কুলম্ব চার্জ স্থাপন করা আছে। চতুর্থ কৌণিক বিন্দুতে কত চার্জ স্থাপন করলে ঐ বর্গক্ষেত্রের কেন্দ্রে বিভবের মান শূন্য হবে?",
          "options": [
            "- 6C",
            "- 4C",
            "5C",
            "6C"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িত বিভব",
            "whyThisValue": "$\\begin{aligned} V & =\\frac{1}{4 \\pi \\epsilon_{0}} \\cdot \\frac{1}{r}(Q+7-6+3) \\ \\Rightarrow & 0=Q+7-6 + 3 . \\\\ & \\therefore Q=-4 C .\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t4:q14",
          "sourceTag": "RU H 11-12",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত বিভব"
        },
        {
          "typeId": 20204,
          "prompt": "আধান ও বিভবের গুণফলের একক কি?",
          "options": [
            "জুল",
            "ভোল্ট",
            "ফ্যারাড",
            "হেনরি"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িত বিভব",
            "whyThisValue": "W = QV, অর্থাৎ, কাজের SI একক জুল (J)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t4:q15",
          "sourceTag": "RU G 16-17, HSTU B 16-17",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত বিভব"
        },
        {
          "typeId": 20204,
          "prompt": "5.0cm ব্যাসার্ধের একটি পরিবাহী গোলকের চার্জ 4.0$\\mu C$ কেন্দ্র থেকে 4.0cm দূরত্ব বিভব কত?",
          "options": [
            "$5.2\\times10^5\\ V$",
            "$0\\ V$",
            "$3.7\\times10^5\\ V$",
            "$7.2\\times10^5\\ V$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িত বিভব",
            "whyThisValue": "একটি ফাঁপা গোলকের ক্ষেত্রে, গোলকের অভ্যন্তরে কোনো চার্জ নেই কারণ সমস্ত চার্জ পৃষ্ঠে বিতরণ হয়। গোলক পরিবাহীর ক্ষেত্রে গোলকের সর্বত্র পৃষ্ঠের বিভব গোলকের ভিতরের বিভব সমান। $\\begin{aligned} V & =\\frac{1}{4 \\pi \\epsilon_{0}} \\times \\frac{Q}{\\mathrm{r}} \\\\ & =\\frac{9 \\times 10^{9} \\times 4 \\times 10^{-6}}{0.05}=7.2 \\times 10^{5} \\mathrm{~V}\\end{aligned}$ এখানে, ব্যাসার্ধ, r=5cm=0.05m চার্জ, Q= 4.0$\\mu C$ =$4\\times10^{-6}\\ C$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t4:q16",
          "sourceTag": "DU A 01-02",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত বিভব"
        },
        {
          "typeId": 20204,
          "prompt": "যদি a ব্যাসার্ধ বিশিষ্ট দুটি পরিবাহী গোলককে, যাদের একটিতে +Q আধান আছে, অন্যটিতে কোনো আধান নেই, পরস্পরের সংস্পর্শে আনা হয়, তাহলে চূড়ান্ত বিভব কত?",
          "options": [
            "$\\frac{1}{8 \\pi \\varepsilon_{0}} \\cdot \\frac{Q}{a}$",
            "$\\frac{1}{4 \\pi \\varepsilon_{0}} \\cdot \\frac{Q}{a}$",
            "$\\frac{1}{2 \\pi \\varepsilon_{0}} \\cdot \\frac{Q}{a}$",
            "None"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িত বিভব",
            "whyThisValue": "দুইটি চার্জ সংস্পর্শে আসলে এদের চার্জের পরিমাণ হয় চার্জের সমষ্টির অর্ধেক। পরিবর্তিত চার্জ, $q^{\\prime}=\\frac{+Q+0}{2}=\\frac{Q}{2}$ আমরা জানি, তড়িৎ বিভব- $\\begin{aligned} V & =\\frac{1}{4 \\pi \\varepsilon_{0}} \\cdot \\frac{q}{r} \\\\ & =\\frac{1}{4 \\pi \\varepsilon_{0}} \\cdot \\frac{Q / 2}{a} \\\\ & =\\frac{1}{8 \\pi \\varepsilon_{0}} \\cdot \\frac{Q}{a}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t4:q17",
          "sourceTag": "DU A 00-01",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত বিভব"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "p2-ch02-electrostatics:t5",
      "title": "ধারক",
      "questions": [
        {
          "typeId": 20205,
          "prompt": "ধারকের ক্ষেত্রে কোনটি সঠিক?",
          "options": [
            "$ \\omega=\\frac{1}{2} V C^{2} $",
            "$ \\omega=\\frac{1}{2} C l^{2} $",
            "$ U=\\frac{1}{2} V^{2} C $",
            "$ \\omega=\\frac{1}{2} \\cdot \\frac{Q}{c} $"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "ধারকের ক্ষেত্রে $ U=\\frac{1}{2} V^{2} C $",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q1",
          "sourceTag": "KhU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি সমান্তরাল পাত ধারককে চার্জ করার ফলে এর পাত দুটির মধ্যে x ভোল্ট বিভব পার্থক্য তৈরি হয়। উক্ত ধারকটির পাতদ্বয়ের মধ্যবর্তী দূরত্ব অর্ধেক করে বিভব পার্থক্য দ্বিগুণ করা হলো। এই দুই অবস্থায় সঞ্চিত শক্তির অনুপাত কত হবে? (Charging a parallel plate capacitor results in a potential difference of x volt between its two plates. The distance between the plates is halved and the potential difference is doubled. What will be the ratio of the energy stored in these two states?)",
          "options": [
            "4:1",
            "1:8",
            "1:2",
            "1:4"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "$C_1 = \\frac{A\\epsilon_0}{d}$; $V_1 = x$; $C_2 = \\frac{A\\epsilon_0}{\\frac{d}{2}} = 2C_1$; $V_2 = 2x$ ∴ $\\frac{E_1}{E_2} = \\frac{\\frac{1}{2}C_1V_1^2}{\\frac{1}{2}C_2V_2^2} = \\frac{1}{2} \\times \\frac{1}{2^2} = \\frac{1}{8}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q2",
          "sourceTag": "DU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "$6\\mu\\text{F}$ ও $3\\mu\\text{F}$ ধারক দুটি সমান্তরালে যুক্ত রয়েছে। এই সমান্তরাল সমাবেশটিকে পরে $2\\mu\\text{F}$ ধারকের সঙ্গে শ্রেণিবদ্ধভাবে যুক্ত করলে মোট তুল্য ধারকত্ব কত হবে?",
          "options": [
            "$\\frac{18}{11}\\mu\\text{F}$",
            "$\\frac{7}{2}\\mu\\text{F}$",
            "$\\frac{11}{18}\\mu\\text{F}$",
            "$\\frac{5}{2}\\mu\\text{F}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "প্রদত্ত মানসমূহ: $C_1 = 6\\mu\\text{F}$ $C_2 = 3\\mu\\text{F}$ $C_3 = 2\\mu\\text{F}$ $C_p = ?$ $C_{eq} = ?$ সূত্র: সমান্তরাল সমবায়ের ক্ষেত্রে, $C_p = C_1 + C_2$ শ্রেণি সমবায়ের ক্ষেত্রে, $\\frac{1}{C_{eq}} = \\frac{1}{C_p} + \\frac{1}{C_3}$ সমাধান: প্রথমে $6\\mu\\text{F}$ ও $3\\mu\\text{F}$ ধারক দুটি সমান্তরালে যুক্ত থাকায়, তাদের সমান্তরাল তুল্য ধারকত্ব: $C_p = 6\\mu\\text{F} + 3\\mu\\text{F} = 9\\mu\\text{F}$ এই সমান্তরাল সমাবেশটিকে $2\\mu\\text{F}$ ধারকের সঙ্গে শ্রেণিবদ্ধভাবে যুক্ত করলে মোট তুল্য ধারকত্ব $C_{eq}$ হবে: $\\frac{1}{C_{eq}} = \\frac{1}{C_p} + \\frac{1}{C_3}$ $\\frac{1}{C_{eq}} = \\frac{1}{9\\mu\\text{F}} + \\frac{1}{2\\mu\\text{F}}$ $\\frac{1}{C_{eq}} = \\frac{2 + 9}{18\\mu\\text{F}}$ $\\frac{1}{C_{eq}} = \\frac{11}{18\\mu\\text{F}}$ $C_{eq} = \\frac{18}{11}\\mu\\text{F}$ সঠিক উত্তর: (A) $\\frac{18}{11}\\mu\\text{F}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q3",
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "তিনটি সমান মানের ধারক সমান্তরালে যুক্ত থাকলে বর্তনীর তুল্য ধারকত্ব শ্রেণি সমবায়ে যুক্ত তুল্য ধারকত্বের তুলনায় কত?",
          "options": [
            "এক তৃতীয়াংশ",
            "3 গুণ",
            "9 গুণ",
            "এক নবমাংশ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "$C_p = 3C$; $C_s = \\frac{C}{3}$ $\\Rightarrow C = 3C_s \\therefore C_p = 3 \\times 3C_s = 9 \\times C_s$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q4",
          "sourceTag": "RU C 24-25",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "দুটি ধারককে সমান্তরালভাবে যুক্ত করলে, তুল্য ধারকত্ব 5F এবং শ্রেণিতে যুক্ত করলে তুল্য ধারকত্ব 1.2F হয়। ধারক দুটির ধারকত্ব কত ফ্যারাডে?",
          "options": [
            "1;4",
            "1; 0.2",
            "3; 2",
            "0.8; 0.4"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "$ \\text{ } 5=C_{1}+C_{2} $ $ \\frac{1}{1.2}=\\frac{1}{C_{1}}+\\frac{1}{C_{2}} \\quad \\Rightarrow C_{1} C_{2}=6 \\quad \\therefore C_{2}=\\frac{6}{C_{1}} $ এখন, $ 5 \\mathrm{C}{1}=\\mathrm{C}{1}^{2}+6 $ আবার, $ \\mathrm{C}{2}=5-3=2=\\mathrm{c}{2} $ $\\Rightarrow C_1^2 - 5C_1 + 6 = 0 \\therefore C_1 = 2, 3$ অর্থাৎ, ধারকত্ব $= 3,\\mathrm{F}, 2,\\mathrm{F}$ ব্যাখ্যায় OCR ত্রুটি: C_1^2 - 5C_1 + 6 = 0 = 5 - 3 = 2 (শেষে = 5-3=2 অতিরিক্ত); চূড়ান্ত উত্তর 3 F, 2 F সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q5",
          "sourceTag": "KhU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "পাত-দূরত্ব d এবং ধারকত্ব c, এমন একটি সমান্তরাল পাত-ধারকের পাত দুটির মাঝখানে $\\frac{\\text{d}}{2}$ পুরুত্ববিশিষ্ট একটি ধাতব পাত স্থাপন করা হলো। নতুন ধারকত্ব কত হবে ?",
          "options": [
            "$\\frac{\\text{c}}{d}$",
            "$\\frac{\\text{c}}{2}$",
            "$ 4 \\mathrm{~Cd} $",
            "$ 2 \\mathrm{C} $"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "সিরিজ সংযোগে থাকা দুটি সমান্তরাল পাত ধারকের ধারকত্ব, $ C_{p}=\\frac{C_{1} \\times C_{1}}{2 C_{1}}=\\frac{C_{1}^{2}}{2 C_{1}}=\\frac{C_{1}}{2} $ একটি সমান্তরাল পাত ধারকের পাত দুটির মাঝে $ \\frac{d}{2} $ পুরুত্ব বিশিষ্ট একটি ধাতব পাত স্থাপন করা হলে। যে ধারক তৈরী হয় তার পূরুত্ব $ \\frac{d}{2} $ .তাহলে $ \\therefore C_{1}=\\frac{\\epsilon_{0} A}{\\frac{d}{4}}=4 C \\because C_{p}=\\frac{4 C}{2}=2 C $ ধাতব পাতটি মাঝখানে না রেখে যেকোনো স্থানে রাখলেও কার্যকর বায়ুস্তরের পুরুত্ব $d - d/2 = d/2$ হওয়ায় নতুন ধারকত্ব সর্বদা $C' = 2C$ হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q6",
          "sourceTag": "DU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "$2 \\mu \\mathrm{F}$ ধারকত্বের একটি বর্তনী $2000 \\mathrm{~V}$ বিভব পার্থক্য প্রয়োগের পর ধারকে সঞ্চিত শক্তির পরিমাণ কত J?",
          "options": [
            "8",
            "6",
            "4",
            "2"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "ধারকের সঞ্চিত শক্তি $ U=\\frac{1}{2} c v^{2} $ ধারকত্ব, $ C=2 \\mu \\mathrm{F} $ $ =2 \\times 10^{-6} \\mathrm{~F} $ বিভব,$ V=2000 \\mathrm{~V} $ $ \\therefore U=\\frac{1}{2} \\times 2 \\times 10^{-6} \\times(2000)^{2} $ $ =4 \\mathrm{~J} $",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q7",
          "sourceTag": "GST A 22-23",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "1.0 $\\mu\\text{F}$, 100.0 $\\mu\\text{F}$ এবং 1000.0 $\\mu\\text{F}$ মানের তিনটি ধারককে শ্রেণি সমবায়ে যুক্ত করা হল এদের সমতুল্য ধারকত্ব—",
          "options": [
            "$C_s > 1000 \\text{ µF}$",
            "$ C_s < 1.0 , \\mu\\text{F} $",
            "C = 10 µF",
            "Cs> 100 µF"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "$ C_s = \\left(\\frac{1}{1} + \\frac{1}{100} + \\frac{1}{1000}\\right)^{-1} = 0.989 \\text{ }\\mu\\text{F} < 1 \\text{ }\\mu\\text{F} $ রোধ সমান্তরালে বা ধারক সিরিজে থাকলে তুল্য রোধ/তুল্য ধারকত্বের মান সব থেকে ছোটো মানের চেয়েও কম হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q8",
          "sourceTag": "JU A 24-25 [SET:4",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "a দৈর্ঘ্য বিশিষ্ট দুটি বর্গাকার পাত দিয়ে গঠিত ধারক যার পাত দুটির মধ্যবর্তী দূরত্ব d এবং d << a। ধারকের সমস্ত রৈখিক মাত্রা তিনগুণ করা হলে ধারকত্ব কতগুণ পরিবর্তন হবে?",
          "options": [
            "$\\frac{1}{3}$",
            "1",
            "3",
            "9"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "একটি সমান্তরাল পাত ধারকের ধারকত্ব, C = (εA)/d, যেখানে A হলো পাতের ক্ষেত্রফল এবং d হলো পাতগুলির মধ্যবর্তী দূরত্ব। যেহেতু পাতগুলি বর্গাকার এবং তাদের দৈর্ঘ্য a, তাই A = a²। সুতরাং, C = (εa²)/d। প্রশ্নানুসারে, ধারকের সমস্ত রৈখিক মাত্রা তিনগুণ করা হয়েছে। অর্থাৎ, নতুন দৈর্ঘ্য a' = 3a এবং নতুন দূরত্ব d' = 3d। নতুন ধারকত্ব হবে C' = (ε(a')²)/d' = (ε(3a)²)/(3d) = (ε9a²)/(3d) = 3(εa²)/d = 3C। অতএব, ধারকত্ব 3 গুণ বৃদ্ধি পাবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q9",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "বায়ুতে একটি ধারকের ধারকত্ব 10μF হলে কাঁচে ঐ ধারকের ধারকত্ব কত? কাঁচের ডাই ইলেকট্রিক ধ্রুবক 5।",
          "options": [
            "2μF",
            "0.5μF",
            "50μF",
            "100μF"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "একটি ধারকের ধারকত্ব, যখন কাঁচের মতো একটি ডাইইলেকট্রিক পদার্থ প্রয়োগ করা হয়, তা ঐ ডাইইলেকট্রিকের ধ্রুবকের দ্বারা গুণিত হয়। এখানে, বায়ুতে ধারকের ধারকত্ব $ C_0 = 10\\mu F $ এবং কাঁচের ডাইইলেকট্রিক ধ্রুবক $ k = 5 $। কাঁচে ঐ ধারকের ধারকত্ব $ C $ নির্ণয় করার জন্য, আমরা সূত্রটি প্রয়োগ করতে পারি: $ C = k \\times C_0 $ অতএব, $ C = 5 \\times 10\\mu F = 50\\mu F $ সুতরাং, কাঁচে ঐ ধারকের ধারকত্ব হবে $ 50\\mu F $। নির্বাচিত উত্তর: 50μF",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q10",
          "sourceTag": "BUP FST 19 20",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "সমান ধারকত্বের দুটি ধারকের সমান্তরাল সমবায়ে থাকাকালীন ধারকত্ব শ্রেণীবদ্ধ সমবায়ে থাকাকালীন ধারকত্বের কত গুণ হবে-",
          "options": [
            "2 গুণ",
            "3 গুণ",
            "4 গুণ",
            "6 গুণ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "ধারক দুটির ধারকত্ব $ =c_{1}+c_{2} $ সমান্তরাল সমবায়ের ক্ষেত্রে তুল্য ধারকত্ব: $$\\begin{aligned} c_P &= c_1 + c_2 \\\\ &= c_1 + c_1 \\\\ &= 2c_1 \\dots (i) \\end{aligned}$$ শ্রেনি সমবায়ের ক্ষেত্রে তুল্যধারকত্ব, $$\\begin{aligned} \\frac{1}{c_S} &= \\frac{1}{c_1} + \\frac{1}{c_2} = \\frac{1}{c_1} + \\frac{1}{c_1} = \\frac{2}{c_1} \\ \\Rightarrow C_S &= \\frac{c_1}{2} \\end{aligned}$$ i/ii $ \\frac{c_{p}}{c_{S}}=\\frac{2 c_{1}}{\\frac{c_{1}}{2}} $ বা, $ \\frac{c_{p}}{c_{s}}=4 $ বা, $c_p = 4 \\times c_s$, $\\therefore$ ৪ গুণ হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q11",
          "sourceTag": "DAT 8-9, JU A 13-14 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি সমান্তরাল পাত ধারকের প্রত্যেক পাতের ক্ষেত্রফল 1.5 x 106 mm2 এবং পাতদ্বয়ের মধ্যবর্তী দূরত্ব 2 mm। যদি বিভব পার্থক্য 60 V হয় তবে প্রত্যেক পাতের চার্জ কত C? (ε0= 8.854 x 10-12 F/m)",
          "options": [
            "1.56 x 10-9",
            "3.98 x 10-7",
            "4.82 x 10-9",
            "5.15 x 10-9"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "একটি সমান্তরাল পাত ধারকের চার্জ নির্ণয় করার জন্য আমাদের প্রথমে ধারকটির ধারকত্ব $ (C) $ বের করতে হবে এবং তারপর বিভব পার্থক্যের সাথে তা গুণ করতে হবে। এখানে দেওয়া আছে: প্রতিটি পাতের ক্ষেত্রফল, $ A = 1.5 \\times 10^6 \\text{ mm}^2 = 1.5 \\text{ m}^2 $ (যেহেতু $ 1 \\text{ m}^2 = 10^6 \\text{ mm}^2 $) পাতদ্বয়ের মধ্যবর্তী দূরত্ব, $ d = 2 \\text{ mm} = 2 \\times 10^{-3} \\text{ m} $ বিভব পার্থক্য, $ V = 60 \\text{ V} $ শূন্যস্থানের ভেদনযোগ্যতা, $ \\epsilon_0 = 8.854 \\times 10^{-12} \\text{ F/m} $ সমান্তরাল পাত ধারকের ক্ষেত্রে আমরা জানি, $ C = \\frac{\\epsilon_0 A}{d} $ মান বসিয়ে পাই: $ C = \\frac{8.854 \\times 10^{-12} \\times 1.5}{2 \\times 10^{-3}} $ $ C = 6.6405 \\times 10^{-9} \\text{ F} $ আমরা জানি, চার্জ $ Q = CV $ মান বসিয়ে পাই: $ Q = (6.6405 \\times 10^{-9}) \\times 60 $ $ Q = 3.9843 \\times 10^{-7} \\text{ C} $",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q12",
          "sourceTag": "BUP FST 18 19",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি সমান্তরাল পাত ধারককে চার্জিত করার পর ব্যাটারি খুলে ফেলা হলাে। এ অবস্থায় ধারকটিতে সঞ্চিত শক্তির পরিমাণ U0 । পাত দুটির দূরত্ব যদি দ্বিগুণ করা হয়, তবে ধারকে সঞ্চিত শক্তি কত গুণ হবে?",
          "options": [
            "U0/2",
            "U0/4",
            "2U0",
            "4U0"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "আমরা জানি, $ U=\\frac{1}{2} \\frac{Q^{2}}{C} $ এখানে ব্যাটারি খুলে ফেললে দুই প্রান্তে চার্জ ফিক্সড। $ U=\\frac{1}{2} \\frac{Q^{2}}{C}=\\frac{1}{2} \\frac{Q^{2}}{\\frac{A \\varepsilon_{o}}{d}}=\\frac{1}{2}\\left(\\frac{Q^{2}}{A} \\varepsilon_{o}\\right) d $ এখানে শক্তি দূরত্বের সমানুপাতিকঃ দূরত্ব দ্বিগুণ করলে শক্তি দ্বিগুণ হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q13",
          "sourceTag": "DU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "সমান ধারকত্বের 4টি ধারকের শ্রেণী সমবায়ে থাকাকালীন সমতুল ধারকত্ব তাদের সমান্তরাল থাকা কালিন সমতুল ধারকত্বের কত গুণ-",
          "options": [
            "4",
            "8",
            "16",
            "2"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "শ্রেণী সমবায়ে 4টি ধারকের সমতুল্য ধারকত্ব, $ \\frac{1}{C_S} = \\frac{1}{C} + \\frac{1}{C} + \\frac{1}{C} + \\frac{1}{C} = \\frac{4}{C} $ বা, $ C_S = \\frac{C}{4} $ সমান্তরাল সমবায়ে 4টি ধারকের সমতুল্য ধারকত্ব, $ \\begin{aligned} C_P &= C + C + C + C \\\\ &= 4C \\end{aligned} $ $ \\begin{aligned} \\therefore \\frac{C_P}{C_S} &= \\frac{4C}{\\frac{C}{4}} \\\\ &= 4C \\times \\frac{4}{C} \\\\ &= 16 \\end{aligned} $ গুরুত্বপূর্ণ উত্তর-কুঞ্জি ত্রুটি! প্রশ্নে \"শ্রেণী সমবায়ে থাকাকালীন সমতুল ধারকত্ব তাদের সমান্তরাল থাকা কালিন সমতুল ধারকত্বের কত গুণ\" চাওয়া হয়েছে। এখানে $C_S = C/4$ এবং $C_P = 4C$ হওয়ায় সঠিক উত্তর $\\frac{C_S}{C_P} = \\frac{1}{16}$। Chorcha-র ব্যাখ্যায় উল্টো $\\frac{C_P}{C_S} = 16$ বের করে অপশন (গ) 16 দাগানো হয়েছে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q14",
          "sourceTag": "BUP FST 18 19",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি সমান্তরাল পাত ধারকের একক আয়তনে সঞ্চিত স্থিতিশক্তির একক কোনটি?",
          "options": [
            "N/m3",
            "joule/m3",
            "joule/m2",
            "N/m3"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "শক্তির একক=জুল আর, একক আয়তনে শক্তি=জুল/মিটার3 আবার , জুল=নিউটন*মিটার লিখে দেখান থেকে আরেকটি একক পাওয়া যায়=নিউটন/মিটার2 অপশন (ক) ও (ঘ) হুবহু একই (N/m3); সঠিক উত্তর (খ) joule/m3।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q15",
          "sourceTag": "CU-A 19-20 Set-1",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "কোন গোলাকার পরিবাহির ধারকত্ব 1F হলে এর ব্যাসার্ধকত?",
          "options": [
            "1m",
            "9 x 109 m",
            "9 x 105 m",
            "9 x 1011 m"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "কোনো গোলাকার পরিবাহীর ধারকত্ব $C$ হলে, এর ব্যাসার্ধ $r$ এর সাথে সম্পর্কটি হলো: $C = 4 \\pi \\epsilon_0 r$ এখানে, $\\epsilon_0$ হলো শূন্যস্থানের ভেদনযোগ্যতা, যার মান $8.854 \\times 10^{-12} \\text{ F/m}$। প্রশ্নমতে, ধারকত্ব $C = 1 \\text{ F}$। এখন আমরা $r$ এর জন্য সমাধান করব: $r = \\frac{C}{4 \\pi \\epsilon_0}$ আমরা জানি, $\\frac{1}{4 \\pi \\epsilon_0} = 9 \\times 10^9 \\text{ N m}^2 \\text{ C}^{-2}$ (বা $\\text{m/F}$)। সুতরাং, $r = 1 \\text{ F} \\times 9 \\times 10^9 \\text{ m/F}$ $r = 9 \\times 10^9 \\text{ m}$ অতএব, গোলাকার পরিবাহীর ধারকত্ব 1F হলে এর ব্যাসার্ধ $9 \\times 10^9 \\text{ m}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q16",
          "sourceTag": "JU A 2024-25 Set 13",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "$ 2 \\mu \\mathrm{~F}, 4 \\mu \\mathrm{~F} $, এবং $ 5 \\mu \\mathrm{~F} $ ধারকত্ব বিশিষ্ট তিনটি ধারক শ্রেণি সমবায়ে সংযোগ করা হলো। এদের সমতুল্য ধারকত্ব হবে-",
          "options": [
            "$ 0.95 \\mu \\mathrm{~F} $",
            "$ 11 \\mu \\mathrm{~F} $",
            "$ 1.05 \\mu \\mathrm{~F} $",
            "$ 1.33 \\mu \\mathrm{~F} $"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "$ \\mathrm{C}_{\\mathrm{p}}=\\left(2^{-1}+4^{-1}+5^{-1}\\right)^{-1}=1.05 \\mathrm{uF} $",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q17",
          "sourceTag": "JU A 23-24 SET-M",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "তিনটি ধারকের শ্রেণিবদ্ধ বিন্যাসের মোট ধারকত্ব 1 µF। দুইটি ধারকের মান যথাক্রমে 3 µF ও 6 µF হলে তৃতীয়টির মান কত?",
          "options": [
            "$ 9 \\mu \\mathrm{~F} $",
            "$ 3 \\mu \\mathrm{~F} $",
            "$ 2 \\mu \\mathrm{~F} $",
            "$ 18 \\mu \\mathrm{~F} $"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "$ \\frac{1}{\\mathrm{C}{\\mathrm{S}}}=\\frac{1}{3}+\\frac{1}{6}+\\frac{1}{\\mathrm{C}{3}} \\Rightarrow \\frac{1}{1}=\\frac{1}{3}+\\frac{1}{6}+\\frac{1}{\\mathrm{C}{3}} $ $ \\therefore \\mathrm{C}{3}=2 \\mu \\mathrm{~F} $.",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q18",
          "sourceTag": "JU A 23-24 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "দুটি ধারক শ্রেণি সমবায়ে যুক্ত করলে তুল্যধারকত্ব $2.4 \\text{ μF}$ হয়। একটি ধারকের ধারকত্ব $6 \\text{ μF}$ হলে অন্যটির ধারকত্ব কত হবে?",
          "options": [
            "$3 \\text{ μF}$",
            "$4 \\text{ μF}$",
            "$2 \\text{ μF}$",
            "$6 \\text{ μF}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "দুটি ধারকের একটি শ্রেণি সমবায় সার্কিট ডায়াগ্রাম দেখানো হয়েছে। প্রথম ধারকের ধারকত্ব $6 \\text{ μF}$ এবং দ্বিতীয় ধারকের ধারকত্ব $\\text{C}_2$ লেখা আছে। $ \\frac{1}{\\text{C}_{\\text{eq}}} = \\frac{1}{6} + \\frac{1}{\\text{C}_2} \\Rightarrow \\frac{1}{2.4} = \\frac{1}{6} + \\frac{1}{\\text{C}_2} \\Rightarrow \\text{C}_2 = 4 \\text{ μF} $",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q19",
          "sourceTag": "JU A 23-24 SET-L",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "4 µF ও 5 µ Fএর দুটি ধারক শ্রেণীতে সংযুক্ত। এই সমবায়কে 900V বিভব পার্থক্যের একটি উৎসের সাথে সংযুক্ত করলে সঞ্চিত শক্তি হবে-",
          "options": [
            "0.9j",
            "9j",
            "90j",
            "0.009j"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "এখানে, $ \\begin{array}{l}c_{1}=4 \\mu F \\\\ c_{2}=5 \\mu F\\end{array} $ শ্রেণিতে সংযুক্ত তাই তুল্য ধারকত্ব , $ \\begin{array}{l} \\frac{1}{c_{S}}=\\frac{1}{c_{1}}+\\frac{1}{c_{2}} \\ \\Rightarrow \\frac{1}{c_{S}}=\\frac{1}{4}+\\frac{1}{5} \\ \\Rightarrow \\frac{1}{c_{S}}=\\frac{5+4}{20} \\ \\Rightarrow \\quad c_{S}=\\frac{20}{9} \\mathrm{MF} \\\\ =\\frac{20 \\times 10^{-6}}{9} \\mathrm{~F}\\end{array} $ V = বিভব পার্থক্য =900V সঞ্চিত শক্তি, $ \\begin{aligned} U & =\\frac{1}{2} C_{S} V^{2} \\\\ & =\\frac{1}{2} \\times \\frac{20}{9} \\times 10^{-6} \\times(900)^{2} \\\\ & =0.9 \\mathrm{~J}\\end{aligned} $",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q20",
          "sourceTag": "RU C 20-21 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "4 μF এর 5 টি ধারক সিরিজ সংযোগ করা হলো। তাদের সমতুল্য ধারকত্ব হচ্ছে—",
          "options": [
            "0.5 μF",
            "0.8 μF",
            "1 μF",
            "20 μF"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "$C_s = (4^{-1} + 4^{-1} + 4^{-1} + 4^{-1} + 4^{-1})^{-1} = 0.8 \\text{ μF}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q21",
          "sourceTag": "JU A 23-24 SET-Q",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "1μF ধারকত্বের কোন ধারক 100V বিশিষ্ট কোন বিদ্যুৎ উৎসের সাথে সংযুক্ত করলে ধারকে সঞ্চিত আধান কত কুলম্ব হবে?",
          "options": [
            "10-4",
            "10-3",
            "10-2",
            "10-1"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "$ \\mathrm{Q}=\\mathrm{CV}=1 \\times 10^{-6} \\times 100=10^{-4} $",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q22",
          "sourceTag": "CU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "4 μF ধারকত্ব বিশিষ্ট একটি ধারককে 9.0V ব্যাটারী দ্বারা চার্জিত করলে এতে সঞ্চিত শক্তির পরিমাণ -",
          "options": [
            "1.82×10^-5 J",
            "1.6×10^-4 J",
            "1.72×10^-5 J",
            "1.62×10^-5 J"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "এখানে, C = ধারকত্ব $$\\begin{array}{l}=4 \\mu \\mathrm{F} \\\\ =4 \\times 10^{-6} \\mathrm{~F}\\end{array}$$ বিভব, $V = 9,\\mathrm{V}$ সঞ্চিত শক্তি, $$\\begin{aligned} U &= \\frac{1}{2} \\mathrm{eV}^2 \\\\ &= \\frac{1}{2} \\times 4 \\times 10^{-6} \\times 9^2 \\\\ &= 1.6 \\times 10^{-4},\\mathrm{J} \\end{aligned}$$ ব্যাখ্যায় OCR ত্রুটি: $U = \\frac{1}{2}\\mathrm{eV}^2$-এর পরিবর্তে $U = \\frac{1}{2}CV^2$ হবে; সঠিক মান $1.62 \\times 10^{-4},\\mathrm{J} \\approx 1.6 \\times 10^{-4},\\mathrm{J}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q23",
          "sourceTag": "CU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি সুষম তড়িৎ ক্ষেত্রে $25 \\mathrm{~cm}$ ব্যবধানে অবস্থিত দু’টি বিন্দুর বিভব পার্থক্য $150 \\mathrm{~V}$ । তড়িৎ ক্ষেত্রের প্রাবল্য কত?",
          "options": [
            "$60 \\mathrm{Vm}^{-1}$",
            "$600 \\mathrm{Vm}^{-1}$",
            "$60 \\mathrm{Vm}$",
            "$600 \\mathrm{Vm}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "এখানে, V = বিভব পার্থক্য E = তড়িৎ প্রাবল্য d = দূরত্ব আমরা জানি, বিভব ও প্রাবল্যের মধ্যে সম্পর্ক: $$\\begin{array}{l} V=E d \\ \\Rightarrow E=\\frac{V}{d} \\end{array}$$ এখন, $$E=\\frac{150 \\mathrm{~V}}{25 \\times 10^{-2}}=600 \\mathrm{Vm}^{-1}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q24",
          "sourceTag": "CU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "ধারকের ক্ষেত্রে কোনটি সঠিক?",
          "options": [
            "$W=\\frac{1}{2}CV$",
            "$W = \\frac{1}{2}V^2C$",
            "$W=\\frac{1}{2}C^2V$",
            "$W=\\frac{1}{2}QV^2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "ধারকে সঞ্চিত শক্তির সূত্র হতে বলা যায়, $W = \\frac{1}{2}CV^2$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q25",
          "sourceTag": "MBSTU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "তিনটি ধারকের ধারকত্ব যথাক্রমে 2μF, 3μF এবং 6μF। সমান্তরাল সমবায়ে এদের তুল্য ধারকত্ব কত?",
          "options": [
            "1μF",
            "11μF",
            "6μF",
            "7μF"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "আমরা জানি, সমান্তরাল সমবায়ে তুল্য ধারকত্ব, $\\mathrm{C}{\\mathrm{req}}=\\mathrm{C}{1}+\\mathrm{C}{2}+\\mathrm{C}{3}+\\ldots\\ldots+\\mathrm{C}{\\mathrm{n}}$ এখন, প্রশ্ন অনুযায়ী ধারকগুলো সমান্তরাল সমবায়ে আছে। $\\therefore C{\\text{req}} = (2+3+6) \\mu F = 11\\mu F$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q26",
          "sourceTag": "CU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "5 μF ও 20 μF - এর দুটি ধারককে শ্রেণী সমবায়ে রেখে তৃতীয় একটি ধারকের সাথে সমান্তরালে যুক্ত করা হল। তুল্য ধারকত্বের মান 16 μF হলে, তৃতীয় ধারকটির মান কত?",
          "options": [
            "3 μF",
            "12 μF",
            "41 μF",
            "20 μF"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "$$\\begin{aligned} c= & \\left(5^{-1}+20^{-1}\\right)^{-1}+x \\ \\Rightarrow 16 & =4+x \\\\ x & =12 \\mu \\mathrm{F}\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q27",
          "sourceTag": "RU C 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি 5V ব্যাটারী 5Ω ও 5μF ধারকের সাথে শ্রেণী সমবায়ে যুক্ত আছে, সংযোগের 15 মিনিট পরে রোধের দুই প্রান্তের বিভব পার্থক্য হবে-",
          "options": [
            "5V",
            "2.5V",
            "10V",
            "0V"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "15 মিনিট পরে রোধের দুই প্রান্তের বিভব পার্থক্য প্রায় 0V হবে। কারণ ধারকটি সম্পূর্ণ চার্জিত হয়ে যাবে এবং এর মাধ্যমে কোনো কারেন্ট প্রবাহিত হবে না। DC সার্কিটে একটি ক্যাপাসিটর বা ধারক চার্জ হতে সময় লাগে মোটামুটি $5\\tau = 5 \\times RC$ অর্থাৎ, এ সার্কিটে ধারক চার্জিত হয়েছে $= 5 \\times 5 \\times 5 \\times 10^{-6}$ s $= 1.25 \\times 10^{-4}$ s বুঝতেই পারছ অনেক কম সময় প্রয়োজন হয়। ইন্টারমিডিয়েট লেভেলে তাই ধারক চার্জিত হবার সময় - concept টা জরুরি নয়, ধারককে DC সার্কিটে সবসময় open circuit হিসেবে ভাবতে হবে। একটি DC সার্কিটে ধারক চার্জিত হয়ে যাবার পর এটি open circuit এর ন্যায় কাজ করে। ফলে উল্লেখিত সার্কিটে কোনো বিদ্যুৎ প্রবাহিত হবে না। আমরা জানি, বিদ্যুৎ তখনই প্রবাহিত হয় না, যখন দুটি বিন্দুর মাঝে কোনো বিভব পার্থক্য না থাকে। যেহেতু রোধের মধ্য দিয়ে কোনো কারেন্ট যাচ্ছে না, তাই এর দুপ্রান্তের বিভব পার্থক্য ০।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q28",
          "sourceTag": "RU C 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি পরিবাহকের ধারকত্ব 40 F হলে এতে কত চার্জ প্রদান করলে এর বিভব 8 V হবে?",
          "options": [
            "280 C",
            "300 C",
            "320 C",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "এখানে, বিভব পার্থক্য, $V = 8,\\mathrm{V}$; ধারকত্ব, $C = 40,\\mathrm{F}$ Q পরিমাণ চার্জ প্রদান করতে হবে। আমরা জানি, $$\\begin{aligned} Q & =C V \\\\ & =40 \\times 8 \\\\ & =320 C \\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q29",
          "sourceTag": "MAT 5-6, JU A 20-21 SET C",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "3uF ও 6uF ধারকত্ব বিশিষ্ট দুটি ধারকের শ্রেণী সমবায়ে সাজালে তুল্য ধারকত্বের মান কত?",
          "options": [
            "2uF",
            "3uF",
            "4uF",
            "9uF"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "শ্রেণী সমবায়ে তুল্য ধারকত্ব, $$\\begin{array}{l} \\frac{1}{c_{s}}=\\frac{1}{c_{1}}+\\frac{1}{c_{2}}+\\frac{1}{c_{3}}+\\ldots .+\\frac{1}{c_{n}} \\ \\therefore \\frac{1}{c_{s}}=\\left(\\frac{1}{3}+\\frac{1}{6}\\right) \\Rightarrow C_{s}=2 \\mu F \\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q30",
          "sourceTag": "CU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "$5\\mu F$এর 5টি ধারক সিরিজ সংযোগে যুক্ত করা হলো। ঐ ধারকগুলোর সমতুল্য ধারকত্ব হচ্ছে-",
          "options": [
            "$5µF$",
            "$4µF$",
            "$10µF$",
            "$1µF$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "$$\\frac{1}{C_{s}}=\\left(\\frac{1}{5}+\\frac{1}{5}+\\frac{1}{5}+\\frac{1}{5}+\\frac{1}{5}\\right) \\Rightarrow C_{s}=1 \\mu F$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q31",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "4.7µF মানের একটি ধারকের বিভব দুই প্রান্তের বিভব +12V বাড়িয়ে +24V করা হলে ধারকের সঞ্চিত শক্তি-",
          "options": [
            "ধনাত্বক পাতে বাড়বে",
            "ঋণাত্বক পাতে বাড়বে",
            "পাতের মধ্যে বৈদ্যুতিক ক্ষেত্রে জমা হবে",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "একটি ধারকের সঞ্চিত শক্তি $(U = \\frac{1}{2}CV^2)$ নির্দিষ্ট কোনো একটি পাতের ওপর জমে থাকে না; বরং ধারকের দুই পাতের মধ্যবর্তী স্থানে সৃষ্ট বৈদ্যুতিক ক্ষেত্রে (Electric Field) শক্তি সঞ্চিত হয়। বিভব পার্থক্য $+12\\text{V}$ থেকে বাড়িয়ে $+24\\text{V}$ করলে পাত দুটির মধ্যে বৈদ্যুতিক ক্ষেত্র আরও শক্তিশালী হয় এবং সঞ্চিত শক্তির পরিমাণও বেড়ে যায়।",
            "steps": [
              "গ (পাতের মধ্যে বৈদ্যুতিক ক্ষেত্রে জমা হবে): সঠিক। ধারকের মূল কাজই হলো দুই পাতের মধ্যবর্তী বৈদ্যুতিক ক্ষেত্রে শক্তি সঞ্চয় করা।",
              "ক (ধনাত্মক পাতে বাড়বে) ও খ (ঋণাত্মক পাতে বাড়বে): সঠিক নয়। বিভব বাড়লে পাত দুটিতে আধানের পরিমাণ বাড়ে ঠিকই, কিন্তু সঞ্চিত শক্তি কোনো একক পাতে জমা থাকে না।",
              "ঘ (কোনটিই নয়): সঠিক নয়। যেহেতু 'গ' সঠিক, তাই এটি প্রযোজ্য নয়।"
            ]
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q32",
          "sourceTag": "JU A 19-20 SET-C",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "সমান্তরাল পাত ধারকের ধারকত্ব বাড়বে যদি দুই পাতের মধ্যবর্তী স্থানটি-",
          "options": [
            "বায়ু শূন্য করা হয়",
            "বায়ু চলাচল বাড়িয়ে দেওয়া হয়",
            "ডাই ইলেকট্রিক দিয়ে পূর্ণ করা হয়",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "$$\\begin{aligned} c & =\\frac{\\epsilon A}{d} \\\\ c & =\\frac{K \\epsilon_{0} A}{d} \\ \\therefore c & \\propto K\\end{aligned}$$ তাই ডাই ইলেক্ট্রিক ধ্রুবক বেশি হলে ধারকত্ব বাড়ে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q33",
          "sourceTag": "JU A 19-20 SET P",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "সমান্তরাল পাত ধারকের দুটি পাতের মধ্যবর্তী স্থান একটি ডাই-ইলেক্ট্রিক দ্বারা পূর্ণ করায় ধারকত্ব 5μF থেকে বেড়ে 60μF হয়। ডাই-ইলেক্ট্রিকটির পরাবৈদ্যুতিক ধ্রুবকের মান হবে-",
          "options": [
            "65",
            "55",
            "12",
            "10"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "পরাবৈদ্যুতিক ধ্রুবকের মান = 60μF / 5μF = 12",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q34",
          "sourceTag": "RU C 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি ধারকের দুই পাতের মধ্যে বিভব পার্থক্য $3V$ এবং ধারকের সঞ্চিত শক্তি $X$। ধারকের বিভব পার্থক্য বৃদ্ধি করে $9V$, করা হলে,সঞ্চিত শক্তি বৃদ্ধি পেয়ে কত হবে ?",
          "options": [
            "$3X$",
            "$6X$",
            "$9X$",
            "$27X$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "প্রাথমিক অবস্থায় সঞ্চিত শক্তি, $U_1 = \\frac{1}{2}QV$ বিভব পার্থক্য $3V$ করা হলে সঞ্চিত শক্তি, $U_2 = \\frac{1}{2}Q(3V)$ $= 3 \\cdot \\frac{1}{2}QV$ $= 3 U_1$ গুরুত্বপূর্ণ উত্তর-কুঞ্জি ও সূত্রের ত্রুটি! নির্দিষ্ট ধারকত্ব $C$-এর ধারকের বিভব পার্থক্য $3,\\mathrm{V}$ থেকে বাড়িয়ে $9,\\mathrm{V}$ (৩ গুণ) করলে আধান $Q = CV$-ও ৩ গুণ হয়; তাই সঠিক সূত্র $U = \\frac{1}{2}CV^2 \\propto V^2$ অনুযায়ী সঞ্চিত শক্তি $3^2 = 9$ গুণ, অর্থাৎ $9X$ (অপশন গ) হবে। Chorcha ভুলবশত $Q$-কে ধ্রুবক ধরে $U = \\frac{1}{2}QV$ ব্যবহার করে অপশন (ক) 3X দাগিয়েছে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q35",
          "sourceTag": "DU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি সমান্তরাল পাত ধারকের মধ্যবর্তী দূরত্ব ও পাতদ্বয়ের ক্ষেত্রফল দুই গুণ বৃদ্ধি করলে ধারকত্ব কি হবে?",
          "options": [
            "2 গুণ বাড়বে",
            "2 গুণ কমবে",
            "4 গুণ বাড়বে",
            "অপরিবর্তিত থাকবে"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "ধারকত্ব, $C = \\frac{AG_0}{d}$। এখানে, $A =$ পাতদ্বয়ের ক্ষেত্রফল, $d =$ পাতদ্বয়ের মধ্যবর্তী দূরত্ব, $A_1 = 2A_1$, $d_2 = 2d_1$। এখন $c \\propto \\frac{A}{d}$ বা, $\\frac{C_1}{C_2} = \\frac{A_1}{A_2} \\times \\frac{d_2}{d_1}$ বা, $\\frac{C_{2}}{C_{1}}=\\frac{A_{2}}{A_{1}} \\times \\frac{d_{1}}{d_{2}}$ বা, $C_{2}=\\left(\\frac{2 A_{1}}{A_{1}} \\times \\frac{d_{1}}{2 d_{1}}\\right) C_{1}$ বা, $c_{2}=c_{1}$ $\\therefore$ একই থাকবে। ব্যাখ্যায় OCR ত্রুটি: $AG_0$-এর পরিবর্তে $A\\epsilon_0$ এবং $A_1 = 2A_1$-এর পরিবর্তে $A_2 = 2A_1$ হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q36",
          "sourceTag": "RU C 13-14",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি স্থির দূরত্বে রাখা সমান্তরাল পাত ধারকের ধারকত্ব তার উপর প্রযুক্ত বিদ্যুৎ বিভবের-",
          "options": [
            "সমানুপাতিক",
            "ব্যস্তানুপাতিক",
            "বর্গানুপাতিক",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "পরিবাহীর ধারকত্ব যে যে বিষয়ের ওপর নির্ভর করে ধারকত্বের সংজ্ঞা অনুসারে, C = Q/V। কাজেই নির্দিষ্ট পরিমাণ চার্জের দরুন কোনো পরিবাহীর বিভব যে যে কারণে পরিবর্তিত হয়, সেসব কারণে তার ধারকত্বও পরিবর্তিত হবে। কারণগুলো নিম্নরূপ--- (ক) পরিবাহীর ক্ষেত্রফল : ক্ষেত্রফল যত বৃদ্ধি পায় পরিবাহীর ধারকত্ব তত বেড়ে যায়। গোলাকার পরিবাহীর ক্ষেত্রে আমরা জানি C = 4πε₀kr। সুতরাং ব্যাসার্ধ r বৃদ্ধি পেলে তার ক্ষেত্রফল এবং সাথে সাথে ধারকত্ব C বৃদ্ধি পাবে। এটি সাধারণভাবে সব পরিবাহীর ক্ষেত্রে সত্য। (খ) পরিবাহীর মধ্যবর্তী মাধ্যম : পরিবাহীর মধ্যবর্তী মাধ্যমের পরাবৈদ্যুতিক ধ্রুবকের ওপর তার ধারকত্ব নির্ভর করে। অপেক্ষাকৃত উচ্চ পরাবৈদ্যুতিক ধ্রুবকসম্পন্ন মাধ্যমে পরিবাহীর ধারকত্ব বেশি হয় এবং নিম্ন পরাবৈদ্যুতিক ধ্রুবকসম্পন্ন মাধ্যমে পরিবাহীর ধারকত্ব কম হয়। একটি পরিবাহীর ধারকত্ব শূন্য স্থানে বা বায়ুতে C₀ এবং k পরাবৈদ্যুতিক ধ্রুবকসম্পন্ন মাধ্যমে Cₖ হলে সমীকরণ (2.42) হতে দেখানো যায় যে, $k = \\frac{C_k}{C_0} =$ (কোনো মাধ্যমে একটি পরিবাহীর ধারকত্ব) / (শূন্যস্থানে বা বায়ুতে ওই পরিবাহীর ধারকত্ব) ... ... (2.44) (গ) পাতদ্বয়ের মধ্যবর্তী দূরত্ব : সমান্তরাল পাত ধারকের মধ্যবর্তী দূরত্ব বৃদ্ধি পেলে ধারকত্ব কমে এবং দূরত্ব কমলে ধারকত্ব বৃদ্ধি পায়। (ঘ) অপর কোনো পরিবাহী বা ভূ-সংযুক্ত পরিবাহীর সান্নিধ্য : চার্জগ্রস্ত পরিবাহীর নিকটে অন্য কোনো চার্জশূন্য বা ভূ-সংযুক্ত পরিবাহী থাকলে বৈদ্যুতিক আবেশের দরুন পরীক্ষাধীন পরিবাহীর ধারকত্ব বৃদ্ধি পাবে। কিন্তু পরীক্ষাধীন চার্জগ্রস্ত পরিবাহীর নিকটে সম-জাতীয় চার্জগ্রস্ত বস্তু থাকলে, পরীক্ষাধীন পরিবাহীর ধারকত্ব হ্রাস পাবে এবং বিপরীত জাতীয় চার্জগ্রস্ত বস্তু থাকলে তার ধারকত্ব বৃদ্ধি পাবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q37",
          "sourceTag": "JU A 16-17 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি সমান্তরাল পাত ধারককে আহিত করার পর ব্যাটারী থেকে বিমুক্ত করা হলো, যদি ধারকের পাত দুটি একটি অন্তরকের হাতল দ্বারা দূরে সরানো হয়, তবে -",
          "options": [
            "ধারকের আধান বৃদ্ধি পাবে",
            "পাত দুটির বিভব পার্থক্য বৃদ্ধি পাবে",
            "ধারকত্ব বৃদ্ধি পাবে",
            "ধারকে সঞ্চিত শক্তি হ্রাস পাবে"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "আধান (Q) অপরিবর্তিত থাকবে, যেহেতু ধারকটিকে আহিত করার পর ব্যাটারি থেকে বিমুক্ত (Disconnect) করা হয়েছে, তাই নতুন করে আধান আসার বা চলে যাওয়ার কোনো পথ নেই। ফলে আধান ধ্রুবক থাকবে। (তাই 'ক' ভুল) ধারকত্ব (C) হ্রাস পাবে, সমান্তরাল পাত ধারকের ধারকত্বের সূত্র হলো: $C = \\frac{\\epsilon_0 A}{d}$। এখানে, $d$ হলো পাত দুটির মধ্যবর্তী দূরত্ব। যেহেতু হাতল দিয়ে পাত দুটিকে দূরে সরানো হচ্ছে, তাই $d$ বৃদ্ধি পাচ্ছে। আর $d$ বৃদ্ধি পেলে ধারকত্ব $C$ হ্রাস পায়। (তাই 'গ' ভুল) বিভব পার্থক্য (V) বৃদ্ধি পাবে, আমরা জানি, $Q = CV$ বা $V = \\frac{Q}{C}$। যেহেতু আধান $Q$ স্থির এবং ধারকত্ব $C$ কমে যাচ্ছে, তাই ভগ্নাংশের মান অনুযায়ী বিভব পার্থক্য $V$ বৃদ্ধি পাবে। (অর্থাৎ 'খ' সঠিক) সঞ্চিত শক্তি (U) বৃদ্ধি পাবে, সঞ্চিত শক্তির সূত্র: $U = \\frac{Q^2}{2C}$। যেহেতু $C$ হ্রাস পাচ্ছে, তাই সঞ্চিত শক্তি $U$ বৃদ্ধি পাবে। কারণ পাত দুটিকে একে অপরের আকর্ষণ বলের বিরুদ্ধে দূরে সরাতে বাইরে থেকে কাজ করতে হয়, যা শক্তি হিসেবে জমা হয়। (তাই 'ঘ' ভুল)",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q38",
          "sourceTag": "RU H 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "1.2 তড়িৎ মাধ্যাঙ্ক বিশিষ্ট মাধ্যমে 12cm ব্যাসার্ধের একটি গোলাকার ধাতব পরিবাহীর ধারকত্ব হচ্ছে-",
          "options": [
            "$16 \\times 10^{-9} F$",
            "$16 \\times 10^{-12} F$",
            "$16 \\times 10^{-13} F$",
            "$10 \\times 10^{-13} F$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "গোলকের ক্ষেত্রে ধারকত্ব, $$\\begin{aligned} C &= 4\\pi\\epsilon_0 Kr \\\\ &= 4 \\times 3.14 \\times 8.854 \\times 10^{-12} \\times 1.2 \\times 0.12 \\\\ &= 16 \\times 10^{-12},\\mathrm{F} \\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q39",
          "sourceTag": "JU A 15-16 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "$4\\mu F$এর 4টি ধারক সিরিজে সংযোগ করা হলো । তাদের সমতুল্য ধারকত্ব হচ্ছে—",
          "options": [
            "$1\\mu F$",
            "$2\\mu F$",
            "$4\\mu F$",
            "$16\\mu F$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "সিরিজে সংযুক্ত ধারকের তুল্য ধারকত্ব, $$\\begin{aligned} C_{s} & =\\left(\\frac{1}{c_{1}}+\\frac{1}{e_{2}}+\\frac{1}{e_{3}}+\\ldots+\\frac{1}{c_{n}}\\right)^{-1} \\\\ & =\\left(\\frac{1}{4}+\\frac{1}{4}+\\frac{1}{4}+\\frac{1}{4}\\right)^{-1} \\\\ & =1 \\mu \\mathrm{F}\\end{aligned}$$ ব্যাখ্যায় OCR ত্রুটি: $e_2, e_3$-এর পরিবর্তে $c_2, c_3$ হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q40",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি ধারকের ধারকত্বের মান অপরটির মানের অর্ধেক হলে তাদের সমান্তরাল সমবায়ে থাকাকালীন তূল্য ধারকত্ব শ্রেণী সমবায়ে থাকাকালীন তূল্য ধারকত্বের কতগুণ হবে?",
          "options": [
            "2 গুণ",
            "4.5গুণ",
            "3.5গুণ",
            "2.5গুণ"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "একটি ধারকের ধারকত্বের মান অপরটির মানের অর্ধেক হলে তাদের সমান্তরাল সমবায়ে থাকাকালীন তূল্য ধারকত্ব শ্রেণী সমবায়ে থাকাকালীন তূল্য ধারকত্বের 4.5 গুণ হবে। ধরি, $2\\text{C}$ ও $\\text{C}$ $c_{p} = 3\\text{C}$ $c_{s} = \\frac{2}{3}~\\text{C}$ $\\frac{c_{p}}{c_{s}} = \\frac{3c}{\\frac{2}{3} c}$ $\\Rightarrow c_{p} = \\frac{9}{2}~c_{s}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q41",
          "sourceTag": "RU H 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি পরিবাহিতে 10 কুলম্ব চার্জ প্রদান করায় এর বিভব 2V হলো। পরিবাহীর ধারকত্ব কত হবে?",
          "options": [
            "5 F",
            "1/5 F",
            "20 F",
            "1/20 F"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "$$C=\\frac{Q}{V}=\\frac{10}{2}=5 F$$ c = ধারকত্ব Q = চার্জ v = ভোল্ট",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q42",
          "sourceTag": "JU A 14-15 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "$1\\mu F,\\ 2\\mu F$এবং$4\\mu F$ধারকত্ব বিশিষ্ট তিনটি ধারকের শ্রেণি সমবায়ে সংযোগ দেওয়া হলো। এদের সমতূল্য ধারকত্ব হবে-",
          "options": [
            "$7\\mu F$",
            "$2.63\\mu F$",
            "$1.75\\mu F$",
            "$0.57\\mu F$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "$$C_s=\\left(\\frac{1}{1}+\\frac{1}{2}+\\frac{1}{4}\\right)^{-1}=\\left(\\frac{4+2+1}{4}\\right)^{-1}=\\left(\\frac{7}{4}\\right)^{-1}=0.57\\mu F$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q43",
          "sourceTag": "DU A 09-10",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি সমান্তরাল পাত ধারকের প্রত্যেক ক্ষেত্রফল 3 গুন বৃদ্ধি পেলে ও পাতদ্বয়ের মধ্যবর্তী দূরত্ব 6 গুন হ্রাস পেলে ধারকের ধারকত্ব কত হবে?",
          "options": [
            "18 গুণ বৃদ্ধি পাবে",
            "18 গুন হ্রাস পাবে",
            "2 গুণ বৃদ্ধি পাবে",
            "2 গুন হ্রাস পাবে"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "$C=\\frac{E A}{d}$ বৃদ্ধি $C \\propto \\frac{A}{d}$ $\\therefore C \\propto \\frac{3}{\\left(\\frac{1}{6}\\right)} \\Rightarrow C \\propto 18$ অর্থাৎ 18 গুণ বৃদ্ধি পাবে। ব্যাখ্যায় OCR ত্রুটি: $EA/d$-এর পরিবর্তে $\\frac{\\epsilon A}{d}$ হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q44",
          "sourceTag": "JU A 14-15 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "1000 V ব্যটারীর দুই প্রান্তে একটি ধারক যুক্ত করায় ধারকে 50 J শক্তি সঞ্চিত হলো। ধারকে সঞ্চিত চার্জের পরিমাণ কত?",
          "options": [
            "10 C",
            "1 C",
            "10^-1 C",
            "10^-2 C"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "$$U=\\frac{1}{2} Q V \\Rightarrow Q=\\frac{2 U}{V}=\\frac{2 \\times 50}{1000}=10^{-1} C$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q45",
          "sourceTag": "RU H 12-13",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি সমান্তরাল পাত ধারকের পাতদ্বয়ের মধ্যবর্তী দূরত্ব দ্বিগুণ হ্রাস ও পাতদ্বয়ের ক্ষেত্রফল দ্বিগুণ বৃদ্ধি করলে ধারকত্ব কতগুণ বৃদ্ধি পাবে?",
          "options": [
            "দ্বিগুণ",
            "তিনগুণ",
            "চারগুণ",
            "পূর্বের ন্যায় থাকবে"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "একটি সমান্তরাল পাত ধারকের ধারকত্বের সূত্র হলো: $$C = \\frac{\\epsilon A}{d}$$ যেখানে, C = ধারকত্ব $\\epsilon$ = পাতদ্বয়ের মধ্যবর্তী মাধ্যমের ভেদনযোগ্যতা A = পাতদ্বয়ের ক্ষেত্রফল d = পাতদ্বয়ের মধ্যবর্তী দূরত্ব প্রশ্ন অনুযায়ী, পাতদ্বয়ের মধ্যবর্তী দূরত্ব দ্বিগুণ হ্রাস করা হয়েছে, অর্থাৎ নতুন দূরত্ব হবে $d' = \\frac{d}{2}$। এবং পাতের ক্ষেত্রফল দ্বিগুণ বৃদ্ধি করা হয়েছে, অর্থাৎ নতুন ক্ষেত্রফল হবে $A' = 2A$। সুতরাং, পরিবর্তিত ধারকত্ব হবে: $$C' = \\frac{\\epsilon A'}{d'} = \\frac{\\epsilon (2A)}{\\frac{d}{2}} = \\frac{4\\epsilon A}{d}$$ এখন, নতুন ধারকত্ব (C') এবং প্রাথমিক ধারকত্ব (C) এর অনুপাত নির্ণয় করে পরিবর্তন বের করা যায়: $$\\frac{C'}{C} = \\frac{\\frac{4\\epsilon A}{d}}{\\frac{\\epsilon A}{d}} = 4 \\Rightarrow C' = 4C$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q46",
          "sourceTag": "RU H 11-12",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি বৃত্তাকার পৃষ্ঠতল বিশিষ্ট সমান্তরাল পাত ধারকের পৃষ্ঠতলের ব্যাস ও পাতদুটির মধ্যে দূরত্ব দুটিকেই দ্বিগুণ করা হলো। ধারকটির নতুন ধারকত্ব পূর্বের তুলনায়-",
          "options": [
            "একই থাকবে",
            "দ্বিগুণ হবে",
            "চারগুণ হবে",
            "অর্ধেক হবে"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "$$c=\\frac{A\\varepsilon_0}{d}=\\frac{\\pi r^2\\varepsilon_0}{d}=\\frac{\\pi\\left(2r\\right)^2\\varepsilon_0}{2d}=\\frac{\\pi 4r^2\\varepsilon_0}{2d}=\\frac{2\\pi r^2\\varepsilon_0}{d}=2c$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q47",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "সমান্তরাল ধারকের ধারকত্ব বৃদ্ধির জন্য-",
          "options": [
            "পাতদ্বয়ের ক্ষেত্রফল হ্রাস করা যেতে পারে",
            "পাতদ্বয়ের রোধ বৃদ্ধি করা যেতে পারে",
            "পাতদ্বয়ের মধ্যবর্তী দূরত্ব বৃদ্ধি করা যেতে পারে",
            "কোনোটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "ধারকের ধারকত্ব বৃদ্ধি করা যায়- (১) ধারকের পৃষ্ঠের ক্ষেত্রফল বাড়িয়ে (২) ধারকের পাতদ্বয়ের মধ্যকার দূরত্ব কমিয়ে (৩) পাতদ্বয়ের মধ্যে বেশি মানের ডাই-ইলেকট্রিক ধ্রুবকের পদার্থ স্থাপন করে এবং (৪) পাতদ্বয়ের যেকোনো একটিকে ভূ-সংযুক্ত করে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q48",
          "sourceTag": "RU H 10-11",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "কোন পরিবাহকের বিভব 1V বাড়াতে যদি 1C আধানের প্রয়োজন হয় তাহলে কি পরিবাহকের ধারকত্ব-",
          "options": [
            "1F",
            "1mF",
            "1μF",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "এখানে, q = আধান = 1C V = বিভব পার্থক্য = 1V ধারকত্ব, $$\\begin{aligned} C & =\\frac{Q}{V} \\\\ & =\\frac{1}{1} \\\\ & =1 F\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q49",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "দুইটি সমান ধারকত্বের ধারককে প্রথমে শ্রেণিতে ও পরে সমান্তরালে সংযুক্ত করা হলো। শ্রেণি ও সমান্তরাল সংযোগে তুল্য ধারকত্বের অনুপাত-",
          "options": [
            "$1:1$",
            "$4:1$",
            "$1:2$",
            "$1:4$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "$$C_p=C+C=2C$$ $$C_s=\\left(\\frac{1}{C}+\\frac{1}{C}\\right)^{-1}=\\frac{C}{2} \\quad \\therefore C_s:C_p=1:4$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q50",
          "sourceTag": "DU A 07-08",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি সমান্তরাল পাত ধারককে চার্জিত করার ফলে পাতদ্বয়ের মধ্যে বিভব পার্থক্য হল V। বিভব পার্থক্য কত হলে ধারকের সঞ্চিত শক্তি দ্বিগুণ হবে?",
          "options": [
            "$\\frac{1}{4}V$",
            "$\\frac{1}{2}V$",
            "$\\sqrt{2}V$",
            "$2V$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "ধারকের সঞ্চিত শক্তি, $U = \\frac{1}{2}CV^2 \\therefore u \\propto v^2$ $$\\left(\\frac{v_2}{v_1}\\right)^2 = \\frac{U_2}{U_1} = \\frac{2U_1}{U_1} \\quad [U_2 = 2U_1] \\Rightarrow V_2 = \\sqrt{2}V_1$$ charge is not constant in this problem because the voltage across the plates is changing. Thus, we use U=1/2 CV² because capacitance is constant and voltage is the variable we are analyzing.",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q51",
          "sourceTag": "ইসহাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি সমান্তরাল পাত ধারকের প্রত্যেক পাতের ক্ষেত্রফল 0.01 $m^2$ । পাত দুটির মধ্যে কত পুরুত্বের অভ্র পাত [k = 6] প্রবেশ করালে ধারকটির ধারকত্ব 1m ব্যাসার্ধ বিশিষ্ট একটি গোলকীয় পরিবাহীর ধারকত্বের সমান হবে?",
          "options": [
            "$5\\times10^{-3}m$",
            "$4.8\\times10^{-3}m$",
            "$4.7\\times10^{-3}m$",
            "$4.77\\times10^{-3}m$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "$C = 4\\pi\\epsilon_0 r$ আবার, $d = \\frac{k\\epsilon_0 A}{4\\pi\\epsilon_0 r} = \\frac{6 \\times 0.01}{4 \\times 3.1416 \\times 1} = 4.77 \\times 10^{-3},\\mathrm{m}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q52",
          "sourceTag": "DU A 05-06",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি সমান্তরাল - প্লেট ক্যাপাসিটরের প্লেটের ক্ষেত্রফল 2m^2 । প্লেট দুইটির মধ্যে পরাবৈদ্যুতিক বস্তু প্রবেশ করানো হলো যার আপেক্ষিক পারমিটিভিটি 6। এখন ধারকত্ব পূর্বের তুলনায় কতগুন হবে ?",
          "options": [
            "6",
            "1/6",
            "12",
            "3"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "$$\\begin{array}{l}C^{\\prime}=\\frac{6 \\varepsilon_{0} A^{\\prime}}{d^{\\prime}} ; C=\\frac{\\varepsilon_{0} A}{d} \\ \\therefore \\frac{C^{\\prime}}{C}=6\\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q53",
          "sourceTag": "DU A 04-05",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "একটি সমান্তরাল পাত ধারকের পাতদ্বয়ের মধ্যবর্তী স্থান বায়ুর (k=1) এর পরিবর্তে একটি (k=20) ডাই ইলেক্ট্রিক ধ্রুবকের পদার্থ দ্বারা পূরণ করা হলো। কিন্তু দুই পাতে একই আধান রাখা হলে পরিবাহীর ধারকত্ব -",
          "options": [
            "শুধু বিভব পার্থক্য (পাতদ্বয়ের) পরিবর্তিত হবে",
            "শুধু ধারকত্ব পরিবর্তিত হবে",
            "ধারকত্ব ও বিভব পার্থক্য একই থাকবে",
            "উভয়েই পরিবর্তিত হবে"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "নতুন ডাই ইলেক্ট্রিক ধ্রুবক K=20 ব্যবহারের ফলে ধারকত্ব ২০ গুন বৃদ্ধি পায়। $$C_1 = \\frac{\\varepsilon_0 A}{d} ~ [ K = 1 ]$$ $$C_2 = \\frac{20 \\varepsilon_0 A}{d} ~ [ K = 20 ]$$ $$\\therefore \\frac{C_2}{C_1} = \\frac{\\frac{20 \\varepsilon_0 A}{d}}{\\frac{\\varepsilon_0 A}{d}} = 20$$ সুতরাং ডাই ইলেকট্রিক ধ্রুবক 20 ব্যবহারের ফলে ধারকত্ব 20 গুণ বৃদ্ধি পাবে। তবে, প্রশ্নে উল্লেখ করা হয়েছে যে পাতদ্বয়ে একই আধান রাখা হয়েছে। ধারকত্বের সংজ্ঞা অনুযায়ী: C = Q/V। যেখানে Q হল আধান, V হল বিভব পার্থক্য। ধারকত্ব C বৃদ্ধি পেলে এবং আধান Q স্থির থাকলে, বিভব পার্থক্য V কমবে। অতএব, ডাইইলেক্ট্রিক পদার্থ দ্বারা পূর্ণ করা হলে: ধারকত্ব পরিবর্তিত হবে (বৃদ্ধি পাবে), বিভব পার্থক্য পরিবর্তিত হবে (কমবে)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q54",
          "sourceTag": "DU A 03-04",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "কয়েকটি ধারক শ্রেণী সমবায় যুক্ত হলে-",
          "options": [
            "প্রত্যেকটির বিভব পার্থক্য সমান",
            "প্রত্যেকটির চার্জ সমান",
            "লব্ধি ধারকত্ব সবগুলো ধারকের সমষ্টি থেকে বড়",
            "লব্ধি ধারকত্ব সবগুলো ধারকের সমষ্টির সমান"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "কয়েকটি ধারক শ্রেণি সমবায়ে যুক্ত হলে প্রত্যেকের চার্জ সমান এবং সমান্তরাল সমবায়ে যুক্ত হলে প্রত্যেকের বিভব পার্থক্য সমান।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q55",
          "sourceTag": "DU A 02-03",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        },
        {
          "typeId": 20205,
          "prompt": "3μF ধারকত্ব বিশিষ্ট একটি ধারককে একটি 200 Volt ব্যাটারি দ্বারা পূর্ণ চার্জিত করা হলো। ধারকে সঞ্চিত শক্তির পরিমাণ কত?",
          "options": [
            "$0.66 \\times 10^{10} J$",
            "0.06 J",
            "0.12 J",
            "None"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ধারক",
            "whyThisValue": "দেওয়া আছে, $$\\begin{aligned} C & =3 \\mu \\mathrm{F} \\\\ & =3 \\times 10^{-6} \\mathrm{~F} \\\\ V & =200 \\mathrm{~V}\\end{aligned}$$ আমরা জানি, $$\\begin{aligned} W & =\\frac{1}{2} CV^{2} \\\\ & =0.06 \\mathrm{~J}\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t5:q56",
          "sourceTag": "DU A 00-01",
          "formulaIndex": 0,
          "formulaLabel": "ধারক"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "p2-ch02-electrostatics:t6",
      "title": "তড়িত ফ্লাক্স ও গাউসের সূত্র",
      "questions": [
        {
          "typeId": 20206,
          "prompt": "একটি গোলকের ভিতর $4\\times10^{-3}$ C চার্জ আছে। গোলকের পৃষ্ঠে মোট বৈদ্যুতিক ফ্লাক্স কত? ($\\epsilon_o = 8.854\\times10^{-12}$ C$^2$N$^{-1}$m$^{-2}$)",
          "options": [
            "4.5×108 Nm²/C",
            "4.5x10-8 Nm²/C",
            "4.9×10-9 Nm²/C",
            "1.2x10-8 N/m²C"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িত ফ্লাক্স ও গাউসের সূত্র",
            "whyThisValue": "গোলকের পৃষ্ঠে মোট বৈদ্যুতিক ফ্লাক্স নির্ণয় করতে আমরা গাউসের সূত্র ব্যবহার করব। গাউসের সূত্রানুযায়ী, একটি বদ্ধ পৃষ্ঠের মধ্য দিয়ে মোট বৈদ্যুতিক ফ্লাক্স হলো ঐ পৃষ্ঠ দ্বারা আবদ্ধ মোট চার্জকে শূন্য মাধ্যমের ভেদনযোগ্যতা ($\\epsilon_0$) দ্বারা ভাগ করার সমান। প্রদত্ত মানগুলো হলো: চার্জ, $q = 4 \\times 10^{-3}$ C শূন্য মাধ্যমের ভেদনযোগ্যতা, $\\epsilon_0 = 8.854 \\times 10^{-12}$ C$^2$N$^{-1}$m$^{-2}$ গাউসের সূত্রটি হলো: $\\Phi_E = \\frac{q}{\\epsilon_0}$ এখানে, $\\Phi_E$ হলো মোট বৈদ্যুতিক ফ্লাক্স। এখন আমরা মানগুলো সূত্রে বসিয়ে গণনা করব: $\\Phi_E = \\frac{4 \\times 10^{-3} \\text{ C}}{8.854 \\times 10^{-12} \\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}}$ $\\Phi_E = \\frac{4}{8.854} \\times 10^{(-3) - (-12)} \\text{ Nm}^2\\text{C}^{-1}$ $\\Phi_E = 0.4517732098 \\times 10^{9} \\text{ Nm}^2\\text{C}^{-1}$ $\\Phi_E \\approx 4.5177 \\times 10^{8} \\text{ Nm}^2\\text{C}^{-1}$ প্রায়, $\\Phi_E \\approx 4.5 \\times 10^{8}$ Nm$^2$C$^{-1}$ সুতরাং, গোলকের পৃষ্ঠে মোট বৈদ্যুতিক ফ্লাক্স হলো $4.5 \\times 10^{8}$ Nm$^2$C$^{-1}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t6:q1",
          "sourceTag": "JnU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত ফ্লাক্স ও গাউসের সূত্র"
        },
        {
          "typeId": 20206,
          "prompt": "কোন তল দ্বারা আবদ্ধকৃত 2 একক চার্জের জন্য শূন্যস্থানে বৈদ্যুতিক ফ্লাক্স-",
          "options": [
            "$2 \\varepsilon_{0}$",
            "$\\varepsilon_{0}$",
            "$\\frac{1}{4 \\pi \\varepsilon_{0}}$",
            "$\\frac{2}{\\varepsilon_{0}}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িত ফ্লাক্স ও গাউসের সূত্র",
            "whyThisValue": "গাউসের সূত্র: “একটি স্থির তড়িৎ ক্ষেত্রের কোনো বদ্ধ তলের উপর মোট আবেশ বা ফ্লাক্স ঐ তল দ্বারা বেষ্টিত মোট চার্জের $\\frac{1}{\\epsilon_0}$ গুণ।\" সুতরাং, কোনো তল দ্বারা আবদ্ধকৃত 2 একক চার্জের জন্য শূন্যস্থানে বৈদ্যুতিক ফ্লাক্স - $\\frac{2}{\\epsilon_0}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t6:q2",
          "sourceTag": "GST A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত ফ্লাক্স ও গাউসের সূত্র"
        },
        {
          "typeId": 20206,
          "prompt": "বৈদ্যুতিক ফ্লাক্স এর একক-",
          "options": [
            "$Newton-meter^2/Coulomb$",
            "$Newton-meter/Coulomb$",
            "$Newton/Coulomb$",
            "$Newton/meter^2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িত ফ্লাক্স ও গাউসের সূত্র",
            "whyThisValue": "$\\varphi=\\int_{ }^{ }\\overrightarrow{E}.d\\overrightarrow{s}=\\frac{q}{\\varepsilon_0}=\\frac{C}{C^2N^{-1}m^2}=Nm^2/C$ ব্যাখ্যায় এককের সূচক ত্রুটি: $\\mathrm{C^2 N^{-1} m^2}$-এর পরিবর্তে $\\mathrm{C^2 N^{-1} m^{-2}}$ হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t6:q3",
          "sourceTag": "DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত ফ্লাক্স ও গাউসের সূত্র"
        },
        {
          "typeId": 20206,
          "prompt": "তড়িৎ বলরেখার ধর্ম কোনটি?",
          "options": [
            "বলরেখাগুলো সর্বদা টান করা স্থিতিস্থাপক সুতার ন্যায় দৈর্ঘ্য বরাবর প্রসারিত হতে চেষ্টা করে",
            "বলরেখাগুলো পরস্পরকে পাশের দিকে আকর্ষণ করে",
            "বলরেখা গুলো সর্বদা চার্জিত পরিবাহীর পৃষ্ঠের সাথে সমান্তরাল ভাবে থাকে",
            "দুটি বলরেখা পরস্পরকে ছেদ করে না"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িত ফ্লাক্স ও গাউসের সূত্র",
            "whyThisValue": "দুটি বলরেখা পরস্পরকে ছেদ করে না।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t6:q4",
          "sourceTag": "RU H 10-11",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত ফ্লাক্স ও গাউসের সূত্র"
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "p2-ch02-electrostatics:t7",
      "title": "তড়িত দ্বিমেরু",
      "questions": [
        {
          "typeId": 20207,
          "prompt": "একটি নলে বা চোঙ্গে কত সংখ্যক বলরেখা থাকে?",
          "options": [
            "1/ε",
            "2ε",
            "ε",
            "ε/2"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িত দ্বিমেরু",
            "whyThisValue": "একটি নলে বা চোঙ্গে 1/ε সংখ্যক বলরেখা থাকে",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t7:q1",
          "sourceTag": "JnU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত দ্বিমেরু"
        },
        {
          "typeId": 20207,
          "prompt": "একটি তড়িৎ দ্বিপোলের জন্য তড়িৎক্ষেত্র, দূরত্ব$r$এর সাথে কিভাবে পরিবর্তিত হয়?",
          "options": [
            "$r^{-1}$",
            "$r^{-2}$",
            "$r^{-3}$",
            "$r$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িত দ্বিমেরু",
            "whyThisValue": "তড়িৎ দ্বিপোলে ক্ষেত্রে,$E_0=\\left(\\frac{1}{4\\pi\\varepsilon_0}.\\frac{2p\\cos\\theta}{r^3}\\right)$ ব্যাখ্যার সূত্রটি কেবল ব্যাসার্ধীয় (radial) উপাংশ $E_r$ বা অক্ষীয় মান; দ্বিপোলের মোট তড়িৎক্ষেত্রের মান $E = \\frac{p}{4\\pi\\epsilon_0 r^3}\\sqrt{1+3\\cos^2\\theta}$ (উভয়ই $r^{-3}$-এর সমানুপাতিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t7:q2",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত দ্বিমেরু"
        },
        {
          "typeId": 20207,
          "prompt": "একটি বৈদ্যুতিক দ্বিপোল কে অসম বৈদ্যুতিক ক্ষেত্রে 30° কোণে রাখা হলে দ্বিপোলটিতে___সংঘটিত হবে।",
          "options": [
            "a torque only",
            "a translational force only in the direction of the field",
            "a translational force in the direction perpendicular to the field torque.",
            "a torque as well as a translational force."
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িত দ্বিমেরু",
            "whyThisValue": "আবার অসম ক্ষেত্রের জন্য একটি Transitional Force কাজ করবে ব্যাখ্যায় বানানত্রুটি: Transitional Force-এর পরিবর্তে Translational Force হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch02-electrostatics:t7:q3",
          "sourceTag": "DU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "তড়িত দ্বিমেরু"
        }
      ]
    }
  ]
};
