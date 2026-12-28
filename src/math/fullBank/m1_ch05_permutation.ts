import type { FullBankChapterData } from "../../physics/fullBank/types";

export const FULL_BANK_M1_CH05_PERMUTATION: FullBankChapterData = {
  "subject": "math",
  "paper": 1,
  "chapterNumber": 5,
  "chapterId": "math-p1-ch05-permutation",
  "chapterNameBn": "বিন্যাস ও সমাবেশ",
  "sourceKind": "full-md",
  "totalMcqCount": 89,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "math-p1-ch05-permutation:t1",
      "title": "ইংরেজি শব্দ সংক্রান্ত",
      "questions": [
        {
          "typeId": 30501,
          "prompt": "MATHEMATICS শব্দটির বর্ণগুলোকে কত রকমে সাজানো যাবে যেখানে প্রথমে এবং শেষ স্থানে T থাকবে?",
          "options": [
            "$10080$",
            "$9680$",
            "$50720$",
            "$90720$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ইংরেজি শব্দ সংক্রান্ত",
            "whyThisValue": "$90720$।",
            "steps": [
              "MATHEMATICS শব্দে মোট $11$টি বর্ণ (M ২টি, A ২টি, T ২টি)। শুরুতে ও শেষে T স্থির রাখলে বাকি $9$টি বর্ণের বিন্যাস $= \\frac{9!}{2!2!} = \\frac{362880}{4} = 90720$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t1:q1",
          "formulaIndex": 0,
          "formulaLabel": "ইংরেজি শব্দ সংক্রান্ত",
          "sourceTag": "JnU A 25-26"
        },
        {
          "typeId": 30501,
          "prompt": "'MATHEMATICS' শব্দের বর্ণগুলোকে কত প্রকারে সাজানো যায় যেখানে ২ টি M, ২ টি A ও ২ টি T একত্রে থাকবে?",
          "options": [
            "$40321$",
            "$40320$",
            "$5321$",
            "$50420$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ইংরেজি শব্দ সংক্রান্ত",
            "whyThisValue": "$40320$।",
            "steps": [
              "$6$টি বর্ণ (M, M, A, A, T, T)-কে একত্রে একটি ব্লক ধরলে মোট উপাদান $6$টি; এদের বিন্যাস $6!$ এবং ব্লকের অভ্যন্তরীণ বিন্যাস $\\frac{6!}{2!2!2!} = 90$। মোট বিন্যাস $= 6! \\times 90 = 720 \\times 90 = 64800$। (শুদ্ধি নোট: গাণিতিকভাবে সঠিক উত্তর $64800$ (অথবা প্রতিটি জোড়া আলাদাভাবে একত্রে থাকলে $8! = 40320$ — সেক্ষেত্রে MM, AA, TT তিনটি আলাদা ব্লক + বাকি ৫টি = ৮টি উপাদান, বিন্যাস $8! = 40320$, যা অপশন খ-এর সাথে মেলে)।)"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t1:q2",
          "formulaIndex": 0,
          "formulaLabel": "ইংরেজি শব্দ সংক্রান্ত",
          "sourceTag": "JU 25-26 (A Unit-Set J)"
        },
        {
          "typeId": 30501,
          "prompt": "JAGANNATH শব্দটির বর্ণগুলোকে 'দুটি N পূর্বের জায়গায় সর্বদা থাকবে'- এই শর্তে কতভাবে বিন্যস্ত করা যায়?",
          "options": [
            "$7!$",
            "$\\frac{7!}{3!}$",
            "$\\frac{7!}{2!}$",
            "$\\frac{9!}{2!3!}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ইংরেজি শব্দ সংক্রান্ত",
            "whyThisValue": "$\\frac{7!}{3!}$।",
            "steps": [
              "দুটি N স্থির রেখে বাকি $7$টি বর্ণে ৩টি A থাকায় বিন্যাস $= \\frac{7!}{3!}$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t1:q3",
          "formulaIndex": 0,
          "formulaLabel": "ইংরেজি শব্দ সংক্রান্ত",
          "sourceTag": "JnU A 17-18"
        },
        {
          "typeId": 30501,
          "prompt": "'BANGLADESH' শব্দটিকে DESH এর অবস্থান পরিবর্তন না করে কতভাবে সাজানো যাবে?",
          "options": [
            "$720$",
            "$360$",
            "$2520$",
            "$60480$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ইংরেজি শব্দ সংক্রান্ত",
            "whyThisValue": "$360$।",
            "steps": [
              "DESH স্থির রেখে অবশিষ্ট $6$টি বর্ণ (B, A, N, G, L, A; যেখানে A ২টি) সাজানোর উপায় $= \\frac{6!}{2!} = \\frac{720}{2} = 360$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t1:q4",
          "formulaIndex": 0,
          "formulaLabel": "ইংরেজি শব্দ সংক্রান্ত",
          "sourceTag": "JnU A 16-17"
        },
        {
          "typeId": 30501,
          "prompt": "\"Permutation\" শব্দটির বর্ণগুলোর মধ্যে স্বরবর্ণের অবস্থান পরিবর্তন না করে বর্ণগুলোকে কত রকমে পুনরায় সাজানো যাবে?",
          "options": [
            "$360$",
            "$460$",
            "$459$",
            "$359$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ইংরেজি শব্দ সংক্রান্ত",
            "whyThisValue": "$359$।",
            "steps": [
              "৫টি স্বরবর্ণ স্থির রেখে ৬টি ব্যঞ্জনবর্ণ (যেখানে T ২টি) সাজানো যায় $\\frac{6!}{2!} = 360$ ভাবে। মূল শব্দটি বাদ দিয়ে পুনর্বিন্যাস $= 360 - 1 = 359$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t1:q5",
          "formulaIndex": 0,
          "formulaLabel": "ইংরেজি শব্দ সংক্রান্ত",
          "sourceTag": "DU A 18-19"
        },
        {
          "typeId": 30501,
          "prompt": "Permutation শব্দটির বর্ণগুলির মধ্যে স্বরবর্ণের অবস্থান পরিবর্তন না করে বর্ণগুলিকে যত রকমে পুনরায় সাজানো যেতে পারে তার সংখ্যা-",
          "options": [
            "$360$",
            "$359$",
            "$361$",
            "$349$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ইংরেজি শব্দ সংক্রান্ত",
            "whyThisValue": "$359$।",
            "steps": [
              "৬টি ব্যঞ্জনবর্ণ (২টি T) এর বিন্যাস $= \\frac{6!}{2!} = 360$। মূল শব্দ বাদে পুনর্বিন্যাসের সংখ্যা $= 360 - 1 = 359$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t1:q6",
          "formulaIndex": 0,
          "formulaLabel": "ইংরেজি শব্দ সংক্রান্ত",
          "sourceTag": "RU C 19-20 (Group-1)"
        },
        {
          "typeId": 30501,
          "prompt": "স্বরবর্ণগুলোর স্থান পরিবর্তন না করে 'DIFFERENT' শব্দটির বর্ণগুলো দ্বারা পুনর্বিন্যাসের সঠিক সংখ্যা নিচের কোনটি?",
          "options": [
            "$720$",
            "$719$",
            "$360$",
            "$359$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ইংরেজি শব্দ সংক্রান্ত",
            "whyThisValue": "$359$।",
            "steps": [
              "৬টি ব্যঞ্জনবর্ণ (D, F, F, R, N, T; যেখানে F ২টি) এর বিন্যাস $= \\frac{6!}{2!} = 360$। পুনর্বিন্যাসের সংখ্যা $= 360 - 1 = 359$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t1:q7",
          "formulaIndex": 0,
          "formulaLabel": "ইংরেজি শব্দ সংক্রান্ত",
          "sourceTag": "DU A 07-08"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "math-p1-ch05-permutation:t2",
      "title": "ত্রিভুজ গঠন, চতুর্ভুজ গঠন, বাছাই করা, দল গঠন করা, কমিটি গঠন করা ইত্যাদি সংক্রান্ত",
      "questions": [
        {
          "typeId": 30502,
          "prompt": "একটি দশভুজের কৌণিক বিন্দুগুলোর সংযোগ রেখার সাহায্যে কতগুলো কর্ণ টানা যেতে পারে?",
          "options": [
            "$20$",
            "$35$",
            "$45$",
            "$25$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ত্রিভুজ গঠন, চতুর্ভুজ গঠন, বাছাই করা, দল গঠন করা, কমিটি গঠন করা ইত্যাদি সংক্রান্ত",
            "whyThisValue": "$35$।",
            "steps": [
              "দশভুজের কর্ণের সংখ্যা $= {}^{10}C_2 - 10 = 45 - 10 = 35$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t2:q1",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজ গঠন, চতুর্ভুজ গঠন, বাছাই করা, দল গঠন করা, কমিটি গঠন করা ইত্যাদি সংক্রান্ত",
          "sourceTag": "BUET 9-10, BUET 6-7, KhU A 18-19"
        },
        {
          "typeId": 30502,
          "prompt": "৬ জন ছেলে এবং ৫ জন মেয়ে থেকে কতগুলি উপায়ে ৩ জন ছেলে এবং ২ জন মেয়ের একটি দল গঠন করা যেতে পারে?",
          "options": [
            "$10$",
            "$20$",
            "$50$",
            "$200$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ত্রিভুজ গঠন, চতুর্ভুজ গঠন, বাছাই করা, দল গঠন করা, কমিটি গঠন করা ইত্যাদি সংক্রান্ত",
            "whyThisValue": "$200$।",
            "steps": [
              "দল গঠনের উপায় $= {}^6C_3 \\times {}^5C_2 = 20 \\times 10 = 200$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t2:q2",
          "formulaIndex": 0,
          "formulaLabel": "ত্রিভুজ গঠন, চতুর্ভুজ গঠন, বাছাই করা, দল গঠন করা, কমিটি গঠন করা ইত্যাদি সংক্রান্ত",
          "sourceTag": "RU C 20-21 (SET 1)"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "math-p1-ch05-permutation:t3",
      "title": "ফ্যাক্টরিয়াল বিষয়ক",
      "questions": [
        {
          "typeId": 30503,
          "prompt": "'CALCULUS' শব্দটিকে কত উপায়ে সাজালে 'U' বর্ণটি সবসময় শুরুতে এবং শেষে উভয় জায়গায় থাকবে?",
          "options": [
            "$180$",
            "$360$",
            "$90$",
            "$280$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ফ্যাক্টরিয়াল বিষয়ক",
            "whyThisValue": "$180$।",
            "steps": [
              "প্রথমে ও শেষে দুটি U স্থির রেখে অবশিষ্ট ৬টি বর্ণের (C ২টি, L ২টি) বিন্যাস $= \\frac{6!}{2!2!} = \\frac{720}{4} = 180$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t3:q1",
          "formulaIndex": 0,
          "formulaLabel": "ফ্যাক্টরিয়াল বিষয়ক",
          "sourceTag": "JnU A 15-16"
        },
        {
          "typeId": 30503,
          "prompt": "$0, 3, 5, 6, 8$ অঙ্কগুলো ব্যবহার করে পুনরাবৃত্তি না করে $4000$ এর চেয়ে বড় কতগুলো সংখ্যা গঠন করা যাবে?",
          "options": [
            "$144$",
            "$192$",
            "$168$",
            "None"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ফ্যাক্টরিয়াল বিষয়ক",
            "whyThisValue": "$168$।",
            "steps": [
              "৪-অঙ্কের সংখ্যা: হাজারের স্থানে $5, 6, 8$ (৩টি উপায়) $\\times {}^4P_3 = 3 \\times 24 = 72$। ৫-অঙ্কের সংখ্যা: $5! - 4! = 120 - 24 = 96$। মোট $= 72 + 96 = 168$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t3:q2",
          "formulaIndex": 0,
          "formulaLabel": "ফ্যাক্টরিয়াল বিষয়ক",
          "sourceTag": "BUP FST 19 20, BUET 11-12, CUET 14-15, কেতাব স্যার"
        },
        {
          "typeId": 30503,
          "prompt": "কবিতার ৫ খানা, ছোট গল্পের ৩ খানা ও উপন্যাসের ২ খানা পুস্তককে কত প্রকারে সাজানো যেতে পারে যাতে একই ধরনের পুস্তকগুলি একত্রে থাকবে?",
          "options": [
            "$450$",
            "$3960$",
            "$8640$",
            "কোনটিই না"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ফ্যাক্টরিয়াল বিষয়ক",
            "whyThisValue": "$8640$।",
            "steps": [
              "মোট সাজানোর উপায় $= 3! \\times 5! \\times 3! \\times 2! = 6 \\times 120 \\times 6 \\times 2 = 8640$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t3:q3",
          "formulaIndex": 0,
          "formulaLabel": "ফ্যাক্টরিয়াল বিষয়ক",
          "sourceTag": "RU C 17-18"
        },
        {
          "typeId": 30503,
          "prompt": "গণিতের ৫ খানা, পদার্থবিজ্ঞানের ৩ খানা ও রসায়নের ২ খানা পুস্তককে একটি তাকে কত প্রকারে সাজানো যেতে পারে যাতে একই বিষয়ের পুস্তকগুলি একত্রে থাকে?",
          "options": [
            "$8640$",
            "$7640$",
            "$6840$",
            "$9460$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ফ্যাক্টরিয়াল বিষয়ক",
            "whyThisValue": "$8640$।",
            "steps": [
              "সাজানোর উপায় $= 3! \\times 5! \\times 3! \\times 2! = 8640$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t3:q4",
          "formulaIndex": 0,
          "formulaLabel": "ফ্যাক্টরিয়াল বিষয়ক",
          "sourceTag": "RU C 11-12"
        },
        {
          "typeId": 30503,
          "prompt": "দুই জন কলা বিভাগের ছাত্রকে একত্রে না বসিয়ে ৫ জন বিজ্ঞানের ছাত্র ও ৫ জন কলা বিভাগের ছাত্র কত রকমে একটি গোল টেবিলের পাশে আসন নিতে পারে?",
          "options": [
            "$1480$",
            "$2880$",
            "$3880$",
            "$2480$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ফ্যাক্টরিয়াল বিষয়ক",
            "whyThisValue": "$2880$।",
            "steps": [
              "৫ জন বিজ্ঞানের ছাত্র গোল টেবিলে বসতে পারে $(5 - 1)! = 4!$ ভাবে এবং তাদের মধ্যবর্তী ৫টি ফাঁকা স্থানে ৫ জন কলা বিভাগের ছাত্র বসতে পারে $5!$ ভাবে। মোট উপায় $= 4! \\times 5! = 24 \\times 120 = 2880$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t3:q5",
          "formulaIndex": 0,
          "formulaLabel": "ফ্যাক্টরিয়াল বিষয়ক",
          "sourceTag": "RU H 15-16"
        },
        {
          "typeId": 30503,
          "prompt": "'CALCULUS' শব্দটির সবগুলো অক্ষর (বিদ্যমান পুনরাবৃত্তিসহ) একত্রে নিয়ে কত ভাবে সাজানো যায় যেন প্রথম ও শেষ অক্ষর সর্বদা C হয়।",
          "options": [
            "$720$",
            "$360$",
            "$180$",
            "$5040$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ফ্যাক্টরিয়াল বিষয়ক",
            "whyThisValue": "$180$।",
            "steps": [
              "প্রথমে ও শেষে দুটি C স্থির রেখে অবশিষ্ট ৬টি বর্ণে (A, L, L, U, U, S) ২টি L ও ২টি U থাকায় বিন্যাস $= \\frac{6!}{2!2!} = \\frac{720}{4} = 180$। (শুদ্ধি নোট: চর্চার ব্যাখ্যায় অবশিষ্ট ৬টি বর্ণের তালিকায় S বাদ দিয়ে C পুনরাবৃত্তি করা হয়েছে; অবশিষ্ট বর্ণগুলো A, L, L, U, U, S।)"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t3:q6",
          "formulaIndex": 0,
          "formulaLabel": "ফ্যাক্টরিয়াল বিষয়ক",
          "sourceTag": "DU A 00-01"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "math-p1-ch05-permutation:t4",
      "title": "বিন্যাস বিষয়ক",
      "questions": [
        {
          "typeId": 30504,
          "prompt": "$n(n-1)(n-2)\\dots(n-9)$ কে বিন্যাস সূত্রে প্রকাশ করলে কী হবে?",
          "options": [
            "${}^nC_8$",
            "${}^nC_9$",
            "${}^nC_{10}$",
            "${}^nP_{10}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "${}^nP_{10}$।",
            "steps": [
              "মোট $10$টি ক্রমিক উৎপাদক, তাই ${}^nP_{10}$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q1",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "JU 25-26 (A Unit-Set M)"
        },
        {
          "typeId": 30504,
          "prompt": "একজন লোকের $7$ জন বন্ধু আছে। লোকটি তার এক বা একাধিক বন্ধুকে দাওয়াত করতে পারার উপায় কয়টি?",
          "options": [
            "$7$",
            "$127$",
            "$128$",
            "$130$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$127$।",
            "steps": [
              "$2^7 - 1 = 128 - 1 = 127$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q2",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "CU A 25-26"
        },
        {
          "typeId": 30504,
          "prompt": "$12$টি বাহু বিশিষ্ট একটি সমতল বহুভুজের কৌণিক বিন্দুগুলোর সংযোগ রেখা দ্বারা কয়টি ত্রিভুজ গঠন করা যায়?",
          "options": [
            "$110$",
            "$220$",
            "$250$",
            "$80$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$220$।",
            "steps": [
              "${}^{12}C_3 = 220$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q3",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "JU A 14-15 SET 1, অসীম স্যার"
        },
        {
          "typeId": 30504,
          "prompt": "A ও D কে দুই প্রান্তে রেখে ADMISSION শব্দটির বর্ণগুলোর সাজানো উপায় কত?",
          "options": [
            "$2020$",
            "$2025$",
            "$2520$",
            "$2525$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$2520$।",
            "steps": [
              "দুই প্রান্তে A, D সাজানো যায় $2!$ ভাবে; মাঝে ৭টি বর্ণ (M, I, S, S, I, O, N, ২টি I ও ২টি S) এর বিন্যাস $\\frac{7!}{2!2!}$। মোট $= \\frac{7!}{2!2!} \\times 2! = \\frac{5040}{2} = 2520$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q4",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "KhU A 19-20"
        },
        {
          "typeId": 30504,
          "prompt": "EXAMINATION শব্দটির বর্ণগুলো হতে প্রত্যেকবার $4$টি বর্ণ নিয়ে শব্দ গঠন করা হলে, এদের কতগুলোতে এক প্রান্তে N ও অন্য প্রান্তে A থাকবে?",
          "options": [
            "$56$",
            "$57$",
            "$59$",
            "$114$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$114$।",
            "steps": [
              "দুই প্রান্তে N ও A সাজানো যায় $2!$ ভাবে; মাঝের ২টি স্থানে ৮টি ভিন্ন বর্ণ (E, X, A, M, I, N, T, O) থেকে ২টি ভিন্ন বর্ণ ${}^8P_2 = 56$ + দুটি একই I (II) $= 1$; মোট $(56 + 1) \\times 2! = 114$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q5",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "KhU A 18-19"
        },
        {
          "typeId": 30504,
          "prompt": "BSMRMU শব্দ থেকে প্রতিবার চারটি করে বর্ণ কতভাবে নির্বাচন করা যাবে?",
          "options": [
            "$16$",
            "$8$",
            "$12$",
            "$11$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$11$।",
            "steps": [
              "M ২টি ও ভিন্ন বর্ণ B, S, R, U ৪টি। সর্বোচ্চ ১টি M নিয়ে ${}^5C_4 = 5$ এবং ২টি M নিয়ে ${}^4C_2 = 6$; মোট $= 5 + 6 = 11$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q6",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক"
        },
        {
          "typeId": 30504,
          "prompt": "DHAKA শব্দটির বর্ণগুলো থেকে প্রতিবারে $3$টি বর্ণ কত উপায়ে বাছাই করা যায়?",
          "options": [
            "$9$",
            "$8$",
            "$7$",
            "$10$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$7$।",
            "steps": [
              "২টি A নিয়ে ${}^3C_1 = 3$, ১টি A নিয়ে ${}^3C_2 = 3$, ০টি A নিয়ে ${}^3C_3 = 1$; মোট $= 3 + 3 + 1 = 7$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q7",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "কেতাব স্যার"
        },
        {
          "typeId": 30504,
          "prompt": "$0, 1, 2$ অংকগুলো দ্বারা গঠিত তিন অংকবিশিষ্ট সংখ্যা কতটি?",
          "options": [
            "$6$",
            "$4$",
            "$18$",
            "$27$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$4$।",
            "steps": [
              "পুনরাবৃত্তি ছাড়া প্রথম স্থানে $1$ বা $2$ ($2$ উপায়), বাকি দুই স্থানে $2 \\times 1 = 2$ উপায়; মোট $4$টি ($102, 120, 201, 210$)।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q8",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "PUST A 17-18"
        },
        {
          "typeId": 30504,
          "prompt": "Geometry শব্দটির বর্ণগুলির সবগুলো নিয়ে কত প্রকারে সাজানো যায় যেন প্রথম ও শেষ অক্ষর e থাকে?",
          "options": [
            "$360$",
            "$20160$",
            "$720$",
            "$30$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$720$।",
            "steps": [
              "Geometry শব্দটিতে মোট বর্ণ $= 8$টি। প্রথম ও শেষ স্থানে e স্থির করে দিলে বাকি $6$টি অবস্থানের জন্য $6$টি ভিন্ন বর্ণ থাকবে। বিন্যাস সংখ্যা $= 6! = 720$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q9",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "DU A 19-20"
        },
        {
          "typeId": 30504,
          "prompt": "RAJSHAHI শব্দটির অক্ষরগুলোর একত্রে বিন্যাস সংখ্যা BARISAL শব্দটির অক্ষরগুলোর একত্রে বিন্যাস সংখ্যার $k$ গুণ হলে, $k$ এর মান-",
          "options": [
            "$2$",
            "$3$",
            "$4$",
            "$5$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$4$।",
            "steps": [
              "RAJSHAHI বা R(AA)S(HH)JI এর অক্ষরগুলোর সাজানো সংখ্যা $= \\frac{8!}{2!2!} = \\frac{8 \\times 7!}{4} = 4 \\times \\frac{7!}{2}$। আবার, BARISAL বা B(AA)RISL এর অক্ষরগুলোর সাজানো সংখ্যা $= \\frac{7!}{2!}$। $\\therefore k = 4$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q10",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "DU A 17-18, অসীম স্যার"
        },
        {
          "typeId": 30504,
          "prompt": "নিচের শব্দগুলোকে কিভাবে অর্থপূর্ণভাবে সাজানো যায়? 1. Paragraph 2. Phrase 3. Word 4. Sentence 5. Letter",
          "options": [
            "3,5,2,4,1",
            "5,3,4,2,1",
            "3,4,5,1,2",
            "5,3,2,4,1"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "5,3,2,4,1।",
            "steps": [
              "শব্দগুলোকে অর্থপূর্ণভাবে সাজালে সঠিক ক্রমটি হলো: 5. Letter (অক্ষর) -> 3. Word (শব্দ) -> 2. Phrase (বাক্যাংশ) -> 4. Sentence (বাক্য) -> 1. Paragraph (অনুচ্ছেদ)। অর্থাৎ, সঠিক ক্রমটি হলো 5, 3, 2, 4, 1। (শুদ্ধি নোট: এটি বিন্যাস ও সমাবেশের গণিত প্রশ্ন নয়; বরং একটি সাধারণ বুদ্ধিমত্তা/IQ (ইংরেজি শব্দের যৌক্তিক ক্রম) প্রশ্ন।)"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q11",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "JU D 21-22 SET P"
        },
        {
          "typeId": 30504,
          "prompt": "সব অক্ষর নিয়ে RAJSHAHI শব্দটির অক্ষরগুলোকে কত প্রকারে সাজানো যায়?",
          "options": [
            "$4032$",
            "$8064$",
            "$2016$",
            "$10,080$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$10,080$।",
            "steps": [
              "RAJSHAHI শব্দটিতে মোট অক্ষর আছে ৮টি (R, A, J, S, H, A, H, I)। এখানে A আছে ২ বার, H আছে ২ বার। মোট বিন্যাস সংখ্যা $= \\frac{8!}{2! \\times 2!} = \\frac{40320}{4} = 10,080$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q12",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "RU C 20-21 (SET 2)"
        },
        {
          "typeId": 30504,
          "prompt": "$1, 2, 0$ অঙ্কগুলোর প্রতিটি একবার করে ব্যবহার করে গঠিত তিন অঙ্কবিশিষ্ট সংখ্যাগুলোর মধ্যে কয়টি সংখ্যা $2$ দ্বারা বিভাজ্য?",
          "options": [
            "$6$",
            "$18$",
            "$3$",
            "$12$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$3$।",
            "steps": [
              "$2$ দ্বারা বিভাজ্য হতে হলে একক স্থানে $0$ বা $2$ থাকতে হবে। একক স্থানে $0$ হলে বাকি $1, 2$ দিয়ে $2! = 2$ টি সংখ্যা: $120, 210$। একক স্থানে $2$ হলে শতক স্থানে $0$ বসতে পারবে না, তাই $1$টি সংখ্যা: $102$। $\\therefore$ মোট $2 + 1 = 3$ টি। [অঙ্কের পুনরাবৃত্তি অনুমোদিত হলে উত্তর হতো $2 \\times 3 \\times 2 = 12$]"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q13",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "DU A 16-17, কেতাব স্যার"
        },
        {
          "typeId": 30504,
          "prompt": "‘MATHEMATICS’ শব্দটির বর্ণগুলোকে কত রকমে সাজানো যাবে যেখানে প্রথম ও শেষ স্থানে ‘T’ থাকবে?",
          "options": [
            "$10080$",
            "$9680$",
            "$50720$",
            "$90720$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$90720$।",
            "steps": [
              "(MM)(AA)(TT)HICSE দুইটি T কে ১ম-এ ও শেষে স্থির রেখে বাকি $9$ বর্ণের একত্রে সাজানো সংখ্যা $= \\frac{9!}{2!2!} = 90720$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q14",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "DU A 16-17, অসীম স্যার"
        },
        {
          "typeId": 30504,
          "prompt": "PERMUTATION শব্দটির বর্ণগুলোর মধ্যে স্বরবর্ণের অবস্থান পরিবর্তন না করে বর্ণগুলোকে যতরকমভাবে পুনরায় সাজানো যেতে পারে তার সংখ্যা —",
          "options": [
            "$360$",
            "$359$",
            "$361$",
            "$349$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$359$।",
            "steps": [
              "PERMUTATION শব্দে মোট বর্ণ $11$টি, যার মধ্যে স্বরবর্ণ $5$টি এবং ব্যঞ্জনবর্ণ $6$টি (যার মধ্যে T ২টি)। স্বরবর্ণের অবস্থান অপরিবর্তিত রেখে পুনর্বিন্যাস $= \\frac{6!}{2!} - 1 = 360 - 1 = 359$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q15",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "RU C 19-20 (Group-1)"
        },
        {
          "typeId": 30504,
          "prompt": "একজন পরীক্ষার্থীকে $12$ টি প্রশ্ন থেকে $7$ টি প্রশ্নের উত্তর দিতে হবে। তাকে প্রথম $6$ টি থেকে ঠিক $4$ টি প্রশ্ন বাছাই করতে হবে। সে কত প্রকারে প্রশ্নগুলি বাছাই করতে পারবে?",
          "options": [
            "$75$",
            "$300$",
            "$45$",
            "$95$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$300$।",
            "steps": [
              "বাছাই $= {}^{6}C_{4} \\times {}^{6}C_{3} = 15 \\times 20 = 300$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q16",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "RU C 18-19"
        },
        {
          "typeId": 30504,
          "prompt": "COURAGE শব্দটির বর্ণগুলি নিয়ে কতগুলি বিন্যাস সংখ্যা নির্ণয় করা যায় যেন প্রত্যেক বিন্যাসের প্রথমে একটি Vowel থাকে?",
          "options": [
            "$720$",
            "$180$",
            "$2880$",
            "$5040$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$2880$।",
            "steps": [
              "COURAGE শব্দে মোট বর্ণ $7$টি, যার মধ্যে স্বরবর্ণ (O, U, A, E) $4$টি। প্রথম স্থানে একটি স্বরবর্ণ বসানোর উপায় $= {}^4P_1 = 4$। বাকি $6$টি বর্ণ বাকি $6$টি স্থানে সাজানোর উপায় $= 6! = 720$। $\\therefore$ মোট বিন্যাস সংখ্যা $= 4 \\times 720 = 2880$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q17",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "CU-A 22-23 (Shift-4)"
        },
        {
          "typeId": 30504,
          "prompt": "${}^{n}P_{2} = 42$ হলে, $n$ এর মান কত?",
          "options": [
            "$5$",
            "$6$",
            "$7$",
            "$8$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$7$।",
            "steps": [
              "${}^{n}P_{2} = 42 \\Rightarrow n(n-1) = 42 \\Rightarrow n^2 - n - 42 = 0 \\Rightarrow (n-7)(n+6) = 0 \\therefore n = 7$ (যেহেতু $n \\neq -6$)।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q18",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "JU A 20-21 SET C"
        },
        {
          "typeId": 30504,
          "prompt": "\"HATHAZARI\" শব্দটির অক্ষরগুলি দিয়ে কত প্রকার বিন্যাস হবে?",
          "options": [
            "$9!$",
            "$\\frac{9! \\times 3!}{2!}$",
            "$\\frac{9!}{2! \\times 3!}$",
            "$4!$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$\\frac{9!}{2! \\times 3!}$।",
            "steps": [
              "HATHAZARI শব্দে মোট বর্ণ ৯টি। এখানে A রয়েছে ৩টি ও H রয়েছে ২টি। HATHAZARI শব্দটির বিন্যাস হবে $= \\frac{9!}{3! \\times 2!}$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q19",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "CU-A 22-23 (Shift-4)"
        },
        {
          "typeId": 30504,
          "prompt": "$1, 2, 3, 4, 5, 6$ ও $7$ থেকে পুনরাবৃত্তি ছাড়া তিন অঙ্কের সংখ্যা গঠন করা হলে, কয়টি সংখ্যার মান $100$ থেকে $500$ এর মধ্যে?",
          "options": [
            "$240$",
            "$60$",
            "$120$",
            "$480$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$120$।",
            "steps": [
              "প্রথমে $1$ স্থির রেখে বাকি $6$টি হতে $2$টি নিয়ে গঠন করা যায় ${}^6P_2 = 30$টি। অনুরূপভাবে প্রথমে $2, 3, 4$ স্থির রেখে প্রতিটি ক্ষেত্রে ${}^6P_2 = 30$টি। $\\therefore$ মোট $= 30 + 30 + 30 + 30 = 120$টি।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q20",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "DU A 13-14"
        },
        {
          "typeId": 30504,
          "prompt": "“MOBILE” শব্দটির স্বরবর্ণগুলোকে একত্রে রেখে কত উপায়ে সাজানো যাবে?",
          "options": [
            "$36$",
            "$144$",
            "$288$",
            "$720$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$144$।",
            "steps": [
              "MOBILE শব্দে মোট বর্ণ $6$টি, এদের মধ্যে স্বরবর্ণ (O, I, E) তিনটি। স্বরবর্ণ $3$টিকে একটি বর্ণ মনে করে অক্ষরগুলোর সাজানো সংখ্যা $= (6 - 3 + 1)! \\times 3! = 4! \\times 3! = 24 \\times 6 = 144$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q21",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "JU A 18-19 SET A"
        },
        {
          "typeId": 30504,
          "prompt": "স্বরবর্ণগুলোকে সব সময় একত্রে রেখে KACHUA শব্দটির বর্ণগুলোকে সাজানোর সংখ্যা হবে-",
          "options": [
            "$24$",
            "$72$",
            "$144$",
            "$8$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$72$।",
            "steps": [
              "স্বরবর্ণগুলো (A, U, A) একত্রে রেখে বিন্যাস $= 4! \\times \\frac{3!}{2!} = 24 \\times 3 = 72$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q22",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "DU A 12-13"
        },
        {
          "typeId": 30504,
          "prompt": "$6$ জন ছাত্র এবং $5$ জন ছাত্রী থেকে $5$ জনের একটি কমিটি গঠন করতে হবে যাতে অন্তত একজন ছাত্র ও একজন ছাত্রী অন্তর্ভুক্ত থাকে। কত বিভিন্ন প্রকারে এ কমিটি গঠন করা যেতে পারে ?",
          "options": [
            "$360$",
            "$160$",
            "$410$",
            "$455$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$455$।",
            "steps": [
              "$5$ জনের কমিটি গঠনের উপায়: (ছাত্র $1$, ছাত্রী $4$), (ছাত্র $2$, ছাত্রী $3$), (ছাত্র $3$, ছাত্রী $2$), (ছাত্র $4$, ছাত্রী $1$)। $\\therefore$ কমিটি গঠনের উপায় $= {}^{6}C_{1} \\times {}^{5}C_{4} + {}^{6}C_{2} \\times {}^{5}C_{3} + {}^{6}C_{3} \\times {}^{5}C_{2} + {}^{6}C_{4} \\times {}^{5}C_{1} = 455$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q23",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "DU A 11-12, DU A 05-06, অসীম স্যার, কেতাব স্যার"
        },
        {
          "typeId": 30504,
          "prompt": "ENGINEERING শব্দের সকল E গুলো একসঙ্গে রেখে সকল অক্ষরগুলোর বিন্যাসের সংখ্যা-",
          "options": [
            "$1680$",
            "$15120$",
            "$177200$",
            "$1512$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$15120$।",
            "steps": [
              "তিনটি E কে একটি ধরলে নিজেদের বিন্যাস $= \\frac{3!}{3!} = 1$। আবার, E তিনটিকে একত্রে রাখলে মোট অক্ষর হবে ৯টি। সুতরাং তাদের বিন্যাস $= \\frac{9!}{3! \\cdot 2! \\cdot 2!}$। $\\therefore$ মোট বিন্যাস $= \\frac{9!}{3! \\cdot 2! \\cdot 2!} \\times \\frac{3!}{3!} = 15120$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q24",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "MBSTU A 17-18"
        },
        {
          "typeId": 30504,
          "prompt": "$10$ টি বস্তুর মধ্যে $5$ টি বস্তু নিয়ে কতগুলো বিন্যাস গঠন করা যাবে যার মধ্যে $2$ টি বস্তু সর্বদা অন্তর্ভুক্ত থাকবে?",
          "options": [
            "$720$",
            "$620$",
            "$6720$",
            "$7620$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$6720$।",
            "steps": [
              "নির্দিষ্ট $2$টি বস্তু রেখে বাকি $10 - 2 = 8$টি থেকে $5 - 2 = 3$টি বাছাইয়ের উপায় $\\binom{8}{3} = \\frac{8!}{3! \\cdot 5!} = 56$। যেহেতু বিন্যাস চেয়েছে, প্রতিটি বাছাইকৃত $5$টি বস্তু সাজানো যাবে $5!$ উপায়ে। মোট বিন্যাস সংখ্যা $= \\binom{8}{3} \\times 5! = 56 \\times 120 = 6720$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q25",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "RU H 17-18"
        },
        {
          "typeId": 30504,
          "prompt": "ENGINEERING শব্দটির বর্ণগুলোকে যত প্রকারে সাজানো যায় তার কতগুলোতে স্বরবর্ণগুলো একত্রে থাকবে?",
          "options": [
            "$4200$",
            "$420$",
            "$4100$",
            "$410$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$4200$।",
            "steps": [
              "ENGINEERING শব্দটিতে মোট ১১টি বর্ণ আছে: E(3), N(3), G(2), I(2), R(1)। স্বরবর্ণ (E, E, E, I, I) ৫টি এবং ব্যঞ্জনবর্ণ (N, N, N, G, G, R) ৬টি। স্বরবর্ণগুলোকে একত্রে একটি বর্ণ ধরে মোট ৭টি উপাদানের বিন্যাস $= \\frac{7!}{3! \\times 2!} = 420$। স্বরবর্ণগুলোর নিজেদের মধ্যে বিন্যাস $= \\frac{5!}{3! \\times 2!} = 10$। মোট বিন্যাস সংখ্যা $= 420 \\times 10 = 4200$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q26",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "BUTEX 15-16, RU H 14-15"
        },
        {
          "typeId": 30504,
          "prompt": "'COMPUTER SCIENCE' শব্দটির অক্ষরগুলোকে কত প্রকারে সাজানো যায় ?",
          "options": [
            "$\\frac{15!}{32!}$",
            "$\\frac{15!}{3!}$",
            "$\\frac{15!}{3! \\cdot 3!}$",
            "$\\frac{15!}{6!}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$\\frac{15!}{3! \\cdot 3!}$।",
            "steps": [
              "শব্দটিতে C $3$টি, E $3$টি এবং মোট অক্ষর $15$টি। $\\therefore$ বিন্যাস সংখ্যা $= \\frac{15!}{3! \\cdot 3!}$। (শুদ্ধি নোট: চর্চার অপশন ক-তে $\\frac{15!}{32!}$ মুদ্রণত্রুটি রয়েছে (সম্ভবত $\\frac{15!}{3!2!}$); সঠিক উত্তর গ) $\\frac{15!}{3! \\cdot 3!}$।)"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q27",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "JU A 13-14 SET 1"
        },
        {
          "typeId": 30504,
          "prompt": "\"JAHANGIRNAGAR\" শব্দটির অক্ষরগুলো কত প্রকারে সাজানো যায় ?",
          "options": [
            "$\\frac{13!}{4! \\cdot 8!}$",
            "$\\frac{13!}{4! \\cdot 4}$",
            "$\\frac{13!}{4! \\cdot 2}$",
            "$\\frac{13!}{4! \\cdot 8}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$\\frac{13!}{4! \\cdot 8}$।",
            "steps": [
              "JAHANGIRNAGAR-এ $13$টি অক্ষর। এদের মধ্যে A হল $4$টি, N হল $2$টি, G হল $2$টি এবং R হল $2$টি। $\\therefore$ নির্ণেয় বিন্যাস $= \\frac{13!}{4! 2! 2! 2!} = \\frac{13!}{4! \\cdot 8}$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q28",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "JU A 13-14 SET 3"
        },
        {
          "typeId": 30504,
          "prompt": "Engineering শব্দটির কতগুলো 'e' তিনটি একত্রে স্থান দখল করবে?",
          "options": [
            "$15120$",
            "$15102$",
            "$15210$",
            "$51210$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$15120$।",
            "steps": [
              "বিন্যাস সংখ্যা $= \\frac{9!}{3! \\times 2! \\times 2!} = 15120$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q29",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "RU H 11-12"
        },
        {
          "typeId": 30504,
          "prompt": "'MATHEMATICS' শব্দটির অক্ষরগুলো কত প্রকারে সাজানো যায়?",
          "options": [
            "$\\frac{11!}{4}$",
            "$\\frac{11!}{8}$",
            "$\\frac{11!}{12}$",
            "$\\frac{11!}{9}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$\\frac{11!}{8}$।",
            "steps": [
              "MATHEMATICS এর মোট অক্ষর $11$টি। M, A এবং T $2$টি করে। $\\therefore$ বিন্যাস সংখ্যা $= \\frac{11!}{2! 2! 2!} = \\frac{11!}{8}$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q30",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "JU A 12-13 SET 1"
        },
        {
          "typeId": 30504,
          "prompt": "$3$টি স্বর্ণবর্ণযুক্ত করে $7$ অক্ষর বিশিষ্ট একটি শব্দে স্বর্ণ বর্ণগুলোকে পাশাপাশি না রেখে মোট আসন বিন্যাস সংখ্যা হবে-",
          "options": [
            "$5040$",
            "$720$",
            "$3200$",
            "$4320$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$4320$।",
            "steps": [
              "$7! - (7 - 3 + 1)! \\times 3! = 5040 - 720 = 4320$। (শুদ্ধি নোট: চর্চার মূল প্রশ্নে 'স্বরবর্ণ'-এর বদলে 'স্বর্ণবর্ণ' মুদ্রণত্রুটি রয়েছে। তাছাড়া ব্যাখ্যায় $7! - 5! \\times 3! = 4320$ হিসাবটি 'তিনটি স্বরবর্ণ একত্রে না রেখে'-এর জন্য প্রযোজ্য; প্রশ্নানুযায়ী 'কোনো দুটি স্বরবর্ণ পাশাপাশি না রেখে' হলে সঠিক উত্তর হতো $4! \\times {}^5P_3 = 24 \\times 60 = 1440$।)"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q31",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "RU H 10-11"
        },
        {
          "typeId": 30504,
          "prompt": "EXAMINATION শব্দটির অক্ষরগুলো কত প্রকারে সাজানো যায়?",
          "options": [
            "$\\frac{11!}{8}$",
            "$\\frac{11!}{4}$",
            "$\\frac{11!}{9}$",
            "$\\frac{11!}{12}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$\\frac{11!}{8}$।",
            "steps": [
              "মোট অক্ষর $11$টি। A, I এবং N $2$টি করে। $\\therefore$ বিন্যাস সংখ্যা $= \\frac{11!}{2! 2! 2!} = \\frac{11!}{8}$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q32",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "JU A 12-13 SET 3"
        },
        {
          "typeId": 30504,
          "prompt": "একটি সভাশেষে প্রত্যেকে অন্যের সাথে করমর্দন করলেন। করমর্দনের সংখ্যা $66$ হলে সভায় কতজন উপস্থিত ছিলেন ?",
          "options": [
            "$11$",
            "$12$",
            "$14$",
            "$16$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$12$।",
            "steps": [
              "$n$ জন ব্যক্তির মধ্যে করমর্দনের সংখ্যা $\\binom{n}{2} = \\frac{n(n-1)}{2} = 66$ বা, $n(n-1) = 132 = 12 \\times 11 \\therefore n = 12$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q33",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "JUST A 15-16"
        },
        {
          "typeId": 30504,
          "prompt": "স্বরবর্ণগুলিকে পৃথক না রেখে \"daughter\" শব্দের অক্ষরগুলো যত প্রকারে সাজানো যায় তা হলো-",
          "options": [
            "$4380$",
            "$4320$",
            "$4390$",
            "$4300$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$4320$।",
            "steps": [
              "সাজানো সংখ্যা $= (8 - 3 + 1)! \\times 3! = 720 \\times 6 = 4320$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q34",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "JU A 11-12 SET 1, JU A 11-12 SET 4"
        },
        {
          "typeId": 30504,
          "prompt": "বারটি বইয়ের মধ্যে পাঁচটি বই কত প্রকারে বাছাই করা যায় যাতে নির্দিষ্ট দুইটি বই সর্বদা বাদ থাকে?",
          "options": [
            "$120$",
            "$225$",
            "$252$",
            "$128+-8$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$252$।",
            "steps": [
              "বাছাই করার সংখ্যা $= {}^{12-2}C_{5} = {}^{10}C_{5} = 252$। (শুদ্ধি নোট: চর্চার অপশন ঘ-তে '$128+-8$' একটি মুদ্রণত্রুটি; সঠিক উত্তর গ) $252$।)"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q35",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "DU A 04-05"
        },
        {
          "typeId": 30504,
          "prompt": "$3, 5, 7, 8, 9$ অঙ্কগুলো এক বার ব্যবহার করে $7000$ থেকে বড় চার অঙ্ক বিশিষ্ট কতগুলো সংখ্যা গঠন করা যায়-",
          "options": [
            "$27$",
            "$81$",
            "$72$",
            "None"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$72$।",
            "steps": [
              "প্রথম অঙ্ক $7$, $8$, বা $9$ হলে প্রতি ক্ষেত্রে বাকি $4$টি অঙ্ক থেকে $3$টি নিয়ে সংখ্যা $= {}^4P_3 = 4! = 24$। মোট সংখ্যা $= 24 + 24 + 24 = 72$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q36",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "DU A 03-04"
        },
        {
          "typeId": 30504,
          "prompt": "$5$ জন বিজ্ঞান ও $3$ জন কলা অনুষদের ছাত্র থেকে $4$ জনের একটি কমিটি গঠন করতে হবে যাতে অন্তত একজন বিজ্ঞান ও একজন কলা ছাত্র থাকে। কত বিভিন্ন প্রকারে এই কমিটি গঠন করা যেতে পারে ?",
          "options": [
            "$60$",
            "$65$",
            "$70$",
            "$75$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$65$।",
            "steps": [
              "$4$ জনের কমিটি গঠনের উপায়: (বিজ্ঞান $1$, কলা $3$), (বিজ্ঞান $2$, কলা $2$), (বিজ্ঞান $3$, কলা $1$)। $\\therefore$ কমিটি গঠনের উপায় $= {}^{5}C_{1} \\times {}^{3}C_{3} + {}^{5}C_{2} \\times {}^{3}C_{2} + {}^{5}C_{3} \\times {}^{3}C_{1} = 65$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q37",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "DU A 03-04"
        },
        {
          "typeId": 30504,
          "prompt": "$7$ জন ইংরেজী ও $5$ জন মার্কিনিদের মধ্যে থেকে $6$ জনের একটি কমিটি গঠন করতে হবে। কমিটিতে কমপক্ষে $2$ জন মার্কিনি থাকবে এই শর্তে কতভাবে কমিটি গঠন করা যাবে?",
          "options": [
            "$415$",
            "$812$",
            "$371$",
            "$350$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিন্যাস বিষয়ক",
            "whyThisValue": "$812$।",
            "steps": [
              "কমপক্ষে $2$ জন মার্কিনি থাকলে সম্ভাব্য ক্ষেত্রসমূহ: (২ জন মার্কিনি, ৪ জন ইংরেজী) $= \\binom{5}{2} \\times \\binom{7}{4} = 350$; (৩ জন মার্কিনি, ৩ জন ইংরেজী) $= \\binom{5}{3} \\times \\binom{7}{3} = 350$; (৪ জন মার্কিনি, ২ জন ইংরেজী) $= \\binom{5}{4} \\times \\binom{7}{2} = 105$; (৫ জন মার্কিনি, ১ জন ইংরেজী) $= \\binom{5}{5} \\times \\binom{7}{1} = 7$। মোট $= 350 + 350 + 105 + 7 = 812$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t4:q38",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস বিষয়ক",
          "sourceTag": "DU A 01-02"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "math-p1-ch05-permutation:t5",
      "title": "পুনরাবৃত্তি ও চক্রাকার বিন্যাস",
      "questions": [
        {
          "typeId": 30505,
          "prompt": "পুনরাবৃত্তি না ঘটিয়ে $2, 4, 7, 9, 3, 8$ সংখ্যাগুলি ব্যবহার করে দুই অংক বিশিষ্ট সংখ্যা লিখলে তা জোড় হবার সম্ভাবনা কত?",
          "options": [
            "$0.5$",
            "$0.25$",
            "$0.75$",
            "$0.6$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "পুনরাবৃত্তি ও চক্রাকার বিন্যাস",
            "whyThisValue": "$0.5$।",
            "steps": [
              "$2, 4, 8$ এর যেকোনো একটি দিয়ে শেষ স্থানটি পূরণের উপায় ${}^{3}P_{1} = 3$। শেষ স্থানটি পূরণের পর বাকি $1$টি স্থান পূরণের উপায় ${}^{5}P_{1} = 5$। $\\therefore$ জোড় সংখ্যা গঠন করার বিন্যাস $= 3 \\times 5 = 15$। মোট বিন্যাস $= {}^{6}P_{2} = 30$। জোড় হওয়ার সম্ভাবনা $= \\frac{15}{30} = 0.5$। (শুদ্ধি নোট: এটি মূলত সম্ভাবনা (Probability) অধ্যায়ের প্রশ্ন, যা চর্চায় 'পুনরাবৃত্তি ও চক্রাকার বিন্যাস' টাইপে শ্রেণিবদ্ধ হয়েছে। গাণিতিক সমাধান ও উত্তর সঠিক।)"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t5:q1",
          "formulaIndex": 0,
          "formulaLabel": "পুনরাবৃত্তি ও চক্রাকার বিন্যাস",
          "sourceTag": "RU H 15-16, অসীম স্যার"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "math-p1-ch05-permutation:t6",
      "title": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
      "questions": [
        {
          "typeId": 30506,
          "prompt": "$P_3^{2m} = 2 \\times P_4^m$ হলে $m$ এর মান হবে-",
          "options": [
            "$4$",
            "$6$",
            "$8$",
            "$10$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$8$।",
            "steps": [
              "$\\frac{(2m)!}{(2m-3)!} = 2 \\times \\frac{m!}{(m-4)!} \\Rightarrow 2m(2m-1)(2m-2) = 2m(m-1)(m-2)(m-3) \\Rightarrow 2(2m-1) = (m-2)(m-3) \\Rightarrow m^2 - 9m + 8 = 0 \\Rightarrow (m-8)(m-1) = 0$। যেহেতু $m \\ge 4$, সুতরাং $m = 8$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q1",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "GST A 25-26"
        },
        {
          "typeId": 30506,
          "prompt": "একটি রুমে প্রত্যেকে প্রত্যেকের সাথে করমর্দন করলেন। করমর্দনের সংখ্যা $66$ হলে, কতজন লোক রুমে উপস্থিত ছিলেন?",
          "options": [
            "$11$",
            "$12$",
            "$33$",
            "$24$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$12$।",
            "steps": [
              "ধরি, রুমে $n$ জন লোক ছিল। মোট করমর্দনের সংখ্যা $\\binom{n}{2} = \\frac{n(n-1)}{2} = 66 \\Rightarrow n(n-1) = 132 \\Rightarrow n^2 - n - 132 = 0 \\Rightarrow n = 12$ (যেহেতু $n > 0$)।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q2",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "BUP FST 24-25"
        },
        {
          "typeId": 30506,
          "prompt": "${}^nC_2 = 10$ হলে $n$ এর মান কত?",
          "options": [
            "$5$",
            "$10$",
            "$8$",
            "$15$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$5$।",
            "steps": [
              "${}^{n}C_{2} = 10 \\Rightarrow \\frac{n(n-1)}{2!} = 10 \\Rightarrow n^2 - n - 20 = 0 \\Rightarrow (n-5)(n+4) = 0 \\therefore n = 5$ (যেহেতু $n \\neq -4$)।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q3",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "JU 25-26 (A Unit-Set O), RB 19, DB 17, JU A 20-21 SET A, JU A 10-11 SET 1, অসীম স্যার, কেতাব স্যার"
        },
        {
          "typeId": 30506,
          "prompt": "${}^{n}C_{2} + {}^{n}C_{3} + {}^{n+1}C_{4}$ এর মান কত?",
          "options": [
            "${}^{n}C_{4}$",
            "${}^{n+1}C_{4}$",
            "${}^{n+2}C_{4}$",
            "${}^{n+2}C_{3}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "${}^{n+2}C_{4}$।",
            "steps": [
              "${}^nC_2 + {}^nC_3 = {}^{n+1}C_3$। সুতরাং রাশিটি $= {}^{n+1}C_3 + {}^{n+1}C_4 = {}^{n+2}C_4$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q4",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "Jnu A 24-25(Shift-1)"
        },
        {
          "typeId": 30506,
          "prompt": "${}^{n}C_{r} =$ ?",
          "options": [
            "$n!$",
            "$\\frac{n!}{r!}$",
            "$\\frac{n!}{(n-r)!}$",
            "$\\frac{n!}{r!(n-r)!}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$\\frac{n!}{r!(n-r)!}$।",
            "steps": [
              "আমরা জানি, ${}^{n}C_{r} = \\frac{n!}{r!(n-r)!}$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q5",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "Agr. GST 24-25"
        },
        {
          "typeId": 30506,
          "prompt": "${}^{n}C_r + {}^{n}C_{r-1} =$ ?",
          "options": [
            "${}^{2n}C_r$",
            "${}^{n}C_{2r}$",
            "${}^{2n}C_{r-1}$",
            "${}^{n+1}C_r$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "${}^{n+1}C_r$।",
            "steps": [
              "প্যাসকেলের সূত্র অনুযায়ী, ${}^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$ হয়। এটি কম্বিনেশন বা সমাবেশের একটি মৌলিক সূত্র।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q6",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "JnU A 17-18"
        },
        {
          "typeId": 30506,
          "prompt": "${}^{n}C_{5} = {}^{n}C_{7}$ হলে, $n$ এর মান কত?",
          "options": [
            "$2$",
            "$7$",
            "$12$",
            "$35$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$12$।",
            "steps": [
              "${}^{n}C_{5} = {}^{n}C_{7}$ এবং $5 \\neq 7$ হওয়ায় $n = 5 + 7 = 12$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q7",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "JnU A 16-17"
        },
        {
          "typeId": 30506,
          "prompt": "${}^{n}C_{12} = {}^{n}C_{8}$ হলে ${}^{22}C_{n}$ এর মান কোনটি হবে?",
          "options": [
            "$211$",
            "$221$",
            "$231$",
            "$241$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$231$।",
            "steps": [
              "${}^{n}C_{12} = {}^{n}C_{8} \\therefore n = 12 + 8 = 20$। এখন, ${}^{22}C_{20} = {}^{22}C_{2} = \\frac{22 \\times 21}{2} = 231$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q8",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "KhU A Unit 2016-17"
        },
        {
          "typeId": 30506,
          "prompt": "$k$ এর কোন মানের জন্য ${}^{n}P_r = k ({}^{n+1}C_r - {}^{n}C_{r-1})$ হবে?",
          "options": [
            "$r$",
            "$(r-1)!$",
            "$r!$",
            "$r-1$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$r!$।",
            "steps": [
              "${}^{n}P_r = k ({}^{n+1}C_r - {}^{n}C_{r-1}) = k \\times {}^{n}C_r$ (যেহেতু ${}^{n}C_r + {}^{n}C_{r-1} = {}^{n+1}C_r$)। আবার ${}^{n}P_r = r! \\times {}^{n}C_r \\therefore k = r!$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q9",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "GST A 22-23"
        },
        {
          "typeId": 30506,
          "prompt": "যদি ${}^{n}C_{x} = {}^{n}C_{y}$ হয়, যেখানে $x \\neq y$, তবে কোন সম্পর্কটি সঠিক?",
          "options": [
            "$n = x - y$",
            "$n = -x + y$",
            "$n = x + y$",
            "$n = -x - y$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$n = x + y$।",
            "steps": [
              "যদি ${}^{n}C_{x} = {}^{n}C_{y}$ হয়, যেখানে $x \\neq y$, তখন $n = x + y$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q10",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "GST A 21-22"
        },
        {
          "typeId": 30506,
          "prompt": "${}^{n}C_{5} = {}^{n}C_{7}$ হলে ${}^{n}C_{11}$ এর মান কত?",
          "options": [
            "$12$",
            "$1$",
            "$16$",
            "$18$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$12$।",
            "steps": [
              "${}^{n}C_{5} = {}^{n}C_{7} \\Rightarrow n = 5 + 7 = 12$। এখন ${}^{12}C_{11} = {}^{12}C_{1} = 12$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q11",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "RU C 20-21 (SET 2)"
        },
        {
          "typeId": 30506,
          "prompt": "${}^{18}C_r = {}^{18}C_{r+2}$ হলে $r$ এর মান কত?",
          "options": [
            "$10$",
            "$12$",
            "$8$",
            "$360$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$8$।",
            "steps": [
              "${}^{n}C_{r} = {}^{n}C_{n-r}$ অনুযায়ী $18 = r + (r + 2) \\Rightarrow 2r = 16 \\Rightarrow r = 8$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q12",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "CU-A 19-20 Set-1"
        },
        {
          "typeId": 30506,
          "prompt": "$\\left(x^{2} + \\frac{2}{x}\\right)^{6}$ এর বিস্তৃতিতে $x$ মুক্ত রাশিটি:",
          "options": [
            "$2$",
            "$1240$",
            "$79$",
            "$240$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$240$।",
            "steps": [
              "$\\left(x^{2}+\\frac{2}{x}\\right)^{6}$ এর বিস্তৃতিতে $(r+1)$ তম পদ $T_{r+1} = {}^{6}C_{r} \\cdot (x^{2})^{6-r} \\cdot \\left(\\frac{2}{x}\\right)^{r} = {}^{6}C_{r} \\cdot 2^{r} \\cdot x^{12-3r}$। $x$ বর্জিত হবে যদি $12 - 3r = 0 \\Rightarrow r = 4$। $\\therefore x$ বর্জিত পদ $= {}^{6}C_{4} \\cdot 2^{4} = 15 \\times 16 = 240$। (শুদ্ধি নোট: এটি দ্বিপদী বিস্তৃতি (Binomial Expansion) অধ্যায়ের প্রশ্ন (উচ্চতর গণিত ২য় পত্র), যা চর্চায় এই টাইপে অফ-টাইপ হিসেবে এসেছে। গাণিতিক সমাধান ও উত্তর সঠিক।)"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q13",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "CU A 18-19"
        },
        {
          "typeId": 30506,
          "prompt": "${}^nC_1 + {}^nC_2 + {}^nC_3 + \\dots + {}^nC_n =$ ?",
          "options": [
            "$2^n + 1$",
            "$2^n$",
            "$2^{n-1}$",
            "$2^n - 1$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$2^n - 1$।",
            "steps": [
              "${}^nC_0 + {}^nC_1 + \\dots + {}^nC_n = 2^n \\therefore {}^nC_1 + {}^nC_2 + \\dots + {}^nC_n = 2^n - {}^nC_0 = 2^n - 1$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q14",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "PCC 26, DU A 18-19"
        },
        {
          "typeId": 30506,
          "prompt": "যদি ${}^nP_5 = 60 \\cdot {}^{n-1}P_3$ হয়, তাহলে $n$ এর মান কত?",
          "options": [
            "$10$",
            "$6$",
            "$12$",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$10$।",
            "steps": [
              "$n(n-1)(n-2)(n-3)(n-4) = 60(n-1)(n-2)(n-3) \\Rightarrow n(n-4) = 60 \\Rightarrow n^2 - 4n - 60 = 0 \\Rightarrow (n-10)(n+6) = 0 \\therefore n = 10$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q15",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "RU C 20-21 (SET 1)"
        },
        {
          "typeId": 30506,
          "prompt": "${}^{n}C_{8} = {}^{n}C_{12}$ হলে ${}^{n}C_{19}$ এর মান-",
          "options": [
            "$1$",
            "$20$",
            "$25$",
            "$49$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$20$।",
            "steps": [
              "${}^{n}C_{8} = {}^{n}C_{12} \\Rightarrow n = 8 + 12 = 20$। অতএব ${}^{20}C_{19} = {}^{20}C_{1} = 20$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q16",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "CU A 10-11"
        },
        {
          "typeId": 30506,
          "prompt": "$10$ টি বইয়ের মধ্যে $4$ টি বই কত প্রকারে বাছাই করা যায়, যাতে নির্দিষ্ট $2$টি বই সর্বদা থাকে?",
          "options": [
            "$220$",
            "$28$",
            "$70$",
            "$45$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$28$।",
            "steps": [
              "সূত্র: ${}^{n-m}C_{r-m} = {}^{10-2}C_{4-2} = {}^8C_2 = 28$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q17",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "JU A 19-20 SET P"
        },
        {
          "typeId": 30506,
          "prompt": "${}^{10}C_3 + ? = {}^{11}C_3$ হলে ? চিহ্নিত স্থানে কোনটি হবে?",
          "options": [
            "${}^{10}C_4$",
            "${}^{10}C_2$",
            "${}^{11}C_4$",
            "${}^{11}C_2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "${}^{10}C_2$।",
            "steps": [
              "যেহেতু ${}^{n}C_{r} + {}^{n}C_{r-1} = {}^{n+1}C_{r}$, তাই ${}^{10}C_{3} + {}^{10}C_{2} = {}^{11}C_{3}$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q18",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "JU A 17-18 SET 1"
        },
        {
          "typeId": 30506,
          "prompt": "${}^5C_3 + {}^5C_2 =$ ?",
          "options": [
            "${}^5C_4$",
            "${}^6C_3$",
            "${}^6C_2$",
            "${}^5C_5$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "${}^6C_3$।",
            "steps": [
              "${}^nC_r + {}^nC_{r-1} = {}^{n+1}C_r \\Rightarrow {}^5C_3 + {}^5C_2 = {}^6C_3$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q19",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "RU C 12-13"
        },
        {
          "typeId": 30506,
          "prompt": "${}^{15}C_4 + ? = {}^{16}C_4$ হলে চিহ্নিত স্থানে হবে-",
          "options": [
            "${}^{15}C_4$",
            "${}^{16}C_3$",
            "${}^{15}C_3$",
            "${}^{15}C_7$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "${}^{15}C_3$।",
            "steps": [
              "${}^{n}C_{r} + {}^{n}C_{r-1} = {}^{n+1}C_{r} \\Rightarrow {}^{15}C_{4} + {}^{15}C_{3} = {}^{16}C_{4}$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q20",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "JU A 17-18 SET 5"
        },
        {
          "typeId": 30506,
          "prompt": "${}^3C_3 + {}^3C_2 + {}^3C_1$ এর মান কোনটি?",
          "options": [
            "$6$",
            "$9$",
            "$7$",
            "$8$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$7$।",
            "steps": [
              "${}^{3}C_{3} + {}^{3}C_{2} + {}^{3}C_{1} = 2^{3} - 1 = 7$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q21",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "JU A 16-17 SET 7"
        },
        {
          "typeId": 30506,
          "prompt": "${}^{15}C_{11} + {}^{15}C_{10}$ এর মান কত ?",
          "options": [
            "$\\frac{15}{10}$",
            "$4368$",
            "$\\frac{15}{11}$",
            "$\\frac{11}{5}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$4368$।",
            "steps": [
              "প্যাসকেলের সূত্র অনুযায়ী ${}^{15}C_{10} + {}^{15}C_{11} = {}^{16}C_{11} = {}^{16}C_5 = \\frac{16 \\times 15 \\times 14 \\times 13 \\times 12}{5 \\times 4 \\times 3 \\times 2 \\times 1} = 4368$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q22",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "JU A 15-16 SET 1"
        },
        {
          "typeId": 30506,
          "prompt": "${}^nC_4 + {}^nC_3 = 70$ হলে, $n$ এর মান কত?",
          "options": [
            "$5$",
            "$6$",
            "$7$",
            "$4$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$7$।",
            "steps": [
              "${}^{n}C_{4} + {}^{n}C_{3} = {}^{n+1}C_{4} = 70$। যেহেতু ${}^{8}C_{4} = \\frac{8 \\times 7 \\times 6 \\times 5}{4 \\times 3 \\times 2 \\times 1} = 70$, তাই $n + 1 = 8 \\Rightarrow n = 7$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q23",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "JU A 15-16 SET 4"
        },
        {
          "typeId": 30506,
          "prompt": "কনফারেন্সে অংশগ্রহণ করার জন্য $10$ জন শিক্ষার্থীর মধ্য থেকে $4$ জনকে নির্বাচন করতে হবে। শর্ত আছে যে, বাবলু, রানী অথবা রনির মধ্য থেকে অবশ্যই একজন নির্বাচিত হবে। কনফারেন্সে অংশগ্রহণের জন্য কতভাবে শিক্ষার্থী নির্বাচন করা যাবে?",
          "options": [
            "$360$",
            "$105$",
            "$210$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$105$।",
            "steps": [
              "বিশেষ গ্রুপ ($3$ জন: বাবলু, রানী, রনি) থেকে ঠিক $1$ জন নির্বাচন $= {}^3C_1 = 3$ এবং বাকি $7$ জন থেকে $3$ জন নির্বাচন $= {}^7C_3 = 35$। মোট উপায় $= 3 \\times 35 = 105$। (শুদ্ধি নোট: এখানে \"অবশ্যই একজন\" বলতে ঠিক ১ জন ($105$) বোঝানো হয়েছে; যদি \"কমপক্ষে ১ জন\" ধরা হতো তবে উত্তর হতো ${}^{10}C_4 - {}^7C_4 = 175$।)"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q24",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "RU H 12-13"
        },
        {
          "typeId": 30506,
          "prompt": "THESIS শব্দটি থেকে প্রতিবারে $4$ টি অক্ষর নিয়ে সম্ভাব্য মোট সমাবেশ সংখ্যা -",
          "options": [
            "$9$",
            "$11$",
            "$13$",
            "$15$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$11$।",
            "steps": [
              "ভিন্ন বর্ণ ৫টি (T, H, E, I, S) ও দুটি S। ৪টি ভিন্ন বর্ণ নিয়ে ${}^5C_4 = 5$ এবং দুটি S ও অন্য ৪টি থেকে ২টি নিয়ে ${}^4C_2 \\times {}^2C_2 = 6$। মোট $= 5 + 6 = 11$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q25",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "CUET 10-11, JUST A 16-17"
        },
        {
          "typeId": 30506,
          "prompt": "DEGREE শব্দটির অক্ষরগুলো থেকে যে কোন $4$ টি অক্ষর প্রতিবার নিয়ে কত প্রকারে বাছাই করা যাবে?",
          "options": [
            "$5$",
            "$6$",
            "$7$",
            "$10$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
            "whyThisValue": "$7$।",
            "steps": [
              "মোট অক্ষর $6$টি: E আছে $3$টি এবং ভিন্ন বর্ণ (D, G, R) আছে $3$টি। ১টি E + ৩টি ভিন্ন $= {}^3C_3 = 1$, ২টি E + ২টি ভিন্ন $= {}^3C_2 = 3$, ৩টি E + ১টি ভিন্ন $= {}^3C_1 = 3$। মোট $= 1 + 3 + 3 = 7$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t6:q26",
          "formulaIndex": 0,
          "formulaLabel": "nCr ও সম্পূরক সমাবেশ বিষয়ক",
          "sourceTag": "RU F 15-16"
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "math-p1-ch05-permutation:t7",
      "title": "সমাবেশ বিষয়ক",
      "questions": [
        {
          "typeId": 30507,
          "prompt": "$7$ জন সিনেটর ও $5$ জন গভর্নরের একটি দল থেকে কত উপায়ে $4$ জন সিনেটর ও $3$ জন গভর্নরের একটি কমিটি গঠন করা যায় ? (How many committees can be formed from a group of $7$ senators and $5$ governors if each committee consists of $4$ senators and $3$ governors?)",
          "options": [
            "$350$",
            "$10$",
            "$35$",
            "$30$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সমাবেশ বিষয়ক",
            "whyThisValue": "$350$।",
            "steps": [
              "${}^7C_4 \\times {}^5C_3 = 35 \\times 10 = 350$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t7:q1",
          "formulaIndex": 0,
          "formulaLabel": "সমাবেশ বিষয়ক"
        },
        {
          "typeId": 30507,
          "prompt": "$4$ জন মহিলাসহ $10$ ব্যক্তির মধ্য থেকে $5$ জনের একটি কমিটি গঠন করতে হবে যাতে অন্তত একজন মহিলা অন্তর্ভূক্ত থাকবে। কত বিভিন্ন প্রকারে এ কমিটি গঠন করা যেতে পারে ?",
          "options": [
            "$1440$",
            "$246$",
            "$120$",
            "$60$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "সমাবেশ বিষয়ক",
            "whyThisValue": "$246$।",
            "steps": [
              "$1$ জন মহিলা $+ 4$ জন পুরুষ $= {}^4C_1 \\times {}^6C_4 = 60$; $2$ জন মহিলা $+ 3$ জন পুরুষ $= {}^4C_2 \\times {}^6C_3 = 120$; $3$ জন মহিলা $+ 2$ জন পুরুষ $= {}^4C_3 \\times {}^6C_2 = 60$; $4$ জন মহিলা $+ 1$ জন পুরুষ $= {}^4C_4 \\times {}^6C_1 = 6$। $\\therefore$ মোট উপায় $= 60 + 120 + 60 + 6 = 246$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t7:q2",
          "formulaIndex": 0,
          "formulaLabel": "সমাবেশ বিষয়ক",
          "sourceTag": "DU A 13-14"
        },
        {
          "typeId": 30507,
          "prompt": "$6$ জন ছাত্র এবং $5$ জন ছাত্রী থেকে $5$ জনের একটি কমিটি গঠন করতে হবে যাতে অন্তত একজন ছাত্র ও একজন ছাত্রী থাকে । কত বিভিন্ন প্রকারে এ কমিটি গঠন করা যাবে?",
          "options": [
            "$455$",
            "$360$",
            "$144$",
            "$720$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "সমাবেশ বিষয়ক",
            "whyThisValue": "$455$।",
            "steps": [
              "$5$ জনের কমিটি গঠন করতে হবে: (ছাত্র $1$, ছাত্রী $4$), (ছাত্র $2$, ছাত্রী $3$), (ছাত্র $3$, ছাত্রী $2$), (ছাত্র $4$, ছাত্রী $1$)। $\\therefore$ কমিটি গঠনের উপায় $= {}^{6}C_{1} \\times {}^{5}C_{4} + {}^{6}C_{2} \\times {}^{5}C_{3} + {}^{6}C_{3} \\times {}^{5}C_{2} + {}^{6}C_{4} \\times {}^{5}C_{1} = 455$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t7:q3",
          "formulaIndex": 0,
          "formulaLabel": "সমাবেশ বিষয়ক",
          "sourceTag": "DU A 09-10"
        },
        {
          "typeId": 30507,
          "prompt": "SCHOOL শব্দটি হতে তিনটি অক্ষর কতভাবে বাছাই করা যায় ?",
          "options": [
            "$4$",
            "$10$",
            "$14$",
            "$15$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "সমাবেশ বিষয়ক",
            "whyThisValue": "$14$।",
            "steps": [
              "SCHOOL শব্দটি হতে তিনটি অক্ষর বাছাই করা যায় $= {}^{5}C_{3} + {}^{4}C_{1} = 10 + 4 = 14$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t7:q4",
          "formulaIndex": 0,
          "formulaLabel": "সমাবেশ বিষয়ক",
          "sourceTag": "DU A 07-08, অসীম স্যার, কেতাব স্যার"
        },
        {
          "typeId": 30507,
          "prompt": "$4$ জন মহিলা ও $6$ জন পুরুষের মধ্য থেকে $4$ সদস্যবিশিষ্ট একটি উপকমিটি কত প্রকারে গঠন করা যাবে, যাতে একজন নির্দিষ্ট পুরুষ সর্বদাই অন্তর্ভুক্ত হবে?",
          "options": [
            "$504$",
            "$210$",
            "$126$",
            "$84$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "সমাবেশ বিষয়ক",
            "whyThisValue": "$84$।",
            "steps": [
              "উপকমিটি গঠন করার উপায় $= {}^{10-1}C_{4-1} = {}^{9}C_{3} = 84$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t7:q5",
          "formulaIndex": 0,
          "formulaLabel": "সমাবেশ বিষয়ক",
          "sourceTag": "DU A 02-03"
        }
      ]
    },
    {
      "typeNumber": 8,
      "typeKey": "math-p1-ch05-permutation:t8",
      "title": "বিন্যাস ও সমাবেশ মিশ্রণ",
      "questions": [
        {
          "typeId": 30508,
          "prompt": "$100$ সংখ্যাক ভিন্ন উপাদানের সেট থেকে কত সংখ্যক উপাদান নিলে বিন্যাস এবং সমাবেশ সংখ্যা সমান?",
          "options": [
            "$1$",
            "$2$",
            "$3$",
            "$99$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "বিন্যাস ও সমাবেশ মিশ্রণ",
            "whyThisValue": "$1$।",
            "steps": [
              "বিন্যাস $=$ সমাবেশ $\\Rightarrow {}^{n}P_{r} = {}^{n}C_{r}$ ($n = 100$) $\\Rightarrow \\frac{n!}{(n-r)!} = \\frac{n!}{r!(n-r)!} \\Rightarrow 1 = \\frac{1}{r!} \\Rightarrow r! = 1 \\Rightarrow r = 1$ (অথবা $0$, অপশন অনুযায়ী $1$)।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t8:q1",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস ও সমাবেশ মিশ্রণ",
          "sourceTag": "SUST A 15-16, FET 20-21"
        },
        {
          "typeId": 30508,
          "prompt": "LOGARITHMS শব্দটির বর্ণগুলো থেকে প্রতিবারে $3$ টি ব্যঞ্জনবর্ণ ও $2$ টি স্বরবর্ণ নিয়ে কত প্রকারে শব্দ গঠন করা যায়?",
          "options": [
            "$32$",
            "$35$",
            "$38$",
            "$105$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "বিন্যাস ও সমাবেশ মিশ্রণ",
            "whyThisValue": "$105$।",
            "steps": [
              "LOGARITHMS বা (LGRTHMS)(OAI)-এ ব্যঞ্জনবর্ণ $7$টি এবং স্বরবর্ণ $3$টি। $7$টি ব্যঞ্জনবর্ণ হতে $3$টি এবং $3$টি স্বরবর্ণ হতে $2$টি বাছাইয়ের উপায় $= {}^{7}C_{3} \\times {}^{3}C_{2} = 35 \\times 3 = 105$। (শুদ্ধি নোট: প্রশ্নে 'কত প্রকারে শব্দ গঠন করা যায়' বলা হয়েছে; তবে চর্চার উত্তর ঘ ($105$) শুধুমাত্র বর্ণ বাছাইয়ের (${}^7C_3 \\times {}^3C_2 = 105$) সংখ্যা। প্রকৃতপক্ষে ৫টি বর্ণ দিয়ে ভিন্ন ভিন্ন শব্দ গঠন করলে উত্তর হতো ${}^7C_3 \\times {}^3C_2 \\times 5! = 105 \\times 120 = 12600$।)"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t8:q2",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস ও সমাবেশ মিশ্রণ",
          "sourceTag": "KhU A 17-18"
        },
        {
          "typeId": 30508,
          "prompt": "যদি ${}^{n}P_{r} = 336$ এবং ${}^{n}C_{r} = 56$ হয় তবে $n =$ ?",
          "options": [
            "$3$",
            "$6$",
            "$8$",
            "$10$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "বিন্যাস ও সমাবেশ মিশ্রণ",
            "whyThisValue": "$8$।",
            "steps": [
              "${}^{n}P_{r} = {}^{n}C_{r} \\times r! \\Rightarrow 336 = 56 \\times r! \\Rightarrow r! = 6 \\therefore r = 3$। এখন ${}^{n}C_{3} = 56 \\therefore n = 8$।"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t8:q3",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস ও সমাবেশ মিশ্রণ",
          "sourceTag": "CU A 20-21"
        },
        {
          "typeId": 30508,
          "prompt": "একটি বাক্সে $10$ টি সাদা ও $5$ টি কালো রং এর মার্বেল আছে। বাক্স থেকে নিরপেক্ষ ভাবে $2$ টি মার্বেল উঠিয়ে নিলে প্রতিবারে দু'টি ভিন্ন রং এর মার্বেল পাওয়ার সম্ভব্যতা কত?",
          "options": [
            "$1/2$",
            "$10/21$",
            "$5/21$",
            "$1/4$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "বিন্যাস ও সমাবেশ মিশ্রণ",
            "whyThisValue": "$10/21$।",
            "steps": [
              "প্রথম মার্বেলটি সাদা ও দ্বিতীয়টি কালো হওয়ার সম্ভাবনা $= \\frac{10}{15} \\times \\frac{5}{14} = \\frac{5}{21}$। একইভাবে প্রথমটি কালো ও দ্বিতীয়টি সাদা হওয়ার সম্ভাবনা $= \\frac{5}{15} \\times \\frac{10}{14} = \\frac{5}{21}$। সুতরাং দুটি ভিন্ন রঙের মার্বেল পাওয়ার সম্ভাবনা $= \\frac{5}{21} + \\frac{5}{21} = \\frac{10}{21}$। (শুদ্ধি নোট: এটি মূলত সম্ভাবনা (Probability) অধ্যায়ের প্রশ্ন এবং প্রশ্নে 'সম্ভাব্যতা'-র বদলে 'সম্ভব্যতা' মুদ্রণত্রুটি রয়েছে। গাণিতিক সমাধান ও উত্তর সঠিক।)"
            ]
          },
          "signature": "fullmd:math:math-p1-ch05-permutation:t8:q4",
          "formulaIndex": 0,
          "formulaLabel": "বিন্যাস ও সমাবেশ মিশ্রণ",
          "sourceTag": "RU H 14-15"
        }
      ]
    }
  ]
};
