import type { FullBankChapterData } from '../../physics/fullBank/types';

export const FULL_BANK_M2_CH03_COMPLEX: FullBankChapterData = {
  "subject": "math",
  "paper": 2,
  "chapterNumber": 3,
  "chapterId": "ch03-complex",
  "chapterNameBn": "জটিল সংখ্যা",
  "sourceKind": "full-md",
  "totalMcqCount": 122,
  "types": [
    {
      "typeNumber": 1,
      "typeKey": "ch03-complex:t1",
      "mappedTypeId": 40301,
      "title": "A+iB আকারে প্রকাশ",
      "questions": [
        {
          "signature": "fullmd:math:ch03-complex:t1:q1",
          "typeId": 40301,
          "formulaIndex": 0,
          "formulaLabel": "A+iB আকারে প্রকাশ",
          "prompt": "$\\frac{1}{1+i}$ কে $A + iB$ আকারে প্রকাশ করলে $B$ এর মান কত হবে?",
          "options": [
            "$\\frac{1}{2}$",
            "$-\\frac{1}{2}$",
            "$1$",
            "$-1$"
          ],
          "correctIndex": 1,
          "sourceTag": "CU A 23-24",
          "explanation": {
            "formulaUsed": "A+iB আকারে প্রকাশ",
            "whyThisValue": "$-\\frac{1}{2}$।",
            "steps": [
              "$\\frac{1}{1+i}$ কে $A+iB$ আকারে প্রকাশের গাণিতিক সমাধান নিচে দেওয়া হলো: হর $(1+i)$ এর অনুবন্ধী জটিল সংখ্যা $(1-i)$ দিয়ে লব ও হরকে গুণ করি: $\\frac{1}{1+i} = \\frac{1 \\cdot (1-i)}{(1+i)(1-i)}$ আমরা জানি, $(a+b)(a-b)=a^2-b^2$ এবং $i^2 = -1$ $\\frac{1-i}{1^2-i^2} = \\frac{1-i}{1-(-1)} = \\frac{1-i}{2}$ $A+iB$ আকারে প্রকাশ: $\\frac{1}{2} - \\frac{i}{2} = \\frac{1}{2} + i \\left(-\\frac{1}{2}\\right)$ এখানে, $A = \\frac{1}{2}$ এবং $B = -\\frac{1}{2}$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t1:q2",
          "typeId": 40301,
          "formulaIndex": 0,
          "formulaLabel": "A+iB আকারে প্রকাশ",
          "prompt": "$\\mathrm{z}=\\frac{1-\\mathrm{i}}{1+\\mathrm{i}}$ হলে $\\operatorname{Re}(\\mathrm{z})=$ কোনটি?",
          "options": [
            "$0$",
            "$-i$",
            "$-1$",
            "$1$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "explanation": {
            "formulaUsed": "A+iB আকারে প্রকাশ",
            "whyThisValue": "$0$।",
            "steps": [
              "$\\begin{array}{l} z=\\frac{1-i}{1+i}=\\frac{(1-i)(1-i)}{(1+i)(1-i)}=\\frac{1-2 i+i^{2}}{1^{2}-i^{2}}=\\frac{-2 i}{2}=-i \\\\ \\therefore \\operatorname{Re}(z)=0 \\end{array}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t1:q3",
          "typeId": 40301,
          "formulaIndex": 0,
          "formulaLabel": "A+iB আকারে প্রকাশ",
          "prompt": "$\\frac{1+i}{1-i}$ এর পরম মান হলো-",
          "options": [
            "$0$",
            "$1$",
            "$\\sqrt{2}$",
            "$i$"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 19-20",
          "explanation": {
            "formulaUsed": "A+iB আকারে প্রকাশ",
            "whyThisValue": "$1$।",
            "steps": [
              "প্রদত্ত মানসমূহ: $z=\\frac{1+i}{1-i}$। নির্ণেয়: $|z|$ ? সূত্র: $\\left|\\frac{z_1}{z_2}\\right|=\\frac{|z_1|}{|z_2|}$ এবং $|a+bi|=\\sqrt{a^2+b^2}$ সমাধান: $|1+i|=\\sqrt{1^2+1^2}=\\sqrt{2}, \\quad |1-i|=\\sqrt{1^2+(-1)^2}=\\sqrt{2}$ $\\left|\\frac{1+i}{1-i}\\right| =\\frac{|1+i|}{|1-i|} =\\frac{\\sqrt{2}}{\\sqrt{2}} =1$ অতএব, সঠিক উত্তর: (B) $1$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t1:q4",
          "typeId": 40301,
          "formulaIndex": 0,
          "formulaLabel": "A+iB আকারে প্রকাশ",
          "prompt": "যদি $\\frac{2-\\text{i}}{2+\\text{i}} = \\text{A} + \\text{iB}$ হলে, A এর মান কোনটি?",
          "options": [
            "$1$",
            "$\\frac{4}{5}$",
            "$\\frac{3}{5}$",
            "$-\\frac{4}{5}$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 22-23 SET-P",
          "explanation": {
            "formulaUsed": "A+iB আকারে প্রকাশ",
            "whyThisValue": "$\\frac{3}{5}$।",
            "steps": [
              "প্রদত্ত আছে: $\\frac{2-i}{2+i} = A+iB$। আমাদের $A$ এর মান বের করতে হবে। প্রথমে, হর $(2+i)$ এর অনুবন্ধী জটিল সংখ্যা $(2-i)$ দিয়ে লব ও হর উভয়কে গুণ করব: $\\frac{2-i}{2+i} = \\frac{(2-i)(2-i)}{(2+i)(2-i)}$ উপরের গুণফলটি হলো: $(2-i)^2 = 2^2 - 2(2)(i) + i^2 = 4 - 4i - 1 = 3 - 4i$। নিচের গুণফলটি হলো: $(2+i)(2-i) = 2^2 - i^2 = 4 - (-1) = 4 + 1 = 5$। সুতরাং, $\\frac{2-i}{2+i} = \\frac{3-4i}{5} = \\frac{3}{5} - \\frac{4}{5}i$। এখন, $A+iB = \\frac{3}{5} - \\frac{4}{5}i$ এর সাথে তুলনা করে পাই: বাস্তব অংশ $A = \\frac{3}{5}$ এবং কাল্পনিক অংশ $B = -\\frac{4}{5}$। সুতরাং, $A$ এর মান হলো $\\frac{3}{5}$।"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 2,
      "typeKey": "ch03-complex:t2",
      "mappedTypeId": 40302,
      "title": "জটিল সংখ্যা ও জ্যামিতিক প্রতিরূপ",
      "questions": [
        {
          "signature": "fullmd:math:ch03-complex:t2:q1",
          "typeId": 40302,
          "formulaIndex": 0,
          "formulaLabel": "জটিল সংখ্যা ও জ্যামিতিক প্রতিরূপ",
          "prompt": "যদি $Z = a + ib$ এবং $\\overline{Z} = -3 + 4i$ হয়, তবে $a$ ও $b$ এর মান কত?",
          "options": [
            "$3, 4$",
            "$-3, 4$",
            "$3, -4$",
            "$-3, -4$"
          ],
          "correctIndex": 3,
          "sourceTag": "BUP 25-26 (FST)",
          "explanation": {
            "formulaUsed": "জটিল সংখ্যা ও জ্যামিতিক প্রতিরূপ",
            "whyThisValue": "$-3, -4$।",
            "steps": [
              "প্রদত্ত মানসমূহ: $\\overline{Z}=-3+4i$ এবং $Z=a+ib$ হলে $a$ ও $b$ এর মান কত? সূত্র: $Z=a+ib \\implies \\overline{Z}=a-ib$ সমাধান: $a-ib=-3+4i$ বাস্তব অংশ তুলনা করে, $a=-3$ কাল্পনিক অংশ তুলনা করে, $-b=4 \\implies b=-4$ অতএব, $a=-3$ এবং $b=-4$। সঠিক উত্তর: (ঘ) $-3,-4$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t2:q2",
          "typeId": 40302,
          "formulaIndex": 0,
          "formulaLabel": "জটিল সংখ্যা ও জ্যামিতিক প্রতিরূপ",
          "prompt": "যদি |z - 3| = 4 সমীকরনটি আর্গন্ড চিত্রে একটি বৃত্ত নির্দেশ করে তবে বৃত্তের কেন্দ্র কত হবে?",
          "options": [
            "(3.0)",
            "(0,-3)",
            "(-3,0)",
            "(3,4)"
          ],
          "correctIndex": 0,
          "sourceTag": "KhU A 24-25",
          "explanation": {
            "formulaUsed": "জটিল সংখ্যা ও জ্যামিতিক প্রতিরূপ",
            "whyThisValue": "(3.0)।",
            "steps": [
              "যদি জটিল সংখ্যা z হয় এবং একটি বৃত্তের সমীকরণ |z - z₀| = r আকারে দেওয়া থাকে, যেখানে z₀ হলো বৃত্তের কেন্দ্র এবং r হলো ব্যাসার্ধ। প্রদত্ত সমীকরণটি হলো |z - 3| = 4। এই সমীকরণটিকে আদর্শ রূপ |z - z₀| = r এর সাথে তুলনা করলে আমরা পাই: z₀ = 3, r = 4। যেহেতু z₀ = 3 একটি বাস্তব সংখ্যা, তাই এটিকে জটিল সংখ্যা রূপে 3 + 0i লেখা যায়। সুতরাং, বৃত্তের কেন্দ্র হবে (3, 0)। (শুদ্ধি নোট: অপশন ক-তে মুদ্রণত্রুটি: (3.0) এর পরিবর্তে (3, 0) হবে।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t2:q3",
          "typeId": 40302,
          "formulaIndex": 0,
          "formulaLabel": "জটিল সংখ্যা ও জ্যামিতিক প্রতিরূপ",
          "prompt": "$-3i - 8$ জটিল সংখ্যাটি কোন চতুর্থাংশে অবস্থিত?",
          "options": [
            "প্রথম",
            "দ্বিতীয়",
            "তৃতীয়",
            "চতুর্থ"
          ],
          "correctIndex": 2,
          "sourceTag": "BUP FST 24-25",
          "explanation": {
            "formulaUsed": "জটিল সংখ্যা ও জ্যামিতিক প্রতিরূপ",
            "whyThisValue": "তৃতীয়।",
            "steps": [
              "$-3i - 8 = -8 - 3i$ বিন্দুটির স্থানাঙ্ক = $(-8,-3)$ $\\therefore$ বিন্দুটি তৃতীয় চতুর্ভাগে অবস্থিত।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t2:q4",
          "typeId": 40302,
          "formulaIndex": 0,
          "formulaLabel": "জটিল সংখ্যা ও জ্যামিতিক প্রতিরূপ",
          "prompt": "$z = \\frac{(-4+3i)}{i}$ এর কাল্পনিক অংশ-",
          "options": [
            "$3$",
            "$4$",
            "$-4$",
            "$-3$"
          ],
          "correctIndex": 1,
          "sourceTag": "DU A 18-19",
          "explanation": {
            "formulaUsed": "জটিল সংখ্যা ও জ্যামিতিক প্রতিরূপ",
            "whyThisValue": "$4$।",
            "steps": [
              "$z=\\frac{-4+3 i}{i}=\\frac{i^{2} 4+3 i}{i}=i 4+3$ $\\therefore$ কাল্পনিক অংশ $=4$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t2:q5",
          "typeId": 40302,
          "formulaIndex": 0,
          "formulaLabel": "জটিল সংখ্যা ও জ্যামিতিক প্রতিরূপ",
          "prompt": "যদি $z = x + iy$ এবং $|z - 2| = 3$ হয়, কেন্দ্র কোনটি?",
          "options": [
            "(3, 0",
            "(0, 2)",
            "(2, 0)",
            "(0, 3)"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 23-24 SET-L",
          "explanation": {
            "formulaUsed": "জটিল সংখ্যা ও জ্যামিতিক প্রতিরূপ",
            "whyThisValue": "(2, 0)।",
            "steps": [
              "$|z - 2| = 3 \\Rightarrow |x + iy - 2| = 3 \\Rightarrow \\sqrt{(x-2)^2 + y^2} = 3 \\Rightarrow (x - 2)^2 + (y - 0)^2 = 3^2$ এর কেন্দ্র = (2, 0) এবং ব্যাসার্ধ = 3 (শুদ্ধি নোট: অপশন ক-তে বন্ধনী অসম্পূর্ণ ((3, 0 এর পরিবর্তে (3, 0))।)"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 3,
      "typeKey": "ch03-complex:t3",
      "mappedTypeId": 40303,
      "title": "পরমমান (Modulus)",
      "questions": [
        {
          "signature": "fullmd:math:ch03-complex:t3:q1",
          "typeId": 40303,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান (Modulus)",
          "prompt": "$1+i$ এর মডুলাস কত হবে?",
          "options": [
            "$2$",
            "$\\sqrt{2}$",
            "$\\frac{1}{2}$",
            "$\\sqrt{\\frac{1}{2}}$"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU B 25-26",
          "explanation": {
            "formulaUsed": "পরমমান (Modulus)",
            "whyThisValue": "$\\sqrt{2}$।",
            "steps": [
              "দেওয়া আছে জটিল সংখ্যাটি হলো $1+i$। আমরা জানি, $z = x + iy$ আকারের একটি জটিল সংখ্যার মডুলাস হলো $|z| = \\sqrt{x^2 + y^2}$। এখানে, $x = 1$ এবং $y = 1$। অতএব, $1+i$ এর মডুলাস হবে $|1+i| = \\sqrt{1^2 + 1^2} = \\sqrt{1+1} = \\sqrt{2}$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t3:q2",
          "typeId": 40303,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান (Modulus)",
          "prompt": "যদি $|z - 4| = 2$ হয় তবে $|z - 3i|$ এর ন্যূনতম মান কত?",
          "options": [
            "$3$",
            "$4$",
            "$5$",
            "কোনটিই নয়"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 25-26 (Shift-1)",
          "explanation": {
            "formulaUsed": "পরমমান (Modulus)",
            "whyThisValue": "$3$।",
            "steps": [
              "$|z-4|=2$ বৃত্তের কেন্দ্র $(4,0)$, ব্যাসার্ধ 2। $|z-3i|$ হলো $z$ হতে $(0,3)$ বিন্দুর দূরত্ব। কেন্দ্র হতে $(0,3)$ এর দূরত্ব $=\\sqrt{4^2+3^2}=5$ $\\therefore$ ন্যূনতম মান $=5-2=3$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t3:q3",
          "typeId": 40303,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান (Modulus)",
          "prompt": "$x=3+2i$ এবং $y=3-2i$ হলে $x^2+xy+y^2=?$",
          "options": [
            "$0$",
            "$23$",
            "$26$",
            "$29$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 24-25 SET-2",
          "explanation": {
            "formulaUsed": "পরমমান (Modulus)",
            "whyThisValue": "$23$।",
            "steps": [
              "$x^{2} + xy + y^{2} = (x + y)^{2} - xy$ $= (3 + 2i + 3 - 2i)^{2} - (3 + 2i) (3 - 2i)$ $= 6^{2} - {3^{2} - (2i)^{2}} = 36 - (9 - 4i^{2}) = 36 - (9 + 4) = 36 - 13 = 23$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t3:q4",
          "typeId": 40303,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান (Modulus)",
          "prompt": "$\\frac{1-i}{1+i}$ জটিল সংখ্যাটির পরমমান হলো-",
          "options": [
            "$0$",
            "$1$",
            "$\\sqrt{2}$",
            "$i$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "explanation": {
            "formulaUsed": "পরমমান (Modulus)",
            "whyThisValue": "$1$।",
            "steps": [
              "দেওয়া আছে জটিল সংখ্যাটি হলো: $\\frac{1-i}{1+i}$। প্রথমে সংখ্যাটিকে সরল করি: $\\frac{1-i}{1+i} = \\frac{(1-i)(1-i)}{(1+i)(1-i)} = \\frac{1 - 2i + i^2}{1^2 - i^2} = \\frac{1 - 2i - 1}{1 + 1} = \\frac{-2i}{2} = -i$ এখানে, $-i = 0 + (-1)i$, অর্থাৎ $x = 0$ এবং $y = -1$। পরমমান: $|-i| = \\sqrt{0^2 + (-1)^2} = \\sqrt{0 + 1} = \\sqrt{1} = 1$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t3:q5",
          "typeId": 40303,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান (Modulus)",
          "prompt": "$(3\\sqrt{3}-3i)(-3\\sqrt{3}+9i)$ এর মডুলাস = ?",
          "options": [
            "$54\\sqrt{3}$",
            "$27\\sqrt{3}$",
            "$36\\sqrt{3}$",
            "$45\\sqrt{3}$"
          ],
          "correctIndex": 2,
          "sourceTag": "GST A 22-23",
          "explanation": {
            "formulaUsed": "পরমমান (Modulus)",
            "whyThisValue": "$36\\sqrt{3}$।",
            "steps": [
              "$(3\\sqrt{3}-3i)(-3\\sqrt{3}+9i) = -27 + 27\\sqrt{3}i + 9\\sqrt{3}i - 27i^2 = 36\\sqrt{3}i$ $\\therefore$ মডুলাস $= \\sqrt{(36\\sqrt{3})^2} = 36\\sqrt{3}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t3:q6",
          "typeId": 40303,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান (Modulus)",
          "prompt": "$\\left| \\frac{(2-i)^3}{2+3i} \\right|$ এর মান কত?",
          "options": [
            "$\\frac{\\sqrt{34}}{5}$",
            "$\\frac{5\\sqrt{65}}{13}$",
            "$\\frac{\\sqrt{11}}{9}$",
            "$\\frac{\\sqrt{29}}{7}$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 24-25 SET-10",
          "explanation": {
            "formulaUsed": "পরমমান (Modulus)",
            "whyThisValue": "$\\frac{5\\sqrt{65}}{13}$।",
            "steps": [
              "$\\left| \\frac{(2-i)^3}{2+3i} \\right| = \\left| \\frac{(2-11i)}{2+3i} \\right| = \\frac{\\sqrt{2^2 + (-11)^2}}{\\sqrt{2^2 + 3^2}} = \\frac{\\sqrt{125}}{\\sqrt{13}} = \\frac{5\\sqrt{5}}{\\sqrt{13}} = \\frac{5\\sqrt{65}}{13}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t3:q7",
          "typeId": 40303,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান (Modulus)",
          "prompt": "জটিল সংখ্যা $\\frac{3 + 4 i}{4 - 3 i}$ এর সরল কত?",
          "options": [
            "$1$",
            "$-1$",
            "$i$",
            "$-i$"
          ],
          "correctIndex": 2,
          "sourceTag": "CU-A 19-20 Set-1",
          "explanation": {
            "formulaUsed": "পরমমান (Modulus)",
            "whyThisValue": "$i$।",
            "steps": [
              "$\\begin{aligned} \\frac{3+4 i}{4-3 i} & =\\frac{(3+4 i) \\times(4+3 i)}{(4-3 i) \\times(4+3 i)}=\\frac{12+9 i+16 i+12 i^{2}}{4^{2}-(3 i)^{2}} \\\\ & =\\frac{25 i}{25}=i\\end{aligned}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t3:q8",
          "typeId": 40303,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান (Modulus)",
          "prompt": "যদি $z = x + iy$ এবং $|z - 2| = 3$ হয়, ব্যাসার্ধ কত?",
          "options": [
            "$4$",
            "$2$",
            "$3$",
            "$5$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 23-24 SET-N",
          "explanation": {
            "formulaUsed": "পরমমান (Modulus)",
            "whyThisValue": "$3$।",
            "steps": [
              "$|z - 2| = 3 \\Rightarrow |x + iy - 2| = 3 \\Rightarrow \\sqrt{(x - 2)^2 + y^2} = 3 \\Rightarrow (x - 2)^2 + (y - 0)^2 = 3^2$ এর কেন্দ্র $= (2, 0)$ এবং ব্যাসার্ধ $= 3$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t3:q9",
          "typeId": 40303,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান (Modulus)",
          "prompt": "$z_{1}=\\sqrt{5}+i$ এবং $z_{2}=\\sqrt{5}-i$ হলে $z_{1} z_{2}$ এর মডুলাস কত?",
          "options": [
            "$6$",
            "$\\sqrt{6}$",
            "$2\\sqrt{6}$",
            "$5$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 23-24 SET-M",
          "explanation": {
            "formulaUsed": "পরমমান (Modulus)",
            "whyThisValue": "$6$।",
            "steps": [
              "$\\begin{aligned} \\left|z_{1} z_{2}\\right| & =|(\\sqrt{5}+i)(\\sqrt{5}-i)| \\\\ & =\\left|\\left(\\sqrt{(\\sqrt{5})^{2}+1^{2}}\\right)\\left(\\sqrt{(\\sqrt{5})^{2}+(-1)^{2}}\\right)\\right| \\\\ & =|(\\sqrt{6})(\\sqrt{6})|=6 \\end{aligned}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t3:q10",
          "typeId": 40303,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান (Modulus)",
          "prompt": "$\\frac{i - 2i^{-1}}{1 - i^{-1}}$ এর মডুলাস ও আর্গুমেন্ট কত হবে?",
          "options": [
            "$\\frac{3}{\\sqrt{2}}, \\frac{\\pi}{4}$",
            "$\\frac{3}{\\sqrt{2}}, -\\frac{3\\pi}{4}$",
            "$\\frac{3}{\\sqrt{2}}, -\\frac{\\pi}{4}$",
            "$\\frac{3}{\\sqrt{2}}, \\frac{3\\pi}{8}$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 20-21 (SET 1)",
          "explanation": {
            "formulaUsed": "পরমমান (Modulus)",
            "whyThisValue": "$\\frac{3}{\\sqrt{2}}, \\frac{\\pi}{4}$।",
            "steps": [
              "প্রদত্ত রাশি: $z=\\frac{i-2i^{-1}}{1-i^{-1}}$। যেখানে $i^{-1}=-i$। তাই, $z=\\frac{i-2(-i)}{1-(-i)}=\\frac{3i}{1+i}$ হরকে বাস্তব করতে $1-i$ দ্বারা গুণ করলে, $z=\\frac{3i(1-i)}{(1+i)(1-i)}=\\frac{3i-3i^2}{2}=\\frac{3+3i}{2}$ মডুলাস, $|z|=\\sqrt{\\left(\\frac32\\right)^2+\\left(\\frac32\\right)^2}=\\sqrt{\\frac94+\\frac94}=\\sqrt{\\frac{18}{4}}=\\frac{3}{\\sqrt2}$ যেহেতু বাস্তব ও কাল্পনিক অংশ উভয়ই ধনাত্মক এবং সমান, তাই আর্গুমেন্ট প্রথম চতুর্ভাগে: $\\arg z=\\tan^{-1}\\left(\\frac{3/2}{3/2}\\right)=\\tan^{-1}(1)=\\frac{\\pi}{4}$ সুতরাং সঠিক উত্তর: (A) $\\frac{3}{\\sqrt2},\\frac{\\pi}{4}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t3:q11",
          "typeId": 40303,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান (Modulus)",
          "prompt": "$i^{2}=-1$ হলে $\\frac{i-i^{-1}}{i+2 i^{-1}}$ এর মান কোনটি?",
          "options": [
            "$0$",
            "$-2i$",
            "$2i$",
            "$-2$"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 22-23 SET-G",
          "explanation": {
            "formulaUsed": "পরমমান (Modulus)",
            "whyThisValue": "$-2$।",
            "steps": [
              "$\\frac{i-i^{-1}}{i+2 i^{-1}}=\\frac{i^{2}-1}{i^{2}+2}=\\frac{-1-1}{-1+2}=-2$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t3:q12",
          "typeId": 40303,
          "formulaIndex": 0,
          "formulaLabel": "পরমমান (Modulus)",
          "prompt": "z1= 1+i এবং z2= 2+i হলে, $z_{1} \\overline{z}_{2}$ এর মডুলাস-",
          "options": [
            "tan-12",
            "2√5",
            "5√2",
            "√10"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 17-18",
          "explanation": {
            "formulaUsed": "পরমমান (Modulus)",
            "whyThisValue": "√10।",
            "steps": [
              "আমরা জানি, $\\begin{aligned} \\bmod \\left(z_{1} \\bar{z}{2}\\right) & =\\bmod \\left(z{1}\\right) \\times \\bmod \\left(\\bar{z}{2}\\right) \\\\ \\bmod \\left(z{1} \\bar{z}_{2}\\right)= & \\sqrt{(1)^{2}+(1)^{2}} \\times \\sqrt{(2)^{2}+(1)^{2}} \\\\ = & \\sqrt{10} \\end{aligned}$"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 4,
      "typeKey": "ch03-complex:t4",
      "mappedTypeId": 40304,
      "title": "নতি (Argument)",
      "questions": [
        {
          "signature": "fullmd:math:ch03-complex:t4:q1",
          "typeId": 40304,
          "formulaIndex": 0,
          "formulaLabel": "নতি (Argument)",
          "prompt": "$1 - \\frac{i}{i - \\frac{i}{1 + i}}$ এর আর্গুমেন্ট কত?",
          "options": [
            "$\\frac{\\pi}{2}$",
            "$-\\frac{\\pi}{2}$",
            "$\\pi$",
            "$3\\pi$"
          ],
          "correctIndex": 0,
          "sourceTag": "BUP 25-26 (FST)",
          "explanation": {
            "formulaUsed": "নতি (Argument)",
            "whyThisValue": "$\\frac{\\pi}{2}$।",
            "steps": [
              "প্রদত্ত মানসমূহ: $z=1-\\frac{i}{i-\\frac{i}{1+i}}$, আর্গুমেন্ট $=?$ প্রথমে, $\\frac{i}{1+i}=\\frac{i(1-i)}{(1+i)(1-i)}=\\frac{i-i^2}{1-i^2}=\\frac{1+i}{2}$ তাই, $i-\\frac{i}{1+i}=i-\\frac{1+i}{2}=\\frac{-1+i}{2}$। অতএব, $\\frac{i}{i-\\frac{i}{1+i}}=\\frac{i}{\\frac{-1+i}{2}}=\\frac{2i}{-1+i}$। হরকে বাস্তব করতে, $\\frac{2i}{-1+i}\\times\\frac{-1-i}{-1-i}=\\frac{2i(-1-i)}{(-1+i)(-1-i)}=\\frac{2-2i}{2}=1-i$ সুতরাং, $z=1-(1-i)=i$। $i$ ধনাত্মক কাল্পনিক অক্ষে অবস্থিত। তাই, $\\arg(z)=\\frac{\\pi}{2}$। সঠিক উত্তর: (A) $\\frac{\\pi}{2}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t4:q2",
          "typeId": 40304,
          "formulaIndex": 0,
          "formulaLabel": "নতি (Argument)",
          "prompt": "$\\operatorname{Arg}(\\mathrm{z})=\\frac{\\pi}{3}$ হলে $\\operatorname{Arg}\\left(\\mathrm{i}^{2} \\mathrm{z}\\right)=$ কোনটি ?",
          "options": [
            "$\\frac{\\pi}{3}$",
            "$\\frac{5 \\pi}{3}$",
            "$\\frac{\\pi}{6}$",
            "$\\frac{4 \\pi}{3}$"
          ],
          "correctIndex": 3,
          "sourceTag": "FET 23-24",
          "explanation": {
            "formulaUsed": "নতি (Argument)",
            "whyThisValue": "$\\frac{4 \\pi}{3}$।",
            "steps": [
              "$\\begin{aligned} \\operatorname{Arg}\\left(i^{2} z\\right) & =\\operatorname{Arg}\\left(i^{2}\\right)+\\operatorname{Arg}(z) \\\\ & =\\operatorname{Arg}(-1)+\\operatorname{Arg}(z) \\\\ & =\\pi+\\frac{\\pi}{3} \\\\ & =\\frac{4 \\pi}{3}\\end{aligned}$ (শুদ্ধি নোট: এখানে ধনাত্মক আর্গুমেন্ট $[0, 2\\pi)$ সীমায় $\\frac{4\\pi}{3}$ নেওয়া হয়েছে; মুখ্য আর্গুমেন্ট $(-\\pi, \\pi]$ সীমায় $\\operatorname{Arg}(i^2 z) = -\\frac{2\\pi}{3}$।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t4:q3",
          "typeId": 40304,
          "formulaIndex": 0,
          "formulaLabel": "নতি (Argument)",
          "prompt": "$-i$ এর আর্গুমেন্ট কত?",
          "options": [
            "$-\\frac{3\\pi}{2}$",
            "$\\frac{\\pi}{2}$",
            "$-\\frac{\\pi}{2}$",
            "$\\frac{3\\pi}{2}$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "explanation": {
            "formulaUsed": "নতি (Argument)",
            "whyThisValue": "$-\\frac{\\pi}{2}$।",
            "steps": [
              "প্রদত্ত জটিল সংখ্যাটি হলো $-i = 0 - i$, যেখানে বাস্তব অংশ $x = 0$ এবং কাল্পনিক অংশ $y = -1$। যেহেতু সংখ্যাটি $(0, -1)$ বিন্দুকে নির্দেশ করে, যা ঋণাত্মক কাল্পনিক অক্ষের উপর অবস্থিত, তাই $\\tan\\theta = \\frac{-1}{0} = -\\infty$। এর মুখ্য আর্গুমেন্ট হবে $-\\frac{\\pi}{2}$। সুতরাং, সঠিক উত্তর: (গ) $-\\frac{\\pi}{2}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t4:q4",
          "typeId": 40304,
          "formulaIndex": 0,
          "formulaLabel": "নতি (Argument)",
          "prompt": "যদি $\\text{arg(z)} = \\frac{\\pi}{6}$ হয় তবে $\\text{arg}\\left(\\frac{\\text{z}}{\\bar{\\text{z}}}\\right)$ = ?",
          "options": [
            "$\\pi/3$",
            "$0$",
            "$-\\pi/3$",
            "$\\pi/2$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 25-26 (Shift-1)",
          "explanation": {
            "formulaUsed": "নতি (Argument)",
            "whyThisValue": "$\\pi/3$।",
            "steps": [
              "সূত্র: $\\operatorname{arg}\\left(\\frac{z_1}{z_2}\\right)=\\operatorname{arg}(z_1)-\\operatorname{arg}(z_2)$ এবং $\\operatorname{arg}(\\bar z)=-\\operatorname{arg}(z)$ সমাধান: $\\operatorname{arg}\\left(\\frac{z}{\\bar z}\\right) = \\operatorname{arg}(z)-\\operatorname{arg}(\\bar z) = \\frac{\\pi}{6}-\\left(-\\frac{\\pi}{6}\\right) = \\frac{\\pi}{6}+\\frac{\\pi}{6} = \\frac{2\\pi}{6} = \\frac{\\pi}{3}$ অতএব, সঠিক উত্তর: (A) $\\frac{\\pi}{3}$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t4:q5",
          "typeId": 40304,
          "formulaIndex": 0,
          "formulaLabel": "নতি (Argument)",
          "prompt": "$z-2-2\\sqrt{3}i = 0$ হলে $arg(\\sqrt{z}) = ?$",
          "options": [
            "$\\pi/3$",
            "$-\\pi/6$",
            "$\\pi/6$",
            "$-\\pi/3$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 25-26 (Shift-2)",
          "explanation": {
            "formulaUsed": "নতি (Argument)",
            "whyThisValue": "$\\pi/6$।",
            "steps": [
              "$z - 2 - 2\\sqrt{3}i = 0 \\implies z = 2 + 2\\sqrt{3}i$। মডিউলাস $|z| = \\sqrt{2^2 + (2\\sqrt{3})^2} = \\sqrt{4 + 12} = 4$। আর্গুমেন্ট $\\arg(z) = \\theta = \\tan^{-1}\\left(\\frac{2\\sqrt{3}}{2}\\right) = \\tan^{-1}(\\sqrt{3}) = \\frac{\\pi}{3}$। সুতরাং, $z = 4\\left(\\cos\\left(\\frac{\\pi}{3}\\right) + i\\sin\\left(\\frac{\\pi}{3}\\right)\\right)$। $\\sqrt{z} = \\sqrt{4}\\left(\\cos\\left(\\frac{\\frac{\\pi}{3} + 2k\\pi}{2}\\right) + i\\sin\\left(\\frac{\\frac{\\pi}{3} + 2k\\pi}{2}\\right)\\right), \\quad k = 0, 1$ $k = 0$ হলে $\\arg(\\sqrt{z}) = \\frac{\\pi}{6}$ এবং $k = 1$ হলে $\\arg(\\sqrt{z}) = \\frac{7\\pi}{6}$ (বা $-\\frac{5\\pi}{6}$)। বিকল্পের সাথে তুলনা করলে সঠিক উত্তর $\\frac{\\pi}{6}$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t4:q6",
          "typeId": 40304,
          "formulaIndex": 0,
          "formulaLabel": "নতি (Argument)",
          "prompt": "$z \\neq 0$ কাল্পনিক সংখ্যার জন্য $arg(z\\bar{z}) = ?$",
          "options": [
            "$\\pi$",
            "$0$",
            "$-\\pi/2$",
            "$\\pi/2$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 25-26 (Shift-2)",
          "explanation": {
            "formulaUsed": "নতি (Argument)",
            "whyThisValue": "$0$।",
            "steps": [
              "ধরি $z = x + iy$ এবং $\\bar{z} = x - iy$। তাহলে $z\\bar{z} = (x + iy)(x - iy) = x^2 - i^2y^2 = x^2 + y^2$। যেহেতু $z \\neq 0$, তাই $x^2 + y^2 > 0$, অর্থাৎ $z\\bar{z}$ একটি ধনাত্মক বাস্তব সংখ্যা। একটি ধনাত্মক বাস্তব সংখ্যার আর্গুমেন্ট সর্বদা $0$ হয়। অতএব, $arg(z\\bar{z}) = arg(x^2 + y^2) = 0$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t4:q7",
          "typeId": 40304,
          "formulaIndex": 0,
          "formulaLabel": "নতি (Argument)",
          "prompt": "$-1 + \\text{i}$ এর আর্গুমেন্ট কত?",
          "options": [
            "$-\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{3\\pi}{4}$",
            "$\\frac{5\\pi}{4}$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "explanation": {
            "formulaUsed": "নতি (Argument)",
            "whyThisValue": "$\\frac{3\\pi}{4}$।",
            "steps": [
              "প্রদত্ত জটিল সংখ্যা $z=-1+i$, এখানে $x=-1, y=1$। তাই এটি দ্বিতীয় পাদে অবস্থিত। $\\theta=\\pi-\\tan^{-1}\\left|\\frac{y}{x}\\right|=\\pi-\\tan^{-1}\\left|\\frac{1}{-1}\\right|=\\pi-\\tan^{-1}(1)=\\pi-\\frac{\\pi}{4}=\\frac{3\\pi}{4}$ সঠিক উত্তর: (C) $\\frac{3\\pi}{4}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t4:q8",
          "typeId": 40304,
          "formulaIndex": 0,
          "formulaLabel": "নতি (Argument)",
          "prompt": "$-2-2i$ জটিল সংখ্যাটির আর্গুমেন্ট কত?",
          "options": [
            "$\\frac{\\pi}{4}$",
            "$\\frac{2\\pi}{3}$",
            "$\\frac{5\\pi}{4}$",
            "$\\frac{\\pi}{3}$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 24-25 SET-2, NDCM 23",
          "explanation": {
            "formulaUsed": "নতি (Argument)",
            "whyThisValue": "$\\frac{5\\pi}{4}$।",
            "steps": [
              "$\\theta = \\pi + \\tan^{-1} \\left| \\frac{-2}{-2} \\right| = \\pi + \\tan^{-1}1 = \\pi + \\frac{\\pi}{4} = \\frac{5\\pi}{4}$ (শুদ্ধি নোট: এখানে ধনাত্মক আর্গুমেন্ট $[0, 2\\pi)$ সীমায় $\\frac{5\\pi}{4}$ নেওয়া হয়েছে; মুখ্য আর্গুমেন্ট $(-\\pi, \\pi]$ সীমায় $-\\frac{3\\pi}{4}$। (Type 4 Q8-এর অনুরূপ প্রশ্ন।))"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t4:q9",
          "typeId": 40304,
          "formulaIndex": 0,
          "formulaLabel": "নতি (Argument)",
          "prompt": "$\\frac{5-i}{2-3i}$ জটিল সংখ্যাটির আর্গুমেন্ট কত হবে?",
          "options": [
            "$\\pi$",
            "$\\frac{\\pi}{2}$",
            "$\\frac{2\\pi}{3}$",
            "$\\frac{\\pi}{4}$"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 23-24",
          "explanation": {
            "formulaUsed": "নতি (Argument)",
            "whyThisValue": "$\\frac{\\pi}{4}$।",
            "steps": [
              "হর ও লবকে $(2+3i)$ দ্বারা গুণ করে: $Z = \\frac{5-i}{2-3i} \\times \\frac{2+3i}{2+3i} = \\frac{10+15i-2i-3i^2}{2^2-(3i)^2} = \\frac{10+13i+3}{4+9} = \\frac{13+13i}{13} = 1+i$ যেহেতু $x = 1 > 0, y = 1 > 0$ (প্রথম চতুর্ভাগ): $\\theta = \\tan^{-1}\\left(\\frac{1}{1}\\right) = \\tan^{-1}(1) = \\frac{\\pi}{4} \\text{ (45°)}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t4:q10",
          "typeId": 40304,
          "formulaIndex": 0,
          "formulaLabel": "নতি (Argument)",
          "prompt": "$\\frac{1}{1+i}$ জটিল সংখ্যাটির আর্গুমেন্ট হবে-",
          "options": [
            "$\\frac{\\pi}{4}$",
            "$\\pi$",
            "$-\\frac{\\pi}{4}$",
            "$\\frac{3 \\pi}{4}$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 24-25",
          "explanation": {
            "formulaUsed": "নতি (Argument)",
            "whyThisValue": "$-\\frac{\\pi}{4}$।",
            "steps": [
              "$\\frac{1}{1+i} = \\frac{1-i}{1+1} = \\frac{1}{2} - \\frac{i}{2}$ $\\therefore \\theta = \\tan^{-1}\\left(\\frac{-\\frac{1}{2}}{\\frac{1}{2}}\\right) = -\\frac{\\pi}{4}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t4:q11",
          "typeId": 40304,
          "formulaIndex": 0,
          "formulaLabel": "নতি (Argument)",
          "prompt": "$1-\\frac{1}{1-\\frac{1}{1+i}}$ এর মডুলাস ও আর্গুমেন্ট কোনটি ?",
          "options": [
            "1,0",
            "$1, \\frac{\\pi}{2}$",
            "$1, \\pi$",
            "$1, \\frac{3 \\pi}{2}$"
          ],
          "correctIndex": 1,
          "sourceTag": "KhU A 17-18",
          "explanation": {
            "formulaUsed": "নতি (Argument)",
            "whyThisValue": "$1, \\frac{\\pi}{2}$।",
            "steps": [
              "$1-\\frac{1}{1-\\frac{1}{1+i}}=1-\\frac{1+i}{1+i-1}=1-\\frac{1+i}{i}=\\frac{i-1-i}{i}=\\frac{-1}{i}=\\frac{i^2}{i}=i=0+1\\cdot i$ সুতরাং এর মডুলাস $=\\sqrt{0^2+1^2}=\\sqrt{1}=1$ এবং আর্গুমেন্ট $=\\tan^{-1}\\left(\\frac{1}{0}\\right)=\\tan^{-1}(\\infty)=\\frac{\\pi}{2}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t4:q12",
          "typeId": 40304,
          "formulaIndex": 0,
          "formulaLabel": "নতি (Argument)",
          "prompt": "$\\operatorname{Arg}(z)=\\frac{\\pi}{3}$ হলে $\\operatorname{Arg}(i z)=$ কোনটি?",
          "options": [
            "$\\frac{\\pi}{3}$",
            "$\\frac{5 \\pi}{6}$",
            "$\\frac{\\pi}{6}$",
            "None"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "explanation": {
            "formulaUsed": "নতি (Argument)",
            "whyThisValue": "$\\frac{5 \\pi}{6}$।",
            "steps": [
              "$\\begin{array}{l} \\operatorname{Arg}(z)=\\frac{\\pi}{3} \\Rightarrow \\operatorname{Arg}(x+i y)=\\frac{\\pi}{3} \\Rightarrow \\frac{\\pi}{3}=\\tan ^{-1} \\frac{y}{x} \\\\ \\Rightarrow \\frac{y}{x}=\\tan \\frac{\\pi}{3}=\\sqrt{3} \\Rightarrow y=\\sqrt{3} x \\\\ \\operatorname{Arg}(i z)=\\operatorname{Arg}(i(x+i y))=\\operatorname{Arg}(i x-y) \\\\ \\theta=\\pi-\\tan ^{-1} \\frac{x}{y}=\\pi-\\tan ^{-1} \\frac{1}{\\sqrt{3}}=\\pi-\\frac{\\pi}{6}=\\frac{5 \\pi}{6}\\end{array}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t4:q13",
          "typeId": 40304,
          "formulaIndex": 0,
          "formulaLabel": "নতি (Argument)",
          "prompt": "$-1-\\sqrt{3}i$ জটিল সংখ্যাটির আর্গুমেন্ট কত?",
          "options": [
            "$\\frac{5\\pi}{12}$",
            "$\\frac{\\pi}{3}$",
            "$\\frac{\\pi}{6}$",
            "$\\frac{4\\pi}{3}$"
          ],
          "correctIndex": 3,
          "sourceTag": "JUST A 15-16",
          "explanation": {
            "formulaUsed": "নতি (Argument)",
            "whyThisValue": "$\\frac{4\\pi}{3}$।",
            "steps": [
              "দেওয়া আছে $z = -1 - \\sqrt{3}i$। এখানে $x = -1, y = -\\sqrt{3}$, তাই বিন্দুটি তৃতীয় চতুর্ভুজে অবস্থিত। $\\tan\\theta = \\frac{y}{x} = \\frac{-\\sqrt{3}}{-1} = \\sqrt{3} \\implies \\theta_r = \\frac{\\pi}{3}$ তৃতীয় চতুর্ভুজে আর্গুমেন্ট: $\\theta = \\pi + \\frac{\\pi}{3} = \\frac{4\\pi}{3}$ (অথবা principal argument: $-\\frac{2\\pi}{3}$)। (শুদ্ধি নোট: এখানে ধনাত্মক আর্গুমেন্ট $[0, 2\\pi)$ সীমায় $\\frac{4\\pi}{3}$ নেওয়া হয়েছে; মুখ্য আর্গুমেন্ট $(-\\pi, \\pi]$ সীমায় $-\\frac{2\\pi}{3}$।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t4:q14",
          "typeId": 40304,
          "formulaIndex": 0,
          "formulaLabel": "নতি (Argument)",
          "prompt": "(1 + ai)2 জটিল রাশিটির আর্গুমেন্ট $\\frac{\\pi}{4}$ হলে, a এর মান কত ?",
          "options": [
            "$1 \\pm \\sqrt{2}$",
            "$- 1 \\pm \\sqrt{2}$",
            "$2 \\pm \\sqrt{2}$",
            "$- 2 \\pm \\sqrt{2}$"
          ],
          "correctIndex": 1,
          "sourceTag": "BUP FST 18 19, অসীম স্যার",
          "explanation": {
            "formulaUsed": "নতি (Argument)",
            "whyThisValue": "$- 1 \\pm \\sqrt{2}$।",
            "steps": [
              "$(1+a i)^{2}=1+2 a i+a^{2} i^{2}=1+2 a i-a^{2}=1-a^{2}+2 a i$ প্রশ্নমতে, $\\tan ^{-1}\\left(\\frac{2 \\mathrm{a}}{1-\\mathrm{a}^{2}}\\right)=\\frac{\\pi}{4} \\implies \\frac{2 \\mathrm{a}}{1-\\mathrm{a}^{2}}=\\tan \\frac{\\pi}{4}=1 \\implies 2\\mathrm{a}=1-\\mathrm{a}^{2} \\implies \\mathrm{a}^{2}+2 \\mathrm{a}-1=0$ $\\therefore a=\\frac{-2 \\pm \\sqrt{4+4}}{2}=\\frac{-2 \\pm 2 \\sqrt{2}}{2}=-1 \\pm \\sqrt{2}$ (শুদ্ধি নোট: SymPy যাচাই: $a^2+2a-1=0 \\Rightarrow a = -1 \\pm \\sqrt{2}$। কিন্তু $a = -1 + \\sqrt{2}$ হলে $(1+ai)^2 \\approx 0.8284 + 0.8284i$ (১ম চতুর্ভাগ, আর্গুমেন্ট $\\frac{\\pi}{4}$); অপরপক্ষে $a = -1 - \\sqrt{2}$ হলে $(1+ai)^2 \\approx -4.8284 - 4.8284i$ (৩য় চতুর্ভাগ, আর্গুমেন্ট $-\\frac{3\\pi}{4}$ বা $\\frac{5\\pi}{4}$)। সুতরাং কঠোরভাবে কেবল $a = -1 + \\sqrt{2}$ গ্রহণযোগ্য।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t4:q15",
          "typeId": 40304,
          "formulaIndex": 0,
          "formulaLabel": "নতি (Argument)",
          "prompt": "$-1 + i$ এর আর্গুমেন্ট কোনটি?",
          "options": [
            "$\\frac{\\pi}{8}$",
            "$\\frac{3\\pi}{4}$",
            "$4\\pi$",
            "$-\\frac{\\pi}{2}$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 23-24 SET-I",
          "explanation": {
            "formulaUsed": "নতি (Argument)",
            "whyThisValue": "$\\frac{3\\pi}{4}$।",
            "steps": [
              "$\\theta = \\pi - \\tan^{-1} 1 = \\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t4:q16",
          "typeId": 40304,
          "formulaIndex": 0,
          "formulaLabel": "নতি (Argument)",
          "prompt": "$1 + i\\sqrt{3}$ এর আর্গুমেন্ট কোনটি?",
          "options": [
            "$45^\\circ$",
            "60°",
            "$30^\\circ$",
            "$90^\\circ$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 23-24 SET-N",
          "explanation": {
            "formulaUsed": "নতি (Argument)",
            "whyThisValue": "60°।",
            "steps": [
              "$\\theta = \\tan^{-1} (\\sqrt{3}) = 60^\\circ$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t4:q17",
          "typeId": 40304,
          "formulaIndex": 0,
          "formulaLabel": "নতি (Argument)",
          "prompt": "1+i এর আর্গুমেন্ট কোনটি?",
          "options": [
            "$\\frac{\\pi}{8}$",
            "$\\frac{\\pi}{4}$",
            "$4\\pi$",
            "$\\frac{\\pi}{2}$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 23-24 SET-M",
          "explanation": {
            "formulaUsed": "নতি (Argument)",
            "whyThisValue": "$\\frac{\\pi}{4}$।",
            "steps": [
              "প্রদত্ত জটিল সংখ্যাটি হলো $1+i$, যেখানে $x=1$ এবং $y=1$ (প্রথম পাদে অবস্থিত)। $\\theta = \\tan^{-1} \\left( \\frac{1}{1} \\right) = \\tan^{-1}(1) = \\frac{\\pi}{4}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t4:q18",
          "typeId": 40304,
          "formulaIndex": 0,
          "formulaLabel": "নতি (Argument)",
          "prompt": "a + ia এর আর্গুমেন্ট কোনটি?",
          "options": [
            "$\\frac{\\pi}{2}$",
            "$\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{8}$",
            "$\\frac{\\pi}{8}$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 23-24 SET-L",
          "explanation": {
            "formulaUsed": "নতি (Argument)",
            "whyThisValue": "$\\frac{\\pi}{4}$।",
            "steps": [
              "$\\theta = \\tan^{-1} 1 = \\frac{\\pi}{4}$ (শুদ্ধি নোট: $a+ia$ এর আর্গুমেন্ট $\\frac{\\pi}{4}$ কেবল $a > 0$ হলেই সত্য ($a < 0$ হলে $-\\frac{3\\pi}{4}$ বা $\\frac{5\\pi}{4}$, আর $a = 0$ হলে অসংজ্ঞায়িত)। এছাড়া অপশন গ ও ঘ উভয়ই $\\frac{\\pi}{8}$ (ডুপ্লিকেট অপশন)।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t4:q19",
          "typeId": 40304,
          "formulaIndex": 0,
          "formulaLabel": "নতি (Argument)",
          "prompt": "$1 - i$ এর আর্গুমেন্ট কোনটি?",
          "options": [
            "$\\frac{3\\pi}{4}$",
            "$-\\frac{\\pi}{4}$",
            "$\\frac{\\pi}{4}$",
            "$4\\pi$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 23-24 SET-Q",
          "explanation": {
            "formulaUsed": "নতি (Argument)",
            "whyThisValue": "$-\\frac{\\pi}{4}$।",
            "steps": [
              "$\\theta = - \\tan^{-1}1 = -\\frac{\\pi}{4}$"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 5,
      "typeKey": "ch03-complex:t5",
      "mappedTypeId": 40305,
      "title": "জটিল সংখ্যার ধর্মাবলি",
      "questions": [
        {
          "signature": "fullmd:math:ch03-complex:t5:q1",
          "typeId": 40305,
          "formulaIndex": 0,
          "formulaLabel": "জটিল সংখ্যার ধর্মাবলি",
          "prompt": "যদি $a=\\frac{1+i}{\\sqrt{2}}$ হয়, তবে $a^{6}$ এর মান হবে-",
          "options": [
            "$-6i$",
            "$-3i$",
            "$-2i$",
            "$-i$"
          ],
          "correctIndex": 3,
          "sourceTag": "KhU A 24-25",
          "explanation": {
            "formulaUsed": "জটিল সংখ্যার ধর্মাবলি",
            "whyThisValue": "$-i$।",
            "steps": [
              "দেয়া আছে $a = \\frac{1+i}{\\sqrt{2}}$। $(1 + i)^2 = 1 + 2i + i^2 = 1 + 2i - 1 = 2i$। তাই, $a^2 = \\left(\\frac{1+i}{\\sqrt{2}}\\right)^2 = \\frac{(1+i)^2}{(\\sqrt{2})^2} = \\frac{2i}{2} = i$। এখন $a^6 = (a^2)^3 = i^3$। আর, $i^3 = i^2 \\cdot i = (-1) \\cdot i = -i$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t5:q2",
          "typeId": 40305,
          "formulaIndex": 0,
          "formulaLabel": "জটিল সংখ্যার ধর্মাবলি",
          "prompt": "দুইটি অনুবন্ধী জটিল সংখ্যার গুণফল কেমন সংখ্যা হবে?",
          "options": [
            "বাস্তব",
            "জটিল",
            "ঋণাত্মক",
            "শূন্য"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 24-25 [Set : 6]",
          "explanation": {
            "formulaUsed": "জটিল সংখ্যার ধর্মাবলি",
            "whyThisValue": "বাস্তব।",
            "steps": [
              "$(a + ib)(a - ib) = a^2 - i^2b^2 = a^2 + b^2$ যা বাস্তব"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t5:q3",
          "typeId": 40305,
          "formulaIndex": 0,
          "formulaLabel": "জটিল সংখ্যার ধর্মাবলি",
          "prompt": "$\\sqrt{\\mathrm{p}+4 \\mathrm{i}}=\\mathrm{q}+\\mathrm{i}$ হलে $\\mathrm{p}-\\mathrm{q}$ এর মান কত?",
          "options": [
            "0",
            "1",
            "3",
            "5"
          ],
          "correctIndex": 1,
          "sourceTag": "GST A 20-21",
          "explanation": {
            "formulaUsed": "জটিল সংখ্যার ধর্মাবলি",
            "whyThisValue": "1।",
            "steps": [
              "$\\sqrt{\\mathrm{p}+4 \\mathrm{i}}=\\mathrm{q}+\\mathrm{i} \\Rightarrow \\mathrm{p}+4 \\mathrm{i}=(\\mathrm{q}+\\mathrm{i})^{2}=\\mathrm{q}^{2}+\\mathrm{i}^{2}+2 \\mathrm{qi} \\Rightarrow \\mathrm{p}+4 \\mathrm{i}=\\mathrm{q}^{2}-1+2 \\mathrm{qi}$। এখন,$2 \\mathrm{q}=4 \\Rightarrow \\mathrm{q}=2 ; \\mathrm{p}=\\mathrm{q}^{2}-1=2^{2}-1=3 \\therefore \\mathrm{p}-\\mathrm{q}=3-2=1$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t5:q4",
          "typeId": 40305,
          "formulaIndex": 0,
          "formulaLabel": "জটিল সংখ্যার ধর্মাবলি",
          "prompt": "$Z_1 = 4 + 3i$ এবং $Z_2 = 4 - 3i$ হলে, $Z_1Z_2$ এর মডুলাস কত?",
          "options": [
            "5",
            "6",
            "10",
            "25"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 23-24 SET-I",
          "explanation": {
            "formulaUsed": "জটিল সংখ্যার ধর্মাবলি",
            "whyThisValue": "25।",
            "steps": [
              "$Z_1 = 4 + 3i$, $Z_2 = 4 - 3i$। $Z_1Z_2 = (4 + 3i)(4 - 3i) = 4^2 - (3i)^2 = 16 - 9i^2$। $i^2 = -1 \\implies 16 + 9 = 25$। $Z_1Z_2 = 25$। এটি একটি বাস্তব সংখ্যা, মডুলাস = $|25| = 25$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t5:q5",
          "typeId": 40305,
          "formulaIndex": 0,
          "formulaLabel": "জটিল সংখ্যার ধর্মাবলি",
          "prompt": "$\\mathrm{x}=\\frac{1}{2}(-1+\\mathrm{i} \\sqrt{3})$ একটি এককের ঘনমূল হলে, $\\mathrm{x}^{3}+\\mathrm{x}^{-3}$ এর মান কত?",
          "options": [
            "3",
            "4",
            "2",
            "5"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 23-24 SET-P",
          "explanation": {
            "formulaUsed": "জটিল সংখ্যার ধর্মাবলি",
            "whyThisValue": "2।",
            "steps": [
              "$\\mathrm{x}=\\frac{1}{2}(-1+\\mathrm{i} \\sqrt{3})=\\omega$, $\\therefore \\mathrm{x}^{3}+\\mathrm{x}^{-3}=\\omega^{3}+\\frac{1}{\\omega^{3}}=1+1=2$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t5:q6",
          "typeId": 40305,
          "formulaIndex": 0,
          "formulaLabel": "জটিল সংখ্যার ধর্মাবলি",
          "prompt": "$x=\\frac{1}{2}(-1+i\\sqrt{3})$ একটি এককের ঘনমূল হলে, $x^6+x^{-6}$ এর মান কত?",
          "options": [
            "3",
            "4",
            "2",
            "5"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 23-24 SET-Q",
          "explanation": {
            "formulaUsed": "জটিল সংখ্যার ধর্মাবলি",
            "whyThisValue": "2।",
            "steps": [
              "$x=\\frac{1}{2}(-1+i\\sqrt{3})=\\omega$, $x^6+x^{-6}=\\omega^6+\\frac{1}{\\omega^6}=(\\omega^3)^2+\\frac{1}{(\\omega^3)^2}=1+1=2$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t5:q7",
          "typeId": 40305,
          "formulaIndex": 0,
          "formulaLabel": "জটিল সংখ্যার ধর্মাবলি",
          "prompt": "x=3+2i এবং y =3-2i হলে, x²+xy +y2 এর মান কোনটি?",
          "options": [
            "0",
            "23",
            "26",
            "29"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 22-23 SET-P",
          "explanation": {
            "formulaUsed": "জটিল সংখ্যার ধর্মাবলি",
            "whyThisValue": "23।",
            "steps": []
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t5:q8",
          "typeId": 40305,
          "formulaIndex": 0,
          "formulaLabel": "জটিল সংখ্যার ধর্মাবলি",
          "prompt": "z=8+2i হলে z+z̄ এর মান কত?",
          "options": [
            "8",
            "12",
            "16",
            "20"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 19-20 SET-C",
          "explanation": {
            "formulaUsed": "জটিল সংখ্যার ধর্মাবলি",
            "whyThisValue": "16।",
            "steps": [
              "$z=8+2 i \\therefore \\bar{z}=8-2 i \\ \\therefore z+\\bar{z}=8+2 i+8-2 i =16$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t5:q9",
          "typeId": 40305,
          "formulaIndex": 0,
          "formulaLabel": "জটিল সংখ্যার ধর্মাবলি",
          "prompt": "দুইটি অনুবন্ধী জটিল সংখ্যার গুণফল সবসময় একটি -",
          "options": [
            "জটিল সংখ্যা",
            "বাস্তব সংখ্যা",
            "ঋনাতক সংখ্যা",
            "ধনাত্নক সংখ্যা"
          ],
          "correctIndex": 1,
          "sourceTag": "JUST A 15-16",
          "explanation": {
            "formulaUsed": "জটিল সংখ্যার ধর্মাবলি",
            "whyThisValue": "বাস্তব সংখ্যা।",
            "steps": [
              "\\begin{aligned} z=x+i y ; \\bar{z} & =x-i y \\ (x+i y)(x-i y) & =x^{2}-(i y)^{2} \\ & =x^{2}+y^{2}, \\text { যা বাস্তব সংখ্যা। }\\end{aligned} (শুদ্ধি নোট: দুটি অনুবন্ধী জটিল সংখ্যার গুণফল $x^2+y^2$ যা বাস্তব ও অঋণাত্মক; তাই $z \\neq 0$ হলে অপশন ঘ (ধনাত্মক সংখ্যা)-ও সত্য, তবে সাধারণভাবে অপশন খ (বাস্তব সংখ্যা) অধিকতর নির্ভুল।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t5:q10",
          "typeId": 40305,
          "formulaIndex": 0,
          "formulaLabel": "জটিল সংখ্যার ধর্মাবলি",
          "prompt": "$\\sqrt[3]{a+i b}=x+i y$ হলে, নিচের কোনটি সঠিক?",
          "options": [
            "$4 \\left ( x^{2} + y^{2} \\right ) = \\frac{a}{x} + \\frac{b}{y}$",
            "$4 \\left ( x^{2} - y^{2} \\right ) = \\frac{a}{x} + \\frac{b}{y}$",
            "$4 \\left ( x^{2} - y^{2} \\right ) = \\frac{a}{x} - \\frac{b}{y}$",
            "$4 \\left ( x^{2} + y^{2} \\right ) = \\frac{a}{x^{2}} + \\frac{b}{y^{2}}$"
          ],
          "correctIndex": 1,
          "sourceTag": "RUET 06-07, BUTEX 5-6, RU H 14-15",
          "explanation": {
            "formulaUsed": "জটিল সংখ্যার ধর্মাবলি",
            "whyThisValue": "$4 \\left ( x^{2} - y^{2} \\right ) = \\frac{a}{x} + \\frac{b}{y}$।",
            "steps": [
              "given, $\\sqrt[3]{a+i b}=x+i y \\Rightarrow(\\sqrt[3]{a+i b})^{3}=(x+i y)^{3}$ $\\begin{array}{l}\\Rightarrow a+i b=x^{3}+3 x^{2} .(i y)+3 x .(i y)^{2}+(i y)^{3}=x^{3}+3 i x^{2} y-3 x y^{2}-i y^{3} \\\\ \\Rightarrow a+i b=x^{3}-3 x y^{2}+i\\left(3 x^{2} y-y^{3}\\right)\\end{array}$ বাস্তব ও কাল্পনিক অংশ সমীকৃত করে পাই, $a=x^{3}-3 x y^{2} \\Rightarrow \\frac{a}{x}=x^{2}-3 y^{2}$ এবং $b=3 x^{2} y-y^{3} \\Rightarrow \\frac{b}{y}=3 x^{2}-y^{2}$ এখন, $\\frac{a}{x}+\\frac{b}{y}=x^{2}-3 y^{2}+3 x^{2}-y^{2}=4\\left(x^{2}-y^{2}\\right)$ $\\therefore 4\\left(x^{2}-y^{2}\\right)=\\frac{a}{x}+\\frac{b}{y}$ (Showed)"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 6,
      "typeKey": "ch03-complex:t6",
      "mappedTypeId": 40306,
      "title": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
      "questions": [
        {
          "signature": "fullmd:math:ch03-complex:t6:q1",
          "typeId": 40306,
          "formulaIndex": 0,
          "formulaLabel": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
          "prompt": "যদি z2 = 5 + 12i হয়, তবে z এর মান-",
          "options": [
            "$\\pm(3+2 i)$",
            "$\\pm 4 i$",
            "$7 i$",
            "$\\pm(1-2 i)$"
          ],
          "correctIndex": 0,
          "sourceTag": "GST A 24-25",
          "explanation": {
            "formulaUsed": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
            "whyThisValue": "$\\pm(3+2 i)$।",
            "steps": [
              "$r = \\sqrt{(5)^2 + (12)^2} = 13$। $x^2 = \\frac{r+a}{2} = \\frac{13+5}{2} = 9 \\therefore x = 3$। $y^2 = \\frac{r-a}{2} = \\frac{13-5}{2} = 4 \\therefore y = 2 \\therefore z = (3 + 2i)$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t6:q2",
          "typeId": 40306,
          "formulaIndex": 0,
          "formulaLabel": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
          "prompt": "-2i জটিল সংখ্যাটির বর্গমূল কত?",
          "options": [
            "$\\pm(1-i)$",
            "$\\pm(2-i)$",
            "$\\pm(1+i)$",
            "$\\pm(2+i)$"
          ],
          "correctIndex": 0,
          "sourceTag": "KhU A 19-20",
          "explanation": {
            "formulaUsed": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
            "whyThisValue": "$\\pm(1-i)$।",
            "steps": [
              "$-2 i=1-2 i+i^{2}=(1-i)^{2}$। $\\therefore-2 i \\text{ এর বর্গমূল }= \\pm(1-i)$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t6:q3",
          "typeId": 40306,
          "formulaIndex": 0,
          "formulaLabel": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
          "prompt": "-2i এর বর্গমূল-",
          "options": [
            "±(2-i)",
            "±(1-2i)",
            "±(1+i)",
            "±(1-i)"
          ],
          "correctIndex": 3,
          "sourceTag": "JnU A 17-18",
          "explanation": {
            "formulaUsed": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
            "whyThisValue": "±(1-i)।",
            "steps": [
              "$-2i = 1 + i^2 - 2i = (1 - i)^2$। ∴ $(-2i)^{\\frac{1}{2}} = \\pm(1 - i)$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t6:q4",
          "typeId": 40306,
          "formulaIndex": 0,
          "formulaLabel": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
          "prompt": "$8 + 4\\sqrt{5}i$ এর বর্গমূল কোনটি?",
          "options": [
            "$\\pm (3-2i)$",
            "$\\pm (\\sqrt{10} - \\sqrt{2}i)$",
            "$\\pm (\\sqrt{10} + \\sqrt{2}i)$",
            "$\\pm ({3} - 2i)$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 24-25 [Set : 4]",
          "explanation": {
            "formulaUsed": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
            "whyThisValue": "$\\pm (\\sqrt{10} + \\sqrt{2}i)$।",
            "steps": [
              "$\\sqrt{8 + 4\\sqrt{5}i} = \\sqrt{10 + 4\\sqrt{5}i + 2i^2} = \\sqrt{(\\sqrt{10})^2 + 2 \\cdot \\sqrt{10} \\cdot \\sqrt{2}i + (\\sqrt{2}i)^2} = \\sqrt{(\\sqrt{10} + \\sqrt{2}i)^2} = \\pm (\\sqrt{10} + \\sqrt{2}i)$ (শুদ্ধি নোট: মূল Chorcha-তে একই ট্যাগ দুবার ছিল (JU A 24-25 [Set : 4], JU A 24-25 [SET:4]), যা ডিডুপ্লিকেট করা হয়েছে। এছাড়া অপশন ক ও ঘ কার্যত অভিন্ন ($\\pm(3-2i)$)।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t6:q5",
          "typeId": 40306,
          "formulaIndex": 0,
          "formulaLabel": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
          "prompt": "The value of $\\sqrt[4]{- 81}$ is -",
          "options": [
            "$\\pm \\frac{3}{\\sqrt{2}} \\left ( 1 \\pm i \\right )$",
            "$\\pm \\frac{3}{\\sqrt{2}} \\left ( 1 \\pm 2 i \\right )$",
            "$\\pm \\frac{3}{\\sqrt{2}} \\left ( 2 \\pm i \\right )$",
            "$\\pm \\frac{3}{\\sqrt{2}} \\left ( 1 \\pm 4i \\right )$"
          ],
          "correctIndex": 0,
          "sourceTag": "SCC 25, ACC 23, BUET 8-9, IUT 10-11, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
            "whyThisValue": "$\\pm \\frac{3}{\\sqrt{2}} \\left ( 1 \\pm i \\right )$।",
            "steps": [
              "$\\begin{aligned} & x=\\sqrt[4]{-81} \\\\ \\Rightarrow & x^{4}=-81 \\\\ \\Rightarrow & x^{4}=81 i^{2} \\\\ \\Rightarrow & x^{4}-81 i^{2}=0 \\\\ \\Rightarrow & \\left(x^{2}\\right)^{2}-(9 i)^{2}=0 \\\\ \\Rightarrow & \\left(x^{2}+9 i\\right)\\left(x^{2}-9 i\\right)=0\\end{aligned}$ $\\begin{aligned} & x^{2} - 9 i=0 \\\\ \\Rightarrow & x^{2}=9 i \\\\ \\Rightarrow & x= \\pm \\sqrt{9 i} \\\\ \\Rightarrow & x= \\pm \\sqrt{\\frac{9}{2} \\cdot 2 i} \\\\ \\Rightarrow & x= \\pm \\sqrt{9 / 2}(1+i)\\end{aligned}$ $\\begin{aligned} & x^{2}+9 i=0 \\\\ \\Rightarrow & x= \\pm \\sqrt{9 / 2}(1-i) \\\\ \\Rightarrow & x= \\pm \\frac{3}{\\sqrt{2}}(1-i)\\end{aligned}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t6:q6",
          "typeId": 40306,
          "formulaIndex": 0,
          "formulaLabel": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
          "prompt": "$\\frac{1}{3} i$ এর বর্গমূল কোনটি?",
          "options": [
            "$\\pm \\frac{1}{\\sqrt{3}} \\left ( 1 + i \\right )$",
            "$\\pm \\frac{1}{\\sqrt{3}} \\left ( 1 - i \\right )$",
            "$\\pm \\frac{1}{\\sqrt{6}} \\left ( 1 + i \\right )$",
            "$\\pm \\frac{1}{\\sqrt{6}} \\left ( 1 - i \\right )$"
          ],
          "correctIndex": 2,
          "sourceTag": "CB 19",
          "explanation": {
            "formulaUsed": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
            "whyThisValue": "$\\pm \\frac{1}{\\sqrt{6}} \\left ( 1 + i \\right )$।",
            "steps": [
              "প্রদত্ত: $z=\\frac{1}{3} i$। বর্গমূল নির্ণয়: $\\sqrt{z}= \\pm\\left(\\sqrt{\\frac{|z|+\\operatorname{Re}(z)}{2}}+i \\cdot \\operatorname{sgn}(\\operatorname{Im}(z)) \\sqrt{\\frac{|z|-\\operatorname{Re}(z)}{2}}\\right)$। মান বসিয়ে: $\\begin{array}{c} |z|=\\frac{1}{3}, \\operatorname{Re}(z)=0, \\operatorname{Im}(z)=\\frac{1}{3} \\\\ \\sqrt{\\frac{1}{3}} i= \\pm\\left(\\sqrt{\\frac{1 / 3}{2}}+i \\sqrt{\\frac{1 / 3}{2}}\\right)= \\pm \\frac{1}{\\sqrt{6}}(1+i) \\end{array}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t6:q7",
          "typeId": 40306,
          "formulaIndex": 0,
          "formulaLabel": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
          "prompt": "$\\sqrt[4]{-81}$ এর মান কত?",
          "options": [
            "$\\pm \\frac{3}{\\sqrt{2}} (1 \\pm i)$",
            "$\\pm \\frac{3}{\\sqrt{2}} (1 \\pm 2i)$",
            "$\\pm \\frac{3}{\\sqrt{2}} (2 + i)$",
            "$\\pm \\frac{\\sqrt{3}}{2} (1 \\pm i)$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 24-25 SET-7",
          "explanation": {
            "formulaUsed": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
            "whyThisValue": "$\\pm \\frac{3}{\\sqrt{2}} (1 \\pm i)$।",
            "steps": [
              "$\\sqrt[4]{-81} = \\sqrt[4]{-9^2} = \\pm \\sqrt{\\frac{9}{2}}(1 \\pm i) = \\pm \\frac{3}{\\sqrt{2}} (1 \\pm i)$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t6:q8",
          "typeId": 40306,
          "formulaIndex": 0,
          "formulaLabel": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
          "prompt": "$\\sqrt[3]{a+i b}=x+i y$ হলে, $\\frac{b}{y}-\\frac{a}{x}=$ কত?",
          "options": [
            "$2\\left(\\mathrm{x}^{2}-\\mathrm{y}^{2}\\right)$",
            "$2\\left(y^{2}-x^{2}\\right)$",
            "$-2\\left(x^{2}+y^{2}\\right)$",
            "$2\\left(x^{2}+y^{2}\\right)$"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "explanation": {
            "formulaUsed": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
            "whyThisValue": "$2\\left(x^{2}+y^{2}\\right)$।",
            "steps": [
              "$\\sqrt[3]{a+ib} = x+iy \\Rightarrow a+ib = x^3 + 3x^2 \\cdot iy + 3x \\cdot i^2 y^2 + i^3 y^3 \\Rightarrow a+ib = (x^3 - 3xy^2) + i (3x^2y - y^3)$। $\\therefore a = x^3 - 3xy^2, b = 3x^2y - y^3$। $\\therefore \\frac{b}{y} - \\frac{a}{x} = \\frac{3x^2y - y^3}{y} - \\frac{x^3 - 3xy^2}{x} = 3x^2 - y^2 - x^2 + 3y^2 = 2x^2 + 2y^2 = 2(x^2 + y^2)$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t6:q9",
          "typeId": 40306,
          "formulaIndex": 0,
          "formulaLabel": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
          "prompt": "∛-8 এর মান কত?",
          "options": [
            "-2",
            "2i",
            "-2,-2w, -2w²",
            "-2, 1 ± i√2"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 12-13",
          "explanation": {
            "formulaUsed": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
            "whyThisValue": "-2,-2w, -2w²।",
            "steps": [
              "\\begin{array}{l}\\sqrt[3]{-8}=x \\ বা, x^{3}=-8 \\ বা,\\left(-\\frac{x}{2}\\right)^{3}=1 \\ \\therefore-\\frac{x}{2}=1, \\omega, \\omega^{2} \\ \\therefore x=-2,-2 \\omega,-2 \\omega^{2}\\end{array}"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t6:q10",
          "typeId": 40306,
          "formulaIndex": 0,
          "formulaLabel": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
          "prompt": "কোনটি x3=8 এর সমাধান নয়?",
          "options": [
            "2",
            "-1+i√3",
            "-1-i√3",
            "√2(1+i)"
          ],
          "correctIndex": 3,
          "sourceTag": "RU H 16-17, SUST A 11-12, SUST A 07-08, SUST A 09-10",
          "explanation": {
            "formulaUsed": "বর্গমূল , ঘনমূল,চতর্মূল এবং ষষ্ঠমূল বিষয়ক",
            "whyThisValue": "√2(1+i)।",
            "steps": [
              "$x^{3}=8 \\Rightarrow x^{3}-8=0 \\Rightarrow x^{3}-2^{3}=0$ $\\Rightarrow (x-2)(x^2+2x+4)=0 \\Rightarrow x=2$ অথবা $x^2+2x+4=0$। $\\therefore x=\\frac{-2\\pm\\sqrt{4-16}}{2\\cdot 1}=\\frac{-2\\pm\\sqrt{-12}}{2}=\\frac{-2\\pm\\sqrt{12i^2}}{2}=\\frac{-2\\pm 2i\\sqrt{3}}{2}=-1\\pm i\\sqrt{3}$ অর্থাৎ $-1+i\\sqrt{3}$ এবং $-1-i\\sqrt{3}$। $\\therefore x=2,-1+i\\sqrt{3},-1-i\\sqrt{3}$"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 7,
      "typeKey": "ch03-complex:t7",
      "mappedTypeId": 40307,
      "title": "i বিষয়ক",
      "questions": [
        {
          "signature": "fullmd:math:ch03-complex:t7:q1",
          "typeId": 40307,
          "formulaIndex": 0,
          "formulaLabel": "i বিষয়ক",
          "prompt": "$\\frac{(1+2 i)(3+4 i)}{2+3 i}$ এর সরলরুপ কোনটি?",
          "options": [
            "$\\mathrm{i} 3+4 \\mathrm{i}$",
            "$\\frac{20}{13}-\\frac{35}{13} \\mathrm{i}$",
            "$\\frac{20}{13}+\\frac{35}{13} \\mathrm{i}$",
            "কোনোটিই নয়"
          ],
          "correctIndex": 2,
          "explanation": {
            "formulaUsed": "i বিষয়ক",
            "whyThisValue": "$\\frac{20}{13}+\\frac{35}{13} \\mathrm{i}$।",
            "steps": [
              "$\\frac{(1+2i)(3+4i)}{(2+3i)} = \\frac{20}{13} + \\frac{35}{13}i$ [using calculator]"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t7:q2",
          "typeId": 40307,
          "formulaIndex": 0,
          "formulaLabel": "i বিষয়ক",
          "prompt": "যদি $a = \\frac{1+i}{\\sqrt{2}}$ হয়, তবে $a^6$ হবে-",
          "options": [
            "1",
            "-1",
            "i",
            "-i"
          ],
          "correctIndex": 3,
          "sourceTag": "GST A 25-26",
          "explanation": {
            "formulaUsed": "i বিষয়ক",
            "whyThisValue": "-i।",
            "steps": []
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t7:q3",
          "typeId": 40307,
          "formulaIndex": 0,
          "formulaLabel": "i বিষয়ক",
          "prompt": "$\\sqrt{i} + \\sqrt{-i}$ এর মান কত?",
          "options": [
            "√2",
            "-√2",
            "1",
            "2"
          ],
          "correctIndex": 0,
          "sourceTag": "JnU A 25-26",
          "explanation": {
            "formulaUsed": "i বিষয়ক",
            "whyThisValue": "√2।",
            "steps": []
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t7:q4",
          "typeId": 40307,
          "formulaIndex": 0,
          "formulaLabel": "i বিষয়ক",
          "prompt": "$i^m + i^{m+1} + i^{m+2} + i^{m+3} =$ কত?",
          "options": [
            "$0$",
            "$1$",
            "$-1$",
            "$i$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "explanation": {
            "formulaUsed": "i বিষয়ক",
            "whyThisValue": "$0$।",
            "steps": []
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t7:q5",
          "typeId": 40307,
          "formulaIndex": 0,
          "formulaLabel": "i বিষয়ক",
          "prompt": "যদি $\\mathrm{Z}=\\frac{1+\\mathrm{i}}{\\sqrt{2}}$ হয়, তবে $\\mathrm{z}^{6}$ এর মান হবে-",
          "options": [
            "-1",
            "i",
            "-i",
            "1"
          ],
          "correctIndex": 2,
          "sourceTag": "BUET 11-12, অসীম স্যার, কেতাব স্যার",
          "explanation": {
            "formulaUsed": "i বিষয়ক",
            "whyThisValue": "-i।",
            "steps": [
              "\\begin{array}{l} a=\\frac{1}{\\sqrt{2}}(1+i) \\ a^{2}=\\frac{1}{2}(1+i)^{2}=\\frac{1}{2}(1+2 i-1)=\\frac{1}{2}(2 i)=i \\ \\therefore a^{2}=i \\text { হলে, } a^{6}=\\left(a^{2}\\right)^{3}=i^{3}=-i\\end{array}"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t7:q6",
          "typeId": 40307,
          "formulaIndex": 0,
          "formulaLabel": "i বিষয়ক",
          "prompt": "$(1 + i)(x + iy) = 2 + 4i$ হলে, ‘$5x$’ এর মান কোনটি?",
          "options": [
            "11",
            "13",
            "14",
            "15"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 23-24",
          "explanation": {
            "formulaUsed": "i বিষয়ক",
            "whyThisValue": "15।",
            "steps": []
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t7:q7",
          "typeId": 40307,
          "formulaIndex": 0,
          "formulaLabel": "i বিষয়ক",
          "prompt": "যদি $y=\\frac{1-i}{\\sqrt{2}}$ হয় তবে $y^{20}=$ ?",
          "options": [
            "20",
            "-20",
            "-1",
            "1"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 24-25",
          "explanation": {
            "formulaUsed": "i বিষয়ক",
            "whyThisValue": "-1।",
            "steps": [
              "প্রথমে, $y = \\frac{1 - i}{\\sqrt{2}}$ একে মডুলাস-আর্গুমেন্ট আকারে প্রকাশ করি। মডুলাস: $|1 - i| = \\sqrt{1^2 + (-1)^2} = \\sqrt{2}$, $|y| = \\frac{\\sqrt{2}}{\\sqrt{2}} = 1$ আর্গুমেন্ট: এখন, $y^{20} = \\left(e^{-i\\pi/4}\\right)^{20} = e^{-i \\cdot 20\\pi/4} = e^{-i5\\pi}$e^{-i5\\pi} = \\cos(5\\pi) - i \\sin(5\\pi)$\\cos(5\\pi) = \\cos(\\pi + 4\\pi) = \\cos \\pi = -1$\\cos(5\\pi) = \\cos(\\pi + 4\\pi) = \\cos \\pi = -1$\\sin(5\\pi) = 0$ তাই $y^{20} = -1 + i \\cdot 0 = -1$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t7:q8",
          "typeId": 40307,
          "formulaIndex": 0,
          "formulaLabel": "i বিষয়ক",
          "prompt": "i = $\\sqrt{-1}$ হলে $1+i+i^{2}+i^{3}+.....+i^{39}$ এর মান কত?",
          "options": [
            "1",
            "-1",
            "0",
            "i"
          ],
          "correctIndex": 2,
          "sourceTag": "GST A 23-24",
          "explanation": {
            "formulaUsed": "i বিষয়ক",
            "whyThisValue": "0।",
            "steps": [
              "এখানে, ১ম চারটি পদের সমষ্টি $= 1+i+i^2+i^3 = 1+i-1-i=0$। অনুরূপভাবে, প্রতি চারটি ক্রমিক পদের সমষ্টি $= 0$। যেহেতু, মোট পদসংখ্যা $= 40$, $\\therefore 1 + i + i^2+ i^3 +..... + i^{39} = (1 + i + i^2+ i^3) + ...... + (i^{36} + i^{37} + i^{38} + i^{39}) = 0+0+ ...... + 0 = 0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t7:q9",
          "typeId": 40307,
          "formulaIndex": 0,
          "formulaLabel": "i বিষয়ক",
          "prompt": "$i^{9}+i^{10}+i^{11}+i^{12}+i^{13}=$ ? ( যেখানে $\\left.i=\\sqrt{-1}\\right)$",
          "options": [
            "1",
            "-1",
            "$i$",
            "$-i$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "explanation": {
            "formulaUsed": "i বিষয়ক",
            "whyThisValue": "$i$।",
            "steps": []
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t7:q10",
          "typeId": 40307,
          "formulaIndex": 0,
          "formulaLabel": "i বিষয়ক",
          "prompt": "$x = -1 + i\\sqrt{2}$ হলে $x^4 + 4x^3 + 6x^2 + 4x + 9$ এর মান কত?",
          "options": [
            "9",
            "0",
            "12",
            "10"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 24-25 [Set : 6]",
          "explanation": {
            "formulaUsed": "i বিষয়ক",
            "whyThisValue": "12।",
            "steps": [
              "$x = -1 + i\\sqrt{2} \\Rightarrow (x+1)^2 = (i\\sqrt{2})^2 \\Rightarrow x^2 + 2x + 1 = -2 \\Rightarrow x^2 + 2x + 3 = 0$ $= x^4 + 4x^3 + 6x^2 + 4x + 9 = x^2(x^2 + 2x + 3) + 2x(x^2 + 2x + 3) - (x^2 + 2x + 3) + 12 = 0 + 0 - 0 + 12 = 12$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t7:q11",
          "typeId": 40307,
          "formulaIndex": 0,
          "formulaLabel": "i বিষয়ক",
          "prompt": "$\\text{x} = \\frac{1}{\\sqrt{2}} (1 + \\sqrt{-1})$ হলে, $\\text{x}^6 + \\text{x}^4 + \\text{x}^2 + 1$-এর মান কত?",
          "options": [
            "0",
            "1",
            "i",
            "-1"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 24-25 SET-7",
          "explanation": {
            "formulaUsed": "i বিষয়ক",
            "whyThisValue": "0।",
            "steps": [
              "$\\text{x} = \\frac{1}{\\sqrt{2}} (1 + \\sqrt{-1}) \\Rightarrow \\text{x} = \\frac{1}{\\sqrt{2}} (1 + \\text{i}) \\Rightarrow \\text{x}^2 = \\frac{1}{2} (1 + 2\\text{i} + \\text{i}^2) \\Rightarrow \\text{x}^2 = \\text{i}$ $\\therefore \\text{x}^6 + \\text{x}^4 + \\text{x}^2 + 1 = (\\text{x}^2)^3 + (\\text{x}^2)^2 + \\text{x}^2 + 1 = \\text{i}^3 + \\text{i}^2 + \\text{i} + 1 = -\\text{i} - 1 + \\text{i} + 1 = 0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t7:q12",
          "typeId": 40307,
          "formulaIndex": 0,
          "formulaLabel": "i বিষয়ক",
          "prompt": "$i=\\sqrt{2} y-1 \\text{ হলে } y^{8}=\\text{ কোনটি ? }$",
          "options": [
            "i",
            "-i",
            "-1",
            "1"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 23-24 (GROUP 1)",
          "explanation": {
            "formulaUsed": "i বিষয়ক",
            "whyThisValue": "1।",
            "steps": [
              "$\\begin{array}{l} \\Rightarrow i^{2}+2 i+1=2 y^{2} \\Rightarrow 2 i=2 y^{2} \\Rightarrow y^{2}=i \\Rightarrow\\left(y^{2}\\right)^{4}=i^{4} \\\\ \\Rightarrow y^{8}=1 \\end{array}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t7:q13",
          "typeId": 40307,
          "formulaIndex": 0,
          "formulaLabel": "i বিষয়ক",
          "prompt": "$i^{2}=-1$ হলে, $\\frac{i-i^{-1}}{i+2i^{-1}}$ = কত?",
          "options": [
            "$-1$",
            "1",
            "2",
            "-2"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "explanation": {
            "formulaUsed": "i বিষয়ক",
            "whyThisValue": "-2।",
            "steps": [
              "সমাধান: (d); $i^{-1} = -i;$ $\\frac{i-i^{-1}}{i+2i^{-1}} = \\frac{i+i}{i-2i} \\Rightarrow \\frac{2i}{-i} = -2$। বিকল্প: $\\frac{i-i^{-1}}{i+2i^{-1}} = \\frac{i-\\frac{1}{i}}{i+\\frac{2}{i}} = \\frac{i^2-1}{i^2+2} = \\frac{-1-1}{-1+2} = -2$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t7:q14",
          "typeId": 40307,
          "formulaIndex": 0,
          "formulaLabel": "i বিষয়ক",
          "prompt": "i2 = -1 হলে, $\\frac{i - i^{- 1}}{i + 2 i^{- 1}}$ এর মান কত?",
          "options": [
            "-2",
            "2",
            "1",
            "-1"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 21-22 (SET 1)",
          "explanation": {
            "formulaUsed": "i বিষয়ক",
            "whyThisValue": "-2।",
            "steps": [
              "$\\frac{i-i^{-1}}{i+2 i^{-1}}=\\frac{i+i}{i-2 i}=\\frac{2 i}{-i}=-2$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t7:q15",
          "typeId": 40307,
          "formulaIndex": 0,
          "formulaLabel": "i বিষয়ক",
          "prompt": "i2 = -1 হলে, (i-1)10 = কত?",
          "options": [
            "32",
            "32(-1+i)",
            "32(1-i)",
            "-32i"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 20-21 (SET 2)",
          "explanation": {
            "formulaUsed": "i বিষয়ক",
            "whyThisValue": "-32i।",
            "steps": [
              "$\\begin{aligned} & i^{2}=-1 \\\\ & (i-1)^{10} \\\\ \\Rightarrow & \\left\\{(i-1)^{2}\\right\\} ^{5}\\\\ \\Rightarrow & (-2 i)^{5} \\\\ = & -32 i\\end{aligned}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t7:q16",
          "typeId": 40307,
          "formulaIndex": 0,
          "formulaLabel": "i বিষয়ক",
          "prompt": "$i$ কাল্পনিক সংখ্যা হলে, $i^{161}$ এর মান-",
          "options": [
            "1",
            "-1",
            "i",
            "-i"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 11-12 SET 1",
          "explanation": {
            "formulaUsed": "i বিষয়ক",
            "whyThisValue": "i।",
            "steps": [
              "$i^{161} = i^{4 \\times 40 + 1}$। $i^{4n} = 1, \\quad i^{4n+1} = i$। সুতরাং: $i^{161} = i^{4 \\times 40 + 1} = (i^4)^{40} \\cdot i = 1^{40} \\cdot i = i$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t7:q17",
          "typeId": 40307,
          "formulaIndex": 0,
          "formulaLabel": "i বিষয়ক",
          "prompt": "i কাল্পনিক সংখ্যা হলে, i51 -এর মান-",
          "options": [
            "1",
            "–1",
            "i",
            "–i"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 11-12 SET 4",
          "explanation": {
            "formulaUsed": "i বিষয়ক",
            "whyThisValue": "–i।",
            "steps": [
              "$\\begin{aligned} i^{51} & =\\frac{i^{52}}{i} \\\\ & =\\frac{(i^{4})^{13}}{i} \\\\ & =\\frac{1}{i} \\\\ & =\\frac{i}{i^2} \\\\ & =-i\\end{aligned}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t7:q18",
          "typeId": 40307,
          "formulaIndex": 0,
          "formulaLabel": "i বিষয়ক",
          "prompt": "x=-1+i হলে, x3+3x2+4x+7 এর মান কত ?",
          "options": [
            "6+i",
            "8",
            "5",
            "9+2i"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 20-21 (SET 2)",
          "explanation": {
            "formulaUsed": "i বিষয়ক",
            "whyThisValue": "5।",
            "steps": [
              "$x=-1+i$ বা, $\\mathrm{x}+1=\\mathrm{i}$ বা, $\\mathrm{x}^{2}+2 \\mathrm{x}+1=\\mathrm{i}^{2}$ [বর্গ করে] বা, $\\mathrm{x}^{2}+2 \\mathrm{x}+1=-1 \\therefore \\mathrm{x}^{2}+2 \\mathrm{x}+2=0$ এখন, $x^{3}+3 x^{2}+4 x+7$ $\\begin{array}{l} =x^{3}+2 x^{2}+2 x+x^{2}+2 x+2+5 \\\\ =x\\left(x^{2}+2 x+2\\right)+1\\left(x^{2}+2 x+2\\right)+5 \\\\ =x .0+1.0+5=5 \\end{array}$"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 8,
      "typeKey": "ch03-complex:t8",
      "mappedTypeId": 40308,
      "title": "Omega বিষয়ক",
      "questions": [
        {
          "signature": "fullmd:math:ch03-complex:t8:q1",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "একের একটি জটিল ঘনমূল $\\omega$ হলে $\\omega^{6n+3} =$ কত?",
          "options": [
            "$-1$",
            "$1$",
            "$\\omega$",
            "$\\omega^2$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU 25-26 (A Unit-Set M)",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "$1$।",
            "steps": [
              "সঠিক উত্তর: (খ) $1$ আমরা জানি, এককের একটি জটিল ঘনমূল $\\omega$ হলে $\\omega^3 = 1$। এখন, $\\omega^{6n+3}$ এর মান নির্ণয় করতে হবে: $\\omega^{6n+3} = \\omega^{6n} \\cdot \\omega^3$\\quad = (\\omega^3)^{2n} \\cdot \\omega^3$\\quad = (1)^{2n} \\cdot 1$\\quad = 1 \\cdot 1$\\quad = 1$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t8:q2",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "$1, \\omega, \\omega^2$ এককের তিনটি ঘনমূল হলে, $\\frac{1}{\\omega} + \\frac{1}{\\omega^2} - \\frac{1}{\\omega^3}$ এর মান হবে-",
          "options": [
            "$-2$",
            "$-1$",
            "$0$",
            "$1$"
          ],
          "correctIndex": 0,
          "sourceTag": "GST A 25-26",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "$-2$।",
            "steps": [
              "আমরা জানি যে, যদি $1, \\omega, \\omega^2$ এককের তিনটি ঘনমূল হয়, তাহলে $\\omega^3 = 1$ এবং $1 + \\omega + \\omega^2 = 0$। প্রদত্ত রাশি হলো: $\\frac{1}{\\omega} + \\frac{1}{\\omega^2} - \\frac{1}{\\omega^3}$ আমরা জানি যে $\\omega^3 = 1$, তাই $\\frac{1}{\\omega^3} = \\frac{1}{1} = 1$। এখন, রাশিটিকে এভাবে লেখা যেতে পারে: $\\frac{\\omega^2}{\\omega \\cdot \\omega^2} + \\frac{\\omega}{\\omega^2 \\cdot \\omega} - 1$ $\\frac{\\omega^2}{\\omega^3} + \\frac{\\omega}{\\omega^3} - 1$ যেহেতু $\\omega^3 = 1$, আমরা পাই: $\\frac{\\omega^2}{1} + \\frac{\\omega}{1} - 1$ $\\omega^2 + \\omega - 1$ আমরা আরও জানি যে $1 + \\omega + \\omega^2 = 0$, তাই $\\omega + \\omega^2 = -1$। সুতরাং, রাশিটির মান হবে: $-1 - 1$ $-2$ অতএব, $\\frac{1}{\\omega} + \\frac{1}{\\omega^2} - \\frac{1}{\\omega^3}$ এর মান $-2$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t8:q3",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "$(-1+\\sqrt{-3})^4 + (-1-\\sqrt{-3})^4 =?$",
          "options": [
            "$-1$",
            "$-4$",
            "$-9$",
            "$-16$"
          ],
          "correctIndex": 3,
          "sourceTag": "CU A 25-26",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "$-16$।",
            "steps": [
              "আমরা জানি যে, জটিল ঘনমূলের (complex cube roots of unity) ক্ষেত্রে $-1+\\sqrt{-3} = 2\\omega$ এবং $-1-\\sqrt{-3} = 2\\omega^2$, যেখানে $\\omega$ হলো ঘনমূলের একটি জটিল মূল। আমরা এখন প্রদত্ত রাশিকে সরল করব: $(-1+\\sqrt{-3})^4 + (-1-\\sqrt{-3})^4 = (2\\omega)^4 + (2\\omega^2)^4$ $= 16\\omega^4 + 16\\omega^8$ আমরা জানি যে $\\omega^3 = 1$। তাই, $\\omega^4 = \\omega^3 \\cdot \\omega = 1 \\cdot \\omega = \\omega$ এবং $\\omega^8 = \\omega^6 \\cdot \\omega^2 = (\\omega^3)^2 \\cdot \\omega^2 = 1^2 \\cdot \\omega^2 = \\omega^2$। অতএব, রাশিটি দাঁড়ায়: $16\\omega + 16\\omega^2$ $= 16(\\omega + \\omega^2)$ আমরা আরও জানি যে $1+\\omega+\\omega^2=0$। সুতরাং, $\\omega+\\omega^2 = -1$। অতএব, প্রদত্ত রাশির মান হবে: $16 \\times (-1) = -16$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t8:q4",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "$(-1+\\sqrt{-3})^5 + (-1-\\sqrt{-3})^5$ এর মান কত?",
          "options": [
            "$16$",
            "$-16$",
            "$-24$",
            "$-32$"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 25-26 (Shift-2)",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "$-32$।",
            "steps": [
              "আমরা জানি, ঘনমূল এককের ধর্ম অনুযায়ী $1 + \\omega + \\omega^2 = 0$ এবং $\\omega^3 = 1$। এখানে প্রদত্ত রাশিটি হলো $(-1+\\sqrt{-3})^5 + (-1-\\sqrt{-3})^5$। আমরা জানি, $\\omega = \\frac{-1 + i\\sqrt{3}}{2}$ এবং $\\omega^2 = \\frac{-1 - i\\sqrt{3}}{2}$। সুতরাং, $-1 + i\\sqrt{3} = 2\\omega$ এবং $-1 - i\\sqrt{3} = 2\\omega^2$। প্রদত্ত রাশিটিকে আমরা এভাবে লিখতে পারি: $(2\\omega)^5 + (2\\omega^2)^5$= 2^5 \\omega^5 + 2^5 \\omega^{10}$= 32 (\\omega^5 + \\omega^{10})$ যেহেতু $\\omega^3 = 1$, আমরা লিখতে পারি: $\\omega^5 = \\omega^3 \\cdot \\omega^2 = 1 \\cdot \\omega^2 = \\omega^2$ $\\omega^{10} = (\\omega^3)^3 \\cdot \\omega = 1^3 \\cdot \\omega = \\omega$ সুতরাং, রাশিটি দাঁড়ায়: $= 32 (\\omega^2 + \\omega)$ আমরা জানি, $1 + \\omega + \\omega^2 = 0$। সুতরাং, $\\omega + \\omega^2 = -1$। অতএব, রাশিটির মান হবে: $= 32 (-1)$ $= -32$ সুতরাং, $(-1+\\sqrt{-3})^5 + (-1-\\sqrt{-3})^5$ এর মান হলো $-32$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t8:q5",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "$x = 0.5(-1+\\sqrt{-3})$ এবং $y = 0.5(-1-\\sqrt{-3})$ হলে $1 + x + y + xy$ এর মান কত?",
          "options": [
            "$0$",
            "$1$",
            "$2$",
            "$3$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU 25-26 (A Unit-Set J)",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "$1$।",
            "steps": [
              "প্রদত্ত মানসমূহ: $x=\\frac{1}{2}(-1+\\sqrt{-3}), y=\\frac{1}{2}(-1-\\sqrt{-3})$ নির্ণেয়: $1+x+y+xy$ এর মান? সূত্র: $1+x+y+xy=(1+x)(1+y)$ সমাধান: $\\begin{aligned} x+y&=\\frac{1}{2}(-1+\\sqrt{-3})+\\frac{1}{2}(-1-\\sqrt{-3})\\\\ &=\\frac{1}{2}(-2)=-1 \\end{aligned}$ এবং, $\\begin{aligned} xy&=\\frac{1}{4}(-1+\\sqrt{-3})(-1-\\sqrt{-3})\\\\ &=\\frac{1}{4}\\left[(-1)^2-(\\sqrt{-3})^2\\right]\\\\ &=\\frac{1}{4}(1-(-3))\\\\ &=1 \\end{aligned}$ অতএব, $1+x+y+xy=1+(-1)+1=1$ সঠিক উত্তর: (খ) $1$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t8:q6",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "$\\omega$ যদি এককের একটি কাল্পনিক ঘনমূল হয়, তবে $\\left(1-\\omega+\\omega^{2}\\right)\\left(1-\\omega^{2}+\\omega^{4}\\right)$ এর মান হবে-",
          "options": [
            "$4$",
            "$6$",
            "$3$",
            "$2$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 24-25",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "$4$।",
            "steps": [
              "$(1 - \\omega + \\omega^2)(1 - \\omega^2 + \\omega^4)$= (-\\omega - \\omega)(1 - \\omega^2 + \\omega)$= (-2\\omega)(-\\omega^2 - \\omega^2) = (-2\\omega)(-2\\omega^2) = 4\\omega^3 = 4$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t8:q7",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "$\\omega^3 = 1$ হলে, $(1+\\omega-\\omega^2)(\\omega+\\omega^2-1)(\\omega^2+1-\\omega) = ?$",
          "options": [
            "$0$",
            "$8$",
            "$-8$",
            "$1$"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 24-25",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "$-8$।",
            "steps": [
              "দেওয়া আছে, $\\omega^3 = 1$ আমরা জানি, $(1+\\omega+\\omega^2) = 0$ প্রদত্ত রাশি $= (1+\\omega-\\omega^2)(\\omega+\\omega^2-1)(\\omega^2+1-\\omega)$= (1+\\omega+\\omega^2-2\\omega^2)(1+\\omega+\\omega^2-2)(1+\\omega+\\omega^2-2\\omega)$= (0-2\\omega^2)(0-2)(0-2\\omega)$ $= (-2\\omega^2)(-2)(-2\\omega) = -8\\omega^3 = -8$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t8:q8",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "$1+\\omega^{19999}+\\omega^{15558}=?$",
          "options": [
            "$0$",
            "$-1$",
            "$1+2 \\omega$",
            "$2+\\omega$"
          ],
          "correctIndex": 3,
          "sourceTag": "GST A 23-24",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "$2+\\omega$।",
            "steps": [
              "$1 + \\omega^{19999} + \\omega^{15558}$ $= 1 + \\omega + 1 \\quad [$ এখানে, $1+9+9+9+9 = 37$ কে $3$ দ্বারা ভাগ করলে $1$ অবশিষ্ট থাকে; এবং $1+5+5+5+8 = 24$ কে $3 \\ldots\\ldots 0$ অবশিষ্ট থাকে $]$ $= 2 + \\omega$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t8:q9",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "1- এর একটি জটিল ঘনমূল $\\omega$ হলে $\\omega^{16} + \\omega^{32} = ?$",
          "options": [
            "$1$",
            "$2$",
            "$-1$",
            "$-2$"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 23-24",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "$-1$।",
            "steps": [
              "$\\omega^{16} + \\omega^{32} = [\\because \\omega^3 = 1]$ $= \\omega + \\omega^2 = -1$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t8:q10",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "$\\omega$ যদি এককের একটি কাল্পনিক ঘনমূল হয় তবে , $\\left|\\begin{array}{ccc}1 & -\\omega & \\omega^{2} \\\\ -\\omega & \\omega^{2} & 1 \\\\ \\omega^{2} & 1 & -\\omega\\end{array}\\right|=$ ?",
          "options": [
            "$4$",
            "$2$",
            "$3$",
            "$-4$"
          ],
          "correctIndex": 3,
          "sourceTag": "RU C 24-25 (GROUP 2)",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "$-4$।",
            "steps": [
              "প্রদত্ত মানসমূহ: $\\omega^3=1$, $1+\\omega+\\omega^2=0$ নির্ণয় করতে হবে: $\\left|\\begin{array}{ccc}1 & -\\omega & \\omega^2 \\\\ -\\omega & \\omega^2 & 1 \\\\ \\omega^2 & 1 & -\\omega\\end{array}\\right|=?$ সূত্র: প্রথম সারি বরাবর প্রসারণ, $\\begin{aligned} D&=1\\begin{vmatrix}\\omega^2&1\\\\1&-\\omega\\end{vmatrix}-(-\\omega)\\begin{vmatrix}-\\omega&1\\\\\\omega^2&-\\omega\\end{vmatrix}+\\omega^2\\begin{vmatrix}-\\omega&\\omega^2\\\\\\omega^2&1\\end{vmatrix} \\end{aligned}$ সমাধান: $\\begin{aligned} D&=\\left(\\omega^2\\cdot(-\\omega)-1\\cdot1\\right) +\\omega\\left((-\\omega)(-\\omega)-1\\cdot\\omega^2\\right)\\\\ &\\quad+\\omega^2\\left((-\\omega)\\cdot1-\\omega^2\\cdot\\omega^2\\right) \\end{aligned}$ যেহেতু $\\omega^3=1$ এবং $\\omega^4=\\omega$, $\\begin{aligned} D&=(-\\omega^3-1)+\\omega(\\omega^2-\\omega^2)+\\omega^2(-\\omega-\\omega^4)\\\\ &=(-1-1)+0+\\omega^2(-\\omega-\\omega)\\\\ &=-2-2\\omega^3\\\\ &=-2-2\\\\ &=-4 \\end{aligned}$ অতএব, সঠিক উত্তর: (ঘ) $-4$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t8:q11",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "অসমান x ও y এর যে কোন একটির বর্গ অপরটির সমান হলে সম্পর্কটি-",
          "options": [
            "x=y-1",
            "x=y+2",
            "x=-y+2",
            "x=-y-1"
          ],
          "correctIndex": 3,
          "sourceTag": "GST A 21-22",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "x=-y-1।",
            "steps": [
              "x & y দুইটি অসমান সংখ্যা এবং একটি অপরটির বর্গের সমান। $\\therefore x=\\frac{-1+\\sqrt{3}i}{2}$ হলে, $x^2=\\frac{-1-\\sqrt{3}i}{2}$ হবে। অর্থাৎ, $x=\\omega$ হলে, $y=\\omega^2$ হবে, তাহলে $y\\neq x$ হবে। we know, $\\begin{array}{l} \\omega^{2}+\\omega+1=0 \\\\ \\Rightarrow x+y+1=0 \\\\ \\Rightarrow x=-y-1\\end{array}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t8:q12",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "যদি $\\alpha = \\left(\\frac{-1+\\sqrt{-3}}{2}\\right)$ এবং $\\beta = \\left(\\frac{-1-\\sqrt{-3}}{2}\\right)$ হয় তবে এদের সম্পর্ক কী?",
          "options": [
            "ɑ=-β2",
            "ɑ=β2",
            "ɑ3=1-β3",
            "ɑ3=1+β2"
          ],
          "correctIndex": 1,
          "sourceTag": "GST A 21-22",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "ɑ=β2।",
            "steps": [
              "আমরা জানি, $\\omega=\\frac{-1+\\sqrt{3}i}{2}=\\alpha, \\quad \\omega^2=\\frac{-1-\\sqrt{3}i}{2}=\\beta$ $\\beta^2=(\\omega^2)^2=\\omega^4=\\omega^3\\cdot\\omega=\\omega=\\alpha \\quad [\\because \\omega^3=1]$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t8:q13",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "$\\omega$ এককের একটি কাল্পনিক ঘনমূল হলে, $(1 + \\omega)^3$ এর মান কত?",
          "options": [
            "$1$",
            "$-1$",
            "$-\\omega^2$",
            "$\\omega^2$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 22-23 (SHIFT 1)",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "$-1$।",
            "steps": [
              "সমাধান: (b); $(1 + \\omega)^3 = (-\\omega^2)^3 = -(\\omega^6) = -1$ $\\therefore 1 + \\omega + \\omega^2 = 0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t8:q14",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "$x=\\frac{1}{2}(-1 + \\sqrt{-3})$ এবং $y=\\frac{1}{2}(-1 - \\sqrt{-3})$ হলে, $1 - x - y + xy$ এর মান কত?",
          "options": [
            "$0$",
            "$-1$",
            "$3$",
            "$-3$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 2024-25 Set 13",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "$3$।",
            "steps": [
              "প্রদত্ত মানসমূহ: $(x^2 + 1)^2 + 2(x^2 + 1) - 3 = 0$ নির্ণয় করতে হবে: সমীকরণটির সমাধানের সংখ্যা কত? সূত্র: ধরি, $(x^2 + 1) = a$। তাহলে প্রদত্ত সমীকরণটি একটি দ্বিঘাত সমীকরণ হিসেবে দাঁড়ায়: $a^2 + 2a - 3 = 0$ সমাধান: প্রথমে দ্বিঘাত সমীকরণটি সমাধান করে $a$ এর মান নির্ণয় করি: $a^2 + 3a - a - 3 = 0$a(a + 3) - 1(a + 3) = 0$(a + 3)(a - 1) = 0$ সুতরাং, $a = 1$ অথবা $a = -3$। এখন, $a = x^2 + 1$ বসিয়ে পাই: ক্ষেত্রে ১: $x^2 + 1 = 1 \\Rightarrow x^2 = 0 \\Rightarrow x = 0$ (একটি সমাধান) ক্ষেত্রে ২: $x^2 + 1 = -3 \\Rightarrow x^2 = -4 \\Rightarrow x = \\pm \\sqrt{-4} = \\pm 2i$ (দুইটি কাল্পনিক সমাধান) অর্থাৎ সমীকরণটির মোট সমাধানের সংখ্যা হলো ১টি বাস্তব ও ২টি কাল্পনিক মিলিয়ে মোট ৩টি। (শুদ্ধি নোট: মূল Chorcha পেজে এই প্রশ্নের নিচে ভিন্ন একটি সমীকরণের ((x^2+1)^2+2(x^2+1)-3=0) অমিল AI ব্যাখ্যা প্রদর্শিত ছিল। SymPy যাচাইকৃত সঠিক সমাধান: $x = \\omega$ ও $y = \\omega^2$ হলে $x + y = -1$ এবং $xy = 1$। অতএব $1 - x - y + xy = 1 - (-1) + 1 = 3$ (অপশন গ সঠিক)।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t8:q15",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "$n=2023$ হলে, $\\left(\\frac{-1+\\sqrt{3}}{2}\\right)^{n}+\\left(\\frac{-1-\\sqrt{3}}{2}\\right)^{n}=$ কত?",
          "options": [
            "$2$",
            "$-2$",
            "$-1$",
            "$1$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "$-1$।",
            "steps": [
              "$n = 2023$ এখানে, $2+0+2+3=7$; যাকে $3$ দ্বারা ভাগ করলে $1$ অবশিষ্ট থাকে। $\\left(\\frac{-1+\\sqrt{-3}}{2}\\right)^{n} + \\left(\\frac{-1-\\sqrt{-3}}{2}\\right)^{n} = (\\omega)^{2023} + (\\omega^{2})^{2023}$ $= \\omega^{1} + (\\omega^{2})^{1} = -1$ (শুদ্ধি নোট: প্রশ্নের মূল টেক্সটে রুটের ভেতরে মাইনাস চিহ্ন বাদ পড়েছে: $\\sqrt{3}$-এর পরিবর্তে $\\sqrt{-3}$ হবে। $\\sqrt{3}$ রাখলে মানটি একটি বিশাল ঋণাত্মক বাস্তব সংখ্যা ($\\approx -1.079 \\times 10^{274}$) হয়; $\\sqrt{-3}$ ধরলে $\\omega^{2023} + \\omega^{4046} = \\omega + \\omega^2 = -1$ (অপশন গ সঠিক)।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t8:q16",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "$x = \\frac{1}{2}(-1 + \\sqrt{-3})$ এবং $y = \\frac{1}{2}(-1 - \\sqrt{-3})$ হলে, $x^2 + xy + y^2$ এর মান-",
          "options": [
            "$0$",
            "$2$",
            "$1 + \\sqrt{3}$",
            "$1$"
          ],
          "correctIndex": 0,
          "sourceTag": "DU A 18-19",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "$0$।",
            "steps": [
              "প্রদত্ত আছে: $x = \\frac{1}{2}(-1 + \\sqrt{-3})$ এবং $y = \\frac{1}{2}(-1 - \\sqrt{-3})$। আমরা জানি যে, জটিল সংখ্যার ক্ষেত্রে, $\\omega = \\frac{-1 + i\\sqrt{3}}{2}$ এবং $\\omega^2 = \\frac{-1 - i\\sqrt{3}}{2}$। এখানে, $x = \\frac{1}{2}(-1 + i\\sqrt{3}) = \\omega$ এবং $y = \\frac{1}{2}(-1 - i\\sqrt{3}) = \\omega^2$। এখন, $x^2 + xy + y^2$ এর মান নির্ণয় করতে হবে। $x^2 + xy + y^2 = \\omega^2 + \\omega \\cdot \\omega^2 + (\\omega^2)^2$ $= \\omega^2 + \\omega^3 + \\omega^4$ আমরা জানি, $\\omega^3 = 1$। সুতরাং, $= \\omega^2 + 1 + \\omega$ $= 1 + \\omega + \\omega^2$ জটিল সংখ্যার ধর্ম অনুযায়ী, $1 + \\omega + \\omega^2 = 0$। অতএব, $x^2 + xy + y^2 = 0$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t8:q17",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "এককের একটি কাল্পনিক ঘনমূল $\\omega$ হলে $1 + \\omega^2 + \\omega^4 + \\ldots \\ldots + \\omega^{16}$ এর মান হবে-",
          "options": [
            "$0$",
            "$1$",
            "$-1$",
            "$\\omega^2$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 19-20 (Group-1)",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "$0$।",
            "steps": [
              "$1 + \\omega^2 + \\omega^4 + \\omega^6 + \\omega^8 + \\omega^{10} + \\omega^{12} + \\omega^{14} + \\omega^{16}$ এখানে, তিনটি ক্রমিক পদের যোগফল $= 0$ অর্থাৎ $1 + \\omega^2 + \\omega^4 = 0$, $\\omega^6 + \\omega^8 + \\omega^{10} = 0, \\omega^{12} + \\omega^{14} + \\omega^{16} = 0$ $\\therefore$ সমষ্টি $= 0$ (শুদ্ধি নোট: Chorcha-র মূল তালিকায় প্রশ্নটি (RU C 19-20) Q109 হিসেবে হুবহু ডুপ্লিকেট আছে; সংখ্যা-সাম্য (140টি) রক্ষার্থে উভয়টি অপরিবর্তিত রাখা হয়েছে।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t8:q18",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "এককের একটি কাল্পনিক ঘনমূল $\\omega$ হলে $1 + \\omega^2 + \\omega^4 + ..... + \\omega^{16}$ এর মান হবে-",
          "options": [
            "$0$",
            "$1$",
            "$-1$",
            "$\\omega^2$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 19-20 (Group-1)",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "$0$।",
            "steps": [
              "$1 + \\omega^2 + \\omega^4 + \\omega^6 + \\omega^8 + \\omega^{10} + \\omega^{12} + \\omega^{14} + \\omega^{16}$ এখানে, তিনটি ক্রমিক পদের যোগফল $= 0$ অর্থাৎ $1 + \\omega^2 + \\omega^4 = 0$\\omega^6 + \\omega^8 + \\omega^{10} = 0, \\omega^{12} + \\omega^{14} + \\omega^{16} = 0$\\therefore$ সমষ্টি $= 0$ (শুদ্ধি নোট: Q108-এর হুবহু ডুপ্লিকেট প্রশ্ন (RU C 19-20); সংখ্যা-সাম্য রক্ষার্থে রাখা হয়েছে।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t8:q19",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "$\\omega$ এককের একটি নির্দিষ্ট ঘনমূল হলে, রাশিমালা $\\left(1+\\omega-\\omega^{5}\\right)\\left(\\omega+\\omega^{2}-1\\right)\\left(\\omega^{5}+1-\\omega\\right)$ এর মান-",
          "options": [
            "$4$",
            "$8$",
            "$-8$",
            "$-4$"
          ],
          "correctIndex": 2,
          "sourceTag": "DU A 04-05",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "$-8$।",
            "steps": [
              "আমরা জানি, $\\begin{array}{l} 1+\\omega+\\omega^{2}=0 \\\\ \\omega^{3}=1 \\\\ \\left(1+\\omega-\\omega^{5}\\right)\\left(\\omega+\\omega^{2}-1\\right)\\left(\\omega^{5}+1-\\omega\\right) \\\\ =\\left(-\\omega^{2}-\\omega^{2}\\right)(-1-1)(-\\omega-\\omega) \\\\ =\\left(-2 \\omega^{2}\\right)(-2)(-2 \\omega) \\\\ =-8 \\end{array}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t8:q20",
          "typeId": 40308,
          "formulaIndex": 0,
          "formulaLabel": "Omega বিষয়ক",
          "prompt": "$1 + \\omega^{19999} + \\omega^{15557} = ?$",
          "options": [
            "$0$",
            "$1$",
            "$-1$",
            "$2$"
          ],
          "correctIndex": 0,
          "sourceTag": "BUTEX 16-17, DU A 02-03, অসীম স্যার",
          "explanation": {
            "formulaUsed": "Omega বিষয়ক",
            "whyThisValue": "$0$।",
            "steps": [
              "$\\begin{array}{l} 1+\\omega^{19999}+\\omega^{15557} \\\\ =1+\\left(\\omega^{3}\\right)^{6666} \\omega+\\left(\\omega^{3}\\right)^{5185} \\cdot \\omega^{2}=1+\\omega+\\omega^{2}=0\\end{array}$"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 9,
      "typeKey": "ch03-complex:t9",
      "mappedTypeId": 40309,
      "title": "সঞ্চারপথ ও সমীকরণ সমাধান",
      "questions": [
        {
          "signature": "fullmd:math:ch03-complex:t9:q1",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "যদি $z = x + iy$ এবং $|z - i| = 2$ হয়, তাহলে এটি কোন জ্যামিতিক স্থান নির্দেশ করে?",
          "options": [
            "বৃত্ত",
            "সরলরেখা",
            "পরাবৃত্ত",
            "উপবৃত্ত"
          ],
          "correctIndex": 0,
          "sourceTag": "GST A 25-26",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "বৃত্ত।",
            "steps": [
              "বৃত্ত"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t9:q2",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "$z + i - |z - 2| = 0$ সমীকরণটি কি নির্দেশ করে?",
          "options": [
            "বৃত্ত",
            "সরলরেখা",
            "উপবৃত্ত",
            "পরাবৃত্ত"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 25-26 (Shift-1)",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "সরলরেখা।",
            "steps": [
              "প্রদত্ত সমীকরণটি হলো $z + i - |z - 2| = 0$। এখানে $z = x + iy$ ধরে পাই, $(x + iy) + i - |(x + iy) - 2| = 0$x + i(y + 1) - |(x - 2) + iy| = 0$x + i(y + 1) = |(x - 2) + iy|$ উভয় পক্ষকে বর্গ করে পাই, $(x)^2 + (y + 1)^2 = (x - 2)^2 + y^2$x^2 + y^2 + 2y + 1 = x^2 - 4x + 4 + y^2$2y + 1 = -4x + 4$ $4x + 2y - 3 = 0$ এটি একটি সরলরেখার সমীকরণকে নির্দেশ করে। (শুদ্ধি নোট: প্রশ্নের মুদ্রিত সমীকরণ $z + i - |z - 2| = 0$। এখানে $z = x + iy$ বসালে $(x + i(y+1)) = |z-2|$ (বাস্তব) $\\Rightarrow y = -1$ এবং $x = \\sqrt{(x-2)^2 + 1} \\Rightarrow x = \\frac{5}{4}$, যা একটি একক বিন্দু $\\left(\\frac{5}{4}, -1\\right)$ নির্দেশ করে (সরলরেখা নয়)। প্রকৃতপক্ষে উদ্দিষ্ট প্রশ্নটি হলো $|z + i| - |z - 2| = 0$, যা সরল করলে $4x + 2y - 3 = 0$ সরলরেখা নির্দেশ করে (অপশন খ)।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t9:q3",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "যদি $z=x+iy$ যদি $z_{1}=-1+\\sqrt{3}i$ হয়, তাহলে $\\left|2z-z_{1}\\right|=1$ দ্বারা প্রকাশ করে-",
          "options": [
            "বৃত্ত",
            "পরাবৃত্ত",
            "উপবৃত্ত",
            "অধিবৃত্ত"
          ],
          "correctIndex": 0,
          "sourceTag": "KhU A 24-25",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "বৃত্ত।",
            "steps": [
              "প্রদত্ত: $z = x + iy$, $z_1 = -1 + \\sqrt{3}i$ শর্ত: $|2z - z_1| = 1$ $2z - z_1$ বের করি: $2z = 2x + 2iy$ $2z - z_1 = (2x + 2iy) - (-1 + \\sqrt{3}i) = 2x + 1 + i(2y - \\sqrt{3})$ পরম মানের বর্গ নিই: $|2z - z_1|^2 = (2x + 1)^2 + (2y - \\sqrt{3})^2 = 1$ সমীকরণ সরলীকরণ: $(2x + 1)^2 + (2y - \\sqrt{3})^2 = 1$\\frac{(2x + 1)^2}{1} + \\frac{(2y - \\sqrt{3})^2}{1} = 1$\\left(x + \\frac{1}{2}\\right)^2 \\cdot 4 + \\left(y - \\frac{\\sqrt{3}}{2}\\right)^2 \\cdot 4 = 1$4\\left[\\left(x + \\frac{1}{2}\\right)^2 + \\left(y - \\frac{\\sqrt{3}}{2}\\right)^2\\right] = 1$\\left(x + \\frac{1}{2}\\right)^2 + \\left(y - \\frac{\\sqrt{3}}{2}\\right)^2 = \\frac{1}{4}$ এটি একটি বৃত্ত যার কেন্দ্র $\\left(-\\frac{1}{2}, \\frac{\\sqrt{3}}{2}\\right)$ এবং ব্যাসার্ধ $r = \\frac{1}{2}$।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t9:q4",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "$z = a + ib$ হলে $z\\bar{z} = 1$ সমীকরণের জ্যামিতিক রূপ কোনটি?",
          "options": [
            "অধিবৃত্ত",
            "বৃত্ত",
            "উপবৃত্ত",
            "পরাবৃত্ত"
          ],
          "correctIndex": 1,
          "sourceTag": "JU 25-26 (A Unit-Set O)",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "বৃত্ত।",
            "steps": [
              "আমরা জানি, যদি একটি জটিল সংখ্যা $z = a + ib$ হয়, তাহলে এর অনুবন্ধী জটিল সংখ্যা $\\bar{z} = a - ib$। সুতরাং, $z\\bar{z}$ এর মান হবে: $z\\bar{z} = (a + ib)(a - ib) = a^2 - (ib)^2 = a^2 - i^2b^2$ আমরা জানি $i^2 = -1$। এই মান বসিয়ে পাই: $= a^2 - (-1)b^2 = a^2 + b^2$ প্রশ্নানুযায়ী, $z\\bar{z} = 1$। সুতরাং, $a^2 + b^2 = 1$। এটি $x^2 + y^2 = r^2$ আকারের একটি সমীকরণ, যা একটি বৃত্তের সমীকরণ নির্দেশ করে। এখানে $r^2 = 1$, যার মানে ব্যাসার্ধ $r = 1$ এবং কেন্দ্র $(0,0)$। অতএব, $z\\bar{z} = 1$ সমীকরণের জ্যামিতিক রূপ একটি বৃত্ত। সঠিক উত্তর: (B) বৃত্ত"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t9:q5",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "$z = x + iy$ হলে $|z-5| + |z+5| = 16$ দ্বারা নির্দেশিত সঞ্চারণ পথের সমীকরণ কোনটি?",
          "options": [
            "বৃত্ত",
            "পরাবৃত্ত",
            "অধিবৃত্ত",
            "উপবৃত্ত"
          ],
          "correctIndex": 3,
          "sourceTag": "Jnu A 24-25(Shift-2)",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "উপবৃত্ত।",
            "steps": [
              "সঠিক উত্তর: (D) উপবৃত্ত প্রদত্ত সমীকরণটি হলো: $|z-5| + |z+5| = 16$ আমরা জানি, একটি জটিল সংখ্যা $z = x+iy$ এর জন্য, $|z-z_1| + |z-z_2| = 2a$ আকারের সমীকরণ একটি উপবৃত্তকে নির্দেশ করে। এখানে $z_1$ এবং $z_2$ হলো উপবৃত্তের দুটি উপকেন্দ্র, এবং $2a$ হলো উপবৃত্তের প্রধান অক্ষের দৈর্ঘ্য। প্রদত্ত সমীকরণকে $|z-z_1| + |z-z_2| = 2a$ এর সাথে তুলনা করে পাই: $z_1 = 5$ বা $(5, 0)$, $z_2 = -5$ বা $(-5, 0)$, $2a = 16$। যেহেতু এটি $|z-z_1| + |z-z_2| = 2a$ আকারের সমীকরণ, তাই এটি একটি উপবৃত্ত নির্দেশ করে।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t9:q6",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "যদি $z = x + iy$ হয়, তবে $|2z - 1| = |z - 2|$ দ্বারা নির্দেশিত সঞ্চার পথের সমীকরণ হবে কোনটি?",
          "options": [
            "অধিবৃত্ত",
            "উপবৃত্ত",
            "একক বৃত্ত",
            "পরাবৃত্ত"
          ],
          "correctIndex": 2,
          "sourceTag": "KhU A 19-20",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "একক বৃত্ত।",
            "steps": [
              "$\\begin{aligned}|2z-1|&=|z-2| \\Rightarrow |2(x+iy)-1|=|x+iy-2|\\\\Rightarrow |2x-1+2iy|&=|x-2+iy| \\Rightarrow (2x-1)^2+(2y)^2=(x-2)^2+y^2\\\\Rightarrow 4x^2-4x+1+4y^2&=x^2-4x+4+y^2 \\Rightarrow 3x^2+3y^2=3 \\Rightarrow x^2+y^2=1^2\\end{aligned}$ যা একক ব্যাসার্ধবিশিষ্ট বৃত্ত বা একক বৃত্ত। Shortcut: $|az+k_1|=|bz+k_2|$ হলে সঞ্চারপথটি বৃত্ত নির্দেশ করবে।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t9:q7",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "যদি $z=x+iy$ হয়, তবে $|z+i|=|\\bar{z}+2|$ দ্বারা নির্দেশিত সঞ্চার পথের নাম কী হবে?",
          "options": [
            "সরলরেখা",
            "বৃত্ত",
            "উপবৃত্ত",
            "অধিবৃত্ত"
          ],
          "correctIndex": 0,
          "sourceTag": "KhU A 18-19",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "সরলরেখা।",
            "steps": [
              "$|z+i|=|\\bar{z}+2|$ $\\begin{array}{l} \\Rightarrow|x+i y+i|=|x-i y+2| \\\\ \\Rightarrow|x+i(y+1)|=|(x+2)-i y| \\\\ \\Rightarrow \\sqrt{x^{2}+(y+1)^{2}}=\\sqrt{(x+2)^{2}+y^{2}} \\\\ \\Rightarrow x^{2}+y^{2}+2 y+1=x^{2}+4 x+4+y^{2} \\end{array}$ $\\Rightarrow 4\\mathrm{x}-2\\mathrm{y}+3=0$ যা একটি সরলরেখা।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t9:q8",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "$(5+3i)$ মূল বিশিষ্ট দ্বিঘাত সমীকরণ-টি হবে-",
          "options": [
            "$x^{2}-10 x+34=0$",
            "$x^2-5x-34$",
            "$x^2+5x-34$",
            "$x^2+5x+34$"
          ],
          "correctIndex": 0,
          "sourceTag": "JnU A 15-16",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "$x^{2}-10 x+34=0$।",
            "steps": [
              "সমীকরণ: $x^2-(5+3i+5-3i)x+(5+3i)(5-3i)=0 \\Rightarrow x^2-10x+25+9=0 \\Rightarrow x^2-10x+34=0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t9:q9",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "$z = x + iy$ হলে, $|z + 1| = |z - i|$ দ্বারা নির্দেশিত সঞ্চারপথ কোনটি?",
          "options": [
            "সরলরেখা",
            "বৃত্ত",
            "পরাবৃত্ত",
            "উপবৃত্ত"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 24-25 SET-10",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "সরলরেখা।",
            "steps": [
              "$|z + 1| = |z - i|$\\Rightarrow |x + iy + 1| = |x + iy - i|$\\Rightarrow \\sqrt{(x + 1)^2 + y^2} = \\sqrt{x^2 + (y - 1)^2}$\\Rightarrow x^2 + 2x + 1 + y^2 = x^2 + y^2 - 2y + 1$\\Rightarrow 2x = -2y \\Rightarrow y = -x$ যা সরলরেখা।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t9:q10",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "$x^2-2x+2=0$ হলে $x=?$",
          "options": [
            "$1\\pm i$",
            "$\\sqrt{1 \\pm - 1}$",
            "$1$",
            "ক ও খ উভয়ই"
          ],
          "correctIndex": 0,
          "sourceTag": "BUP FST 18 19",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "$1\\pm i$।",
            "steps": [
              "$x^2 - 2x + 2 = 0$ $\\Rightarrow x = \\frac{-(-2) \\pm \\sqrt{(-2)^2 - 4 \\times 2 \\times 1}}{2 \\times 1} = \\frac{2 \\pm \\sqrt{4 - 8}}{2} = \\frac{2 \\pm \\sqrt{-4}}{2} = \\frac{2 \\pm 2i}{2} = 1 \\pm i$ (শুদ্ধি নোট: অপশন খ-তে $\\sqrt{1 \\pm -1}$ মুদ্রণত্রুটি (সাধারণত $1 \\pm \\sqrt{-1}$); সঠিক উত্তর ক ($1 \\pm i$)।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t9:q11",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "$z = x+iy$ হলে, $|3z - 1| = 2|z - 2|$ দ্বারা নির্দেশিত সঞ্চারপথ কোনটি?",
          "options": [
            "সরলরেখা",
            "বৃত্ত",
            "পরাবৃত্ত",
            "উপবৃত্ত"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 2024-25 Set 13",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "বৃত্ত।",
            "steps": [
              "সমাধান: দেওয়া আছে, $z = x + iy$। প্রদত্ত সমীকরণটি হলো: $|3z - 1| = 2|z - 2|$ এখন, $z$-এর মান বসিয়ে পাই: $|3(x + iy) - 1| = 2|(x + iy) - 2|$ $|(3x - 1) + 3iy| = 2|(x - 2) + iy|$ উভয় পাশে মডুলাসের সংজ্ঞা ব্যবহার করে পাই: $\\sqrt{(3x - 1)^2 + (3y)^2} = 2\\sqrt{(x - 2)^2 + y^2}$ উভয় পাশে বর্গ করে পাই: $(3x - 1)^2 + (3y)^2 = 4((x - 2)^2 + y^2)$9x^2 - 6x + 1 + 9y^2 = 4(x^2 - 4x + 4 + y^2)$9x^2 - 6x + 1 + 9y^2 = 4x^2 - 16x + 16 + 4y^2$ একই পাশে সব পদ নিয়ে এসে সরল করি: $5x^2 + 5y^2 + 10x - 15 = 0$ উভয় পক্ষকে $5$ দ্বারা ভাগ করে পাই: $x^2 + y^2 + 2x - 3 = 0$ এটি একটি বৃত্তের সাধারণ সমীকরণ $x^2 + y^2 + 2gx + 2fy + c = 0$ আকারের। সুতরাং, $|3z - 1| = 2|z - 2|$ দ্বারা নির্দেশিত সঞ্চারপথটি একটি বৃত্ত।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t9:q12",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "$(0,-1)$ বিন্দু এবং $y = 1$ সরলরেখা থেকে সমান দূরত্বের বিন্দুর সঞ্চার পথ কোনটি?",
          "options": [
            "$y^{2}+4 x=0$",
            "$y^{2}-4 x=0$",
            "$x^{2}+4 y=0$",
            "$x^{2}-4 y=0$"
          ],
          "correctIndex": 2,
          "sourceTag": "GST A 20-21",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "$x^{2}+4 y=0$।",
            "steps": [
              "সঞ্চারপথের বিন্দু $(x,y)$। $\\sqrt{(x-0)^{2}+(y+1)^{2}}=|y-1| \\Rightarrow x^{2}+y^{2}+2 y+1=y^{2}-2 y+1 \\Rightarrow x^{2}+4 y=0$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t9:q13",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "$z=x+iy$ হলে, $|z+8|+|z-8|=20$ এর ক্ষেত্রফল কত বর্গ একক?",
          "options": [
            "$60 \\pi$",
            "$10 \\pi$",
            "$\\pi$",
            "$4 \\pi$"
          ],
          "correctIndex": 0,
          "sourceTag": "RU C 22-23 (SHIFT 2)",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "$60 \\pi$।",
            "steps": [
              "$|z+8| + |z-8| = 20$\\Rightarrow |(x+8)+iy| + |(x-8)+iy| = 20$\\Rightarrow \\sqrt{(x+8)^2+y^2} + \\sqrt{(x-8)^2+y^2} = 20$\\Rightarrow \\sqrt{(x-8)^2+y^2} = 20 - \\sqrt{(x+8)^2+y^2}$\\Rightarrow (x-8)^2+y^2 = 400 - 40\\sqrt{(x+8)^2+y^2} + (x+8)^2+y^2$\\Rightarrow x^2 - 16x + 64 + y^2 = 400 - 40\\sqrt{(x+8)^2+y^2} + x^2 + 16x + 64 + y^2$\\Rightarrow 40\\sqrt{(x+8)^2+y^2} - 400 = 32x$\\Rightarrow 40{\\sqrt{(x+8)^2+y^2} - 10} = 32x$\\Rightarrow 5{\\sqrt{(x+8)^2+y^2} - 10} = 4x$\\Rightarrow \\sqrt{(x+8)^2+y^2} - 10 = \\frac{4}{5}x$\\Rightarrow \\sqrt{(x+8)^2+y^2} = \\frac{4}{5}x+10$\\Rightarrow (x+8)^2+y^2 = \\frac{16}{25}x^2 + 16x + 100$\\Rightarrow x^2 + 16x + 64 + y^2 = \\frac{16}{25}x^2 + 16x + 100$\\Rightarrow x^2(1 - \\frac{16}{25}) + y^2 = 36$\\Rightarrow \\frac{9}{25}x^2 + y^2 = 36$\\Rightarrow \\frac{x^2}{100} + \\frac{y^2}{36} = 1$\\Rightarrow \\frac{x^2}{10^2} + \\frac{y^2}{6^2} = 1$ যা একটি উপবৃত্তের সমীকরণ। $\\left(\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1\\right)$ $\\therefore a = 10, \\quad b = 6$ উপবৃত্তের ক্ষেত্রফল $= \\pi a \\cdot b = \\pi 10 \\times 6 = 60\\pi$ বর্গএকক"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t9:q14",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "$x, y \\in \\mathbb{R}$ এবং $(2x + y) + i(y - 5) = 0$ হলে, $x$ এর মান কত?",
          "options": [
            "$\\frac{5}{2}$",
            "$-\\frac{5}{2}$",
            "$5$",
            "$\\frac{5}{3}$"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 21-22 (SET 2)",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "$-\\frac{5}{2}$।",
            "steps": [
              "$(2x + y) + i(y - 5) = 0$ হলে, $y - 5 = 0 \\Rightarrow y = 5$ এবং $2x + y = 0 \\Rightarrow 2x + 5 = 0 \\Rightarrow x = -5/2$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t9:q15",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "$Z = x+iy$ হলে $|Z-5|+|Z+5|=16$ নির্দেশ করে।",
          "options": [
            "Circle",
            "Parabola",
            "Hyperbola",
            "Ellipse"
          ],
          "correctIndex": 3,
          "sourceTag": "butex colleges 21-22, 21-22, DU A 16-17",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "Ellipse।",
            "steps": [
              "$|Z-5|+|Z+5|=16$ এমন একটি উপবৃত্ত নির্দেশ করে।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t9:q16",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "$1-i$ মূলবিশিষ্ট দ্বিঘাত সমীকরন কোনটি?",
          "options": [
            "$x^2-2x+2=0$",
            "$x^2-2x-2=0$",
            "$x^2+2x+2=0$",
            "$x^2+2x-2=0$"
          ],
          "correctIndex": 0,
          "sourceTag": "JU A 18-19 SET A",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "$x^2-2x+2=0$।",
            "steps": [
              "$\\therefore$ একটি মূল $1-\\mathrm{i}$, তবে অপর মূল $=1+\\mathrm{i}$ $\\therefore$ নির্ণেয় দ্বিঘাত সমীকরণ, $\\begin{aligned} & x^{2}-(1+i+1-i) x+(1-i)(1+i)=0 \\\\ \\Rightarrow & x^{2}-2 x+\\left(1^{2}+1\\right)=0 \\Rightarrow x^{2}-2 x+2=0 \\end{aligned}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t9:q17",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "$Z= x+iy$ হলে, $|z+1| - |z-1| = 0$ সমীকরনটি কোনটি নির্দেশ করে?",
          "options": [
            "x অক্ষরেখা",
            "y অক্ষরেখা",
            "বৃত্ত",
            "উপবৃত্ত"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 14-15, অসীম স্যার",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "y অক্ষরেখা।",
            "steps": [
              "দেওয়া আছে, $z = x+iy$ $\\therefore |z+1|-|z-1|=0$ বা, $|z+1|=|z-1|$ বা, $\\sqrt{(x+1)^{2}+y^{2}}=\\sqrt{(x-1)^{2}+y^{2}}$ বা, $(x+1)^{2}+y^{2}=(x-1)^{2}+y^{2}$ বা, $x^{2}+2 x+1=x^{2}-2 x+1$ বা, $4x=0$ বা, $x=0$ যা $y$ অক্ষের সমীকরণ।"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t9:q18",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "$z = x + iy$ হলে, $|z - 8| + |z + 8| = 20$ দ্বারা নির্দেশিত সঞ্চারপথটি হবে-",
          "options": [
            "বৃত্ত",
            "উপবৃত্ত",
            "পরাবৃত্ত",
            "সরলরেখা"
          ],
          "correctIndex": 1,
          "sourceTag": "RU C 13-14",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "উপবৃত্ত।",
            "steps": [
              "কোন জটিল সংখ্যা $z=x+iy$ এর জন্য: i) $|z+a|=|z+b| \\rightarrow$ সরলরেখা নির্দেশ করে। ii) $|z+a|=k \\rightarrow$ বৃত্ত। iii) $\\left|az+k_{1}\\right|=\\left|bz+k_{2}\\right| \\rightarrow$ বৃত্ত। iv) $\\left|\\frac{z+a}{z+b}\\right|=k; \\quad k=1$ হলে সরল রেখা, $k \\neq 1$ বৃত্ত। v) $z\\bar{z}=0$ বিন্দুবৃত্ত নির্দেশ করে। vi) $|z-a|+|z-b|=k; |a-b| < k$ উপবৃত্ত। vii) $|z-a|-|z-b|=k; |a-b| > k$ অধিবৃত্ত। (শুদ্ধি নোট: ব্যাখ্যার শর্টকাট vii)-এ অধিবৃত্তের দুটি শাখা নির্দেশ করতে $|z-a|-|z-b|=k$ এর পরিবর্তে $||z-a|-|z-b||=k; \\ |a-b| > k > 0$ (এবং vi)-এ $k > 0$) লেখা অধিকতর নির্ভুল।)"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t9:q19",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "$3a + i(b-6) = 6 - 5bi$ হলে $a, b$ এর মান যথাক্রমে কত?",
          "options": [
            "$1, 2$",
            "$\\frac{1}{2}, 1$",
            "$2, 1$",
            "$1, \\frac{1}{2}$"
          ],
          "correctIndex": 2,
          "sourceTag": "JU A 13-14 SET 3",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "$2, 1$।",
            "steps": [
              "প্রদত্ত সমীকরণ: $3a + i(b - 6) = 6 - 5bi$ বাস্তব ও কাল্পনিক অংশ আলাদা করি। বাস্তব অংশ: $3a = 6 \\Rightarrow a = 2$ কাল্পনিক অংশ: $b - 6 = -5b \\Rightarrow 6b = 6 \\Rightarrow b = 1$ সমাধান: $a = 2, \\quad b = 1$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t9:q20",
          "typeId": 40309,
          "formulaIndex": 0,
          "formulaLabel": "সঞ্চারপথ ও সমীকরণ সমাধান",
          "prompt": "$a+ib = c+id$ হলে কোনটি সঠিক?",
          "options": [
            "$a=c; c=d$",
            "$a=d; b=d$",
            "$a=c; b=d$",
            "$a=b; c=d$"
          ],
          "correctIndex": 2,
          "sourceTag": "RU H 10-11",
          "explanation": {
            "formulaUsed": "সঞ্চারপথ ও সমীকরণ সমাধান",
            "whyThisValue": "$a=c; b=d$।",
            "steps": [
              "জটিল সংখ্যার সমতা হতে: $z_{1}=a+ib$, $z_{2}=c+id$ হলে, $z_{1}=z_{2}$ হলে $a=c, b=d$ হয়।"
            ]
          }
        }
      ]
    },
    {
      "typeNumber": 10,
      "typeKey": "ch03-complex:t10",
      "mappedTypeId": 40310,
      "title": "জটিল সংখ্যার অন্যান্য",
      "questions": [
        {
          "signature": "fullmd:math:ch03-complex:t10:q1",
          "typeId": 40310,
          "formulaIndex": 0,
          "formulaLabel": "জটিল সংখ্যার অন্যান্য",
          "prompt": "$1 - i = a + ib$ হলে $a^2 + b^2$ এর মান কত?",
          "options": [
            "$4$",
            "$2$",
            "$3$",
            "$5$"
          ],
          "correctIndex": 1,
          "sourceTag": "CU A 24-25",
          "explanation": {
            "formulaUsed": "জটিল সংখ্যার অন্যান্য",
            "whyThisValue": "$2$।",
            "steps": [
              "দেওয়া আছে, $1 - i = a + ib$ এখানে, বাস্তব অংশ এবং কাল্পনিক অংশ তুলনা করে পাই, $a = 1$, $b = -1$ এখন, $a^2 + b^2$ এর মান নির্ণয় করি: $a^2 + b^2 = (1)^2 + (-1)^2 = 1 + 1 = 2$ সুতরাং, $a^2 + b^2 = 2$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t10:q2",
          "typeId": 40310,
          "formulaIndex": 0,
          "formulaLabel": "জটিল সংখ্যার অন্যান্য",
          "prompt": "$x=3+2i$ এবং $y=3-2i$ হলে $x^2 + xy + y^2 =$ কত?",
          "options": [
            "$20$",
            "$23$",
            "$26$",
            "$29$"
          ],
          "correctIndex": 1,
          "sourceTag": "JU A 22-23 SET-P",
          "explanation": {
            "formulaUsed": "জটিল সংখ্যার অন্যান্য",
            "whyThisValue": "$23$।",
            "steps": [
              "$\\begin{array}{l} x=3+2 i \\\\ y=3-2 i \\\\ \\therefore x^{2}+x y+y^{2} \\\\ =(3+2 i)^{2}+(3+2 i)(3-2 i)+(3-2 i)^{2} \\\\ =3^{2}+2 \\cdot 3 \\cdot 2 i+(2 i)^{2}+9-6 i+6 i-(2 i)^{2}+3^{2}-2 \\cdot 3 \\cdot 2 i+(2 i)^{2} \\\\ =9-4+9+9 \\\\ =23\\end{array}$"
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t10:q3",
          "typeId": 40310,
          "formulaIndex": 0,
          "formulaLabel": "জটিল সংখ্যার অন্যান্য",
          "prompt": "$a+ib = 4-i$ হলে, $a^2-b^2$ এর মান কত?",
          "options": [
            "$11$",
            "$12$",
            "$13$",
            "$15$"
          ],
          "correctIndex": 3,
          "sourceTag": "JU A 19-20 SET P",
          "explanation": {
            "formulaUsed": "জটিল সংখ্যার অন্যান্য",
            "whyThisValue": "$15$।",
            "steps": [
              "Given $a + ib = 4 - i$, we can compare the real and imaginary parts of both sides: Real part: $a = 4$ Imaginary part: $b = -1$ Now, we can find $a^2 - b^2$: $a^2 - b^2 = (4)^2 - (-1)^2 = 16 - 1 = \\boxed{15}$ So, the value of $a^2 - b^2$ is $15$."
            ]
          }
        },
        {
          "signature": "fullmd:math:ch03-complex:t10:q4",
          "typeId": 40310,
          "formulaIndex": 0,
          "formulaLabel": "জটিল সংখ্যার অন্যান্য",
          "prompt": "যদি $z_1=1+i$ এবং $z_2=1-i$ হয় তাহলে $z_1z_2$ এর মান হবে-",
          "options": [
            "জটিল সংখ্যা",
            "বাস্তব সংখ্যা",
            "অবাস্তব সংখ্যা",
            "কাল্পনিক সংখ্যা"
          ],
          "correctIndex": 1,
          "sourceTag": "CU A 18-19",
          "explanation": {
            "formulaUsed": "জটিল সংখ্যার অন্যান্য",
            "whyThisValue": "বাস্তব সংখ্যা।",
            "steps": [
              "$z_{1} z_{2}=(1+i)(1-i)=(1)^{2}-(i)^{2}=1-(-1)=2$, $\\therefore \\mathrm{z}{1} \\mathrm{z}{2}$ এর মান বাস্তব হবে।"
            ]
          }
        }
      ]
    }
  ]
};
