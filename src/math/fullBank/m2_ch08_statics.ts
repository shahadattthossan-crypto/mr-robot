import type { FullBankChapterData } from '../../physics/fullBank/types';

export const FULL_BANK_M2_CH08_STATICS: FullBankChapterData = {
  "subject": "math",
  "paper": 2,
  "chapterNumber": 8,
  "chapterId": "math-p2-ch08-statics",
  "chapterNameBn": "স্থিতিবিদ্যা",
  "sourceKind": "full-md",
  "totalMcqCount": 87,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "math-p2-ch08-statics:t1",
      "mappedTypeId": 40801,
      "title": "দুইটি বলের লব্ধির মান ও কোণ",
      "questions": [
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q1",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "কোন একটি বিন্দুতে 3p এবং 2p দুইটি বলের লব্ধি R; প্রথম বলটির মান দ্বিগুন করলে লব্ধির মানও দ্বিগুন হয়। বলদ্বয়ের অন্তর্গত কোণ কত?",
          "options": [
            "π/3",
            "π/6",
            "2π/3",
            "5π/6d"
          ],
          "correctIndex": 2,
          "sourceTag": "KhU Unit-A 2025-26, KhU A 25-26",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "2π/3।",
            "steps": [
              "প্রদত্ত মানসমূহ: প্রথম বল, $P_1 = 3p$ দ্বিতীয় বল, $P_2 = 2p$ লব্ধি বল, $R$ ধরি, বলদ্বয়ের অন্তর্গত কোণ $\\alpha$ সূত্র: আমরা জানি, লব্ধির সূত্র হলো: $R^2 = P_1^2 + P_2^2 + 2P_1P_2\\cos\\alpha$ প্রথম ক্ষেত্রে: $R^2 = (3p)^2 + (2p)^2 + 2(3p)(2p)\\cos\\alpha$R^2 = 9p^2 + 4p^2 + 12p^2\\cos\\alpha$R^2 = 13p^2 + 12p^2\\cos\\alpha \\quad...(i)$ দ্বিতীয় ক্ষেত্রে: প্রথম বলের মান দ্বিগুণ করলে, $P_1' = 2 \\times 3p = 6p$ লব্ধির মান দ্বিগুণ হলে, $R' = 2R$(2R)^2 = (6p)^2 + (2p)^2 + 2(6p)(2p)\\cos\\alpha$4R^2 = 36p^2 + 4p^2 + 24p^2\\cos\\alpha$ $4R^2 = 40p^2 + 24p^2\\cos\\alpha \\quad...(ii)$ এখন, $(i)$ নং সমীকরণ থেকে $R^2$ এর মান $(ii)$ নং সমীকরণে বসিয়ে পাই: $4(13p^2 + 12p^2\\cos\\alpha) = 40p^2 + 24p^2\\cos\\alpha$52p^2 + 48p^2\\cos\\alpha = 40p^2 + 24p^2\\cos\\alpha$48p^2\\cos\\alpha - 24p^2\\cos\\alpha = 40p^2 - 52p^2$24p^2\\cos\\alpha = -12p^2$24\\cos\\alpha = -12$\\cos\\alpha = -\\frac{12}{24}$\\cos\\alpha = -\\frac{1}{2}$ আমরা জানি, $\\cos(2\\pi/3) = -1/2$ অতএব, $\\alpha = \\arccos(-\\frac{1}{2})$ $\\alpha = \\frac{2\\pi}{3}$ সমাধান: বলদ্বয়ের অন্তর্গত কোণ হলো $\\frac{2\\pi}{3}$ । সঠিক উত্তর: (গ) $2\\pi/3$ (শুদ্ধি নোট: অপশন (ঘ)-এ 5π/6d মুদ্রণত্রুটি রয়েছে; সঠিক রূপ 5π/6। মূল গাণিতিক উত্তর (গ) $2\\pi/3$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q2",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "2 N এবং 5 N মানের দুইটি বল একই রেখায় একই দিকে ক্রিয়ারত। উহাদের সর্বাধিক লব্ধি হবে-",
          "options": [
            "7 N",
            "3N",
            "$\\sqrt{29}$",
            "5N"
          ],
          "correctIndex": 0,
          "sourceTag": "KhU B 25-26",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "7 N।",
            "steps": [
              "যখন দুইটি বল একই রেখায় এবং একই দিকে ক্রিয়া করে, তখন তাদের লব্ধি হবে বলগুলির যোগফলের সমান। এখানে দুইটি বলের মান হলো $2 \\text{ N}$ এবং $5 \\text{ N}$ । সুতরাং, লব্ধি বল $R = 2 \\text{ N} + 5 \\text{ N} = 7 \\text{ N}$ ।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q3",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "6 N ওজনবিশিষ্ট বস্তুকে একটি আনুভূমিক বল ও অপরটি 30° কোণে ক্রিয়া করে সাম্যাবস্থায় থাকে । আনুভূমিক বলটি কত?",
          "options": [
            "$6 \\sqrt{3}$",
            "$6$",
            "$12$",
            "$18$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$6 \\sqrt{3}$।",
            "steps": [
              "ধরি, আনুভূমিক বলটি F এবং বস্তুর ওজন W = 6 N। অপর বলটি P, যা আনুভূমিকের সাথে 30° কোণে ক্রিয়া করে। বস্তুটি সাম্যাবস্থায় থাকার কারণে বলগুলোর উল্লম্ব উপাংশ এবং আনুভূমিক উপাংশগুলো একে অপরকে বাতিল করবে। উল্লম্ব উপাংশগুলোর ভারসাম্য থেকে আমরা পাই: $P \\sin 30^\\circ = W$P \\cdot \\frac{1}{2} = 6$P = 12 \\text{ N}$ এখন আনুভূমিক উপাংশগুলোর ভারসাম্য থেকে আমরা পাই: $F = P \\cos 30^\\circ$F = 12 \\cdot \\frac{\\sqrt{3}}{2}$F = 6\\sqrt{3} \\text{ N}$ সুতরাং, আনুভূমিক বলটি হবে $6\\sqrt{3}$ N।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q4",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "একটি বস্তুকে 50 N বল দ্বারা পশ্চিম দিকে এবং 20 N বল দ্বারা উত্তর দিকে টানা হচ্ছে। লব্ধি বলের মান কত হবে?",
          "options": [
            "53.85 N",
            "63.85 N",
            "43.85 N",
            "50.85 N"
          ],
          "correctIndex": 0,
          "sourceTag": "FET 23-24",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "53.85 N।",
            "steps": [
              "$R=\\sqrt{(50)^{2}+(20)^{2}}=53.85 \\mathrm{~N}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q5",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "3N ও 5N মানের দুইটি বল এক বিন্দুতে পরস্পর বিপরীত দিকে ক্রিয়া করে। তাদের লব্ধির মান হবে-",
          "options": [
            "2N",
            "8N",
            "10 N",
            "12 N"
          ],
          "correctIndex": 0,
          "sourceTag": "CU A 25-26",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "2N।",
            "steps": [
              "যখন দুইটি বল $F_1$ এবং $F_2$ একই বিন্দুতে পরস্পর বিপরীত দিকে ক্রিয়া করে, তখন তাদের লব্ধির মান হয় তাদের মানের পার্থক্যের সমান। অর্থাৎ, $R = |F_2 - F_1|$ এখানে, বলের মানগুলি হলো $F_1 = 3N$ এবং $F_2 = 5N$ । সুতরাং, লব্ধির মান হবে: $R = |5N - 3N| = 2N$ অতএব, লব্ধির মান হলো $2N$ ।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q6",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "একটি বিন্দুতে দুটি বল 60° কোণে ক্রিয়াশীল। বৃহত্তর বলটির মান 12 N এবং তাদের লব্ধি ক্ষুদ্রতর বলটির সাথে লম্ব হলে ক্ষুদ্রতর বলটির মান কত?",
          "options": [
            "43 N",
            "6N",
            "8N",
            "63 N"
          ],
          "correctIndex": 1,
          "sourceTag": "JnU A 25-26",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "6N।",
            "steps": [
              "প্রদত্ত মানসমূহ: দুটি বলের মধ্যবর্তী কোণ, $\\alpha = 60^\\circ$ বৃহত্তর বল, $P = 12 \\text{ N}$ লব্ধি ক্ষুদ্রতর বলের সাথে লম্ব, অর্থাৎ, $\\theta = 90^\\circ$ ক্ষুদ্রতর বল, $Q = ?$ সূত্র: আমরা জানি, লব্ধির দিক নির্ণয়ের সূত্র, $\\tan\\theta = \\frac{P \\sin\\alpha}{Q + P \\cos\\alpha}$ সমাধান: $\\tan 90^\\circ = \\frac{12 \\sin 60^\\circ}{Q + 12 \\cos 60^\\circ}$ যেহেতু $\\tan 90^\\circ$ অসংজ্ঞায়িত, এর অর্থ হলো, হরের মান শূন্য হবে। সুতরাং, $Q + 12 \\cos 60^\\circ = 0$Q + 12 \\times \\frac{1}{2} = 0$Q + 6 = 0$ $Q = -6 \\text{ N}$ বলের মান ঋণাত্মক হতে পারে না, এটি কেবল দিক নির্দেশ করে। যেহেতু ক্ষুদ্রতর বলের সাথে লব্ধি লম্ব, এর অর্থ হল লব্ধি এবং ক্ষুদ্রতর বলের মধ্যবর্তী কোণ 90 ডিগ্রি। এক্ষেত্রে Q ধনাত্মক হবে। সুতরাং, ক্ষুদ্রতর বলের মান, $Q = 6 \\text{ N}$ (শুদ্ধি নোট: গাণিতিক/ভৌতভাবে অসম্ভব প্রশ্ন — সূক্ষ্মকোণ $\\alpha = 60^\\circ$ কোণে ক্রিয়ারত দুইটি বলের লব্ধি কখনোই কোনো বলের সাথে লম্ব হতে পারে না; $Q + 12\\cos 60^\\circ = 0 \\Rightarrow Q = -6\\text{ N}$ (ঋণাত্মক)। মধ্যবর্তী কোণ $120^\\circ$ হলে $Q = 6\\text{ N}$ হতো। এছাড়া অপশন (ক) 43 N ও (ঘ) 63 N যথাক্রমে $4\\sqrt{3}\\text{ N}$ ও $6\\sqrt{3}\\text{ N}$-এর OCR মুদ্রণত্রুটি।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q7",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "3P ও 2P বলদ্বয়ের লব্ধি R, প্রথম বলটিকে দ্বিগুণ করলে লব্ধির পরিমাণও দ্বিগুণ হয়। বলদ্বয়ের অন্তর্গত কোণের মান কত?",
          "options": [
            "300",
            "600",
            "1200",
            "1500"
          ],
          "correctIndex": 2,
          "sourceTag": "KhU B Unit 24-25",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "1200।",
            "steps": [
              "যদি দুটি বল 3P এবং 2P-এর লব্ধি R হয় এবং প্রথম বলটিকে (3P) দ্বিগুণ করলে লব্ধির পরিমাণও দ্বিগুণ হয়, তবে বলদ্বয়ের অন্তর্গত কোণ হবে 120°। আমরা লব্ধির সূত্র ব্যবহার করে এই মানটি বের করতে পারি। প্রথমত, দুটি বলের লব্ধির সূত্র হলো: $R^2 = P_1^2 + P_2^2 + 2P_1 P_2 \\cos\\alpha$ এখানে, $P_1 = 3P$ এবং $P_2 = 2P$ । তাহলে প্রথম ক্ষেত্রে লব্ধি R-এর জন্য সমীকরণটি হবে: $R^2 = (3P)^2 + (2P)^2 + 2(3P)(2P) \\cos\\alpha$R^2 = 9P^2 + 4P^2 + 12P^2 \\cos\\alpha$R^2 = 13P^2 + 12P^2 \\cos\\alpha \\quad \\ldots (1)$ এখন, যদি প্রথম বলটিকে দ্বিগুণ করা হয়, তবে $P_1$ হবে $2 \\times 3P = 6P$ । এই ক্ষেত্রে লব্ধির পরিমাণও দ্বিগুণ হয়, অর্থাৎ $R' = 2R$ । দ্বিতীয় ক্ষেত্রে লব্ধি $R'$ এর জন্য সমীকরণটি হবে: $(2R)^2 = (6P)^2 + (2P)^2 + 2(6P)(2P) \\cos\\alpha$4R^2 = 36P^2 + 4P^2 + 24P^2 \\cos\\alpha$4R^2 = 40P^2 + 24P^2 \\cos\\alpha \\quad \\ldots (2)$ এখন আমরা সমীকরণ (1) থেকে $R^2$ এর মান সমীকরণ (2)-তে প্রতিস্থাপন করব: $4(13P^2 + 12P^2 \\cos\\alpha) = 40P^2 + 24P^2 \\cos\\alpha$ $52P^2 + 48P^2 \\cos\\alpha = 40P^2 + 24P^2 \\cos\\alpha$ উভয় পক্ষ থেকে $P^2$ দ্বারা ভাগ করে পাই: $52 + 48 \\cos\\alpha = 40 + 24 \\cos\\alpha$ এখন $\\cos\\alpha$ যুক্ত পদগুলোকে একপাশে এবং ধ্রুবক পদগুলোকে অন্যপাশে নিয়ে আসি: $48 \\cos\\alpha - 24 \\cos\\alpha = 40 - 52$24 \\cos\\alpha = -12$\\cos\\alpha = \\frac{-12}{24}$ $\\cos\\alpha = -\\frac{1}{2}$ আমরা জানি যে $\\cos(120^\\circ) = -\\frac{1}{2}$ । সুতরাং, $\\alpha = 120^\\circ$ । (শুদ্ধি নোট: অপশনগুলোর 300, 600, 1200, 1500 আসলে যথাক্রমে $30^\\circ, 60^\\circ, 120^\\circ, 150^\\circ$-এর OCR মুদ্রণত্রুটি; সঠিক উত্তর (গ) $120^\\circ$।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q8",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "120° কোণে ক্রিয়ারত P মানের দুইটি সমান বলের লব্ধি R হলে নিচের কোনটি সত্য?",
          "options": [
            "R > P",
            "R < P",
            "R = P/2",
            "R = P"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 25-26 (Shift-1)",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "R = P।",
            "steps": [
              "প্রদত্ত সমস্যাটি লব্ধি বলের সূত্র ব্যবহার করে সমাধান করা যায়। যখন P মানের দুইটি সমান বল $\\alpha$ কোণে ক্রিয়া করে, তখন তাদের লব্ধি $R$ এর সূত্রটি হলো: $R = \\sqrt{P^2 + P^2 + 2P \\cdot P \\cos\\alpha}$ বা $R = \\sqrt{2P^2 + 2P^2 \\cos\\alpha}$ যেহেতু, এখানে $\\alpha = 120^\\circ$ , তাহলে আমরা $\\cos 120^\\circ = -\\frac{1}{2}$ বসাতে পারি: $R = \\sqrt{2P^2 + 2P^2 \\left(-\\frac{1}{2}\\right)}$R = \\sqrt{2P^2 - P^2}$R = \\sqrt{P^2}$ $R = P$ সুতরাং, 120° কোণে ক্রিয়ারত P মানের দুইটি সমান বলের লব্ধি $R$ হলে, $R = P$ হবে।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q9",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "P মানের দুইটি বলের লব্ধি $\\mathbf{P} \\sqrt{2+\\sqrt{2}}$ এদের যেকোন একটির সাথে লব্ধির নতি কোনটি?",
          "options": [
            "22.5°",
            "45°",
            "120°",
            "90°"
          ],
          "correctIndex": 0,
          "sourceTag": "KhU A 24-25",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "22.5°।",
            "steps": [
              "ধরি, সমমানের বলদ্বয় $P$ এবং $P$ এর মধ্যবর্তী কোণ $\\alpha$ এবং লব্ধি $R = P\\sqrt{2 + \\sqrt{2}}$ । আমরা জানি, লব্ধির সূত্র: $R^2 = P^2 + Q^2 + 2PQ \\cos \\alpha$ এখানে $P = Q$ এবং $R = P\\sqrt{2 + \\sqrt{2}}$ বসিয়ে পাই, $(P\\sqrt{2 + \\sqrt{2}})^2 = P^2 + P^2 + 2 \\cdot P \\cdot P \\cos \\alpha$P^2(2 + \\sqrt{2}) = 2P^2 + 2P^2 \\cos \\alpha$2 + \\sqrt{2} = 2 + 2 \\cos \\alpha$\\sqrt{2} = 2 \\cos \\alpha$\\cos \\alpha = \\frac{\\sqrt{2}}{2} = \\frac{1}{\\sqrt{2}}$ $\\alpha = \\cos^{-1}\\left(\\frac{1}{\\sqrt{2}}\\right) = 45^{\\circ}$ ধাপ ২: লব্ধির নতি (কোণ) নির্ণয় যখন দুইটি বলের মান সমান হয় $(P = Q)$ , তখন লব্ধি বলদ্বয়ের মধ্যবর্তী কোণকে সমদ্বিখণ্ডিত করে। অর্থাৎ, লব্ধি $R$ যেকোনো একটি বলের সাথে যে কোণ $\\theta$ উৎপন্ন করে, তা হলো: $\\theta = \\frac{\\alpha}{2}$ মান বসিয়ে পাই, $\\theta = \\frac{45^{\\circ}}{2}$ $\\theta = 22.5^\\circ$ যাকে রেডিয়ানে প্রকাশ করলে হয় $22\\frac{1}{2}^\\circ$ বা $\\frac{\\pi}{8}$ ।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q10",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "মূলবিন্দুগামী P ও Q দুটি বলের লব্ধি R। যদি P = Q = R হয়, তবে P ও Q এর মধ্যবর্তী কোণ কত হবে?",
          "options": [
            "60°",
            "120°",
            "90°",
            "180°"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 25-26",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "120°।",
            "steps": [
              "প্রশ্নমতে, $P = Q = R$\\therefore R = 2P \\cos \\frac{\\alpha}{2} [\\therefore P = Q]$\\Rightarrow P = 2P \\cos \\frac{\\alpha}{2} \\Rightarrow \\cos \\frac{\\alpha}{2} = \\frac{1}{2} = \\cos 60^{\\circ}$ $\\therefore \\frac{\\alpha}{2} = 60^{\\circ} \\Rightarrow \\alpha = 120^{\\circ}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q11",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "পরস্পর $\\alpha$ কোণে ক্রিয়ারত $P$ ও $Q$ বল দুইটির লব্ধি $R, P$ বলকে দ্বিগুণ করলে লব্ধি $\\sqrt{2}R$ হলে নিচের কোনটি সত্য?",
          "options": [
            "$Q = P \\sin \\alpha$",
            "$P = \\sqrt{2} Q$",
            "$Q = P$",
            "$Q = \\sqrt{2} P$"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 25-26 (Shift-2)",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$Q = \\sqrt{2} P$।",
            "steps": [
              "প্রথম ক্ষেত্রে, যখন বল দুইটি যথাক্রমে $P$ এবং $Q$ এবং তাদের মধ্যবর্তী কোণ $\\alpha$ হয়, তখন লব্ধি $R$ এর সূত্রটি হলো: $R^2 = P^2 + Q^2 + 2PQ \\cos \\alpha \\quad \\ldots(i)$ দ্বিতীয় ক্ষেত্রে, $P$ বলকে দ্বিগুণ করা হয়েছে, অর্থাৎ নতুন $P' = 2P$ । $Q$ বল অপরিবর্তিত আছে। এই অবস্থায় লব্ধি $R' = \\sqrt{2}R$ হয়। সুতরাং, সূত্রটি হবে: $(R')^2 = (2P)^2 + Q^2 + 2(2P)Q \\cos \\alpha$\\Rightarrow (\\sqrt{2}R)^2 = 4P^2 + Q^2 + 4PQ \\cos \\alpha$2R^2 = 4P^2 + Q^2 + 4PQ \\cos \\alpha \\quad \\ldots(ii)$ এখন, সমীকরণ $(i)$ থেকে $R^2$ এর মান সমীকরণ $(ii)$ তে বসিয়ে পাই: $2(P^2 + Q^2 + 2PQ \\cos \\alpha) = 4P^2 + Q^2 + 4PQ \\cos \\alpha$ $\\Rightarrow 2P^2 + 2Q^2 + 4PQ \\cos \\alpha = 4P^2 + Q^2 + 4PQ \\cos \\alpha$ উভয় পক্ষ থেকে $4PQ \\cos \\alpha$ বাদ দিয়ে পাই: $2P^2 + 2Q^2 = 4P^2 + Q^2$\\Rightarrow 2Q^2 - Q^2 = 4P^2 - 2P^2$\\Rightarrow Q^2 = 2P^2$ এখন, উভয় পক্ষে বর্গমূল করে পাই: $\\sqrt{Q^2} = \\sqrt{2P^2}$ $\\Rightarrow Q = \\sqrt{2}P$ অতএব, সঠিক উত্তরটি হলো $Q = \\sqrt{2}P$ ।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q12",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "দু'টি সমান বলের লব্ধি বলদ্বয়ের গুণফলের বর্গমূল হলে বলদ্বয়ের মধ্যবর্তী কোণ-",
          "options": [
            "$0^{\\circ}$",
            "$30^{\\circ}$",
            "$60^{\\circ}$",
            "$120^{\\circ}$"
          ],
          "correctIndex": 3,
          "sourceTag": "অসীম স্যার",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$120^{\\circ}$।",
            "steps": [
              "$\\begin{array}{l} \\text{ এখানে, } R=\\sqrt{p \\cdot p} \\\\ \\qquad \\begin{array}{r}R=P \\\\ P=Q\\end{array}\\end{array}$R=\\sqrt{P^{2}+Q^{2}+2 P Q \\cos \\theta}$\\begin{array}{l} P^{2}=P^{2}+P^{2}+2 P^{2} \\cos \\theta \\\\ -P^{2}=2 P^{2} \\cos \\theta \\quad \\therefore \\theta=120 \\end{array}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q13",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "কোন কণার উপর একই সময় ক্রিয়াশীল দুইটি বলের লব্ধি এদের বৃহত্তম বলটির ক্রিয়া রেখার সাথে $60^{\\circ}$ কোণ উৎপন্ন করে। বৃহত্তম বলটির দ্বিগুন করলে উক্ত কোণটি $30^{\\circ}$ হয়। বলদ্বয়ের অন্তর্গত কোণ নির্ণয় কর।",
          "options": [
            "$150^{\\circ}$",
            "$120^{\\circ}$",
            "$135^{\\circ}$",
            "$90^{\\circ}$"
          ],
          "correctIndex": 1,
          "sourceTag": "FET 21-22",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$120^{\\circ}$।",
            "steps": [
              "Let, Largest Force $=$ P, Smallest Force $=Q$ $\\begin{array}{l} \\therefore \\tan 60^{\\circ}=\\frac{\\mathrm{Q} \\sin \\alpha}{\\mathrm{P}+\\mathrm{Q} \\cos \\alpha} \\text{ এবং } \\tan 30^{\\circ} \\\\ =\\frac{\\mathrm{Q} \\sin \\alpha}{2 \\mathrm{P}+\\mathrm{Q} \\cos \\alpha} \\\\ \\therefore \\frac{\\tan 60^{\\circ}}{\\tan 30^{\\circ}}=\\frac{2 \\mathrm{P}+\\mathrm{Q} \\cos \\alpha}{\\mathrm{P}+\\mathrm{Q} \\cos \\alpha} \\Rightarrow 3=\\frac{2 \\mathrm{P}+\\mathrm{Q} \\cos \\alpha}{\\mathrm{P}+\\mathrm{Q} \\cos \\alpha} \\\\ \\Rightarrow 2 \\mathrm{P}+\\mathrm{Q} \\cos \\alpha=3 \\mathrm{P}+3 \\mathrm{Q} \\cos \\alpha \\Rightarrow \\mathrm{P}=-2 \\mathrm{Q} \\cos \\alpha \\\\ \\therefore \\tan 60^{\\circ}=\\frac{\\mathrm{Q} \\sin \\alpha}{-2 \\mathrm{Q} \\cos \\alpha+\\mathrm{Q} \\cos \\alpha} \\Rightarrow \\sqrt{3}=\\frac{\\mathrm{Q} \\sin \\alpha}{-\\mathrm{Q} \\cos \\alpha} \\\\ \\Rightarrow \\tan \\alpha=-\\sqrt{3} \\Rightarrow \\alpha=120^{\\circ} \\end{array}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q14",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "দুটি সমান বলের লব্ধির বর্গ বলদ্বয়ের গুনফলের ৩ গুণ। বলদ্বয়ের অন্তর্ভুক্ত কোণ কত?",
          "options": [
            "$120^\\circ$",
            "$60^\\circ$",
            "$30^\\circ$",
            "কোনটি নয়"
          ],
          "correctIndex": 1,
          "sourceTag": "CU A 24-25",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$60^\\circ$।",
            "steps": [
              "প্রদত্ত মানসমূহ: ধরি, বল দুটি $P$ ও $Q$ এবং $P=Q$ । লব্ধি $R$ এবং $R^2 = 3PQ$ বলদ্বয়ের অন্তর্ভুক্ত কোণ $\\alpha = ?$ সূত্র: আমরা জানি, লব্ধির সূত্র হলো: $R^2 = P^2 + Q^2 + 2PQ\\cos\\alpha$ যেহেতু $P = Q$ এবং $R^2 = 3PQ$ , আমরা লিখতে পারি: $3PQ = P^2 + P^2 + 2P \\cdot P \\cos\\alpha$ সমাধান: $3P^2 = 2P^2 + 2P^2 \\cos\\alpha$3P^2 - 2P^2 = 2P^2 \\cos\\alpha$P^2 = 2P^2 \\cos\\alpha$\\cos\\alpha = \\frac{P^2}{2P^2}$\\cos\\alpha = \\frac{1}{2}$\\alpha = \\cos^{-1}\\left(\\frac{1}{2}\\right)$\\alpha = 60^\\circ$ সঠিক উত্তর: (খ) $60^\\circ$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q15",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "একটি বিন্দুতে 2টি বল P এবং Q এর লব্ধি R হলে এবং P = Q = R হলে P এবং Q এর মধ্যবর্তী কোণের মান কোনটি সঠিক?",
          "options": [
            "$45^\\circ$",
            "$60^\\circ$",
            "$90^\\circ$",
            "$120^\\circ$"
          ],
          "correctIndex": 3,
          "sourceTag": "Jnu A 24-25 (Shift-3)",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$120^\\circ$।",
            "steps": [
              "যখন দুটি বল $P$ এবং $Q$ একটি বিন্দুতে ক্রিয়া করে এবং তাদের লব্ধি $R$ হয়, তখন লব্ধির মান নির্ণয়ের সূত্রটি হলো: $R^2 = P^2 + Q^2 + 2PQ \\cos\\alpha$ এখানে, $\\alpha$ হলো $P$ এবং $Q$ বলদ্বয়ের মধ্যবর্তী কোণ। প্রশ্নানুসারে, $P = Q = R$ । এই মানগুলো উপরের সূত্রে বসিয়ে পাই: $P^2 = P^2 + P^2 + 2P \\cdot P \\cos\\alpha$ $P^2 = 2P^2 + 2P^2 \\cos\\alpha$ এখন, উভয় পক্ষ থেকে $P^2$ বিয়োগ করে এবং $P^2$ দ্বারা ভাগ করে পাই: $0 = P^2 + 2P^2 \\cos\\alpha$-P^2 = 2P^2 \\cos\\alpha$-1 = 2 \\cos\\alpha$ $\\cos\\alpha = -\\frac{1}{2}$ যেহেতু $\\cos(120^\\circ) = -\\frac{1}{2}$ , সুতরাং, $\\alpha = 120^\\circ$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q16",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "$\\sqrt{14}$ এককের দুটি সমান বল $120^{\\circ}$ কোণে এক বিন্দুতে কাজ করে। তাদের লব্ধির মান কত?",
          "options": [
            "$2 \\sqrt{14}$",
            "$4 \\sqrt{14}$",
            "$\\sqrt{14}$",
            "$12 \\sqrt{14}$"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 24-25",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$\\sqrt{14}$।",
            "steps": [
              "$\\begin{array}{l} \\mathrm{R}=2 \\mathrm{P} \\cos \\frac{\\alpha}{2}=2 \\times \\sqrt{14} \\times \\cos \\frac{120^{\\circ}}{2} \\\\ =2 \\sqrt{14} \\times \\cos 60^{\\circ}=2 \\sqrt{14} \\times \\frac{1}{2}=\\sqrt{14} \\text{ একক } \\end{array}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q17",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "কোন বিন্দুতে ক্রিয়ারত 3P এবং 2P বল দুইটির লব্ধি R। প্রথম বলের মান দ্বিগুণ করলে লব্ধির মানও দ্বিগুণ হলে বলদ্বয়ের মধ্যবর্তী কোণের পরিমাণ কত?",
          "options": [
            "60০",
            "90০",
            "100০",
            "120০"
          ],
          "correctIndex": 3,
          "sourceTag": "KhU A 18-19",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "120০।",
            "steps": [
              "$\\cos \\alpha=-\\frac{(2+1) 2 \\mathrm{p}}{2 \\times 2 \\times 3 \\mathrm{p}}=-\\frac{1}{2}=\\cos 120^{\\circ} \\Rightarrow \\alpha=120^{\\circ}$ (শুদ্ধি নোট: অপশনগুলোতে ডিগ্রি চিহ্নের (°) পরিবর্তে বাংলা শূন্য (০) মুদ্রিত হয়েছে (60০, 90০, 100০, 120০); সঠিক মান (ঘ) $120^\\circ$।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q18",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "কোন বিন্দুতে ক্রিয়ারত P ও 25N মানের দুইটি বলের লব্ধি 20N যা P বলের দিকের সাথে সমকোণ উৎপন্ন করে। P-এর মান কত?",
          "options": [
            "10N",
            "20N",
            "25N",
            "15N"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 24-25",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "15N।",
            "steps": [
              "$P = \\sqrt{25^2 - 20^2} N = 15 N$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q19",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "সমমানের দুইটি বলের লব্ধির বর্গ বলদ্বয়ের গুণফলের তিনগুণ হলে তাদের মধ্যবর্তী কোণ কত?",
          "options": [
            "00",
            "450",
            "600",
            "900"
          ],
          "correctIndex": 2,
          "sourceTag": "DB 21, BUTEX 16-17, CU A 23-24, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "600।",
            "steps": [
              "ধরি, সমমান বল দুটি = P শর্তমতে, $\\begin{aligned} & R^{2}=p \\times p \\times 3 \\\\ \\Rightarrow & p^{2}+p^{2}+2 \\times p \\times p \\times \\cos \\alpha=3 p^{2} \\\\ \\Rightarrow & 2 p^{2}+2 p^{2} \\cos \\alpha=3 p^{2} \\\\ \\Rightarrow & 2 p^{2}(1+\\cos \\alpha)=3 p^{2} \\\\ \\Rightarrow & 1+\\cos \\alpha=\\frac{3}{2} \\\\ \\Rightarrow & \\cos \\alpha=\\frac{1}{2} \\\\ & \\therefore \\alpha=60^{\\circ} \\end{aligned}$ (শুদ্ধি নোট: অপশনগুলোর 00, 450, 600, 900 আসলে যথাক্রমে $0^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$-এর OCR মুদ্রণত্রুটি; সঠিক উত্তর (গ) $60^\\circ$।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q20",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "$3N$ এবং $5N$ মানের দুইটি বল এক বিন্দুতে পরস্পর বিপরীত দিকে ক্রিয়ারত উভয়ের লব্ধির মান কত?",
          "options": [
            "$2N$",
            "$8N$",
            "$\\sqrt{34}N$",
            "$15N$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 24-25 SET-2",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$2N$।",
            "steps": [
              "$R = 5N-3N = 2N$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q21",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "দুইটি সমান বেগের মধ্যবর্তী কোণ $\\alpha$ এবং লব্ধি যেকোন বেগের সাথে $\\theta$ কোণ উৎপন্ন করলে $\\theta$ এর মান কোনটি?",
          "options": [
            "$\\frac{\\alpha}{3}$",
            "$\\alpha$",
            "$\\frac{\\alpha}{2}$",
            "$2\\alpha$"
          ],
          "correctIndex": 2,
          "sourceTag": "JnU A 17-18",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$\\frac{\\alpha}{2}$।",
            "steps": [
              "$\\alpha = \\theta + \\theta = 2\\theta \\therefore \\theta = \\frac{\\alpha}{2}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q22",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "তিনটি বল $P,\\ \\sqrt{3}P$ এবং $P$ সাম্যবস্থায় থাকলে প্রথম দুইটি বলের মধ্যবর্তী কোণ কত?",
          "options": [
            "60°",
            "90°",
            "120°",
            "150°"
          ],
          "correctIndex": 3,
          "sourceTag": "GST A 23-24",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "150°।",
            "steps": [
              "এক বিন্দুতে তিনটি বল সাম্যাবস্থায় থাকলে, প্রত্যেকটি বল অপর বলদ্বয়ের লব্ধির মানের সমান হবে। $P^2 = P^2 + (\\sqrt{3}P)^2 + 2 \\cdot P \\cdot \\sqrt{3}P \\cos \\alpha$\\Rightarrow 2\\sqrt{3}P^2 \\cos \\alpha = -3P^2$\\Rightarrow \\cos \\alpha = - \\frac{\\sqrt{3}}{2} \\Rightarrow \\alpha = 150^\\circ$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q23",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "দুইটি বলের লব্ধির সর্বোচ্চ ও সর্বনিম্ন মান যথাক্রমে 7Nও 1N। কোনো একটি বিন্দুতে বল দুইটি 90° কোণে ক্রিয়া করলে লব্ধির মান কত?",
          "options": [
            "$8 \\text{ N}$",
            "$6 \\text{ N}$",
            "$5 \\text{ N}$",
            "$4 \\text{ N}$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 24-25 SET-2",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$5 \\text{ N}$।",
            "steps": [
              "$P+Q=7, P-Q=1 \\Rightarrow P=4, Q=3$ . $\\therefore$ লব্ধি বল, $R=\\sqrt{4^2+3^2} = 5 \\text{ N}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q24",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "P ও 2P বলদ্বয়ের লব্ধি $\\sqrt{7} P$ হলে বলদ্বয়ের মধ্যবর্তী কোণের মান কত?",
          "options": [
            "30o",
            "90o",
            "60o",
            "45o"
          ],
          "correctIndex": 2,
          "sourceTag": "BUP FST 21-22",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "60o।",
            "steps": [
              "Given that the resultant of two forces, $P$ and $2P$, is $\\sqrt{7}P$. We need to determine the angle between these two forces. The formula for the resultant $R$ of two forces $P_1$ and $P_2$ at an angle $\\theta$ is given by: $R = \\sqrt{P_1^2 + P_2^2 + 2P_1P_2\\cos \\theta}$ Substituting the given values: $\\sqrt{7}P = \\sqrt{P^2 + (2P)^2 + 2P \\times 2P \\times \\cos \\theta}$\\sqrt{7}P = \\sqrt{P^2 + 4P^2 + 4P^2\\cos \\theta}$\\sqrt{7}P = \\sqrt{5P^2 + 4P^2\\cos \\theta}$ Square both sides to eliminate the square root: $7P^2 = 5P^2 + 4P^2\\cos \\theta$ Subtract $5P^2$ from both sides: $2P^2 = 4P^2\\cos \\theta$ Divide by $4P^2$: $\\cos \\theta = \\frac{1}{2}$ The angle $\\theta$ for which $\\cos \\theta = \\frac{1}{2}$ is $60^\\circ$. Thus, the angle between the two forces is $\\boxed{60^\\circ}$.",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q25",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "2N এবং 5N মানের দুইটি বল একই রেখায় একই দিকে ক্রিয়ারত। উহাদের সর্বাধিক লব্ধি হবে?",
          "options": [
            "7N",
            "3N",
            "$\\sqrt{29N}$",
            "5N"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 24-25 [Set : 4]",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "7N।",
            "steps": [
              "R = (2+5) N = 7N (শুদ্ধি নোট: অপশন (গ)-এ একক N বর্গমূল চিহ্নের ভেতরে (\\sqrt{29N}) লেখা হয়েছে; সঠিক প্রকাশ $\\sqrt{29}\\text{ N}$।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q26",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "2N এবং 5N মানের দুইটি বল একই রেখায় একই দিকে ক্রিয়ারত।। উহাদের সর্বাধিক লব্ধি বল কত হবে?",
          "options": [
            "7N",
            "3N",
            "$\\sqrt{29}$N",
            "5N"
          ],
          "correctIndex": 0,
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "7N।",
            "steps": [
              "সর্বোচ্চ লব্ধি বল হবে বলদ্বয়ের যোগফলের সমান। যেহেতু বল দুটি একই রেখায় একই দিকে ক্রিয়া করছে, তাদের লব্ধি হবে তাদের মানের সরাসরি যোগফল। এখানে বল দুটি হলো $F_1 = 2\\text{N}$ এবং $F_2 = 5\\text{N}$। সর্বোচ্চ লব্ধি বল $R_{max} = F_1 + F_2 = 2\\text{N} + 5\\text{N} = 7\\text{N}$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q27",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "কোন কণার উপর ক্রিয়ারত দুইটি সমান বলের লব্ধির বর্গ তাদের গুণফলের তিনগুণ হলে বলদ্বয়ের অন্তর্গত কোণ কত?",
          "options": [
            "$30^{\\circ}$",
            "$120^{\\circ}$",
            "$60^{\\circ}$",
            "$45^{\\circ}$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$60^{\\circ}$।",
            "steps": [
              "ধরি, দুইটি সমান বলের প্রত্যেকটির মান P এবং তাদের মধ্যবর্তী কোণ α। আমরা জানি, দুইটি বলের লব্ধির সূত্র হলো: R² = P² + P² + 2P.P cosα বা, R² = 2P² + 2P² cosα বা, R² = 2P²(1 + cosα) প্রশ্নানুসারে, লব্ধির বর্গ (R²) তাদের গুণফলের তিনগুণ। অর্থাৎ, R² = 3 × (P × P) বা, R² = 3P² এখন, আমরা R² এর এই মানটি প্রথম সমীকরণে বসিয়ে পাই: 3P² = 2P²(1 + cosα) উভয় পক্ষ থেকে P² বাদ দিয়ে পাই (যেহেতু P ≠ 0): 3 = 2(1 + cosα) বা, 3/2 = 1 + cosα বা, cosα = 3/2 - 1 বা, cosα = 1/2 আমরা জানি, cos 60° = 1/2। সুতরাং, α = 60° অর্থাৎ, বলদ্বয়ের অন্তর্গত কোণ হলো 60°।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q28",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "4N এবং 6N মানের দুইটি বল পরস্পর লম্বদিকে ক্রিয়া করে। তাদের লব্ধির মান R হলে, R এর মান কত?",
          "options": [
            "10N",
            "$2\\sqrt{13N}$",
            "$4\\sqrt{21N}$",
            "100N"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 24-25 [Set : 6]",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$2\\sqrt{13N}$।",
            "steps": [
              "$R = \\sqrt{4^2 + 6^2} = \\sqrt{52} = 2\\sqrt{13} \\text{ N}$ (শুদ্ধি নোট: অপশন (খ) ও (গ)-এ একক N বর্গমূল চিহ্নের ভেতরে লেখা হয়েছে; সঠিক প্রকাশ যথাক্রমে $2\\sqrt{13}\\text{ N}$ এবং $4\\sqrt{21}\\text{ N}$।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q29",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "দুটি ভেক্টরের লব্ধির মান সর্বোচ্চ হবে যখন এদের মধ্যবর্তী কোণ-",
          "options": [
            "$180^\\circ$",
            "$90^\\circ$",
            "$60^\\circ$",
            "$0^\\circ$"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 21-22",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$0^\\circ$।",
            "steps": [
              "লব্ধির সর্বোচ্চ মান = P + Q $\\begin{array}{l} \\therefore \\mathrm{R}_{\\max }^{2}=\\mathrm{P}^{2}+\\mathrm{Q}^{2}+2 \\mathrm{PQ} \\cos \\alpha \\\\ \\Rightarrow(\\mathrm{P}+\\mathrm{Q})^{2}=\\mathrm{P}^{2}+\\mathrm{Q}^{2}+2 \\mathrm{PQ} \\cos \\alpha \\\\ \\Rightarrow \\mathrm{P}^{2}+2 \\mathrm{PQ}+\\mathrm{Q}^{2}=\\mathrm{P}^{2}+\\mathrm{Q}^{2}+2 \\mathrm{PQ} \\cos \\alpha \\\\ \\Rightarrow \\cos \\alpha=1=\\cos 0^{\\circ} \\\\ \\therefore \\alpha=0^{\\circ} \\end{array}$ অর্থাৎ, ভেক্টরদ্বয়ের মধ্যবর্তী কোণ $0^{\\circ}$ হলে লব্ধির মান সর্বোচ্চ হবে।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q30",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "3p ও 2p দুইটি বলের লব্ধি √7p হলে বল দুটির মধ্যকার কোণের মান কত ডিগ্রি?",
          "options": [
            "$0^\\circ$",
            "$90^\\circ$",
            "$120^\\circ$",
            "$60^\\circ$"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 21-22",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$120^\\circ$।",
            "steps": [
              "$\\begin{array}{l}(\\sqrt{7} p)^{2}=(3 p)^{2}+(2 p)^{2}+2 \\cdot 3 p \\cdot 2 p \\cos \\alpha \\\\ \\Rightarrow 7 p^{2}=9 p^{2}+4 p^{2}+12 p^{2} \\cos \\alpha \\\\ \\Rightarrow-6 p^{2}=12 p^{2} \\cos \\alpha \\\\ \\Rightarrow \\frac{-6 p^{2}}{12 p^{2}}=\\cos \\alpha \\\\ \\Rightarrow \\cos \\alpha=-1 / 2 \\\\ \\quad \\therefore \\alpha=120^{\\circ}\\end{array}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q31",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "$\\frac{2 \\pi}{3}$ কোণে কোণে কার্যরত 4N ও 1N মানের বল দুইটির লব্ধির মান-",
          "options": [
            "$\\sqrt{21} \\mathrm{~N}$",
            "$\\sqrt{19} \\mathrm{~N}$",
            "$\\sqrt{13} \\mathrm{~N}$",
            "$\\sqrt{23} \\mathrm{~N}$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$\\sqrt{13} \\mathrm{~N}$।",
            "steps": [
              "$\\frac{2 \\pi}{3}$ কোণে লব্ধি $=\\sqrt{4^{2}+1^{2}-4 \\times 1} \\mathrm{~N}=\\sqrt{13} \\mathrm{~N}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q32",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "কোন বিন্দুতে 60° কোণে ক্রিয়ারত দুইটি সমান বলকে একই বিন্দুতে ক্রিয়ারত 9N বলের সাহায্যে সাম্যাবস্থায় রাখলে সমান বলদ্বয়ের প্রতিটির মান কত?",
          "options": [
            "$\\sqrt{3}$N",
            "$3\\sqrt{3}$ N",
            "3N",
            "9N"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 24-25 SET-7",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$3\\sqrt{3}$ N।",
            "steps": [
              "P = Q হলে R = $2P \\cos\\frac{\\alpha}{2}$ $\\Rightarrow$ 9N = $2P \\cos\\frac{60^\\circ}{2}$ $\\Rightarrow$ 9 = $2P \\cos30^\\circ$ $\\Rightarrow$ 9 = $2P \\times \\frac{\\sqrt{3}}{2}$ $\\Rightarrow$ P = $3\\sqrt{3}$ N",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q33",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "F এবং 2F মানের দুটি সমবিন্দু বলের লব্ধির ক্রিয়াদিক এবং একই বিন্দুতে ক্রিয়ারত 2F এবং 2F+2 মানের বলদ্বয়ের লব্ধির ক্রিয়াদিক একই হলে F এর মান কত একক?",
          "options": [
            "$\\frac{1}{2}$",
            "1",
            "2",
            "4"
          ],
          "correctIndex": 1,
          "sourceTag": "GST A 21-22, অসীম স্যার",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "1।",
            "steps": [
              "$\\begin{aligned} & \\frac{F}{2 F}=\\frac{2 F}{2 F+2} \\\\ \\Rightarrow & 2 F^{2}+2 F=4 F^{2} \\\\ \\Rightarrow & 2 F^{2}=2 F \\\\ \\Rightarrow & F=1 \\text{ একক } \\end{aligned}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q34",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "কোনো একটি বিন্দুতে ক্রিয়ারত $2N$ ও $2\\sqrt{2}N$ বলদ্বয়ের লব্ধি $2\\sqrt{5}N$ হলে তাদের মধ্যবর্তী কোণ-",
          "options": [
            "135°",
            "45°",
            "225°",
            "90°"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 21-22",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "45°।",
            "steps": [
              "ধরি, দুটি বল হলো P এবং Q, এবং তাদের লব্ধি হলো R। এখানে, P = 2N, Q = 2√2N এবং R = 2√5N। বলদ্বয়ের মধ্যবর্তী কোণ θ হলে, লব্ধির সূত্রানুযায়ী: R² = P² + Q² + 2PQcosθ (2√5)² = (2)² + (2√2)² + 2(2)(2√2)cosθ 4 × 5 = 4 + 4 × 2 + 8√2 cosθ 20 = 4 + 8 + 8√2 cosθ 20 = 12 + 8√2 cosθ 8 = 8√2 cosθ cosθ = 8 / (8√2) cosθ = 1/√2 সুতরাং, θ = 45°। অতএব, বলদ্বয়ের মধ্যবর্তী কোণ 45°।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q35",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "সমমানের দুইটি বলের লব্ধির বর্গ বলদ্বয়ের গুণফলের তিনগুণ। এদের মধ্যবর্তী কোণ কত?",
          "options": [
            "0°",
            "45°",
            "60°",
            "90°"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 24-25 SET-10",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "60°।",
            "steps": [
              "$3p^2 = p^2 + p^2 + 2 \\cdot p \\cdot p \\cos\\alpha$ $\\Rightarrow 2p^2\\cos\\alpha = p^2 \\Rightarrow \\cos\\alpha = \\frac{1}{2} = \\cos60^\\circ \\Rightarrow \\alpha = 60^\\circ$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q36",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "7 N এবং 23 N মানের দুইটি বল একটি কণার উপর আরোপিত হলে, লব্ধি বল কত হতে পারে না?",
          "options": [
            "17",
            "15",
            "24",
            "30"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 24-25 SET-10",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "15।",
            "steps": [
              "Rmax =23+7 = 30 N; Rmin =23-7=16 N",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q37",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "3P এবং 2P বলদ্বয়ের লব্ধি R1 প্রথম বল দ্বিগুণ করলে লব্ধির পরিমানও দ্বিগুণ হয়। বলদ্বয়ের অন্তর্গত কোণ হবে-",
          "options": [
            "110°",
            "120°",
            "135°",
            "150°"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 2024-25 Set 13",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "120°।",
            "steps": [
              "প্রদত্ত তথ্য অনুযায়ী, দুটি বল $P_1 = 3P$ এবং $P_2 = 2P$। এদের লব্ধি $R$ হলে, আমরা লব্ধির সূত্র ব্যবহার করতে পারি: $R^2 = P_1^2 + P_2^2 + 2 P_1 P_2 \\cos\\alpha$ এখানে $\\alpha$ হলো বলদ্বয়ের অন্তর্গত কোণ। মান বসিয়ে পাই: $R^2 = (3P)^2 + (2P)^2 + 2(3P)(2P) \\cos\\alpha$R^2 = 9P^2 + 4P^2 + 12P^2 \\cos\\alpha$(1) \\quad R^2 = 13P^2 + 12P^2 \\cos\\alpha$ এখন, যদি প্রথম বল দ্বিগুণ করা হয়, তবে $P_1' = 2P_1 = 2(3P) = 6P$ এবং $P_2' = 2P$ থাকে। নতুন লব্ধি $R' = 2R$। লব্ধির সূত্র অনুযায়ী: $(R')^2 = (P_1')^2 + (P_2')^2 + 2 (P_1') (P_2') \\cos\\alpha$(2R)^2 = (6P)^2 + (2P)^2 + 2(6P)(2P) \\cos\\alpha$4R^2 = 36P^2 + 4P^2 + 24P^2 \\cos\\alpha$ $(2) \\quad 4R^2 = 40P^2 + 24P^2 \\cos\\alpha$ এখন, সমীকরণ (1) থেকে $R^2$ এর মান সমীকরণ (2) এ বসিয়ে পাই: $4(13P^2 + 12P^2 \\cos\\alpha) = 40P^2 + 24P^2 \\cos\\alpha$52P^2 + 48P^2 \\cos\\alpha = 40P^2 + 24P^2 \\cos\\alpha$P^2$ দ্বারা উভয় পক্ষকে ভাগ করে পাই (যেহেতু $P \\neq 0$): $52 + 48 \\cos\\alpha = 40 + 24 \\cos\\alpha$48 \\cos\\alpha - 24 \\cos\\alpha = 40 - 52$24 \\cos\\alpha = -12$ $\\cos\\alpha = \\frac{-12}{24} = -\\frac{1}{2}$ অতএব, $\\alpha = \\cos^{-1}(-\\frac{1}{2}) = 120^\\circ$। (শুদ্ধি নোট: প্রশ্নে R1 অংশটি R। (বাংলা দাড়ি)-এর OCR মুদ্রণত্রুটি। গাণিতিক উত্তর (খ) $120^\\circ$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q38",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "কোন একটি বিন্দুতে ক্রিয়ারত $\\vec{P}$ ও $2\\vec{P}$ বলদ্বয়ের লব্ধি $\\sqrt{7}\\vec{P}$ হলে তাদের মধ্যবর্তী কোণ কত?",
          "options": [
            "30°",
            "90°",
            "60°",
            "180°"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 19-20",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "60°।",
            "steps": [
              "$7P^2 = P^2 + 4P^2 + 2 \\cdot P \\cdot 2P \\cos \\alpha$ $\\Rightarrow 2P^2 = 4P^2\\cos\\alpha \\Rightarrow \\cos\\alpha = \\frac{1}{2} \\Rightarrow \\alpha = 60^\\circ$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q39",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "2, √5 এবং 3 মানের তিনটি বল কোন এক বিন্দুতে ক্রিয়ারত, উহারা পরস্পর ভারসাম্য সৃষ্টি করলে প্রথমোক্ত বলদ্বয়ের মধ্যবর্তী কোণ কত?",
          "options": [
            "30°",
            "45°",
            "60°",
            "90°"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "90°।",
            "steps": [
              "বলত্রয় সাম্যাবস্থায় থাকলে প্রত্যেকটি বল অপর বলদ্বয়ের লব্ধির সমান হবে। $\\therefore 3^2 = 2^2 + (\\sqrt{5})^2 + 2.2\\sqrt{5} \\cos\\alpha \\Rightarrow \\cos\\alpha = 0 \\Rightarrow \\alpha = 90^\\circ$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q40",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "দুইটি সমান মানের বল P এর সর্বনিম্ন লব্ধির মান কত?",
          "options": [
            "2P",
            "0",
            "P",
            "P/2"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 20-21, DU A 18-19",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "0।",
            "steps": [
              "দুটি সমান মানের বল $P$ এর সর্বনিম্ন লব্ধির মান $0$ হবে। এর কারণ হলো, যখন দুটি সমান বল পরস্পর বিপরীত দিকে ক্রিয়া করে, তখন তাদের লব্ধি শূন্য হয়। লব্ধির সূত্রানুসারে, দুটি বল $P$ এবং $Q$ এর সর্বনিম্ন লব্ধি হবে $R_{min} = |P - Q|$। যেহেতু এখানে দুটি বলের মানই $P$, তাই $Q = P$। সুতরাং, $R_{min} = |P - P| = 0$।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q41",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "$2, \\sqrt{5}$ ও $3$ মানের তিনটি বল কোনো একটি বিন্দুতে কার্যরত। যদি তারা পরস্পর ভারসাম্য সৃষ্টি করে, তাহলে প্রথমোক্ত বলদ্বয়ের মধ্যবর্তী কোণের মান কোনটি?",
          "options": [
            "0°",
            "45°",
            "90°",
            "120°"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 21-22 (SET 1)",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "90°।",
            "steps": [
              "যেহেতু, বলত্রয় সাম্যাবস্থায় আছে, সুতরাং যেকোনো দুটি বলের লব্ধির সমান হবে। অর্থাৎ এখানে ১ ম দুটি বলের লব্ধি হবে ৩ য় বলটি। $\\therefore 3^2 = 2^2 + (\\sqrt{5})^2 + 2 \\times 2 \\times \\sqrt{5} \\cos \\alpha$ $\\Rightarrow 4\\sqrt{5} \\cos \\alpha = 9 - 9 = 0 \\Rightarrow \\cos \\alpha = 0 \\Rightarrow \\alpha = 90^\\circ$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q42",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "যদি 9 একক বিশিষ্ট বল ও অজানা একটি বল একই বিন্দুতে এমনভাবে ক্রিয়া করে যে তাদের লব্ধি অজানা বলের দুই-তৃতীয়াংশ এবং জানা বলের উপর লম্ব হয়, তবে অজানা বলের মান কত একক?",
          "options": [
            "$\\frac{27}{\\sqrt{2}}$",
            "$\\frac{27}{\\sqrt{5}}$",
            "$\\frac{18}{\\sqrt{2}}$",
            "$\\frac{18}{\\sqrt{5}}$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 21-22 (SET 2)",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$\\frac{27}{\\sqrt{5}}$।",
            "steps": [
              "টেকনিক: P ও Q (P < Q) বলদ্বয়ের লব্ধি R, P বলের উপর লম্ব হলে, $R^2 = Q^2 - P^2$ হবে। এখানে, $(\\frac{2}{3}Q)^2 = Q^2 - 9^2 \\Rightarrow 4Q^2 = 9Q^2 - 729$ $\\Rightarrow 5Q^2 = 729 \\Rightarrow Q = \\frac{27}{\\sqrt{5}}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q43",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "দুইটি বল পরস্পর লম্বভাবে ক্রিয়ারত থাকলে লব্ধি $\\sqrt{13}$N, আবার এরা পরস্পর $120^\\circ$ কোণে ক্রিয়ারত থাকলে এদের লব্ধি $\\sqrt{7}$N । বলদ্বয়ের মান কত?",
          "options": [
            "3N, 4N",
            "2N, 3N",
            "2N, 5N",
            "5N, 6N"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 21-22 (SET 2)",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "2N, 3N।",
            "steps": [
              "বলদ্বয় লম্বভাবে ক্রিয়ারত হলে, লব্ধি, $R = \\sqrt{P^2 + Q^2}$ $\\Rightarrow \\sqrt{13} = \\sqrt{P^2 + Q^2} \\Rightarrow P^2 + Q^2 = 13 \\ldots \\ldots (i)$ অপশন (B) হতে, $2^2 + 3^2 = 13$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q44",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "P ও Q বল দুটির মধ্যবর্তী কোণ θ = 180o হলে, লব্ধির মান ও দিক হবে -",
          "options": [
            "$\\sqrt{P^{2} + Q^{2}} , \\tan^{- 1}{\\left ( \\frac{P}{Q} \\right )}$",
            "P+Q , 0o",
            "P-Q , 0o",
            "2PCosθ/2 , θ/2"
          ],
          "correctIndex": 2,
          "sourceTag": "CU A 20-21, CU A 15-16",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "P-Q , 0o।",
            "steps": [
              "P এবং Q দুটি বলের মধ্যবর্তী কোণ θ = 180° হলে, তাদের লব্ধি বল ও দিক নির্ণয় করা হয়েছে। লব্ধি বল হলো R = √{P² + Q² + 2PQ(cos(180))} =√{P²+Q²-2PQ} = √(P - Q)²) = P - Q এবং দিক হলো tanθ ={Psin(180)}/{Q+Pcos(180)}=0o। (শুদ্ধি নোট: চিহ্নিত উত্তর P-Q, 0° এখানে $P > Q$ শর্তে প্রযোজ্য; সাধারণভাবে লব্ধির মান $|P-Q|$ এবং দিক বৃহত্তর বলের অভিমুখে ($Q > P$ হলে $P$-এর সাথে $180^\\circ$ কোণে)।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q45",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "দুইটি বল পরস্পর এক সমকোণে ক্রিয়ারত থাকলে তাদের লব্ধি $\\sqrt{13}$ N ; আবার তারা $120^\\circ$ কোণে ক্রিয়ারত থাকলে তাদের লব্ধি $\\sqrt{7}$ N। বলদ্বয়ের সমষ্টি কত?",
          "options": [
            "7 N",
            "8N",
            "5 N",
            "6 N"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 20-21 (SET 1)",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "5 N।",
            "steps": [
              "ধরি, বল দুটি হলো $P$ এবং $Q$। প্রথম ক্ষেত্রে: যখন বল দুটি এক সমকোণে ($90^\\circ$) ক্রিয়ারত থাকে, তাদের লব্ধি $\\sqrt{13}$ N। লব্ধির সূত্রানুসারে, $R^2 = P^2 + Q^2 + 2PQ\\cos\\alpha$ এখানে, $R = \\sqrt{13}$ এবং $\\alpha = 90^\\circ$। সুতরাং, $(\\sqrt{13})^2 = P^2 + Q^2 + 2PQ\\cos(90^\\circ)$13 = P^2 + Q^2 + 2PQ(0)$13 = P^2 + Q^2$ ...(1) দ্বিতীয় ক্ষেত্রে: যখন বল দুটি $120^\\circ$ কোণে ক্রিয়ারত থাকে, তাদের লব্ধি $\\sqrt{7}$ N। এখানে, $R = \\sqrt{7}$ এবং $\\alpha = 120^\\circ$। সুতরাং, $(\\sqrt{7})^2 = P^2 + Q^2 + 2PQ\\cos(120^\\circ)$7 = P^2 + Q^2 + 2PQ\\left(-\\frac{1}{2}\\right)$7 = P^2 + Q^2 - PQ$ ...(2) এখন, সমীকরণ (1) থেকে $P^2 + Q^2 = 13$ এই মানটি সমীকরণ (2)-এ বসাই। $7 = 13 - PQ$PQ = 13 - 7$PQ = 6$ আমাদের বলদ্বয়ের সমষ্টি $(P+Q)$ নির্ণয় করতে হবে। আমরা জানি, $(P+Q)^2 = P^2 + Q^2 + 2PQ$ সমীকরণ (1) এবং $PQ = 6$ এর মান বসিয়ে পাই, $(P+Q)^2 = 13 + 2(6)$(P+Q)^2 = 13 + 12$(P+Q)^2 = 25$ উভয়পাশে বর্গমূল করে পাই, $P+Q = \\sqrt{25}$ $P+Q = 5$ সুতরাং, বলদ্বয়ের সমষ্টি হলো 5 N।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q46",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "দুইটি বল একটি বিন্দুতে পরস্পর লম্বভাবে ক্রিয়াশীল থাকলে তাদের লব্ধির মান 12, যদি ঐ বলদ্বয়ের লব্ধির ক্ষুদ্রতম মান 4 হয় তবে এদের লব্ধির বৃহত্তম মান কত হবে?",
          "options": [
            "4√17",
            "4√13",
            "3√13",
            "None"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 20-21 (SET 2)",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "4√17।",
            "steps": [
              "লম্বভাবে ক্রিয়া করলে, $R^{2}=12^{2}=P^{2}+Q^{2}$ ক্ষুদ্রতম লব্ধির ক্ষেত্রে, $P-Q=4 \\quad(P>Q)$ এখন, $\\begin{aligned} P^{2}+Q^{2} & =(P-Q)^{2}+2PQ \\\\ \\Rightarrow PQ & =\\frac{144-(P-Q)^{2}}{2}=64 \\\\ \\therefore(P+Q ) & =\\sqrt{(P-Q)^{2}+4PQ} \\\\ & =\\sqrt{16+256}=4 \\sqrt{17} \\end{aligned}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q47",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "একটি বিন্দুতে 1, 2 ও $\\sqrt{3}$ একক বলত্রয় ক্রিয়া করে সাম্যবস্থা সৃষ্টি করে। শেষ দুটি বলের মধ্যবর্তী কোণ কোনটি?",
          "options": [
            "30°",
            "60°",
            "120°",
            "150°"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 21-22 SET F, RB 23",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "150°।",
            "steps": [
              "বলত্রয় সাম্যাবস্থায় আছে, তাই তাদের লব্ধি শূন্য। বল তিনটি P, Q, R মানের: $P = 1, Q = 2, R = \\sqrt{3}$ মনে করি Q ও R এর মধ্যবর্তী কোণ = $\\theta$ সাম্যাবস্থার জন্য, P হলো Q ও R এর লব্ধির সমান ও বিপরীত। লব্ধি সূত্র: $P^2 = Q^2 + R^2 + 2QR \\cos\\theta$1^2 = 2^2 + (\\sqrt{3})^2 + 2 \\cdot 2 \\cdot \\sqrt{3} \\cdot \\cos\\theta$1 = 4 + 3 + 4\\sqrt{3} \\cos\\theta$1 = 7 + 4\\sqrt{3} \\cos\\theta$4\\sqrt{3} \\cos\\theta = 1 - 7 = -6$ $\\cos\\theta = \\frac{-6}{4\\sqrt{3}} = -\\frac{3}{2\\sqrt{3}} = -\\frac{\\sqrt{3}}{2}$ সুতরাং, $\\theta = 150^\\circ$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q48",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "একবিন্দুতে 120° কোণে ক্রিয়াশীল দুইটি বলের বৃহত্তর বলটির মান 10N এবং এদের লব্ধি ক্ষুদ্রতর বলটির উপর লম্ব।লব্ধির মান কত?",
          "options": [
            "$3 \\sqrt{3} N$",
            "$5 \\sqrt{3} N$",
            "$5 \\sqrt{2} N$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "sourceTag": "JB 22, CTG.B 21, DIN.B 19, CUET 12-13, DU A 15-16, DU A 06-07, DU A 03-04, অসীম স্যার, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$5 \\sqrt{3} N$।",
            "steps": [
              "$\\begin{array}{l}\\cos \\alpha=\\frac{-Q}{P} \\\\ \\Rightarrow \\cos 120=\\frac{-Q}{10} \\\\ P=10 \\mathrm{~N} \\\\ \\Rightarrow \\frac{-1}{2}=\\frac{-Q}{10} \\\\ \\Rightarrow 2 Q=10 \\Rightarrow Q=5 \\\\ R^{2}=P^{2}+Q^{2}+2 P Q \\cos \\alpha \\\\ =10^{2}+5^{2}+2 \\cdot 10 \\cdot 5 \\cdot-\\frac{1}{2} \\\\ =100+25-50 \\\\ =75 \\\\ R=\\sqrt{75}=5 \\sqrt{3} \\end{array}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q49",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "যদি সমান দু'টি বল কোন এক বিন্দুতে ক্রিয়া করে এবং বলদ্বয়ের লব্ধির বর্গ বলদ্বয়ের গুণফলের তিন গুণ হয় তবে বল দু'টির অর্ন্তভূক্ত কোণ হবে-",
          "options": [
            "30°",
            "45°",
            "75°",
            "60°"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 12-13",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "60°।",
            "steps": [
              "মনে করি, দুটি সমান বল$=P$ প্রশ্নমতে, $\\begin{array}{l}3 \\mathrm{p}^{2}=\\mathrm{R}^{2} \\\\ \\Rightarrow 3 \\mathrm{p}^{2}=\\mathrm{p}^{2}+\\mathrm{p}^{2}+2 \\cdot \\mathrm{pp} \\cos \\alpha \\\\ \\Rightarrow \\mathrm{p}^{2}=2 \\mathrm{p}^{2} \\cos \\alpha \\\\ \\Rightarrow \\cos \\alpha=\\frac{1}{2} \\\\ \\Rightarrow \\cos \\alpha=\\cos 60^{\\circ} \\\\ \\Rightarrow \\alpha=60^{\\circ}\\end{array}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q50",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "√3 একক দুটি সমান বল 120° কোণে এক বিন্দুতে ক্রিয়াশীল হলে তাদের লব্ধির মান কত?",
          "options": [
            "$\\sqrt{3}$ একক",
            "3 একক",
            "$2 \\sqrt{3}$ একক",
            "$4 \\sqrt{3}$ একক"
          ],
          "correctIndex": 0,
          "sourceTag": "DB 19, BB 19, SB 17, RUMC 23, DU A 11-12, অসীম স্যার, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$\\sqrt{3}$ একক।",
            "steps": [
              "প্রদত্ত তথ্য: প্রতিটি বলের মান, $P=Q=\\sqrt{3}$ একক বলদ্বয়ের মধ্যবর্তী কোণ, $\\theta=120^{\\circ}$ লব্ধির সূত্র প্রয়োগ: $\\begin{array}{c} R=\\sqrt{P^{2}+Q^{2}+2 P Q \\cos \\theta} \\\\ R=\\sqrt{(\\sqrt{3})^{2}+(\\sqrt{3})^{2}+2 \\times \\sqrt{3} \\times \\sqrt{3} \\times \\cos 120^{\\circ}} \\end{array}$ মানগুলি বসিয়ে: $\\begin{array}{c} R=\\sqrt{3+3+2 \\times 3 \\times\\left(-\\frac{1}{2}\\right)} \\quad\\left[\\because \\cos 120^{\\circ}=-\\frac{1}{2}\\right] \\\\ R=\\sqrt{6-3}=\\sqrt{3} \\end{array}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q51",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "একটি নির্দিষ্ট বেগে চলমান বস্তুর উপর কিছু বল কাজ করা শুরু করল। যদি ঐ সমস্ত বলগুলোর যোগফল শূন্য হয় তবে বস্তুটির-",
          "options": [
            "গতি কমে যাবে",
            "গতির দিক পরিবর্তন হবে",
            "ত্বরণ বেড়ে যাবে",
            "নির্দিষ্ট বেগে চলতে থাকবে"
          ],
          "correctIndex": 3,
          "sourceTag": "RU H 13-14",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "নির্দিষ্ট বেগে চলতে থাকবে।",
            "steps": [
              "নিউটনের প্রথম সূত্রানুসারে, যদি বস্তুর উপর প্রযুক্ত বলের যোগফল শূন্য হয়, তবে বস্তুটি তার বর্তমান গতিতে চলতে থাকবে।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q52",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "0 বিন্দুতে $\\vec{P}$ ভেক্টর ও $\\vec{Q}$ ভেক্টর ক্রিয়াশীল। এদের লব্ধি ভেক্টর $\\vec{R}$ । ভেক্টর $\\vec{P}$ ও $\\vec{Q}$ এর মধ্যবর্তী কোণ $\\alpha$ । ভেক্টর $\\vec{R}$ ও ভেক্টর $\\vec{P}$ এর মধ্যবর্তী কোণ $\\theta$ । $\\alpha=180^{\\circ}$ হলে, $\\theta=180^{\\circ}$ হবে যখন-",
          "options": [
            "$\\vec{P}>\\vec{Q}$",
            "$\\vec{Q}>\\vec{P}$",
            "$\\vec{P}=\\vec{Q}$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "sourceTag": "RU H 11-12",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$\\vec{Q}>\\vec{P}$।",
            "steps": [
              "$\\alpha=180^{\\circ}$ হলে $\\vec{P}$ ও $\\vec{Q}$ পরস্পর বিপরীতমুখী, তাই $R=|P-Q|$। $Q>P$ হলে লব্ধি $\\vec{Q}$ এর অভিমুখে, অর্থাৎ $\\vec{P}$ এর বিপরীতে ক্রিয়া করে, ফলে $\\theta=180^{\\circ}$। ($P>Q$ হলে $\\theta=0^{\\circ}$, আর $P=Q$ হলে $R=0$) $\\therefore$ উত্তর: $Q>P$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q53",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "এক বিন্দুতে ক্রিয়াশীল P নিউটন এবং 12N মানের দুইটি বলের লব্ধি $3 \\sqrt{7}$ যার ক্রিয়া রেখা P এর দিকে 90° কোণ উৎপন্ন করে। P এর মান কত নিউটন ?",
          "options": [
            "12",
            "11",
            "9",
            "$2 \\sqrt{7}$"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 08-09, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "9।",
            "steps": [
              "$\\begin{array}{c}12^{2}=P^{2}+(3 \\sqrt{7})^{2} \\\\ \\therefore P=9 N\\end{array}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q54",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "P এবং Q বল দুটির লব্ধির মান R। Q কে দ্বিগুণ করলে যদি নতুন লব্ধি P বলের ক্রিয়া রেখার উপর লম্ব হয়, তাহলে -",
          "options": [
            "R = 2Q",
            "P = Q",
            "R = Q",
            "P - 2Q cosα = 0"
          ],
          "correctIndex": 2,
          "sourceTag": "RU H 11-12",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "R = Q।",
            "steps": [
              "$\\tan 90^{\\circ}=\\frac{2 Q \\sin \\alpha}{P+2 Q \\cos \\alpha}=\\frac{1}{0} \\Rightarrow P+2 Q \\cos \\alpha=0$ $\\therefore P=-2 Q \\cos \\alpha$ এখন, $R^{2}=P^{2}+Q^{2}+2 P Q \\cos \\alpha=P^{2}+Q^{2}+Q(2P\\cos\\alpha)$ এবং $2Q\\cos\\alpha=-P$ বলে $2PQ\\cos\\alpha=-P^{2}$ $\\Rightarrow R^{2}=P^{2}+Q^{2}-P^{2}=Q^{2}$ লব্ধির মান ঋণাত্মক হয় না, $\\therefore R=Q$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q55",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "P এবং Q বল দুইটির মধ্যবর্তী কোণ 135° এবং এদের লব্ধি Q হলে P ও Q এর মধ্যে সম্পর্ক কোনটি?",
          "options": [
            "$P = \\sqrt{2}Q$",
            "$P = 3Q$",
            "$\\sqrt{2} P = Q$",
            "$P = Q$"
          ],
          "correctIndex": 0,
          "sourceTag": "GECP 23, RU H 10-11, CU A 20-21",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$P = \\sqrt{2}Q$।",
            "steps": [
              "প্রদত্ত মানসমূহ: দুটি বল $P$ এবং $Q$ মধ্যবর্তী কোণ $\\alpha = 135^\\circ$ লব্ধি $R = Q$ $P$ এবং $Q$-এর মধ্যে সম্পর্ক? সূত্র: লব্ধির সূত্র অনুযায়ী, $R^2 = P^2 + Q^2 + 2PQ \\cos\\alpha$ সমাধান: প্রদত্ত মানগুলো সূত্রে বসিয়ে পাই, $Q^2 = P^2 + Q^2 + 2PQ \\cos(135^\\circ)$Q^2 = P^2 + Q^2 + 2PQ \\left(-\\frac{1}{\\sqrt{2}}\\right)$Q^2 = P^2 + Q^2 - \\frac{2PQ}{\\sqrt{2}}$ $Q^2 = P^2 + Q^2 - \\sqrt{2}PQ$ উভয় পক্ষ থেকে $Q^2$ বিয়োগ করে পাই, $0 = P^2 - \\sqrt{2}PQ$ $P^2 = \\sqrt{2}PQ$ উভয় পক্ষকে $P$ দ্বারা ভাগ করে পাই (যেখানে $P \\neq 0$), $P = \\sqrt{2}Q$ অতএব, সঠিক উত্তরটি হলো: (A) $P = \\sqrt{2}Q$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q56",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "কোন বিন্দুতে ক্রিয়ারত দুইটি বলের একটির মান অপরটির দ্বিগুণ হলে এবং তাদের লব্ধি ক্ষুদ্রতরটির উপর লম্ব হলে, বলদ্বয়ের অন্তর্ভুক্ত কোণ হবে-",
          "options": [
            "60°",
            "120°",
            "90°",
            "210°"
          ],
          "correctIndex": 1,
          "sourceTag": "AMC 24, DU A 07-08, অসীম স্যার",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "120°।",
            "steps": [
              "$\\tan90°=\\frac{2P\\sin\\alpha}{P+2P\\cos\\alpha}\\Rightarrow\\frac{2P\\sin\\alpha}{P+2P\\cos\\alpha}=\\infty\\ \\Rightarrow P+2P\\cos\\alpha=0$ $\\Rightarrow\\cos\\alpha=-\\frac{1}{2}=\\cos120°\\ \\ \\therefore\\alpha=120^\\circ$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q57",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "5N এবং 10N মানের দুটি বল একটি কণার উপর আরোপিত হলে, নিম্নের কোন বলটি কণাটির উপর লব্ধি বল হতে পারে না?",
          "options": [
            "5N",
            "10N",
            "15N",
            "20N"
          ],
          "correctIndex": 3,
          "sourceTag": "DU A 06-07",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "20N।",
            "steps": [
              "5N এবং 10N মানের দুটি বলের লব্ধি 5N থেকে 15N এর মধ্যে সীমাবদ্ধ। সুতরাং option এর 20N বল লব্ধি বল হতে পারে না।",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q58",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "একই বিন্দুতে পরিবর্তনশীল কোণে প্রযুক্ত দুইটি বলের লব্ধির বৃহত্তম মান 17N; বল দুটি লম্বভাবে ক্রিয়াশীল হলে লব্ধির মান হয় 13 N। বল দুটির লব্ধির ক্ষুদ্রতম মান-",
          "options": [
            "6N",
            "7N",
            "5N",
            "8N"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 04-05, অসীম স্যার, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "7N।",
            "steps": [
              "$\\begin{array}{l}\\mathrm{P}+\\mathrm{Q}=17 \\text{ এবং } \\mathrm{P}^{2}+\\mathrm{Q}^{2}=169 \\\\ \\text{ এখন, } (\\mathrm{P}+\\mathrm{Q})^{2}=\\mathrm{P}^{2}+\\mathrm{Q}^{2}+2 \\mathrm{PQ} \\\\ \\Rightarrow 289=169+2 \\mathrm{PQ} \\therefore \\mathrm{PQ}=60 \\\\ (\\mathrm{P}-\\mathrm{Q})^{2}=169-120=49 \\therefore \\mathrm{P}-\\mathrm{Q}=7 \\mathrm{~N}\\end{array}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q59",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "একই বিন্দুতে ক্রিয়ারত 2 একক ও 3 একক মানের দুটি বলের লব্ধির মান 4 একক। বল দুটির অন্তর্ভুক্ত কোণ =?",
          "options": [
            "$\\cos^{- 1}{\\left ( \\frac{1}{4} \\right )}$",
            "$\\cos^{- 1}{\\left ( \\frac{1}{2} \\right )}$",
            "$\\cos^{- 1}{\\left ( \\frac{1}{3} \\right )}$",
            "$\\cos^{- 1}{\\left ( \\frac{1}{5} \\right )}$"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 02-03",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$\\cos^{- 1}{\\left ( \\frac{1}{4} \\right )}$।",
            "steps": [
              "$\\begin{aligned} 4^{2}=2^{2}+3^{2}+2 \\cdot 3 \\cdot 2 \\cdot \\cos \\alpha . \\\\ \\Rightarrow 16=4+9+12 \\cos \\alpha . \\\\ \\Rightarrow 3=12 \\cos \\alpha \\\\ \\Rightarrow \\alpha=\\cos ^{-1}\\left(\\frac{3}{12}\\right) \\\\ =\\cos ^{-1}\\left(\\frac{1}{4}\\right)\\end{aligned}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q60",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "কোন সমবাহু ত্রিভুজের এক কৌণিক বিন্দুতে দুই বাহু বরাবর দুটি বল p এবং 2p ক্রিয়া করে। বল দুটির লব্ধি কত এবং মধ্যবর্তী কোণ কত??",
          "options": [
            "$\\sqrt{7} p , \\tan^{- 1}{\\left ( \\frac{\\sqrt{3}}{2} \\right )}$",
            "$\\sqrt{5} p , \\tan^{- 1}{\\left ( \\frac{2}{3} \\right )}$",
            "$\\sqrt{7} p , \\tan^{- 1}{\\left ( \\frac{1}{2} \\right )}$",
            "$\\sqrt{5} p , \\tan^{- 1}{\\left ( 2 \\right )}$"
          ],
          "correctIndex": 0,
          "sourceTag": "NSTU B 17-18",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "$\\sqrt{7} p , \\tan^{- 1}{\\left ( \\frac{\\sqrt{3}}{2} \\right )}$।",
            "steps": [
              "১ম বল $=\\mathrm{P}$, ২য় বল $=2 \\mathrm{P}$, মধ্যবর্তী কোন, $\\theta=60^{\\circ}$ লব্ধি, $\\mathrm{R}=\\sqrt{\\mathrm{P}^{2}+(2 \\mathrm{P})^{2}+2 \\cdot \\mathrm{P} \\cdot 2 \\mathrm{P} \\cos 60^{\\circ}}=\\sqrt{7} \\mathrm{P}$ $\\tan \\theta=\\frac{2 \\mathrm{P} \\sin 60^{\\circ}}{\\mathrm{P}+2 \\mathrm{P} \\cos 60^{\\circ}}=\\frac{2 \\cdot \\frac{\\sqrt{3}}{2}}{1+2 \\cdot \\frac{1}{2}}=\\frac{\\sqrt{3}}{2} \\therefore \\theta=\\tan ^{-1} \\frac{\\sqrt{3}}{2}$ (শুদ্ধি নোট: প্রশ্নের ভাষায় \"মধ্যবর্তী কোণ কত\" লেখা হলেও সমবাহু ত্রিভুজে বলদ্বয়ের মধ্যবর্তী কোণ আগেই $60^\\circ$; অপশন ও ব্যাখ্যায় আসলে প্রথম বল $p$-এর সাথে লব্ধির উৎপন্ন কোণ $\\theta = \\tan^{-1}!\\left(\\frac{\\sqrt{3}}{2}\\right)$ নির্ণয় করা হয়েছে।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t1:q61",
          "typeId": 40801,
          "formulaIndex": 0,
          "formulaLabel": "দুইটি বলের লব্ধির মান ও কোণ",
          "prompt": "যদি দুইটি বল 12N এবং 5N একটি কণার উপর ক্রিয়া করে এবং বল দুটি দ্বারা সৃষ্ট কোণ 60° হয় তবে বল দুটির লব্ধি প্রথম বলের সাথে কত কোণ উৎপন্ন করে?",
          "options": [
            "16.63°",
            "20.63°",
            "88.34°",
            "11.54°"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 00-01",
          "explanation": {
            "formulaUsed": "দুইটি বলের লব্ধির মান ও কোণ",
            "whyThisValue": "16.63°।",
            "steps": [
              "$\\tan \\theta=\\frac{5 \\sin 60^{\\circ}}{12+5 \\cos 60^{\\circ}} \\therefore \\theta=16.63^{\\circ}$",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "math-p2-ch08-statics:t2",
      "mappedTypeId": 40802,
      "title": "লম্বাংশ এবং ত্রিভুজ ও বহুভুজ সূত্র",
      "questions": [
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t2:q1",
          "typeId": 40802,
          "formulaIndex": 0,
          "formulaLabel": "লম্বাংশ এবং ত্রিভুজ ও বহুভুজ সূত্র",
          "prompt": "S, T, U বল তিনটি O বিন্দুতে সাম্যাবস্থায় রয়েছে। তাদের মান যথাক্রমে 1, 1 ও $\\sqrt{2}$ হলে, T ও U-এর অন্তর্ভুক্ত কোণের মান হবে –",
          "options": [
            "120°",
            "135°",
            "90°",
            "60°"
          ],
          "correctIndex": 1,
          "sourceTag": "CU A 23-24",
          "explanation": {
            "formulaUsed": "লম্বাংশ এবং ত্রিভুজ ও বহুভুজ সূত্র",
            "whyThisValue": "135°।",
            "steps": [
              "$\\theta=\\cos ^{-1} \\frac{1^{2}-1^{2}-(\\sqrt{2})^{2}}{2 \\times 1 \\times \\sqrt{2}}=\\cos ^{-1}\\left(-\\frac{1}{\\sqrt{2}}\\right)=135^{\\circ}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t2:q2",
          "typeId": 40802,
          "formulaIndex": 0,
          "formulaLabel": "লম্বাংশ এবং ত্রিভুজ ও বহুভুজ সূত্র",
          "prompt": "2F ও F মানে ক্রিয়াশীল বলের প্রথমটিকে দ্বিগুণ করে দ্বিতীয় টির মান 8 একক বৃদ্ধি করলে লব্ধি একই থাকবে F এর মান কত?",
          "options": [
            "12",
            "6",
            "4",
            "8"
          ],
          "correctIndex": 3,
          "sourceTag": "BUP FST 21-22",
          "explanation": {
            "formulaUsed": "লম্বাংশ এবং ত্রিভুজ ও বহুভুজ সূত্র",
            "whyThisValue": "8।",
            "steps": [
              "১ম ক্ষেত্রে, $\\tan\\theta = \\frac{F\\sin\\alpha}{2F + F\\cos\\alpha} \\text{ —— (i)}$ ২য় ক্ষেত্রে, $\\tan\\theta = \\frac{(F + 8)\\sin\\alpha}{4F + (F + 8)\\cos\\alpha} \\text{ —— (ii)}$ প্রশ্নমতে, $\\frac{F\\sin\\alpha}{2F + F\\cos\\alpha} = \\frac{(F + 8)\\sin\\alpha}{4F + (F + 8)\\cos\\alpha}$ বা, $4F^2 + F^2\\cos\\alpha + 8F\\cos\\alpha = 2F^2 + F^2\\cos\\alpha + 16F + 8F\\cos\\alpha$ বা, $2F^2 = 16F$ $\\therefore F = 8$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t2:q3",
          "typeId": 40802,
          "formulaIndex": 0,
          "formulaLabel": "লম্বাংশ এবং ত্রিভুজ ও বহুভুজ সূত্র",
          "prompt": "5N, 7N এবং 8N বলত্রয় একটি বস্তুর উপরক্রিয়া করে ভারসাম্য সৃষ্টি করলে, 8N ও SN বলদ্বয়ের মধ্যবর্তী কোণ কত?",
          "options": [
            "120°",
            "60°",
            "30°",
            "20°"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "explanation": {
            "formulaUsed": "লম্বাংশ এবং ত্রিভুজ ও বহুভুজ সূত্র",
            "whyThisValue": "120°।",
            "steps": [
              "সঠিক উত্তর: (A) 120° প্রদত্ত মানসমূহ: প্রথম বল, $P = 5 \\text{N}$ দ্বিতীয় বল, $Q = 7 \\text{N}$ তৃতীয় বল, $R = 8 \\text{N}$ যেহেতু তিনটি বল একটি বস্তুর উপর ক্রিয়া করে ভারসাম্য সৃষ্টি করে, তাই লব্ধি শূন্য হবে। আমরা 8N এবং 5N বলদ্বয়ের মধ্যবর্তী কোণ নির্ণয় করব। ধরি 8N এবং 5N বলদ্বয়ের মধ্যবর্তী কোণ $\\alpha$। তাহলে, লব্ধির সূত্র অনুযায়ী, $P$ এবং $R$ বলের লব্ধি $Q$ এর সমান ও বিপরীত হবে। সূত্র: $Q^2 = P^2 + R^2 + 2PR \\cos \\alpha$ মানসমূহ বসিয়ে: $(7)^2 = (5)^2 + (8)^2 + 2(5)(8) \\cos \\alpha$ সমাধান: $49 = 25 + 64 + 80 \\cos \\alpha$49 = 89 + 80 \\cos \\alpha$49 - 89 = 80 \\cos \\alpha$-40 = 80 \\cos \\alpha$\\cos \\alpha = \\frac{-40}{80}$\\cos \\alpha = -\\frac{1}{2}$\\alpha = \\cos^{-1}\\left(-\\frac{1}{2}\\right)$ $\\alpha = 120^\\circ$ সুতরাং, 8N ও 5N বলদ্বয়ের মধ্যবর্তী কোণ $120^\\circ$। (শুদ্ধি নোট: প্রশ্নে SN অংশটি 5N-এর OCR মুদ্রণত্রুটি। গাণিতিক উত্তর (ক) $120^\\circ$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t2:q4",
          "typeId": 40802,
          "formulaIndex": 0,
          "formulaLabel": "লম্বাংশ এবং ত্রিভুজ ও বহুভুজ সূত্র",
          "prompt": "কোন একটি বিন্দুতে 2P এবং P মানের দুটি বল ক্রিয়ারত। প্রথমটিকে তিনগুন এবং দ্বিতীয়টিকে 12 একক বৃদ্ধি করলে লব্ধির দিক অপরিবর্তিত থাকে। P এর মান কত?",
          "options": [
            "6 একক",
            "12 একক",
            "18 একক",
            "3 একক"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 13-14, RU C 14-15, অসীম স্যার",
          "explanation": {
            "formulaUsed": "লম্বাংশ এবং ত্রিভুজ ও বহুভুজ সূত্র",
            "whyThisValue": "6 একক।",
            "steps": [
              "$\\begin{array}{l} \\text { 1st case } \\tan \\theta=\\frac{\\mathrm{P} \\sin \\alpha}{2 \\mathrm{P}+\\mathrm{P} \\cos \\alpha} \\ldots . . \\text { (i) } \\\\ \\text { 2nd case } \\tan \\theta=\\frac{(\\mathrm{P}+12) \\sin \\alpha}{6 \\mathrm{P}+(\\mathrm{P}+12) \\cos \\alpha} \\\\ \\text{ (i) ও (ii) হতে পাই, } \\frac{\\mathrm{P} \\sin \\alpha}{2 \\mathrm{P}+\\mathrm{P} \\cos \\alpha}=\\frac{(\\mathrm{P}+12) \\sin \\alpha}{6 \\mathrm{P}+(\\mathrm{P}+12) \\cos \\alpha} \\\\ \\Rightarrow 6 \\mathrm{p}+(\\mathrm{P}+12) \\cos \\alpha=2 \\mathrm{P}+24+(\\mathrm{P}+12) \\cos \\alpha \\\\ \\Rightarrow 4 \\mathrm{P}=24 \\Rightarrow \\mathrm{P}=6 \\text{ একক } \\\\ \\end{array}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t2:q5",
          "typeId": 40802,
          "formulaIndex": 0,
          "formulaLabel": "লম্বাংশ এবং ত্রিভুজ ও বহুভুজ সূত্র",
          "prompt": "ABC একটি সমবাহু ত্রিভুজ এবং 3P, 7P ও 5P মানের তিনটি বলের দিক যথাক্রমে AB, BC ও CA এর দিকে। বল তিনটির লব্ধির মান কত?",
          "options": [
            "3P",
            "2P",
            "2√3P",
            "3√2P"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 00-01",
          "explanation": {
            "formulaUsed": "লম্বাংশ এবং ত্রিভুজ ও বহুভুজ সূত্র",
            "whyThisValue": "2√3P।",
            "steps": [
              "তিনটি বল সমান্তর ধারায় থাকলে এবং এরা পরস্পর পরস্পরের সাথে ১২০° কোণে ক্রিয়াশীল থাকলে - বলত্রয়ের লব্ধি $= \\sqrt{3} \\times$ ক্রমিক বলদ্বয়ের অন্তর $= \\sqrt{3} \\times 2\\mathrm{P} = 2\\sqrt{3}\\mathrm{P}$",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "math-p2-ch08-statics:t3",
      "mappedTypeId": 40803,
      "title": "পরিকেন্দ্র,ভরকেন্দ্র,লম্বকেন্দ্র ও অন্তকেন্দ্র",
      "questions": [
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t3:q1",
          "typeId": 40803,
          "formulaIndex": 0,
          "formulaLabel": "পরিকেন্দ্র,ভরকেন্দ্র,লম্বকেন্দ্র ও অন্তকেন্দ্র",
          "prompt": "একটি সমবাহু ত্রিভুজের বাহুত্রয়ের সমান্তরালে একইক্রমে সমবিন্দুতে কার্যরত 6, 10, 14 একক মানের তিনটি বেগের লব্ধির মান হবে -",
          "options": [
            "4√3 একক",
            "7√3 একক",
            "10√3 একক",
            "15√3 একক"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 16-17, অসীম স্যার, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "পরিকেন্দ্র,ভরকেন্দ্র,লম্বকেন্দ্র ও অন্তকেন্দ্র",
            "whyThisValue": "4√3 একক।",
            "steps": [
              "$14-10=10-6=4$ বাহুর সংখ্যা $=3 \\therefore$ লব্ধির মান $=\\sqrt{3}\\times 4=4\\sqrt{3}$ একক অথবা, সমান্তর ধারাভূক্ত হলে, লব্ধি = √3 x সাধারণ অন্তর (শুদ্ধি নোট: এটি মূলত Type 2 (ত্রিভুজ সূত্র / সমান্তর ধারার বল বা বেগের লব্ধি) সংক্রান্ত প্রশ্ন এবং এখানে বলের পরিবর্তে বেগ (একক) ব্যবহৃত হয়েছে। গাণিতিক উত্তর (ক) $4\\sqrt{3}$ একক সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t3:q2",
          "typeId": 40803,
          "formulaIndex": 0,
          "formulaLabel": "পরিকেন্দ্র,ভরকেন্দ্র,লম্বকেন্দ্র ও অন্তকেন্দ্র",
          "prompt": "$\\triangle ABC$ এর কৌণিক বিন্দু $A, B$ ও $C$ তে যথাক্রমে $P, Q$ এবং $R$ তিনটি সদৃশ সমান্তরাল বল ক্রিয়াশীল। লব্ধি ত্রিভুজের ভরকেন্দ্রগামী হলে-",
          "options": [
            "$P : Q : R = \\sin A : \\sin B : \\sin C$",
            "$P : Q : R = \\tan A : \\tan B : \\tan C$",
            "$P : Q : R = \\sin 2A : \\sin 2B : \\sin 2C$",
            "$P : Q : R = 1 : 1 : 1$"
          ],
          "correctIndex": 3,
          "sourceTag": "BB 21, RU C 16-17, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "পরিকেন্দ্র,ভরকেন্দ্র,লম্বকেন্দ্র ও অন্তকেন্দ্র",
            "whyThisValue": "$P : Q : R = 1 : 1 : 1$।",
            "steps": [
              "ধরি, লব্ধি $R^{\\prime}$। $AD, BE$ ও $CF$ এর মধ্যমা এবং $G$ ত্রিভুজের ভরকেন্দ্র। ধরি, $AD = BE = CF = x$। $\\therefore$ মধ্যমা অপর বাহুর উপর লম্ব। A বিন্দুর চারদিকে মোমেন্ট নিয়ে, $P \\cdot AD = R^{\\prime} \\cdot AG \\Rightarrow P \\cdot x = R^{\\prime} \\cdot \\frac{2}{3}x \\Rightarrow \\frac{1}{2}P = \\frac{R^{\\prime}}{3}$। B বিন্দুতে, $Q \\cdot BE = R^{\\prime} \\cdot BG \\Rightarrow \\frac{1}{2}Q = R^{\\prime}/3$। C বিন্দুতে, $\\frac{1}{2}R = \\frac{R^{\\prime}}{3}$। $\\therefore P=Q=R \\Rightarrow P:Q:R=1:1:1$ (শুদ্ধি নোট: ব্যাখ্যার \"মধ্যমা অপর বাহুর উপর লম্ব\" উক্তিটি কেবল সমবাহু ত্রিভুজের ক্ষেত্রে সত্য, সাধারণ $\\triangle ABC$-এর জন্য নয়। যেকোনো ত্রিভুজের জন্য সঠিক প্রমাণ: $G$ মধ্যমা $AD$-কে $2:1$ অনুপাতে ভাগ করে; $BC$ বাহু সাপেক্ষে ভ্রামক নিলে $P \\cdot h_A = (P+Q+R) \\cdot \\frac{1}{3}h_A \\implies P = \\frac{P+Q+R}{3}$, একইভাবে $Q = R = P$, তাই $P:Q:R = 1:1:1$।)",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "math-p2-ch08-statics:t4",
      "mappedTypeId": 40804,
      "title": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
      "questions": [
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t4:q1",
          "typeId": 40804,
          "formulaIndex": 0,
          "formulaLabel": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
          "prompt": "P, P$\\sqrt{3}$, P বল তিনটি সাম্যাবস্থায় থাকলে প্রথম বলদ্বয়ের মধ্যবর্তী কোণ কত?",
          "options": [
            "90°",
            "120°",
            "130°",
            "150°"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 25-26 (Shift-1)",
          "explanation": {
            "formulaUsed": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
            "whyThisValue": "150°।",
            "steps": [
              "প্রদত্ত মানসমূহ: প্রথম বল, $P_1=P$ দ্বিতীয় বল, $P_2=\\sqrt{3}P$ তৃতীয় বল, $P_3=P$ প্রথম দুই বলের মধ্যবর্তী কোণ, $\\alpha=?$ সূত্র: তিনটি বল সাম্যাবস্থায় থাকলে প্রথম দুই বলের লব্ধির মান তৃতীয় বলের সমান এবং বিপরীতমুখী হবে। তাই, $P_3^2=P_1^2+P_2^2+2P_1P_2\\cos\\alpha$ মান বসিয়ে, $P^2=P^2+(\\sqrt{3}P)^2+2(P)(\\sqrt{3}P)\\cos\\alpha$ সমাধান: $P^2=P^2+3P^2+2\\sqrt{3}P^2\\cos\\alpha \\Rightarrow -3P^2=2\\sqrt{3}P^2\\cos\\alpha \\Rightarrow \\cos\\alpha=-\\frac{\\sqrt{3}}{2} \\Rightarrow \\alpha=150^\\circ$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t4:q2",
          "typeId": 40804,
          "formulaIndex": 0,
          "formulaLabel": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
          "prompt": "একটি আনত সমতলে $10 \\mathrm{~kg}$ ওজনের একটি বস্তুকে সমতল বরাবর $2 \\mathrm{~kg}$ ওজনের বল এবং একটি আনুভূমিক বল প্রয়োগ করে স্থিরভাবে রাখা হয়েছে। যদি ভূমির সতলের নতি $\\theta=\\sin ^{-1} \\frac{3}{5}$ হয়, তবে আনুভূমিক বলটি নির্ণয় কর।",
          "options": [
            "$10 \\mathrm{~kg}$",
            "$5 \\mathrm{~kg}$",
            "$0.5 \\mathrm{~kg}$",
            "$5.5 \\mathrm{~kg}$"
          ],
          "correctIndex": 1,
          "sourceTag": "CUET 11-12, BUTEX 21-22, অসীম স্যার",
          "explanation": {
            "formulaUsed": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
            "whyThisValue": "$5 \\mathrm{~kg}$।",
            "steps": [
              "$\\begin{array}{l}\\text \\{ Here, \\} \\Sigma \\mathrm{F}=0 \\\\ 2+\\mathrm{F} \\cos \\theta=\\mathrm{W} \\sin \\theta \\\\ \\Rightarrow \\mathrm{F} \\cos \\left(\\sin ^{-1} \\frac{3}{5}\\right)=\\mathrm{W} \\sin \\left(\\sin ^{-1} \\frac{3}{5}\\right) -2\\\\ \\Rightarrow \\mathrm{F} \\cos \\left(\\sin ^{-1} \\frac{4}{5}\\right)=\\frac{3 \\mathrm{~W}}{5}-2 \\\\ \\Rightarrow \\frac{4 \\mathrm{~F}}{5}=\\frac{10 \\times 3}{5}-2 \\therefore \\mathrm{F}=5\\end{array}$ (শুদ্ধি নোট: ব্যাখ্যার তৃতীয় লাইনে $\\cos(\\sin^{-1}\\frac{4}{5})$ মুদ্রণত্রুটি রয়েছে; সঠিক রূপ $\\cos(\\cos^{-1}\\frac{4}{5}) = \\frac{4}{5}$ (যেহেতু $\\sin\\theta = \\frac{3}{5} \\implies \\cos\\theta = \\frac{4}{5}$)। চূড়ান্ত উত্তর (খ) $5\\text{ kg}$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t4:q3",
          "typeId": 40804,
          "formulaIndex": 0,
          "formulaLabel": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
          "prompt": "$P, \\sqrt{3}\\ P, P$ বলগুলো সাম্যাবস্থায় থাকলে প্রথম বল দুইটির মধ্যবর্তী কোণ কত?",
          "options": [
            "$60^\\circ$",
            "$120^\\circ$",
            "$150^\\circ$",
            "$210^\\circ$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "explanation": {
            "formulaUsed": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
            "whyThisValue": "$150^\\circ$।",
            "steps": [
              "সাম্যাবস্থায় প্রথম দুইটি বলের লব্ধি = তৃতীয় বল = P মনে করি, P ও √3P বলদ্বয়ের মধ্যবর্তী কোণ α ∴ P² = P² + (√3P)² + 2·P·√3P cosα ⇒ 0 = 3P² + 2√3P² cosα ⇒ cosα = −3/(2√3) = −√3/2 ∴ α = 150°",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t4:q4",
          "typeId": 40804,
          "formulaIndex": 0,
          "formulaLabel": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
          "prompt": "5ft দীর্ঘ একটি দড়ির এক প্রান্ত একটি উলম্ব দেয়ালে আটকানো এবং অন্য প্রান্ত 10ft ব্যাসার্ধবিশিষ্ট একটি গোলকের সাথে যুক্ত। গোলকের ওজন √5kg হলে দড়ির টান কত kg?",
          "options": [
            "$3 \\mathrm{~kg}$-wt",
            "$5 \\mathrm{~kg}$-wt",
            "$2 \\mathrm{~kg}$-wt",
            "$1.5 \\mathrm{~kg}$-wt"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
            "whyThisValue": "$3 \\mathrm{~kg}$-wt।",
            "steps": [
              "$\\begin{array}{l}\\mathrm{BC}=10 \\\\ \\mathrm{AC}=10+5=15 \\\\ \\mathrm{AB}=\\sqrt{\\mathrm{AC}^{2}-\\mathrm{BC}^{2}} \\\\ =\\sqrt{225-100} \\\\ =\\sqrt{125}\\end{array}$ $\\begin{array}{l}\\frac{W}{A B}=\\frac{T}{A C}=\\frac{R}{B C} \\\\ =\\frac{\\sqrt{5}}{\\sqrt{125}}=\\frac{T}{15} \\\\ \\therefore T=15 \\times \\frac{\\sqrt{5}}{5 \\sqrt{5}}=3\\text{ kg-wt}\\end{array}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t4:q5",
          "typeId": 40804,
          "formulaIndex": 0,
          "formulaLabel": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
          "prompt": "কোনো বিন্দুতে 3P এবং 2P দুইটি বলের লব্ধি R; প্রথম বলটির মান দ্বিগুণ করলে লব্ধির মানও দ্বিগুণ হয়। বলদ্বয়ের অন্তর্গত কোণ কত হবে?",
          "options": [
            "$\\frac{\\pi}{3}$",
            "$\\frac{\\pi}{6}$",
            "$\\frac{2\\pi}{3}$",
            "$\\frac{5\\pi}{6}$"
          ],
          "correctIndex": 2,
          "sourceTag": "GST A 23-24",
          "explanation": {
            "formulaUsed": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
            "whyThisValue": "$\\frac{2\\pi}{3}$।",
            "steps": [
              "$3P$ এবং $2P$ বলের লব্ধি $R$ হলে, $R^2 = (3P)^2 + (2P)^2 + 2 \\cdot 3P \\cdot 2P \\cos\\alpha \\Rightarrow R^2 = 13P^2 + 12P^2 \\cos\\alpha$ আবার, $6P$ এবং $2P$ বলের লব্ধি $2R$ হলে, $(2R)^2 = (6P)^2 + (2P)^2 + 2 \\cdot 6P \\cdot 2P \\cos\\alpha$\\Rightarrow 4R^2 = 40P^2 + 24P^2 \\cos\\alpha$\\Rightarrow 4(13P^2 + 12P^2 \\cos\\alpha) = 40P^2 + 24P^2 \\cos\\alpha$ $\\Rightarrow 24P^2 \\cos\\alpha = -12P^2 \\Rightarrow \\cos\\alpha = -\\frac{1}{2} \\Rightarrow \\alpha = \\frac{2\\pi}{3}$ (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি দুইটি বলের লব্ধি সংক্রান্ত, তাই মূলত Type 1-এর অন্তর্ভুক্ত। গাণিতিক উত্তর (গ) $\\frac{2\\pi}{3}$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t4:q6",
          "typeId": 40804,
          "formulaIndex": 0,
          "formulaLabel": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
          "prompt": "তিনটি সমতলীয় বল P, Q এবং R কোনো বিন্দুতে ক্রিয়া করে সাম্যাবস্থায় আছে। যদি P এবং Q এর মান যথাক্রমে $5\\sqrt{3}$N ও 5N এবং তাদের মধ্যবর্তী কোণ $\\pi/2$ হয়, তাহলে R, Q এর সঙ্গে কত কোণ তৈরি করবে?",
          "options": [
            "$\\pi/4$",
            "$\\pi/3$",
            "$2\\pi/3$",
            "$3\\pi/4$"
          ],
          "correctIndex": 2,
          "sourceTag": "GST A 22-23",
          "explanation": {
            "formulaUsed": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
            "whyThisValue": "$2\\pi/3$।",
            "steps": [
              "বলত্রয় সাম্যাবস্থায় থাকলে প্রত্যেকটি বল অপর বলদ্বয়ের লব্ধির সমান হবে। $R^2 = P^2 + Q^2 + 2PQ \\cos \\alpha$\\Rightarrow R^2 = (5\\sqrt{3})^2 + 5^2 + 2 \\cdot 5\\sqrt{3} \\cdot 5 \\cos \\frac{\\pi}{2}$\\Rightarrow R^2 = 100 + 0 \\Rightarrow R = 10$ লামির উপপাদ্য অনুসারে, $\\frac{R}{\\sin(P \\wedge Q)} = \\frac{P}{\\sin(R \\wedge Q)}$\\Rightarrow \\frac{10}{\\sin \\frac{\\pi}{2}} = \\frac{5\\sqrt{3}}{\\sin(R \\wedge Q)} \\Rightarrow \\sin(R \\wedge Q) = \\frac{\\sqrt{3}}{2} = \\sin \\frac{2\\pi}{3}$\\Rightarrow R \\wedge Q = 2\\pi/3$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t4:q7",
          "typeId": 40804,
          "formulaIndex": 0,
          "formulaLabel": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
          "prompt": "তিনটি বল P, $\\sqrt{3}$P, P সাম্যাবস্থায় থাকলে প্রথম দুইটি বলের মধ্যবর্তী কোণ",
          "options": [
            "60°",
            "90°",
            "120°",
            "150°"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 19-20 (Group-1)",
          "explanation": {
            "formulaUsed": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
            "whyThisValue": "150°।",
            "steps": [
              "P, $\\sqrt{3}$P, P বলত্রয় সাম্যাবস্থায় থাকলে, ১ ম দুটি বলের লব্ধি হবে ৩য় বলটি। $\\therefore P^2 = P^2 + (\\sqrt{3}P)^2 + 2.P.\\sqrt{3}P \\cos\\alpha$ $\\Rightarrow \\cos\\alpha = \\frac{-\\sqrt{3}}{2} \\Rightarrow \\alpha = 150^\\circ$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t4:q8",
          "typeId": 40804,
          "formulaIndex": 0,
          "formulaLabel": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
          "prompt": "কোন বস্তুর A ও B বিন্দুতে যথাক্রমে 5 একক ও 3 একক মানের দুইটি সদৃশ সমান্তরাল বল ক্রিয়ারত। যদি বলদ্বয় পরস্পরের অবস্থান বিনিময় করে তবে লব্ধির ক্রিয়াবিন্দু AB রেখা বরাবর কতদূর সরে যাবে?",
          "options": [
            "$\\frac{A B}{3}$",
            "$\\frac{A B}{4}$",
            "$\\frac{A B}{2}$",
            "$\\frac{A B}{5}$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 18-19",
          "explanation": {
            "formulaUsed": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
            "whyThisValue": "$\\frac{A B}{4}$।",
            "steps": [
              "$(5-3) \\mathrm{AB}=(5+3) \\mathrm{x} \\therefore \\mathrm{x}=\\frac{\\mathrm{AB}}{4}$ (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি সদৃশ সমান্তরাল বলের অবস্থান বিনিময় সংক্রান্ত, তাই মূলত Type 5-এর অন্তর্ভুক্ত। গাণিতিক উত্তর (খ) $\\frac{AB}{4}$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t4:q9",
          "typeId": 40804,
          "formulaIndex": 0,
          "formulaLabel": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
          "prompt": "5 কেজি ওজনের একটি বস্তুকে দুটি বল দ্বারা টেনে রাখা হয়েছে। তাদের একটি আনুভুমিক বরাবর এবং অপরটি আনুভুমিকের সাথে 300 কোণ করেছে। বলদ্বয়ের মান কত ?",
          "options": [
            "5 কেজি ও 10 কেজি",
            "15 কেজি ও 3 কেজি",
            "$5 \\sqrt{3}$ কেজি ও 10 কেজি",
            "$2 \\sqrt{3}$ কেজি ও 5 কেজি"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 13-14 SET 1",
          "explanation": {
            "formulaUsed": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
            "whyThisValue": "$5 \\sqrt{3}$ কেজি ও 10 কেজি।",
            "steps": [
              "$\\begin{array}{l} \\frac{F_{1}}{\\sin 240^{\\circ}}=\\frac{F_{2}}{\\sin 90^{\\circ}}=\\frac{W}{\\sin 30^{\\circ}} \\\\ \\therefore F_{1}=\\frac{W}{\\sin 30^{\\circ}} \\times \\sin 240^{\\circ}=-49 \\sqrt{3} \\mathrm{~N}=-5 \\sqrt{3} \\mathrm{~kg}-\\mathrm{wt} \\\\ \\mathrm{F}_{2}=\\frac{\\mathrm{W}}{\\sin 30^{\\circ}} \\times \\sin 90^{\\circ}=98 \\mathrm{~N}=10 \\mathrm{~kg}-\\mathrm{wt} \\end{array}$ (শুদ্ধি নোট: প্রশ্নে 300 অংশটি $30^\\circ$-এর OCR মুদ্রণত্রুটি। গাণিতিক উত্তর (গ) $5\\sqrt{3}$ কেজি ও $10$ কেজি সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t4:q10",
          "typeId": 40804,
          "formulaIndex": 0,
          "formulaLabel": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
          "prompt": "একটি বিন্দুতে ক্রিয়ারত তিনটি বল যদি সাম্যাবস্থায় থাকে তবে প্রতিটি বল অপর বল দুইটির অন্তর্গত কোণের sine এর-",
          "options": [
            "ব্যস্তানুপাতিক",
            "সমানুপাতিক",
            "বর্গানুপাতিক",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "sourceTag": "RU F 11-12",
          "explanation": {
            "formulaUsed": "বলজোটের সাম্যবস্থা ও লামির উপপাদ্য সংক্রান্ত",
            "whyThisValue": "সমানুপাতিক।",
            "steps": [
              "লামির উপপাদ্য: ভিন্ন ভিন্ন রেখা বরাবর কার্যরত তিনটি সমবিন্দু সমতলীয় বল সাম্যাবস্থায় থাকলে, তাদের প্রতিটি বলের মান অপর দুইটি অন্তর্গত কোনের সাইনের সমানুপাতিক হবে।",
              "________________"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "math-p2-ch08-statics:t5",
      "mappedTypeId": 40805,
      "title": "সমান্তরাল বলের ক্ষেত্রে লব্ধি সংক্রান্ত ও খুটি বিষয়ক",
      "questions": [
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t5:q1",
          "typeId": 40805,
          "formulaIndex": 0,
          "formulaLabel": "সমান্তরাল বলের ক্ষেত্রে লব্ধি সংক্রান্ত ও খুটি বিষয়ক",
          "prompt": "একটি ঝুলন্ত বস্তুর ওজন $12\\text{ kg}$। এটিকে দুটি বল $P$ এবং $Q$ প্রয়োগ করে একটি অবস্থানে রাখা হয়েছে। $P$ অনুভূমিকভাবে কাজ করছে। যেখানে $Q$ অনুভূমিকের সাথে $45^\\circ$ কোণ তৈরি করে কাজ করছে। $Q$ এর মান কত?",
          "options": [
            "$\\frac{12}{\\sqrt{2}}\\text{ kg-wt}$",
            "$12\\sqrt{3}\\text{ kg-wt}$",
            "$6\\sqrt{3}\\text{ kg-wt}$",
            "$12\\sqrt{2}\\text{ kg-wt}$"
          ],
          "correctIndex": 3,
          "sourceTag": "BUP 25-26 (FST)",
          "explanation": {
            "formulaUsed": "সমান্তরাল বলের ক্ষেত্রে লব্ধি সংক্রান্ত ও খুটি বিষয়ক",
            "whyThisValue": "$12\\sqrt{2}\\text{ kg-wt}$।",
            "steps": [
              "প্রদত্ত মানসমূহ: বস্তুর ওজন, $W=12,\\text{kg-wt}$ $P$ অনুভূমিক বল $Q$ অনুভূমিকের সঙ্গে $45^\\circ$ কোণ করে নির্ণেয়: $Q=?$ সূত্র: তিনটি সমবস্থাবস্থার বলের ক্ষেত্রে ল্যামির উপপাদ্য অনুযায়ী, $\\frac{Q}{\\sin 90^\\circ}=\\frac{W}{\\sin 135^\\circ}$ মান বসিয়ে, $\\frac{Q}{\\sin 90^\\circ}=\\frac{12}{\\sin 135^\\circ}$ সমাধান: $\\sin 90^\\circ=1, \\qquad \\sin 135^\\circ=\\sin 45^\\circ=\\frac{1}{\\sqrt{2}}$ অতএব, $\\frac{Q}{1}=\\frac{12}{1/\\sqrt{2}} \\Rightarrow Q=12\\sqrt{2},\\text{kg-wt}$ (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি লামির উপপাদ্য ও সমবিন্দু বলের সাম্যাবস্থা সংক্রান্ত, তাই মূলত Type 4-এর অন্তর্ভুক্ত। গাণিতিক উত্তর (ঘ) $12\\sqrt{2}\\text{ kg-wt}$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t5:q2",
          "typeId": 40805,
          "formulaIndex": 0,
          "formulaLabel": "সমান্তরাল বলের ক্ষেত্রে লব্ধি সংক্রান্ত ও খুটি বিষয়ক",
          "prompt": "12N ও 8N দু'টি সমান্তরাল বল 10 মিটার লম্বা একটি হালকা দন্ডের দুই প্রান্তে কার্যকর হলে বৃহত্তর বল হতে লব্ধি যতদূরে ক্রিয়া করে-",
          "options": [
            "2 মিটার",
            "4 মিটার",
            "6 মিটার",
            "8 মিটার"
          ],
          "correctIndex": 1,
          "sourceTag": "RB 22, ACC 23, অসীম স্যার",
          "explanation": {
            "formulaUsed": "সমান্তরাল বলের ক্ষেত্রে লব্ধি সংক্রান্ত ও খুটি বিষয়ক",
            "whyThisValue": "4 মিটার।",
            "steps": [
              "বৃহত্তর বল হতে লব্ধির ক্রিয়াবিন্দুর দূরত্ব = AC $\\begin{array}{l}\\frac{12}{\\mathrm{BC}}=\\frac{8}{\\mathrm{AC}} \\Rightarrow \\frac{12}{\\mathrm{AB}-\\mathrm{AC}}=\\frac{8}{\\mathrm{AC}} \\\\ \\Rightarrow 12 \\mathrm{AC}=8(\\mathrm{AB}-\\mathrm{AC}) \\\\ \\Rightarrow 12 \\mathrm{AC}=8.10-8 \\mathrm{AC} \\\\ \\Rightarrow 20 \\mathrm{AC}=80 \\Rightarrow \\mathrm{AC}=4\\text{ m}\\end{array}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t5:q3",
          "typeId": 40805,
          "formulaIndex": 0,
          "formulaLabel": "সমান্তরাল বলের ক্ষেত্রে লব্ধি সংক্রান্ত ও খুটি বিষয়ক",
          "prompt": "6 মিটার দীর্ঘ এবং 40 কেজি ওজনের AB একটি তক্তা দুইটি কিলকের উপর আনুভূমিকভাবে স্থাপিত। কিলক দুইটির একটি A প্রান্তে এবং অন্যটি B প্রান্ত থেকে 2 মিটার ভিতরে অবস্থিত। তক্তাটি না উল্টিয়ে 80 কেজি ওজনের একটি লোক B প্রান্তের দিকে কতদূর যেতে পারবে?",
          "options": [
            "1.8",
            "1.5",
            "2",
            "0.5"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সমান্তরাল বলের ক্ষেত্রে লব্ধি সংক্রান্ত ও খুটি বিষয়ক",
            "whyThisValue": "0.5।",
            "steps": [
              "এখানে, তক্তার ওজন, W = 40 kg তক্তার দৈর্ঘ্য, AB = 6m A থেকে এবং B থেকে 2m ভেতরে P ও Q বিন্দুতে কিলক দ্বারা তক্তার ভর ভারসাম্যে আছে। তাহলে, P ও Q এর মধ্যবর্তী দুরত্ব PQ = 2m । তক্তার ভর W = 40 kg তক্তার মাঝ বরাবর ক্রিয়া করছে। ধরি, 80 kg ওজনের লোকটি তক্তাটি না উল্টিয়ে B প্রান্তের দিকে QM পর্যন্ত যেতে পারে, তখন, P বিন্দুতে অবস্থিত কিলকের থেকে তক্তার সংযোগ বিচ্ছিন্ন হয়ে যায়, একমাত্র Q বিন্দুতে সংযোগের উপর তক্তা স্থির থাকে। বলের ভ্রামক, W × QO = 80 × QM => 40 × 1 = 80 × QM => QM = 0.5m (শুদ্ধি নোট: ব্যাখ্যায় PQ = 2m একটি মুদ্রণত্রুটি — $P$ রয়েছে $A$ প্রান্তে এবং $Q$ রয়েছে $B$ প্রান্ত থেকে $2\\text{ m}$ ভেতরে ($6\\text{ m}$ দীর্ঘ তক্তায়), তাই প্রকৃত দূরত্ব $PQ = 6 - 2 = 4\\text{ m}$। তবে মধ্যবিন্দু $O$ হতে $QO = 4 - 3 = 1\\text{ m}$ এবং চূড়ান্ত উত্তর $QM = 0.5\\text{ m}$ সম্পূর্ণ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t5:q4",
          "typeId": 40805,
          "formulaIndex": 0,
          "formulaLabel": "সমান্তরাল বলের ক্ষেত্রে লব্ধি সংক্রান্ত ও খুটি বিষয়ক",
          "prompt": "16N ও 11N বিসদৃশ সমান্তরাল বলদ্বয় 5m দূরত্বে অবস্থিত। যদি পরবর্তীতেবলদ্বয় 18N ও 13N হয়, তাহলে লব্ধির সরণ কত m?",
          "options": [
            "1",
            "2",
            "3",
            "4"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU A 19-20",
          "explanation": {
            "formulaUsed": "সমান্তরাল বলের ক্ষেত্রে লব্ধি সংক্রান্ত ও খুটি বিষয়ক",
            "whyThisValue": "2।",
            "steps": [
              "$18-16=2 \\mathrm{~N}$ এবং $13-11=2 \\mathrm{~N}$। $\\therefore$ উভয় বলের ক্ষেত্রে, 2 N বৃদ্ধি। $\\therefore$ নির্ণেয় সরণ: $=\\frac{AB \\cdot x}{P-Q}=\\frac{5 \\times 2}{16-11}=2 \\mathrm{~m}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t5:q5",
          "typeId": 40805,
          "formulaIndex": 0,
          "formulaLabel": "সমান্তরাল বলের ক্ষেত্রে লব্ধি সংক্রান্ত ও খুটি বিষয়ক",
          "prompt": "ABC সমবাহু ত্রিভূজের AB, AC ও BC বাহুগুলির সমান্তরাল গতিপথ কোন একটি বিন্দুতে যথাক্রমে 4, 2 ও 1 একক মানের বলত্রয় ক্রিয়ারত হলে, এদের লব্ধির মান কত একক?",
          "options": [
            "2√3",
            "3√3",
            "√3",
            "কোনটিই না"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 17-18",
          "explanation": {
            "formulaUsed": "সমান্তরাল বলের ক্ষেত্রে লব্ধি সংক্রান্ত ও খুটি বিষয়ক",
            "whyThisValue": "3√3।",
            "steps": [
              "4 একক বলের দিকে উপাংশ নিয়ে, $F \\cos \\theta = 4 \\cos 0^{\\circ}+2 \\cos 60^{\\circ}+\\cos 120^{\\circ} = 4+2 \\cdot \\frac{1}{2}-\\frac{1}{2}=\\frac{9}{2}$। 4 একক বলের লম্ব দিকে উপাংশ নিয়ে, $F \\sin \\theta = 4 \\sin 0^{\\circ}+2 \\sin 60^{\\circ}+\\sin 120^{\\circ} = 0+2 \\cdot \\frac{\\sqrt{3}}{2}+\\frac{\\sqrt{3}}{2}=\\frac{3\\sqrt{3}}{2}$। $F^{2}=\\left(\\frac{9}{2}\\right)^{2}+\\left(\\frac{3\\sqrt{3}}{2}\\right)^{2}=\\frac{81}{4}+\\frac{27}{4}=\\frac{108}{4}=27 \\therefore F=3\\sqrt{3}$ (শুদ্ধি নোট: অফ-টাইপ প্রশ্ন — এটি সমবাহু ত্রিভুজের বাহু বরাবর ক্রিয়ারত সমবিন্দু বলের লম্বাংশ সংক্রান্ত, তাই মূলত Type 2-এর অন্তর্ভুক্ত। গাণিতিক উত্তর (খ) $3\\sqrt{3}$ সঠিক।)",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t5:q6",
          "typeId": 40805,
          "formulaIndex": 0,
          "formulaLabel": "সমান্তরাল বলের ক্ষেত্রে লব্ধি সংক্রান্ত ও খুটি বিষয়ক",
          "prompt": "12 মিটার দৈর্ঘ্যের সুষম একটি বীম AB এর ওজন 50 কেজি, যার A ও B প্রান্তে যথাক্রমে 15 কেজি ও 35 কেজি ওজন ঝুলানাে। A প্রান্ত হতে কত দূরত্বে শুধু একটি মাত্র অবলম্বন স্থাপন করলে ব্যবস্থাটি সুস্থিত থাকবে?",
          "options": [
            "5 মিটার",
            "36/5 মিটার",
            "6 মিটার",
            "7 মিটার"
          ],
          "correctIndex": 1,
          "sourceTag": "KUET 16-17",
          "explanation": {
            "formulaUsed": "সমান্তরাল বলের ক্ষেত্রে লব্ধি সংক্রান্ত ও খুটি বিষয়ক",
            "whyThisValue": "36/5 মিটার।",
            "steps": [
              "$R=50+15+35=100$। A বিন্দুতে সবগুলো বলের মোমেন্ট নিয়ে পাই, $100x-50 \\times 6-35 \\times 12=0 \\Rightarrow x=\\frac{36}{5}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t5:q7",
          "typeId": 40805,
          "formulaIndex": 0,
          "formulaLabel": "সমান্তরাল বলের ক্ষেত্রে লব্ধি সংক্রান্ত ও খুটি বিষয়ক",
          "prompt": "দুইটি বিপরীতমুখী সমান্তরাল বলের লব্ধি 10 N। লব্ধি তাদের একটি হতে 3 m এবং অপরটি হতে 5m দূরেক্রিয়া করে। বলদ্বয়ের মান কত?",
          "options": [
            "25 N, 15 N",
            "10 N. 25 N",
            "15 N, 20 N",
            "10 N, 20 N"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 21-22 (SET 2)",
          "explanation": {
            "formulaUsed": "সমান্তরাল বলের ক্ষেত্রে লব্ধি সংক্রান্ত ও খুটি বিষয়ক",
            "whyThisValue": "25 N, 15 N।",
            "steps": [
              "এখানে, $P – Q = 10$ ....(i) $\\frac{P}{Q}=\\frac{5}{3} \\Rightarrow \\frac{P+Q}{P-Q}=\\frac{5+3}{5-3} \\Rightarrow \\frac{P+Q}{10}=\\frac{8}{2} \\Rightarrow P+Q=40$ ....(ii) $\\therefore$ (i) ও (ii) নং হতে, $P = 25 \\text{ N}, Q = 15 \\text{ N}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t5:q8",
          "typeId": 40805,
          "formulaIndex": 0,
          "formulaLabel": "সমান্তরাল বলের ক্ষেত্রে লব্ধি সংক্রান্ত ও খুটি বিষয়ক",
          "prompt": "একজন লোক তাঁর কাঁধে অনুভূমিকভাবে স্থাপিত 6 ফুট দীর্ঘ একটি লাঠির প্রান্তে হাত রেখে অপর প্রান্তে W ওজনের একটি বস্তু বহন করছে। কাঁধের উপর চাপের পরিমান বস্তুটির ওজনের তিন গুণ হলে, কাঁধ হতে হাতের দূরত্ব হবে-",
          "options": [
            "3 feet",
            "4 feet",
            "2 feet",
            "1 feet"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 07-08, MBSTU A 16-17",
          "explanation": {
            "formulaUsed": "সমান্তরাল বলের ক্ষেত্রে লব্ধি সংক্রান্ত ও খুটি বিষয়ক",
            "whyThisValue": "2 feet।",
            "steps": [
              "ধরি, কাধ হতে হাতের দূরত্ব $=x$। $\\therefore$ হাতের চাপ $3W-W=2W$। সুতরাং, $x \\cdot 2W=(6-x) \\cdot W \\Rightarrow 2x=6-x \\Rightarrow x=2\\text{ feet}$",
              "________________"
            ]
          }
        },
        {
          "signature": "fullmd:math:math-p2-ch08-statics:t5:q9",
          "typeId": 40805,
          "formulaIndex": 0,
          "formulaLabel": "সমান্তরাল বলের ক্ষেত্রে লব্ধি সংক্রান্ত ও খুটি বিষয়ক",
          "prompt": "W ওজনের 10 মিটার দীর্ঘ একটি ভারী সুষম বারকে ভূমিতলের সমান্তরাল একই সরলরেখাস্থ দুটি পেরেকের উপর এমনভাবে রাখা হয়েছে যে, এর এক প্রান্ত একটি পেরেক হতে দুই মিটার বাইরে আছে। পেরেক দুটির দুরত্ব কত হলে তাদের একটির উপর চাপ অপরটির উপর চাপের তিন গুণ হবে?",
          "options": [
            "1m",
            "2m",
            "3m",
            "4m"
          ],
          "correctIndex": 3,
          "sourceTag": "BUET 11-12, RU F 12-13",
          "explanation": {
            "formulaUsed": "সমান্তরাল বলের ক্ষেত্রে লব্ধি সংক্রান্ত ও খুটি বিষয়ক",
            "whyThisValue": "4m।",
            "steps": [
              "বারের এক প্রান্ত থেকে ভারকেন্দ্র G এর দূরত্ব = 5 মি.। পেরেক A প্রান্ত থেকে 2 মি. দূরে, তাই AG = 3 মি.। পেরেক দুটির দূরত্ব AB = d হলে BG = d − 3। A ও B তে চাপ $R_A$ ও $R_B$ হলে G বিন্দুর সাপেক্ষে ভ্রামক: $R_A \\times 3 = R_B \\times (d-3)$। $R_B = 3R_A$ হলে, $3 = 3(d-3)$ বা, $d = 4$ মি.। (বিপরীত অনুপাতে d = 12 মি. পাওয়া যায়, যা সম্ভব নয়।) যাচাই: $R_A = \\frac{W}{4},\\ R_B = \\frac{3W}{4}$। $\\therefore$ পেরেক দুটির দূরত্ব 4 মি.।",
              "________________"
            ]
          }
        }
      ]
    }
  ]
};
