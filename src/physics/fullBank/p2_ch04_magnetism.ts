import type { FullBankChapterData } from "./types";

export const FULL_BANK_P2_CH04_MAGNETISM: FullBankChapterData = {
  "subject": "physics",
  "paper": 2,
  "chapterNumber": 4,
  "chapterId": "p2-ch04-magnetism",
  "chapterNameBn": "তড়িৎ প্রবাহের চৌম্বক ক্রিয়া ও চৌম্বকত্ব",
  "sourceKind": "full-md",
  "totalMcqCount": 80,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "p2-ch04-magnetism:t1",
      "title": "লরেঞ্জ বল সংক্রান্ত",
      "questions": [
        {
          "typeId": 20401,
          "prompt": "চৌম্বক ক্ষেত্রে গতিশীল আধানের উপর বলের ক্ষেত্রে কোনটি সঠিক?",
          "options": [
            "আধানের মানের ব্যস্তানুপাতিক",
            "আধানের বেগের ব্যস্তানুপাতিক",
            "চৌম্বক ক্ষেত্রে মানের সমানুপাতিক",
            "আবিষ্ট তড়িৎ এক-চতুর্থাংশ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লরেঞ্জ বল সংক্রান্ত",
            "whyThisValue": "F = qvBsin $\\theta$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t1:q1",
          "sourceTag": "KhU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "লরেঞ্জ বল সংক্রান্ত"
        },
        {
          "typeId": 20401,
          "prompt": "একটি চার্জ $\\vec{B}$ চৌম্বকক্ষেত্রে $\\vec{v}$ বেগে গতিশীল হলে এর উপর ক্রিয়াশীল চৌম্বক বল-",
          "options": [
            "$\\vec{F} = q\\vec{E}$",
            "$\\vec{F} = q(\\vec{v} \\times \\vec{B})$",
            "$\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})$",
            "$\\vec{F} = \\frac{\\vec{E}}{q}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লরেঞ্জ বল সংক্রান্ত",
            "whyThisValue": "একটি চার্জ $q$ যখন $\\vec{v}$ বেগে $\\vec{B}$ চৌম্বকক্ষেত্রে গতিশীল হয়, তখন তার উপর ক্রিয়াশীল চৌম্বক বলকে লরেন্টজ বলের একটি অংশ দ্বারা প্রকাশ করা হয়। এই বলের মান ও দিক ভেক্টর গুণফলের মাধ্যমে নির্ণয় করা হয়। লরেন্টজ বলের সূত্র অনুযায়ী, কেবলমাত্র চৌম্বকক্ষেত্রের কারণে ক্রিয়াশীল বল হলো: $\\vec{F} = q(\\vec{v} \\times \\vec{B})$ । এখানে $q$ হলো চার্জের পরিমাণ, $\\vec{v}$ হলো চার্জের বেগ এবং $\\vec{B}$ হলো চৌম্বকক্ষেত্রের তীব্রতা। এই সূত্রটি নির্দেশ করে যে চৌম্বক বল সর্বদা বেগ $\\vec{v}$ এবং চৌম্বকক্ষেত্র $\\vec{B}$ উভয়ের সাথে লম্বভাবে ক্রিয়া করে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t1:q2",
          "sourceTag": "JnU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "লরেঞ্জ বল সংক্রান্ত"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "p2-ch04-magnetism:t2",
      "title": "গতিশীল চার্জের উপর চৌম্বক ক্ষেত্রের প্রভাব",
      "questions": [
        {
          "typeId": 20402,
          "prompt": "1H সমান কত?",
          "options": [
            "$1\\text{VA}^{-1}\\text{s}^{-1}$",
            "$1\\text{As}^{-1}\\text{V}^{-1}$",
            "$1\\text{AsV}^{-1}$",
            "$1\\text{VsA}^{-1}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গতিশীল চার্জের উপর চৌম্বক ক্ষেত্রের প্রভাব",
            "whyThisValue": "সঠিক উত্তর: (D) $1\\text{VsA}^{-1}$ ইন্ডাকট্যান্স বা স্বাবেশাঙ্কের এসআই একক হল হেনরি (H)। ফ্যারাডের তাড়িতচৌম্বক আবেশ সূত্রানুসারে, তড়িচ্চালক শক্তি $\\varepsilon = L \\frac{di}{dt}$ । এখান থেকে লেখা যায়, $L = \\varepsilon \\frac{dt}{di}$ । এককগুলোর মান বসালে পাওয়া যায়, $1 \\text{ H} = 1 \\text{ V} \\times \\frac{1 \\text{ s}}{1 \\text{ A}} = 1 \\text{ VsA}^{-1}$ । অধ্যায়-বহির্ভূত প্রশ্ন (Misclassified)! স্বাবেশাঙ্ক/হেনরি পদার্থবিজ্ঞান ২য় পত্রের ৫ম অধ্যায়ের (তড়িৎচৌম্বকীয় আবেশ) প্রশ্ন। উত্তর ঘ সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t2:q1",
          "sourceTag": "JnU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "গতিশীল চার্জের উপর চৌম্বক ক্ষেত্রের প্রভাব"
        },
        {
          "typeId": 20402,
          "prompt": "2 × 10-27 C চার্জের একটি কণা 4 × 10-9 Wbm² মানের চৌম্বক ক্ষেত্রে স্থির অবস্থায় কত নিউটন (N) বল অনুভব করবে?",
          "options": [
            "$8 \\times 10^{-26}$",
            "$5 \\times 10^{-11}$",
            "$2 \\times 10^{-8}$",
            "0"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গতিশীল চার্জের উপর চৌম্বক ক্ষেত্রের প্রভাব",
            "whyThisValue": "$\\mathrm{F}=\\mathrm{qvB} ; \\mathrm{v}=0 \\therefore \\mathrm{~F}=0$ ; যেহেতু স্থির তাই $v=0$ সুতরাং কোনো বল অনুভব করবে না। প্রশ্নের এককে মুদ্রণত্রুটি রয়েছে: Wbm²-এর স্থলে সঠিক একক হবে Wb m⁻² (বা Tesla, $\\text{T}$)। স্থির চার্জের বেগ $v=0$ হওয়ায় চৌম্বক বল $F=0$ (উত্তর সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t2:q2",
          "sourceTag": "GST A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "গতিশীল চার্জের উপর চৌম্বক ক্ষেত্রের প্রভাব"
        },
        {
          "typeId": 20402,
          "prompt": "$10^{-3} Tesla$ চৌম্বক ক্ষেত্রের সাথে লম্বভাবে অবস্থিত একটি সোজা তার দিয়ে $5A$ তড়িৎ প্রবাহ প্রবাহিত হচ্ছে। তারটির একক দৈর্ঘ্যের উপর প্রযুক্ত বল নির্ণয় কর।",
          "options": [
            "$5\\times10^{-3}N$",
            "$5N$",
            "$5\\times10^3N$",
            "$10\\times10^{-3}N$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গতিশীল চার্জের উপর চৌম্বক ক্ষেত্রের প্রভাব",
            "whyThisValue": "$F = ILB\\sin\\theta = 5\\times1\\times10^{-3}\\times\\sin90^\\circ$ $= 5\\times10^{-3} N$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t2:q3",
          "sourceTag": "DU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "গতিশীল চার্জের উপর চৌম্বক ক্ষেত্রের প্রভাব"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "p2-ch04-magnetism:t3",
      "title": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
      "questions": [
        {
          "typeId": 20403,
          "prompt": "একটি সুষম চৌম্বকক্ষেত্রে $\\vec{B}$ এর সমান্তরালে $\\vec{v}$ বেগে গতিশীল একটি আধান $q$ এর উপর প্রযুক্ত বলের মান-",
          "options": [
            "Bqv",
            "$\\frac{q}{Bv}$",
            "0",
            "$\\frac{qv}{B}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "একটি আধান যখন একটি সুষম চৌম্বকক্ষেত্রে চৌম্বক ক্ষেত্রের সমান্তরালে গতিশীল থাকে, তখন আধানের বেগ ($\\vec{v}$) এবং চৌম্বক ক্ষেত্র ($\\vec{B}$) এর মধ্যবর্তী কোণ ($\\theta$) হয় $0^\\circ$ । আমরা জানি, একটি গতিশীল আধানের উপর প্রযুক্ত চৌম্বক বলের সূত্রটি হলো: $F = qvB \\sin\\theta$ যেখানে, $F$ হলো চৌম্বক বল $q$ হলো আধানের মান $v$ হলো আধানের বেগ $B$ হলো চৌম্বক ক্ষেত্রের প্রাবল্য $\\theta$ হলো বেগ এবং চৌম্বক ক্ষেত্রের মধ্যবর্তী কোণ এই ক্ষেত্রে, যেহেতু আধানটি চৌম্বক ক্ষেত্রের সমান্তরালে গতিশীল, তাই $\\theta = 0^\\circ$ । সুতরাং, বলের মান হবে: $F = qvB \\sin(0^\\circ)$ যেহেতু $\\sin(0^\\circ) = 0$ , তাই, $F = qvB \\times 0$ $F = 0$ অতএব, একটি সুষম চৌম্বকক্ষেত্রে এর সমান্তরালে গতিশীল একটি আধানের উপর প্রযুক্ত বলের মান $0$ ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q1",
          "sourceTag": "JnU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "চৌম্বক প্রবেশ্যতার একক কোনটি?",
          "options": [
            "$T$",
            "$\\mathrm{Am}^{2}$",
            "$\\operatorname{TmA}^{-1}$ .",
            "$\\mathrm{Wbm}^{-2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "$B=\\frac{\\mu_0 I}{2\\pi r} \\Rightarrow \\mu=\\frac{2\\pi r B}{I}$ , তাই চৌম্বক প্রবেশ্যতার একক $\\mathrm{T,m,A^{-1}}$ (বা $\\mathrm{H,m^{-1}}$ )।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q2",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "একটি বৃত্তাকার কুণ্ডলীর ব্যাসার্ধ দ্বিগুণ করা হলো, $N$ এবং $I$ অপরিবর্তিত থাকলে কেন্দ্রের চৌম্বক ক্ষেত্র কতগুণ হবে?",
          "options": [
            "দ্বিগুণ",
            "অর্ধেক",
            "চারগুণ",
            "$\\frac{\\pi}{4}$ গুণ"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "একটি বৃত্তাকার কুণ্ডলীর কেন্দ্রে চৌম্বক ক্ষেত্রের মান নির্ণয়ের সূত্র হলো: $B = \\frac{\\mu_0 NI}{2r}$ যেখানে, $B$ = চৌম্বক ক্ষেত্র $\\mu_0$ = শূন্যস্থানের প্রবেশ্যতা $N$ = কুণ্ডলীর পাকসংখ্যা $I$ = কুণ্ডলীতে প্রবাহিত তড়িৎ প্রবাহ $r$ = কুণ্ডলীর ব্যাসার্ধ প্রদত্ত আছে, $N$ এবং $I$ অপরিবর্তিত। যখন ব্যাসার্ধ ( $r$ ) দ্বিগুণ করা হয়, অর্থাৎ নতুন ব্যাসার্ধ $r' = 2r$ হয়, তখন নতুন চৌম্বক ক্ষেত্র $B'$ হবে: $B' = \\frac{\\mu_0 NI}{2r'}$ $r'$ এর মান বসিয়ে পাই, $B' = \\frac{\\mu_0 NI}{2(2r)}$ $B' = \\frac{1}{2} \\left(\\frac{\\mu_0 NI}{2r}\\right)$ আমরা জানি, $B = \\frac{\\mu_0 NI}{2r}$ । তাহলে, $B' = \\frac{1}{2} B$ সুতরাং, ব্যাসার্ধ দ্বিগুণ করা হলে কেন্দ্রের চৌম্বক ক্ষেত্র অর্ধেক হবে। সঠিক উত্তর: (B) অর্ধেক",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q3",
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "তড়িৎচুম্বকীয় তরঙ্গ নিচের কোন দিক বরাবর অগ্রসর হয়?",
          "options": [
            "$\\vec{E}$",
            "$\\vec{B}$",
            "$\\vec{E} \\times \\vec{B}$",
            "$\\vec{E} \\cdot \\vec{B}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "তড়িৎচুম্বকীয় তরঙ্গ $\\vec{E} \\times \\vec{B}$ দিক বরাবর অগ্রসর হয়। এখানে $\\vec{E}$ হলো তড়িৎ ক্ষেত্র এবং $\\vec{B}$ হলো চৌম্বক ক্ষেত্র।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q4",
          "sourceTag": "RU C 24-25",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "$10\\text{ A}$ তড়িৎ প্রবাহ বহনকারী একটি দীর্ঘ সোজা তার থেকে $4\\text{ cm}$ দূরে চৌম্বক ক্ষেত্রের মান কত? ( $\\mu_{0} = 4\\pi \\times 10^{-7}\\text{ Tm/A}$ )",
          "options": [
            "$2.5 \\times 10^{-5}\\text{ T}$",
            "$5.0 \\times 10^{-5}\\text{ T}$",
            "$1.0 \\times 10^{-5}\\text{ T}$",
            "$1.25 \\times 10^{-5}\\text{ T}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "প্রদত্ত মানসমূহ: তড়িৎ প্রবাহ, $I = 10\\text{ A}$ দূরত্ব, $r = 4\\text{ cm} = 4 \\times 10^{-2}\\text{ m}$ শূন্যস্থানের চৌম্বক প্রবেশ্যতা, $\\mu_{0} = 4\\pi \\times 10^{-7}\\text{ Tm/A}$ চৌম্বক ক্ষেত্র, $B = ?$ সূত্র: একটি দীর্ঘ সোজা তারের জন্য চৌম্বক ক্ষেত্রের মান নির্ণয়ের সূত্রটি হলো: $B = \\frac{\\mu_0 I}{2\\pi r}$ সমাধান: প্রদত্ত মানগুলো সূত্রে বসিয়ে পাই, $B = \\frac{4\\pi \\times 10^{-7}\\text{ Tm/A} \\times 10\\text{ A}}{2\\pi \\times 4 \\times 10^{-2}\\text{ m}}$ $B = \\frac{2 \\times 10^{-7} \\times 10}{4 \\times 10^{-2}}\\text{ T}$ $B = \\frac{20 \\times 10^{-7}}{4 \\times 10^{-2}}\\text{ T}$ $B = 5 \\times 10^{-7 - (-2)}\\text{ T}$ $B = 5 \\times 10^{-7 + 2}\\text{ T}$ $B = 5 \\times 10^{-5}\\text{ T}$ সুতরাং, চৌম্বক ক্ষেত্রের মান $5.0 \\times 10^{-5}\\text{ T}$ । সঠিক উত্তর: (B) $5.0 \\times 10^{-5}\\text{ T}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q5",
          "sourceTag": "JU 25-26 (A Unit-Set Q)",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "কোন স্থানের ভূ-চৌম্বকক্ষেত্রের মান 50 $\\mu \\text{T}$ । বিনতি 30° হলে ঐ স্থানের ভূ-চৌম্বকক্ষেত্রের উলম্ব উপাংশের মান কত?",
          "options": [
            "$43.3\\mu \\text{T}$",
            "$45\\mu \\text{T}$",
            "$25\\mu \\text{T}$",
            "$35\\mu \\text{T}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "$V = B\\sin\\delta = 50 \\times \\sin 30^\\circ = 25\\mu T$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q6",
          "sourceTag": "JnU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "50 পাক সংখ্যা ও 0.5m দৈর্ঘ্য বিশিষ্ট একটি কুন্ডলীর মধ্যে 2A তড়িৎ প্রবাহিত হলে কুন্ডলীর চারপাশে চৌম্বক ক্ষেত্রের শক্তি কত?",
          "options": [
            "$\\pi \\times 10^{-4}$ Tesla",
            "$2 \\pi \\times 10^{-5}$ Tesla",
            "$5 \\times 10^{-5}$ Tesla",
            "$8 \\pi \\times 10^{-5}$ Tesla"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "$B = \\mu_0nI = 4\\pi \\times 10^{-7} \\times \\frac{50}{0.5} \\times 2$ $= 8\\pi \\times 10^{-5}$ Tesla",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q7",
          "sourceTag": "RU C 24-25",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "একটি ইলেকট্রন r ব্যাসার্ধের বৃত্তাকার কক্ষপথে প্রতি সেকেন্ডে n সংখ্যক আবর্তন সম্পন্ন করে। কেন্দ্রে সৃষ্ট চৌম্বক ক্ষেত্রের মান কত?",
          "options": [
            "Zero",
            "$\\frac{\\mu _{o} n e}{2 \\pi r}$",
            "$\\frac{\\mu _{o} n e}{2 r}$",
            "$\\frac{\\mu _{o} n^{2} e}{2 r}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "একটি ইলেকট্রন r ব্যাসার্ধের বৃত্তাকার কক্ষপথে প্রতি সেকেন্ডে n সংখ্যক আবর্তন সম্পন্ন করে। কেন্দ্রে সৃষ্ট চৌম্বক ক্ষেত্রের মান= $\\frac{\\mu _{o} n e}{2 r}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q8",
          "sourceTag": "CU-A 19-20 Set-1",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "e মানের একটি চার্জ, r ব্যাসার্ধের একটি বৃত্তাকার পথে v দ্রুতিতে ঘুরছে। বৃত্তের কেন্দ্রে চৌম্বক ক্ষেত্রের মান হবে-",
          "options": [
            "$\\mu_0 \\text{ev} / (4\\pi r^2)$",
            "$\\mu_0 \\text{ev} / (2\\pi r)$",
            "$\\mu_0 \\text{ev} / (\\pi r^2)$",
            "$\\mu_0 \\text{e} / (4\\pi \\text{vr})$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "সঠিক উত্তর: (A) $\\mu_0 \\text{ev} / (4\\pi r^2)$ যখন একটি $q$ মানের চার্জ $r$ ব্যাসার্ধের একটি বৃত্তাকার পথে $v$ দ্রুতিতে ঘোরে, তখন বৃত্তের কেন্দ্রে উৎপন্ন চৌম্বক ক্ষেত্রের মান $\\frac{\\mu_0 qv}{4 \\pi r^2}$ হয়। এক্ষেত্রে $q$ এর বদলে $e$ চার্জ ব্যবহার করা হয়েছে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q9",
          "sourceTag": "DU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "দুইটি সমান্তরাল তারের মধ্যে একই মানের তড়িৎ প্রবাহিত হয় এবং তার দুইটি প্রতি একক দৈর্ঘ্যে F বল দ্বারা একে অপরকে বিকর্ষণ করে। যদি প্রবাহিত তড়িৎ দ্বিগুণ এবং তারদ্বয়ের মধ্যে দূরত্বকে তিন গুণ করা হয় তবে প্রতি একক দৈর্ঘ্যে বলের মান হবে-",
          "options": [
            "$\\frac{2F}{3}$",
            "$\\frac{4F}{3}$",
            "$\\frac{2F}{9}$",
            "$\\frac{4F}{9}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "দুইটি দীর্ঘ সমান্তরাল পরিবাহী তারের মধ্যে প্রতি একক দৈর্ঘ্যে ক্রিয়াশীল চৌম্বক বলের সমীকরণটি হলো: $F = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$ যেখানে, $I_1$ ও $I_2$ হলো প্রবাহিত তড়িৎ এবং $d$ হলো তারদ্বয়ের মধ্যবর্তী দূরত্ব।যেহেতু একই মানের তড়িৎ প্রবাহিত হয় ( $I_1 = I_2 = I$ ), তাই প্রাথমিক বল: $F = \\frac{\\mu_0 I^2}{2\\pi d}$ – (১)প্রশ্নমতে, তড়িৎ প্রবাহ দ্বিগুণ করা হয়েছে ( $I' = 2I$ ) এবং দূরত্ব তিনগুণ করা হয়েছে ( $d' = 3d$ )।নতুন বল $F'$ হলে: $F' = \\frac{\\mu_0 (2I)^2}{2\\pi (3d)}$ $F' = \\frac{\\mu_0 \\cdot 4I^2}{2\\pi \\cdot 3d}$ $F' = \\frac{4}{3} \\left( \\frac{\\mu_0 I^2}{2\\pi d} \\right)$ সমীকরণ (১) থেকে মান বসিয়ে পাই: $F' = \\frac{4}{3} F$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q10",
          "sourceTag": "DU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "একই বেগে চলমান একটি ইলেকট্রন এবং একটি প্রোটনকে একটি অভিন্ন চৌম্বকক্ষেত্রের দিকের সাথে 90° কোণে প্রেরণ করা হলো । তাদের উপর প্রযুক্ত প্রারম্ভিক চৌম্বকীয় বল হবে-",
          "options": [
            "সমান এবং একই দিকে",
            "সমান এবং বিপরীত দিকে",
            "সমান এবং পারস্পরিক লম্বভাবে",
            "ভিন্ন এবং বিপরীত দিকে"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "চার্জ সমান হলেও চার্জের প্রকৃতি ভিন্ন ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q11",
          "sourceTag": "DU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "একমুখী বিদ্যুৎ প্রবাহের কম্পাংক কত?",
          "options": [
            "0Hz",
            "50Hz",
            "55Hz",
            "60Hz"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "একমুখী প্রবাহ বা D.C কম্পাংকের উপর নির্ভরশীল নয়। অধ্যায়-বহির্ভূত প্রশ্ন (Misclassified)! DC/AC কম্পাংক পদার্থবিজ্ঞান ২য় পত্রের ৫ম অধ্যায়ের প্রশ্ন। উত্তর ক) 0Hz সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q12",
          "sourceTag": "CU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "বায়োট-স্যাভার্ট সূত্রটি নিচের কোন সমীকরণ দ্বারা প্রকাশ করা হয়?",
          "options": [
            "$dB=\\frac{\\mu I,dl\\cos\\theta}{4\\pi r^{2}}$",
            "$d\\vec{B} = \\frac{\\mu_{0}}{4\\pi} \\frac{Id\\vec{l} \\times \\hat{r}}{r^2}$",
            "$dB=\\frac{\\mu I,dl\\sin\\theta}{4\\pi r}$",
            "dB= μ.|d|/4πr2"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "সঠিক উত্তর: (B) $d\\vec{B}=\\frac{\\mu_0}{4\\pi}\\frac{I d\\vec{l}\\times\\hat{r}}{r^2}$ বায়োট-স্যাভার্ট সূত্রানুসারে, একটি পরিবাহীর ক্ষুদ্র দৈর্ঘ্য $dl$ -এর মধ্য দিয়ে $I$ তড়িৎ প্রবাহিত হলে, পরিবাহী থেকে $r$ দূরত্বে অবস্থিত কোনো বিন্দুতে সৃষ্ট ক্ষুদ্র চৌম্বক ক্ষেত্রের মান $dB$ হলো: $dB = \\frac{\\mu_0 I dl \\sin\\theta}{4\\pi r^2}$ এখানে $\\mu_0$ হলো শূন্য মাধ্যমের প্রবেশ্যতা, $I$ হলো তড়িৎ প্রবাহের মান, $dl$ হলো পরিবাহীর ক্ষুদ্র দৈর্ঘ্য, $\\theta$ হলো প্রবাহের অভিমুখ ও বিন্দুর মধ্যবর্তী কোণ এবং $r$ হলো দূরত্ব। প্রদত্ত বিকল্পগুলোর মধ্যে (B) বিকল্পটি এই সূত্রের গাণিতিক রূপকে নির্দেশ করে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q13",
          "sourceTag": "RU C 19-20 (Group-1)",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "একটি আনুভূমিক বিদ্যুৎ সরবরাহ লাইনে 70A তড়িৎ প্রবাহিত হচ্ছে । লাইনের 2m নিচে চৌম্বক ক্ষেত্রে মান কত?",
          "options": [
            "$2\\times10^{-5}T$",
            "$4\\times10^{-6}T$",
            "$10^{-8}T$",
            "$7\\times10^{-6}T$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "$B=\\frac{\\mu_0I}{2\\pi a}=\\frac{4\\pi\\times10^{-7}\\times70}{2\\times\\pi\\times2}=7\\times10^{-6}T$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q14",
          "sourceTag": "DU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "10 cm দৈর্ঘ্যের 2A তড়িৎ প্রবাহবিশিষ্ট একটি তারকে 0.2T চৌম্বকক্ষেত্রের লম্বভাবে স্থাপন করা হলো । তারের উপর প্রযুক্ত বল কত ?",
          "options": [
            "4 N",
            "0.04 N",
            "25 N",
            "40 N"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "চৌম্বকক্ষেত্রে স্থাপিত পরিবাহী তারের ওপর প্রযুক্ত বল নির্ণয়ের সূত্রটি হলো: $F = ILB \\sin \\theta$ দেওয়া আছে:* তারের দৈর্ঘ্য, $L = 10 \\text{ cm} = 0.1 \\text{ m}$ * তড়িৎ প্রবাহ, $I = 2 \\text{ A}$ * চৌম্বকক্ষেত্র, $B = 0.2 \\text{ T}$ * কোণ, $\\theta = 90^\\circ$ (যেহেতু চৌম্বকক্ষেত্রের লম্বভাবে স্থাপন করা হয়েছে, $\\sin 90^\\circ = 1$ )হিসাব: $F = 2 \\times 0.1 \\times 0.2 \\times \\sin 90^\\circ$ $F = 0.04 \\text{ N}$ উত্তর: তারটির ওপর প্রযুক্ত বলের মান 0.04 N (নিউটন)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q15",
          "sourceTag": "DU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "P কেন্দ্র বিশিষ্ট R বাসার্ধের একপাক তার কুণ্ডলীর মধ্যে দিয়ে। বিদ্যুৎ প্রবাহিত হচ্ছে। যদি কুণ্ডলীর ব্যাসার্ধ অর্ধেক ও প্রবাহমাত্রাদ্বিগুণ করা হয়, তবে কেন্দ্রে চৌম্বক ক্ষেত্রের মান কত গুণ হবে?",
          "options": [
            "2",
            "4",
            "8",
            "অপরিবর্তিত থাকবে"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "$B' = \\frac{\\mu_0 I'}{2\\pi r'} = \\frac{\\mu_0 \\times 2I}{2\\pi \\times \\frac{r}{2}} = 4 \\times \\frac{\\mu_0 I}{2\\pi r} = 4B$ ব্যাখ্যায় ভুল সূত্র ব্যবহৃত হয়েছে: দীর্ঘ সরল তারের সূত্র $\\frac{\\mu_0 I}{2\\pi r}$-এর বদলে বৃত্তাকার কুণ্ডলীর কেন্দ্রের সঠিক সূত্র হবে $B = \\frac{\\mu_0 I}{2r}$। তবে ব্যাসার্ধ অর্ধেক ও প্রবাহ দ্বিগুণ হলে $B' = \\frac{\\mu_0 (2I)}{2(r/2)} = 4B$ (উত্তর খ) 4 সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q16",
          "sourceTag": "RU C 18-19",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "চৌম্বক দৈর্ঘ্য জ্যামিতিক দৈর্ঘ্যের কতগুণ?",
          "options": [
            "0.25",
            "0.5",
            "0.75",
            "0.85"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "চৌম্বক দৈর্ঘ্য : চৌম্বক অক্ষ বরাবর কোনো চুম্বকের মেরুদ্বয়ের মধ্যবর্তী দূরত্বকে চৌম্বক দৈর্ঘ্য বা কার্যকরী দৈর্ঘ্য বলে। • জ্যামিতিক দৈর্ঘ্য : কোনো চুম্বকের দুই প্রান্তের মধ্যবর্তী দূরত্বকে জ্যামিতিক দৈর্ঘ্য বলে। চৌম্বক দৈর্ঘ্য = 0.85 × জ্যামিতিক দৈর্ঘ্য।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q17",
          "sourceTag": "JU A 20-21 SET C",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "একটি চৌম্বক ক্ষেত্রের লম্ব বরাবর একটি প্রোটন [চার্জ e] একই চৌম্বক ক্ষেত্রে লম্ব বরাবর চলমান একটি আলফা কণার [চার্জ 2e] সমান বল অনুভব করে। তাদের দ্রুতির অনুপাত $V_{proton}/V_{alpha}$ হলো-",
          "options": [
            "0.5",
            "2",
            "4",
            "8"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "$v\\ \\propto \\ \\frac{1}{q}$ এখন, $\\frac{v_p}{v_a}=\\frac{q_a}{q_p}=\\frac{2e}{e}=2\\ [F=qvB\\sin90^\\circ ]$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q18",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "1m দীর্ঘ দুটি তার 10 cm দূরত্বে রাখা হলো। উভয়েই 10A বিদ্যুৎ একই দিকে প্রবাহিত হলে, দুটি তারের মাঝামাঝি স্থানে লব্ধি চৌম্বক ক্ষেত্রের মান এবং তারের উপর প্রযুক্ত বলে হবে-",
          "options": [
            "0",
            "4 x 10-7 T এবং আকর্ষণ",
            "4 x 10-7 বিকর্ষণ বল",
            "কোনোটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "দুটি সমান্তরাল তারের মধ্য দিয়ে যখন একই দিকে তড়িৎ প্রবাহিত হয়, তখন তার দুটির মধ্যবর্তী যেকোনো বিন্দুতে উৎপন্ন চৌম্বক ক্ষেত্রদ্বয় বিপরীতমুখী হয়। প্রথম তারের জন্য চৌম্বক ক্ষেত্র ( $B_1$ ) ভেতরের দিকে হলে, দ্বিতীয় তারের জন্য ( $B_2$ ) হবে বাইরের দিকে। যেহেতু তার দুটির মধ্য দিয়ে প্রবাহিত তড়িৎ প্রবাহ ( $I = 10 \\text{ A}$ ) সমান এবং মধ্যবিন্দুটি উভয় তার থেকে সমান দূরত্বে ( $r = 5 \\text{ cm}$ ) অবস্থিত, তাই $B_1$ এবং $B_2$ এর মান সমান হবে। লব্ধি চৌম্বক ক্ষেত্র: $B_{net} = B_1 - B_2 = 0$ তারের উপর প্রযুক্ত বল ( $F$ ) দুটি সমান্তরাল পরিবাহীর মধ্য দিয়ে একই দিকে তড়িৎ প্রবাহিত হলে তারা পরস্পরকে আকর্ষণ করে। প্রতি একক দৈর্ঘ্যের ওপর প্রযুক্ত বলের সমীকরণ হলো: $F = \\frac{\\mu_0 I_1 I_2 L}{2 \\pi d}$ এখানে, $\\mu_0 = 4\\pi \\times 10^{-7} \\text{ T m/A}$, $I_1 = I_2 = 10 \\text{ A}$, $L = 1 \\text{ m}$, $d = 10 \\text{ cm} = 0.1 \\text{ m}$ । মান বসিয়ে পাই: $F = \\frac{4\\pi \\times 10^{-7} \\times 10 \\times 10 \\times 1}{2\\pi \\times 0.1}$ $F = \\frac{2 \\times 10^{-7} \\times 100}{0.1} = 2 \\times 10^{-4} \\text{ N}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q19",
          "sourceTag": "JU A 19-20 SET P",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "ডায়নামো কোন সূত্রের ভিত্তিতে তৈরি হয়?",
          "options": [
            "বায়োট-স্যাভার্ট সূত্র",
            "ফ্যারাডের সূত্র",
            "অ্যাম্পিয়ারের সূত্র",
            "কুলম্বের সূত্র"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "ডায়নামো ফ্যারাডের সূত্রের ভিত্তিতে তৈরি হয়। ফ্যারাডের ইলেক্ট্রোম্যাগনেটিক ইন্ডাকশনের নীতি অনুযায়ী, যখন একটি পরিবাহী চৌম্বক ক্ষেত্রের মধ্যে দিয়ে গতিশীল হয়, তখন তাতে তড়িৎ প্রবাহ উৎপন্ন হয়। ডায়নামো এই নীতি ব্যবহার করে যান্ত্রিক শক্তিকে বৈদ্যুতিক শক্তিতে রূপান্তরিত করে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q20",
          "sourceTag": "RU C 14-15",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "তড়িৎ প্রবাহ I বহন করা L দৈর্ঘ্যের একটি তারকে বৃত্তাকার করা হলো এই বৃত্তের কেন্দ্রে চৌম্বক ক্ষেত্রের মান হবে-",
          "options": [
            "$\\frac{\\mu_{0} I}{L}$",
            "$\\frac{\\mu_{0} I}{2 L}$",
            "$\\frac{\\pi \\mu_{0} I}{L}$",
            "$\\frac{\\mu_{0} I}{2 \\pi L}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "L দৈর্ঘ্যের একটি তারকে বৃত্তাকার করলে তার কেন্দ্রে চৌম্বক ক্ষেত্রের মান হবে $B = \\frac{\\mu_0 I}{2R}$ . যেখানে $R$ হলো বৃত্তের ব্যাসার্ধ। যেহেতু তারের দৈর্ঘ্য $L = 2\\pi R$ , তাই $R = \\frac{L}{2\\pi}$ , এবং এই মান সূত্রে বসালে, চৌম্বক ক্ষেত্রের মান হয় $B = \\frac{\\mu_0 I}{2(L/2\\pi)} = \\frac{\\pi\\mu_0 I}{L}$ চৌম্বক ক্ষেত্রের মান: $B = \\frac{\\pi\\mu_0 I}{L}$ একটি বৃত্তাকার তারের কেন্দ্রে চৌম্বক ক্ষেত্রের সূত্র হলো $B = \\frac{\\mu_0 I}{2R}$ এখানে $I$ হলো তড়িৎ প্রবাহ, $R$ হলো বৃত্তের ব্যাসার্ধ, এবং $\\mu_0$ হলো শূন্যস্থানের ভেদ্যতা (permeability)। যেহেতু তারের দৈর্ঘ্য $L$ কে বৃত্তাকার করা হয়েছে, তাই তারের দৈর্ঘ্য বৃত্তের পরিধির সমান হবে, অর্থাৎ $L = 2\\pi R$ .",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q21",
          "sourceTag": "BUET 9-10, JU A 18-19 SET A",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "একটি দীর্ঘ সোজা তারের ভেতর 10amp তড়িৎ প্রবাহের প্রভাবে 0.025m দূরে কোনো বিন্দুতে চৌম্বক আবেশ -",
          "options": [
            "4μT",
            "1/8 μT",
            "8μT",
            "কোনোটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "$\\begin{aligned} \\mathrm{B}= & \\frac{\\mu_{\\mathrm{o}} \\mathrm{i}}{2 \\pi \\mathrm{a}}=\\frac{4 \\pi \\times 10^{-7} \\times 10}{2 \\pi \\times 0.025} \\\\ & =8 \\times 10^{-5}=80 \\mu \\mathrm{T}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q22",
          "sourceTag": "JU A 17-18 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "হাইড্রোজেন পরমাণুর ইলেকট্রন $5\\times10^{-11}m$ ব্যাসার্ধের বৃত্তাকার পথে প্রতি সেকেন্ডে $6.8\\times10^{15}$ বার ঘোরে । কক্ষের কেন্দ্রে চৌম্বকক্ষেত্রের মান কত? $[e=1.6\\times10^{-19}C,\\mu_0=4\\pi\\times10^{-7}\\ H/m]$",
          "options": [
            "$13.67\\ Wb/m^2$",
            "$6.8\\ Wb/m^2$",
            "$1.6\\times10^{-7}\\ Wb/m^2$",
            "$1.7\\times10\\ Wb/m^2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "আমরা জানি, $B=\\frac{\\mu_0NI}{2r}\\ \\ \\Rightarrow B=\\frac{\\mu_0NI}{2r}\\left[Q=It\\right]\\ \\ \\Rightarrow B=\\frac{4\\pi\\times10^{-7}\\times6.8\\times10^{15}\\times1.6\\times10^{-19}}{2\\times5\\times10^{-11}}$ $\\therefore B=13.67\\ Wb/m^2$ ব্যাখ্যার দ্বিতীয় ধাপে অনুলিপিকরণ ত্রুটির ফলে $\\frac{\\mu_0 NI}{2r}$ দুইবার মুদ্রিত হয়েছে; সঠিক ধাপ হলো $B = \\frac{\\mu_0 NI}{2r} = \\frac{\\mu_0 NQ}{2rt}$ (চূড়ান্ত মান $13.67,\\text{Wb/m}^2$ ও উত্তর ক সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q23",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "$r$ ব্যাসার্ধের বৃত্তাকার একটি তারের মধ্য দিয়ে $I$ বিদ্যুৎ প্রবাহিত হলে বৃত্তের কেন্দ্রে চৌম্বক ক্ষেত্রের মান কত?",
          "options": [
            "$\\frac{\\mu_0I}{\\pi r^2}$",
            "$\\frac{\\mu_0I}{2\\pi r}$",
            "$\\frac{\\mu_0I}{2r}$",
            "$\\frac{\\mu_0I}{r^2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "$r$ ব্যাসার্ধের বৃত্তাকার একটি তারের মধ্যে দিয়ে $I$ বিদ্যুৎ প্রবাহিত হলে বৃত্তের কেন্দ্রে চৌম্বক ক্ষেত্রের মান $=\\frac{\\mu_0I}{2r}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q24",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "একটি বৃত্তাকার কুন্ডলীর কেন্দ্রের চুম্বক ক্ষেত্রের মান দ্বিগুণ করতে হলে কি করতে হবে?",
          "options": [
            "কুন্ডলীর ব্যাসার্ধ দ্বিগুণ করতে হবে",
            "কুন্ডলীর পাকসংখ্যা অর্ধেক করতে হবে",
            "বিদ্যুৎ প্রবাহ অর্ধেক করতে হবে",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "কুন্ডলীর কেন্দ্রে চুম্বক ক্ষেত্রের মান, $\\mathrm{B}=\\frac{\\mu_{0} \\mathrm{NI}}{2 \\mathrm{r}}$ অর্থাৎ, $\\mathrm{B} \\propto \\frac{\\mathrm{NI}}{\\mathrm{r}}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q25",
          "sourceTag": "JU A 12-13 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "চৌম্বক প্রাবল্যর একক নয় কোনটি?",
          "options": [
            "Tesla",
            "Oerested",
            "emu/cc",
            "Amp/meter"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "চৌম্বক প্রাবল্যের একক নয় হলো emu/cc। টেসিলা, ওয়েরস্টেড এবং অ্যাম্পিয়ার/মিটার হলো চৌম্বক প্রাবল্যের একক। প্রশ্ন ও ব্যাখ্যায় সূক্ষ্ম এককগত অস্পষ্টতা রয়েছে: প্রকৃতপক্ষে Tesla ($\\text{T}$) হলো চৌম্বক ফ্লাক্স ঘনত্ব/চৌম্বক আবেশ ($B$)-এর SI একক; চৌম্বক প্রাবল্য ($H$)-এর SI একক $\\text{A m}^{-1}$ এবং CGS একক Oersted ($\\text{Oe}$)। অপরদিকে emu/cc হলো চুম্বকায়ন মাত্রা ($M$ বা $I$)-এর CGS একক, তাই প্রদত্ত বিকল্পগুলোর মধ্যে গ) emu/cc চিহ্নিত হয়েছে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q26",
          "sourceTag": "RU H 10-11",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        },
        {
          "typeId": 20403,
          "prompt": "তড়িৎবাহী দুটি সরল চৌম্বক ক্ষেত্রের মান B=?",
          "options": [
            "$\\frac{\\mu _{0} I}{4 \\pi  r}$",
            "$\\frac{\\mu _{0} I}{2 \\pi  r}$",
            "$\\frac{\\mu _{0} I}{4 \\pi }$",
            "None"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র",
            "whyThisValue": "বিদ্যুৎপরিবাহী লম্ব সরল তারের $r$ দূরত্বে কোন বিন্দুতে, $B=\\frac{\\mu_{0} I}{2 \\pi r}$ বিদ্যুৎ পরিবাহী বৃত্তাকার কুন্ডলীর ক্ষেত্রে, $B=\\frac{\\mu_{0} I}{2 r}$ প্রশ্নে মুদ্রণত্রুটি রয়েছে: তড়িৎবাহী দুটি সরল চৌম্বক ক্ষেত্রের মান-এর স্থলে তড়িৎবাহী একটি দীর্ঘ সরল তারের জন্য সৃষ্ট চৌম্বক ক্ষেত্রের মান হবে (উত্তর খ সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t3:q27",
          "sourceTag": "JU A 10-11 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বক ক্ষেত্রের ধারনা ও বায়ো স্যাভার সূত্র"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "p2-ch04-magnetism:t4",
      "title": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
      "questions": [
        {
          "typeId": 20404,
          "prompt": "নিচের কোনটি অ্যাম্পিয়ারের সুত্র?",
          "options": [
            "$\\oint \\vec{B} . d \\vec{l} = \\mu_{0} I$",
            "$\\vec{\\overline{V}} \\vec{B} = 0$",
            "$\\vec{B} = \\mu \\vec{H}$",
            "$\\vec{\\vec{E}} = \\frac{\\partial \\vec{B}}{\\partial t}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
            "whyThisValue": "অ্যাম্পিয়ারের সুত্র, $\\oint \\vec{B} . d \\vec{l} = \\mu_{0} I$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t4:q1",
          "sourceTag": "ইসহাক স্যার, FET 23-24",
          "formulaIndex": 0,
          "formulaLabel": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল"
        },
        {
          "typeId": 20404,
          "prompt": "দুটি সমান্তরাল দীর্ঘ তারে $10\\text{ A}$ ও $20\\text{ A}$ তড়িৎ প্রবাহিত হলে এবং তাদের পারস্পরিক দূরত্ব $0.10\\text{ m}$ হলে তারদ্বয়ের মধ্যে প্রতি একক দৈর্ঘ্যে ক্রিয়াশীল বলের মান কত?",
          "options": [
            "$2 \\times 10^{-4}\\text{Nm}^{-1}$",
            "$4 \\times 10^{-4}\\text{Nm}^{-1}$",
            "$4 \\times 10^{-5}\\text{Nm}^{-1}$",
            "$2 \\times 10^{-5}\\text{Nm}^{-1}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
            "whyThisValue": "। প্রতি একক দৈর্ঘ্যে বল $\\frac{F}{l} = \\frac{\\mu_0 I_1 I_2}{2\\pi d} = \\frac{4\\pi\\times 10^{-7}\\times 10\\times 20}{2\\pi\\times 0.10} = 4\\times 10^{-4},\\text{N m}^{-1}$ (উত্তর খ সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t4:q2",
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "formulaIndex": 0,
          "formulaLabel": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল"
        },
        {
          "typeId": 20404,
          "prompt": "নিম্নের কোনটি অ্যাম্পিয়ারের সূত্র?",
          "options": [
            "$\\oint \\underline{\\mathrm{B}} \\cdot \\underline{\\mathrm{d} l}=\\mu_{0} \\mathrm{I}$",
            "$\\underline{V} \\cdot \\underline{B}=0$",
            "$\\underline{\\mathrm{B}}=\\mu \\underline{\\mathrm{H}}$",
            "$\\oint \\underline{\\mathrm{B}} \\times \\underline{\\mathrm{d} l}=\\mu_{0} \\mathrm{I}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
            "whyThisValue": "কোনো বদ্ধপথ বরাবর কোনো চৌম্বকক্ষেত্রের রৈখিক সমাকলন, পথটি দ্বারা আবদ্ধ ক্ষেত্রফলের মধ্যে প্রবাহিত মোট প্রবাহমাত্রার $\\mu_{0}$ গুণ হবে, সুতরাং $\\oint \\overrightarrow{\\mathrm{B}} \\cdot \\mathrm{d} \\vec{l}=\\mu_{0} \\mathrm{I}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t4:q3",
          "sourceTag": "CU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল"
        },
        {
          "typeId": 20404,
          "prompt": "স্থির চার্জের উপর চৌম্বক বল-",
          "options": [
            "কাজ কর",
            "10 T",
            "শূন্য",
            "সর্বোচ্চ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
            "whyThisValue": "চৌম্বক বল, $F=qvB\\sin\\theta$। স্থির চার্জ অর্থাৎ $v = 0$; সুতরাং, $F = 0$। সুতরাং, স্থির চার্জ চৌম্বকক্ষেত্রে কোনো চৌম্বক বল অনুভব করে না।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t4:q4",
          "sourceTag": "JnU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল"
        },
        {
          "typeId": 20404,
          "prompt": "অ্যাম্পিয়ারের সূত্র -",
          "options": [
            "$\\oint \\vec{B} \\cdot d\\vec{l} = \\frac{\\mu_0}{i}$",
            "$\\oint \\vec{B} \\cdot d\\vec{l} = \\frac{i}{\\mu_0}$",
            "$\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 i$",
            "$\\oint \\vec{B} \\cdot d\\vec{l} = 4\\pi i$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
            "whyThisValue": "উত্তরঃ $\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 i$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t4:q5",
          "sourceTag": "CU A 21-22, প্রামাণিক স্যার, তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল"
        },
        {
          "typeId": 20404,
          "prompt": "q আধান বিশিষ্ট একটি গােলককে একটি অপরিবাহী সূতার একপ্রান্ত বেঁধে $\\omega$ কৌণিক বেগে ঘােরানাে হচ্ছে। ঘূর্ণায়মান আধানটি কী পরিমাণ বিদ্যুৎ উৎপন্ন করবে?",
          "options": [
            "ωq",
            "2πωq",
            "q/ω",
            "qω/2π"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
            "whyThisValue": "আমরা জানি, $T=2\\pi/\\omega$। আবার, $i=q/T=q\\omega/2\\pi$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t4:q6",
          "sourceTag": "DU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল"
        },
        {
          "typeId": 20404,
          "prompt": "0.5 m ব্যবধানে অবস্থিত দু'টি সমান্তরাল তারের উভয়ের মধ্য দিয়ে 10 A বিদ্যুৎ প্রবাহিত হচ্ছে। উভয় তারের দৈর্ঘ্য 0.5 m হলে এদের মধ্যে ক্রিয়াশীল বলের মান কত নিউটন (N)? $\\left[\\mu_{0}=4 \\pi \\times 10^{-7} \\mathrm{TmA}^{-1}\\right]$",
          "options": [
            "$4 \\times 10^{-5}$",
            "$2 \\times 10^{-5}$",
            "$4 \\times 10^{-4}$",
            "$2 \\times 10^{-4}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
            "whyThisValue": "এখানে, তারের দৈর্ঘ্য, $l=0.5 \\mathrm{~m}$; বিদ্যুৎ প্রবাহ, $\\mathrm{I}{1}=\\mathrm{I}{2}=10 \\mathrm{~A}$; ব্যবধান, $\\mathrm{r}=0.5 \\mathrm{~m}$। $\\mathrm{F}=\\frac{\\mu_{0} \\mathrm{I}{1} \\mathrm{I}{2}}{2 \\pi \\mathrm{r}} \\times l=\\frac{4 \\pi \\times 10^{-7} \\times 10 \\times 10}{2 \\pi \\times 0.5} \\times 0.5 \\mathrm{~N} \\therefore \\mathrm{~F}=2 \\times 10^{-5} \\mathrm{~N}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t4:q7",
          "sourceTag": "GST A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল"
        },
        {
          "typeId": 20404,
          "prompt": "একটি প্রত্যাবর্তী তড়িৎ প্রবাহকে I = 100 sin 2πt Ampere সমীকরণ দ্বারা প্রকাশ করা হয়। তড়িৎ প্রবাহের গড় বর্গীয় বর্গমূলের মান কত?",
          "options": [
            "70.7 Ampere",
            "100 Ampere",
            "50 Ampere",
            "200 Ampere"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
            "whyThisValue": "$\\mathrm{I}{0}=100 \\mathrm{~A} ; \\mathrm{I}{\\mathrm{rms}}=0.707 \\mathrm{I}{0}=0.707 \\times 100=70.7 \\mathrm{~A}$ অধ্যায়-বহির্ভূত প্রশ্ন (Misclassified)! পরিবর্তী প্রবাহের $I{\\text{rms}}$ পদার্থবিজ্ঞান ২য় পত্রের ৫ম অধ্যায়ের প্রশ্ন। উত্তর ক সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t4:q8",
          "sourceTag": "DU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল"
        },
        {
          "typeId": 20404,
          "prompt": "নিচের কোনটি অ্যাম্পিয়ারের সূত্র?",
          "options": [
            "$\\vec{B} = \\mu  \\vec{H}$",
            "$\\vec{\\nabla} \\times  \\vec{B} = 0$",
            "$\\oint \\vec{B} . d \\vec{l} = \\mu _{0} i$",
            "$\\vec{\\nabla} \\times  \\vec{E} = - \\frac{\\partial \\vec{B}}{\\partial t}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
            "whyThisValue": "অ্যাম্পিয়ার এর সূত্র : কোন বদ্ধ পথ বরাবর কোন চোম্বক ক্ষেত্রের রৈখিক সমাকলন, পথটি দ্বারা বেষ্টিত ক্ষেত্রেফলের ভেতর প্রবাহিত মোট প্রবাহমাত্রার $\\mu_{0}$ গুণ। $\\therefore \\oint \\overrightarrow{\\mathrm{B}} \\cdot \\mathrm{d} \\overrightarrow{\\mathrm{l}}=\\mu_{0} \\mathrm{i}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t4:q9",
          "sourceTag": "CU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল"
        },
        {
          "typeId": 20404,
          "prompt": "v বেগে গতিশীল একটি চার্জিত কণা চৌম্বকক্ষেত্র $\\vec{B}$ এর অভিলম্ব বরাবর ঐ ক্ষেত্রে প্রবেশ করার ফলে r ব্যাসার্ধের পথে ঘুরতে থাকে। $\\vec{B}$ এর মান কম করলে কি ঘটবে?",
          "options": [
            "v বৃদ্ধি পাবে",
            "v হ্রাস পাবে",
            "r বৃদ্ধি পাবে",
            "r হ্রাস পাবে"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
            "whyThisValue": "। বৃত্তাকার পথের ব্যাসার্ধ $r = \\frac{mv}{qB}$, তাই $B$ কমালে $r$ বৃদ্ধি পাবে (উত্তর গ সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t4:q10",
          "sourceTag": "RU C 16-17",
          "formulaIndex": 0,
          "formulaLabel": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল"
        },
        {
          "typeId": 20404,
          "prompt": "20 পাক ও 3 cm ব্যাসার্ধ বিশিষ্ট একটি বৃত্তাকার কুণ্ডলীতে 6 A বিদ্যুৎ প্রবাহিত হলে চুম্বক ভ্রামকের মান-",
          "options": [
            "$20 \\times  6 \\times  3 \\times  10^{- 4}$",
            "$20 \\times  6 \\times  3.14 \\times  9 \\times  10^{- 4}$",
            "$20 \\times  6 \\times  3.14 \\times  3 \\times  10^{- 4}$",
            "$20 \\times  6 \\times  9 \\times  10^{- 4}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
            "whyThisValue": "$M=N I A =20 \\times 6 \\times \\pi \\times\\left(3 \\times 10^{-2}\\right)^{2} =20 \\times 6 \\times 3.14 \\times 9 \\times 10^{-4}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t4:q11",
          "sourceTag": "JU A 16-17 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল"
        },
        {
          "typeId": 20404,
          "prompt": "50 পাকবিশিষ্ট একটি কুন্ডলীতে 0.01 sec এ 10-3 Wb ফ্লাক্স পরিবর্তন করা হলে কুন্ডলীতে সৃষ্ট আবিষ্ট তড়িৎচালক বলের মান কত?",
          "options": [
            "1 V",
            "5 V",
            "10 V",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
            "whyThisValue": "$\\varepsilon = N \\left| \\frac{\\Delta \\Phi}{\\Delta t} \\right| = 50 \\times \\left| \\frac{10^{-3}}{0.01} \\right| = 50 \\times 10^{-1} = 5$ অধ্যায়-বহির্ভূত প্রশ্ন (Misclassified)! ফ্যারাডের তড়িৎচৌম্বক আবেশ সূত্র পদার্থবিজ্ঞান ২য় পত্রের ৫ম অধ্যায়ের প্রশ্ন। হিসাব ও উত্তর খ) 5 V সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t4:q12",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল"
        },
        {
          "typeId": 20404,
          "prompt": "কোন স্থানে বিনতি কোণ ও ভূ- চৌম্বক ক্ষেত্রের মোট প্রাবল্যোর মান যথাক্রমে 60° এবং 48 Am-1 হলে ভূ- চৌম্বক ক্ষেত্রের আনুভূমিক প্রাবল্যের মান কত?",
          "options": [
            "12 Am-1",
            "24√3 Am-1",
            "24 Am-1",
            "12√3 Am-1"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
            "whyThisValue": "অনুভূমিক প্রাবল্যের মান, $\\mathrm{H}=\\mathrm{I} \\cos \\alpha=48 \\cos 60^{\\circ}=24 \\mathrm{Am}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t4:q13",
          "sourceTag": "JU A 14-15 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল"
        },
        {
          "typeId": 20404,
          "prompt": "একটি ট্যানজেন্ট গ্যালভানোমিটারের ব্যাস 6.28 m এবং পাকসংখ্যা 100 । যন্ত্রের মধ্যদিয়ে কত তড়িৎ প্রবাহিত হলে বিক্ষেপ কোণ 45° হবে? (μ0 = 4π × 10-7 wb/Amp-m, H = 4 × 10-5 T)",
          "options": [
            "2.5 A",
            "2.5*10^-8 A",
            "2.5*10^-7 A",
            "2A"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
            "whyThisValue": "ব্যাস $(D) = 6.28 \\text{ m}$, সুতরাং ব্যাসার্ধ $(r) = D/2 = 6.28/2 = 3.14 \\text{ m}$; পাকসংখ্যা $(n) = 100$; বিক্ষেপ কোণ $(\\theta) = 45^\\circ$; $\\mu_0 = 4\\pi \\times 10^{-7} \\text{ Wb/Amp-m}$; ভূ-চুম্বক ক্ষেত্রের অনুভূমিক উপাংশ $(H) = 4 \\times 10^{-5} \\text{ T}$। ট্যানজেন্ট গ্যালভানোমিটারের সূত্র হলো: $I = \\frac{2rH}{\\mu_0 n} \\tan \\theta$। উপরের সূত্রে মানগুলো বসিয়ে পাই: $I = \\frac{2 \\times 3.14 \\times 4 \\times 10^{-5}}{4\\pi \\times 10^{-7} \\times 100} \\tan(45^\\circ) = \\frac{8\\pi \\times 10^{-5}}{4\\pi \\times 10^{-5}} = \\frac{8}{4} = 2$। প্রবাহিত তড়িৎ প্রবাহের মান $2 \\text{ A}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t4:q14",
          "sourceTag": "RU H 12-13, RU H 11-12",
          "formulaIndex": 0,
          "formulaLabel": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল"
        },
        {
          "typeId": 20404,
          "prompt": "পানির আয়তন গুণাঙ্ক = 0.2×1010 Nm2 বলতে পানির আদি আয়তনের সমান আয়তন হ্রাস করতে পানির প্রতি বর্গমিটার ক্ষেত্রফলের উপর লম্বভাবে চারিদিক থেকে যে বল প্রয়োগ করতে হবে তার পরিমাণ হবে?",
          "options": [
            "0.5 × 1010 N",
            "0.2 × 1010 N",
            "0.3 × 1010 N",
            "0.4 × 1010 N"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
            "whyThisValue": "পানির আয়তন গুণাঙ্ক (K) এর সংজ্ঞা অনুযায়ী, $K = \\frac{\\Delta P}{(\\Delta V/V)}$ যেখানে $\\Delta P$ হলো চাপ পরিবর্তন, $\\Delta V$ হলো আয়তনের পরিবর্তন এবং $V$ হলো আদি আয়তন। প্রশ্নমতে, পানির আয়তন গুণাঙ্ক $K = 0.2 \\times 10^{10} \\text{ Nm}^{-2}$। এছাড়াও বলা হয়েছে যে পানির আদি আয়তনের সমান আয়তন হ্রাস করতে হবে, অর্থাৎ $\\Delta V = V$। এক্ষেত্রে, $\\frac{\\Delta V}{V} = 1$। এখন, আয়তন গুণাঙ্কের সূত্রে এই মানগুলো বসালে পাই: $0.2 \\times 10^{10} \\text{ Nm}^{-2} = \\frac{\\Delta P}{1} \\Rightarrow \\Delta P = 0.2 \\times 10^{10} \\text{ Nm}^{-2}$। এখানে $\\Delta P$ হলো চাপ পরিবর্তন, যা প্রতি বর্গমিটার ক্ষেত্রফলের উপর প্রযুক্ত বলের সমান। অর্থাৎ, প্রতি বর্গমিটার ক্ষেত্রফলের উপর $0.2 \\times 10^{10} \\text{ N}$ বল প্রয়োগ করতে হবে। সঠিক উত্তর হলো $0.2 \\times 10^{10} \\text{ N}$। অধ্যায়-বহির্ভূত প্রশ্ন (Misclassified)! এটি পদার্থবিজ্ঞান ১ম পত্রের ৭ম অধ্যায় (পদার্থের গাঠনিক ধর্ম — আয়তন গুণাঙ্ক) এর প্রশ্ন, চৌম্বকত্ব অধ্যায়ের নয়। এছাড়া প্রশ্নে Nm2-এর স্থলে Nm⁻² হবে (উত্তর খ সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t4:q15",
          "sourceTag": "RU H 11-12",
          "formulaIndex": 0,
          "formulaLabel": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল"
        },
        {
          "typeId": 20404,
          "prompt": "0.2 tesla সুষম চৌম্বকক্ষেত্রের মধ্য দিয়ে একটি ইলেকট্রন 106 ms-1 বেগে গতিশীল। বেগের অভিমুখে চৌম্বক ক্ষেত্রে লম্ব বরাবর ইলেকট্রনটির উপর প্রযুক্ত চৌম্বক বলের মান কত হবে?",
          "options": [
            "3.2 × 10-13 N",
            "3.2 × 10-14 N",
            "4.2 × 10-13 N",
            "5.2 × 10-14 N"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
            "whyThisValue": "$F = Q v B \\sin \\theta = 1.6 \\times 10^{-19} \\times 10^{6} \\times 0.2 \\times \\sin 90^{\\circ} = 3.2 \\times 10^{-14} \\mathrm{~N}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t4:q16",
          "sourceTag": "RU H 10-11",
          "formulaIndex": 0,
          "formulaLabel": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল"
        },
        {
          "typeId": 20404,
          "prompt": "চৌম্বক প্রাবল্য একটি -",
          "options": [
            "ভেক্টর রাশি",
            "স্কেলার রাশি",
            "ভেক্টর ও স্কেলার রাশি",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
            "whyThisValue": "সদিক/ভেক্টর রাশি : সরণ, ওজন, বেগ, ত্বরণ, বল, তড়িৎ প্রাবল্য চৌম্বক তীব্রতা, পৃষ্ঠটান, সান্দ্রতা গুণাংক, তড়িৎ প্রবাহ, টর্ক ইত্যাদি। • অদিক/স্কেলার রাশি : দৈর্ঘ্য, ভর, দ্রুতি, কাজ, শক্তি, সময়, তড়িৎ বিভব, চাপ। ব্যাখ্যায় গুরুতর ধারণাগত ত্রুটি রয়েছে! ব্যাখ্যায় তড়িৎ প্রবাহ (electric current), পৃষ্ঠটান এবং সান্দ্রতা গুণাংক-কে ভেক্টর রাশির তালিকায় লেখা হয়েছে। প্রকৃতপক্ষে তড়িৎ প্রবাহ একটি স্কেলার রাশি (দিক থাকলেও ভেক্টর যোগের সূত্র মানে না)। তবে প্রশ্নের মূল উত্তর ক) ভেক্টর রাশি সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t4:q17",
          "sourceTag": "JU A 11-12 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল"
        },
        {
          "typeId": 20404,
          "prompt": "সুষম চৌম্বকক্ষেত্রের প্রাবল্যের মান 15 NWb-1 । উক্ত ক্ষেত্রে +6Wb মেরুশক্তির একটি মেরু স্থাপন করা হল। মেরুর উপর ক্রিয়ারত বলের মান ও প্রকৃতি-",
          "options": [
            "(6×15) N ও আকর্ষণধর্মী",
            "(6×15) N ও বিকর্ষণধর্মী",
            "15/6 N ও আকর্ষণধর্মী",
            "15/6 N ও বিকর্ষণধর্মী"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
            "whyThisValue": "প্রাবল্য দুটিই ধনাত্মক হওয়ায় বল বিকর্ষণধর্মী হবে। বল $\\mathrm{F}=\\mathrm{mH}=(15 \\times 6) \\mathrm{N}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t4:q18",
          "sourceTag": "JU A 10-11 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল"
        },
        {
          "typeId": 20404,
          "prompt": "চৌম্বক আবেশের এস আই একক হল-",
          "options": [
            "অ্যাম্পিয়ার",
            "টেসলা",
            "কুরী",
            "টেসলা-মিটার/অ্যাম্পিয়ার"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল",
            "whyThisValue": "চৌম্বক আবেশ বা চৌম্বক বল, $B=\\frac{\\phi}{A}$। একক $\\text{wbm}^{-2}$ বা, Tesla ব্যাখ্যায় 'চৌম্বক বল' লেখা হয়েছে; সঠিক পরিভাষা হবে 'চৌম্বক আবেশ বা চৌম্বক ফ্লাক্স ঘনত্ব' ($B = \\Phi/A$, একক $\\text{Wb m}^{-2}$ বা টেসলা)। উত্তর খ সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t4:q19",
          "sourceTag": "JU A 10-11 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "আম্পিয়ারের সূত্র ও চৌম্বকক্ষেত্রের বল"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "p2-ch04-magnetism:t5",
      "title": "স্থায়ী ও অস্থায়ী চৌম্বক",
      "questions": [
        {
          "typeId": 20405,
          "prompt": "নিচের কোন ধাতুটির চৌম্বক প্রবণতা সবচেয়ে বেশী?",
          "options": [
            "নিকেল",
            "শক্ত লোহা",
            "কোবাল্ট",
            "নরম লোহা"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্থায়ী ও অস্থায়ী চৌম্বক",
            "whyThisValue": "এখানে প্রতিটি বস্তুই ফেরোম্যাগনেটিক কিন্তু এদের মধ্যে নরম লোহার আপেক্ষিক চৌম্বক প্রবেশ্যতা সবচেয়ে বেশি অর্থাৎ, এর চৌম্বক প্রবণতাও সবচেয়ে বেশি।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t5:q1",
          "sourceTag": "JnU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "স্থায়ী ও অস্থায়ী চৌম্বক"
        },
        {
          "typeId": 20405,
          "prompt": "কুরী বিন্দু কি?",
          "options": [
            "যে নির্দিষ্ট তাপমাত্রায় ফেরোচৌম্বক ধর্ম লোপ পায়",
            "যে নির্দিষ্ট চাপে প্যারাচৌম্বক ধর্ম লোপ পায়",
            "যে নির্দিষ্ট তাপমাত্রায় ডায়াচৌম্বক ধর্ম লোপ পায়",
            "যে নির্দিষ্ট চাপে ফেরোচৌম্বক ধর্ম লোপ পায়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্থায়ী ও অস্থায়ী চৌম্বক",
            "whyThisValue": "তাপমাত্রার একটি নির্দিষ্ট মান অতিক্রম করলেই ফেরোচৌম্বক পদার্থ চুম্বকত্ব হারায়। এই তাপমাত্রাকে কুরী তাপমাত্রা বলে। Mind It:- প্যারাচৌম্বক পদার্থ ও ডায়াচৌম্বক পদার্থে কুরী বিন্দু নেই ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t5:q2",
          "sourceTag": "CU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "স্থায়ী ও অস্থায়ী চৌম্বক"
        },
        {
          "typeId": 20405,
          "prompt": "কোন ফেরো চৌম্বক পদার্থে ____ চুম্বকায়ন ও বিচুম্বকায়ন প্রক্রিয়ায় কিছু শক্তি অপচয় হয় এবং বৈদ্যুতিক চুম্বকে এর মান যতটা সম্ভব ___ রাখা হয়।",
          "options": [
            "হিস্টেরেসিস ও কম",
            "হল ইফেক্ট ও কম",
            "হিস্টেরেসিস ও বেশি",
            "হল ইফেক্ট ও বেশি"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্থায়ী ও অস্থায়ী চৌম্বক",
            "whyThisValue": "কোন ফেরো চৌম্বক পদার্থে হিস্টেরেসিস চুম্বকায়ন ও বিচুম্বকায়ন প্রক্রিয়ায় কিছু শক্তি অপচয় হয় এবং বৈদ্যুতিক চুম্বকে এর মান যতটা সম্ভব কম রাখা হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t5:q3",
          "sourceTag": "JU A 19-20 SET-C",
          "formulaIndex": 0,
          "formulaLabel": "স্থায়ী ও অস্থায়ী চৌম্বক"
        },
        {
          "typeId": 20405,
          "prompt": "চৌম্বক হিস্টোরেসিস এর ধর্ম তৈরিতে কোনটার সাথে কোনটার পরিবর্তন লক্ষ্য করা হয়?",
          "options": [
            "চুম্বক মাত্রার পরিবর্তন এর সাথে চৌম্বক প্রাবল্যের মাত্রা",
            "তড়িৎ প্রবাহের পরিবর্তন এর সাথে চুম্বকের মাত্রা",
            "চৌম্বক প্রাবল্যের পরিবর্তন এর সাথে চুম্বকের মাত্রা",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্থায়ী ও অস্থায়ী চৌম্বক",
            "whyThisValue": "হিস্টোরেসিস পরীক্ষায় চুম্বক প্রাবল্যের সাথে চৌম্বক মাত্রার পরিবর্তন পর্যালোচনা ($H-I$ লেখা) করা হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t5:q4",
          "sourceTag": "JU A 16-17 SET 7",
          "formulaIndex": 0,
          "formulaLabel": "স্থায়ী ও অস্থায়ী চৌম্বক"
        },
        {
          "typeId": 20405,
          "prompt": "প্যারাচৌম্বক পদার্থের আপেক্ষিক চৌম্বক প্রবেশ্যতার মান -",
          "options": [
            "1-এর সমান",
            "1-এর চেয়ে সামান্য বড়",
            "1-এর চেয়ে সামান্য ছোট",
            "1-এর চেয়ে অনেক ছোট"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্থায়ী ও অস্থায়ী চৌম্বক",
            "whyThisValue": "। প্যারাচৌম্বক পদার্থের আপেক্ষিক চৌম্বক প্রবেশ্যতা $\\mu_r$-এর মান $1$-এর চেয়ে সামান্য বড় (উত্তর খ সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t5:q5",
          "sourceTag": "RU H 14-15",
          "formulaIndex": 0,
          "formulaLabel": "স্থায়ী ও অস্থায়ী চৌম্বক"
        },
        {
          "typeId": 20405,
          "prompt": "কোনটি ফেরোচৌম্বক পদার্থ?",
          "options": [
            "অ্যালুমিনিয়াম",
            "আন্টি মণি",
            "কোবাল্ট",
            "জিংক"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্থায়ী ও অস্থায়ী চৌম্বক",
            "whyThisValue": "ফেরোচৌমক পদার্ৰ : লোহা, নিকেল, কোবাল্ট প্রভৃতি।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t5:q6",
          "sourceTag": "RU H 16-17, RU F 13-14",
          "formulaIndex": 0,
          "formulaLabel": "স্থায়ী ও অস্থায়ী চৌম্বক"
        },
        {
          "typeId": 20405,
          "prompt": "কুরী বিন্দু হল এমন এক তাপমাত্রা যে তাপমাত্রায় চুম্বকের-",
          "options": [
            "চুম্বকত্ব নষ্ট হতে শুরু করে",
            "অন্য চুম্বকের রৈখিক সজ্জা সম্পূর্ণ বিনষ্ট হয়ে যায়",
            "অনুচুম্বকগুলোর শৃংখলা ভাংতে শুরু হবে",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্থায়ী ও অস্থায়ী চৌম্বক",
            "whyThisValue": "কুরী বিন্দু হল এমন এক তাপমাত্রা যে তাপমাত্রায় চুম্বকের চুম্বকত্ব নষ্ট হতে শুরু করে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t5:q7",
          "sourceTag": "JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "স্থায়ী ও অস্থায়ী চৌম্বক"
        },
        {
          "typeId": 20405,
          "prompt": "চুম্বকের মেরুদ্বয়ের সংযোজক কাল্পনিক সরলরেখাকে বলে-",
          "options": [
            "চৌম্বক অক্ষ",
            "চৌম্বক অক্ষ শক্তি",
            "চৌম্বক দৈর্ঘ্য",
            "চৌম্বক মধ্য তল"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্থায়ী ও অস্থায়ী চৌম্বক",
            "whyThisValue": "চৌম্বক অক্ষ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t5:q8",
          "sourceTag": "JU A 10-11 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "স্থায়ী ও অস্থায়ী চৌম্বক"
        },
        {
          "typeId": 20405,
          "prompt": "ফেরোচৌম্বক যে তাপমাত্রায় প্যারাচৌম্বকে পরিণত হয় তাকে বলা হয়-",
          "options": [
            "Debye temperature",
            "Neel temperature",
            "Curie temperature",
            "None of these"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্থায়ী ও অস্থায়ী চৌম্বক",
            "whyThisValue": "সর্বোচ্চ যে তাপমাত্রায় ফেরোচৌম্বক পদার্থপ্যারাচৌম্বক পদার্থে পরিণত হয় তাকে ঐ পদার্থের Curie Temperature বলে। যেমন: লোহার কুরী তাপমাত্রা = 770°C",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t5:q9",
          "sourceTag": "DU A 06-07",
          "formulaIndex": 0,
          "formulaLabel": "স্থায়ী ও অস্থায়ী চৌম্বক"
        },
        {
          "typeId": 20405,
          "prompt": "কোনটি প্যারা চুম্বক পদার্থ?",
          "options": [
            "লোহা",
            "কোবাল্ড",
            "অ্যালুমিনিয়াম",
            "নিকেল"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্থায়ী ও অস্থায়ী চৌম্বক",
            "whyThisValue": "। লোহা, কোবাল্ট ও নিকেল ফেরোচৌম্বক; অ্যালুমিনিয়াম প্যারাচৌম্বক পদার্থ (উত্তর গ সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t5:q10",
          "sourceTag": "RU F 11-12",
          "formulaIndex": 0,
          "formulaLabel": "স্থায়ী ও অস্থায়ী চৌম্বক"
        },
        {
          "typeId": 20405,
          "prompt": "কোন একটি চুম্বকের দুই প্রান্তের মধ্যবর্তী দূরত্বকে কি বলে?",
          "options": [
            "চৌম্বক দৈর্ঘ্য",
            "জ্যামিতিক দৈর্ঘ্য",
            "কুরী দৈর্ঘ্য",
            "সুষম দৈর্ঘ্য"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্থায়ী ও অস্থায়ী চৌম্বক",
            "whyThisValue": "। কোনো চুম্বকের দুই প্রান্তের মধ্যবর্তী দূরত্বকে জ্যামিতিক দৈর্ঘ্য বলে (উত্তর খ সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t5:q11",
          "sourceTag": "RU G 15-16",
          "formulaIndex": 0,
          "formulaLabel": "স্থায়ী ও অস্থায়ী চৌম্বক"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "p2-ch04-magnetism:t6",
      "title": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান",
      "questions": [
        {
          "typeId": 20406,
          "prompt": "কোন স্থানের ভূ-চৌম্বক ক্ষেত্রের আনুভূমিক ও উলম্ব প্রাবল্যের মান সমান হলে ঐ স্থানের বিনতি কোণের মান কত হবে?",
          "options": [
            "60°",
            "30°",
            "45°",
            "40°"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান",
            "whyThisValue": "আমরা জানি, চৌম্বক ক্ষেত্রের আনুভূমিক উপাংশ, $H = B \\cos \\delta$ এবং উল্লম্ব উপাংশ, $V = B \\sin \\delta$। শর্তমতে, $V = H \\Rightarrow B \\sin \\delta = B \\cos \\delta \\Rightarrow \\tan \\delta = 1 \\therefore \\delta = 45^{\\circ}$ যা বিনতি কোণ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t6:q1",
          "sourceTag": "BUP FST 17-18",
          "formulaIndex": 0,
          "formulaLabel": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান"
        },
        {
          "typeId": 20406,
          "prompt": "পূর্ণ একটি চক্রের জন্য দিক পরিবর্তী তড়িৎ প্রবাহের গড় মান.......।",
          "options": [
            "$\\frac{1}{2} i_{p e a k}$",
            "$\\frac{1}{\\sqrt{2}} i_{p e a k}$",
            "0",
            "$\\frac{1}{\\pi} i_{p e a k}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান",
            "whyThisValue": "পূর্ণচক্রের জন্য : • গড় তড়িচ্চালক শক্তি, $\\bar{\\varepsilon}=0$ • গড় তড়িৎ প্রবাহ, $\\bar{I}=0$। অর্ধচক্রের জন্য : • গড় তড়িচ্চালক শক্তি, $\\bar{\\varepsilon}=0.637 \\varepsilon_{0}$ [তড়িচ্চালক শক্তির শীর্ষমানের 0.637 গুণ বা $63.7 \\%$ ] • গড় তড়িৎ প্রবাহ, $\\overline{\\mathrm{I}}=0.637 \\mathrm{I}_{0}$ [তড়িৎ প্রবাহের শীর্ষমানের 0.637 গুণ বা $63.7 \\%$ ] অধ্যায়-বহির্ভূত প্রশ্ন (Misclassified)! দিক পরিবর্তী প্রবাহের গড় মান পদার্থবিজ্ঞান ২য় পত্রের ৫ম অধ্যায়ের প্রশ্ন। উত্তর গ) 0 সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t6:q2",
          "sourceTag": "CU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান"
        },
        {
          "typeId": 20406,
          "prompt": "যে তাপমাত্রায় কোনো ফেরো-চৌম্বক পদার্থের চুম্বকত্ব শুন্য হয়, সে তাপমাত্রাকে বলা হয়-",
          "options": [
            "রৈখিক তাপমাত্রা",
            "স্বাভাবিক তাপমাত্রা",
            "পরম তাপমাত্রা",
            "কুরি তাপমাত্রা"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান",
            "whyThisValue": "যে তাপমাত্রায় কোন ফেরোচৌম্বক পদার্থের চুম্বকত্ব শূন্য হয়, সে তাপমাত্রাকে কুরি বিন্দু/তাপমাত্রা বা ক্রান্তি তাপমাত্রা বলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t6:q3",
          "sourceTag": "CU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান"
        },
        {
          "typeId": 20406,
          "prompt": "পৃথিবীর উভয় চৌম্বক মেরুতে বিনতির মান—",
          "options": [
            "0°",
            "45°",
            "90°",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান",
            "whyThisValue": "পৃথিবীর উভয় চৌম্বক মেরুতে বিনতির মান 90°।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t6:q4",
          "sourceTag": "JU A 20-21 SET A, প্রামাণিক স্যার, তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান"
        },
        {
          "typeId": 20406,
          "prompt": "একটি পদার্থের ম্যাগনেটাইজেশন এর মান চৌম্বক প্রাবল্যের সাপেক্ষে ঋণাত্মক।পদার্থটি-",
          "options": [
            "প্যারাচৌম্বক",
            "ডায়াচৌম্বক",
            "ফেরোচৌম্বক",
            "ফেরিচৌম্বক"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান",
            "whyThisValue": "একটি পদার্থের ম্যাগনেটাইজেশন এর মান চৌম্বক প্রাবল্যের সাপেক্ষে ঋণাত্মক হলে পদার্থটি ডায়াচৌম্বক পদার্থ হবে। ডায়াচৌম্বক পদার্থগুলো চৌম্বক ক্ষেত্রের প্রভাবে বিপরীত দিকে সামান্যভাবে চৌম্বকত্ব লাভ করে, যার কারণে এদের ম্যাগনেটাইজেশন চৌম্বক প্রাবল্যের সাপেক্ষে ঋণাত্মক হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t6:q5",
          "sourceTag": "RU H 15-16",
          "formulaIndex": 0,
          "formulaLabel": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান"
        },
        {
          "typeId": 20406,
          "prompt": "কোন স্থানের ভূ চৌম্বক ক্ষেত্রের আনুভূমিক ও উলম্ব উপাংশের মান সমান হলে, ঐ স্থানের বিনতি কোণের মান কত?",
          "options": [
            "30°",
            "45°",
            "60°",
            "75°"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান",
            "whyThisValue": "ভূ-চৌম্বক ক্ষেত্রের আনুভূমিক উপাংশকে $B_h$ এবং উলম্ব উপাংশকে $B_v$ দ্বারা প্রকাশ করা হয়। বিনতি কোণকে $\\theta$ দ্বারা প্রকাশ করা হয়। $\\tan \\theta = B_v / B_h$। যদি $B_h = B_v$ হয়, তাহলে $\\tan \\theta = 1 \\Rightarrow \\theta = \\arctan(1) = 45^\\circ$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t6:q6",
          "sourceTag": "RU H 14-15",
          "formulaIndex": 0,
          "formulaLabel": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান"
        },
        {
          "typeId": 20406,
          "prompt": "কোন স্থানে ভূচৌম্বক ক্ষেত্রের অনুভূমিক প্রাবল্যের উপাংশ উলম্ব প্রাবল্যের দ্বিগুণ হলে, ঐ স্থানের বিনতি কোণের মান কত?",
          "options": [
            "45°",
            "tan-12",
            "30°",
            "tan-1(1/2)"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান",
            "whyThisValue": "আমরা জানি, ভূ-চৌম্বকের আনুভূমিক উপাংশ, $H = B \\cos\\delta$ এবং উল্লম্ব উপাংশ, $V = B \\sin\\delta$। $\\therefore \\frac{V}{H} = \\tan \\delta$। প্রশ্নমতে, $H = 2V \\therefore \\frac{V}{2V} = \\tan \\delta \\therefore \\delta = \\tan^{-1} \\frac{1}{2}$। (Ans)",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t6:q7",
          "sourceTag": "JU A 12-13 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান"
        },
        {
          "typeId": 20406,
          "prompt": "যদি কোনো স্থানে ভূ-চুম্বকক্ষেত্রের অনুভূমিক ও উলম্ব উপাংশ সমান হয় তবে বিনতি কোণ কোনটি?",
          "options": [
            "30°",
            "0°",
            "45°",
            "90°"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান",
            "whyThisValue": "যদি কোনো স্থানে ভূ-চুম্বকক্ষেত্রের অনুভূমিক উপাংশ $H$ এবং উলম্ব উপাংশ $V$ সমান হয়, অর্থাৎ $H = V$ হয়, তাহলে বিনতি কোণ $\\theta$ নির্ণয় করতে হবে। আমরা জানি, বিনতি কোণের সংজ্ঞা অনুযায়ী: $\\tan \\theta = \\frac{V}{H}$। যেহেতু $V = H$ (প্রশ্নানুসারে), $\\tan \\theta = \\frac{H}{H} = 1 \\Rightarrow \\theta = \\tan^{-1}(1) = 45^\\circ$। সুতরাং বিনতি কোণ হবে $45^\\circ$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t6:q8",
          "sourceTag": "RU F 14-15",
          "formulaIndex": 0,
          "formulaLabel": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান"
        },
        {
          "typeId": 20406,
          "prompt": "কোন স্থানে বিচ্যুতি কোণ 30 ° এবং বিনতি কোণ 45 °। ভূচৌম্বক ক্ষেত্রের অনুভূমিক প্রাবল্য 31.85 Nwb-1। ঐ স্থানে ভৌগলিক মধ্যতলে ভূচৌম্বক ক্ষেত্রের প্রাবল্যর উলম্ব উপাংশ হবে-",
          "options": [
            "31.85 tan45 °",
            "31.85 sin45 °",
            "31.45 cos45 °",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান",
            "whyThisValue": "$V=H \\tan \\delta=31.85 \\tan 45^{\\circ}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t6:q9",
          "sourceTag": "JU A 10-11 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান"
        },
        {
          "typeId": 20406,
          "prompt": "ভূ-চুম্বক মেরুতে বিনতি কোণ কত?",
          "options": [
            "0",
            "π/4",
            "π/2",
            "π"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান",
            "whyThisValue": "ভূ-চুম্বক মেরুতে বিনতি কোণ = $\\frac{\\pi}{2}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t6:q10",
          "sourceTag": "DU A 04-05, RU F 11-12, NSTU B 17-18",
          "formulaIndex": 0,
          "formulaLabel": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান"
        },
        {
          "typeId": 20406,
          "prompt": "যদি H এবং V যথাক্রমে কোন স্থানে চৌম্বক ক্ষেত্রের আনুভূমিক এবং উলম্ব উপাংশ হয় যেখানে বিনতি কোণ 60°, তবে-",
          "options": [
            "V = H",
            "V = √3H",
            "V = 1/√3 H",
            "V = √3/2 H"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান",
            "whyThisValue": "$\\tan \\delta=\\frac{V}{H} \\Rightarrow V=\\tan 60^{\\circ} \\times H=\\sqrt{3} H$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t6:q11",
          "sourceTag": "RU G 16-17",
          "formulaIndex": 0,
          "formulaLabel": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান"
        },
        {
          "typeId": 20406,
          "prompt": "প্রিজম কোন 60° ও প্রতিসরাঙ্ক √2 হলে নূন্যতম বিচ্যুতি কোণ কত?",
          "options": [
            "30°",
            "40°",
            "60°",
            "90°"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান",
            "whyThisValue": "প্রদত্ত মানসমূহ: প্রিজম কোণ, $A = 60^\\circ$; প্রতিসরাঙ্ক, $\\mu = \\sqrt{2}$; ন্যূনতম বিচ্যুতি কোণ, $\\delta_m = ?$। সূত্র: $\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}$। সমাধান: $\\sqrt{2} = \\frac{\\sin\\left(\\frac{60^\\circ + \\delta_m}{2}\\right)}{\\sin(30^\\circ)} \\Rightarrow \\sin\\left(\\frac{60^\\circ + \\delta_m}{2}\\right) = 0.5 \\times \\sqrt{2} = \\frac{1}{\\sqrt{2}} \\Rightarrow \\frac{60^\\circ + \\delta_m}{2} = 45^\\circ \\Rightarrow 60^\\circ + \\delta_m = 90^\\circ \\Rightarrow \\delta_m = 30^\\circ$। সঠিক উত্তর: (A) $30^\\circ$ অধ্যায়-বহির্ভূত প্রশ্ন (Misclassified)! এটি পদার্থবিজ্ঞান ২য় পত্রের ৬ষ্ঠ অধ্যায় (জ্যামিতিক আলোকবিজ্ঞান — প্রিজম) এর প্রশ্ন, ভূ-চৌম্বকত্ব অধ্যায়ের নয় (হিসাব ও উত্তর ক) 30° সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t6:q12",
          "sourceTag": "RU G 15-16",
          "formulaIndex": 0,
          "formulaLabel": "পৃথিবীর চৌম্বকক্ষেত্র ও উপাদান"
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "p2-ch04-magnetism:t7",
      "title": "ইলেকট্রন স্পিন ও চৌম্বকক্ষেত্র",
      "questions": [
        {
          "typeId": 20407,
          "prompt": "নিচের কোনটি পোলারাইজার নয়?",
          "options": [
            "Tourmaline",
            "Fresnel biprism",
            "Calcite",
            "Nicol prism"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ইলেকট্রন স্পিন ও চৌম্বকক্ষেত্র",
            "whyThisValue": "আলোকের সমবর্তন (Polarisation of light) আড় তরঙ্গের একটি প্রকৃষ্ট প্রমাণ। টুর্মালিন হচ্ছে কয়েকটি ধাতুর অক্সাইডের রাসায়নিক সংমিশ্রণে তৈরি ষড়ভুজ আকৃতির স্বচ্ছ এবং হালকা সবুজ বর্ণের কেলাস। টুর্মালিন, নিকল প্রিজম এবং পোলারয়েড সমবর্তক ও বিশ্লেষক হিসেবে ব্যবহৃত হয়। অধ্যায়-বহির্ভূত প্রশ্ন (Misclassified)! এটি পদার্থবিজ্ঞান ২য় পত্রের ৭ম অধ্যায় (ভৌত আলোকবিজ্ঞান — আলোর সমবর্তন) এর প্রশ্ন, চৌম্বকত্ব অধ্যায়ের নয় (উত্তর খ) Fresnel biprism সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t7:q1",
          "sourceTag": "DU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "ইলেকট্রন স্পিন ও চৌম্বকক্ষেত্র"
        },
        {
          "typeId": 20407,
          "prompt": "কোন স্থানের ভূ-চুম্বক ক্ষেত্রের মান 2× 10-5T এবং বিনতি কোন ৩০° হলে এর উলম্ব উপাংশের মান কত?",
          "options": [
            "1 x 10-5T",
            "1.5 x 10-5T",
            "4.2 x 10-5T",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ইলেকট্রন স্পিন ও চৌম্বকক্ষেত্র",
            "whyThisValue": "কোনো স্থানের ভূ-চুম্বক ক্ষেত্রের মান $(B) = 2 \\times 10^{-5}\\text{ T}$ এবং বিনতি কোণ $(\\delta) = 30^\\circ$ হলে এর উলম্ব উপাংশের মান নির্ণয় করতে হবে। আমরা জানি, ভূ-চুম্বক ক্ষেত্রের উলম্ব উপাংশ $(V) = B \\sin\\delta = (2 \\times 10^{-5}) \\times \\sin(30^\\circ) = (2 \\times 10^{-5}) \\times 0.5 = 1 \\times 10^{-5}\\text{ T}$। অতএব, এর উলম্ব উপাংশের মান হলো $1 \\times 10^{-5}\\text{ T}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t7:q2",
          "sourceTag": "RU C 14-15",
          "formulaIndex": 0,
          "formulaLabel": "ইলেকট্রন স্পিন ও চৌম্বকক্ষেত্র"
        },
        {
          "typeId": 20407,
          "prompt": "হাইড্রোজেনের পরমাণুতে 5×10-11m ব্যাসার্ধের বৃত্তাকার কক্ষপথে ইলেকট্রন প্রতি সেকেন্ডে 6.8×10¹⁵ বার ঘুরে। কক্ষপথের কেন্দ্রে চৌম্বক ক্ষেত্রের মান -",
          "options": [
            "2.01×10-25T",
            "13.67 T",
            "8.54×1014",
            "12.65 T"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ইলেকট্রন স্পিন ও চৌম্বকক্ষেত্র",
            "whyThisValue": "প্রয়োজনীয় সূত্র- • বৃত্তাকার পথ/তারের ক্ষেত্রে, $B=\\frac{\\mu_{0} N I}{2 r}$ • সোজাপথ বা লম্বা তারের ক্ষেত্রে, $B=\\frac{\\mu_{0} I}{2 \\pi d}$। $\\therefore$ চৌম্বকক্ষেত্র, $B=\\frac{\\mu_{0} \\mathrm{NI}}{2 \\mathrm{r}}=\\frac{\\mu_{0} \\mathrm{Nq}}{2 \\mathrm{rt}}=\\frac{4 \\pi \\times 10^{-7} \\times 6.8 \\times 10^{15} \\times 1.6 \\times 10^{-19}}{2 \\times 5 \\times 10^{-11} \\times 1}=13.67 \\mathrm{~T}$ ট্যাগে JU A 18-10 সম্ভবত মুদ্রণত্রুটি (সম্ভাব্য সাল JU A 18-19); মূল ট্যাগ অপরিবর্তিত রাখা হয়েছে। হিসাবটি সঠিক ($B \\approx 13.67,\\text{T}$, উত্তর খ)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t7:q3",
          "sourceTag": "JU A 18-10 SET D",
          "formulaIndex": 0,
          "formulaLabel": "ইলেকট্রন স্পিন ও চৌম্বকক্ষেত্র"
        },
        {
          "typeId": 20407,
          "prompt": "কোন স্থানে ভূ-চৌম্বক ক্ষেত্রের অনুভূমিক ও উলম্ব উপাংশের মান সমান হলে ঐ স্থানে বিনতি কোণ কত?",
          "options": [
            "30°",
            "45°",
            "60°",
            "90°"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ইলেকট্রন স্পিন ও চৌম্বকক্ষেত্র",
            "whyThisValue": "বিনতি কোণ $\\delta$ হলে $\\tan\\delta = \\frac{V}{H}$, যেখানে V ও H যথাক্রমে ভূ-চৌম্বক ক্ষেত্রের উলম্ব ও অনুভূমিক উপাংশ। $V = H \\Rightarrow \\tan\\delta = 1 \\Rightarrow \\delta = 45^\\circ$। সঠিক উত্তর: (খ) $45^\\circ$",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t7:q4",
          "sourceTag": "RU H 12-13",
          "formulaIndex": 0,
          "formulaLabel": "ইলেকট্রন স্পিন ও চৌম্বকক্ষেত্র"
        },
        {
          "typeId": 20407,
          "prompt": "একটি তড়িৎবাহী তারকে প্রবাহের অভিমুখে বৃদ্ধাঙ্গুলি প্রসারিত করে ডান হাত দিয়ে মুষ্টিবদ্ধ করে ধরলে অন্যান্য আঙ্গুলের মাথা চৌম্বক ক্ষেত্রের অভিমুখ নির্দেশ করে। এটি-",
          "options": [
            "ম্যাক্সওয়েল কর্ক-স্ক্রু সুত্র",
            "ফ্লেমিং এর ডান হস্ত সুত্র",
            "বায়োট স্যাভার্ট সূত্র",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ইলেকট্রন স্পিন ও চৌম্বকক্ষেত্র",
            "whyThisValue": "ফ্লেমিং-এর ডান হস্ত নিয়ম : একটি বিদ্যুৎবাহী তারকে বিদ্যুৎ প্রবাহের দিকে বৃদ্ধাঙ্গুলি রেখে দক্ষিণ হস্তে ধরলে অন্য আঙ্গুলগুলি চৌম্বক ক্ষেত্রের অভিমুখে তারটিকে ঘিরে থাকবে। গুরুত্বপূর্ণ ধারণাগত ও উত্তর-ত্রুটি! প্রশ্নে বর্ণিত নিয়মটি হলো ডান হস্ত মুষ্টি নিয়ম / ডান হস্ত বৃদ্ধাঙ্গুলি নিয়ম (Right-hand grip / thumb rule), যা ফ্লেমিং-এর ডান হস্ত সূত্র (Fleming's Right-Hand Rule) নয়। ফ্লেমিং-এর ডান হস্ত সূত্র আবিষ্ট তড়িৎ প্রবাহের দিক নির্ণয়ে ব্যবহৃত হয় (বৃদ্ধাঙ্গুলি: গতির দিক, তর্জনী: চৌম্বক ক্ষেত্র, মধ্যমা: আবিষ্ট তড়িৎ প্রবাহ)। Chorcha-এর চিহ্নিত উত্তর খ) ফ্লেমিং এর ডান হস্ত সুত্র অসঠিক; প্রদত্ত বিকল্পগুলোর মধ্যে সঠিক উত্তর হওয়া উচিত ঘ) কোনটিই নয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t7:q5",
          "sourceTag": "JU A 10-11 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ইলেকট্রন স্পিন ও চৌম্বকক্ষেত্র"
        },
        {
          "typeId": 20407,
          "prompt": "একটি চলকুন্ডলী গ্যালভানোমিটার হ্রাসঙ্কের মান 18 × 10-3 Arad-1. 3.14mA বিদ্যুৎ প্রবাহের বিক্ষেপণ কত?",
          "options": [
            "20°",
            "10°",
            "30°",
            "40°"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ইলেকট্রন স্পিন ও চৌম্বকক্ষেত্র",
            "whyThisValue": "একটি চলকুন্ডলী গ্যালভানোমিটারের হ্রাসঙ্ক (reduction factor) হলো $K = 18 \\times 10^{-3}\\text{ A rad}^{-1}$। প্রবাহমাত্রা (current) $I = 3.14\\text{ mA} = 3.14 \\times 10^{-3}\\text{ A}$। গ্যালভানোমিটারের বিক্ষেপণ (deflection) এবং প্রবাহমাত্রার মধ্যে সম্পর্ক হলো: $I = K\\theta$, যেখানে $\\theta$ হলো রেডিয়ানে বিক্ষেপণ। সুতরাং, $\\theta = I/K = (3.14 \\times 10^{-3}\\text{ A}) / (18 \\times 10^{-3}\\text{ A rad}^{-1}) \\approx 0.1744\\text{ radian}$। এখন, রেডিয়ানকে ডিগ্রিতে রূপান্তর করতে হবে: $\\theta = 0.1744 \\times (180/\\pi) \\approx 9.99^\\circ \\approx 10^\\circ$। সুতরাং, সঠিক উত্তর হলো $10^\\circ$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch04-magnetism:t7:q6",
          "sourceTag": "RU F 13-14",
          "formulaIndex": 0,
          "formulaLabel": "ইলেকট্রন স্পিন ও চৌম্বকক্ষেত্র"
        }
      ]
    }
  ]
};
