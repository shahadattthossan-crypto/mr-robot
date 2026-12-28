import type { FullBankChapterData } from "./types";

export const FULL_BANK_P1_CH03_KINEMATICS: FullBankChapterData = {
  "subject": "physics",
  "paper": 1,
  "chapterNumber": 3,
  "chapterId": "ch03-kinematics",
  "chapterNameBn": "গতিবিদ্যা",
  "sourceKind": "full-md",
  "totalMcqCount": 137,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "ch03-kinematics:t1",
      "title": "প্রসঙ্গ কাঠামো",
      "questions": [
        {
          "typeId": 10301,
          "prompt": "বস্তুর অবস্থান বা গতি বর্ণনার জন্য যে স্থানাংক ব্যবস্থা গ্রহণ করা হয়, তাকে বলে-",
          "options": [
            "নির্দেশ বিন্দু",
            "নির্দেশ কাঠামো",
            "স্থানাংক কাঠামো",
            "রূপান্তর বিধি"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রসঙ্গ কাঠামো",
            "whyThisValue": "স্থানাঙ্ক ব্যবস্থা দ্বারা কোন বস্তুর অবস্থান নির্দেশ করা হয়।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t1:q1",
          "sourceTag": "JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "প্রসঙ্গ কাঠামো"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "ch03-kinematics:t2",
      "title": "গতি বিষয়ক রাশিমালা",
      "questions": [
        {
          "typeId": 10302,
          "prompt": "একটি গতিশীল বস্তুর সরণের সমীকরণ $x = (4t^2 + 3t)m$, $2 s$ পর বস্তুটির বেগ কত?",
          "options": [
            "$3 ms^{-1}$",
            "$8 ms^{-1}$",
            "$19 ms^{-1}$",
            "$22 ms^{-1}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "সঠিক উত্তর: $19 ms^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q1",
          "sourceTag": "GST A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "মুক্তভাবে পড়ন্ত কোনো বস্তু চতুর্থ সেকেন্ডে কত দূরত্ব অতিক্রম করবে?",
          "options": [
            "78.4 m",
            "44.1 m",
            "39.2 m",
            "34.3 m"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "আমরা জানি, $\\begin{aligned} S & =u+\\frac{1}{2} a(2 t-1) \\ & =\\frac{1}{2} g(2 \\times 4-1) \\ & =\\frac{1}{2} g \\times 7 \\ & =\\frac{7 \\times 9.8}{2} \\ & =34.3 \\mathrm{~m} \\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q2",
          "sourceTag": "FET 23-24",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "10 N এর একটি বল 2 kg ভর বিশিষ্ট একটি স্থির বস্তুর ওপর ক্রিয়া করে। যদি 4 সেকেন্ড পরে বলের ক্রিয়া বন্ধ হয়ে যায়, তবে প্রথম থেকে ৪ সেকেন্ড পরে বস্তুটি কত দূরে যাবে?",
          "options": [
            "120 m",
            "119 m",
            "121 m",
            "112 m"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "শুদ্ধি নোট: মূল প্রশ্নে \"প্রথম থেকে ৪ সেকেন্ড পরে\" অংশে ইংরেজি 8-এর পরিবর্তে বাংলা ৪ মুদ্রণত্রুটি হয়েছে; প্রকৃত সময় $8\\text{ s}$ হবে। ত্বরণ, $a = \\frac{F}{m} = \\frac{10}{2} = 5\\text{ ms}^{-2}$। প্রথম $4\\text{ s}$-এ অতিক্রান্ত দূরত্ব, $s_1 = \\frac{1}{2}at_1^2 = \\frac{1}{2} \\times 5 \\times 4^2 = 40\\text{ m}$ এবং অর্জিত বেগ, $v = at_1 = 5 \\times 4 = 20\\text{ ms}^{-1}$। বলের ক্রিয়া বন্ধ হওয়ার পর পরবর্তী $4\\text{ s}$ সমবেগে অতিক্রান্ত দূরত্ব, $s_2 = vt_2 = 20 \\times 4 = 80\\text{ m}$। সুতরাং প্রথম থেকে $8\\text{ s}$ পরে মোট দূরত্ব, $s = s_1 + s_2 = 40 + 80 = 120\\text{ m}$। (আক্ষরিক অর্থে $4\\text{ s}$ ধরলে দূরত্ব হতো $40\\text{ m}$।)",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q3",
          "sourceTag": "KhU B 25-26",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "আদি বেগবিশিষ্ট বস্তু সমত্বরণে চলমান হলে বেগ-সময় লেখচিত্রের সরলরেখাটি",
          "options": [
            "মূলবিন্দুগামী",
            "x-অক্ষ ছেদনকারী",
            "y-অক্ষ ছেদনকারী",
            "x-অক্ষের সমান্তরাল"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "সমত্বরণে চলমান বস্তুর বেগ $v = u + at$, যা $v$–$t$ লেখচিত্রে একটি সরলরেখা (ঢাল $a$)। $t = 0$ সময়ে $v = u \\neq 0$, তাই রেখাটি মূলবিন্দু দিয়ে যায় না, বরং বেগ-অক্ষকে (y-অক্ষ) $u$ বিন্দুতে ছেদ করে। ত্বরণ থাকায় রেখাটি x-অক্ষের সমান্তরালও নয় (সেটি সমবেগের ক্ষেত্রে হয়)। সঠিক উত্তর: (গ) y-অক্ষ ছেদনকারী",
            "steps": [
              "ক. মূলবিন্দুগামী: বস্তুর আদি বেগ শূন্য $(v_0 = 0)$ হলে $t = 0$ সময়ে বেগ $v = 0$ হতো এবং সরলরেখাটি মূলবিন্দু দিয়ে যেত। এখানে আদি বেগ বিদ্যমান। খ. $x$-অক্ষ ছেদনকারী: সাধারণ লেখচিত্রে $x$-অক্ষ সময় নির্দেশ করে; শুরুর মুহূর্তেই সময় অতিক্রান্ত হয়ে ঋণাত্মক দিকে $x$-অক্ষ ছেদ করার এই ব্যাখ্যা প্রচলিত বেগ-সময় লেখচিত্রে প্রযোজ্য নয়। ঘ. $x$-অক্ষের সমান্তরাল: ত্বরণ শূন্য $(a = 0)$ অর্থাৎ সুষম বেগে চললে বেগ-সময় লেখচিত্র $x$-অক্ষের সমান্তরাল হতো, সমত্বরণে নয়।"
            ]
          },
          "signature": "fullmd:ch03-kinematics:t2:q4",
          "sourceTag": "RU C 25-26 (Shift-1)",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "h উচ্চতা থেকে একটি বস্তুকে বিনা বাধায় পড়তে দিলে ভূমি হতে কত উচ্চতার এর গতিশক্তি বিভব শক্তির দ্বিগুণ হবে?",
          "options": [
            "h/6",
            "h/3",
            "2h/3",
            "5h/6"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "ধরি, x উচ্চতায় গতিশক্তি বিভবশক্তির দ্বিগুণ হবে। প্রশ্নমতে, $\\begin{aligned} & 2 E_{p}=E_{k} \\ \\Rightarrow & 2 m g x=\\frac{1}{2} m v^{2} \\ \\Rightarrow & 2 m g x=\\frac{1}{2} m \\times 2 g(h-x) \\ \\Rightarrow & 2 x=h-x \\ \\Rightarrow & 3 x=h \\ \\therefore & x=\\frac{h}{3} \\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q5",
          "sourceTag": "FET 23-24",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি গতিশীল বস্তুর সরণের সমীকরণ x= 4t^2 + 10t m হলে 0.5 min পর বস্তুটির বেগ কত?",
          "options": [
            "14 ms^-¹",
            "250 ms^-¹",
            "240 ms^-¹",
            "4 ms^-¹"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "দেওয়া আছে, সরণের সমীকরণ, $x = 4t^2 + 10t$ সময়, $t = 0.5$ মিনিট $= 0.5 \\times 60$ সেকেন্ড $= 30$ সেকেন্ড। বেগ $(v)$ নির্ণয় করতে সরণের সমীকরণকে সময়ের $(t)$ সাপেক্ষে অন্তরীকরণ (differentiate) করতে হবে:",
            "steps": [
              "$v = \\frac{dx}{dt} = \\frac{d}{dt}(4t^2 + 10t) = 8t + 10$",
              "এখন সমীকরণে $t = 30$ সেকেন্ড বসিয়ে পাই:",
              "$v = 8(30) + 10$",
              "$v = 240 + 10 = 250 \\text{ m/s}$",
              "অতএব, $0.5$ min পর বস্তুটির বেগ $250$ m/s হবে।"
            ]
          },
          "signature": "fullmd:ch03-kinematics:t2:q6",
          "sourceTag": "CU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি 60 W ক্ষমতা বিশিষ্ট 3kg ভরের যন্ত্র শুরুতে 5ms^-1 বেগে সরলরেখায় চলছে। 2 সেকেন্ড পরে যন্ত্রটির বেগ কত হবে?",
          "options": [
            "6.5ms^-1",
            "8ms^-1",
            "10.25ms^-1",
            "12ms^-1"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "দেওয়া আছে:",
            "steps": [
              "ক্ষমতা, $P = 60\\text{ W}$",
              "ভর, $m = 3\\text{ kg}$",
              "আদিবেগ, $u = 5\\text{ m s}^{-1}$",
              "সময়, $t = 2\\text{ s}$",
              "শেষবেগ, $v = ?$ গাণিতিক ব্যাখ্যা ও সমাধান: ক্ষমতার সংজ্ঞা অনুযায়ী, $t$ সময়ে কৃত কাজ (বা অর্জিত গতিশক্তি) হলো: $W = P \\times t$ $W = 60\\text{ W} \\times 2\\text{ s} = 120\\text{ J}$ কাজ-শক্তি উপপাদ্য (Work-Energy Theorem) অনুযায়ী, বস্তুর দ্বারা কৃত কাজ হলো তার গতিশক্তির পরিবর্তনের সমান: $W = \\Delta E_k = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2$ বা, $120 = \\frac{1}{2} \\times 3 \\times v^2 - \\frac{1}{2} \\times 3 \\times (5)^2$ $120 = 1.5v^2 - 1.5 \\times 25$ $120 = 1.5v^2 - 37.5$ $1.5v^2 = 120 + 37.5$ $1.5v^2 = 157.5$ $v^2 = \\frac{157.5}{1.5} = 105$ $v = \\sqrt{105} \\approx 10.247\\text{ m s}^{-1}$"
            ]
          },
          "signature": "fullmd:ch03-kinematics:t2:q7",
          "sourceTag": "KhU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "সরলরেখায় সমত্বরণে চলমান বস্তুর গতিরসূত্র কোনটি?",
          "options": [
            "$v = u + ft$",
            "$s = ut - \\frac{1}{2}ft^2$",
            "$v^2 = u^2 - 2fs$",
            "$v = u - ft$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "সঠিক উত্তর: $v = u + ft$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q8",
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "8.6N বাতাসের অতিক্রম করে 2 kg ভরের একটি কাঁঠাল, গাছ থেকে সোজা নিচের দিকে পড়ছে। তাহলে কাঁঠালের ত্বরণ কত?",
          "options": [
            "5.5 m/s",
            "5.5 ms^-2",
            "6.65 m/s^-2",
            "5.6 m/s"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "সঠিক উত্তর: 5.5 ms^-2",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q9",
          "sourceTag": "KhU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি বস্তু $t$ সময়ে $r$ ব্যাসার্ধের বৃত্তাকার পথে একবার ঘুরে আসে। বস্তুটির দ্রুতি ও সরণের পার্থক্য কত?",
          "options": [
            "0",
            "$2\\pi r$",
            "$\\frac{2\\pi r}{t}$",
            "$2\\pi$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "একটি পূর্ণ ঘূর্ণনে অতিক্রান্ত দূরত্ব $2\\pi r$, তাই দ্রুতি $= \\frac{2\\pi r}{t}$, এবং আদি ও শেষ অবস্থান একই হওয়ায় সরণ $= 0$ (গড় বেগ $= 0$)। ফলে পার্থক্য $= \\frac{2\\pi r}{t} - 0 = \\frac{2\\pi r}{t}$। শুদ্ধি নোট: মাত্রাগতভাবে দ্রুতি ($\\text{ms}^{-1}$) ও সরণ ($\\text{m}$) ভিন্ন রাশি; প্রশ্নে সম্ভবত \"দ্রুতি ও গড় বেগের পার্থক্য\" বোঝানো হয়েছে।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q10",
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি গতিশীল বস্তুর কোন মুহূর্তের সরণ $x = (4t^2 + 5t + 9)\\text{ m}$। $3\\text{ s}$ পরে বস্তুটির বেগ কত হবে?",
          "options": [
            "$38\\text{ ms}^{-1}$",
            "$29\\text{ ms}^{-1}$",
            "$41\\text{ ms}^{-1}$",
            "$50\\text{ ms}^{-1}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "সঠিক উত্তর: $29\\text{ ms}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q11",
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "If a particle travels 720 cm in the $11^{th}$ second and 960 cm in the $15^{th}$ second, what is the acceleration of the particle?",
          "options": [
            "$30 \\mathrm{~cm} / \\mathrm{s}^ 2$",
            "$40 \\mathrm{~cm} / \\mathrm{s} ^2$",
            "$50 \\mathrm{~cm} / \\mathrm{s}^ 2$",
            "$60 \\mathrm{~cm} / \\mathrm{s} ^2$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "ত্বরণ $=\\frac{960-720}{15-11}=\\frac{240}{4}=60 \\mathrm{~cm} / \\mathrm{s}^{2}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q12",
          "sourceTag": "FET 22-23",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "60 m উঁচু থেকে একটি বল ফেলা হল। অন্য একটি বল একই সময়ে 30 ms$^{-1}$ বেগে উপরে নিক্ষেপ করা হলে কতক্ষণে তারা মিলিত হবে?",
          "options": [
            "1 s",
            "1.5 s",
            "2 s",
            "0.5 s"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$\\therefore 60 - \\mathrm{h} = \\frac{1}{2}\\mathrm{gt}^{2}$ $\\mathrm{h} = 30\\mathrm{t} - \\frac{1}{2}\\mathrm{gt}^{2}$ $\\mathrm{(i)} + \\mathrm{(ii)} \\Rightarrow 60 =$ $30t \\Rightarrow t = 2s$ শটকাট: $s = vt \\Rightarrow 60 = 30 \\times t \\Rightarrow t = 2s$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q13",
          "sourceTag": "GST A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি গাড়ির বেগ প্রতি ঘণ্টা 90 কিলোমিটার। গাড়ির বেগ নিম্নের কোনটির সমান?",
          "options": [
            "$0.25 \\mathrm{~ms}^{-2}$",
            "$50 \\mathrm{~ms}^{-1}$",
            "$25 \\mathrm{~ms}^{-1}$",
            "$9000 \\mathrm{mmin}^{-1}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$90 \\mathrm{~km} / \\mathrm{h}=\\frac{(90 \\times 1000)}{3600}=25 \\mathrm{~m} / \\mathrm{sec}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q14",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি গাড়ির বেগ প্রতি ঘন্টায় 90 কিলোমিটার। চালক ব্রেক ধরে গাড়িটিকে 0.5 মিনিটে থামায়। গাড়িটিকে থামাতে অতিক্রান্ত দূরত্ব নির্ণয় কর।",
          "options": [
            "$780 \\mathrm{~m}$",
            "$390 \\mathrm{~m}$",
            "$1110 \\mathrm{~m}$",
            "$738 \\mathrm{~m}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$\\mathrm{u}=90 \\mathrm{kmh}^{-1}=\\frac{90}{3.6} \\mathrm{~ms}^{-1}=25 \\mathrm{~ms}^{-1}$ $\\mathrm{v}=0 \\mathrm{~ms}^{-1}, \\mathrm{t}=0.5 \\mathrm{~min}=30 \\mathrm{sec}$ $\\therefore$ অতিক্রান্ত দূরত্ব, $\\mathrm{S}=\\left(\\frac{\\mathrm{u}+\\mathrm{v}}{2}\\right) \\mathrm{t}=\\frac{25 \\times 30}{2}=375 \\approx 390 \\mathrm{~m}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q15",
          "sourceTag": "FET 21-22",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "স্থির অবস্থান থেকে সমত্বরণে চলমান বস্তুর অতিক্রান্ত দূরত্ব সময়ের সাথে ......?",
          "options": [
            "সমানুপাতিক",
            "বর্গের সমানুপাতিক",
            "ব্যস্তানুপাতিক",
            "বর্গের ব্যস্তানুপাতিক"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$\\begin{array}{l}S=u t+\\frac{1}{2} a t^{2} \\\\ \\therefore s \\propto t^{2}\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q16",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "বেগের মাত্রা কোনটি?",
          "options": [
            "$LT^{- 1}$",
            "$L^{2}T^{- 1}$",
            "$L^{- 1}T$",
            "$L^{2}T$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$\\begin{array}{l}v=\\frac{s}{t} \\\\ \\text{বেগের একক }=\\mathrm{ms}^{-1} \\\\ \\therefore \\text{বেগের মাত্রা }=\\left[L T^{-1}\\right] \\\\ \\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q17",
          "sourceTag": "SB 21, CTG.B 19, প্রামাণিক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি বস্তুকে 100m/s বেগের সাথে খাঁড়াভাবে উপরের দিকে নিক্ষেপ করা হয়। 3 সেকেন্ড পর বস্তুর বেগ নির্ণয় কর।",
          "options": [
            "$42 \\mathrm{~m} / \\mathrm{s}$",
            "$-42 \\mathrm{~m} / \\mathrm{s}$",
            "$69 \\mathrm{~m} / \\mathrm{s}$",
            "none"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$\\mathrm{v}=\\mathrm{u}-\\mathrm{gt}=100-9.8 \\times 3=70.6 \\mathrm{~ms}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q18",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি গতিশীল বস্তুর সরণ $x=\\left(t^{2}+3 t\\right)$ মিটার হলে 2 sec পরে বস্তুটির বেগ কত?",
          "options": [
            "7m/s",
            "10 m/s",
            "8 m/s",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "দেওয়া আছে, $x=t^{2}+3 t$, সময় $t=2 \\mathrm{sec}$ $\\therefore \\mathrm{v}=\\frac{\\mathrm{dx}}{\\mathrm{dt}}=2 \\mathrm{t}+3=2 \\times 2+3=4+3=7 \\mathrm{~ms}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q19",
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "20 ms^-1 বেগে গতিশীল একটি বস্তুর বেগ প্রতি সেকেন্ডে 3 ms^-2 হারে হ্রাস পায়। থেমে যাওয়ার আগে বস্তুটি কত দূরত্ব অতিক্রম করবে?",
          "options": [
            "67.66 m",
            "66.67 m",
            "76.66 m",
            "96.67 m"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$v^{2}=u^{2}-2 a s$ $\\therefore s=\\frac{u^{2}-v^{2}}{2 a}=\\frac{(20)^{2}-0}{2 \\times 3}=66.67 m$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q20",
          "sourceTag": "JU A 10-11 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি বস্তু ছাদ হতে মুক্তভাবে 4 সেকেন্ডে ভূমিতে পতিত হয়। শেষ 2 সেকেন্ডে বস্তুটি কত দূরত্ব অতিক্রম করল?",
          "options": [
            "128 ফুট",
            "16 ফুট",
            "96 ফুট",
            "192 ফুট"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "মুক্ত ভাবে পতিত বস্তুর ক্ষেত্রে নিচের সমীকরণ প্রযোজ্য: $s = \\frac{1}{2} g t^2$ এখানে $g$ হলো মাধ্যাকর্ষণের ত্বরণ, যা সাধারণত $32 , \\text{ft/s}^2$ ধরা হয়। পূর্ণ 4 সেকেন্ডে বস্তুটি যা দূরত্ব অতিক্রম করবে: $s = \\frac{1}{2} \\times 32 \\times 4^2 = 256 , \\text{feet}$ প্রথম 2 সেকেন্ডে বস্তুটি যা দূরত্ব অতিক্রম করবে: $s' = \\frac{1}{2} \\times 32 \\times 2^2 = 64 , \\text{feet}$ তাহলে শেষ 2 সেকেন্ডে দূরত্ব হবে: $s'' = 256 - 64 = 192 , \\text{feet}$ অতএব, বস্তুটি শেষ 2 সেকেন্ডে 192 ফুট দূরত্ব অতিক্রম করবে। সঠিক উত্তর: 192 ফুট",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q21",
          "sourceTag": "CU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "1.0 kg ভরের বস্তুকে 4 m/sec আদিবেগে এবং 1 kg-wt বল প্রয়োগ করলে কত মিটার উচ্চতায় উঠানো যাবে?",
          "options": [
            "0.4 m",
            "0.12 m",
            "0.16 m",
            "0.81 m"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$h = \\frac{u^2}{2g} = \\frac{4^2}{2 \\times 9.8} = 0.81 \\text{ m}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q22",
          "sourceTag": "JU A 23-24 SET-I",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "কোনটি তাৎক্ষণিক বেগের জন্য সঠিক সূত্র?",
          "options": [
            "$v=\\frac{dx}{dt}$",
            "$v=\\frac{x}{t}$",
            "$v=\\frac{t}{x}$",
            "$v=xt$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "তাৎক্ষণিক বেগ $= \\frac{\\text{ক্ষুদ্র দূরত্ব}}{\\text{ক্ষুদ্র সময়}}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q23",
          "sourceTag": "RU C 21-22 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "স্থিরাবস্থা থেকে সমত্বরণে গতিশীল কোন বস্তুর শেষবেগ অতিক্রান্ত দূরত্বের-",
          "options": [
            "সমান",
            "বর্গমূলের ব্যস্তানুপাতিক",
            "বর্গের বর্গমূলের সমানুপাতিক",
            "বর্গমূলের সমানুপাতিক"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$\\begin{array}{l}v^{2}=u^{2}+2 a s \\\\ v^{2} \\propto s \\\\ \\therefore v \\propto \\sqrt{s}\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q24",
          "sourceTag": "RU C 21-22 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একজন ভর্তি পরীক্ষার্থী ঢাকা থেকে চট্টগ্রাম বিশ্ববিদ্যালয়ে এসে ভর্তি পরীক্ষা দিয়ে আবার ঢাকায় ফিরে গেল। সড়কপথে ঢাকা থেকে চট্টগ্রাম বিশ্ববিদ্যালয়ের দূরত্ব 265 km। উক্ত পরীক্ষার্থীর সরণ কত?",
          "options": [
            "365 km",
            "0 km",
            "265√2 km",
            "265/√2 km"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "কোন বস্তুর অবস্থান ভেক্টরের পরিবর্তনকে সরণ বলে। যেহেতু ঢাকা থেকে এসে আবার ঢাকায় ফিরে গেল তাই উক্ত পরীক্ষার্থীর সরণ শূণ্য।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q25",
          "sourceTag": "CU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একজন ছাত্র 4 ms^-1 বেগে স্কুলে গেল এবং 6 ms^-1 বেগে স্কুল থেকে ফিরল। গড় দ্রুতি কত?",
          "options": [
            "10 ms^-1",
            "4.8 ms^-1",
            "5.6 ms^-1",
            "5 ms^-1"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "স্কুলে যাবার সময়, $t_1 = \\frac{\\text{দূরত্ব}}{\\text{বেগ}} = \\frac{S}{4}$ (ধরি, স্কুল ও বাড়ির দূরত্ব $Sm$) স্কুল থেকেফেরার সময়, $t_2 = \\frac{\\text{দূরত্ব}}{\\text{বেগ}} = \\frac{S}{6}$ গড় দ্রুতি = $\\frac{\\text{মোট দূরত্ব}}{\\text{মোটসময়}}$ $=\\frac{S+S}{t_1+t_2}$ (স্কুলে যাওয়া ও আসা মিলিয়ে) $=\\frac{2S}{\\frac{S}{4}+\\frac{S}{6}}$ $=\\frac{2}{\\frac{1}{4}+\\frac{1}{6}} = 4.8ms^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q26",
          "sourceTag": "RU C 20-21 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "1 কেজি ভরের একটি বস্তু 1 মিটার ব্যাসার্ধ বিশিষ্ট একটি গোলকের কেন্দ্র থেকে যাত্রা শুরু করে 2 সেকেন্ডে গোলকের পৃষ্ঠে পৌঁছালা। বস্তুটি আদিবেগ 2 মি./সে. হলে, গোলকের পৃষ্ঠে পৌঁছানোর সময় বস্তুর ত্বরণ কত ছিল?",
          "options": [
            "50 m/sec$^2$",
            "-1.5 m/sec$^2$",
            "10 m/sec$^2$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "আমরা জানি, সুষম ত্বরণের ক্ষেত্রে অতিক্রান্ত দূরত্বের সমীকরণ: $s = ut + \\frac{1}{2}at^2$",
            "steps": [
              "এখানে দেওয়া আছে: অতিক্রান্ত দূরত্ব (গোলকের ব্যাসার্ধ), $s = 1$ m আদিবেগ, $u = 2$ m/s (সামঞ্জস্যপূর্ণ করার জন্য পরিবর্তিত) সময়, $t = 2$ s ত্বরণ, $a = ?$ $1 = (2 \\times 2) + \\frac{1}{2} \\times a \\times (2)^2$ $1 = 4 + 2a$ $2a = 1 - 4$ $2a = -3$ $a = -1.5$ m/s$^2$ গোলকের পৃষ্ঠে পৌঁছানোর সময় বস্তুটির ত্বরণ হবে $-1.5$ m/s$^2$ (অর্থাৎ 1.5 মি./সে.$^2$ হারে মন্দন ঘটবে)।"
            ]
          },
          "signature": "fullmd:ch03-kinematics:t2:q27",
          "sourceTag": "JU A 23-24 SET-Q",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি খেলনা ট্রেন 2ms^-1 আদিবেগ ও 0.5 ms^-2 সমত্বরণে চলছে। 30m অতিক্রম করার পর এর বেগ কত হবে?",
          "options": [
            "5.25 ms^-1",
            "5.83 ms^-1",
            "6.02 ms^-1",
            "6.29 ms^-1"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$v^{2}=u^{2}+2 a s \\Rightarrow v^{2}=2^{2}+2 \\times 0.5 \\times 30 \\Rightarrow v^{2}=34$ $\\therefore \\mathrm{v}=5.83 \\mathrm{~ms}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q28",
          "sourceTag": "CU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি গাড়ী 10 ms^-^1 ধ্রুব গতিতে 100m ব্যাসার্ধের বৃত্তাকার পথে চললে এর ত্বরণ",
          "options": [
            "0.1ms^-2",
            "1ms^-2",
            "10ms^-2",
            "100ms^-2"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$a=\\frac{v^{2}}{r}=\\frac{10^{2}}{100}=1 \\mathrm{~ms}^{-2}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q29",
          "sourceTag": "CU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি পাথরকে $4.9\\ m/s$বেগে সোজা উপরের দিকে নিক্ষেপ করা হলো । কত সময় পর পাথরটি ভূ-পৃষ্ঠে ফিরে আসবে?$[g=9.8\\ m/s^2]$",
          "options": [
            "4.9 s",
            "9.8 s",
            "1 s",
            "2 s"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$T=\\frac{2v_o}{g}\\Rightarrow T=\\frac{2\\times4.9}{9.8}=1\\sec$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q30",
          "sourceTag": "DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "50 kg ভরের একটি বস্তু 150 m উচ্চতা থেকে ছেড়ে দেওয়া হলাে। 5 sec পর ভূমি থেকে বস্তুটির উচ্চতা কত? (g=10 m sec^-2)",
          "options": [
            "125 m",
            "25 m",
            "50 m",
            "100 m"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "5 sec এ বস্তুটি নেমে আসে=$\\frac{1}{2}$ gt² =0.5×10×5²=125 So, ভূমি থেকে উচ্চতা =150-125=25 m",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q31",
          "sourceTag": "RU C 20-21 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "f(x-vt) =Constant সমীকরণটি কোনটির ক্ষেত্রে প্রযোজ্য?",
          "options": [
            "সমবেগে গতিশীল অগ্রগামী তরঙ্গের",
            "স্থির বস্তুকণার",
            "চক্রাকার পথে চলমান বস্তুর",
            "সরল দোলকের"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "সঠিক উত্তর: সমবেগে গতিশীল অগ্রগামী তরঙ্গের",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q32",
          "sourceTag": "RU C 18-19",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "বহুতল বিশিষ্ট একটি দালানের ছাদের কিনার থেকে একটি পাথর ছেড়ে দিলে পাথরটি ভূমিতে পড়ার 2 সেকেন্ড পূর্বে দালানের ছাদ থেকে 58.8m নিচে নেমে আসে। দালানের উচ্চতা কত?",
          "options": [
            "9.8m",
            "19.6m",
            "78.4m",
            "None"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$58.8=\\frac{1}{2} \\times 9.8 \\times \\mathrm{t}{1}^{2} \\Rightarrow \\mathrm{t}{1}=2 \\sqrt{3} \\therefore \\mathrm{t}=\\mathrm{t}_{1}+2=2 \\sqrt{3}+2$ $\\therefore \\mathrm{S}=\\mathrm{ut}+\\frac{1}{2} \\mathrm{gt}^{2}=0+\\frac{1}{2} \\times 9.8 \\times(2 \\sqrt{3}+2)^{2}=146.296 \\mathrm{~m}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q33",
          "sourceTag": "RU C 18-19",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একই স্থান হতে দুটি পাথর একযোগে নিচে ফেলা হল। প্রথমটি স্থির অবস্থা হতে নিচের দিকে এবং দ্বিতীয়টি কিছু পরিমাণ আনুভূমিক বেগ নিয়ে যাত্রা শুরু করল। কোন পাথরটি আগে ভূমি স্পর্শ করবে?",
          "options": [
            "প্রথমটি",
            "একই সময়ে ভূমি স্পর্শ করবে",
            "দ্বিতীয়টি",
            "দ্বিতীয়টি ভূমিতে পড়বে না"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "মুক্তভাবে পড়ন্ত বস্তুর সূত্রানুসারে, অভিকর্ষজ ত্বরণের প্রভাবে কোনো বস্তুর উল্লম্ব গতির ক্ষেত্রে, তার আনুভূমিক গতি কোনো প্রভাব ফেলে না। প্রথম পাথরটি স্থির অবস্থা থেকে শুধুমাত্র উল্লম্বভাবে নিচে পড়ছে, তাই এর উল্লম্ব গতি শুধুমাত্র অভিকর্ষজ বল দ্বারা প্রভাবিত হয়। দ্বিতীয় পাথরটি আনুভূমিক বেগ নিয়ে যাত্রা শুরু করলও, তার উল্লম্ব গতি প্রথম পাথরটির মতোই অভিকর্ষজ বলের প্রভাবে ঘটে। উল্লম্ব এবং আনুভূমিক গতি এক অপরের থেকে স্বাধীন। যেহেতু উভয় পাথরের উল্লম্ব দূরত্ব এবং উল্লম্ব দিকের প্রাথমিক বেগ একই (শূন্য), তাই তাদের ভূমিতে পৌঁছানোর সময়ও একই হবে।",
            "steps": [
              "সুতরাং, দুটি পাথরই একই সময়ে ভূমি স্পর্শ করবে।"
            ]
          },
          "signature": "fullmd:ch03-kinematics:t2:q34",
          "sourceTag": "RU C 17-18",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একজন সাইকেল চালক সোজাপথে 3 ঘন্টায় 30 কি.মি. যাওয়ার পর প্রথম রাস্তার সাথে লম্বভাবে অপর একটি পথে 4 কি.মি./ঘ. বেগে 5 ঘন্টা চলল। তার গড়বেগ কত?",
          "options": [
            "$6 \\frac{1}{4}$ কি.মি./ঘ.",
            "$6 \\frac{1}{2}$ কি.মি./ঘ.",
            "$6 \\frac{3}{4}$ কি.মি./ঘ.",
            "কোনটিই না"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "প্রথম সরণ ($s_1$): 30 km (সোজাপথে) দ্বিতীয় সরণ ($s_2$): বেগ $\\times$ সময় = $4 \\text{ km/h} \\times 5 \\text{ h} = 20 \\text{ km}$ যেহেতু পথ দুটি পরস্পর লম্ব, তাই মোট সরণ হবে একটি সমকোণী ত্রিভুজের অতিভুজ:",
            "steps": [
              "$s = \\sqrt{s_1^2 + s_2^2} = \\sqrt{30^2 + 20^2} = \\sqrt{900 + 400} = \\sqrt{1300} = 10\\sqrt{13} \\text{ km}$",
              "মোট সময় ($t$): $3 \\text{ h} + 5 \\text{ h} = 8 \\text{ h}$ গড় বেগ ($V_{avg}$): $\\frac{\\text{মোট সরণ}}{\\text{মোট সময়}} = \\frac{10\\sqrt{13}}{8} = \\frac{5\\sqrt{13}}{4} \\text{ km/h}$",
              "দশমিকে হিসেব করলে এর মান আসে প্রায় $4.51 \\text{ km/h}$।"
            ]
          },
          "signature": "fullmd:ch03-kinematics:t2:q35",
          "sourceTag": "RU C 17-18",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "9.8 ms$^{-1}$বেগে একটি পাথর উপরের দিকে নিক্ষেপ করা হলো । এটি কত সময় পরে ভূপৃষ্ঠে ফিরে আসবে ?",
          "options": [
            "5 s",
            "2 s",
            "3 s",
            "10 s"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$T=\\frac{2u}{g}=\\frac{2\\times9.8}{9.8}=2s$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q36",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "দুইটি গাড়ীর মধ্যবর্তী দূরত্ব 150km এবং একটি অপরটির দিকে যথাক্রমে 60 km/h এবং 40 km/h বেগে চলছে । তারা কত ঘন্টা পর মিলিত হবে?",
          "options": [
            "2.5 h",
            "2.0 h",
            "1.75 h",
            "1.5 h"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$\\begin{aligned} \\frac{x}{60} & =\\frac{150-x}{40} \\ x & =90 \\mathrm{~km} \\ t & =\\frac{90}{60} \\ & =1.5 \\mathrm{~h}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q37",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "এক ব্যক্তি কোন স্থানে যাওয়ার সময় ঘন্টায় 4 মাইল বেগে যায় এবং আসার সময় ঘন্টায় 3 মাইল বেগে ফেরত আসে। তার গড় গতিবেগ কত",
          "options": [
            "$\\frac{12}{5}$ মাইল/ঘন্টা",
            "$\\frac{24}{5}$ মাইল/ঘন্টা",
            "$\\frac{12}{7}$ মাইল /ঘন্টা",
            "$\\frac{24}{7}$ মাইল/ঘন্টা"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "ধরি,যাওয়া ও ফিরে আসায় মোট অতিক্রান্ত দূরত্ব = x+x =2x ঘন্টায় 4 মাইল বেগে যেতে সময়কাল = x/4 ঘন্টা ঘন্টায় 3 মাইল বেগে ফিরতে সময়কাল = x/3 ঘন্টা সুতরাং মোট সময় = x/4 + x/3 = 7x/12 =0.583x ঘন্টা গড়বেগ = মোট দূরত্ব / মোট সময় = 2X/0.583x = 24/7 মাইল/ঘন্টা",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q38",
          "sourceTag": "RU C 16-17",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি ট্রেন t সেকেন্ডে $\\left(3t + \\frac{t^2}{8}\\right)$ মিটার পথ অতিক্রম করে। 5 মিনিট পর ট্রেনটির বেগ কত হবে?",
          "options": [
            "78 ms^-1",
            "87 ms^-1",
            "75 ms^-1",
            "85 ms^-1"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$v = \\frac{ds}{dt} = \\frac{d}{dt} \\left(3t + \\frac{t^2}{8}\\right) = 3 + \\frac{1}{8} \\cdot 2t = 3 + \\frac{t}{4};$ $t = (5 \\times 60)$ হলে, $v = 3 + \\frac{5 \\times 60}{4} = 78 \\text{ ms}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q39",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি গাড়ি সরলরেখা বরাবর চলে একটি বিন্দুকে 10ms^-1 বেগে অতিক্রম করার পর 2ms^-2 সুষম ত্বরণে চলে। 5 sec পর গাড়ির বেগ কত হবে?",
          "options": [
            "10 ms^-1",
            "20 ms^-1",
            "5 ms^-1",
            "50 ms^-1"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$\\mathrm{v}=\\mathrm{u}+\\mathrm{at}=10+2 \\times 5=20 \\mathrm{~ms}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q40",
          "sourceTag": "JU A 18-19 SET A",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি গাড়ি সোজা উত্তরদিকে 90 m পথ 15s সময়ে অতিক্রম করে । পরবর্তীতে গাড়িটি দ্রুত ঘুরে দক্ষিণ দিকে 40 m দূরত্ব 5s সময়ে অতিক্রম করে। এই 20s সময়কাল গাড়িটির গড় বেগের মান কত ?",
          "options": [
            "2.5 m/s",
            "5.0 m/s",
            "6.5 m/s",
            "7.0 m/s"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "গড় বেগ=মোট সরণ/মোট সময়$=\\frac{90-40}{15+5}=2.5\\ ms^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q41",
          "sourceTag": "DU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি গাড়ি সরলরেখা বরাবর চলে একটি বিন্দুকে 5ms^-1 বেগে অতিক্রম করার পর 2ms^-2 সুষম ত্বরণে চলে। 4sec পর গাড়িটি কত দূরত্ব অতিক্রম করবে?",
          "options": [
            "41m",
            "50m",
            "36m",
            "70m"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$s = ut + \\frac{1}{2} a t^{2}=(5 \\times 4)+\\frac{1}{2} \\times 2 \\times(4)^{2}=20+16=36 m$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q42",
          "sourceTag": "JU A 18-10 SET D",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি বস্তুকণা খাড়া উপরের দিকে প্রক্ষেপ করলে নির্দিষ্ট বিন্দু $P$তে পৌঁছাতে $t_1$সময় লাগে। যদি আরও $t_2$ সময় পর বস্তুটি ভূমিতে পতিত হয় তবে কণাটির সর্বোচ্চ উচ্চতা হবে-",
          "options": [
            "$\\frac{1}{2}g\\left(t_1+t_2\\right)$",
            "$\\frac{1}{8}g\\left(t_1+t_2\\right)^2$",
            "$\\frac{1}{8}g\\left(t_1^2+t_2^2\\right)^2$",
            "$\\frac{1}{2}g\\left(t_1^2+t_2^2\\right)^2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "সর্বোচ্চ উচ্চতা হবে: $\\frac{1}{8}g\\left(t_1+t_2\\right)^2$ যেহেতু Total time= t1 +t2 = 2u/g - - - (i) এবং 0²= u² - 2gh - - - (ii) i and ii, $\\left(\\frac{g\\left(t_1+t_2\\right)}{2}\\right)^2=2gh$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q43",
          "sourceTag": "DU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি ট্রেন ঘন্টায় 60 km বেগে চলা অবস্থায় ব্রেক কষে 50cm/s^2 মন্দন সৃষ্টি করা হলো। ট্রেনটি কত দূরে গিয়ে থেমে যাবে?",
          "options": [
            "277.89 m",
            "278.89m",
            "279.89m",
            "280.89m"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$\\begin{array}{l}\\mathrm{v}^{2}=\\mathrm{v}{0}^{2}-2 \\mathrm{as} \\\\ \\Rightarrow \\mathrm{s}=\\frac{\\mathrm{v}{0}^{2}}{2 \\mathrm{a}}=\\frac{\\left(\\frac{60}{3.6}\\right)^{2}}{2 \\times 50 \\times 10^{-2}}=277.89 \\mathrm{~m}\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q44",
          "sourceTag": "JU A 17-18 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "$9.8\\ ms^{-1}$বেগে একটি পাথরকে উপরে নিক্ষেপ করা হলো। এটি কত সময় পরে ভূপৃষ্ঠে ফিরে আসবে ।",
          "options": [
            "5s",
            "2s",
            "3s",
            "10s"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$T=\\frac{2u}{g}=\\frac{2\\times9.8}{9.8}=2\\sec$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q45",
          "sourceTag": "DU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি গাড়ি $10\\ ms^{-1}$আদিবেগ নিয়ে সমত্বরণে একটি সোজা রাস্তা বরাবরে চলছে।$100\\ m$দূরত্ব অতিক্রম করার পর গাড়িটি $20\\ ms^{-1}$বেগ প্রাপ্ত হলো । গাড়িটির ত্বরণ কত?",
          "options": [
            "$0.67\\ ms^{-2}$",
            "$1.5\\ ms^{-2}$",
            "$2.5\\ ms^{-2}$",
            "$6.0\\ ms^{-2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$v^2=u^2+2as\\ \\ \\Rightarrow a=\\frac{v^2-u^2}{2s}=\\frac{(20)^2-(10)^2}{2\\times100}=1.5\\ ms^{-2}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q46",
          "sourceTag": "DU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি বস্তুকে 196 m/s বেগে উপরের দিকে নিক্ষেপ করা হলো। 30s পর এর বেগ কত হবে?",
          "options": [
            "98 m/s",
            "78 m/s",
            "68 m/s",
            "88 m/s"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$v = u - gt =196-(9.8 \\times 30)$ $= -98\\text{ ms}^{-1}$, অর্থাৎ বেগের মান $98\\text{ ms}^{-1}$ (নিচের দিকে)।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q47",
          "sourceTag": "JU A 17-18 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "কোনো স্তম্ভের শীর্ষ হতে 19.5 m/sec বেগে খাড়া উপরের দিকে নিক্ষিপ্ত কোনো কণা 5 সেকেন্ড পরে স্তম্ভের পাদদেশে পতিত হলে, স্তম্ভের উচ্চতা-",
          "options": [
            "20 m",
            "25 m",
            "30 m",
            "50 m"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$h=-ut+\\frac{1}{2}gt^2=-19.5\\times5+\\frac{1}{2}\\times9.8\\times5^2=25\\ m$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q48",
          "sourceTag": "DU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "এক খন্ড প্রস্তরকে 98ms^-1 বেগে উপরের দিকে নিক্ষেপ করা হল।4s পর বেগ কত?",
          "options": [
            "68.8 m/s",
            "58.8 m/s",
            "78.8 m/s",
            "98.8 m/s"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "নিক্ষিপ্ত বস্তুর বেগ v $=\\mathrm{v}_{0}-\\mathrm{gt}=98-9.8 \\times 4=58.8 \\mathrm{~ms}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q49",
          "sourceTag": "JU A 16-17 SET 7",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "ভূমি হতে $u$ আদিবেগে খাড়া উর্ধ্বমুখে নিক্ষিপ্ত কণার সর্বোচ্চ উচ্চতা-",
          "options": [
            "$\\frac{u}{2g}$",
            "$\\frac{u^2}{g}$",
            "$\\frac{u^2}{2g}$",
            "$\\frac{2u}{g}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "আমরা জানি,$H=\\frac{u^2\\sin^2\\alpha}{2g}\\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\ \\alpha=90^{\\circ}$হলে, সর্বাধিক উচ্চতা,$H=\\frac{u^2}{2g}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q50",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি গাড়ী সমত্বরণে 30 km/hour আদিবেগে 100 km পথ অতিক্রম করে 50 km/hour চূড়ান্ত বেগ প্রাপ্ত হয় । গাড়ীটির ত্বরণ-",
          "options": [
            "$8\\ km/h^2$",
            "$800\\ km/h^2$",
            "$80\\ km/h^2$",
            "$16\\ km/h^2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "আমরা জানি,$v^2=u^2+2as$",
            "steps": [
              "$\\Rightarrow a=\\frac{v^2-u^2}{2s}=\\frac{50^2-30^2}{2\\times100}=8\\ km/h^2$"
            ]
          },
          "signature": "fullmd:ch03-kinematics:t2:q51",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "20 m/sec বেগে উর্ধ্বগামী কোন বেলুন থেকে পতিত এক টুকরা পাথর 20 সেকেণ্ড পরে মাটিতে পড়ল । পাথরের টুকরা পতিত হওয়ার সময় বেলুনের উচ্চতা কত ছিল?",
          "options": [
            "390 m",
            "560 m",
            "1250 m",
            "1560 m"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "আমরা জানি,$h=-ut+\\frac{1}{2}gt^2$",
            "steps": [
              "$\\Rightarrow h=(-20\\times20)+\\frac{1}{2}\\times9.8\\times(20)^2 \\quad \\therefore h=1560\\text{ m}$"
            ]
          },
          "signature": "fullmd:ch03-kinematics:t2:q52",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "100 kg ভরের একটি পাথর 150m উঁচু কোনো স্থান হতে ছেড়ে দেওয়া হলো । 5 sec পরে ভূমি থেকে পাথরটির উচ্চতা কত হবে?",
          "options": [
            "22.5 m",
            "122.5 m",
            "27.5 m",
            "None"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "উপর হতে পড়ার সময় অতিক্রান্ত দূরত্ব,$h=ut+\\frac{1}{2}gt^2=0+\\frac{1}{2}\\times9.8\\times5^2=122.5\\ m$ $\\therefore$ভূমি হতে পাথরটির উচ্চতা$=(150-h)=(150-122.5)=27.5\\ m$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q53",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "2 km উঁচুতে আনুভূমিক পথে 200 m/s সমগতিতে উড্ডয়নশীল একটি বোমারু বিমানের তলদেশ থেকে একটি বোমার বাঁধন আলগা করে ছেঁড়ে দেওয়া হলো । এটি মাটিতে পড়তে প্রায় কত সময় নেবে? [মনে করি, পৃথিবী পৃষ্ঠ সমতল এবং মধ্যাকর্ষণজণিত ত্বরণ 10$m/s^2$]",
          "options": [
            "20 s",
            "15 s",
            "10 s",
            "5 s"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$h=\\frac{1}{2}gt^2\\ \\Rightarrow2000=\\frac{1}{2}\\times10\\times t^2\\ \\ \\ \\therefore t=20s$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q54",
          "sourceTag": "DU A 09-10",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "850kg ভরের একটি গাড়ি সমত্বরণে গতিশীল। গাড়ীর উপর ক্রিয়ারত লব্ধিবল নির্ণয় করতে কোন সুত্র প্রয়োগ করতে হবে?",
          "options": [
            "নিউটনের ১ম সূত্র",
            "নিউটনের ২য় সূত্র",
            "নিউটনের ৩য় সূত্র",
            "ভরবেগের নিত্যতা সূত্র"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "সঠিক উত্তর: নিউটনের ২য় সূত্র",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q55",
          "sourceTag": "RU H 14-15",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "ভূমি হতে 19.6 মি/সে বেগে খাড়া উপরের দিকে কোন বস্তু নিক্ষেপ্ত হল। বস্তুটির উত্থানকাল কত ?",
          "options": [
            "1 s",
            "2 s",
            "3 s",
            "4 s"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "উত্থানকাল, $\\mathrm{t}=\\frac{\\mathrm{u}}{\\mathrm{g}}=\\frac{19.6}{9.8}=2 \\mathrm{~s}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q56",
          "sourceTag": "JU A 13-14 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "14 ms-¹ আদিবেগে একটি পাথরকে উপর দিকে ছুঁড়ে দেওয়া হল। পাথরটি মাটিতে ফিরে আসতে কত সময় লাগবে ? [মধ্যাকর্ষণ জনিত ত্বরণ$=9.8\\ m/s^2$]",
          "options": [
            "1.83 s",
            "2.13 s",
            "1.43 s",
            "2.86 s"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$T=\\frac{2u}{g}=\\frac{2\\times14}{9.8}=2.86\\ s$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q57",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "0.006 kg ভর বিশিষ্ট একটি বুলেট 120 m/s বেগে স্থির লক্ষ্যবস্তুতে বিদ্ধ হয়ে 0.01 s পরে থেমে গেলো। লক্ষ্যবস্তুর অভ্যন্তরে বুলেটটি কতখানি দূরত্ব অতিক্রম করবে?",
          "options": [
            "0.2 cm",
            "1.2 m",
            "1.0 m",
            "0.6 m"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "এখানে, $u = 120\\text{ ms}^{-1}$ $t = 0.01\\text{ s}$ আমরা জানি, $v = u - at$ $\\Rightarrow a = \\frac{u}{t} = \\frac{120}{0.01}$ $= 12000\\text{ ms}^{-2}$",
            "steps": [
              "আবার, $s = ut - \\frac{1}{2}at^2 = 120 \\times 0.01 - \\frac{1}{2} \\times 12000 \\times (0.01)^2$ $= 0.6\\text{ m}$. (Ans)"
            ]
          },
          "signature": "fullmd:ch03-kinematics:t2:q58",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "নিচের কোনটি সঠিক নয়-",
          "options": [
            "দ্রুতি সর্বদাই ধনাত্মক",
            "বস্তু সমবেগে চললে তার ত্বরণ থাকতেও পারে",
            "দ্রুতিমানের পরিবর্তনের ত্বরণ পরিবর্তন হয়",
            "বস্তু সম দ্রুতিতে চললে তার ত্বরণ থাকতেও পারে"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "একটি বস্তু যখন সমান গতিতে চলে, তার ত্বরণ সর্বদা শূন্য হয়।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q59",
          "sourceTag": "RU H 11-12",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "20gm ভরের একটি বস্তুকে খাড়া উপরে নিক্ষেপ করা হল। বস্তুটি 20s পর আবার ভূমিতে ফিরে আসে। বস্তুটি সর্বাধিক যে উচ্চতায় উঠে তা হবে —",
          "options": [
            "200m",
            "450m",
            "490m",
            "500m"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$\\mathrm{T}=\\frac{2 \\mathrm{u}}{\\mathrm{g}} \\Rightarrow \\mathrm{u}=\\frac{20 \\times 9.8}{2}=98 \\mathrm{~ms}^{-1}$ $\\therefore H=\\frac{u^{2}}{2 g}=\\frac{(98)^{2}}{2 \\times 9.8}=490 m$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q60",
          "sourceTag": "JU A 12-13 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "কোনো স্তম্ভের শীর্ষ হতে 19.5 m/sec বেগে খাড়া উপরের দিকে নিক্ষিপ্ত কোন কণা 5 sec পরে স্তম্ভের পাদদেশে পতিত হলে স্তম্ভের উচ্চতা হবে-",
          "options": [
            "20 m",
            "25 m",
            "30 m",
            "50 m"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$h=-ut+\\frac{1}{2}gt^2\\ \\ =-19.5\\times5+\\frac{1}{2}\\times9.8\\times5^2=25\\ m$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q61",
          "sourceTag": "DU A 07-08",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "490 m উপরে সমবেগে চলতে থাকা একটি বিমান থেকে বোমা ফেলে দেওয়া হলে তা আনুভূমিক 1500 m দূরে মাটিতে পড়ে। বিমানের গতি আনুমানিক কত ছিল?",
          "options": [
            "$490\\ ms^{-1}$",
            "$300\\ ms^{-1}$",
            "$245\\ ms^{-1}$",
            "$150\\ ms^{-1}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$h=\\frac{1}{2}gt^2\\Rightarrow490=\\frac{1}{2}\\times9.8\\times t^2\\ \\Rightarrow t=10$",
            "steps": [
              "আবার,$s=vt \\Rightarrow 1500=v\\times10 \\quad \\therefore v=150\\text{ ms}^{-1}$"
            ]
          },
          "signature": "fullmd:ch03-kinematics:t2:q62",
          "sourceTag": "DU A 07-08",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি বস্তু 4m/s^-2 সম-ত্বরণে যাত্রা শুরু করল। 6s পর বস্তুটির বেগ হবে-",
          "options": [
            "8 m/s",
            "4 m/s",
            "24 m/s",
            "32 m/s"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$\\mathrm{v} =\\mathrm{v}_{0}+\\mathrm{at}=0+(4 \\times 6)=24 \\mathrm{~ms}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q63",
          "sourceTag": "JU A 11-12 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি পাথর একটি পুলের উপর থেকে$10\\ ms^{-1}$বেগে পানিতে নিক্ষেপ করা হলো।$3s$পরে পানিতে আঘাতের সময় পাথরটির গতি বেগ-",
          "options": [
            "$39.4\\ ms^{-1}$",
            "$40.0\\ ms^{-1}$",
            "$30.0\\ ms^{-1}$",
            "$100.0\\ ms^{-1}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$\\begin{aligned} v & =u+g t \\ & =10+9.8 \\times 3 \\ & =39.4 \\mathrm{~ms}^{-1}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q64",
          "sourceTag": "DU A 07-08",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি গাড়ি সরলরৈখিক পথে স্থির অবস্থা থেকে $2\\ ms^{-2}$ ত্বরণে 5s চললো, এরপর সমবেগে 10s চলে তারপর সম মন্দনে 3s চলার পর তার গতিবেগ হল $7\\ ms^{-1}$। উক্ত মন্দনের মান কত ছিল?",
          "options": [
            "$0.3\\ ms^{-2}$",
            "$1\\ ms^{-2}$",
            "$3\\ ms^{-2}$",
            "$5\\ ms^{-2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$\\begin{array}{l}\\mathrm{v}=\\mathrm{at}=2 \\times 5=10 \\mathrm{~m} / \\mathrm{s} \\\\ \\therefore \\mathrm{a}=\\frac{\\mathrm{v}-\\mathrm{u}}{\\mathrm{t}}=\\frac{7-10}{3}=-1 \\mathrm{~ms}^{-2} \\quad \\therefore \\text{মন্দন }=1 \\mathrm{~ms}^{-2}\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q65",
          "sourceTag": "DU A 07-08",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি গাড়ি 10 ms^-1 বেগে চলতে শুরু করে 2 ms^-2 সুষম ত্বরণে চলতে লাগল। কত সময় পর এর বেগ 15ms^-1 হবে?",
          "options": [
            "2s",
            "2.5s",
            "2.8s",
            "3s"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "এই প্রশ্নের উত্তর নিম্নরূপ গাণিতিক সমীকরণ ব্যবহার করে পেতে পারি: v = u + at। এখানে, t = (v - u) / a হবে। এই সমীকরণে প্রদত্ত মানগুলি প্রয়োগ করলে, t = (15 - 10) / 2 = 2.5 পাওয়া যায়।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q66",
          "sourceTag": "RU F 15-16",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি গাড়ী স্থিরাবস্থা হতে সমত্বরণে চলা শুরু করে 5 সেকেন্ডে 180 মি./সে. গতিবেগ প্রাপ্ত হল। গাড়িটির ত্বরণ—",
          "options": [
            "$36m/\\sec^2$",
            "$32m/\\sec^2$",
            "$30m/\\sec^2$",
            "$40m/\\sec^2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$\\begin{aligned} a & =\\frac{v}{t} \\ & =\\frac{180}{5} \\mathrm{~ms}^{-2} \\ & =36 \\mathrm{~ms}^{-2}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q67",
          "sourceTag": "DU A 06-07",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি গাড়ী 15 ms^-1 বেগে চলতে শুরু করে 2 ms^-2 সুষম ত্বরণে চলতে লাগল। গাড়ীর বেগ 20 ms^-1 হতে কত সময় লাগবে?",
          "options": [
            "2 s",
            "2.5 s",
            "2.8 s",
            "1.8 s"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "সঠিক উত্তর: 2.5 s",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q68",
          "sourceTag": "RU F 14-15",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "স্থির অবস্থান থেকে একটি ট্রেন $10\\ ms^{-2}$সমত্বরণে চলার সময় $125\\ m$ দূরত্বে অবস্থিত একটি পোষ্টকে কত বেগে অতিক্রম করবে?",
          "options": [
            "50$ms^{-1}$",
            "10$ms^{-1}$",
            "100$ms^{-1}$",
            "250$ms^{-1}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$\\begin{aligned} v & =\\sqrt{u^{2}+2 a s} \\ & =\\sqrt{2 \\times 10 \\times 125} \\ & =50 \\mathrm{~ms}^{-1}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q69",
          "sourceTag": "DU A 06-07",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "অসম ত্বরণে চলমান বস্তুর গড় বেগ আদি বেগের চেয়ে-",
          "options": [
            "বেশী",
            "কম",
            "সমান",
            "কোনোটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "অসম ত্বরণে চলমান বস্তুর গড় বেগ আদি বেগের চেয়ে বেশি, কম বা সমান যেকোনোটিই হতে পারে। গড় বেগ আদি বেগের চেয়ে বেশি হয়: যদি বস্তুটি ত্বরান্বিত হয় (ত্বরণ ইতিবাচক হয়), তাহলে গড় বেগ আদি বেগের চেয়ে বেশি হবে। গড় বেগ আদি বেগের চেয়ে কম হয়: যদি বস্তুটি মন্থর হয় (ত্বরণ নেতিবাচক হয়), তাহলে গড় বেগ আদি বেগের চেয়ে কম হবে। গড় বেগ আদি বেগের সমান হয়: এটি তখনই সম্ভব যখন একটি নির্দিষ্ট সময় ব্যবধানে বস্তুর মোট সরণ শূন্য হয়, অর্থাৎ বস্তুটি যাত্রা শুরুর অবস্থানে ফিরে আসে।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q70",
          "sourceTag": "RU F 13-14",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "22ms^-2 মন্দন সৃষ্টিকারী বল প্রয়োগ করে একটি গাড়িকে 44m দূরে থামানো হলে গাড়ীটির আদি বেগ-",
          "options": [
            "45 ms^-1",
            "44 ms^-1",
            "44.5 ms^-1",
            "43.5 ms^-1"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "V²=u²-2as Or,u²=2as Or,u=$\\sqrt{2as}$ =44 m/s",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q71",
          "sourceTag": "RU F 13-14",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "10ms^-1 বেগে গতিশীল একটি বস্তুর বেগ প্রতি সেকেন্ডে 1.5ms^-2 হারে হ্রাস পায়। থেমে যাওয়ার আগে বস্তুটির দূরত্ব অতিক্রম করবে-^",
          "options": [
            "66.76m",
            "150m",
            "33.33m",
            "43.33m"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$v^{2}=u^{2}+2 a s$ $\\Rightarrow \\mathrm{s}=\\frac{\\mathrm{v}^{2}-\\mathrm{u}^{2}}{2 \\mathrm{a}}=\\frac{0^{2}-(10)^{2}}{2(-1.5)}=33.33 \\mathrm{~m}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q72",
          "sourceTag": "JU A 10-11 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "একটি গাড়ি স্থিতাবস্থা হতে সমত্বরণে চলা শুরু করে 5.0 সেকেন্ডে 75 m/s গতিবেগ প্রাপ্ত হল। গাড়িটির ত্বরণ-",
          "options": [
            "15 ms^-2",
            "12 ms^-2",
            "18 ms^-2",
            "7 ms^-2"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$a=\\frac{v}{t}=\\frac{75}{5}=15 \\mathrm{~m} / \\mathrm{s}^{2}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q73",
          "sourceTag": "DU A 04-05",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "সুষম ত্বরণ সম্পন্ন একটি গাড়ি দ্বিতীয় সেকেন্ডে ১০ মিটার ও তৃতীয় সেকেন্ডে ২০ মিটার দূরত্ব অতিক্রম করলে গাড়িটির ত্বরণ কত?",
          "options": [
            "20m/s^2",
            "10m/s^2",
            "15m/s^2",
            "5m/s^2"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$S_{3th}-S_{2th}=\\ u\\ \\ +\\frac{1}{2}a\\left(2t_3-1\\right)-u\\ -\\frac{1}{2}a\\left(2t_2-1\\right)$ $a=\\frac{s_{3}-s_{2}}{t_{3}-t_{2}}=\\frac{20-10}{3-2}=10 \\mathrm{~m} / \\mathrm{s}^{2}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q74",
          "sourceTag": "DU A 01-02",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        },
        {
          "typeId": 10302,
          "prompt": "স্থির অবস্থান হতে সমত্বরনে গতিশীল কোনো বস্তুর শেষ বেগ অতিক্রান্ত দুরত্বের -",
          "options": [
            "বর্গের সমানুপাতিক",
            "বর্গমুলের সমানুপাতিক",
            "ঘনের সমানুপাতিক",
            "ঘনমুলের ব্যস্তানুপাতিক"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি বিষয়ক রাশিমালা",
            "whyThisValue": "$\\begin{aligned} & v^{2}=u^{2}+2 a s \\ \\therefore & v^{2} \\propto s \\ & v \\propto \\sqrt{s} \\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t2:q75",
          "sourceTag": "RU G 15-16",
          "formulaIndex": 0,
          "formulaLabel": "গতি বিষয়ক রাশিমালা"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "ch03-kinematics:t3",
      "title": "আপেক্ষিক গতি",
      "questions": [
        {
          "typeId": 10303,
          "prompt": "It takes 27 seconds and 17 seconds for two trains to cross a stationary man on the platform in reverse. If two trains take 23 seconds to cross each other, what is the speed ratio?",
          "options": [
            "$1: 3$",
            "$3: 2$",
            "$3: 4$",
            "None"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আপেক্ষিক গতি",
            "whyThisValue": "$\\begin{array}{l} l_{1}=27 V_{1} ; \\\\ l_{2}=17 V_{2} \\\\ \\therefore \\frac{l_{1}+l_{2}}{V_{1}+V_{2}}=23 \\\\ \\Rightarrow l_{1}+l_{2}=23 V_{1}+23 V_{2} \\\\ \\Rightarrow 27 V_{1}+17 V_{2}=23 V_{1}+23 V_{2} \\\\ \\Rightarrow 4 V_{1}=6 V_{2} \\\\ \\Rightarrow \\frac{V_{1}}{V_{2}}=\\frac{6}{4}=\\frac{3}{2} \\\\ \\therefore V_{1}: V_{2}=3: 2\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t3:q1",
          "sourceTag": "FET 22-23",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক গতি"
        },
        {
          "typeId": 10303,
          "prompt": "এক ব্যক্তি সূর্যদয়ের দিকে ৪ মিটার যাওয়ার পর দক্ষিণ দিকে ৩মিটার যায়।তার অতিক্রান্ত দূরত্ব ও সরণের পার্থক্য কত?",
          "options": [
            "২",
            "৪",
            "১",
            "৭"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "আপেক্ষিক গতি",
            "whyThisValue": "অতিক্রান্ত দূরত্ব = ৪+৩ = ৭ মিটার সরণ = ৫ মিটার পার্থক্য = ২ মিটার",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t3:q2",
          "sourceTag": "GST A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক গতি"
        },
        {
          "typeId": 10303,
          "prompt": "কোন লােক 12 মিনিটে 4800 ফুট পথ গেলে তার বেগ মাইল/ঘণ্টা এককে কত?",
          "options": [
            "$4 \" \\frac{5}{6}$",
            "$4 \" \\frac{6}{11}$",
            "$3 \" \\frac{6}{11}$",
            "$3 \" \\frac{5}{11}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আপেক্ষিক গতি",
            "whyThisValue": "দেয়া তথ্য মতে,",
            "steps": [
              "লোকটি 12 মিনিটে 4800 ফুট পথ অতিক্রম করেছে। আমাদের বেগ বের করতে হবে মাইল/ঘণ্টা এককে। প্রথমে, 4800 ফুটকে মাইলে রূপান্তর করি: ১ মাইল = 5280 ফুট",
              "$\\therefore \\text{Miles} = \\frac{4800}{5280}$ মাইল",
              "এবার, বেগ বের করতে সময়কে ঘন্টায় রূপান্তর করতে হবে:",
              "১২ মিনিট = $\\frac{12}{60}$ ঘন্টা = $\\frac{1}{5}$ ঘন্টা",
              "এখন, গতি বের করি মাইল/ঘন্টা এককে:",
              "$\\text{Speed} = \\frac{\\text{Distance (in miles)}}{\\text{Time (in hours)}}$",
              "$= \\frac{\\frac{4800}{5280}}{\\frac{1}{5}}$",
              "$= \\frac{4800 \\times 5}{5280}$",
              "$= \\frac{24000}{5280}$",
              "এখন, এ ভাগটি সিম্প্লিফাই করি:",
              "$= \\frac{24000 \\div 240}{5280 \\div 240}$",
              "$= \\frac{100}{22}$",
              "$= \\frac{50}{11}$ মাইল/ঘন্টা",
              "অতএব, বেগ মাইল/ঘণ্টা এককে $4 \\frac{6}{11}$",
              "সঠিক উত্তরঃ (খ) $4 \\frac{6}{11}$"
            ]
          },
          "signature": "fullmd:ch03-kinematics:t3:q3",
          "sourceTag": "CU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক গতি"
        },
        {
          "typeId": 10303,
          "prompt": "একটি কণা স্থিরাবস্থা থেকে 1cm/sec^2 ত্বরণে চলতে শুরু করলে 2 মিনিট পর তার বেগ কত হবে?",
          "options": [
            "80 cm/sec",
            "100 cm/sec",
            "120 cm/sec",
            "140 cm/sec"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আপেক্ষিক গতি",
            "whyThisValue": "$V=a t=1 \\times 120=120 \\mathrm{~cm} / \\mathrm{sec}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t3:q4",
          "sourceTag": "CU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক গতি"
        },
        {
          "typeId": 10303,
          "prompt": "50m উচু থেকে একটি পাথরকে 2 ms^-1 বেগে নিচে ফেলে দেওয়া হল। পাথরটি ভুমিতে পড়তে কত সময় লাগবে??",
          "options": [
            "4.19 s",
            "5.19 s",
            "2.99s",
            "2.19 s"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আপেক্ষিক গতি",
            "whyThisValue": "এই প্রশ্নের উত্তর পেতে আমরা প্রথমে উচ্চতা এবং সময়ের সমীকরণ ব্যবহার করব, যা হলো h=ut+1/2gt^2। এখানে উচ্চতা (h) হলো 50m, আদিবেগ (u) হলো 2 ms^-1 এবং মুক্ত পতনের ত্বরণ (g) হলো 9.8 ms^-2। এই সমীকরণে এই মানগুলো বসিয়ে সময় (t) এর মান নির্ণয় করা যায়। এটি একটি দ্বিঘাত সমীকরণ এবং এর সমাধান হলো t=(-2±√((-2)^2+4504.9))/(2*4.9)। এর মান হলো 2.99 অথবা -3.40। কিন্তু সময় ঋণাত্মক হতে পারে না, তাই t=2.99 সেকেন্ড হবে।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t3:q5",
          "sourceTag": "CU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক গতি"
        },
        {
          "typeId": 10303,
          "prompt": "স্রোতের বেগ u এবং নৌকার বেগ v, নৌকাটি স্রোতের বিপরীত দিকে চালালে স্রোতের সাপেক্ষে নৌকাটির আপেক্ষিক বেগ হবে-",
          "options": [
            "v - u",
            "u + v",
            "u^2 - v",
            "u - v"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আপেক্ষিক গতি",
            "whyThisValue": "(u-(-v)) = u +v",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t3:q6",
          "sourceTag": "SB 23, RU H 16-17, অসীম স্যার",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক গতি"
        },
        {
          "typeId": 10303,
          "prompt": "স্থির অবস্থান থেকে কোনো বস্তুখণ্ড সমত্বরণে চলার 2s পরে তার বেগ 8m/s হলো। ঐ বস্তুখন্ড উক্ত সময়ে যে দূরত্ব অতিক্রম করবে তা নির্ণয় কর।",
          "options": [
            "16m",
            "8m",
            "4m",
            "2m"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আপেক্ষিক গতি",
            "whyThisValue": "$\\mathrm{s}=\\left(\\frac{\\mathrm{u}+\\mathrm{v}}{2}\\right) \\mathrm{t}=\\left(\\frac{0+8}{2}\\right) 2=8 \\mathrm{~m}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t3:q7",
          "sourceTag": "DU A 05-06",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক গতি"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "ch03-kinematics:t4",
      "title": "গতি সংক্রান্ত লেখচিত্র",
      "questions": [
        {
          "typeId": 10304,
          "prompt": "অভিকর্ষের টানে পড়ন্ত বস্তুর ক্ষেত্রে সময়ের সাপেক্ষে উচ্চতার লেখচিত্র আঁকা হলে, এটি-",
          "options": [
            "মূলবিন্দু গামী সরলরেখা",
            "উপবৃত্ত",
            "পরাবৃত্ত",
            "লেখচিত্র আঁকা সম্ভব নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গতি সংক্রান্ত লেখচিত্র",
            "whyThisValue": "$\\begin{aligned} h & =u t+\\frac{1}{2} g t^{2} \\ & =\\frac{1}{2} g t^{2} \\quad[u=0] \\end{aligned}$ $\\Rightarrow h \\propto t^{2}$ যার ফলস্বরূপ লেখচিত্র পরাবৃত্তাকার।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t4:q1",
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "formulaIndex": 0,
          "formulaLabel": "গতি সংক্রান্ত লেখচিত্র"
        },
        {
          "typeId": 10304,
          "prompt": "সরণ পাওয়া যায়-",
          "options": [
            "বেগ-সময় লেখচিত্রের ঢাল থেকে",
            "ত্বরণ-সময় লেখচিত্রের ঢাল থেকে",
            "বেগ-সময় লেখচিত্রের নিচের ক্ষেত্রফল থেকে",
            "ত্বরণ-সময় লেখচিত্রের নিচের ক্ষেত্রফল থেকে"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গতি সংক্রান্ত লেখচিত্র",
            "whyThisValue": "বেগ-সময় লেখচিত্রের নিচের ক্ষেত্রফল থেকে সরণ পাওয়া যায়।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t4:q2",
          "sourceTag": "DU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "গতি সংক্রান্ত লেখচিত্র"
        },
        {
          "typeId": 10304,
          "prompt": "বেগ হচ্ছে-",
          "options": [
            "সরণ-সময় লেখচিত্রের নিচের ক্ষেত্রফল",
            "বল-সময় লেখচিত্রের নিচের ক্ষেত্রফল",
            "সরণ-সময় লেখচিত্রের ঢাল",
            "ত্বরণ-সময় লেখচিত্রের ঢাল"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গতি সংক্রান্ত লেখচিত্র",
            "whyThisValue": "$OP$রেখার ঢাল$=\\frac{s}{t}=v$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t4:q3",
          "sourceTag": "DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "গতি সংক্রান্ত লেখচিত্র"
        },
        {
          "typeId": 10304,
          "prompt": "s=s_0 + vt, এখানে s বনাম t লেখ একটি -",
          "options": [
            "বৃত্ত",
            "সরলরেখা",
            "উপবৃত্ত",
            "পরাবৃত্ত"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "গতি সংক্রান্ত লেখচিত্র",
            "whyThisValue": "সঠিক উত্তর: সরলরেখা",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t4:q4",
          "sourceTag": "JU A 17-18 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "গতি সংক্রান্ত লেখচিত্র"
        },
        {
          "typeId": 10304,
          "prompt": "একটি গতিশীল বস্তুর বেগ বনাম সময় এর লেখচিত্র একটি সরলরেখা রেখাটির ঢাল কি হবে?",
          "options": [
            "সরণ",
            "ভরবেগ",
            "ত্বরণ",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গতি সংক্রান্ত লেখচিত্র",
            "whyThisValue": "ঢাল, m=dv/dt=a",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t4:q5",
          "sourceTag": "RU H 17-18",
          "formulaIndex": 0,
          "formulaLabel": "গতি সংক্রান্ত লেখচিত্র"
        },
        {
          "typeId": 10304,
          "prompt": "নিচের সরলরেখাটির গতির সমীকরণ v=u+at কে নির্দেশ করে। এখানে সকল রাশি এস আই এককে প্রদত্ত। রেখাটি v -t গ্রাফে (0,2) ও (3,5) বিন্দুগামী হলে ত্বরণের মান কত?",
          "options": [
            "3ms^-2",
            "5ms^-2",
            "2ms^-2",
            "1ms^-2"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গতি সংক্রান্ত লেখচিত্র",
            "whyThisValue": "ত্বরণ, $a=\\frac{v-u}{t}=\\frac{5-2}{3-0}=1 \\mathrm{~ms}^{-2}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t4:q6",
          "sourceTag": "JU A 12-13 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "গতি সংক্রান্ত লেখচিত্র"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "ch03-kinematics:t5",
      "title": "প্রক্ষেপক বা প্রাসের গতি",
      "questions": [
        {
          "typeId": 10305,
          "prompt": "একজন ব্যাটসম্যান একটি ক্রিকেট বলকে ব্যাট দ্বারা আঘাত করলে এটি অনুভূমিকের সাথে $30^\\circ$ কোণে $30 ms^{-1}$ বেগে শূন্যে বিচরণ শুরু করে। বলটি কতক্ষণ শূন্যে থাকবে?",
          "options": [
            "$5.302 s$",
            "$3.061 s$",
            "$6.122 s$",
            "$10.00 s$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "আমরা জানি, কোনো বস্তুকে অনুভূমিকের সাথে $\\theta$ কোণে এবং $u$ বেগে নিক্ষেপ করা হলে, সেটির শূন্যে থাকার সময়কাল (Time of flight), $T = \\frac{2u \\sin \\theta}{g}$ সূত্র দ্বারা নির্ণয় করা হয়। এখানে, $u = 30 \\text{ ms}^{-1}$, $\\theta = 30^\\circ$ এবং $g = 9.8 \\text{ ms}^{-2}$। এখন, মানগুলো সূত্রে বসিয়ে পাই, $T = \\frac{2 \\times 30 \\times \\sin 30^\\circ}{9.8}$ $= \\frac{60 \\times 0.5}{9.8}$ $= \\frac{30}{9.8}$ $\\approx 3.061 \\text{ s}$ অতএব, বলটি প্রায় $3.061 \\text{ s}$ সময় শূন্যে থাকবে।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q1",
          "sourceTag": "GST A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "একটি বস্তুকে অনুভুমিকের সাথে 45° কোণে E গতিশক্তিতে নিক্ষেপ করা হলো। সর্বোচ্চ বিন্দুতে বস্তুটির গতিশক্তি কত হবে? (An object is thrown with an energy E at an angle of 45° with the horizontal line. What will be the kinetic energy of the object at the highest point?)",
          "options": [
            "2E",
            "E/2",
            "0",
            "E"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "$E = \\frac{1}{2} mv_0^2$ সর্বোচ্চ বিন্দুতে বেগ, $v = v_0 \\cos 45^\\circ = \\frac{v_0}{\\sqrt{2}}$ ∴ সর্বোচ্চ বিন্দুতে গতিশক্তি, $E' = \\frac{1}{2} mv^2 = \\frac{1}{2} m \\frac{v_0^2}{2} = \\frac{1}{2} E$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q2",
          "sourceTag": "DU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "নিক্ষেপকের সর্বোচ্চ উচ্চতায়-",
          "options": [
            "Velocity is zero",
            "Potential energy is zero",
            "Dot product of velocity and acceleration is zero",
            "Cross product of velocity and acceleration is zero"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "যখন বস্তুটি সর্বোচ্চ উচ্চতায় পৌঁছে যায়, তখন বস্তুটি এক মুহুর্তের জন্য থেমে যায় তথা বেগ শূন্য হয়। তারপর বস্তুটি নিচে পড়তে থাকে। শুদ্ধি নোট (গুরুত্বপূর্ণ): মূল Chorcha উত্তর (ক) কেবল খাড়া উল্লম্বভাবে নিক্ষিপ্ত বস্তুর ($\\theta = 90^\\circ$) ক্ষেত্রে প্রযোজ্য। সাধারণ প্রাস বা নিক্ষেপকের সর্বোচ্চ উচ্চতায় অনুভূমিক বেগ $\\vec{v} = u\\cos\\theta,\\hat{i} \\neq 0$ বজায় থাকে, আর অভিকর্ষজ ত্বরণ $\\vec{a} = -g,\\hat{j}$ খাড়া নিচের দিকে ক্রিয়া করে। অর্থাৎ সর্বোচ্চ উচ্চতায় বেগ ও ত্বরণ পরস্পর লম্ব ($90^\\circ$) হওয়ায় এদের ডট গুণফল শূন্য হয় ($\\vec{v} \\cdot \\vec{a} = 0$) — যা $\\theta = 90^\\circ$ সহ সকল ক্ষেত্রেই সত্য। তাই পদার্থবিজ্ঞানের দিক থেকে সঠিক উত্তর গ) Dot product of velocity and acceleration is zero।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q3",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "একটি বস্তুকে 100 মি./সে. বেগে উপরের দিকে নিক্ষেপ করা হলে 17 সেকেন্ড পরে বস্তুটির বেগ কত হবে তা নির্ণয় কর।",
          "options": [
            "265 m/s",
            "-265 m/s",
            "66.6 m/s",
            "-66.6 m/s"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "$\\mathrm{v}=\\mathrm{u}-\\mathrm{gt}=100-9.8 \\times 17 \\mathrm{~ms}^{-1}=-66.6 \\mathrm{~ms}^{-1}$ বেগ নেগেটিভ মানে ১৭ সেকেন্ড পর বস্তুটির দিক নিচের দিকে",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q4",
          "sourceTag": "FET 20-21",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "একটি বস্তুকে 40ms^-¹ বেগে আনুভূমিকের সাথে 60° কোণে নিক্ষেপ করা হলো। বস্তুটির সর্বোচ্চ উচ্চতায় পৌছাতে কত সেকেন্ড লাগবে?",
          "options": [
            "5.33",
            "3.53",
            "3.35",
            "1.5"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "$t=\\frac{v_{0} \\sin \\theta}{g}=\\frac{40 \\sin 60}{9.8}=3.53 \\mathrm{sec}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q5",
          "sourceTag": "KhU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "20 ms$^{-1}$ বেগে ও 4 ms$^{-2}$ সমত্বরণে চলমান বস্তুকণার ৫-তম সেকেন্ডে অতিক্রান্ত দূরত্ব কত হবে?",
          "options": [
            "36m",
            "38m",
            "42m",
            "48m"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "একটি বস্তুকণা 20 ms^-1 প্রাথমিক বেগে এবং 4 ms^-2 সমত্বরণে চলমান। আমরা ৫-তম সেকেন্ডে অতিক্রান্ত দূরত্ব নির্ণয় করতে চাই। এটি নির্ণয়ের জন্য, আমরা সমত্বরণযুক্ত গতির সুত্র প্রয়োগ করতে পারি।",
            "steps": [
              "৫-তম সেকেন্ডে অতিক্রান্ত দূরত্ব নির্ণয়ের জন্য স্ট্রেট ফরোয়ার্ড ফর্মুলাটি হল:",
              "$s_n = u + \\frac{1}{2}a(2n-1)$",
              "এখানে, $u = 20 , \\text{ms}^{-1}$, $a = 4 , \\text{ms}^{-2}$, এবং $n = 5$।",
              "তাহলে, $s_5 = 20 + \\frac{1}{2} \\times 4 \\times (2 \\times 5 - 1)$",
              "$= 20 + 2 \\times 9$",
              "$= 20 + 18 = 38 , \\text{meters}$",
              "অতএব, ৫-তম সেকেন্ডে অতিক্রান্ত দূরত্ব হবে 38 মিটার।",
              "সঠিক উত্তর হল: 38m"
            ]
          },
          "signature": "fullmd:ch03-kinematics:t5:q6",
          "sourceTag": "GST A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "h গভীরতার একটি কুয়ায় একটি বস্তু নিক্ষেপ করার কত সময় পর শব্দ শোনা যাবে যদি বাতাসের বেগ v হয়-",
          "options": [
            "h + v",
            "h - v",
            "$\\sqrt{\\frac{2 h}{g}}+\\frac{h}{u}$",
            "কোনটিই নয়।"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "$\\begin{array}{l}h=u t_{1}+\\frac{1}{2} g t_{1}^{2} \\\\ t_{1}=\\sqrt{\\frac{2 h}{g}} \\\\ t_{2}=\\frac{h}{v} \\\\ t_{1}+t_{2}=t=\\sqrt{\\frac{2 h}{g}}+\\frac{h}{v}\\end{array}$ শুদ্ধি নোট: অপশন (গ)-তে $v$-এর স্থলে $u$ মুদ্রণত্রুটি রয়েছে (সঠিক রূপ $\\sqrt{\\frac{2h}{g}} + \\frac{h}{v}$); এখানে বস্তুটি স্থির অবস্থা থেকে ছেড়ে দেওয়া হয়েছে এবং \"বাতাসের বেগ $v$\" বলতে বাতাসে শব্দের বেগ $v$ বোঝানো হয়েছে।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q7",
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "একটি প্রক্ষেপককে X-অক্ষের সাথে θ কোণে V_0 আদিবেগে শূন্যে নিক্ষেপ করলে এর পাল্লা হবে-",
          "options": [
            "$R = \\frac{V_{o}^{2} \\sin{2\\theta}}{g}$",
            "$R = \\frac{V_{o}^{2} \\sin{\\theta}}{g}$",
            "$R = \\frac{V_{o} \\sin{2\\theta}}{g}$",
            "$R = \\frac{V_{o}^{2} \\sin{2\\theta}}{2} g$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "সরাসরি সূত্র ব্যবহার করা হয়েছে ।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q8",
          "sourceTag": "JnU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "একটি বৈমানিক 4900m উপর দিয়ে 126kmh^-1 বেগে উড়ে যাবার সময় একটি বোমা ফেলে দিল। বোমাটি যে বস্তুতে আঘাত করতে চায় তার আনুভুমিক দূরত্ব কত?",
          "options": [
            "1106.8 m",
            "1200 m",
            "1650 m",
            "550.50 m"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "${x}=v t=v \\times \\sqrt{\\frac{2 h}{g}}=1106.8 \\mathrm{~m}\\left[\\mathrm{~h}=1 / 2 \\mathrm{gt}^{2}\\right]$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q9",
          "sourceTag": "অসীম স্যার",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "একটি বস্তু উপরের দিকে ছুঁড়লে সর্বোচ্চ স্থানে পৌঁছাতে কত সময় লাগবে?",
          "options": [
            "$t=\\frac{v_{0}}{2 g}$",
            "$t=\\frac{2 v_{0}}{g}$",
            "$t=\\frac{v_{0}}{g}$",
            "$t=v_{0} g$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "সর্বোচ্চ স্থানে বেগ, $V=0$. $\\begin{array}{l} v=v_{0}-gt \\\\ \\Rightarrow \\quad t=\\frac{v_{0}}{g} \\quad [v=0] \\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q10",
          "sourceTag": "CU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "2u আদিবেগ এবং অনুভূমির সাথে লম্বভাবে প্ৰক্ষিপ্ত বস্তুর সর্বোচ্চ উচ্চতা হবে-",
          "options": [
            "u^2/2g",
            "2u^2/g",
            "$\\frac{u^{2}}{2 g} \\sin \\alpha$",
            "$\\frac{u^{2}}{2 g} \\cos \\alpha$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "$\\frac{(2u)^{2} \\sin ^{2} \\alpha}{2 g} \\Rightarrow \\frac{2u^{2}}{ g} ; \\alpha=90^{\\circ}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q11",
          "sourceTag": "DU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "কত উচ্চতা থেকে পানি পড়লে পানি একটি টারবাইনের চাকার উপর 30ms^-1 বেগে এসে পড়বে ?",
          "options": [
            "30m",
            "15.7m",
            "45.9m",
            "9.8m"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "পানি যদি 30 ms⁻¹ বেগে টারবাইনের চাকার উপর এসে পড়তে হয়, তবে তা 45.9 মিটার উচ্চতা থেকে পড়তে হবে।",
            "steps": [
              "চলো, ধাপে ধাপে দেখি কীভাবে এটা সমাধান করা যায়:",
              "আমরা জানি, অভিকর্ষের প্রভাবে মুক্তভাবে পড়ন্ত বস্তুর ক্ষেত্রে গতিশক্তি এবং স্থিতিশক্তির মধ্যে সম্পর্কটি হলো:",
              "$v^2 = 2gh$",
              "এখানে,",
              "v = চূড়ান্ত বেগ = 30 ms⁻¹ (প্রশ্নমতে) g = অভিকর্ষজ ত্বরণ ≈ 9.8 ms⁻² h = উচ্চতা (যা আমাদের বের করতে হবে)",
              "এখন, আমরা মানগুলো সূত্রে বসাই:",
              "$(30)^2 = 2 \\times 9.8 \\times h$",
              "$900 = 19.6 \\times h$",
              "$h = \\frac{900}{19.6}$",
              "$h \\approx 45.918$ মিটার",
              "সুতরাং, প্রায় 45.9 মিটার উচ্চতা থেকে পানি পড়লে তা টারবাইনের চাকার উপর 30 ms⁻¹ বেগে এসে পড়বে। 😊"
            ]
          },
          "signature": "fullmd:ch03-kinematics:t5:q12",
          "sourceTag": "HSTU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "যদি $u$ বেগে অনুভূমিকের সাথে কোণে প্রক্ষিপ্ত বস্তু $T$ সময়ে তার গতিপথের সর্বোচ্চ উচ্চতা $H$এ পৌঁছায়, তবে $\\frac{H}{T^2}$ হবে-",
          "options": [
            "$\\frac{2}{g}$",
            "$\\frac{g}{2}$",
            "$g$",
            "$\\frac{I}{g}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "$\\frac{H}{T^2}=\\frac{\\frac{u^2\\sin^2\\alpha}{2g}}{\\left(\\frac{u\\sin\\alpha}{g}\\right)^2}=\\frac{g}{2}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q13",
          "sourceTag": "DU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "একটি প্রক্ষেপককে আনুভূমিকের সাথে 60° কোণে 3 m/s বেগে প্রক্ষেপ করা হলে, সর্বোচ্চ উচ্চতায় প্রক্ষেপকটির বেগ কত হবে?",
          "options": [
            "$\\frac{3}{2}\\ m/s$",
            "$\\frac{\\sqrt{3}}{2}\\ m/s$",
            "$3\\ m/s$",
            "$0\\ m/s$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "$v=\\sqrt{v_x^2+v_y^2}$ $=v_x=v_0\\cos\\theta$ $=3\\cos 60^\\circ=\\frac{3}{2}\\text{ ms}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q14",
          "sourceTag": "DU A 16-17, ইস্‌হাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "32fts^-1 আদিবেগে ভূমির সাথে 30^o কোণে প্রক্ষিপ্ত বস্তুর অনূভূমিক পাল্লা কত হবে?",
          "options": [
            "8√3 ft",
            "16√3 ft",
            "16 ft",
            "8/√3 ft"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "অনুভূমিক পাল্লা, R $= \\frac{u^2 \\sin 2\\alpha}{g}$",
            "steps": [
              "$= \\frac{(32)^2 \\sin (2.30^\\circ)}{32} = 16\\sqrt{3} \\text{ ft}$"
            ]
          },
          "signature": "fullmd:ch03-kinematics:t5:q15",
          "sourceTag": "RU C 20-21 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "একটি বল 48.0 ms^-^1 বেগে খাড়া উপরের দিকে নিক্ষেপ করা হল। বলটি সর্বোচ্চ কত উচ্চতায় উঠবে (g = 9.8 ms^-2)?",
          "options": [
            "116.55m",
            "117.55m",
            "118.55m",
            "119.55m"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "$\\mathrm{H}=\\frac{\\mathrm{u}^{2}}{2 \\mathrm{~g}}=\\frac{48^{2}}{2 \\times 9.8}=117.55 \\mathrm{~m}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q16",
          "sourceTag": "CU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "একটি বস্তু 196 ms^-1 বেগে অনুভূমিক তলের সাথে 30° কোণে প্রক্ষেপ করা হলে ভ্রমণকাল কত?",
          "options": [
            "10 sec",
            "15 sec",
            "18 sec",
            "20 sec"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "আমরা জানি, ভ্রমণকাল বা বিচরণকাল, $T=\\frac{2u\\sin\\theta}{g}$ এখানে, u = 196 m/s, $\\theta$ = 30$^{\\circ}$ $\\therefore T=\\frac{2\\times196\\times\\sin30^{\\circ}}{9.8}=20\\ \\sec$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q17",
          "sourceTag": "RU C 20-21 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "একটি বস্তুকে $98\\ ms^{-1}$ বেগে খাড়া উপরের দিকে নিক্ষেপ করা হল । বস্তুটি সর্বাধিক উচ্চতায় পৌঁছতে কত সেকেন্ড লাগবে?",
          "options": [
            "25",
            "18",
            "15",
            "10"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "খাড়া উপরের দিকে সর্বোচ্চ উচ্চতায় উত্থানকাল, $t=\\frac{u}{g}$ $\\therefore \\mathrm{t}=\\frac{98}{9.8}=10$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q18",
          "sourceTag": "CU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "একটি বলকে সোজা উপরের দিকে $19.6\\ ms^{-1}$^ বেগে ছুঁড়ে দিলে,বলটি সর্বোচ্চ কত উচ্চতায় উঠবে?",
          "options": [
            "4.9m",
            "9.8m",
            "19.6m",
            "29.4m"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "$\\frac{19.6^2}{2\\times9.8}=\\ 19.6\\ m$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q19",
          "sourceTag": "RU C 17-18",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "32 ft/sec আদিবেগ এবং ভূমির সাথে 30° কোণে বস্তু নিক্ষেপ করা হলো । ইহার আনুভূমিক পাল্লা-",
          "options": [
            "$16\\ ft$",
            "$21\\sqrt{3}ft$",
            "$32\\ ft$",
            "$16\\sqrt{3}ft$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "এখানে, $u = 32 \\mathrm{~ft} / \\mathrm{sec}$ $\\theta = 30^{\\circ}$ $g = 32 \\mathrm{~ft} / \\mathrm{sec}^{2}$ [FPS এককে $g = 32 \\mathrm{~ft} / \\mathrm{sec}^{2}$] আমরা জানি, আনুভূমিক পাল্লা, $R = \\frac{u^{2} \\sin 2\\theta}{g}$ $=\\frac{32^{2} \\times \\sin \\left(2 \\times 30^{\\circ}\\right)}{32}$ $=16 \\sqrt{3} \\mathrm{~ft}.$ (Ans).",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q20",
          "sourceTag": "DU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "একটি প্রাসকে ভূ-পৃষ্ঠ থেকে উৎক্ষেপন করা হলে কোন রাশিটি ধ্রুবক থাকে?",
          "options": [
            "গতিশক্তি",
            "ভরবেগ",
            "বেগের উলম্ব উপাংশ",
            "বেগের আনুভূমিক উপাংশ"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "বেগের আনুভূমিক উপাংশ , কারণ আনুভূমিক বরাবর ত্বরণ থাকে না। এই মান সর্বদা $v_0 \\cos\\theta_0$।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q21",
          "sourceTag": "JU A 19-20 SET P",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "একটি পাথরকে ভূমি থেকে $45m$ উঁচু দালানের উপর থেকে ভূমির সমান্তরালে$16\\ ms^{-1}$বেগে নিক্ষেপ করা হলো। পাথরটির ভূমিতে পৌঁছাতে কত সময় লাগবে?",
          "options": [
            "2.8 s",
            "0.4 s",
            "3 s",
            "1 s"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "অনুভূমিকভাবে নিক্ষিপ্ত বস্তুর উল্লম্ব আদিবেগ শূন্য, তাই পতনের সময় অনুভূমিক বেগের উপর নির্ভর করে না। $h = \\frac{1}{2}gt^{2} \\Rightarrow t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\times 45}{9.8}} = 3.03,\\mathrm{s} \\approx 3,\\mathrm{s}$ (দ্রষ্টব্য: $g = 10 \\text{ m s}^{-2}$ ধরলেও $t = \\sqrt{\\frac{90}{10}} = \\sqrt{9} = 3 \\text{ s}$ আসে।)",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q22",
          "sourceTag": "DU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "একটি বস্তুকে আনুভূমিকের সাথে 30° কোণে নিক্ষেপ করা হলো। পরবর্তীতে একই বস্তুকে একই আদি দ্রুতিতে আনুভূমিকের সাথে 40° কোণে নিক্ষেপ করা হলো। নিম্নের কোনটি সত্য নয় ?",
          "options": [
            "আনুভূমিক পাল্লা বৃদ্ধি পেল",
            "বেগের আনুভূমিক উপাংশ বৃদ্ধি পেলো",
            "সর্বোচ্চ উচ্চতা বৃদ্ধি পেল",
            "বস্তুটির উড্ডয়নকাল বৃদ্ধি পেল"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "সঠিক উত্তর: (খ) বেগের আনুভূমিক উপাংশ বৃদ্ধি পেলো আমরা প্রাসের গতির সূত্রগুলো ব্যবহার করে প্রতিটি বিকল্পের সত্যতা যাচাই করব। বস্তুর আদি দ্রুতি $u$ এবং অভিকর্ষজ ত্বরণ $g$ উভয় ক্ষেত্রেই একই। ১. আনুভূমিক পাল্লা (Range): আনুভূমিক পাল্লার সূত্র হলো: $R = \\frac{u^2 \\sin(2\\theta)}{g}$ প্রথম ক্ষেত্রে $\\theta_1 = 30^\\circ$: $R_1 = \\frac{u^2 \\sin(2 \\times 30^\\circ)}{g} = \\frac{u^2 \\sin(60^\\circ)}{g} = \\frac{u^2 (\\sqrt{3}/2)}{g}$ দ্বিতীয় ক্ষেত্রে $\\theta_2 = 40^\\circ$: $R_2 = \\frac{u^2 \\sin(2 \\times 40^\\circ)}{g} = \\frac{u^2 \\sin(80^\\circ)}{g}$ যেহেতু $\\sin(80^\\circ) > \\sin(60^\\circ)$ (কারণ $0^\\circ$ থেকে $90^\\circ$ পর্যন্ত $\\sin$ ফাংশন বৃদ্ধি পায়), সুতরাং $R_2 > R_1$। অর্থাৎ, আনুভূমিক পাল্লা বৃদ্ধি পেল। তাই, A বিকল্পটি সত্য। ২. বেগের আনুভূমিক উপাংশ (Horizontal component of velocity): বেগের আনুভূমিক উপাংশ হলো: $u_x = u \\cos\\theta$ প্রথম ক্ষেত্রে $\\theta_1 = 30^\\circ$: $u_{x1} = u \\cos(30^\\circ) = u (\\sqrt{3}/2)$ দ্বিতীয় ক্ষেত্রে $\\theta_2 = 40^\\circ$: $u_{x2} = u \\cos(40^\\circ)$ যেহেতু $\\cos(30^\\circ) > \\cos(40^\\circ)$ (কারণ $0^\\circ$ থেকে $90^\\circ$ পর্যন্ত $\\cos$ ফাংশন হ্রাস পায়), সুতরাং $u_{x1} > u_{x2}$। অর্থাৎ, বেগের আনুভূমিক উপাংশ হ্রাস পেল, বৃদ্ধি পেল না। তাই, B বিকল্পটি সত্য নয়। ৩. সর্বোচ্চ উচ্চতা (Maximum height): সর্বোচ্চ উচ্চতার সূত্র হলো: $H = \\frac{u^2 \\sin^2\\theta}{2g}$ প্রথম ক্ষেত্রে $\\theta_1 = 30^\\circ$: $H_1 = \\frac{u^2 \\sin^2(30^\\circ)}{2g} = \\frac{u^2 (1/2)^2}{2g} = \\frac{u^2}{8g}$ দ্বিতীয় ক্ষেত্রে $\\theta_2 = 40^\\circ$: $H_2 = \\frac{u^2 \\sin^2(40^\\circ)}{2g}$ যেহেতু $\\sin(40^\\circ) > \\sin(30^\\circ)$, সুতরাং $\\sin^2(40^\\circ) > \\sin^2(30^\\circ)$। তাই $H_2 > H_1$। অর্থাৎ, সর্বোচ্চ উচ্চতা বৃদ্ধি পেল। তাই, C বিকল্পটি সত্য। ৪. উড্ডয়নকাল (Time of flight): উড্ডয়নকালের সূত্র হলো: $T = \\frac{2u \\sin\\theta}{g}$ প্রথম ক্ষেত্রে $\\theta_1 = 30^\\circ$: $T_1 = \\frac{2u \\sin(30^\\circ)}{g} = \\frac{2u (1/2)}{g} = \\frac{u}{g}$ দ্বিতীয় ক্ষেত্রে $\\theta_2 = 40^\\circ$: $T_2 = \\frac{2u \\sin(40^\\circ)}{g}$ যেহেতু $\\sin(40^\\circ) > \\sin(30^\\circ)$, সুতরাং $T_2 > T_1$। অর্থাৎ, উড্ডয়নকাল বৃদ্ধি পেল। তাই, D বিকল্পটি সত্য। উপরিউক্ত বিশ্লেষণ থেকে দেখা যায়, (খ) উক্তিটি সত্য নয়।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q23",
          "sourceTag": "DU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "ভুমির সাথে 30° কোণে 196.2 মি/সে বেগের নিক্ষিপ্ত একটি বস্তুর সর্বাধিক উচ্চতা কত হবে?",
          "options": [
            "490মি",
            "490.5মি",
            "494.5মি",
            "395মি"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "$H = \\frac{u^2 \\sin^2\\theta}{2g} = \\frac{(196.2)^2 \\times \\sin^2 30^\\circ}{2 \\times 9.81} = 490.5\\text{ m}$ (এখানে $g = 9.81\\text{ ms}^{-2}$ ব্যবহৃত হয়েছে; $g = 9.8\\text{ ms}^{-2}$ ধরলে $491.0\\text{ m}$ আসে)।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q24",
          "sourceTag": "RU C 13-14",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "$u$ বেগে অনুভূমিকের সাথে $\\alpha$কোণে প্রক্ষিপ্ত বস্তুর সর্বোচ্চ উচ্চতা-",
          "options": [
            "$\\frac{u^2\\sin2\\alpha}{2g}$",
            "$\\frac{u^2\\sin^2\\alpha}{2g}$",
            "$\\frac{u^2\\sin2\\alpha}{g}$",
            "$\\frac{u^2\\sin^2\\alpha}{g}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "u বেগে অনুভূমিকের সাথে $\\alpha$ কোনে প্রক্ষিপ্ত বস্তুর সর্বোচ্চ উচ্চতা, $H=\\frac{\\mathrm{u}^{2} \\sin ^{2} \\alpha}{2 \\mathrm{~g}}$; অনুভূমিকের পাল্লা, $\\mathrm{R}=\\frac{\\mathrm{u}^{2} \\sin 2 \\alpha}{\\mathrm{g}}$ বিচরণ কাল, $\\mathrm{T}=\\frac{2 \\mathrm{u} \\sin \\alpha}{\\mathrm{g}}$; সর্বাধিক উচ্চতায় উঠার সময়, $t=\\frac{u \\sin \\alpha}{g}$ সর্বাধিক পাল্লা, $R_{\\max }=\\frac{u^{2}}{g}\\left(\\right.$ যখন $\\left.\\alpha=45^{\\circ}\\right)$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q25",
          "sourceTag": "DU A 12-13, DU A 09-10",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "u আদিবেগে আনুভুমিকের সাথে α কোণে প্রক্ষিপ্ত কনার বিচরণ কাল কোনটি হবে?",
          "options": [
            "$\\frac{2u\\sin\\alpha}{g}$",
            "2u sinα",
            "$\\frac{u}{g}$",
            "$\\frac{\\sin\\alpha}{g}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "সরাসরি সূত্র ব্যবহার করা হয়েছে ।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q26",
          "sourceTag": "RU C 13-14",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "ভূমি হতে 19.6 m/sec বেগে খাড়া উপরের দিকে কোন বস্তু নিক্ষিপ্ত হলে কতক্ষন পরে ভূমিতে পতিত হবে?",
          "options": [
            "3 sec",
            "4 sec",
            "5 sec",
            "6 sec"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "$\\mathrm{T}=\\frac{2 \\mathrm{u}}{\\mathrm{g}}=\\frac{2 \\times 19.6}{9.8}=4$ সে",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q27",
          "sourceTag": "RU C 11-12",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "64ft/sec বেগে খাড়া উপরের দিকে উৎক্ষিপ্ত একটি বস্তুর সর্বোচ্চ উচ্চতা কত?",
          "options": [
            "32ft",
            "48ft",
            "64ft",
            "80ft"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "$H=\\frac{u^{2}}{2 g}=\\frac{(64)^{2}}{2\\times 32}=64\\text{ ft}$",
            "steps": [
              "অভিকর্ষজ ত্বরণ $(g) = 32 \\text{ ft/sec}^2$ (FPS পদ্ধতিতে)"
            ]
          },
          "signature": "fullmd:ch03-kinematics:t5:q28",
          "sourceTag": "RU C 11-12",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "9.2 ms^-1 বেগে একটি ক্ষুদ্র বস্তুকে খাড়া উপরের দিকে নিক্ষেপ করা হলো এটি কতক্ষণ পরে ভূপৃষ্ঠে ফিরে আসবে? (g=9.8 ms^-2)",
          "options": [
            "1.928s",
            "2.928s",
            "1.878s",
            "2.878s"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "$\\mathrm{T}=\\frac{2 \\mathrm{u}}{\\mathrm{g}}=\\frac{2 \\times 9.2}{9.8}=1.878 \\mathrm{~s}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q29",
          "sourceTag": "JU A 16-17 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "প্রক্ষেপকের ক্ষেত্রে কোনটি মিথ্যা নয়?",
          "options": [
            "বায়ুযুক্ত স্থানে প্রক্ষিপ্ত বস্তুর গতিপথ একটি পরাবৃত্ত নয়",
            "g সর্বদা খাড়া উর্ধমুখী ক্রিয়া করে",
            "উলম্ব বেগে সর্বদাই u sinα থাকবে",
            "উপরের কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "(ক) বায়ুযুক্ত স্থানে প্রক্ষিপ্ত বস্তুর গতিপথ একটি পরাবৃত্ত নয় ব্যাখ্যা: আমরা সাধারণত আদর্শ অবস্থায় (বাতাসের বাধা ছাড়া) পড়ি যে প্রাসের গতিপথ একটি পরাবৃত্ত (Parabola)। কিন্তু বাস্তবে যখন বাতাস থাকে (বায়ুযুক্ত স্থান), তখন বাতাসের ঘর্ষণ বা বাধার কারণে গতিপথ আর নিখুঁত পরাবৃত্ত থাকে না। তাই এই উক্তিটি সঠিক (মিথ্যা নয়)। (খ) $g$ সর্বদা খাড়া ঊর্ধ্বমুখী ক্রিয়া করে ব্যাখ্যা: অভিকর্ষজ ত্বরণ $g$ সর্বদা পৃথিবীর কেন্দ্রের দিকে অর্থাৎ খাড়া নিম্নমুখী কাজ করে। উক্তিটিতে ঊর্ধ্বমুখী বলা হয়েছে, তাই এটি ভুল (মিথ্যা)। (গ) উলম্ব বেগে সর্বদা $u \\sin \\alpha$ থাকবে ব্যাখ্যা: $u \\sin \\alpha$ হলো প্রাসের আদি উলম্ব বেগ। কিন্তু বস্তু যখন উপরে ওঠে বা নিচে নামে, অভিকর্ষজ ত্বরণের কারণে এই বেগের মান প্রতিনিয়ত পরিবর্তন হয়। যেকোনো সময়ে উলম্ব বেগ হবে $v_y = u \\sin \\alpha - gt$। যেহেতু এটি সর্বদা স্থির থাকে না, তাই এই উক্তিটি ভুল (মিথ্যা)। (ঘ) উপরের কোনোটিই নয় ব্যাখ্যা: যেহেতু আমরা অপশন (ক)-তে একটি সঠিক উক্তি পেয়েছি, তাই এটি সঠিক উত্তর হবে না।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q30",
          "sourceTag": "RU H 13-14",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "অনুভূমিকের সাথে 30° কোণ করে ভূ-পৃষ্ঠ থেকে 40 ms^-1 বেগে একটি বুলেট ছোঁড়া হলো। বুলেটটি 40 m দূরে অবস্থিত একটি দেয়ালকে কত উচ্চতায় আঘাত করবে?",
          "options": [
            "16.56 m",
            "13.65 m",
            "6.38 m",
            "26.49 m"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "আমরা জানি, উল্লম্ব সরণ বা উচ্চতা, $y=x\\tan\\theta-\\frac{gx^2}{2u^2\\cos^2\\theta}$ এখানে, x = 40 m; u = 40 $ms^{-1}$ এবং $\\theta$ = 30$^{\\circ}$ $\\therefore y=40\\times\\tan30^{\\circ}-\\frac{9.8\\times40^2}{2\\times40^2\\times\\cos^230^{\\circ}}\\ =\\ 16.56m$ সুতরাং, বুলেটটি 40 m দূরে অবস্থিত একটি দেয়ালকে 16.56 m উচ্চতায় আঘাত করবে।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q31",
          "sourceTag": "RU H 13-14",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "আনুভূমিক পথে সমগতিতে উড্ডয়নশীল একটি বোমারু বিমানের তলদেশ থেকে একটি বোমার বাঁধন আলগা করে ছেড়ে দেওয়া হলো। এটির গতিপথের আকার কি হবে ? [পৃথিবী পৃষ্ঠকে সমতল ধরে নাও]",
          "options": [
            "Circular",
            "Straight",
            "Hyperbolic",
            "Parabolic"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "আনুভূমিক পথে সমগতিতে উড্ডয়নশীল একটি বোমারু বিমানের তলদেশ থেকে একটি বোমার বাঁধন আলগা করে ছেঁড়ে দেওয়া হলো। এটির গতিপথ হবে প্যারাবোলিক।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q32",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "প্রক্ষিপ্ত বস্তুর সর্বাধিক উচ্চতায় পৌছাতে সময় t=?",
          "options": [
            "$\\frac{u^{2} \\sin ^{2} \\alpha}{2 g}$",
            "$\\frac{u^{2} \\sin \\alpha}{2}$",
            "$\\frac{u \\sin \\alpha}{g}$",
            "$\\frac{u \\sin \\alpha}{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "প্রক্ষিপ্ত বস্তুর সর্বাধিক উচ্চতায় পৌঁছানোর সময় হলো সেই সময় যখন বস্তুটির উল্লম্ব বেগ শূন্য হয়ে যায়। বস্তুর প্রাথমিক উল্লম্ব বেগ হলো $u \\sin \\alpha$। অভিকর্ষজ ত্বরণের কারণে বস্তুর উল্লম্ব বেগ কমতে থাকে। গতিবিদ্যার প্রথম সূত্র অনুযায়ী, $v = u + at$। এখানে, $v = 0$ (সর্বোচ্চ উচ্চতায়), $u = u \\sin \\alpha$, এবং $a = -g$ (অভিকর্ষজ ত্বরণ নিচের দিকে কাজ করে)।",
            "steps": [
              "সুতরাং,",
              "$0 = u \\sin \\alpha - gt$",
              "$gt = u \\sin \\alpha$",
              "$t = \\frac{u \\sin \\alpha}{g}$",
              "এটিই প্রক্ষিপ্ত বস্তুর সর্বাধিক উচ্চতায় পৌঁছাতে প্রয়োজনীয় সময়।"
            ]
          },
          "signature": "fullmd:ch03-kinematics:t5:q33",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "বায়ুশূন্য স্থানে প্রক্ষিপ্ত বস্তুকণার গতিপথ একটি-",
          "options": [
            "বৃত্ত",
            "অধিবৃত্ত",
            "পরাবৃত্ত",
            "সরলরেখা"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "প্রাসের গতির বৈশিষ্ট্যসমূহ : ১. প্রাসের গতির আলোচনায় বায়ুর বাধা উপেক্ষণীয়। ২. একটি উল্লম্ব তলে সীমাবদ্ধ। ৩. প্রাসের গতি দ্বিমাত্রিক গতি। ৪. এটি বক্রগতি। ৫. প্রাসের গতিপথ Parabolic (পরাবৃত্তাকার)। ৬. প্রাসের গতি সমত্বরণবিশিষ্ট। ৭. সর্বোচ্চ বিন্দুতে প্রাসের গতি একমাত্রিক। ৮. প্রাসের গতিপথ দ্বিমাত্রিক হলেও এর ত্বরণ একমাত্রিক। ৯. প্রাসের গতিপথ প্রধানত নিক্ষেপণ বেগ, নিক্ষেপণ কোণ ও অভিকর্ষজ ত্বরণের উপর নির্ভরশীল। ১০. প্রাসের ওপর ক্রিয়ারত বল হলো অভিকর্ষজ বল, তাই এর উপর ক্রিয়ারত একমাত্র ত্বরণ হলো অভিকর্ষজ ত্বরণ, যা উল্লম্ব নিচের দিকে ক্রিয়াশীল। ১১. প্রাসের সর্বাধিক উচ্চতা পৃথিবীর ব্যাসার্ধের তুলনায় নগণ্য। এ কারণে প্রাসের গতির ক্ষেত্রে g কে স্থির ধরে নেওয়া হয়। ১২. প্রাসের গতিপথের যেকোনো বিন্দুতে ত্বরণের অনুভূমিক উপাংশ = g cos 90° = 0 । ১৩. উল্লম্ব দিকে নিক্ষিপ্ত প্রাস বা মুক্তভাবে পড়ন্ত বস্তুর ত্বরণের উপাংশ = g cos 180° = - g ।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q34",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "উর্ধদিকে নিক্ষিপ্ত সর্বাধিক উচ্চতা, H=?",
          "options": [
            "$\\frac{u^{2}}{g}$",
            "$\\frac{u}{2 g}$",
            "$\\frac{u^{2}}{4 g}$",
            "$\\frac{u^{2}}{2 g}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "H=$\\frac{u^{2} }{2g}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q35",
          "sourceTag": "RU F 15-16",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "যে আদি বেগে কোন প্রাসকে শূন্যে নিক্ষেপ করা হয় তাকে বলে-",
          "options": [
            "আদি বেগ",
            "নিক্ষেপণ বেগ",
            "কৌণিক বেগ",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "নিক্ষেপণ বেগ",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q36",
          "sourceTag": "JU A 10-11 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "4 cm বেগে আনুভূমিকের সাথে α কোণে প্রক্ষিপ্ত কণার বৃহত্তম উচ্চতায় পৌছার সময় কত হবে?",
          "options": [
            "$\\frac{4 \\sin \\alpha}{g}$",
            "$\\frac{4 \\cos \\alpha}{g}$",
            "$\\frac{4 \\tan \\alpha}{g}$",
            "$\\frac{4 \\cot \\alpha}{g}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "বৃহত্তম উচ্চতায় পৌঁছার সময়, $t = \\frac{u \\sin \\alpha}{g} = \\frac{4 \\sin \\alpha}{g}$। শুদ্ধি নোট: মূল প্রশ্নে \"4 cm বেগে\" অংশে cm আসলে cm/s (বা $u = 4$ একক বেগ)-এর মুদ্রণত্রুটি।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q37",
          "sourceTag": "RU F 14-15",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        },
        {
          "typeId": 10305,
          "prompt": "একটি বল 20ms^-1 বেগে অনুভূমিকের সাথে 45° কোণে নিক্ষেপ করা হলো।বলটি কত দুরত্বে পড়বে?",
          "options": [
            "10m",
            "40m",
            "5m",
            "20m"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "প্রক্ষেপক বা প্রাসের গতি",
            "whyThisValue": "$R = \\frac{u^2 \\sin 2\\theta}{g} = \\frac{20^2 \\times \\sin 90^\\circ}{9.8} = 40.82\\text{ m} \\approx 40\\text{ m}$ ($g = 10\\text{ ms}^{-2}$ ধরলে সরাসরি $R = \\frac{400}{10} = 40\\text{ m}$)।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t5:q38",
          "sourceTag": "DAT 14-15, MAT 14-15, RU G 17-18",
          "formulaIndex": 0,
          "formulaLabel": "প্রক্ষেপক বা প্রাসের গতি"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "ch03-kinematics:t6",
      "title": "বৃত্তীয় গতি",
      "questions": [
        {
          "typeId": 10306,
          "prompt": "একটি বৈদ্যুতিক পাখা প্রতি মিনিটে 30 বার ঘুরে। পাখাটির কৌণিক বেগ কত? উল্লেখ্য যে, বৈদ্যুতিক পাখাটি r ব্যাসার্ধের বৃত্তাকার জায়গা দখল করে।",
          "options": [
            "$\\frac{2\\pi r}{30}\\text{ ms}^{-1}$",
            "$60\\pi\\text{ rads}^{-1}$",
            "$\\frac{2\\pi}{15}\\text{ ms}^{-1}$",
            "$\\pi\\text{ rads}^{-1}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তীয় গতি",
            "whyThisValue": "$\\omega = \\frac{2\\pi N}{t} = \\frac{2\\pi \\times 30}{60} = \\pi\\text{ rads}^{-1}$ কৌণিক বেগ ব্যাসার্ধ $r$-এর উপর নির্ভর করে না।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t6:q1",
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তীয় গতি"
        },
        {
          "typeId": 10306,
          "prompt": "একটি দেওয়াল ঘড়ির মিনিটের কাঁটার দৈর্ঘ্য 18 cm হলে এর কৌণিক বেগ কত?",
          "options": [
            "$1.74 \\times 10^{-3} \\mathrm{rad} / \\mathrm{s}$",
            "$2.74 \\times 10^{-3} \\mathrm{rad} / \\mathrm{s}$",
            "$1.47 \\times 10^{-3} \\mathrm{rad} / \\mathrm{s}$",
            "$2.47 \\times 10^{-3} \\mathrm{rad} / \\mathrm{s}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্তীয় গতি",
            "whyThisValue": "$\\omega=\\frac{2 \\pi}{60 \\times 60}=1.74 \\times 10^{-3} \\mathrm{rad} / \\mathrm{s}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t6:q2",
          "sourceTag": "GST A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তীয় গতি"
        },
        {
          "typeId": 10306,
          "prompt": "একটি পাখা প্রতি মিনিটে 30 বার ঘুরছে। এর কৌণিক বেগ কত?",
          "options": [
            "$\\pi$ rad s^-1",
            "$2 \\pi$ rad s^-1",
            "$15 \\pi$ rad s^-1",
            "$60 \\pi$ rad s^-1"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্তীয় গতি",
            "whyThisValue": "$\\omega=\\frac{2 \\pi N}{t}=\\frac{2 \\pi \\times 30}{60}=\\pi \\mathrm{rads}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t6:q3",
          "sourceTag": "ইস্‌হাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তীয় গতি"
        },
        {
          "typeId": 10306,
          "prompt": "হাত ঘড়ির মিনিটের কাঁটার কৌনিক বেগ কত?",
          "options": [
            "$\\frac{\\pi}{1800}$ ms$^{-1}$",
            "$\\frac{\\pi}{1800}$ rads$^{-1}$",
            "$\\frac{\\pi}{600}$ rads$^{-1}$",
            "$\\frac{\\pi}{1200}$ rads$^{-1}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্তীয় গতি",
            "whyThisValue": "হাত ঘড়ির মিনিটের কাঁটার কৌণিক বেগ হলো $\\frac{\\pi}{1800}$ rads$^{-1}$ । মিনিটের কাঁটা ৬০ মিনিটে একটি পূর্ণ ঘূর্ণন সম্পন্ন করে, অর্থাৎ ৩৬০° বা $2\\pi$ রেডিয়ান ঘোরে। কৌণিক বেগ নির্ণয়ের সূত্রটি হলো: কৌণিক বেগ $=$ মোট কৌণিক সরণ $/$ মোট সময়। এখানে, মোট কৌণিক সরণ $=$ $2\\pi$ রেডিয়ান এবং মোট সময় $=$ ৬০ মিনিট $=$ ৬০ $\\times$ ৬০ সেকেন্ড $=$ ৩৬০০ সেকেন্ড। অতএব, কৌণিক বেগ $=$ $\\frac{2\\pi}{3600}$ rads$^{-1}$ $=$ $\\frac{\\pi}{1800}$ rads$^{-1}$ ।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t6:q4",
          "sourceTag": "JnU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তীয় গতি"
        },
        {
          "typeId": 10306,
          "prompt": "একটি ঘড়ির সেকেন্ড, মিনিট ও ঘণ্টার কাঁটার কৌণিক বেগের অনুপাত কত?",
          "options": [
            "720:60:1",
            "1:60:720",
            "1:12:720",
            "720:12:1"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তীয় গতি",
            "whyThisValue": "- সেকেন্ড কাঁটা: 1 মিনিটে (60 সেকেন্ডে) 1 পূর্ণ চক্র",
            "steps": [
              "$T=60 \\mathrm{~s} \\Rightarrow \\omega_{s}=\\frac{2 \\pi}{60}=\\frac{\\pi}{30}$",
              "মিনিট কাঁটা: 1 ঘন্টায় (3600 সেকেন্ডে) 1 পূর্ণ চক্র",
              "$T=3600 \\mathrm{~s} \\Rightarrow \\omega_{m}=\\frac{2 \\pi}{3600}=\\frac{\\pi}{1800}$",
              "ঘণ্টার কাঁটা: 12 ঘন্টায় ( 43200 সেকেন্ডে) 1 পূর্ণ চক্র",
              "$T=43200 \\mathrm{~s} \\Rightarrow \\omega_{h}=\\frac{2 \\pi}{43200}=\\frac{\\pi}{21600}$",
              "এখন অনুপাত নিই:",
              "$\\omega_{s}: \\omega_{m}: \\omega_{h}=\\frac{\\pi}{30}: \\frac{\\pi}{1800}: \\frac{\\pi}{21600}$",
              "সবার $\\pi$ তুলে ফেলি:",
              "$=\\frac{1}{30}: \\frac{1}{1800}: \\frac{1}{21600}$",
              "এখন ল.সা.গু নিয়ে অনুপাত বের করি:",
              "$=\\frac{21600}{30}: \\frac{21600}{1800}: \\frac{21600}{21600}=720: 12: 1$"
            ]
          },
          "signature": "fullmd:ch03-kinematics:t6:q5",
          "sourceTag": "প্রামাণিক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তীয় গতি"
        },
        {
          "typeId": 10306,
          "prompt": "পৃথিবীর ব্যাসার্ধ 6000 কি.মি.। ঢাকা এবং রাজশাহী পৃথিবীর কেন্দ্রে $\\frac{\\pi}{60}$ রেডিয়ান কোণ উৎপন্ন করলে, ঢাকা ও রাজশাহী দূরত্ব কত কি. মি.?",
          "options": [
            "314.159",
            "337.5",
            "325.5",
            "347.5"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃত্তীয় গতি",
            "whyThisValue": "কৌণিক দূরত্ব ও রৈখিক দূরত্বের শর্ত হতে আমরা জানি, $\\begin{array}{l}r=6000\\text{ কি.মি.} \\\\ \\theta=\\frac{\\pi}{60}\\end{array}$ $\\begin{aligned} S & =r \\theta \\ & =6000 \\times \\frac{\\pi}{60} \\ & =100 \\times 3.1416 \\ & =314.16\\text{ কি.মি.}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t6:q6",
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তীয় গতি"
        },
        {
          "typeId": 10306,
          "prompt": "1 kg ভর এবং 1 m চক্রগতির ব্যাসার্ধ বিশিষ্ট একটি বৃত্তাকার চাকার দ্বন্দ্বের মোমেন্ট 10 Nm হলে চাকাটির কৌণিক ত্বরণ কত?",
          "options": [
            "10 m/sec²",
            "12 rad/sec²",
            "10 rad/sec²",
            "15 rad/sec²"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃত্তীয় গতি",
            "whyThisValue": "$\\begin{array}{l}\\tau=\\mathrm{I} \\alpha=\\mathrm{mK}^{2} \\alpha \\\\ \\Rightarrow \\alpha=\\frac{\\tau}{\\mathrm{mK}^{2}}=\\frac{10}{1 \\times 1^{2}} \\Rightarrow \\alpha=10 \\mathrm{~rad,s}^{-2}\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t6:q7",
          "sourceTag": "JU A 23-24 SET-M",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তীয় গতি"
        },
        {
          "typeId": 10306,
          "prompt": "নিচের কোনটি কৌণিক দূরত্বের মাত্রা সমীকরণ?",
          "options": [
            "$\\text{[M}^1\\text{L}^1\\text{T}^1\\text{]}$",
            "$\\text{[M}^2\\text{L}^0\\text{T}^0\\text{]}$",
            "$\\text{[M}^1\\text{L}^1\\text{T}^{-1}\\text{]}$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তীয় গতি",
            "whyThisValue": "কৌণিক দূরত্বের একক rad, এর কোনো মাত্রা নেই।",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t6:q8",
          "sourceTag": "JU A 23-24 SET-L",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তীয় গতি"
        },
        {
          "typeId": 10306,
          "prompt": "একটি কণা 2.0m ব্যাসার্ধের বৃত্তাকার পথে প্রতি মিনিটে 30 বার আবর্তন করে । এর রৈখিক বেগ কত?",
          "options": [
            "$\\pi ms^{-1}$",
            "$2\\pi\\ ms^{-1}$",
            "$4\\pi\\ ms^{-1}$",
            "$0.5\\pi\\ ms^{-1}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃত্তীয় গতি",
            "whyThisValue": "আমরা জানি, কৌণিক বেগ, $\\omega=\\frac{2\\pi N}{t}$ এখানে, N = 30 এবং t = 60 seconds $\\therefore\\omega=\\frac{2\\pi\\times30}{60}=\\pi\\ rads^{-1}$ আবার, রৈখিক বেগ, $v=\\omega r$ দেওয়া আছে, ব্যাসার্ধ, r = 2 m $\\therefore v=\\pi\\times2=2\\pi\\ ms^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t6:q9",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তীয় গতি"
        },
        {
          "typeId": 10306,
          "prompt": "একটি পাখা প্রতি মিনিটে 60 বার ঘোরে। পাখাটির কৌণিক বেগ কত?",
          "options": [
            "$\\pi\\ rad/s$",
            "$\\frac{\\pi}{2}\\ rad/s$",
            "$4\\pi\\ rad/s$",
            "$2\\pi\\ rad/s$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বৃত্তীয় গতি",
            "whyThisValue": "$\\omega=\\frac{2\\pi N}{t}=\\frac{2\\pi\\times60}{60}=2\\pi\\ rad/s$",
            "steps": []
          },
          "signature": "fullmd:ch03-kinematics:t6:q10",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "বৃত্তীয় গতি"
        }
      ]
    }
  ]
};
