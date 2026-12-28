import type { FullBankChapterData } from "./types";

export const FULL_BANK_P2_CH05_EM_INDUCTION: FullBankChapterData = {
  "subject": "physics",
  "paper": 2,
  "chapterNumber": 5,
  "chapterId": "p2-ch05-em-induction",
  "chapterNameBn": "তড়িৎচৌম্বকীয় আবেশ",
  "sourceKind": "full-md",
  "totalMcqCount": 76,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "p2-ch05-em-induction:t1",
      "title": "দিক পরিবর্তনশীল প্রবাহের ক্ষেত্রে গড় মান এবং r.m.s মান নির্ণয় সংক্রান্ত",
      "questions": [
        {
          "typeId": 20501,
          "prompt": "কোনাে দিক পরিবর্তী তড়িচ্চালক বলের গড়বর্গের বর্গমূল মান 10 volt। তড়িচ্চালক বলের শীর্ষমান হলাে-",
          "options": [
            "10.00 volt",
            "14.14 volt",
            "5.00 volt",
            "1.41 volt"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "দিক পরিবর্তনশীল প্রবাহের ক্ষেত্রে গড় মান এবং r.m.s মান নির্ণয় সংক্রান্ত",
            "whyThisValue": "তড়িচ্চালক শক্তির বর্গমূলীয় গড় মান শীর্ষমানের 0.707 গুন। $\\therefore$ শীর্ষমান $= \\frac{10}{0.707}=\\frac{100}{7.07}=14.14\\text{ volt}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t1:q1",
          "sourceTag": "DU A 20-21",
          "formulaIndex": 0,
          "formulaLabel": "দিক পরিবর্তনশীল প্রবাহের ক্ষেত্রে গড় মান এবং r.m.s মান নির্ণয় সংক্রান্ত"
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "p2-ch05-em-induction:t2",
      "title": "দিক পরিবর্তি প্রবাহ",
      "questions": [
        {
          "typeId": 20502,
          "prompt": "একটি $\\text{AC}$ বর্তনীর প্রবাহমাত্রার শীর্ষমান $16\\text{ A}$। প্রবাহমাত্রার গড় বর্গের বর্গমূল মান কত?",
          "options": [
            "$4\\text{ A}$",
            "$8\\text{ A}$",
            "$11.3\\text{ A}$",
            "$14.14\\text{ A}$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "দিক পরিবর্তি প্রবাহ",
            "whyThisValue": "প্রদত্ত মানসমূহ: প্রবাহমাত্রার শীর্ষমান, $I_0 = 16\\text{ A}$; প্রবাহমাত্রার গড় বর্গের বর্গমূল মান, $I_{rms} = ?$। সূত্র: $I_{rms} = \\frac{I_0}{\\sqrt{2}} = \\frac{16}{1.4142} \\approx 11.3137\\text{ A} \\approx 11.3\\text{ A}$। সঠিক উত্তর: (গ) $11.3\\text{ A}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t2:q1",
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "formulaIndex": 0,
          "formulaLabel": "দিক পরিবর্তি প্রবাহ"
        },
        {
          "typeId": 20502,
          "prompt": "একটি পরিবর্তী বিদ্যুৎ প্রবাহের সমীকরণ $I = 60 \\sin(60\\pi t)$। এই প্রবাহের কম্পাঙ্ক (Frequency) কত হবে তা নির্ণয় করো।",
          "options": [
            "$10 \\text{ Hz}$",
            "$15 \\text{ Hz}$",
            "$20 \\text{ Hz}$",
            "$30 \\text{ Hz}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "দিক পরিবর্তি প্রবাহ",
            "whyThisValue": "$I = I_0 \\sin(\\omega t)$। এখানে $I$ = তাৎক্ষণিক প্রবাহ, $I_0$ = শীর্ষ মান (Peak value), $\\omega$ = কৌণিক কম্পাঙ্ক (Angular frequency), $t$ = সময়। আপনার দেওয়া সমীকরণটির সাথে তুলনা করলে পাই: $\\omega = 60\\pi$। আমরা জানি, $\\omega = 2\\pi f \\Rightarrow 2\\pi f = 60\\pi \\Rightarrow f = \\frac{60\\pi}{2\\pi} = 30\\text{ Hz}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t2:q2",
          "sourceTag": "Jnu A 24-25(Shift-2)",
          "formulaIndex": 0,
          "formulaLabel": "দিক পরিবর্তি প্রবাহ"
        },
        {
          "typeId": 20502,
          "prompt": "একমুখী তড়িৎ প্রবাহের (DC) কম্পাঙ্ক-",
          "options": [
            "100 Hz",
            "60 Hz",
            "0 Hz",
            "50 Hz"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "দিক পরিবর্তি প্রবাহ",
            "whyThisValue": "সময়ের সাথে সাথে DC প্রবাহে দশা বা দিক পরিবর্তন হয় না। তাই এর পর্যায়কালের মান অসীম। কম্পাংক $\\mathrm{f}=\\frac{1}{\\mathrm{~T}}=\\frac{1}{\\infty}=0$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t2:q3",
          "sourceTag": "CU A 23-24",
          "formulaIndex": 0,
          "formulaLabel": "দিক পরিবর্তি প্রবাহ"
        },
        {
          "typeId": 20502,
          "prompt": "2 × 10-10m ব্যাসার্ধের বৃত্তাকার পথে একটি ইলেকট্রন 3 × 106ms-¹ সুষম দ্রুতিতে আবর্তিত হচ্ছে। বৃত্তাকার পথের কেন্দ্রে চৌম্বক আবেশ-",
          "options": [
            "1.2 tesla",
            "0.12 tesla",
            "0.6 tesla",
            "0 tesla"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "দিক পরিবর্তি প্রবাহ",
            "whyThisValue": "বৃত্তাকার পথে আবর্তিত ইলেকট্রনের জন্য উৎপন্ন চৌম্বক আবেশের সূত্র হলো $B = \\frac{\\mu_0 I}{2r}$। যেখানে $I = \\frac{ev}{2\\pi r}$। সুতরাং, $B = \\frac{\\mu_0 ev}{4\\pi r^2}$। এখানে, $\\mu_0 = 4\\pi \\times 10^{-7} \\text{ Tm/A}$, $e = 1.6 \\times 10^{-19} \\text{ C}$, $v = 3 \\times 10^6 \\text{ ms}^{-1}$ এবং $r = 2 \\times 10^{-10} \\text{ m}$। মানগুলো সূত্রে বসিয়ে পাই: $B = \\frac{4\\pi \\times 10^{-7} \\times 1.6 \\times 10^{-19} \\times 3 \\times 10^6}{4\\pi \\times (2 \\times 10^{-10})^2} = \\frac{4.8 \\times 10^{-20}}{4 \\times 10^{-20}} = 1.2\\text{ T}$। সুতরাং, বৃত্তাকার পথের কেন্দ্রে চৌম্বক আবেশ $1.2 \\text{ T}$। অধ্যায়-বহির্ভূত প্রশ্ন (Misclassified)! এটি পদার্থবিজ্ঞান ২য় পত্রের ৪র্থ অধ্যায় (তড়িৎ প্রবাহের চৌম্বক ক্রিয়া ও চৌম্বকত্ব) এর প্রশ্ন। তবে হিসাবটি সঠিক ($B = 1.2,\\text{T}$, উত্তর ক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t2:q4",
          "sourceTag": "CU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "দিক পরিবর্তি প্রবাহ"
        },
        {
          "typeId": 20502,
          "prompt": "পরিবর্তী প্রবাহ, I = 100 sin40πt হলে, এর পর্যায়কাল কত?",
          "options": [
            "0.01 s",
            "0.05 s",
            "0.04 s",
            "0.02 s"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "দিক পরিবর্তি প্রবাহ",
            "whyThisValue": "$\\omega=40 \\pi \\Rightarrow \\frac{2 \\pi}{T}=40 \\pi \\Rightarrow T=\\frac{1}{20}=0.05 \\mathrm{~s}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t2:q5",
          "sourceTag": "RU C 19-20 (Group-1)",
          "formulaIndex": 0,
          "formulaLabel": "দিক পরিবর্তি প্রবাহ"
        },
        {
          "typeId": 20502,
          "prompt": "যদি তড়িৎপ্রবাহের সমীকরণ $I(t)=20\\sin(628t)$ হয়, তাহলে তড়িৎ এর কম্পাঙ্ক ও $r.ms$ মান কত?",
          "options": [
            "100Hz & 14.14 A",
            "200Hz & 15 A",
            "100Hz & 20A",
            "50Hz & 14.14 A"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "দিক পরিবর্তি প্রবাহ",
            "whyThisValue": "$I=I_0\\sin \\omega t \\Rightarrow \\omega=2\\pi f=628 \\Rightarrow f=\\frac{628}{2\\pi}=100\\text{ Hz}$; $I_{rms}=\\frac{I_0}{\\sqrt{2}}=14.14\\text{ A}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t2:q6",
          "sourceTag": "DU A 15-16",
          "formulaIndex": 0,
          "formulaLabel": "দিক পরিবর্তি প্রবাহ"
        },
        {
          "typeId": 20502,
          "prompt": "খুব উচ্চ ফ্রিকোয়েন্সিতে ধারক কি হিসাবে কাজ করে?",
          "options": [
            "ওপেন সার্কিট",
            "শর্ট সার্কিট",
            "পরিবর্ধক",
            "রেক্টিফায়ার"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "দিক পরিবর্তি প্রবাহ",
            "whyThisValue": "ধারকের ক্যাপাসিটিভ রিঅ্যাক্ট্যান্স (capacitive reactance) $X_C$ এবং ফ্রিকোয়েন্সি $f$-এর সম্পর্ক হলো $X_C = \\frac{1}{2\\pi f C}$। এই সমীকরণ অনুযায়ী, ফ্রিকোয়েন্সি যত বাড়ে, $X_C$ তত কমে। খুব উচ্চ ফ্রিকোয়েন্সিতে $X_C$-এর মান প্রায় শূন্য হয়ে যায়, যার ফলে ধারকটি একটি শর্ট সার্কিটের মতো আচরণ করে এবং সহজেই পরিবর্তী প্রবাহকে অতিক্রম করতে দেয়।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t2:q7",
          "sourceTag": "RU C 18-19",
          "formulaIndex": 0,
          "formulaLabel": "দিক পরিবর্তি প্রবাহ"
        },
        {
          "typeId": 20502,
          "prompt": "50 Hz কম্পাঙ্কের একটি এসি সিগনাল এর শূন্য থেকে শীর্ষ মানে পৌঁছাতে কত ms সময় লাগবে?",
          "options": [
            "200",
            "100",
            "50",
            "5"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "দিক পরিবর্তি প্রবাহ",
            "whyThisValue": "$\\mathrm{T}=\\frac{1}{50} \\times 1000 \\mathrm{~ms} \\quad \\therefore \\mathrm{~T}_{\\frac{1}{4}}=\\frac{20}{4}=5 \\mathrm{~ms}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t2:q8",
          "sourceTag": "RU C 18-19",
          "formulaIndex": 0,
          "formulaLabel": "দিক পরিবর্তি প্রবাহ"
        },
        {
          "typeId": 20502,
          "prompt": "দিক পরিবর্তী প্রবাহের বর্গমূলীয় গড়মান শীর্ষমানের-",
          "options": [
            "77.7%",
            "66.7%",
            "70.7%",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "দিক পরিবর্তি প্রবাহ",
            "whyThisValue": "দিক পরিবর্তী প্রবাহের বর্গমূলীয় গড়মান (RMS মান) শীর্ষমানের $1/\\sqrt{2}$ গুণ। আমরা জানি, $1/\\sqrt{2} \\approx 0.707$। সুতরাং, এটি শীর্ষমানের $70.7\\%$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t2:q9",
          "sourceTag": "JU A 20-21 SET A, প্রামাণিক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "দিক পরিবর্তি প্রবাহ"
        },
        {
          "typeId": 20502,
          "prompt": "একটি দিক পরিবর্তী প্রবাহকে $I=50\\sin300\\ \\pi t$ সমীকরণে প্রকাশ করা হলো । ঐ প্রবাহের কম্পাঙ্ক কত হবে?",
          "options": [
            "450 Hz",
            "400 Hz",
            "220 Hz",
            "150 Hz"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "দিক পরিবর্তি প্রবাহ",
            "whyThisValue": "$I=50\\sin300\\pi t$ কে $I=I_0\\sin\\omega t$ এর সাথে তুলনা করলে, $\\omega=300\\pi \\Rightarrow 2\\pi f=300\\pi \\Rightarrow f=150\\text{ Hz}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t2:q10",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "দিক পরিবর্তি প্রবাহ"
        },
        {
          "typeId": 20502,
          "prompt": "220V r.m.s ভোল্টেজের এসি বিদ্যুতের লাইনে 7.07 A peak কারেন্ট নেয় এমনি একটি বৈদ্যুতিক উত্তাপক যন্ত্র দিনে 10 ঘন্টা চালানো দেয় । এক ইউনিট বিদ্যুৎ শক্তির মূল্য চার টাকা হলে এতে দৈনিক মোট খরচ-",
          "options": [
            "88.00 Tk.",
            "68.00 Tk.",
            "44.00 Tk.",
            "22.00 Tk."
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "দিক পরিবর্তি প্রবাহ",
            "whyThisValue": "$V_{rms}=220\\text{ V}$, $\\therefore I_{rms}=\\frac{I_0}{\\sqrt{2}}=\\frac{7.07}{\\sqrt{2}}=4.99\\text{ A}$। $\\therefore$ বিদ্যুৎ বিল $=\\frac{PNbT}{1000}=\\frac{220\\times 4.99\\times 10\\times 4}{1000}=44\\text{ Tk}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t2:q11",
          "sourceTag": "DU A 09-10",
          "formulaIndex": 0,
          "formulaLabel": "দিক পরিবর্তি প্রবাহ"
        },
        {
          "typeId": 20502,
          "prompt": "একটি দিক পরিবর্তী বিদ্যুৎ প্রবাহকে $I=1000\\sin(500\\ \\pi t)$ সমীকরণ দ্বারা প্রকাশ করা যায়। ঐ প্রবাহের কম্পাঙ্ক-",
          "options": [
            "200 Hz",
            "300 Hz",
            "400 Hz",
            "250 Hz"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "দিক পরিবর্তি প্রবাহ",
            "whyThisValue": "$I=I_0\\sin\\omega t$ এর সাথে তুলনা করে, $\\omega=500\\pi=2\\pi f \\therefore f=250\\text{ Hz}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t2:q12",
          "sourceTag": "DU A 07-08",
          "formulaIndex": 0,
          "formulaLabel": "দিক পরিবর্তি প্রবাহ"
        },
        {
          "typeId": 20502,
          "prompt": "একটি দিক পরিবর্তী প্রবাহকে $I=100\\sin500\\ \\pi t$ সমীকরণ দ্বারা প্রকাশ করা যায়। ঐ প্রবাহের কম্পাঙ্ক কত?",
          "options": [
            "200 Hz",
            "250 Hz",
            "300 Hz",
            "500 Hz"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "দিক পরিবর্তি প্রবাহ",
            "whyThisValue": "$\\omega=500\\pi \\Rightarrow \\frac{2\\pi}{T}=500\\pi \\Rightarrow \\frac{1}{T}=250 \\therefore f=250\\text{ Hz}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t2:q13",
          "sourceTag": "DU A 06-07",
          "formulaIndex": 0,
          "formulaLabel": "দিক পরিবর্তি প্রবাহ"
        },
        {
          "typeId": 20502,
          "prompt": "একটি দিক পরিবর্তী প্রবাহকে $I=50\\sin400\\ \\pi t$ সমীকরণ দ্বারা প্রকাশ করা হলো। উক্ত প্রবাহের কম্পাঙ্ক কত হবে?",
          "options": [
            "450Hz",
            "400Hz",
            "200Hz",
            "220Hz"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "দিক পরিবর্তি প্রবাহ",
            "whyThisValue": "$\\omega=400 \\pi \\Rightarrow 2 \\pi f=400 \\pi \\Rightarrow f=200 \\mathrm{~Hz}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t2:q14",
          "sourceTag": "DU A 05-06",
          "formulaIndex": 0,
          "formulaLabel": "দিক পরিবর্তি প্রবাহ"
        },
        {
          "typeId": 20502,
          "prompt": "যে যন্ত্রাংশ দিক - পরিবর্তী বিদ্যুৎ প্রবাহকে এক-দিকবর্তী করে তার নাম –",
          "options": [
            "রোধ",
            "থার্মিস্টর",
            "ট্রান্সফরমার",
            "রেকটিফায়ার"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "দিক পরিবর্তি প্রবাহ",
            "whyThisValue": "রেকটিফায়ার এমন একটি যন্ত্রাংশ যা দিক-পরিবর্তী বিদ্যুৎ প্রবাহকে এক-দিকবর্তী বিদ্যুৎ প্রবাহে রূপান্তরিত করে। এটি মূলত অল্টারনেটিং কারেন্ট (AC) কে ডাইরেক্ট কারেন্ট (DC) এ পরিবর্তন করে। তাই সঠিক উত্তর হলো রেকটিফায়ার।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t2:q15",
          "sourceTag": "DU A 03-04",
          "formulaIndex": 0,
          "formulaLabel": "দিক পরিবর্তি প্রবাহ"
        },
        {
          "typeId": 20502,
          "prompt": "নিচের কোন সূত্র দ্বারা আবিষ্ট তড়িত প্রবাহের দিক নির্ণয় করা যায়?",
          "options": [
            "ফ্যারাডের সূত্র",
            "লেন্জ এর সূত্র",
            "ফ্লেমিং-এর সূত্র",
            "প্ল্যাংকের সূত্র"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "দিক পরিবর্তি প্রবাহ",
            "whyThisValue": "আবিষ্ট তড়িৎ প্রবাহের দিক নির্ণয় করা যায় লেন্জ এর সূত্র দ্বারা।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t2:q16",
          "sourceTag": "RU G 17-18",
          "formulaIndex": 0,
          "formulaLabel": "দিক পরিবর্তি প্রবাহ"
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "p2-ch05-em-induction:t3",
      "title": "চৌম্বকের সাহায্যে শক্তি ও চৌম্বক ফ্লাস্ক",
      "questions": [
        {
          "typeId": 20503,
          "prompt": "45 cm² ক্ষেত্রফলবিশিষ্ট একটি তল 5 x 10-5 T সুষম চৌম্বকক্ষেত্রের সাথে 60° কোণ তৈরি করে। তলের মধ্য দিয়ে অতিক্রান্ত ফ্লাক্স কত Wb?",
          "options": [
            "$1.95 \\times 10^{-7} \\mathrm{~Wb}$",
            "$1.125 \\times 10^{-7} \\mathrm{~Wb}$",
            "$1.95 \\times 10^{-3} \\mathrm{~Wb}$",
            "$1.125 \\times 10^{-3} \\mathrm{~Wb}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "চৌম্বকের সাহায্যে শক্তি ও চৌম্বক ফ্লাস্ক",
            "whyThisValue": "$\\varphi=\\mathrm{AB} \\cos \\theta = 45 \\times 10^{-4} \\times 5 \\times 10^{-5} \\cos \\left(90^{\\circ}-60^{\\circ}\\right) = 1.95 \\times 10^{-7} \\mathrm{~Wb}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t3:q1",
          "sourceTag": "KhU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বকের সাহায্যে শক্তি ও চৌম্বক ফ্লাস্ক"
        },
        {
          "typeId": 20503,
          "prompt": "কোনো মুখ্য কুন্ডলীতে 0.05 সেকেন্ডে তড়িৎ প্রবাহমাত্রা 6A থেকে 1A এ আনলে গৌণ কুন্ডলীতে 10V তড়িচ্চালক শক্তি আবিষ্ট হয়। কুন্ডলীটির পারস্পরিক আবেশ গুণাঙ্ক কত?",
          "options": [
            "0.001H",
            "1H",
            "1.5H",
            "0.1H"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "চৌম্বকের সাহায্যে শক্তি ও চৌম্বক ফ্লাস্ক",
            "whyThisValue": "পারস্পরিক আবেশ গুণাঙ্ক (Mutual Inductance) নির্ণয় করতে ফারাডের আবেশের সূত্র $\\varepsilon = -M \\frac{dI}{dt}$ ব্যবহার করা হয়। এখানে $\\varepsilon = 10\\text{ V}$, $dI = 1\\text{ A} - 6\\text{ A} = -5\\text{ A}$, $dt = 0.05\\text{ s}$। পরিবর্তনের হার $\\frac{dI}{dt} = \\frac{-5}{0.05} = -100\\text{ A/s}$। সুতরাং $10 = -M \\times (-100) \\Rightarrow M = \\frac{10}{100} = 0.1\\text{ H}$ (হেনরি)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t3:q2",
          "sourceTag": "BUP FST 20-21, IU D 18-19",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বকের সাহায্যে শক্তি ও চৌম্বক ফ্লাস্ক"
        },
        {
          "typeId": 20503,
          "prompt": "একটি বিদ্যুৎ পরিবাহী লম্বা সরল তার থেকে $2\\ cm$ দুরত্বে চুম্বক ক্ষেত্রের মান $10^{-6}\\ T$ হলে তারটির মধ্য দিয়ে প্রবাহিত বিদ্যুৎ এর পরিমাণ কত?",
          "options": [
            "0.01 A",
            "0.1 A",
            "1 A",
            "10 A"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চৌম্বকের সাহায্যে শক্তি ও চৌম্বক ফ্লাস্ক",
            "whyThisValue": "$B=\\frac{\\mu_0i}{2\\pi a}\\Rightarrow 10^{-6}=\\frac{4\\pi\\times 10^{-7}\\times i}{2\\pi\\times 0.02}\\Rightarrow i=0.1\\text{ A}$ অধ্যায়-বহির্ভূত প্রশ্ন (Misclassified)! এটি পদার্থবিজ্ঞান ২য় পত্রের ৪র্থ অধ্যায় (বায়ো-স্যাভার্ট সূত্র / সরল তারের চৌম্বক ক্ষেত্র) এর প্রশ্ন। হিসাব ও উত্তর খ) 0.1 A সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t3:q3",
          "sourceTag": "DU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বকের সাহায্যে শক্তি ও চৌম্বক ফ্লাস্ক"
        },
        {
          "typeId": 20503,
          "prompt": "0.4m2 ক্ষেত্রফল বিশিষ্ট একটি তল 4×10-8 সুষম চৌম্বকক্ষেত্রের সাথে 30° কোণ তৈরি করে। তলের মধ্য দিয়ে অতিক্রান্ত চৌম্বক ফ্লাক্স কত?",
          "options": [
            "4×10-6 Wb",
            "8×10-6 Wb",
            "4×10-8 Wb",
            "8×10-9 Wb"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "চৌম্বকের সাহায্যে শক্তি ও চৌম্বক ফ্লাস্ক",
            "whyThisValue": "$\\phi=\\mathrm{AB} \\cos \\theta = 0.4 \\times 4 \\times 10^{-8} \\times \\cos \\left(90^{\\circ}-30^{\\circ}\\right)=8 \\times 10^{-9} \\mathrm{~Wb}$ প্রশ্নে চৌম্বক ক্ষেত্রের মানের পর একক T (Tesla) বাদ পড়েছে (4×10⁻⁸ T)। হিসাব ও উত্তর ঘ) 8×10⁻⁹ Wb সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t3:q4",
          "sourceTag": "JU A 18-19 SET A",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বকের সাহায্যে শক্তি ও চৌম্বক ফ্লাস্ক"
        },
        {
          "typeId": 20503,
          "prompt": "0.4m² ক্ষেত্রফল বিশিষ্ট একটি তল 4×10-5T সুষম চৌম্বক ক্ষেত্রের সাথে 30° কোণ তৈরি করে । তলের মধ্য দিয়ে অতিক্রান্ত চৌম্বক ফ্লাক্স কত?",
          "options": [
            "4×10-6 Wb",
            "8×10-6 Wb",
            "4×10-8 Wb",
            "8×10-8 Wb"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "চৌম্বকের সাহায্যে শক্তি ও চৌম্বক ফ্লাস্ক",
            "whyThisValue": "চৌম্বক ফ্লাস্ক, $\\varphi=BA\\sin \\theta = 4 \\times 10^{-5} \\times 0.4 \\times \\sin 30^{\\circ}=8 \\times 10^{-6} \\mathrm{~Wb}$। চৌম্বক ক্ষেত্র এবং ক্ষেত্রফলের সাথে উলম্ব তলে উল্লেখ থাকলে সূত্র হবে $\\varphi=B A \\cos \\theta$ ট্যাগে JU A 18-10 সম্ভবত মুদ্রণত্রুটি (সম্ভাব্য সাল JU A 18-19); মূল ট্যাগ অপরিবর্তিত রাখা হয়েছে। হিসাব ও উত্তর খ) 8×10⁻⁶ Wb সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t3:q5",
          "sourceTag": "JU A 18-10 SET D",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বকের সাহায্যে শক্তি ও চৌম্বক ফ্লাস্ক"
        },
        {
          "typeId": 20503,
          "prompt": "একটি তড়িৎবাহী বৃত্তাকার তার কুন্ডলীর ব্যাসার্ধ 0.3141 m এবং পাক সংখ্যা 400। তারটিতে 5 × 10-7 amp তড়িৎ প্রবাহ হলে কেন্দ্রে চৌম্বক ফ্লাস্কের মান-",
          "options": [
            "$40 \\mu T$",
            "$4 \\mu T$",
            "4T",
            "None"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "চৌম্বকের সাহায্যে শক্তি ও চৌম্বক ফ্লাস্ক",
            "whyThisValue": "$B=\\frac{\\mu_{0} n I}{2 r}=\\frac{4 \\pi \\times 10^{-7} \\times 400 \\times 5 \\times 10^{-7}}{2 \\times 0.3141}=0.4 \\times 10^{-9} \\mathrm{~T}$। Ans : সঠিক উত্তর নেই। অধ্যায়-বহির্ভূত প্রশ্ন (Misclassified — ৪র্থ অধ্যায়ের বৃত্তাকার কুণ্ডলীর চৌম্বক ক্ষেত্র)। এছাড়া প্রশ্নে চৌম্বক ফ্লাস্ক (flux, একক Wb) লেখা হলেও বিকল্পগুলো ও হিসাব চৌম্বক ক্ষেত্র/ফ্লাক্স ঘনত্ব $B$ (একক T) নির্ণয় করেছে: $B \\approx 4\\times 10^{-10},\\text{T}$ (প্রদত্ত বিকল্পে না থাকায় উত্তর ঘ) None সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t3:q6",
          "sourceTag": "JU A 17-18 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বকের সাহায্যে শক্তি ও চৌম্বক ফ্লাস্ক"
        },
        {
          "typeId": 20503,
          "prompt": "50 পাকের একটি তার কুন্ডলীকে দুটি চৌম্বক মেরুর মাঝে এক স্থান হতে অন্যস্থানে 2 sec এ নেয়া হল। প্রথম স্থানে চৌম্বক ফ্লাক্স 3 × 10-5 Wb এবং দ্বিতীয় স্থানে 1 × 10-5 Wb। কুণ্ডলীতে আবিষ্ট তড়িৎচালক বল কত?",
          "options": [
            "1/1000",
            "1/100",
            "1/3000",
            "$5 \\times 10^{-4}\\text{ V}$"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "চৌম্বকের সাহায্যে শক্তি ও চৌম্বক ফ্লাস্ক",
            "whyThisValue": "প্রদত্ত তথ্যগুলো হলো: কুণ্ডলীর পাক সংখ্যা, $N=50$; প্রথম স্থানে চৌম্বক ফ্লাক্স, $\\Phi_1 = 3 \\times 10^{-5}\\text{ Wb}$; দ্বিতীয় স্থানে চৌম্বক ফ্লাক্স, $\\Phi_2 = 1 \\times 10^{-5}\\text{ Wb}$; সময়, $t=2\\text{ s}$। চৌম্বক ফ্লাক্সের পরিবর্তন, $\\Delta\\Phi = \\Phi_2 - \\Phi_1 = (1 \\times 10^{-5} - 3 \\times 10^{-5})\\text{ Wb} = -2 \\times 10^{-5}\\text{ Wb}$। ফ্যারাডের সূত্র অনুযায়ী, আবিষ্ট তড়িচ্চালক বলের $(E)$ মান হলো: $E = -N \\frac{\\Delta\\Phi}{\\Delta t} = -50 \\times \\frac{-2 \\times 10^{-5}}{2} = 50 \\times 10^{-5}\\text{ V} = 5 \\times 10^{-4}\\text{ V}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t3:q7",
          "sourceTag": "JU A 14-15 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "চৌম্বকের সাহায্যে শক্তি ও চৌম্বক ফ্লাস্ক"
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "p2-ch05-em-induction:t4",
      "title": "ফ্যারাডে ও লেঞ্জের সূত্র",
      "questions": [
        {
          "typeId": 20504,
          "prompt": "আবিষ্ট তড়িৎ চালক বলের মান কোনটির পরিবর্তনের হারের সমানুপাতিক?",
          "options": [
            "বল",
            "ক্ষেত্র",
            "ফ্লাস্ক",
            "ক্ষমতা"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ফ্যারাডে ও লেঞ্জের সূত্র",
            "whyThisValue": "আবিষ্ট তড়িৎ চালক বলের মান চৌম্বক ফ্লাক্সের পরিবর্তনের হারের সমানুপাতিক। এটি ফ্যারাডের তড়িৎচুম্বকীয় আবেশ সূত্র অনুযায়ী হয়। এই সূত্র অনুসারে, একটি বর্তনীতে আবিষ্ট তড়িৎ চালক বলের মান বর্তনী দ্বারা আবদ্ধ চৌম্বক ফ্লাক্সের পরিবর্তনের হারের সমানুপাতিক। সহজ কথায়, যত দ্রুত চৌম্বক ফ্লাক্স পরিবর্তিত হবে, তত বেশি তড়িৎ চালক বল আবিষ্ট হবে। বিকল্প গ)-তে মুদ্রণত্রুটি রয়েছে: ফ্লাস্ক-এর স্থলে সঠিক পরিভাষা হবে ফ্লাক্স (magnetic flux)। উত্তর গ সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t4:q1",
          "sourceTag": "Jnu A 24-25(Shift-1)",
          "formulaIndex": 0,
          "formulaLabel": "ফ্যারাডে ও লেঞ্জের সূত্র"
        },
        {
          "typeId": 20504,
          "prompt": "লেঞ্জ এর সূত্র দ্বারা কী নির্ণয় করা যায়?",
          "options": [
            "তড়িৎ প্রবাহের দিক",
            "তড়িৎ প্রবাহের মান",
            "আবিষ্ট তড়িৎ প্রবাহের দিক",
            "আবিষ্ট তড়িৎ প্রবাহের মান"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ফ্যারাডে ও লেঞ্জের সূত্র",
            "whyThisValue": "আবিষ্ট তড়িৎ প্রবাহের দিক",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t4:q2",
          "sourceTag": "KhU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "ফ্যারাডে ও লেঞ্জের সূত্র"
        },
        {
          "typeId": 20504,
          "prompt": "200 পাক বিশিষ্ট একটি কুন্ডলীতে চৌম্বক প্রবাহ প্রতি সেকেন্ডে 0.02 ওয়েবার থেকে 0.06 ওয়েবারে পরিবর্তিত হলে, কুন্ডলীতে ইলেকট্রোমোটিভ ফোর্স (EMF) কত হবে?",
          "options": [
            "2 V",
            "4 V",
            "8 V",
            "কোনটিই না"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ফ্যারাডে ও লেঞ্জের সূত্র",
            "whyThisValue": "$E = N \\frac{d\\phi}{dt} = 200 \\times \\frac{0.06-0.02}{1} = 200 \\times 0.04 = 200 \\times \\frac{4}{100} = 8\\text{ V}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t4:q3",
          "sourceTag": "RU C 24-25",
          "formulaIndex": 0,
          "formulaLabel": "ফ্যারাডে ও লেঞ্জের সূত্র"
        },
        {
          "typeId": 20504,
          "prompt": "1 Bohr ম্যাগনেটনের মান কত?",
          "options": [
            "$9.27 \\times 10^{-24}\\text{ Am}^2$",
            "$9.27 \\times 10^{24}\\text{ Am}^2$",
            "$9.27 \\times 10^{-24}\\text{ A}^2\\text{m}^2$",
            "$9.27 \\times 10^{24}\\text{ Am}^2$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ফ্যারাডে ও লেঞ্জের সূত্র",
            "whyThisValue": "পদার্থবিজ্ঞান—দ্বিতীয় পত্র এটিই হলো কক্ষীয় গতির জন্য ইলেকট্রনের চৌম্বক ভ্রামক। চৌম্বক ভ্রামকের এই ন্যূনতম মানকে বোর ম্যাগনেটন (Bohr magneton) বলে। 1 বোর ম্যাগনেটন $= 9.27 \\times 10^{-24}\\text{ Am}^2$ অধ্যায়-বহির্ভূত প্রশ্ন (Misclassified)! বোর ম্যাগনেটন পদার্থবিজ্ঞান ২য় পত্রের ৪র্থ অধ্যায়ের (ইলেকট্রন স্পিন ও চৌম্বকক্ষেত্র) প্রশ্ন (মান $9.27\\times 10^{-24},\\text{A m}^2$ ও উত্তর ক সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t4:q4",
          "sourceTag": "CU-A 19-20 Set-1",
          "formulaIndex": 0,
          "formulaLabel": "ফ্যারাডে ও লেঞ্জের সূত্র"
        },
        {
          "typeId": 20504,
          "prompt": "q পরিমাণ আধান একটি চৌম্বক ক্ষেত্র $\\vec{B}$ এর সাথে সমান্তরালে $\\vec{v}$ বেগে গতিশীল। উক্ত স্থানে একটি তড়িতক্ষেত্র E থাকলে আধানের উপর ক্রিয়াশীল বল কত হবে?",
          "options": [
            "$q(\\vec{E}+\\vec{v} \\times \\vec{B})$",
            "$q(\\vec{E}+\\vec{v} \\cdot \\vec{B})$",
            "$q \\vec{E}$",
            "$q(\\vec{E}+\\vec{B})$"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ফ্যারাডে ও লেঞ্জের সূত্র",
            "whyThisValue": "$q$ আধান চৌম্বক ক্ষেত্রের সমান্তরালে ($\\theta=0^\\circ$) গতিশীল হওয়ায় তার উপর চৌম্বক বল, $F_B = q v B \\sin 0^\\circ = 0 \\Rightarrow \\vec{F}_B = \\vec{0}$ এবং তড়িৎ ক্ষেত্রে থাকায় ক্রিয়াশীল বল, $\\vec{F}_E = q\\vec{E}$। কোনো স্থানে একই সময় একটি তড়িৎ ক্ষেত্র ও একটি চৌম্বক ক্ষেত্র বিদ্যমান থাকলে সেখানে একটি গতিশীল আধান যে লব্ধি বল অনুভব করে তাকে লরেঞ্জ বল বলে। লরেঞ্জ বল $= \\vec{F}_B + \\vec{F}_E = \\vec{0} + \\vec{F}_E = q\\vec{E}$ অধ্যায়-বহির্ভূত প্রশ্ন (Misclassified)! লরেঞ্জ বল পদার্থবিজ্ঞান ২য় পত্রের ৪র্থ অধ্যায়ের প্রশ্ন (উত্তর গ) qE⃗ সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t4:q5",
          "sourceTag": "DU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "ফ্যারাডে ও লেঞ্জের সূত্র"
        },
        {
          "typeId": 20504,
          "prompt": "কোন স্থানে একই সঙ্গে বৈদ্যুতিক ক্ষেত্র এবং চৌম্বক ক্ষেত্র বিদ্যমান থাকলে একটি গতিশীল চার্জ যে বল অনুভব করে তাকে কি বলে?",
          "options": [
            "তড়িৎ বল",
            "চৌম্বক বল",
            "মাধ্যাকর্ষণ বল",
            "লরেঞ্জ বল"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ফ্যারাডে ও লেঞ্জের সূত্র",
            "whyThisValue": "যখন একটি চার্জিত কণা এমন একটি স্থানে গতিশীল থাকে যেখানে বৈদ্যুতিক ক্ষেত্র ($E$) এবং চৌম্বক ক্ষেত্র ($B$) উভয়ই বিদ্যমান, তখন এটি উভয় ক্ষেত্রের প্রভাবে একটি সম্মিলিত বল অনুভব করে। এই সম্মিলিত বলকে লরেঞ্জ বল বলা হয়। লরেঞ্জ বলের সমীকরণটি হলো: $\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})$। এখানে, $F$ হলো লরেঞ্জ বল, $q$ হলো চার্জিত কণার চার্জ, $E$ হলো বৈদ্যুতিক ক্ষেত্র, $v$ হলো চার্জিত কণার বেগ, $B$ হলো চৌম্বক ক্ষেত্র। অধ্যায়-বহির্ভূত প্রশ্ন (Misclassified)! লরেঞ্জ বল পদার্থবিজ্ঞান ২য় পত্রের ৪র্থ অধ্যায়ের প্রশ্ন (উত্তর ঘ) লরেঞ্জ বল সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t4:q6",
          "sourceTag": "JU A 14-15 SET 3",
          "formulaIndex": 0,
          "formulaLabel": "ফ্যারাডে ও লেঞ্জের সূত্র"
        },
        {
          "typeId": 20504,
          "prompt": "কোন কুন্ডলীর পাকে আবিষ্ট তড়িৎচালক বলের মান এর মধ্য দিয়ে অতিক্রান্ত ফ্লাক্সের পরিবর্তনের হারের সমানুপাতিক- এটি কার সূত্র?",
          "options": [
            "লেনজের",
            "নিউম্যানের",
            "ফ্যারাডের",
            "নিউম্যান ও ফ্যারাডের"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ফ্যারাডে ও লেঞ্জের সূত্র",
            "whyThisValue": "এটি ফ্যারাডের তড়িৎচৌম্বক আবেশ সংক্রান্ত দ্বিতীয় সূত্র। এর গাণিতিক সূত্র, $E \\propto -\\frac{\\phi_{2}-\\phi_{1}}{t}$ সূক্ষ্ম তথ্যগত নোট: আবিষ্ট তড়িচ্চালক বল ফ্লাক্সের পরিবর্তনের হারের সমানুপাতিক — এটি ফ্যারাডের ২য় সূত্র (চূড়ান্ত গাণিতিক রূপটি নিউম্যান দিয়েছিলেন, তাই অনেক বইয়ে ফ্যারাডে-নিউম্যানের সূত্রও বলা হয়)। Chorcha-এর চিহ্নিত উত্তর গ) ফ্যারাডের।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t4:q7",
          "sourceTag": "JU A 11-12 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "ফ্যারাডে ও লেঞ্জের সূত্র"
        },
        {
          "typeId": 20504,
          "prompt": "লেঞ্জের সূত্র অনুসারে আবিষ্ট তড়িৎ চালক বল ε=?",
          "options": [
            "N(dΦ/dt)",
            "-N(dΦ/dt)",
            "-N(dt/dΦ)",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ফ্যারাডে ও লেঞ্জের সূত্র",
            "whyThisValue": "লেনজের সূত্র, $\\varepsilon=-\\mathrm{N} \\frac{\\mathrm{d} \\varphi}{\\mathrm{dt}}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t4:q8",
          "sourceTag": "JU A 10-11 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ফ্যারাডে ও লেঞ্জের সূত্র"
        },
        {
          "typeId": 20504,
          "prompt": "আবিষ্ট তড়িৎ চালক শক্তির মান ε =?",
          "options": [
            "$- K \\frac{\\Phi_{2} - \\Phi_{1}}{t}$",
            "$K \\frac{\\Phi_{2} - \\Phi_{1}}{t}$",
            "$- K \\frac{t}{\\Phi_{2} - \\Phi_{1}}$",
            "$- K \\frac{t}{\\Phi_{2} - \\Phi_{1}}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ফ্যারাডে ও লেঞ্জের সূত্র",
            "whyThisValue": "তড়িৎ চালক শক্তি, $\\varepsilon=-K \\frac{\\phi_{2}-\\phi_{1}}{t}$ প্রশ্নের মূল বিকল্প গ) এবং ঘ) একই মুদ্রিত হয়েছে ($-K \\frac{t}{\\Phi_2 - \\Phi_1}$)। সঠিক সূত্র ও উত্তর ক ($-K \\frac{\\Phi_2 - \\Phi_1}{t}$)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t4:q9",
          "sourceTag": "JU A 10-11 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "ফ্যারাডে ও লেঞ্জের সূত্র"
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "p2-ch05-em-induction:t5",
      "title": "স্বকিয় ও পারস্পরিক আবেশ",
      "questions": [
        {
          "typeId": 20505,
          "prompt": "স্বাবেশ গুণাঙ্কের একক হলো-",
          "options": [
            "$\\frac{\\text{volt}}{\\text{amp/sec}}$",
            "$\\frac{\\text{volt-sec}}{\\text{amp}}$",
            "Henry",
            "সবগুলো"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্বকিয় ও পারস্পরিক আবেশ",
            "whyThisValue": "স্বাবেশ গুণাঙ্ককে সাধারণত হেনরি (Henry) এককে প্রকাশ করা হয়। বিকল্প A এবং B-তে স্বাবেশ গুণাঙ্কের সমতুল্য একক দেখানো হয়েছে। আমরা জানি, $E = -L\\frac{\\Delta I}{\\Delta t} \\Rightarrow L = -\\frac{E}{\\Delta I / \\Delta t}$। এককের দিক থেকে $L$-এর একক $= \\frac{\\text{volt}}{\\text{amp/sec}} = \\frac{\\text{volt-sec}}{\\text{amp}} = \\text{Henry}$। সুতরাং, সবগুলো বিকল্পই স্বাবেশ গুণাঙ্কের একক নির্দেশ করে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t5:q1",
          "sourceTag": "Jnu A 24-25 (Shift-3)",
          "formulaIndex": 0,
          "formulaLabel": "স্বকিয় ও পারস্পরিক আবেশ"
        },
        {
          "typeId": 20505,
          "prompt": "200 পাক বিশিষ্ট একটি কুন্ডলীতে 1A তড়িৎ প্রবাহিত হলে 0.02 Wb চৌম্বক ফ্লাক্স উৎপন্ন হয়। কুন্ডলীর স্বকীয় আবেশ গুণাঙ্ক কত?",
          "options": [
            "0.04 H",
            "0.4 H",
            "4 H",
            "40 H"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্বকিয় ও পারস্পরিক আবেশ",
            "whyThisValue": "দেওয়া আছে: কুন্ডলীর পাক সংখ্যা, $N = 200$; চৌম্বক ফ্লাক্স, $\\phi = 0.02\\text{ Wb}$; তড়িৎ প্রবাহ, $I = 1\\text{ A}$। সূত্র অনুযায়ী: $L = \\frac{N\\phi}{I} = \\frac{200 \\times 0.02}{1} = 4\\text{ H}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t5:q2",
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "formulaIndex": 0,
          "formulaLabel": "স্বকিয় ও পারস্পরিক আবেশ"
        },
        {
          "typeId": 20505,
          "prompt": "স্বকীয় আবেশ গুনাংকের সমীকরণ কোনটি?",
          "options": [
            "$\\varepsilon = - \\frac{\\partial \\theta}{\\partial t}$",
            "$\\varepsilon = - N L \\frac{d i}{dt}$",
            "$\\varepsilon = - M \\frac{d I}{dt}$",
            "$\\varepsilon = - N M \\frac{d I}{dt}$"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্বকিয় ও পারস্পরিক আবেশ",
            "whyThisValue": "স্বকীয় আবেশ গুণাঙ্ক। কোন কুণ্ডলীতে তড়িৎ প্রবাহের পরিবর্তনের হার একক হলে ঐ কুণ্ডলীতে যে পরিমাণ তড়িৎচালক শক্তি আবিষ্ট হয় তাকে ঐ কুণ্ডলীর স্বকীয় আবেশ গুণাঙ্ক বলে। ফ্যারাডের সূত্র থেকে, $E = -N \\frac{\\mathrm{d}\\phi}{\\mathrm{d}t} \\Rightarrow E = -NL \\frac{\\mathrm{d}i}{\\mathrm{d}t}$। স্বকীয় আবেশ গুণাঙ্কের এস. আই. (SI) একক হল হেনরি। গুরুত্বপূর্ণ সূত্রগত ত্রুটি! প্রমিত স্বকীয় আবেশ গুণাঙ্কের সংজ্ঞা অনুযায়ী মোট ফ্লাক্স সংযোগ $N\\Phi = LI$ (পাক সংখ্যা $N$ ইতোমধ্যেই $L$-এর মধ্যে অন্তর্ভুক্ত)। তাই ফ্যারাডের সূত্র থেকে সঠিক সমীকরণ হলো $\\varepsilon = -N\\frac{d\\Phi}{dt} = -L\\frac{dI}{dt}$ (অতিরিক্ত $N$ গুণ হবে না)। Chorcha-এর অপশন খ) এবং ব্যাখ্যায় $-NL\\frac{di}{dt}$ ভুলভাবে মুদ্রিত হয়েছে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t5:q3",
          "sourceTag": "RU C 21-22 (SET 1)",
          "formulaIndex": 0,
          "formulaLabel": "স্বকিয় ও পারস্পরিক আবেশ"
        },
        {
          "typeId": 20505,
          "prompt": "চৌম্বক আবেশ এবং চৌম্বক তীব্রতার অনুপাতের মান কি?",
          "options": [
            "চৌম্বক প্রবণতা",
            "আপেক্ষিক চৌম্বক প্রবেশ্যতা",
            "চৌম্বক প্রবেশ্যতা",
            "চৌম্বক তীব্রতা"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "স্বকিয় ও পারস্পরিক আবেশ",
            "whyThisValue": "কোন মাধ্যমে সৃষ্ট চৌম্বক আবেশ এবং চৌম্বক প্রাবল্যের / তীব্রতার অনুপাতকে ঐ মাধ্যমের চৌম্বক প্রবেশ্যতা বলে। অধ্যায়-বহির্ভূত প্রশ্ন (Misclassified)! চৌম্বক প্রবেশ্যতা ($\\mu = B/H$) পদার্থবিজ্ঞান ২য় পত্রের ৪র্থ অধ্যায়ের প্রশ্ন (উত্তর গ সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t5:q4",
          "sourceTag": "CU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "স্বকিয় ও পারস্পরিক আবেশ"
        },
        {
          "typeId": 20505,
          "prompt": "একটি আবেশকের স্বকীয় আবেশ 10 H; এতে $6.0 \\times 10^{-2}$ সেকেন্ডে বিদ্যুৎ প্রবাহ 10A হতে 7A এ পরিবর্তিত হয়। এতে আবিষ্ট তড়িৎ চালক বল কত?",
          "options": [
            "180 V",
            "500 V",
            "200 V",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্বকিয় ও পারস্পরিক আবেশ",
            "whyThisValue": "এখানে, স্বকীয় আবেশ গুণাঙ্ক, $L = 10 \\text{ H}$; $dt = 6 \\times 10^{-2} \\text{ s}$; তড়িৎ প্রবাহের পরিবর্তন, $di = (7 - 10) = -3\\text{ A}$; $E = ?$। আমরা জানি, আবিষ্ট ভোল্টেজ, $E = -L \\frac{di}{dt} = \\left(-10 \\times \\frac{-3}{6 \\times 10^{-2}}\\right)\\text{ V} = 500\\text{ V}$ (Ans)",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t5:q5",
          "sourceTag": "RU C 11-12",
          "formulaIndex": 0,
          "formulaLabel": "স্বকিয় ও পারস্পরিক আবেশ"
        },
        {
          "typeId": 20505,
          "prompt": "কোন একটি কুণ্ডলীর পাক সংখ্যা 400। এই কুন্ডলীর স্বকীয় আবেশ 8mH। পাক সংখ্যা 1.5 গুণ করলে স্বকীয় আবেশ কত গুণ হবে?",
          "options": [
            "সমান",
            "৪ গুণ",
            "১ গুণ",
            "2.25গুণ"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্বকিয় ও পারস্পরিক আবেশ",
            "whyThisValue": "কুণ্ডলীর স্বকীয় আবেশের সূত্র হলো $L = \\frac{\\mu_0 N^2 A}{l}$। এখানে, $L$ হলো স্বকীয় আবেশ, $N$ হলো পাক সংখ্যা, $A$ হলো প্রস্থচ্ছেদ এবং $l$ হলো কুণ্ডলীর দৈর্ঘ্য। প্রশ্নানুসারে, পাক সংখ্যা $N$ কে 1.5 গুণ করা হয়েছে। নতুন পাক সংখ্যা হবে $N' = 1.5 N$। যেহেতু $L \\propto N^2$, নতুন স্বকীয় আবেশ $L' = (1.5)^2 L = 2.25 L$। অর্থাৎ, স্বকীয় আবেশ 2.25 গুণ হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t5:q6",
          "sourceTag": "JU A 16-17 SET 7",
          "formulaIndex": 0,
          "formulaLabel": "স্বকিয় ও পারস্পরিক আবেশ"
        },
        {
          "typeId": 20505,
          "prompt": "কোনো একটি তার কুণ্ডলীর বিদ্যুৎ প্রবাহমান 2A . কুণ্ডলীর বিদ্যুৎ প্রবাহমান 0.08s এ শূন্যে নামিয়ে আনলে কুণ্ডলীতে 0.5V বিদ্যুৎচালক বল আবিষ্ট হয় । কুণ্ডলীর স্বকীয় আবেশ গুণাঙ্ক কত?",
          "options": [
            "0.02 H",
            "0.2 H",
            "2 H",
            "20 H"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্বকিয় ও পারস্পরিক আবেশ",
            "whyThisValue": "আমরা জানি, $\\varepsilon=-L\\frac{dI}{dt} \\Rightarrow 0.5=-L\\frac{0-2}{0.08} \\Rightarrow L=0.02\\text{ H}$। সুতরাং, কুণ্ডলীর স্বকীয় আবেশ গুণাঙ্ক $0.02\\text{ H}$।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t5:q7",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "স্বকিয় ও পারস্পরিক আবেশ"
        },
        {
          "typeId": 20505,
          "prompt": "চৌম্বক আবেশ ও চৌম্বক প্রাবল‌্যের অনুপাতকে বলে-",
          "options": [
            "চৌম্বক ধারকত্ব",
            "চৌম্বক প্রবেশ্যতা",
            "চৌম্বক ভ্রামক",
            "চৌম্বক গ্রহীতা"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্বকিয় ও পারস্পরিক আবেশ",
            "whyThisValue": "সঠিক উত্তর: (খ) চৌম্বক প্রবেশ্যতা। চৌম্বক আবেশ ($\\vec{B}$) এবং চৌম্বক প্রাবল্য ($\\vec{H}$) এর অনুপাতকে চৌম্বক প্রবেশ্যতা বলা হয়। এটি একটি উপাদানের মধ্যে চৌম্বক ক্ষেত্র কতটা সহজে প্রতিষ্ঠিত হতে পারে তা নির্দেশ করে। অধ্যায়-বহির্ভূত প্রশ্ন (Misclassified)! চৌম্বক প্রবেশ্যতা ($\\mu = B/H$) পদার্থবিজ্ঞান ২য় পত্রের ৪র্থ অধ্যায়ের প্রশ্ন (উত্তর খ সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t5:q8",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "স্বকিয় ও পারস্পরিক আবেশ"
        },
        {
          "typeId": 20505,
          "prompt": "একটি আবেশকের স্বকীয় আবেশ 10 হেনরি। $6.0\\times 10^{-2}$ সেকেন্ডে তড়িৎপ্রবাহ 10A থেকে 7A পরিবর্তিত হয়। এই আবিষ্ট তড়িৎচালক শক্তির মান-",
          "options": [
            "$-5\\times 10^{-2}V$",
            "$5\\times 10^{-2}V$",
            "$-1/5\\times 10^{-2}V$",
            "500V"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "স্বকিয় ও পারস্পরিক আবেশ",
            "whyThisValue": "আমরা জানি, আবিষ্ট তড়িৎচালক শক্তি $\\varepsilon = -L\\frac{dI}{dt}$। কেবল মান বিবেচনা করলে $\\varepsilon = L\\left|\\frac{dI}{dt}\\right| = 10 \\times \\frac{|-3|}{6.0 \\times 10^{-2}} = \\frac{30}{0.06} = 500\\text{ V}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t5:q9",
          "sourceTag": "JU A 10-11 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "স্বকিয় ও পারস্পরিক আবেশ"
        },
        {
          "typeId": 20505,
          "prompt": "স্বকীয় আবেশ গুণাঙ্কের একক হলো—",
          "options": [
            "হার্টজ",
            "হেনরি",
            "ওয়েবার",
            "টেসলা"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "স্বকিয় ও পারস্পরিক আবেশ",
            "whyThisValue": "স্বকীয় আবেশ গুণাঙ্কের একক : স্বকীয় আবেশ গুণাঙ্কের এস. আই. একক হেনরি (henry)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t5:q10",
          "sourceTag": "ইসহাক স্যার, DAT 17-18",
          "formulaIndex": 0,
          "formulaLabel": "স্বকিয় ও পারস্পরিক আবেশ"
        },
        {
          "typeId": 20505,
          "prompt": "100 পাক বিশিষ্ট কোনো কুণ্ডলীর ভেতর দিয়ে 2.5 A তড়িৎ প্রবাহিত হয়ে $0.5 \\times 10^{-3}$ ওয়েবার ফ্লাক্স উৎপন্ন করে। কুণ্ডলীর স্বকীয় আবেশের গুণাঙ্ক কত?",
          "options": [
            "0.02 H",
            "0.2 H",
            "1 H",
            "2 H"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "স্বকিয় ও পারস্পরিক আবেশ",
            "whyThisValue": "$L=\\frac{N \\Phi}{I}$। এখানে $N=100$, $\\Phi = 0.5 \\times 10^{-3}\\text{ Wb}$, $I = 2.5\\text{ A}$। মান বসিয়ে পাই: $L=\\frac{100 \\times 0.5 \\times 10^{-3}}{2.5} = \\frac{0.05}{2.5}=0.02\\text{ H}$। অতএব, কুণ্ডলীর স্বকীয় আবেশের গুণাঙ্ক 0.02 হেনরি।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t5:q11",
          "sourceTag": "DU A 01-02",
          "formulaIndex": 0,
          "formulaLabel": "স্বকিয় ও পারস্পরিক আবেশ"
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "p2-ch05-em-induction:t6",
      "title": "ট্রান্সফর্মার",
      "questions": [
        {
          "typeId": 20506,
          "prompt": "একটি ট্রান্সফর্মারের মূখ্য কুণ্ডলীর ভোল্টেজ 10 V এবং তড়িৎ প্রবাহ 4 A। গৌণ কুণ্ডলীর ভোল্টেজ 20 V হলে এতে কত ampere তড়িৎ প্রবাহ হবে?",
          "options": [
            "0.2",
            "1.2",
            "2.0",
            "2.2"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "আমরা জানি $I_{s}=\\frac{I_{0} \\times E_{0}}{E_{s}} \\Rightarrow I_{s}=\\frac{4 \\times 10}{20} \\therefore I_{s}=2\\text{ A}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q1",
          "sourceTag": "KhU A 19-20",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি আরোহী ট্রান্সফরমারে $\\varepsilon_p = 100\\text{ V}, \\varepsilon_s = 400\\text{ V}$ যদি মুখ্য কুণ্ডলীতে পাক সংখ্যা $200$ হয় তাহলে গৌণ কুণ্ডলীতে পাক সংখ্যা কত হবে?",
          "options": [
            "50",
            "200",
            "400",
            "800"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "। $\\frac{N_s}{N_p} = \\frac{\\varepsilon_s}{\\varepsilon_p} \\Rightarrow N_s = \\frac{400}{100}\\times 200 = 800$ (উত্তর ঘ সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q2",
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "কোন দুইটি ট্রান্সফরমারের গৌণ কুন্ডলীর পাক সংখ্যার অনুপাত 1:4 সেগুলোর মধ্য দিয়ে তড়িৎ প্রবাহের অনুপাত কত হবে?",
          "options": [
            "1:2",
            "4:1",
            "1:4",
            "2:1"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "$I \\propto \\frac{1}{n}$ প্রশ্নের ভাষাগত অস্পষ্টতা: এখানে 'কোন দুইটি ট্রান্সফরমারের গৌণ কুন্ডলীর...' বলা হলেও প্রচলিত পরীক্ষামূলক প্রশ্নে সাধারণত একই ট্রান্সফর্মারের মুখ্য ও গৌণ কুণ্ডলীর পাকসংখ্যার অনুপাত বোঝানো হয় (বা সমান ক্ষমতার দুটি ট্রান্সফর্মারের তুলনা ধরা হয়)। $I \\propto 1/N$ অনুযায়ী উত্তর খ) 4:1।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q3",
          "sourceTag": "JnU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি আরোহী ট্রান্সফরমারের 150 V হলে 3000 V পাওয়া যায়। যদি মুখ্য কুন্ডলীর পাক সংখ্যা 200 হয়, তবে গৌণ কুন্ডলীর পাক সংখ্যা কত হবে?",
          "options": [
            "2000",
            "3000",
            "4000",
            "1000"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "আমরা জানি, $\\frac{N_P}{N_S} = \\frac{V_P}{V_S}$। এখানে $N_P = 200$, $V_S = 3000\\text{ V}$, $V_P = 150\\text{ V}$। $N_S = \\frac{V_S}{V_P} \\times N_P = 4000$ (Ans).",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q4",
          "sourceTag": "BUP FST 18 19",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "কোনটি ডিভাইসের AC সিগনালকে DC সিগনালে রূপান্তরিত করে?",
          "options": [
            "ট্রান্সফরমার",
            "ডায়োড",
            "অ্যাামিটার",
            "ভোল্টমিটার"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "আমাদের দৈনন্দিন জীবনে টিভি, টেলিফোন, কম্পিউটার, মোবাইল ফোন ইত্যাদি স্বাভাবিক ব্যবহারিক উপাদানে ডায়োড ব্যবহৃত হয়। এছাড়া AC কে DC করাসহ বেতার ও টিভির মধ্যে সিগন্যাল ডিটেক্টর হিসেবে ডায়োড ব্যবহৃত হয়। অধ্যায়-বহির্ভূত প্রশ্ন (Misclassified)! ডায়োড / রেকটিফিকেশন মূলত পদার্থবিজ্ঞান ২য় পত্রের ১০ম অধ্যায় (সেমিকন্ডাক্টর ও ইলেকট্রনিক্স) এর প্রশ্ন (উত্তর খ) ডায়োড সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q5",
          "sourceTag": "CU-A 19-20 Set-1",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "AC উৎসের ক্ষেত্রে Erms=?",
          "options": [
            "$\\frac{E_{0}}{\\sqrt{2}}$",
            "$\\frac{E_{0}}{\\pi}$",
            "$\\frac{E_{0}}{2 \\pi}$",
            "$\\sqrt{2} E_{0}$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "$\\mathrm{I}{\\mathrm{rms}}=\\frac{\\mathrm{I}{0}}{\\sqrt{2}}$; $\\overline{\\mathrm{I}}=\\frac{2}{\\pi} \\times \\mathrm{E}{0}$; $\\mathrm{E}{\\mathrm{rms}}=\\frac{\\mathrm{E}{0}}{\\sqrt{2}}$, $\\overline{\\mathrm{E}}=\\frac{2}{\\pi} \\times \\mathrm{E}{0}$ ব্যাখ্যায় মুদ্রণত্রুটি রয়েছে: \\overline{\\mathrm{I}}=\\frac{2}{\\pi} \\times \\mathrm{E}_{0}-এর স্থলে সঠিক সূত্র হবে $\\overline{I} = \\frac{2}{\\pi} I_0$। মূল উত্তর ক ($E_0/\\sqrt{2}$) সঠিক।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q6",
          "sourceTag": "CU A 18-19",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি আদর্শ ট্রান্সফরমারের মুখ্য ও গৌণ কুণ্ডলীর পাকের সংখ্যা যথাক্রমে 1000 এবং 100। মুখ্য কুণ্ডলীতে 1.0 A মানের তড়িৎ প্রবাহিত হলে গৌণ কুণ্ডলীতে কত তড়িৎ প্রবাহ পাওয়া যাবে ?",
          "options": [
            "1 A",
            "10 A",
            "12 A",
            "100 A"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "$\\frac{N_p}{N_s}=\\frac{I_s}{I_p}\\Rightarrow I_s=\\frac{1000}{100}\\times 1=10\\text{ A}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q7",
          "sourceTag": "DU A 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি ট্রান্সফরমারের মুখ্য কুন্ডলীর ভোল্টেজ 10V এবং তড়িৎ প্রবাহ 4A। যদি গৌণ কুন্ডলীর ভোল্টেজ 20V হয়, তবে এতে তড়িৎ প্রবাহের মান -",
          "options": [
            "0.5A",
            "1A",
            "2A",
            "3A"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "$\\frac{E_{S}}{E_{P}}=\\frac{I_{P}}{I_{S}} \\Rightarrow I_{S}=\\frac{E_{P}}{E_{S}} \\times I_{P}=\\frac{10 \\times 4}{20}=2\\text{ A}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q8",
          "sourceTag": "CU A 13-14",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি ট্রান্সফর্মারের আউটপুট ভোল্টেজ ইনপুট ভোল্টেজের দ্বিগুণ। গৌণ কুন্ডলী ও মূখ্য কুন্ডলীর পাক সংখ্যার অনুপাত-",
          "options": [
            "4:1",
            "1:4",
            "1:2",
            "2:1"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "$\\frac{E_{S}}{E_{P}}=\\frac{n_{s}}{n_{p}}=\\frac{2}{1}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q9",
          "sourceTag": "RU C 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি ট্রান্সফরমারের মুখ্য কুন্ডলীর ভোল্টেজ 5V ও বিদ্যুৎ প্রবাহ 4A। গৌন কুন্ডলীর সংখ্যা 4গুণ করলে প্রবাহের মান কত হবে?",
          "options": [
            "2 A",
            "0.5 A",
            "20 A",
            "1 A"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "আমরা জানি, $\\frac{V_p}{V_s} = \\frac{N_p}{N_s} = \\frac{I_s}{I_p}$। এখানে $V_p = 5\\text{ V}$, $I_p = 4\\text{ A}$, $N_s = 4N_p$। এখন $I_s = \\frac{N_p}{N_s} \\times I_p = \\frac{N_p}{4N_p} \\times 4 = 1\\text{ A}$ (Ans)",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q10",
          "sourceTag": "RU C 16-17",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি আদর্শ $1:8$ step-up ট্রান্সফরমারের মুখ্য কুণ্ডলীর ক্ষমতা 10 kW এবং গৌণ কুণ্ডলীতে 25A বিদ্যুৎ প্রবাহিত হচ্ছে । মুখ্য কুণ্ডলীর ভোল্টেজ কত?",
          "options": [
            "2500 V",
            "3200 V",
            "31250 V",
            "50 V"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "দেওয়া আছে: মুখ্য কুণ্ডলীর ক্ষমতা $P_{p} = 10\\text{ kW} = 10,000\\text{ W}$, গৌণ কুণ্ডলীর বিদ্যুৎ $I_{s} = 25\\text{ A}$, $\\frac{N_{p}}{N_{s}} = \\frac{1}{8}$। আমরা জানি, $\\frac{I_{p}}{I_{s}} = \\frac{N_{s}}{N_{p}} \\Rightarrow I_{p} = 25 \\times 8 = 200\\text{ A}$। ক্ষমতার সূত্রানুসারে $V_{p} = \\frac{P_{p}}{I_{p}} = \\frac{10,000}{200} = 50\\text{ V}$। উত্তর: মুখ্য কুণ্ডলীর ভোল্টেজ 50 V।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q11",
          "sourceTag": "DU A 14-15",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি ট্রান্সফর্মারে মুখ্য কুন্ডলীর পাক সংখ্যা 50 এবং ভোল্টেজ 220V। গৌণকুন্ডলীর পাক সংখ্যা 100 হলে ভোল্টেজ কত?",
          "options": [
            "220 V",
            "22 V",
            "25 V",
            "440 V"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "$\\frac{E_s}{E_p}=\\frac{n_{s}}{n_{p}} \\Rightarrow E_{s}=\\frac{100}{50} \\times 220=440\\text{ V}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q12",
          "sourceTag": "JU A 19-20 SET-C",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি ট্রান্সফর্মারের মুখ্য কুন্ডলীর পাক সংখ্যা 50 এবং ভোল্টেজ 200V। গৌন কুণ্ডলীর পাক সংখ্যা 100 হলে ভোল্টেজ কত?",
          "options": [
            "400V",
            "100V",
            "200V",
            "450V"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "$\\frac{E_p}{E_s} = \\frac{n_p}{n_s} \\Rightarrow \\frac{200}{E_s} = \\frac{50}{100} \\Rightarrow E_s = 400\\text{ V}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q13",
          "sourceTag": "CU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি আরোহী ট্রান্সফরমারে 220V করে 4A তড়িত প্রবাহ পাওয়া যায়। কুন্ডলীর পাক সংখ্যা 1:10 হলে ট্রান্সফরমারের মুখ্য কুন্ডলীর তড়িৎ প্রবাহ -",
          "options": [
            "40A",
            "0.4A",
            "22V",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "$\\frac{N_{\\mathrm{P}}}{N_{\\mathrm{S}}}=\\frac{\\mathrm{I}{\\mathrm{S}}}{\\mathrm{I}{\\mathrm{p}}} \\Rightarrow \\frac{1}{10}=\\frac{4}{\\mathrm{I}{\\mathrm{p}}} \\Rightarrow \\mathrm{I}{\\mathrm{p}}=40 \\mathrm{~A}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q14",
          "sourceTag": "JU A 19-20 SET P",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি আদর্শ ট্রান্সফরমারের গৌণ ও মুখ্য কুণ্ডলীর পাক সংখ্যার অনুপাত 6 : 1 । যদি মুখ্য কুণ্ডলীতে প্রতি সেকেন্ডে ব্যয়িত শক্তি 6 J হয়, তবে গৌণ কুণ্ডলীতে বৈদ্যুতিক ক্ষমতা কত ?",
          "options": [
            "6 J",
            "6 W",
            "36 W",
            "3.6 W"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "ট্রান্সফরমারের মুখ্য কুন্ডলী ও গৌণ কুন্ডলীর পাক সংখ্যা এবং তড়িৎ প্রবাহের পরিবর্তন যাই হোক না কেন উভয় কুন্ডলীর ক্ষমতা সর্বদা সমান হবে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q15",
          "sourceTag": "DU A 12-13",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "আরোহী ট্রান্সফর্মার দিয়ে কোন ধরনের পরিবর্তিত তড়িচ্চালক বলকে কোন ধরনের তড়িচ্চালক বলে পরিবর্তন করা হয়-",
          "options": [
            "নিম্ন থেকে উচ্চ বিভব পরিবর্তিত প্রবাহে",
            "উচ্চ থেকে নিম্ন বিভবে পরিবর্তিত প্রবাহে",
            "উচ্চ থেকে নিম্ন বিভবের সমবর্তিত প্রবাহে",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "নিম্ন থেকে উচ্চ বিভব পরিবর্তিত প্রবাহে",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q16",
          "sourceTag": "ইসহাক স্যার",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি আরোহী ট্রান্সফর্মারে পাকসংখ্যার অনুপাতের মান-",
          "options": [
            "1",
            "1-এর বেশী",
            "1-এর চেয়ে কম",
            "ঋণাত্বক"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "আরোহী ট্রান্সফার্মারে $N_{S}>N_{p}$। অর্থাৎ $\\frac{N_{P}}{N_{S}}<1$ সংজ্ঞাগত/প্রথাগত অস্পষ্টতা: আরোহী (step-up) ট্রান্সফর্মারে $N_s > N_p$। সাধারণ আন্তর্জাতিক প্রথায় রূপান্তর অনুপাত $k = \\frac{N_s}{N_p} > 1$ (অপশন খ)। তবে Chorcha-এর ব্যাখ্যায় উল্টো অনুপাত $\\frac{N_p}{N_s} < 1$ ধরে গ) 1-এর চেয়ে কম চিহ্নিত করা হয়েছে।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q17",
          "sourceTag": "JU A 17-18 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি ট্রান্সফরমারের সেকেন্ডারি ও প্রাইমারি টার্নের অনুপাত 6। যদি প্রাইমারির বিভব পার্থক্য ও বিদ্যুৎ প্রবাহ যথাক্রমে 200 V এবং 3 A হয়, তবে সেকেন্ডারিতে বিদ্যুৎ প্রবাহ কত?",
          "options": [
            "1 A",
            "2.5 A",
            "0.5 A",
            "1.5 A"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "$\\frac{I_p}{I_s}=\\frac{n_s}{n_p}\\Rightarrow \\frac{3}{I_s}=6 \\therefore I_s=0.5\\text{ A}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q18",
          "sourceTag": "DU A 11-12",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি স্টেপ আপ ট্র‍্যান্সফর্মারের গৌণ ও মূখ্য কুন্ডলীর পাকসংখ্যা 10:1। ট্রান্সফরমারটির ইনপুট ক্ষমতা 100W হলে আউটপুট ক্ষমতা হবে-",
          "options": [
            "1000W",
            "10W",
            "100W",
            "কোনটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "ট্রান্সফরমারের মূল ও গৌণ বিভব ও প্রবাহের মধ্যে পরিবর্তন হলেও তাদের ক্ষমতা সমান থাকে। এই পরিবর্তন এমনভাবে ঘটে যে, ক্ষমতার মান পরিবর্তন হয় না।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q19",
          "sourceTag": "JU A 15-16 SET 1",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি আদর্শ ট্রান্সফরমার পরিবর্তন করে না?",
          "options": [
            "ক্ষমতা",
            "তড়িৎ প্রবাহ",
            "ভোল্টেজ",
            "তড়িৎ প্রবাহ ও ভোল্টেজ"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "। আদর্শ ট্রান্সফর্মারে শক্তির অপচয় না হওয়ায় ক্ষমতা ($P_p = P_s$) অপরিবর্তিত থাকে (উত্তর ক সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q20",
          "sourceTag": "RU H 17-18",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি আদর্শ ট্রান্সফর্মারের মূখ্য কুণ্ডলীর ভোল্টেজ 15V এবং প্রবাহমাত্রা 3A। গৌণ কুণ্ডলীর ভোল্টেজ 25V হলে গৌণ কুণ্ডলীর প্রবাহমাত্রা নির্ণয় কর।",
          "options": [
            "5 A",
            "15 A",
            "3 A",
            "1.8 A"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "$I_{s}=\\frac{E_{p}}{E_{s}} \\times I_{p}=1.8 \\mathrm{~A}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q21",
          "sourceTag": "DU A 10-11",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি ট্রান্সফর্মারের ইনপুট ক্ষমতা 100W। মুখ্য ও গৌণ কুণ্ডলীর পাক সংখ্যার অনুপাত 20:1। মুখ্য কুন্ডলীর প্রবাহ 1A হলে, গৌণ কুন্ডলীর তড়িৎ চালক শক্তি হল-",
          "options": [
            "10v",
            "5v",
            "100v",
            "কোনটিই নয়"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "$P=V I \\Rightarrow V=\\frac{P}{I}=\\frac{100}{1}=100\\text{ V}$। $\\frac{E_{S}}{E_{P}}=\\frac{N_{S}}{N_{P}} \\Rightarrow E_{S}=E_{P} \\times \\frac{N_{S}}{N_{P}}=100 \\times \\frac{1}{20}=5\\text{ V}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q22",
          "sourceTag": "JU A 15-16 SET 4",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি ট্রান্সফর্মারে প্রাইমারি ও সেকেন্ডারি তারের অনুপাত $20:1$ এবং সেকেন্ডারিতে $20\\ \\Omega$ এর রোধ লাগানো আছে । যদি প্রাইমারিতে 220 ভোল্ট প্রয়োগ করা হয় তা হলে প্রাইমারির মধ্যে বিদ্যুৎ প্রবাহ হয়-",
          "options": [
            "0.55 A",
            "27.5 mA",
            "27.5 A",
            "5.5 mA"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "বিদ্যুৎ প্রবাহ হবেঃ 27.5 mA",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q23",
          "sourceTag": "DU A 09-10",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি ট্রান্সফর্মারের মুখ্য কুন্ডলীর পাকসংখ্যা 50 এবং ভোল্টেজ 100V । গৌণ কুন্ডলীর পাকসংখ্যা 200 হলে ভোল্টেজ কত?",
          "options": [
            "400 V",
            "4000V",
            "25 V",
            "1000V"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "। $E_s = \\frac{N_s}{N_p} E_p = \\frac{200}{50}\\times 100 = 400,\\text{V}$ (উত্তর ক সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q24",
          "sourceTag": "RU H 16-17",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি ট্রান্সফরমারের প্রাইমারি ও সেকেন্ডারি তারের ঘূর্ণনের অনুপাত $20:1$ এবং সেকেন্ডারিতে $20\\Omega$ রোধ লাগানো আছে। যদি প্রাইমারিতে $220\\ V$ প্রয়োগ করা হয় তাহলে এর মধ্যে বিদ্যুৎ প্রবাহ হবে-",
          "options": [
            "0.55 A",
            "27.5 mA",
            "27.5 A",
            "5.5 mA"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "সঠিক উত্তরঃ 27.5 mA। $I_s/I_p = N_p/N_s$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q25",
          "sourceTag": "DU A 07-08",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি ট্রান্সফরমারের মুখ্য ও গৌণ কুন্ডলীর অনুপাত যথাক্রমে 100 ও 200. এর মুখ্য কুন্ডলীতে ভোল্টেজ 220 V হলে গৌণ কুন্ডলীতে কত?",
          "options": [
            "220 V",
            "340 V",
            "440 V",
            "400 V"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "। $E_s = \\frac{N_s}{N_p} E_p = \\frac{200}{100}\\times 220 = 440,\\text{V}$ (উত্তর গ সঠিক)।",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q26",
          "sourceTag": "RU F 14-15",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি ট্রান্সফর্মারের মুখ্য কুন্ডলীর ভোল্টেজ 5V এবং প্রবাহ 3A। গৌণকুণ্ডলীর ভোল্টেজ 25V হলে গৌণকুণ্ডলীর প্রবাহ-",
          "options": [
            "$\\frac{5}{25} \\times 3 A$",
            "$\\frac{25}{5} \\times 3 A$",
            "$\\frac{5}{25} \\times \\frac{1}{3} A$",
            "$\\frac{25}{5} \\times \\frac{1}{3} A$"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "$\\frac{E_{p}}{E_{s}}=\\frac{I_{s}}{I_{p}} \\Rightarrow I_{s}=\\frac{E_{p}}{E_{s}} \\times I_{p}=\\frac{5}{25} \\times 3\\text{ A}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q27",
          "sourceTag": "JU A 10-11 SET 5",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি আদর্শ ট্রান্সফরমার মুখ্য ও গৌণ কুন্ডলীর পাকের সংখ্যা যথাক্রমে 200 এবং 100। মুখ্য কুন্ডলীতে 50V (AC) প্রয়োগ করলে গৌণ কুন্ডলীতে কত বিভব পাওয়া যাবে ?",
          "options": [
            "200 V",
            "50 V",
            "25 V",
            "100 V"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "$\\frac{\\mathrm{E}{\\mathrm{p}}}{\\mathrm{E}{\\mathrm{s}}}=\\frac{\\mathrm{n}{\\mathrm{p}}}{\\mathrm{n}{\\mathrm{s}}} \\Rightarrow \\frac{50}{\\mathrm{E}{\\mathrm{s}}}=\\frac{200}{100} \\therefore \\mathrm{E}{\\mathrm{s}}=25 \\mathrm{~V}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q28",
          "sourceTag": "DU A 04-05",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি ট্রান্সফর্মারের প্রাইমারি এবং সেকেন্ডারি কুণ্ডলীর পাকসংখ্যার অনুপাত 20:1 এবং সেকেন্ডারিতে 20 ohm এর রোধ লাগানো আছে। যদি প্রাইমারিতে 220 V প্রয়োগ করা হয়, তাহলে প্রাইমারি কুণ্ডলীতে বিদ্যুৎ প্রবাহ হবে-",
          "options": [
            "0.55A",
            "27.5mA",
            "27.5A",
            "5.5mA"
          ],
          "correctIndex": 1,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "$\\frac{N_{p}}{N_{s}}=20$। এখন $\\frac{N_{p}}{N_{s}}=\\frac{E_{p}}{E_{s}} \\Rightarrow E_{s}=\\frac{220}{20}=11\\text{ V}$। $I_{S}=\\frac{11}{20}=0.55\\text{ A} \\therefore I_{p}=\\frac{1}{20} \\times 0.55\\text{ A}=27.5\\text{ mA}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q29",
          "sourceTag": "DU A 03-04",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি ট্রান্সফর্মারের প্রাইমারি ও সেকেন্ডারি কুণ্ডলীর পাকসংখ্যার অনুপাত 10:1। এর সেকেন্ডারিতে 10 ohm রোধ লাগানো আছে। যদি প্রাইমারিতে 200 V প্রয়োগ করা হয়, তাহলে প্রাইমারি কুণ্ডলীতে বিদ্যুৎ প্রবাহ কত?",
          "options": [
            "0.05A",
            "0.8A",
            "1.2A",
            "0.2A"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "$\\frac{10}{1}=\\frac{200}{V_{s}} \\Rightarrow V_{s}=20 \\mathrm{~V} \\therefore I_{s}=\\frac{20}{10}=2\\text{ A} \\therefore \\frac{10}{1}=\\frac{2}{I_{p}} \\Rightarrow I_{p}=0.2\\text{ A}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q30",
          "sourceTag": "DU A 03-04",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি ট্রান্সফরমারের প্রাথমিক এবং সেকেন্ডারি তারের অনুপাত 10:1। এর সেকেন্ডারি তে 10 ওহমের রোধ লাগানো হলো। যদি প্রাইমারিতে 200 ভোল্ট প্রয়োগ করা হয় তাহলে এখানে প্রবাহ কত?",
          "options": [
            "0.05A",
            "0.4A",
            "0.1A",
            "None of them"
          ],
          "correctIndex": 3,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "$\\mathrm{I}_{\\mathrm{p}}=\\frac{\\mathrm{V}}{n^{2} \\times \\mathrm{R}}=\\frac{200}{10^{2} \\times 10}=0.2 \\mathrm{~A}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q31",
          "sourceTag": "DU A 01-02",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        },
        {
          "typeId": 20506,
          "prompt": "একটি ট্রান্সফর্মারের প্রাইমারি ও সেকেন্ডারি তারের অনুপাত 20:1। এর সেকেন্ডারির সাথে 12 ohm লাগানো আছে। যদি প্রাইমারিতে 240 ভোল্ট লাগানো থাকে, তাহলে সেখানে তড়িৎ প্রবাহ কত?",
          "options": [
            "0.05A",
            "0.06A",
            "20A",
            "কোনোটিই নয়"
          ],
          "correctIndex": 0,
          "explanation": {
            "formulaUsed": "ট্রান্সফর্মার",
            "whyThisValue": "প্রাইমারি ভোল্টেজ $V_{p}=240\\text{ V}$, অনুপাত $=20:1$, $R_{s}=12\\ \\Omega$। $\\frac{V_{p}}{V_{s}}=\\frac{N_{p}}{N_{s}}=20 \\Rightarrow V_{s}=\\frac{240}{20}=12\\text{ V}$। $I_{s}=\\frac{V_{s}}{R_{s}}=\\frac{12}{12}=1\\text{ A}$। $I_{p}=\\frac{I_{s}}{20}=\\frac{1}{20}=0.05\\text{ A}$",
            "steps": []
          },
          "signature": "fullmd:p2-ch05-em-induction:t6:q32",
          "sourceTag": "DU A 00-01",
          "formulaIndex": 0,
          "formulaLabel": "ট্রান্সফর্মার"
        }
      ]
    }
  ]
};
