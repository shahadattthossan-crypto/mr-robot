import type { FullBankChapterData } from "./types";

export const FULL_BANK_P2_CH07_PHYSICAL_OPTICS: FullBankChapterData = {
  "subject": "physics",
  "paper": 2,
  "chapterNumber": 7,
  "chapterId": "p2-ch07-physical-optics",
  "chapterNameBn": "ভৌত আলোকবিজ্ঞান",
  "sourceKind": "full-md",
  "totalMcqCount": 114,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "p2-ch07-physical-optics:t1",
      "title": "পয়েন্টিং ভেক্টর সংক্রান্ত",
      "questions": [
        {
          "typeId": 20701,
          "prompt": "নিম্নের কোন রাশির একক $\\mu_0/\\epsilon_0$ এর এককের সমান?",
          "options": [
            "(বেগ)$^2$",
            "(রোধ)$^2$",
            "চৌম্বক ক্ষেত্র",
            "বৈদ্যুতিক বিভব"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "পয়েন্টিং ভেক্টর সংক্রান্ত",
            "whyThisValue": "প্রদত্ত মানসমূহ: $\\mu_0$ = চৌম্বকীয় প্রবেশ্যতা, $\\epsilon_0$ = তড়িৎ প্রবেশ্যতা। নির্ণেয়: $\\mu_0/\\epsilon_0$ এর একক = ? সূত্র: শূন্যস্থানে আলোর বেগ, $c=\\frac{1}{\\sqrt{\\mu_0\\epsilon_0}}$। তাই, $\\frac{\\mu_0}{\\epsilon_0}=\\mu_0^2c^2$। এখন এসআই এককে, $[\\mu_0]=\\mathrm{N,A^{-2}}=\\mathrm{kg,m,s^{-2},A^{-2}}$ এবং $[c]=\\mathrm{m,s^{-1}}$। সমাধান: $\\left[\\frac{\\mu_0}{\\epsilon_0}\\right]=[\\mu_0]^2[c]^2=\\left(\\mathrm{kg,m,s^{-2},A^{-2}}\\right)^2\\left(\\mathrm{m,s^{-1}}\\right)^2=\\mathrm{kg^2,m^4,s^{-6},A^{-4}}$। অন্যদিকে, রোধের একক, $[\\Omega]=\\frac{\\mathrm{V}}{\\mathrm{A}}=\\frac{\\mathrm{kg,m^2,s^{-3},A^{-1}}}{\\mathrm{A}}=\\mathrm{kg,m^2,s^{-3},A^{-2}}$। অতএব, $[\\Omega^2]=\\mathrm{kg^2,m^4,s^{-6},A^{-4}}$। সুতরাং, $\\left[\\frac{\\mu_0}{\\epsilon_0}\\right]=[\\Omega^2]$। সঠিক উত্তর: (খ) (রোধ)$^2$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t1:q1",
          "sourceTag": "DU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "পয়েন্টিং ভেক্টর সংক্রান্ত"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "p2-ch07-physical-optics:t2",
      "title": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
      "questions": [
        {
          "typeId": 20702,
          "prompt": "একটি তরঙ্গের দুটি বিন্দুর মধ্যে পথ পার্থক্য $\\frac{\\lambda}{8}$ হলে দশা পার্থক্য কত?",
          "options": [
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{2}$",
            "$\\frac{\\pi}{8}$",
            "$\\frac{\\pi}{6}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "একটি তরঙ্গের দুটি বিন্দুর মধ্যে পথ পার্থক্য $\\frac{\\lambda}{8}$ হলে দশা পার্থক্য নির্ণয় করার জন্য আমরা নিম্নলিখিত সূত্রটি ব্যবহার করি: দশা পার্থক্য $= \\frac{2\\pi}{\\lambda} \\times$ পথ পার্থক্য। এখানে দেওয়া আছে: পথ পার্থক্য $= \\frac{\\lambda}{8}$। এখন আমরা মানগুলো সূত্রে বসিয়ে পাই: দশা পার্থক্য $= \\frac{2\\pi}{\\lambda} \\times \\frac{\\lambda}{8} = \\frac{2\\pi}{8} = \\frac{\\pi}{4}$। সুতরাং, একটি তরঙ্গের দুটি বিন্দুর মধ্যে পথ পার্থক্য $\\frac{\\lambda}{8}$ হলে দশা পার্থক্য হবে $\\frac{\\pi}{4}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q1",
          "sourceTag": "CU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "পয়েন্টিং ভেক্টর কোনটি?",
          "options": [
            "$\\vec{E} \\cdot \\vec{H}$",
            "$\\overrightarrow{\\mathrm{H}} \\cdot \\overrightarrow{\\mathrm{E}}$",
            "$\\vec{E} \\times \\vec{H}$",
            "$\\overrightarrow{\\mathrm{H}} \\times \\overrightarrow{\\mathrm{E}}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "পয়েন্টিং ভেক্টর হলো তড়িৎচুম্বকীয় তরঙ্গে শক্তির প্রবাহের দিক ও মান নির্দেশকারী ভেক্টর। এর সূত্র: $\\vec{S} = \\vec{E} \\times \\vec{H}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q2",
          "sourceTag": "KhU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "নিচের কোন তরঙ্গটির সমবর্তন বা পোলারায়ন সম্ভব নয়?",
          "options": [
            "আলোক তরঙ্গ",
            "পানি তরঙ্গ",
            "বেতার তরঙ্গ",
            "শব্দ তরঙ্গ"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "শব্দ তরঙ্গ এমন একটি অনুদৈর্ঘ্য তরঙ্গ, যা পোলারাইজেশন বা সমবর্তন হয় না। পোলারাইজেশন শুধুমাত্র অনুপ্রস্থ তরঙ্গের ক্ষেত্রে সম্ভব।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q3",
          "sourceTag": "CU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "কোন দুটি আলোর জন্য কৌণিক বিচ্ছুরণ সর্বাধিক?",
          "options": [
            "নীল ও কমলা",
            "হলুদ ও সবুজ",
            "লাল ও সবুজ",
            "লাল ও নীল"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "কৌণিক বিচ্ছুরণ আলোর তরঙ্গদৈর্ঘ্যের ওপর নির্ভর করে। লাল আলোর তরঙ্গদৈর্ঘ্য নীল আলোর তরঙ্গদৈর্ঘ্যের চেয়ে বেশি। তাই লাল আলোর কৌনিক বিচ্ছুরণ বেশি। ব্যাখ্যায় ধারণাগত ত্রুটি! লাল আলোর তরঙ্গদৈর্ঘ্য বেশি বলে কৌণিক বিচ্ছুরণ বেশি হয়—এমন বক্তব্য সঠিক নয়। বরং প্রদত্ত বিকল্পগুলোর মধ্যে লাল ও নীল আলোর তরঙ্গদৈর্ঘ্যের (এবং ফলস্বরূপ প্রতিসরাঙ্কের) পার্থক্য সর্বাধিক বলে এদের মধ্যে কৌণিক বিচ্ছুরণ সর্বাধিক। (এছাড়া প্রিজমে প্রতিসরণের ক্ষেত্রে লাল নয়, নীল আলো বেশি বিচ্যুত হয়।)",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q4",
          "sourceTag": "MAT 23-24, GST A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "কোনটি তড়িৎ চুম্বকীয় তরঙ্গ নয়?",
          "options": [
            "দৃশ্যমান আলো",
            "গামা রশ্মি",
            "এক্সরে-রশ্মি",
            "আলফা রশ্মি"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "আলফা রশ্মি",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q5",
          "sourceTag": "Jnu A 24-25(Shift-2)",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "একটি তরঙ্গের দুটি বিন্দুর দশা পার্থক্য $\\frac{\\pi}{2}$ বিন্দুদ্বয়ের পথ পার্থক্য কত?",
          "options": [
            "$\\frac{\\lambda}{2}$",
            "$\\frac{\\lambda}{4}$",
            "$\\lambda$",
            "$2\\lambda$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "তরঙ্গের দুটি বিন্দুর দশা পার্থক্য ($\\delta$) এবং পথ পার্থক্য ($x$) এর মধ্যে সম্পর্ক হলো: $x = \\frac{\\lambda}{2\\pi} \\times \\delta$। এখানে, দশা পার্থক্য $\\delta = \\frac{\\pi}{2}$। সুতরাং, $x = \\frac{\\lambda}{2\\pi} \\times \\frac{\\pi}{2} = \\frac{\\lambda}{4}$। অতএব, বিন্দুদ্বয়ের পথ পার্থক্য হলো $\\frac{\\lambda}{4}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q6",
          "sourceTag": "Jnu A 24-25 (Shift-3)",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "একটি রেডিও ওয়েভ এর তরঙ্গদৈর্ঘ্য 0.1km। এর কম্পাঙ্ক কত Hz?",
          "options": [
            "$3 \\times 10^{6}$",
            "$3 \\times 10^{8}$",
            "$3 \\times 10^{10}$",
            "$3 \\times 10^{12}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "এখানে, আলোর বেগ $c=3 \\times 10^{8}\\text{ ms}^{-1}$, তরঙ্গ দৈর্ঘ্য $\\lambda=0.1\\text{ km}=100\\text{ m}$। $v=\\frac{c}{\\lambda}=\\frac{3 \\times 10^{8}}{100}=3 \\times 10^{6}\\text{ Hz}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q7",
          "sourceTag": "KhU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "Microwave এর তরঙ্গদৈর্ঘ্য কত?",
          "options": [
            "$300\\text{ Hz} - 300\\text{ kHz}$",
            "$3\\text{ kHz} - 300\\text{ GHz}$",
            "$300\\text{ kHz} - 300\\text{ GHz}$",
            "$300\\text{ MHz} - 300\\text{ GHz}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "মাইক্রোওয়েভ হলো তড়িৎচুম্বকীয় বর্ণালির এমন অংশ, যার কম্পাঙ্ক সাধারণত $300,\\text{MHz}$ থেকে $300,\\text{GHz}$ পর্যন্ত। তাই সঠিক উত্তর: (ঘ) $300,\\text{MHz}-300,\\text{GHz}$। প্রশ্ন ও বিকল্পের মধ্যে এককগত অসঙ্গতি! প্রশ্নে তরঙ্গদৈর্ঘ্য জানতে চাওয়া হলেও সকল বিকল্প কম্পাঙ্কের এককে ($\\text{Hz}/\\text{kHz}/\\text{MHz}/\\text{GHz}$) দেওয়া হয়েছে। $300\\text{ MHz} - 300\\text{ GHz}$ হলো মাইক্রোওয়েভের কম্পাঙ্ক পাল্লা (যার অনুরূপ তরঙ্গদৈর্ঘ্য পাল্লা প্রায় $1\\text{ mm} - 1\\text{ m}$)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q8",
          "sourceTag": "JU 25-26 (A Unit-Set Q)",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "একটি তরঙ্গের দুটি বিন্দুর মধ্যে দশা পার্থক্য $\\frac{\\pi}{4}$ হলে পথ পার্থক্য কত হবে?",
          "options": [
            "$\\frac{\\lambda}{4}$",
            "$\\frac{\\lambda}{2}$",
            "$\\frac{\\lambda}{8}$",
            "$\\lambda$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "পথ পার্থক্য / $\\lambda$ = দশা পার্থক্য / $2\\pi$ = $\\frac{\\pi/4}{2\\pi}$। $\\therefore$ পথ পার্থক্য $=\\frac{\\lambda}{8}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q9",
          "sourceTag": "JnU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "পয়েন্টিং ভেক্টর কোনটি?",
          "options": [
            "$\\vec{E} \\times \\vec{H}$",
            "$\\vec{E} \\times \\vec{D}$",
            "$E \\cdot H$",
            "$E \\cdot D$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "কোনো তড়িৎ চুম্বক তরঙ্গের গতিপথে লম্ব ভাবে স্থাপিত কোনো একক ক্ষেত্রফলের মধ্যে দিয়ে যে পরিমাণ শক্তি অতিক্রম করে তাকে পয়েন্টিং ভেক্টর বলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q10",
          "sourceTag": "BUET 22-23, BUP FST 21-22",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "কোনটি তড়িৎচুম্বকীয় তরঙ্গ নয়?",
          "options": [
            "গামা রশ্মি",
            "এক্স-রশ্মি",
            "দৃশ্যমান আলো",
            "আলফা রশ্মি"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "বেতার তরঙ্গ → $(10^{-4}\\text{ -- } 5\\times 10^{4})\\text{ m}$; মাইক্রোওয়েভ তরঙ্গ → $(10^{-1}\\text{ -- } 10^{-3})\\text{ m}$; অবলোহিত রশ্মি → $(10^{-3}\\text{ -- } 4\\times 10^{-1})\\text{ m}$; দৃশ্যমান আলো → $(7\\times 10^{-7}\\text{ -- } 4\\times 10^{-7})\\text{ m}$; অতিবেগুনী রশ্মি → $(5\\times 10^{-7}\\text{ -- } 5\\times 10^{-9})\\text{ m}$; এক্স-রে → $(5\\times 10^{-8}\\text{ -- } 5\\times 10^{-15})\\text{ m}$; গামা রশ্মি → $(5\\times 10^{-11}\\text{ -- less than } 5\\times 10^{-15})\\text{ m}$। ব্যাখ্যায় তরঙ্গদৈর্ঘ্যের পাল্লায় মুদ্রণত্রুটি রয়েছে! অবলোহিত (IR) রশ্মির সঠিক তরঙ্গদৈর্ঘ্য পাল্লা প্রায় $7\\times 10^{-7}\\text{ m}$ থেকে $10^{-3}\\text{ m}$ (4×10^{-1} m নয়), এবং বেতার তরঙ্গের নিম্নসীমা প্রায় $10^{-1}\\text{ m}$ বা $1\\text{ mm}$ থেকে শুরু হয় (10^{-4} m নয়)। মূল উত্তর ঘ) আলফা রশ্মি সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q11",
          "sourceTag": "JB 15, JU A 24-25 [SET:4",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "হলোগ্রাফি সৃষ্টিতে কোন রশ্মি ব্যবহৃত হয়?",
          "options": [
            "ক্যাথোড রশ্মি",
            "গামা রশ্মি",
            "এক্সরে রশ্মি",
            "লেজার রশ্মি"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "হলোগ্রাফি পদ্ধতিতে ত্রিমাত্রিক ছবি ধারন করা যায়। মূলত লেজার রশ্মির সাহায্যে হলোগ্রাফ তৈরি করা হয়। যখন যে রংয়ের লেজার ব্যবহৃত হয় তখন সে রংয়ের ছবি ধারন করে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q12",
          "sourceTag": "MAT 23-24, তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "নিচের কোনটি $\\epsilon_{0} \\mu_{0}$-এর একক?",
          "options": [
            "$m^{-2} s^{2}$",
            "$m^{1/2} s^{-1/2}$",
            "$m^{-1} s$",
            "$m^{-1} s^{2}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "$C = \\frac{1}{\\sqrt{\\mu_{0} \\epsilon_{0}}} \\Rightarrow \\mu_{0} \\epsilon_{0} = \\frac{1}{c^2}$। $C$ হচ্ছে আলোর বেগ। $1/C^2$ এর একক $(ms^{-1})^{-2} = m^{-2} s^{2}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q13",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "আলোর কণাতত্ত্বের প্রবক্তা-",
          "options": [
            "ম্যাক্সওয়েল",
            "হাইগেনস",
            "মাইকেলসন",
            "নিউটন"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "কণা তত্ত্ব আবিস্কার করেন - স্যার আইজ্যাক নিউটন। তরঙ্গ তত্ত্ব আবিস্কার করেন - হাইগেন। তড়িৎ চৌম্বকতত্ত্ব আবিষ্কার করেন - ম্যাক্সওয়েল। কোয়ান্টাম তত্ত্ব আবিষ্কার করেন- ম্যাক্সপ্লাঙ্ক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q14",
          "sourceTag": "BUP FST 19 20",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "শূন্য মাধ্যমে প্রবহমান একটি সমতল তরঙ্গমুখের তড়িচুম্বকীয় তরঙ্গের বিদ্যুৎ ও চৌম্বক ক্ষেত্রের বিস্তারের অনুপাত, $\\frac{E}{B}$ এর মান এস আই এককে হলাে-",
          "options": [
            "তরঙ্গের কৌণিক কম্পাঙ্ক, $\\omega$",
            "শূন্য মাধ্যমে তরঙ্গদৈর্ঘ্য, $\\lambda$",
            "শূন্য মাধ্যমে আলাের বেগ, $c$",
            "প্লাংকের ধ্রুবক, $h$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "$C_0=\\frac{E_0}{B_0}$, এখানে $C_0$ শূন্য মাধ্যমে আলোর বেগ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q15",
          "sourceTag": "DU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "তড়িৎ চুম্বকীয় তরঙ্গের শুন্য মাধ্যমে বেগের ক্ষেত্রে কোনটি সঠিক?",
          "options": [
            "$c = \\sqrt{\\frac{\\mu_0}{\\epsilon_0}}$",
            "$c = \\sqrt{\\frac{\\epsilon_0}{\\mu_0}}$",
            "$c = \\frac{1}{\\sqrt{\\mu_0 \\epsilon_0}}$",
            "$c = \\sqrt{\\mu_0 \\epsilon_0}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "শূন্য মাধ্যন বেগ, $c=\\frac{1}{\\sqrt{\\mu_{0} \\epsilon_{0}}}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q16",
          "sourceTag": "RU C 21-22 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "তড়িৎ-চুম্বকীয় তত্ত্ব দ্বারা কোনটি ব্যাখ্যা করা যায় না?",
          "options": [
            "সমবর্তন",
            "অপবর্তন",
            "ব্যাতিচার",
            "আলোক তড়িৎক্রিয়া"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "তড়িৎ ক্রিয়া হল একটি পদার্থের পৃষ্ঠ থেকে ইলেকট্রন নির্গত হওয়ার ঘটনা, যখন সেই পৃষ্ঠে নির্দিষ্ট কম্পাঙ্কের আলো পড়ে। এই ঘটনাটি আলোর কণা ধর্মের দ্বারা ব্যাখ্যা করা যায়, যেখানে আলোকে ফোটন নামে পরিচিত কণা হিসেবে বিবেচনা করা হয়। ফোটনের শক্তি তার কম্পাঙ্কের উপর নির্ভর করে, এবং যখন একটি ফোটন একটি ইলেকট্রনের সাথে সংঘর্ষিত হয়, তখন সেই ইলেকট্রনটিকে তার শক্তি দিয়ে ধাক্কা দেয়, যার ফলে ইলেকট্রনটি পৃষ্ঠ থেকে নির্গত হয়। অন্যদিকে, ব্যতিচার, সমাবর্তন, অপবর্তন এবং ডপলার প্রভাব আলোর তরঙ্গ ধর্মের দ্বারা ব্যাখ্যা করা যায়। আলোকে একটি তরঙ্গ হিসেবে বিবেচনা করলে, এই ঘটনাগুলিকে তরঙ্গের প্রকৃতি দ্বারা ব্যাখ্যা করা যায়। অতএব, সঠিক উত্তর হল আলোক তড়িৎ ক্রিয়া।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q17",
          "sourceTag": "RU C 21-22 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "নিচের কোন আলোকরশ্মির তরঙ্গদৈর্ঘ্য সবচেয়ে বড়?",
          "options": [
            "Gamma ray",
            "Microwave",
            "Visible ray",
            "X-ray"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "তড়িৎ চুম্বকীয় বর্ণালির গুরুত্বপূর্ণ বিভিন্ন অঞ্চলের তরঙ্গদৈর্ঘ্য, ফ্রিকুয়েন্সি ও বিভিন্ন ব্যবহার উল্লেখ করা হলো: (১) রেডিওওয়েভ অঞ্চল: $10\\text{ km} - 1\\text{ mm}$, $3\\text{ kHz} - 3 \\times 10^{11}\\text{ Hz}$ (রেডিও-টিভির সিগন্যাল ও MRI যন্ত্রে ব্যবহৃত হয়)। (২) মাইক্রোওয়েভ অঞ্চল: $1\\text{ mm} - 1\\text{ m}$, $3 \\times 10^{8}\\text{ Hz} - 3 \\times 10^{11}\\text{ Hz}$ (Wi-Fi, মোবাইল ফোন সিগন্যাল ও মাইক্রো ওভেনে ব্যবহৃত হয়)। (৩) অবলোহিত (IR) অঞ্চল: $1\\text{ mm} - 780\\text{ nm}$, $3 \\times 10^{11}\\text{ Hz} - 385 \\times 10^{12}\\text{ Hz}$ (রিমোট কন্ট্রোল, অপটিক্যাল ফাইবার মাধ্যমে যোগাযোগ ও ফিজিওথেরাপি-তে ব্যবহৃত হয়)। (৪) দৃশ্যমান অঞ্চল: $780\\text{ nm} - 380\\text{ nm}$, $385 \\times 10^{12}\\text{ Hz} - 790 \\times 10^{12}\\text{ Hz}$ (সালোকসংশ্লেষণ ও বিশ্লেষণী রসায়নে পদার্থের পরিমাণ নির্ণয়ে ব্যবহৃত)। (৫) অতিবেগুনি (UV): $380\\text{ nm} - 10\\text{ nm}$, $790 \\times 10^{12}\\text{ Hz} - 3 \\times 10^{16}\\text{ Hz}$ (জাল টাকা ও জাল পাসপোর্ট শনাক্তকরণে ব্যবহৃত হয়)। (৬) X-ray অঞ্চল: $10\\text{ nm} - 0.01\\text{ nm}$, $3 \\times 10^{16}\\text{ Hz} - 3 \\times 10^{19}\\text{ Hz}$ (চিকিৎসাবিজ্ঞানে দেহের অভ্যন্তরের প্রতিচ্ছবি তোলার কাজে ব্যবহৃত হয়)। (৭) গামা ($\\gamma$) Ray অঞ্চল: Less than $0.01\\text{ nm}$, $> 3 \\times 10^{19}\\text{ Hz}$ (ক্যান্সার রোগের চিকিৎসা ও খাদ্যশস্যে অণুজীব ধ্বংস করতে ব্যবহৃত হয়)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q18",
          "sourceTag": "DU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "কোনটির ফোটনের শক্তি সবচেয়ে কম?",
          "options": [
            "অবলােহিত",
            "মাইক্রোওয়েভ",
            "রেডিও ওয়েভ",
            "অতিবেগুনী"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "আমরা জানি, $E \\propto \\frac{1}{\\lambda}$। যেহেতু এখানে রেডিও ওয়েভের তরঙ্গ দৈর্ঘ্য সবচেয়ে বেশি, তাই এর শক্তি সবচেয়ে কম।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q19",
          "sourceTag": "RU C 20-21 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "$6.63\\text{ eV}$ ফোটনের কম্পাঙ্ক হলো-",
          "options": [
            "$1.6\\times 10^{15}\\text{ s}^{-1}$",
            "$6.63\\times 10^{34}\\text{ s}^{-1}$",
            "$4.14\\times 10^{15}\\text{ s}^{-1}$",
            "$4.14\\times 10^{34}\\text{ s}^{-1}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "$E=hv \\Rightarrow v=\\frac{6.63\\times 1.6\\times 10^{-19}}{6.63\\times 10^{-34}}=1.6\\times 10^{15}\\text{ s}^{-1}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q20",
          "sourceTag": "DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "নিচের কোন তড়িৎ-চুম্বকীয় বিকিরণের কম্পাঙ্ক সবচেয়ে কম?",
          "options": [
            "গামা",
            "অবলোহিত",
            "অতিবেগুনি",
            "এক্স-রে"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "আমরা জানি, কম্পাঙ্ক তরঙ্গ দৈর্ঘ্যের ব্যস্তানুপাতিক। গামা, অতিবেগুনি এবং এক্সরে রশ্মির তরঙ্গ দৈর্ঘ্যের পরিসরের তুলনায় অবলোহিত রশ্মির তরঙ্গদৈর্ঘ্য বেশি। তাই এর কম্পাঙ্ক কম।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q21",
          "sourceTag": "DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "তড়িৎ চুম্বকীয় তরঙ্গ তত্ত্ব আবিষ্কারক?",
          "options": [
            "রাদারফোর্ড",
            "নিউটন",
            "আইনস্টাইন",
            "ম্যাক্সওয়েল"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "তরঙ্গ তত্ত্বের বিভিন্ন অসঙ্গতি লক্ষ করে পরবর্তীকালে ম্যাক্সওয়েল 1860 খ্রিস্টাব্দে তড়িৎ চুম্বকীয় তত্ত্বের প্রবর্তন করেন। তড়িৎ চুম্বকীয় তরঙ্গ আলোচনা করার পূর্বে আমাদের আলোর তরঙ্গ তত্ত্ব সম্পর্কে জানা প্রয়োজন।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q22",
          "sourceTag": "JU A 21-22 SET M",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "নিচের কোনটিকে পোলারাইজ করা যায় না ?",
          "options": [
            "এক্সরে",
            "রেডিও তরঙ্গ",
            "অবহেলিত",
            "বায়ুতে শব্দ তরঙ্গ"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "শব্দ তরঙ্গের সমাবর্তন (Polarization) সম্ভব নয়। অপশন গ)-তে মুদ্রণত্রুটি রয়েছে: অবহেলিত-এর স্থলে অবলোহিত (Infrared) হবে। মূল উত্তর ঘ) বায়ুতে শব্দ তরঙ্গ সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q23",
          "sourceTag": "DU A 15-16, SUST A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "নিম্নের বিকিরণগুলোর মধ্যে কোনটির তরঙ্গদৈর্ঘ্য সবচেয়ে কম ?",
          "options": [
            "X-ray",
            "UV",
            "Gamma ray",
            "infra-red"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "গামা রশ্মির তরঙ্গদৈর্ঘ্য সবচেয়ে কম। গামা রশ্মি হল সবচেয়ে শক্তিশালী তড়িৎচৌম্বক বিকিরণ। এর তরঙ্গদৈর্ঘ্য $10^{-11}$ মিটারের চেয়েও কম হতে পারে। অন্যান্য বিকিরণগুলির তরঙ্গদৈর্ঘ্য নিম্নরূপ: X-ray: $10^{-11}$ থেকে $10^{-8}$ মিটার, UV: $10^{-8}$ থেকে $400$ ন্যানোমিটার, দৃশ্যমান আলো: $400$ থেকে $700$ ন্যানোমিটার, IR: $700$ ন্যানোমিটার থেকে $1$ মিটার। ব্যাখ্যায় মুদ্রণত্রুটি রয়েছে! অবলোহিত (IR) রশ্মির তরঙ্গদৈর্ঘ্যের পাল্লা প্রায় $700\\text{ nm}$ থেকে $1\\text{ mm}$ (বা $10^{-3}\\text{ m}$); 1 মিটার নয়। মূল উত্তর গ) Gamma Ray সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q24",
          "sourceTag": "BUTEX 13-14, DU A 14-15, RU H 11-12",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "আলোক তরঙ্গ তত্ত্বের সাহায্যে কোনটি ব্যাখা করা যায় না?",
          "options": [
            "প্রতিফলন",
            "প্রতিসরণ",
            "ফটোতড়িৎ নিঃসরণ",
            "অপবর্তন"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "আলোক তরঙ্গ তত্ত্বের সাহায্যে ফটোতড়িৎ নিঃসরণ ব্যাখা করা যায় না।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q25",
          "sourceTag": "RU H 15-16",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "বায়ুর সাপেক্ষে কাঁচের প্রতিসরাংক 1.5 । বায়ুতে এক আলোকবর্ষ $9.4 \\times 10^{12}\\text{ km}$ হলে কাঁচে এক আলোকবর্ষের মান কত?",
          "options": [
            "$14.1 \\times 10^{12}\\text{ km}$",
            "$4.7 \\times 10^{12}\\text{ km}$",
            "$9.4 \\times 10^{12}\\text{ km}$",
            "$6.27 \\times 10^{12}\\text{ km}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "${}a\\mu{g} = \\frac{C_{a}}{C_{g}} \\Rightarrow 1.5 = \\frac{9.4 \\times 10^{12}}{C_{g}} \\Rightarrow C_{g} = 6.27 \\times 10^{12}\\text{ km}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q26",
          "sourceTag": "RU H 13-14",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "আলোক বর্ষ কিসের একক?",
          "options": [
            "সময়ের",
            "দৈর্ঘ্যের",
            "কম্পাংকের",
            "শক্তির"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "আলোক বর্ষ দৈর্ঘ্যের একক। 1 light year $=5.879 \\times 10^{12}$ miles। আলোক বর্ষ (ly) একটি দৈর্ঘ্য পরিমাপের একক, যা দিয়ে জ্যোতির্বিদ্যা সম্পর্কিত দূরত্ব মাপা হয়। এক আলোক বর্ষ সমান ৯৪৬ হাজার কোটি কিলোমিটার। ইন্টারন্যাশনাল অ্যাস্ট্রোনমিক্যাল ইউনিয়নের সংজ্ঞা অনুসারে এক আলোক বর্ষ হল এক জুলীয় বছরে (৩৬৫.২৫ দিন) শূন্য মাধ্যমে আলো যত দূরত্ব অতিক্রম করে সেই দূরত্ব।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q27",
          "sourceTag": "RU H 12-13",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "লেজার রশ্মির বৈশিষ্ট্য-",
          "options": [
            "Monochromatic",
            "Coherent",
            "Very intense",
            "All of these"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "লেজারের বৈশিষ্ট্যঃ তীব্রতা অনেক বেশি, সরল পথে গমন করে, পানি দ্বারা শোষিত হয় না, একবর্ণী হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q28",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "B ও H এর অভিমুখ -",
          "options": [
            "বিপরীত দিকে",
            "পরস্পর লম্ব",
            "একই দিকে",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "চৌম্বক আবেশ $\\vec{B}$ ও চৌম্বক ক্ষেত্রের প্রাবল্য $\\vec{H}$-এর সম্পর্ক $\\vec{B}=\\mu\\vec{H}$, যেখানে $\\mu$ মাধ্যমের ভেদ্যতা (সমস্ত্রিয় মাধ্যমে স্কেলার)। তাই $\\vec{B}$ ও $\\vec{H}$ একই দিকে ক্রিয়া করে। (তড়িৎচুম্বকীয় তরঙ্গে পরস্পর লম্ব থাকে $\\vec{E}$ ও $\\vec{B}$, $\\vec{B}$ ও $\\vec{H}$ নয়।)",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q29",
          "sourceTag": "JU A 11-12 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "তড়িৎ-চুম্বকীয় তরঙ্গসমূহ সর্বনিম্ন থেকে সর্ববৃহৎ তরঙ্গদৈর্ঘ্যের হিসাবে সাজানো হলে তা হবে নিম্নরূপ-",
          "options": [
            "Radio Wave, Micro Wave, X-ray, Visible light, Infrared radiation, Gamma ray",
            "Radio Wave, Micro Wave, Infrared radiation, Visible light, X-ray, Gamma ray",
            "Gamma ray, X-ray, Ultraviolet, Visible light, Infrared radiation, Micro Wave, Radio Wave",
            "Visible light, Radio Wave, Gamma ray, Micro Wave, X-ray, Infrared radiation"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "তড়িৎচুম্বকীয় বর্ণালিতে তরঙ্গদৈর্ঘ্য বাড়ার ক্রম (আনুমানিক পাল্লা): গামা রশ্মি ($< 10^{-11},\\text{m}$) < এক্স-রে ($10^{-11}$–$10^{-8},\\text{m}$) < অতিবেগুনি ($10^{-8}$–$4 \\times 10^{-7},\\text{m}$) < দৃশ্যমান আলো ($4 \\times 10^{-7}$–$7 \\times 10^{-7},\\text{m}$) < অবলোহিত ($7 \\times 10^{-7}$–$10^{-3},\\text{m}$) < মাইক্রোওয়েভ ($10^{-3}$–$10^{-1},\\text{m}$) < বেতার তরঙ্গ ($> 10^{-1},\\text{m}$)। সঠিক উত্তর: (গ) Gamma ray, X-ray, Ultraviolet, Visible light, Infrared radiation, Micro Wave, Radio Wave।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q30",
          "sourceTag": "DU A 07-08",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "নিচের কোন তরঙ্গদৈর্ঘ্যের তড়িৎ চৌম্বকীয় বিকিরন দৃশ্যমান ?",
          "options": [
            "50 nm",
            "500 nm",
            "1000 nm",
            "5000 nm"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "সঠিক উত্তর: 500 nm।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q31",
          "sourceTag": "DU A 04-05",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        },
        {
          "typeId": 20702,
          "prompt": "আলোক তরঙ্গের নিম্নোক্ত উপাদান আছে —",
          "options": [
            "শুধু বিদ্যুৎ ক্ষেত্রে",
            "শুধু চুম্বক ক্ষেত্রে",
            "সমান্তরাল বিদ্যুৎ ও চুম্বক ক্ষেত্র",
            "পরস্পর লম্ব বিদ্যুৎ ও চুম্বক ক্ষেত্র"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী",
            "whyThisValue": "আলোক তরঙ্গ হল একটি তড়িৎচুম্বকীয় তরঙ্গ। তড়িৎচুম্বকীয় তরঙ্গের বৈশিষ্ট্য হল এতে বিদ্যুৎ ও চুম্বক ক্ষেত্র পরস্পর লম্বভাবে বিদ্যমান থাকে। আলোক তরঙ্গের বিদ্যুৎ ক্ষেত্র এবং চুম্বক ক্ষেত্র সময়ের সাথে পরিবর্তিত হয়। বিদ্যুৎ ক্ষেত্র পরিবর্তিত হলে চুম্বক ক্ষেত্র তৈরি হয় এবং চুম্বক ক্ষেত্র পরিবর্তিত হলে বিদ্যুৎ ক্ষেত্র তৈরি হয়। এইভাবে, বিদ্যুৎ ক্ষেত্র এবং চুম্বক ক্ষেত্র পরস্পরকে উৎপন্ন করে। আলোক তরঙ্গের বিদ্যুৎ ক্ষেত্র এবং চুম্বক ক্ষেত্র পরস্পর লম্ব হওয়ার কারণে, আলোক তরঙ্গের দিকনির্দেশ নির্ধারণ করা যায়। বিদ্যুৎ ক্ষেত্র এবং চুম্বক ক্ষেত্র উভয়ই তরঙ্গের গতির দিকের সাথে লম্বভাবে বিদ্যমান থাকে। সুতরাং, আলোক তরঙ্গের উপাদানগুলো হল বিদ্যুৎক্ষেত্র ও চৌম্বকক্ষেত্র। সুতরাং বলা যায়, চৌম্বক ক্ষেত্র ও বিদ্যুৎ ক্ষেত্র পরস্পর লম্বভাবে অবস্থান করে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t2:q32",
          "sourceTag": "DU A 03-04",
          "formulaIndex": 0,
          "formulaLabel": "তড়িতচুম্বকীয় তরঙ্গ ও বর্নালী"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "p2-ch07-physical-optics:t3",
      "title": "হাইগেন্সের নীতি",
      "questions": [
        {
          "typeId": 20703,
          "prompt": "একটি তরঙ্গের দুইটি বিন্দুর মধ্যে দশা পার্থক্য $\\pi$, বিন্দুদ্বয়ের মধ্যে পথ পার্থক্য কত?",
          "options": [
            "$\\lambda / 4$",
            "$\\lambda / 2$",
            "$\\lambda$",
            "$2 \\lambda$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "হাইগেন্সের নীতি",
            "whyThisValue": "দশা পার্থক্য $= \\frac{2\\pi}{\\lambda} \\times$ পথ পার্থক্য $\\Rightarrow \\pi = \\frac{2\\pi}{\\lambda} \\times$ পথ পার্থক্য $\\Rightarrow$ পথ পার্থক্য $= \\frac{\\lambda}{2}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t3:q1",
          "sourceTag": "GST A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "হাইগেন্সের নীতি"
        },
        {
          "typeId": 20703,
          "prompt": "হাইগেনসের নীতির ক্ষেত্রে কোনটি সত্য নয়?",
          "options": [
            "একটি নির্দিষ্ট সময় পরে তরঙ্গমুখের অবস্থান এই নীতির সাহায্যে নির্ণয় করা যায়",
            "তরঙ্গ মুখে অবস্থিত প্রত্যেকটি কণাকে গৌণ উৎস বলে ধরা হয়",
            "অণুতরঙ্গগুলো মূল তরঙ্গের অর্ধেক বেগ নিয়ে সামনের দিকে অগ্রসর হয়",
            "এই নীতির সাহায্যে প্রতিফলন ও প্রতিসরণের সূত্র প্রতিপাদন করা যায়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "হাইগেন্সের নীতি",
            "whyThisValue": "হাইগেনসের নীতি: কোনো একটি তরঙ্গমুখের উপর অবস্থিত প্রতিটি বিন্দু কম্পন বা আন্দোলনের এক একটি উৎস হিসেবে বিবেচিত হয়। ঐ গৌণ উৎসগুলো থেকে সৃষ্ট তরঙ্গমালা মূল তরঙ্গের সমান বেগে সামনের দিকে অগ্রসর হয়। যে কোনো সময়ে ঐ সব গৌণ তরঙ্গমালাকে স্পর্শ করে একটি তল অঙ্কন করলে ঐ তলই ঐ সময়ের তরঙ্গমুখের নতুন অবস্থান নির্দেশ করে। এই নীতির সাহায্যে প্রতিফলন ও প্রতিসরণের সূত্র প্রতিপাদন করা যায়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t3:q2",
          "sourceTag": "RU C 21-22 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "হাইগেন্সের নীতি"
        },
        {
          "typeId": 20703,
          "prompt": "‘মুখ্য তরঙ্গের তরঙ্গমুখের উপর প্রত্যেক বিন্দু গৌণ তরঙ্গের উৎস'-এটি কার নীতি হিসাবে পরিচিত।",
          "options": [
            "Heisenberg",
            "Newton",
            "Fresnel",
            "Huygens"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "হাইগেন্সের নীতি",
            "whyThisValue": "‘মুখ্য তরঙ্গের তরঙ্গমুখের উপর প্রত্যেক বিন্দু গৌণ তরঙ্গের উৎস'- নীতিটি Huygens এর।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t3:q3",
          "sourceTag": "DU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "হাইগেন্সের নীতি"
        },
        {
          "typeId": 20703,
          "prompt": "সর্বপ্রথম আলোর তরঙ্গ তত্ত্ব কে প্রদান করেন?",
          "options": [
            "ফ্ল্যানেল",
            "নিউটন",
            "আইনস্টাইন",
            "হাইগেন"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "হাইগেন্সের নীতি",
            "whyThisValue": "সর্বপ্রথম আলোর তরঙ্গ তত্ত্ব হাইগেন প্রদান করেন, ১৬৭৮ সালে। আলোর তরঙ্গ তত্ত্ব দ্বারা ব্যাখ্যা করা যায়: প্রতিফলন, প্রতিসরণ, ব্যতিচার, অপবর্তন। ব্যাখ্যা করা যায় না: আলোর সরল গতি, আলোক তড়িৎ ক্রিয়া, সমবর্তন।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t3:q4",
          "sourceTag": "RU G 16-17",
          "formulaIndex": 0,
          "formulaLabel": "হাইগেন্সের নীতি"
        },
        {
          "typeId": 20703,
          "prompt": "নিচের কোন ঘটনা হাইগেনসের নীতি দ্বারা ব্যাখ্যা করা যায় না?",
          "options": [
            "প্রতিসরন",
            "ব্যতিচার",
            "প্রতিফলন",
            "সমাবর্তন"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "হাইগেন্সের নীতি",
            "whyThisValue": "প্রতিফলন (Reflection): হাইগেনসের নীতি দিয়ে প্রমাণ করা যায়। প্রতিসরণ (Refraction): হাইগেনসের নীতি দিয়ে সফলভাবে ব্যাখ্যা করা যায়। ব্যতিচার (Interference): এটি তরঙ্গের উপরিপাতন নীতির উপর ভিত্তি করে তৈরি এবং হাইগেনসের তরঙ্গ তত্ত্বের একটি বড় সাফল্য। সমাবর্তন (Polarization): এটি তরঙ্গের আড় বা অনুপ্রস্থ (Transverse) প্রকৃতির প্রমাণ দেয়। হাইগেনস আলোকে অনুদৈর্ঘ্য তরঙ্গ হিসেবে বিবেচনা করেছিলেন, তাই তাঁর আদি নীতি দিয়ে সমাবর্তন ব্যাখ্যা করা সম্ভব ছিল না।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t3:q5",
          "sourceTag": "DU A 00-01",
          "formulaIndex": 0,
          "formulaLabel": "হাইগেন্সের নীতি"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "p2-ch07-physical-optics:t4",
      "title": "ব্যাতিচার ও সমবর্তন",
      "questions": [
        {
          "typeId": 20704,
          "prompt": "হাইগেনের তরঙ্গ তত্ত্বের সাহায্যে আলোর কোন ধর্মটি ব্যাখ্যা করা যায় না?",
          "options": [
            "প্রতিসরণ",
            "ব্যতিচার",
            "অপবর্তন",
            "সমবর্তন"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "হাইগেনের তরঙ্গ তত্ত্বের সাহায্যে আলোর সমবর্তন ধর্মটি ব্যাখ্যা করা যায় না। হাইগেনের তত্ত্ব আলোর প্রতিফলন, প্রতিসরণ, অপবর্তন ও ব্যতিচার ব্যাখ্যা করতে পারলেও সমবর্তন ব্যাখ্যা করতে পারে না কারণ এই তত্ত্বে আলোকে অনুদৈর্ঘ্য তরঙ্গ হিসেবে ধরা হয়েছিল, কিন্তু সমবর্তন শুধুমাত্র অনুপ্রস্থ তরঙ্গের ক্ষেত্রে প্রযোজ্য।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q1",
          "sourceTag": "GST A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "ধ্বংসাত্মক ব্যতিচারের শর্ত হলো পথ পার্থক্য সমান-",
          "options": [
            "$n\\lambda$ ; $n = 0, \\pm 1, \\pm 2$",
            "$n(\\lambda + 1)$ ; $n = 0, \\pm 1, \\pm 2, \\dots$",
            "$\\frac{(n + 1)\\lambda}{2}$ ; $n = 0, \\pm 1, \\pm 2, \\dots$",
            "$\\frac{(2n + 1)\\lambda}{2}$ ; $n = 0, \\pm 1, \\pm 2, \\dots$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "ধ্বংসাত্মক ব্যতিচারের জন্য দুই তরঙ্গের দশা পার্থক্য বিজোড় সংখ্যক $\\pi$ হতে হয়। তাই পথ পার্থক্য, $\\Delta x = \\frac{(2n+1)\\lambda}{2}, \\quad n=0,\\pm 1,\\pm 2,\\dots$। অতএব সঠিক উত্তর: (D) $\\frac{(2n+1)\\lambda}{2}$ ; $n=0,\\pm 1,\\pm 2,\\dots$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q2",
          "sourceTag": "BUP 25-26 (FST)",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "গঠনমূলক ব্যতিচারের জন্য পথ পার্থক্য হবে-",
          "options": [
            "$\\frac{n \\lambda}{2}$",
            "$n \\lambda$",
            "$(2 n+1) \\lambda / 2$",
            "$(n+1) \\lambda / 2$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "গঠনমূলক ব্যতিচারের জন্য পথ পার্থক্য: $n \\lambda$। ধ্বংসাত্মকমূলক ব্যতিচারের জন্য পথ পার্থক্য: $(2 n+1) \\frac{\\lambda}{2}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q3",
          "sourceTag": "DAT 1-2, FET 23-24",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "সূর্য থেকে আগত আলোর তরঙ্গমুখ",
          "options": [
            "বৃত্তাকার",
            "গোলকীয়",
            "সমতল",
            "সরলরেখা"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "সূর্য থেকে আগত আলো যেহেতু অনেক দূর থেকে আসে, তাই পৃথিবীর পৃষ্ঠে পৌঁছানোর সময় এর তরঙ্গমুখ প্রায় সমতল বলে মনে হয়। আলোর উৎস থেকে দূরত্ব বাড়ার সাথে সাথে তরঙ্গমুখের বক্রতা হ্রাস পায় এবং একটি নির্দিষ্ট দূরত্বে এটি প্রায় সমতল বলে প্রতীয়মান হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q4",
          "sourceTag": "RU C 25-26 (Shift-2)",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "বিনাশক ব্যতিচার (অন্ধকার ডোরা) ঘটার জন্য পথ পার্থক্য কত হবে?",
          "options": [
            "$\\lambda(n+1)/2$",
            "$(n+1)\\lambda$",
            "$\\lambda(2n-1)/2$",
            "$\\lambda(2n+1)/2$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "প্রদত্ত শর্ত: ধ্বংসাত্মক ব্যতিচারের জন্য পথ পার্থক্য নির্ণয় করতে হবে। সূত্র: $\\Delta = \\frac{(2n+1)\\lambda}{2}, \\quad n=0,1,2,\\dots$। সমাধান: $\\Delta=\\frac{(2n+1)\\lambda}{2} =\\frac{(2n-1+2)\\lambda}{2}$। প্রশ্নের বিকল্পে $n$-এর সূচক শুরু ধরা হলে একই শর্ত লেখা যায়— $\\Delta=\\frac{(2n-1)\\lambda}{2}, \\quad n=1,2,3,\\dots$। অতএব সঠিক উত্তর: (গ) $\\frac{\\lambda(2n-1)}{2}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q5",
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "একটি তরঙ্গের দুটি বিন্দুর মধ্যে দশা পার্থক্য $\\frac{3\\pi}{2}$ হলে বিন্দুদ্বয়ের মধ্যে পথ পার্থক্য কত?",
          "options": [
            "$\\frac{\\lambda}{2}$",
            "$\\frac{3\\lambda}{4}$",
            "$\\frac{\\lambda}{6}$",
            "$\\frac{\\lambda}{8}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "প্রদত্ত মানসমূহ: দশা পার্থক্য, $\\Delta\\phi = \\frac{3\\pi}{2}$, পথ পার্থক্য, $\\Delta x = ?$। সূত্র: আমরা জানি, দশা পার্থক্য ও পথ পার্থক্যের মধ্যে সম্পর্ক হলো: $\\Delta\\phi = \\frac{2\\pi}{\\lambda} \\times \\Delta x$। সমাধান: $\\Delta x = \\frac{\\Delta\\phi \\times \\lambda}{2\\pi} = \\frac{\\frac{3\\pi}{2} \\times \\lambda}{2\\pi} = \\frac{3\\pi\\lambda}{4\\pi} = \\frac{3\\lambda}{4}$। সুতরাং, বিন্দুদ্বয়ের মধ্যে পথ পার্থক্য হলো $\\frac{3\\lambda}{4}$। সঠিক উত্তর: (খ) $\\frac{3\\lambda}{4}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q6",
          "sourceTag": "DCC 24, VNSC 23, DB 15, BUTEX 13-14",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "গঠনমূলক ব্যতিচারের জন্য পথ পার্থক্য কী হবে?",
          "options": [
            "$\\frac{\\lambda}{2}$",
            "$n \\lambda$",
            "$(2 n+1) \\frac{\\lambda}{2}$",
            "$(2 n-1) \\frac{\\lambda}{2}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "গঠনমূলক ব্যতিচার সৃষ্টি হবে যখন, দশা পার্থক্য, $\\delta=0,2 \\pi, 4 \\pi, 6 \\pi$ ইত্যাদি $\\pi$ এর জোড়গুণিতক $=2 \\pi n$, যেখানে, $n=0,1,2,3,\\dots$। অর্থাৎ, $\\frac{2 \\pi}{\\lambda} \\times$ পথ পার্থক্য $=2 \\pi n \\Rightarrow$ পথ পার্থক্য $=n \\lambda=2 n\\left(\\frac{\\lambda}{2}\\right)$, যেখানে $n=0,2,3$ ইত্যাদি। সুতরাং, এই ক্ষেত্রে গঠনমূলক ব্যতিচারের জন্য আমরা পাই আলোকীয় পথ পার্থক্য $= n \\lambda$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q7",
          "sourceTag": "CU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "একটি তরঙ্গের দুটি বিন্দুর মধ্যে দশা পার্থক্য $\\pi / 2$ । বিন্দুদ্বয়ের পথ পার্থক্য কত?",
          "options": [
            "$\\lambda / 2$",
            "$\\frac{\\lambda}{4}$",
            "$3 \\lambda / 4$",
            "$\\lambda$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "পথ পার্থক্য, $x = \\frac{\\lambda}{2\\pi} \\times$ দশা পার্থক্য $=\\frac{\\lambda}{2\\pi} \\times \\frac{\\pi}{2} = \\frac{\\lambda}{4}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q8",
          "sourceTag": "GST A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "হীরকের পৃষ্ঠতলে একটি আলোক রশ্মি $60^\\circ$ কোণে আপতিত হয়ে $12^\\circ$ কোণে প্রতিসৃত হল। হীরকের সমাবর্তন কোণ কত ডিগ্রি?",
          "options": [
            "76.5",
            "67.9",
            "56",
            "47"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "$\\mu = \\frac{\\sin\\theta_1}{\\sin\\theta_2}$, আপতিত কোণ $\\theta_1 = 60^\\circ$, প্রতিসৃত কোণ $\\theta_2 = 12^\\circ$। সুতরাং, $\\tan\\theta = \\mu \\Rightarrow \\tan\\theta = \\frac{\\sin\\theta_1}{\\sin\\theta_2} \\Rightarrow \\theta = \\tan^{-1}\\left(\\frac{\\sin 60^\\circ}{\\sin 12^\\circ}\\right) = 76.5^\\circ$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q9",
          "sourceTag": "GST A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "গঠনমূলক ব্যতিচারের ক্ষেত্রে দশা পার্থক্য কত?",
          "options": [
            "$n \\phi$",
            "$(2 n+1) \\pi$",
            "$n \\pi$",
            "$2 n \\pi$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "গঠনমূলক ব্যতিচারের জন্য পথ পার্থক্য $=n \\lambda$, গঠনমূলক ব্যতিচারের জন্য দশা পার্থক্য $=2 n \\pi$, ধ্বংসাত্মক ব্যতিচারের জন্য পথ পার্থক্য $=(2 n+1) \\frac{\\lambda}{2}$, ধ্বংসাত্মক ব্যতিচারের জন্য দশা পার্থক্য $=(2 n+1) \\pi$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q10",
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "ব্যতিচার এক ধরনের-",
          "options": [
            "প্রতিসরণ",
            "সমাবর্তন",
            "অপবর্তন",
            "উপরিপাতন"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "ব্যতিচার: দুটি সুসঙ্গত উৎস থেকে নিঃসৃত দুটি আলোক তরঙ্গের উপরিপাতনের ফলে কোনো বিন্দুর আলোক তীব্রতা বৃদ্ধি পায় আবার কোনো বিন্দুর তীব্রতা হ্রাস পায়। আলোর এই তীব্রতার পর্যায় ক্রমিক হ্রাস বৃদ্ধিকে ব্যতিচার বলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q11",
          "sourceTag": "JU A 24-25 [Set : 6",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "দুইটি সুসংগত আলোক উৎসের প্রাবল্যের অনুপাত 9:4। ব্যতিচার পরীক্ষায় এদের ব্যবহার করলে চরম ও অবম বিন্দুর প্রাবল্যের অনুপাত কত হবে?",
          "options": [
            "3:2",
            "$2:\\sqrt{3}$",
            "25:1",
            "$\\sqrt{5}:\\sqrt{1}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "ধরি, $I_1 = 9k$, $I_2 = 4k$। $I_{\\max} = (\\sqrt{I_1} + \\sqrt{I_2})^2 = (\\sqrt{9k} + \\sqrt{4k})^2 = 25k$ এবং $I_{\\min} = (\\sqrt{I_1} - \\sqrt{I_2})^2 = (\\sqrt{9k} - \\sqrt{4k})^2 = k$। $\\therefore \\frac{I_{\\max}}{I_{\\min}} = \\frac{25k}{k} = \\frac{25}{1} = 25 : 1$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q12",
          "sourceTag": "JU A 24-25 [Set : 6",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "দশা পার্থক্য $\\delta$ এবং পথ পার্থক্য $x$ এর মধ্যে সম্পর্ক কোনটি?",
          "options": [
            "$\\delta = \\frac{\\lambda}{2 \\pi} \\times x$",
            "$\\delta = \\frac{\\pi}{\\lambda} \\times x$",
            "$\\delta = \\frac{2 \\pi}{\\lambda} \\times x$",
            "$\\delta = \\frac{\\lambda}{\\pi} \\times x$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "অর্থাৎ, দশা পার্থক্য $=\\frac{2 \\pi}{\\lambda} \\times$ পথ পার্থক্য। (i) কণা দুটির পথ পার্থক্য $0, \\lambda, 2 \\lambda, \\dots$ ইত্যাদি হলে দশা পার্থক্য হবে $0, 2\\pi, 4\\pi, \\dots$ ইত্যাদি। এক্ষেত্রে কণা দুটি সমদশাসম্পন্ন। (ii) কণা দুটির পথ পার্থক্য $\\frac{\\lambda}{2}, \\frac{3 \\lambda}{2}, \\frac{5 \\lambda}{2}, \\dots$ ইত্যাদি হলে দশা পার্থক্য হবে $\\pi, 3\\pi, 5\\pi, \\dots$ ইত্যাদি। এক্ষেত্রে কণা দুটি বিপরীত দশায় থাকে। ব্যাখা: দশা পার্থক্য $\\delta=(2\\pi/\\lambda)\\times x$। Note: পথ পার্থক্য $x=(\\lambda/2\\pi)\\times \\delta$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q13",
          "sourceTag": "CU-A 19-20 Set-1",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "ব্যতিচারের ক্ষেত্রে উজ্জ্বল বা গঠনমূলক ঝালরের শর্ত কোনটি?",
          "options": [
            "$a \\sin \\theta=(2 n+1) \\frac{\\lambda}{2}$",
            "$a \\sin \\theta=n \\lambda$",
            "$a \\sin \\theta=n \\frac{\\lambda}{2}$",
            "$a \\sin \\theta=(2 n+1) \\lambda$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "ব্যতিচারের ক্ষেত্রে: উজ্জ্বল ডোরার শর্ত $\\Rightarrow DX = n\\pi$। উজ্জ্বল ডোরার জন্য আলোকরশ্মির পথ-পার্থক্য $\\pi$ এর পূর্ণ গুনিতক হয়। $a\\sin\\theta = n\\pi$, $a =$ চিরদ্বয়ের মধ্যবর্তী দূরত্ব, $\\theta =$ চিরদ্বয়ের মধ্যবিন্দু ও ডোরার মধ্যাবিন্দুর সংযোজক রেখা এবং চিরদ্বয়ের মধ্যবিন্দুর সংযোজক রেখার মধ্যবর্তী কোন, $\\pi =$ তরঙ্গদের্ঘ্য। ব্যতিচার (Interference): দুটি সুসঙ্গত উৎস হতে নিঃসৃত দুটি আলোক তরঙ্গের উপরিপাতনের ফলে কোনো বিন্দুর আলোক তীব্রতা বৃদ্ধি পায় আবার কোনো বিন্দুর আলোক তীব্রতা হ্রাস পায়। এর ফলে কোনো তলে পর্যায়ক্রমে আলোক উজ্জ্বলতা বা অন্ধকার অবস্থার সৃষ্টি হয়। আলোর এই ঘটনাকে ব্যতিচার (Interference) বলে। ব্যাখ্যায় মুদ্রণত্রুটি রয়েছে: DX = n\\pi, a\\sin\\theta = n\\pi এবং \\pi = তরঙ্গদৈর্ঘ্য-এর স্থলে $\\pi$-এর পরিবর্তে $\\lambda$ হবে (অর্থাৎ $a\\sin\\theta = n\\lambda$, যেখানে $\\lambda$ = তরঙ্গদৈর্ঘ্য)। মূল উত্তর খ সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q14",
          "sourceTag": "DU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "নিচের কোন আলোকীয় ঘটনা মাধ্যমের পরিবর্তনের কারণে প্রভাবিত হয় না?",
          "options": [
            "প্রতিসরন",
            "ব্যাতিচার",
            "সমবর্তন",
            "অপবর্তন"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "যে প্রক্রিয়ায় বিভিন্ন তলে কম্পমান আলোক তরঙ্গকে একটি নির্দিষ্ট তল বরাবর কম্পনক্ষম করা যায় তাকে আলোকের সমবর্তন বা পোলারায়ন বলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q15",
          "sourceTag": "RB 15, JU A 23-24 SET-M, প্রামাণিক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "দুইটি আলোক রশ্মির উপরিপাতনের ফলে উজ্জ্বল ও অন্ধকার অবস্থা সৃষ্টির ঘটনাকে বলে",
          "options": [
            "ব্যতিচার",
            "প্রতিসরণ",
            "বর্ণালি",
            "প্রতিফলন"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "দুটি আলোক রশ্মির উপরিপাতনের ফলে কোথাও আলোর তীব্রতা বৃদ্ধি পায় আবার কোথাও আলোক তীব্রতা হ্রাস পায়। আলোর তীব্রতার এই পর্যায়ক্রমিক হ্রাস বৃদ্ধিকে আলোর ব্যাতিচার বলে। আলোর ব্যতিচারে ফলে উজ্জল ও অন্ধকার ডোরার সৃষ্টি হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q16",
          "sourceTag": "JU A 23-24 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "কোন স্থানে দুই বা ততোধিক আলোক তরঙ্গের উপরিপাতনের ফলে আলোর তীব্রতা পরিবর্তনের ঘটনাকে আলোর _____ বলা হয়।",
          "options": [
            "ব্যতিচার",
            "প্রতিসরণ",
            "হাইগেনসের নীতি",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "কোন স্থানে দুই বা ততোধিক আলোক তরঙ্গের উপরিপাতনের ফলে আলোর তীব্রতা পরিবর্তনের ঘটনাকে আলোর ব্যতিচার বলা হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q17",
          "sourceTag": "JU A 21-22 SET F",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "কোন তরঙ্গের কম্পনের উপর যদি এমন শর্ত আরোপ করা হয় যে কম্পন কেবল একটি নির্দিষ্ট দিকে বা তলে সীমাবদ্ধ থাকে তবে সেই প্রক্রিয়াকে কি বলে?",
          "options": [
            "সমাবর্তন",
            "অপবর্তন",
            "প্রতিসরণ",
            "প্রতিফলন"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "যে প্রক্রিয়ায় বিভিন্ন তলে কম্পমান আলোক তরঙ্গকে একটি নির্দিষ্ট তল বরাবর কম্পনক্ষম করা যায় তাকে আলোকের সমবর্তন বা পোলারায়ন বলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q18",
          "sourceTag": "JU A 21-22 SET M",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "গঠনমূলক ব্যতিচারের শর্ত কোনটি?",
          "options": [
            "$x = \\frac{2 n}{3 \\lambda}$",
            "$X = (2 n) \\frac{\\lambda}{2}$",
            "$X = (2 n + 1) \\frac{\\lambda}{2}$",
            "$x = \\frac{n}{2 \\lambda}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "গঠনমূলক ব্যতিচার এর শর্ত হলো পথপার্থক্য $\\frac{\\lambda}{2}$ এর জোড় গুণিতক হবে। $x = 2n \\frac{\\lambda}{2}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q19",
          "sourceTag": "RU C 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "পরস্পর থেকে $s$ দুরত্বে অবস্থিত দুইটি সমান্তরাল চিড়কে একবর্ণী আলো দ্বারা আলোকিত করে চিড় থেকে $D$ দুরত্বে অবস্থিত পর্দায় ব্যাতিচার পট্টি পাওয়া গেল । ধরা যাক ডোরার প্রস্থ $X$, যদি $s$ এবং $D$ উভয়কে দ্বিগুণ করা হয় তবে ডোরার প্রস্থের মান কি হবে ?",
          "options": [
            "$X/2$",
            "$X$",
            "$2X$",
            "$4X$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "$x=\\frac{D\\lambda}{2S}=\\frac{2D\\lambda}{2\\times 2s}=\\frac{D\\lambda}{2s}=x$",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q20",
          "sourceTag": "DU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "কোন তরঙ্গের সমাবর্তন হয় না?",
          "options": [
            "এক্স-রশ্মি",
            "শব্দ তরঙ্গ",
            "রেডিও তরঙ্গ",
            "সাধারন আলো"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "সমবর্তন হল একটি তরঙ্গের একটি বৈশিষ্ট্য যা এর স্পন্দনের জ্যামিতিক দিক বিন্যাস নির্দিষ্ট করে। সমবর্তন তখন ঘটে যখন একটি তরঙ্গের স্পন্দন একটি নির্দিষ্ট দিকের সাথে লম্ব থাকে। শব্দ তরঙ্গ হল অনুদৈর্ঘ্য তরঙ্গ, যার মানে হল যে তরঙ্গের কণাগুলির কম্পন তরঙ্গের গতির দিকের সাথে সমান্তরাল। এই কারণে, শব্দ তরঙ্গের সমবর্তন হয় না। অন্যদিকে, সাধারণ আলো, এক্স-রশ্মি এবং রেডিও-তরঙ্গগুলি আড় তরঙ্গ, যার মানে হল যে তরঙ্গের কণাগুলির কম্পন তরঙ্গের গতির দিকের সাথে লম্ব থাকে। এই কারণে, এই তরঙ্গগুলি সমবর্তিত হতে পারে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q21",
          "sourceTag": "RU C 13-14",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "নিম্নের কোন ঘটনাটি অনুপ্রস্থ তরঙ্গের বেলায় ঘটে কিন্তু অনুদৈর্ঘ্য তরঙ্গের বেলায় ঘটে না?",
          "options": [
            "সমবর্তন",
            "প্রতিফলন",
            "প্রতিসরণ",
            "উপরিপাতন"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "অনুদৈর্ঘ্য তরঙ্গে, স্পন্দনের দিক তরঙ্গের গতির দিকে সমান্তরাল, তাই সমবর্তন ঘটতে পারে না। অন্য তিনটি ঘটনা, প্রতিফলন, প্রতিসরণ এবং উপরিপতন, অনুপ্রস্থ এবং অনুদৈর্ঘ্য উভয় তরঙ্গের ক্ষেত্রেই ঘটে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q22",
          "sourceTag": "DU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "দুটি বাতি পাশাপাশি রাখলে ব্যতিচার ঘটে না কারন-",
          "options": [
            "আলোর তরঙ্গ দৈর্ঘ্য পার্থক্য নেই",
            "আলোর দশা পার্থক্য নেই",
            "দুটি বাতিই সুসংগত বলে",
            "কোনটাই না"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "সাধারণভাবে দুটি সদৃশ দীপ হতে আগত তরঙ্গমালা, এমন কি একই দীপশিখার দুটি অংশ হতে আগত তরঙ্গমালাও স্থায়ী ব্যতিচার নকশা তৈরি করতে সক্ষম নয়। কারণ, শিখার কোনো বিন্দুতে কম্পন-দশা অনবরত পরিবর্তিত হয়। কেননা শিখার উৎস কণাগুলো সব সময় পারস্পরিক সংঘর্ষে লিপ্ত থাকে। ফলে, ঐ কম্পন হতে সৃষ্ট তরঙ্গের দশারও অসংখ্যবার আকস্মিক পরিবর্তন হয়। একটি শিখার সকল প্রকার সম্ভাব্য দশা সম্পন্ন অসংখ্য বিন্দু থাকে এবং ঐ বিন্দুগুলো হতে নির্গত তরঙ্গসমূহ স্বাভাবিক কারণেই পারস্পরিক দশা সম্পর্ক বজায় রাখতে পারে না। সুতরাং দুটি সদৃশ দীপ অথবা একই দীপের দুটি বিভিন্ন অংশকে কোনোমতেই সুসঙ্গত উৎস বলা যায় না। এই তরঙ্গগুলোর দশা-সম্পর্কের নিরন্তর পরিবর্তনের ফলে চরম এবং অবম বিন্দুগুলোর অবস্থানের অতি দ্রুত পরিবর্তন ঘটে। ফলে, আমরা পর্দাকে সাধারণভাবে আলোকিত হতে দেখি; কোনো ব্যতিচার নকশা দেখতে পাই না। ধারণাগত অস্পষ্টতা! দুটি স্বতন্ত্র বাতির মধ্যে দশা পার্থক্য ‘নেই’—এটি সঠিক কারণ নয়; বরং তাদের মধ্যে ধ্রুব (স্থির) দশা পার্থক্য থাকে না (অর্থাৎ উৎস দুটি অসংগত / incoherent)। ফলে ব্যতিচার নকশা স্থায়ী হয় না এবং আমরা কেবল সমানভাবে আলোকিত পর্দা দেখি। প্রদত্ত বিকল্পগুলোর মধ্যে Chorcha-এর চিহ্নিত উত্তর খ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q23",
          "sourceTag": "JU A 16-17 SET 7",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "কেলাসের অভ্যন্তরীন গঠন বিশ্লেষণের জন্য ব্যবহৃত হয়-",
          "options": [
            "প্রতিফলন",
            "প্রতিসরণ",
            "অপবর্তন",
            "সমাবর্তন"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "এক্স-রে অপবর্তন (X-ray Diffraction): কেলাসের ভেতরের পরমাণুগুলোর মধ্যবর্তী দূরত্ব খুবই কম থাকে (অ্যাংস্ট্রম এককে)। সাধারণ আলোর তরঙ্গদৈর্ঘ্য বেশি হওয়ায় তা দিয়ে এই সূক্ষ্ম গঠন দেখা সম্ভব হয় না। কিন্তু এক্স-রের তরঙ্গদৈর্ঘ্য পরমাণুগুলোর মধ্যবর্তী দূরত্বের প্রায় সমান। ব্র্যাগ-এর সূত্র: যখন এক্স-রে কেলাসের ওপর পড়ে, তখন এটি কেলাসের বিভিন্ন স্তর থেকে অপবর্তিত হয়। এই অপবর্তন প্যাটার্ন বিশ্লেষণ করেই বিজ্ঞানীরা বুঝতে পারেন পরমাণুগুলো কীভাবে সজ্জিত আছে। একে X-ray Crystallography বলা হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q24",
          "sourceTag": "RU H 10-11",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "0.4 mm ব্যবধান বিশিষ্ট দুটি চিড় হতে 1m দূরত্বে অবস্থিত পর্দার উপর ব্যতিচার সজ্জার সৃষ্টি হল। ব্যবহৃত আলোর তরঙ্গ দৈর্ঘ্য $5000\\text{ \\AA}$ হলে পরপর দুটি উজ্জ্বল পট্টির দূরত্ব কত মিটার হবে-",
          "options": [
            "$1.25 \\times 10^{-5}$",
            "$1.25 \\times 10^{-3}$",
            "$2.25 \\times 10^{-3}$",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "$\\Delta x=\\lambda \\frac{D}{a}=5000 \\times 10^{-10} \\times \\frac{1}{0.4 \\times 10^{-3}}=\\frac{5 \\times 10^{-7}}{4 \\times 10^{-4}}=1.25 \\times 10^{-3}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q25",
          "sourceTag": "JU A 10-11 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        },
        {
          "typeId": 20704,
          "prompt": "কোন বিজ্ঞানী আলোকের ব্যতিচার আবিষ্কার করেন?",
          "options": [
            "টমাস ইয়ং, ১৮০১",
            "লর্ড রাদারফোর্ড, ১৯১১",
            "আলবার্ট আইনস্টাইন, ১৯২০",
            "ম্যাক্স প্ল্যাঙ্ক, ১৯২৫"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ব্যাতিচার ও সমবর্তন",
            "whyThisValue": "টমাস ইয়ং বহুমুখী প্রতিভার অধিকারী ছিলেন। তিনি পেশায় একজন চিকিৎসক হওয়া সত্ত্বেও পদার্থবিজ্ঞানে তার অবদান অপরিসীম। তাঁর সবচেয়ে বেশি আগ্রহ ছিল আলোকবিজ্ঞানে। 1801 খ্রিস্টাব্দে তিনি আলোকের ব্যতিচার আবিষ্কার করেন।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t4:q26",
          "sourceTag": "RU G 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ব্যাতিচার ও সমবর্তন"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "p2-ch07-physical-optics:t5",
      "title": "ইয়াং এর পরীক্ষা",
      "questions": [
        {
          "typeId": 20705,
          "prompt": "ইয়ং এর দ্বি-চির পরীক্ষায় চিরগুলোর দূরত্ব অর্ধেক এবং চির ও পর্দার দূরত্ব দ্বিগুণ করা হলে ডোরা প্রস্থের কি হবে?",
          "options": [
            "দ্বিগুণ হবে",
            "অর্ধেক হবে",
            "চারগুণ হবে",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "ডোরা প্রস্থ $\\beta=\\frac{\\lambda D}{d}$। $d'=\\frac{d}{2}$, $D'=2D$ হলে $\\beta'=\\frac{\\lambda(2D)}{d/2}=4\\frac{\\lambda D}{d}=4\\beta$। অর্থাৎ ডোরা প্রস্থ চারগুণ হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q1",
          "sourceTag": "JnU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়ং এর দ্বি-চিড় পরীক্ষায় চিড় দুটির দূরত্ব অর্ধেক ও চিড় থেকে পর্দার দূরত্ব দ্বিগুণ করা হলে ডোরার প্রস্থ কত হবে?",
          "options": [
            "4 গুণ",
            "2 গুণ",
            "অর্ধেক",
            "অপরিবর্তিত থাকবে"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "ডোরা প্রস্থ $\\beta = \\frac{\\lambda D}{d}$। এখানে $d' = \\frac{d}{2}$ এবং $D' = 2D$ হলে $\\beta' = \\frac{\\lambda (2D)}{d/2} = 4\\frac{\\lambda D}{d} = 4\\beta$। অর্থাৎ ডোরার প্রস্থ 4 গুণ হবে। সঠিক উত্তর: ক) 4 গুণ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q2",
          "sourceTag": "CU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "$6000\\text{ \\AA}$ তরঙ্গদৈর্ঘের দুটি সমবর্ণ আলোক তরঙ্গের মধ্যে $1.5 \\times 10^{-7}\\text{ m}$ পথ পার্থক্য থাকলে তাদের দশা পার্থক্য কত হবে?",
          "options": [
            "$\\pi$",
            "$2\\pi$",
            "$3\\frac{\\pi}{2}$",
            "$\\frac{\\pi}{2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "তরঙ্গদৈর্ঘ্য $\\lambda = 6000,\\text{\\AA} = 6\\times 10^{-7},\\text{m}$ এবং পথ পার্থক্য $\\Delta x = 1.5\\times 10^{-7},\\text{m}$। দশা পার্থক্য $\\delta = \\frac{2\\pi}{\\lambda}\\Delta x = \\frac{2\\pi}{6\\times 10^{-7}} \\times 1.5\\times 10^{-7} = \\frac{2\\pi}{4} = \\frac{\\pi}{2}$। সঠিক উত্তর: ঘ) $\\frac{\\pi}{2}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q3",
          "sourceTag": "RU C 25-26 (Shift-1)",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়ং- এরদ্বি-চিড় পরীক্ষায় আলোর কম্পাঙ্ক $6\\times 10^{14}\\text{ Hz}$ এবং দুটি পরপর ফ্রিঞ্জের মধ্যবর্তী দুরত্ব $0.75\\text{ mm}$। যদি পর্দাটি চিড় থেকে $1.55\\text{ m}$ দূরে থাকে, তবে চিড় দুটির মধ্যবর্তী দূরত্ব কতহবে?",
          "options": [
            "3.01 mm",
            "1.03 mm",
            "4.01 mm",
            "1.04 mm"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "কম্পাঙ্ক $f = 6\\times 10^{14},\\text{Hz}$ হলে তরঙ্গদৈর্ঘ্য $\\lambda = \\frac{c}{f} = \\frac{3\\times 10^8}{6\\times 10^{14}} = 5\\times 10^{-7},\\text{m} = 500,\\text{nm}$। দেওয়া আছে, $D = 1.55,\\text{m}$ এবং $\\beta = 0.75,\\text{mm} = 0.75\\times 10^{-3},\\text{m}$। সুতরাং চিড়দ্বয়ের মধ্যবর্তী দূরত্ব $d = \\frac{\\lambda D}{\\beta} = \\frac{5\\times 10^{-7} \\times 1.55}{0.75\\times 10^{-3}} = 1.033\\times 10^{-3},\\text{m} \\approx 1.03,\\text{mm}$। সঠিক উত্তর: খ) 1.03 mm।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q4",
          "sourceTag": "KhU Unit-A 2025-26",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়ং-এর দ্বি-চিড় পরীক্ষায়, অন্যান্য অবস্থা অপরিবর্তিত রেখে উৎসের আলোর কম্পাঙ্ক যদি দ্বিগুণ করা হয়, তাহলে ডোরার প্রস্থের কী পরিবর্তন হবে? (Consider Young's double-slit experiment. What change will be found in fringe width, if the frequency of the light is doubled keeping other parameters unchanged?)",
          "options": [
            "অর্ধেক হয়ে যাবে (become half)",
            "দ্বিগুণ হয়ে যাবে (become double)",
            "এক-চতুর্থাংশ হয়ে যাবে (become one-fourth)",
            "একই থাকবে (remain the same)"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "কম্পাঙ্ক দ্বিগুণ করলে তরঙ্গদৈর্ঘ্য অর্ধেক হবে। $\\frac{\\beta_2}{\\beta_1} = \\frac{\\frac{\\lambda_2 D}{a}}{\\frac{\\lambda_1 D}{a}} = \\frac{\\frac{\\lambda_1}{2}}{\\lambda_1} = \\frac{1}{2} \\therefore \\beta_2 = \\frac{\\beta_1}{2}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q5",
          "sourceTag": "DU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়ং এর দ্বি-চিড় পরীক্ষার দুটি চিড় এর দূরত্ব ০.4 মিলিমিটার। পর্দার দূরত্ব চিড় হতে 1 মিটার। পর্দার উপরে দুই উজ্জ্বল বিন্দুর দূরত্ব ০.8 মিলিমিটার। পরীক্ষণে ব্যবহৃত আলোর তরঙ্গ নির্ণয় কর।",
          "options": [
            "$320\\text{ nm}$",
            "$340\\text{ nm}$",
            "$3.2 \\times 10^{-9}\\text{ m}$",
            "$6.4 \\times 10^{-9}\\text{ m}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "চিড়দ্বয়ের মধ্যবর্তী দূরত্ব $a = 0.4\\text{ mm} = 0.4 \\times 10^{-3}\\text{ m}$, পর্দা হতে চিড়ের দূরত্ব $D = 1\\text{ m}$, পরপর দুটি উজ্জ্বল বিন্দুর দূরত্ব (ডোরা ব্যবধান) $\\Delta x = 0.8\\text{ mm} = 0.8 \\times 10^{-3}\\text{ m}$, আলোর তরঙ্গদৈর্ঘ্য $\\lambda = ?$। আমরা জানি, $\\Delta x = \\frac{\\lambda D}{a} \\Rightarrow \\lambda = \\frac{\\Delta x \\cdot a}{D} = \\frac{(0.8 \\times 10^{-3}\\text{ m}) \\times (0.4 \\times 10^{-3}\\text{ m})}{1\\text{ m}} = 0.32 \\times 10^{-6}\\text{ m} = 320 \\times 10^{-9}\\text{ m}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q6",
          "sourceTag": "FET 21-22",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "$a$ প্রস্থের একটি চিড়কে $\\lambda$ তরঙ্গদৈর্ঘ্যের আলো দ্বারা আলোকিত করা হলো। কেন্দ্রীয় চরমের উভয় পাশে ১ম ক্রমের চরমের মধ্যে কৌণিক ব্যবধান কত?",
          "options": [
            "$\\sin^{-1} \\left(\\frac{3\\lambda}{2a}\\right)$",
            "$2\\sin^{-1}\\left(\\frac{3\\lambda}{2a}\\right)$",
            "$\\sin^{-1} \\left(\\frac{1\\lambda}{2a}\\right)$",
            "$2\\sin^{-1}\\left(\\frac{1\\lambda}{2a}\\right)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "একক চিড় অপবর্তনে গৌণ চরমের (secondary maxima) শর্ত $a\\sin\\theta = (2n+1)\\frac{\\lambda}{2}$। ১ম ক্রমের গৌণ চরমের ($n = 1$) জন্য $\\sin\\theta = \\frac{3\\lambda}{2a} \\Rightarrow \\theta = \\sin^{-1}\\left(\\frac{3\\lambda}{2a}\\right)$। অতএব কেন্দ্রীয় চরমের উভয় পাশের ১ম ক্রমের চরমের মধ্যবর্তী মোট কৌণিক ব্যবধান $= 2\\theta = 2\\sin^{-1}\\left(\\frac{3\\lambda}{2a}\\right)$। সঠিক উত্তর: খ। (নোট: এটি মূলত একক চিড় অপবর্তনের প্রশ্ন।)",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q7",
          "sourceTag": "RU C 25-26 (Shift-2)",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়ং এর দ্বি-চিড় পরীক্ষায় পরপর দুটি উজ্জ্বল ডোরার মধ্যবর্তী দূরত্ব $5.25\\times 10^{-5}\\text{ m}$। চিড় দুটি থেকে পর্দার দূরত্ব $0.9\\text{ m}$ এবং আলোর তরঙ্গদৈর্ঘ্য $5.25\\times 10^{-7}\\text{ m}$ হলে চিড় দুটির মধ্যে দূরত্ব কত?",
          "options": [
            "6 mm",
            "6 cm",
            "9 mm",
            "9 cm"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "$a = \\frac{\\lambda D}{\\beta} = \\frac{5.25 \\times 10^{-7} \\times 0.9}{5.25 \\times 10^{-5}}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q8",
          "sourceTag": "RU C 24-25",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়ং-এর দ্বি-চির পরীক্ষায় পরপর দুটি অন্ধকার ডোরা মধ্যবর্তী ব্যবধান কত?",
          "options": [
            "$\\frac{\\lambda a}{D}$",
            "$\\frac{aD}{\\lambda}$",
            "$\\frac{\\lambda D}{a}$",
            "$\\frac{D}{\\lambda a}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "ইয়ং-এর দ্বি-চিড় পরীক্ষায় পরপর দুটি উজ্জ্বল অথবা পরপর দুটি অন্ধকার ডোরার মধ্যবর্তী ব্যবধান (ডোরা ব্যবধান) $\\Delta x = \\frac{\\lambda D}{a}$, যেখানে $a$ হলো চিড়দ্বয়ের মধ্যবর্তী দূরত্ব, $D$ হলো চিড় হতে পর্দার দূরত্ব এবং $\\lambda$ হলো আলোর তরঙ্গদৈর্ঘ্য। সঠিক উত্তর: গ) $\\frac{\\lambda D}{a}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q9",
          "sourceTag": "JU 25-26 (A Unit-Set Q)",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "তরঙ্গমুখ সংক্রান্ত নীতি প্রদান করেন -",
          "options": [
            "ইয়ং",
            "ফ্রেনেল",
            "ফ্রনহফার",
            "হাইগেনস"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "তরঙ্গমুখ (wavefront) ও গৌণ তরঙ্গ সংক্রান্ত নীতিটি বিজ্ঞানী ক্রিশ্চিয়ান হাইগেনস (Huygens) ১৬৭৮ সালে প্রদান করেন। সঠিক উত্তর: ঘ) হাইগেনস। (নোট: এটি মূলত হাইগেন্সের নীতি বিষয়ক প্রশ্ন।)",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q10",
          "sourceTag": "RU C 24-25",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "একই দশার দুইটি তরঙ্গের প্রতিটির তরঙ্গদৈর্ঘ্য $6000\\text{ \\AA}$। এদের মধ্যে পথ পার্থক্য $9000\\text{ \\AA}$ হলে শেষ বিন্দুদ্বয়ের দশা পার্থক্য কত?",
          "options": [
            "$0$",
            "$2\\pi$",
            "$3\\pi$",
            "$8\\pi$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "দশা পার্থক্য $= \\frac{2\\pi}{\\lambda} \\times$ পথ পার্থক্য $ = 2\\pi \\times \\frac{9000}{6000} = 2\\pi \\times \\frac{3}{2} = 3\\pi$",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q11",
          "sourceTag": "JU A 24-25 SET-2",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "একটি ইয়ংয়ের দ্বি-চিড় পরীক্ষণে চিড় দুটির মধ্যবর্তী দূরত্ব $0.4\\text{ mm}$। চিড়ের সমান্তরালে $1\\text{ m}$ দূরত্বে স্থাপিত পর্দায় ডোরা সৃষ্টি করা হলো। ব্যবহৃত আলোর তরঙ্গদৈর্ঘ্য $3100\\text{ \\AA}$ হলে, দ্বাদশ উজ্জ্বল ডোরার দুরত্ব কেন্দ্রীয় উজ্জ্বল ডোরা থেকে কত?",
          "options": [
            "4.9 mm",
            "6.7 mm",
            "9.3 mm",
            "11.2 mm"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "আমরা জানি, কেন্দ্রীয় উজ্জ্বল ডোরা থেকে $n$-তম উজ্জ্বল ডোরার দূরত্বের সূত্র হলো: $x_n = \\frac{n \\lambda D}{d}$। এখন মানগুলো সমীকরণে বসিয়ে পাই: $x_{12} = \\frac{12 \\times (3100 \\times 10^{-10}) \\times 1}{0.4 \\times 10^{-3}} = \\frac{12 \\times 3.1 \\times 10^{-7}}{4 \\times 10^{-4}} = \\frac{37.2 \\times 10^{-7}}{4 \\times 10^{-4}} = 9.3 \\times 10^{-3}\\text{ m} = 9.3\\text{ mm}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q12",
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়ং-এর দ্বি-চিড় পরীক্ষায় চিড় ও পর্দার ব্যবধান বাড়লে ডোরার ব্যবধান ও প্রস্থ-",
          "options": [
            "কমে",
            "বাড়ে",
            "একই থাকে",
            "কোনো সম্পর্ক নেই"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "ডোরা প্রস্থ $= \\frac{\\lambda D}{2a}$, ডোরা ব্যবধান $= \\frac{\\lambda D}{a}$। চিড় ও পর্দার মধ্যবর্তি দূরত্ব বাড়লে ডোরার প্রস্থ বাড়ে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q13",
          "sourceTag": "PUST A 17-18, BUP FST 20-21",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়ং এর দ্বি-চির পরীক্ষা সমর্থন করে-",
          "options": [
            "আলোর কণা তত্ত্বকে",
            "আলোর তরঙ্গ তত্ত্বকে",
            "আলোর কণা ও তরঙ্গ উভয় তত্ত্বকে",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "দ্বি-চিড় পরীক্ষার ফলাফল: (১) দ্বি-চিড় পরীক্ষায় আলোর ব্যতিচার ঘটে। (২) যেহেতু আলোর তরঙ্গের দরুন ব্যতিচার ঘটে, কাজেই আলো এক প্রকার তরঙ্গ। দ্বি-চিড় পরীক্ষা আলোর তরঙ্গ তত্ত্বকে সমর্থন করে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q14",
          "sourceTag": "JnU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়ং-এর দ্বি-চিড় পরীক্ষায় চিড়-দ্বয়ের মধ্যবর্তী দূরত্ব দ্বিগুণ করা হলো। পর্দার প্রতি একক দৈর্ঘ্যে উজ্জ্বল ডোরার সংখ্যা স্থির রাখতে হলে চিড় থেকে পর্দার দূরত্ব $D$ কে কীভাবে পরিবর্তন করতে হবে?",
          "options": [
            "$D/2$",
            "$\\sqrt{2}D$",
            "$2D$",
            "$\\frac{D}{\\sqrt{2}}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "$x =\\frac{\\lambda D}{a}$; $x_{1}=\\frac{\\lambda D_{1}}{a_{1}}$, $x_{2}=\\frac{\\lambda D_{2}}{a_{2}}=\\frac{\\lambda D_{2}}{2 a_{1}}$ [$a_{2}=2 a_{1}$]। সুতরাং, $x_{1}=x_{2} \\Rightarrow \\frac{\\lambda D_{1}}{a_{1}}=\\frac{\\lambda D_{2}}{2 a_{1}} \\Rightarrow D_{2}=2 D_{1}=2 D$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q15",
          "sourceTag": "DU A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়ং এর দ্বি -চির পরীক্ষায় $n$ তম অন্ধকার ডোরা সৃষ্টিকারী তরঙ্গদ্বয়ের দশা পার্থক্য কোনটি?",
          "options": [
            "$2 n \\pi$",
            "$(2 n + 1) \\pi$",
            "$\\pi$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "সাধারণত $n$-তম অন্ধকার ডোরার জন্য দশা পার্থক্য হয়: $\\delta = (2n - 1)\\pi$; যেখানে $n = 1, 2, 3, \\dots$ (অর্থাৎ প্রথম অন্ধকার ডোরার জন্য দশা পার্থক্য $\\pi$) অথবা, $\\delta = (2n + 1)\\pi$; যেখানে $n = 0, 1, 2, \\dots$ (অর্থাৎ প্রথম অন্ধকার ডোরার জন্য দশা পার্থক্য $\\pi$)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q16",
          "sourceTag": "GST A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "দশা পার্থক্য ও পথ পার্থক্যের সম্পর্ক কোনটি?",
          "options": [
            "$\\delta=\\frac{2 \\pi}{\\lambda} x$",
            "$\\delta=\\frac{2 \\pi}{\\lambda x}$",
            "$\\delta=\\frac{\\pi x}{\\lambda}$",
            "$\\delta=\\frac{\\pi}{\\lambda x}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "দশা পার্থক্য ও পথ পার্থক্যের সম্পর্ক: দশা পার্থক্য $= \\frac{2 \\pi}{\\lambda} \\times$ পথ পার্থক্য।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q17",
          "sourceTag": "CU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "এক চিড় অপবর্তন পরীক্ষায় পর্দার কোন বিন্দুর উজ্জ্বলতার জন্য শর্ত কোনটি?",
          "options": [
            "$a \\sin(\\theta) = (2n+1)\\frac{\\lambda}{2}$",
            "$\\frac{a}{2} \\sin \\theta=\\frac{\\lambda}{4}$",
            "$a \\sin \\theta=\\frac{2 n \\lambda}{2}$",
            "$\\frac{a}{2} \\sin \\theta=(2 n+1) \\frac{\\lambda}{4}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "এক চিড় অপবর্তনের ক্ষেত্রে ব্যতিচারের (Interference) ঠিক উল্টো শর্ত কাজ করে। গৌণ চরম বিন্দু (উজ্জ্বলতা): যখন পথ পার্থক্য $a \\sin \\theta$, তরঙ্গদৈর্ঘ্যের অর্ধেক ($\\frac{\\lambda}{2}$)-এর বিজোড় গুণিতক হয়, তখন সেখানে উজ্জ্বল বিন্দু গঠিত হয়। $a \\sin \\theta = (2n + 1)\\frac{\\lambda}{2}$ (এখানে $n = 1, 2, 3, \\dots$ ইত্যাদি)। অন্ধকার বা চরম অবম বিন্দু: যখন পথ পার্থক্য $a \\sin \\theta$, তরঙ্গদৈর্ঘ্যের ($\\lambda$) পূর্ণ গুণিতক হয়। $a \\sin \\theta = n\\lambda$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q18",
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়ং এর দ্বি-চির পরীক্ষণের চিরদ্বয়ের মধ্যবর্তী দূরত্ব হলাে $d$ এবং চিরদ্বয় থেকে পর্দা $D$ দূরত্বে অবস্থিত। পর্দার উপর প্রতি একক প্রস্থে ডােরার সংখ্যা হলাে-",
          "options": [
            "$\\frac{D}{d \\lambda}$",
            "$\\frac{d}{D \\lambda}$",
            "$\\frac{\\lambda}{D d}$",
            "$\\frac{d^{2}}{\\lambda D^{3}}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "ডোরা ব্যাবধান, $\\Delta x=\\frac{\\lambda D}{d}$। একক প্রস্থে ডোরার সংখ্যা, $N=\\frac{1}{\\Delta x}=\\frac{d}{\\lambda D}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q19",
          "sourceTag": "DU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়ং এর দ্বি-চির পরীক্ষায় $\\lambda$ তরঙ্গদৈর্ঘ্যের আলো ব্যবহার করা হয়। যদি পাশাপাশি দুটি উজ্জ্বল ডোরার দূরত্ব $\\Delta y$ হয় তবে কোনটি সঠিক?",
          "options": [
            "$\\Delta y \\propto (1/\\lambda)$",
            "$\\Delta y \\propto \\lambda^2$",
            "$\\Delta y \\propto \\lambda$",
            "$\\Delta y \\propto (1/\\lambda^2)$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "ডোরার দূরত্ব, $\\Delta y = \\frac{D\\lambda}{2a}$; ডোরা থেকে পর্দার দূরত্ব ($D$) এবং চির দুটির মধ্যবর্তী দূরত্ব ($a$) স্থির হওয়ার $\\Delta y \\propto \\lambda$। ব্যাখ্যায় সূত্রগত ত্রুটি রয়েছে! পাশাপাশি দুটি উজ্জ্বল ডোরার দূরত্ব (ডোরা ব্যবধান) হলো $\\Delta y = \\frac{D\\lambda}{a}$, $\\frac{D\\lambda}{2a}$ নয় ($\\frac{D\\lambda}{2a}$ হলো একটি ডোরার প্রস্থ)। তবে $\\Delta y \\propto \\lambda$ সম্পর্ক ও মূল উত্তর গ সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q20",
          "sourceTag": "GST A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়ং-এর ব্যতিচার প্রদর্শন পরীক্ষায় পর্দায় উৎপন্ন অন্ধকার বিন্দুর জন্য পথ পার্থক্য হচ্ছে ($\\lambda =$ তরঙ্গদৈর্ঘ্য এবং $n = 0, 1, 2$)",
          "options": [
            "$n \\lambda$",
            "$(2 n-1) \\lambda$",
            "$\\frac{(2 n+1) \\lambda}{2}$",
            "$(2 n+1) \\lambda$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "বিস্তার তথা আলোর তীব্রতা সর্বনিম্ন হবে, অর্থাৎ ধ্বংসাত্মাক ব্যতিচার হবে, যখন $\\cos\\frac{\\pi x}{\\lambda}=0 \\Rightarrow \\frac{\\pi x}{\\lambda}=\\frac{\\pi}{2}, \\frac{3\\pi}{2}, \\dots, (2n+1)\\frac{\\pi}{2} \\Rightarrow x = (2n+1)\\frac{\\lambda}{2}$ [এখানে $n = 0, 1, 2, 3$ ইত্যাদি]। অতএব, আলোর তীব্রতা সর্বনিম্ন অর্থাৎ অন্ধকার হওয়ার শর্ত হলো পথ পার্থক্য $\\frac{\\lambda}{2}$-এর অযুগ্ম গুণিতক হতে হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q21",
          "sourceTag": "GST A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়ং-এর দ্বি-চিড় পরীক্ষায় দুইটি তরঙ্গের উপরিপাতনের ফলে একটি বিন্দুতে কালাে ডােরা উৎপন্ন হয়। ঐ বিন্দুতে তরঙ্গদ্বয়ের মধ্যে দশা পার্থক্য হলােঃ ($m =$ পূর্ণসংখ্যা)",
          "options": [
            "শূন্য",
            "$2\\pi m + \\pi/4$",
            "$2\\pi m + \\pi/2$",
            "$2\\pi m + \\pi$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "ধ্বংসাত্নক ব্যতিচারের ক্ষেত্রে, পথপার্থক্য $x=(2m+1)\\frac{\\lambda}{2}$। $\\therefore$ দশা পার্থক্য $=\\frac{2\\pi}{\\lambda}x=\\frac{2\\pi}{\\lambda}\\times(2m+1)\\frac{\\lambda}{2}=\\pi(2m+1)=2m\\pi+\\pi$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q22",
          "sourceTag": "DU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়াং এর ডাবল-স্লিট পরীক্ষায় চিড়ের দূরত্ব দ্বিগুণ করলে, স্ক্রিনে ফ্রিঞ্জের ব্যবধান একই রাখতে স্ক্রীন থেকে স্লিটের দুরত্ব কত পরিবর্তন করতে হবে?",
          "options": [
            "$D/2$",
            "$D\\sqrt{2}$",
            "$2D$",
            "$4D$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "$x=\\frac{\\lambda D}{a}$; $x_{1}=\\frac{\\lambda D_{1}}{a_{1}}$, $x_{2}=\\frac{\\lambda D_{2}}{a_{2}}=\\frac{\\lambda D_{2}}{2 a_{1}}$ [$a_{2}=2 a_{1}$]। সুতরাং, $x_{1}=x_{2} \\Rightarrow \\frac{\\lambda D_{1}}{a_{1}}=\\frac{\\lambda D_{2}}{2 a_{1}} \\Rightarrow D_{2}=2 D_{1}=2 D$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q23",
          "sourceTag": "JU A 22-23 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "$x\\text{ mm}$ ব্যবধান বিশিষ্ট দুটি চির হতে $y\\text{ m}$ দূরত্বে অবস্থিত পর্দার উপর ব্যতিচার সজ্জা সৃষ্টি হলো। ব্যবহৃত আলোর তরঙ্গদৈর্ঘ্য $5000\\text{ \\AA}$ হলে, পরপর দুটি উজ্জ্বল পট্টির দূরত্ব মিটারে-",
          "options": [
            "$\\frac{\\lambda y}{2 x}$",
            "$\\frac{2 x}{\\lambda y}$",
            "$(\\lambda 10^{-10} y) / (2 \\times 10^{-3})$",
            "$\\frac{5 y \\times 10^{-7}}{x \\times 10^{-3}}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "ব্যতিচার পট্টির প্রস্থ (দুটি পরপর উজ্জ্বল পট্টির দূরত্ব): $\\beta = \\frac{\\lambda D}{d}$। $\\lambda = 5000\\text{ \\AA} = 5000 \\times 10^{-10}\\text{ m} = 5 \\times 10^{-7}\\text{ m}$, $D = y\\text{ m}$, $d = x\\text{ mm} = x \\times 10^{-3}\\text{ m}$। $\\beta = \\frac{5 \\times 10^{-7} \\times y}{x \\times 10^{-3}} = \\frac{5y}{x} \\times 10^{-4}\\text{ m}$। সঠিক উত্তর: (ঘ) $\\frac{5y \\times 10^{-7}}{x \\times 10^{-3}}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q24",
          "sourceTag": "JU A 21-22 SET F",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়াং এর দ্বি-চিড় পরীক্ষার সময় একটি লাল লেজার এবং একটি সবুজ লেজার ব্যবহার করা হলো। একই দূরত্বেও রাখা পর্দায় ডোরার মধ্যে পার্থক্য কার জন্য বেশি হবে?",
          "options": [
            "লাল",
            "সবুজ",
            "উভয়ের সমান",
            "পরীক্ষা সম্ভব না"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "$\\Delta x \\propto \\lambda$, $\\lambda_{\\text{red}} > \\lambda_{\\text{green}}$। লাল আলোর তরঙ্গদৈর্ঘ্য বেশি হওয়ায় লাল আলোর জন্য $\\Delta x$ বেশি হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q25",
          "sourceTag": "JU A 19-20 SET P",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়ং-এর দ্বি-চিড় পরীক্ষায় চিড় দুটির মধ্যবর্তী দূরত্ব $2.0\\text{ mm}$। এ চির হতে $1\\text{ m}$ দূরত্বে পর্দার উপরে ডোরার ব্যবধান $0.295\\text{ mm}$ পাওয়া গেলে আলোর তরঙ্গদৈর্ঘ্য বের কর ।",
          "options": [
            "$5.90\\text{ \\AA}$",
            "$59.0\\text{ \\AA}$",
            "$5900\\text{ \\AA}$",
            "$59000\\text{ \\AA}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "আমরা জানি, $ax=D\\lambda \\Rightarrow \\lambda=\\frac{ax}{D}=\\frac{2\\times 10^{-3}\\times 0.295\\times 10^{-3}}{1}=5.9\\times 10^{-7}\\text{ m}=5900\\text{ \\AA}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q26",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়ং- এর দ্বি-চিড় পরীক্ষায় চিড়দ্বয়ের মধ্যে দূরত্ব $2\\text{ mm}$ । চিড় থেকে $1.2\\text{ m}$ দূরত্বে ডোরার ব্যবধান $0.295\\text{ mm}$ হলে আলোর তরঙ্গদৈর্ঘ্য কত?",
          "options": [
            "$5000\\text{ \\AA}$",
            "$5900\\text{ \\AA}$",
            "$4916\\text{ \\AA}$",
            "$5916\\text{ \\AA}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "$x=\\frac{D\\lambda}{a} \\Rightarrow \\lambda=\\frac{xa}{D}=\\frac{0.295\\times 10^{-3}\\times 2\\times 10^{-3}}{1.2} \\therefore \\lambda=4.916\\times 10^{-7}\\text{ m}=4916\\text{ \\AA}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q27",
          "sourceTag": "DU A 09-10",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়ং-এর দ্বি-চিড় পরীক্ষায় পর পর দু'টি উজ্জ্বল ডোরার মধ্যবর্তী দূরত্ব $6.25\\times 10^{-5}\\text{ m}$। চিড় দু'টি থেকে পর্দার দূরত্ব $0.8\\text{ m}$। আলোর তরঙ্গদৈর্ঘ্য $6.25\\times 10^{-7}\\text{ m}$ হলে, চিড় দু'টির মধ্যে দূরত্ব কত?",
          "options": [
            "8 mm",
            "7.5 mm",
            "7 mm",
            "6 mm"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "$x=\\frac{D\\lambda}{a} \\Rightarrow a=\\frac{D\\lambda}{x}=\\frac{0.8\\times 6.25\\times 10^{-7}}{6.25\\times 10^{-5}} \\therefore a=8\\times 10^{-3}\\text{ m}=8\\text{ mm}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q28",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়ং এর দ্বি-চিড় পরীক্ষায় চিড় থেকে $1\\text{ m}$ দূরে একটি উজ্জল ডোরার প্রস্থ $0.5\\text{ mm}$। চিড় দুটির মধ্যে দূরত্ব $0.2\\text{ mm}$ হলে আলোর তরঙ্গদৈর্ঘ্য কত?",
          "options": [
            "$0.5\\text{ mm}$",
            "$0.2\\text{ mm}$",
            "$2\\times 10^{-7}\\text{ m}$",
            "$10^{-7}\\text{ nm}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "$\\frac{\\lambda D}{2a} = 0.5 \\times 10^{-3} \\Rightarrow \\lambda = \\frac{2 \\times 0.2 \\times 10^{-6} \\times 0.5}{1} = 2 \\times 10^{-7}\\text{ m}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q29",
          "sourceTag": "ইসহাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "আলোর তত্ত্ব প্রতিষ্ঠাকারী বিজ্ঞানী টমাস ইয়ং পেশায় ছিলেন একজন-",
          "options": [
            "রসায়ন",
            "পদার্থবিদ",
            "চিকিৎসক",
            "কৌলিতত্ত্ববিদ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "উত্তর: আলোর তত্ত্ব প্রতিষ্ঠাকারী বিজ্ঞানী টমাস ইয়ং পেশায় ছিলেন একজন চিকিৎসক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q30",
          "sourceTag": "RU G 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        },
        {
          "typeId": 20705,
          "prompt": "ইয়ং- এর ডাবল স্লিট পরীক্ষা প্রদর্শন করে-",
          "options": [
            "আলোকের সমবর্তন",
            "আলোকের বিচ্ছুরণ",
            "আলোকের প্রতিফলন",
            "আলোকের ব্যতিচার"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ইয়াং এর পরীক্ষা",
            "whyThisValue": "ইয়ং- এর ডাবল স্লিট পরীক্ষা প্রদর্শন করো- আলোকের ব্যতিচার।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t5:q31",
          "sourceTag": "DU A 02-03",
          "formulaIndex": 0,
          "formulaLabel": "ইয়াং এর পরীক্ষা"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "p2-ch07-physical-optics:t6",
      "title": "অপবর্তন ও অপবর্তন গ্রেটিং",
      "questions": [
        {
          "typeId": 20706,
          "prompt": "আলোর অপবর্তন ব্যাখ্যা করার জন্য কোনটির প্রয়োজন?",
          "options": [
            "ম্যাক্স প্ল্যাঙ্কের কোয়ান্টাম তত্ত্ব",
            "নিউটনের কণা তত্ত্ব",
            "হাইগেনের তরঙ্গ তত্ত্ব",
            "ম্যাক্সওয়েলের তড়িতচৌম্বক তত্ত্ব"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "আলোর অপবর্তন ব্যাখ্যা করার জন্য হাইগেনের তরঙ্গ তত্ত্বের প্রয়োজন। অপবর্তন হলো আলোকীয় ঘটনা যেখানে প্রতিবন্ধকের ধার ঘেঁষে বা সরু চিরের মধ্য দিয়ে যাওয়ার সময় জ্যামিতিক ছায়া অঞ্চলে আলো বেঁকে যায়। একই তরঙ্গমুখের বিভিন্ন অংশ থেকে নির্গত গৌণ তরঙ্গের উপরিপাতনের ফলে অপবর্তন হয়। হাইগেনের তরঙ্গ তত্ত্ব অনুযায়ী, প্রতিটি তরঙ্গমুখের প্রতিটি বিন্দু একটি নতুন গৌণ তরঙ্গের উৎস হিসাবে কাজ করে এবং এই গৌণ তরঙ্গগুলির উপরিপাতনের ফলেই অপবর্তন ঘটে থাকে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t6:q1",
          "sourceTag": "CU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "অপবর্তন ও অপবর্তন গ্রেটিং"
        },
        {
          "typeId": 20706,
          "prompt": "একটি অপবর্তন ঝালর (গ্রেটিং) ব্যবহার করে একটি পর্দায় আলোর ডোরা পাওয়া যায়। সমস্ত যন্ত্রপাতি (উৎস, গ্রেটিং এবং পর্দা) 1.33 প্রতিসরাঙ্কের একটি তরলে নিমজ্জিত করা পর্দায় গঠিত হওয়া আলোর ডোরা-",
          "options": [
            "অপরিবর্তিত থাকে",
            "ছড়িয়ে যায়",
            "কাছাকাছি আসে",
            "এক পাশে সরে যায়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "$\\beta=\\frac{\\lambda D}{a} \\therefore \\beta \\propto \\lambda \\propto \\frac{1}{\\mu} \\therefore \\frac{\\beta_{2}}{\\beta_{1}}=\\frac{\\mu_{1}}{\\mu_{2}} \\therefore \\beta_{2}<\\beta_{1}$ ($\\because \\mu_{2}>\\mu_{1}$)",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t6:q2",
          "sourceTag": "DU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "অপবর্তন ও অপবর্তন গ্রেটিং"
        },
        {
          "typeId": 20706,
          "prompt": "কোন চিরের প্রস্থ $3 \\times 10^{-4}\\text{ cm}$ । যে আলো দিয়ে তাকে আলোকিত করা হচ্ছে তার তরঙ্গ দৈর্ঘ্য $6000\\text{ \\AA}$ । কেন্দ্রীয় চরমের উভয় পাশে প্রথমক্রম অবমগুলোর মধ্যবর্তী কৌণিক দূরত্ব কত?",
          "options": [
            "$\\sin^{-1} 0.2$",
            "$2 \\sin^{-1} 0.2$",
            "$\\sin^{-1} 0.5$",
            "$2 \\sin^{-1} 0.5$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "এক চিড় অপবর্তন, $d=3\\times 10^{-6}\\text{ m}$, $\\lambda=6\\times 10^{-7}\\text{ m}$। কেন্দ্রীয় চরম হতে প্রথম অবমের কৌণিক দূরত্ব, $\\sin\\theta=\\frac{n\\lambda}{d}=\\frac{1\\times 6\\times 10^{-7}}{3\\times 10^{-6}} \\Rightarrow \\theta=\\sin^{-1}\\frac{6\\times 10^{-7}}{3\\times 10^{-6}}$। উভয়পার্শ্বে প্রথম অবমগুলোর কৌণিক দূরত্ব, $2\\theta=2\\sin^{-1}\\frac{6\\times 10^{-7}}{3\\times 10^{-6}}=2\\sin^{-1} 0.2$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t6:q3",
          "sourceTag": "GST A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "অপবর্তন ও অপবর্তন গ্রেটিং"
        },
        {
          "typeId": 20706,
          "prompt": "আলোর অপবর্তন কোন কারণে ঘটে?",
          "options": [
            "প্রতিফলন",
            "ব্যতিচার",
            "সমবর্তন",
            "প্রতিসরণ"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "আলোকের ব্যতিচার: (১) দুটি সু-সংগত উৎস হতে একই মাধ্যমের কোন বিন্দুতে আলোক তরঙ্গমালার উপরিপাতনের ফলে ব্যতিচার সৃষ্টি হয়। (২) ব্যতিচার ঘটার সময় সাধারণত পট্টিগুলোর বেধ সমান হয়। (৩) ব্যতিচারে উজ্জ্বল পট্টি ও অন্ধকার পট্টিগুলোর অন্তবর্তী দূরত্বগুলো সমান থাকে। (৪) ব্যতিচারে অন্ধকার পট্টিতে কোন আলো থাকে না। এরা সম্পূর্ণ অন্ধকার থাকে। (৫) ব্যতিচারে সব উজ্জ্বল পট্টিগুলোর আলোক প্রাবল্য সমান থাকে। আলোকের অপবর্তন: (১) একটি তরঙ্গমুখের বিভিন্ন অংশ হতে নির্গত গৌণ তরঙ্গসমূহের ব্যতিচারের ফলে অপবর্তন সৃষ্টি হয়। (২) অপবর্তনের ক্ষেত্রে বেধ কখনও সমান হয় না। (৩) অপবর্তনের ক্ষেত্রে উজ্জ্বল পট্টি ও অন্ধকার পট্টিগুলো ক্রমাগত কমতে থাকে। (৪) অপবর্তনে অন্ধকার পট্টিগুলো সম্পূর্ণ অন্ধকার থাকেনা। এতে সর্বদা কিছু আলো থেকে যায়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t6:q4",
          "sourceTag": "MAT 21-22, MAT 08-09, প্রামাণিক স্যার, JU A 24-25 [SET:4",
          "formulaIndex": 0,
          "formulaLabel": "অপবর্তন ও অপবর্তন গ্রেটিং"
        },
        {
          "typeId": 20706,
          "prompt": "আলোর অপবর্তন নিচের কোন কারনে ঘটে?",
          "options": [
            "ব্যতিচার",
            "সমবর্তন",
            "প্রতিফলন",
            "প্রতিসরণ"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "আলোর অপবর্তন মূলত ব্যতিচারেরই একটি বিশেষ রূপ। হাইগেনসের নীতি অনুযায়ী, একটি তরঙ্গমুখের প্রতিটি বিন্দু একটি গৌণ উৎস হিসেবে কাজ করে। কোনো প্রতিবন্ধকের ধার ঘেঁষে যাওয়ার সময় এই অসংখ্য গৌণ উৎস থেকে নির্গত তরঙ্গগুলো যখন একে অপরের ওপর আপতিত হয়, তখন তাদের মধ্যে ব্যতিচার ঘটে। এই ব্যতিচারের ফলেই অপবর্তন নকশা বা প্যাটার্ন তৈরি হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t6:q5",
          "sourceTag": "CU A 21-22, তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "অপবর্তন ও অপবর্তন গ্রেটিং"
        },
        {
          "typeId": 20706,
          "prompt": "একটি সমতল অপবর্তন গ্রেটিং-এ প্রতি সেন্টিমিটারে 3000 টি রেখা আছে। উক্ত গ্রেটিং-কে $5.556 \\times 10^{-7}\\text{ m}$ তরঙ্গদৈর্ঘ্য বিশিষ্ট একবর্ণী আলো দ্বারা লম্বভাবে আলোকিত করা হলে, তৃতীয় ক্রমের অপবর্তন কোণ কত হবে?",
          "options": [
            "$20^\\circ$",
            "$30^\\circ$",
            "$10^\\circ$",
            "$40^\\circ$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "$\\sin\\theta = nN\\lambda$, যেখানে $n = 3$, $N = 3000 \\times 100\\text{ m}^{-1}$, $\\lambda = 5.556 \\times 10^{-7}\\text{ m}$। $\\therefore \\theta = \\sin^{-1}(3 \\times 3000 \\times 100 \\times 5.556 \\times 10^{-7}) \\approx 30^\\circ$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t6:q6",
          "sourceTag": "JU A 24-25 SET-7",
          "formulaIndex": 0,
          "formulaLabel": "অপবর্তন ও অপবর্তন গ্রেটিং"
        },
        {
          "typeId": 20706,
          "prompt": "একটি অতি সুসঙ্গত আলোক রশ্মি একটি সূক্ষ্ম তারের উপর আপতিত হলে তারের পিছনে যে ছায়া তৈরি হয় তা একটি তারের নয়, বরং অনেকগুলো সমান্তরাল তারের। এই ঘটনাটি ব্যাখ্যা করা যায় নিম্নের কোনটির দ্বারা?",
          "options": [
            "প্রতিসরণ",
            "অপবর্তন",
            "প্রতিফলন",
            "ডপলার ক্রিয়া"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "অপবর্তন হল তরঙ্গের পথের পরিবর্তন যা একটি মাধ্যম থেকে অন্য মাধ্যমের প্রবেশের ফলে ঘটে। যখন একটি অতি সুসঙ্গত আলোক রশ্মি একটি সূক্ষ্ম তারের উপর আপতিত হয়, তখন আলোর কিছু অংশ তারের দ্বারা শোষিত হয় এবং কিছু অংশ অপবর্তিত হয়। অপবর্তিত আলো তারের পিছনের মাধ্যমের মধ্য দিয়ে প্রবাহিত হয়, এবং তারের প্রস্থের চেয়ে ছোটতর তরঙ্গদৈর্ঘ্যের জন্য, অপবর্তন কোণটি আলোর তরঙ্গদৈর্ঘ্যের উপর নির্ভর করে। এইভাবে, বিভিন্ন তরঙ্গদৈর্ঘ্যের আলো বিভিন্ন কোণে অপবর্তিত হয়। একটি অতি সুসঙ্গত আলোর রশ্মিতে, বিভিন্ন তরঙ্গদৈর্ঘ্যের আলোর প্রবাহ একই দিকে থাকে। তাই, যখন এই আলো একটি সূক্ষ্ম তারের উপর আপতিত হয়, তখন বিভিন্ন তরঙ্গদৈর্ঘ্যের আলো বিভিন্ন কোণে অপবর্তিত হয়, যার ফলে তারের পিছনে একটি বিচ্ছুরিত ছায়া তৈরি হয়। এই ছায়াটি একটি তারের নয়, বরং অনেকগুলো সমান্তরাল তারের মতো দেখায়। ব্যাখ্যার প্রথম বাক্যটিতে প্রতিসরণের সংজ্ঞা ভুলবশত অপবর্তন হিসেবে লেখা হয়েছে। প্রকৃতপক্ষে, এক মাধ্যম থেকে অন্য মাধ্যমে প্রবেশের ফলে পথের পরিবর্তন হলো প্রতিসরণ; আর প্রতিবন্ধকের কিনারা বা সূক্ষ্ম তার ঘেঁষে আলো বেঁকে জ্যামিতিক ছায়া অঞ্চলে প্রবেশ করা হলো অপবর্তন। তাছাড়া, সুসঙ্গত আলোক রশ্মি একবর্ণী (একই তরঙ্গদৈর্ঘ্যের) হয়—তারের দুই ধার থেকে অপবর্তিত তরঙ্গের উপরিপাতনের (ব্যতিচারের) ফলে সমান্তরাল ডোরা বা ছায়া সৃষ্টি হয়। মূল উত্তর খ) অপবর্তন সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t6:q7",
          "sourceTag": "DU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "অপবর্তন ও অপবর্তন গ্রেটিং"
        },
        {
          "typeId": 20706,
          "prompt": "বস্তুর কিনারা ঘেঁষে আলোর খানিকটা বেঁকে যাওয়াকে কী বলে?",
          "options": [
            "প্রতিসরণ",
            "অপবর্তন",
            "ব্যতিচার",
            "সমবর্তন"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "বস্তুর কিনারা বা সূক্ষ্ম ধার ঘেঁষে আলোক রশ্মির বেঁকে যাওয়ার ঘটনাকে অপবর্তন বলে। অপবর্তন আলোক তরঙ্গ তত্ত্ব মেনে চলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t6:q8",
          "sourceTag": "JU A 23-24 SET-N",
          "formulaIndex": 0,
          "formulaLabel": "অপবর্তন ও অপবর্তন গ্রেটিং"
        },
        {
          "typeId": 20706,
          "prompt": "ধ্বংসাত্মক ব্যতিচারের জন্য পথ পার্থক্য কি হবে?",
          "options": [
            "$n\\lambda$",
            "$n \\frac{\\lambda}{2}$",
            "$(2 n + 1) \\frac{\\lambda}{2}$",
            "$(2 + 1) \\frac{\\lambda}{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "ধ্বংসাত্মক ব্যতিচারের জন্য পথ পার্থক্য হবে $= (2n+1)\\lambda/2$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t6:q9",
          "sourceTag": "CU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "অপবর্তন ও অপবর্তন গ্রেটিং"
        },
        {
          "typeId": 20706,
          "prompt": "লাল আলো সাধারণত একক স্লিট থেকে অপবর্তন (বিচ্ছুরণ) প্যাটার্ন পর্যবেক্ষণ করতে ব্যবহৃত হয়। যদি লাল আলোর পরিবর্তে নীল আলো ব্যবহার করা হয়, তাহলে অপবর্তন প্যাটার্ন:",
          "options": [
            "আরও পরিষ্কার হবে",
            "সংকুচিত হবে",
            "প্রসারিত হবে",
            "দেখা যাবে না"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "লাল আলোর চেয়ে নীল আলোর তরঙ্গদৈর্ঘ্য কম। ফলে লাল আলোর তুলনায় নীল আলোর জন্য অপবর্তন প্যাটার্ন সংকুচিত হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t6:q10",
          "sourceTag": "JU A 22-23 SET-G",
          "formulaIndex": 0,
          "formulaLabel": "অপবর্তন ও অপবর্তন গ্রেটিং"
        },
        {
          "typeId": 20706,
          "prompt": "একটি পাতলা ফিল্মের উপর একবর্ণী আলো উলম্বভাবে আপতিত হলো । যদি ফিল্মের ভেতর আলোর তরঙ্গদৈর্ঘ্য $\\lambda$ হয়, তবে সর্বনিম্ন কত পুরুত্বের জন্য প্রতিফলিত আলো সবচেয়ে বেশি উজ্জ্বল হবে?",
          "options": [
            "$\\lambda/8$",
            "$3\\lambda/4$",
            "$\\lambda/4$",
            "$\\lambda/2$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "এখানে, প্রতিসরণাঙ্ক $\\mu = 1$ [বায়ু মাধ্যম], পুরুত্ব $t = ?$। পাতলা ফিল্মের জন্য, $2\\mu t = \\left(n + \\frac{1}{2}\\right)\\lambda$। সর্বনিম্ন পুরুত্বের জন্য, $n = 0$। $\\therefore 2 \\times 1 \\times t = \\frac{\\lambda}{2} \\therefore t = \\frac{\\lambda}{4}$ (Ans.)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t6:q11",
          "sourceTag": "DU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "অপবর্তন ও অপবর্তন গ্রেটিং"
        },
        {
          "typeId": 20706,
          "prompt": "কেলাসের গঠন নির্ণয়ের জন্য আলোর কোন বৈশিষ্ট্য ব্যবহৃত হয়?",
          "options": [
            "ব্যতিচার",
            "অপবর্তন",
            "সমবর্তন",
            "বীট"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "সমবর্তন: কিছু কেলাসের স্তর আলোর তরঙ্গকে নির্দিষ্ট দিকে কম্পিত করে। এই ঘটনাকে আলোর সমবর্তন (polarization) বলে। বিভিন্ন কেলাসের স্তরের আলোর সমবর্তনের ধরণ ভিন্ন হয়। আলোর সমবর্তন পর্যবেক্ষণ করে কেলাসের স্তরের গঠন সম্পর্কে ধারণা পাওয়া যায়। কেলাসের (crystal) গঠন নির্ণয়ের জন্য আলোর যে বৈশিষ্ট্যটি ব্যবহৃত হয় তা হল আলোর প্রতিসরণ (diffraction)। তবে নির্দিষ্ট কিছু বৈজ্ঞানিক ও প্রযুক্তিগত পদ্ধতি রয়েছে যা কেলাসের গঠন নির্ণয়ের জন্য ব্যবহৃত হয়: (1) রঞ্জন বিকিরণ পদ্ধতি (X-ray Crystallography), (2) নিউট্রন ডিফ্র্যাকশন (Neutron Diffraction), (3) ইলেক্ট্রন মাইক্রোস্কোপি (Electron Microscopy)। গুরুত্বপূর্ণ উত্তর-কি ও ব্যাখ্যাগত ত্রুটি! কেলাসের (crystal) গঠন নির্ণয়ের জন্য এক্স-রে অপবর্তন (Diffraction) (ব্র্যাগের সূত্র ও X-ray Crystallography) ব্যবহৃত হয়—সমবর্তন নয়। তাই সঠিক উত্তর হবে খ) অপবর্তন। এছাড়া মূল ব্যাখ্যায়ও স্ববিরোধিতা রয়েছে (একবার সমবর্তন বলা হয়েছে, আবার আলোর প্রতিসরণ (diffraction) লেখা হয়েছে; diffraction-এর সঠিক বাংলা হলো অপবর্তন)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t6:q12",
          "sourceTag": "RU C 17-18",
          "formulaIndex": 0,
          "formulaLabel": "অপবর্তন ও অপবর্তন গ্রেটিং"
        },
        {
          "typeId": 20706,
          "prompt": "ফ্রনহফার শ্রেণির অপবর্তনে আলোক রশ্মিসমূহ ও তরঙ্গমুখ যথাক্রমে-",
          "options": [
            "অভিসারী ও গোলীয়",
            "অপসারী ও গোলীয়",
            "সমান্তরাল ও সমতল",
            "সমান্তরাল ও বেলনাকৃতি"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "প্রতিবন্ধক বা ছিদ্র থেকে আলোক উৎস এবং পর্দা উভয়ই অসীম দূরত্বে থাকলে যে সকল অপবর্তন ঘটনাবলি ঘটে তাদের ফ্রনহফার শ্রেণি অপবর্তন বলে। এই অপবর্তনের ক্ষেত্রে তরঙ্গমুখ সমতল হয়ে থাকে। কোনো উত্তল লেন্সের ফোকাস তলে একটি আলোক উৎস স্থাপন করলে লেন্সে প্রতিসরণের পর সমান্তরাল রশ্মি গুচ্ছ উৎপন্ন হয় সেগুলোকে কোনো প্রতিবন্ধক বা চিড়ের ওপর আপতিত করে এ ধরনের অপবর্তন পাওয়া যায়। একক রেখা ছিদ্র বা চিড়ের (Single slit), যুগ্ম রেখা ছিদ্র (Double slit) এবং গ্রেটিং বা ঝাঁঝরি (Grating) দ্বারা এই অপবর্তন সৃষ্টি করা হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t6:q13",
          "sourceTag": "JU A 19-20 SET-C",
          "formulaIndex": 0,
          "formulaLabel": "অপবর্তন ও অপবর্তন গ্রেটিং"
        },
        {
          "typeId": 20706,
          "prompt": "অপবর্তন গ্রেটিং-এ যৌগিক আলো আপতিত হলে অপবর্তনের ফলে কেন্দ্রীয় চরম বাদে প্রতিটি ক্রমেই দেখা যায়-",
          "options": [
            "আলো অন্ধকার ডোরা",
            "মৌলিক বর্ণের পৃথক ডোরা",
            "সাদা আলোর রেখা",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "সঠিক উত্তর হলো খ) মৌলিক বর্ণের পৃথক ডোরা। অপবর্তন গ্রেটিং-এর সমীকরণটি হলো: $(d + e)\\sin\\theta = n\\lambda$। এখানে, অপবর্তন কোণ ($\\theta$) সরাসরি আলোর তরঙ্গদৈর্ঘ্যের ($\\lambda$) ওপর নির্ভর করে। কেন্দ্রীয় চরমের ক্ষেত্রে ($n = 0$): সব বর্ণের আলোর জন্যই অপবর্তন কোণ $\\theta = 0^{\\circ}$ হয়। ফলে সব রঙের আলো কেন্দ্রে একসাথে মিশে গিয়ে একটি সাদা আলোর রেখা বা পট্টি তৈরি করে। অন্যান্য ক্রমের ক্ষেত্রে ($n = 1, 2, 3, \\dots$): যৌগিক আলোতে (যেমন সাদা আলো) বিভিন্ন তরঙ্গদৈর্ঘ্যের একাধিক মৌলিক বর্ণ থাকে। যেহেতু বিভিন্ন বর্ণের তরঙ্গদৈর্ঘ্য আলাদা (যেমন: বেগুনি আলোর তরঙ্গদৈর্ঘ্য সবচেয়ে কম এবং লাল আলোর সবচেয়ে বেশি), তাই সমীকরণ অনুযায়ী তাদের অপবর্তন কোণও ($\\theta$) ভিন্ন ভিন্ন হয়। এর ফলে কেন্দ্রীয় চরমের দুই পাশে যৌগিক আলোটি তার উপাদান বর্ণগুলোতে ভেঙে যায় এবং মৌলিক বর্ণের পৃথক পৃথক ডোরা বা বর্ণালী (Spectrum) তৈরি করে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t6:q14",
          "sourceTag": "JU A 17-18 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "অপবর্তন ও অপবর্তন গ্রেটিং"
        },
        {
          "typeId": 20706,
          "prompt": "একটি একক চিরের দরুন ফ্রনহফার অপবর্তন পরীক্ষায় $560\\text{ nm}$ তরঙ্গদৈর্ঘ্যের আলো ব্যবহার করা হল। প্রথম ক্রমের অন্ধকার পট্টির জন্য অপবর্তন কোণ নির্ণয় কর । [চিড়ের বেধ $= 0.2\\text{ mm}$]",
          "options": [
            "$1.16^\\circ$",
            "$0.16^\\circ$",
            "$0.12^\\circ$",
            "$0.18^\\circ$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "$d\\sin\\theta=n\\lambda \\Rightarrow \\theta=\\sin^{-1}\\left(\\frac{n\\lambda}{d}\\right)=\\sin^{-1}\\left(\\frac{1\\times 560\\times 10^{-9}}{0.2\\times 10^{-3}}\\right)=0.16^\\circ$",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t6:q15",
          "sourceTag": "DU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "অপবর্তন ও অপবর্তন গ্রেটিং"
        },
        {
          "typeId": 20706,
          "prompt": "যে সকল অপবর্তনের ক্ষেত্রে প্রতিবন্ধক হতে 'উৎস ' বা 'পর্দা' বা উভয়েই সসীম দূরত্বে থাকে তাদের কী বলা হয়?",
          "options": [
            "ফ্রেনেল শ্রেণী অপবর্তন",
            "ইয়ং গঠনমূলক ব্যতিচার",
            "ফ্রনহফার শ্রেণী অপবর্তন",
            "ধ্বংসাত্বক ব্যতিচার"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "ফ্রেনেল শ্রেণী অপবর্তন: যখন উৎস এবং পর্দা তাদের মধ্যবর্তী বাধা হতে অল্প দূরত্বের মধ্যে অবস্থান করে তখন ঐ বাধার জন্যে পর্দায় আলোকের যে অপবর্তন পরিলক্ষিত হবে তাকে ফ্রেনেল শ্রেণী অপবর্তন বলে। ফ্রনহফার শ্রেণী অপবর্তন: যখন উৎস এবং পর্দা তাদের মধ্যবর্তী বাধা হতে অসীম দূরত্বে অবস্থান করে তখন ঐ বাধার জন্যে পর্দায় যে অপবর্তন পরিলক্ষিত হবে তাকে ফ্রনহফার শ্রেণী অপবর্তন বলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t6:q16",
          "sourceTag": "JU A 16-17 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "অপবর্তন ও অপবর্তন গ্রেটিং"
        },
        {
          "typeId": 20706,
          "prompt": "একটি সমতল নিঃসরণ গ্রেটিং এ $600\\times 10^{-9}\\text{ m}$ তরঙ্গদৈর্ঘ্যের আলোক রশ্মি প্রথম ক্রমে $30^\\circ$ কোণে অপবর্তিত হলে গ্রেটিং এর প্রতি মিটারে রেখার সংখ্যা কত?",
          "options": [
            "$6.25\\times 10^5\\text{ m}^{-1}$",
            "$8.0\\times 10^5\\text{ m}^{-1}$",
            "$7.85\\times 10^5\\text{ m}^{-1}$",
            "$8.33\\times 10^5\\text{ m}^{-1}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "গ্রিটিং সমীকরণটি হলো: $d \\sin \\theta = n\\lambda$, যেখানে $d$ হলো গ্রিটিং উপাদানের প্রস্থ। $d = \\frac{n\\lambda}{\\sin \\theta} = \\frac{1 \\times 600 \\times 10^{-9}}{\\sin(30^\\circ)} = \\frac{600 \\times 10^{-9}}{0.5} = 1200 \\times 10^{-9}\\text{ m}$। প্রতি মিটারে রেখার সংখ্যা ($N$) হলো $N = \\frac{1}{d} = \\frac{1}{1200 \\times 10^{-9}} = \\frac{1}{1.2 \\times 10^{-6}} \\approx 8.33 \\times 10^5\\text{ per meter}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t6:q17",
          "sourceTag": "DU A 06-07",
          "formulaIndex": 0,
          "formulaLabel": "অপবর্তন ও অপবর্তন গ্রেটিং"
        },
        {
          "typeId": 20706,
          "prompt": "সমান্তরাল সাদা আলোক রশ্মি সমতল অপবর্তন গ্রেটিং এর উপর লম্বভাবে আপতিত হলে, আপতিত আলোক রশ্মি বিভিন্ন রঙের বর্ণালি সৃষ্টি করে-এর মধ্যে যে রঙটি সবচেয়ে বেশি বেঁকে যায় সেটি হচ্ছে—",
          "options": [
            "বেগুণী",
            "হলুদ",
            "লাল",
            "কমলা"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "সমান্তরাল সাদা আলোক রশ্মি সমতল অপবর্তন গ্রেটিং (Diffraction Grating)-এর উপর লম্বভাবে আপতিত হলে লাল (Red) রঙের আলো সবচেয়ে বেশি বেঁকে যায়। কারণ: অপবর্তন গ্রেটিংয়ের ক্ষেত্রে অপবর্তন কোণ ($\\theta$) এবং আলোর তরঙ্গদৈর্ঘ্য ($\\lambda$) মধ্যে সম্পর্ক হলো $d\\sin\\theta = n\\lambda$। সমীকরণ থেকে দেখা যায়, অপবর্তন কোণ $\\theta$ সরাসরি তরঙ্গদৈর্ঘ্য $\\lambda$-এর সমানুপাতিক ($\\sin\\theta \\propto \\lambda$)। দৃশ্যমান সাদা আলোর উপাদানগুলোর মধ্যে লাল আলোর তরঙ্গদৈর্ঘ্য সবচেয়ে বেশি ($\\lambda_{\\text{red}} \\approx 700\\text{ nm}$), তাই লাল আলোর অপবর্তন কোণ ($\\theta$) সবচেয়ে বেশি হয় এবং লাল আলো সবচেয়ে বেশি বেঁকে যায়। অন্যদিকে বেগুনি আলোর তরঙ্গদৈর্ঘ্য সবচেয়ে কম হওয়ায় তা সবচেয়ে কম বেঁকে যায়। (নোট: প্রিজমের ক্ষেত্রে আলোর প্রতিসরণের জন্য বেগুনি আলো সবচেয়ে বেশি বাঁকে, কিন্তু অপবর্তন গ্রেটিংয়ের ক্ষেত্রে ব্যতিচার ও অপবর্তনের নিয়মে লাল আলো সবচেয়ে বেশি বাঁকে।)",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t6:q18",
          "sourceTag": "DU A 05-06",
          "formulaIndex": 0,
          "formulaLabel": "অপবর্তন ও অপবর্তন গ্রেটিং"
        },
        {
          "typeId": 20706,
          "prompt": "নিচের কোন ধর্মটি শব্দ এবং আলোর ক্ষেত্রে প্রযোজ্য নয়?",
          "options": [
            "প্রতিসরণ",
            "সমবর্তন",
            "অপবর্তন",
            "ব্যতিচার"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "অপবর্তন ও অপবর্তন গ্রেটিং",
            "whyThisValue": "আলোর ক্ষেত্রে প্রতিফলন, প্রতিসরণ, ব্যতিচার ও অপবর্তন ধর্মগুলো প্রযোজ্য হলেও সমবর্তন ধর্মটি প্রযোজ্য নয়, কারণ শব্দ তরঙ্গ অনুদৈর্ঘ্য তরঙ্গ এবং সমবর্তন শুধুমাত্র অনুপ্রস্থ তরঙ্গের (যেমন আলো) ক্ষেত্রেই প্রযোজ্য। ব্যাখ্যায় ভাষাগত ত্রুটি রয়েছে! শুরুতে আলোর ক্ষেত্রে ... সমবর্তন ধর্মটি প্রযোজ্য নয় লেখা হয়েছে, যা ভুল। সঠিক বক্তব্য হলো: শব্দের ক্ষেত্রে সমবর্তন ধর্মটি প্রযোজ্য নয় (কারণ শব্দ অনুদৈর্ঘ্য তরঙ্গ; আলো অনুপ্রস্থ তরঙ্গ হওয়ায় আলোর ক্ষেত্রে সমবর্তন প্রযোজ্য)। মূল উত্তর খ) সমবর্তন সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch07-physical-optics:t6:q19",
          "sourceTag": "DU A 00-01",
          "formulaIndex": 0,
          "formulaLabel": "অপবর্তন ও অপবর্তন গ্রেটিং"
        }
      ]
    }
  ]
};
