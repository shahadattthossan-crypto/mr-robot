import type { FullBankChapterData } from "./types";

export const FULL_BANK_P2_CH01_THERMODYNAMICS: FullBankChapterData = {
  "subject": "physics",
  "paper": 2,
  "chapterNumber": 1,
  "chapterId": "p2-ch01-thermodynamics",
  "chapterNameBn": "তাপগতিবিদ্যা",
  "sourceKind": "full-md",
  "totalMcqCount": 215,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "p2-ch01-thermodynamics:t1",
      "title": "তাপমাত্রা পরিমাপ",
      "questions": [
        {
          "typeId": 20101,
          "prompt": "1000°C তাপমাত্রার অধিক তাপমাত্রা পরিমাপক যন্ত্রের নাম কি?",
          "options": [
            "ক্যালরিমিটার",
            "পারদ থার্মোমিটার",
            "পাইরোমিটার",
            "অ্যালকোহল থার্মোমিটার"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "পাইরোমিটার একটি তাপমাত্রা পরিমাপক যন্ত্র যা অত্যন্ত উচ্চ তাপমাত্রা (১০০০⁰ C বা তার বেশি) পরিমাপ করতে সক্ষম।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q1",
          "sourceTag": "FET 23-24",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "একটি ত্রুটিপূর্ণ থার্মোমিটার সাধারণ বায়ু চাপে গলিত বরফে 4°C এবং শুষ্ক বাষ্পে 98℃ পাঠ দেয়। থার্মোমিটারটি 51℃ পাঠ দিলে এর প্রকৃত পাঠ কত °C ?",
          "options": [
            "50",
            "55",
            "5.0",
            "0.5"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "ত্রুটিপূর্ণ থার্মোমিটারের অঙ্ক সমাধানে আমরা নিচের সূত্রটি ব্যবহার করতে পারি: $$\\frac{C-0}{100-0} = \\frac{X-LFP}{UFP-LFP}$$ এখানে:",
            "steps": [
              "C - সেলসিয়াস স্কেলে প্রকৃত পাঠ (যা আমাদের বের করতে হবে)",
              "X - ত্রুটিপূর্ণ থার্মোমিটারের পাঠ - 51°C",
              "LFP (Lower Fixed Point) - বরফ বিন্দু - 4°C",
              "UFP (Upper Fixed Point) - বাষ্প বিন্দু - 98°C মানগুলো সূত্রে বসিয়ে পাই: $$\\frac{C}{100} = \\frac{51-4}{98-4}$$ $$\\frac{C}{100} = \\frac{47}{94}$$ আমরা জানি, $47 \\times 2 = 94$, তাই: $$\\frac{C}{100} = \\frac{1}{2}$$ ৪. চূড়ান্ত মান: $$C = \\frac{100}{2} \\Rightarrow C = 50$$"
            ]
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q2",
          "sourceTag": "KhU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "কোন তাপমাত্রা সেন্টিগ্রেড স্কেল ও ফারেনহাইট স্কেলে সমান?",
          "options": [
            "$-40^{\\circ}$",
            "$40^{\\circ}$",
            "$0^{\\circ}$",
            "$100^{\\circ}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "$$\\frac{C}{5} = \\frac{F-32}{9} \\Rightarrow \\frac{x}{5} = \\frac{x-32}{9} \\Rightarrow x = -40^{\\circ}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q3",
          "sourceTag": "BUP FST 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "কোন তাপমাত্রায় ফারেনহাইট স্কেলের মান সেলসিয়াস স্কেলের মান থেকে 10° বেশি হবে ?",
          "options": [
            "-27.5° C",
            "-27.5° F",
            "27.5° C",
            "27.5° F"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "(a) ; $\\frac{\\mathrm{C}}{5}=\\frac{\\mathrm{F}-32}{9}$ $\\frac{\\mathrm{x}}{5}=\\frac{\\mathrm{x}+10-32}{9} \\therefore \\mathrm{x}=-27.5^{\\circ} \\mathrm{C}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q4",
          "sourceTag": "BUET 5-6, GST A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "বরফ ও স্টিম বিন্দুতে একটি রোধ থার্মোমিটারের রোধ যথাক্রমে $2.5 \\Omega$ এবং $3 \\Omega$ পাওয়া গেলো। যে তাপমাত্রায় রোধ $10 \\Omega$ পাওয়া যায় তার মান হবে-",
          "options": [
            "$25^{\\circ}\\text{C}$",
            "$100^{\\circ}\\text{C}$",
            "$1500^{\\circ}\\text{C}$",
            "$3000^{\\circ}\\text{C}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "$$\\frac{\\theta - \\theta_{\\text{ice}}}{\\theta_{\\text{steam}} - \\theta_{\\text{ice}}} = \\frac{R_{\\theta} - R_{\\text{ice}}}{R_{\\text{steam}} - R_{\\text{ice}}}$$ $$\\implies \\frac{\\theta - 0}{100 - 0} = \\frac{10 - 2.5}{3 - 2.5} \\implies \\theta = 1500^{\\circ}\\text{C}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q5",
          "sourceTag": "JU A 24-25 SET-2",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "কোন তাপমাত্রায় সেলসিয়াস ও ফারেনহাইট স্কেলে একই পাঠ পাওয়া যাবে?",
          "options": [
            "– 40°",
            "40°",
            "4°",
            "– 30°"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "মনে করি নির্ণেয় তাপমাত্রা $=x$ $\\therefore$ আমরা পাই, $\\frac{C}{5}=\\frac{F-32}{9}\\ldots(i)$ এখানে, $\\mathrm{C}=\\mathrm{F}=x$ $\\therefore$ সমীকরণ (i) হতে আমরা পাই, $\\frac{x}{5}=\\frac{x-32}{9}$ $$\\begin{array}{l} 9 x=5 x-160 \\\\ 9 x-5 x=-160 \\\\ 4 x=-160 \\ \\therefore \\quad x=\\frac{-160}{4}=-40^{\\circ} \\\\ -40^{\\circ} \\mathrm{C} -40^{\\circ} \\mathrm{F} \\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q6",
          "sourceTag": "তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "কোন তাপমাত্রায় ফারেনহাইট ও কেলভিন স্কেলে একই পাঠ পাওয়া যায়?",
          "options": [
            "$-40$",
            "$10^\\circ $",
            "$287.13^\\circ $",
            "$574.25^\\circ $"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "$$\\begin{aligned} & \\frac{F-32}{9}=\\frac{k-273}{5} \\ \\Rightarrow & \\frac{x-32}{9}=\\frac{x-273}{5} \\ \\Rightarrow & 5 x-160=9 x-2457 \\ \\Rightarrow & 4 x=2297 \\ \\Rightarrow & x=574.25 \\mathrm{~F}\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q7",
          "sourceTag": "ইসহাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "এমন একটি তাপমাত্রা যার মান সেলসিয়াস ও ফারেনহাইট স্কেলে এক হয়-",
          "options": [
            "-50°",
            "-40°",
            "-60°",
            "-30°"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "$$\\begin{aligned} \\frac{x}{5} & =\\frac{x-32}{9} \\ \\Rightarrow x & =-40^{\\circ}\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q8",
          "sourceTag": "BUP FST 17-18",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "একটি ত্রুটিপূর্ণ থার্মোমিটার প্রমাণ চাপে গলিত বরফে 2°C এবং শুষ্ক বাষ্পে 98°C পাঠ দেয়। থার্মোমিটারটি যখন 30°C পাঠ দেয় তখন প্রকৃত তাপমাত্রা-",
          "options": [
            "8.17°C",
            "29.16°C",
            "18.16°C",
            "0°C"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "$$\\frac{\\mathrm{C}-0}{100-0}=\\frac{30-2}{98-2} \\therefore \\mathrm{C}=29.1667^{\\circ} \\mathrm{C}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q9",
          "sourceTag": "BUP FST 17-18",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "তাপমাত্রা সেলসিয়াস স্কেলে 5° পরিবর্তন হলে ফারেনহাইট স্কেলে পরিবর্তন হবে.........।",
          "options": [
            "41°",
            "5°",
            "37°",
            "9°"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "$$\\begin{aligned} \\frac{\\Delta C}{5} & =\\frac{\\Delta F}{9} \\ \\Delta F & =\\frac{5 \\times 9}{5} =9\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q10",
          "sourceTag": "CU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "কোন তাপমাত্রা সেন্টিগ্রেড স্কেল ও ফারেনহাইট স্কেলে সমান?",
          "options": [
            "-40°",
            "40°",
            "0°",
            "100°"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "ধরি, তাপমাত্রা $=x; \\therefore C=F=x$ $$\\therefore\\frac{C}{5}=\\frac{F-32}{9} \\Rightarrow \\frac{x}{5}=\\frac{x-32}{9}\\Rightarrow x=-40^\\circ $$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q11",
          "sourceTag": "DU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "পানির হিমাঙ্ক কত ?",
          "options": [
            "0°F",
            "32°F",
            "212°F",
            "100°F"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "পানির হিমাঙ্ক 0°C বা 273 K বা 32°F এবং স্ফুটনাংক 100°C বা 373 K বা 212°F",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q12",
          "sourceTag": "CU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "একটি কক্ষে গরম পানিপূর্ণ একটি পাত্র রাখা হল । এটি 80°C থেকে 75°C এ শীতল হতে $T_1$ সেকেন্ড, 75°C থেকে 70°C এ শীতল হতে $T_2$ সেকেন্ড এবং 70°C থেকে 65°C এ শীতল হতে $T_3$ সেকেন্ড লাগলে, নিচের কোন রাশিটি সঠিক ?",
          "options": [
            "$T_{1}<T_{2}<T_{3}$",
            "$T_1>T_2>T_3$",
            "$T_1>T_3$",
            "$T_1=T_3$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "নিউটনের শীতলীকরণের সূত্রানুসারে, শীতলীকরণের হার তাপমাত্রার পার্থক্যের সমানুপাতিক। $$\\frac{80-75}{80}<\\frac{75-70}{75}<\\frac{70-65}{70}=\\mathrm{T}{1}<\\mathrm{T}{2}<\\mathrm{T}_{3}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q13",
          "sourceTag": "CU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "একটি রোধ থার্মোমিটারের রোধ 0°C তাপমাত্রায় 8 ohm এবং 100°C তাপমাত্রায় 20 ohm. থার্মোমিটারটিকে একটি চুল্লিতে স্থাপন করলে এর রোধ হয় 32 ohm. চুল্লির তাপমাত্রা কত?",
          "options": [
            "150°C",
            "200°C",
            "250°C",
            "300°C"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "$$\\begin{aligned} & \\frac{\\theta-\\theta_{m}}{\\theta_{B}-\\theta_{m}}=\\frac{R-R_{0}}{R_{100}-R_{0}} \\ \\Rightarrow & \\frac{\\theta}{100}=\\frac{32-8}{20-8} \\ \\Rightarrow & \\theta=200^{\\circ} \\mathrm{C}\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q14",
          "sourceTag": "RU C 19-20 (Group-1)",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "ফারেনহাইট স্কেলে তাপমাত্রা 212°F হলে সেলসিয়াস স্কেলে এর মান কত?",
          "options": [
            "100°C",
            "32°C",
            "212°C",
            "0°C"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "$$\\frac{C}{5}=\\frac{F-32}{9} \\Rightarrow \\frac{C}{5}=\\frac{212-32}{9} \\Rightarrow C=100^{\\circ} \\mathrm{C}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q15",
          "sourceTag": "CU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "কোন তাপমাত্রায় সেলসিয়াস ও ফারেনহাইট স্কেলে একই পাঠ পাওয়া যায়?",
          "options": [
            "$-40^\\circ $",
            "$-45^\\circ $",
            "$80^\\circ $",
            "$-80^\\circ $"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "$$\\frac{C}{5}=\\frac{F-32}{9} \\Rightarrow \\frac{x}{5}=\\frac{x-32}{9} \\Rightarrow x=-40^{\\circ} \\mathrm{c}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q16",
          "sourceTag": "CU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "127°C উষ্ণতায় মান পরম স্কেলে-",
          "options": [
            "297 K",
            "146 K",
            "273 K",
            "400 K"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "সেলসিয়াস ও কেলভিন স্কেলের সম্পর্ক, $\\mathrm{t}^{\\circ} \\mathrm{c}=(273+\\mathrm{t}) \\mathrm{k}$ $$\\therefore 127^{\\circ} \\mathrm{C}=(273+127) \\mathrm{k}=400 \\mathrm{k}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q17",
          "sourceTag": "CU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "কোন তাপমত্রা সেন্টিগ্রেড ও ফারেনহাইট স্কেলে কত হয়?",
          "options": [
            "-২৫°",
            "-৪০°",
            "-২৭°",
            "৪৫°"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "মনে করি, নির্ণেয় তাপমাত্রা X $$\\begin{aligned} \\frac{C}{5}=\\frac{F-32}{9} & \\Rightarrow \\frac{x}{5}=\\frac{x-32}{9} \\Rightarrow 9 x-5 x=-160 \\\\ & \\Rightarrow 4 x=-160 \\Rightarrow x=-40^{\\circ} C \\text{ or }-40^{\\circ} F \\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q18",
          "sourceTag": "CU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "ফারেনহাইট স্কেলের কোন তাপমাত্রা সেন্ট্রিগ্রেড স্কেলের পাঠের তিনগুণ হবে?",
          "options": [
            "20",
            "40",
            "60",
            "80"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "$$\\begin{aligned} & \\frac{x / 3}{5}=\\frac{x-32}{9} \\ \\Rightarrow 9 x & =15 x-480 \\ \\Rightarrow 6 x & =480 \\ \\Rightarrow & x=80^{\\circ} \\mathrm{F}\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q19",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "একটি ত্রুটিপূর্ণ থার্মোমিটার সাধারণ বায়ুচাপে গলিত বরফে 2⁰C এবং শুস্ক বাস্পে 96⁰C পাঠ দেয়। থার্মোমিটারটি 49⁰C পাঠ দিলে কেলভিন স্কেলে তাপমাত্রা কত?",
          "options": [
            "323K",
            "273K",
            "223K",
            "332K"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "$$\\begin{aligned} & \\frac{49-2}{96-2}=\\frac{x-0}{100-0}\\Rightarrow 47\\times 100=94x \\ \\Rightarrow & x=50^{\\circ} \\mathrm{C} \\\\ K & =50+273 =323 \\mathrm{k}\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q20",
          "sourceTag": "RU C 15-16",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "ফারেনহাইট স্কেলে পানির ত্রৈধবিন্দুর তাপমাত্রা হল-",
          "options": [
            "$0^\\circ  F$",
            "$32^\\circ  F$",
            "$273^\\circ  F$",
            "$273.16^\\circ  F$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "ফারেহাইট স্কেলে পানির ত্রৈধবিন্দুর তাপমাত্রা হলো $0^\\circ C = 273.16\\text{ K} = 32^\\circ F$। ত্রৈধবিন্দু : একটি নির্দিষ্ট চাপে যে তাপমাত্রায় কোনো পদার্থ কঠিন, তরল ও বায়বীয়রূপে সাম্যাবস্থায় থাকে তাকে ঐ পদার্থের ত্রৈধবিন্দু বলে। যেহেতু কেবলমাত্র একটি নির্দিষ্ট চাপে ও একটি নির্দিষ্ট তাপমাত্রায় পদার্থ কঠিন, তরল ও বায়বীয়রূপে সাম্যাবস্থায় থাকতে পারে সে কারণে তাপমাত্রার স্কেল নির্ধারণের জন্য ত্রৈধবিন্দু (triple point) বিশেষ উপযোগী। 1954 সালে অনুষ্ঠিত আন্তর্জাতিক ওজন ও পরিমাপ সংস্থার অধিবেশনে তাই তাপমাত্রা পরিমাপের জন্য পানির ত্রৈধবিন্দুকে একটি মাত্র স্থিরবিন্দু হিসেবে নির্বাচন করা হয়। পানির ত্রৈধবিন্দু (Triple point of water) : $4.58\\text{ mm}$ পারদস্তম্ভ চাপে যে তাপমাত্রায় বিশুদ্ধ বরফ, পানি ও জলীয়বাষ্প একটি তাপীয় সাম্যাবস্থায় থাকে তাকে পানির ত্রৈধবিন্দু বলে। পানির ত্রৈধবিন্দুর তাপমাত্রা নির্ধারণ করা হয়েছে, $T_{tr} = 273.16\\text{ K}$, এখানে $\\text{K}$ অর্থাৎ কেলভিন হচ্ছে এসআই পদ্ধতিতে তাপমাত্রার একক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q21",
          "sourceTag": "DIN.B 17, JU A 18-19 SET A",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "উষ্ণতামিতি ধর্ম সম্পন্ন বস্তু দিয়ে প্রধানত তৈরী হয়-",
          "options": [
            "ক্যালরিমিটার",
            "থার্মোমিটার",
            "বাষ্পইঞ্জিন",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "থার্মোমিটার: পদার্থের উষ্ণতামিতি ধর্ম ব্যবহার করে তাপমাত্রা নিৰ্ণায়ক যন্ত্ৰ।",
            "steps": [
              "ক্যালরিমিটার: রাসায়নিক বিক্রিয়ায় উৎপন্ন তাপ নির্ণায়ক যন্ত্র। ক্যালরিমিটারের একটি অংশ থার্মোমিটার।"
            ]
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q22",
          "sourceTag": "JU A 17-18 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "সেলসিয়াস ও ফারেনহাইট তাপমাত্রার মধ্যকার সম্পর্ক কোনটি?",
          "options": [
            "5 × °C = 9 × (°F - 32)",
            "5 × 9°F = 9°C - 32",
            "°F = (°C × 1.8) + 32",
            "°C = (°F / 1.8) - 32"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "$$\\begin{array}{l}\\frac{c}{5}=\\frac{F-32}{9} \\ \\Rightarrow(c \\times 1.8)+32=F\\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q23",
          "sourceTag": "RU C 10-11",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "কোন তাপমাত্রায় সেলসিয়াস ও কেলভিন স্কেলে একই মান পাওয়া যায়?",
          "options": [
            "-273°",
            "275°",
            "0°",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "$$\\begin{aligned} \\frac{c}{5} & =\\frac{k-273}{5} \\ \\Rightarrow \\quad x & =x-273 \\ \\Rightarrow \\quad 0 & =-273\\end{aligned}$$ দেখা যাচ্ছে যে, রাশিতে x এর মাত্রা থাকছে না। তাই তাদের একই মান সম্ভব নয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q24",
          "sourceTag": "RU H 14-15",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "পানির ত্রৈধবিন্দুর তাপমাত্রার 1/273.16 কে কী বলে?",
          "options": [
            "1°C",
            "পরম শূন্য",
            "1°K",
            "1K"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "পানির ত্রৈধ বিন্দুর তাপমাত্রা $=273.16 \\mathrm{~K}$ পানির ত্রৈধ বিন্দুর তাপমাত্রার $\\frac{1}{273.16}$ কে $1 \\mathrm{~K}$ বলা হয়। SI পদ্ধতিতে কেলভিনের চিহ্ন K (ডিগ্রি চিহ্ন ছাড়া, 1°K নয়; সঠিক উত্তর ঘ) 1K)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q25",
          "sourceTag": "JU A 13-14 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "কোন স্থানের তাপমাত্রা সেলসিয়াস স্কেলে শূণ্য ডিগ্রী হলে ঐ স্থানের তাপমাত্রা কেলভিন স্কেলে কত?",
          "options": [
            "-173 K",
            "-273 K",
            "173 K",
            "273 K"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "$$\\begin{aligned} C & =k-273 \\\\ k & =0+273 = 273k\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q26",
          "sourceTag": "RU H 11-12",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "যে তাপমাত্রায় বরফ, পানি ও জলীয়বাষ্প সহ অবস্থানে থাকে তাকে বলে-",
          "options": [
            "ত্রৈধ বিন্দু",
            "শিশিরাঙ্ক",
            "কুরি বিন্দু",
            "পরম তাপমাত্রা"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "যে তাপমাত্রায় বরফ, পানি ও জলীয়বাষ্প সহাবস্থানে থাকে তাকে পানির ত্রৈধ বিন্দু বলে। ৪.৫৮ mmhg চাপে এবং ২৭৩.১৬ K তাপমাত্রায় বিশুদ্ধ বরফ, বিশুদ্ধ পানি এবং সম্পৃক্ত জলীয় বাষ্প একই তাপীয় সাম্যাবস্থায় থাকতে পারে। ঐ চাপ ও তাপমাত্রাকে পানির ত্রৈধ বিন্দু বলে। পানির ত্রৈধ বিন্দুর তাপমাত্রা 273.16 কেলভিন।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q27",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "কোন তাপমাত্রায় সেলসিয়াস ও ফারেনহাইট স্কেল একই পাঠ দিবে?",
          "options": [
            "- 40° C",
            "- 32° C",
            "180° C",
            "40° C"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "$$\\begin{aligned} \\frac{x}{5} & =\\frac{x-32}{9} \\ \\Rightarrow x & =-40^{\\circ}\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q28",
          "sourceTag": "RU F 14-15",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "ফারেনহাইট স্কেলে কোনো বস্তুর তাপমাত্রা 50°F হলে কেলভিন স্কেলে উক্ত বস্তুর তাপমাত্রা কত?",
          "options": [
            "276 K",
            "283 K",
            "293 K",
            "298 K"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "$$\\begin{array}{l}\\frac{K-273}{5}=\\frac{F-32}{9} \\ \\Rightarrow \\frac{K-273}{5}=\\frac{50-32}{9} \\Rightarrow K=283 K\\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q29",
          "sourceTag": "DU A 05-06",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "ফারেনহাইট স্কেলে কোন বস্তুর তাপমাত্রা 50°F হলে কেলভিন স্কেলে উক্ত বস্তুর তাপমাত্রা কত?",
          "options": [
            "273K",
            "373K",
            "283K",
            "383K"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "$$K = \\left\\{ \\frac{(50 - 32)}{9} \\times 5 \\right\\} + 273 = 283 \\text{ K}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q30",
          "sourceTag": "RU F 12-13",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "68°F তাপমাত্রা কত ডিগ্রী সেলসিয়াসের সমান?",
          "options": [
            "24°",
            "32°",
            "10°",
            "20°"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "$$\\begin{aligned} \\frac{C}{5} & =\\frac{68-32}{9} \\ \\Rightarrow C & =20^{\\circ}C\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q31",
          "sourceTag": "RU F 11-12",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "ফারেনহাইট স্কেলে কোন বস্তুর তাপমাত্রা 50°F হলে কেলভিন স্কেলে ওই তাপমাত্রা হবে।",
          "options": [
            "273K",
            "283K",
            "290K",
            "300K"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "ফারেনহাইট স্কেলে 50°F তাপমাত্রাকে কেলভিন স্কেলে রূপান্তর করতে, আমরা ফারেনহাইট ও কেলভিন স্কেলের সম্পর্ক ব্যবহার করব: $$\\frac{F-32}{9} = \\frac{K-273}{5}$$ এখানে $F = 50$ বসিয়ে পাই: $$\\frac{50-32}{9} = \\frac{K-273}{5} \\Rightarrow \\frac{18}{9} = \\frac{K-273}{5} \\Rightarrow 2 = \\frac{K-273}{5}$$ $$2 \\times 5 = K-273 \\Rightarrow 10 = K-273 \\Rightarrow K = 273 + 10 = 283$$ সুতরাং, 50°F তাপমাত্রা কেলভিন স্কেলে 283 K হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q32",
          "sourceTag": "DU A 02-03",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        },
        {
          "typeId": 20101,
          "prompt": "কোন তরলীকৃত গ্যাসের তাপমাত্রা 5K । সেলসিয়াস স্কেলে তাপমাত্রা কত?",
          "options": [
            "265°C",
            "-300°C",
            "450°C",
            "-268°C"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তাপমাত্রা পরিমাপ",
            "whyThisValue": "$$\\begin{aligned} C & =K-273 \\\\ & =5-273 =-268^{\\circ} \\mathrm{C}\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t1:q33",
          "sourceTag": "RU G 13-14",
          "formulaIndex": 0,
          "formulaLabel": "তাপমাত্রা পরিমাপ"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "p2-ch01-thermodynamics:t2",
      "title": "শক্তির সংরক্ষণশীলতা",
      "questions": [
        {
          "typeId": 20102,
          "prompt": "$100\\text{ ms}^{-1}$ বেগের একটি ধাতব বুলেটকে থামিয়ে দেওয়ার ফলে সমস্ত গতিশক্তি তাপে রূপান্তরিত হলে বুলেটটির তাপমাত্রা কত বৃদ্ধি পাবে? ধাতুটির আপেক্ষিক তাপ $200\\text{ Jkg}^{-1}\\text{K}^{-1}$।",
          "options": [
            "$100\\text{ K}$",
            "$50\\text{ K}$",
            "$400\\text{ K}$",
            "$25\\text{ K}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "শক্তির সংরক্ষণশীলতা",
            "whyThisValue": "প্রদত্ত মানসমূহ: বুলেটের বেগ, $v = 100\\text{ ms}^{-1}$ ধাতুটির আপেক্ষিক তাপ, $S = 200\\text{ Jkg}^{-1}\\text{K}^{-1}$ তাপমাত্রার বৃদ্ধি, $\\Delta T = ?$ সূত্র: গতিশক্তি তাপে রূপান্তরিত হওয়ায়, $$\\frac{1}{2} mv^2 = mS\\Delta T$$ সমাধান: উভয় পক্ষ থেকে ভর $m$ বাদ দিয়ে পাই, $$\\frac{1}{2} v^2 = S\\Delta T \\Rightarrow \\Delta T = \\frac{v^2}{2S}$$ মান বসিয়ে পাই, $$\\Delta T = \\frac{(100\\text{ ms}^{-1})^2}{2 \\times 200\\text{ Jkg}^{-1}\\text{K}^{-1}} = \\frac{10000\\text{ m}^2\\text{s}^{-2}}{400\\text{ Jkg}^{-1}\\text{K}^{-1}} = 25\\text{ K}$$ সুতরাং, বুলেটটির তাপমাত্রা $25\\text{ K}$ বৃদ্ধি পাবে। সঠিক উত্তর: (D) $25\\text{ K}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t2:q1",
          "sourceTag": "JU 25-26 (A Unit-Set Q)",
          "formulaIndex": 0,
          "formulaLabel": "শক্তির সংরক্ষণশীলতা"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "p2-ch01-thermodynamics:t3",
      "title": "তাপগতিবিদ্যার প্রথম সূত্র",
      "questions": [
        {
          "typeId": 20103,
          "prompt": "যদি কোন সিস্টেম 50 J শক্তি পরিবেশ থেকে শোষণ করে 20 J কাজ করে। তাহলে সেই সিস্টেমের অভ্যন্তরীণ শক্তির পরিবর্তন কত?",
          "options": [
            "$20 \\text{ J}$",
            "$30 \\text{ J}$",
            "$50 \\text{ J}$",
            "$70 \\text{ J}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপগতিবিদ্যার প্রথম সূত্র",
            "whyThisValue": "$\\Delta Q = \\Delta U + \\Delta W \\Rightarrow 50 = \\Delta U + 20 \\therefore \\Delta U = 30 \\text{ J}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t3:q1",
          "sourceTag": "BUP FST 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতিবিদ্যার প্রথম সূত্র"
        },
        {
          "typeId": 20103,
          "prompt": "গ্যাসের অভ্যন্তরীণ শক্তি নির্ভর করে-",
          "options": [
            "চাপের ওপর",
            "তাপমাত্রার ওপর",
            "আয়তনের ওপর",
            "সবগুলোর ওপর"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপগতিবিদ্যার প্রথম সূত্র",
            "whyThisValue": "গ্যাসের অভ্যন্তরীণ শক্তি নির্ভর করে তাপমাত্রার ওপর। আদর্শ গ্যাসের অভ্যন্তরীণ শক্তি শুধুমাত্র তাপমাত্রার উপর নির্ভর করে, চাপ বা আয়তনের উপর নির্ভর করে না। এটিকে মেয়ারের প্রকল্প বলা হয়। বাস্তব গ্যাসের ক্ষেত্রে, আন্তঃআণবিক বলের কারণে অভ্যন্তরীণ শক্তি তাপমাত্রা ছাড়াও চাপ ও আয়তনের উপর কিছুটা নির্ভর করতে পারে, তবে মূল প্রভাবক হলো তাপমাত্রা।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t3:q2",
          "sourceTag": "KhU B Unit 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতিবিদ্যার প্রথম সূত্র"
        },
        {
          "typeId": 20103,
          "prompt": "সিলিন্ডারে আবদ্ধ গ্যাসের চাপ 500 Pa স্থির রেখে সিস্টেমে 1000 J তাপশক্তি সরবরাহ করা হলে সিস্টেমের আয়তন $2\\text{m}^3$ বৃদ্ধি পেল। সিস্টেমের অভ্যন্তরীণ শক্তির পরিবর্তন কত?",
          "options": [
            "200 J",
            "100 J",
            "-100 J",
            "0 J"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তাপগতিবিদ্যার প্রথম সূত্র",
            "whyThisValue": "প্রদত্ত মানসমূহ: $Q=1000\\ \\text{J},\\quad P=500\\ \\text{Pa},\\quad \\Delta V=2\\ \\text{m}^3$ নির্ণেয়: অভ্যন্তরীণ শক্তির পরিবর্তন $\\Delta U$ ? সূত্র: তাপগতিবিদ্যার প্রথম সূত্র, $\\Delta U=Q-W$ স্থির চাপে গ্যাসের দ্বারা সম্পাদিত কাজ, $W=P\\Delta V$ সমাধান: $W=500\\times 2 = 1000\\ \\text{J}$ অতএব, $\\Delta U=1000-1000 = 0\\ \\text{J}$ সঠিক উত্তর: (ঘ) $0\\ \\text{J}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t3:q3",
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতিবিদ্যার প্রথম সূত্র"
        },
        {
          "typeId": 20103,
          "prompt": "একটি তাপগতীয় সিস্টেমকে দুটি ভিন্ন পথে A অবস্থা থেকে B অবস্থায় নেওয়া হয়। এই দুটি পথের তাপ শোষণ এবং সিস্টেম কর্তৃক কৃত কাজ যথাক্রমে $Q_1$ ও $Q_2$ এবং $W_1$ ও $W_2$ এই প্রক্রিয়ার জন্য কোনটি সঠিক?",
          "options": [
            "$Q_{1}=Q_{2}$",
            "$W_{1}=W_{2}$",
            "$Q_{1}+W_{1}=Q_{2}+W_{2}$",
            "$Q_{1}-W_{1}=Q_{2}-W_{2}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তাপগতিবিদ্যার প্রথম সূত্র",
            "whyThisValue": "সঠিক উত্তর হলো: $Q_1 - W_1 = Q_2 - W_2$ কারণ হলো, তাপগতিবিদ্যার প্রথম সূত্র অনুযায়ী, একটি সিস্টেমের অভ্যন্তরীণ শক্তির পরিবর্তন ($\\Delta U$) হলো তাপ ($Q$) এবং সিস্টেম দ্বারা কৃত কাজের ($W$) পার্থক্য। অর্থাৎ, $\\Delta U = Q - W$। অভ্যন্তরীণ শক্তি একটি অবস্থা-অপেক্ষক। এর অর্থ হলো, সিস্টেমটি কোন পথ অনুসরণ করে একটি অবস্থা থেকে অন্য অবস্থায় গেছে, তার উপর অভ্যন্তরীণ শক্তির পরিবর্তন নির্ভর করে না। এটি শুধুমাত্র প্রাথমিক এবং চূড়ান্ত অবস্থার উপর নির্ভর করে। এই প্রশ্নটিতে, সিস্টেমটিকে দুটি ভিন্ন পথেই A অবস্থা থেকে B অবস্থায় নেওয়া হয়েছে। যেহেতু প্রাথমিক ও চূড়ান্ত অবস্থা একই, তাই উভয় পথেই অভ্যন্তরীণ শক্তির পরিবর্তন সমান হবে। সুতরাং, $\\Delta U_{\\text{path 1}} = Q_1 - W_1$ $\\Delta U_{\\text{path 2}} = Q_2 - W_2$ যেহেতু $\\Delta U_{\\text{path 1}} = \\Delta U_{\\text{path 2}}$, তাই $Q_1 - W_1 = Q_2 - W_2$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t3:q4",
          "sourceTag": "DU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতিবিদ্যার প্রথম সূত্র"
        },
        {
          "typeId": 20103,
          "prompt": "একটি প্রক্রিয়ায় একটি আদর্শ গ্যাসের চাপ দ্বিগুণ করা হয়, যেখানে গ্যাস কর্তৃক ত্যাগকৃত তাপ এর উপর কৃতকাজের সমান। এর ফলে গ্যাসের আয়তনের কী হবে?",
          "options": [
            "দ্বিগুণ হবে",
            "অর্ধেক হবে",
            "অপরিবর্তিত থাকবে",
            "আরো তথ্য প্রয়োজন"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপগতিবিদ্যার প্রথম সূত্র",
            "whyThisValue": "$dQ = dW \\therefore$ সমোষ্ণ প্রক্রিয়া। $$\\therefore \\mathrm{P}{1} \\mathrm{~V}{1}=\\mathrm{P}{2} \\mathrm{~V}{2} \\Rightarrow \\frac{\\mathrm{~V}{2}}{\\mathrm{~V}{1}}=\\frac{\\mathrm{P}{1}}{\\mathrm{P}{2}}=\\frac{1}{2} \\therefore$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t3:q5",
          "sourceTag": "DU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতিবিদ্যার প্রথম সূত্র"
        },
        {
          "typeId": 20103,
          "prompt": "তাপ গতিবিদ্যার প্রথম সূত্র নিচের কোন দুটির মধ্যে সম্পর্ক স্থাপন করে?",
          "options": [
            "বল ও শক্তি",
            "কাজ ও বল",
            "তাপ ও কাজ",
            "তাপ ও বল"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপগতিবিদ্যার প্রথম সূত্র",
            "whyThisValue": "$dQ=(dU+dW) \\rightarrow dQ = dW$ [$dU = 0$] $\\therefore$ ১ম সূত্রমতে তাপ ও কাজ পরস্পর সম্পর্কযুক্ত।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t3:q6",
          "sourceTag": "KhU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতিবিদ্যার প্রথম সূত্র"
        },
        {
          "typeId": 20103,
          "prompt": "শক্তির সংরক্ষণ সূত্রটি তাপগতিবিদ্যার কোন সূত্রের সাহায্যে ব্যাখ্যা করা যায়?",
          "options": [
            "শূন্যতম সূত্র",
            "প্রথম সূত্র",
            "দ্বিতীয় সূত্র",
            "তৃতীয় সূত্র"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপগতিবিদ্যার প্রথম সূত্র",
            "whyThisValue": "তাপগতিবিদ্যার প্রথম সূত্র শক্তির নিত্যতা সূত্রের একটি বিশেষ রূপ। এটি তাপ ও কাজের মধ্যে সম্পর্ক স্থাপন করে। $\\Delta Q = \\Delta U + \\Delta W$; এটি শক্তির সংরক্ষণ সূত্র ছাড়া আর কিছু নয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t3:q7",
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতিবিদ্যার প্রথম সূত্র"
        },
        {
          "typeId": 20103,
          "prompt": "কফির গরম কাপ টেবিলে রাখা আছে। কিছু সময় পরে এটি চারপাশের সাথে একটি তাপীয় ভারসাম্য অর্জন করলে, ঘরের বায়ুর অণুগুলোকে তাপগতিগত ব্যবস্থা হিসেবে বিবেচনা করে নিচের কোনটি সত্য ($U$ অভ্যন্তরীণ শক্তি, $Q$ তাপ শক্তি, $W$ কাজ)?",
          "options": [
            "$\\text{U>0,Q=0}$",
            "$\\text{U>0,W<0}$",
            "$\\text{U>0,Q>0}$",
            "$\\text{U=0,Q>0}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তাপগতিবিদ্যার প্রথম সূত্র",
            "whyThisValue": "যেহেতু কফির কাপ ধীরে ধীরে পরিবেশের সাথে তাপীয় ভারসাম্য অর্জন করে, তাই তাপগতীয় প্রক্রিয়াটি হবে সমোষ্ণ প্রক্রিয়া।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t3:q8",
          "sourceTag": "JU A 22-23 SET-G",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতিবিদ্যার প্রথম সূত্র"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "p2-ch01-thermodynamics:t4",
      "title": "তাপগতীয় প্রক্রিয়াসমূহ",
      "questions": [
        {
          "typeId": 20104,
          "prompt": "রুদ্ধতাপীয় সম্প্রসারণের সময় গ্যাস ঠান্ডা হয়, কারণ-",
          "options": [
            "অন্তঃস্থ শক্তি বৃদ্ধি পায়",
            "অন্তঃস্থ শক্তি হ্রাস পায়",
            "অন্তঃস্থ শক্তি অপরিবর্তিত থাকে",
            "তাপমাত্রা বৃদ্ধি পায়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "রূদ্ধতাপীয় সম্প্রসারণে গ্যাস নিজে কাজ করে। যেহেতু সিস্টেম থেকে কোনো তাপ বাইরে যায় না এবং বাইরে থেকে কোনো তাপ সিস্টেমে আসে না, তাই কাজ করার জন্য প্রয়োজনীয় শক্তি গ্যাসের অন্তঃস্থ শক্তি থেকেই আসে। ফলস্বরূপ, গ্যাসের অন্তঃস্থ শক্তি হ্রাস পায়, যার কারণে গ্যাসের তাপমাত্রা কমে যায় এবং গ্যাস ঠান্ডা হয়। এই প্রক্রিয়াটি তাপগতিবিদ্যার প্রথম সূত্র $\\Delta U = Q - W$ দ্বারা ব্যাখ্যা করা যায়। রুদ্ধতাপীয় প্রক্রিয়ায় $Q = 0$ হওয়ায়, $\\Delta U = -W$ হয়। সম্প্রসারণের ক্ষেত্রে $W$ ধনাত্মক হওয়ায়, $\\Delta U$ ঋণাত্মক হয়, যা অন্তঃস্থ শক্তির হ্রাস নির্দেশ করে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q1",
          "sourceTag": "GST A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "রুদ্ধতাপীয় প্রক্রিয়ায় আদর্শ গ্যাসের সমীকরণ",
          "options": [
            "$PV^{\\gamma} = \\text{const}$",
            "$TV^{\\gamma-1} = \\text{const}$",
            "A ও B উভয়ই",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "আদর্শ গ্যাসের রুদ্ধতাপীয় প্রক্রিয়ার সমীকরণগুলো হলো $PV^{\\gamma} = \\text{const}$ এবং $TV^{\\gamma-1} = \\text{const}$ । এই দুটি সমীকরণই সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q2",
          "sourceTag": "JnU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "কার্নো চক্রের চতুর্থ ধাপে কী ঘটে?",
          "options": [
            "সমোষ্ণ প্রসারণ",
            "সমোষ্ণ সংকোচন",
            "রুদ্ধতাপীয় সংকোচন",
            "রুদ্ধতাপীয় প্রসারণ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "চতুর্থ ধাপ : এই ধাপে সিলিণ্ডারকে তাপ নিরোধক বা অন্তরক আসনের ওপর বসানো হয় এবং আাবদ্ধ গ্যাসকে রুদ্ধতাপ প্রক্রিয়ায় সংকুচিত বা সংনমিত করা হয়। এই আবদ্ধ গ্যাসের ওপর কাজ সমপাদিত হওয়ায় এর তাপমাত্রা বেড়ে উৎসের তাপমাত্রার সমান হয়। এই প্রক্রিয়ায় গ্যাসের চাপ ও আয়তন যথাক্রমে $P_1$ ও $V_1$ হয়। চক্র আদি অবস্থায় ফিরে যায়। এক্ষেত্রে রুন্ধতাপীয় সংকোচনে কৃত কাজ, $\\mathrm{W}{4}=\\int{\\mathrm{V}{4}}^{\\mathrm{V}{1}} \\mathrm{P} d \\mathrm{~V}=\\mathrm{DAad} \\text{(area)}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q3",
          "sourceTag": "DAT 22-23, JnU A 25-26, JGCC 26",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "What would be the temperature if the volume of helium gas suddenly increased 8 times at a temperature of 15°? (15°C তাপমাত্রায় হিলিয়াম গ্যাসের আয়তন হঠাৎ 8 গুণ বৃদ্ধি করা হলে তাপমাত্রা কত হবে?) [$\\gamma=5/3$]",
          "options": [
            "$120^{\\circ} \\mathrm{C}$",
            "$-12^{\\circ} \\mathrm{C}$",
            "$-201^{\\circ} \\mathrm{C}$",
            "$201^{\\circ} \\mathrm{C}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "$\\begin{array}{l}T_{1} V_{1}^{\\gamma-1}=T_{2} V_{2}^{\\gamma-1} \\ \\Rightarrow T_{2}=288 \\times\\left(\\frac{v_{1}}{8 v_{1}}\\right)^{1.67-1} \\\\ =288 \\times\\left(\\frac{1}{8}\\right)^{0.67} \\\\ T_{2}=71.539 \\mathrm{~K} \\\\ T_{2}=-201.611^{\\circ} \\mathrm{C}\\end{array}$ T₁ = 288.15 K ও γ = 1.67 ধরলে T₂ = 71.540 K = -201.610°C (আর 288 K ধরলে 71.503 K = -201.497°C)। সঠিক γ = 5/3 ও 288 K ব্যবহার করলে T₂ = 288 × (1/8)^(2/3) = 72 K = -201°C (সঠিক উত্তর গ) নিশ্চিত)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q4",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "বস্তুর ঘর্ষণের ফলে তাপ উৎপন্ন হয়। এটি কোন ধরণের প্রক্রিয়া?",
          "options": [
            "প্রত্যাবর্তী প্রক্রিয়া",
            "সমোষ্ণ প্রক্রিয়া",
            "রুদ্ধতাপীয় প্রক্রিয়া",
            "অপ্রত্যাবর্তী প্রক্রিয়া"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "ঘর্ষণের ফলে তাপ উৎপন্ন হওয়া একটি অপ্রত্যাবর্তী প্রক্রিয়া। এর কারণ হলো, এই প্রক্রিয়ায় তাপশক্তি উৎপন্ন হয়ে পরিবেশে ছড়িয়ে পড়ে এবং এই শক্তিকে সম্পূর্ণরূপে আবার যান্ত্রিক শক্তিতে ফিরিয়ে আনা সম্ভব নয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q5",
          "sourceTag": "CU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "নিম্নের কোনটি অপ্রত্যাবর্তী প্রক্রিয়া?",
          "options": [
            "Producing heat by electricity",
            "Melting of ice by heat",
            "Expansion of gas by isothermal process",
            "Expansion of gas by adiabatic process"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "প্রত্যাবর্তী প্রক্রিয়া: ধীরে ধীরে সংঘটিত সমোষ্ণ এবং রুদ্ধতাপীয় প্রক্রিয়া, উপর হতে স্থিতিস্থাপক বলকে স্থিতিস্থাপক ইস্পাতের উপর ফেলা, স্প্রিং এর সংকোচন ও প্রসারণে কৃতকাজ এবং বরফ পানিতে অথবা পানি বরফে রূপান্তর, তড়িতের মাধ্যমে তাপ উৎপাদন করে।",
            "steps": [
              "অপ্রত্যাবর্তী প্রক্রিয়া: বৈদ্যুতিক রোধের মধ্য দিয়ে বিদ্যুৎ প্রবাহের ফলে সৃষ্ট তাপ, জুল থমসন প্রসারণ, দুটি বস্তুর ঘর্ষণে সৃষ্ট তাপ, কোন স্প্রিংকে খুব দ্রুত সম্প্রসারণ করলে এতে সৃষ্ট কম্পনের দ্বারা কৃত কাজ, অধিক তাপমাত্রার বস্তু থেকে কম তাপমাত্রার বস্তুতে তাপ প্রবাহ, বন্দুক হতে গুলি ছোড়লে বারুদের বিস্ফোরণ, ব্যাপন, পরিচালন এবং বিকিরণ। মূল ব্যাখ্যার 'প্রত্যাবর্তী প্রক্রিয়া' তালিকার শেষে 'তড়িতের মাধ্যমে তাপ উৎপাদন করে' বাক্যাংশটি ভুলভাবে যুক্ত হয়েছে; তড়িৎ প্রবাহের ফলে উৎপন্ন তাপ (জুল হিটিং) একটি অপ্রত্যাবর্তী প্রক্রিয়া (যা প্রশ্নের সঠিক উত্তর ক)।"
            ]
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q6",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "চলন্ত গাড়ির টায়ারের ভিতর কোন তাপগতীয় প্রক্রিয়া চলে?",
          "options": [
            "সমোষ্ণ",
            "রূদ্ধতাপীয়",
            "সমআয়তন",
            "সমচাপ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "চলন্ত গাড়ির টায়ারের ভিতরে সমআয়তন তাপগতীয় প্রক্রিয়া চলে। কারণ গাড়ির চাকার আয়তন সাধারণত স্থির থাকে, তাই চাকার ভেতরের গ্যাস নির্দিষ্ট আয়তনে থাকে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q7",
          "sourceTag": "KhU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "STP-তে একটি আদর্শ গ্যাসকে প্রথমে তার প্রাথমিক আয়তনের এক-তৃতীয়াংশে সংকুচিত করা হয়, এবং তারপর প্রসারিত হতে দেওয়া হয় যতক্ষণ না তার চাপ প্রাথমিক চাপের অর্ধেক হয়। উভয় প্রক্রিয়ায় গ্যাসের তাপমাত্রা স্থির থাকে। যদি গ্যাসের প্রাথমিক অভ্যন্তরীণ শক্তি U হয়ে থাকে, তাহলে এর চূড়ান্ত অভ্যন্তরীণ শক্তি কত?",
          "options": [
            "$\\frac{\\text{U}}{3}$",
            "$\\frac{\\text{U}}{2}$",
            "$\\mathrm{U}$",
            "$\\frac{\\text{2U}}{3}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "গ্যাসের অভ্যন্তরীণ শক্তি তাপমাত্রার ওপর নির্ভর করে। এখানে গ্যাসের তাপমাত্রা স্থির থাকে, তাই অভ্যন্তরীণ শক্তির কোনো পরিবর্তন হবে না।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q8",
          "sourceTag": "DU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "একটি দ্বি-পরমাণু গ্যাসের দুইটির আপেক্ষিক তাপের অনুপাত (Cp/Cv) হল-",
          "options": [
            "1.29",
            "1.67",
            "1.40",
            "2"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "একটি দ্বি-পরমাণু গ্যাসের দুইটির আপেক্ষিক তাপের অনুপাত (Cp/Cv) বা $\\gamma = 1.40$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q9",
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "একটি আদর্শ গ্যাসের ক্ষেত্রে $\\frac{C_p}{C_v} = x$ হলে, নিচের কোন সম্পর্কটি ঐ গ্যাসের এক মোলের জন্য সঠিক? (if $\\frac{c_{p}}{c_{v}}=x$ for an ideal gas, which of the following relations is correct for one mole of that gas?)",
          "options": [
            "$C_{v}=(x-1) R$",
            "$C_{v}=R /(x-1)$",
            "$C_{v}=R /(1-x)$",
            "$C_{v}=R /(1+x)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "$\\text{Cp/Cv}=\\gamma=x, \\quad n = 1 \\text{(1 mol)}, \\quad \\text{now, } Cv = \\frac{nR}{\\gamma - 1} \\implies Cv = \\frac{R}{x - 1}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q10",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "একটি প্রত্যাবর্তী চক্রাকার প্রক্রিয়ার এক চক্রের পরে নিচের কোনটি শূন্য নাও হতে পারে? (এখানে U= অন্তঃস্থ শক্তি, P=চাপ, W=সিস্টেম দ্বারা কৃতকাজ, S=এনট্রপি)",
          "options": [
            "$\\Delta U$",
            "$W$",
            "$\\Delta P$",
            "$\\Delta S$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "সমোষ্ণ প্রক্রিয়ায়, $\\Delta \\mathrm{U}=0$ [T স্থির]",
            "steps": [
              "প্রত্যাবর্তী প্রক্রিয়ায়, $\\Delta \\mathrm{S}=0$",
              "সমচাপ প্রক্রিয়ায়, $\\Delta \\mathrm{P}=0$",
              "কিন্তু কৃতকাজ, $W\\ne0$"
            ]
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q11",
          "sourceTag": "DU A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "127°C তাপমাত্রার কোন নির্দিষ্ট পরিমাণ গ্যাস হঠাৎ সংকুচিত হয়ে এক-তৃতীয়াংশ আয়তন লাভ করে। তাপমাত্রার পরিবর্তন কত? [$\\gamma = 1.40$]",
          "options": [
            "620.74°C",
            "347.74°C",
            "220.74°C",
            "127°C"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "রূদ্ধতাপীয় প্রক্রিয়ায় গ্যাস হঠাৎ সংকুচিত হলে তার আয়তন ও তাপমাত্রার মধ্যে সম্পর্কটি হলো: $T_1 V_1^{\\gamma -1} = T_2 V_2^{\\gamma -1}$। দেওয়া আছে: আদি তাপমাত্রা $T_1 = 127^\\circ C = 400K$, শেষ আয়তন $V_2 = \\frac{1}{3}V_1$, $\\gamma = 1.40$। অতএব $T_2 = 400 \\times (3)^{0.4} \\approx 400 \\times 1.5518 = 620.72K = 347.72^\\circ C$। তাপমাত্রার পরিবর্তন $\\Delta T = 347.72^\\circ C - 127^\\circ C = 220.72^\\circ C$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q12",
          "sourceTag": "JU A 2024-25 Set 13",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "রুদ্ধতাপীয় সংকোচনের সময় গ্যাসের অভ্যন্তরীন শক্তি -",
          "options": [
            "অপরিবর্তিত থাকে",
            "বৃদ্ধি পায়",
            "হ্রাস পায়",
            "শূন্য হয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "রুদ্ধতাপীয় সংকোচনের সময় গ্যাসের অভ্যন্তরীন শক্তি বৃদ্ধি পায়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q13",
          "sourceTag": "RU C 21-22 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "রুদ্ধতাপীয় প্রক্রিয়ায় কোন ভৌত রাশি স্থির থাকে?",
          "options": [
            "তাপমাত্রা",
            "চাপ",
            "এনট্রপি",
            "অভ্যন্তরীণ শক্তি"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "এনট্রপি হলো বস্তুর এমন একটি ভৌত ধর্ম যা রুদ্ধতাপীয় প্রক্রিয়ায় স্থির থাকে। রুদ্ধতাপীয় প্রক্রিয়া হলো একটি তাপগতীয় প্রক্রিয়া যেখানে বাইরের পরিবেশের সাথে কোনো তাপগতীয় ব্যাবস্থার (সিস্টেমের) কোনো রকম তাপ বা ভরের আদান-প্রদান ঘটে না। এই প্রক্রিয়ায় শুধুমাত্র কাজের মাধ্যমে শক্তির আদান-প্রদান ঘটে ও সিস্টেমের তাপগতীয় পরিবর্তন সংঘটিত হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q14",
          "sourceTag": "DU A 17-18, প্রামাণিক স্যার, DB 22",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "রুদ্ধতাপীয় পরিবর্তনের ক্ষেত্রে সত্য নয়-",
          "options": [
            "গ্যাসের অন্তর্নিহিত শক্তি স্থির থাকে",
            "তাপের আদান-প্রদান হয় না",
            "তাপমাত্রার পরিবর্তন হয়",
            "$PV^\\gamma$ = ধ্রুবক"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "রুদ্ধতাপীয় পরিবর্তনে: (i) তাপের আদান-প্রদান হয় না। (ii) তাপমাত্রার পরিবর্তন হয়। (iii) $PV^\\gamma =$ ধ্রুবক। (iv) গ্যাসের অন্তর্নিহিত শক্তির পরিবর্তন হয়। রুদ্ধতাপীয় প্রসারণে সিস্টেম শীতল হয়, কারণ-সিস্টেমের অভ্যন্তরীণ শক্তি দ্বারা কাজ সম্পাদিত হয়। রুদ্ধতাপীয় সংকোচনে সিস্টেম উষ্ণ হয়, কারণ-সিস্টেমের ওপর কাজ সম্পাদিত হয় বাইরে থেকে শক্তি সরবরাহ করে ফলে অভ্যন্তরীণ শক্তি বৃদ্ধি পায়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q15",
          "sourceTag": "RU C 20-21 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "ঠান্ডা শীতের দিনে কেউ দরজা খুললে ঘর ঠান্ডা হয়ে যায়। কিভাবে এ তাপের স্থানান্তর ঘটে?",
          "options": [
            "ভেতর থেকে উষ্ণ বাতাস বাইরে স্থানান্তরিত হয়",
            "বাইরে থেকে উষ্ণ বাতাস ভেতরে স্থানান্তরিত হয়",
            "ভেতর থেকে ঠান্ডা বাতাস বাইরে স্থানান্তরিত হয়",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "তাপ সর্বদা উচ্চ তাপমাত্রার অঞ্চল হতে নিম্ন তাপমাত্রার অঞ্চলে স্থানান্তরিত হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q16",
          "sourceTag": "JU A 22-23 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "রুদ্ধতাপ পরিবর্তনে আয়তন ও তাপমাত্রার মধ্যে কোন সম্পর্কটি সবচাইতে বেশী সঠিক?",
          "options": [
            "PV=RT",
            "$P V^{\\gamma-1}$ = ধ্রুবক",
            "$T V^{\\gamma - 1}$ = ধ্রুবক",
            "সবকয়টি"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "রুদ্ধতাপীয় পরিবর্তনে আয়তন ও তাপমাত্রার মধ্য সম্পর্ক: $\\mathrm{TV}^{\\gamma-1}=\\mathrm{K}=\\text{const}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q17",
          "sourceTag": "JU A 21-22 SET F",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "একটি আদর্শ গ্যাসের ক্ষেত্রে $C_p/C_v=x$ হলে, নিচের কোন সম্পর্কটি এক মোলের জন্য সঠিক?",
          "options": [
            "$C_v=(x-1)R$",
            "$C_v=R/(x-1)$",
            "$C_v=R/(1-x)$",
            "$C_v=R/(1+R)$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "$\\frac{C_p}{C_v}=x; Cp-Cv=R$। এখন, $xC_v-C_v=R \\Rightarrow C_v(x-1)=R \\Rightarrow C_v=R/(x-1)$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q18",
          "sourceTag": "DU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "এক পারমাণবিক গ্যাসের ক্ষেত্রে আপেক্ষিক তাপ Cv এর মান-",
          "options": [
            "$\\frac{3}{2 R}$",
            "$\\frac{3 R}{2}$",
            "$\\frac{2 R}{3}$",
            "R"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "এক পারমাণবিক গ্যাসের স্বাধীনতার মাত্রা = 3। $\\therefore C_V = 3\\times \\left(\\frac{R}{2}\\right) = \\frac{3R}{2}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q19",
          "sourceTag": "JU A 19-20 SET-C",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "10 mole গ্যাসের রুদ্ধতাপীয় প্রসারনের সময় 100 J কাজ সম্পাদিত হয়। উক্ত ব্যবস্থার অন্তঃস্থ শক্তির পরিবর্তন কত?",
          "options": [
            "1000 J",
            "100 J",
            "-100 J",
            "0 J"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "রুদ্ধতাপীয় প্রক্রিয়া: $d Q=0$, $d W=-d U$, $\\therefore d U=-100 \\mathrm{~J}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q20",
          "sourceTag": "RU C 13-14",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "উঁচু পর্বতের উপর খোলা পাত্রে রান্না করা কঠিন হওয়ার কারন কি?",
          "options": [
            "উচ্চতা",
            "বায়ু চাপের বৃদ্ধি",
            "স্ফুটনাঙ্কের হ্রাস",
            "স্ফুটনাঙ্কের বৃদ্ধি"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "মাছ, মাংস, ডিম প্রভৃতি সুসিদ্ধ হওয়ার জন্য যে তাপের প্রয়োজন হয়, পানি কম তাপমাত্রায় ফুটে বাষ্পীভূত হতে বাষ্পীভবনের সুপ্ততাপ গ্রহন করে বলে মাছ, মাংস, ডিম সেই পর্যাপ্ত তাপ পায় না, এজন্য সুউচ্চ পাহাড় বা পর্বতের উপর রান্না করা কঠিন।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q21",
          "sourceTag": "RU C 11-12",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "একটি দ্বি-পরমাণু বিশিষ্ট গ্যাসের ক্ষেত্রে $C_p/C_v$ হলো-",
          "options": [
            "1.67",
            "1.4",
            "1.33",
            "1.11"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "দ্বি-পরমাণু বিশিষ্ট গ্যাসের ক্ষেত্রে $C_p/C_v=1.40$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q22",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "তাপগতীয় কোন প্রক্রিয়ায় গ্যাসের তাপমাত্রা স্থির থাকে কিন্তু চাপ ও আয়তনের পরিবর্তন হয়?",
          "options": [
            "রুদ্ধতাপীয়",
            "সমোষ্ণ",
            "সমআয়তন",
            "সমচাপ"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "সমোষ্ণ প্রক্রিয়া: যে প্রক্রিয়ায় সিস্টেমের তাপমাত্রা স্থির রেখে গ্যাসীয় পদার্থের চাপ ও আয়তনের পরিবর্তন ঘটানো হয়।",
            "steps": [
              "রূদ্ধতাপীয় প্রক্রিয়া: যে প্রক্রিয়ায় সিস্টেমের মোট তাপশক্তি স্থির রেখে গ্যাসীয় পদার্থের চাপ ও আয়তনের পরিবর্তন ঘটানো হয়।"
            ]
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q23",
          "sourceTag": "JU A 14-15 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "তাপগতীয় কোন প্রক্রিয়ায় গ্যাসের মোট তাপের পরিমাণ স্থির থাকে কিন্তু চাপ ও আয়তনের পরিবর্তন হয়?",
          "options": [
            "রুদ্ধ তাপীয়",
            "সমোষ্ণ",
            "সম আয়তন",
            "সমচাপ"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "রুদ্ধতাপীয় প্রক্রিয়ায়, $d Q=0 \\therefore d U+d W=0 \\therefore d U=-d W$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q24",
          "sourceTag": "JU A 14-15 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "রুদ্ধতাপ প্রক্রিয়ার ক্ষেত্রে কোনটি সঠিক?",
          "options": [
            "$ds=0$",
            "$\\mathrm{dV}=0$",
            "$dQ\\ne0$",
            "$dW=du$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "রূদ্ধতাপীয় প্রক্রিয়ার এনট্রপির পরিবর্তন শূন্য। $ds=0$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q25",
          "sourceTag": "BB 23, RCC 23, JU A 12-13 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "একটি গাড়ি চলতে থাকলে তার টায়ারের ভিতর কিছু তাপগতীয় প্রক্রিয়া চলে। এই প্রক্রিয়াটি হল-",
          "options": [
            "সমোষ্ণ প্রক্রিয়া",
            "রুদ্ধ তাপীয় প্রক্রিয়া",
            "ধ্রুব আয়তন প্রক্রিয়া",
            "ধ্রুব চাপ প্রক্রিয়া"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "একটি গাড়ি চলতে থাকলে তার টায়ারের মধ্যে ধ্রুব আয়তন প্রক্রিয়া চলতে থাকে। গাড়ি চলার সময়, টায়ারের বাতাস চাপের কারণে প্রসারিত হয় এবং তাপ উৎপন্ন হয়। কিন্তু টায়ারের আয়তন অপরিবর্তিত থাকে, কারণ টায়ারের চামড়াটি টায়ারের বাতাসকে আটকে রাখে। তাই, এই প্রক্রিয়াটি সমআয়তন প্রক্রিয়া।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q26",
          "sourceTag": "DU A 07-08",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "সমোষ্ণ পরিবর্তনের জন্য কোন সিস্টেমের চাপ পরিবর্তন করতে হবে-",
          "options": [
            "খুব দ্রুত",
            "খুব ধীরে",
            "মাঝারিভাবে",
            "যেকোন ভাবে"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "সমোষ্ণ পরিবর্তনের শর্তসমূহ: ১। গ্যাসকে একটি সুপরিবাহী পাত্রে রাখতে হবে। ২। পাত্রের চতুষ্পার্শ্বস্থ মাধ্যমের তাপগ্রাহীতা উচ্চ হতে হবে। ৩। চাপের পরিবর্তন ধীরে ধীরে সংঘটিত করতে হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q27",
          "sourceTag": "JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "রুদ্ধতাপে চাপ ও আয়তনের মাঝে সম্পর্ক কোনটি?",
          "options": [
            "PV=ধ্রুবক",
            "T=ধ্রুবক",
            "P= ধ্রুবক",
            "কোনোটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "রুদ্ধতাপে চাপ ও আয়তনের মাঝে সম্পর্ক, $P_{1} V_{1}^{\\gamma}=p_{2} V_{2}^{\\gamma} , T_1V_1^{\\gamma-1} = T_2 V_2^{\\gamma-1} , T_1 P_1^{\\frac{1-\\gamma}{\\gamma}} = T_2 P_2^{\\frac{1-\\gamma}{\\gamma}}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q28",
          "sourceTag": "RU F 14-15",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        },
        {
          "typeId": 20104,
          "prompt": "রুদ্ধতাপীয় প্রক্রিয়া নিচের কোন সমীকরণটি শুদ্ধ?",
          "options": [
            "$PV^{(1-\\gamma)}=$ constant",
            "$PV^\\gamma=$ constant",
            "PV= constant",
            "T=constant"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপগতীয় প্রক্রিয়াসমূহ",
            "whyThisValue": "রুদ্ধতাপীয় প্রক্রিয়ায়: $PV^{\\gamma}=$ constant",
            "steps": [
              "সমোষ্ণ প্রক্রিয়ায়: $PV =$ constant"
            ]
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t4:q29",
          "sourceTag": "DU A 01-02",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতীয় প্রক্রিয়াসমূহ"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "p2-ch01-thermodynamics:t5",
      "title": "তাপগতিবিদ্যার দ্বিতীয় সূত্র ও তাপীয় ইঞ্জিন",
      "questions": [
        {
          "typeId": 20105,
          "prompt": "কোনটি তাপগতিবিদ্যার ২য় সূত্রের সমীকরণ-",
          "options": [
            "$\\mathrm{dQ} = \\mathrm{dU} + \\mathrm{dW}$",
            "$\\mathrm{dS} = \\frac{\\mathrm{dQ}}{\\mathrm{T}}$",
            "$\\eta = \\frac{\\mathrm{T}_1 - \\mathrm{T}_2}{\\mathrm{T}_1}$",
            "$\\eta = \\left(1 - \\frac{\\mathrm{Q}_2}{\\mathrm{Q}_1}\\right) \\times 100\\%$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপগতিবিদ্যার দ্বিতীয় সূত্র ও তাপীয় ইঞ্জিন",
            "whyThisValue": "সঠিক উত্তর: (খ) $\\mathrm{dS} = \\frac{\\mathrm{dQ}}{\\mathrm{T}}$। তাপগতিবিদ্যার দ্বিতীয় সূত্রে প্রত্যাবর্তনযোগ্য প্রক্রিয়ার জন্য এনট্রপি পরিবর্তনের সম্পর্ক হলো $\\mathrm{dS} = \\frac{\\mathrm{dQ}_{\\mathrm{rev}}}{\\mathrm{T}}$। প্রদত্ত বিকল্পগুলোর মধ্যে (খ) এই সম্পর্কটিই প্রকাশ করে। বিকল্প (ক) তাপগতিবিদ্যার প্রথম সূত্র, আর (গ) ও (ঘ) তাপীয় ইঞ্জিনের দক্ষতার সমীকরণ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t5:q1",
          "sourceTag": "BUP 25-26 (FST)",
          "formulaIndex": 0,
          "formulaLabel": "তাপগতিবিদ্যার দ্বিতীয় সূত্র ও তাপীয় ইঞ্জিন"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "p2-ch01-thermodynamics:t6",
      "title": "কার্নো চক্র",
      "questions": [
        {
          "typeId": 20106,
          "prompt": "একটি রেফ্রিজারেটর শীতল তাপাধার থেকে 450J গ্রহণ করে উষ্ণ তাপাধারে 600J তাপশক্তি বর্জন করে। রেফ্রিজারেটরটির কার্য সম্পাদন সহগ কত হবে?",
          "options": [
            "1",
            "3",
            "5",
            "7"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "কার্য সম্পাদন সহগ, $\\mathrm{k}=\\frac{\\mathrm{Q}{1}}{\\mathrm{Q}{2}-\\mathrm{Q}_{1}}=\\frac{450}{(600-450)}=3$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q1",
          "sourceTag": "DB 24",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি ইঞ্জিনের উচ্চ তাপমাত্রা 500 K এবং নিম্ন তাপমাত্রা 400 K। ইঞ্জিনের দক্ষতা 10% বাড়ানোর জন্য নিম্ন তাপমাত্রা কত হতে হবে?",
          "options": [
            "300 K",
            "350 K",
            "360 K",
            "450 K"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "। প্রাথমিক দক্ষতা $\\eta_1 = 1 - \\frac{400}{500} = 20\\%$। দক্ষতা ১০ শতাংশ-বিন্দু বাড়িয়ে $\\eta_2 = 30\\%$ হলে $T_2' = 500(1-0.30) = 350\\text{ K}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q2",
          "sourceTag": "RU C 25-26 (Shift-1)",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "20° C এবং 100° C তাপমাত্রাদ্বয়ের মধ্যে কার্যরত একটি কার্নো ইঞ্জিনের দক্ষতা কত?",
          "options": [
            "4",
            "0.214",
            "-0.8",
            "0.8"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "। $T_1 = 373\\text{ K}$, $T_2 = 293\\text{ K}$; $\\eta = 1 - \\frac{293}{373} \\approx 0.214$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q3",
          "sourceTag": "CU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি তাপীয় ইঞ্জিন প্রতি চক্রে ধণাত্মক কাজ করে এবং তাপ হারায়, কিন্তু ইঞ্জিনটি কোন তাপ গ্রহণ করেনা। ইঞ্জিনটি তাপগতিবিদ্যার কোন সূত্রকে লঙ্ঘন করে? (A heat engine does positive work and loses energy in each cycle, but it does not take any energy. Which law of thermodynamics does the engine violate?)",
          "options": [
            "তৃতীয় সূত্র (Third Law)",
            "দ্বিতীয় সূত্র (Second Law)",
            "প্রথম সূত্র (First Law)",
            "(খ) ও (গ) উভয়েই"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "সঠিক উত্তর: (গ) প্রথম সূত্র (First Law)। তাপগতিবিদ্যার প্রথম সূত্র: কোনো সিস্টেমে সরবরাহকৃত তাপ $dQ$, সিস্টেমের অভ্যন্তরীণ শক্তির বৃদ্ধি $dU$ এবং সিস্টেম কর্তৃক সম্পাদিত বাহ্যিক কাজ $dW$-এর যোগফলের সমান: $dQ=dU+dW$। এটি মূলত শক্তির সংরক্ষণ নীতি। বিশ্লেষণ: তাপীয় ইঞ্জিন চক্রাকারে কাজ করে। একটি পূর্ণ চক্র শেষে কার্যনির্বাহী বস্তু আদি অবস্থায় ফিরে আসে, তাই অভ্যন্তরীণ শক্তির পরিবর্তন $\\Delta U=0$। ফলে প্রতি চক্রে, $W=Q_{\\text{in}}-Q_{\\text{out}}$। প্রশ্নানুসারে ইঞ্জিনটি কোনো তাপ গ্রহণ করে না ($Q_{\\text{in}}=0$) কিন্তু তাপ হারায় ($Q_{\\text{out}}>0$)। সুতরাং প্রথম সূত্র অনুযায়ী $W=-Q_{\\text{out}}<0$ হওয়া উচিত, অর্থাৎ ইঞ্জিনের উপর বাইরে থেকে কাজ করতে হবে। অথচ ইঞ্জিনটি ধনাত্মক কাজ করছে। অর্থাৎ কোনো শক্তি গ্রহণ না করেই ইঞ্জিনটি কাজ ও তাপ উভয় রূপে শক্তি প্রদান করছে, যা শূন্য থেকে শক্তির সৃষ্টি বোঝায়। এটি শক্তির সংরক্ষণ নীতি তথা তাপগতিবিদ্যার প্রথম সূত্রের সুস্পষ্ট লঙ্ঘন। দ্বিতীয় সূত্র কেন লঙ্ঘিত হয় না: দ্বিতীয় সূত্রের কেলভিন-প্ল্যাঙ্ক বিবৃতি অনুযায়ী, কোনো চক্রাকার ইঞ্জিন একটি মাত্র উৎস থেকে তাপ গ্রহণ করে তার সম্পূর্ণটাই কাজে রূপান্তর করতে পারে না। এই ইঞ্জিন কোনো তাপই গ্রহণ করে না, তাই এ বিবৃতি এখানে প্রযোজ্য নয়। তাছাড়া ইঞ্জিনটি পরিবেশে তাপ বর্জন করায় পরিবেশের এনট্রপি বৃদ্ধি পায়, অর্থাৎ মোট এনট্রপি হ্রাস পায় না। সুতরাং দ্বিতীয় সূত্রের লঙ্ঘন ঘটে না। তৃতীয় সূত্র পরম শূন্য তাপমাত্রায় এনট্রপি সম্পর্কিত, যার সাথে এই প্রশ্নের কোনো সম্পর্ক নেই।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q4",
          "sourceTag": "DU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "If a carno engine operates between $120^{\\circ} \\mathrm{C}~~ \\&~~ 30^{\\circ} \\mathrm{C}$, what will be its efficiency percentage?",
          "options": [
            "20.9",
            "22.9",
            "24.9",
            "26.9"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "এখানে, $T_{1}=120+273=393 \\mathrm{~K}$, $\\mathrm{T}{2}=30+273=303 \\mathrm{~K}$, $\\therefore$ কর্মদক্ষতা $\\eta=\\left(1-\\frac{\\mathrm{T}{2}}{\\mathrm{~T}_{1}}\\right) \\times 100 \\%=22.9 \\%$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q5",
          "sourceTag": "FET 22-23",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিন 600K তাপমাত্রার তাপ-উৎস থেকে 1200j তাপ গ্রহণ করে এবং তাপ গ্রাহকে 300j তাপ বর্জন করে।তাপ গ্রাহকের তাপমাত্রা কত?",
          "options": [
            "150K",
            "273K",
            "300K",
            "330K"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\begin{aligned} \\frac{T_{1}}{T_{2}} & =\\frac{Q_{1}}{Q_{2}} \\ \\Rightarrow T_{2} & =\\frac{Q_{2}}{Q_{1}} \\times T_{1} \\\\ & =\\frac{300}{1200} \\times 600 \\\\ & =150 \\mathrm{~K}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q6",
          "sourceTag": "CUET 13-14, CUET 10-11, CUET 12-13, RU H 11-12",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি তাপ ইঞ্জিনের কার্যকর বস্তু 400K তাপমাত্রার উৎস হতে 840J তাপ গ্রহণ করে শীতল আধারে 420J তাপ বর্জন করে। শীতল আধারের তাপমাত্রা—",
          "options": [
            "200 K",
            "420 K",
            "300 K",
            "100 K"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\begin{aligned} \\frac{Q_{1}}{Q_{2}} & =\\frac{T_{1}}{T_{2}} \\ \\Rightarrow T_{2} & =\\frac{T_{1} \\times Q_{2}}{Q_{1}} \\\\ & =\\frac{400 \\times 420}{840} \\\\ & =200 \\mathrm{~K}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q7",
          "sourceTag": "প্রামাণিক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "গৃহীত তাপ Q₁ এবং বর্জিত তাপ Q₂ হলে তাপীয় ইঞ্জিনের দক্ষতা কত?",
          "options": [
            "$\\eta=1-\\frac{Q_{2}}{Q_{1}}$",
            "$\\eta=1+\\frac{Q_{2}}{Q_{1}}$",
            "$\\eta=1-\\frac{Q_{1}}{Q_{2}}$",
            "$\\eta=1+\\frac{Q_{1}}{Q_{2}}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "কোনো ইঞ্জিন যদি $T_{1}$ তাপমাত্রায় তাপ উৎস থেকে $Q_{1}$ তাপ শোষণ করে $\\mathrm{T}{2}$ তাপমাত্রায় $\\mathrm{Q}{2}$ তাপ বর্জন করে। তাহলে, $\\mathrm{W}=\\mathrm{Q}{1}-\\mathrm{Q}{2}$ $\\therefore \\eta=\\frac{\\mathrm{W}}{\\mathrm{Q}{1}}=\\frac{\\mathrm{Q}{1}-\\mathrm{Q}{2}}{\\mathrm{Q}{1}}=1-\\frac{\\mathrm{Q}{2}}{\\mathrm{Q}{1}}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q8",
          "sourceTag": "CU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিন 400 K তাপমাত্রার উৎস থেকে 300 cal তাপ গ্রহণ করে এবং তাপ গ্রাহকে 225 cal তাপ বর্জন করে। তাপ গ্রাহকের তাপমাত্রা কত?",
          "options": [
            "425 K",
            "525 K",
            "325 K",
            "300 K"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\frac{T_2}{Q_2} = \\frac{T_1}{Q_1} \\Rightarrow T_2 = \\frac{400}{300} \\times 225 = 300 K$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q9",
          "sourceTag": "RU C 24-25",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি ইঞ্জিনের দক্ষতা 40%। গ্রাহকের তাপমাত্রা 30°C হলে উৎসের তাপমাত্রা কত?",
          "options": [
            "505°C",
            "37°C",
            "232o C",
            "0o C"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\begin{aligned} & \\left(1-\\frac{30+273}{T_{1}}\\right) \\times 100 \\%=40 \\% \\ \\Rightarrow & \\frac{303}{T_{1}}=0.6 \\ \\Rightarrow & T_{1}=505 \\mathrm{~K}=232^{\\circ} \\mathrm{C}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q10",
          "sourceTag": "BUP FST 21-22",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "তাপ ইঞ্জিনের একটি অংশ 600 K এর তাপ উৎস থেকে 1200 J তাপ শোষণ করে। এটি 300 K তাপমাত্রায় একটি সিংকে 600 J তাপ প্রদান করলে তাপ ইঞ্জিনের কর্মদক্ষতা হবে-",
          "options": [
            "$20\\%$",
            "$40\\%$",
            "$30\\%$",
            "$50\\%$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\eta = (1-\\frac{T_2}{T_1}) \\times 100\\% = (1-\\frac{300}{600}) \\times 100\\% = 50\\%$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q11",
          "sourceTag": "JU A 24-25 SET-2",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "কার্নোর চক্রের চতুর্থ ধাপে কী ঘটে?",
          "options": [
            "সমোষ্ণ প্রসারণ",
            "সমোষ্ণ সংকোচন",
            "রুদ্ধতাপীয় সংকোচন",
            "রুদ্ধতাপীয় প্রসারণ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "এই ধাপে সিলিণ্ডারকে তাপ নিরোধক বা অন্তরক আসনের ওপর বসানো হয় এবং আবদ্ধ গ্যাসকে রুদ্ধতাপ প্রক্রিয়ায় সংকুচিত বা সংনমিত করা হয়। এই আবদ্ধ গ্যাসের ওপর কাজ সম্পাদিত হওয়ায় এর তাপমাত্রা বেড়ে উৎসের তাপমাত্রার সমান হয়। এই প্রক্রিয়ায় গ্যাসের চাপ ও আয়তন যথাক্রমে P1 ও V1 হয়। অর্থাৎ চক্র আদি অবস্থায় ফিরে যায়। এক্ষেত্রে রুদ্ধতাপীয় সংকোচনে কৃত কাজ, $\\mathrm{W}{4}=\\int{\\mathrm{V}{4}}^{\\mathrm{V}{1}} \\mathrm{P} d \\mathrm{~V}=\\mathrm{DAad}$ ক্ষেত্রের ক্ষেত্রফল।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q12",
          "sourceTag": "প্রামাণিক স্যার, JU A 24-25 SET-2",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি আদর্শ গ্যাসের নমুনার তাপমাত্রা 30°C, যদি নমুনাটির চাপ এবং আয়তন দ্বিগুণ করা হয়, তবে পরিবর্তিত তাপমাত্রা কত?",
          "options": [
            "$840^{\\circ}\\text{C}$",
            "$939^{\\circ}\\text{C}$",
            "$730^{\\circ}\\text{C}$",
            "$850^{\\circ}\\text{C}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2} \\Rightarrow T_2 = \\frac{P_2V_2T_1}{P_1V_1} = \\frac{2P_1 \\times 2V_1 \\times 303}{P_1V_1} = 4 \\times 303 = 1212 \\text{ K} = 939^{\\circ}\\text{C}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q13",
          "sourceTag": "JU A 24-25 SET-2",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "127°C ও 27°C তাপমাত্রার মধ্যে কর্মরত একটি কার্নো ইঞ্জিনের কর্মদক্ষতা-",
          "options": [
            "15%",
            "25%",
            "35%",
            "50%"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "। $T_1 = 400\\text{ K}$, $T_2 = 300\\text{ K}$; $\\eta = (1 - \\frac{300}{400})\\times 100\\% = 25\\%$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q14",
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "বরফ বিন্দু ও বাষ্প বিন্দুর মধ্যে কর্মক্ষম একটি কার্নো ইঞ্জিনের দক্ষতা-",
          "options": [
            "100%",
            "0%",
            "26.81 %",
            "16.81%"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\begin{aligned} n & =1-\\frac{T_{2}}{T_{1}} \\\\ & =\\left(1-\\frac{273}{373}\\right) \\times 100 \\% \\\\ & =26.81 \\%\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q15",
          "sourceTag": "CU-A 22-23 (Shift-4)",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "যদি কোনো তাপ ইঞ্জিন থেকে কোনো তাপ বের না করা হয়, তবে ইঞ্জিনের দক্ষতা-",
          "options": [
            "0%",
            "30%",
            "10%",
            "100%"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "যদি কোনো তাপ ইঞ্জিন থেকে তাপ বের না করা হয়, তাহলে এর অর্থ হলো ইঞ্জিন সম্পূর্ণভাবে প্রাপ্ত তাপকে কাজে পরিণত করছে এবং কোনো অপচয় নেই। $\\therefore \\eta = 1 - \\frac{Q_2}{Q_1} = 1 - \\frac{0}{Q_1} = 1$ অর্থাৎ $100\\%$ ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q16",
          "sourceTag": "JU A 24-25 [Set : 4",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিন 227°C এবং 127°C তাপমাত্রার মধ্যে কাজ করে। যদি ইঞ্জিন কর্তৃক কৃত কাজের পরিমাণ 500 J হয়, তবে তাপ গ্রাহকে প্রত্যাখ্যাত তাপের পরিমাণ কত হবে?",
          "options": [
            "$2000 \\mathrm{~J}$",
            "$1500 \\mathrm{~J}$",
            "$500 \\mathrm{~J}$",
            "$1000 \\mathrm{~J}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\begin{aligned} & W=Q_{1}-Q_{2} \\\\ & \\frac{Q_{1}}{Q_{2}}=\\frac{T_{1}}{T_{2}} \\ \\Rightarrow & \\frac{Q_{1}-Q_{2}}{Q_{2}}=\\frac{T_{1}-T_{2}}{T_{2}} \\text{[by componendo-dividendo]}\\end{aligned}$ $\\begin{aligned} \\Rightarrow Q_{2} & =\\frac{T_{2}}{T_{1}-T_{2}}\\left(Q_{1}-Q_{2}\\right)=\\frac{T_{2}}{T_{1}-T_{2}} W \\\\ & =2000 \\mathrm{~J}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q17",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "কোনো কার্নো ইঞ্জিনের দক্ষতা 75% এবং তাপ গ্রাহকের তাপমাত্রা 67°C। তাপ উৎসের তাপমাত্রা কত?",
          "options": [
            "227°C",
            "577°C",
            "1087°C",
            "837°C"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\eta = 1 - \\frac{T_2}{T_1} \\Rightarrow \\frac{T_2}{T_1} = 1 - \\eta$ $\\Rightarrow T_1 = \\frac{T_2}{1-\\eta} = \\frac{(67+273)}{1-0.75} = 1360 \\text{ K} = 1087^\\circ\\text{C}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q18",
          "sourceTag": "JU A 24-25 SET-7",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো চক্রে সমতাপীয় ও রূদ্ধতাপীয় প্রক্রিয়ার সংখ্যা যথাক্রমে----",
          "options": [
            "১,২",
            "৩,১",
            "২,২",
            "১,১"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "১ম পর্যায় : AB রেখা সমোষ্ণ রেখা ও সমোষ্ণ প্রসারণ। ২য় পর্যায়: BC রেখা রুদ্ধতাপীয় রেখা ও রুদ্ধতাপীয় প্রসারণ। ৩য় পর্যায়: CD রেখা সমোষ্ণ রেখা ও সমোষ্ণ সংকোচন। ৪র্থ পর্যায়: DA রেখা রুদ্ধতাপীয় রেখা ও রুদ্ধতাপীয় সংকোচন। সুতরাং, সমতাপীয় বা সমোষ্ণ প্রক্রিয়ার সংখ্যা ২ টি ও রুদ্ধতাপীয় প্রক্রিয়ার সংখ্যা ২ টি।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q19",
          "sourceTag": "GST A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি ইঞ্জিনের দক্ষতা 8০%। একটি সিঙ্কের তাপমাত্রা 40 K হলে, উচ্চ তাপাধারের তাপমাত্রা হবে-",
          "options": [
            "100 K",
            "40 K",
            "200 K",
            "140 K"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\eta = 1 - \\frac{T_2}{T_1} \\Rightarrow T_1 = \\frac{T_2}{1 - \\eta} = \\frac{40}{1 - 0.8} = 200 \\text{ K}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q20",
          "sourceTag": "JU A 24-25 SET-10",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিনের তাপ উৎস ও তাপ গ্রাহকের তাপমাত্রা যথাক্রমে 327°C ও 127°C। ইঞ্জিনটি তাপ উৎস থেকে 4500 J তাপ গ্রহণ করে কিছু তাপ কাজে রূপান্তরিত করে এবং অবশিষ্ট তাপ গ্রাহকে বর্জন করে। বর্জিত তাপের পরিমাণ কত জুল (J)?",
          "options": [
            "1500",
            "2000",
            "2500",
            "3000"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\frac{Q_{1}}{T_{1}}=\\frac{Q_{2}}{T_{2}} \\Rightarrow \\frac{4500}{327+273}=\\frac{Q_{2}}{127+273} \\therefore Q_{2}=3000 \\mathrm{~J}$ হচ্ছে বর্জিত তাপের পরিমাণ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q21",
          "sourceTag": "GST A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি তাপ ইঞ্জিনের কর্মদক্ষতা 80%। গ্রাহকের তাপমাত্রা 127°C হলে উৎসের তাপমাত্রা কত?",
          "options": [
            "2200K",
            "2100K",
            "2000K",
            "2300K"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\eta=1-\\frac{T_{2}}{T_{1}} \\Rightarrow 0.8=1-\\frac{(127+273)}{T_{1}} \\therefore T_{1}=2000 \\mathrm{~K}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q22",
          "sourceTag": "CU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিন 500 K এবং 250 K তাপমাত্রার দুইটি আধারের মাধ্যমে পরিচালিত হয়। প্রত্যেক চক্রে ইঞ্জিন যদি উৎস থেকে 1kcal তাপ গ্রহণ করে তাহলে প্রত্যেক চক্রে তাপ গ্রাহকে তাপ বর্জন করার পরিমাণ কত?",
          "options": [
            "500 kcal",
            "1000 kcal",
            "500 cal",
            "10 kcal"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "কর্নে ইঞ্জিনের জন্য: ইঞ্জিন দ্বারা শোষিত বা বর্জিত তাপ ইঞ্জিনের সংস্পর্শে থাকা তাপ $\\propto$ উৎস বা তাপ আধারের তাপমাত্রা। শোষিত তাপ, $Q_1=1\\ kCal$, বর্জিত তাপ, $Q_2=?$, উৎসের তাপমাত্রা, $T_1=500\\ K$, তাপাধারের তাপমাত্রা, $T_2=250\\ K$। $Q\\ \\propto\\ T \\Rightarrow \\frac{Q_1}{Q_2}=\\frac{T_1}{T_2} \\Rightarrow \\frac{1\\ KCal}{Q_2}=\\frac{500\\ K}{250\\ K} \\Rightarrow 2\\ \\times\\ Q_2=1\\ kCal \\Rightarrow Q_2=0.5\\ kcal = 0.5\\times1000\\ cal = 500\\ cal$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q23",
          "sourceTag": "DU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "$27^{\\circ} \\mathrm{C}$ এবং $127^{\\circ} \\mathrm{C}$ তাপমাত্রার মধ্যে কার্যকর একটি কার্নো ইঞ্জিনে 1000J তাপশক্তি সরবরাহ করা হলে, ইঞ্জিন কতটুকু তাপশক্তিকে কাজে রূপান্তরিত করতে পারবে?",
          "options": [
            "$500 \\mathrm{~J}$",
            "$250 \\mathrm{~J}$",
            "$750 \\mathrm{~J}$",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "দেওয়া আছে, $\\begin{aligned} \\theta_{1} & =1000 \\mathrm{~J} \\\\ T_{1} & =127^{\\circ} \\mathrm{C} \\left(127^{\\circ}+273^{\\circ}\\right) \\\\ & =400^{\\circ} \\mathrm{K} \\\\ T_{2} & =27^{\\circ} \\mathrm{C} \\left(27^{\\circ}+273^{\\circ}\\right) \\\\ & =300^{\\circ} \\mathrm{K} \\end{aligned}$ আমরা জানি, $\\begin{aligned} \\frac{Q_{2}}{Q_{1}} & =\\frac{T_{2}}{T_{1}} \\ \\Rightarrow Q_{2} & =\\frac{\\Gamma_{2} \\times Q_{1}}{T_{1}} \\\\ & =\\frac{300 \\times 1000}{400} \\\\ & =750^{} \\mathrm{J} \\ \\therefore W & =Q_{1}-Q_{2} \\\\ & =1000-750 \\\\ & =250 \\mathrm{~J} \\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q24",
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিন যখন $210^\\circ C$ তাপমাত্রায় তাপহারকে থাকে তখন এর কর্মদক্ষতা হয় $30\\%$। এক্ষেত্রে ইঞ্জিনটির উৎসের তাপমাত্রা কত?",
          "options": [
            "690 K",
            "338.1 K",
            "144.9 K",
            "741.5 K"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "আমরা জানি, $\\eta = \\left(1-\\frac{T_L}{T_H}\\right) \\times 100\\%$ $\\Rightarrow \\frac{30}{100} = \\left(1 - \\frac{210 + 273}{T_H}\\right)$ $\\therefore T_H = 690 \\text{ K}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q25",
          "sourceTag": "JU A 23-24 SET-I",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "কর্নো ইঞ্জিনের দক্ষতার সূত্র কোনটি?",
          "options": [
            "$\\eta = 1 + \\frac{T_{2}}{T_{1}}$",
            "$\\eta = \\frac{T_{2}}{T_{1}}$",
            "$\\eta = 1 - \\frac{T_{1}}{T_{2}}$",
            "$\\eta = 1 - \\frac{T_{2}}{T_{1}}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\eta=\\frac{W}{Q_{1}}=\\frac{Q_{1}-Q_{2}}{Q_{1}}=1-\\frac{Q_{2}}{Q_{1}}=1-\\frac{T_{2}}{T_{1}}\\left[\\because \\frac{Q_{1}}{Q_{2}}=\\frac{T_{1}}{T_{2}}\\right]$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q26",
          "sourceTag": "CU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি প্রত্যাবর্তী কার্নো ইঞ্জিন যখন $47^{\\circ}C$ তাপমাত্রায় তাপগ্রাহকে থাকে তখন এর কর্মদক্ষতা হয় $60\\%$। ইঞ্জিনটির উৎসের তাপমাত্রা কত?",
          "options": [
            "$117.5 K$",
            "$128 K$",
            "$1050 K$",
            "$800 K$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "দক্ষতা, $\\eta = 1 - \\frac{T_2}{T_1} \\Rightarrow \\frac{T_2}{T_1} = 1 - \\eta$ $\\therefore T_1 = \\frac{T_2}{1 - \\eta} = \\frac{320}{1 - 0.6} = 800 K$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q27",
          "sourceTag": "JU A 23-24 SET-N",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্ণো ইঞ্জিনের কর্মদক্ষতা 70%। তাপ উৎসের তাপমাত্রা যদি 400K হয়, তবে তাপ গ্রাহকের তাপমাত্রা কত?",
          "options": [
            "120 K",
            "420 K",
            "180 K",
            "220 K"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\begin{aligned} & \\left(1-\\frac{T_{2}}{T_{1}}\\right) \\times 100 \\%=70 \\% \\ \\Rightarrow & T_{2}=400 \\times 0.3=120 \\mathrm{~K}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q28",
          "sourceTag": "RU C 21-22 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "কোন তাপ ইঞ্জিনের তাপগ্রাহকের তাপমাত্রা 350 K এবং দক্ষতা 30% হলে, তাপ উৎসের তাপমাত্রা হলো-",
          "options": [
            "105 K",
            "500 K",
            "245 K",
            "1167 K"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "সঠিক উত্তর: (খ) 500 K। দেওয়া আছে, তাপগ্রাহকের তাপমাত্রা, $T_2=350$ K, দক্ষতা, $\\eta=30\\%=0.3$। বের করতে হবে, তাপ উৎসের তাপমাত্রা, $T_1=?$। আমরা জানি, $\\eta=1-\\frac{T_2}{T_1}$। সমাধান: $0.3=1-\\frac{350}{T_1}\\Rightarrow\\frac{350}{T_1}=0.7\\Rightarrow T_1=\\frac{350}{0.7}=500$ K। দ্রষ্টব্য: $T_1=(1-\\eta)T_2=245$ K লেখা ভুল; তাপ উৎসের তাপমাত্রা সবসময় তাপগ্রাহকের চেয়ে বেশি হয়। (ঘ) 1167 K আসে $\\frac{350}{0.3}$ থেকে, যা-ও ভুল। উত্তর ও সূত্র η = 1 - T₂/T₁ সঠিক (T₁ = 350/0.7 = 500 K)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q29",
          "sourceTag": "JU A 23-24 SET-M",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিন 327° C ও 27° C তাপমাত্রার মধ্যে পরিচালিত হয়। ইঞ্জিনটি Q পরিমাণ তাপ উৎস হতে গ্রহণ করে ও 3000J তাপ গ্রাহকে বর্জন করে। Q এর মান কত?",
          "options": [
            "1000 J",
            "1500 J",
            "2000 J",
            "6000 J"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\eta=1-\\frac{T_{C}}{T_{H}}$ এখানে: $T_{H}$ হল উচ্চ তাপমাত্রা, $T_{C}$ হল কম তাপমাত্রা, $\\eta$ হল দক্ষতা। তাপমাত্রা গুলোকে কেলভিনে রূপান্তর করে পাই: $\\begin{array}{c} T_{H}=327^{\\circ} \\mathrm{C}=327+273=600 \\mathrm{~K} \\\\ T_{C}=27^{\\circ} \\mathrm{C}=27+273=300 \\mathrm{~K} \\end{array}$ এখন, দক্ষতা হবে: $\\eta=1-\\frac{300}{600}=1-0.5=0.5$। এখান থেকে আমরা পাই, ইঞ্জিনের 50% তাপ শক্তি কাজে ব্যবহৃত হয় এবং বাকি 50% তাপ গ্রাহককে বর্জন করা হয়। এখন, তাপ গ্রাহক $Q_{C}=3000 \\mathrm{~J}$ দেওয়ার পর, আমরা মোট তাপ গ্রহণ (Q) নির্ণয় করতে পারি: $\\eta=\\frac{W}{Q_{H}}$, এখানে $W=Q_{H}-Q_{C}$। এবং দক্ষতার সূত্র থেকে: $0.5=\\frac{Q_{H}-3000}{Q_{H}}$, $0.5 Q_{H}=Q_{H}-3000$, $0.5 Q_{H}=3000$, $Q_{H}=\\frac{3000}{0.5}=6000 \\mathrm{~J}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q30",
          "sourceTag": "RCC 23, JU A 23-24 SET-P",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিন $227^\\circ\\text{C}$ ও $27^\\circ\\text{C}$ তাপমাত্রার পরিসরে কাজ করে। ইঞ্জিনটির দক্ষতা কত?",
          "options": [
            "25%",
            "40%",
            "50%",
            "60%"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "ইঞ্জিনের দক্ষতা, $\\eta = \\left(1 - \\frac{T_2}{T_1}\\right) \\times 100\\% = \\left(1 - \\frac{27 + 273}{227 + 273}\\right) \\times 100\\% = 40\\%$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q31",
          "sourceTag": "JU A 23-24 SET-L",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "কোন তাপ ইঞ্জিনের তাপগ্রাহকের তাপমাত্রা 420 K এবং দক্ষতা 30%। ইঞ্জিনের দক্ষতা দ্বিগুণ করতে হলে উৎসের তাপমাত্রা কত হতে হবে?",
          "options": [
            "168 K",
            "432 K",
            "1050 K",
            "252 K"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "আমরা জানি, $\\eta = 1 - \\frac{T_2}{T_1} \\Rightarrow \\frac{T_2}{T_1} = 1 - \\eta \\Rightarrow T_1 = \\frac{T_2}{1 - \\eta}$। $\\therefore T_1' = \\frac{T_2}{1 - 2\\eta} = \\frac{420}{1 - 2 \\times 0.3} = 1050 , \\text{K}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q32",
          "sourceTag": "JU A 23-24 SET-Q",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "127° C এবং 27°C তাপমাত্রার মধ্যে কর্মরত একটি কার্নো ইঞ্জিনের কর্মদক্ষতা কত ?",
          "options": [
            "15%",
            "25%",
            "35%",
            "50%"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\eta=\\left(1-\\frac{T_2}{T_1}\\right)\\times 100\\% = \\left(1-\\frac{27+273}{127+273}\\right)\\times100\\% = (1-0.75)\\times100\\%=25\\%$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q33",
          "sourceTag": "DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি রেফ্রিজারেটরের কার্যসম্পাদন সহগ 2.5। একটি শীতল তাপাধার হতে প্রতি চক্রে 300J তাপ গ্রহণ করে। রেফ্রিজারেটর চালানোর জন্য প্রতি চক্রে বাইরে থেকে কি পরিমান কাজ সম্পাদন করতে হবে?",
          "options": [
            "120 J",
            "240 J",
            "$\\frac{2.5}{300} J$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "রেফ্রিজারেটর কর্মসম্পাদন সহগ, $\\begin{array}{l} \\mathrm{K}=\\frac{\\mathrm{Q}{1}}{\\mathrm{Q}{2}-\\mathrm{Q}{1}}=\\frac{\\mathrm{Q}{1}}{\\mathrm{~W}} \\ \\Rightarrow 2.5=\\frac{300}{\\mathrm{~W}} \\quad \\therefore \\mathrm{W}=\\frac{300}{2.5} \\mathrm{~J}=120 \\mathrm{~J} \\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q34",
          "sourceTag": "JU A 21-22 SET F",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিনের জন্য যদি তাপ উৎসের তাপমাত্রা অপরিবর্তিত রেখে তাপ গ্রাহকের তাপমাত্রা ধীরে ধীরে কমানো হয়, তাহলে ইঞ্জিনের কর্মদক্ষতা কেমনভাবে পরিবর্তিত হবে?",
          "options": [
            "বৃদ্ধি পায়",
            "অপরিবর্তিত থাকে",
            "কমতে থাকবে",
            "বলা সম্ভব নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "কার্নো ইঞ্জিনের কর্মদক্ষতা নিম্নরূপ হিসাব করা হয়: $\\eta=1-T_C/T_H$ যেখানে, $\\eta$ হল কর্মদক্ষতা, $T_C$ হল তাপ গ্রাহকের তাপমাত্রা, $T_H$ হল তাপ উৎসের তাপমাত্রা। উপরের সমীকরণ থেকে দেখা যায় যে, কর্মদক্ষতা তাপ গ্রাহকের তাপমাত্রার সাথে বিপরীতভাবে সমানুপাতিক। অর্থাৎ, তাপ গ্রাহকের তাপমাত্রা কমলে কর্মদক্ষতা বৃদ্ধি পায়। তাই, তাপ উৎসের তাপমাত্রা অপরিবর্তিত রেখে তাপ গ্রাহকের তাপমাত্রা ধীরে ধীরে কমানো হলে, ইঞ্জিনের কর্মদক্ষতা বৃদ্ধি পাবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q35",
          "sourceTag": "DU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "'প্লাজমা' পদার্থের কোন ধরনের অবস্থা?",
          "options": [
            "কঠিন",
            "আয়নিত",
            "তরল",
            "গ্যাসীয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "প্লাজমা পদার্থের উত্তপ্ত আয়োনিত অবস্থা।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q36",
          "sourceTag": "RU C 18-19",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিন 700°C তাপমাত্রায় তাপ গ্রহণ করে এবং 350°C তাপমাত্রায় তাপ বর্জন করে। ইঞ্জিন প্রতি চক্রে 1 kcal তাপ গ্রহণ করলে, প্রতি চক্রে সম্পাদিত কাজের পরিমাণ কত?",
          "options": [
            "2.1 kJ",
            "4.2 kJ",
            "1 kJ",
            "None"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$1-\\frac{350+273}{700+273}=\\frac{\\mathrm{W}}{4.2} \\therefore \\mathrm{~W}=1.51 \\mathrm{~kJ}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q37",
          "sourceTag": "RU C 18-19",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "27°C এবং 230°C তাপমাত্রাদ্বয়ের মধ্যে কার্যরত একটি কার্নো ইঞ্জিনের কর্মদক্ষতা হবে-",
          "options": [
            "25%",
            "50%",
            "60%",
            "40%"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "। $T_1 = 503\\text{ K}$, $T_2 = 300\\text{ K}$; $\\eta = (1 - \\frac{300}{503})\\times 100\\% \\approx 40.4\\% \\approx 40\\%$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q38",
          "sourceTag": "JU A 20-21 SET A",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "কার্নো ইঞ্জিনের দক্ষতা শতভাগ পেতে হলে গ্রাহকের উষ্ণতা হবে-",
          "options": [
            "0 K",
            "273.16 K",
            "0°C",
            "100°C"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\begin{aligned} & 1=1-\\frac{T_{2}}{T_{1}} \\ \\Rightarrow & \\frac{T_{2}}{T_{1}}=1-1 \\ \\Rightarrow & \\frac{T_{2}}{T_{1}}=0 \\ \\Rightarrow & T_{2}=\\mathrm{0~K}\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q39",
          "sourceTag": "RU C 17-18",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "33% কর্মদক্ষতা সম্পন্ন একটি তাপ ইঞ্জিনে $9.0\\times10^4\\ J$ তাপশক্তি সরবরাহ করা হলো। ইঞ্জিনটি কতটুকু তাপশক্তিকে কাজে রূপান্তরিত করতে পারবে?",
          "options": [
            "3000 J",
            "8400 J",
            "30000 J",
            "10000 J"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "তাপ ইঞ্জিনের কর্মদক্ষতা $(\\eta)$ হলো কাজের আউটপুট (W) ও তাপের ইনপুট $Q_{in}$ এর অনুপাত: $\\eta=\\frac{W}{Q_{\\mathrm{in}}}$। কর্মদক্ষতা শতাংশকে দশমিকে রূপান্তর $33 \\%=0.33$। কাজের পরিমাণ (W) নির্ণয়: $\\begin{array}{c} W=\\eta \\times Q_{\\text{in }}=0.33 \\times 9.0 \\times 10^{4} \\mathrm{~J} \\\\ W=2.97 \\times 10^{4} \\mathrm{~J} \\approx 30000\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q40",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "দুটি বস্তুর ঘর্ষণের ফলে তাপ উৎপন্ন হয়, এটি একটি-",
          "options": [
            "প্রত্যাবর্তী প্রক্রিয়া",
            "অপ্রত্যাবর্তী প্রক্রিয়া",
            "রুদ্ধতাপীয় প্রক্রিয়া",
            "সমোষ্ণ প্রক্রিয়া"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "অপ্রত্যাবর্তী/একমুখী প্রক্রিয়ার উদাহরণ: • বস্তুর ঘর্ষণের ফলে সৃষ্ট তাপ। • রোধকের মধ্যে প্রবাহিত বিদ্যুতের সৃষ্ট তাপ। • বন্দুক হতে গুলি ছুড়লে বারুদের বিস্ফোরণ। • বোমা বিস্ফোরণ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q41",
          "sourceTag": "JU A 18-10 SET D",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিন $800\\ K$ ও $400\\ K$ তাপমাত্রায় যে দক্ষতার কাজ করে, ঠিক সমদক্ষতার কাজ করে $T$ ও $900\\ K$ তাপমাত্রায় । তাপমাত্রা $T$ এর মান কত ?",
          "options": [
            "$900\\ K$",
            "$450\\ K$",
            "$1800\\ K$",
            "$500\\ K$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "কার্নো ইঞ্জিনের দক্ষতার সমীকরণটি হলো: $\\eta = 1 - \\frac{T_2}{T_1}$ যেখানে, $T_1$ হলো উচ্চ তাপমাত্রা (উৎস) এবং $T_2$ হলো নিম্ন তাপমাত্রা (গ্রাহক)। প্রথম ক্ষেত্রে: উৎসের তাপমাত্রা $T_1 = 800 \\text{ K}$, গ্রাহকের তাপমাত্রা $T_2 = 400 \\text{ K}$, দক্ষতা $\\eta_1 = 1 - \\frac{400}{800} = 1 - \\frac{1}{2} = 0.5$ (বা 50%)। দ্বিতীয় ক্ষেত্রে: উৎসের তাপমাত্রা $= T$, গ্রাহকের তাপমাত্রা $= 900 \\text{ K}$, দক্ষতা $\\eta_2 = 1 - \\frac{900}{T}$। শর্তানুসারে, যেহেতু উভয় ইঞ্জিনের দক্ষতা সমান ($\\eta_1 = \\eta_2$): $0.5 = 1 - \\frac{900}{T} \\Rightarrow \\frac{900}{T} = 1 - 0.5 \\Rightarrow \\frac{900}{T} = 0.5 \\Rightarrow T = \\frac{900}{0.5} = 1800 \\text{ K}$। উত্তর: তাপমাত্রা $T$ এর মান $1800 \\text{ K}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q42",
          "sourceTag": "DU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিনের উৎস তাপমাত্রা 500K। উৎস থেকে 1000 জুল তাপ গ্রহণ করে দুইটি সিংকে যথাক্রমে ২০০ জুল ও ৫০ জুল তাপ বর্জন করে। ইঞ্জিনটির কর্মদক্ষতা কত?",
          "options": [
            "75%",
            "80%",
            "95%",
            "কোনটি নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "প্রদত্ত মানসমূহ: $Q_1 = 1000\\text{ J}$, $Q_2 = 200\\text{ J} + 50\\text{ J} = 250\\text{ J}$, $\\eta = ?$। সূত্র: $\\eta = \\left( 1 - \\frac{Q_2}{Q_1} \\right) \\times 100\\%$। সমাধান: $\\eta = \\left( 1 - \\frac{250}{1000} \\right) \\times 100\\% = (1 - 0.25) \\times 100\\% = 0.75 \\times 100\\% = 75\\%$। সঠিক উত্তর: (A) 75%",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q43",
          "sourceTag": "RU H 17-18",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি তাপ ইঞ্জিন স্টীমবিন্দু ও 27°C তাপমাত্রার মধ্যে কার্যরত । ইঞ্জিনের সর্বাধিক দক্ষতা কত?",
          "options": [
            "29.5%",
            "21.75%",
            "15.52%",
            "19.57%"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\eta=\\left(1-\\frac{300}{373}\\right)\\times100\\% \\Rightarrow \\eta=19.57\\%$। তাপ ইঞ্জিনের সর্বাধিক দক্ষতা কার্নো তাপ ইঞ্জিনের তাপমাত্রার উপর নির্ভর করে: $\\eta = 1 - \\frac{T_{\\text{min}}}{T_{\\text{max}}}$। এখানে, $T_{\\text{max}} = 100^\\circ C = 373 , \\text{K}$ (স্টীমবিন্দু তাপমাত্রা $100^\\circ C$), $T_{\\text{min}} = 27^\\circ C = 300 , \\text{K}$। তাহলে, $\\eta = 1 - \\frac{300}{373} = 1 - 0.8043 = 0.1957$ বা $19.57\\%$। সুতরাং, ইঞ্জিনের সর্বাধিক দক্ষতা $19.57\\%$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q44",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিনের তাপ উৎসের তাপমাত্রা 327℃ এবং তাপগ্রাহকের তাপমাত্রা 87℃ হলে ইঞ্জিনের কর্মদক্ষতা কত?",
          "options": [
            "40%",
            "30%",
            "50%",
            "20%"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "কর্মদক্ষতা, $\\begin{aligned} \\eta & =\\frac{T_{1}-T_{2}}{T_{1}} \\times 100 \\% \\\\ & =\\frac{600 \\mathrm{~K}-360 \\mathrm{~K}}{600 \\mathrm{K}} \\times 100 \\%=40 \\% \\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q45",
          "sourceTag": "JU A 14-15 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি ইঞ্জিন 3000J তাপ গ্রহণ করে। ইঞ্জিনটি দ্বারা কি পরিমান কাজ সম্পাদিত হলে ইঞ্জিনের দক্ষতা 40% হবে?",
          "options": [
            "1000J",
            "1500J",
            "1200J",
            "3000J"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "দক্ষতা, $\\eta=\\frac{W}{Q} \\therefore \\frac{40}{100}=\\frac{W}{3000} \\Rightarrow W=\\frac{40}{100} \\times 3000 \\Rightarrow W=1200 J$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q46",
          "sourceTag": "JU A 14-15 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিনের উৎসের তাপমাত্রা 400K। এই তাপমাত্রায় উৎস থেকে ইঞ্জিনটির 836 J তাপ গ্রহণ করে এবং সিংকে 627 J তাপ বর্জন করে। ইঞ্জিনটির দক্ষতা কত?",
          "options": [
            "25%",
            "26.8%",
            "28.9%",
            "36%"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "উৎসের তাপমাত্রা, $T_1 = 400$ K, গৃহীত তাপ, $Q_1 = 836$ J, বর্জিত তাপ, $Q_2 = 627$ J। আমরা জানি, কার্নো ইঞ্জিনের দক্ষতার সূত্র হলো: $\\eta = \\left( 1 - \\frac{Q_2}{Q_1} \\right) \\times 100\\%$। মানগুলো বসিয়ে পাই: $\\eta = \\left( 1 - \\frac{627}{836} \\right) \\times 100\\% = \\left( \\frac{836 - 627}{836} \\right) \\times 100\\% = \\frac{209}{836} \\times 100\\% = 0.25 \\times 100\\% = 25\\%$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q47",
          "sourceTag": "RU H 13-14",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি ইঞ্জিন 3400 J তাপ গ্রহণ করে এবং 2400 J তাপ বর্জন। ইঞ্জিনের দক্ষতা হবে-",
          "options": [
            "39.41%",
            "2141%",
            "29.41%",
            "49..41%"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\eta = \\left( \\frac{Q_{\\text{in}} - Q_{\\text{out}}}{Q_{\\text{in}}} \\right) \\times 100\\%$ যেখানে, $Q_{\\text{in}} = 3400 , \\text{J}$ (ইনপুট তাপ), $Q_{\\text{out}} = 2400 , \\text{J}$ (বর্জিত তাপ)। দক্ষতা $\\eta = \\left( \\frac{3400 - 2400}{3400} \\right) \\times 100\\% = \\left( \\frac{1000}{3400} \\right) \\times 100\\% = 29.41\\%$। সঠিক উত্তর: (গ) 29.41%",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q48",
          "sourceTag": "DAT 14-15, MAT 14-15, JU A 11-12 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিন 300° C ও 100° C এবং আরেকটি কার্নো ইঞ্জিন 500° C ও 300° C এর মধ্যে কাজ করছে। প্রথমটির তুলনায় দ্বিতীয়টির দক্ষতা-",
          "options": [
            "74%",
            "75%",
            "135%",
            "167%"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\eta_1=\\left(1-\\frac{373}{573}\\right)=0.349$, $\\eta_2=\\left(1-\\frac{573}{773}\\right)=0.2587$। $\\therefore$ ১ম টির তুলনায় ২য় টির দক্ষতা $= \\left(\\frac{\\eta_2}{\\eta_1}\\times100\\%\\right) = \\frac{0.2587}{0.349}\\times100\\% = 74.12\\%$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q49",
          "sourceTag": "DU A 07-08",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিনের দক্ষতা 70℅। যদি তাপ উৎসের তাপমাত্রা 450K হয়, তবে তাপ গ্রাহকের তাপমাত্রা হবে-",
          "options": [
            "135K",
            "130K",
            "153K",
            "150K"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "দক্ষতা, $\\eta=1-\\frac{T_{2}}{T_{1}} \\Rightarrow 1-0.7=\\frac{T_{2}}{T_{1}} \\Rightarrow 0.3 \\times 450=T_{2} \\Rightarrow T_{2}=135 K$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q50",
          "sourceTag": "JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিন 227° C তাপমাত্রার তাপ গ্রহণ করে ও 167° C তাপমাত্রায় তাপ বর্জন করে। ইঞ্জিনটির দক্ষতা কত?",
          "options": [
            "20%",
            "25%",
            "50%",
            "কোনটিই নয়"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\begin{aligned} \\eta & =\\left(1-\\frac{167+273}{227+273}\\right) \\times 100 \\% \\\\ & =12 \\%\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q51",
          "sourceTag": "RU F 15-16",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিন পানির হিমাঙ্ক ও স্ফুটনাঙ্কের মধ্যে কার্যরত আছে। ইঞ্জিনটির দক্ষতা কত?",
          "options": [
            "100 %",
            "0 %",
            "26.8 %",
            "28.6 %"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\eta=\\left(1-\\frac{T_2}{T_1}\\right)\\times100\\% = \\left(1-\\frac{273}{373}\\right)\\times100\\%=26.8\\%$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q52",
          "sourceTag": "DU A 06-07",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিন 227°C তাপমাত্রায় তাপ গ্রহন করে ও 77°C তাপমাত্রায় তাপ বর্জন করে। ইঞ্জিনের দক্ষতা কত ?",
          "options": [
            "70%",
            "35%",
            "30%",
            "66%"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\begin{aligned} \\eta & =\\left(1-\\frac{\\mathrm{T}{2}}{\\mathrm{~T}{1}}\\right) \\times 100 \\% \\ \\therefore \\eta & =\\left(1-\\frac{350}{500}\\right) \\times 100 \\%=30 \\%\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q53",
          "sourceTag": "DU A 04-05",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        },
        {
          "typeId": 20106,
          "prompt": "একটি কার্নো ইঞ্জিনের উৎসের তাপমাত্রা 400 K। এই তাপমাত্রায় উৎস থেকে এই ইঞ্জিন 836 J তাপ গ্রহণ করে আর সিংকে 627 J তাপ বর্জন করে। তাহলে এ ইঞ্জিনের দক্ষতা-",
          "options": [
            "25%",
            "26.8%",
            "28.9%",
            "36%"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কার্নো চক্র",
            "whyThisValue": "$\\eta=\\left(1-\\frac{Q_{2}}{Q_{1}}\\right) \\times 100=\\left(1-\\frac{627}{836}\\right) \\times 100 \\%=25 \\%$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t6:q54",
          "sourceTag": "DU A 02-03",
          "formulaIndex": 0,
          "formulaLabel": "কার্নো চক্র"
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "p2-ch01-thermodynamics:t7",
      "title": "এনট্রপি",
      "questions": [
        {
          "typeId": 20107,
          "prompt": "এনট্রপির মাত্রিক সমীকরণ কোনটি?",
          "options": [
            "$[S]=[MLT^2 \\Theta^{-1}]$",
            "$[S]= [ML^2T^{-1}]$",
            "$[S]= [ML^2T^{-2} \\Theta^{-1}]$",
            "$[S]= [ML^2T^{-1} \\Theta^{-1}]$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "এনট্রপির মাত্রিক সমীকরণ হলো $$\\left[ S \\right] = \\left[ ML^2T^{-2} \\Theta^{-1} \\right]$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q1",
          "sourceTag": "CU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "5kg পানির তাপমাত্রা 10°C থেকে 100° C - এ বৃদ্ধি করলে এনট্রপির পরিবর্তন কত হবে?",
          "options": [
            "$7.599 \\times 10^3 , \\text{JK}^{-1}$",
            "$3.998 \\times 10^3 , \\text{JK}^{-1}$",
            "$5.799 \\times 10^3 , \\text{JK}^{-1}$",
            "$8.559 \\times 10^3 , \\text{JK}^{-1}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "প্রথমে, পানির ভর ($m$), প্রাথমিক তাপমাত্রা ($T_1$), এবং চূড়ান্ত তাপমাত্রা ($T_2$) চিহ্নিত করি। $m = 5 \\text{ kg}$ $T_1 = 10^{\\circ}\\text{C} = 10 + 273 = 283 \\text{ K}$ $T_2 = 100^{\\circ}\\text{C} = 100 + 273 = 373 \\text{ K}$ পানির আপেক্ষিক তাপ ($s$) হলো $4200 \\text{ J kg}^{-1}\\text{K}^{-1}$। তাপমাত্রা পরিবর্তনের জন্য এনট্রপির পরিবর্তনের সূত্রটি হলো: $$\\Delta S = ms \\ln\\left(\\frac{T_2}{T_1}\\right)$$ এখন, প্রদত্ত মানগুলো সূত্রে বসিয়ে পাই: $$\\Delta S = 5 \\text{ kg} \\times 4200 \\text{ J kg}^{-1}\\text{K}^{-1} \\times \\ln\\left(\\frac{373 \\text{ K}}{283 \\text{ K}}\\right)$$ $$\\Delta S = 21000 \\text{ J K}^{-1} \\times \\ln(1.318)$$ $$\\Delta S = 21000 \\text{ J K}^{-1} \\times 0.276$$ $$\\Delta S = 5796 \\text{ J K}^{-1}$$ প্রায়, $5.796 \\times 10^3 \\text{ J K}^{-1}$। সুতরাং, 5kg পানির তাপমাত্রা 10°C থেকে 100°C -এ বৃদ্ধি করলে এনট্রপির পরিবর্তন হবে $5.799 \\times 10^3 \\text{ JK}^{-1}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q2",
          "sourceTag": "KhU Unit-A 2025-26, KhU A 25-26",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "তাপগতিবিদ্যার কোন প্রক্রিয়ায় এন্ট্রপি স্থির থাকে?",
          "options": [
            "সমতাপীয়",
            "সমচাপীয়",
            "রুদ্ধতাপীয়",
            "সমায়তন"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "রুদ্ধতাপীয় প্রক্রিয়ায় এন্ট্রপি স্থির থাকে। এই প্রক্রিয়ায় সিস্টেম ও পারিপার্শ্বিকের মধ্যে তাপের আদান-প্রদান হয় না, ফলে এন্ট্রপির কোনো পরিবর্তন ঘটে না।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q3",
          "sourceTag": "BUP FST 24-25",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "3 kg পানির তাপমাত্রা 0°C থেকে 10°C পর্যন্ত বৃদ্ধি করলে এনট্রপির পরিবর্তন কত হবে?",
          "options": [
            "453 JK$^{-1}$",
            "101 JK$^{-1}$",
            "151 JK$^{-1}$",
            "602 JK$^{-1}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "$$\\Delta S = ms \\ln \\frac{T_2}{T_1}$$ $$= 3 \\times 4200 \\ln \\frac{10+273}{0+273} = 453 \\text{ JK}^{-1}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q4",
          "sourceTag": "GST A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "এন্ট্রপি সবচেয়ে কম থাকে কোন অবস্থায়?",
          "options": [
            "Liquid",
            "Plasma",
            "Gaseous",
            "Solid"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "রুদ্ধতাপীয় প্রক্রিয়ায় বস্তুর যে তাপগতীয় চলরাশি বা তাপীয় ধর্ম স্থির থাকে, তাকে এনট্রপি বলে। কোনো একটি যন্ত্রের তাপমাত্রার সাপেক্ষে গৃহীত বা বর্জিত তাপের পরিবর্তনের হার দ্বারা এনট্রপি পরিমাপ করা হয়। এটি আপাত বিরোধী স্থিতিকে প্রতিভাত করে। এনট্রপি হচ্ছে কোনো একটি বস্তুর বিশৃঙ্খলার পরিমাণ। কঠিন অবস্থায় এনট্রপি সবচেয়ে কম, কিন্তু গ্যাসীয় অবস্থার এনট্রপি সবচেয়ে বেশি।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q5",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "কোন তাপমাত্রায় কেলভিন ও ফারেনহাইট স্কেলে একই পাঠ পাওয়া যায়?",
          "options": [
            "574.25 K",
            "754.25 K",
            "754.25 K",
            "575.54 K"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "আমরা জানি, কেলভিন (K) ও ফারেনহাইট (°F) স্কেলের মধ্যে সম্পর্ক: $K=\\frac{5}{9}(F-32)+273.15$ $K=F$ বসিয়ে পাই: $F=\\frac{5}{9}(F-32)+273.15$ $F=\\frac{5 F}{9}-\\frac{160}{9}+273.15$ $$\\begin{array}{c} F-\\frac{5 F}{9}=-\\frac{160}{9}+273.15 \\ \\frac{4 F}{9}=-\\frac{160}{9}+273.15 \\ \\frac{4 F}{9}=\\frac{-160+(273.15 \\times 9)}{9} \\ \\frac{4 F}{9}=\\frac{-160+2458.35}{9}=\\frac{2298.35}{9} \\end{array}$$ $4 F=2298.35 \\Rightarrow F=\\frac{2298.35}{4}=574.25$ (ক) প্রশ্নটি তাপমাত্রা স্কেলের হওয়ায় টাইপ ১-এর উপযোগী; (খ) অপশন খ) ও গ) উভয়ই 754.25 K ডুপ্লিকেট; (গ) 2298.35 ÷ 4 = 574.59 K (273 ব্যবহার করলে 2297 ÷ 4 = 574.25 K, যা মার্ক করা উত্তর ক)-এর সাথে মেলে)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q6",
          "sourceTag": "GST A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "প্রত্যাবর্তী প্রক্রিয়ায় এন্ট্রপির পরিবর্তনের জন্য কোনটি সত্য?",
          "options": [
            "$\\triangle$s > 0",
            "$\\triangle$s < 0",
            "$\\triangle$s = 0",
            "$\\triangle$s ≥ 0"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "প্রত্যাবর্তী প্রক্রিয়ায় $\\frac{Q_1}{T_1} = \\frac{Q_2}{T_2}$ কাজেই চিহ্নসহ $\\oint \\frac{\\text{dQ}}{\\text{T}} = 0$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q7",
          "sourceTag": "JnU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "0°C তাপমাত্রায় 40g বরফকে 0°C তাপমাত্রার 40g পানিতে পরিণত করতে এন্ট্রপির পরিবর্তন কত?",
          "options": [
            "49.2 $\\times10^0$ J$k^{-1}$",
            "$49.2\\times10^2JK^{-1}$",
            "$49.2\\times10^1JK^{-1}$",
            "$49.2\\times10^3KJK^{-1}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "দেওয়া আছে, $$\\begin{aligned} m & =40 \\mathrm{~g} \\\\ & =40 \\times 10^{-3} \\mathrm{~kg} \\end{aligned}$$ আমরা জানি, এনট্রপির পরিবর্তন, $$\\begin{array}{l} d s=\\frac{m l f}{273} \\quad\\left[l f=3.36 \\times 10^{5} \\mathrm{~J} \\mathrm{~kg}^{-1}\\right] \\\\ =\\frac{40 \\times 10^{-3} \\times 3.36 \\times 10^{5}}{273} \\\\ =49 \\cdot 2 \\mathrm{JK}^{-1} \\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q8",
          "sourceTag": "RB 23, প্রামাণিক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "এনট্রপি পরিমাপ করে সিস্টেমের",
          "options": [
            "তাপমাত্রা",
            "শৃঙ্খলা",
            "অন্তঃস্থ শক্তি",
            "বিশৃঙ্খলা"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "এন্ট্রপি বিশৃঙ্খলা পরিমাপের একক। এনট্রপি, $dS = \\frac{dQ}{T}$; এর একক : $JK^{-1}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q9",
          "sourceTag": "JU A 24-25 SET-7",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "কোন অবস্থায় বস্তুর এনট্রপি সবচেয়ে কম থাকে?",
          "options": [
            "তরল",
            "বায়বীয়",
            "কঠিন",
            "প্লাজমা"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "এন্ট্রপি হলো একটি সিস্টেমের বিশৃঙ্খলতা বা এলোমেলোতার পরিমাপ। কঠিন অবস্থায় অণুগুলো শক্তভাবে বিন্যস্ত থাকে এবং কম্পন খুবই অল্প হয়, ফলে তাদের গতিশীলতার স্বাধীনতা খুবই কম থাকে এবং গঠন অত্যন্ত সুশৃঙ্খল থাকে। তাই কঠিন পদার্থে বিশৃঙ্খলতা সবচেয়ে কম, অর্থাৎ এন্ট্রপি সর্বনিম্ন।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q10",
          "sourceTag": "GST A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "$0^{\\circ}$ সেন্টিগ্রেড তাপমাত্রায় 273 গ্রাম বরফকে একই তাপমাত্রায় পানিতে পরিণত করা হল। এন্ট্রপির পরিবর্তন কত? [বরফ গলনের সুপ্ততাপ = 80 ক্যালরি/গ্রাম]",
          "options": [
            "273 ক্যালরি/কেলভিন",
            "80 ক্যালরি/কেলভিন",
            "3.4125 ক্যালরি/কেলভিন",
            "0.293 ক্যালরি/কেলভিন"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "$$\\begin{aligned} d S & =\\frac{m l f}{T} \\\\ & =\\frac{273 \\times 80}{273} \\\\ & =80 \\mathrm{calk}^{-1}\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q11",
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "$100^\\circ C$ তাপমাত্রার $373\\ kg$ পানিকে $100^\\circ C$ তাপমাত্রার বাষ্পে পরিণত করা হলে, এনট্রপির পরিবর্তন হবে- [পানির বাষ্পীভবনের সুপ্ততাপ $=2.26\\times10^6\\ J/kg$]",
          "options": [
            "$2.26\\times10^{6}J/K$",
            "$842.98\\times10^6J/K$",
            "$165.04\\times10^6J/K$",
            "$847.01\\times10^6J/K$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "$$dS=\\frac{dQ}{T}=\\frac{ml_v}{T}=\\frac{373\\times2.26\\times10^6}{373}=2.26\\times10^6J/K$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q12",
          "sourceTag": "DU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "$0^\\circ C$ তাপমাত্রার $273\\ kg$ বরফকে $0^\\circ C$ তাপমাত্রার পানিতে রূপান্তর করা হলে এনট্রপির পরিবর্তন কত হবে? [বরফ গলনের আপেক্ষিক সুপ্ততাপ হলো $3.36\\times10^5\\ J/kg$]",
          "options": [
            "$917.28\\times10^5\\ J/K$",
            "$3.36\\times10^5\\ J/K$",
            "$273\\times10^5\\ J/K$",
            "$O\\ J/K$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "$$dS=\\frac{dQ}{T}=\\frac{ml_f}{T}=\\frac{273\\times3.36\\times10^5}{273}=3.36\\times10^5J/K$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q13",
          "sourceTag": "DU A 16-17",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "0°C এ কোনটির এন্ট্রপি সবচেয়ে বেশী?",
          "options": [
            "1.0mol H2O(s)",
            "1.0mol H2O(l)",
            "1.0mol H2O(g)",
            "1.0mol H2(g) + 0.5mol O2(g)"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "ক অপশনে পানি কঠিন অবস্থায়, কঠিন অবস্থায় এনট্রপি সবচেয়ে কম। খ অপশনে পানি তরল অবস্থায়, তরল অবস্থায় এনট্রপি কঠিন অবস্থার চেয়ে বেশি। গ অপশনে পানি গ্যাসীয় অবস্থায়, গ্যাসীয় অবস্থায় এনট্রপি সবচেয়ে বেশি। কিন্তু ঘ অপশনে দুইটি গ্যাস বিদ্যমান তাই বিশৃঙ্খলা বা এনট্রপি সবচেয়ে বেশি। সুতরাং, সঠিক উত্তর “ঘ”।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q14",
          "sourceTag": "RU C 20-21 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "0°C তাপমাত্রার 5kg ঠান্ডা পানি কে 32°C তাপমাত্রায় উন্নীত করলে এনট্রপির পরিবর্তন কেমন হবে?",
          "options": [
            "ধনাত্মক",
            "ঋণাত্মক",
            "সমান থাকবে",
            "প্রদত্ত তথ্যে উত্তর সম্ভব নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "$dS=\\frac{\\mathrm{dQ}}{\\mathrm{T}}=\\mathrm{ms} \\ln \\frac{\\mathrm{T}{2}}{\\mathrm{~T}{1}}=5 \\times 4200 \\times \\ln \\frac{305}{273}=+2327.63 \\mathrm{Jk}^{-1}$ সুতরাং এনট্রপির পরিবর্তন ধনাত্মক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q15",
          "sourceTag": "JU A 21-22 SET M",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "100°C তাপমাত্রার 4 kg পানিকে 100°C তাপমাত্রার বাষ্পে পরিণত করলে এনট্রপির পরিবর্তন কত হবে?",
          "options": [
            "2.42 × 10⁴ JK⁻¹",
            "3.42 × 10⁴ JK⁻¹",
            "4.42 × 10⁴ JK⁻¹",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "আমরা জানি, এনট্রপি, $\\mathrm{dS}=\\frac{\\mathrm{m} \\ell_{\\mathrm{v}}}{\\mathrm{T}}=\\frac{4 \\times 2268000}{(273+100)}=24321.72 \\mathrm{~J} / \\mathrm{K} = 2.43 \\times 10^{4} \\mathrm{~J} / \\mathrm{K}$ এখানে, ভর, $m = 4\\text{ kg}$, তাপমাত্রা, $T = 100^\\circ\\text{C} = (100+273) = 373\\text{ K}$ এবং বাষ্পীভবনের আপেক্ষিক সুপ্ততাপ, $l_v = 2268000\\text{ Jkg}^{-1}$ ব্যাখ্যায় l_v = 2.268 × 10⁶ J/kg ধরায় 2.43 × 10⁴ J/K হয়েছে; স্ট্যান্ডার্ড l_v = 2.26 × 10⁶ J/kg ব্যবহার করলে 2.4236 × 10⁴ ≈ 2.42 × 10⁴ J K⁻¹ আসে, যা মার্ক করা উত্তর ক)-এর সাথে হুবহু মেলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q16",
          "sourceTag": "JU A 20-21 SET C",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "এন্ট্রপি হচ্ছে কোন সিস্টেমের-",
          "options": [
            "শৃংখলার পরিমাপ",
            "আপেক্ষিক শৃংখলার পরিমাপ",
            "বিশৃংখলার পরিমাপ",
            "আপেক্ষিক বিশৃংখলার পরিমাপ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "এন্ট্রপি হচ্ছে সিস্টেমের বিশৃঙ্খলাতার মাপকাঠি।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q17",
          "sourceTag": "RU C 15-16",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "সুপারকন্ডাক্টর সাধারণ কন্ডাক্টরের চেয়ে বেশি সুশৃঙ্খল । যদি সুপারকন্ডাক্টর এবং সাধারণ কন্ডাক্টর অবস্থায় এনট্রপি যথাক্রমে $S_s$ এবং $S_n$ হয় তবে নিম্নের কোনটি সঠিক?",
          "options": [
            "$S_s=S_n$",
            "$S_s>S_n$",
            "$S_s<S_n$",
            "$S_s\\ge S_n$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "এনট্রপি বিশৃঙ্খলতার পরিমাপক বলে সুপার কন্ডাক্টরের............. এনট্রপি কম। কোনো সিস্টেমের বিশৃঙ্খলার সূচক পরিমাপকে এনট্রপি বলে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q18",
          "sourceTag": "DU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "0° C তাপমাত্রার 2.1 kg বরফ 40° C তাপমাত্রার 5.9 kg পানির সাথে মিশ্রিত করা হলো । মিশ্রণের তাপমাত্রা কত হবে? পানির আপেক্ষিক তাপ $=4.2\\times10^3J\\ kg^{-1}K^{-1}$, বরফ গলনের আপেক্ষিক সুপ্ততাপ $=3.36\\times10^5\\ J\\ kg^{-1}$.",
          "options": [
            "7.5° C",
            "9.5° C",
            "10.5° C",
            "8.5° C"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "মিশ্রণের তাপমাত্রা $\\theta^\\circ C$ হলে, বরফ কর্তৃক গৃহীত তাপ = পানি কর্তৃক বর্জিত তাপ $\\Rightarrow 2.1\\times3.36\\times10^5+2.1\\times4.2\\times10^3(\\theta-0) = 5.9\\times4.2\\times10^3(40-\\theta)$ $\\Rightarrow 705600+8820\\theta=991200-24780\\theta \\Rightarrow \\theta=8.5^\\circ C$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q19",
          "sourceTag": "DU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "এনট্রপি কোন ভৌত ধর্মের পরিমান প্রদান করে?",
          "options": [
            "তাপ",
            "চাপ",
            "শৃঙ্খলা",
            "বিশৃঙ্খলা"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "এন্ট্রপি বিশৃঙ্খলার পরিমাপ প্রদান করে। একটি সিস্টেমের এনট্রপি যত বেশি হবে, সিস্টেমটি তত বেশি বিশৃঙ্খল হবে। উদাহরণস্বরূপ, একটি বরফখণ্ডের এনট্রপি কম, কারণ এটি একটি সুশৃঙ্খল অবস্থায় রয়েছে। বরফ গলে পানিতে পরিণত হলে এনট্রপি বৃদ্ধি পায়, কারণ পানি বরফের চেয়ে কম সুশৃঙ্খল।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q20",
          "sourceTag": "NSTU C 18-19",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "100°C তাপমাত্রার 2 kg পানিকে 100°C তাপমাত্রার বাষ্পে পরিণত করলে এনট্রপির পরিবর্তন কত?",
          "options": [
            "$4.52\\times10^4JK^{-1}$",
            "$1.21\\times10^4JK^{-1}$",
            "$165.6\\times10^4JK^{-1}$",
            "$1.13\\times10^4JK^{-1}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "এনট্রপির পরিবর্তন, $d s=\\frac{m l_v}{T}$ $$\\begin{array}{l} =\\left(\\frac{2 \\times 2268000}{100+273}\\right) J \\mathrm{~K}^{-1} \\\\ =1.21 \\times 10^{4} J \\mathrm{~K}^{-1} \\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q21",
          "sourceTag": "RU H 12-13",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "100°C তাপমাত্রায় 2kg পানিকে 100°C তাপমাত্রার বাষ্পে পরিণত করলে এনট্রপির পরিবর্তন কত? (পানির বাস্পীভবনের আপেক্ষিক সুপ্ততাপ = 2.26 × 10⁶ J kg⁻¹)",
          "options": [
            "4.52 × 10⁶ JK⁻¹",
            "1.21 × 10⁴ JK⁻¹",
            "165.6 × 10⁴ JK⁻¹",
            "1.13 × 10⁶ JK⁻¹"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "$$\\begin{aligned} d S & =\\frac{d Q}{T} \\\\ & =\\frac{m l_{V}}{T} \\\\ & =\\frac{2 \\times 2.26 \\times 10^{6}}{373} \\\\ & =1.21 \\times 10^{4} \\mathrm{JK}^{-1}\\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q22",
          "sourceTag": "RU H 10-11",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "এনট্রপি কিসের পরিমাপ নির্দেশ করে ?",
          "options": [
            "মোট তাপ",
            "সুশৃঙ্খলতা",
            "বিশৃঙ্খলার",
            "তাপমাত্রা"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "এনট্রপি হল একটি প্রাকৃতিক রাশি যা কোনও ভৌত ব্যবস্থার বিশৃঙ্খলা-মাত্রা বা বিশৃঙ্খলা পরিমাপ করে। এনট্রপির মান যত বেশি হয়, ব্যবস্থা তত বেশি বিশৃঙ্খল হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q23",
          "sourceTag": "DU A 07-08",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        },
        {
          "typeId": 20107,
          "prompt": "20°C -এর 2kg পানির সঙ্গে 50°C এর 1kg পানি মিশালে মিশ্রনের তাপমাত্রা হবে—",
          "options": [
            "35°C",
            "50°C",
            "30°C",
            "70°C"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "এনট্রপি",
            "whyThisValue": "$50^{\\circ} \\mathrm{C}$ এর পানি $\\theta$ তে পৌঁছাতে বর্জিত তাপ, $\\mathrm{H}{1}=4200 \\times 1 \\times(50-\\theta)$ $20^{\\circ} \\mathrm{C}$ এর পানি $\\theta$ তে পৌঁছাতে গৃহীত তাপ, $\\mathrm{H}{2}=2 \\times 4200 \\times(\\theta-20)$ $$\\therefore 4200(50-\\theta)=2 \\times 4200(\\theta-20) \\therefore \\theta=30^{\\circ} \\mathrm{C}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t7:q24",
          "sourceTag": "DU A 03-04",
          "formulaIndex": 0,
          "formulaLabel": "এনট্রপি"
        }
      ]
    },
    {
      "typeNumber": 8,
      "typeKey": "p2-ch01-thermodynamics:t8",
      "title": "রেফ্রিজারেটর",
      "questions": [
        {
          "typeId": 20108,
          "prompt": "একটি রেফ্রিজারেটরের কর্মসম্পাদন সহগ 2.5। এটি প্রতি চক্রে শীতল তাপাধার থেকে 500 জুল তাপ শোষণ করলে, রেফ্রিজারেটরটি চালানোর জন্য প্রতি চক্রে বাইরে থেকে কী পরিমাণ কাজ সম্পাদন করতে হবে?",
          "options": [
            "200 J",
            "250 J",
            "100 J",
            "150 J"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "রেফ্রিজারেটর",
            "whyThisValue": "কর্মসম্পাদন সহগ (COP) $= 2.5$",
            "steps": [
              "শীতল তাপাধার থেকে গৃহীত তাপ $Q_c = 500, J$ সূত্র: রেফ্রিজারেটরের কর্মসম্পাদন সহগ $COP = \\frac{Q_c}{W}$ এখানে, $Q_c$ = শীতল তাপাধার থেকে নেওয়া তাপ, $W$ = প্রতি চক্র সম্পন্ন কাজ মান বসাই: $2.5 = \\frac{500}{W}$ $W = \\frac{500}{2.5}$ $W = 200 J$"
            ]
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t8:q1",
          "sourceTag": "KhU B Unit 24-25",
          "formulaIndex": 0,
          "formulaLabel": "রেফ্রিজারেটর"
        },
        {
          "typeId": 20108,
          "prompt": "একটি রেফ্রিজারেটরের শীতল তাপধার থেকে 400J তাপ গ্রহণ করে উষ্ণ তাপাধারে 800J তাপশক্তি বর্জন করে। রেফ্রিজারেটরের কার্য সম্পাদন সহগ কত?",
          "options": [
            "1",
            "0.5",
            "2",
            "3"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "রেফ্রিজারেটর",
            "whyThisValue": "COP বা K $= \\frac{Q_2}{Q_1 - Q_2} = \\frac{400}{800 - 400} = 1$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t8:q2",
          "sourceTag": "JU A 24-25 [Set : 6",
          "formulaIndex": 0,
          "formulaLabel": "রেফ্রিজারেটর"
        },
        {
          "typeId": 20108,
          "prompt": "একটি রান্নাঘরের দেয়াল সিলিং এবং মেঝে তাপীয় অন্তরক পদার্থ দিয়ে তৈরি। রান্নাঘরে একটি সাধারণ রেফ্রিজারেটরের দরজা খুলে তা চালু রাখা হলে রান্নাঘরের তাপমাত্রা-",
          "options": [
            "কমবে",
            "স্থির থাকবে",
            "বাড়বে",
            "প্রথমে বাড়বে পরে কমবে"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "রেফ্রিজারেটর",
            "whyThisValue": "একটি সাধারণ রেফ্রিজারেটরের দরজা খুলে তা চালু রাখা হলে রান্নাঘরের তাপমাত্রা বাড়বে। অনেকে মনে করতে পারেন যে ফ্রিজ যেহেতু ঠান্ডা বাতাস বের করে, তাই ঘরও ঠান্ডা হবে। কিন্তু তাপগতিবিদ্যার দ্বিতীয় সূত্র এবং রেফ্রিজারেটরের কার্যপ্রণালী অনুযায়ী এটি সম্ভব নয়। এর কারণগুলো হলো:",
            "steps": [
              "নিট তাপ উৎপাদন: রেফ্রিজারেটর তার ভেতরের কক্ষ থেকে যে পরিমাণ তাপ শোষণ করে, তার চেয়ে বেশি পরিমাণ তাপ পেছনের কন্ডেন্সারের মাধ্যমে বাইরে ছেড়ে দেয়।",
              "কম্প্রেসরের কাজ: রেফ্রিজারেটরের কম্প্রেসর চালানোর জন্য বৈদ্যুতিক শক্তি খরচ হয়। এই শক্তির একটি বড় অংশ তাপশক্তিতে রূপান্তরিত হয়ে ঘরে ছড়িয়ে পড়ে।",
              "অন্তরক দেয়াল: যেহেতু রান্নাঘরটি তাপীয় অন্তরক পদার্থ দিয়ে তৈরি, তাই উৎপন্ন এই বাড়তি তাপ বাইরে যেতে পারে না।",
              "বদ্ধ সিস্টেম: দরজা খুলে রাখলে ফ্রিজটি পুরো ঘরকে ঠান্ডা করার চেষ্টা করে কিন্তু ক্রমাগত পেছনের কয়েল দিয়ে তাপ নির্গত করায় কক্ষের মোট তাপশক্তির পরিমাণ বাড়তে থাকে।"
            ]
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t8:q3",
          "sourceTag": "DU A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "রেফ্রিজারেটর"
        }
      ]
    },
    {
      "typeNumber": 9,
      "typeKey": "p2-ch01-thermodynamics:t9",
      "title": "Cp এবং Cv",
      "questions": [
        {
          "typeId": 20109,
          "prompt": "স্থির চাপে মোলার আপেক্ষিক তাপ $C_p = \\frac{5R}{2}$, স্থির আয়তনে মোলার আপেক্ষিক তাপ কত?",
          "options": [
            "$\\frac{R}{2}$",
            "$\\frac{2}{R}$",
            "$\\frac{3R}{2}$",
            "$\\frac{7R}{2}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "Cp এবং Cv",
            "whyThisValue": "প্রদত্ত মানসমূহ: স্থির চাপে মোলার আপেক্ষিক তাপ $C_p = \\frac{5R}{2}$, স্থির আয়তনে মোলার আপেক্ষিক তাপ $C_v = ?$ সূত্র: মায়ারের সূত্রানুযায়ী, স্থির চাপে মোলার আপেক্ষিক তাপ ($C_p$) এবং স্থির আয়তনে মোলার আপেক্ষিক তাপ ($C_v$) এর মধ্যে সম্পর্কটি হলো: $$C_p - C_v = R$$ যেখানে $R$ হলো আদর্শ গ্যাস ধ্রুবক। প্রদত্ত সূত্র থেকে আমরা $C_v$ এর মান নির্ণয় করতে পারি: $C_v = C_p - R$ এখন, $C_p = \\frac{5R}{2}$ মানটি সূত্রে বসিয়ে পাই: $C_v = \\frac{5R}{2} - R = \\frac{5R - 2R}{2} = \\frac{3R}{2}$ সুতরাং, স্থির আয়তনে মোলার আপেক্ষিক তাপ হলো $\\frac{3R}{2}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t9:q1",
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "formulaIndex": 0,
          "formulaLabel": "Cp এবং Cv"
        },
        {
          "typeId": 20109,
          "prompt": "$\\gamma = 1.67$ হলে, গ্যাসটির অণু কত পারমাণবিক হবে ?",
          "options": [
            "এক",
            "দ্বি",
            "ত্রি",
            "বহু"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "Cp এবং Cv",
            "whyThisValue": "এক পারমাণবিক গ্যাসের জন্য, $\\gamma$→1.67 • দ্বি-পারমাণবিক গ্যাসের জন্য, $\\gamma$→ 1.43",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t9:q2",
          "sourceTag": "KhU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "Cp এবং Cv"
        }
      ]
    },
    {
      "typeNumber": 10,
      "typeKey": "p2-ch01-thermodynamics:t10",
      "title": "তাপীয় সূত্র",
      "questions": [
        {
          "typeId": 20110,
          "prompt": "একটি গাড়ির টায়ারে 30℃ তাপমাত্রায় বায়ু ভর্তি করা হলো। টায়ারের ভিতরের চাপ যদি 6.6% বৃদ্ধি পায়, তাহলে টায়ারটি বিস্ফোরিত হওয়ার সম্ভাবনা রয়েছে। এই অবস্থায় কত °C তাপমাত্রা পর্যন্ত গাড়িটি নিরাপদে চালানো যাবে?",
          "options": [
            "50",
            "45",
            "60",
            "40"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "প্রদত্ত তথ্য অনুযায়ী, প্রাথমিক তাপমাত্রা, $T_{1} = 30^{\\circ}\\text{C} = (30 + 273)\\text{K} = 303\\text{K}$ ধরা যাক, প্রাথমিক চাপ, $P_{1} = P$ চাপের বৃদ্ধি, $\\Delta P = 6.6\\%$ বিস্ফোরণের সময় চাপ, $P_{2} = P_{1} + \\Delta P = P + 0.066P = 1.066P$ গ্যাসের চাপ ও তাপমাত্রার সম্পর্ক অনুযায়ী, $\\frac{P_{1}}{T_{1}} = \\frac{P_{2}}{T_{2}}$ $\\frac{P}{303} = \\frac{1.066P}{T_{2}}$ $T_{2} = \\frac{1.066P \\times 303}{P}$ $T_{2} = 1.066 \\times 303$ $T_{2} = 323.0\\text{K}$ $T_{2} = 323.0\\text{K} = (323.0 - 273)^{\\circ}\\text{C} = 50^{\\circ}\\text{C}$ সুতরাং, টায়ারটি নিরাপদে $50^{\\circ}\\text{C}$ তাপমাত্রা পর্যন্ত চালানো যাবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q1",
          "sourceTag": "KhU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "তাপ গতিবিদ্যার কোন সূত্রকে ভিত্তি করে থার্মোমিটার তৈরী করা হয়?",
          "options": [
            "শূন্যতম",
            "প্রথম",
            "দ্বিতীয়",
            "তৃতীয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "। তাপগতীয় সাম্যাবস্থা ও তাপমাত্রার ধারণা শূন্যতম সূত্র থেকে আসে, যা থার্মোমিটার তৈরির মূল ভিত্তি।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q2",
          "sourceTag": "KhU A 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "কোন তাপমাত্রায় এবং পারদ স্তম্ভ চাপে বিশুদ্ধ বরফ, পানি এবং জলীয় বাষ্প একটি তাপীয় সাম্যবস্থায় থাকে?",
          "options": [
            "4° C, 4.58 mm Hg",
            "0° C, 4.58 mm Hg",
            "23.16 Κ, 4.85 mm Hg",
            "273.16 Κ. 4.58 mm Hg"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "যে তাপমাত্রা ও চাপে বিশুদ্ধ বরফ, পানি এবং জলীয় বাষ্প একই সঙ্গে তাপীয় সাম্যাবস্থায় থাকে, সেটি হলো ত্রিবিন্দু (Triple Point)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q3",
          "sourceTag": "KhU B Unit 24-25",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "দুটি এক পরমাণুক আদর্শ গ্যাস পরস্পরের সাথে তাপীয় সাম্যাবস্থায় আছে। A গ্যাস m ভরের অণু দ্বারা গঠিত, এবং B গ্যাস 4m ভরের অণু দ্বারা গঠিত। A গ্যাসের আয়তন B গ্যাসের আয়তনের দ্বিগুণ। এদের চাপের অনুপাত $\\frac{P_A}{P_B}$ কত ?",
          "options": [
            "$\\frac{1}{4}$",
            "$\\frac{1}{2}$",
            "1",
            "2"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "দুইটি এক-পরমাণুক আদর্শ গ্যাস পরস্পরের সাথে তাপীয় সাম্যাবস্থায় আছে। A গ্যাস m ভরের অণু দ্বারা গঠিত, এবং B গ্যাস 4m ভরের অণু দ্বারা গঠিত। A গ্যাসের আয়তন B গ্যাসের আয়তনের দ্বিগুণ। এদের চাপের অনুপাত $P_A/P_B$ কত? অর্থাৎ, $P_A V_A = P_B V_B \\Rightarrow P_A (2V_B) = P_B V_B \\Rightarrow \\frac{P_A}{P_B} = \\frac{1}{2}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q4",
          "sourceTag": "DU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "$PV^{\\gamma}$ ধ্রুবক সমীকরণে দ্বিপরমাণুক গ্যাসের ক্ষেত্রে ɤ এর মান কত?",
          "options": [
            "1.20",
            "1.40",
            "1.33",
            "কোনোটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "একপরমাণু=1.67,দ্বিপরমাণু =1.41,ত্রিপরমাণু=1.33 ব্যাখ্যায় দ্বিপরমাণুক গ্যাসের মান 1.41 লেখা হলেও আদর্শ মান γ = 7/5 = 1.40 (সঠিক উত্তর খ) 1.40)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q5",
          "sourceTag": "JnU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "নিচের কোনটি তাপগতিবিদ্যার প্রথম সূত্র?",
          "options": [
            "$\\Delta H=Q+W$",
            "$\\Delta Q=\\Delta E+W$",
            "$\\Delta E=P\\Delta V$",
            "None"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "তাপগতিবিদ্যার প্রথম সূত্র: শক্তি একরূপ থেকে অন্যরূপে পরিবর্তিত হতে পারে কিন্তু একে কখনো সৃষ্টি বা ধ্বংস করা যায় না। সিস্টেমের উপর কাজ সম্পাদিত হলে, তাপের পরিমাণ = অভ্যন্তরীণ শক্তির পরিবর্তন + সিস্টেম দ্বারা সম্পাদিত কাজ। $\\therefore \\Delta \\mathrm{Q}=\\Delta \\mathrm{E}+\\mathrm{W}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q6",
          "sourceTag": "CU A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "তাপগতিবিদ্যার ১ম ও ২য় সুত্রের সমন্বিত রূপ কোনটি?",
          "options": [
            "TdS=dU-VdP",
            "Tds=dU-PdV",
            "TdS=dU+VdP",
            "TdS=dU+PdV"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "তাপগতিবিদ্যার ১ম সুত্র, $\\begin{aligned} d Q & =d U+d W \\ \\Rightarrow d Q & =d U+P d V[d W=P d v] …… (i) \\end{aligned}$ তাপগতিবিদ্যার ২য় পুত্র, $\\begin{array}{c} d S=\\frac{d Q}{T}…… (ii) \\\\ T d S=d U+P d V \\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q7",
          "sourceTag": "GST A 21-22",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "তাপগতিবিদ্যার প্রথম সূত্র কোনটি?",
          "options": [
            "$\\Delta \\mathrm{Q}=\\Delta \\mathrm{U}+\\Delta \\mathrm{W}$",
            "$\\Delta \\mathrm{W}=\\Delta \\mathrm{Q}+\\Delta \\mathrm{U}$",
            "$\\Delta \\mathrm{Q}=\\Delta \\mathrm{W}-\\Delta \\mathrm{U}$",
            "$\\Delta W=\\Delta Q-\\Delta U$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "তাপগতিবিদ্যার প্রথম সূত্র: তাপগতিবিদ্যার প্রথম সূত্র তাপগতীয় সিস্টেমের ক্ষেত্রে শক্তির নিত্যতা সূত্রেরই একটি সংস্করণ। সহজ কথায়, এই সূত্র বলে যে বিচ্ছিন্ন সিস্টেমের ক্ষেত্রে শক্তির পরিমাণ ধ্রুব থাকে; শক্তি একরূপ থেকে অন্যরূপে রূপান্তরিত করা গেলেও তা সৃষ্টি বা ধ্বংস করা যায়না। $\\therefore \\Delta \\mathrm{Q}=\\Delta \\mathrm{U}+\\Delta \\mathrm{W}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q8",
          "sourceTag": "CU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "প্রকৃতিতে “তাপমাত্রা” নামক তাপগতীয় চলরাশির পরিচয় পাওয়া যায় কোন সূত্র থেকে?",
          "options": [
            "তাপ গতিবিদ্যার শূন্যতম সূত্র",
            "তাপ গতিবিদ্যার প্রথম সূত্র",
            "তাপ গতিবিদ্যার দ্বিতীয় সূত্র",
            "তাপ গতিবিদ্যার প্রথম ও দ্বিতীয় সূত্র"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "তাপমাত্রা নামক তাপগতীয় চলরাশি প্রাকৃতিতে পরিচয় পায় তাপ গতিবিদ্যার শূন্যতম সূত্র থেকে। এই সূত্রটি বলে যে, যদি দুটি থার্মোডায়নামিক সিস্টেম তৃতীয় একটি সিস্টেমের সঙ্গে থার্মাল ইকুইলিব্রিয়ামে থাকে, তাহলে তারা একে অপরের সঙ্গে থার্মাল ইকুইলিব্রিয়ামে থাকে। তাই সঠিক উত্তর: তাপ গতিবিদ্যার শূন্যতম সূত্র",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q9",
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "তাপবিদ্যারপ্রথম সূত্র নিচের কোন দুটির মধ্যে সম্পর্ক স্থাপন করে?",
          "options": [
            "বল ও শক্তি",
            "কাজ ও ক্ষমতা",
            "তাপ ও কাজ",
            "তাপ ও বল"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "তাপ গতিবিদ্যার প্রথম সূত্র হল: $Q=\\Delta U+W$ যেখানে, ★ $\\mathrm{Q}$ হল তাপের পরিমাণ। ★ $\\Delta U$ হল অভ্যন্তরীণ শক্তির পরিবর্তন। ★ W হল কাজের পরিমাণ। এই সূত্রটি বলছে যে, একটি বিচ্ছিন্ন সিস্টেমে প্রবাহিত তাপের পরিমাণ তার অভ্যন্তরীণ শক্তির পরিবর্তন এবং সিস্টেমে কৃত কাজের সমষ্টির সমান। সুতরাং, তাপ গতিবিদ্যার প্রথম সূত্র তাপ ও কাজের মধ্যে সম্পর্ক স্থাপন করে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q10",
          "sourceTag": "ইসহাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "একটি তাপীয় ইঞ্জিন প্রতিটি চক্রে ধনাত্মক কাজ করে এবং তাপ হারায়, কিন্তু ইঞ্জিনটি কোনো তাপ গ্রহণ করে না। ইঞ্জিনটি তাপগতিবিদ্যার কোন সূত্রকে লঙ্ঘন করে?",
          "options": [
            "শূন্যতম সূত্র",
            "প্রথম সূত্র",
            "দ্বিতীয় সূত্র",
            "তৃতীয় সূত্র"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "একটি তাপীয় ইঞ্জিন চক্রীয় প্রক্রিয়ায় কাজ করে, তাই এক চক্র শেষে অভ্যন্তরীণ শক্তির পরিবর্তন $\\Delta\\text{U} = 0$ । প্রথম সূত্র অনুযায়ী, $\\text{Q} = \\Delta\\text{U} + \\text{W}$ এখানে চক্রে মোট তাপ $\\text{Q} = \\text{Q}{1} - \\text{Q}{2}$ ( $\\text{Q}{1}$ = গৃহীত তাপ, $\\text{Q}{2}$ = বর্জিত তাপ)। $\\Delta\\text{U} = 0$ হওয়ায় $\\text{W} = \\text{Q}{1} - \\text{Q}{2}$ প্রশ্নে বলা হয়েছে ইঞ্জিন কোনো তাপ গ্রহণ করে না, অর্থাৎ $\\text{Q}{1} = 0$ । আবার সে তাপ হারায়, অর্থাৎ $\\text{Q}{2} > 0$ । তাহলে $\\text{W} = 0 - \\text{Q}{2} = -\\text{Q}{2}$ , যা ঋণাত্মক। কিন্তু প্রশ্নে বলা হয়েছে ইঞ্জিন ধনাত্মক কাজ করে ( $\\text{W} > 0$ )। এটি সম্ভব নয়। অর্থাৎ ইঞ্জিনটি তাপ গ্রহণ না করেই কাজ করেছে এবং উপরন্তু তাপও ছাড়ছে। এতে শক্তির মোট পরিমাণ বেড়ে যাচ্ছে, যা শক্তির সংরক্ষণশীলতা নীতির বিরুদ্ধে। শক্তির সংরক্ষণশীলতারই গাণিতিক রূপ তাপগতিবিদ্যার প্রথম সূত্র। তাই এটি প্রথম সূত্র লঙ্ঘন করে। দ্বিতীয় সূত্র নয় কেন? দ্বিতীয় সূত্রের (কেলভিন-প্ল্যাঙ্ক বিবৃতি) লঙ্ঘন হতো যদি ইঞ্জিন একটিমাত্র তাপাধার থেকে তাপ নিয়ে সবটুকু কাজে রূপান্তর করত। কিন্তু এখানে ইঞ্জিন কোনো তাপই নিচ্ছে না, তাই প্রথম সূত্রই আগে ভেঙে যাচ্ছে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q11",
          "sourceTag": "DU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "একটি আদর্শ গ্যাস তাপ অন্তরক আবরণযুক্ত দৃঢ় পাত্রে শূন্য মাধ্যমে প্রসারিত হলো (মুক্ত সম্প্রসারণ)। ফলে নিম্নের কোনটি ঘটে?",
          "options": [
            "অভ্যন্তরীণ শক্তির কোনো পরিবর্তন হয় না",
            "তাপমাত্রা হ্রাস পায়",
            "চাপের কোনাে পরিবর্তন হয় না",
            "দশার পরিবর্তন হয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "এটি আদর্শ গ্যাসের মুক্ত সম্প্রসারণ (Free Expansion) প্রক্রিয়া। ১. পাত্রটি তাপ অন্তরক হওয়ায় বাইরে থেকে কোনো তাপ সরবরাহ করা হয় না বা বাইরে তাপ বর্জিত হয় না, অর্থাৎ তাপ পরিবর্তন $dQ = 0$ । ২. গ্যাসটি শূন্য মাধ্যমে প্রসারিত হওয়ায় বাহ্যিক কোনো চাপের বিরুদ্ধে কাজ করতে হয় না, অর্থাৎ কৃতকাজ $dW = 0$ । তাপগতিবিদ্যার প্রথম সূত্রানুসারে: $dQ = dU + dW$ মানগুলো বসিয়ে পাই: $0 = dU + 0$ $\\therefore dU = 0$ যেহেতু অভ্যন্তরীণ শক্তির পরিবর্তন শূন্য ( $dU = 0$ ), তাই আদর্শ গ্যাসের ক্ষেত্রে অভ্যন্তরীণ শক্তি কেবল তাপমাত্রার উপর নির্ভর করায় তাপমাত্রারও কোনো পরিবর্তন হয় না (অর্থাৎ তাপমাত্রা স্থির থাকে)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q12",
          "sourceTag": "DU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "শক্তির নিত্যতা সূত্রটি তাপগতিবিদ্যার কোন সূত্রের সাহায্যে ব্যাখ্যা করা যায়?",
          "options": [
            "শূন্যতম সূত্র",
            "দ্বিতীয় সূত্র",
            "প্রথম সূত্র",
            "প্রথম ও দ্বিতীয় সূত্র"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "ধাতু অভিন্ন হওয়ায় তাপের ফলে সংগঠিত প্রসারণ অ্যালুমিনিয়ামের প্রতি অংশে সমান এবং একই দিকে সংগঠিত হবে। কারণ, গরম করলে প্রতিটি দিকেই তাপীয় প্রসারণ ঘটে। তাই অ্যালুমিনিয়ামের এই রিং গরম করলে বাইরের ব্যাসার্ধ যেমন বাড়বে, তেমনি ভেতরের ব্যাসার্ধও বাড়বে।",
            "steps": [
              "প্রশ্ন ২৬",
              "তাপগতিবিদ্যার প্রথম সূত্র তাপগতীয় সিস্টেমের ক্ষেত্রে শক্তির নিত্যতা সূত্রেরই একটি সংস্করণ। এই সূত্র বলে যে, বিচ্ছিন্ন সিস্টেমের ক্ষেত্রে শক্তির পরিমাণ ধ্রুব থাকে। শক্তি একরূপ থেকে অন্যরূপে রূপান্তরিত করা গেলেও তা সৃষ্টি বা ধ্বংস করা যায়না।"
            ]
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q13",
          "sourceTag": "RU C 20-21 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "কোন গ্যাসের আপেক্ষিক তাপদ্বয়ের অনুপাত γ= 1.4 হলে, গ্যাসটির অণু -",
          "options": [
            "এক পারমাণবিক",
            "দ্বি-পারমাণবিক",
            "ত্রি-পারমাণবিক",
            "বহু পারমাণবিক"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "গ্যাসের আপেক্ষিক তাপদ্বয়ের অনুপাত বা গামা (γ) হলো স্থির চাপে গ্যাসের জাপেক্ষিক তাপ (Cp) ও স্থির আয়তনে গ্যাসের আাপক্ষিক তাপ (Cv) এর অনুপাত। এক পারমাণবিক গ্যাসের ক্ষেত্রে, Cp হলো 5/2R এবং Cv হলো 3/2R, তাই গামা হলো 1.67। দ্বিপারমাণবিক গ্যাসের ক্ষেত্রে, Cp হলো 7/2R এবং Cv হলো 5/2R, তাই গামা হলো 1.4। বহুপারমাণবিক গ্যাসের ক্ষেত্রে, Cp হলো 4R এবং Cv হলো 3R, তাই গামা হলো 1.33।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q14",
          "sourceTag": "ইসহাক স্যার, RU C 20-21 (SET 2)",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "তাপগতিবিদ্যার দ্বিতীয় সূত্র হতে পাওয়া যায়-",
          "options": [
            "শক্তির সংরক্ষণশীলতা",
            "জড়তার ধারণা",
            "দশা পার্থক্য",
            "এন্ট্রপির ধারণা"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "ক্লসিয়াসের মতে তাপগতিবিদ্যার দ্বিতীয় সূত্র নিম্নরূপ: বিশ্বের এনট্রপি ক্রমাগত বৃদ্ধি পাচ্ছে। একে এনট্রপি বৃদ্ধির সূত্রও বলা যায়। আমরা স্বাভাবিকভাবে এনট্রপির মাধ্যমে তাপগতিবিদ্যার দ্বিতীয় সূত্রের সংজ্ঞা নিম্নলিখিতভাবে দিতে পারি। সংজ্ঞা: প্রকৃতির সকল ভৌত অথবা রাসায়নিক ক্রিয়া এমনভাবে সংঘটিত হয় যার ফলে সার্বিক ব্যবস্থার এনট্রপি বৃদ্ধি পায়। সীমায়িত ক্ষেত্রে একটি প্রত্যাবর্তী প্রক্রিয়ার এনট্রপি অপরিবর্তিত থাকে। তাপগতিবিদ্যার দ্বিতীয় সূত্রকে গাণিতিকভাবে সংজ্ঞায়িত করার জন্য ধরা যাক একটি ব্যবস্থার প্রাথমিক ও চূড়ান্ত অবস্থা A ও B-তে এনট্রপির মান যথাক্রমে $S^A$ এবং $S^B$ । সুতরাং ব্যবস্থাটির এনট্রপির পরিবর্তন, $\\mathrm{S}{\\mathrm{B}}-\\mathrm{S}{\\mathrm{A}}=\\int_{\\mathrm{A}}^{\\mathrm{B}} \\frac{d \\mathrm{Q}}{\\mathrm{T}}$ ……….(1,31) যদি A ও B অবস্থা দুটি পরস্পর খুবই কাছাকাছি হয়, তবে লেখা যায়, $d \\mathrm{~S}=\\frac{d \\mathrm{Q}}{\\mathrm{T}}$ $\\therefore d \\mathrm{Q}=\\mathrm{T} d \\mathrm{~S}$ …………..(1,32) এটিই তাপগতিবিদ্যার দ্বিতীয় সূত্রের গাণিতিক সংজ্ঞা।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q15",
          "sourceTag": "RU C 16-17",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "এক টুকরা কর্কযুক্ত 0°C তাপমাত্রার একটি বরফখণ্ড বরফ পানিতে ভাসমান । বরফখণ্ডটি গলে গেলে পানির স্তরের উচ্চতা-",
          "options": [
            "বৃদ্ধি পাবে",
            "কমে যাবে",
            "সমান থাকবে",
            "আদি অবস্থায় পানি ও বরফের অনুপাতের উপর নির্ভরশীল"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "পানির উচ্চতার কোনো পরিবর্তন হবে না।কারণ বরফটি যতটুকু পানি নিয়ে বরফে পরিণত হয়েছে বরফটি বিকারে থাকা পানির উপর ততটাই জায়গা নিয়ে আছে।তাই বরফ পানিতে পরিণত হলে এর উচ্চতার কোনো পরিবর্তন হবে না। যদি কর্কটি বরফখণ্ডের ভেতরে আটকে থাকে (পুরোপুরি বরফ দ্বারা বেষ্টিত), তবে বরফটি গলে যাওয়ার পর পানির স্তরের কোনো পরিবর্তন হবে না। এর কারণগুলো হলো: আর্কিমিডিসের নীতি: একটি ভাসমান বস্তু তার ওজনের সমান ওজনের পানি অপসারণ করে। এখানে বরফ এবং কর্কের মিলিত ওজন যে পরিমাণ পানি অপসারণ করেছিল, বরফ গলে যাওয়ার পর সেই পানির ওজন এবং কর্কের দ্বারা অপসারিত পানির ওজন আগের সমানই থাকে। ঘনত্বের প্রভাব: বরফ যখন গলে পানিতে পরিণত হয়, তখন তার আয়তন কমে যায়। এই কমে যাওয়া আয়তন ঠিক ততটুকুই হয় যতটুকু অংশ বরফটি পানির ওপরে জাগিয়ে রেখেছিল। ফলে গলে যাওয়া পানি আগের খালি হওয়া স্থানটি ঠিকঠাক পূরণ করে দেয়। কর্কের ভূমিকা: যেহেতু কর্ক বরফের চেয়েও হালকা এবং সেটি বরফের সাথে ভাসছিল, বরফ গলে যাওয়ার পর কর্কটি একাই পানিতে ভাসতে থাকবে। কর্কটি তখনও তার নিজের ওজনের সমান পানি অপসারণ করবে, যা সে বরফের ভেতরে থাকা অবস্থায়ও করছিল।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q16",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "একটি বীকারে এক খন্ড বরফ পানিতে ভাসছে। বরফখন্ডটি সম্পূর্ণ গলে গেলে পানির উচ্চতার কি পরিবর্তন হবে?",
          "options": [
            "বাড়বে",
            "কমবে",
            "অপরিবর্তিত থাকবে",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "না পানির উচ্চতার কোনো পরিবর্তন হবে না।কারণ বরফটি যতটুকু পানি নিয়ে বরফে পরিণত হয়েছে বরফটি বিকারে থাকা পানির উপর ততটাই জায়গা নিয়ে আছে।তাই বরফ পানিতে পরিণত হলে এর উচ্চতার কোনো পরিবর্তন হবে না।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q17",
          "sourceTag": "RU C 14-15",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "0°C তাপমাত্রার একটি বরফের ব্লক গলছে। বরফ পানিতে পরিণত হওয়ার পরমুহুর্তে এই পানি ও সমান ভরের বরফের মধ্য -",
          "options": [
            "পানির তাপমাত্রা বেশী",
            "পানির তাপ বেশী",
            "পানির ঘনত্ব কম",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "0°C তাপমাত্রায় বরফ গলে পানিতে পরিণত হওয়ার পর সেই পানি ও সমান ভরের বরফের মধ্যে পানির তাপ বেশি হয়। এর কারণ হলো, বরফ 0°C তাপমাত্রায় পানিতে পরিণত হওয়ার সময় সুপ্ততাপ (latent heat) শোষণ করে। যদিও তাপমাত্রা একই থাকে (0°C), কিন্তু সুপ্ততাপ শোষণের ফলে পানির অভ্যন্তরীণ শক্তি বরফের চেয়ে বেশি হয়। এছাড়াও, পানির আপেক্ষিক তাপ বরফের আপেক্ষিক তাপের চেয়ে বেশি।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q18",
          "sourceTag": "RU C 13-14",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "একটু জ্বলন্ত চুলার পাশে দাড়ালে গরম হওয়ার কারণ?",
          "options": [
            "পরিবহণ",
            "পরিচালন",
            "বিকিরণ",
            "সবগুলো"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "আমরা যদি জ্বলন্ত আগুনের পাশে দাঁড়াই, তখন এক ধরনের তাপ অনুভব করি। আমরা যখন রোদে দাঁড়াই, তখন যে তাপ অনুভব করি, সেই তাপও পরিবহন কিংবা পরিচলন পদ্ধতিতে সূর্য থেকে তোমার কাছে পৌঁছায়নি, এই তাপ সঞ্চালনের পদ্ধতির নাম বিকিরণ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q19",
          "sourceTag": "JU A 17-18 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "তাপ ধারণ ক্ষমতার একক কত?",
          "options": [
            "JK-2",
            "JK-1",
            "JK-3",
            "J²K²"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "তাপ ধারণ ক্ষমতার একক : J K⁻¹ প্রশ্ন ও বিকল্পে JK-1 মূলত J K⁻¹ (একইভাবে JK-2 → J K⁻², JK-3 → J K⁻³)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q20",
          "sourceTag": "JU A 16-17 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "তাপমাত্রা থেকে বিদ্যুৎ শক্তি পাওয়া সম্ভব কোন ক্রিয়ায়?",
          "options": [
            "সীবেক",
            "পেলশিয়ার",
            "থমসন",
            "সম্ভব নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "তাপমাত্রা থেকে বিদ্যুৎ শক্তি পাওয়া সম্ভব সীবেক ক্রিয়ায়। সীবেক: দুটি ভিন্ন ধাতুর দণ্ডকে দুই প্রান্তে যোগ করে বদ্ধ বর্তনী সৃষ্টি করে তার দুই প্রান্তকে দুটি ভিন্ন তাপমাত্রায় রাখলে তাদের মধ্য দিয়ে বিদ্যৎ প্রবাহিত হয় । একে সিবেক ক্রিয়া অথবা পেলশিয়ার-সিবেক ক্রিয়া বলা হয়ে থাকে",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q21",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "একটি সীসার বুলেট কোথাও বাধাপ্রাপ্ত হয়ে তাপমাত্রা 100°C বৃদ্ধি পেল।সীসার আপেক্ষিক তাপ 200Jkg-1K-1।যদি অন্য কোন ভাবে তাপ নষ্ট না হয় তবে বুলেটের বেগ কত হবে?",
          "options": [
            "100ms-1",
            "1200ms-1",
            "200ms-1",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "আমরা জানি, গতিশক্তি= $K E=\\frac{1}{2} m v^{2}$ ঘেখানে:",
            "steps": [
              "$v$ বুলেটের বেগ তাপীয় শক্তি Q: $Q=m c \\Delta T$ প্রশ্নমতে, $K E=Q$ তাহলে, $\\frac{1}{2} m v^{2}=m c \\Delta T$ $\\frac{1}{2} v^{2}=c \\Delta T$ $\\begin{array}{c} v^{2}=2 c \\Delta T \\\\ v=\\sqrt{2 c \\Delta T} \\end{array}$ $\\begin{array}{c} v=\\sqrt{2 \\times 200 \\times 100} \\\\ v=\\sqrt{40000} \\\\ v=200 \\mathrm{~m} / \\mathrm{s} \\end{array}$ প্রশ্ন ও বিকল্পে Jkg-1K-1 → J kg⁻¹ K⁻¹ এবং ms-1 → m s⁻¹। হিসাব v = √(2×200×100) = 200 m s⁻¹ সঠিক।"
            ]
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q22",
          "sourceTag": "JU A 15-16 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "420m উঁচু একটি জলপ্রপাতের তলদেশ ও শীর্ষদেশের তাপমাত্রার পার্থক্য কত? (ধর, পতিত পানির সমস্ত শক্তিই তাপমাত্রা বৃদ্ধিতে ব্যয় হয়)",
          "options": [
            "9.8 K",
            "0.98 K",
            "98 K",
            "196 K"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "এক্ষেত্রে বিভব শক্তি = পরিবর্তিত তাপ শক্তি $\\begin{array}{l}m g h=m s \\Delta \\theta \\\\ g h=s \\Delta \\theta \\ \\Delta \\theta=\\frac{g h}{s} \\\\ =\\frac{9.8 \\times 420}{4200} \\\\ =0.98 \\mathrm{~K} \\\\ \\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q23",
          "sourceTag": "RU H 15-16",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "বরফের আপেক্ষিক তাপ হলো-",
          "options": [
            "210 JKg-1K-1",
            "2100 Jkg-1K-1",
            "4200 Jkg-1K-1",
            "140 Jkg-1K-1"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "বরফের আপেক্ষিক তাপ = $2100 \\mathrm{Jkg}^{-1} \\mathrm{~K}^{-1}$ • পানির আপেক্ষিক তাপ $=4200 \\mathrm{Jkg}^{-1} \\mathrm{~K}^{-1}$ বিকল্পে Jkg-1K-1 মূলত J kg⁻¹ K⁻¹।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q24",
          "sourceTag": "JU A 14-15 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "বিশুদ্ধ পানিকে 8°C হতে 1°C পর্যন্ত ঠান্ডা করা হল, পানির আয়তন-",
          "options": [
            "বৃদ্ধি পাবে",
            "হ্রাস পাবে",
            "প্রথমে বৃদ্ধি পাবে ও পরে হ্রাস পাবে",
            "প্রথমে হ্রাস পাবে ও পরে বৃদ্ধি পাবে"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "পানির অস্বাভাবিক তাপমাত্রা নির্ভরশীল বিস্তারের কারণে, পানিকে 8° C থেকে 1° C ঠান্ডা করলে এটি প্রথমে সংকুচিত হয় এবং পরে প্রসারিত হয়। 8° C থেকে 4° C পর্যন্ত ঠান্ডা করার সময়, পানির ঘনত্ব বৃদ্ধি পায়, তাই এটি সংকুচিত হয়। 4° C এ, পানির ঘনত্ব সর্বোচ্চ হয়। 4° C থেকে 1° C পর্যন্ত ঠান্ডা করার সময়, পানির ঘনত্ব হ্রাস পায়, তাই এটি প্রসারিত হয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q25",
          "sourceTag": "RU H 14-15",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "পানির আপেক্ষিক তাপ হল-",
          "options": [
            "210 Jkg-1K-1",
            "2100 Jkg-1K-1",
            "4200Jkg-1K-1",
            "140 Jkg-1K-1"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "পানির আপেক্ষিক তাপ $=4200 \\mathrm{~J} \\mathrm{~kg}^{-1} \\mathrm{~K}^{-1}$ বরফের আপেক্ষিক তাপ $=2100 \\mathrm{~J} \\mathrm{~kg}^{-1} \\mathrm{~K}^{-1}$ বিকল্পে Jkg-1K-1 মূলত J kg⁻¹ K⁻¹।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q26",
          "sourceTag": "JU A 14-15 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "200V ও 1000W নিমজ্জক হিটার 15 মিনিটে কিছু পানির তাপমাত্রা 25°C হতে 100°C- এ বৃদ্ধি করে। হিটারের কর্মদক্ষতা 90% হলে পানির পরিমাণ কত ছিল? (পানির আ:তাপ = 4200 J kg-1 K-1)",
          "options": [
            "2.22 kg",
            "2.57 kg",
            "2.99 kg",
            "3.03 kg"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "$\\begin{aligned} m s \\Delta \\theta & =n P t \\ \\Rightarrow m & =\\frac{n P t}{s \\Delta \\theta} \\\\ & =\\frac{\\frac{90}{100} \\times 1000 \\times 15 \\times 60}{4200 \\times 75} \\\\ & =2.57 \\mathrm{~kg} .\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q27",
          "sourceTag": "RU H 13-14",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "10 গ্রাম পানি 4° সেঃ থেকে 14° সেঃ তাপমাত্রায় উন্নীত করতে কত ক্যালরী তাপ প্রয়োজন?",
          "options": [
            "10 Calories",
            "14 Calories",
            "100 Calories",
            "140 Calories"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "প্রয়োজনীয় তাপ $=10\\times10^{-3}\\times4200\\times(14-4)=420\\ J=100\\ cal.$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q28",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "5gm ভরের একটি সীসার বুলেট কোন দেয়ালে বাধাপ্রাপ্ত হলে তার তাপমাত্রা 160K বৃদ্ধি পায়। অন্য কোন ভাবে তাপ নষ্ট না হলে বুলেটের বেগ কত ছিল? (সীসার আপেক্ষিক তাপ = 125 Jkg-1K-1)",
          "options": [
            "137 ms-1",
            "141.42 ms-1",
            "200 ms-1",
            "500 ms-1"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "$\\begin{aligned} E_k = H \\ \\Rightarrow \\frac{1}{2} m \\nu^{2} & =m s \\Delta \\theta \\\\ \\text{ or, } \\nu & =\\sqrt{2 S \\Delta \\theta} \\\\ & =\\sqrt{2 \\times 125 \\times 160}=200 \\mathrm{~ms}^{-1}\\end{aligned}$ প্রশ্ন ও বিকল্পে Jkg-1K-1 → J kg⁻¹ K⁻¹ এবং ms-1 → m s⁻¹। হিসাব v = √(2×125×160) = 200 m s⁻¹ সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q29",
          "sourceTag": "RU H 12-13, তপন স্যার",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "একটি জলপ্রপাতে 120 m উপর হতে পানি নিচে পতিত হয়। উপরের ও নিচের পানির তাপমাত্রার পার্থক্য কত?",
          "options": [
            "0.28°C",
            "0.26°C",
            "0.24°C",
            "0.21°C"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "একটি জলপ্রপাতে 120 m উপর হতে পানি নিচে পতিত হলে উপরের ও নিচের পানির তাপমাত্রার পার্থক্য হবে 0.28°C। ব্যাখ্যা: যখন পানি একটি নির্দিষ্ট উচ্চতা থেকে পতিত হয়, তখন এর স্থিতিশক্তি (potential energy) তাপশক্তিতে (heat energy) রূপান্তরিত হয়। যদি সমস্ত স্থিতিশক্তি তাপশক্তিতে রূপান্তরিত হয়, তাহলে আমরা লিখতে পারি: স্থিতিশক্তি = তাপশক্তি $mgh = ms\\Delta \\theta$ যেখানে, $m$ = পানির ভর $g$ = অভিকর্ষজ ত্বরণ ( $9.8 \\text{ m/s}^2$ ) $h$ = উচ্চতা ( $120 \\text{ m}$ ) $s$ = পানির আপেক্ষিক তাপ ( $4200 \\text{ J/kg°C}$ ) $\\Delta \\theta$ = তাপমাত্রার পার্থক্য উভয় পক্ষ থেকে $m$ বাদ দিলে পাই: $gh = s\\Delta \\theta$ সুতরাং, তাপমাত্রার পার্থক্য, $\\Delta \\theta = \\frac{gh}{s}$ এখন মানগুলো বসিয়ে পাই: $\\Delta \\theta = \\frac{9.8 \\text{ m/s}^2 \\times 120 \\text{ m}}{4200 \\text{ J/kg°C}}$ $\\Delta \\theta = \\frac{1176}{4200}$ $\\Delta \\theta = 0.28 \\text{ °C}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q30",
          "sourceTag": "BUTEX 12-13, JU A 12-13 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "তাপের যান্ত্রিক সমতার একক হল-",
          "options": [
            "জুল/ ক্যালরী",
            "ওয়াট",
            "ক্যালরী",
            "একক নেই"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "তাপের যান্ত্রিক সমতার একক হলো- জুল/ক্যালরি",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q31",
          "sourceTag": "JU A 11-12 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "কোনো সিস্টেম 1500 J তাপ শোষণ করে এবং 82 J কাজ সম্পাদন করে। সিস্টেমের অন্তঃস্থ শক্তির পরিবর্তন হবে-",
          "options": [
            "1418 J",
            "1232 J",
            "1582 J",
            "1237 J"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "$\\Delta Q=\\Delta U+\\Delta W\\ \\ \\Rightarrow\\Delta U=\\Delta Q-\\Delta W=(1500-82)=1418\\ J$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q32",
          "sourceTag": "DU A 06-07",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "10 গ্রাম পানি 4°C থেকে 14°C তাপমাত্রায় উন্নীত করতে কত ক্যালরি তাপ প্রয়োজন?",
          "options": [
            "10",
            "14",
            "100",
            "140"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "$\\begin{aligned} H & =m S \\Delta \\theta \\\\ & =0.01 \\times 4200 \\times(14-4) \\\\ & =420 \\mathrm{~J}=100 \\mathrm{cal} .\\end{aligned}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q33",
          "sourceTag": "RU F 13-14",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "পানি, বরফ ও জলীয় বাষ্প যে তাপমাত্রায় একসঙ্গে থাকতে পারে তাহলো-",
          "options": [
            "0°C",
            "273.16K",
            "100°C",
            "4°C"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "যে তাপমাত্রায় বরফ, পানি ও সেক্ষেত্রে, $~~\\text{T}=a\\text{X}=\\frac{\\text{T}_p}{\\text{X}_p}\\text{X}=\\text{T}_p \\frac{\\text{X}}{\\text{X}p}$ ত্রৈধবিন্দু (Triple point) : একটি নির্দিষ্ট চাপে যে তাপমাত্রায় কোনো পদার্থ কঠিন, তরল ও বায়বীয় রূপে সাম্যাবস্থায় থাকে তাকে ওই পদার্থের ত্রৈধবিন্দু বলে। পানির ত্রৈধবিন্দু (Triple point of water) : $4.58\\text{ mm}$ পারদ স্তম্ভ চাপে যে তাপমাত্রায় বিশুদ্ধ বরফ, পানি ও জলীয় বাষ্প একটি তাপীয় সাম্যাবস্থায় থাকে তাকে পানির ত্রৈধ বিন্দু বলে। পানির ত্রৈধ বিন্দু $\\text{T}{tr} = 273.16\\text{ K}$ । জলীয় বাষ্প একসঙ্গে থাকতে পারে তাকে ত্রৈধবিন্দু বলে। এর ঠিক মান হলো 273.16 K বা $0.01^{\\circ}C$ ।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q34",
          "sourceTag": "DU A 03-04",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "একটি ঘরের কোনো দেয়ালের ক্ষেত্রফল 30m2। দেয়ালটি ইটের তৈরি এবং এর পুরুত্ব 25cm ঘরের বাইরের তাপমাত্রা 4°C হলে দেয়াল কি হারে তাপ ঘরের মধ্যে প্রবেশ করছে নির্ণয় কর। ইটের পরিবাহকত্ব 0.6Wm-1K-1",
          "options": [
            "280W",
            "284W",
            "288W",
            "292W"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "$\\mathrm{Q}=\\frac{\\mathrm{KA} \\Delta \\theta \\mathrm{t}}{\\mathrm{d}}=\\frac{0.6 \\times 30 \\times 4}{25 \\times 10^{-2}}=288 \\mathrm{~W}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q35",
          "sourceTag": "DU A 03-04",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "গ্যাসের অভ্যন্তরীণ শক্তি নির্ভর করে কিসের উপর?",
          "options": [
            "চাপের",
            "আয়তনের",
            "তাপমাত্রার",
            "ঘনত্বের"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "আদর্শ গ্যাসের অভ্যন্তরীণ শক্তি শুধুমাত্র তার তাপমাত্রার উপর নির্ভর করে, তার চাপ বা আয়তনের উপর নির্ভর করে না। একে মেয়ারের প্রকল্প (Mayer's hypothesis) বলা হয়। আদর্শ গ্যাসের অভ্যন্তরীণ শক্তি হল তার অণুগুলির গতিশক্তি এবং আন্তঃআণবিক বলের শক্তির যোগফল।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q36",
          "sourceTag": "AFMC 22-23, RU G 17-18",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "তাপবিদ্যার প্রথম সূত্র নীচের কোন দুটির মধ্যে সম্পর্ক স্থাপন করে?",
          "options": [
            "তাপ ও কাজ",
            "বল ও শক্তি",
            "তাপ ও বল",
            "কাজ ও ক্ষমতা"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "তাপবিদ্যার প্রথম সূত্র কৃতকাজ এবং তাপের মধ্যে সম্পর্ক স্থাপন করে। এর গাণিতিক রূপ হলো: W = JH।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q37",
          "sourceTag": "RU G 16-17",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        },
        {
          "typeId": 20110,
          "prompt": "কোন বস্তুর তাপ ধারণ ক্ষমতা 150 J/°C হলে এর তাপমাত্রা 80°C-20°C নামিয়ে আনতে কি পরিমাণ তাপ শক্তি বের করতে হবে?",
          "options": [
            "1200J",
            "3000J",
            "9000J",
            "15000J"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "তাপীয় সূত্র",
            "whyThisValue": "প্রয়োজনীয় তাপশক্তি $=\\Delta \\theta \\times$ তাপধারণ ক্ষমতা $=(80-20)^{\\circ} \\mathrm{C} \\times 150=9000 \\mathrm{~J}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t10:q38",
          "sourceTag": "DU A 01-02",
          "formulaIndex": 0,
          "formulaLabel": "তাপীয় সূত্র"
        }
      ]
    },
    {
      "typeNumber": 11,
      "typeKey": "p2-ch01-thermodynamics:t11",
      "title": "গৃহীত তাপ = বর্জিত তাপ",
      "questions": [
        {
          "typeId": 20111,
          "prompt": "একখণ্ড বরফ উপর থেকে ভূমিতে পতিত হলো। এতে পতন শক্তির 50% তাপে রূপান্তরিত হওয়ায় বরফ খণ্ডটির এক-চতুর্থাংশ গলে গেল। খণ্ডটি কত km উচ্চতা হতে পতিত হয়েছিল?",
          "options": [
            "1.714",
            "8.57",
            "17.14",
            "34.28"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "গৃহীত তাপ = বর্জিত তাপ",
            "whyThisValue": "$\\begin{array}{l}\\text{ } \\frac{50}{100} \\mathrm{mgh}=\\frac{\\mathrm{m}}{4} \\mathrm{~L} \\ \\Rightarrow \\mathrm{~h}=\\frac{3.36 \\times 10^{5}}{4 \\times 0.5 \\times 9.8}=17.14 \\mathrm{~km}\\end{array}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t11:q1",
          "sourceTag": "KhU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "গৃহীত তাপ = বর্জিত তাপ"
        },
        {
          "typeId": 20111,
          "prompt": "2kg ভরের একটি বস্তু 3m উচ্চতা থেকে পড়ে তাপে রুপান্তরিত হলে তাপের পরিমাণ কত হবে?",
          "options": [
            "14.01 Cal",
            "20.01 Cal",
            "24.01 Cal",
            "34.01 Cal"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গৃহীত তাপ = বর্জিত তাপ",
            "whyThisValue": "$\\mathrm{Q}=\\mathrm{mgh}=2 \\times 9.8 \\times 3=58.8 \\mathrm{~J}=\\left(\\frac{58.8}{4.2}\\right)=14.01 \\mathrm{cal}$ Q = mgh = 2 × 9.8 × 3 = 58.8 J। 1 cal = 4.2 J ধরে সঠিক মান 58.8 / 4.2 = 14.00 cal (4.186 J ধরলে 14.05 cal); Chorcha-র উত্তরকী-তে 14.01 Cal দেওয়া আছে (নিকটতম বিকল্প ক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t11:q2",
          "sourceTag": "AFMC 22-23",
          "formulaIndex": 0,
          "formulaLabel": "গৃহীত তাপ = বর্জিত তাপ"
        },
        {
          "typeId": 20111,
          "prompt": "যদি পতনশীল পানির সমস্ত শক্তিই তাপমাত্রা বৃদ্ধিতে ব্যয় হয়, তবে 420 m মিটার উঁচু জলপ্রপাতের তলদেশ ও শীর্ষদেশের পানির তাপমাত্রার পার্থক্য কত হবে? [g = 10 ms-²] পতনশীল পানির সমন্ত শক্তিই তাপমাত্রা বৃদ্ধিতে ব্যয় হয়।",
          "options": [
            "1.0 K",
            "0.50 K",
            "4.0 K",
            "0.4 K"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "গৃহীত তাপ = বর্জিত তাপ",
            "whyThisValue": "$mgh = ms \\Delta \\theta \\Rightarrow \\Delta \\theta = \\frac{gh}{s} = \\frac{10 \\times 420}{4200} = 1 K$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t11:q3",
          "sourceTag": "JU A 24-25 SET-10",
          "formulaIndex": 0,
          "formulaLabel": "গৃহীত তাপ = বর্জিত তাপ"
        },
        {
          "typeId": 20111,
          "prompt": "একটি জলপ্রপাত 900m উঁচু। যদি ধরা হয় পতিত পানির গতিশক্তির অর্ধেক তাপে পরিণত হয়, তাহলে তাপমাত্রা বৃদ্ধি কত?",
          "options": [
            "0.1°C",
            "0.53°C",
            "1°C",
            "1.05°C"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "গৃহীত তাপ = বর্জিত তাপ",
            "whyThisValue": "। $\\frac{1}{2}mgh = ms\\Delta\\theta \\Rightarrow \\Delta\\theta = \\frac{9.8\\times 900}{2\\times 4200} = 1.05\\text{ K} = 1.05^\\circ\\text{C}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t11:q4",
          "sourceTag": "JU A 2024-25 Set 13",
          "formulaIndex": 0,
          "formulaLabel": "গৃহীত তাপ = বর্জিত তাপ"
        }
      ]
    },
    {
      "typeNumber": 12,
      "typeKey": "p2-ch01-thermodynamics:t12",
      "title": "কৃতকাজ",
      "questions": [
        {
          "typeId": 20112,
          "prompt": "$10^{5}$ pascal বায়ুমণ্ডলীয় চাপে 1 Kg পানিকে ১.৬৭ ঘনমিটার বাষ্পে রূপান্তর করতে অভ্যন্তরীণ শক্তি পরিবর্তনের পরিমাণ নির্ণয় কর।",
          "options": [
            "$2 \\mathrm{~kJ}$",
            "$2 \\mathrm{MJ}$",
            "$22.6 \\mathrm{~kJ}$",
            "$22.6 \\mathrm{MJ}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কৃতকাজ",
            "whyThisValue": "$$\\mathrm{dQ}=\\mathrm{dU}+\\mathrm{P} . \\mathrm{dV}$$ $$\\begin{aligned} \\Rightarrow \\mathrm{dU} & =\\mathrm{dQ}-\\mathrm{P} . \\mathrm{dV} \\\\ & =\\mathrm{ml}_{\\mathrm{V}}-\\mathrm{P} . \\mathrm{dV}=1 \\times 2.26 \\times 10^{6}-10^{5} \\times 1.67=2.09 \\times 10^{6}=2 \\mathrm{MJ} \\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t12:q1",
          "sourceTag": "FET 21-22",
          "formulaIndex": 0,
          "formulaLabel": "কৃতকাজ"
        },
        {
          "typeId": 20112,
          "prompt": "$252 \\text{ ms}^{-1}$ বেগে গতিশীল একটি সিসার বুলেট থামানো হলো। অন্য কোনোভাবে শক্তি ব্যয় না হলে বুলেটটির তাপমাত্রা কত বৃদ্ধি পাবে? (সিসার আপেক্ষিক তাপ $126 \\text{ J kg}^{-1} \\text{ K}^{-1}$ )",
          "options": [
            "$252^{\\circ}\\text{C}$",
            "$126^{\\circ}\\text{C}$",
            "$240^{\\circ}\\text{C}$",
            "$158^{\\circ}\\text{C}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কৃতকাজ",
            "whyThisValue": "$$\\frac{1}{2}mv^2 = ms\\Delta \\theta \\Rightarrow \\Delta \\theta = \\frac{v^2}{2s} = \\frac{(252)^2}{2 \\times 126} = \\frac{63504}{252} = 252^{\\circ}\\text{C}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t12:q2",
          "sourceTag": "JU A 24-25 SET-2",
          "formulaIndex": 0,
          "formulaLabel": "কৃতকাজ"
        },
        {
          "typeId": 20112,
          "prompt": "1kg বরফ গলাতে কতটুকু তাপ প্রয়োজন?",
          "options": [
            "3.3kj",
            "33.6kj",
            "336.0kj",
            "3360kj"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কৃতকাজ",
            "whyThisValue": "H=mlf = 1 x 3.36x10 $^5$ = 336000 J",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t12:q3",
          "sourceTag": "BUP FST 20-21",
          "formulaIndex": 0,
          "formulaLabel": "কৃতকাজ"
        },
        {
          "typeId": 20112,
          "prompt": "কোনো সংস্থা পরিবেশ থেকে 800 J তাপশক্তি শোষণ করায় এর অন্তঃস্থ শক্তি 500 J বৃদ্ধি পেলো। সংস্থা কর্তৃক পরিবেশের উপর সম্পাদিত কাজের পরিমাণ-",
          "options": [
            "100 J",
            "200 J",
            "300 J",
            "800 J"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কৃতকাজ",
            "whyThisValue": "dQ =dU+dW ⇒ dW = dQ – dU = 800 – 500 = 300 J",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t12:q4",
          "sourceTag": "JU A 24-25 SET-10",
          "formulaIndex": 0,
          "formulaLabel": "কৃতকাজ"
        },
        {
          "typeId": 20112,
          "prompt": "সমোষ্ণ প্রক্রিয়ায় এক গ্রাম মোল কোন গ্যাস $127^\\circ  C$ এ এর আয়তন দ্বিগুণ হওয়া পর্যন্ত প্রসারিত হয়। এক্ষেত্রে মোট কৃত কাজ:",
          "options": [
            "239 cal",
            "239 joule",
            "549 joule",
            "548 cal"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কৃতকাজ",
            "whyThisValue": "$$\\begin{aligned} W & =n R T \\ln \\frac{V_{2}}{V_{1}} \\\\ & =1 \\times 8.31\\times 400 \\times \\ln \\frac{2 V}{V} \\\\ & \\\\ & =2304.0212 \\mathrm{ jule}\\end{aligned}$$ 1 cal =4.2 jule 2304.0212/4.2 = 548.5764 cal",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t12:q5",
          "sourceTag": "CU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "কৃতকাজ"
        },
        {
          "typeId": 20112,
          "prompt": "একটি চলন্ত নৌকায় $200$ N বল প্রয়োগ করলে নৌকাটি $300$ m/sec বেগ অর্জন করে। নৌকাটির দ্বারা একক সময়ে কৃত কাজের পরিমাণ কত?",
          "options": [
            "$6 \\times 10^{4}$ J/sec",
            "$6 \\times 10^{-4}$ J/sec",
            "$6 \\times 10^{2}$ J/sec",
            "$6 \\times 10^{3}$ J/sec"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কৃতকাজ",
            "whyThisValue": "একক সময়ে কৃতকাজ, $P = Fv$ $= 200 \\times 300 = 6 \\times 10^{4}$ J/sec",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t12:q6",
          "sourceTag": "JU A 23-24 SET-L",
          "formulaIndex": 0,
          "formulaLabel": "কৃতকাজ"
        },
        {
          "typeId": 20112,
          "prompt": "4200m উঁচু একটি জলপ্রপাত থেকে পানি পড়ছে, তলদেশ মধ্য তাপমাত্রার ব্যবধান কত হবে যদি পতনশীল পানির সমস্ত শক্তিই তাপমাত্রা বৃদ্ধিতে ব্যয় হয়?",
          "options": [
            "20° C",
            "9.8° C",
            "15.6° C",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "কৃতকাজ",
            "whyThisValue": "$$\\begin{array}{l}m g h=m s \\Delta \\theta \\ \\Rightarrow \\frac{g h}{s}=\\Delta \\theta \\ \\Rightarrow \\frac{9.8 \\times 4200}{4200}=\\Delta \\theta \\quad\\left[s=4200 \\mathrm{~J}\\left(kgk\\right)^{-1}\\right. \\ \\therefore \\Delta \\theta=9.80^{\\circ} \\mathrm{C}\\end{array}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t12:q7",
          "sourceTag": "JU A 15-16 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "কৃতকাজ"
        },
        {
          "typeId": 20112,
          "prompt": "এক কাপ গরম কফিকে 80° C তাপমাত্রা থেকে 30° C তাপমাত্রায় ঠান্ডা করা হলো। কাপটির তাপ ধারকত্ব $2.0\\ kJK^{-1}$ হলে শীতলীকরণ প্রক্রিয়ায় কত তাপ নির্গত হল?",
          "options": [
            "0.04 kJ",
            "60 kJ",
            "100 kJ",
            "160 kJ"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কৃতকাজ",
            "whyThisValue": "$$H=ms\\Delta\\theta=k\\Delta\\theta=2\\times(80-30)=100\\ kJ$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t12:q8",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "কৃতকাজ"
        },
        {
          "typeId": 20112,
          "prompt": "এক বায়ুমন্ডলীয় চাপে একটি আদর্শ গ্যাসকে উত্তপ্ত করে $0.01\\ m^3$ আয়তন বৃদ্ধি করা হলো। এতে সম্পাদিত কাজের পরিমাণ-",
          "options": [
            "$7.6\\times10^{-3}J$",
            "$76\\ J$",
            "$1\\times10^2J$",
            "$1.013\\times10^3J$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "কৃতকাজ",
            "whyThisValue": "$P = 1.013 \\times 10^{5}Pa \\ ; \\ \\Delta V = 0.01 m^3$ $W=P\\Delta V=1.013\\times10^5\\times0.01=1.013\\times10^3J$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t12:q9",
          "sourceTag": "DU A 08-09",
          "formulaIndex": 0,
          "formulaLabel": "কৃতকাজ"
        }
      ]
    },
    {
      "typeNumber": 13,
      "typeKey": "p2-ch01-thermodynamics:t13",
      "title": "কৃষ্ণবস্তু",
      "questions": [
        {
          "typeId": 20113,
          "prompt": "কৃষ্ণবস্তুর তাপমাত্রা দ্বিগুণ বৃদ্ধি করলে বিকিরণ হার কতগুণ বৃদ্ধি হবে?",
          "options": [
            "16",
            "2",
            "4",
            "10"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কৃষ্ণবস্তু",
            "whyThisValue": "কৃষ্ণ বস্তুর বিকিরণ হার $\\propto T^{4}$ সুতরাং, T তাপমাত্রায় বিকিরণ হার = $K T^{4}$ …(i) তাপমাত্রা দ্বিগুণ করা হলে বিকিরণ হার = $K (2T)^{4}$ = $K 16T^{4}$ $$\\begin{aligned} \\frac{(ii)}{(i)} \\Rightarrow & \\frac{K 16 T^{4}}{K T ^{ 4}} \\\\ & =16 \\end{aligned}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t13:q1",
          "formulaIndex": 0,
          "formulaLabel": "কৃষ্ণবস্তু"
        },
        {
          "typeId": 20113,
          "prompt": "কৃষ্ণবস্তুর বিকিরণ ব্যাখ্যা করে-",
          "options": [
            "র‍্যালে-জিন্সের তত্ত্ব",
            "চিরায়ত পদার্থ বিজ্ঞানের তত্ত্ব",
            "প্ল্যাঙ্কের তত্ত্ব",
            "তেজস্ক্রিয় ক্ষয়ের তত্ত্ব"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কৃষ্ণবস্তু",
            "whyThisValue": "সঠিক উত্তর: (গ) প্ল্যাঙ্কের তত্ত্ব কৃষ্ণবস্তুর বিকিরণ ব্যাখ্যার জন্য চিরায়ত পদার্থবিজ্ঞানের ভিত্তিতে কয়েকটি সূত্র দেওয়া হয়েছিল। ভিনের সূত্র ছোট তরঙ্গদৈর্ঘ্যে মিললেও বড় তরঙ্গদৈর্ঘ্যে ব্যর্থ হয়। অন্যদিকে র‍্যালে-জিন্সের সূত্র বড় তরঙ্গদৈর্ঘ্যে মিললেও ছোট তরঙ্গদৈর্ঘ্যে (অতিবেগুনি অঞ্চলে) অসীম শক্তির ভবিষ্যদ্বাণী করে, যাকে অতিবেগুনি বিপর্যয় বলে। ১৯০০ সালে ম্যাক্স প্ল্যাঙ্ক প্রস্তাব করেন যে বিকিরণ শক্তি নিরবচ্ছিন্নভাবে নয়, বরং E = hf মানের কোয়ান্টা (প্যাকেট) আকারে নির্গত বা শোষিত হয়। এই কোয়ান্টাম তত্ত্বের মাধ্যমে কৃষ্ণবস্তুর বিকিরণের পুরো বর্ণালী সঠিকভাবে ব্যাখ্যা করা যায়। তেজস্ক্রিয় ক্ষয়ের তত্ত্বের সাথে কৃষ্ণবস্তুর বিকিরণের কোনো সম্পর্ক নেই।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t13:q2",
          "sourceTag": "ISCM 25, GST A 22-23",
          "formulaIndex": 0,
          "formulaLabel": "কৃষ্ণবস্তু"
        },
        {
          "typeId": 20113,
          "prompt": "যদি σ=5.7×10-8 Wm-2K-4 হয় তবে 5×10-5m2 ক্ষেত্রফলের একটি কৃষ্ণকায়া 2000K তাপমাত্রায় শক্তি বিকিরণ করবে?",
          "options": [
            "45.6W",
            "55.6W",
            "35.6W",
            "75.6W"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কৃষ্ণবস্তু",
            "whyThisValue": "$$\\begin{aligned} E & =\\sigma A T^{4} \\\\ & =\\left(5.7 \\times 10^{-8}\\right) \\times\\left(5 \\times 10^{-5}\\right) \\times(2000)^{4} \\\\ & =45.6 \\mathrm{~W}\\end{aligned}$$ প্রশ্নে Wm-2K-4 → W m⁻² K⁻⁴ এবং m2 → m²। হিসাব 5.7×10⁻⁸ × 5×10⁻⁵ × 2000⁴ = 45.6 W সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t13:q3",
          "sourceTag": "BUP FST 17-18",
          "formulaIndex": 0,
          "formulaLabel": "কৃষ্ণবস্তু"
        },
        {
          "typeId": 20113,
          "prompt": "দুটি কৃষ্ণবস্তুর নির্গত তাপশক্তির অনুপাত 16:1। দ্বিতীয় বস্তুর তাপমাত্রা 3000 K হলে প্রথম বস্তুর তাপমাত্রা কত?",
          "options": [
            "6000 K",
            "187.5 K",
            "8000 K",
            "1500 K"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কৃষ্ণবস্তু",
            "whyThisValue": "কৃষ্ণবস্তুর নির্গত তাপশক্তি (P) তার পরম তাপমাত্রার (T) চতুর্থ ঘাতের সমানুপাতিক, অর্থাৎ, $P \\propto T^4$ । অতএব, দুটি কৃষ্ণবস্তুর জন্য আমরা লিখতে পারি: $$\\frac{P_1}{P_2} = \\left(\\frac{T_1}{T_2}\\right)^4$$ প্রশ্নানুসারে, $$\\frac{P_1}{P_2} = \\frac{16}{1}$$ $$T_2 = 3000 \\text{ K}$$ এখন মান বসিয়ে পাই: $$\\frac{16}{1} = \\left(\\frac{T_1}{3000}\\right)^4$$ উভয় পাশে চতুর্থ মূল (fourth root) নিয়ে পাই: $$\\sqrt[4]{16} = \\frac{T_1}{3000}$$ $$2 = \\frac{T_1}{3000}$$ $$T_1 = 2 \\times 3000$$ $$T_1 = 6000 \\text{ K}$$ সুতরাং, প্রথম বস্তুটির তাপমাত্রা হবে 6000 K।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t13:q4",
          "sourceTag": "RU H 17-18",
          "formulaIndex": 0,
          "formulaLabel": "কৃষ্ণবস্তু"
        },
        {
          "typeId": 20113,
          "prompt": "চন্দ্রপৃষ্ঠ হতে বিকিরিত সর্বোচ্চ তরঙ্গদৈর্ঘ্য $14\\ \\mu m$ হলে, চন্দ্রপৃষ্ঠের তাপমাত্রা কত? উইনের সরণ সূত্রের ধ্রুবক $2.9\\times10^{-3}\\ mK$",
          "options": [
            "207.1 K",
            "273 K",
            "207.1 °C",
            "273°F"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "কৃষ্ণবস্তু",
            "whyThisValue": "$$T=\\frac{b}{\\lambda_{\\max}}=\\frac{2.9\\times10^{-3}mK}{14\\times10^{-6}m}\\ =207.143\\ K$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t13:q5",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "কৃষ্ণবস্তু"
        },
        {
          "typeId": 20113,
          "prompt": "2 × 10-2 m² ক্ষেত্রফল বিশিষ্ট একটি আদর্শ কৃষ্ণবস্তুর তাপমাত্রা 2000K হলে এটি কি হারে বিকিরণ করবে? (স্টিফেন এর ধ্রুবক σ = 5.7 × 10-8 Wm-2k-4)",
          "options": [
            "182.4 W",
            "1824 W",
            "18240 W",
            "182400 W"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কৃষ্ণবস্তু",
            "whyThisValue": "$$\\mathrm{E}=\\mathrm{A \\sigma} \\mathrm{T}^{4}=2 \\times 10^{-2} \\times 5.7 \\times 10^{-8} \\times (2000)^{4}=18240 \\mathrm{~W}$$ প্রশ্নে Wm-2k-4 → W m⁻² K⁻⁴। হিসাব 2×10⁻² × 5.7×10⁻⁸ × 2000⁴ = 18240 W সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t13:q6",
          "sourceTag": "JU A 14-15 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "কৃষ্ণবস্তু"
        },
        {
          "typeId": 20113,
          "prompt": "একটি কৃষ্ণ বস্তু 28.98 K এ রাখা আছে। ভীনের ধ্রুবক $28.98 \\times 10^{- 4} m K$ হলে উহার সর্বোচ্চ বিকীর্ণ শক্তির তরঙ্গদৈর্ঘ্যে কত?",
          "options": [
            "1m",
            "1cm",
            "0.1mm",
            "28.98cm"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কৃষ্ণবস্তু",
            "whyThisValue": "কৃষ্ণ বস্তুর বিকিরণ সংক্রান্ত ভীনের সরণ সূত্র ব্যবহার করে আমরা এই সমস্যার সমাধান করতে পারি। দেওয়া আছে: কৃষ্ণ বস্তুর তাপমাত্রা, $T = 28.98\\text{ K}$ ভীনের ধ্রুবক, $b = 28.98 \\times 10^{-4}\\text{ m K}$ ভীনের সরণ সূত্র অনুযায়ী, সর্বোচ্চ বিকীর্ণ শক্তির তরঙ্গদৈর্ঘ্য $(\\lambda_{\\text{max}})$ এবং পরম তাপমাত্রার $(T)$ গুণফল একটি ধ্রুবক। $$\\lambda_{\\text{max}}T = b$$ $\\lambda_{\\text{max}} = \\frac{b}{T}$ $$\\lambda_{\\text{max}} = \\frac{28.98 \\times 10^{-4}}{28.98}\\text{ m}$$ $$\\lambda_{\\text{max}} = 10^{-4}\\text{ m}$$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t13:q7",
          "sourceTag": "JU A 12-13 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "কৃষ্ণবস্তু"
        },
        {
          "typeId": 20113,
          "prompt": "কৃষ্ণবস্তুর সর্বাধিক শক্তির জন্য তার তরঙ্গদৈর্ঘ্য কৃষ্ণবস্তুর পরম তাপমাত্রার-",
          "options": [
            "সমানুপাতিক",
            "বর্গের ব্যস্তানুপাতিক",
            "ব্যস্তানুপাতিক",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কৃষ্ণবস্তু",
            "whyThisValue": "$\\lambda_{\\mathrm{m}} \\propto \\frac{1}{\\mathrm{~T}} \\Rightarrow \\lambda_{\\mathrm{m}} \\mathrm{T}=\\mathrm{b} \\Rightarrow \\lambda_{\\mathrm{m}}=\\frac{\\mathrm{b}}{\\mathrm{T}}$ এখানে, b ভীনের ধ্রুবক। [b=2.9 × $\\left.10^{-3} \\mathrm{mK}\\right]$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t13:q8",
          "sourceTag": "JU A 10-11 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "কৃষ্ণবস্তু"
        },
        {
          "typeId": 20113,
          "prompt": "কোনটি স্টেফানের সূত্র-",
          "options": [
            "E ∝ T5",
            "E∝ T3",
            "E∝ T4",
            "E∝ T-4"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "কৃষ্ণবস্তু",
            "whyThisValue": "স্টেফানের সূত্র : কোন কৃষ্ণ বস্তুর একক ক্ষেত্রফল থেকে প্রতি সেকেন্ডে বিকীর্ণ তাপের পরিমাণ এর পরম তাপমাত্রার চতুর্থঘাতের সমানুপাতিক। অর্থাৎ $\\mathrm{E} \\propto \\mathrm{T}^{4} \\Rightarrow \\mathrm{E}=\\sigma \\mathrm{T}^{4}$ ; $\\sigma$ হলো স্টেফান ধ্রবক। যার মান $5.7 \\times 10^{-8} \\mathrm{Wm}^{-2} \\mathrm{k}^{-4}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch01-thermodynamics:t13:q9",
          "sourceTag": "JU A 10-11 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "কৃষ্ণবস্তু"
        }
      ]
    }
  ]
};
