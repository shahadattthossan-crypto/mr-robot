import type { FullBankChapterData } from "./types";

export const FULL_BANK_P1_CH02_VECTOR: FullBankChapterData = {
  "subject": "physics",
  "paper": 1,
  "chapterNumber": 2,
  "chapterId": "ch02-vector",
  "chapterNameBn": "ভেক্টর",
  "sourceKind": "full-md",
  "totalMcqCount": 228,
  "types": [
    {
      "typeNumber": 2,
      "typeKey": "ch02-vector:t2",
      "title": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী",
      "questions": [
        {
          "typeId": 10202,
          "prompt": "ভেক্টরের বিনিময় বিধি নিচের কোনটি?",
          "options": [
            "$\\overrightarrow{\\mathrm{P}}+\\overrightarrow{\\mathrm{Q}}=\\overrightarrow{\\mathrm{Q}}+\\overrightarrow{\\mathrm{P}}$",
            "$\\vec{P}+(\\vec{Q}+\\vec{R})=(\\vec{P}+\\vec{Q})+\\vec{R}$",
            "$\\vec{P}(\\vec{Q}+\\vec{R})=\\vec{P} \\cdot \\vec{Q}+\\vec{P} \\cdot \\vec{R}$",
            "$\\overrightarrow{\\mathrm{P}}+\\overrightarrow{\\mathrm{Q}}=\\overrightarrow{\\mathrm{P}}-\\overrightarrow{\\mathrm{Q}}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী",
            "whyThisValue": "(ক) এটি সঠিক কারণ এই সমীকরণটি বিনিময় বিধিকে নির্দেশ করে। (খ) এটি Associative property. (গ) এটি Distributive property. (ঘ) এটি সঠিক নয় কারণ এটি ভেক্টরের যোগফল ও বিয়োগের সম্পর্ক বুঝায় না। $\\therefore$ সঠিক উত্তর : (ক)",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t2:q1",
          "sourceTag": "FET 23-24",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী"
        },
        {
          "typeId": 10202,
          "prompt": "কোন দুইটি বিন্দুর স্থানাঙ্ক $(-2, 3, 5)$ ও $(1, -3, 4)$ হলে, বিন্দু দুইটির সংযোগকারী ভেক্টর কোনটি?",
          "options": [
            "$-3\\hat{i} - 6\\hat{j} + \\hat{k}$",
            "$3\\hat{i} - 6\\hat{j} - \\hat{k}$",
            "$-3\\hat{i} + 6\\hat{j} + 7\\hat{k}$",
            "কোনোটিই সঠিক নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী",
            "whyThisValue": "প্রদত্ত মানসমূহ: বিন্দুদ্বয় $A(-2, 3, 5)$ এবং $B(1, -3, 4)$। সূত্র: $\\overrightarrow{AB} = (x_2 - x_1)\\hat{i} + (y_2 - y_1)\\hat{j} + (z_2 - z_1)\\hat{k} = (1 - (-2))\\hat{i} + (-3 - 3)\\hat{j} + (4 - 5)\\hat{k} = 3\\hat{i} - 6\\hat{j} - \\hat{k}$। সঠিক উত্তর: (B) $3\\hat{i} - 6\\hat{j} - \\hat{k}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t2:q2",
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী"
        },
        {
          "typeId": 10202,
          "prompt": "$\\vec{\\mathrm{A}}$ এবং $\\vec{\\mathrm{B}}$ দুটি ভেক্টর পরস্পর সমান্তরাল কিন্তু বিপরীতমুখী। এদের মধ্যবর্তী কোণ কত?",
          "options": [
            "$0^{\\circ}$",
            "$90^{\\circ}$",
            "$180^{\\circ}$",
            "$270^{\\circ}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী",
            "whyThisValue": "সঠিক উত্তর: (গ) $180^{\\circ}$। দুটি ভেক্টর পরস্পর সমান্তরাল কিন্তু বিপরীতমুখী হলে তাদের মধ্যবর্তী কোণ $180^{\\circ}$ হয়।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t2:q3",
          "sourceTag": "JU 25-26 (A Unit-Set Q)",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী"
        },
        {
          "typeId": 10202,
          "prompt": "$\\hat{i}x + \\hat{j}y$ ভেক্টরটি একটি তলের সমান্তরাল এবং $\\vec{C} = 2\\hat{i} - \\hat{j} + 5\\hat{k}$ ভেক্টরটি তলটিতে লম্ব হলে একক ভেক্টর কোনটি?",
          "options": [
            "$\\text{A} = \\pm \\left(\\frac{\\hat{i} + 2\\hat{j}}{\\sqrt{5}}\\right)$",
            "$\\text{B}= \\pm \\left(\\frac{\\hat{i} + 2\\hat{j}}{\\sqrt{3}}\\right)$",
            "$\\text{C} =\\pm \\left(\\frac{2\\hat{i} + \\hat{j}}{\\sqrt{5}}\\right)$",
            "$\\text{D} =\\pm \\left(\\frac{\\hat{i} + 2\\hat{j}}{\\sqrt{3}}\\right)$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী",
            "whyThisValue": "ধরি $\\vec{A} = x\\hat{i} + y\\hat{j}$, $\\vec{C} = 2\\hat{i} - \\hat{j} + 5\\hat{k}$। $\\vec{A} \\cdot \\vec{C} = 0 \\Rightarrow 2x - y = 0 \\Rightarrow 2x = y$। একক ভেক্টরের মান $1$, সুতরাং $\\sqrt{x^2 + y^2} = 1 \\Rightarrow \\sqrt{x^2 + 4x^2} = 1 \\Rightarrow x = \\pm \\frac{1}{\\sqrt{5}}, y = \\pm \\frac{2}{\\sqrt{5}}$। $\\therefore \\vec{A} = \\pm \\left(\\frac{\\hat{i} + 2\\hat{j}}{\\sqrt{5}}\\right)$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t2:q4",
          "sourceTag": "JU A 23-24 SET-I",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী"
        },
        {
          "typeId": 10202,
          "prompt": "$\\hat{i x}+\\hat{k} z$ ভেক্টরটি একটি তলের সমান্তরাল এবং $\\vec{a}=2\\hat{i}+3\\hat{j}-2\\hat{k}$ ভেক্টরটি তলটিতে লম্ব হলে একক ভেক্টর কোনটি?",
          "options": [
            "$\\pm\\left(\\frac{\\hat{\\imath}+2\\hat{k}}{\\sqrt{5}}\\right)$",
            "$\\pm\\left(\\frac{\\hat{i}+\\hat{k}}{\\sqrt{2}}\\right)$",
            "$\\pm\\left(\\frac{\\hat{i}+\\mathrm{k}}{\\sqrt{5}}\\right)$",
            "$\\pm\\left(\\frac{\\hat{1}-\\mathrm{k}}{\\sqrt{2}}\\right)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী",
            "whyThisValue": "মনে করি $\\vec{b}=\\hat{i} x+\\hat{k} z$, $\\vec{a}=2\\hat{i}+3\\hat{j}-2\\hat{k}$। $\\vec{b}\\cdot\\vec{a}=2x-2z=0 \\Rightarrow x=z$। $\\sqrt{x^2+z^2}=1 \\Rightarrow 2x^2=1 \\Rightarrow x=\\pm \\frac{1}{\\sqrt{2}}$। $\\therefore \\vec{b}=\\pm\\frac{\\hat{j}}{\\sqrt{2}}\\pm\\frac{\\hat{k}}{\\sqrt{2}}=\\pm\\frac{(\\hat{i}+\\hat{k})}{\\sqrt{2}}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t2:q5",
          "sourceTag": "JU A 23-24 SET-M",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী"
        },
        {
          "typeId": 10202,
          "prompt": "ধরি, $A = x\\hat{i} + y\\hat{j}$ একটি দ্বিমাত্রিক ভেক্টর এবং $C = 2\\hat{i} - \\hat{j}$। যদি ভেক্টর দুটির মধ্যবর্তী কোণ $90^{\\circ}$ হয় এবং $x^2 + y^2 = 5$ হয়, তবে লম্ব একক ভেক্টরটি কোনটি?",
          "options": [
            "$\\pm\\left(\\frac{2\\hat{i}+2\\hat{j}}{\\sqrt{5}}\\right)$",
            "$\\pm\\left(\\frac{\\hat{i}-2\\hat{j}}{\\sqrt{7}}\\right)$",
            "$\\pm\\left(\\frac{\\hat{i}+2\\hat{j}}{\\sqrt{7}}\\right)$",
            "$\\pm\\left(\\frac{\\hat{i}+2\\hat{j}}{\\sqrt{5}}\\right)$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী",
            "whyThisValue": "$A\\cdot C = 0 \\Rightarrow 2x-y=0 \\Rightarrow y=2x$। $\\sqrt{x^2+y^2}=\\sqrt{5} \\Rightarrow 5x^2=5 \\Rightarrow x=\\pm 1$। একক লম্ব ভেক্টর $\\pm\\frac{A}{|A|} = \\pm\\left(\\frac{\\hat{i}+2\\hat{j}}{\\sqrt{5}}\\right)$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t2:q6",
          "sourceTag": "JU A 23-24 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী"
        },
        {
          "typeId": 10202,
          "prompt": "একটি ভেক্টর $a = y\\hat{i} + z\\hat{k}$ এবং অপর একটি ভেক্টর $b = 4\\hat{i} + 2\\hat{j} - 2\\hat{k}$। যদি ভেক্টরদ্বয় পরস্পর লম্ব হয় এবং $y = 1$ হয়, তবে $a$ ভেক্টরের সমান্তরাল একক ভেক্টর কোনটি?",
          "options": [
            "$\\pm\\left(\\frac{\\hat{i}+2\\hat{k}}{\\sqrt{5}}\\right)$",
            "$\\pm\\sqrt{2}\\left(\\frac{\\hat{i}+\\hat{k}}{\\sqrt{5}}\\right)$",
            "$\\pm\\left(\\frac{\\sqrt{2}\\hat{j}+\\hat{k}}{\\sqrt{5}}\\right)$",
            "$\\left|\\frac{1}{\\sqrt{11}}\\hat{i}+\\frac{2}{\\sqrt{22}}\\hat{j}-\\frac{4}{\\sqrt{22}}\\hat{k}\\right|$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী",
            "whyThisValue": "$(iy+\\hat{k}z)\\cdot(4\\hat{i}+2\\hat{j}-2\\hat{k})=0 \\Rightarrow 4y-2z=0 \\Rightarrow z=2y$। $y=1 \\Rightarrow z=2$, $a=1\\hat{i}+2\\hat{k}$, $|a|=\\sqrt{5}$। $\\hat{a}=\\pm\\frac{\\hat{i}+2\\hat{k}}{\\sqrt{5}}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t2:q7",
          "sourceTag": "JU A 23-24 SET-L",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী"
        },
        {
          "typeId": 10202,
          "prompt": "$\\hat{i}x + \\hat{k}z$ ভেক্টরটি একটি তলের সমান্তরাল এবং $\\vec{a} = 2\\hat{i} + 5\\hat{j} - 2\\hat{k}$ ভেক্টরটি তলটিতে লম্ব হলে একক ভেক্টর কোনটি?",
          "options": [
            "$\\pm\\left(\\frac{\\hat{i}-2\\hat{k}}{\\sqrt{5}}\\right)$",
            "$\\pm\\left(\\frac{2\\hat{i}+\\hat{k}}{\\sqrt{5}}\\right)$",
            "$\\pm\\left(\\frac{\\hat{i}+\\hat{k}}{\\sqrt{2}}\\right)$",
            "$\\pm\\left(\\frac{\\hat{i}+2\\hat{k}}{\\sqrt{2}}\\right)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী",
            "whyThisValue": "$\\vec{A}\\cdot\\vec{a}=2x-2z=0 \\Rightarrow x=z$। $|\\vec{A}|=1 \\Rightarrow 2x^2=1 \\Rightarrow x=\\pm\\frac{1}{\\sqrt{2}}$। $\\therefore \\vec{A}=\\pm\\frac{(\\hat{i}+\\hat{k})}{\\sqrt{2}}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t2:q8",
          "sourceTag": "JU A 23-24 SET-Q",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী"
        },
        {
          "typeId": 10202,
          "prompt": "মুক্ত ভেক্টরের ক্ষেত্রে নিচের কোনটি সত্য?",
          "options": [
            "এর মডুলাস স্থির কিন্তু দিক ও অবস্থান স্থির নয়",
            "এর মডুলাস, দিক ও অবস্থান স্থির নয়",
            "এর মডুলাস ও দিক স্থির কিন্তু অবস্থান স্থির নয়",
            "এর দিক স্থির কিন্তু মডুলাস ও অবস্থান স্থির নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী",
            "whyThisValue": "কোন ভেক্টর রাশির আদি বিন্দু কোথায় হবে তা যদি ইচ্ছামত পছন্দ করা যায় তবে সেই ভেক্টরকে স্বাধীন বা মুক্ত ভেক্টর বলে। $C$ বাদে উপরের কোনোটিই সত্য নয়।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t2:q9",
          "sourceTag": "RU C 14-15",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী"
        },
        {
          "typeId": 10202,
          "prompt": "নিচের কোনটি ভেক্টর রাশির যোগসূত্র নয়?",
          "options": [
            "সাধারণ",
            "বহুভুজ",
            "বর্গ",
            "উপাংশ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী",
            "whyThisValue": "জ্যামিতিক পদ্ধতিতে ভেক্টর রাশির যোগের ৫টি সূত্র: ১। সাধারণ সূত্র, ২। ত্রিভুজ সূত্র, ৩। বহুভুজ সূত্র, ৪। সামান্তরিক সূত্র, ৫। উপাংশ সূত্র। (মনে রাখার সহজ সূত্র: উসা বহু ত্রিভুজ একেছে)।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t2:q10",
          "sourceTag": "RU G 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর রাশি প্রকারভেদ ও সূত্রাবলী"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "ch02-vector:t3",
      "title": "লব্ধি ও মান নির্ণয়",
      "questions": [
        {
          "typeId": 10203,
          "prompt": "দুটি ভেক্টরের লব্ধির মান R তাদের একটি ভেক্টরের মানের সমান এবং তার উপর লম্ব। অন্যটির মান কত?",
          "options": [
            "$\\sqrt{\\mathrm{R}}$",
            "$\\sqrt{2}\\mathrm{R}$",
            "$\\mathrm{R}^2$",
            "$2\\mathrm{R}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "লব্ধি $\\vec R=\\vec A+\\vec B$, যেখানে $|\\vec R|=|\\vec A|=R$ এবং $\\vec R\\perp\\vec A$। তাই $\\vec B=\\vec R-\\vec A$ এবং $B=\\sqrt{R^2+R^2}=\\sqrt{2}R$। সঠিক উত্তর: (খ) $\\sqrt{2}R$.",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q1",
          "sourceTag": "BUP 25-26 (FST)",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "যদি $|\\vec{A} + \\vec{B}| = |\\vec{A} - \\vec{B}|$ হয়, তবে $\\vec{A}$ এবং $\\vec{B}$ এর মধ্যবর্তী কোণ কত? (If $|\\vec{A} + \\vec{B}| = |\\vec{A} - \\vec{B}|$, then what will be the angle between $\\vec{A}$ and $\\vec{B}$?)",
          "options": [
            "$90^\\circ$",
            "$180^\\circ$",
            "$0^\\circ$",
            "$45^\\circ$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "$|\\vec{A} + \\vec{B}|^2 = |\\vec{A} - \\vec{B}|^2 \\Rightarrow A^2 + B^2 + 2AB \\cos \\theta = A^2 + B^2 + 2AB \\cos(180^\\circ - \\theta) \\Rightarrow 2AB \\cos \\theta = -2AB \\cos \\theta \\Rightarrow \\cos \\theta = 0 \\therefore \\theta = 90^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q2",
          "sourceTag": "DU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "$\\frac{1}{2}\\hat{i}+\\frac{1}{3}\\hat{j}+a\\hat{k}$ ভেক্টরটি একটি একক ভেক্টর হলে , a এর মান হবে-",
          "options": [
            "$\\pm\\frac{2}{3}$",
            "$\\pm\\frac{\\sqrt{15}}{6}$",
            "$\\pm\\frac{7}{6}$",
            "$\\pm\\frac{\\sqrt{23}}{6}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "$\\sqrt{(\\frac{1}{2})^2+(\\frac{1}{3})^2+a^2}=1 \\Rightarrow \\frac{1}{4}+\\frac{1}{9}+a^2=1 \\Rightarrow a=\\pm\\frac{\\sqrt{23}}{6}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q3",
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "যদি A,B এর 25km পূর্বে; B,C এর 12km দক্ষিণে; C,D এর 9km পশ্চিমে হয় তবে A হতে D এর দূরত্ব (km) কত?",
          "options": [
            "20",
            "5",
            "5√41",
            "10√13"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "অনুভূমিকভাবে কার্যকর দূরত্ব = 25 - 9 = 16 কিমি, উল্লম্বভাবে দূরত্ব = 12 কিমি। $Distance = \\sqrt{16^2 + 12^2} = \\sqrt{256+144} = \\sqrt{400} = 20$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q4",
          "sourceTag": "BUP FST 20-21",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "একটি 3 মানের ভেক্টরকে একটি 4 মানের ভেক্টরের সাথে যোগ করলে লব্ধি ভেক্টরের মান নিচের কোনটি হবে না?",
          "options": [
            "0",
            "1",
            "3",
            "5"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "$R_{\\max}=4+3=7$, $R_{\\min}=4-3=1$, লব্ধি সীমা $1 \\leq R \\leq 7$, সুতরাং $0$ লব্ধি সীমার বাইরে।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q5",
          "sourceTag": "DU A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "একটি বিন্দুতে $120^{\\circ}$ কোণে ক্রিয়াশীল দুইটি বলের বৃহত্তম বলটির মান $10~\\mathrm{N}$ এবং এদের লব্ধি ক্ষুদ্রতম বলটির উপর লম্ব। লব্ধির মান কত?",
          "options": [
            "$5\\sqrt{3}~\\mathrm{N}$",
            "$5\\sqrt{2}~\\mathrm{N}$",
            "5N",
            "$10~\\mathrm{N}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "$Q + 10\\cos 120^\\circ = 0 \\Rightarrow Q = 5N$। $R = \\sqrt{10^2 - 5^2} = \\sqrt{75} = 5\\sqrt{3} N$।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q6",
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "2 N এবং 5 N মানের দুটি বল একই রেখায় একই দিকে ক্রিয়ারত। এদের সর্বাধিক লব্ধি হবে-",
          "options": [
            "$7\\ \\text{N}$",
            "$3\\ \\text{N}$",
            "$\\sqrt{29}\\ \\text{N}$",
            "$5\\ \\text{N}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "একই রেখায় একই দিকে ক্রিয়ারত বলদ্বয়ের লব্ধি বলদ্বয়ের যোগফলের সমান। $\\therefore$ লব্ধি $=2+5=7\\ \\text{N}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q7",
          "sourceTag": "DU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "যদি $2\\hat{i} + 3\\hat{j} + \\hat{k},$ $-4\\hat{i} - 6\\hat{j} - \\lambda \\hat{k}$ দু'টি ভেক্টর পরস্পর সমান্তরাল হয়, তাহলে λ-র মান কত হবে?",
          "options": [
            "2",
            "-2",
            "0.5",
            "-0.5"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "$2/-4=3/-6=1/-\\lambda \\Rightarrow 1/-2=1/-\\lambda \\Rightarrow \\lambda=2$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q8",
          "sourceTag": "RU C 20-21 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "60° কোণে ক্রিয়ারত $\\sqrt{5}$ একক মানের দুইটি সমান বলের লব্ধি কত?",
          "options": [
            "$2\\sqrt{5}$",
            "$\\sqrt{15}$",
            "$\\sqrt{(10+(5\\sqrt{3})}$",
            "$10 + 5\\sqrt{3}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "$R=2P\\cos\\frac{\\alpha}{2}=2\\times\\sqrt{5}\\cos\\frac{60}{2}=2\\times\\sqrt{5}\\times\\frac{\\sqrt{3}}{2}=\\sqrt{15}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q9",
          "sourceTag": "JU A 21-22 SET F",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "$\\hat{i} , \\hat{j} , \\hat{k}$ ত্রিমাত্রিক একক ভেক্টর এবং $A = \\left | \\hat{i} + \\hat{j} + \\hat{k} \\right |$ হলে নিম্নের কোনটি সঠিক?",
          "options": [
            "A < 3",
            "A = 3",
            "A ≤ 3",
            "A ≥ 3"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "$A=\\sqrt{1^{2}+1^{2}+1^{2}}=\\sqrt{3}$। A এর মান 3 এর কম। সুতরাং ক হবে সঠিক উত্তর।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q10",
          "sourceTag": "RU C 14-15",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "কোনো সমবাহু ত্রিভুজের এক কৌণিক বিন্দুতে দুই বাহু বরাবর P ও 2P মানের দুইটি বল ক্রিয়া করে। লব্ধির মান কত?",
          "options": [
            "7P",
            "√7P",
            "3P",
            "√3/2 P"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "$R= \\sqrt {P^2+4P^2+4P^2 \\cos 60^\\circ}$ (সমবাহু ত্রিভুজের দুইবাহুর মধ্যবর্তী কোণ 60°), $R=\\sqrt{7}P$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q11",
          "sourceTag": "ISCM 23, RU C 13-14",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "দুটি ভেক্টর একই দিকে ক্রিয়ারত থাকলে লব্ধির মান হবে-",
          "options": [
            "সর্বাধিক",
            "সর্বনিম্ন",
            "শূন্য",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "লব্ধি $\\mathrm{R}=\\sqrt{\\mathrm{P}^{2}+\\mathrm{Q}^{2}+2\\mathrm{PQ}\\cos\\theta}$। একই দিকে ক্রিয়ারত থাকলে $(\\theta=0^\\circ), R=P+Q$ (max); বিপরীত দিকে ক্রিয়ারত থাকলে $(\\theta=180^\\circ), R=P-Q$ (min)।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q12",
          "sourceTag": "JU A 11-12 SET 1, JU A 17-18 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "দুটি ভেক্টর বিপরীত দিকে ক্রিয়ারত হলে লব্ধির মান হবে -",
          "options": [
            "সর্বাধিক",
            "সর্বনিম্ন",
            "শূন্য",
            "অসীম"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "বিপরীত দিকে ক্রিয়াশীল ভেক্টরগুলোর মধ্যবর্তী কোণ $180^\\circ$, তাই লব্ধির মান $\\sqrt{A^2+B^2+2AB\\cos 180^\\circ}=|A-B|$, যা লব্ধির সর্বনিম্ন মান।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q13",
          "sourceTag": "JU A 17-18 SET 5, JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "কোন বিন্দুতে ক্রিয়ারত দুইটি বলের বৃহত্তম লব্ধি 17N এবং তাদের অর্ন্তগত কোণ এক সমকোণে হলে লব্ধি 13N হয়। বলদ্বয় কত হবে?",
          "options": [
            "11N, 6N",
            "10N, 7N",
            "12N, 5N",
            "9N, 8N"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "$P+Q=17N$, $P^2+Q^2=13^2=169 \\Rightarrow (17-Q)^2+Q^2=169 \\Rightarrow Q^2-17Q+60=0 \\Rightarrow (Q-12)(Q-5)=0$। বলদ্বয় হলো 12N এবং 5N।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q14",
          "sourceTag": "RU C 11-12",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "P ও Q দুটি সদৃশ সমান্তরাল বল। কি শর্তে P ও Q পরস্পর স্থান বিনিময় করলে এদের লব্ধির স্থান পরিবর্তন হয় না?",
          "options": [
            "P=Q",
            "P=3Q",
            "P=2Q",
            "2P=Q"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "দুইটি সদৃশ সমান্তরাল বল পরস্পরের সাথে স্থান পরিবর্তন করলেও যদি তাদের লব্ধির অবস্থান অপরিবর্তিত থাকে তবে সঠিক উত্তর P=Q।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q15",
          "sourceTag": "RU C 11-12",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "দুটি সমমানের ভেক্টর একটি বিন্দুতে ক্রিয়াশীল। এদের লব্ধির মান যেকোনো একটি ভেক্টরের মানের সমান হলে মধ্যবর্তী কোন কত?",
          "options": [
            "0°",
            "45°",
            "90°",
            "120°"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "(লিখিত ব্যাখ্যা নেই; চিত্রের মাধ্যমে ব্যাখ্যা দেওয়া হয়েছে)",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q16",
          "sourceTag": "BUTEX 15-16, JU A 15-16 SET 1, প্রামাণিক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "দুইটি বলের লব্ধির মান $40\\ \\text{N}$। বল দুইটির মধ্যে ছোট বলটির মান $30\\ \\text{N}$ এবং এটি লব্ধি বলের লম্ব বরাবর ক্রিয়া করে। বড় বলটির মান কত?",
          "options": [
            "$40\\ \\text{N}$",
            "$45\\ \\text{N}$",
            "$50\\ \\text{N}$",
            "$60\\ \\text{N}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "$R\\cos90^\\circ=P\\cos0^\\circ+Q\\cos\\alpha\\Rightarrow\\cos\\alpha=-\\frac{P}{Q}$। $R^2=P^2+Q^2+2PQ\\cos\\alpha=Q^2-P^2 \\Rightarrow Q=\\sqrt{R^2+P^2}=\\sqrt{40^2+30^2}=50\\ \\text{N}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q17",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "দুইটি বলের মান সমান ও বিপরীতমুখী হলে তাদের লব্ধির মান -",
          "options": [
            "$\\frac{1}{2}$",
            "1",
            "0",
            "-1"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "$\\vec{A}$ ও $-\\vec{A}$ এর মধ্যবর্তী কোণ $180^\\circ$। লব্ধি $= \\sqrt{A^2 + A^2 + 2A\\cdot A\\cos 180^\\circ} = \\sqrt{2A^2 - 2A^2} = 0$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q18",
          "sourceTag": "JU A 13-14 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "8 একক ও 4 একক দুইটি সদিক রাশির মধ্যবর্তী কোণ 120°. রাশি দুইটির লব্ধ মান কত একক?",
          "options": [
            "4√3",
            "3√3",
            "5√3",
            "2√3"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "$R=\\sqrt{8^{2}+4^{2}+2\\cdot 8\\cdot 4\\cos 120^{\\circ}}=4\\sqrt{3}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q19",
          "sourceTag": "RU F 15-16",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "$\\vec{F}_1$ এবং $\\vec{F}_2$ বল দুইটির লব্ধি $\\vec{F}_3$; যেখানে $\\vec{F}_1=2\\hat{i}-3\\hat{j}$, $\\vec{F}_3=5\\hat{i}+4\\hat{j}$ হলে $\\vec{F}_2=?$",
          "options": [
            "$-3\\hat{i}-7\\hat{j}$",
            "$7\\hat{i}+\\hat{j}$",
            "$7\\hat{i}+7\\hat{j}$",
            "$3\\hat{i}+7\\hat{j}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "$\\vec{F}_3=\\vec{F}_1+\\vec{F}_2\\Rightarrow\\vec{F}_2=\\vec{F}_3-\\vec{F}_1=(5\\hat{i}+4\\hat{j})-(2\\hat{i}-3\\hat{j})=3\\hat{i}+7\\hat{j}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q20",
          "sourceTag": "DU A 06-07",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "দুটি ভেক্টর রাশির প্রত্যেকটির মান 7 একক। তারা পরস্পর 120° কোণে ক্রিয়া করলে তাদের লব্ধির মান কত?",
          "options": [
            "8 একক",
            "7 একক",
            "10 একক",
            "12 একক"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "লব্ধি $= \\sqrt{7^2 + 7^2 + 2\\cdot 7\\cdot 7\\cos 120^\\circ} = \\sqrt{98 - 49} = \\sqrt{49} = 7$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q21",
          "sourceTag": "RU F 14-15",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "20N এবং 60N মানের দুই ভেক্টর রাশির মধ্যে 30° কোণ হলে রাশি দুইটির লব্ধির মান -",
          "options": [
            "77.96 N",
            "75.96 N",
            "65.86 N",
            "78.76 N"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "$R = \\sqrt{20^2 + 60^2 + 2 \\times 20 \\times 60 \\times \\cos 30^\\circ} = 77.96\\text{ N}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q22",
          "sourceTag": "RU F 13-14",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "বিপরীত দিকে ক্রিয়াশীল দুটি সমমান বল একই সরলরেখায় অবস্থান করলে বল দুটি-",
          "options": [
            "ভিন্ন বস্তু কণায় ক্রিয়া রত",
            "একই বস্তুকনায় ক্রিয়ারত",
            "একে অপরের লম্বভাবে ক্রিয়া রত",
            "কোনটি নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "দুটি সমমান বল একই সরলরেখায় অবস্থান করছে । কিন্তু তারা বিপরীত দিকে ক্রীয়াশীল।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q23",
          "sourceTag": "RU F 11-12",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        },
        {
          "typeId": 10203,
          "prompt": "দুটি বলের লব্ধির সর্বোচ্চ মান 14N ও সর্বনিম্ন মান 2N । বল দুটো পরষ্পরের সাথে 90 কোণে কোন একটি বস্তুর উপর ক্রিয়া করলে লব্ধি হবে",
          "options": [
            "16N",
            "12N",
            "100N",
            "10N"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "লব্ধি ও মান নির্ণয়",
            "whyThisValue": "$P+Q=14, P-Q=2 \\Rightarrow 2P=16 \\Rightarrow P=8, Q=6$। $R=\\sqrt{8^2+6^2}=\\sqrt{100}=10\\mathrm{~N}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t3:q24",
          "sourceTag": "RU G 15-16",
          "formulaIndex": 0,
          "formulaLabel": "লব্ধি ও মান নির্ণয়"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "ch02-vector:t4",
      "title": "কোণ ও দিক নির্ণয়",
      "questions": [
        {
          "typeId": 10204,
          "prompt": "কোনো বিন্দুতে ক্রিয়ারত $\\text{P}$ ও $\\sqrt{2}\\text{P}$ বলদ্বয়ের লব্ধি $\\text{R}$। লব্ধিটি $\\text{P}$ বলের উপর লম্ব হলে বলদ্বয়ের অন্তর্গত কোণ কত হবে?",
          "options": [
            "$45^\\circ$",
            "$60^\\circ$",
            "$120^\\circ$",
            "$135^\\circ$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$P + \\sqrt{2}P \\cos\\alpha = 0 \\Rightarrow \\cos\\alpha = -\\frac{1}{\\sqrt{2}} \\Rightarrow \\alpha = 135^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q1",
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "দুটি ভেক্টরের স্কেলার গুণফল 18 একক এবং ভেক্টর গুণফল $6\\sqrt{3}$ একক হলে ভেক্টরদ্বয়ের মধ্যবর্তী কোণ কত?",
          "options": [
            "$20^{\\circ}$",
            "$25^{\\circ}$",
            "$30^{\\circ}$",
            "$35^{\\circ}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$\\frac{|\\vec{A}\\times\\vec{B}|}{\\vec{A}\\cdot\\vec{B}} = \\tan\\theta = \\frac{6\\sqrt{3}}{18} = \\frac{1}{\\sqrt{3}} \\therefore \\theta = 30^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q2",
          "sourceTag": "BUP FST 24-25",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "দুইটি সমান ভেক্টর থেকে শূন্য ভেক্টর পেতে হলে এদের মধ্যবর্তী কোণ কত হবে?",
          "options": [
            "0 °",
            "45 °",
            "90°",
            "180°"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "১৮০° হলে বিপরীত দিকে থাকবে",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q3",
          "sourceTag": "KhU B Unit 24-25",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "দুইটি ভেক্টরের মধ্যবর্তী কোণ কত হলে ভেক্টর দুইটির যোগফল ও বিয়োগফল সমান হবে?",
          "options": [
            "$60^\\circ$",
            "$75^\\circ$",
            "$90^\\circ$",
            "$0^\\circ$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$\\sqrt{A^2+B^2+2AB\\cos\\theta} = \\sqrt{A^2+B^2-2AB\\cos\\theta} \\Rightarrow 4AB\\cos\\theta=0 \\Rightarrow \\cos\\theta=0 \\Rightarrow \\theta=90^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q4",
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "If the angles between equal vectors of equal value operating at the same point are equal, their gain value will b equal to any one vector? (একই বিন্দুতে ক্রিয়াশীল সমান মানের ভেক্টরের মধ্যবর্তী কোণ কত হলে এদের লব্ধির মান যেকোন একটি ভেক্টরের সমান হবে?)",
          "options": [
            "$0^\\circ$",
            "$90^\\circ$",
            "$120^\\circ$",
            "$180^\\circ$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$P^2 = 2P^2 + 2P^2\\cos\\alpha \\Rightarrow \\cos\\alpha = -\\frac{1}{2} \\Rightarrow \\alpha = 120^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q5",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "Vectors $2\\vec{A}\\&\\vec{A}$ are connected to each other at a certain angle. Doubling the first vector multiples the value of the gain, what is the angle between the two vectors?",
          "options": [
            "$180^\\circ$",
            "$90^\\circ$",
            "$45^\\circ$",
            "$0^\\circ$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$2|\\vec{A}|^2\\cos\\theta = 2|\\vec{A}|^2 \\Rightarrow \\cos\\theta = 1 \\therefore \\theta = 0^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q6",
          "sourceTag": "FET 22-23",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "কোন বিন্দুতে ক্রিয়াশীল $P$ এবং $Q$ বলের লব্ধি $R$। যদি $P = Q = R$ হয়, তবে $P$ ও $Q$ বলের মধ্যবর্তী কোণ কত?",
          "options": [
            "$120^\\circ$",
            "$90^\\circ$",
            "$0^\\circ$",
            "$45^\\circ$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$P^2 = 2P^2 + 2P^2\\cos\\alpha \\Rightarrow \\cos\\alpha = -\\frac{1}{2} \\Rightarrow \\alpha = 120^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q7",
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "5 N, 7 N এবং 8 N বলত্রয় একটি বস্তুর উপর ক্রিয়া করে ভারসাম্য সৃষ্টি করলে 8 N এবং 5 N বলদ্বয়ের মধ্যবর্তী কোণ হবে --",
          "options": [
            "30°",
            "60°",
            "90°",
            "120°"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$7^2 = 8^2 + 5^2 + 2\\cdot 8\\cdot 5\\cos\\theta \\Rightarrow 49 = 64+25+80\\cos\\theta \\Rightarrow \\cos\\theta = -\\frac{1}{2} \\therefore \\theta = 120^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q8",
          "sourceTag": "BUET 5-6, RU C 24-25",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "$|\\vec{A}.\\vec{B}| = |\\vec{A} \\times \\vec{B}|$ হলে $\\vec{A}$ ও $\\vec{B}$ এর মধ্যকার কোণ কত?",
          "options": [
            "π",
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{6}$",
            "2π"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$AB\\sin\\theta = AB\\cos\\theta \\Rightarrow \\tan\\theta = 1 \\therefore \\theta = \\pi/4$ বা $45^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q9",
          "sourceTag": "JnU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "$4\\hat{i} - 5\\hat{j}$ এবং $5\\hat{i} + 4\\hat{k}$ ভেক্টর দুইটির মধ্যবর্তী কোণ কত?",
          "options": [
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{3}$",
            "$\\frac{\\pi}{2}$",
            "$\\pi$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$\\theta = \\cos^{-1}\\left(\\frac{\\vec{A}\\cdot\\vec{B}}{AB}\\right) = \\cos^{-1}\\left(\\frac{4\\times 5 + 0}{\\sqrt{16+25}\\cdot\\sqrt{25+16}}\\right) = \\cos^{-1}\\left(\\frac{20}{41}\\right) = \\frac{\\pi}{3}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q10",
          "sourceTag": "BUP FST 21-22",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "3N ও 2N মানের দুইটি বলের লব্ধি R। প্রথম বলের মান দ্বিগুণ করলে লব্ধির মানও দ্বিগুণ হয়। বলদ্বয়ের মধ্যবর্তী কোণের মান হবে-",
          "options": [
            "30°",
            "45°",
            "65°",
            "120°"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$R^2=13+12\\cos\\alpha$, $4R^2=40+24\\cos\\alpha \\Rightarrow 4(13+12\\cos\\alpha)=40+24\\cos\\alpha \\Rightarrow 24\\cos\\alpha=-12 \\Rightarrow \\cos\\alpha=-\\frac{1}{2} \\therefore \\alpha=120^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q11",
          "sourceTag": "DU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "যদি $\\vec{A} = \\hat{i} , \\vec{B} = \\hat{j}$ হয় তবে নিচের কোনটি $\\vec{A} . \\vec{B}$ এর মান নির্দেশ করছে?",
          "options": [
            "√2",
            "1",
            "0",
            "-1"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$\\hat{i}$ ও $\\hat{j}$ এর মধ্যবর্তী কোণ $90^\\circ$। $\\therefore \\vec{A}\\cdot\\vec{B}=AB\\cos 90^\\circ=0$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q12",
          "sourceTag": "প্রামাণিক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "যদি । $\\vec{A}+\\vec{B}$ । $=\\mid \\vec{A}-\\vec{B}$ । হয় তখন $\\vec{A}\\text{ এবং }\\vec{B}$ এর মধ্যবর্তী কোন হবেঃ",
          "options": [
            "0",
            "$\\frac{\\pi}{3}$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$|\\overrightarrow{\\mathrm{A}}+\\overrightarrow{\\mathrm{B}}|=|\\overrightarrow{\\mathrm{A}}-\\overrightarrow{\\mathrm{B}}| \\Rightarrow \\overrightarrow{\\mathrm{A}}\\cdot\\overrightarrow{\\mathrm{B}}=0$ অর্থাৎ মধ্যবর্তী কোণ $90^\\circ$ বা $\\frac{\\pi}{2}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q13",
          "sourceTag": "CU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "দুটি সমমানের ভেক্টর একটি বিন্দুতে ক্রিয়াশীল। এদের লব্ধির মান যেকোনো একটি ভেক্টরের মানের সমান। ভেক্টর দুটির মধ্যবর্তী কোণের মান কত?",
          "options": [
            "$0^\\circ$",
            "$90^\\circ$",
            "$120^\\circ$",
            "$180^\\circ$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$P=\\sqrt{P^2+P^2+2P\\cdot P\\cos\\alpha}\\Rightarrow\\cos\\alpha=-\\frac{1}{2}\\ \\therefore\\alpha=120^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q14",
          "sourceTag": "DU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "যদি কোন বস্তু x-দিকে 4 ms-1 এবং y- দিকে 2ms-1 চলে তাহলে ভেক্টর পরিপ্রেক্ষিতে বস্তুটির বেগ কত?",
          "options": [
            "$4\\hat{j} + 2\\hat{i} ms^{-1}$",
            "4x + 2y ms-1",
            "$2\\hat{i} + 4\\hat{j} ms^{-1}$",
            "$4\\hat{i} + 2\\hat{j} ms^{-1}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "x অক্ষ বরাবর $4\\hat{i};ms^{-1}$ এবং y অক্ষ বরাবর $2\\hat{j};ms^{-1}$, সুতরাং বেগ $4\\hat{i}+2\\hat{j}\\ ms^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q15",
          "sourceTag": "RU C 21-22 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "ভোরবেলায় আপনি বেড়াতে বের হয়েছেন। বের হওয়ার সময় সূর্য আপনার সামনে। কিছুক্ষণ পরে আপনি বামদিকে ঘুরলেন। কয়েক মিনিট পরে আপনি ডানদিকে ঘুরলেন। এখন আপনার মুখ কোন দিকে?",
          "options": [
            "পূর্ব",
            "পশ্চিম",
            "উত্তর",
            "দক্ষিণ"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "শুরুতে: পূর্ব দিকে। বামদিকে ঘুরলে: উত্তর দিকে। ডানদিকে ঘুরলে: পুনরায় পূর্ব দিকে।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q16",
          "sourceTag": "JU D 21-22 SET P",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "ভেক্টর $\\vec{A}$, $\\vec{B}$ ও $\\vec{C}$ এর মান যথাক্রমে 12, 5 ও 13 এবং $\\vec{A}+\\vec{B}=\\vec{C}$। $\\vec{A}$ ও $\\vec{B}$ ভেক্টরদ্বয়ের মধ্যবর্তী কোণের মান কত?",
          "options": [
            "$\\frac{\\pi}{2}$",
            "$\\frac{\\pi}{3}$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{6}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$13^2=12^2+5^2+2\\times 12\\times 5\\cos\\alpha \\Rightarrow \\cos\\alpha=0 \\therefore \\alpha=\\frac{\\pi}{2}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q17",
          "sourceTag": "DU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "P ও 2P মানের দুইটি বলের লব্ধি R, P বলের ক্রিয়ারেখার সাথে লম্বভাবে ক্রিয়া করে। বলদ্বয়ের মধ্যবর্তী কোণ কত?",
          "options": [
            "30°",
            "60°",
            "90°",
            "120°"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$\\tan 90^\\circ = \\frac{2P\\sin\\alpha}{P+2P\\cos\\alpha} \\Rightarrow P+2P\\cos\\alpha=0 \\therefore \\alpha = \\cos^{-1}(-\\frac{1}{2}) = 120^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q18",
          "sourceTag": "RU C 20-21 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "$\\vec{A}=\\hat{i}+\\hat{j}-\\hat{k}$ ভেক্টরটি $\\mathrm{z}$-অক্ষের ঋণাত্মক দিকের সাথে কত কোণ উৎপন্ন করে?",
          "options": [
            "cos-1(1/√3)",
            "sin-1(1/√3)",
            "tan-1(1/√3)",
            "1/√3"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$\\cos\\alpha = \\frac{A_z}{\\sqrt{A_x^2+A_y^2+A_z^2}} = \\frac{-1}{\\sqrt{1+1+1}} \\Rightarrow \\alpha = \\cos^{-1}\\left(\\frac{-1}{\\sqrt{3}}\\right)$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q19",
          "sourceTag": "RU C 20-21 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "$\\vec{A}\\times\\vec{B}=\\vec{B}\\times\\vec{A}$ হলে এদের মধ্যবর্তী কোণ কত?",
          "options": [
            "$\\pi$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{6}$",
            "$\\frac{\\pi}{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$AB\\sin\\theta\\hat{\\eta}=-AB\\sin\\theta\\hat{\\eta} \\Rightarrow 2AB\\sin\\theta\\hat{\\eta}=0 \\Rightarrow \\sin\\theta=0 \\Rightarrow \\theta=0^\\circ, 180^\\circ, 360^\\circ...$ (যখন $\\theta=180^\\circ$ বা $\\pi$, তখন ভেক্টর দুটি প্রতি-সমান্তরাল)।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q20",
          "sourceTag": "JU A 21-22 SET F",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "তিনটি বল p, p, √3p সাম্যাবস্থায় থাকলে প্রথম দুইটি বলের মধ্যেবর্তী কোণ-",
          "options": [
            "60°",
            "90°",
            "120°",
            "150°"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$(\\sqrt{3}P)^2 = P^2+P^2+2P^2\\cos\\alpha \\Rightarrow 3P^2 = 2P^2+2P^2\\cos\\alpha \\Rightarrow \\cos\\alpha = \\frac{1}{2} \\Rightarrow \\alpha = 60^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q21",
          "sourceTag": "RU C 19-20 (Group-1)",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "সমমানের দুই টি বলের লব্ধির বর্গ বলদ্বয়ের গুণফলের ৩গুণ। এদের মধ্যবর্তী কোণ কত?",
          "options": [
            "0°",
            "45°",
            "60°",
            "90°"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$R^2=3P^2 \\therefore 3P^2=P^2+P^2+2P^2\\cos\\alpha \\Rightarrow \\cos\\alpha=\\frac{1}{2} \\therefore \\alpha=60^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q22",
          "sourceTag": "SSNIC 23, JU A 21-22 SET M",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "কোনো বিন্দুতে ক্রিয়ারত 3P এবং 2P মানের দুটি বলের লব্ধি R। প্রথম বলের মান দ্বিগুণ করলে লব্ধির মান দ্বিগুণ হয়। বলদ্বয়ের অন্তর্গত কোণের মান হবে-",
          "options": [
            "$60^\\circ$",
            "$90^\\circ$",
            "$120^\\circ$",
            "$150^\\circ$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$R^2=13P^2+12P^2\\cos\\theta$, $4R^2=40P^2+24P^2\\cos\\theta \\Rightarrow 52P^2+48P^2\\cos\\theta=40P^2+24P^2\\cos\\theta \\Rightarrow \\cos\\theta=-\\frac{1}{2} \\Rightarrow \\theta=120^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q23",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "P এবং Q এক বিন্দুগামী দুইটি বলের লব্ধি R । যদি P=Q=R হয়, তাহলে বলদ্বয়ের মধ্যবর্তী কোণ কত?",
          "options": [
            "120o",
            "90o",
            "60o",
            "45o"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$P^2=P^2+P^2+2P^2\\cos\\alpha \\Rightarrow 2P^2\\cos\\alpha=-P^2 \\Rightarrow \\alpha=120^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q24",
          "sourceTag": "RU C 16-17",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "3P এবং 2P বলদ্বয়ের লব্ধি R। প্রথম বল দ্বিগুন করলে লব্ধির পরিমাণ ও দ্বিগুন হয়। বলদ্বয়ের মধ্যবর্তী কোণ কত হবে?",
          "options": [
            "$120^\\circ$",
            "$90^\\circ$",
            "$60^\\circ$",
            "$30^\\circ$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$R^2=13p^2+12p^2\\cos\\alpha$, $4R^2=40p^2+24p^2\\cos\\alpha \\Rightarrow 13+12\\cos\\alpha=10+6\\cos\\alpha \\Rightarrow \\alpha=120^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q25",
          "sourceTag": "RU C 15-16",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "7 ও 5 মানের দুটি সদিক রাশির যোগফলের মান 2 হলে তাদের অন্তবর্তী কোণের মান কত?",
          "options": [
            "π/2",
            "π/4",
            "π",
            "2 π"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$2^2=7^2+5^2+2(7)(5)\\cos\\theta \\Rightarrow 4=74+70\\cos\\theta \\Rightarrow \\cos\\theta=-1 \\Rightarrow \\theta=180^\\circ$ ($\\pi$)",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q26",
          "sourceTag": "RU C 14-15",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "পরস্পর α কোণে ক্রিয়াশীল দু'টি বল P ও Q এর লব্ধি P এর সাথে যে কোণ করে -",
          "options": [
            "tan-1 $\\frac{P}{Q}$",
            "$\\sqrt{(P^2+Q^2+2PQ\\cos\\alpha)}$",
            "tan-1 $\\frac{P\\sin\\alpha}{P+Q\\cos\\alpha}$",
            "tan-1 $\\frac{Q\\sin\\alpha}{P+Q\\cos\\alpha}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "Formula: $\\tan\\theta = \\frac{\\text{Q}\\sin\\alpha}{\\text{P}+\\text{Q}\\cos\\alpha}$; $\\vec{\\text{R}}$ যার সাথে কোণ করবে সেটি P এর স্থানে বসবে।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q27",
          "sourceTag": "RU C 14-15",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "3P এবং 2P মানের বলদ্বয়ের লব্ধি R। প্রথম বল দ্বিগুণ করলে লব্ধির পরিমাণও দ্বিগুণ হয়। বলদ্বয়ের অন্তর্গত কোণ হবে-",
          "options": [
            "$110^\\circ$",
            "$120^\\circ$",
            "$150^\\circ$",
            "$135^\\circ$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$4 = \\frac{40+24\\cos\\alpha}{13+12\\cos\\alpha} \\Rightarrow 24\\cos\\alpha=-12 \\Rightarrow \\alpha=\\cos^{-1}(-\\frac{1}{2})=120^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q28",
          "sourceTag": "DU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "নিচের কোনটি সঠিক-",
          "options": [
            "$\\vec{a}\\times\\vec{b}=0$ হলে ভেক্টর দুটি লম্ব হয়",
            "$\\vec{a}\\cdot\\vec{b}=0$ হলে ভেক্টর দুটি সমান্তরাল হয়",
            "$|\\vec{A}+\\vec{B}|=|\\vec{A}-\\vec{B}|$ হলে ভেক্টর দুটি লম্ব হয়",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$\\hat{i} \\times \\hat{j} = \\hat{k}, \\hat{j} \\times \\hat{i} = -\\hat{k}, \\hat{j} \\times \\hat{k} = \\hat{i}, \\hat{k} \\times \\hat{j} = -\\hat{i}, \\hat{k} \\times \\hat{i} = \\hat{j}, \\hat{i} \\times \\hat{k} = -\\hat{j}$ । বিপরীত ক্রমে সবসময় ঋণাত্মক একক ভেক্টর পাওয়া যায়।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q29",
          "sourceTag": "RU H 16-17, CU-A 22-23 (Shift-4)",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "S, T, U বল তিনটি O বিন্দুতে সাম্যাবস্থায় রয়েছে। তাদের মান যথাক্রমে 1, 1 ও √2 হলে T ও U এর অন্তর্ভুক্ত কোণের মান কত?",
          "options": [
            "135",
            "90",
            "150",
            "60"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$1^2=1^2+(\\sqrt{2})^2+2(1)(\\sqrt{2})\\cos\\alpha \\Rightarrow 2\\sqrt{2}\\cos\\alpha=-2 \\Rightarrow \\cos\\alpha=-\\frac{1}{\\sqrt{2}} \\therefore \\alpha=135^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q30",
          "sourceTag": "RU H 12-13",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "দুইটি ভেক্টর রাশির ডট গুণফল 6 এবং ক্রস গুণফলের মান 2√3 হলে ভেক্টর দুটির মধ্যবর্তী কোণ হবে—",
          "options": [
            "45°",
            "60°",
            "90°",
            "30°"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$\\tan\\theta = \\frac{2\\sqrt{3}}{6} = \\frac{1}{\\sqrt{3}} \\Rightarrow \\theta = 30^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q31",
          "sourceTag": "JU A 12-13 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "সমমানের দুটি ভেক্টর $\\vec{A}$ ও $\\vec{B}$, O বিন্দুতে ক্রিয়াশীল। এদের লব্ধি $\\vec{R}$ এর মান যেকোনো একটি ভেক্টরের মানের সমান। $\\vec{A}$ ও $\\vec{B}$ এর মধ্যবর্তী কোণ কত?",
          "options": [
            "0°",
            "90°",
            "120°",
            "180°"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$x^2=x^2+x^2+2x^2\\cos\\alpha \\Rightarrow \\cos\\alpha=-\\frac{1}{2} \\therefore \\alpha=120^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q32",
          "sourceTag": "RU H 10-11",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        },
        {
          "typeId": 10204,
          "prompt": "5N, 7N এবং 8N বলত্রয় একটি বস্তুর উপর ক্রিয়া করে ভারসাম্য সৃষ্টি করলে 8N এবং 5N বলদ্বয়ের মধ্যবর্তী কোণ–",
          "options": [
            "30°",
            "60°",
            "90°",
            "120°"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কোণ ও দিক নির্ণয়",
            "whyThisValue": "$7^2=8^2+5^2+2\\cdot 8\\cdot 5\\cos\\alpha \\Rightarrow 80\\cos\\alpha=49-64-25 \\Rightarrow \\cos\\alpha=-\\frac{40}{80} \\Rightarrow \\alpha=120^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t4:q33",
          "sourceTag": "RU F 12-13",
          "formulaIndex": 0,
          "formulaLabel": "কোণ ও দিক নির্ণয়"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "ch02-vector:t5",
      "title": "ডট / ক্রস গুণন",
      "questions": [
        {
          "typeId": 10205,
          "prompt": "একটি ভেক্টর $\\vec{r} = 5\\hat{i} + 2\\hat{j} + 3\\hat{k}$ এবং এর একক ভেক্টর $\\hat{r}$ এর স্কেলার গুণফল হবে-",
          "options": [
            "$\\sqrt{10}$",
            "$\\frac{1}{\\sqrt{10}}$",
            "$\\sqrt{38}$",
            "$\\frac{1}{\\sqrt{38}}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "দেওয়া আছে ভেক্টরটি হলো $\\vec{r} = 5\\hat{i} + 2\\hat{j} + 3\\hat{k}$ । আমরা জানি, একটি ভেক্টর $\\vec{A}$ এবং তার একক ভেক্টর $\\hat{A}$ এর স্কেলার গুণফল হবে ভেক্টরটির মান অর্থাৎ $|\\vec{A}|$ । প্রথমে, প্রদত্ত ভেক্টরটির মান নির্ণয় করি: $|\\vec{r}| = \\sqrt{(5)^2 + (2)^2 + (3)^2} = \\sqrt{25 + 4 + 9} = \\sqrt{38}$ । অতএব, $\\vec{r} \\cdot \\hat{r} = |\\vec{r}| \\cdot |\\hat{r}| \\cos(0^\\circ) = |\\vec{r}| \\cdot 1 \\cdot 1 = |\\vec{r}| = \\sqrt{38}$ । সুতরাং, স্কেলার গুণফল হবে $\\sqrt{38}$ ।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q1",
          "sourceTag": "JnU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "যদি $\\mathrm{\\overrightarrow{A } = 6 \\hat{i} - 3 \\hat{j} + 2\\hat{k}}$ এবং $\\mathrm{ \\overrightarrow{B} = 2 \\hat{i} + 2\\hat{j} + \\hat{k}}$ হয়, $\\mathrm{\\overrightarrow{A} \\cdot \\overrightarrow{B}}$ নির্ণয় কর।",
          "options": [
            "0",
            "4",
            "8",
            "-4"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\begin{aligned} \\vec{A} \\cdot \\vec{B} & =(6 \\hat{i}-3 \\hat{j}+2 \\hat{k}) \\cdot(2 \\hat{i}+2 \\hat{j}+\\hat{k}) \\ & =12-6+2 \\ & =8\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q2",
          "sourceTag": "FET 23-24",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{A} = \\hat{i}-3\\hat{j} + 5\\hat{k}$ এবং $\\vec{B} = m\\hat{i} + 6\\hat{j} - 10\\hat{k}$ । $m$ এর মান কত হলে ভেক্টরদ্বয় পরস্পর সমান্তরাল হবে?",
          "options": [
            "2",
            "-2",
            "-3",
            "1"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "দুটি ভেক্টর সমান্তরাল হবে যদি $\\frac{1}{m} = \\frac{-3}{6} = \\frac{5}{-10}$ হয়। প্রথম দুটি অনুপাত থেকে $\\frac{1}{m} = -\\frac{1}{2} \\Rightarrow m = -2$ । বিকল্প পদ্ধতিতে $\\vec{A} \\times \\vec{B} = \\hat{i}(30-30) - \\hat{j}(-10-5m) + \\hat{k}(6+3m) = 0 \\Rightarrow m = -2$ ।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q3",
          "sourceTag": "CU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "যদি $\\overrightarrow{\\mathrm{C}}=\\overrightarrow{\\mathrm{A}} \\times \\vec{B}$ এবং $\\overrightarrow{\\mathrm{D}}=\\vec{B} \\times \\overrightarrow{\\mathrm{A}}$ হয়, তবে $\\overrightarrow{\\mathrm{C}} . \\overrightarrow{\\mathrm{D}}$ কত?",
          "options": [
            "CD",
            "$-|\\overline{c}|^2$",
            "0",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{B} \\times \\vec{A} = -(\\vec{A} \\times \\vec{B})$, সুতরাং $\\vec{D} = -\\vec{C}$ । যেহেতু $\\vec{C} \\cdot \\vec{C} = |\\vec{C}|^2$, তাই $\\vec{C} \\cdot \\vec{D} = -|\\vec{C}|^2$ ।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q4",
          "sourceTag": "KhU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\hat{\\mathbf{i}} \\times(\\hat{\\mathbf{i}} \\times \\hat{\\mathbf{j}})=$ কত?",
          "options": [
            "0",
            "$\\hat{j}$",
            "$- \\hat{j}$",
            "$\\hat{k}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\hat{\\mathbf{i}} \\times \\hat{\\mathbf{j}} = \\hat{\\mathbf{k}}$, এবং $\\hat{\\mathbf{i}} \\times \\hat{\\mathbf{k}} = -\\hat{\\mathbf{j}}$ ।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q5",
          "sourceTag": "Jnu A 24-25(Shift-1)",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "দুইটি ভেক্টরের স্কেলার গুণফল 20 ও ভেক্টর গুণফল 6√2। ভেক্টরদ্বয়ের মধ্যবর্তী কোণের মান কত?",
          "options": [
            "23°",
            "90°",
            "60°",
            "120°"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\tan\\theta = \\frac{|\\vec A\\times\\vec B|}{\\vec A\\cdot\\vec B} = \\frac{6\\sqrt{2}}{20} = \\frac{3\\sqrt{2}}{10} \\approx 0.4243 \\Rightarrow \\theta \\approx \\tan^{-1}(0.4243) \\approx 22.99^\\circ \\approx 23^\\circ$ ।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q6",
          "sourceTag": "CU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "m এর মান কত হলে ভেক্টর $\\vec{A}=m \\hat{\\imath}-2 \\hat{\\jmath}+\\hat{k}, \\vec{B}=\\hat{\\imath}-3 \\hat{\\jmath}+5 \\hat{k}$ এবং $\\vec{C}=2 \\hat{\\imath}+\\hat{\\jmath}-4 \\hat{k}$ একটি সমকোণী ত্রিভুজ তৈরি করবে?",
          "options": [
            "2",
            "3",
            "4",
            "5"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$|\\vec{A}|^2 = m^2 + 5$, $|\\vec{B}|^2 = 35$, $|\\vec{C}|^2 = 21$ । কেস ১: $m^2+5+35=21 \\Rightarrow m^2=-19$ (অসম্ভব)। কেস ২: $35+21=m^2+5 \\Rightarrow m=\\pm\\sqrt{51}$ । কেস ৩: $m^2+5+21=35 \\Rightarrow m^2=9 \\Rightarrow m=\\pm 3$ ।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q7",
          "sourceTag": "GST A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "স্কেলার গুণনের উদাহরণ কোনটি?",
          "options": [
            "কাজ",
            "বল",
            "টর্ক",
            "কৌণিক ভরবেগ"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\mathrm{W}=\\overrightarrow{\\mathrm{F}} \\cdot \\overrightarrow{\\mathrm{s}}=\\mathrm{F} \\mathrm{s} \\cos \\theta$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q8",
          "sourceTag": "KhU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\overrightarrow{\\mathrm{A}}=3 \\hat{\\mathbf{i}}+\\hat{\\mathbf{j}}+2 \\hat{\\mathbf{k}}$ এবং $\\overrightarrow{\\mathrm{B}}=2 \\hat{\\mathbf{i}}-2 \\hat{\\mathbf{j}}+4 \\hat{\\mathbf{k}}$ । উভয় ভেক্টরের উপর অভিলম্ব ভেক্টর হলো-",
          "options": [
            "$-8 \\hat{\\mathbf{i}}-8 \\hat{\\mathbf{j}}+8 \\hat{\\mathrm{k}}$",
            "$8 \\hat{\\mathrm{i}}-8 \\hat{\\mathrm{j}}-8 \\hat{\\mathrm{k}}$",
            "$8 \\hat{\\mathrm{i}}-8 \\hat{\\mathrm{j}}+8 \\hat{\\mathrm{k}}$",
            "$8 \\hat{\\mathrm{i}}+8 \\hat{\\mathrm{j}}+8 \\hat{\\mathrm{k}}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A} \\times \\vec{B} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 3 & 1 & 2 \\\\ 2 & -2 & 4 \\end{vmatrix} = \\hat{i}(4+4)-\\hat{j}(12-4)+\\hat{k}(-6-2) = 8\\hat{i}-8\\hat{j}-8\\hat{k}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q9",
          "sourceTag": "GST A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "m এর মান কত হলে $\\vec{A} = 2\\hat{i} + m\\hat{j} - 5\\hat{k}$ এবং $\\vec{B} = 3\\hat{i} + 3\\hat{j} - 3\\hat{k}$ পরস্পরের উপর লম্ব হবে?",
          "options": [
            "3",
            "-7",
            "5",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A} \\cdot \\vec{B} = 0 \\Rightarrow 6+3m+15=0 \\therefore m = -\\frac{21}{3} = -7$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q10",
          "sourceTag": "JnU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{P}=a\\hat{i}-2\\hat{j}+\\hat{k}$ এবং $\\vec{Q}=2a\\hat{i}-a\\hat{j}-4\\hat{k}$ পরস্পর লম্ব হলে, $a$ -এর মান কত?",
          "options": [
            "$1,\\ 2$",
            "$-1,\\ 2$",
            "$1,\\ -2$",
            "$-1,\\ -2$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{P}\\cdot\\vec{Q}=0\\Rightarrow 2a^2+2a-4=0\\Rightarrow (a+2)(a-1)=0\\quad\\therefore a=1,\\ -2$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q11",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{P}=2\\hat{i}+2\\hat{j}-\\hat{k}$ এবং $\\vec{Q}=6\\hat{i}+3\\hat{j}-3\\hat{k}$ ভেক্টরদ্বয়ের উভয়ের ওপর লম্ব দিকে একটি একক ভেক্টর কোনটি হবে?",
          "options": [
            "$-\\hat{i}-2\\hat{k}$",
            "$-3\\hat{i}-6\\hat{k}$",
            "$\\frac{-3(\\hat{i}+2\\hat{k})}{\\sqrt{45}}$",
            "$\\frac{-3(\\hat{i}-2\\hat{k})}{\\sqrt{45}}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{P}\\times\\vec{Q}=\\begin{vmatrix}\\hat{i}&\\hat{j}&\\hat{k}\\\\ 2&2&-1\\\\ 6&3&-3\\end{vmatrix}=-3\\hat{i}-6\\hat{k}=-3(\\hat{i}+2\\hat{k})$, $|\\vec{P}\\times\\vec{Q}|=\\sqrt{3^2+6^2}=\\sqrt{45}$, $\\therefore \\hat{\\eta}=\\frac{-3(\\hat{i}+2\\hat{k})}{\\sqrt{45}}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q12",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "দুইটি সমান্তরাল ভেক্টর $\\vec{A} = 3\\hat{i} - 2\\hat{j} + 4\\hat{k}$ এবং $\\vec{B} = 12\\hat{i} - m\\hat{j} + 16\\hat{k}$ হলে, m = ?",
          "options": [
            "4",
            "-4",
            "8",
            "-8"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\frac{3}{12} = \\frac{-2}{-m} \\Rightarrow m = 8$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q13",
          "sourceTag": "JU A 24-25 [Set: 4]",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "m এর মান কত হলে $\\vec{P}=4 \\hat{i}+m \\hat{j}$ এবং $Q=8 \\hat{i}-4 \\hat{j}+9 \\hat{k}$ পরস্পর লম্ব হবে?",
          "options": [
            "32",
            "8",
            "2",
            "4"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "দুটি ভেক্টর পরস্পর লম্ব হওয়ার শর্ত $\\overrightarrow{\\mathrm{A}} \\cdot \\overrightarrow{\\mathrm{B}}=0 \\Rightarrow (32-4m)=0 \\Rightarrow 4m=32 \\Rightarrow m=8$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q14",
          "sourceTag": "CU A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{A}$ ও $\\vec{B}$ দুটি ভেক্টর রাশি হলে কোনটি সঠিক?",
          "options": [
            "$\\vec{A} \\times \\vec{B} = \\vec{B} \\times \\vec{A}$",
            "$\\vec{A} \\times \\vec{B} = -\\vec{B} \\times \\vec{A}$",
            "কোনোটিই নয়",
            "ক ও খ উভয়ই"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\overrightarrow{\\mathrm{A}} \\times \\overrightarrow{\\mathrm{B}}=\\mathrm{AB} \\sin \\theta$ এবং $\\overrightarrow{\\mathrm{B}} \\times \\overrightarrow{\\mathrm{A}}=\\mathrm{AB} \\sin (360^\\circ-\\theta)=-\\mathrm{AB}\\sin\\theta=-(\\overrightarrow{\\mathrm{A}}\\times\\overrightarrow{\\mathrm{B}})$ ।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q15",
          "sourceTag": "JnU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "দুইটি ভেক্টর রাশির ডট গুণফল 6 এবং ক্রস গুণফলের মান $2\\sqrt{3}$ হলে, ভেক্টরদ্বয়ের মধ্যবর্তী কোণ কত?",
          "options": [
            "45°",
            "60°",
            "90°",
            "30°"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\tan\\theta = \\frac{|\\vec{A} \\times \\vec{B}|}{\\vec{A}\\cdot\\vec{B}} = \\frac{2\\sqrt{3}}{6} \\Rightarrow \\theta = 30^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q16",
          "sourceTag": "JU A 24-25 [Set : 6]",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{A} = 2\\hat{i} + \\hat{j} - \\hat{k}$ এবং $\\vec{B} = 3\\hat{j} - 5\\hat{k}$ ভেক্টরদ্বয়ের স্কেলার গুণফল কত?",
          "options": [
            "7",
            "3",
            "5",
            "8"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A} \\cdot \\vec{B} = (2 \\times 0) + (1 \\times 3) + (-1 \\times -5) = 3 + 5 = 8$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q17",
          "sourceTag": "JU A 24-25 SET-7",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\underline{A}$ এবং $\\underline{B}$ ভেক্টরদ্বয় কখন $\\underline{A} \\cdot \\underline{B}=-A B$ হবে?",
          "options": [
            "ভেক্টরদ্বয় সমান্তরাল এবং একই দিকে",
            "ভেক্টরদ্বয় সমান্তরাল কিন্তু বিপরীতমুখী",
            "ভেক্টরদ্বয় পরস্পর লম্ব",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\overline{\\mathrm{A}} \\cdot \\overline{\\mathrm{B}} =-\\mathrm{AB} \\Rightarrow \\mathrm{AB} \\cos \\theta=-\\mathrm{AB} \\Rightarrow \\cos \\theta=-1 \\therefore \\theta=180^{\\circ}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q18",
          "sourceTag": "CU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "যদি $\\overrightarrow{\\mathrm{P}}=2 \\hat{\\mathrm{i}}+\\hat{\\mathrm{j}}-3 \\hat{\\mathrm{k}}$ এবং $\\overrightarrow{\\mathrm{Q}}=4 \\hat{\\mathrm{j}}-\\hat{\\mathrm{k}}$ হয়, তবে তাদের স্কেলার গুণন কি হয়?",
          "options": [
            "7",
            "3",
            "9",
            "11"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{P} \\cdot \\vec{Q}=(2 \\hat{i}+\\hat{j}-3 \\hat{k}) \\cdot(4 \\hat{j}-\\hat{k})=4+3=7$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q19",
          "sourceTag": "CU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "a এর মান কত হলে $Ā=2î+2ĵ-k̂$ এবং $B̄=aî+ĵ$ ভেক্টরদ্বয় পরস্পর লম্ব হবে?",
          "options": [
            "-1",
            "7/4",
            "0",
            "2"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\overline{A} \\cdot \\overline{B} = 0 \\Rightarrow (2a+2-0) = 0 \\Rightarrow 2a = -2 \\therefore a = -1$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q20",
          "sourceTag": "DU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "দুটি ভেক্টর পরস্পর লম্ব হওয়ার শর্ত কি?",
          "options": [
            "তাদের ডট গুণন শূন্য হয়",
            "তাদের ক্রস গুণন শূন্য হয়",
            "তাদের ডট গুণন এক হয়",
            "তাদের ক্রস গুণন এক হয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\overline{\\mathrm{A}} \\cdot \\overline{\\mathrm{B}}=0$ হলে, $\\mathrm{AB} \\cos \\theta=0 \\Rightarrow \\cos \\theta=0 \\Rightarrow \\theta=90^{\\circ}$ সুতরাং ডট গুণফল শূন্য হলে ভেক্টরদ্বয় পরস্পর লম্ব।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q21",
          "sourceTag": "CU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "দুইটি ভেক্টর $\\vec{A}$ ও $\\vec{B}$ এর মান যথাক্রমে 5 ও 6 একক এবং কোন বিন্দুতে 60° কোণে ক্রিয়াশীল। $|\\vec{A} \\times \\vec{B}|$ এর মান কত?",
          "options": [
            "$15\\sqrt{2}$",
            "$10\\sqrt{3}$",
            "$15\\sqrt{3}$",
            "$10\\sqrt{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$|\\vec{A} \\times \\vec{B}| = A\\cdot B\\sin\\theta = 5 \\times 6 \\times \\sin 60^\\circ = 30 \\times \\frac{\\sqrt{3}}{2} = 15\\sqrt{3}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q22",
          "sourceTag": "JU A 24-25 SET-10",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{A}, \\vec{B}$ ও $\\vec{C}$ ভেক্টরের মান যথাক্রমে 12, 5 ও 13 এবং $\\vec{A} + \\vec{B} = \\vec{C}$ । $\\vec{A}$ ও $\\vec{B}$ ভেক্টরদ্বয়ের মধ্যবর্তী কোণ কত?",
          "options": [
            "45°",
            "120°",
            "90°",
            "180°"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$|\\vec{C}|^2 = |\\vec{A}|^2 + |\\vec{B}|^2 + 2|\\vec{A}||\\vec{B}|\\cos\\alpha \\Rightarrow 13^2 = 12^2 + 5^2 + 2(12)(5)\\cos\\alpha \\Rightarrow 169 = 169 + 120\\cos\\alpha \\Rightarrow \\cos\\alpha = 0 \\Rightarrow \\alpha = 90^\\circ$ ।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q23",
          "sourceTag": "JU A 2024-25 Set 13",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "দুইটি ভেক্টর $\\vec{A}=3 \\hat{i}-3 \\hat{j}$ এবং $\\vec{B}=5 \\hat{i}+5 \\hat{k}$ এর মধ্যবর্তী কোণ কত?",
          "options": [
            "60°",
            "30°",
            "45°",
            "90°"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A}\\cdot\\vec{B}=15$, $|\\vec{A}|=\\sqrt{18}$, $|\\vec{B}|=\\sqrt{50}$, $\\cos\\theta = \\frac{15}{\\sqrt{18}\\sqrt{50}} = \\frac{15}{30} = \\frac{1}{2} \\Rightarrow \\theta = 60^\\circ$ ।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q24",
          "sourceTag": "DU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "দুইটি ভেক্টর $\\overrightarrow{F_{1}}=2 \\hat{i}+4 \\hat{j}-5 \\hat{k}$ এবং $\\overrightarrow{F_{2}}=\\hat{i}+2 \\hat{j}+3 \\hat{k}$ , এর লব্ধি ভেক্টর এর সমান্তরাল একক ভেক্টর কোনটি?",
          "options": [
            "$\\frac{2}{7} \\hat{\\mathrm{i}}+\\frac{4}{7} \\hat{\\mathrm{j}}+\\frac{5}{7} \\hat{\\mathrm{k}}$",
            "$\\frac{1}{7} \\hat{\\mathrm{i}}+\\frac{2}{7} \\hat{\\mathrm{j}}+\\frac{3}{7} \\hat{\\mathrm{k}}$",
            "$\\frac{3}{7} \\hat{\\mathrm{i}}+\\frac{6}{7} \\hat{\\mathrm{j}}-\\frac{2}{7} \\hat{\\mathrm{k}}$",
            "$\\frac{3}{5} \\hat{\\mathrm{i}}+\\frac{6}{5} \\hat{\\mathrm{j}}+\\frac{2}{5} \\hat{\\mathrm{k}}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\mathbf{F}{\\mathbf{R}}=\\mathbf{F}{\\mathbf{1}}+\\mathbf{F}{\\mathbf{2}} = 3\\hat{i}+6\\hat{j}-2\\hat{k}$, $|\\mathbf{F}{\\mathbf{R}}|=\\sqrt{3^2+6^2+(-2)^2}=\\sqrt{49}=7$, $\\hat{\\mathbf{F}_{\\mathbf{R}}}=\\frac{3}{7}\\hat{i}+\\frac{6}{7}\\hat{j}-\\frac{2}{7}\\hat{k}$ ।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q25",
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "যদি $\\vec{A}=2 \\hat{i}+\\alpha \\hat{j}+\\hat{k}$ এবং $\\vec{B}=2 \\hat{i}+\\hat{j}+2 \\hat{k}$ পরস্পর লম্ব হয়, তবে $\\alpha$ -এর মান কত?",
          "options": [
            "-4",
            "6",
            "-6",
            "-2"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$A\\cdot B=0 \\Rightarrow 4+\\alpha+2=0 \\Rightarrow \\alpha=-6$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q26",
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\overline{i} \\times \\overline{k} = ?$",
          "options": [
            "$- \\overline{k}$",
            "$\\overline{i}$",
            "$\\overline{j}$",
            "$- \\overline{j}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\hat{k} \\times \\hat{i}=\\hat{j}$ এবং $\\hat{i} \\times \\hat{k}=-\\hat{j}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q27",
          "sourceTag": "BUP FST 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "a এর মান কত হলে $a \\hat{i} + 2 \\hat{j} + \\hat{k} ও 2 a \\hat{i} + a \\hat{j} - 4 \\hat{k}$ পরস্পর লম্ব হবে?",
          "options": [
            "(3,2)",
            "(1,-2)",
            "(2,1)",
            "(-2,-1)"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$(a\\hat{i}+2\\hat{j}+\\hat{k})\\cdot(2a\\hat{i}+a\\hat{j}-4\\hat{k})=0 \\Rightarrow 2a^2+2a-4=0 \\Rightarrow a^2+a-2=0 \\therefore a=1,-2$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q28",
          "sourceTag": "BUP FST 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "তিনটি ভেক্টর $\\vec{a}, \\vec{b}$ ও $\\vec{c}$ , যাদের মান যথাক্রমে 4, 3 এবং 5 যোগ করলে শূন্য হয় অর্থাৎ $\\vec{a} + \\vec{b} + \\vec{c} = 0$ । তাহলে $|\\vec{c} \\times (\\vec{a} \\times \\vec{b})|$ এর মান হলো-",
          "options": [
            "12",
            "60",
            "25",
            "15"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$a=4, b=3, c=5$ এবং $4^2+3^2=5^2$, তাই $\\vec{a}\\perp\\vec{b}$ । $|\\vec{a}\\times\\vec{b}|=4\\times 3\\sin 90^\\circ=12$ । যেহেতু $\\vec{a}+\\vec{b}+\\vec{c}=0$, এরা সমতলীয়; তাই $\\vec{c}$ এবং $(\\vec{a}\\times\\vec{b})$ পরস্পর লম্ব ($90^\\circ$) । সুতরাং $|\\vec{c}\\times(\\vec{a}\\times\\vec{b})|=5\\times 12\\times\\sin 90^\\circ=60$ ।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q29",
          "sourceTag": "DU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "কোন ভেক্টরটি $A = 4 \\hat{i} + 3 \\hat{j}$ এর উপর লম্ব?",
          "options": [
            "$3 \\hat{i} + 4 \\hat{j}$",
            "$6 \\hat{i}$",
            "$7 \\hat{k}$",
            "$4 \\hat{i} - 3 \\hat{j}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$(4\\hat{i}+3\\hat{j})\\cdot(7\\hat{k})=0$, তাই $7\\hat{k}$ ভেক্টরটি $\\vec{A}$ এর উপর লম্ব।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q30",
          "sourceTag": "CU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{A}=2 \\hat{i}+2 \\hat{j}-2 \\hat{k}$ এবং $\\vec{B}=m \\hat{i}+3 \\hat{j}+4 \\hat{k}$ ভেক্টরদ্বয় পরস্পরের উপর লম্ব হলে $\\mathbf{m}$ এর মান...........।",
          "options": [
            "1",
            "2",
            "-1",
            "0"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A} \\cdot \\vec{B}=0 \\therefore 2m+6-8=0 \\Rightarrow m=1$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q31",
          "sourceTag": "CU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "ভেক্টর $\\vec{u}=2\\hat{i}+\\hat{j}-3\\hat{k}$ ও $\\vec{v}=3\\hat{i}-2\\hat{j}-\\hat{k}$ এর অন্তর্ভুক্ত কোণ-",
          "options": [
            "$60^{\\circ}$",
            "$45^{\\circ}$",
            "$30^{\\circ}$",
            "$120^{\\circ}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{u}\\cdot\\vec{v}=6-2+3=7$ ; $|\\vec{u}|=|\\vec{v}|=\\sqrt{14}$, $\\cos\\theta=\\frac{7}{14}=\\frac{1}{2}\\Rightarrow\\theta=60^{\\circ}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q32",
          "sourceTag": "DU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "'p' এর মান কত হলে $2 \\hat{i}+p \\hat{j}+\\hat{k}$ & $4 \\hat{i}-2 \\hat{j}-2 \\hat{k}$ ভেক্টরদ্বয় পরস্পর লম্ব হবে?",
          "options": [
            "3",
            "2",
            "-3",
            "1"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$(2\\hat{i}+p\\hat{j}+\\hat{k})\\cdot(4\\hat{i}-2\\hat{j}-2\\hat{k})=0 \\Rightarrow 8-2p-2=0 \\Rightarrow p=3$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q33",
          "sourceTag": "CU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "a এর মান কত হলে $a \\hat{i} - 2 \\hat{j} + \\hat{k}$ ও $2 a \\hat{i} - a \\hat{j} - 4 \\hat{k}$ ভেক্টর দুটি পরস্পর লম্ব হবে ?",
          "options": [
            "2,1",
            "-2,-1",
            "-2,1",
            "2,-1"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$(a\\hat{i}-2\\hat{j}+\\hat{k})\\cdot(2a\\hat{i}-a\\hat{j}-4\\hat{k})=0 \\Rightarrow 2a^2+2a-4=0 \\Rightarrow (a+2)(a-1)=0 \\therefore a=-2,1$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q34",
          "sourceTag": "CU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "কোন ভেক্টরটি x-অক্ষের সাথে সমান্তরাল?",
          "options": [
            "$\\left ( \\hat{i} \\times \\hat{j} \\right ) \\times \\hat{i}$",
            "$\\left ( \\hat{i} \\times \\hat{j} \\right ) \\times \\hat{k}$",
            "$\\left ( \\hat{i} \\times \\hat{j} \\right ) \\times \\hat{j}$",
            "$\\left ( \\hat{k} \\times \\hat{j} \\right ) \\times \\hat{k}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$(\\hat{i}\\times\\hat{j})\\times\\hat{j} = \\hat{k}\\times\\hat{j} = -\\hat{i}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q35",
          "sourceTag": "RU C 20-21 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "যদি $\\vec{A}=2\\hat{i}+a\\hat{j}+\\hat{k}$ এবং $\\vec{B}=2\\hat{i}+\\hat{j}-2\\hat{k}$ পরস্পর লম্ব হয়, তবে $a$ এর মান হবে-",
          "options": [
            "-4",
            "-6",
            "6",
            "-2"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A}\\cdot\\vec{B}=(2\\times2)+(a\\times1)+(1\\times(-2))=a+2=0\\Rightarrow a=-2$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q36",
          "sourceTag": "DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{A} = \\hat{i} - \\hat{j} + \\hat{k} ও \\vec{B} = - \\hat{i} + \\hat{j} + 2 \\hat{k}$ ভেক্টর দুইটির অন্তর্গত কোণ-",
          "options": [
            "30°",
            "45°",
            "60°",
            "90°"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\theta = \\cos^{-1} \\frac{-1-1+2}{\\sqrt{3}\\sqrt{6}} = \\cos^{-1} 0 = 90^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q37",
          "sourceTag": "CU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "দুটি সমান্তরাল ভেক্টর $\\vec{A}=3 \\hat{\\imath}-2 \\hat{\\jmath}+4 k$ এবং $\\vec{B}=12 \\hat{\\imath}+m \\tilde{\\jmath}+16 \\hat{k}$ হলে $\\mathbf{m}=$ ?",
          "options": [
            "4",
            "-4",
            "8",
            "-8"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A} \\times \\vec{B} = 0$, সমান্তরাল হলে $\\frac{3}{12} = \\frac{-2}{m} = \\frac{4}{16} \\Rightarrow \\frac{1}{4} = \\frac{-2}{m} \\Rightarrow m = -8$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q38",
          "sourceTag": "RU C 19-20 (Group-1)",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "যদি $\\vec{A} \\times \\vec{B} = \\vec{B} \\times \\vec{A}$ হয় তবে এদের মধ্যবর্তী কোণ?",
          "options": [
            "$\\pi$",
            "$\\frac{\\pi}{2}$",
            "$\\frac{\\pi}{3}$",
            "$\\frac{\\pi}{4}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$A\\times B = B\\times A \\Rightarrow A\\times B - (-A\\times B) = 0 \\Rightarrow 2(A\\times B) = 0 \\Rightarrow AB\\sin\\theta = 0 \\Rightarrow \\sin\\theta = 0 \\Rightarrow \\theta = 0^\\circ \\text{ অথবা } 180^\\circ (\\pi)$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q39",
          "sourceTag": "JU A 22-23 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\hat{j} \\cdot(2 \\hat{i}-3 \\hat{j}+2 \\hat{k})$ এর মান কত?",
          "options": [
            "-2",
            "3",
            "1",
            "-3"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\hat{j} \\cdot(2 \\hat{i}-3 \\hat{j}+2 \\hat{k})=-3$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q40",
          "sourceTag": "CU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\underline{A} = a \\hat{i} + 2 \\hat{j} + 3 \\hat{k} ও \\underline{B} = 2 \\hat{i} - 4 \\hat{j} + b \\hat{k}$ ভেক্টর দুটি সমান্তরাল হলে a ও b এর মান যথাক্রমে -",
          "options": [
            "-3,-7",
            "1,1",
            "3,7",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\frac{a}{2} = \\frac{2}{-4} = \\frac{3}{b} \\implies a = -1, b = -6$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q41",
          "sourceTag": "CU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{a}=\\hat{i}+2\\hat{j}-3\\hat{k}$ এবং $\\vec{b}=3\\hat{i}-\\hat{j}+2\\hat{k}$ হলে, নিচের কোনটি সত্য?",
          "options": [
            "$\\vec{a}\\cdot\\vec{b}=0$",
            "$(\\vec{a}+\\vec{b})\\cdot(\\vec{a}-\\vec{b})=0$",
            "উভয় সত্য",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{a}+\\vec{b}=4\\hat{i}+\\hat{j}-\\hat{k}$ ; $\\vec{a}-\\vec{b}=-2\\hat{i}+3\\hat{j}-5\\hat{k}$ $\\therefore (\\vec{a}+\\vec{b})\\cdot(\\vec{a}-\\vec{b})=-8+3+5=0$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q42",
          "sourceTag": "DU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$m$ এর মান কত হলে $5 \\hat{i}+2 \\hat{j}-3 \\hat{k}$ এবং $15 \\hat{i}+m \\hat{j}-9 \\hat{k}$ ভেক্টরদ্বয় পরস্পর সমান্তরাল হবে ?",
          "options": [
            "10",
            "4",
            "8",
            "6"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\frac{a_{x}}{b_{x}}=\\frac{a_{y}}{b_{y}}=\\frac{a_{z}}{b_{z}} \\Rightarrow \\frac{5}{15}=\\frac{2}{a}=\\frac{-3}{-9} \\Rightarrow a=6$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q43",
          "sourceTag": "CU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{A} = 2 \\hat{i} - \\hat{j} + 3 \\hat{k}$ এবং $\\vec{B} = \\hat{i} + 2 \\hat{j} - 4 \\hat{k}$ $\\vec{A}$ ও $\\vec{B}$ যে সমতলে অবস্থিত তার লম্ব দিকে একক ভেক্টর কত?",
          "options": [
            "$- \\frac{2}{5 \\sqrt 6} \\hat{i} + \\frac{11}{5 \\sqrt 6} \\hat{j} + \\frac{1}{\\sqrt 6} \\hat{k}$",
            "$- \\frac{2}{5 \\sqrt 6} \\hat{i} - \\frac{11}{5 \\sqrt 6} \\hat{j} + \\frac{1}{\\sqrt 6} \\hat{k}$",
            "$\\frac{2}{5 \\sqrt 6} \\hat{i} + \\frac{11}{5 \\sqrt 6} \\hat{j} + \\frac{1}{\\sqrt 6} \\hat{k}$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A}\\times\\vec{B} = -2\\hat{i}+11\\hat{j}+5\\hat{k}$, $|\\vec{A}\\times\\vec{B}|=\\sqrt{(-2)^2+11^2+5^2}=\\sqrt{150}=5\\sqrt{6}$, $\\hat{n}=\\frac{-2\\hat{i}+11\\hat{j}+5\\hat{k}}{5\\sqrt{6}} = -\\frac{2}{5\\sqrt{6}}\\hat{i}+\\frac{11}{5\\sqrt{6}}\\hat{j}+\\frac{1}{\\sqrt{6}}\\hat{k}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q44",
          "sourceTag": "JU A 21-22 SET M",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "কোনটি সত্য নয়?",
          "options": [
            "$\\hat{i}\\cdot\\hat{i}=1$",
            "$\\hat{i}\\cdot\\hat{j}=1$",
            "$\\hat{k}\\times\\hat{i}=\\hat{j}$",
            "$\\hat{j}\\times\\hat{i}=-\\hat{k}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{i}\\cdot\\vec{i} = |i|\\cdot|i|\\cos 0 = 1$, তবে $\\hat{i}\\cdot\\hat{j} = |i||j|\\cos 90^\\circ = 0$ ।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q45",
          "sourceTag": "JU A 21-22 SET M",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{A}=\\hat{i}-\\hat{j}+\\hat{k}, \\vec{B}=-\\hat{i}+\\hat{j}+2 \\hat{k}$ ভেক্টর দুটির অন্তর্ভূক্ত কোণ কত?",
          "options": [
            "45°",
            "60°",
            "0°",
            "90°"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\theta=\\cos^{-1}\\frac{(\\hat{i}-\\hat{j}+\\hat{k})\\cdot(-\\hat{i}+\\hat{j}+2\\hat{k})}{\\sqrt{1^2+(-1)^2+1^2}\\sqrt{(-1)^2+1^2+2^2}} = \\cos^{-1}\\frac{-1-1+2}{\\sqrt{3}\\sqrt{6}} = \\cos^{-1}0 = 90^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q46",
          "sourceTag": "CU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "m এর মান কত হলে $\\vec{A}=3 \\hat{i}+2 \\hat{j}+6 \\hat{k}, \\vec{B}=m \\hat{i}+3 \\hat{j}-7 \\hat{k}$ ভেক্টর দুটি পরস্পর লম্ব হবে?",
          "options": [
            "18",
            "12",
            "20",
            "24"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A} \\cdot \\vec{B}=0 \\Rightarrow 3m+6-42=0 \\Rightarrow 3m=36 \\Rightarrow m=12$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q47",
          "sourceTag": "JU A 20-21 SET A",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\hat{k} \\cdot(\\hat{i}+\\hat{j})$ এর মান কত?",
          "options": [
            "2",
            "4",
            "0",
            "6"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\hat{k} \\cdot(\\hat{i}+\\hat{j})=\\hat{k} \\cdot \\hat{i}+\\hat{k} \\cdot \\hat{j}=0$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q48",
          "sourceTag": "CU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$2 \\hat{i}+2 \\hat{j}$ ভেক্টরটি x-অক্ষের সাথে কত ডিগ্রি কোণ তৈরি করে?",
          "options": [
            "30°",
            "45°",
            "90°",
            "180°"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\theta=\\cos^{-1}\\left(\\frac{2}{\\sqrt{2^2+2^2}}\\right)=\\cos^{-1}\\left(\\frac{1}{\\sqrt{2}}\\right)=45^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q49",
          "sourceTag": "JU A 20-21 SET A",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "যদি $\\vec{F} = 8 \\hat{i} + 2 \\hat{j}$ এবং $\\vec{r} = 6 \\hat{i} + 8 \\hat{k}$ হয়,তবে $\\vec{F} . \\vec{r}$ কত হবে?",
          "options": [
            "48",
            "16",
            "32",
            "64"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{F}\\cdot\\vec{r} = 8\\times 6 + 2\\times 0 + 0\\times 8 = 48$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q50",
          "sourceTag": "RU C 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$2 \\hat{i}$ এবং $3 \\hat{j}$ ভেক্টর দুইটির মধ্যবর্তী কোণ কত?",
          "options": [
            "45°",
            "180°",
            "90°",
            "360°"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\hat{i}, \\hat{j}, \\hat{k}$ ভেক্টরত্রয় প্রত্যেকে প্রত্যেকের উপর লম্ব। $\\therefore 2\\hat{i}$ এবং $3\\hat{j}$ এর মধ্যবর্তী কোণ $=90^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q51",
          "sourceTag": "JU A 20-21 SET C",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{A} = 4 \\hat{i} + 2 a \\hat{j} + 2 \\hat{k}$ এবং $\\vec{B} = 2 \\hat{i} - \\hat{j} - \\hat{k}$ ভেক্টর দুটি লম্বভাবে অবস্থিত হলে ''a' এর মান কত?",
          "options": [
            "2",
            "4",
            "1",
            "3"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A} \\cdot \\vec{B}=0 \\therefore (4\\hat{i}+2a\\hat{j}+2\\hat{k})\\cdot(2\\hat{i}-\\hat{j}-\\hat{k})=0 \\Rightarrow 8-2a-2=0 \\Rightarrow a=3$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q52",
          "sourceTag": "CU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "দুটি ভেক্টর $\\vec{A}=3\\hat{i}-3\\hat{j}$ এবং $\\vec{B}=5\\hat{i}+5\\hat{k}$ এর মধ্যবর্তী কোণ কত?",
          "options": [
            "$60^{\\circ}$",
            "$30^{\\circ}$",
            "$45^{\\circ}$",
            "$90^{\\circ}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A}\\cdot\\vec{B}=(3)(5)+(-3)(0)+(0)(5)=15$ ; $|\\vec{A}|=\\sqrt{18}, |\\vec{B}|=\\sqrt{50}$, $\\cos\\theta=\\frac{15}{\\sqrt{18}\\sqrt{50}}=\\frac{15}{30}=\\frac{1}{2}\\Rightarrow\\theta=60^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q53",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{A}$ ও $\\vec{B}$ দুটি ভেক্টর হলে, $(\\vec{A} \\times \\vec{B})+(\\vec{B} \\times \\vec{A})=$ ?",
          "options": [
            "1",
            "0",
            "(AB)2",
            "2AB"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "ABsinθ+BAsinθ=sinθ(AB+BA)=sinθ(AB-AB)=0",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q54",
          "sourceTag": "RU C 16-17",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\left ( 2 \\hat{i} + 3 \\hat{j} \\right )$ ভেক্টরটি Z অক্ষের সাথে কোণ তৈরি করে -",
          "options": [
            "30°",
            "45°",
            "60°",
            "90°"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$2\\hat{i} + 3\\hat{j}$ ভেক্টরটির z অক্ষ বরাবর উপাংশ নেই বলে তা xy তলে অবস্থিত। তাই এটি z অক্ষের সাথে $90^\\circ$ কোণ উৎপন্ন করবে।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q55",
          "sourceTag": "JU A 19-20 SET-C",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$2 \\hat{j} \\times 3 \\hat{k} =$",
          "options": [
            "$6 \\hat{i}$",
            "$- 6 \\hat{i}$",
            "$5 \\hat{i}$",
            "0"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$2\\hat{j} \\times 3\\hat{k} = 6(\\hat{j} \\times \\hat{k}) = 6\\hat{i}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q56",
          "sourceTag": "RU C 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{P} = 2 \\hat{i} + a \\hat{j} - 3 \\hat{k}$ এবং $\\vec{Q} = 6 \\hat{i} - 3 \\hat{j} - 9 \\hat{k}$ ভেক্টরদ্বয় পরস্পর সমান্তরাল হলে, a এর মান কত?",
          "options": [
            "2",
            "3",
            "-1",
            "1"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\frac{2}{6} = \\frac{a}{-3} = \\frac{-3}{-9} \\therefore a = -1$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q57",
          "sourceTag": "RU C 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{P} = 2 \\hat{i} + a \\hat{j} - 3 \\hat{k}$ এবং $\\vec{Q} = 6 \\hat{i} - 3 \\hat{j} - 9 \\hat{k}$ ভেক্টর দুটি পরস্পর সমান্তরাল হলে, a- এর মান কত?",
          "options": [
            "2",
            "3",
            "-1",
            "1"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$2/6 = a/-3 = -3/-9 \\Rightarrow 1/3 = a/-3 \\Rightarrow a = -1$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q58",
          "sourceTag": "RU C 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{A} = - \\vec{B}$ হলে $\\vec{A} \\times \\vec{B}$ =কত?",
          "options": [
            "1",
            "1/√3",
            "2/√3",
            "0"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\bar{A}=\\overline{-B}$, $\\bar{A} \\times \\bar{B} = AB\\sin\\theta = AB\\sin 180^\\circ = 0$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q59",
          "sourceTag": "DC 23, RU C 13-14",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "স্কেলার গুণফল বিনিময় সূত্র-",
          "options": [
            "মেনে চলে না",
            "মেনে চলে",
            "ক ও খ উভয়ই",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "স্কেলার গুণফল বিনিময় সূত্র মেনে চলে: $\\vec{A}\\cdot\\vec{B}=\\vec{B}\\cdot\\vec{A}$ । কিন্তু ভেক্টর গুণফল বিনিময় সূত্র মেনে চলে না।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q60",
          "sourceTag": "JU A 17-18 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$î-2ĵ-2k̂$ এবং $6î+3ĵ+2k̂$ ভেক্টর দুইটির অন্তর্ভূক্ত কোণের কোসাইন- এর মান কত?",
          "options": [
            "4/21",
            "-4/21",
            "3/7",
            "-3/7"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\cos\\theta = \\frac{\\vec{P}\\cdot\\vec{Q}}{|P||Q|} = \\frac{(\\hat{i}-2\\hat{j}-2\\hat{k})\\cdot(6\\hat{i}+3\\hat{j}+2\\hat{k})}{\\sqrt{1^2+2^2+2^2}\\sqrt{6^2+3^2+2^2}} = \\frac{-4}{21}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q61",
          "sourceTag": "RU C 13-14",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\hat{i} - 2 \\hat{j} - 2 \\hat{k}$ এবং $6 \\hat{i} + 3 \\hat{j} + 2 \\hat{k}$ ভেক্টর দুইটির অন্তর্ভুক্ত কোণের কোসাইন-এর মান কত?",
          "options": [
            "4/21",
            "-4/21",
            "3/7",
            "-3/7"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\cos\\theta = \\frac{(1\\hat{i}-2\\hat{j}-2\\hat{k})\\cdot(6\\hat{i}+3\\hat{j}+2\\hat{k})}{\\sqrt{1^2+(-2)^2+(-2)^2}\\sqrt{6^2+3^2+2^2}} = \\frac{6-6-4}{3\\times 7} = -\\frac{4}{21}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q62",
          "sourceTag": "RU C 13-14",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$m \\hat{i} + 0.4 \\hat{j}$ একক ভেক্টর হলে, m এর মান কোনটি?",
          "options": [
            "$\\sqrt{0.40}$",
            "$\\sqrt{0.60}$",
            "$\\sqrt{0.84}$",
            "$\\sqrt{0.64}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$|V| = \\sqrt{m^2+(0.4)^2} = 1 \\Rightarrow m^2 + 0.16 = 1 \\Rightarrow m^2 = 0.84 \\Rightarrow m = \\pm\\sqrt{0.84}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q63",
          "sourceTag": "JU A 17-18 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "a এর মান কত হলে $\\vec{A} = 2 \\hat{i} + a \\hat{j} - \\hat{k}$ এবং $\\vec{B} = 4 \\hat{i} - 2 \\hat{j} - 2 \\hat{k}$ ভেক্টর রাশি দুইটি পরস্পর লম্ব হবে?",
          "options": [
            "3",
            "6",
            "5",
            "4"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A}\\cdot\\vec{B}=0 \\Rightarrow 8-2a+2=0 \\Rightarrow a=5$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q64",
          "sourceTag": "RU C 11-12",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "a এর মান কত হলে $\\vec{A} = 2 \\hat{i} - 5 \\hat{j} + 3 \\hat{k}$ ও $\\vec{B} = 2 \\hat{i} + a \\hat{j} + 3 \\hat{k}$ ভেক্টরদ্বয় সমান্তরাল হবে?",
          "options": [
            "-5",
            "5",
            "-4",
            "4"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\frac{a_1}{a_2}=\\frac{b_1}{b_2}=\\frac{c_1}{c_2} \\therefore \\frac{2}{2}=\\frac{-5}{a} \\implies a=-5$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q65",
          "sourceTag": "JU A 16-17 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{A} = 8 \\hat{i} - 4 \\hat{j} , \\vec{B} = \\hat{j} - 4 \\hat{i} , |\\vec{A} \\times \\vec{B}| = ?$",
          "options": [
            "16",
            "14",
            "10",
            "8"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{B} = -4\\hat{i} + \\hat{j}$, $\\vec{A} \\times \\vec{B} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 8 & -4 & 0 \\\\ -4 & 1 & 0 \\end{vmatrix} = -8\\hat{k}$, $|\\vec{A} \\times \\vec{B}| = |-8\\hat{k}| = 8$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q66",
          "sourceTag": "JU A 16-17 SET 7",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\left | \\vec{A} + \\vec{B} \\right | = \\left | \\vec{A} - \\vec{B} \\right |$ হলে $\\vec{A}$ ও $\\vec{B}$ এর ক্ষেত্রে কোনটি সঠিক?",
          "options": [
            "$\\vec{A} \\times \\vec{B} = 0$",
            "$\\vec{A} . \\vec{B} = 0$",
            "$\\vec{A} = \\vec{B}$",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$|\\overrightarrow{\\mathrm{A}}+\\overrightarrow{\\mathrm{B}}|=|\\overrightarrow{\\mathrm{A}}-\\overrightarrow{\\mathrm{B}}|$ হবে যখন ভেক্টরদ্বয় পরস্পর লম্ব হবে। তাই $\\vec{A}\\cdot\\vec{B}=0$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q67",
          "sourceTag": "JU A 15-16 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "একটি বস্তু সরলপথে (3,0,0) থেকে (3,3,0) বিন্দুতে গেল। যন্ত্রটির উপর ক্রিয়াশীল বল $\\vec{F} = 4 \\hat{i} - 3 \\hat{j} + \\hat{k}$ হলে কৃতকাজ হবে-",
          "options": [
            "-9J",
            "-10J",
            "0J",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "সরণ $\\vec{s} = \\vec{x}_2 - \\vec{x}_1 = (3\\hat{i}+3\\hat{j}) - 3\\hat{i} = 3\\hat{j}$ । কৃতকাজ $W = \\vec{F}\\cdot\\vec{s} = (4\\hat{i}-3\\hat{j}+\\hat{k})\\cdot(3\\hat{j}) = -9\\text{ J}$ ।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q68",
          "sourceTag": "JU A 15-16 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "a-এর মান কত হলে $\\vec{A}=2\\hat{i}+a\\hat{j}+\\hat{k}$ এবং $\\vec{B}=4\\hat{i}-2\\hat{j}-2\\hat{k}$ ভেক্টরদ্বয় পরস্পর লম্ব হবে?",
          "options": [
            "1",
            "2",
            "3",
            "4"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A}\\cdot\\vec{B}=0 \\therefore (2\\hat{i}+a\\hat{j}+\\hat{k})\\cdot(4\\hat{i}-2\\hat{j}-2\\hat{k})=0 \\Rightarrow 8-2a-2=0 \\therefore a=3$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q69",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "ভেক্টর $\\vec{P}$ ও $\\vec{Q}$ পরস্পর লম্ব হলে ভেক্টর দুটির ক্ষেত্রে প্রযোজ্য হবে-",
          "options": [
            "$\\vec{P} = \\vec{Q}$",
            "$| \\vec{P} + \\vec{Q} \\left \\lvert = \\mid \\vec{P} - \\vec{Q} \\right \\rvert$",
            "$| \\vec{P} \\left \\lvert = \\mid - \\vec{Q} \\right \\rvert$",
            "কোনটি নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$|\\vec{A}+\\vec{B}|=|\\vec{A}-\\vec{B}| \\Rightarrow |\\vec{A}+\\vec{B}|^2=|\\vec{A}-\\vec{B}|^2 \\Rightarrow 4(\\vec{A}\\cdot\\vec{B})=0 \\Rightarrow \\theta=90^\\circ$ (পরস্পর লম্ব)।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q70",
          "sourceTag": "JU A 15-16 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "একটি বস্তু সরলপথে $P(0, 0, 1)$ বিন্দু থেকে $Q(2, 0, 1)$ বিন্দুতে স্থানান্তরিত হলো। বস্তুটির উপর ক্রিয়াশীল বল $F = (4\\hat{i} - 3\\hat{j})$ N হলে, কৃত কাজের মান কত?",
          "options": [
            "4J",
            "8J",
            "6J",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "সরণ ভেক্টর $r = 2\\hat{i}$, কৃতকাজ $W = F\\cdot r = (4\\hat{i}-3\\hat{j})\\cdot(2\\hat{i}) = 8\\text{ J}$ ।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q71",
          "sourceTag": "JU A 15-16 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{a} = \\hat{i} + 2 \\hat{j} + \\hat{k} ,$ $\\vec{b} = 3 \\hat{i} + \\hat{j} - 4 \\hat{k}$ দুটি ভেক্টর রাশি হলে, $\\left | 2 \\vec{a} - 3 \\vec{b} \\right |$ = কত?",
          "options": [
            "√114",
            "√246",
            "√110",
            "√240"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$2a-3b = (2-9)\\hat{i}+(4-3)\\hat{j}+(2+12)\\hat{k} = -7\\hat{i}+\\hat{j}+14\\hat{k}$, $|2a-3b|=\\sqrt{(-7)^2+1^2+14^2}=\\sqrt{49+1+196}=\\sqrt{246}$ ।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q72",
          "sourceTag": "JU A 14-15 SET 1, প্রামাণিক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "দুইটি ভেক্টর $\\vec{A} B ও \\vec{A} C$ কে সন্নিহিত বাহু ধরে অঙ্কিত বর্গের ক্ষেত্রফল 16 বর্গ একক। $\\vec{A} B ও \\vec{A} C$ এর ক্রস গুনফলের মান কত ?",
          "options": [
            "16 একক",
            "15 একক",
            "12 একক",
            "10 একক"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$|\\overrightarrow{\\mathrm{AB}} \\times \\overrightarrow{\\mathrm{AC}}| =$ বর্গক্ষেত্রের ক্ষেত্রফল $= 16$ বর্গ একক",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q73",
          "sourceTag": "JU A 14-15 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{A} = \\hat{i} - 2 \\hat{j} - 2 \\hat{k}$ এবং $\\vec{B} = 6 \\hat{i} + 3 \\hat{j} + 2 \\hat{k}$ ভেক্টর দুইটির অন্তর্ভূক্ত কোণের পরিমাণ কত?",
          "options": [
            "$\\cos^{- 1}{\\left ( \\frac{4}{21} \\right )}$",
            "$\\cos^{- 1}{\\left ( - \\frac{4}{21} \\right )}$",
            "$\\sin^{- 1}{\\left ( \\frac{4}{21} \\right )}$",
            "$\\sin^{- 1}{\\left ( - \\frac{4}{21} \\right )}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\theta = \\cos^{-1}\\frac{1\\times 6+(-2)(3)+(-2)\\times 2}{\\sqrt{1+4+4}\\sqrt{36+9+4}} = \\cos^{-1}\\frac{6-6-4}{3\\cdot 7} = \\cos^{-1}\\left(-\\frac{4}{21}\\right)$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q74",
          "sourceTag": "JU A 14-15 SET 3, অসীম স্যার",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{A}=2\\hat{i}+3\\hat{j}-5\\hat{k}$ এবং $\\vec{B}=x\\hat{i}+2\\hat{j}+10\\hat{k}$ ভেক্টর দুটি পরস্পরের উপর লম্ব হলে $x$ -এর মান কত?",
          "options": [
            "22",
            "21",
            "2",
            "-2"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A}\\cdot\\vec{B}=2x+6-50=0\\quad\\therefore x=22$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q75",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{A} = 3 \\hat{i} + 2 \\hat{j} - 2 \\hat{k}$ এবং $\\vec{B} = - \\hat{i} + \\hat{j} - 4 \\hat{k}$ হলে $\\vec{A} ও \\vec{B}$ এর লব্ধি ভেক্টরের সমান্তরাল একক ভেক্টর কত?",
          "options": [
            "$\\frac{3 \\hat{i} + 2 \\hat{j} - 2 \\hat{k}}{\\sqrt{17}}$",
            "$\\frac{- \\hat{i} + \\hat{j} - 4 \\hat{k}}{\\sqrt{18}}$",
            "$\\frac{4 \\hat{i} + \\hat{j} + 2 \\hat{k}}{\\sqrt{21}}$",
            "$\\frac{2 \\hat{i} + 3 \\hat{j} - 6 \\hat{k}}{7}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "সমান্তরাল একক ভেক্টর $=\\frac{(3-1)\\hat{i}+(2+1)\\hat{j}+(-2-4)\\hat{k}}{\\sqrt{2^2+3^2+(-6)^2}} = \\frac{1}{7}(2\\hat{i}+3\\hat{j}-6\\hat{k})$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q76",
          "sourceTag": "JU A 13-14 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{A}=2 \\hat{i}-\\hat{j}, \\vec{B}=\\hat{i}+\\hat{j}+\\hat{k}$ এবং $\\vec{C}=-2 \\hat{i}+\\hat{j}$ হলে $(\\vec{A} \\times \\vec{B}) \\times \\vec{C}=?$",
          "options": [
            "$-3 \\hat{i}-6 \\hat{j}-5 \\hat{k}$",
            "$-2 \\hat{i}-4 \\hat{j}-5 \\hat{k}$",
            "$2 \\hat{i}+4 \\hat{j}-5 \\hat{k}$",
            "$\\hat{i}-3 \\hat{j}+2 \\hat{k}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A}\\times\\vec{B}=\\begin{vmatrix}\\hat{i}&\\hat{j}&\\hat{k}\\\\ 2&-1&0\\\\ 1&1&1\\end{vmatrix}=-\\hat{i}-2\\hat{j}+3\\hat{k}$, এবং $(\\vec{A}\\times\\vec{B})\\times\\vec{C}=\\begin{vmatrix}\\hat{i}&\\hat{j}&\\hat{k}\\\\ -1&-2&3\\\\ -2&1&0\\end{vmatrix}=-3\\hat{i}-6\\hat{j}-5\\hat{k}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q77",
          "sourceTag": "RU H 12-13",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{a} = 3 \\hat{i} + b \\hat{j}$ ও $\\vec{b} = b \\hat{i} - \\hat{j}$ পরস্পর লম্ব হলে b এর মান কত?",
          "options": [
            "1/2",
            "0",
            "2",
            "4"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "দুটি ভেক্টর পরস্পর লম্ব হলে তাদের ডট গুণফল শূন্য হয়। $\\vec{A} \\cdot \\vec{B}=0 \\Rightarrow 3b-b=0 \\Rightarrow 2b=0 \\Rightarrow b=0$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q78",
          "sourceTag": "JU A 12-13 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "দুটি ভেক্টরের ডট গুণফল শূন্য হলে, ভেক্টরগুলির মধ্যবর্তী কোণ কত?",
          "options": [
            "90°",
            "60°",
            "30°",
            "15°"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "দুটি ভেক্টরের ডট গুণফল শূন্য হলে, ভেক্টরগুলির মধ্যবর্তী কোণ ৯০° হবে। কারণ $A \\cdot B = |A| |B| \\cos(\\theta)$ এবং $\\cos(\\theta) = 0$ হয় যখন $\\theta = ৯০^\\circ$ । তাই ভেক্টরগুলো পরস্পর লম্ব হবে।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q79",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$2\\hat{i}+a\\hat{j}+\\hat{k}$ এবং $-4\\hat{i}+2\\hat{j}+2\\hat{k}$ ভেক্টরদ্বয় পরস্পর লম্ব হবে যদি a এর মান",
          "options": [
            "-3",
            "5",
            "-5",
            "3"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A}\\cdot\\vec{B}=0 \\Rightarrow -8+2+2a=0 \\Rightarrow a=3$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q80",
          "sourceTag": "RU F 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$(\\bar{i} \\times \\bar{k})+(\\bar{k} \\times \\bar{i})$ এর মান কত?",
          "options": [
            "$\\bar{j}$",
            "$\\bar{k}$",
            "0",
            "$\\bar{i}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$(\\bar{i} \\times \\bar{k})$ এর মান $-\\bar{j}$ এবং $(\\bar{k} \\times \\bar{i})$ এর মান $\\bar{j}$, তাই এদের যোগফল শুন্য হয়ে যায়।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q81",
          "sourceTag": "RU F 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "ভেক্টর $\\vec{A} = 3 \\hat{i} - 4 \\hat{j} + 2 \\hat{k} ও \\vec{B} = 6 \\hat{i} + 2 \\hat{j} - 3 \\hat{k}$ এর স্কেলার গুণফল হবে-",
          "options": [
            "10",
            "4",
            "$8 \\hat{i} + 2 \\hat{j} + 30 \\hat{k}$",
            "$6 \\hat{i} + 3 \\hat{j} - 2 \\hat{k}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A} \\cdot \\vec{B}=(3 \\hat{i}-4 \\hat{j}+2 \\hat{k}) \\cdot(6 \\hat{i}+2 \\hat{j}-3 \\hat{k})=18-8-6=4$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q82",
          "sourceTag": "JU A 10-11 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "মান শূন্য নয় এমন দুটি ভেক্টরের ডট গুণফল শূন্য হলে ভেক্টরদ্বয় পরস্পর-",
          "options": [
            "লম্ব",
            "সমান্তরাল",
            "সমান",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A}$ ও $\\vec{B}$ পরস্পর লম্ব হলে অর্থাৎ $\\theta=90^\\circ$ হলে (a) $\\vec{A}\\cdot\\vec{B}=0$ (b) $\\vec{A}\\times\\vec{B}=AB$ ।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q83",
          "sourceTag": "JU A 10-11 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$4\\hat{i}+2\\hat{j}-3\\hat{k}$ এবং $\\lambda\\hat{i}-3\\hat{j}+2\\hat{k}$ ভেক্টরদ্বয় পরস্পর লম্ব হলে, $\\lambda$ এর মান-",
          "options": [
            "3",
            "-1",
            "5",
            "2"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "ভেক্টরদ্বয় লম্ব হলে, $(4\\hat{i}+2\\hat{j}-3\\hat{k})\\cdot(\\lambda\\hat{i}-3\\hat{j}+2\\hat{k})=0 \\Rightarrow 4\\lambda-6-6=0 \\Rightarrow 4\\lambda=12 \\therefore \\lambda=3$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q84",
          "sourceTag": "DU A 06-07",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{A}=-\\vec{B}$ হলে $\\vec{A} \\times \\vec{B}$ এর মান বের কর।",
          "options": [
            "$-A^2$",
            "0",
            "$-B^2$",
            "1"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A}=-\\vec{B}$ হলে ভেক্টরদ্বয়ের মধ্যবর্তী কোণ $180^\\circ$। সুতরাং $\\vec{A}\\times\\vec{B} = AB\\sin 180^\\circ = 0$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q85",
          "sourceTag": "DU A 05-06",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "a এর মান কত হলে $2 \\hat{i}+a \\hat{j}-3 \\hat{k}$ এবং $6 \\hat{i}-3 \\hat{j}-9 \\hat{k}$ পরস্পর সমান্তরাল হবে?",
          "options": [
            "-2",
            "-3",
            "-4",
            "-1"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\frac{2}{6}=\\frac{a}{-3} \\Rightarrow a=-1$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q86",
          "sourceTag": "অসীম স্যার, RU F 14-15",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "4i + 2j - 3k ও λi - 3j + 2k ভেক্টরদ্বয় পরস্পর লম্ব হলে λ =?",
          "options": [
            "-1",
            "5",
            "2",
            "3"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "পরস্পর লম্ব হলে ডটগুণ = ০: $4\\cdot\\lambda + 2(-3) - 3\\cdot 2 = 0 \\Rightarrow \\lambda = 3$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q87",
          "sourceTag": "RU F 14-15",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "দুটি ভেক্টরের গুণফল যদি একটি ভেক্টর হয় তাহলে একে বলে-",
          "options": [
            "ভেক্টর গুণন",
            "ডট গুণন",
            "একক ভেক্টর",
            "অবস্থান ভেক্টর"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "দুটি ভেক্টরের ভেক্টর গুণফল একটি ভেক্টর রাশি: $\\overrightarrow{\\mathrm{A}} \\times \\overrightarrow{\\mathrm{B}}=\\mathrm{AB} \\sin \\theta$ । আর দুটি ভেক্টরের ডট গুণফল একটি স্কেলার রাশি: $\\vec{A} \\cdot \\vec{B}=A B \\cos \\theta$ ।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q88",
          "sourceTag": "JU A 10-11 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "ভেক্টর $\\hat{A} = \\hat{i} + \\hat{j} + \\hat{k} ও \\vec{B} = 3 \\hat{i} + 3 \\hat{j} + 3 \\hat{k}$ এর স্কেলার গুণফল হবে-",
          "options": [
            "4",
            "শূন্য",
            "$2 \\hat{i} + 3 \\hat{j} + \\hat{k}$",
            "9"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A} \\cdot \\vec{B} = (\\hat{i}+\\hat{j}+\\hat{k}) \\cdot(3 \\hat{i}+3 \\hat{j}+3 \\hat{k}) = (1 \\times 3)+(1 \\times 3)+(1 \\times 3)=9$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q89",
          "sourceTag": "JU A 10-11 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "a এর মান কত হলে $\\vec{A}=2 \\hat{i}+a \\hat{j}+\\hat{k}$ এবং $\\vec{B}=4 \\hat{i}-2 \\hat{j}-2 \\hat{k}$ রাশি দুটি পরস্পর লম্ব হবে-",
          "options": [
            "4",
            "5",
            "3",
            "6"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "পরস্পর লম্ব হলে $\\bar{A} \\cdot \\bar{B} = 0 \\Rightarrow 8 - 2a - 2 = 0 \\Rightarrow 2a = 6 \\Rightarrow a = 3$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q90",
          "sourceTag": "RU F 12-13",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$2 \\hat{i}+a \\hat{j}+\\hat{k}$ এবং $-4 \\hat{i}+2 \\hat{j}+2 \\hat{k}$ ভেক্টরদ্বয় পরস্পর লম্ব হবে যদি a এর মান হয়-",
          "options": [
            "- 3",
            "5",
            "- 5",
            "3"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\vec{A} \\cdot \\vec{B} = 2 \\times (-4) + 2a + 2 = 0 \\Rightarrow -8 + 2a + 2 = 0 \\Rightarrow a = 3$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q91",
          "sourceTag": "DU A 04-05",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "$\\vec{A}$ ও $\\vec{B}$ ভেক্টর দুটি পরস্পর লম্ব হলে $\\vec{A} \\cdot \\vec{B}$ এর মান কত?",
          "options": [
            "0",
            "1",
            "∞",
            "-1"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "ভেক্টরদ্বয়ের মধ্যবর্তী কোণ $90^\\circ$ হলে $\\vec{A} \\cdot \\vec{B} = AB \\cos 90^\\circ = 0$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q92",
          "sourceTag": "RU F 11-12",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        },
        {
          "typeId": 10205,
          "prompt": "যদি $\\vec{A}=\\hat{i}+\\hat{j}+\\hat{k}, \\vec{B}=2 \\hat{i}+2 \\hat{j}+2 \\hat{k}$ হয়, তবে $\\vec{A} \\times \\vec{B}=$ ?",
          "options": [
            "$3 \\hat{i}+3 \\hat{j}+3 \\hat{k}$",
            "$2 \\hat{i}+2 \\hat{j}+2 \\hat{k}$",
            "$\\sqrt{12}(\\hat{i}+\\hat{j}+\\hat{k})$",
            "$0$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ডট / ক্রস গুণন",
            "whyThisValue": "$\\overrightarrow{\\mathrm{A}} \\times \\overrightarrow{\\mathrm{B}}=\\begin{vmatrix}\\hat{\\mathrm{i}} & \\hat{\\mathrm{j}} & \\hat{\\mathrm{k}} \\\\ 1 & 1 & 1 \\\\ 2 & 2 & 2\\end{vmatrix}=\\hat{\\mathrm{i}}(2-2)+\\hat{\\mathrm{j}}(2-2)+\\hat{\\mathrm{k}}(2-2)=0$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t5:q93",
          "sourceTag": "DU A 03-04",
          "formulaIndex": 0,
          "formulaLabel": "ডট / ক্রস গুণন"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "ch02-vector:t6",
      "title": "উপাংশ, বিভাজন ও অভিক্ষেপ",
      "questions": [
        {
          "typeId": 10206,
          "prompt": "একটি নৌকা লগি দিয়ে গতিশীল করতে হলে নিচের কোন রাশি নৌকাকে সামনের দিকে এগিয়ে নিয়ে যাবে?",
          "options": [
            "লগি কর্তৃক প্রযুক্ত বলের উল্লম্ব উপাংশ",
            "প্রতিক্রিয়া বলের উল্লম্ব উপাংশ",
            "লগি কর্তৃক প্রযুক্ত বলের আনুভূমিক উপাংশ",
            "প্রতিক্রিয়া বলের আনুভূমিক উপাংশ"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "একটি নৌকাকে লগি দিয়ে গতিশীল করতে হলে প্রতিক্রিয়া বলের আনুভূমিক উপাংশ নৌকাকে সামনের দিকে এগিয়ে নিয়ে যাবে। যখন লগি দিয়ে পানিকে পেছনের দিকে ঠেলে দেওয়া হয়, তখন নিউটনের তৃতীয় সূত্রানুসারে পানি লগির উপর একটি সমান ও বিপরীতমুখী প্রতিক্রিয়া বল প্রয়োগ করে। এই প্রতিক্রিয়া বলের যে অংশটি অনুভূমিকভাবে নৌকার গতির দিকে কাজ করে, সেটিই নৌকাকে সামনের দিকে এগিয়ে নিয়ে যায়।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q1",
          "sourceTag": "PUST A 19-20, RU H 17-18",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "$\\vec{a} = \\hat{i} + \\hat{j} + \\hat{k}, \\vec{b} = \\hat{i} + 2\\hat{j} + 3\\hat{k}$ হলে, $(\\vec{a} + \\vec{b})$ এবং $(\\vec{a} - \\vec{b})$ ভেক্টরের লম্বদিক একটি একক ভেক্টর নির্ণয় কর।",
          "options": [
            "$(-\\hat{i} - 2\\hat{j} - \\hat{k})/\\sqrt{6}$",
            "$(-\\hat{i} + 2\\hat{j} - \\hat{k})/\\sqrt{6}$",
            "$(\\hat{i} - 2\\hat{j} + \\hat{k})/\\sqrt{6}$",
            "$(\\hat{i} + 2\\hat{j} + \\hat{k})/\\sqrt{6}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "(পেজে কোনো ব্যাখ্যা দেওয়া নেই)",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q2",
          "sourceTag": "KhU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "Find the component of the vector $\\vec{b}=5 \\hat{i}-3 \\hat{j}+2 \\hat{k}$ along the vector $\\vec{a}=2 \\hat{i}+\\hat{j}-2 \\hat{k}$ .",
          "options": [
            "$\\frac{1}{2}(2 \\hat{i}+\\hat{j}-2 \\hat{k})$",
            "$\\frac{1}{3}(2 \\hat{i}+\\hat{j}-2 \\hat{k})$",
            "$\\frac{1}{4}(2 \\hat{i}+\\hat{j}-2 \\hat{k})$",
            "$\\frac{1}{5}(2 \\hat{i}+\\hat{j}-2 \\hat{k})$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "$\\vec{a}$ ভেক্টরের বরাবর $\\vec{b}$ ভেক্টরের উপাংশ $=\\frac{(\\vec{a} \\cdot \\vec{b})}{(|\\vec{a}|)^{2}} \\vec{a} = \\frac{(10-3-4)}{(\\sqrt{2^{2}+1^{2}+2^{2}})^{2}}(2 \\hat{i}+\\hat{j}-2 \\hat{k}) = \\frac{3}{9}(2 \\hat{i}+\\hat{j}-2 \\hat{k}) = \\frac{1}{3}(2 \\hat{i}+\\hat{j}-2 \\hat{k})$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q3",
          "sourceTag": "FET 22-23",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "তিনটি ভেক্টর $\\vec{A}=6 \\hat{\\imath}-8 \\hat{\\jmath}, \\vec{B}=-8 \\hat{\\imath}+ 3 \\hat{j}$ এবং $\\vec{C}=26 \\hat{\\imath}+19 \\hat{j}$ দেওয়া আছে। যদি $a \\vec{A}+b \\vec{B}+\\vec{C}=\\overrightarrow{0}$ হয় তবে a ও b এর সম্ভাব্য মানগুলো হবে-",
          "options": [
            "$a=7, b=5$",
            "$a=5, b=7$",
            "$a=5, b=8$",
            "$a=3, b=7$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "$a(6 \\hat{i}-8 \\hat{j})+b(-8 \\hat{\\mathrm{i}}+3 \\hat{\\mathrm{j}})+26 \\hat{\\mathrm{i}}+19 \\hat{\\mathrm{j}}=0 \\Rightarrow(6 a-8 b+26) \\hat{\\mathrm{i}}+(-8 a+3 b+19) \\hat{\\mathrm{j}}=0 \\therefore 6 \\mathrm{a}-8 \\mathrm{~b}=-26 ;-8 \\mathrm{a}+3 \\mathrm{~b}=-19 \\therefore \\mathrm{a}=5, \\mathrm{~b}=7$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q4",
          "sourceTag": "DU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "দুটি ভেক্টর $\\mathrm{\\overrightarrow{A}}$ এবং $\\mathrm{\\overrightarrow{B}}$ -এর যোগফল তাদের পার্থক্যের ওপর লম্ব। নিচের কোন বিবৃতিটি অবশ্যই সত্য ?",
          "options": [
            "$|\\overrightarrow{\\mathrm{A}}|=|\\vec{B}|$",
            "$\\overrightarrow{\\mathrm{A}} \\cdot \\vec{B}=0$",
            "$\\overrightarrow{\\mathrm{A}} \\times \\vec{B}=0$",
            "$\\overrightarrow{\\mathrm{A}}=-2 \\mathrm{~B}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "$(\\vec{A}+\\vec{B})$ লম্ব $(\\vec{A}-\\vec{B})$ হলে, $(\\vec{A}+\\vec{B}) \\cdot(\\vec{A}-\\vec{B})=0 \\Rightarrow \\vec{A} \\cdot \\vec{A}-\\vec{A} \\cdot \\vec{B}+\\vec{A} \\cdot \\vec{B}-\\vec{B} \\cdot \\vec{B}=0 \\Rightarrow A^{2}=B^{2} \\Rightarrow|\\vec{A}|=|\\vec{B}|$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q5",
          "sourceTag": "DU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "কোনো স্থানে বাতাস 30km/hr বেগে পশ্চিম দিকের সাথে 45° কোণে দক্ষিণ দিকে বইছে। বাতাসে বেগের পূর্বমুখী উপাংশের মান কত km/hr?",
          "options": [
            "10.25 km/hr",
            "17.35 km/hr",
            "21.21 km/hr",
            "25.32 km/hr"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "$\\mathrm{v}_{\\mathrm{E}}=\\mathrm{v} \\cos \\theta=\\left(30 \\mathrm{kmhr}^{-1}\\right) \\times \\cos 45^\\circ =21.21 \\mathrm{kmhr}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q6",
          "sourceTag": "KhU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "$\\overrightarrow{\\mathbf{A}}=\\hat{\\mathbf{i}}+2 \\hat{\\mathbf{j}}+2 \\hat{\\mathbf{k}}$ এবং $\\overrightarrow{\\mathbf{B}}=3 \\hat{\\mathrm{i}}+2 \\hat{\\mathbf{j}}-\\hat{\\mathbf{k}}$ হলে $\\overrightarrow{\\mathbf{A}}$ এর ওপর $\\overrightarrow{\\mathbf{B}}$ এর অভিক্ষেপ কত?",
          "options": [
            "$\\frac{3}{5}$",
            "$\\frac{5}{3}$",
            "$\\frac{2}{3}$",
            "$\\frac{3}{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "এখানে, $\\mathrm{A}=\\hat{\\mathrm{i}}+2 \\hat{\\mathrm{j}}+2 \\hat{\\mathrm{k}}$, $B=3 \\hat{i}+2 \\hat{j}-\\hat{k}$। $\\vec{A}$ বরাবর $\\vec{B}$ এর লম্ব অভিক্ষেপ, $\\therefore B \\cos \\theta=\\frac{\\vec{A} \\cdot \\vec{B}}{|\\vec{A}|}=\\frac{3+4-2}{\\sqrt{1+4+4}}=\\frac{5}{\\sqrt{9}}=\\frac{5}{3}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q7",
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "XY সমতলে $6 \\hat{i} + 8 \\hat{j} - 5 \\hat{k}$ ভেক্টরটির দৈর্ঘ্য কত একক?",
          "options": [
            "6",
            "10",
            "8",
            "$5 \\sqrt{5}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "XY তলে ক্রিয়াশীল ভেক্টর $6\\hat{i} + 8\\hat{j}$। $\\therefore$ দৈর্ঘ্য = $\\sqrt{6^2 + 8^2} = 10$ একক",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q8",
          "sourceTag": "GST A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "$\\hat{j} - \\hat{i}$ ভেক্টরের দিকে $\\hat{j} - \\hat{k}$ ভেক্টরের অভিক্ষেপ কত?",
          "options": [
            "½",
            "1/√2",
            "1",
            "√3"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "ধরা যাক, $\\text{a} = \\hat{j} - \\hat{i} = -\\hat{i} + \\hat{j}$ এবং $\\text{b} = \\hat{j} - \\hat{k}$। অভিক্ষেপ $= \\left|\\frac{\\text{a} \\cdot \\text{b}}{|\\text{a}|}\\right| = \\frac{1}{\\sqrt{2}}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q9",
          "sourceTag": "BUP FST 18 19",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "$\\vec{b}=6 \\hat{i}+7 \\hat{j}-6 \\hat{k}$ ভেক্টর বরাবর $\\vec{a}=2 \\hat{i}-2 \\hat{j}+\\hat{k}$ ভেক্টরের উপাংশ হল-",
          "options": [
            "$\\frac{8}{121} \\vec{b}$",
            "$-\\frac{8}{121} \\vec{b}$",
            "$\\frac{8}{121} \\vec{a}$",
            "$-\\frac{8}{121} \\vec{a}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "$b = \\sqrt{36+49+36} = 11$। $a\\cos\\theta = \\frac{12-14-6}{11} = -\\frac{8}{11}$। $\\hat{\\eta} = \\frac{\\vec{b}}{11}$। $\\therefore a\\cos\\theta\\hat{\\eta} = -\\frac{8}{121} \\vec{b}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q10",
          "sourceTag": "DU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "$\\vec{A} = - \\hat{i} + 7 \\hat{j} + 2 \\hat{k}$ এর উপর $\\vec{B} = 2 \\hat{i} - \\hat{j} + 2 \\hat{k}$ এর অভিক্ষেপ কত?",
          "options": [
            "2/3",
            "cosπ/4",
            "4/5",
            "$- \\frac{5}{3 \\sqrt{6}}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "$B \\cos \\theta=\\frac{\\bar{A} \\cdot \\bar{B}}{|\\bar{A}|} = \\frac{-2-7+4}{\\sqrt{1^2+7^2+2^2}} = \\frac{-5}{\\sqrt{54}} = -\\frac{5}{3\\sqrt{6}}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q11",
          "sourceTag": "CU-A 19-20 Set-1",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "কোনটি y- অক্ষের উপর লম্ব হবে?",
          "options": [
            "$\\left ( \\hat{i} \\times \\hat{j} \\right ) \\times \\hat{i}$",
            "$\\left ( \\hat{i} \\times \\hat{j} \\right ) \\times \\hat{k}$",
            "$\\left ( \\hat{j} \\times \\hat{i} \\right ) \\times \\hat{j}$",
            "$\\left ( \\hat{k} \\times \\hat{j} \\right ) \\times \\hat{k}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "$(\\hat{j} \\times \\hat{i}) \\times \\hat{j} = -\\hat{k} \\times \\hat{j} = \\hat{i}$, যা $y$ অক্ষের উপর লম্ব।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q12",
          "sourceTag": "RU C 21-22 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "$\\hat{i}x + \\hat{k}z$ এবং $\\vec{b} = 2\\hat{i} + n\\hat{j} - 2\\hat{k}$ ভেক্টর দুইটি পরস্পর লম্ব হলে একক ভেক্টরটি নির্ণয় কর।",
          "options": [
            "$\\pm \\left(\\frac{\\hat{i} + \\hat{k}}{\\sqrt{5}}\\right)$",
            "$\\pm \\left(\\frac{\\hat{i} - \\hat{k}}{\\sqrt{5}}\\right)$",
            "$\\pm \\left(\\frac{\\hat{i} + \\hat{k}}{\\sqrt{2}}\\right)$",
            "$\\pm \\left(\\frac{\\hat{i} + 3\\hat{k}}{\\sqrt{2}}\\right)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "$2x - 2z = 0 \\Rightarrow x = z$। $\\sqrt{x^2 + z^2} = 1 \\Rightarrow 2x^2 = 1 \\Rightarrow x = \\pm \\frac{1}{\\sqrt{2}}$। $\\therefore \\vec{A} = \\pm \\left(\\frac{\\hat{i} + \\hat{k}}{\\sqrt{2}}\\right)$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q13",
          "sourceTag": "JU A 23-24 SET-N",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "$\\vec{P}=5\\hat{i}-3\\hat{j}+2\\hat{k}$ ভেক্টরের উপর $\\vec{Q}=2\\hat{i}+\\hat{j}-2\\hat{k}$ ভেক্টরের অভিক্ষেপ-",
          "options": [
            "$\\frac{5}{\\sqrt{38}}$",
            "$\\frac{3}{\\sqrt{38}}$",
            "$\\frac{2}{\\sqrt{38}}$",
            "$\\frac{1}{\\sqrt{38}}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "অভিক্ষেপ $=Q\\cos\\theta=\\frac{\\vec{P}\\cdot\\vec{Q}}{|\\vec{P}|}=\\frac{10-3-4}{\\sqrt{25+9+4}}=\\frac{3}{\\sqrt{38}}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q14",
          "sourceTag": "DU A 16-17, IU D 18-19",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "লগি দিয়ে নদীর তলদেশে ধাক্কা দিয়ে যখন নৌকা চালানো হয়,তখন কোন বলের করণে নৌকা এগিয়ে চলে?",
          "options": [
            "প্রযুক্ত বলের উলম্ব উপাংশ",
            "প্রযুক্ত বলের আনুভূমিক উপাংশ",
            "প্রতিক্রিয়া বলের উলম্ব উপাংশ",
            "প্রতিক্রিয়া বলের আনুভূমিক উপাংশ"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "লগি দিয়ে নদীর তলদেশে ধাক্কা দিলে নিউটনের তৃতীয় সূত্র অনুযায়ী নদীর তলদেশ সমান ও বিপরীতমুখী প্রতিক্রিয়া বল প্রয়োগ করে, যার আনুভূমিক উপাংশ নৌকাকে সামনে এগিয়ে নিয়ে যায়।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q15",
          "sourceTag": "RU C 16-17",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "$\\vec{a} = 2 \\hat{i} + \\hat{j} - 2 \\hat{k}$ ভেক্টর বরাবর $\\vec{b} = 5 \\hat{i} - 3 \\hat{j} + 2 \\hat{k}$ ভেক্টরের উপাংশের সাংখ্যিক মান কত?",
          "options": [
            "2",
            "3",
            "1",
            "0"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "উপাংশ $=\\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}|}=\\frac{10-3-4}{\\sqrt{2^{2}+1^{2}+(-2)^{2}}}=\\frac{3}{3}=1$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q16",
          "sourceTag": "BUET 8-9, RU C 14-15",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "একটি লনরোলার টানা ও ঠেলার জন্য অনূভূমিকের সাথে 30° কোণে 20N বল প্রয়োগ করা হল। টানার সময় ওজন ঠেলা অপেক্ষা কম হবে-",
          "options": [
            "20N",
            "10N",
            "15N",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "পার্থক্য $= (mg + F\\sin\\theta) - (mg - F\\sin\\theta) = 2F\\sin\\theta = 2 \\times 20 \\times \\sin 30^\\circ = 20 \\text{ N}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q17",
          "sourceTag": "JU A 15-16 SET 1, তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "একটি লনরোলার ঠেলার জন্য অনুভূমিকের সাথে 60° কোণে 10N বল প্রয়োগ করা হলো। রোলারটির ওজন স্থির অবস্থার ওজনের চেয়ে বেশি হবে-",
          "options": [
            "10 N",
            "8.66 N",
            "5 N",
            "কোনটি নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "পার্থক্য $= (W + F\\sin 60^\\circ) - W = 10\\sin 60^\\circ = 8.66 \\text{ N}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q18",
          "sourceTag": "JU A 15-16 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "$\\vec{A}=3 \\hat{j}+5 \\hat{k}$ ভেক্টরটি কোন সমতলে অবস্থিত?",
          "options": [
            "XY",
            "YZ",
            "ZX",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "$\\vec{A}=3 \\hat{j}+5 \\hat{k}$ ভেক্টরটির x অক্ষ বরাবর কোনো উপাংশ নেই, এটি শুধুমাত্র Y ও Z অক্ষ বরাবর ক্রিয়া করে। তাই এটি YZ সমতলে অবস্থান করবে।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q19",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "$\\vec{B}=6\\hat{i}-3\\hat{j}+2\\hat{k}$ ভেক্টরের উপর $\\vec{A}=2\\hat{i}-2\\hat{j}+\\hat{k}$ ভেক্টরের অভিক্ষেপ-",
          "options": [
            "$\\frac{20}{7}$",
            "$\\frac{7}{8}$",
            "$\\frac{8}{5}$",
            "$\\frac{5}{8}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "$\\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|} = \\frac{12+6+2}{\\sqrt{36+9+4}} = \\frac{20}{7}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q20",
          "sourceTag": "DU A 09-10",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "$\\vec{A} = \\hat{i}+2\\hat{j}+\\hat{k}$ ভেক্টরটির $\\vec{B} = \\hat{i}+\\hat{j}$ ভেক্টর অভিমুখে অংশক কত?",
          "options": [
            "3",
            "6",
            "3/√2",
            "√7/2"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "$\\vec{A} \\cdot \\hat{B} = (\\hat{i}+2\\hat{j}+\\hat{k}) \\cdot \\frac{\\hat{i}+\\hat{j}}{\\sqrt{2}} = \\frac{3}{\\sqrt{2}}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q21",
          "sourceTag": "RU H 13-14",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "সমকোণী ত্রিভুজের সমকোণের সন্নিহিত বাহুর লম্ব অভিক্ষেপ কত?",
          "options": [
            "অসীম",
            "শুন্য",
            "1",
            "10"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "সমকোণ সংলগ্ন বাহু দুটি পরস্পর লম্ব ($\\theta = 90^\\circ$), তাই একটি বাহুর ওপর অন্যটির লম্ব অভিক্ষেপ $= \\text{বাহুর দৈর্ঘ্য} \\times \\cos 90^\\circ = 0$।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q22",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "একটি নৌকা অনুভমিকের সাথে θ কোণ উৎপন্ন করে F বল দ্বারা গুন টানা হলে অনুভূমিক উপাংশের মান কত হবে?",
          "options": [
            "F sinθ",
            "F tanθ",
            "F cosθ",
            "F cotθ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "আনুভূমিক উপাংশ $F\\cos\\theta$, উলম্ব উপাংশ $F\\sin\\theta$।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q23",
          "sourceTag": "RU F 14-15",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "10 একক মানের একটি ভেক্টরকে দুটি লম্ব উপাংশে বিভক্ত করায় একটির মান 8 একক পাওয়া গেল। অপরটির মান কত?",
          "options": [
            "4 একক",
            "5 একক",
            "6 একক",
            "7 একক"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "$10^2 = 8^2 + x^2 \\Rightarrow x^2 = 36 \\Rightarrow x = 6$ একক।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q24",
          "sourceTag": "RU F 12-13",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        },
        {
          "typeId": 10206,
          "prompt": "$A = \\hat{i} + 2\\hat{j} + \\hat{k}$ ভেক্টরটির $B= \\hat{i}+\\hat{j}$ ভেক্টর অভিমুখে অভিক্ষেপ কত?",
          "options": [
            "√2/3",
            "3",
            "3/√2",
            "None"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "উপাংশ, বিভাজন ও অভিক্ষেপ",
            "whyThisValue": "$\\frac{\\overrightarrow{\\mathrm{A}} \\cdot \\overrightarrow{\\mathrm{B}}}{|\\overrightarrow{\\mathrm{B}}|}=\\frac{1+2+0}{\\sqrt{1^{2}+1^{2}}}=\\frac{3}{\\sqrt{2}}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t6:q25",
          "sourceTag": "DU A 00-01",
          "formulaIndex": 0,
          "formulaLabel": "উপাংশ, বিভাজন ও অভিক্ষেপ"
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "ch02-vector:t7",
      "title": "ক্ষেত্রফল আয়তন",
      "questions": [
        {
          "typeId": 10207,
          "prompt": "একটি সামন্তরিকের কর্ণ দুইটি যথাক্রমে $\\overrightarrow{\\mathrm{A}}=3 \\hat{\\mathrm{i}}-\\hat{\\mathrm{j}}+2 \\hat{\\mathrm{k}}$ ও $\\overrightarrow{\\mathrm{B}}=\\hat{\\mathrm{i}}-2 \\hat{\\mathrm{j}}+4 \\hat{\\mathrm{k}}$ হলে, সামন্তরিকের ক্ষেত্রফল কত?",
          "options": [
            "5.59",
            "6.87",
            "7.83",
            "8.79"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল আয়তন",
            "whyThisValue": "$\\overrightarrow{\\mathrm{A}} \\times \\overrightarrow{\\mathrm{B}} = -10\\hat{j} - 5\\hat{k}$, $\\frac{1}{2}|\\vec{A} \\times \\vec{B}| = \\frac{1}{2}\\sqrt{100+25} = 5.59$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t7:q1",
          "sourceTag": "KhU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল আয়তন"
        },
        {
          "typeId": 10207,
          "prompt": "The three vectors are $: \\vec{A}=3 \\hat{i}+2 \\hat{j}+\\hat{k} ; \\vec{B}=\\hat{i}+2 \\hat{j}+3 \\hat{k}, \\overrightarrow{\\mathbf{C}}=\\hat{\\mathbf{i}}+\\hat{\\mathbf{j}}+2 \\hat{\\mathbf{k}}$ . Find $\\overrightarrow{\\mathbf{A}} \\cdot(\\overrightarrow{\\mathbf{B}} \\times \\overrightarrow{\\mathbf{C}})$ ।",
          "options": [
            "8",
            "10",
            "4",
            "54"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল আয়তন",
            "whyThisValue": "$\\vec{B} \\times \\vec{C} = \\hat{i} + \\hat{j} - \\hat{k}$, $\\vec{A} \\cdot (\\vec{B} \\times \\vec{C}) = 3 + 2 - 1 = 4$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t7:q2",
          "sourceTag": "FET 20-21",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল আয়তন"
        },
        {
          "typeId": 10207,
          "prompt": "$\\vec{A} = 4\\hat{i} + 4\\hat{j} + 4\\hat{k}$ & $\\vec{B} = 3\\hat{i} + 2\\hat{j} + 2\\hat{k}$ চিত্রে A ও B একটি ত্রিভুজের সন্নিহিত বাহু হলে ত্রিভুজটির ক্ষেত্রফল কত?",
          "options": [
            "6√2",
            "4√2",
            "8√2",
            "2√2"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল আয়তন",
            "whyThisValue": "$\\vec{A} \\times \\vec{B} = 4\\hat{j} - 4\\hat{k}$, ক্ষেত্রফল $= \\frac{1}{2}|\\vec{A} \\times \\vec{B}| = \\frac{1}{2}\\sqrt{32} = 2\\sqrt{2}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t7:q3",
          "sourceTag": "CU-A 19-20 Set-1",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল আয়তন"
        },
        {
          "typeId": 10207,
          "prompt": "$\\vec{a}=4\\hat{i}-3\\hat{j}+2\\hat{k}$ ও $\\vec{b}=2\\hat{i}-3\\hat{j}+4\\hat{k}$ ভেক্টর দুটি যে সামান্তরিকের সন্নিহিত বাহু, তার ক্ষেত্রফল হবে-",
          "options": [
            "$3\\sqrt{3}$ বর্গ একক",
            "$6\\sqrt{3}$ বর্গ একক",
            "$6\\sqrt{6}$ বর্গ একক",
            "$3\\sqrt{6}$ বর্গ একক"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল আয়তন",
            "whyThisValue": "$\\vec{a}\\times\\vec{b}=-6\\hat{i}-12\\hat{j}-6\\hat{k}$, ক্ষেত্রফল $= \\sqrt{36+144+36} = 6\\sqrt{6}$ বর্গ একক।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t7:q4",
          "sourceTag": "DU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল আয়তন"
        },
        {
          "typeId": 10207,
          "prompt": "যদি $\\vec{A} = \\hat{i} , \\vec{B} = \\hat{j} , \\vec{C} = \\hat{k}$ হয় তবে, $\\vec{A} \\cdot (\\vec{B} \\times \\vec{C}) = ?$",
          "options": [
            "0",
            "1",
            "2",
            "-1"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল আয়তন",
            "whyThisValue": "$\\hat{i} \\cdot (\\hat{j} \\times \\hat{k}) = \\hat{i} \\cdot \\hat{i} = 1$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t7:q5",
          "sourceTag": "CU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল আয়তন"
        },
        {
          "typeId": 10207,
          "prompt": "যদি $\\vec{P}=\\hat{i}-\\hat{j}+\\hat{k}$ এবং $\\vec{Q}=\\hat{i}+\\hat{j}-\\hat{k}$ একটি সামান্তরিকের দুটি সন্নিহিত বাহু নির্দেশ করে, তাহলে উপযুক্ত এককে সামান্তরিকের ক্ষেত্রফল নির্ণয় কর।",
          "options": [
            "$2\\sqrt{2}$",
            "$2$",
            "$1$",
            "$\\sqrt{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল আয়তন",
            "whyThisValue": "$\\vec{P}\\times\\vec{Q}=2\\hat{j}+2\\hat{k}$, ক্ষেত্রফল $=|\\vec{P}\\times\\vec{Q}|=\\sqrt{4+4}=2\\sqrt{2}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t7:q6",
          "sourceTag": "DU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল আয়তন"
        },
        {
          "typeId": 10207,
          "prompt": "a-এর কোন মানের জন্য $2\\hat{i}+\\hat{j}-\\hat{k}, 3\\hat{i}-2\\hat{j}+4\\hat{k}$ এবং $\\hat{i}-3\\hat{j}+a\\hat{k}$ ভেক্টরত্রয় সমতলীয়?",
          "options": [
            "5",
            "4",
            "3",
            "2"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল আয়তন",
            "whyThisValue": "নির্ণায়ক $= 0 \\Rightarrow -7a = -35 \\therefore a = 5$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t7:q7",
          "sourceTag": "RU C 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল আয়তন"
        },
        {
          "typeId": 10207,
          "prompt": "a এর কোন মানের জন্য $2\\hat{i}+\\hat{j}-\\hat{k}$ , $3\\hat{i}-2\\hat{j}+4\\hat{k}$ এবং $\\hat{i}-3\\hat{j}+a\\hat{k}$ ভেক্টরত্রয় সমতলীয়?",
          "options": [
            "5",
            "4",
            "3",
            "2"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল আয়তন",
            "whyThisValue": "ভেক্টরত্রয় সমতলীয় হলে $-7a+35=0 \\Rightarrow a=5$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t7:q8",
          "sourceTag": "DU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল আয়তন"
        },
        {
          "typeId": 10207,
          "prompt": "যদি $\\overrightarrow{AB}=2\\hat{i}+\\hat{j}$ এবং $\\overrightarrow{AC}=3\\hat{i}-\\hat{j}+5\\hat{k}$ হয়, তবে $\\overrightarrow{AB}$ ও $\\overrightarrow{AC}$ -কে সন্নিহিত বাহু ধরে অঙ্কিত সামান্তরিকের ক্ষেত্রফল-",
          "options": [
            "$2\\sqrt{6}$",
            "$3\\sqrt{6}$",
            "$4\\sqrt{6}$",
            "$5\\sqrt{6}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল আয়তন",
            "whyThisValue": "$\\overrightarrow{AB}\\times\\overrightarrow{AC}=5\\hat{i}-10\\hat{j}-5\\hat{k}$, ক্ষেত্রফল $=\\sqrt{25+100+25}=\\sqrt{150}=5\\sqrt{6}$ বর্গ একক",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t7:q9",
          "sourceTag": "DU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল আয়তন"
        },
        {
          "typeId": 10207,
          "prompt": "যে সামান্তরিকের সন্নিহিত বাহু দুটি যথাক্রমে $\\vec{a} = 3 \\hat{i} + \\hat{j} - 2 \\hat{k}$ এবং $\\vec{b} = \\hat{i} - 3 \\hat{j} + 4 \\hat{k}$ তার ক্ষেত্রফল কত?",
          "options": [
            "2√3 বর্গ একক",
            "3√10 বর্গ একক",
            "10√3 বর্গ একক",
            "20√4 বর্গ একক"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল আয়তন",
            "whyThisValue": "$\\vec{a} \\times \\vec{b}=-2 \\hat{i}-14 \\hat{j}-10 \\hat{k}$, $|\\vec{a} \\times \\vec{b}|=\\sqrt{4+196+100}=10\\sqrt{3}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t7:q10",
          "sourceTag": "JU A 13-14 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল আয়তন"
        },
        {
          "typeId": 10207,
          "prompt": "কোন সামন্তরিকের কর্ণদ্বয় $3\\hat{i} + \\hat{j} - 2\\hat{k}$ এবং $\\hat{i} - 3\\hat{j} + 4\\hat{k}$ দ্বারা সূচিত হলে সামন্তরিকটির ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "5√3",
            "4√3",
            "3√3",
            "2√3"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল আয়তন",
            "whyThisValue": "$|\\vec{A} \\times \\vec{B}|=10\\sqrt{3}$, ক্ষেত্রফল $=\\frac{1}{2}|\\vec{A} \\times \\vec{B}| = 5\\sqrt{3}$ বর্গ একক",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t7:q11",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল আয়তন"
        },
        {
          "typeId": 10207,
          "prompt": "$2 \\hat{i}+\\hat{j}-\\hat{k}, 3 \\hat{i}-2 \\hat{j}+4 \\hat{k}$ এবং $\\hat{i}-3 \\hat{j}+a \\hat{k}$ ভেক্টরদ্বয়ের সমতলীয় হলে, 'a' এর মান হবে",
          "options": [
            "4",
            "5",
            "2",
            "3"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ক্ষেত্রফল আয়তন",
            "whyThisValue": "সমতলীয় হলে নির্ণায়ক $= 0 \\Rightarrow -7a = -35 \\therefore a = 5$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t7:q12",
          "sourceTag": "RU F 13-14",
          "formulaIndex": 0,
          "formulaLabel": "ক্ষেত্রফল আয়তন"
        }
      ]
    },
    {
      "typeNumber": 8,
      "typeKey": "ch02-vector:t8",
      "title": "আপেক্ষিক বেগ",
      "questions": [
        {
          "typeId": 10208,
          "prompt": "দুইটি নৌকা 3 একক এবং 4 একক বেগে পরস্পর বিপরীত দিকে চলছে। প্রথম নৌকার সাপেক্ষে দ্বিতীয় নৌকার আপেক্ষিক বেগ কোনটি?",
          "options": [
            "7",
            "5",
            "3",
            "1"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "আপেক্ষিক বেগ",
            "whyThisValue": "(পেজে কোনো ব্যাখ্যা দেওয়া নেই)",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t8:q1",
          "sourceTag": "JU 25-26 (A Unit-Set Q)",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক বেগ"
        },
        {
          "typeId": 10208,
          "prompt": "একজন সাইকেল আরোহী সমতল রাস্তার উপর দিয়ে কত ms বেগে চললে 6 ms-1 বেগের বৃষ্টির ফোঁটা তার গায়ে 60° কোণে পড়বে?",
          "options": [
            "$\\frac{6}{\\sqrt{3}}$",
            "$6\\sqrt{3}$",
            "$\\frac{\\sqrt{3}}{6}$",
            "6"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "আপেক্ষিক বেগ",
            "whyThisValue": "(পেজে কোনো ব্যাখ্যা দেওয়া নেই)",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t8:q2",
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক বেগ"
        },
        {
          "typeId": 10208,
          "prompt": "রেলগাড়িটি 80 কি.মি/ঘণ্টা বেগে চলছে, এর সমান্তরাল একই দিকে একটি বাস 120 কি.মি/ঘণ্টা বেগে চলছে। রেলগাড়ির সাপেক্ষে বাসের আপেক্ষিক বেগ কত?",
          "options": [
            "180 কি.মি/ঘণ্টা",
            "90 কি.মি/ঘণ্টা",
            "10 কি.মি/ঘণ্টা",
            "40 কি.মি/ঘণ্টা"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "আপেক্ষিক বেগ",
            "whyThisValue": "$\\vec{V}_{BR} = \\vec{V}_B - \\vec{V}_R = 120 - 80 = 40$ কি.মি/ঘণ্টা",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t8:q3",
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক বেগ"
        },
        {
          "typeId": 10208,
          "prompt": "ঘন্টায় 40 km বেগে পূর্বদিকে চলমান একটি গাড়ির চালক ঘন্টায় $40\\sqrt{3}$ বেগে একটি ট্রাককে উত্তর দিকে চলতে দেখল। ট্রাকটির প্রকৃত বেগ কত?",
          "options": [
            "60km/h",
            "40km/h",
            "80km/h",
            "$40\\sqrt{3}$ km/h"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "আপেক্ষিক বেগ",
            "whyThisValue": "$V_T = \\sqrt{V_{TC}^2 + V_C^2} = \\sqrt{(40\\sqrt{3})^2 + 40^2} = \\sqrt{4800 + 1600} = 80 \\text{ km/h}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t8:q4",
          "sourceTag": "RU C 21-22 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক বেগ"
        },
        {
          "typeId": 10208,
          "prompt": "উত্তর - পূর্ব দিকে 10 km/hr বেগে অগ্রসরমান একটি জাহাজের যাত্রীর কাছে মনে হয় যে বাতাস উত্তর দিক থেকে ঘন্টায় 10√2 km/hr বেগে প্রবাহিত হচ্ছে। বাতাসের সঠিক গতিবেগ এবং দিক কোনটি?",
          "options": [
            "10 km/hr দক্ষিণ-পূর্ব",
            "11 km/hr দক্ষিণ-পশ্চিম",
            "√124 km/hr উত্তর-পূর্ব দিকে",
            "9√2 km/hr দক্ষিণ-পূর্ব"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "আপেক্ষিক বেগ",
            "whyThisValue": "$\\vec{V}s=5\\sqrt{2}\\hat{i}+5\\sqrt{2}\\hat{j}$, $\\vec{V}{ws}=-10\\sqrt{2}\\hat{j}$। $\\vec{V}w=\\vec{V}{ws}+\\vec{V}_s=5\\sqrt{2}\\hat{i}-5\\sqrt{2}\\hat{j}$, $|\\vec{V}_w|=10\\text{ km/hr}$ দক্ষিণ-পূর্ব দিকে।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t8:q5",
          "sourceTag": "RU C 11-12",
          "formulaIndex": 0,
          "formulaLabel": "আপেক্ষিক বেগ"
        }
      ]
    },
    {
      "typeNumber": 9,
      "typeKey": "ch02-vector:t9",
      "title": "বৃষ্টি, গাড়ি ও মানুষ",
      "questions": [
        {
          "typeId": 10209,
          "prompt": "বৃষ্টি উলম্বভাবে নিচে $3\\text{ ms}^{-1}$ বেগে পড়ছে। বাতাস উত্তর থেকে দক্ষিণে $\\sqrt{3}\\text{ ms}^{-1}$ বেগে বইছে। ছাতা উলম্ব দিকের সাথে কত কোণে ধরে চলতে হবে?",
          "options": [
            "$30^\\circ$",
            "$45^\\circ$",
            "$60^\\circ$",
            "$120^\\circ$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বৃষ্টি, গাড়ি ও মানুষ",
            "whyThisValue": "(পেজে কোনো ব্যাখ্যা দেওয়া নেই)",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t9:q1",
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "formulaIndex": 0,
          "formulaLabel": "বৃষ্টি, গাড়ি ও মানুষ"
        },
        {
          "typeId": 10209,
          "prompt": "4ms-1 বেগে গমন কালে একজন লোক 6ms-1 বেগে লম্বভাবে পতিত বৃষ্টির সম্মুখীন হল।বৃষ্টি থেকে রক্ষা পেতে হলে লোকটিকে কত কোণে ছাতা ধরতে হবে??",
          "options": [
            "43.7°",
            "33.7°",
            "23.7°",
            "33.2°"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বৃষ্টি, গাড়ি ও মানুষ",
            "whyThisValue": "$\\theta=\\tan ^{-1}\\left(\\frac{4}{6}\\right)=33.7^{\\circ}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t9:q2",
          "sourceTag": "CU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "বৃষ্টি, গাড়ি ও মানুষ"
        },
        {
          "typeId": 10209,
          "prompt": "বৃষ্টি চলাকালীন সময়ে একজন লোক 15 মি./সে. বেগে চলছে। যদি বৃষ্টি 15 মি./সে. বেগে খাড়া নিচের দিকে পড়ে, তবে বৃষ্টি থেকে বাঁচতে হলে ঐ লোকটিকে আনুভূমিকের সাথে কত ডিগ্রী কোণে ছাতা ধরতে হবে?",
          "options": [
            "90",
            "60",
            "45",
            "30"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বৃষ্টি, গাড়ি ও মানুষ",
            "whyThisValue": "$\\tan\\theta = \\frac{15\\sin 90^\\circ}{15 + 15\\cos 90^\\circ} = 1 \\Rightarrow \\theta = 45^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t9:q3",
          "sourceTag": "RU C 16-17",
          "formulaIndex": 0,
          "formulaLabel": "বৃষ্টি, গাড়ি ও মানুষ"
        }
      ]
    },
    {
      "typeNumber": 10,
      "typeKey": "ch02-vector:t10",
      "title": "নদী ও নৌকা",
      "questions": [
        {
          "typeId": 10210,
          "prompt": "স্রোতযুক্ত নদীতে সর্বনিম্ন সময়ে ওপারে যেতে স্রোতের সাথে কীভাবে নৌকা চালনা করতে হবে?",
          "options": [
            "$45^{\\circ}$",
            "$60^{\\circ}$",
            "$90^{\\circ}$",
            "$120^{\\circ}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নদী ও নৌকা",
            "whyThisValue": "$t = \\frac{d}{v \\sin\\theta}$ ; $t$ সর্বনিম্ন হবে যখন $\\sin\\theta = 1$ বা $\\theta = 90^{\\circ}$ হবে।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t10:q1",
          "sourceTag": "BUP FST 24-25",
          "formulaIndex": 0,
          "formulaLabel": "নদী ও নৌকা"
        },
        {
          "typeId": 10210,
          "prompt": "In stagnant water the speed of the boat is $13 \\mathrm{~km} / \\mathrm{hr}$ , if the speed of the current is $4 \\mathrm{~km} / \\mathrm{hr}$ , then how long will it take for the boat to cross 68 km towards the current?",
          "options": [
            "$2 \\mathrm{hr}$",
            "$3 \\mathrm{hr}$",
            "$4 \\mathrm{hr}$",
            "$5 \\mathrm{hr}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "নদী ও নৌকা",
            "whyThisValue": "সময় $=\\frac{68}{13+4}=\\frac{68}{17}=4 \\mathrm{hr}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t10:q2",
          "sourceTag": "FET 22-23",
          "formulaIndex": 0,
          "formulaLabel": "নদী ও নৌকা"
        },
        {
          "typeId": 10210,
          "prompt": "একজন সাঁতারুর বেগ $2\\text{ kmh}^{-1}$ , নদীতে স্রোতের বেগ $1\\text{ kmh}^{-1}$ এবং নদীটি সরলরেখা বরাবর প্রবহমান। নদীটি 100 m প্রশস্ত হলে নদীর এপার থেকে ওপারে লম্ব বরাবর যেতে সাঁতারুকে স্রোতের সাথে কত ডিগ্রি কোণে সাঁতার কাটতে হবে?",
          "options": [
            "$30^\\circ$",
            "$45^\\circ$",
            "$60^\\circ$",
            "$120^\\circ$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নদী ও নৌকা",
            "whyThisValue": "(পেজে কোনো ব্যাখ্যা দেওয়া নেই)",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t10:q3",
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "formulaIndex": 0,
          "formulaLabel": "নদী ও নৌকা"
        },
        {
          "typeId": 10210,
          "prompt": "একটি নদীর প্রস্থ d, নদীর স্রোতের বেগ a এবং নৌকার বেগ b (b>a)। ন্যূনতম দূরত্বে নদী পার হতে নৌকার কত সময় লাগবে?",
          "options": [
            "$d/\\sqrt{b^2 - a^2}$",
            "$d/\\sqrt{b^2 + a^2}$",
            "$d\\sqrt{b^2 - a^2}$",
            "$d\\sqrt{b^2 + a^2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "নদী ও নৌকা",
            "whyThisValue": "(পেজে কোনো ব্যাখ্যা দেওয়া নেই)",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t10:q4",
          "sourceTag": "RU C 25-26 (Shift-2)",
          "formulaIndex": 0,
          "formulaLabel": "নদী ও নৌকা"
        },
        {
          "typeId": 10210,
          "prompt": "এক ব্যক্তি 450 মিটার চওড়া একটি স্রোতহীন নদী সাঁতার দিয়ে ঠিক সোজাসুজি ভাবে 15 মিনিটে পার হলে সাঁতারুর বেগ কত?",
          "options": [
            "$\\frac{1}{2}\\text{ km h}^{-1}$",
            "$\\frac{9}{5}\\text{ km h}^{-1}$",
            "$3\\text{ km h}^{-1}$",
            "$\\frac{9}{2}\\text{ km h}^{-1}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নদী ও নৌকা",
            "whyThisValue": "(পেজে কোনো ব্যাখ্যা দেওয়া নেই)",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t10:q5",
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "formulaIndex": 0,
          "formulaLabel": "নদী ও নৌকা"
        },
        {
          "typeId": 10210,
          "prompt": "এক ব্যক্তি স্রোতের √2 গুণ বেগে সাঁতার কাটতে পারে। যাত্রার স্থান হতে নদীর ঠিক বিপরীত পাড়ে পৌঁছাতে হলে তাকে কোন দিকে সাঁতার দিতে হবে?",
          "options": [
            "120°",
            "135°",
            "90°",
            "45°"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নদী ও নৌকা",
            "whyThisValue": "$\\sqrt{2}u\\cos\\alpha + u = 0 \\Rightarrow \\cos\\alpha = -\\frac{1}{\\sqrt{2}} \\therefore \\alpha = 135^\\circ$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t10:q6",
          "sourceTag": "CU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "নদী ও নৌকা"
        },
        {
          "typeId": 10210,
          "prompt": "1500m প্রশস্ত একটি নদী ঘন্টায় 5km/h বেগে প্রবাহিত হচ্ছে। একজন সাঁতারু ঘন্টায় 6km/h বেগে সাঁতার কেটে ন্যূনতম কত সময়ে নদীটি পার হতে পারবে?",
          "options": [
            "10min",
            "15min",
            "45sec",
            "27min"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নদী ও নৌকা",
            "whyThisValue": "$t_{min}=\\frac{d}{v} = \\frac{1.5\\text{ km}}{6\\text{ km/h}} = 0.25\\text{ h} = 15\\text{ min}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t10:q7",
          "sourceTag": "CU-A 19-20 Set-1",
          "formulaIndex": 0,
          "formulaLabel": "নদী ও নৌকা"
        },
        {
          "typeId": 10210,
          "prompt": "একজন সাতারু স্রোতের বেগের √2 গুন বেগে সাঁতরিয়ে একটি নদী সোজাসুজি পার হতে চায়। স্রোতের সাথে কত কোণে সাঁতার দিলে সে সফল হবে?",
          "options": [
            "90°",
            "150°",
            "105°",
            "135°"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নদী ও নৌকা",
            "whyThisValue": "$\\theta =\\cos ^{-1}\\left(-\\frac{u}{\\sqrt{2} u}\\right) = 135^{\\circ}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t10:q8",
          "sourceTag": "RU C 17-18",
          "formulaIndex": 0,
          "formulaLabel": "নদী ও নৌকা"
        },
        {
          "typeId": 10210,
          "prompt": "একজন সাঁতারু নদীর স্রোতের সাথে সমকোণে যাত্রা শুরু করলো এবং নদীর তীর বরাবর 500 মিটার দূরে পৌঁছে । সাতারুর বেগ স্রোতের বেগের দ্বিগুণ হলে,নদীর প্রস্থ কত?",
          "options": [
            "0.5 কিমি",
            "1 কিমি",
            "2 কিমি",
            "4 কিমি"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "নদী ও নৌকা",
            "whyThisValue": "$\\frac{500}{u} = \\frac{d}{2u} \\Rightarrow d = 1000 \\text{ m} = 1 \\text{ km}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t10:q9",
          "sourceTag": "RU C 16-17",
          "formulaIndex": 0,
          "formulaLabel": "নদী ও নৌকা"
        },
        {
          "typeId": 10210,
          "prompt": "স্রোত না থাকলে একটি ছেলে 5 মিনিটে সাঁতার কেটে সোজাসুজিভাবে 80 মিটার প্রশস্ত একটি খাল পার হতে পারে এবং স্রোত থাকলে তার দ্বিগুণ সময় লাগে। স্রোতের বেগ-",
          "options": [
            "$15\\ \\text{m min}^{-1}$",
            "$12\\ \\text{m min}^{-1}$",
            "$16.5\\ \\text{m min}^{-1}$",
            "$13.86\\ \\text{m min}^{-1}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "নদী ও নৌকা",
            "whyThisValue": "$v = \\frac{80}{5} = 16,\\mathrm{m,min^{-1}}$, $10 = \\frac{80}{\\sqrt{16^2 - u^2}} \\Rightarrow u = \\sqrt{192} = 13.86,\\mathrm{m,min^{-1}}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t10:q10",
          "sourceTag": "DU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "নদী ও নৌকা"
        }
      ]
    },
    {
      "typeNumber": 11,
      "typeKey": "ch02-vector:t11",
      "title": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল",
      "questions": [
        {
          "typeId": 10211,
          "prompt": "যদি $\\vec{F} = (2x + y)\\hat{i} + (x - 3y)\\hat{j} + (4z)\\hat{k}$ হয়, তবে তার ডাইভারজেন্স কত?",
          "options": [
            "3",
            "6",
            "-5",
            "-1"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল",
            "whyThisValue": "(পেজে কোনো ব্যাখ্যা দেওয়া নেই)",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t11:q1",
          "sourceTag": "GST A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল"
        },
        {
          "typeId": 10211,
          "prompt": "অবস্থান ভেক্টর $\\vec{r} = 3x\\hat{i} + 2y\\hat{j} + 4z\\hat{k}$ এর ডাইভারজেন্স কত?",
          "options": [
            "$9$",
            "$24$",
            "$5$",
            "$9xyz$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল",
            "whyThisValue": "$\\vec{\\nabla} \\cdot \\vec{r} = 3 + 2 + 4 = 9$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t11:q2",
          "sourceTag": "BUP FST 24-25, COU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল"
        },
        {
          "typeId": 10211,
          "prompt": "একটি সংরক্ষণশীল $\\vec{F}$ এর জন্য কোন সম্পর্কটি সঠিক?",
          "options": [
            "$\\nabla \\cdot \\vec{F}$",
            "$\\nabla \\times \\vec{F} = 0$",
            "$\\nabla \\cdot \\vec{F} \\neq 0$",
            "$\\nabla \\times \\vec{F} \\neq 0$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল",
            "whyThisValue": "(পেজে কোনো ব্যাখ্যা দেওয়া নেই)",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t11:q3",
          "sourceTag": "Jnu A 24-25(Shift-2)",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল"
        },
        {
          "typeId": 10211,
          "prompt": "অবস্থান ভেক্টর $\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}$ এর কার্ল $(\\nabla \\times \\vec{r})$ কত?",
          "options": [
            "3",
            "$\\hat{i} + \\hat{j} + \\hat{k}$",
            "0",
            "$x+y+z$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল",
            "whyThisValue": "(পেজে কোনো ব্যাখ্যা দেওয়া নেই)",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t11:q4",
          "sourceTag": "RU C 25-26 (Shift-2)",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল"
        },
        {
          "typeId": 10211,
          "prompt": "$x=e^{-2 t}, y=2 \\cos 3 t$ এবং $z=2 \\sin 2 t$ দ্বারা বর্ণিত বক্রপথে একটি কণা ভ্রমণ করে। $t=0 \\mathrm{~s}$ সময়ে কণাটির বেগ কত হবে?",
          "options": [
            "$-2 \\hat{\\imath}+4 \\hat{k}$",
            "$-2 \\hat{\\imath}-6 \\hat{\\jmath}+4 \\hat{k}$",
            "$-\\hat{\\imath}+2 \\hat{\\imath}$",
            "$2 \\hat{\\imath}+6 \\hat{\\jmath}+4 \\hat{k}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল",
            "whyThisValue": "$\\vec{v}=-2 e^{-2 t} \\hat{i}-6 \\sin 3 t \\hat{j}+4 \\cos 2 t \\hat{k} \\therefore \\vec{v}(t=0)=-2 \\hat{i}+4 \\hat{k}$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t11:q5",
          "sourceTag": "DU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল"
        },
        {
          "typeId": 10211,
          "prompt": "If $A=2 x^{2} i+3 y z j-x z^{2} k$ , and $\\Delta \\varphi=-3 x^{2} i-x^{3} j+2 k$ , which of the following is equal to $A \\cdot \\Delta \\varphi$ at point $(1,1,-1)$",
          "options": [
            "$5$",
            "$-5$",
            "$1$",
            "$-1$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল",
            "whyThisValue": "$A \\cdot \\Delta \\varphi = -6x^4 - 3x^3 yz - 2xz^2$; $(1,1,-1)$ বিন্দুতে $= -6 + 3 - 2 = -5$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t11:q6",
          "sourceTag": "FET 21-22",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল"
        },
        {
          "typeId": 10211,
          "prompt": "কোন গ্যাসীয় পদার্থের আয়তন V। $\\vec{\\nabla} \\cdot \\vec{V}$ ধনাত্মক হলে-",
          "options": [
            "ঘনত্ব ও আয়তন উভয়ই বৃদ্ধি পায়",
            "ঘনত্ব কমে, আয়তন বৃদ্ধি পায়",
            "ঘনত্ব ও আয়তন উভয়ই কমে যায়",
            "আয়তন কমে কিন্তু ঘনত্ব বৃদ্ধি পায়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল",
            "whyThisValue": "$\\vec{\\nabla} \\cdot \\vec{V}$ এর মান ধনাত্মক হওয়া মানে গ্যাসীয় পদার্থটির আয়তন বৃদ্ধি পায়, ঘনত্ব হ্রাস পায়।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t11:q7",
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল"
        },
        {
          "typeId": 10211,
          "prompt": "অবস্থান ভেক্টর $\\vec{r} = x\\hat{i} - y\\hat{j} + z\\hat{k}$ হলে, এর ডাইভারজেন্স কত?",
          "options": [
            "1",
            "2",
            "3",
            "4"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল",
            "whyThisValue": "$\\text{div},\\vec{r} = 1 - 1 + 1 = 1$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t11:q8",
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল"
        },
        {
          "typeId": 10211,
          "prompt": "অবস্থান ভেক্টর $\\vec{r}=3 x \\hat{i}-2 y \\hat{j}+4 z \\hat{k}$ হলে, $\\vec{\\nabla} \\cdot \\vec{r}=$ ?",
          "options": [
            "9",
            "5",
            "10",
            "12"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল",
            "whyThisValue": "$\\vec{\\nabla} \\cdot \\vec{r} = 3 - 2 + 4 = 5$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t11:q9",
          "sourceTag": "CU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল"
        },
        {
          "typeId": 10211,
          "prompt": "যদি $\\vec{r} = x \\hat{i} + y \\hat{j} + z \\hat{k}$ হয়, তবে $\\vec{\\nabla} \\cdot \\vec{r}$ কত?",
          "options": [
            "3",
            "0",
            "1",
            "2"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল",
            "whyThisValue": "$\\vec{\\nabla} \\cdot \\vec{r} = 1 + 1 + 1 = 3$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t11:q10",
          "sourceTag": "JU A 21-22 SET F",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল"
        },
        {
          "typeId": 10211,
          "prompt": "যদি $\\vec{\\nabla} \\times \\vec{A} = 0$ , তবে $\\vec{A}$ = ?",
          "options": [
            "Solenoidal",
            "Irrotational",
            "Curl",
            "Laplacian"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল",
            "whyThisValue": "একটি ভেক্টরের কার্ল শূন্য হলে ভেক্টরটি অঘূর্ণনশীল (Irrotational)।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t11:q11",
          "sourceTag": "RU H 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল"
        },
        {
          "typeId": 10211,
          "prompt": "একটি বিন্দু বস্তুর অবস্থান হলো $\\vec{r} = 4 t \\hat{i} + 6 t^{2} \\hat{j}$ এখানে t হচ্ছে সময়। t= 0 সময়ে বস্তুটির ত্বরনের মান কত?",
          "options": [
            "4",
            "6",
            "8",
            "12"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল",
            "whyThisValue": "$\\vec{v} = 4\\hat{i} + 12t\\hat{j}$, $\\vec{a} = 12\\hat{j} \\therefore |\\vec{a}| = 12$",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t11:q12",
          "sourceTag": "RU H 14-15",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল"
        },
        {
          "typeId": 10211,
          "prompt": "কোনো ভেক্টর ক্ষেত্রের কার্ল-এর ডাইভারজেন্স (অপসারিতা) কত?",
          "options": [
            "শূন্য",
            "অসীম",
            "সসীম",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল",
            "whyThisValue": "যেকোনো ভেক্টর ক্ষেত্র $\\vec{A}$ এর জন্য $\\vec{\\nabla}\\cdot(\\vec{\\nabla}\\times\\vec{A})=0$, অর্থাৎ কার্ল-এর ডাইভারজেন্স সবসময় শূন্য।",
            "steps": []
          },
          "signature": "fullmd:ch02-vector:t11:q13",
          "sourceTag": "RU G 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ভেক্টর ক্যালকুলাস, গ্রডিয়েন্ট, ডাইভারজেন্স ও কার্ল"
        }
      ]
    }
  ]
};
